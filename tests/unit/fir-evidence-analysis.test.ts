import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import {
  FICTIONAL_CASE_DOSSIERS,
  PUNJABI_CRIMINAL_GLOSSARY,
  CONTRADICTION_CATEGORIES,
  analyzeCaseContradictions,
  assertAnalysisStorageSafety,
  buildContradictionBriefExport,
  formatAnalysisText,
  getDossierById,
} from '../../lib/fir-evidence-analysis';
import { STATUTORY_MAPPINGS } from '../../lib/statutory-comparison';

describe('Phase 58 & 59 — FIR, Charge-Sheet & Evidence Contradiction Analysis', () => {
  test('ships at least 2 clearly badged synthetic Punjab training dossiers with zero real case claims', () => {
    assert.ok(FICTIONAL_CASE_DOSSIERS.length >= 2);
    for (const dossier of FICTIONAL_CASE_DOSSIERS) {
      assert.equal(dossier.syntheticCaseFile, true);
      assert.equal(dossier.editorialStage, 'draft');
      assert.equal(dossier.verificationStatus, 'unverified');
      assert.match(dossier.syntheticBadge.en, /FICTIONAL/i);
      assert.ok(dossier.firSummary.sectionsInvoked.length > 0);
      assert.ok(dossier.chargeSheetSummary.witnessList.length > 0);
      assert.ok(dossier.witnessStatements.length > 0);
      assert.ok(dossier.recoveryAndElectronicLog.length > 0);
    }
  });

  test('deterministically flags discrepancies across all 4 contradiction categories with Phase 41 statutory links', () => {
    const validMappingIds = new Set(STATUTORY_MAPPINGS.map((m) => m.id));
    const sangrur = getDossierById('dossier-sangrur-cheating-01');
    const sunam = getDossierById('dossier-sunam-recovery-cctv-02');
    assert.ok(sangrur);
    assert.ok(sunam);

    const result1 = analyzeCaseContradictions(sangrur);
    const result2 = analyzeCaseContradictions(sunam);

    assert.ok(result1.contradictions.length >= 4);
    assert.ok(result2.contradictions.length >= 4);

    const coveredCategories = new Set([
      ...result1.contradictions.map((c) => c.category),
      ...result2.contradictions.map((c) => c.category),
    ]);
    for (const cat of CONTRADICTION_CATEGORIES) {
      assert.equal(coveredCategories.has(cat), true);
    }

    for (const item of [...result1.contradictions, ...result2.contradictions]) {
      assert.ok(['high', 'medium', 'check'].includes(item.severity));
      assert.ok(item.sourceExcerptRefs.length > 0);
      assert.ok(item.crossExaminationPrompts.en.length > 0);
      assert.ok(item.linkedStatutoryMappingIds.length > 0);
      for (const mappingId of item.linkedStatutoryMappingIds) {
        assert.equal(validMappingIds.has(mappingId), true);
      }
    }
  });

  test('supports optional custom synthetic discrepancy analysis and category/severity filtering', () => {
    const sunam = getDossierById('dossier-sunam-recovery-cctv-02');
    assert.ok(sunam);
    const withNote = analyzeCaseContradictions(sunam, {
      customNote: 'CCTV hash value missing from BSA 63 certificate and 9-hour delay in FIR.',
      category: 'electronic_chain',
      severity: 'high',
    });

    assert.ok(withNote.contradictions.length > 0);
    for (const item of withNote.contradictions) {
      assert.equal(item.category, 'electronic_chain');
      assert.equal(item.severity, 'high');
    }
    assert.ok(withNote.customNoteFindings.length > 0);
  });

  test('enforces memory-only storage safety via lib/legal-verification.ts', () => {
    const policy = assertAnalysisStorageSafety();
    assert.equal(policy.unencryptedClientNotesAllowed, false);
    assert.equal(policy.memoryOnlyEnforced, true);
    assert.match(policy.reason, /localstorage/i);
  });

  test('always marks exported contradiction summaries as filingReady: false with mandatory advocate checklist', () => {
    const sangrur = getDossierById('dossier-sangrur-cheating-01');
    assert.ok(sangrur);
    const analysis = analyzeCaseContradictions(sangrur);
    const briefExport = buildContradictionBriefExport(sangrur, analysis, 'bilingual');

    assert.equal(briefExport.readiness.filingReady, false);
    assert.equal(briefExport.readiness.requiresAdvocateVerification, true);
    assert.ok(briefExport.readiness.mandatoryChecklist.length >= 4);
    assert.ok(briefExport.readiness.excludedUnverifiedIds.length > 0);
    assert.match(briefExport.summaryText, /NOT READY FOR COURT FILING/i);
  });

  test('provides Punjabi-English criminal practice glossary and supports EN, PA, HI, and bilingual formatting', () => {
    assert.ok(PUNJABI_CRIMINAL_GLOSSARY.length >= 6);
    const terms = PUNJABI_CRIMINAL_GLOSSARY.map((g) => g.term.en.toLowerCase());
    assert.equal(terms.some((t) => t.includes('rapat')), true);
    assert.equal(terms.some((t) => t.includes('challan')), true);
    assert.equal(terms.some((t) => t.includes('site plan')), true);
    assert.equal(terms.some((t) => t.includes('recovery memo')), true);

    const sample = PUNJABI_CRIMINAL_GLOSSARY[0].term;
    assert.equal(formatAnalysisText(sample, 'en'), sample.en);
    assert.equal(formatAnalysisText(sample, 'pa'), sample.pa);
    assert.equal(formatAnalysisText(sample, 'hi'), sample.hi);
    assert.ok(formatAnalysisText(sample, 'bilingual').includes(sample.en));
    assert.ok(formatAnalysisText(sample, 'bilingual').includes(sample.pa));
  });
});
