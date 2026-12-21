import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { resolveIntegrationBaseUrl } from './_base-url';

const BASE_URL = resolveIntegrationBaseUrl();

describe('Phase 53 & 54 — /api/verification-audit & /verification-audit live HTTP integration', () => {
  it('GET /api/verification-audit returns 7-rule compliance scorecard, editorial queue, and policy with Cache-Control: no-store', async () => {
    const res = await fetch(`${BASE_URL}/api/verification-audit?module=statutory_mapping`, {
      signal: AbortSignal.timeout(10000),
    });
    assert.equal(res.status, 200);
    assert.equal(res.headers.get('cache-control'), 'no-store');

    const data = await res.json();
    assert.equal(data.report.overallPassed, true);
    assert.equal(data.report.totalRulesChecked, 7);
    assert.equal(data.report.rulesPassedCount, 7);
    assert.equal(data.report.exportReadiness.filingReady, false);
    assert.equal(data.policy.goodLawAllowed, false);
    assert.equal(data.policy.paymentProcessingEnabled, false);
    assert.equal(data.policy.paidAiEnabled, false);
    assert.equal(data.policy.paidClientReferralsAllowed, false);
    assert.ok(Array.isArray(data.queue) && data.queue.length > 0);
    assert.ok(data.queue.every((q: { moduleKey: string }) => q.moduleKey === 'statutory_mapping'));
  });

  it('POST /api/verification-audit evaluates valid 4-part review & compiles audit report, and rejects guardrail violations with HTTP 422', async () => {
    const validReviewRes = await fetch(`${BASE_URL}/api/verification-audit`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'evaluate_review',
        recordId: 'map-ipc438-bnss482',
        moduleKey: 'statutory_mapping',
        targetStatus: 'positively_verified_with_evidence',
        officialSourceUrl: 'https://indiacode.nic.in/handle/123456789/20099',
        documentVerified: true,
        caseIdentityVerified: true,
        relevantParagraphsVerified: true,
        subsequentTreatmentChecked: true,
        reviewerId: 'owner-babbu-shergill',
        sourceReference: 'Gazette of India BNSS 2023 s. 482',
      }),
      signal: AbortSignal.timeout(10000),
    });
    assert.equal(validReviewRes.status, 200);
    assert.equal(validReviewRes.headers.get('cache-control'), 'no-store');
    const validReview = await validReviewRes.json();
    assert.equal(validReview.ok, true);
    assert.equal(validReview.fourPartVerified, true);
    assert.equal(validReview.filingReady, false);

    const compileRes = await fetch(`${BASE_URL}/api/verification-audit`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'compile_audit_report',
        moduleFilter: 'all',
      }),
      signal: AbortSignal.timeout(10000),
    });
    assert.equal(compileRes.status, 200);
    assert.equal(compileRes.headers.get('cache-control'), 'no-store');
    const compiled = await compileRes.json();
    assert.equal(compiled.ok, true);
    assert.equal(compiled.filingReady, false);

    const badPayloads = [
      {
        action: 'evaluate_review',
        recordId: 'map-ipc438-bnss482',
        moduleKey: 'statutory_mapping',
        targetStatus: 'good_law',
        officialSourceUrl: 'https://indiacode.nic.in/handle/123456789/20099',
        documentVerified: true,
        caseIdentityVerified: true,
        relevantParagraphsVerified: true,
        subsequentTreatmentChecked: true,
        reviewerId: 'owner-babbu-shergill',
        sourceReference: 'BNSS 2023 s. 482',
      },
      {
        action: 'evaluate_review',
        recordId: 'map-ipc438-bnss482',
        moduleKey: 'statutory_mapping',
        targetStatus: 'positively_verified_with_evidence',
        officialSourceUrl: 'https://indiacode.nic.in/handle/123456789/20099',
        documentVerified: true,
        caseIdentityVerified: true,
        relevantParagraphsVerified: false,
        subsequentTreatmentChecked: true,
        reviewerId: 'owner-babbu-shergill',
        sourceReference: 'BNSS 2023 s. 482',
      },
      {
        action: 'evaluate_review',
        recordId: 'map-ipc438-bnss482',
        moduleKey: 'statutory_mapping',
        targetStatus: 'positively_verified_with_evidence',
        officialSourceUrl: 'https://highcourtchd.gov.in/',
        documentVerified: false,
        caseIdentityVerified: false,
        relevantParagraphsVerified: false,
        subsequentTreatmentChecked: false,
        reviewerId: 'owner-babbu-shergill',
        sourceReference: 'Official domain URL alone',
        officialUrlOnly: true,
      },
      {
        action: 'evaluate_review',
        recordId: 'map-ipc438-bnss482',
        moduleKey: 'statutory_mapping',
        targetStatus: 'no_negative_treatment_found',
        officialSourceUrl: 'https://indiacode.nic.in/handle/123456789/20099',
        documentVerified: true,
        caseIdentityVerified: true,
        relevantParagraphsVerified: true,
        subsequentTreatmentChecked: true,
        reviewerId: 'owner-babbu-shergill',
        sourceReference: 'BNSS 2023',
        filingReady: true,
      },
      {
        action: 'evaluate_review',
        recordId: 'map-ipc438-bnss482',
        moduleKey: 'statutory_mapping',
        targetStatus: 'no_negative_treatment_found',
        officialSourceUrl: 'https://indiacode.nic.in/handle/123456789/20099',
        documentVerified: true,
        caseIdentityVerified: true,
        relevantParagraphsVerified: true,
        subsequentTreatmentChecked: true,
        reviewerId: 'owner-babbu-shergill',
        sourceReference: 'BNSS 2023',
        recordType: 'client_note',
        containsConfidentialClientData: true,
        isEncrypted: false,
      },
      {
        action: 'compile_audit_report',
        filingReady: true,
      },
    ];

    for (const payload of badPayloads) {
      const badRes = await fetch(`${BASE_URL}/api/verification-audit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(10000),
      });
      assert.equal(badRes.status, 422, `Expected 422 for payload ${JSON.stringify(payload)}`);
      assert.equal(badRes.headers.get('cache-control'), 'no-store');
    }
  });

  it('GET /verification-audit renders Phase 53 & 54 page with noindex metadata', async () => {
    const res = await fetch(`${BASE_URL}/verification-audit`, {
      signal: AbortSignal.timeout(10000),
    });
    assert.equal(res.status, 200);
    const html = await res.text();
    assert.ok(html.includes('noindex'), 'Expected noindex meta tag on /verification-audit');
    assert.ok(
      html.includes('Verification Audit') || html.includes('Editorial Review Queue'),
      'Expected Phase 53 & 54 title in HTML'
    );
  });
});
