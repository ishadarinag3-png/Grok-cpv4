import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  COMPLAINT_TO_POLICE_REPORT_STAGES,
  PHASE11_ASSESSMENT_QUESTIONS,
  PHASE11_STATUTORY_CROSSWALK,
  PHASE11_POLICY_LOCKS,
  evaluatePhase11Assessment,
  compilePhase11StudyBrief,
  validatePhase11VerificationSubmission,
} from '@/lib/phase11-complaint-to-police-report';

describe('Phase 11 — Complaint to Police Report (Subject Phase)', () => {
  it('provides 6 complete EN/PA (Gurmukhi)/HI (Devanagari) stages with synthetic Sunam/Sangrur records and 4-part verification metadata', () => {
    assert.equal(COMPLAINT_TO_POLICE_REPORT_STAGES.length, 6);

    const gurmukhiRe = /[\u0A00-\u0A7F]/;
    const devanagariRe = /[\u0900-\u097F]/;

    for (const stage of COMPLAINT_TO_POLICE_REPORT_STAGES) {
      assert.ok(stage.id);
      assert.ok(stage.stageNumber >= 1);
      assert.ok(stage.titleEn.length > 5);
      assert.equal(gurmukhiRe.test(stage.titlePa), true);
      assert.equal(devanagariRe.test(stage.titleHi), true);
      assert.equal(gurmukhiRe.test(stage.summaryPa), true);
      assert.equal(devanagariRe.test(stage.summaryHi), true);
      assert.ok(stage.practicalRecordEn.length > 10);
      assert.ok(stage.checklistEn.length >= 3);
      assert.ok(stage.syntheticFileExcerpt.syntheticMarker.includes('FICTIONAL'));
      assert.equal(stage.officialSourceLocator.officialSourceUrl.startsWith('https://'), true);
      assert.equal(stage.editorialStage, 'draft');
      assert.notEqual(stage.precedentTreatmentStatus, 'good_law');
      assert.equal(stage.precedentTreatmentStatus, 'unverified');
      assert.equal(stage.filingReady, false);
    }
  });

  it('covers all 4 mandatory statutory correspondence categories (equivalent, partial_correspondence, newly_introduced, repealed)', () => {
    const categories = new Set(PHASE11_STATUTORY_CROSSWALK.map((item) => item.correspondenceCategory));
    assert.equal(categories.has('equivalent'), true);
    assert.equal(categories.has('partial_correspondence'), true);
    assert.equal(categories.has('newly_introduced'), true);
    assert.equal(categories.has('repealed'), true);
  });

  it('enforces hard policy locks (filingReady: false, payments/paidAi/realClientData disabled)', () => {
    assert.equal(PHASE11_POLICY_LOCKS.filingReady, false);
    assert.equal(PHASE11_POLICY_LOCKS.requiresAdvocateVerification, true);
    assert.equal(PHASE11_POLICY_LOCKS.goodLawAllowed, false);
    assert.equal(PHASE11_POLICY_LOCKS.officialDomainUrlAloneVerifies, false);
    assert.equal(PHASE11_POLICY_LOCKS.paymentsEnabled, false);
    assert.equal(PHASE11_POLICY_LOCKS.externalPaidAiEnabled, false);
    assert.equal(PHASE11_POLICY_LOCKS.realClientDataProcessingEnabled, false);
    assert.equal(PHASE11_POLICY_LOCKS.unencryptedClientLocalStorageAllowed, false);
  });

  it('grades the 5-question Phase 11 bilingual file-inspection assessment deterministically', () => {
    assert.equal(PHASE11_ASSESSMENT_QUESTIONS.length, 5);

    const perfectAnswers: Record<string, string> = {};
    for (const q of PHASE11_ASSESSMENT_QUESTIONS) {
      perfectAnswers[q.id] = q.correctOptionId;
    }

    const perfectResult = evaluatePhase11Assessment(perfectAnswers);
    assert.equal(perfectResult.score, 5);
    assert.equal(perfectResult.total, 5);
    assert.equal(perfectResult.percentage, 100);
    assert.equal(perfectResult.masteryBand, 'proficient');
    assert.equal(perfectResult.filingReady, false);
    assert.equal(perfectResult.requiresAdvocateVerification, true);

    const emptyResult = evaluatePhase11Assessment({});
    assert.equal(emptyResult.score, 0);
    assert.equal(emptyResult.masteryBand, 'needs_review');
  });

  it('compiles a printable study brief with filingReady=false and blocks PII/confidential client notes', () => {
    const okBrief = compilePhase11StudyBrief({
      stageIds: ['p11-stage-1-zero-fir', 'p11-stage-6-challan-supply'],
      studyNote: 'Review BNSS s. 173(3) 14-day preliminary enquiry and s. 230 14-day electronic supply.',
      language: 'bilingual',
    });
    assert.equal(okBrief.ok, true);
    if (okBrief.ok) {
      assert.equal(okBrief.brief.filingReady, false);
      assert.equal(okBrief.brief.requiresAdvocateVerification, true);
      assert.ok(okBrief.brief.advocateVerificationBanner.includes('NOT FILING-READY'));
      assert.equal(okBrief.brief.stagesIncluded.length, 2);
    }

    const blockedPii = compilePhase11StudyBrief({
      stageIds: ['p11-stage-1-zero-fir'],
      studyNote: 'Confidential client note for accused mobile 9876543210',
      language: 'en',
    });
    assert.equal(blockedPii.ok, false);
    if (!blockedPii.ok) {
      assert.equal(blockedPii.httpStatus, 422);
      assert.ok(blockedPii.error.toLowerCase().includes('confidential'));
    }
  });

  it('rejects good_law, filingReady=true, official-URL-only approval, and unencrypted client storage via HTTP 422 validation', () => {
    const goodLawRes = validatePhase11VerificationSubmission({
      stageId: 'p11-stage-1-zero-fir',
      treatmentStatus: 'good_law',
    });
    assert.equal(goodLawRes.ok, false);
    assert.equal(goodLawRes.httpStatus, 422);

    const filingReadyRes = validatePhase11VerificationSubmission({
      stageId: 'p11-stage-1-zero-fir',
      filingReady: true,
    });
    assert.equal(filingReadyRes.ok, false);
    assert.equal(filingReadyRes.httpStatus, 422);

    const urlOnlyRes = validatePhase11VerificationSubmission({
      stageId: 'p11-stage-1-zero-fir',
      officialUrlOnlyApproval: true,
      officialSourceUrl: 'https://www.indiacode.nic.in/handle/123456789/20099',
    });
    assert.equal(urlOnlyRes.ok, false);
    assert.equal(urlOnlyRes.httpStatus, 422);

    const unencryptedRes = validatePhase11VerificationSubmission({
      stageId: 'p11-stage-1-zero-fir',
      persistClientNoteUnencrypted: true,
    });
    assert.equal(unencryptedRes.ok, false);
    assert.equal(unencryptedRes.httpStatus, 422);

    const paidAiRes = validatePhase11VerificationSubmission({
      stageId: 'p11-stage-1-zero-fir',
      enableExternalPaidAi: true,
    });
    assert.equal(paidAiRes.ok, false);
    assert.equal(paidAiRes.httpStatus, 422);

    const validFourPartRes = validatePhase11VerificationSubmission({
      stageId: 'p11-stage-1-zero-fir',
      treatmentStatus: 'unverified',
      filingReady: false,
      fourPartVerification: {
        officialSourceUrl: 'https://www.indiacode.nic.in/handle/123456789/20099',
        documentVerified: true,
        caseIdentityVerified: true,
        relevantParagraphsVerified: true,
        subsequentTreatmentChecked: true,
        verifiedParagraphRefs: ['BNSS 2023 s. 173(1)-(4)'],
        reviewerId: 'sole-owner-review',
        reviewedAt: '2026-12-20T03:30:00.000Z',
      },
    });
    assert.equal(validFourPartRes.ok, true);
    assert.equal(validFourPartRes.httpStatus, 200);
  });
});
