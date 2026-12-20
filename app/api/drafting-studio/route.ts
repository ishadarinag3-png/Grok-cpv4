import { NextRequest, NextResponse } from 'next/server';
import {
  COURT_FORUM_PROFILES,
  DRAFTING_TEMPLATES_PHASE56,
  assertDraftStorageSafety,
  compilePracticeDraft,
  type CourtForumId,
} from '@/lib/drafting-studio';
import type { LanguageMode } from '@/lib/legal-data';

const NO_STORE_HEADERS = { 'Cache-Control': 'no-store' };

export async function GET() {
  return NextResponse.json(
    {
      ok: true,
      filingReadyAllowed: false,
      storagePolicy: assertDraftStorageSafety(),
      forums: COURT_FORUM_PROFILES,
      templates: DRAFTING_TEMPLATES_PHASE56,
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
      { ok: false, errors: ['Malformed JSON request body.'] },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  // Strictly block any attempt to mark generated drafts as filing-ready
  if (body.filingReady === true || body.bypassVerification === true) {
    return NextResponse.json(
      {
        ok: false,
        errors: [
          'Generated practice drafts can never be marked filingReady: true or bypass advocate verification.',
        ],
      },
      { status: 422, headers: NO_STORE_HEADERS }
    );
  }

  const language: LanguageMode =
    body.language === 'pa' || body.language === 'hi' || body.language === 'bilingual'
      ? body.language
      : 'en';

  const result = compilePracticeDraft({
    templateId: typeof body.templateId === 'string' ? body.templateId : '',
    forumId: (typeof body.forumId === 'string' ? body.forumId : 'sangrur-sessions') as CourtForumId,
    language,
    petitionerAlias: typeof body.petitionerAlias === 'string' ? body.petitionerAlias : '',
    respondentAlias: typeof body.respondentAlias === 'string' ? body.respondentAlias : 'State of Punjab (Placeholder)',
    firReference: typeof body.firReference === 'string' ? body.firReference : '',
    policeStation: typeof body.policeStation === 'string' ? body.policeStation : '',
    briefFacts: typeof body.briefFacts === 'string' ? body.briefFacts : '',
    reliefGrounds: typeof body.reliefGrounds === 'string' ? body.reliefGrounds : '',
  });

  if (!result.ok) {
    return NextResponse.json(result, { status: 422, headers: NO_STORE_HEADERS });
  }

  return NextResponse.json(result, { status: 200, headers: NO_STORE_HEADERS });
}
