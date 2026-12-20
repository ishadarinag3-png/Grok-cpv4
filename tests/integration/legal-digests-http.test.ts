import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

const BASE_URL = process.env.SMOKE_BASE_URL || process.env.CLPAV4_BASE_URL || 'http://127.0.0.1:3000';

describe('Phase 47 & 48 — Personalised Legal Digests & Bilingual Punjabi-English Hub HTTP Integration', () => {
  it('GET /api/legal-digests returns default digest, bilingual lexicon, categories, and hard-locked policy with no-store', async () => {
    const res = await fetch(`${BASE_URL}/api/legal-digests?q=zamanat&court=phhc&cadence=weekly`, {
      signal: AbortSignal.timeout(10000),
    });
    assert.equal(res.status, 200);
    assert.equal(res.headers.get('cache-control'), 'no-store');
    const data = await res.json();
    assert.equal(data.ok, true);
    assert.equal(data.policy.paidAiEnabled, false);
    assert.equal(data.policy.paymentProcessingEnabled, false);
    assert.equal(data.policy.unencryptedClientNotesAllowed, false);
    assert.equal(data.policy.filingReadyAllowed, false);
    assert.equal(data.digest.exportReadiness.filingReady, false);
    assert.equal(data.digest.syntheticDemoBadge, 'DRAFT · SYNTHETIC DEMO');
    assert.ok(Array.isArray(data.lexicon) && data.lexicon.length >= 1);
    assert.ok(data.lexicon.some((e: { id: string }) => e.id === 'lex-anticipatory-bail'));
  });

  it('POST /api/legal-digests rejects paidAiEnabled, filingReady, or unencrypted confidential client notes with HTTP 422', async () => {
    const aiRes = await fetch(`${BASE_URL}/api/legal-digests`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'compile_digest',
        paidAiEnabled: true,
      }),
      signal: AbortSignal.timeout(10000),
    });
    assert.equal(aiRes.status, 422);
    assert.equal(aiRes.headers.get('cache-control'), 'no-store');

    const filingRes = await fetch(`${BASE_URL}/api/legal-digests`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'compile_digest',
        filingReady: true,
      }),
      signal: AbortSignal.timeout(10000),
    });
    assert.equal(filingRes.status, 422);

    const storageRes = await fetch(`${BASE_URL}/api/legal-digests`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'compile_digest',
        recordType: 'client_note',
        containsConfidentialClientData: true,
        isEncrypted: false,
      }),
      signal: AbortSignal.timeout(10000),
    });
    assert.equal(storageRes.status, 422);
  });

  it('POST /api/legal-digests compiles a personalised digest and searches bilingual courtroom lexicon', async () => {
    const digestRes = await fetch(`${BASE_URL}/api/legal-digests`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'compile_digest',
        courts: ['phhc', 'sangrur-sunam-district'],
        topics: ['bail', 'electronic-evidence'],
        cadence: 'daily',
        language: 'en-pa',
      }),
      signal: AbortSignal.timeout(10000),
    });
    assert.equal(digestRes.status, 200);
    assert.equal(digestRes.headers.get('cache-control'), 'no-store');
    const digestData = await digestRes.json();
    assert.equal(digestData.ok, true);
    assert.equal(digestData.digest.exportReadiness.filingReady, false);
    assert.equal(digestData.digest.cadence, 'daily');
    assert.ok(digestData.digest.items.length >= 1);

    const lexRes = await fetch(`${BASE_URL}/api/legal-digests`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'search_lexicon',
        query: 'ਬਰਾਮਦਗੀ ਮੀਮੋ',
        category: 'evidence-trial',
      }),
      signal: AbortSignal.timeout(10000),
    });
    assert.equal(lexRes.status, 200);
    const lexData = await lexRes.json();
    assert.equal(lexData.ok, true);
    assert.ok(lexData.results.some((r: { id: string }) => r.id === 'lex-recovery-memo'));
  });
});
