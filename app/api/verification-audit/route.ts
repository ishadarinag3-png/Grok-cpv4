import { NextRequest, NextResponse } from 'next/server';
import {
  AUDIT_MODULE_KEYS,
  VERIFICATION_AUDIT_POLICY,
  compilePrintableAuditReport,
  evaluateEditorialReviewDecision,
  listEditorialReviewQueue,
  runLegalVerificationAudit,
  type AuditModuleKey,
  type CompileAuditReportInput,
  type EditorialReviewDecisionInput,
} from '@/lib/verification-audit-queue';

const NO_STORE_HEADERS = {
  'Cache-Control': 'no-store',
};

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const rawModule = searchParams.get('module')?.trim() || 'all';

  if (
    rawModule !== 'all' &&
    !AUDIT_MODULE_KEYS.includes(rawModule as AuditModuleKey)
  ) {
    return NextResponse.json(
      {
        ok: false,
        error: `Invalid module filter '${rawModule}'. Expected 'all' or one of: ${AUDIT_MODULE_KEYS.join(', ')}.`,
      },
      { status: 422, headers: NO_STORE_HEADERS }
    );
  }

  const moduleFilter = rawModule as AuditModuleKey | 'all';
  const report = runLegalVerificationAudit();
  const queue = listEditorialReviewQueue({ module: moduleFilter });

  return NextResponse.json(
    {
      ok: true,
      moduleFilter,
      report,
      queue,
      queueCount: queue.length,
      policy: VERIFICATION_AUDIT_POLICY,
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
      { ok: false, error: 'Invalid JSON request body.' },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  const action = typeof body.action === 'string' ? body.action : '';

  if (action === 'evaluate_review') {
    const result = evaluateEditorialReviewDecision(
      body as unknown as EditorialReviewDecisionInput
    );
    if (!result.ok) {
      return NextResponse.json(result, {
        status: result.status,
        headers: NO_STORE_HEADERS,
      });
    }
    return NextResponse.json(result, { status: 200, headers: NO_STORE_HEADERS });
  }

  if (action === 'compile_audit_report') {
    const result = compilePrintableAuditReport(
      body as unknown as CompileAuditReportInput
    );
    if (!result.ok) {
      return NextResponse.json(result, {
        status: result.status,
        headers: NO_STORE_HEADERS,
      });
    }
    return NextResponse.json(result, { status: 200, headers: NO_STORE_HEADERS });
  }

  return NextResponse.json(
    {
      ok: false,
      error: "Unsupported action. Expected 'evaluate_review' or 'compile_audit_report'.",
    },
    { status: 422, headers: NO_STORE_HEADERS }
  );
}
