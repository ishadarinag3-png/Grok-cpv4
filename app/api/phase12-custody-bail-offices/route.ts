import { NextRequest, NextResponse } from 'next/server';
import {
  CUSTODY_BAIL_JOURNEY_STAGES,
  PHASE12_ASSESSMENT_QUESTIONS,
  PHASE12_COURT_OFFICE_DIRECTORY,
  PHASE12_POLICY_LOCKS,
  PHASE12_STATUTORY_CROSSWALK,
  compilePhase12StudyBrief,
  computePhase12DefaultBailTimeline,
  evaluatePhase12Assessment,
  validatePhase12VerificationSubmission,
} from '@/lib/phase12-custody-bail-court-offices';

const NO_STORE_HEADERS = { 'Cache-Control': 'no-store' };

export async function GET() {
  return NextResponse.json(
    {
      ok: true,
      phase: 12,
      title: 'Custody, Bail & Court Offices (Subject Phase)',
      policy: PHASE12_POLICY_LOCKS,
      statutoryCrosswalk: PHASE12_STATUTORY_CROSSWALK,
      stages: CUSTODY_BAIL_JOURNEY_STAGES,
      courtOfficeDirectory: PHASE12_COURT_OFFICE_DIRECTORY,
      assessmentQuestions: PHASE12_ASSESSMENT_QUESTIONS.map((q) => ({
        id: q.id,
        stageId: q.stageId,
        promptEn: q.promptEn,
        promptPa: q.promptPa,
        promptHi: q.promptHi,
        options: q.options,
        statutoryRef: q.statutoryRef,
      })),
    },
    { status: 200, headers: NO_STORE_HEADERS }
  );
}

function reject(code: string, error: string, status: number) {
  return NextResponse.json(
    { ok: false, code, error, policy: PHASE12_POLICY_LOCKS },
    { status, headers: NO_STORE_HEADERS }
  );
}

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    const parsed: unknown = await req.json();
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return reject('INVALID_JSON_BODY', 'Request body must be a JSON object.', 400);
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return reject('INVALID_JSON_BODY', 'Invalid JSON request body.', 400);
  }

  // Global hard-lock rejection regardless of action
  if (
    body.treatmentStatus === 'good_law' ||
    body.filingReady === true ||
    body.persistClientNoteUnencrypted === true ||
    body.enableExternalPaidAi === true ||
    body.enableLivePayments === true ||
    body.enableRealClientData === true
  ) {
    return reject(
      'POLICY_HARD_LOCK_VIOLATION',
      'Rejected by CLPAV4 Phase 12 hard locks: good_law, filingReady=true, unencrypted client storage, paid AI, live payments, and real client data are permanently blocked.',
      422
    );
  }

  const action = typeof body.action === 'string' ? body.action : '';

  if (action === 'evaluate_assessment') {
    const rawAnswers =
      body.answers && typeof body.answers === 'object' && !Array.isArray(body.answers)
        ? (body.answers as Record<string, string | undefined>)
        : {};
    const result = evaluatePhase12Assessment(rawAnswers);
    return NextResponse.json(
      { ok: true, action, result, policy: PHASE12_POLICY_LOCKS },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  }

  if (action === 'compute_default_bail_timeline') {
    const computed = computePhase12DefaultBailTimeline({
      firstRemandDate: body.firstRemandDate,
      statutoryLimitDays: body.statutoryLimitDays,
      asOfDate: body.asOfDate,
    });
    if (!computed.ok) return reject(computed.code, computed.error, computed.httpStatus);
    return NextResponse.json(
      { ok: true, action, timeline: computed.timeline, policy: PHASE12_POLICY_LOCKS },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  }

  if (action === 'compile_study_brief') {
    const stageIds = Array.isArray(body.stageIds)
      ? body.stageIds.filter((s): s is string => typeof s === 'string')
      : [];
    const officeIds = Array.isArray(body.officeIds)
      ? body.officeIds.filter((s): s is string => typeof s === 'string')
      : [];
    const language =
      body.language === 'en' || body.language === 'pa' || body.language === 'hi' || body.language === 'bilingual'
        ? body.language
        : 'bilingual';
    const compiled = compilePhase12StudyBrief({
      stageIds,
      officeIds,
      studyNote: typeof body.studyNote === 'string' ? body.studyNote : '',
      language,
      filingReady: body.filingReady === true,
      persistClientNoteUnencrypted: body.persistClientNoteUnencrypted === true,
    });
    if (!compiled.ok) return reject(compiled.code, compiled.error, compiled.httpStatus);
    return NextResponse.json(
      { ok: true, action, brief: compiled.brief, policy: PHASE12_POLICY_LOCKS },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  }

  if (action === 'validate_stage_verification') {
    const check = validatePhase12VerificationSubmission({
      stageId: typeof body.stageId === 'string' ? body.stageId : '',
      treatmentStatus: typeof body.treatmentStatus === 'string' ? body.treatmentStatus : undefined,
      filingReady: body.filingReady === true,
      officialUrlOnlyApproval: body.officialUrlOnlyApproval === true,
      officialSourceUrl: typeof body.officialSourceUrl === 'string' ? body.officialSourceUrl : undefined,
      persistClientNoteUnencrypted: body.persistClientNoteUnencrypted === true,
      enableExternalPaidAi: body.enableExternalPaidAi === true,
      enableLivePayments: body.enableLivePayments === true,
      enableRealClientData: body.enableRealClientData === true,
      fourPartVerification:
        body.fourPartVerification && typeof body.fourPartVerification === 'object'
          ? (body.fourPartVerification as Parameters<typeof validatePhase12VerificationSubmission>[0]['fourPartVerification'])
          : undefined,
    });
    if (!check.ok) return reject(check.code, check.error, check.httpStatus);
    return NextResponse.json(
      { ok: true, action, verification: check, policy: PHASE12_POLICY_LOCKS },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  }

  return reject(
    'UNSUPPORTED_ACTION',
    'Unsupported action. Use evaluate_assessment, compute_default_bail_timeline, compile_study_brief, or validate_stage_verification.',
    400
  );
}
