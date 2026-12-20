import { NextResponse } from 'next/server';
import {
  PRECEDENT_INTELLIGENCE_DISCLAIMER,
  queryPrecedentIntelligence,
  validatePrecedentRelationshipSubmission,
  type PrecedentSubmissionPayload,
} from '@/lib/precedent-intelligence';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const caseId = searchParams.get('caseId') ?? undefined;
  const relationshipType = searchParams.get('relationshipType') ?? undefined;
  const derivedStatus = searchParams.get('derivedStatus') ?? undefined;

  const result = queryPrecedentIntelligence({
    caseId,
    relationshipType,
    derivedStatus,
  });

  if (!result.ok) {
    return NextResponse.json(
      {
        ok: false,
        error: result.error,
        storagePolicy: result.storagePolicy,
      },
      { status: 422, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  return NextResponse.json(
    {
      ...result,
      disclaimer: PRECEDENT_INTELLIGENCE_DISCLAIMER,
      verificationPolicy: {
        goodLawForbidden: true,
        officialUrlAloneInsufficient: true,
        evidenceMetadataRequired: [
          'citingCaseId',
          'targetCaseId',
          'relationshipType',
          'sourceReference',
          'paragraphOrExcerptRef',
          'verificationRecordId',
          'reviewerId',
          'reviewedAt',
        ],
        fourPartPillarsRequired: [
          'documentVerified',
          'caseIdentityVerified',
          'relevantParagraphsVerified',
          'subsequentTreatmentChecked',
        ],
      },
    },
    { status: 200, headers: { 'Cache-Control': 'no-store' } }
  );
}

export async function POST(request: Request) {
  let body: PrecedentSubmissionPayload;
  try {
    body = (await request.json()) as PrecedentSubmissionPayload;
  } catch {
    return NextResponse.json(
      { ok: false, errors: ['Invalid JSON request body.'] },
      { status: 422, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  const validation = validatePrecedentRelationshipSubmission(body);
  if (!validation.ok) {
    return NextResponse.json(
      {
        ok: false,
        errors: validation.errors,
        storagePolicy: validation.storagePolicy,
      },
      { status: 422, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  return NextResponse.json(
    {
      ok: true,
      derivedStatusPreview: validation.derivedStatusPreview,
      storagePolicy: validation.storagePolicy,
      verificationPolicy: {
        goodLawForbidden: true,
        officialUrlAloneInsufficient: true,
      },
    },
    { status: 200, headers: { 'Cache-Control': 'no-store' } }
  );
}
