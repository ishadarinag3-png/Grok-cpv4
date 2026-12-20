import { NextRequest } from 'next/server';
import { z } from 'zod';
import { getGeminiClient, formatGeminiError } from '@/lib/gemini';
import { SEARCHABLE_KNOWLEDGE_CORPUS } from '@/lib/legal-data';
import {
  acquireAiQuotaLease,
  guardErrorToResponse,
  jsonNoStore,
  readBoundedRequestBytes,
  requireVerifiedAiCaller,
  withRequestTimeout,
} from '@/lib/ai-route-guard.server';

const MAX_JSON_BODY_BYTES = 16 * 1024;

const SEMANTIC_SEARCH_QUOTA = {
  routeKey: 'ai:semantic-search',
  maxRequestsPerWindow: 20,
  windowMs: 60_000,
  maxConcurrentPerUser: 2,
  timeoutMs: 30_000,
};

const searchSchema = z.object({
  query: z.string().min(2).max(500),
  topK: z.number().int().min(1).max(15).default(8),
});

interface EmbeddedDoc {
  id: string;
  type: string;
  title: string;
  titlePa: string;
  subtitle: string;
  href: string;
  vector: number[];
}

let cachedCorpusEmbeddings: EmbeddedDoc[] | null = null;

function cosineSimilarity(a: number[], b: number[]): number {
  if (a.length !== b.length || a.length === 0) return 0;
  let dot = 0;
  let normA = 0;
  let normB = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    normA += a[i] * a[i];
    normB += b[i] * b[i];
  }
  const denom = Math.sqrt(normA) * Math.sqrt(normB);
  return denom === 0 ? 0 : dot / denom;
}

async function getOrComputeCorpusEmbeddings(): Promise<EmbeddedDoc[]> {
  if (cachedCorpusEmbeddings) return cachedCorpusEmbeddings;

  const ai = getGeminiClient();
  const texts = SEARCHABLE_KNOWLEDGE_CORPUS.map((item) => item.text.slice(0, 1500));

  const result = await ai.models.embedContent({
    model: 'gemini-embedding-2',
    contents: texts,
  });

  const embeddings = result.embeddings ?? [];
  cachedCorpusEmbeddings = SEARCHABLE_KNOWLEDGE_CORPUS.map((item, idx) => ({
    id: item.id,
    type: item.type,
    title: item.title,
    titlePa: item.titlePa,
    subtitle: item.subtitle,
    href: item.href,
    vector: embeddings[idx]?.values ?? [],
  }));

  return cachedCorpusEmbeddings;
}

export async function POST(req: NextRequest) {
  let lease: { release: () => void } | null = null;
  try {
    const caller = await requireVerifiedAiCaller(req);
    lease = acquireAiQuotaLease(caller, SEMANTIC_SEARCH_QUOTA);

    const rawBytes = await readBoundedRequestBytes(req, MAX_JSON_BODY_BYTES);
    let body: unknown;
    try {
      body = JSON.parse(Buffer.from(rawBytes).toString('utf8'));
    } catch {
      return jsonNoStore({ error: 'Invalid JSON request payload.' }, { status: 400 });
    }

    const parsed = searchSchema.safeParse(body);
    if (!parsed.success) {
      return jsonNoStore(
        { error: 'Please enter a search query (2–500 characters).' },
        { status: 400 }
      );
    }

    const { query, topK } = parsed.data;
    const ai = getGeminiClient();

    const [corpus, queryEmbedRes] = await withRequestTimeout(
      Promise.all([
        getOrComputeCorpusEmbeddings(),
        ai.models.embedContent({
          model: 'gemini-embedding-2',
          contents: [query],
        }),
      ]),
      SEMANTIC_SEARCH_QUOTA.timeoutMs,
      'Semantic legal search'
    );

    const queryVector = queryEmbedRes.embeddings?.[0]?.values ?? [];
    if (queryVector.length === 0) {
      return jsonNoStore(
        { error: 'Unable to compute embedding vector for query.' },
        { status: 500 }
      );
    }

    const ranked = corpus
      .map((doc) => ({
        id: doc.id,
        type: doc.type,
        title: doc.title,
        titlePa: doc.titlePa,
        subtitle: doc.subtitle,
        href: doc.href,
        score: Number(cosineSimilarity(queryVector, doc.vector).toFixed(4)),
      }))
      .sort((a, b) => b.score - a.score)
      .slice(0, topK);

    return jsonNoStore({
      query,
      modelUsed: 'gemini-embedding-2',
      matches: ranked,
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
