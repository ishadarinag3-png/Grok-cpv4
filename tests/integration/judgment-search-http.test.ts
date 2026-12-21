import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { resolveIntegrationBaseUrl } from './_base-url';

const BASE_URL = resolveIntegrationBaseUrl();

describe('Phase 42 — Advanced Judgment & Citation Search Live HTTP Integration', () => {
  test('GET /api/judgment-search returns indexed records, facet counts, privacy policy, and rejects treatment=good_law with 422', async () => {
    const res = await fetch(`${BASE_URL}/api/judgment-search?court=phhc&yearFrom=2024&yearTo=2025`, {
      signal: AbortSignal.timeout(10000),
    });
    assert.equal(res.status, 200);
    assert.equal(res.headers.get('cache-control'), 'no-store');

    const data = (await res.json()) as {
      ok: boolean;
      results: Array<{ id: string; courtKey: string; precedentTreatment: string; editorialStage: string }>;
      facets: { courts: Record<string, number> };
      storagePolicy: { unencryptedClientNotesAllowed: boolean };
    };
    assert.equal(data.ok, true);
    assert.ok(data.results.length >= 2);
    assert.ok(data.results.every((r) => r.courtKey === 'phhc' && r.precedentTreatment !== 'good_law'));
    assert.equal(data.storagePolicy.unencryptedClientNotesAllowed, false);

    const badRes = await fetch(`${BASE_URL}/api/judgment-search?treatment=good_law`, {
      signal: AbortSignal.timeout(10000),
    });
    assert.equal(badRes.status, 422);
    assert.equal(badRes.headers.get('cache-control'), 'no-store');
  });

  test('POST /api/judgment-search enforces 4-part verification, rejects good_law & URL-only verification with 422, and accepts complete sole-owner payload', async () => {
    const urlOnlyRes = await fetch(`${BASE_URL}/api/judgment-search`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        recordId: 'sample-j-01',
        fromStage: 'legal_review',
        toStage: 'verified',
        actorIsSoleOwner: true,
        precedentTreatment: 'no_negative_treatment_found',
        verification: {
          officialSourceUrl: 'https://highcourtchd.gov.in/',
          documentVerified: false,
          caseIdentityVerified: false,
          relevantParagraphsVerified: false,
          subsequentTreatmentChecked: false,
          verifiedParagraphRefs: [],
          reviewerId: 'owner-1',
          reviewedAt: '2026-12-20T00:00:00.000Z',
        },
        precedentRelationships: [],
      }),
      signal: AbortSignal.timeout(10000),
    });
    assert.equal(urlOnlyRes.status, 422);
    assert.equal(urlOnlyRes.headers.get('cache-control'), 'no-store');

    const goodLawRes = await fetch(`${BASE_URL}/api/judgment-search`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        recordId: 'sample-j-01',
        fromStage: 'legal_review',
        toStage: 'verified',
        actorIsSoleOwner: true,
        precedentTreatment: 'good_law',
        precedentRelationships: [],
      }),
      signal: AbortSignal.timeout(10000),
    });
    assert.equal(goodLawRes.status, 422);

    const validRes = await fetch(`${BASE_URL}/api/judgment-search`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        recordId: 'sample-j-01',
        fromStage: 'legal_review',
        toStage: 'verified',
        actorIsSoleOwner: true,
        precedentTreatment: 'positively_verified_with_evidence',
        verification: {
          officialSourceUrl: 'https://highcourtchd.gov.in/sample.pdf',
          documentVerified: true,
          caseIdentityVerified: true,
          relevantParagraphsVerified: true,
          subsequentTreatmentChecked: true,
          verifiedParagraphRefs: ['Para 14'],
          reviewerId: 'owner-sole-1',
          reviewedAt: '2026-12-20T00:00:00.000Z',
        },
        precedentRelationships: [
          {
            citingCaseId: 'citing-case-01',
            targetCaseId: 'sample-j-01',
            relationshipType: 'positively_verified_with_evidence',
            sourceReference: 'https://highcourtchd.gov.in/citing.pdf',
            paragraphOrExcerptRef: 'Para 9',
            verificationRecordId: 'ver-001',
            reviewerId: 'owner-sole-1',
            reviewedAt: '2026-12-20T00:00:00.000Z',
          },
        ],
      }),
      signal: AbortSignal.timeout(10000),
    });
    assert.equal(validRes.status, 200);
    assert.equal(validRes.headers.get('cache-control'), 'no-store');
    const validData = (await validRes.json()) as { ok: boolean; isPositivelyVerified: boolean };
    assert.equal(validData.ok, true);
    assert.equal(validData.isPositivelyVerified, true);
  });

  test('GET /judgment-search renders SSR HTML with noindex robots meta', async () => {
    const res = await fetch(`${BASE_URL}/judgment-search`, {
      signal: AbortSignal.timeout(10000),
    });
    assert.equal(res.status, 200);
    const html = await res.text();
    assert.ok(html.includes('noindex'), 'Expected noindex metadata on /judgment-search');
    assert.ok(html.includes('Judgment'), 'Expected Judgment Search heading');
  });
});
