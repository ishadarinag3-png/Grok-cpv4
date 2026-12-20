import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

const BASE_URL = process.env.SMOKE_BASE_URL || process.env.CLPAV4_BASE_URL || process.env.TEST_BASE_URL || 'http://127.0.0.1:3000';

describe('Phase 44 & 62 — /api/court-workflows & /court-workflows live HTTP checks', () => {
  it('GET /api/court-workflows returns default alerts, 5 workflows, and hard-locked policy with no-store', async () => {
    const res = await fetch(`${BASE_URL}/api/court-workflows?workflow=anticipatory-bail-bnss-482&watch=BNSS%20482`, {
      signal: AbortSignal.timeout(10000),
    });
    assert.equal(res.status, 200);
    assert.equal(res.headers.get('cache-control'), 'no-store');
    const data = await res.json();
    assert.equal(data.ok, true);
    assert.equal(data.policy.paidAiEnabled, false);
    assert.equal(data.policy.paymentProcessingEnabled, false);
    assert.equal(data.policy.goodLawAllowed, false);
    assert.equal(data.policy.filingReadyAllowed, false);
    assert.equal(data.policy.unencryptedClientNotesAllowed, false);
    assert.equal(data.workflows.length, 5);
    assert.ok(data.defaultAlertEvaluations.length >= 4);
    assert.equal(data.selectedWorkflow.id, 'anticipatory-bail-bnss-482');
    assert.equal(data.watchEvaluation.ok, true);
    assert.equal(data.watchEvaluation.demoLabel, 'DRAFT · SYNTHETIC DEMO');
  });

  it('POST /api/court-workflows evaluates alerts & compiles workflows, and rejects violations with HTTP 422', async () => {
    const alertRes = await fetch(`${BASE_URL}/api/court-workflows`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'evaluate_alert',
        rule: {
          id: 'http-watch-bsa-63',
          targetType: 'statute',
          watchQuery: 'BSA 63',
          cadence: 'daily',
        },
      }),
      signal: AbortSignal.timeout(10000),
    });
    assert.equal(alertRes.status, 200);
    assert.equal(alertRes.headers.get('cache-control'), 'no-store');
    const alertData = await alertRes.json();
    assert.equal(alertData.ok, true);
    assert.equal(alertData.evaluation.filingReady, false);
    assert.equal(alertData.evaluation.demoLabel, 'DRAFT · SYNTHETIC DEMO');
    assert.ok(alertData.evaluation.statutoryMatches.length >= 1);

    const compileRes = await fetch(`${BASE_URL}/api/court-workflows`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'compile_workflow',
        workflowId: 'phhc-quashing-bnss-528',
        checkedStepIds: ['quash-step-1', 'quash-step-2'],
        language: 'en-pa',
      }),
      signal: AbortSignal.timeout(10000),
    });
    assert.equal(compileRes.status, 200);
    assert.equal(compileRes.headers.get('cache-control'), 'no-store');
    const compileData = await compileRes.json();
    assert.equal(compileData.ok, true);
    assert.equal(compileData.compiled.exportReadiness.filingReady, false);
    assert.equal(compileData.compiled.documentPack.filingReady, false);

    const badPayloads = [
      {
        action: 'evaluate_alert',
        rule: { id: 'bad-1', targetType: 'precedent', watchQuery: 'prec-sample-bail-checklist', cadence: 'daily', treatmentStatus: 'good_law' },
      },
      {
        action: 'evaluate_alert',
        rule: { id: 'bad-2', targetType: 'statute', watchQuery: 'BNSS 482', cadence: 'daily', paidAiEnabled: true },
      },
      {
        action: 'evaluate_alert',
        rule: { id: 'bad-3', targetType: 'statute', watchQuery: 'BNSS 482', cadence: 'daily', filingReady: true },
      },
      {
        action: 'evaluate_alert',
        rule: {
          id: 'bad-4',
          targetType: 'statute',
          watchQuery: 'BNSS 482',
          cadence: 'daily',
          recordType: 'client_note',
          containsConfidentialClientData: true,
          isEncrypted: false,
        },
      },
      {
        action: 'compile_workflow',
        workflowId: 'anticipatory-bail-bnss-482',
        checkedStepIds: [],
        filingReady: true,
      },
      {
        action: 'compile_workflow',
        workflowId: 'anticipatory-bail-bnss-482',
        checkedStepIds: [],
        treatmentStatus: 'good_law',
      },
      {
        action: 'compile_workflow',
        workflowId: 'anticipatory-bail-bnss-482',
        checkedStepIds: [],
        containsConfidentialClientNotes: true,
        isEncrypted: false,
      },
    ];

    for (const payload of badPayloads) {
      const badRes = await fetch(`${BASE_URL}/api/court-workflows`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(10000),
      });
      assert.equal(badRes.status, 422, `Expected 422 for payload ${JSON.stringify(payload)}`);
      assert.equal(badRes.headers.get('cache-control'), 'no-store');
    }
  });

  it('GET /court-workflows renders Phase 44 & 62 page with noindex metadata', async () => {
    const res = await fetch(`${BASE_URL}/court-workflows`, {
      signal: AbortSignal.timeout(10000),
    });
    assert.equal(res.status, 200);
    const html = await res.text();
    assert.ok(html.includes('noindex'), 'Expected noindex meta tag on /court-workflows');
    assert.ok(html.includes('Court Workflows') || html.includes('Citation Alerts'));
  });
});
