import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { resolveIntegrationBaseUrl } from './_base-url';

const BASE_URL = resolveIntegrationBaseUrl();

describe('Phase 46 — Punjab Legal News & Judgment Intelligence Centre Live HTTP Integration', () => {
  test('GET /api/punjab-legal-updates returns filtered synthetic demo items, facet counts, storage policy, and rejects treatment=good_law with 422', async () => {
    const res = await fetch(`${BASE_URL}/api/punjab-legal-updates?court=phhc&topic=bail`, {
      signal: AbortSignal.timeout(10000),
    });
    assert.equal(res.status, 200);
    assert.equal(res.headers.get('cache-control'), 'no-store');

    const data = (await res.json()) as {
      ok: boolean;
      items: Array<{ id: string; court: string; syntheticDemoRecord: boolean; editorialStage: string }>;
      facets: { byCourt: Record<string, number>; byTopic: Record<string, number>; byStage: Record<string, number> };
      storagePolicy: { unencryptedClientNotesAllowed: boolean; nonSensitiveDigestPrefsAllowed: boolean };
    };
    assert.equal(data.ok, true);
    assert.ok(data.items.length >= 1);
    assert.ok(data.items.every((item) => item.court === 'phhc' && item.syntheticDemoRecord === true));
    assert.equal(data.storagePolicy.unencryptedClientNotesAllowed, false);
    assert.equal(data.storagePolicy.nonSensitiveDigestPrefsAllowed, true);
    assert.ok(typeof data.facets.byCourt.phhc === 'number');

    const badRes = await fetch(`${BASE_URL}/api/punjab-legal-updates?treatment=good_law`, {
      signal: AbortSignal.timeout(10000),
    });
    assert.equal(badRes.status, 422);
    assert.equal(badRes.headers.get('cache-control'), 'no-store');
  });

  test('POST /api/punjab-legal-updates rejects URL-only verification, good_law, stage skip, and non-owner with 422, and accepts complete Sole-Owner 4-part verification with 200', async () => {
    const urlOnly = await fetch(`${BASE_URL}/api/punjab-legal-updates`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        updateId: 'update-demo-phhc-bail-01',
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
          reviewerId: 'sole-owner',
          reviewedAt: '2026-12-20T01:05:00.000Z',
        },
      }),
      signal: AbortSignal.timeout(10000),
    });
    assert.equal(urlOnly.status, 422);
    assert.equal(urlOnly.headers.get('cache-control'), 'no-store');

    const stageSkip = await fetch(`${BASE_URL}/api/punjab-legal-updates`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        updateId: 'update-demo-phhc-bail-01',
        fromStage: 'draft',
        toStage: 'verified',
        actorIsSoleOwner: true,
        precedentTreatment: 'no_negative_treatment_found',
        verification: {
          officialSourceUrl: 'https://highcourtchd.gov.in/',
          documentVerified: true,
          caseIdentityVerified: true,
          relevantParagraphsVerified: true,
          subsequentTreatmentChecked: true,
          verifiedParagraphRefs: ['Para 8'],
          reviewerId: 'sole-owner',
          reviewedAt: '2026-12-20T01:05:00.000Z',
        },
      }),
      signal: AbortSignal.timeout(10000),
    });
    assert.equal(stageSkip.status, 422);

    const nonOwner = await fetch(`${BASE_URL}/api/punjab-legal-updates`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        updateId: 'update-demo-phhc-bail-01',
        fromStage: 'legal_review',
        toStage: 'verified',
        actorIsSoleOwner: false,
        precedentTreatment: 'no_negative_treatment_found',
        verification: {
          officialSourceUrl: 'https://highcourtchd.gov.in/',
          documentVerified: true,
          caseIdentityVerified: true,
          relevantParagraphsVerified: true,
          subsequentTreatmentChecked: true,
          verifiedParagraphRefs: ['Para 8'],
          reviewerId: 'guest-editor',
          reviewedAt: '2026-12-20T01:05:00.000Z',
        },
      }),
      signal: AbortSignal.timeout(10000),
    });
    assert.equal(nonOwner.status, 422);

    const valid = await fetch(`${BASE_URL}/api/punjab-legal-updates`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        updateId: 'update-demo-phhc-bail-01',
        fromStage: 'legal_review',
        toStage: 'verified',
        actorIsSoleOwner: true,
        precedentTreatment: 'positively_verified_with_evidence',
        evidenceCount: 1,
        verification: {
          officialSourceUrl: 'https://highcourtchd.gov.in/',
          documentVerified: true,
          caseIdentityVerified: true,
          relevantParagraphsVerified: true,
          subsequentTreatmentChecked: true,
          verifiedParagraphRefs: ['Para 14'],
          reviewerId: 'sole-owner-advocate',
          reviewedAt: '2026-12-20T01:05:00.000Z',
        },
      }),
      signal: AbortSignal.timeout(10000),
    });
    assert.equal(valid.status, 200);
    assert.equal(valid.headers.get('cache-control'), 'no-store');
    const validBody = (await valid.json()) as { ok: boolean; resultingStage: string };
    assert.equal(validBody.ok, true);
    assert.equal(validBody.resultingStage, 'verified');
  });

  test('GET /legal-updates renders the Phase 46 Punjab Legal News & Judgment Intelligence Centre page', async () => {
    const res = await fetch(`${BASE_URL}/legal-updates`, {
      signal: AbortSignal.timeout(10000),
    });
    assert.equal(res.status, 200);
    const html = await res.text();
    assert.match(html, /Punjab Legal News/i);
    assert.match(html, /SYNTHETIC EDITORIAL DEMO/i);
  });
});
