import { NextRequest, NextResponse } from 'next/server';
import {
  COMPLAINT_TO_POLICE_REPORT_STAGES,
  PHASE11_ASSESSMENT_QUESTIONS,
  PHASE11_POLICY_LOCKS,
  PHASE11_STATUTORY_CROSSWALK,
  compilePhase11StudyBrief,
  evaluatePhase11Assessment,
  validatePhase11VerificationSubmission,
} from '@/lib/phase11-complaint-to-police-report';

const NO_STORE_HEADERS = { 'Cache-Control': 'no-store' };

export async function GET() {
  return NextResponse.json(
    {
      ok: true,
      phase: 11,
      title: 'Complaint to Police Report (Subject Phase)',
      policy: PHASE11_POLICY_LOCKS,
      statutoryCrosswalk: PHASE11_STATUTORY_CROSSWALK,
      stages: COMPLAINT_TO_POLICE_REPORT_STAGES,
      assessmentQuestions: PHASE11_ASSESSMENT_QUESTIONS.map((q) => ({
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

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid JSON request body.' },
      { status: 400, headers: NO_STORE_HEADERS }
    );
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
    return NextResponse.json(
      {
        ok: false,
        code: 'POLICY_HARD_LOCK_VIOLATION',
        error:
          'Rejected by CLPAV4 Phase 11 hard locks: good_law, filingReady=true, unencrypted client storage, paid AI, live payments, and real client data are permanently blocked.',
        policy: PHASE11_POLICY_LOCKS,
      },
      { status: 422, headers: NO_STORE_HEADERS }
    );
  }

  const action = typeof body.action === 'string' ? body.action : '';

  if (action === 'evaluate_assessment') {
    const rawAnswers =
      body.answers && typeof body.answers === 'object' && !Array.isArray(body.answers)
        ? (body.answers as Record<string, string | undefined>)
        : {};
    const result = evaluatePhase11Assessment(rawAnswers);
    return NextResponse.json(
      { ok: true, action, result, policy: PHASE11_POLICY_LOCKS },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  }

  if (action === 'compile_study_brief') {
    const stageIds = Array.isArray(body.stageIds)
      ? body.stageIds.filter((s): s is string => typeof s === 'string')
      : [];
    const language =
      body.language === 'en' ||
      body.language === 'pa' ||
      body.language === 'hi' ||
      body.language === 'bilingual'
        ? body.language
        : 'bilingual';
    const studyNote = typeof body.studyNote === 'string' ? body.studyNote : '';

    const compiled = compilePhase11StudyBrief({
      stageIds,
      studyNote,
      language,
      filingReady: body.filingReady === true,
      persistClientNoteUnencrypted: body.persistClientNoteUnencrypted === true,
    });

    if (!compiled.ok) {
      return NextResponse.json(
        { ok: false, code: compiled.code, error: compiled.error, policy: PHASE11_POLICY_LOCKS },
        { status: compiled.httpStatus, headers: NO_STORE_HEADERS }
      );
    }

    return NextResponse.json(
      { ok: true, action, brief: compiled.brief, policy: PHASE11_POLICY_LOCKS },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  }

  if (action === 'validate_stage_verification') {
    const stageId = typeof body.stageId === 'string' ? body.stageId : '';
    const check = validatePhase11VerificationSubmission({
      stageId,
      treatmentStatus: typeof body.treatmentStatus === 'string' ? body.treatmentStatus : undefined,
      filingReady: body.filingReady === true,
      officialUrlOnlyApproval: body.officialUrlOnlyApproval === true,
      officialSourceUrl:
        typeof body.officialSourceUrl === 'string' ? body.officialSourceUrl : undefined,
      persistClientNoteUnencrypted: body.persistClientNoteUnencrypted === true,
      enableExternalPaidAi: body.enableExternalPaidAi === true,
      enableLivePayments: body.enableLivePayments === true,
      enableRealClientData: body.enableRealClientData === true,
      fourPartVerification:
        body.fourPartVerification && typeof body.fourPartVerification === 'object'
          ? (body.fourPartVerification as Parameters<
              typeof validatePhase11VerificationSubmission
            >[0]['fourPartVerification'])
          : undefined,
    });

    if (!check.ok) {
      return NextResponse.json(
        { ok: false, code: check.code, error: check.error, policy: PHASE11_POLICY_LOCKS },
        { status: check.httpStatus, headers: NO_STORE_HEADERS }
      );
    }

    return NextResponse.json(
      { ok: true, action, verification: check, policy: PHASE11_POLICY_LOCKS },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  }

  return NextResponse.json(
    {
      ok: false,
      error:
        'Unsupported action. Use evaluate_assessment, compile_study_brief, or validate_stage_verification.',
    },
    { status: 400, headers: NO_STORE_HEADERS }
  );
}
