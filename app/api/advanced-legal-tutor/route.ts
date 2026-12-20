import { NextRequest, NextResponse } from 'next/server';
import {
  ADVANCED_LEGAL_GLOSSARY,
  ADVANCED_LEGAL_TUTOR_POLICY,
  ADVANCED_SOCRATIC_DRILLS,
  ADVANCED_TUTOR_DISCLAIMER,
  evaluateSocraticStep,
  lookupLegalTerminology,
  validateAdvancedTutorRequest,
  verifySectionOrCitation,
  type AdvancedTutorLanguage,
  type GlossaryCategory,
} from '@/lib/advanced-legal-tutor';
import {
  STATUTORY_CORRESPONDENCE_CATEGORIES,
  type StatutoryCorrespondenceCategory,
} from '@/lib/legal-verification';

export const dynamic = 'force-dynamic';

const NO_STORE_HEADERS = {
  'Cache-Control': 'no-store',
};

function parseLanguage(raw: unknown): AdvancedTutorLanguage {
  if (raw === 'pa' || raw === 'hi' || raw === 'en-pa') return raw;
  return 'en';
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const language = parseLanguage(searchParams.get('lang'));

  return NextResponse.json(
    {
      ok: true,
      phase: 'Phase 63 — Advanced AI Legal Tutor and Verification (C4)',
      language,
      policy: ADVANCED_LEGAL_TUTOR_POLICY,
      safetyLocks: ADVANCED_LEGAL_TUTOR_POLICY,
      disclaimer: ADVANCED_TUTOR_DISCLAIMER,
      correspondenceCategories: STATUTORY_CORRESPONDENCE_CATEGORIES,
      statutorySampleQueries: [
        'BNSS 482',
        'CrPC 438',
        'BSA 63',
        'IPC 420',
        'BNS 318',
        'BNS 111',
        'IPC 124A',
      ],
      terminology: ADVANCED_LEGAL_GLOSSARY,
      socraticDrills: ADVANCED_SOCRATIC_DRILLS,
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
      { ok: false, errors: ['Invalid JSON request body.'], policy: ADVANCED_LEGAL_TUTOR_POLICY },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  const safetyCheck = validateAdvancedTutorRequest({
    action: typeof body.action === 'string' ? body.action : undefined,
    query: typeof body.query === 'string' ? body.query : undefined,
    paidAiEnabled: body.paidAiEnabled,
    externalAiEnabled: body.externalAiEnabled,
    externalAiCallsAllowed: body.externalAiCallsAllowed,
    filingReady: body.filingReady,
    treatmentStatus: body.treatmentStatus,
    recordType: body.recordType,
    containsConfidentialClientData: body.containsConfidentialClientData,
    containsConfidentialClientNotes: body.containsConfidentialClientNotes,
    containsClientPii: body.containsClientPii,
    isEncrypted: body.isEncrypted,
  });

  if (!safetyCheck.ok) {
    return NextResponse.json(
      {
        ok: false,
        errors: safetyCheck.errors,
        policy: ADVANCED_LEGAL_TUTOR_POLICY,
      },
      { status: 422, headers: NO_STORE_HEADERS }
    );
  }

  const action = typeof body.action === 'string' ? body.action : '';
  const language = parseLanguage(body.language);

  if (action === 'verify_section_or_citation') {
    const query = typeof body.query === 'string' ? body.query : '';
    const officialUrl = typeof body.officialUrl === 'string' ? body.officialUrl : undefined;
    if (!query.trim()) {
      return NextResponse.json(
        { ok: false, errors: ['Please provide a section or citation query to verify.'] },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }
    const result = verifySectionOrCitation({ query, officialUrl, language });
    return NextResponse.json(
      { ok: true, action, result, policy: ADVANCED_LEGAL_TUTOR_POLICY },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  }

  if (action === 'evaluate_socratic_step') {
    const drillId = typeof body.drillId === 'string' ? body.drillId : '';
    const stepIndex = typeof body.stepIndex === 'number' ? body.stepIndex : Number(body.stepIndex);
    const selectedOptionId =
      typeof body.selectedOptionId === 'string' ? body.selectedOptionId : '';
    const learnerReasoning =
      typeof body.learnerReasoning === 'string' ? body.learnerReasoning : undefined;

    if (!drillId || Number.isNaN(stepIndex) || !selectedOptionId) {
      return NextResponse.json(
        {
          ok: false,
          errors: ['drillId, numeric stepIndex, and selectedOptionId are required.'],
        },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    const evaluation = evaluateSocraticStep({
      drillId,
      stepIndex,
      selectedOptionId,
      learnerReasoning,
      language,
    });

    if (!evaluation.ok) {
      return NextResponse.json(
        { ok: false, errors: evaluation.errors, policy: ADVANCED_LEGAL_TUTOR_POLICY },
        { status: evaluation.status, headers: NO_STORE_HEADERS }
      );
    }

    return NextResponse.json(
      { ok: true, action, evaluation, policy: ADVANCED_LEGAL_TUTOR_POLICY },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  }

  if (action === 'lookup_terminology') {
    const query = typeof body.query === 'string' ? body.query : '';
    const category =
      typeof body.category === 'string'
        ? (body.category as GlossaryCategory | 'all')
        : 'all';
    const correspondence =
      typeof body.correspondence === 'string'
        ? (body.correspondence as StatutoryCorrespondenceCategory | 'all')
        : 'all';

    const result = lookupLegalTerminology({ query, category, correspondence, language });
    return NextResponse.json(
      { ok: true, action, result, policy: ADVANCED_LEGAL_TUTOR_POLICY },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  }

  if (action === 'check_safety_locks') {
    return NextResponse.json(
      {
        ok: true,
        action,
        message: 'All Phase 63 safety and privacy locks passed.',
        policy: ADVANCED_LEGAL_TUTOR_POLICY,
      },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  }

  return NextResponse.json(
    {
      ok: false,
      errors: [
        'Unsupported action. Use "verify_section_or_citation", "evaluate_socratic_step", "lookup_terminology", or "check_safety_locks".',
      ],
      policy: ADVANCED_LEGAL_TUTOR_POLICY,
    },
    { status: 400, headers: NO_STORE_HEADERS }
  );
}
