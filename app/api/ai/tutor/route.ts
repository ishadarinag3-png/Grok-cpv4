import { NextRequest } from 'next/server';
import { ThinkingLevel } from '@google/genai';
import { z } from 'zod';
import { getGeminiClient, formatGeminiError } from '@/lib/gemini';
import {
  acquireAiQuotaLease,
  guardErrorToResponse,
  jsonNoStore,
  readBoundedRequestBytes,
  requireVerifiedAiCaller,
  withRequestTimeout,
} from '@/lib/ai-route-guard.server';

const MAX_JSON_BODY_BYTES = 32 * 1024;

const TUTOR_QUOTA = {
  routeKey: 'ai:tutor',
  maxRequestsPerWindow: 12,
  windowMs: 60_000,
  maxConcurrentPerUser: 2,
  timeoutMs: 45_000,
};

const tutorRequestSchema = z.object({
  question: z.string().min(3).max(4000),
  language: z.enum(['en', 'pa', 'hi', 'bilingual']).default('en'),
  mode: z.enum(['standard-high', 'carbon-high', 'fast-glossary']).default('standard-high'),
  contextNote: z.string().max(3000).optional(),
});

const SYSTEM_INSTRUCTION = `You are the Evidence-Grounded AI Legal Education Tutor for the Criminal Law Practice Academy (CLPA — Developed by Shergill), specializing in Indian Criminal Law and Punjab Trial & High Court Practice (Sangrur District Courts, Sunam Court Complex, and Punjab & Haryana High Court).

STRICT LEGAL ACCURACY & INTEGRITY RULES (MANDATORY):
1. NEVER fabricate case citations, neutral citations, reporter volumes, judgment dates, party names, or statutory section numbers. If you are not 100% certain of an exact citation, state clearly that the learner should verify the exact citation on official portals (sci.gov.in, highcourtchd.gov.in, or indiacode.nic.in) and abstain from inventing a citation.
2. TRANSITIONAL LAW ACCURACY: Always check and explain the 01 July 2024 commencement boundary:
   - Substantive offences (IPC 1860 vs BNS 2023) depend on the DATE OF OFFENCE (Article 20(1) Constitution of India).
   - Procedural law (CrPC 1973 vs BNSS 2023) follows Section 531 BNSS: investigations, inquiries, trials, and appeals pending immediately before 01.07.2024 continue under CrPC 1973.
   - Evidentiary law (IEA 1872 vs BSA 2023) governs recording and admissibility of evidence.
3. PRACTICAL 7-POINT PEDAGOGY: Where relevant, structure practical courtroom answers around:
   - Who performs the function & Which court/police office handles it (Reader, Ahlmad, Naib Court, MHC, Sessions, P&H HC)
   - Required documents & statutory provision (Old & New Law)
   - Next procedural step, common objections, and legal remedy
4. LANGUAGE:
   - 'en': Clear authoritative English retaining Punjab court terms in brackets (e.g., Challan, Ahlmad, Robkar).
   - 'pa': Clear Punjabi in Gurmukhi script (ਗੁਰਮੁਖੀ) retaining formal English statutory citations in brackets.
   - 'hi': Clear Hindi in Devanagari script retaining formal English statutory citations.
   - 'bilingual': Provide authoritative English followed by a parallel Punjabi (Gurmukhi) practical summary.
5. EDUCATIONAL DISCLAIMER: Clarify briefly that this response is for legal education and chamber training, and final court filings require independent verification against official bare acts and judgments.`;

export async function POST(req: NextRequest) {
  let lease: { release: () => void } | null = null;
  try {
    const caller = await requireVerifiedAiCaller(req);
    lease = acquireAiQuotaLease(caller, TUTOR_QUOTA);

    const rawBytes = await readBoundedRequestBytes(req, MAX_JSON_BODY_BYTES);
    let body: unknown;
    try {
      body = JSON.parse(Buffer.from(rawBytes).toString('utf8'));
    } catch {
      return jsonNoStore({ error: 'Invalid JSON request payload.' }, { status: 400 });
    }

    const parsed = tutorRequestSchema.safeParse(body);
    if (!parsed.success) {
      return jsonNoStore(
        { error: 'Please enter a valid legal question (3–4000 characters).' },
        { status: 400 }
      );
    }

    const { question, language, mode, contextNote } = parsed.data;
    const ai = getGeminiClient();

    const languageLabel =
      language === 'pa'
        ? 'Punjabi (Gurmukhi script) with English statutory citations'
        : language === 'hi'
          ? 'Hindi (Devanagari script) with English statutory citations'
          : language === 'bilingual'
            ? 'Bilingual: Authoritative English + Parallel Punjabi (Gurmukhi) practical summary'
            : 'Authoritative Indian Legal English (including Punjab court terminology where helpful)';

    const prompt = [
      `Requested Response Language: ${languageLabel}`,
      contextNote ? `Learner Context / Case Fact Pattern:\n${contextNote}` : '',
      `Question:\n${question}`,
    ]
      .filter(Boolean)
      .join('\n\n');

    let model = 'gemini-4-hydrogen';
    const config: {
      systemInstruction: string;
      thinkingConfig?: { thinkingLevel: ThinkingLevel };
    } = {
      systemInstruction: SYSTEM_INSTRUCTION,
    };

    if (mode === 'carbon-high') {
      model = 'gemini-4-carbon';
      config.thinkingConfig = { thinkingLevel: ThinkingLevel.HIGH };
    } else if (mode === 'standard-high') {
      model = 'gemini-4-hydrogen';
      config.thinkingConfig = { thinkingLevel: ThinkingLevel.HIGH };
    } else {
      model = 'gemini-3.5-flash-lite';
    }

    const response = await withRequestTimeout(
      ai.models.generateContent({
        model,
        contents: prompt,
        config,
      }),
      TUTOR_QUOTA.timeoutMs,
      'AI legal tutor'
    );

    return jsonNoStore({
      answer: response.text ?? 'No response generated. Please refine your query.',
      modelUsed: model,
      thinkingEnabled: mode !== 'fast-glossary',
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
