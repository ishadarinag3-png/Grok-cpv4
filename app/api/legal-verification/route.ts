import { NextRequest, NextResponse } from 'next/server';
import {
  canPersistToUnencryptedLocalStorage,
  canTransitionEditorialStage,
  evaluateBriefExportReadiness,
  validateFourPartVerification,
  validatePrecedentRelationship,
  validatePrecedentTreatment,
  type BriefCandidateItem,
  type EditorialStage,
  type FourPartVerificationRecord,
  type OfflineStorageRecordType,
  type PrecedentRelationshipInput,
} from '@/lib/legal-verification';

const NO_STORE_HEADERS = { 'Cache-Control': 'no-store' };

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { ok: false, errors: ['Malformed JSON body.'] },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  const action = typeof body.action === 'string' ? body.action : '';

  if (action === 'validate_four_part') {
    const res = validateFourPartVerification(
      body.verification as Partial<FourPartVerificationRecord> | undefined
    );
    return NextResponse.json(res, { status: res.ok ? 200 : 422, headers: NO_STORE_HEADERS });
  }

  if (action === 'validate_treatment') {
    const res = validatePrecedentTreatment({
      status: typeof body.status === 'string' ? body.status : '',
      evidenceCount: typeof body.evidenceCount === 'number' ? body.evidenceCount : 0,
      verification: body.verification as FourPartVerificationRecord | undefined,
    });
    return NextResponse.json(res, { status: res.ok ? 200 : 422, headers: NO_STORE_HEADERS });
  }

  if (action === 'validate_relationship') {
    const res = validatePrecedentRelationship(body.relationship as PrecedentRelationshipInput);
    return NextResponse.json(res, { status: res.ok ? 200 : 422, headers: NO_STORE_HEADERS });
  }

  if (action === 'check_editorial_transition') {
    const res = canTransitionEditorialStage({
      from: (body.from as EditorialStage) || 'draft',
      to: (body.to as EditorialStage) || 'draft',
      // Unauthenticated endpoint always fails closed on Sole-Owner privilege
      actorIsSoleOwner: false,
      verification: body.verification as FourPartVerificationRecord | undefined,
    });
    return NextResponse.json(res, { status: res.allowed ? 200 : 422, headers: NO_STORE_HEADERS });
  }

  if (action === 'check_storage_policy') {
    const res = canPersistToUnencryptedLocalStorage({
      recordType: (body.recordType as OfflineStorageRecordType) || 'client_note',
      containsConfidentialClientData: Boolean(body.containsConfidentialClientData),
      isEncrypted: Boolean(body.isEncrypted),
    });
    return NextResponse.json(res, { status: res.allowed ? 200 : 422, headers: NO_STORE_HEADERS });
  }

  if (action === 'evaluate_brief_export') {
    const items = Array.isArray(body.items) ? (body.items as BriefCandidateItem[]) : [];
    const res = evaluateBriefExportReadiness(items);
    return NextResponse.json(res, { status: 200, headers: NO_STORE_HEADERS });
  }

  return NextResponse.json(
    { ok: false, errors: ['Unknown verification action.'] },
    { status: 400, headers: NO_STORE_HEADERS }
  );
}
