import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  ADVANCED_LEGAL_TUTOR_POLICY,
  ADVANCED_LEGAL_GLOSSARY,
  ADVANCED_SOCRATIC_DRILLS,
  validateAdvancedTutorRequest,
  checkUnencryptedTutorStorage,
  lookupLegalTerminology,
  verifySectionOrCitation,
  evaluateSocraticStep,
  buildPrintableTutorStudySummary,
  buildTutorNarrationSegments,
} from '@/lib/advanced-legal-tutor';

describe('Phase 63 — Advanced Legal Tutor & Verification (C4 Punjabi-English Legal Intelligence)', () => {
  it('hard-locks zero paid AI, zero external AI, no good_law, filingReady false, notLegalAdvice true', () => {
    assert.equal(ADVANCED_LEGAL_TUTOR_POLICY.paidAiEnabled, false);
    assert.equal(ADVANCED_LEGAL_TUTOR_POLICY.externalAiEnabled, false);
    assert.equal(ADVANCED_LEGAL_TUTOR_POLICY.goodLawAllowed, false);
    assert.equal(ADVANCED_LEGAL_TUTOR_POLICY.filingReady, false);
    assert.equal(ADVANCED_LEGAL_TUTOR_POLICY.notLegalAdvice, true);
    assert.equal(ADVANCED_LEGAL_TUTOR_POLICY.unencryptedConfidentialLocalStorageAllowed, false);
    assert.equal(Object.isFrozen(ADVANCED_LEGAL_TUTOR_POLICY), true);
  });

  it('rejects forbidden flags and unencrypted confidential/PII localStorage with 422-ready errors', () => {
    const paidRes = validateAdvancedTutorRequest({ paidAiEnabled: true });
    assert.equal(paidRes.ok, false);
    assert.equal(paidRes.status, 422);

    const extRes = validateAdvancedTutorRequest({ externalAiEnabled: true });
    assert.equal(extRes.ok, false);
    assert.equal(extRes.status, 422);

    const goodLawRes = validateAdvancedTutorRequest({ treatmentStatus: 'good_law' });
    assert.equal(goodLawRes.ok, false);
    assert.equal(goodLawRes.status, 422);

    const filingRes = validateAdvancedTutorRequest({ filingReady: true });
    assert.equal(filingRes.ok, false);
    assert.equal(filingRes.status, 422);

    const piiRes = validateAdvancedTutorRequest({
      recordType: 'client_note',
      containsConfidentialClientData: true,
      isEncrypted: false,
    });
    assert.equal(piiRes.ok, false);
    assert.equal(piiRes.status, 422);

    const piiFlagRes = validateAdvancedTutorRequest({
      containsClientPii: true,
      isEncrypted: false,
    });
    assert.equal(piiFlagRes.ok, false);
    assert.equal(piiFlagRes.status, 422);

    const storageBlocked = checkUnencryptedTutorStorage({
      recordType: 'case_file_note',
      containsConfidentialClientData: true,
      isEncrypted: false,
    });
    assert.equal(storageBlocked.allowed, false);

    const storageAllowed = checkUnencryptedTutorStorage({
      recordType: 'ui_preference',
      containsConfidentialClientData: false,
      isEncrypted: false,
    });
    assert.equal(storageAllowed.allowed, true);

    const cleanRes = validateAdvancedTutorRequest({
      action: 'verify_section_or_citation',
      query: 'BNSS 482',
    });
    assert.equal(cleanRes.ok, true);
    assert.equal(cleanRes.status, 200);
  });

  it('provides searchable EN/PA (Gurmukhi)/HI (Devanagari) terminology & Latin maxims linked to 4-way correspondence', () => {
    assert.ok(ADVANCED_LEGAL_GLOSSARY.length >= 8);
    const gurmukhiRe = /\p{Script=Gurmukhi}/u;
    const devanagariRe = /\p{Script=Devanagari}/u;

    for (const entry of ADVANCED_LEGAL_GLOSSARY) {
      assert.equal(gurmukhiRe.test(entry.term.pa), true);
      assert.equal(devanagariRe.test(entry.term.hi), true);
      assert.ok(entry.transliteration.length > 2);
      assert.ok(entry.courtroomUsage.en.length > 10);
    }

    const bailMatches = lookupLegalTerminology({ query: 'Anticipatory' });
    assert.ok(bailMatches.entries.length >= 1);
    assert.equal(bailMatches.entries[0].statutoryCrossRef.correspondence, 'equivalent');

    const maximMatches = lookupLegalTerminology({ category: 'latin_maxim' });
    assert.ok(maximMatches.entries.length >= 3);

    const segments = buildTutorNarrationSegments(bailMatches.entries[0].term, 'en-pa');
    assert.equal(segments.length, 2);
    assert.equal(segments[0].lang, 'en-IN');
    assert.equal(segments[1].lang, 'pa-IN');
  });

  it('verifies statutory sections distinguishing equivalent, partial_correspondence, newly_introduced, and repealed + 4-part verification', () => {
    const eq = verifySectionOrCitation({ query: 'BNSS 482' });
    assert.equal(eq.ok, true);
    assert.equal(eq.filingReady, false);
    assert.equal(eq.goodLawAllowed, false);
    assert.equal(eq.officialDomainUrlAloneVerifies, false);
    assert.equal(eq.statutoryMatches[0].correspondence, 'equivalent');
    assert.equal(eq.fourPartChecklist.length, 4);

    const partialBsa = verifySectionOrCitation({ query: 'BSA 63' });
    assert.equal(partialBsa.statutoryMatches[0].correspondence, 'partial_correspondence');

    const partialCheating = verifySectionOrCitation({ query: 'IPC 420' });
    assert.equal(partialCheating.statutoryMatches[0].correspondence, 'partial_correspondence');

    const newlyIntro = verifySectionOrCitation({ query: 'BNS 111' });
    assert.equal(newlyIntro.statutoryMatches[0].correspondence, 'newly_introduced');

    const repealed = verifySectionOrCitation({ query: 'IPC 124A' });
    assert.equal(repealed.statutoryMatches[0].correspondence, 'repealed');

    const urlOnly = verifySectionOrCitation({
      query: 'BNSS 482',
      officialUrl: 'https://www.indiacode.nic.in/handle/123456789/20099',
    });
    assert.equal(urlOnly.officialUrlCheck?.isOfficialDomain, true);
    assert.equal(urlOnly.officialUrlCheck?.verifiesClaimAlone, false);
    assert.notEqual(urlOnly.treatmentClassification, 'good_law');
  });

  it('evaluates step-by-step deterministic Socratic drills in EN/PA/HI/EN+PA and generates non-filing-ready study summary', () => {
    assert.ok(ADVANCED_SOCRATIC_DRILLS.length >= 3);
    const drill = ADVANCED_SOCRATIC_DRILLS[0];
    assert.ok(drill.steps.length >= 3);

    const step0 = drill.steps[0];
    const bestOption = step0.options.find((o) => o.isRecommended)!;
    const res = evaluateSocraticStep({
      drillId: drill.id,
      stepIndex: 0,
      selectedOptionId: bestOption.id,
      learnerReasoning: 'Must address custodial interrogation necessity and BNSS s. 482.',
      language: 'en-pa',
    });

    assert.equal(res.ok, true);
    if (!res.ok) return;
    assert.equal(res.filingReady, false);
    assert.equal(res.notLegalAdvice, true);
    assert.equal(res.isRecommendedChoice, true);
    assert.ok(res.stepScore >= 80);
    assert.equal(res.nextStepIndex, 1);
    assert.ok(res.statutoryCrossLinks.length >= 1);

    const summary = buildPrintableTutorStudySummary({
      drillId: drill.id,
      completedSteps: [{ stepIndex: 0, selectedOptionId: bestOption.id, score: res.stepScore }],
      language: 'en',
    });
    assert.ok(summary.includes('FILING-READY: FALSE'));
    assert.ok(summary.includes('PAID AI: DISABLED'));
    assert.ok(summary.includes('NOT LEGAL ADVICE'));
  });
});
