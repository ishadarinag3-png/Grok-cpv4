import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { resolveIntegrationBaseUrl } from './_base-url';

const BASE_URL = resolveIntegrationBaseUrl();

describe('Phase 56 — Intelligent Legal Drafting Studio HTTP Integration', () => {
  it('GET /drafting-studio renders with HTTP 200, noindex, and non-filing-ready disclaimer', async () => {
    const res = await fetch(`${BASE_URL}/drafting-studio`, { signal: AbortSignal.timeout(15000) });
    assert.equal(res.status, 200);
    const html = await res.text();
    assert.match(html, /Intelligent Legal Drafting Studio/);
    assert.match(html, /NOT READY FOR COURT FILING/);
    assert.match(html, /noindex/);
  });

  it('GET /api/drafting-studio returns templates, forums, and memory-only storage policy with no-store', async () => {
    const res = await fetch(`${BASE_URL}/api/drafting-studio`, { signal: AbortSignal.timeout(10000) });
    assert.equal(res.status, 200);
    assert.match(res.headers.get('cache-control') || '', /no-store/i);
    const data = (await res.json()) as { ok: boolean; filingReadyAllowed: boolean; templates: unknown[] };
    assert.equal(data.ok, true);
    assert.equal(data.filingReadyAllowed, false);
    assert.equal(data.templates.length, 3);
  });

  it('POST /api/drafting-studio compiles synthetic draft as filingReady: false and rejects filingReady: true bypass attempts', async () => {
    const bypassRes = await fetch(`${BASE_URL}/api/drafting-studio`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ templateId: 'anticipatory-bail', filingReady: true }),
      signal: AbortSignal.timeout(10000),
    });
    assert.equal(bypassRes.status, 422);

    const okRes = await fetch(`${BASE_URL}/api/drafting-studio`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        templateId: 'anticipatory-bail',
        forumId: 'sangrur-sessions',
        language: 'bilingual',
        petitionerAlias: 'Applicant A (Synthetic)',
        respondentAlias: 'State of Punjab',
        firReference: 'SYN-01/2026',
        policeStation: 'PS Sunam',
        briefFacts: 'Synthetic practice facts',
        reliefGrounds: 'Synthetic practice grounds',
      }),
      signal: AbortSignal.timeout(10000),
    });
    assert.equal(okRes.status, 200);
    const compiled = (await okRes.json()) as { ok: boolean; readiness: { filingReady: boolean } };
    assert.equal(compiled.ok, true);
    assert.equal(compiled.readiness.filingReady, false);
  });
});
