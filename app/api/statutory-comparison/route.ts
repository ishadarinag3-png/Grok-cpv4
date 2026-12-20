import { NextRequest, NextResponse } from 'next/server';
import {
  searchStatutoryMappings,
  validateStatutoryMappingSubmission,
  type LookupDirection,
  type StatuteAxis,
} from '@/lib/statutory-comparison';
import {
  STATUTORY_CORRESPONDENCE_CATEGORIES,
  type EditorialStage,
  type FourPartVerificationRecord,
  type StatutoryCorrespondenceCategory,
} from '@/lib/legal-verification';

const NO_STORE_HEADERS = { 'Cache-Control': 'no-store' };

const VALID_AXES = new Set<StatuteAxis | 'all'>(['all', 'ipc-bns', 'crpc-bnss', 'iea-bsa']);
const VALID_DIRECTIONS = new Set<LookupDirection>(['both', 'legacy-to-new', 'new-to-legacy']);

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const query = (searchParams.get('q') || '').slice(0, 120);
  const rawAxis = (searchParams.get('axis') || 'all') as StatuteAxis | 'all';
  const rawDirection = (searchParams.get('direction') || 'both') as LookupDirection;
  const rawCorrespondence = searchParams.get('correspondence') || 'all';
  const onlyVerified = searchParams.get('onlyVerified') === 'true';

  if (!VALID_AXES.has(rawAxis)) {
    return NextResponse.json(
      { ok: false, error: 'Invalid axis parameter.' },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }
  if (!VALID_DIRECTIONS.has(rawDirection)) {
    return NextResponse.json(
      { ok: false, error: 'Invalid direction parameter.' },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }
  if (
    rawCorrespondence !== 'all' &&
    !(STATUTORY_CORRESPONDENCE_CATEGORIES as readonly string[]).includes(rawCorrespondence)
  ) {
    return NextResponse.json(
      { ok: false, error: 'Invalid correspondence category.' },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  const results = searchStatutoryMappings({
    query,
    axis: rawAxis,
    direction: rawDirection,
    correspondence: rawCorrespondence as StatutoryCorrespondenceCategory | 'all',
    onlyVerified,
  });

  return NextResponse.json(
    {
      ok: true,
      count: results.length,
      results,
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

  const correspondence = typeof body.correspondence === 'string' ? body.correspondence : '';
  const editorialStage =
    body.editorialStage === 'draft' ||
    body.editorialStage === 'legal_review' ||
    body.editorialStage === 'verified'
      ? (body.editorialStage as EditorialStage)
      : 'draft';
  const previousStage =
    body.previousStage === 'draft' ||
    body.previousStage === 'legal_review' ||
    body.previousStage === 'verified'
      ? (body.previousStage as EditorialStage)
      : undefined;

  // Fail closed: anonymous/unauthenticated callers can never assert Sole-Owner authority
  const validation = validateStatutoryMappingSubmission({
    correspondence,
    editorialStage,
    previousStage,
    actorIsSoleOwner: false,
    verification: body.verification as FourPartVerificationRecord | undefined,
  });

  if (!validation.ok) {
    return NextResponse.json(
      { ok: false, errors: validation.errors },
      { status: 422, headers: NO_STORE_HEADERS }
    );
  }

  return NextResponse.json(
    { ok: true, editorialStage, correspondence },
    { status: 200, headers: NO_STORE_HEADERS }
  );
}
