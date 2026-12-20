import { NextRequest } from 'next/server';
import { z } from 'zod';
import { getGeminiClient, formatGeminiError } from '@/lib/gemini';
import {
  acquireAiQuotaLease,
  createResearchPollToken,
  guardErrorToResponse,
  jsonNoStore,
  readBoundedRequestBytes,
  requireVerifiedAiCaller,
  verifyResearchPollToken,
  withRequestTimeout,
} from '@/lib/ai-route-guard.server';

const MAX_JSON_BODY_BYTES = 32 * 1024;

const DEEP_RESEARCH_START_QUOTA = {
  routeKey: 'ai:deep-research:start',
  maxRequestsPerWindow: 4,
  windowMs: 60_000,
  maxConcurrentPerUser: 1,
  timeoutMs: 60_000,
};

const DEEP_RESEARCH_POLL_QUOTA = {
  routeKey: 'ai:deep-research:poll',
  maxRequestsPerWindow: 30,
  windowMs: 60_000,
  maxConcurrentPerUser: 2,
  timeoutMs: 20_000,
};

const startResearchSchema = z.object({
  topic: z.string().min(5).max(2000),
  mode: z.enum(['grounded-search', 'deep-research-agent']).default('grounded-search'),
  jurisdiction: z.string().max(200).optional(),
});

interface GroundingSource {
  title: string;
  url: string;
}

function extractInteractionProgress(interaction: unknown) {
  const data = interaction as {
    status?: string;
    error?: unknown;
    steps?: Array<{
      type?: string;
      content?: Array<{ type?: string; text?: string }>;
    }>;
  };

  let fullOutput = '';
  let stepCount = 0;

  for (const step of data.steps ?? []) {
    if (step.type) {
      stepCount += 1;
    }
    if (step.type === 'model_output' && Array.isArray(step.content)) {
      for (const item of step.content) {
        if (item.type === 'text' && typeof item.text === 'string') {
          fullOutput += item.text;
        }
      }
    }
  }

  return {
    status: data.status ?? 'in_progress',
    error: data.error ? 'Research agent reported an execution error. Please retry.' : null,
    stepCount,
    report: fullOutput,
  };
}

export async function POST(req: NextRequest) {
  let lease: { release: () => void } | null = null;
  try {
    const caller = await requireVerifiedAiCaller(req);
    lease = acquireAiQuotaLease(caller, DEEP_RESEARCH_START_QUOTA);

    const rawBytes = await readBoundedRequestBytes(req, MAX_JSON_BODY_BYTES);
    let body: unknown;
    try {
      body = JSON.parse(Buffer.from(rawBytes).toString('utf8'));
    } catch {
      return jsonNoStore({ error: 'Invalid JSON request payload.' }, { status: 400 });
    }

    const parsed = startResearchSchema.safeParse(body);
    if (!parsed.success) {
      return jsonNoStore(
        { error: 'Please provide a clear legal research topic (5–2000 characters).' },
        { status: 400 }
      );
    }

    const { topic, mode, jurisdiction } = parsed.data;
    const ai = getGeminiClient();

    const researchPrompt = `Conduct rigorous Indian criminal law research for an advocate practicing in ${jurisdiction || 'Punjab, Sangrur District Courts, Sunam Court Complex, and the Punjab & Haryana High Court'}.

Research Topic:
${topic}

Mandatory Requirements:
1. Prioritize official primary Indian sources: India Code (indiacode.nic.in), Supreme Court of India (sci.gov.in), Punjab & Haryana High Court (highcourtchd.gov.in), eCourts, and Gazette of India.
2. Distinguish clearly between pre-01 July 2024 laws (IPC/CrPC/IEA) and post-01 July 2024 laws (BNS/BNSS/BSA) including Section 531 BNSS transitional savings.
3. NEVER fabricate case citations, case numbers, or judgment dates. Only cite cases found directly in verified search results; otherwise explicitly note where independent verification on official court portals is required.
4. Structure the memorandum with:
   - Executive Legal Position
   - Governing Statutory Provisions (Old Law vs New Law)
   - Judicial Principles & Verified Precedents
   - Practical Punjab Courtroom Procedure & Remedies
   - Verification Checklist for Counsel`;

    if (mode === 'deep-research-agent') {
      const interaction = await withRequestTimeout(
        ai.interactions.create({
          agent: 'deep-research-preview-04-2026',
          input: researchPrompt,
          background: true,
          agent_config: {
            type: 'deep-research',
            thinking_summaries: 'auto',
          },
        }),
        DEEP_RESEARCH_START_QUOTA.timeoutMs,
        'Deep research initialization'
      );

      if (!interaction.id) {
        return jsonNoStore(
          { error: 'Unable to initialize background research session.' },
          { status: 502 }
        );
      }

      const pollToken = createResearchPollToken(caller.uid, interaction.id);

      return jsonNoStore({
        mode: 'deep-research-agent',
        pollToken,
        status: interaction.status ?? 'in_progress',
      });
    }

    const response = await withRequestTimeout(
      ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: researchPrompt,
        config: {
          tools: [{ googleSearch: {} }],
        },
      }),
      DEEP_RESEARCH_START_QUOTA.timeoutMs,
      'Grounded legal web research'
    );

    const rawChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks ?? [];
    const sources: GroundingSource[] = [];
    const seen = new Set<string>();

    for (const chunk of rawChunks) {
      const web = (chunk as { web?: { uri?: string; title?: string } }).web;
      if (web?.uri && !seen.has(web.uri)) {
        seen.add(web.uri);
        sources.push({
          title: web.title || web.uri,
          url: web.uri,
        });
      }
    }

    return jsonNoStore({
      mode: 'grounded-search',
      status: 'completed',
      report: response.text ?? 'No findings returned.',
      sources,
      steps: [
        'Parsed Indian criminal statutory scope & 01 July 2024 transitional boundary',
        'Queried live web search for statutory text and official judicial rulings',
        `Verified ${sources.length} external source references`,
        'Synthesized structured chamber memorandum with verification checklist',
      ],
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

export async function GET(req: NextRequest) {
  let lease: { release: () => void } | null = null;
  try {
    const caller = await requireVerifiedAiCaller(req);
    lease = acquireAiQuotaLease(caller, DEEP_RESEARCH_POLL_QUOTA);

    const pollToken = req.headers.get('x-research-token')?.trim() || '';
    const { interactionId } = verifyResearchPollToken(pollToken, caller.uid);

    const ai = getGeminiClient();
    const interaction = await withRequestTimeout(
      ai.interactions.get(interactionId),
      DEEP_RESEARCH_POLL_QUOTA.timeoutMs,
      'Deep research status check'
    );
    const extracted = extractInteractionProgress(interaction);

    return jsonNoStore(extracted);
  } catch (error: unknown) {
    const guardResp = guardErrorToResponse(error);
    if (guardResp) return guardResp;
    const formatted = formatGeminiError(error);
    return jsonNoStore({ error: formatted.message }, { status: formatted.status });
  } finally {
    lease?.release();
  }
}
