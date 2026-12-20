import { NextResponse } from 'next/server';
import {
  compilePracticeBulletinBrief,
  evaluateBulletinStageTransition,
  getPracticeBulletinStoragePolicy,
  queryPunjabPracticeBulletins,
} from '@/lib/punjab-practice-bulletin';
import { EDITORIAL_STAGES, type EditorialStage, type FourPartVerificationRecord } from '@/lib/legal-verification';
import type { LanguageMode } from '@/lib/legal-data';

const VALID_LANGUAGES: readonly LanguageMode[] = ['en', 'pa', 'hi', 'bilingual'];

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const compileId = searchParams.get('compile');

  if (compileId) {
    const rawLang = (searchParams.get('lang') ?? 'en') as LanguageMode;
    const lang: LanguageMode = VALID_LANGUAGES.includes(rawLang) ? rawLang : 'en';
    const compiled = compilePracticeBulletinBrief(compileId, lang);
    if (!compiled.ok || !compiled.brief) {
      return NextResponse.json(
        { ok: false, errors: compiled.errors, filingReady: false },
        { status: 422, headers: { 'Cache-Control': 'no-store' } }
      );
    }
    return NextResponse.json(
      {
        ok: true,
        brief: compiled.brief,
        storagePolicy: getPracticeBulletinStoragePolicy(),
      },
      { status: 200, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  const result = queryPunjabPracticeBulletins({
    jurisdiction: searchParams.get('jurisdiction') ?? undefined,
    editorialStage: searchParams.get('editorialStage') ?? undefined,
    treatment: searchParams.get('treatment') ?? undefined,
    q: searchParams.get('q') ?? undefined,
  });

  if (!result.ok) {
    return NextResponse.json(
      {
        ok: false,
        errors: result.errors,
        storagePolicy: result.storagePolicy,
        editorialPolicy: result.editorialPolicy,
      },
      { status: 422, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  return NextResponse.json(
    {
      ok: true,
      items: result.items,
      totalCount: result.totalCount,
      storagePolicy: result.storagePolicy,
      editorialPolicy: result.editorialPolicy,
    },
    { status: 200, headers: { 'Cache-Control': 'no-store' } }
  );
}

interface BulletinPostBody {
  action?: 'evaluate_transition' | 'compile_brief';
  bulletinId?: string;
  targetStage?: EditorialStage;
  actorIsSoleOwner?: boolean;
  precedentTreatment?: string;
  evidenceCount?: number;
  verification?: FourPartVerificationRecord;
  language?: LanguageMode;
  filingReady?: boolean;
}

export async function POST(request: Request) {
  let body: BulletinPostBody;
  try {
    body = (await request.json()) as BulletinPostBody;
  } catch {
    return NextResponse.json(
      { ok: false, errors: ['Invalid JSON request body.'], filingReady: false },
      { status: 422, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  if (body.filingReady === true) {
    return NextResponse.json(
      {
        ok: false,
        filingReady: false,
        errors: ['filingReady: true is strictly forbidden. Practice bulletins are study drafts and require independent advocate verification.'],
      },
      { status: 422, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  if (body.action === 'compile_brief') {
    const lang: LanguageMode =
      body.language && VALID_LANGUAGES.includes(body.language) ? body.language : 'en';
    const compiled = compilePracticeBulletinBrief(String(body.bulletinId ?? ''), lang);
    if (!compiled.ok || !compiled.brief) {
      return NextResponse.json(
        { ok: false, errors: compiled.errors, filingReady: false },
        { status: 422, headers: { 'Cache-Control': 'no-store' } }
      );
    }
    return NextResponse.json(
      {
        ok: true,
        filingReady: false,
        brief: compiled.brief,
        storagePolicy: getPracticeBulletinStoragePolicy(),
      },
      { status: 200, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  if (body.action === 'evaluate_transition') {
    if (!body.targetStage || !(EDITORIAL_STAGES as readonly string[]).includes(body.targetStage)) {
      return NextResponse.json(
        { ok: false, filingReady: false, errors: ['targetStage must be draft, legal_review, or verified.'] },
        { status: 422, headers: { 'Cache-Control': 'no-store' } }
      );
    }

    const evaluation = evaluateBulletinStageTransition({
      bulletinId: String(body.bulletinId ?? ''),
      targetStage: body.targetStage,
      actorIsSoleOwner: Boolean(body.actorIsSoleOwner),
      precedentTreatment: String(body.precedentTreatment ?? 'unverified'),
      evidenceCount: typeof body.evidenceCount === 'number' ? body.evidenceCount : 0,
      verification: body.verification,
    });

    return NextResponse.json(evaluation, {
      status: evaluation.ok ? 200 : 422,
      headers: { 'Cache-Control': 'no-store' },
    });
  }

  return NextResponse.json(
    { ok: false, filingReady: false, errors: ['Unsupported action. Use "evaluate_transition" or "compile_brief".'] },
    { status: 422, headers: { 'Cache-Control': 'no-store' } }
  );
}
