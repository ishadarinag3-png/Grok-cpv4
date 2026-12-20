import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import {
  DRAFTING_TEMPLATES_PHASE56,
  COURT_FORUM_PROFILES,
  compilePracticeDraft,
  getLocalizedDraftingTemplate,
  assertDraftStorageSafety,
} from '../../lib/drafting-studio';

describe('Phase 56 — Intelligent Legal Drafting Studio (TDD & Legal-Verification Enforcement)', () => {
  it('provides all 3 structured Punjab criminal-practice draft templates with linked statutory mappings', () => {
    const ids = DRAFTING_TEMPLATES_PHASE56.map((t) => t.id);
    assert.deepEqual(ids, ['anticipatory-bail', 'regular-bail', 'quashing-petition']);

    for (const tpl of DRAFTING_TEMPLATES_PHASE56) {
      assert.equal(tpl.editorialStage, 'draft');
      assert.equal(tpl.verificationStatus, 'unverified');
      assert.ok(tpl.linkedStatutoryIds.length >= 1);
      assert.ok(tpl.advocateChecklist.length >= 3);
      assert.ok(tpl.title.en.length > 5);
      assert.ok(tpl.title.pa.length > 3);
      assert.ok(tpl.title.hi.length > 3);
    }

    const forums = COURT_FORUM_PROFILES.map((f) => f.id);
    assert.ok(forums.includes('sangrur-sessions'));
    assert.ok(forums.includes('sunam-sdjm'));
    assert.ok(forums.includes('phhc-chandigarh'));
  });

  it('compiles a structured draft that is ALWAYS non-filing-ready (filingReady: false) with mandatory disclaimer & checklist', () => {
    const compiled = compilePracticeDraft({
      templateId: 'anticipatory-bail',
      forumId: 'sangrur-sessions',
      language: 'bilingual',
      petitionerAlias: 'Applicant A (Synthetic)',
      respondentAlias: 'State of Punjab (Practice Placeholder)',
      firReference: 'FIR No. [SYN-01/2026], PS [Synthetic Station]',
      policeStation: 'PS Sunam City (Synthetic)',
      briefFacts: 'Fictional allegation of property dispute; applicant willing to join investigation.',
      reliefGrounds: 'No custodial interrogation required; roots in Sangrur district.',
      checkedChecklistIndices: [0, 1],
    });

    assert.equal(compiled.ok, true);
    if (!compiled.ok) return;
    assert.equal(compiled.readiness.filingReady, false);
    assert.equal(compiled.readiness.requiresAdvocateVerification, true);
    assert.ok(compiled.readiness.disclaimer.includes('NOT READY FOR COURT FILING'));
    assert.ok(compiled.previewText.includes('NOT READY FOR COURT FILING'));
    assert.ok(compiled.previewText.includes('Applicant A (Synthetic)'));
    assert.ok(compiled.linkedMappings.length >= 1);
    assert.ok(compiled.linkedMappings.some((m) => m.id === 'map-crpc-438-bnss-482'));
  });

  it('blocks real-client PII patterns (e.g. 12-digit Aadhaar/ID numbers) and invalid template IDs', () => {
    const piiAttempt = compilePracticeDraft({
      templateId: 'regular-bail',
      forumId: 'sunam-sdjm',
      language: 'en',
      petitionerAlias: 'Real Client 1234 5678 9012',
      respondentAlias: 'State of Punjab',
      firReference: 'FIR 12/2026',
      policeStation: 'PS Sunam',
      briefFacts: 'Test facts',
      reliefGrounds: 'Test grounds',
    });
    assert.equal(piiAttempt.ok, false);

    const badTpl = compilePracticeDraft({
      templateId: 'unknown-template',
      forumId: 'sangrur-sessions',
      language: 'en',
      petitionerAlias: 'Synthetic X',
      respondentAlias: 'State of Punjab',
      firReference: 'SYN-01',
      policeStation: 'PS Synthetic',
      briefFacts: 'Facts',
      reliefGrounds: 'Grounds',
    });
    assert.equal(badTpl.ok, false);
  });

  it('enforces canPersistToUnencryptedLocalStorage blocking draft notes from unencrypted localStorage', () => {
    const check = assertDraftStorageSafety();
    assert.equal(check.unencryptedDraftStorageAllowed, false);
    assert.equal(check.storageMode, 'memory-only');
  });

  it('supports EN, PA, HI, and bilingual localized template metadata', () => {
    const tpl = DRAFTING_TEMPLATES_PHASE56[0];
    assert.equal(getLocalizedDraftingTemplate(tpl, 'en').title, tpl.title.en);
    assert.equal(getLocalizedDraftingTemplate(tpl, 'pa').title, tpl.title.pa);
    assert.equal(getLocalizedDraftingTemplate(tpl, 'hi').title, tpl.title.hi);
    const bi = getLocalizedDraftingTemplate(tpl, 'bilingual');
    assert.equal(bi.title, tpl.title.en);
    assert.equal(bi.secondaryTitle, tpl.title.pa);
  });

  it('wires /drafting-studio into existing desktop and mobile website navigation', () => {
    const root = process.cwd();
    const sidebar = readFileSync(join(root, 'components/DesktopSidebar.tsx'), 'utf8');
    const mobile = readFileSync(join(root, 'components/MobileNavigation.tsx'), 'utf8');

    assert.ok(sidebar.includes("'/drafting-studio'"));
    assert.ok(mobile.includes("'/drafting-studio'"));
  });
});
