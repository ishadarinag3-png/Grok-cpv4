import { NextRequest, NextResponse } from 'next/server';
import {
  MEDICAL_FORENSIC_JOURNEY_STAGES,
  PHASE13_ASSESSMENT_QUESTIONS,
  PHASE13_CHAIN_STEPS,
  PHASE13_LEGAL_REVIEW_REGISTER,
  PHASE13_POLICY_LOCKS,
  PHASE13_STATUTORY_CROSSWALK,
  PHASE13_SYNTHETIC_FILE_ID,
  compilePhase13StudyBrief,
  evaluatePhase13Assessment,
  inspectPhase13ChainOfCustody,
  validatePhase13VerificationSubmission,
} from '@/lib/phase13-medical-forensic-records';

const NO_STORE_HEADERS = { 'Cache-Control': 'no-store' };

export async function GET() {
  return NextResponse.json(
    {
      ok: true,
      phase: 13,
      title: 'Medical & Forensic Records (Subject Phase)',
      syntheticFileId: PHASE13_SYNTHETIC_FILE_ID,
      policy: PHASE13_POLICY_LOCKS,
      statutoryCrosswalk: PHASE13_STATUTORY_CROSSWALK,
      legalReviewRegister: PHASE13_LEGAL_REVIEW_REGISTER,
      chainSteps: PHASE13_CHAIN_STEPS,
      stages: MEDICAL_FORENSIC_JOURNEY_STAGES,
      assessmentQuestions: PHASE13_ASSESSMENT_QUESTIONS.map((q) => ({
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
    { ok: false, code, error, policy: PHASE13_POLICY_LOCKS },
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
      'Rejected by CLPAV4 Phase 13 hard locks: good_law, filingReady=true, unencrypted client storage, paid AI, live payments, and real client data are permanently blocked.',
      422
    );
  }

  const action = typeof body.action === 'string' ? body.action : '';

  if (action === 'evaluate_assessment') {
    const rawAnswers =
      body.answers && typeof body.answers === 'object' && !Array.isArray(body.answers)
        ? (body.answers as Record<string, string | undefined>)
        : {};
    const result = evaluatePhase13Assessment(rawAnswers);
    return NextResponse.json(
      { ok: true, action, result, policy: PHASE13_POLICY_LOCKS },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  }

  if (action === 'inspect_chain_of_custody') {
    const inspected = inspectPhase13ChainOfCustody({ exhibitId: body.exhibitId, entries: body.entries });
    if (!inspected.ok) return reject(inspected.code, inspected.error, inspected.httpStatus);
    return NextResponse.json(
      { ok: true, action, report: inspected.report, policy: PHASE13_POLICY_LOCKS },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  }

  if (action === 'compile_study_brief') {
    const stageIds = Array.isArray(body.stageIds)
      ? body.stageIds.filter((s): s is string => typeof s === 'string')
      : [];
    const language =
      body.language === 'en' || body.language === 'pa' || body.language === 'hi' || body.language === 'bilingual'
        ? body.language
        : 'bilingual';
    const compiled = compilePhase13StudyBrief({
      stageIds,
      studyNote: typeof body.studyNote === 'string' ? body.studyNote : '',
      language,
      filingReady: body.filingReady === true,
      persistClientNoteUnencrypted: body.persistClientNoteUnencrypted === true,
    });
    if (!compiled.ok) return reject(compiled.code, compiled.error, compiled.httpStatus);
    return NextResponse.json(
      { ok: true, action, brief: compiled.brief, policy: PHASE13_POLICY_LOCKS },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  }

  if (action === 'validate_stage_verification') {
    const check = validatePhase13VerificationSubmission({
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
          ? (body.fourPartVerification as Parameters<typeof validatePhase13VerificationSubmission>[0]['fourPartVerification'])
          : undefined,
    });
    if (!check.ok) return reject(check.code, check.error, check.httpStatus);
    return NextResponse.json(
      { ok: true, action, verification: check, policy: PHASE13_POLICY_LOCKS },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  }

  return reject(
    'UNSUPPORTED_ACTION',
    'Unsupported action. Use evaluate_assessment, inspect_chain_of_custody, compile_study_brief, or validate_stage_verification.',
    400
  );
}
