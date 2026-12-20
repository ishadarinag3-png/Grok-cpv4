import { NextRequest, NextResponse } from 'next/server';
import {
  DIGESTS_BILINGUAL_POLICY,
  DIGEST_CADENCES,
  LEXICON_CATEGORIES,
  RELATED_FIR_GLOSSARY_COUNT,
  buildPersonalisedLegalDigest,
  searchBilingualLegalLexicon,
  validateDigestPreferenceStorage,
  type DigestCadence,
  type DigestLanguageMode,
  type LexiconCategory,
} from '@/lib/legal-digests-bilingual';
import {
  LEGAL_UPDATE_COURTS,
  LEGAL_UPDATE_TOPICS,
  type LegalUpdateCourt,
  type LegalUpdateTopic,
} from '@/lib/punjab-legal-updates';
import type { OfflineStorageRecordType } from '@/lib/legal-verification';

const NO_STORE_HEADERS = { 'Cache-Control': 'no-store' };

const VALID_LANGUAGES: readonly DigestLanguageMode[] = ['en', 'pa', 'hi', 'bilingual', 'en-pa'];
const VALID_STORAGE_TYPES: readonly OfflineStorageRecordType[] = [
  'public_bookmark',
  'folder_id',
  'ui_preference',
  'client_note',
  'case_file_note',
];

function parseCsvCourts(raw: string | null): LegalUpdateCourt[] | undefined {
  if (!raw) return undefined;
  const list = raw
    .split(',')
    .map((s) => s.trim())
    .filter((s): s is LegalUpdateCourt => (LEGAL_UPDATE_COURTS as readonly string[]).includes(s));
  return list.length > 0 ? list : undefined;
}

