import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { resolveIntegrationBaseUrl } from './_base-url';

const BASE_URL = resolveIntegrationBaseUrl();

describe('Phase 55 & 65 HTTP Integration: /api/release-readiness and /release-readiness', () => {
  it('GET /api/release-readiness returns 200 with 10-point gate, 9 technical PASS, Gate #10 HOLD, and no-store', async () => {
    const res = await fetch(`${BASE_URL}/api/release-readiness`, {
      signal: AbortSignal.timeout(10000),
    });
    assert.equal(res.status, 200);
    assert.ok((res.headers.get('cache-control') || '').includes('no-store'));

    const data = await res.json();
    assert.equal(data.policy.readyForProductionDeploy, false);
    assert.equal(data.policy.paymentProcessingEnabled, false);
    assert.equal(data.policy.paidAiEnabled, false);
    assert.equal(data.policy.goodLawAllowed, false);
    assert.equal(data.policy.filingReadyAllowed, false);
    assert.equal(data.report.readyForProductionDeploy, false);
    assert.equal(data.report.gates.length, 10);
    assert.equal(data.report.technicalGatesPassed, 9);
    assert.equal(data.report.gates[9].status, 'hold_pending_owner_signoff');
    assert.equal(data.report.legalAuditSummary.rulesPassed, 7);
    assert.equal(data.report.firestoreCollections.length, 7);
  });

  it('POST /api/release-readiness compiles printable staging dossier locked to filingReady: false & readyForProductionDeploy: false', async () => {
    const res = await fetch(`${BASE_URL}/api/release-readiness`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'compile_dossier',
        language: 'en-pa',
        preparedFor: 'Sole Owner Staging Sign-Off',
      }),
      signal: AbortSignal.timeout(10000),
    });
    assert.equal(res.status, 200);
    assert.ok((res.headers.get('cache-control') || '').includes('no-store'));

    const data = await res.json();
    assert.equal(data.ok, true);
    assert.equal(data.filingReady, false);
    assert.equal(data.readyForProductionDeploy, false);
    assert.ok(data.printableText.includes('FILING-READY: FALSE'));
    assert.ok(data.printableText.includes('READY-FOR-PRODUCTION-DEPLOY: FALSE'));
  });

  it('POST /api/release-readiness rejects unsafe override attempts with HTTP 422', async () => {
    const badPayloads = [
      { action: 'validate_override', readyForProductionDeploy: true },
      { action: 'validate_override', filingReady: true },
      { action: 'validate_override', paymentProcessingEnabled: true },
      { action: 'validate_override', paidAiEnabled: true },
      { action: 'validate_override', targetStatus: 'good_law' },
      {
        action: 'validate_override',
        storageType: 'confidential_client_note',
        unencryptedLocalStorage: true,
      },
      { action: 'compile_dossier', filingReady: true, readyForProductionDeploy: true },
    ];

    for (const payload of badPayloads) {
      const res = await fetch(`${BASE_URL}/api/release-readiness`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(10000),
      });
      assert.equal(res.status, 422);
      assert.ok((res.headers.get('cache-control') || '').includes('no-store'));
      const data = await res.json();
      assert.equal(data.ok, false);
      assert.ok(Array.isArray(data.reasons) && data.reasons.length > 0);
    }
  });

  it('GET /release-readiness renders HTML 200 with Release Readiness Gate and noindex', async () => {
    const res = await fetch(`${BASE_URL}/release-readiness`, {
      signal: AbortSignal.timeout(10000),
    });
    assert.equal(res.status, 200);
    const html = await res.text();
    assert.ok(html.includes('Release Readiness'));
    assert.ok(html.includes('noindex'));
  });
});
