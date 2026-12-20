import { NextRequest, NextResponse } from 'next/server';
import {
  EXHIBITS_EVIDENCE_JOURNEY_STAGES,
  PHASE14_ASSESSMENT_QUESTIONS,
  PHASE14_EXHIBIT_REGISTER,
  PHASE14_POLICY_LOCKS,
  PHASE14_STATUTORY_CROSSWALK,
  PHASE14_SYNTHETIC_RECORD_ID,
  analyzePhase14ChainOfCustody,
  checkPhase14HashIntegrity,
  compilePhase14StudyBrief,
  evaluatePhase14Assessment,
  validatePhase14VerificationSubmission,
} from '@/lib/phase14-exhibits-electronic-evidence';

export const dynamic = 'force-dynamic';

const NO_STORE_HEADERS = { 'Cache-Control': 'no-store' };

export async function GET() {
  return NextResponse.json(
    {
      ok: true,
      phase: 14,
      title: 'Exhibits & Electronic Evidence (Subject Phase)',
      syntheticRecordId: PHASE14_SYNTHETIC_RECORD_ID,
      policy: PHASE14_POLICY_LOCKS,
      statutoryCrosswalk: PHASE14_STATUTORY_CROSSWALK,
      stages: EXHIBITS_EVIDENCE_JOURNEY_STAGES,
      exhibitRegister: PHASE14_EXHIBIT_REGISTER,
      assessmentQuestions: PHASE14_ASSESSMENT_QUESTIONS.map((q) => ({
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
  return NextResponse.json({ ok: false, code, error, policy: PHASE14_POLICY_LOCKS }, { status, headers: NO_STORE_HEADERS });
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
      'Rejected by CLPAV4 Phase 14 hard locks: good_law, filingReady=true, unencrypted client storage, paid AI, live payments, and real client data are permanently blocked.',
      422
    );
  }

  const action = typeof body.action === 'string' ? body.action : '';

  if (action === 'evaluate_assessment') {
    const rawAnswers =
      body.answers && typeof body.answers === 'object' && !Array.isArray(body.answers)
        ? (body.answers as Record<string, string | undefined>)
        : {};
    return NextResponse.json(
      { ok: true, action, result: evaluatePhase14Assessment(rawAnswers), policy: PHASE14_POLICY_LOCKS },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  }

  if (action === 'check_hash_integrity') {
    const checked = checkPhase14HashIntegrity({ algorithm: body.algorithm, recordedHash: body.recordedHash, currentHash: body.currentHash });
    if (!checked.ok) return reject(checked.code, checked.error, checked.httpStatus);
    return NextResponse.json({ ok: true, action, result: checked.result, policy: PHASE14_POLICY_LOCKS }, { status: 200, headers: NO_STORE_HEADERS });
  }

  if (action === 'analyze_chain_of_custody') {
    const analyzed = analyzePhase14ChainOfCustody(body.exhibitId);
    if (!analyzed.ok) return reject(analyzed.code, analyzed.error, analyzed.httpStatus);
    return NextResponse.json({ ok: true, action, analysis: analyzed.analysis, policy: PHASE14_POLICY_LOCKS }, { status: 200, headers: NO_STORE_HEADERS });
  }

  if (action === 'compile_study_brief') {
    const stageIds = Array.isArray(body.stageIds) ? body.stageIds.filter((s): s is string => typeof s === 'string') : [];
    const exhibitIds = Array.isArray(body.exhibitIds) ? body.exhibitIds.filter((s): s is string => typeof s === 'string') : [];
    const language = typeof body.language === 'string' ? (body.language as 'en' | 'pa' | 'hi' | 'bilingual') : undefined;
    const compiled = compilePhase14StudyBrief({
      stageIds,
      exhibitIds,
      studyNote: typeof body.studyNote === 'string' ? body.studyNote : '',
      language,
      filingReady: body.filingReady === true,
      persistClientNoteUnencrypted: body.persistClientNoteUnencrypted === true,
    });
    if (!compiled.ok) return reject(compiled.code, compiled.error, compiled.httpStatus);
    return NextResponse.json({ ok: true, action, brief: compiled.brief, policy: PHASE14_POLICY_LOCKS }, { status: 200, headers: NO_STORE_HEADERS });
  }

  if (action === 'validate_stage_verification') {
    const check = validatePhase14VerificationSubmission({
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
          ? (body.fourPartVerification as Parameters<typeof validatePhase14VerificationSubmission>[0]['fourPartVerification'])
          : undefined,
    });
    if (!check.ok) return reject(check.code, check.error, check.httpStatus);
    return NextResponse.json({ ok: true, action, verification: check, policy: PHASE14_POLICY_LOCKS }, { status: 200, headers: NO_STORE_HEADERS });
  }

  return reject(
    'UNSUPPORTED_ACTION',
    'Unsupported action. Use evaluate_assessment, check_hash_integrity, analyze_chain_of_custody, compile_study_brief, or validate_stage_verification.',
    400
  );
}
