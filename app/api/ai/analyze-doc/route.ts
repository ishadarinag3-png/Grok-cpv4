import { NextRequest } from 'next/server';
import { getGeminiClient, formatGeminiError } from '@/lib/gemini';
import {
  acquireAiQuotaLease,
  guardErrorToResponse,
  jsonNoStore,
  readBoundedRequestBytes,
  requireVerifiedAiCaller,
  withRequestTimeout,
} from '@/lib/ai-route-guard.server';

const ALLOWED_MIME_TYPES = new Set([
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  'text/plain',
  'text/csv',
]);

const MAX_FILE_BYTES = 12 * 1024 * 1024;
const MAX_MULTIPART_REQUEST_BYTES = 13 * 1024 * 1024;

const ANALYZE_DOC_QUOTA = {
  routeKey: 'ai:analyze-doc',
  maxRequestsPerWindow: 6,
  windowMs: 60_000,
  maxConcurrentPerUser: 1,
  timeoutMs: 60_000,
};

const EXTENSION_MIME_MAP: Record<string, string> = {
  pdf: 'application/pdf',
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  txt: 'text/plain',
  csv: 'text/csv',
};

export async function POST(req: NextRequest) {
  let lease: { release: () => void } | null = null;
  try {
    const caller = await requireVerifiedAiCaller(req);
    lease = acquireAiQuotaLease(caller, ANALYZE_DOC_QUOTA);

    const contentType = req.headers.get('content-type') || '';
    if (!contentType.toLowerCase().includes('multipart/form-data')) {
      return jsonNoStore(
        { error: 'Expected multipart/form-data document upload.' },
        { status: 400 }
      );
    }

    const rawBytes = await readBoundedRequestBytes(req, MAX_MULTIPART_REQUEST_BYTES);
    const boundedRequest = new Request(req.url, {
      method: 'POST',
      headers: { 'content-type': contentType },
      body: Buffer.from(rawBytes),
    });

    const formData = await boundedRequest.formData();
    const file = formData.get('file');
    const promptInput = String(formData.get('prompt') || '').trim().slice(0, 2000);
    const lens = String(formData.get('lens') || 'case-audit').trim();
    const language = String(formData.get('language') || 'en').trim();

    if (!(file instanceof File)) {
      return jsonNoStore(
        { error: 'Please upload a PDF, DOCX, XLSX, PPTX, or TXT legal document.' },
        { status: 400 }
      );
    }

    if (file.size === 0 || file.size > MAX_FILE_BYTES) {
      return jsonNoStore(
        { error: 'File must be non-empty and under 12 MB.' },
        { status: 413 }
      );
    }

    const ext = file.name.split('.').pop()?.toLowerCase() ?? '';
    const resolvedMime =
      (file.type && ALLOWED_MIME_TYPES.has(file.type) ? file.type : EXTENSION_MIME_MAP[ext]) ?? '';

    if (!ALLOWED_MIME_TYPES.has(resolvedMime)) {
      return jsonNoStore(
        {
          error:
            'Unsupported file format. Upload .pdf, .docx, .xlsx, .pptx, .csv, or .txt documents.',
        },
        { status: 400 }
      );
    }

    const arrayBuffer = await file.arrayBuffer();
    const base64Data = Buffer.from(arrayBuffer).toString('base64');

    const lensInstruction: Record<string, string> = {
      'case-audit':
        'Extract structured case metadata (FIR/Case No., Court, Parties, Dates, Sections invoked), check transitional BNS/BNSS/BSA vs IPC/CrPC/IEA applicability if dates appear, identify procedural compliance gaps, and list practical next steps.',
      'judgment-headnote':
        'Extract strictly from the uploaded judgment: Case Title, Citation (only if explicitly printed), Court & Bench, Decision Date, Statutes Considered, Ratio Decidendi / Headnote, and Practical Takeaways for Punjab Trial Advocates.',
      'cross-exam':
        'Identify chronological inconsistencies, missing links, documentary gaps, and draft structured, court-ready cross-examination topics strictly grounded in the uploaded file.',
      custom: 'Answer the user’s specific question strictly grounded in the uploaded file.',
    };

    const langDirective =
      language === 'pa'
        ? 'Present headings and key findings in Punjabi (Gurmukhi) alongside exact English legal terms/sections.'
        : language === 'hi'
          ? 'Present headings and key findings in Hindi (Devanagari) alongside exact English legal terms/sections.'
          : language === 'bilingual'
            ? 'Provide authoritative English analysis followed by a concise Punjabi (Gurmukhi) chamber summary.'
            : 'Provide clear, authoritative Indian legal English.';

    const combinedPrompt = `${lensInstruction[lens] || lensInstruction['case-audit']}

${langDirective}

STRICT GROUNDING RULE:
- Base EVERY extracted fact, date, section number, and citation strictly on the uploaded file.
- If a detail (e.g., citation, date, signature, FSL report) is NOT present in the uploaded file, explicitly state "Not stated in uploaded document" rather than guessing or fabricating.

User Specific Instruction / Question:
${promptInput || 'Provide a comprehensive structured legal analysis and procedural checklist.'}`;

    const ai = getGeminiClient();
    const response = await withRequestTimeout(
      ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: {
          parts: [
            {
              inlineData: {
                mimeType: resolvedMime,
                data: base64Data,
              },
            },
            {
              text: combinedPrompt,
            },
          ],
        },
      }),
      ANALYZE_DOC_QUOTA.timeoutMs,
      'Document analysis'
    );

    return jsonNoStore({
      fileName: file.name,
      mimeType: resolvedMime,
      fileSizeBytes: file.size,
      modelUsed: 'gemini-4-hydrogen',
      analysis: response.text ?? 'Unable to extract analysis from this file.',
    });
  } catch (error: unknown) {
    const guardResp = guardErrorToResponse(error);
    if (guardResp) return guardResp;
    const formatted = formatGeminiError(error);
    return jsonNoStore({ error: formatted.message }, { status: formatted.status });
  } finally {
    lease?.release();
  }
}
