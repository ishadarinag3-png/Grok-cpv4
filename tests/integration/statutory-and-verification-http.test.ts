import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { resolveIntegrationBaseUrl } from './_base-url';

const BASE_URL = resolveIntegrationBaseUrl();

describe('Phase 41 & Legal-Verification Server Endpoint Enforcement (HTTP Integration)', () => {
  it('GET /api/statutory-comparison supports bidirectional lookup with Cache-Control: no-store', async () => {
    const res = await fetch(`${BASE_URL}/api/statutory-comparison?q=420&axis=ipc-bns`, {
      signal: AbortSignal.timeout(10000),
    });
    assert.equal(res.status, 200);
    assert.match(res.headers.get('cache-control') || '', /no-store/i);
    const data = (await res.json()) as { ok: boolean; count: number; results: Array<{ id: string; cardinality: string }> };
    assert.equal(data.ok, true);
    assert.ok(data.count >= 1);
    assert.ok(data.results.some((r) => r.id === 'map-ipc-415-420-bns-318' && r.cardinality === 'many-to-one'));
  });

  it('POST /api/statutory-comparison rejects URL-only verification and invalid correspondence with HTTP 422', async () => {
    const res = await fetch(`${BASE_URL}/api/statutory-comparison`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        correspondence: 'equivalent',
        editorialStage: 'verified',
        verification: {
          officialSourceUrl: 'https://www.indiacode.nic.in/',
          documentVerified: false,
          caseIdentityVerified: false,
          relevantParagraphsVerified: false,
          subsequentTreatmentChecked: false,
          verifiedParagraphRefs: [],
          reviewerId: 'test',
          reviewedAt: '2026-12-20T00:00:00Z',
        },
      }),
      signal: AbortSignal.timeout(10000),
    });
    assert.equal(res.status, 422);
    assert.match(res.headers.get('cache-control') || '', /no-store/i);
  });

  it('POST /api/legal-verification rejects good_law, blocks unencrypted client notes, and marks briefs non-filing-ready', async () => {
    const goodLawRes = await fetch(`${BASE_URL}/api/legal-verification`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'validate_treatment', status: 'good_law', evidenceCount: 0 }),
      signal: AbortSignal.timeout(10000),
    });
    assert.equal(goodLawRes.status, 422);

    const storageRes = await fetch(`${BASE_URL}/api/legal-verification`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'check_storage_policy',
        recordType: 'client_note',
        containsConfidentialClientData: true,
        isEncrypted: false,
      }),
      signal: AbortSignal.timeout(10000),
    });
    assert.equal(storageRes.status, 422);

    const briefRes = await fetch(`${BASE_URL}/api/legal-verification`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'evaluate_brief_export',
        items: [{ id: 'd1', title: 'Unverified Draft', editorialStage: 'draft' }],
      }),
      signal: AbortSignal.timeout(10000),
    });
    assert.equal(briefRes.status, 200);
    const brief = (await briefRes.json()) as { filingReady: boolean; excludedUnverifiedIds: string[] };
    assert.equal(brief.filingReady, false);
    assert.deepEqual(brief.excludedUnverifiedIds, ['d1']);
  });

  it('GET /law-comparison renders Phase 41 Bidirectional Statutory Engine', async () => {
    const res = await fetch(`${BASE_URL}/law-comparison`, { signal: AbortSignal.timeout(15000) });
    assert.equal(res.status, 200);
    const html = await res.text();
    assert.match(html, /Bidirectional Criminal Statute Lookup/);
    assert.match(html, /4-Way Correspondence/);
  });
});
