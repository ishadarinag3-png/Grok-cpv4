import { NextRequest, NextResponse } from 'next/server';
import {
  COURT_WORKFLOWS_ALERTS_POLICY,
  COURT_WORKFLOWS_DISCLAIMER,
  DEFAULT_CITATION_ALERT_RULES,
  PUNJAB_COURT_WORKFLOWS,
  compileCourtWorkflowChecklist,
  evaluateCitationAlertRule,
  getPunjabCourtWorkflow,
  type AlertCadence,
  type AlertTargetType,
  type WorkflowLanguageMode,
} from '@/lib/court-workflows-alerts';
import type { LegalUpdateCourt } from '@/lib/punjab-legal-updates';
import type { OfflineStorageRecordType } from '@/lib/legal-verification';

export const dynamic = 'force-dynamic';

const NO_STORE_HEADERS = {
  'Cache-Control': 'no-store',
};

function parseLanguage(raw: unknown): WorkflowLanguageMode {
  if (raw === 'pa' || raw === 'hi' || raw === 'en-pa') return raw;
  return 'en';
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const workflowParam = searchParams.get('workflow')?.trim() || '';
  const watchParam = searchParams.get('watch')?.trim() || '';
  const language = parseLanguage(searchParams.get('lang'));

  const defaultAlertEvaluations = DEFAULT_CITATION_ALERT_RULES.map((rule) =>
    evaluateCitationAlertRule(rule)
  );

  const selectedWorkflow =
    (workflowParam ? getPunjabCourtWorkflow(workflowParam) : undefined) ??
    PUNJAB_COURT_WORKFLOWS[0];

  const watchEvaluation = watchParam
    ? evaluateCitationAlertRule({
        id: 'query-watch',
        targetType: 'statute',
        watchQuery: watchParam,
        cadence: 'immediate_demo',
      })
    : null;

  return NextResponse.json(
    {
      ok: true,
      policy: COURT_WORKFLOWS_ALERTS_POLICY,
      disclaimer: COURT_WORKFLOWS_DISCLAIMER,
      language,
      defaultAlertRules: DEFAULT_CITATION_ALERT_RULES,
      defaultAlertEvaluations,
      workflows: PUNJAB_COURT_WORKFLOWS,
      selectedWorkflow,
      watchEvaluation,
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

  if (action === 'evaluate_alert') {
    const rawRule =
      body.rule && typeof body.rule === 'object'
        ? (body.rule as Record<string, unknown>)
        : body;

    const evaluation = evaluateCitationAlertRule({
      id: typeof rawRule.id === 'string' ? rawRule.id : 'custom-alert-rule',
      targetType: (typeof rawRule.targetType === 'string'
        ? rawRule.targetType
        : 'statute') as AlertTargetType,
      watchQuery: typeof rawRule.watchQuery === 'string' ? rawRule.watchQuery : '',
      courtFilter: (typeof rawRule.courtFilter === 'string'
        ? rawRule.courtFilter
        : 'all') as LegalUpdateCourt | 'all',
      cadence: (typeof rawRule.cadence === 'string'
        ? rawRule.cadence
        : 'daily') as AlertCadence,
      treatmentStatus:
        typeof rawRule.treatmentStatus === 'string'
          ? rawRule.treatmentStatus
          : typeof body.treatmentStatus === 'string'
            ? body.treatmentStatus
            : undefined,
      recordType: (rawRule.recordType ?? body.recordType) as
        | OfflineStorageRecordType
        | undefined,
      containsConfidentialClientData: Boolean(
        rawRule.containsConfidentialClientData ?? body.containsConfidentialClientData
      ),
      containsConfidentialClientNotes: Boolean(
        rawRule.containsConfidentialClientNotes ?? body.containsConfidentialClientNotes
      ),
      isEncrypted: Boolean(rawRule.isEncrypted ?? body.isEncrypted),
      paidAiEnabled: Boolean(rawRule.paidAiEnabled ?? body.paidAiEnabled),
      filingReady: Boolean(rawRule.filingReady ?? body.filingReady),
    });

    if (!evaluation.ok) {
      return NextResponse.json(
        { ok: false, errors: evaluation.errors, policy: COURT_WORKFLOWS_ALERTS_POLICY },
        { status: evaluation.statusCode, headers: NO_STORE_HEADERS }
      );
    }

    return NextResponse.json(
      { ok: true, policy: COURT_WORKFLOWS_ALERTS_POLICY, evaluation },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  }

  if (action === 'compile_workflow') {
    const workflowId =
      typeof body.workflowId === 'string' ? body.workflowId : '';
    const checkedStepIds = Array.isArray(body.checkedStepIds)
      ? body.checkedStepIds.filter((s): s is string => typeof s === 'string')
      : [];

    const compiled = compileCourtWorkflowChecklist(workflowId, checkedStepIds, {
      language: parseLanguage(body.language),
      treatmentStatus:
        typeof body.treatmentStatus === 'string' ? body.treatmentStatus : undefined,
      recordType: body.recordType as OfflineStorageRecordType | undefined,
      containsConfidentialClientData: Boolean(body.containsConfidentialClientData),
      containsConfidentialClientNotes: Boolean(body.containsConfidentialClientNotes),
      isEncrypted: Boolean(body.isEncrypted),
      paidAiEnabled: Boolean(body.paidAiEnabled),
      filingReady: Boolean(body.filingReady),
    });

    if (!compiled.ok) {
      return NextResponse.json(
        { ok: false, errors: compiled.errors, policy: COURT_WORKFLOWS_ALERTS_POLICY },
        { status: compiled.statusCode, headers: NO_STORE_HEADERS }
      );
    }

    return NextResponse.json(
      { ok: true, policy: COURT_WORKFLOWS_ALERTS_POLICY, compiled },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  }

  return NextResponse.json(
    {
      ok: false,
      errors: [
        'Unsupported action. Expected "evaluate_alert" or "compile_workflow".',
      ],
    },
    { status: 422, headers: NO_STORE_HEADERS }
  );
}