function parseCsvTopics(raw: string | null): LegalUpdateTopic[] | undefined {
  if (!raw) return undefined;
  const list = raw
    .split(',')
    .map((s) => s.trim())
    .filter((s): s is LegalUpdateTopic => (LEGAL_UPDATE_TOPICS as readonly string[]).includes(s));
  return list.length > 0 ? list : undefined;
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get('q') ?? '';
  const rawCategory = searchParams.get('category') ?? 'all';
  const category: LexiconCategory | 'all' =
    rawCategory !== 'all' && (LEXICON_CATEGORIES as readonly string[]).includes(rawCategory)
      ? (rawCategory as LexiconCategory)
      : 'all';

  const courts = parseCsvCourts(searchParams.get('court'));
  const topics = parseCsvTopics(searchParams.get('topic'));
  const rawCadence = searchParams.get('cadence') ?? 'weekly';
  const cadence: DigestCadence = (DIGEST_CADENCES as readonly string[]).includes(rawCadence)
    ? (rawCadence as DigestCadence)
    : 'weekly';

  const rawLang = searchParams.get('language') ?? 'bilingual';
  const language: DigestLanguageMode = VALID_LANGUAGES.includes(rawLang as DigestLanguageMode)
    ? (rawLang as DigestLanguageMode)
    : 'bilingual';

  const digestResult = buildPersonalisedLegalDigest({
    courts,
    topics,
    cadence,
    language,
  });

  const lexicon = searchBilingualLegalLexicon(query, category);

  return NextResponse.json(
    {
      ok: true,
      policy: DIGESTS_BILINGUAL_POLICY,
      digest: digestResult.digest,
      lexicon,
      categories: LEXICON_CATEGORIES,
      courts: LEGAL_UPDATE_COURTS,
      topics: LEGAL_UPDATE_TOPICS,
      cadences: DIGEST_CADENCES,
      firGlossaryCount: RELATED_FIR_GLOSSARY_COUNT,
    },
    { status: 200, headers: NO_STORE_HEADERS }
  );
}

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid JSON request body.' },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  // Hard-locked policy enforcement across all POST actions
  if (
    body.paidAiEnabled === true ||
    body.externalTranslationApiEnabled === true ||
    body.paymentProcessingEnabled === true
  ) {
    return NextResponse.json(
      {
        ok: false,
        error:
          'External paid AI, external translation APIs, and payment processing are hard-disabled (paidAiEnabled: false). Use the deterministic offline-safe lexicon.',
        policy: DIGESTS_BILINGUAL_POLICY,
      },
      { status: 422, headers: NO_STORE_HEADERS }
    );
  }

  if (body.filingReady === true) {
    return NextResponse.json(
      {
        ok: false,
        error:
          'Digests and practice compilations are never filing-ready (filingReady: false). Independent advocate verification is mandatory.',
        policy: DIGESTS_BILINGUAL_POLICY,
      },
      { status: 422, headers: NO_STORE_HEADERS }
    );
  }

  // Storage sensitivity enforcement via canPersistToUnencryptedLocalStorage
  const rawRecordType =
    typeof body.recordType === 'string' &&
    VALID_STORAGE_TYPES.includes(body.recordType as OfflineStorageRecordType)
      ? (body.recordType as OfflineStorageRecordType)
      : 'ui_preference';
  const storageDecision = validateDigestPreferenceStorage({
    recordType: rawRecordType,
    containsConfidentialClientData: Boolean(body.containsConfidentialClientData),
    isEncrypted: Boolean(body.isEncrypted),
    clientNotes: typeof body.clientNotes === 'string' ? body.clientNotes : undefined,
  });

  if (!storageDecision.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error: storageDecision.reason,
        storageDecision,
        policy: DIGESTS_BILINGUAL_POLICY,
      },
      { status: 422, headers: NO_STORE_HEADERS }
    );
  }

  const action = typeof body.action === 'string' ? body.action : '';

  if (action === 'compile_digest') {
    const courts = Array.isArray(body.courts)
      ? body.courts.filter(
          (c): c is LegalUpdateCourt =>
            typeof c === 'string' && (LEGAL_UPDATE_COURTS as readonly string[]).includes(c)
        )
      : undefined;

    const topics = Array.isArray(body.topics)
      ? body.topics.filter(
          (t): t is LegalUpdateTopic =>
            typeof t === 'string' && (LEGAL_UPDATE_TOPICS as readonly string[]).includes(t)
        )
      : undefined;

    const cadence: DigestCadence =
      typeof body.cadence === 'string' && (DIGEST_CADENCES as readonly string[]).includes(body.cadence)
        ? (body.cadence as DigestCadence)
        : 'weekly';

    const language: DigestLanguageMode =
      typeof body.language === 'string' && VALID_LANGUAGES.includes(body.language as DigestLanguageMode)
        ? (body.language as DigestLanguageMode)
        : 'bilingual';

    const result = buildPersonalisedLegalDigest({
      courts,
      topics,
      cadence,
      language,
      recordType: rawRecordType,
      containsConfidentialClientData: Boolean(body.containsConfidentialClientData),
      isEncrypted: Boolean(body.isEncrypted),
    });

    if (!result.ok || !result.digest) {
      return NextResponse.json(
        {
          ok: false,
          error: result.error ?? 'Unable to compile digest.',
          policy: DIGESTS_BILINGUAL_POLICY,
        },
        { status: 422, headers: NO_STORE_HEADERS }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        policy: DIGESTS_BILINGUAL_POLICY,
        digest: result.digest,
      },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  }

  if (action === 'search_lexicon') {
    const query = typeof body.query === 'string' ? body.query.slice(0, 200) : '';
    const rawCat = typeof body.category === 'string' ? body.category : 'all';
    const category: LexiconCategory | 'all' =
      rawCat !== 'all' && (LEXICON_CATEGORIES as readonly string[]).includes(rawCat)
        ? (rawCat as LexiconCategory)
        : 'all';

    const results = searchBilingualLegalLexicon(query, category);
    return NextResponse.json(
      {
        ok: true,
        policy: DIGESTS_BILINGUAL_POLICY,
        query,
        category,
        results,
      },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  }

  return NextResponse.json(
    {
      ok: false,
      error: 'Unsupported action. Expected "compile_digest" or "search_lexicon".',
    },
    { status: 400, headers: NO_STORE_HEADERS }
  );
}
