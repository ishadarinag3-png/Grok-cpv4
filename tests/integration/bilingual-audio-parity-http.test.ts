import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

const BASE_URL = process.env.SMOKE_BASE_URL || process.env.INTEGRATION_BASE_URL || process.env.CLPAV4_BASE_URL || 'http://127.0.0.1:3000';

async function post(body: unknown) {
  return fetch(`${BASE_URL}/api/bilingual-audio-parity`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
}

describe('Phase 52 — Bilingual Audio Parity live HTTP API', () => {
  it('GET /api/bilingual-audio-parity returns parity report, narration items, locales and hard locks', async () => {
    const res = await fetch(`${BASE_URL}/api/bilingual-audio-parity`);
    assert.equal(res.status, 200);
    assert.equal(res.headers.get('cache-control'), 'no-store');
    const data = await res.json();
    assert.equal(data.ok, true);
    assert.equal(data.parityReport.phase, 52);
    assert.equal(data.parityReport.modules.length, 4);
    assert.ok(Array.isArray(data.narrationItems) && data.narrationItems.length >= 5);
    assert.deepEqual(data.supportedLocales, ['en-IN', 'pa-IN', 'hi-IN', 'en-pa']);
    assert.equal(data.policy.externalTtsEnabled, false);
    assert.equal(data.policy.paidAiEnabled, false);
    assert.equal(data.policy.paymentProcessingEnabled, false);
    assert.equal(data.policy.goodLawAllowed, false);
    assert.equal(data.policy.filingReady, false);
    assert.equal(data.policy.unencryptedClientNotesAllowed, false);
  });

  it('GET /legal-digests renders the Phase 52 bilingual audio parity anchor', async () => {
    const res = await fetch(`${BASE_URL}/legal-digests`);
    assert.equal(res.status, 200);
    const html = await res.text();
    assert.match(html, /id="bilingual-audio-parity"/);
  });

  it('POST build_narration returns local narration payloads for EN, PA, HI and EN+PA', async () => {
    const list = await (await fetch(`${BASE_URL}/api/bilingual-audio-parity`)).json();
    const itemId = list.narrationItems[0].id;
    for (const locale of ['en-IN', 'pa-IN', 'hi-IN', 'en-pa']) {
      const res = await post({ action: 'build_narration', itemId, locale, rate: 1.15 });
      assert.equal(res.status, 200);
      const data = await res.json();
      assert.equal(data.ok, true);
      assert.equal(data.narration.externalTtsEnabled, false);
      assert.equal(data.narration.filingReady, false);
      assert.equal(data.narration.speechRate, 1.15);
      assert.ok(data.narration.script.length > 0);
    }
  });

  it('POST compile_study_sheet returns FILING-READY: FALSE sheet with advocate checklist', async () => {
    const list = await (await fetch(`${BASE_URL}/api/bilingual-audio-parity`)).json();
    const res = await post({ action: 'compile_study_sheet', itemId: list.narrationItems[0].id, locale: 'en-pa' });
    assert.equal(res.status, 200);
    const data = await res.json();
    assert.equal(data.filingReady, false);
    assert.match(data.studySheet.text, /FILING-READY: FALSE/);
    assert.ok(data.studySheet.readiness.mandatoryChecklist.length >= 4);
  });

  it('POST validate_storage allows non-sensitive UI preferences', async () => {
    const res = await post({ action: 'validate_storage', recordType: 'ui_preference', value: 'narration-rate:1.0' });
    assert.equal(res.status, 200);
    const data = await res.json();
    assert.equal(data.storageDecision.allowed, true);
  });

  it('POST rejects forbidden payloads with HTTP 422', async () => {
    const forbidden = [
      { action: 'build_narration', itemId: 'x', externalTtsEnabled: true },
      { action: 'build_narration', itemId: 'x', paidAiEnabled: true },
      { action: 'build_narration', itemId: 'x', precedentTreatment: 'good_law' },
      { action: 'compile_study_sheet', itemId: 'x', filingReady: true },
      { action: 'validate_storage', recordType: 'client_note', value: 'note', isEncrypted: false },
      { action: 'validate_storage', dataKind: 'case_file_note', value: 'note', isEncrypted: false },
      { action: 'validate_storage', recordType: 'ui_preference', value: 'confidential client note for accused' },
      { action: 'build_narration', itemId: 'does-not-exist', locale: 'en-IN' },
      { action: 'unknown_action' },
    ];
    for (const body of forbidden) {
      const res = await post(body);
      assert.equal(res.status, 422, 'expected 422 for ' + JSON.stringify(body));
      const data = await res.json();
      assert.equal(data.ok, false);
      assert.equal(data.filingReady, false);
    }
    const badJson = await fetch(`${BASE_URL}/api/bilingual-audio-parity`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: '{not json',
    });
    assert.equal(badJson.status, 422);
  });
});
