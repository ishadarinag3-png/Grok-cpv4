import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  PHASE15_ASSESSMENT_QUESTIONS,
  PHASE15_POLICY_LOCKS,
  PHASE15_STATUTORY_CROSSWALK,
  PHASE15_SYNTHETIC_TRIAL_RECORD,
  TRIAL_ADVOCACY_JOURNEY_STAGES,
  buildPhase15CrossExaminationPlan,
  compilePhase15StudyBrief,
  evaluatePhase15Assessment,
  validatePhase15VerificationSubmission,
} from '@/lib/phase15-trial-advocacy';
import { POST as postPhase15, GET as getPhase15 } from '@/app/api/phase15-trial-advocacy/route';
import { NextRequest } from 'next/server';

const GURMUKHI = /[\u0A00-\u0A7F]/;
const DEVANAGARI = /[\u0900-\u097F]/;

function apiPost(body: unknown, raw?: string) {
  return postPhase15(
    new NextRequest('http://127.0.0.1/api/phase15-trial-advocacy', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: raw ?? JSON.stringify(body),
    })
  );
}

describe('Phase 15 — Trial Advocacy (Subject Phase)', () => {
  it('provides 9 EN/PA (Gurmukhi)/HI (Devanagari) trial-advocacy stages covering charge to sentencing, each unverified and not filing-ready', () => {
    assert.equal(TRIAL_ADVOCACY_JOURNEY_STAGES.length, 9);
    assert.deepEqual(
      TRIAL_ADVOCACY_JOURNEY_STAGES.map((s) => s.stageNumber),
      [1, 2, 3, 4, 5, 6, 7, 8, 9]
    );
    const titles = TRIAL_ADVOCACY_JOURNEY_STAGES.map((s) => s.titleEn.toLowerCase()).join(' | ');
    for (const topic of [
      'charge',
      'opening',
      'examination-in-chief',
      'cross-examination',
      're-examination',
      'accused',
      'defence evidence',
      'final arguments',
      'sentenc',
    ]) {
      assert.ok(titles.includes(topic), 'missing stage topic ' + topic);
    }
    for (const stage of TRIAL_ADVOCACY_JOURNEY_STAGES) {
      assert.ok(stage.id.startsWith('p15-stage-'), stage.id);
      assert.ok(stage.titleEn.length > 5);
      for (const pa of [stage.titlePa, stage.summaryPa, stage.practicalRecordPa]) {
        assert.equal(GURMUKHI.test(pa), true, stage.id);
      }
      for (const hi of [stage.titleHi, stage.summaryHi, stage.practicalRecordHi]) {
        assert.equal(DEVANAGARI.test(hi), true, stage.id);
      }
      assert.ok(stage.checklistEn.length >= 3, stage.id);
      assert.equal(stage.checklistPa.length, stage.checklistEn.length, stage.id);
      assert.equal(stage.checklistHi.length, stage.checklistEn.length, stage.id);
      for (const c of stage.checklistPa) assert.equal(GURMUKHI.test(c), true, stage.id);
      for (const c of stage.checklistHi) assert.equal(DEVANAGARI.test(c), true, stage.id);
      assert.ok(stage.syntheticFileExcerpt.syntheticMarker.includes('FICTIONAL'), stage.id);
      assert.ok(stage.syntheticFileExcerpt.syntheticMarker.includes('SYNTH-P15-'), stage.id);
      assert.equal(stage.officialSourceLocator.officialSourceUrl.startsWith('https://'), true);
      assert.equal(stage.officialSourceLocator.fourPartStatus, 'pending_sole_owner_4_part_verification');
      assert.equal(stage.editorialStage, 'draft');
      assert.equal(stage.precedentTreatmentStatus, 'unverified');
      assert.equal(stage.filingReady, false);
      assert.equal(typeof stage.legalReviewRequired, 'boolean');
    }
    // Uncertain statutory locators (opening of prosecution case) must be flagged for legal review, not invented.
    const opening = TRIAL_ADVOCACY_JOURNEY_STAGES.find((s) => s.titleEn.toLowerCase().includes('opening'));
    assert.ok(opening);
    assert.equal(opening?.legalReviewRequired, true);
    assert.ok((opening?.legalReviewNote ?? '').toLowerCase().includes('legal review'));
    const provisions = TRIAL_ADVOCACY_JOURNEY_STAGES.map((s) => s.newLawProvision).join(' | ');
    for (const sec of ['250', '254', '148', '351', '256', '352', '258']) {
      assert.ok(provisions.includes(sec), 'expected provision ' + sec + ' coverage');
    }
  });

  it('badges the synthetic Sessions trial training record and cites no real judgments', () => {
    assert.ok(PHASE15_SYNTHETIC_TRIAL_RECORD.id.startsWith('SYNTH-P15-'));
    assert.ok(PHASE15_SYNTHETIC_TRIAL_RECORD.badge.includes('SYNTHETIC'));
    assert.ok(PHASE15_SYNTHETIC_TRIAL_RECORD.courtForum.includes('Sangrur'));
    assert.equal(PHASE15_SYNTHETIC_TRIAL_RECORD.realClientData, false);
    assert.equal(PHASE15_SYNTHETIC_TRIAL_RECORD.filingReady, false);
    assert.ok(PHASE15_SYNTHETIC_TRIAL_RECORD.prosecutionWitnesses.length >= 3);
    for (const w of PHASE15_SYNTHETIC_TRIAL_RECORD.prosecutionWitnesses) {
      assert.ok(w.id.startsWith('SYNTH-'));
      assert.equal(GURMUKHI.test(w.rolePa), true, w.id);
      assert.equal(DEVANAGARI.test(w.roleHi), true, w.id);
    }
    const blob = JSON.stringify({ TRIAL_ADVOCACY_JOURNEY_STAGES, PHASE15_SYNTHETIC_TRIAL_RECORD });
    assert.equal(/good_law/.test(blob), false);
    assert.equal(/\b(AIR|SCC|SCR)\s*\d{4}/.test(blob), false, 'no reporter citations');
  });

  it('covers all 4 mandatory statutory correspondence categories as distinct rows', () => {
    const categories = new Set(PHASE15_STATUTORY_CROSSWALK.map((r) => r.correspondenceCategory));
    assert.deepEqual(
      [...categories].sort(),
      ['equivalent', 'newly_introduced', 'partial_correspondence', 'repealed']
    );
    for (const row of PHASE15_STATUTORY_CROSSWALK) {
      assert.ok(row.id.startsWith('p15-cw-'), row.id);
      assert.equal(GURMUKHI.test(row.practicalDifferencePa), true, row.id);
      assert.equal(DEVANAGARI.test(row.practicalDifferenceHi), true, row.id);
      assert.equal(typeof row.legalReviewRequired, 'boolean');
    }
  });

  it('enforces hard policy locks and memory-only practice state', () => {
    assert.equal(PHASE15_POLICY_LOCKS.filingReady, false);
    assert.equal(PHASE15_POLICY_LOCKS.requiresAdvocateVerification, true);
    assert.equal(PHASE15_POLICY_LOCKS.goodLawAllowed, false);
    assert.equal(PHASE15_POLICY_LOCKS.officialDomainUrlAloneVerifies, false);
    assert.equal(PHASE15_POLICY_LOCKS.paymentsEnabled, false);
    assert.equal(PHASE15_POLICY_LOCKS.externalPaidAiEnabled, false);
    assert.equal(PHASE15_POLICY_LOCKS.realClientDataProcessingEnabled, false);
    assert.equal(PHASE15_POLICY_LOCKS.unencryptedClientLocalStorageAllowed, false);
    assert.equal(PHASE15_POLICY_LOCKS.practiceStatePersistence, 'memory_only');
  });

  it('grades the 5-question trial advocacy assessment deterministically', () => {
    assert.equal(PHASE15_ASSESSMENT_QUESTIONS.length, 5);
    for (const q of PHASE15_ASSESSMENT_QUESTIONS) {
      assert.equal(q.options.length, 4);
      assert.ok(q.options.some((o) => o.id === q.correctOptionId));
      assert.ok(TRIAL_ADVOCACY_JOURNEY_STAGES.some((s) => s.id === q.stageId), q.id);
      assert.equal(GURMUKHI.test(q.promptPa), true, q.id);
      assert.equal(DEVANAGARI.test(q.promptHi), true, q.id);
    }
    const perfect: Record<string, string> = {};
    for (const q of PHASE15_ASSESSMENT_QUESTIONS) perfect[q.id] = q.correctOptionId;
    const perfectResult = evaluatePhase15Assessment(perfect);
    assert.equal(perfectResult.score, 5);
    assert.equal(perfectResult.percentage, 100);
    assert.equal(perfectResult.masteryBand, 'proficient');
    assert.equal(perfectResult.filingReady, false);
    assert.equal(perfectResult.requiresAdvocateVerification, true);

    const empty = evaluatePhase15Assessment({});
    assert.equal(empty.score, 0);
    assert.equal(empty.masteryBand, 'needs_review');
  });

  it('builds a 3-step cross-examination contradiction plan (lock, confront, prove) with filingReady=false and rejects bad input with 422', () => {
    const ok = buildPhase15CrossExaminationPlan({
      witnessId: 'SYNTH-PW1',
      confrontationType: 'omission',
      courtAssertion: 'The witness says in court that the accused carried an iron rod.',
      priorStatementRef: 'Synthetic statement u/s 180 BNSS (Ex. DA) — iron rod not mentioned',
    });
    assert.equal(ok.ok, true);
    if (ok.ok) {
      assert.equal(ok.plan.steps.length, 3);
      assert.equal(ok.plan.filingReady, false);
      assert.equal(ok.plan.requiresAdvocateVerification, true);
      for (const s of ok.plan.steps) {
        assert.equal(GURMUKHI.test(s.instructionPa), true);
        assert.equal(DEVANAGARI.test(s.instructionHi), true);
      }
      assert.ok(ok.plan.statutoryBasis.includes('148'));
    }

    const contradiction = buildPhase15CrossExaminationPlan({
      witnessId: 'SYNTH-PW2',
      confrontationType: 'contradiction',
      courtAssertion: 'The witness says the incident happened at night.',
      priorStatementRef: 'Synthetic prior statement — says afternoon',
    });
    assert.equal(contradiction.ok, true);

    for (const bad of [
      { witnessId: 'SYNTH-UNKNOWN', confrontationType: 'omission', courtAssertion: 'x', priorStatementRef: 'y' },
      { witnessId: 'SYNTH-PW1', confrontationType: 'corroboration', courtAssertion: 'x', priorStatementRef: 'y' },
      { witnessId: 'SYNTH-PW1', confrontationType: 'omission', courtAssertion: '   ', priorStatementRef: 'y' },
      {
        witnessId: 'SYNTH-PW1',
        confrontationType: 'omission',
        courtAssertion: 'Confidential client note mobile 9876543210',
        priorStatementRef: 'y',
      },
      {
        witnessId: 'SYNTH-PW1',
        confrontationType: 'omission',
        courtAssertion: 'x',
        priorStatementRef: 'y',
        persistClientNoteUnencrypted: true,
      },
    ]) {
      const res = buildPhase15CrossExaminationPlan(bad as Parameters<typeof buildPhase15CrossExaminationPlan>[0]);
      assert.equal(res.ok, false, JSON.stringify(bad));
      if (!res.ok) assert.equal(res.httpStatus, 422);
    }
  });

  it('compiles a printable study brief with filingReady=false and blocks PII/confidential client notes and filingReady=true', () => {
    const ok = compilePhase15StudyBrief({
      stageIds: ['p15-stage-4-cross-examination', 'p15-stage-6-accused-statement'],
      studyNote: 'Prepare 3-step confrontation chart for PW-1 omissions before s. 351 BNSS statement.',
      language: 'bilingual',
    });
    assert.equal(ok.ok, true);
    if (ok.ok) {
      assert.equal(ok.brief.filingReady, false);
      assert.equal(ok.brief.requiresAdvocateVerification, true);
      assert.ok(ok.brief.advocateVerificationBanner.includes('NOT FILING-READY'));
      assert.equal(ok.brief.stagesIncluded.length, 2);
      assert.ok(ok.brief.syntheticRecordId.startsWith('SYNTH-P15-'));
    }

    const pii = compilePhase15StudyBrief({
      stageIds: ['p15-stage-1-charge-discharge'],
      studyNote: 'Confidential client note for accused mobile 9876543210',
    });
    assert.equal(pii.ok, false);
    if (!pii.ok) {
      assert.equal(pii.httpStatus, 422);
      assert.equal(pii.code, 'CONFIDENTIAL_OR_PII_BLOCKED');
    }

    const filing = compilePhase15StudyBrief({ stageIds: ['p15-stage-1-charge-discharge'], filingReady: true });
    assert.equal(filing.ok, false);
    if (!filing.ok) assert.equal(filing.code, 'FILING_READY_FORBIDDEN');

    const none = compilePhase15StudyBrief({ stageIds: ['nope'] });
    assert.equal(none.ok, false);
    if (!none.ok) assert.equal(none.code, 'NO_VALID_STAGES_SELECTED');
  });

  it('rejects good_law, filingReady=true, official-URL-only approval, unencrypted storage, paid AI, live payments, real client data, and incomplete 4-part verification via HTTP 422', () => {
    const stageId = 'p15-stage-4-cross-examination';
    const fullFourPart = {
      officialSourceUrl: 'https://www.indiacode.nic.in/handle/123456789/20063',
      documentVerified: true,
      caseIdentityVerified: true,
      relevantParagraphsVerified: true,
      subsequentTreatmentChecked: true,
      verifiedParagraphRefs: ['BSA 2023 s. 148'],
      reviewerId: 'sole-owner-review',
      reviewedAt: '2026-12-20T03:30:00.000Z',
    };
    for (const input of [
      { stageId, treatmentStatus: 'good_law' },
      { stageId, filingReady: true },
      { stageId, officialUrlOnlyApproval: true, officialSourceUrl: 'https://www.indiacode.nic.in/handle/123456789/20063' },
      { stageId, persistClientNoteUnencrypted: true },
      { stageId, enableExternalPaidAi: true },
      { stageId, enableLivePayments: true },
      { stageId, enableRealClientData: true },
      { stageId: 'p15-unknown' },
      { stageId },
      { stageId, fourPartVerification: { ...fullFourPart, subsequentTreatmentChecked: false } },
      { stageId, fourPartVerification: { ...fullFourPart, verifiedParagraphRefs: [] } },
    ]) {
      const res = validatePhase15VerificationSubmission(input);
      assert.equal(res.ok, false, JSON.stringify(input));
      assert.equal(res.httpStatus, 422);
    }

    const valid = validatePhase15VerificationSubmission({
      stageId,
      treatmentStatus: 'unverified',
      filingReady: false,
      fourPartVerification: fullFourPart,
    });
    assert.equal(valid.ok, true);
    assert.equal(valid.httpStatus, 200);
    if (valid.ok) {
      assert.equal(valid.editorialStage, 'legal_review');
      assert.equal(valid.filingReady, false);
    }
  });

  it('API route GET returns stages, crosswalk, synthetic record and questions without answer keys; POST enforces HTTP 422 locks', async () => {
    const getRes = await getPhase15();
    assert.equal(getRes.status, 200);
    assert.equal(getRes.headers.get('cache-control'), 'no-store');
    const data = await getRes.json();
    assert.equal(data.phase, 15);
    assert.equal(data.stages.length, 9);
    assert.equal(data.assessmentQuestions.length, 5);
    assert.equal(data.assessmentQuestions[0].correctOptionId, undefined);
    assert.ok(String(data.syntheticTrialRecord.id).startsWith('SYNTH-P15-'));

    const graded = await apiPost({ action: 'evaluate_assessment', answers: {} });
    assert.equal(graded.status, 200);

    const blocked = [
      { action: 'validate_stage_verification', stageId: 'p15-stage-1-charge-discharge', treatmentStatus: 'good_law' },
      { action: 'compile_study_brief', stageIds: ['p15-stage-1-charge-discharge'], filingReady: true },
      {
        action: 'validate_stage_verification',
        stageId: 'p15-stage-1-charge-discharge',
        officialUrlOnlyApproval: true,
        officialSourceUrl: 'https://www.indiacode.nic.in/',
      },
      { action: 'validate_stage_verification', stageId: 'p15-stage-1-charge-discharge', persistClientNoteUnencrypted: true },
      { action: 'evaluate_assessment', answers: {}, enableExternalPaidAi: true },
      { action: 'evaluate_assessment', answers: {}, enableLivePayments: true },
      { action: 'evaluate_assessment', answers: {}, enableRealClientData: true },
      {
        action: 'compile_study_brief',
        stageIds: ['p15-stage-1-charge-discharge'],
        studyNote: 'Confidential client note phone 9876543210',
      },
      { action: 'build_cross_examination_plan', witnessId: 'SYNTH-NOPE', confrontationType: 'omission', courtAssertion: 'a', priorStatementRef: 'b' },
    ];
    for (const payload of blocked) {
      const res = await apiPost(payload);
      assert.equal(res.status, 422, JSON.stringify(payload));
    }

    const unknown = await apiPost({ action: 'nope' });
    assert.equal(unknown.status, 400);
    const invalid = await apiPost(null, '{not json');
    assert.equal(invalid.status, 400);
  });
});
