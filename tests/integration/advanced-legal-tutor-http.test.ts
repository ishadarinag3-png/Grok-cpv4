import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { resolveIntegrationBaseUrl } from './_base-url';

const BASE_URL = resolveIntegrationBaseUrl();

describe('Phase 63 Advanced Legal Tutor HTTP Integration (/api/advanced-legal-tutor & /practice-tutor)', () => {
  it('GET /api/advanced-legal-tutor returns catalog, safety locks, and Cache-Control: no-store', async () => {
    const res = await fetch(`${BASE_URL}/api/advanced-legal-tutor`, {
      signal: AbortSignal.timeout(10000),
    });
    assert.equal(res.status, 200);
    assert.equal(res.headers.get('cache-control'), 'no-store');
    const data = await res.json();
    assert.equal(data.ok, true);
    assert.equal(data.policy.paidAiEnabled, false);
    assert.equal(data.policy.externalAiEnabled, false);
    assert.equal(data.policy.goodLawAllowed, false);
    assert.equal(data.policy.filingReady, false);
    assert.equal(data.policy.notLegalAdvice, true);
    assert.ok(data.terminology.length >= 8);
    assert.ok(data.socraticDrills.length >= 3);
  });

  it('POST /api/advanced-legal-tutor verifies sections, evaluates Socratic steps, and looks up terminology', async () => {
    const verifyRes = await fetch(`${BASE_URL}/api/advanced-legal-tutor`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'verify_section_or_citation',
        query: 'BNSS 482',
        officialUrl: 'https://www.indiacode.nic.in/handle/123456789/20099',
        language: 'en-pa',
      }),
      signal: AbortSignal.timeout(10000),
    });
    assert.equal(verifyRes.status, 200);
    assert.equal(verifyRes.headers.get('cache-control'), 'no-store');
    const verifyData = await verifyRes.json();
    assert.equal(verifyData.ok, true);
    assert.equal(verifyData.result.statutoryMatches[0].correspondence, 'equivalent');
    assert.equal(verifyData.result.officialDomainUrlAloneVerifies, false);
    assert.equal(verifyData.result.goodLawAllowed, false);
    assert.equal(verifyData.result.filingReady, false);

    const socraticRes = await fetch(`${BASE_URL}/api/advanced-legal-tutor`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'evaluate_socratic_step',
        drillId: 'sangrur-anticipatory-bail-bnss-482',
        stepIndex: 0,
        selectedOptionId: 's1-opt-bnss-482-custodial',
        language: 'en',
      }),
      signal: AbortSignal.timeout(10000),
    });
    assert.equal(socraticRes.status, 200);
    const socraticData = await socraticRes.json();
    assert.equal(socraticData.ok, true);
    assert.equal(socraticData.evaluation.filingReady, false);
    assert.equal(socraticData.evaluation.isRecommendedChoice, true);

    const termRes = await fetch(`${BASE_URL}/api/advanced-legal-tutor`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'lookup_terminology',
        query: 'BSA 63',
        language: 'pa',
      }),
      signal: AbortSignal.timeout(10000),
    });
    assert.equal(termRes.status, 200);
    const termData = await termRes.json();
    assert.equal(termData.ok, true);
    assert.ok(termData.result.entries.length >= 1);
  });

  it('POST /api/advanced-legal-tutor returns HTTP 422 on all forbidden safety/privacy overrides', async () => {
    const forbiddenPayloads = [
      { action: 'check_safety_locks', paidAiEnabled: true },
      { action: 'check_safety_locks', externalAiEnabled: true },
      { action: 'verify_section_or_citation', query: 'BNSS 482', treatmentStatus: 'good_law' },
      {
        action: 'evaluate_socratic_step',
        drillId: 'sangrur-anticipatory-bail-bnss-482',
        stepIndex: 0,
        selectedOptionId: 's1-opt-bnss-482-custodial',
        filingReady: true,
      },
      {
        action: 'check_safety_locks',
        recordType: 'client_note',
        containsConfidentialClientData: true,
        isEncrypted: false,
      },
      { action: 'check_safety_locks', containsClientPii: true, isEncrypted: false },
    ];

    for (const payload of forbiddenPayloads) {
      const res = await fetch(`${BASE_URL}/api/advanced-legal-tutor`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(10000),
      });
      assert.equal(res.status, 422);
      assert.equal(res.headers.get('cache-control'), 'no-store');
      const data = await res.json();
      assert.equal(data.ok, false);
      assert.ok(Array.isArray(data.errors) && data.errors.length > 0);
    }
  });

  it('GET /practice-tutor renders the Phase 63 Verifier & Socratic Tutor anchor', async () => {
    const res = await fetch(`${BASE_URL}/practice-tutor`, {
      signal: AbortSignal.timeout(10000),
    });
    assert.equal(res.status, 200);
    const html = await res.text();
    assert.ok(html.includes('phase63-tutor-verifier'));
  });
});
