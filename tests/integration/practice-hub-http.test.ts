import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

const BASE_URL = process.env.SMOKE_BASE_URL || process.env.CLPAV4_BASE_URL || 'http://127.0.0.1:3000';

describe('Phase 50 & 51 — Unified Cross-Academy Search & Topic Hubs HTTP Integration', () => {
  it('GET /api/practice-hub returns unified search results, facet counts, 5 topic hubs, and hard-locked policy with no-store', async () => {
    const res = await fetch(`${BASE_URL}/api/practice-hub?q=482&hub=anticipatory-regular-bail`, {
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
    assert.equal(data.hubs.length, 5);
    assert.equal(data.selectedHub.slug, 'anticipatory-regular-bail');
    assert.ok(Array.isArray(data.search.items) && data.search.items.length >= 2);
    for (const item of data.search.items) {
      assert.notEqual(item.verificationStatus, 'good_law');
    }
  });

  it('POST /api/practice-hub compiles topic-hub study pack with filingReady false and rejects unsafe payloads with HTTP 422', async () => {
    const goodRes = await fetch(`${BASE_URL}/api/practice-hub`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'compile_study_pack',
        hubSlug: 'electronic-evidence-bsa-63',
        language: 'bilingual',
      }),
      signal: AbortSignal.timeout(10000),
    });
    assert.equal(goodRes.status, 200);
    assert.equal(goodRes.headers.get('cache-control'), 'no-store');
    const goodData = await goodRes.json();
    assert.equal(goodData.ok, true);
    assert.equal(goodData.studyPack.exportReadiness.filingReady, false);

    const badPayloads = [
      { action: 'compile_study_pack', hubSlug: 'electronic-evidence-bsa-63', treatmentStatus: 'good_law' },
      { action: 'compile_study_pack', hubSlug: 'electronic-evidence-bsa-63', paidAiEnabled: true },
      { action: 'compile_study_pack', hubSlug: 'electronic-evidence-bsa-63', filingReady: true },
      {
        action: 'compile_study_pack',
        hubSlug: 'electronic-evidence-bsa-63',
        recordType: 'client_note',
        containsConfidentialClientData: true,
        isEncrypted: false,
      },
    ];

    for (const payload of badPayloads) {
      const badRes = await fetch(`${BASE_URL}/api/practice-hub`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(10000),
      });
      assert.equal(badRes.status, 422);
      assert.equal(badRes.headers.get('cache-control'), 'no-store');
    }
  });

  it('GET /practice-hub renders the Phase 50 & 51 page with noindex metadata', async () => {
    const res = await fetch(`${BASE_URL}/practice-hub`, {
      signal: AbortSignal.timeout(10000),
    });
    assert.equal(res.status, 200);
    const html = await res.text();
    assert.ok(html.includes('noindex'), 'Expected noindex meta tag on /practice-hub');
    assert.ok(html.includes('Practice Hub') || html.includes('Topic Hubs'));
  });
});
