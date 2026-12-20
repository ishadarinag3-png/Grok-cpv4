import { NextRequest, NextResponse } from 'next/server';
import {
  RELEASE_READINESS_POLICY,
  compileReleaseReadinessDossier,
  evaluateReleaseGateOverride,
  evaluateReleaseReadinessGate,
  type ReleaseLanguageMode,
} from '@/lib/release-readiness-gate';

const NO_STORE_HEADERS = {
  'Cache-Control': 'no-store, max-age=0',
};

const ALLOWED_LANGUAGES: ReadonlySet<string> = new Set(['en', 'pa', 'hi', 'en-pa']);

export async function GET() {
  const report = evaluateReleaseReadinessGate();
  return NextResponse.json(
    {
      ok: true,
      policy: RELEASE_READINESS_POLICY,
      report,
    },
    { status: 200, headers: NO_STORE_HEADERS }
  );
}

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>;
  try {
    const parsed: unknown = await request.json();
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return NextResponse.json(
        {
          ok: false,
          reasons: ['Request body must be a JSON object.'],
          policy: RELEASE_READINESS_POLICY,
        },
        { status: 422, headers: NO_STORE_HEADERS }
      );
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      {
        ok: false,
        reasons: ['Malformed JSON payload.'],
        policy: RELEASE_READINESS_POLICY,
      },
      { status: 422, headers: NO_STORE_HEADERS }
    );
  }

  const action = typeof body.action === 'string' ? body.action : 'validate_override';

  if (action === 'compile_dossier') {
    const rawLang = typeof body.language === 'string' ? body.language : 'en';
    const language: ReleaseLanguageMode = ALLOWED_LANGUAGES.has(rawLang)
      ? (rawLang as ReleaseLanguageMode)
      : 'en';

    const result = compileReleaseReadinessDossier({
      language,
      preparedFor: typeof body.preparedFor === 'string' ? body.preparedFor : undefined,
      filingReady: typeof body.filingReady === 'boolean' ? body.filingReady : undefined,
      readyForProductionDeploy:
        typeof body.readyForProductionDeploy === 'boolean'
          ? body.readyForProductionDeploy
          : undefined,
    });

    if (!result.ok) {
      return NextResponse.json(result, { status: 422, headers: NO_STORE_HEADERS });
    }
    return NextResponse.json(result, { status: 200, headers: NO_STORE_HEADERS });
  }

  if (action === 'validate_override') {
    const result = evaluateReleaseGateOverride({
      readyForProductionDeploy:
        typeof body.readyForProductionDeploy === 'boolean'
          ? body.readyForProductionDeploy
          : undefined,
      filingReady: typeof body.filingReady === 'boolean' ? body.filingReady : undefined,
      paymentProcessingEnabled:
        typeof body.paymentProcessingEnabled === 'boolean'
          ? body.paymentProcessingEnabled
          : undefined,
      paidAiEnabled:
        typeof body.paidAiEnabled === 'boolean' ? body.paidAiEnabled : undefined,
      realClientDataProcessingEnabled:
        typeof body.realClientDataProcessingEnabled === 'boolean'
          ? body.realClientDataProcessingEnabled
          : undefined,
      paidClientReferralsAllowed:
        typeof body.paidClientReferralsAllowed === 'boolean'
          ? body.paidClientReferralsAllowed
          : undefined,
      advocateAdvertisingAllowed:
        typeof body.advocateAdvertisingAllowed === 'boolean'
          ? body.advocateAdvertisingAllowed
          : undefined,
      targetStatus: typeof body.targetStatus === 'string' ? body.targetStatus : undefined,
      storageType: typeof body.storageType === 'string' ? body.storageType : undefined,
      unencryptedLocalStorage:
        typeof body.unencryptedLocalStorage === 'boolean'
          ? body.unencryptedLocalStorage
          : undefined,
      reviewerNote: typeof body.reviewerNote === 'string' ? body.reviewerNote : undefined,
    });

    if (!result.ok) {
      return NextResponse.json(result, { status: 422, headers: NO_STORE_HEADERS });
    }
    return NextResponse.json(result, { status: 200, headers: NO_STORE_HEADERS });
  }

  return NextResponse.json(
    {
      ok: false,
      reasons: ['Unsupported action. Use "compile_dossier" or "validate_override".'],
      policy: RELEASE_READINESS_POLICY,
    },
    { status: 422, headers: NO_STORE_HEADERS }
  );
}
