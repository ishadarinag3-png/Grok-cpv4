import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

const BASE_URL = process.env.SMOKE_BASE_URL || process.env.INTEGRATION_BASE_URL || process.env.CLPAV4_BASE_URL || 'http://127.0.0.1:3000';

describe('Phase 49 — Punjab Practice Bulletin live HTTP API', () => {
  it('GET /api/punjab-practice-bulletin returns synthetic bulletins, policy locks, and compiled brief preview', async () => {
    const res = await fetch(`${BASE_URL}/api/punjab-practice-bulletin`);
    assert.equal(res.status, 200);
    const data = await res.json();
    assert.equal(data.ok, true);
    assert.ok(Array.isArray(data.items) && data.items.length >= 3);
    assert.equal(data.editorialPolicy.filingReadyAlwaysFalse, true);
    assert.equal(data.editorialPolicy.goodLawForbidden, true);
    assert.equal(data.editorialPolicy.paidAiEnabled, false);
    assert.equal(data.storagePolicy.clientNoteLocalStorageAllowed, false);

    const firstId = data.items[0].id;
    const compileRes = await fetch(`${BASE_URL}/api/punjab-practice-bulletin?compile=${encodeURIComponent(firstId)}&lang=bilingual`);
    assert.equal(compileRes.status, 200);
    const compiled = await compileRes.json();
    assert.equal(compiled.ok, true);
    assert.equal(compiled.brief.filingReady, false);
    assert.equal(compiled.brief.readiness.requiresAdvocateVerification, true);
  });

  it('GET /api/punjab-practice-bulletin rejects good_law query with HTTP 422', async () => {
    const res = await fetch(`${BASE_URL}/api/punjab-practice-bulletin?treatment=good_law`);
    assert.equal(res.status, 422);
    const data = await res.json();
    assert.equal(data.ok, false);
  });

  it('POST /api/punjab-practice-bulletin enforces Sole-Owner 3-stage editorial gate and rejects filingReady: true', async () => {
    const badFiling = await fetch(`${BASE_URL}/api/punjab-practice-bulletin`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'compile_brief',
        bulletinId: 'bulletin-sangrur-bnss-bail-01',
        language: 'en',
        filingReady: true,
      }),
    });
    assert.equal(badFiling.status, 422);

    const badNonOwner = await fetch(`${BASE_URL}/api/punjab-practice-bulletin`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'evaluate_transition',
        bulletinId: 'bulletin-phhc-bsa-electronic-02',
        targetStage: 'verified',
        actorIsSoleOwner: false,
        precedentTreatment: 'no_negative_treatment_found',
        evidenceCount: 0,
        verification: {
          officialSourceUrl: 'https://highcourtchd.gov.in/',
          documentVerified: true,
          caseIdentityVerified: true,
          relevantParagraphsVerified: true,
          verifiedParagraphRefs: ['para 10'],
          subsequentTreatmentChecked: true,
          reviewerId: 'guest',
          reviewedAt: '2026-12-20T00:00:00.000Z',
        },
      }),
    });
    assert.equal(badNonOwner.status, 422);

    const okTransition = await fetch(`${BASE_URL}/api/punjab-practice-bulletin`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'evaluate_transition',
        bulletinId: 'bulletin-phhc-bsa-electronic-02',
        targetStage: 'verified',
        actorIsSoleOwner: true,
        precedentTreatment: 'no_negative_treatment_found',
        evidenceCount: 0,
        verification: {
          officialSourceUrl: 'https://highcourtchd.gov.in/',
          documentVerified: true,
          caseIdentityVerified: true,
          relevantParagraphsVerified: true,
          verifiedParagraphRefs: ['para 10', 'para 15'],
          subsequentTreatmentChecked: true,
          reviewerId: 'owner-shergill',
          reviewedAt: '2026-12-20T00:00:00.000Z',
        },
      }),
    });
    assert.equal(okTransition.status, 200);
    const okData = await okTransition.json();
    assert.equal(okData.ok, true);
    assert.equal(okData.resultingStage, 'verified');
    assert.equal(okData.filingReady, false);
  });
});
