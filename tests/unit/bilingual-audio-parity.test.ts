import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  BILINGUAL_AUDIO_PARITY_POLICY,
  SUPPORTED_NARRATION_LOCALES,
  buildAccessibleNarrationPayload,
  clampSpeechRate,
  compileBilingualAudioStudySheet,
  evaluateBilingualParityReport,
  hasDevanagariScript,
  hasGurmukhiScript,
  listNarrationItems,
  validateBilingualAudioRequest,
} from '../../lib/bilingual-audio-parity';
import { STATUTORY_CORRESPONDENCE_CATEGORIES } from '../../lib/legal-verification';

describe('Phase 52 — Bilingual Punjabi/Hindi & Audio Accessibility Parity', () => {
  it('detects Gurmukhi and Devanagari scripts deterministically', () => {
    assert.equal(hasGurmukhiScript('ਅਗਾਊਂ ਜ਼ਮਾਨਤ'), true);
    assert.equal(hasGurmukhiScript('anticipatory bail'), false);
    assert.equal(hasGurmukhiScript('अग्रिम जमानत'), false);
    assert.equal(hasGurmukhiScript(''), false);
    assert.equal(hasDevanagariScript('अग्रिम जमानत'), true);
    assert.equal(hasDevanagariScript('ਅਗਾਊਂ ਜ਼ਮਾਨਤ'), false);
    assert.equal(hasDevanagariScript('123'), false);
  });

  it('audits live Gurmukhi/Devanagari script parity across academy modules', () => {
    const report = evaluateBilingualParityReport();
    assert.equal(report.phase, 52);
    const ids = report.modules.map((m) => m.moduleId).sort();
    assert.deepEqual(ids, [
      'bilingual-legal-terms',
      'navigation-groups',
      'punjab-practice-bulletins',
      'statutory-comparisons',
    ]);
    for (const mod of report.modules) {
      assert.ok(mod.totalFields > 0, mod.moduleId + ' should audit fields');
      assert.ok(mod.gurmukhiParityPercent >= 0 && mod.gurmukhiParityPercent <= 100);
      assert.ok(mod.devanagariParityPercent >= 0 && mod.devanagariParityPercent <= 100);
    }
    const byId = Object.fromEntries(report.modules.map((m) => [m.moduleId, m]));
    for (const id of ['bilingual-legal-terms', 'statutory-comparisons', 'punjab-practice-bulletins']) {
      assert.equal(byId[id].gurmukhiParityPercent, 100, id + ' Gurmukhi parity');
      assert.equal(byId[id].devanagariParityPercent, 100, id + ' Devanagari parity');
    }
    assert.ok(report.overallGurmukhiParityPercent > 0 && report.overallGurmukhiParityPercent <= 100);
    assert.ok(report.overallDevanagariParityPercent > 0 && report.overallDevanagariParityPercent <= 100);
    assert.deepEqual(evaluateBilingualParityReport(), report);
    assert.deepEqual(Object.keys(report.correspondenceBadges).sort(), [...STATUTORY_CORRESPONDENCE_CATEGORIES].sort());
    for (const cat of STATUTORY_CORRESPONDENCE_CATEGORIES) {
      assert.ok(hasGurmukhiScript(report.correspondenceBadges[cat].pa));
      assert.ok(hasDevanagariScript(report.correspondenceBadges[cat].hi));
      assert.ok(report.correspondenceCounts[cat] >= 0);
    }
    assert.equal(report.policy.externalTtsEnabled, false);
    assert.equal(report.policy.filingReady, false);
    assert.equal(report.policy.goodLawAllowed, false);
  });

  it('lists selectable narration items from statutory comparisons and bilingual legal terms with correspondence badges', () => {
    const items = listNarrationItems();
    assert.ok(items.some((i) => i.kind === 'statutory_mapping'));
    assert.ok(items.some((i) => i.kind === 'bilingual_legal_term'));
    for (const item of items) {
      assert.ok(item.id.length > 0);
      assert.ok(item.title.en.length > 0);
      for (const c of item.correspondence) {
        assert.ok((STATUTORY_CORRESPONDENCE_CATEGORIES as readonly string[]).includes(c));
      }
    }
    assert.deepEqual([...SUPPORTED_NARRATION_LOCALES], ['en-IN', 'pa-IN', 'hi-IN', 'en-pa']);
  });

  it('clamps speech rate to 0.75–1.5 and defaults invalid input to 1.0', () => {
    assert.equal(clampSpeechRate(0.1), 0.75);
    assert.equal(clampSpeechRate(3), 1.5);
    assert.equal(clampSpeechRate(1.15), 1.15);
    assert.equal(clampSpeechRate(undefined), 1);
    assert.equal(clampSpeechRate('fast'), 1);
  });

  it('builds EN / PA / HI / EN+PA local narration scripts with hard safety locks', () => {
    const item = listNarrationItems().find((i) => i.kind === 'statutory_mapping')!;
    const en = buildAccessibleNarrationPayload({ itemId: item.id, locale: 'en-IN', rate: 1.25 });
    assert.equal(en.ok, true);
    assert.equal(en.speechRate, 1.25);
    assert.equal(en.segments[0].lang, 'en-IN');

    const pa = buildAccessibleNarrationPayload({ itemId: item.id, locale: 'pa-IN' });
    assert.equal(pa.ok, true);
    assert.ok(pa.segments.every((s) => s.lang === 'pa-IN'));
    assert.ok(hasGurmukhiScript(pa.script));

    const hi = buildAccessibleNarrationPayload({ itemId: item.id, locale: 'hi-IN' });
    assert.equal(hi.ok, true);
    assert.ok(hi.segments.every((s) => s.lang === 'hi-IN'));
    assert.ok(hasDevanagariScript(hi.script));

    const both = buildAccessibleNarrationPayload({ itemId: item.id, locale: 'en-pa', rate: 9 });
    assert.equal(both.ok, true);
    assert.equal(both.speechRate, 1.5);
    assert.deepEqual(both.segments.map((s) => s.lang), ['en-IN', 'pa-IN']);

    for (const p of [en, pa, hi, both]) {
      assert.equal(p.engine, 'browser-speechSynthesis');
      assert.equal(p.localOnly, true);
      assert.equal(p.externalTtsEnabled, false);
      assert.equal(p.paidAiEnabled, false);
      assert.equal(p.paymentProcessingEnabled, false);
      assert.equal(p.goodLawAllowed, false);
      assert.equal(p.filingReady, false);
      assert.match(p.speechSynthesisGuidance, /speechSynthesis/);
      assert.doesNotMatch(p.script, /good_law/);
      assert.ok(p.correspondence.length >= 1);
      assert.ok(p.correspondenceBadge);
    }

    const term = listNarrationItems().find((i) => i.kind === 'bilingual_legal_term')!;
    const termPa = buildAccessibleNarrationPayload({ itemId: term.id, locale: 'pa-IN' });
    assert.equal(termPa.ok, true);
    assert.ok(hasGurmukhiScript(termPa.script));

    const missing = buildAccessibleNarrationPayload({ itemId: 'does-not-exist', locale: 'en-IN' });
    assert.equal(missing.ok, false);
  });

  it('rejects forbidden safety/ethics payloads and confidential storage attempts', () => {
    assert.equal(validateBilingualAudioRequest({ action: 'build_narration' }).ok, true);
    assert.equal(validateBilingualAudioRequest({ externalTtsEnabled: true }).ok, false);
    assert.equal(validateBilingualAudioRequest({ paidAiEnabled: true }).ok, false);
    assert.equal(validateBilingualAudioRequest({ paymentProcessingEnabled: true }).ok, false);
    assert.equal(validateBilingualAudioRequest({ precedentTreatment: 'good_law' }).ok, false);
    assert.equal(validateBilingualAudioRequest({ verificationStatus: 'good_law' }).ok, false);
    assert.equal(validateBilingualAudioRequest({ filingReady: true }).ok, false);
    assert.equal(
      validateBilingualAudioRequest({ action: 'validate_storage', recordType: 'client_note', isEncrypted: false }).ok,
      false
    );
    assert.equal(
      validateBilingualAudioRequest({ action: 'validate_storage', dataKind: 'case_file_note', isEncrypted: false }).ok,
      false
    );
    assert.equal(
      validateBilingualAudioRequest({ action: 'validate_storage', recordType: 'ui_preference', value: 'confidential client note' }).ok,
      false
    );
    assert.equal(
      validateBilingualAudioRequest({ action: 'validate_storage', recordType: 'ui_preference', value: 'call 9876543210' }).ok,
      false
    );
    assert.equal(
      validateBilingualAudioRequest({ action: 'validate_storage', recordType: 'ui_preference', value: 'speech-rate:1.15' }).ok,
      true
    );
    assert.equal(BILINGUAL_AUDIO_PARITY_POLICY.externalTtsEnabled, false);
    assert.equal(BILINGUAL_AUDIO_PARITY_POLICY.paidAiEnabled, false);
    assert.equal(BILINGUAL_AUDIO_PARITY_POLICY.paymentProcessingEnabled, false);
    assert.equal(BILINGUAL_AUDIO_PARITY_POLICY.goodLawAllowed, false);
    assert.equal(BILINGUAL_AUDIO_PARITY_POLICY.filingReady, false);
    assert.equal(BILINGUAL_AUDIO_PARITY_POLICY.unencryptedClientNotesAllowed, false);
  });

  it('compiles a printable non-filing-ready bilingual study sheet with advocate checklist', () => {
    const item = listNarrationItems().find((i) => i.kind === 'statutory_mapping')!;
    const sheet = compileBilingualAudioStudySheet({ itemId: item.id, locale: 'en-pa' });
    assert.equal(sheet.ok, true);
    assert.equal(sheet.filingReady, false);
    assert.equal(sheet.readiness.filingReady, false);
    assert.equal(sheet.readiness.requiresAdvocateVerification, true);
    assert.ok(sheet.readiness.mandatoryChecklist.length >= 4);
    assert.match(sheet.text, /Filing Ready: false/);
    assert.match(sheet.text, /MANDATORY ADVOCATE VERIFICATION CHECKLIST/);
    assert.match(sheet.text, /FILING-READY: FALSE/);
    assert.ok(hasGurmukhiScript(sheet.text));
    assert.equal(sheet.externalTtsEnabled, false);
    const bad = compileBilingualAudioStudySheet({ itemId: 'nope' });
    assert.equal(bad.ok, false);
    assert.equal(bad.filingReady, false);
  });
});
