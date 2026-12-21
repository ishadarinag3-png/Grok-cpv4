import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { resolveIntegrationBaseUrl } from './_base-url';

const BASE_URL = resolveIntegrationBaseUrl();

describe('Phase 43 — Evidence-Backed Precedent Intelligence Live HTTP Integration', () => {
  test('GET /api/precedent-intelligence returns evidence chains, enforces privacy policy, and rejects derivedStatus=good_law with 422', async () => {
    const res = await fetch(`${BASE_URL}/api/precedent-intelligence?caseId=prec-sample-bail-checklist`, {
      signal: AbortSignal.timeout(10000),
    });
    assert.equal(res.status, 200);
    assert.equal(res.headers.get('cache-control'), 'no-store');

    const data = (await res.json()) as {
      ok: boolean;
      chains: Array<{ caseId: string; derivedStatus: string; citedByLinks: Array<{ sourceReference: string }> }>;
      storagePolicy: { unencryptedClientNotesAllowed: boolean };
    };
    assert.equal(data.ok, true);
    assert.equal(data.chains.length, 1);
    assert.equal(data.chains[0].caseId, 'prec-sample-bail-checklist');
    assert.equal(data.chains[0].derivedStatus, 'distinguished');
    assert.ok(data.chains[0].citedByLinks.length >= 1);
    assert.equal(data.storagePolicy.unencryptedClientNotesAllowed, false);

    const badRes = await fetch(`${BASE_URL}/api/precedent-intelligence?derivedStatus=good_law`, {
      signal: AbortSignal.timeout(10000),
    });
    assert.equal(badRes.status, 422);
    assert.equal(badRes.headers.get('cache-control'), 'no-store');
  });

  test('POST /api/precedent-intelligence rejects evidence-free links, good_law, and URL-only verification with 422, and accepts complete 4-part evidence with 200', async () => {
    const missingEvidence = await fetch(`${BASE_URL}/api/precedent-intelligence`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        citingCaseId: 'sample-j-01',
        targetCaseId: 'sample-j-02',
        relationshipType: 'distinguished',
        sourceReference: '',
        paragraphOrExcerptRef: '',
        verificationRecordId: '',
        reviewerId: 'sole-owner',
        reviewedAt: '2026-12-20T00:00:00.000Z',
      }),
      signal: AbortSignal.timeout(10000),
    });
    assert.equal(missingEvidence.status, 422);
    assert.equal(missingEvidence.headers.get('cache-control'), 'no-store');

    const goodLaw = await fetch(`${BASE_URL}/api/precedent-intelligence`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        citingCaseId: 'sample-j-01',
        targetCaseId: 'sample-j-02',
        relationshipType: 'good_law',
        sourceReference: 'https://highcourtchd.gov.in/sample.pdf',
        paragraphOrExcerptRef: 'Para 4',
        verificationRecordId: 'ver-1',
        reviewerId: 'sole-owner',
        reviewedAt: '2026-12-20T00:00:00.000Z',
      }),
      signal: AbortSignal.timeout(10000),
    });
    assert.equal(goodLaw.status, 422);

    const urlOnly = await fetch(`${BASE_URL}/api/precedent-intelligence`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        citingCaseId: 'sample-j-01',
        targetCaseId: 'sample-j-02',
        relationshipType: 'distinguished',
        sourceReference: 'https://highcourtchd.gov.in/sample.pdf',
        paragraphOrExcerptRef: 'Para 14',
        verificationRecordId: 'ver-2',
        reviewerId: 'sole-owner',
        reviewedAt: '2026-12-20T00:00:00.000Z',
        fourPartVerification: {
          officialSourceUrl: 'https://highcourtchd.gov.in/sample.pdf',
          documentVerified: false,
          caseIdentityVerified: false,
          relevantParagraphsVerified: false,
          subsequentTreatmentChecked: false,
          verifiedParagraphRefs: [],
          reviewerId: 'sole-owner',
          reviewedAt: '2026-12-20T00:00:00.000Z',
        },
      }),
      signal: AbortSignal.timeout(10000),
    });
    assert.equal(urlOnly.status, 422);

    const valid = await fetch(`${BASE_URL}/api/precedent-intelligence`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        citingCaseId: 'sample-j-01',
        targetCaseId: 'sample-j-02',
        relationshipType: 'positively_verified_with_evidence',
        sourceReference: 'https://highcourtchd.gov.in/verified-sample.pdf',
        paragraphOrExcerptRef: 'Para 14 — Explicitly affirms transitional savings principle',
        verificationRecordId: 'ver-2026-101',
        reviewerId: 'sole-owner-01',
        reviewedAt: '2026-12-20T00:00:00.000Z',
        fourPartVerification: {
          officialSourceUrl: 'https://highcourtchd.gov.in/verified-sample.pdf',
          documentVerified: true,
          caseIdentityVerified: true,
          relevantParagraphsVerified: true,
          subsequentTreatmentChecked: true,
          verifiedParagraphRefs: ['Para 14'],
          reviewerId: 'sole-owner-01',
          reviewedAt: '2026-12-20T00:00:00.000Z',
        },
      }),
      signal: AbortSignal.timeout(10000),
    });
    assert.equal(valid.status, 200);
    assert.equal(valid.headers.get('cache-control'), 'no-store');
    const validData = (await valid.json()) as { ok: boolean; derivedStatusPreview: string };
    assert.equal(validData.ok, true);
    assert.equal(validData.derivedStatusPreview, 'positively_verified_with_evidence');
  });

  test('GET /precedent-intelligence renders SSR HTML with noindex robots meta', async () => {
    const res = await fetch(`${BASE_URL}/precedent-intelligence`, {
      signal: AbortSignal.timeout(10000),
    });
    assert.equal(res.status, 200);
    const html = await res.text();
    assert.ok(html.includes('noindex'), 'Expected noindex metadata on /precedent-intelligence');
    assert.ok(html.includes('Precedent Intelligence'), 'Expected Precedent Intelligence heading');
  });
});
