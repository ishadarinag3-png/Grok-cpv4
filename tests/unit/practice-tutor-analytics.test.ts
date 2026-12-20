import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  PRACTICE_TUTOR_POLICY,
  TUTOR_DEMO_BADGE,
  PRACTICE_TUTOR_DRILLS,
  DEFAULT_STUDY_TRACK_SCORES,
  getTutorDrill,
  evaluateTutorResponse,
  computeGuidedStudyAnalytics,
  formatTutorText,
} from '@/lib/practice-tutor-analytics';

describe('Phase 63 & 52 — Deterministic Local Legal Practice Tutor & Guided Study Analytics', () => {
  it('hard-locks AI, payment, legal-verification, filingReady, and client-note privacy policies', () => {
    assert.equal(PRACTICE_TUTOR_POLICY.paidAiEnabled, false);
    assert.equal(PRACTICE_TUTOR_POLICY.externalAiCallsAllowed, false);
    assert.equal(PRACTICE_TUTOR_POLICY.paymentProcessingEnabled, false);
    assert.equal(PRACTICE_TUTOR_POLICY.goodLawAllowed, false);
    assert.equal(PRACTICE_TUTOR_POLICY.filingReadyAllowed, false);
    assert.equal(PRACTICE_TUTOR_POLICY.unencryptedClientNotesAllowed, false);
    assert.equal(PRACTICE_TUTOR_POLICY.realClientDataProcessingEnabled, false);
    assert.ok(TUTOR_DEMO_BADGE.includes('DETERMINISTIC LOCAL TUTOR'));
    assert.ok(TUTOR_DEMO_BADGE.includes('NO EXTERNAL PAID AI'));
  });

  it('provides 5 synthetic Punjab criminal-practice drills with progressive Socratic hints and linked modules', () => {
    assert.equal(PRACTICE_TUTOR_DRILLS.length, 5);
    const ids = PRACTICE_TUTOR_DRILLS.map((d) => d.id);
    assert.deepEqual(ids, [
      'anticipatory-bail-viva',
      'zero-fir-quashing-drill',
      'ndps-recovery-safeguards',
      'electronic-evidence-bsa-63',
      'cross-examination-contradictions',
    ]);
    for (const drill of PRACTICE_TUTOR_DRILLS) {
      assert.ok(drill.socraticHints.length >= 3, `Expected >=3 hints for ${drill.id}`);
      assert.ok(drill.issues.length >= 4, `Expected >=4 issues for ${drill.id}`);
      assert.ok(drill.linkedStatutoryMappingIds.length >= 1, `Expected statutory mapping for ${drill.id}`);
      assert.ok(drill.linkedLexiconIds.length >= 1, `Expected bilingual lexicon term for ${drill.id}`);
      assert.ok(drill.recommendedRoutes.length >= 2, `Expected recommended routes for ${drill.id}`);
      assert.notEqual(drill.treatmentStatus, 'good_law');
    }
    assert.ok(getTutorDrill('anticipatory-bail-viva'));
    assert.equal(getTutorDrill('non-existent-drill'), undefined);
  });

  it('evaluates tutor drill deterministically with matched/missed issues, linked Phase 41/47-48 data, and filingReady: false', () => {
    const drill = getTutorDrill('anticipatory-bail-viva')!;
    const coreIds = drill.issues.filter((i) => i.isCoreIssue).map((i) => i.id);
    const distractorId = drill.issues.find((i) => !i.isCoreIssue)!.id;

    // Partial selection + distractor
    const partial = evaluateTutorResponse(
      'anticipatory-bail-viva',
      [coreIds[0], distractorId],
      'Fictional Sangrur Sessions anticipatory bail viva practice note.'
    );
    assert.equal(partial.ok, true);
    if (!partial.ok) return;
    assert.equal(partial.demoLabel, TUTOR_DEMO_BADGE);
    assert.equal(partial.exportReadiness.filingReady, false);
    assert.equal(partial.feedbackReport.filingReady, false);
    assert.equal(partial.matchedCoreIssues.length, 1);
    assert.equal(partial.missedCoreIssues.length, coreIds.length - 1);
    assert.equal(partial.falsePositiveIssues.length, 1);
    assert.ok(partial.linkedStatutoryMappings.length >= 1);
    assert.ok(partial.linkedBilingualTerms.length >= 1);
    assert.ok(partial.socraticHints.length >= 3);
    assert.ok(partial.scorePercent > 0 && partial.scorePercent < 100);

    // Full core selection
    const full = evaluateTutorResponse('anticipatory-bail-viva', coreIds);
    assert.equal(full.ok, true);
    if (!full.ok) return;
    assert.equal(full.scorePercent, 100);
    assert.equal(full.missedCoreIssues.length, 0);
    assert.equal(full.exportReadiness.filingReady, false);
  });

  it('computes guided study analytics across all 5 tracks, identifies weakest track, and recommends internal routes', () => {
    const analytics = computeGuidedStudyAnalytics({
      'anticipatory-bail-viva': 85,
      'zero-fir-quashing-drill': 70,
      'ndps-recovery-safeguards': 30,
      'electronic-evidence-bsa-63': 60,
      'cross-examination-contradictions': 50,
    });
    assert.equal(analytics.ok, true);
    if (!analytics.ok) return;
    assert.equal(analytics.tracks.length, 5);
    assert.equal(analytics.weakestTrack.drillId, 'ndps-recovery-safeguards');
    assert.equal(analytics.overallReadinessPercent, 59);
    assert.equal(analytics.filingReady, false);
    assert.equal(analytics.storageSafety.allowed, true);
    assert.ok(analytics.recommendedNextModules.length >= 3);
    for (const rec of analytics.recommendedNextModules) {
      assert.ok(rec.href.startsWith('/'), `Expected internal route, got ${rec.href}`);
    }

    const defaultAnalytics = computeGuidedStudyAnalytics(DEFAULT_STUDY_TRACK_SCORES);
    assert.equal(defaultAnalytics.ok, true);
  });

  it('rejects paidAiEnabled, externalAiCallsAllowed, good_law, filingReady: true, and unencrypted confidential client notes', () => {
    const badPaidAi = evaluateTutorResponse('anticipatory-bail-viva', [], undefined, {
      paidAiEnabled: true,
    });
    assert.equal(badPaidAi.ok, false);

    const badExternalAi = evaluateTutorResponse('anticipatory-bail-viva', [], undefined, {
      externalAiCallsAllowed: true,
    });
    assert.equal(badExternalAi.ok, false);

    const badGoodLaw = evaluateTutorResponse('anticipatory-bail-viva', [], undefined, {
      treatmentStatus: 'good_law',
    });
    assert.equal(badGoodLaw.ok, false);

    const badFiling = evaluateTutorResponse('anticipatory-bail-viva', [], undefined, {
      filingReady: true,
    });
    assert.equal(badFiling.ok, false);

    const badClientNote = evaluateTutorResponse('anticipatory-bail-viva', [], 'Client note', {
      recordType: 'client_note',
      containsConfidentialClientData: true,
      isEncrypted: false,
    });
    assert.equal(badClientNote.ok, false);

    const badAnalyticsStorage = computeGuidedStudyAnalytics(
      { 'anticipatory-bail-viva': 80 },
      {
        recordType: 'case_file_note',
        containsConfidentialClientData: true,
        isEncrypted: false,
      }
    );
    assert.equal(badAnalyticsStorage.ok, false);
  });

  it('formats EN, PA, HI, and EN+PA bilingual text cleanly', () => {
    const sample = { en: 'Anticipatory Bail', pa: 'ਅਗਾਊਂ ਜ਼ਮਾਨਤ', hi: 'अग्रिम जमानत' };
    assert.equal(formatTutorText(sample, 'en'), 'Anticipatory Bail');
    assert.equal(formatTutorText(sample, 'pa'), 'ਅਗਾਊਂ ਜ਼ਮਾਨਤ');
    assert.equal(formatTutorText(sample, 'hi'), 'अग्रिम जमानत');
    assert.equal(formatTutorText(sample, 'en-pa'), 'Anticipatory Bail · ਅਗਾਊਂ ਜ਼ਮਾਨਤ');
  });
});
