import { NextRequest, NextResponse } from 'next/server';
import {
  DEFAULT_STUDY_TRACK_SCORES,
  PRACTICE_TUTOR_DISCLAIMER,
  PRACTICE_TUTOR_DRILLS,
  PRACTICE_TUTOR_POLICY,
  TUTOR_DEMO_BADGE,
  computeGuidedStudyAnalytics,
  evaluateTutorResponse,
  getTutorDrill,
  type TutorLanguageMode,
} from '@/lib/practice-tutor-analytics';
import type { OfflineStorageRecordType } from '@/lib/legal-verification';

export const dynamic = 'force-dynamic';

const NO_STORE_HEADERS = {
  'Cache-Control': 'no-store',
};

function parseLanguage(raw: unknown): TutorLanguageMode {
  if (raw === 'pa' || raw === 'hi' || raw === 'en-pa') return raw;
  return 'en';
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const drillParam = searchParams.get('drill')?.trim() || '';
  const language = parseLanguage(searchParams.get('lang'));

  const selectedDrill =
    (drillParam ? getTutorDrill(drillParam) : undefined) ?? PRACTICE_TUTOR_DRILLS[0];

  const analytics = computeGuidedStudyAnalytics(DEFAULT_STUDY_TRACK_SCORES);

  return NextResponse.json(
    {
      ok: true,
      demoLabel: TUTOR_DEMO_BADGE,
      policy: PRACTICE_TUTOR_POLICY,
      disclaimer: PRACTICE_TUTOR_DISCLAIMER,
      language,
      drills: PRACTICE_TUTOR_DRILLS,
      selectedDrill,
      defaultTrackScores: DEFAULT_STUDY_TRACK_SCORES,
      analytics,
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
      { ok: false, errors: ['Invalid JSON request body.'] },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  const action = typeof body.action === 'string' ? body.action : '';

  const sharedPolicyFlags = {
    paidAiEnabled: body.paidAiEnabled === true,
    externalAiCallsAllowed: body.externalAiCallsAllowed === true,
    paymentProcessingEnabled: body.paymentProcessingEnabled === true,
    filingReady: body.filingReady === true,
    treatmentStatus:
      typeof body.treatmentStatus === 'string' ? body.treatmentStatus : undefined,
    recordType:
      typeof body.recordType === 'string'
        ? (body.recordType as OfflineStorageRecordType)
        : undefined,
    containsConfidentialClientData:
      body.containsConfidentialClientData === true ||
      body.containsConfidentialClientNotes === true,
    isEncrypted: body.isEncrypted === true,
  };

  if (action === 'evaluate_drill') {
    const drillId = typeof body.drillId === 'string' ? body.drillId : '';
    const selectedIssueIds = Array.isArray(body.selectedIssueIds)
      ? body.selectedIssueIds.filter((item): item is string => typeof item === 'string')
      : [];
    const advocateNote =
      typeof body.advocateNote === 'string' ? body.advocateNote : undefined;
    const language = parseLanguage(body.language);

    const evaluation = evaluateTutorResponse(drillId, selectedIssueIds, advocateNote, {
      ...sharedPolicyFlags,
      language,
    });

    if (!evaluation.ok) {
      return NextResponse.json(
        { ok: false, errors: evaluation.errors, policy: PRACTICE_TUTOR_POLICY },
        { status: 422, headers: NO_STORE_HEADERS }
      );
    }

    return NextResponse.json(
      { ok: true, evaluation, policy: PRACTICE_TUTOR_POLICY },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  }

  if (action === 'compute_analytics') {
    const rawScores =
      body.completedTrackScores && typeof body.completedTrackScores === 'object'
        ? (body.completedTrackScores as Record<string, number>)
        : {};

    const analytics = computeGuidedStudyAnalytics(rawScores, sharedPolicyFlags);
    if (!analytics.ok) {
      return NextResponse.json(
        { ok: false, errors: analytics.errors, policy: PRACTICE_TUTOR_POLICY },
        { status: 422, headers: NO_STORE_HEADERS }
      );
    }

    return NextResponse.json(
      { ok: true, analytics, policy: PRACTICE_TUTOR_POLICY },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  }

  return NextResponse.json(
    {
      ok: false,
      errors: [
        'Unsupported action. Use action: "evaluate_drill" or "compute_analytics".',
      ],
      policy: PRACTICE_TUTOR_POLICY,
    },
    { status: 422, headers: NO_STORE_HEADERS }
  );
}
