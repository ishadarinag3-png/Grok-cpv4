import { NextRequest, NextResponse } from 'next/server';
import {
  PHASE16_ASSESSMENT_QUESTIONS,
  PHASE16_MEMORY_ONLY_CHECKLIST,
  PHASE16_POLICY_LOCKS,
  PHASE16_STATUTORY_CROSSWALK,
  PHASE16_TRACKS,
  VIGILANCE_NDPS_ARMS_JOURNEY_STAGES,
  classifyPhase16NdpsQuantityBand,
  compilePhase16StudyBrief,
  evaluatePhase16Assessment,
  evaluatePhase16StoragePolicy,
  validatePhase16VerificationSubmission,
} from '@/lib/phase16-vigilance-ndps-arms';

const NO_STORE_HEADERS = { 'Cache-Control': 'no-store' };

export async function GET() {
  return NextResponse.json(
    {
      ok: true,
      phase: 16,
      title: 'Vigilance, NDPS & Arms Act (Subject Phase)',
      policy: PHASE16_POLICY_LOCKS,
      tracks: PHASE16_TRACKS,
      statutoryCrosswalk: PHASE16_STATUTORY_CROSSWALK,
      stages: VIGILANCE_NDPS_ARMS_JOURNEY_STAGES,
      memoryOnlyChecklist: PHASE16_MEMORY_ONLY_CHECKLIST,
      assessmentQuestions: PHASE16_ASSESSMENT_QUESTIONS.map((q) => ({
        id: q.id,
        trackId: q.trackId,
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
    { ok: false, code, error, policy: PHASE16_POLICY_LOCKS },
    { status, headers: NO_STORE_HEADERS }
  );
}

const strArray = (v: unknown): string[] =>
  Array.isArray(v) ? v.filter((s): s is string => typeof s === 'string') : [];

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
    body.enableRealClientData === true ||
    body.officialUrlOnlyApproval === true
  ) {
    return reject(
      'POLICY_HARD_LOCK_VIOLATION',
      'Rejected by CLPAV4 Phase 16 hard locks: good_law, filingReady=true, official-URL-only approval, unencrypted client storage, paid AI, live payments, and real client data are permanently blocked.',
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
      { ok: true, action, result: evaluatePhase16Assessment(rawAnswers), policy: PHASE16_POLICY_LOCKS },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  }

  if (action === 'classify_ndps_quantity') {
    const computed = classifyPhase16NdpsQuantityBand(body.quantityBand);
    if (!computed.ok) return reject(computed.code, computed.error, computed.httpStatus);
    return NextResponse.json(
      { ok: true, action, classification: computed.classification, policy: PHASE16_POLICY_LOCKS },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  }

  if (action === 'persist_checklist') {
    const storage = evaluatePhase16StoragePolicy({
      storage: body.storage,
      confidential: body.confidential,
      content: body.content,
    });
    if (!storage.allowed) return reject('STORAGE_POLICY_BLOCKED', storage.reason, 422);
    return NextResponse.json(
      { ok: true, action, storage, policy: PHASE16_POLICY_LOCKS },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  }

  if (action === 'compile_study_brief') {
    const language =
      body.language === 'en' || body.language === 'pa' || body.language === 'hi' || body.language === 'bilingual'
        ? body.language
        : 'bilingual';
    const compiled = compilePhase16StudyBrief({
      stageIds: strArray(body.stageIds),
      trackIds: strArray(body.trackIds),
      studyNote: typeof body.studyNote === 'string' ? body.studyNote : '',
      language,
      filingReady: body.filingReady === true,
      persistClientNoteUnencrypted: body.persistClientNoteUnencrypted === true,
    });
    if (!compiled.ok) return reject(compiled.code, compiled.error, compiled.httpStatus);
    return NextResponse.json(
      { ok: true, action, brief: compiled.brief, policy: PHASE16_POLICY_LOCKS },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  }

  if (action === 'validate_stage_verification') {
    const check = validatePhase16VerificationSubmission({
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
          ? (body.fourPartVerification as Parameters<typeof validatePhase16VerificationSubmission>[0]['fourPartVerification'])
          : undefined,
    });
    if (!check.ok) return reject(check.code, check.error, check.httpStatus);
    return NextResponse.json(
      { ok: true, action, verification: check, policy: PHASE16_POLICY_LOCKS },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  }

  return reject(
    'UNSUPPORTED_ACTION',
    'Unsupported action. Use evaluate_assessment, classify_ndps_quantity, persist_checklist, compile_study_brief, or validate_stage_verification.',
    400
  );
}
