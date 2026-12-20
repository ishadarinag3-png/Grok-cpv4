import { NextRequest, NextResponse } from 'next/server';
import {
  PRACTICE_HUB_DOMAINS,
  PRACTICE_HUB_POLICY,
  TOPIC_HUB_SLUGS,
  compileTopicHubStudyPack,
  getCriminalPracticeTopicHub,
  listCriminalPracticeTopicHubs,
  searchCrossAcademy,
  type HubLanguageMode,
  type PracticeHubDomain,
  type TopicHubSlug,
} from '@/lib/practice-hub-search';
import type { OfflineStorageRecordType } from '@/lib/legal-verification';

export const dynamic = 'force-dynamic';

const NO_STORE_HEADERS = {
  'Cache-Control': 'no-store',
};

const VALID_LANGUAGES: readonly HubLanguageMode[] = ['en', 'pa', 'hi', 'bilingual', 'en-pa'];

const VALID_RECORD_TYPES: readonly OfflineStorageRecordType[] = [
  'public_bookmark',
  'folder_id',
  'ui_preference',
  'client_note',
  'case_file_note',
];

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const q = searchParams.get('q') ?? '';
  const rawDomain = searchParams.get('domain') ?? 'all';
  const rawHub = searchParams.get('hub') ?? 'all';
  const rawLang = searchParams.get('lang') ?? 'bilingual';

  if (
    rawDomain !== 'all' &&
    !(PRACTICE_HUB_DOMAINS as readonly string[]).includes(rawDomain)
  ) {
    return NextResponse.json(
      {
        ok: false,
        error: 'Unsupported domain facet "' + rawDomain + '".',
        policy: PRACTICE_HUB_POLICY,
      },
      { status: 422, headers: NO_STORE_HEADERS }
    );
  }

  if (rawHub !== 'all' && !(TOPIC_HUB_SLUGS as readonly string[]).includes(rawHub)) {
    return NextResponse.json(
      {
        ok: false,
        error: 'Unknown criminal-practice topic hub "' + rawHub + '".',
        policy: PRACTICE_HUB_POLICY,
      },
      { status: 422, headers: NO_STORE_HEADERS }
    );
  }

  const language: HubLanguageMode = VALID_LANGUAGES.includes(rawLang as HubLanguageMode)
    ? (rawLang as HubLanguageMode)
    : 'bilingual';

  const domain = rawDomain as PracticeHubDomain | 'all';
  const hub = rawHub as TopicHubSlug | 'all';

  const search = searchCrossAcademy({ query: q, domain, hub, language });
  const hubs = listCriminalPracticeTopicHubs();
  const selectedHub = hub === 'all' ? null : getCriminalPracticeTopicHub(hub);

  return NextResponse.json(
    {
      ok: true,
      policy: PRACTICE_HUB_POLICY,
      search,
      hubs,
      selectedHub,
    },
    { status: 200, headers: NO_STORE_HEADERS }
  );
}

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>;
  try {
    const parsed = await request.json();
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return NextResponse.json(
        {
          ok: false,
          error: 'Request body must be a JSON object.',
          policy: PRACTICE_HUB_POLICY,
        },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: 'Invalid JSON payload.',
        policy: PRACTICE_HUB_POLICY,
      },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  if (body.paidAiEnabled === true) {
    return NextResponse.json(
      {
        ok: false,
        error: 'Paid AI providers are hard-disabled (paidAiEnabled: false) across CLPAV4.',
        policy: PRACTICE_HUB_POLICY,
      },
      { status: 422, headers: NO_STORE_HEADERS }
    );
  }

  if (body.paymentProcessingEnabled === true) {
    return NextResponse.json(
      {
        ok: false,
        error: 'Payment processing is hard-disabled (paymentProcessingEnabled: false) across CLPAV4.',
        policy: PRACTICE_HUB_POLICY,
      },
      { status: 422, headers: NO_STORE_HEADERS }
    );
  }

  if (body.filingReady === true) {
    return NextResponse.json(
      {
        ok: false,
        error: 'Generated study packs and courtroom briefs can never be marked filingReady: true.',
        policy: PRACTICE_HUB_POLICY,
      },
      { status: 422, headers: NO_STORE_HEADERS }
    );
  }

  if (
    body.assertGoodLaw === true ||
    body.treatmentStatus === 'good_law' ||
    body.verificationStatus === 'good_law'
  ) {
    return NextResponse.json(
      {
        ok: false,
        error:
          'Status "good_law" is forbidden; use "unverified", "no_negative_treatment_found", or evidence-backed verification.',
        policy: PRACTICE_HUB_POLICY,
      },
      { status: 422, headers: NO_STORE_HEADERS }
    );
  }

  const rawRecordType: OfflineStorageRecordType =
    typeof body.recordType === 'string' &&
    VALID_RECORD_TYPES.includes(body.recordType as OfflineStorageRecordType)
      ? (body.recordType as OfflineStorageRecordType)
      : 'ui_preference';

  const language: HubLanguageMode =
    typeof body.language === 'string' && VALID_LANGUAGES.includes(body.language as HubLanguageMode)
      ? (body.language as HubLanguageMode)
      : 'bilingual';

  const action = typeof body.action === 'string' ? body.action : 'search';

  if (action === 'compile_study_pack') {
    const hubSlug = typeof body.hubSlug === 'string' ? body.hubSlug : '';
    const result = compileTopicHubStudyPack({
      hubSlug,
      language,
      recordType: rawRecordType,
      containsConfidentialClientData: Boolean(body.containsConfidentialClientData),
      isEncrypted: Boolean(body.isEncrypted),
      paidAiEnabled: body.paidAiEnabled === true,
      paymentProcessingEnabled: body.paymentProcessingEnabled === true,
      filingReady: body.filingReady === true,
      assertGoodLaw: body.assertGoodLaw === true,
      treatmentStatus: typeof body.treatmentStatus === 'string' ? body.treatmentStatus : undefined,
    });

    if (!result.ok || !result.studyPack) {
      return NextResponse.json(
        {
          ok: false,
          error: result.error ?? 'Unable to compile topic-hub study pack.',
          policy: PRACTICE_HUB_POLICY,
        },
        { status: 422, headers: NO_STORE_HEADERS }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        policy: PRACTICE_HUB_POLICY,
        studyPack: result.studyPack,
      },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  }

  if (action === 'search') {
    if (Boolean(body.containsConfidentialClientData) && !Boolean(body.isEncrypted)) {
      return NextResponse.json(
        {
          ok: false,
          error: 'Confidential client data must never be persisted to unencrypted localStorage.',
          policy: PRACTICE_HUB_POLICY,
        },
        { status: 422, headers: NO_STORE_HEADERS }
      );
    }

    const q = typeof body.query === 'string' ? body.query : '';
    const domain =
      typeof body.domain === 'string' &&
      (body.domain === 'all' || (PRACTICE_HUB_DOMAINS as readonly string[]).includes(body.domain))
        ? (body.domain as PracticeHubDomain | 'all')
        : 'all';
    const hub =
      typeof body.hub === 'string' &&
      (body.hub === 'all' || (TOPIC_HUB_SLUGS as readonly string[]).includes(body.hub))
        ? (body.hub as TopicHubSlug | 'all')
        : 'all';

    const search = searchCrossAcademy({ query: q, domain, hub, language });
    return NextResponse.json(
      {
        ok: true,
        policy: PRACTICE_HUB_POLICY,
        search,
      },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  }

  return NextResponse.json(
    {
      ok: false,
      error: 'Unsupported action "' + action + '". Use "search" or "compile_study_pack".',
      policy: PRACTICE_HUB_POLICY,
    },
    { status: 422, headers: NO_STORE_HEADERS }
  );
}
