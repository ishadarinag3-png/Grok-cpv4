import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

const BASE_URL = process.env.SMOKE_BASE_URL || process.env.CLPAV4_BASE_URL || 'http://127.0.0.1:3000';

describe('Phase 58 & 59 — FIR, Charge-Sheet & Evidence Analysis HTTP Integration', () => {
  it('GET /api/fir-evidence-analysis returns fictional dossiers, glossary, and privacy policy with no-store', async () => {
    const res = await fetch(`${BASE_URL}/api/fir-evidence-analysis`, {
      signal: AbortSignal.timeout(10000),
    });
    assert.equal(res.status, 200);
    assert.equal(res.headers.get('cache-control'), 'no-store');
    const data = await res.json();
    assert.equal(data.ok, true);
    assert.equal(data.unencryptedClientNotesAllowed, false);
    assert.equal(data.filingReadyAllowed, false);
    assert.ok(Array.isArray(data.dossiers) && data.dossiers.length >= 2);
    assert.ok(Array.isArray(data.glossary) && data.glossary.length >= 6);
    assert.equal(data.dossiers[0].syntheticCaseFile, true);
    assert.equal(data.dossiers[0].editorialStage, 'draft');
  });

  it('POST /api/fir-evidence-analysis rejects filingReady: true and unencrypted localStorage persistence with HTTP 422', async () => {
    const filingRes = await fetch(`${BASE_URL}/api/fir-evidence-analysis`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        dossierId: 'dossier-sangrur-cheating-01',
        filingReady: true,
      }),
      signal: AbortSignal.timeout(10000),
    });
    assert.equal(filingRes.status, 422);
    assert.equal(filingRes.headers.get('cache-control'), 'no-store');

    const storageRes = await fetch(`${BASE_URL}/api/fir-evidence-analysis`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        dossierId: 'dossier-sangrur-cheating-01',
        persistToUnencryptedLocalStorage: true,
        containsConfidentialClientData: true,
      }),
      signal: AbortSignal.timeout(10000),
    });
    assert.equal(storageRes.status, 422);
    assert.equal(storageRes.headers.get('cache-control'), 'no-store');
  });

  it('POST /api/fir-evidence-analysis returns contradiction matrix and non-filing-ready brief summary', async () => {
    const res = await fetch(`${BASE_URL}/api/fir-evidence-analysis`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        dossierId: 'dossier-sunam-recovery-cctv-02',
        customNote: 'CCTV hash missing from BSA 63 certificate and witness 180 BNSS contradicts site plan.',
        includeBriefExport: true,
        language: 'bilingual',
      }),
      signal: AbortSignal.timeout(10000),
    });
    assert.equal(res.status, 200);
    assert.equal(res.headers.get('cache-control'), 'no-store');
    const data = await res.json();
    assert.equal(data.ok, true);
    assert.ok(Array.isArray(data.analysis.contradictions) && data.analysis.contradictions.length >= 4);
    assert.ok(data.analysis.customNoteFindings.length >= 1);
    assert.equal(data.briefExport.readiness.filingReady, false);
    assert.equal(data.briefExport.readiness.requiresAdvocateVerification, true);
  });
});
