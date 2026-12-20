import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import {
  MEDICAL_FORENSIC_JOURNEY_STAGES,
  PHASE13_ASSESSMENT_QUESTIONS,
  PHASE13_LEGAL_REVIEW_REGISTER,
  PHASE13_POLICY_LOCKS,
  PHASE13_STATUTORY_CROSSWALK,
  PHASE13_SYNTHETIC_FILE_ID,
  compilePhase13StudyBrief,
  evaluatePhase13Assessment,
  inspectPhase13ChainOfCustody,
  validatePhase13VerificationSubmission,
} from '@/lib/phase13-medical-forensic-records';

const GURMUKHI = /[\u0A00-\u0A7F]/;
const DEVANAGARI = /[\u0900-\u097F]/;

const SAMPLE_CHAIN = [
  { step: 'collected_and_sealed', custodianRole: 'Investigating Officer', sealIntact: true },
  { step: 'deposited_malkhana', custodianRole: 'Malkhana Moharrir (MHC)', sealIntact: true },
  { step: 'dispatched_to_fsl', custodianRole: 'Dispatch Constable (synthetic)', sealIntact: true },
  { step: 'received_by_fsl', custodianRole: 'FSL Receiving Clerk (synthetic)', sealIntact: true },
  { step: 'examined_by_fsl', custodianRole: 'FSL Scientific Officer (synthetic)', sealIntact: true },
  { step: 'returned_after_examination', custodianRole: 'Malkhana Moharrir (MHC)', sealIntact: true },
];

describe('Phase 13 — Medical & Forensic Records (Subject Phase)', () => {
  it('provides 6 complete EN/PA (Gurmukhi)/HI (Devanagari) medical & forensic stages with badged synthetic records and unverified 4-part status', () => {
    assert.equal(MEDICAL_FORENSIC_JOURNEY_STAGES.length, 6);
    assert.deepEqual(MEDICAL_FORENSIC_JOURNEY_STAGES.map((s) => s.stageNumber), [1, 2, 3, 4, 5, 6]);
    for (const stage of MEDICAL_FORENSIC_JOURNEY_STAGES) {
      assert.ok(stage.id.startsWith('p13-stage-'), stage.id);
      assert.ok(stage.titleEn.length > 5);
      for (const pa of [stage.titlePa, stage.summaryPa, stage.practicalRecordPa, stage.syntheticFileExcerpt.excerptPa]) {
        assert.equal(GURMUKHI.test(pa), true, stage.id);
      }
      for (const hi of [stage.titleHi, stage.summaryHi, stage.practicalRecordHi, stage.syntheticFileExcerpt.excerptHi]) {
        assert.equal(DEVANAGARI.test(hi), true, stage.id);
      }
      assert.ok(stage.checklistEn.length >= 3);
      assert.equal(stage.checklistPa.length, stage.checklistEn.length);
      assert.equal(stage.checklistHi.length, stage.checklistEn.length);
      stage.checklistPa.forEach((c) => assert.equal(GURMUKHI.test(c), true, stage.id));
      stage.checklistHi.forEach((c) => assert.equal(DEVANAGARI.test(c), true, stage.id));
      assert.ok(stage.syntheticFileExcerpt.syntheticMarker.includes('FICTIONAL'));
      assert.ok(stage.syntheticFileExcerpt.syntheticMarker.includes(PHASE13_SYNTHETIC_FILE_ID));
      assert.ok(stage.syntheticFileExcerpt.excerptEn.startsWith('[FICTIONAL]'));
      assert.equal(stage.officialSourceLocator.officialSourceUrl.startsWith('https://'), true);
      assert.equal(stage.officialSourceLocator.fourPartStatus, 'pending_sole_owner_4_part_verification');
      assert.equal(stage.editorialStage, 'draft');
      assert.equal(stage.precedentTreatmentStatus, 'unverified');
      assert.equal(stage.filingReady, false);
      assert.equal(stage.legalReviewStatus, 'pending_sole_owner_legal_review');
    }
    const titles = MEDICAL_FORENSIC_JOURNEY_STAGES.map((s) => s.titleEn.toLowerCase()).join(' | ');
    for (const topic of ['medico-legal', 'post-mortem', 'forensic science laboratory', 'sealing', 'expert', 'contradiction']) {
      assert.ok(titles.includes(topic), `expected stage covering ${topic}`);
    }
  });

  it('never presents an unreviewed statutory section number: every numbered reference is in the legal-review register, and uncertain provisions are described in words', () => {
    assert.ok(PHASE13_LEGAL_REVIEW_REGISTER.length >= 1);
    for (const item of PHASE13_LEGAL_REVIEW_REGISTER) {
      assert.equal(item.status, 'pending_sole_owner_legal_review');
      assert.ok(item.reference.length > 3);
    }
    const serialised = JSON.stringify({
      stages: MEDICAL_FORENSIC_JOURNEY_STAGES,
      crosswalk: PHASE13_STATUTORY_CROSSWALK,
      questions: PHASE13_ASSESSMENT_QUESTIONS,
    });
    assert.equal(/good_law/.test(serialised), false);
    assert.ok(MEDICAL_FORENSIC_JOURNEY_STAGES.some((s) => s.statutoryReferenceStatus === 'described_in_words_pending_legal_review'));
    for (const stage of MEDICAL_FORENSIC_JOURNEY_STAGES) {
      if (stage.statutoryReferenceStatus === 'described_in_words_pending_legal_review') {
        assert.ok(/pending (Sole-Owner )?legal review/i.test(stage.newLawProvision + ' ' + stage.oldLawProvision), stage.id);
      }
    }
  });

  it('covers all 4 mandatory statutory correspondence categories as distinct values', () => {
    const categories = new Set(PHASE13_STATUTORY_CROSSWALK.map((r) => r.correspondenceCategory));
    assert.deepEqual(
      [...categories].sort(),
      ['equivalent', 'newly_introduced', 'partial_correspondence', 'repealed']
    );
    for (const row of PHASE13_STATUTORY_CROSSWALK) {
      assert.ok(row.id.startsWith('p13-cw-'));
      assert.equal(GURMUKHI.test(row.practicalDifferencePa), true, row.id);
      assert.equal(DEVANAGARI.test(row.practicalDifferenceHi), true, row.id);
      assert.equal(row.legalReviewStatus, 'pending_sole_owner_legal_review');
    }
  });

  it('enforces hard policy locks (filingReady: false, good_law forbidden, payments/paidAi/realClientData/unencrypted storage disabled)', () => {
    assert.equal(PHASE13_POLICY_LOCKS.filingReady, false);
    assert.equal(PHASE13_POLICY_LOCKS.requiresAdvocateVerification, true);
    assert.equal(PHASE13_POLICY_LOCKS.goodLawAllowed, false);
    assert.equal(PHASE13_POLICY_LOCKS.officialDomainUrlAloneVerifies, false);
    assert.equal(PHASE13_POLICY_LOCKS.paymentsEnabled, false);
    assert.equal(PHASE13_POLICY_LOCKS.externalPaidAiEnabled, false);
    assert.equal(PHASE13_POLICY_LOCKS.realClientDataProcessingEnabled, false);
    assert.equal(PHASE13_POLICY_LOCKS.unencryptedClientLocalStorageAllowed, false);
    assert.equal(PHASE13_POLICY_LOCKS.practiceStateStorage, 'memory_only');
    assert.equal(PHASE13_POLICY_LOCKS.externalNetworkCallsEnabled, false);
  });

  it('grades the 5-question Phase 13 medical & forensic assessment deterministically', () => {
    assert.equal(PHASE13_ASSESSMENT_QUESTIONS.length, 5);
    const stageIds = new Set(MEDICAL_FORENSIC_JOURNEY_STAGES.map((s) => s.id));
    for (const q of PHASE13_ASSESSMENT_QUESTIONS) {
      assert.equal(q.options.length, 4);
      assert.ok(q.options.some((o) => o.id === q.correctOptionId));
      assert.ok(stageIds.has(q.stageId), q.id);
      assert.equal(GURMUKHI.test(q.promptPa), true, q.id);
      assert.equal(DEVANAGARI.test(q.promptHi), true, q.id);
    }
    const perfect: Record<string, string> = {};
    for (const q of PHASE13_ASSESSMENT_QUESTIONS) perfect[q.id] = q.correctOptionId;
    const perfectResult = evaluatePhase13Assessment(perfect);
    assert.equal(perfectResult.score, 5);
    assert.equal(perfectResult.percentage, 100);
    assert.equal(perfectResult.masteryBand, 'proficient');
    assert.equal(perfectResult.filingReady, false);

    const empty = evaluatePhase13Assessment({});
    assert.equal(empty.score, 0);
    assert.equal(empty.masteryBand, 'needs_review');
    assert.equal(empty.feedback.every((f) => f.selectedOptionId === null && !f.isCorrect), true);
  });

  it('inspects a synthetic FSL exhibit chain of custody, flagging missing links, broken seals and out-of-order steps', () => {
    const clean = inspectPhase13ChainOfCustody({ exhibitId: 'SYNTH-P13-EX-01', entries: SAMPLE_CHAIN });
    assert.equal(clean.ok, true);
    if (clean.ok) {
      assert.equal(clean.report.chainStatus, 'no_gaps_detected_in_synthetic_log');
      assert.equal(clean.report.findings.length, 0);
      assert.equal(clean.report.filingReady, false);
    }

    const broken = inspectPhase13ChainOfCustody({
      exhibitId: 'SYNTH-P13-EX-02',
      entries: [
        SAMPLE_CHAIN[0],
        { step: 'dispatched_to_fsl', custodianRole: 'Dispatch Constable (synthetic)', sealIntact: true },
        { step: 'received_by_fsl', custodianRole: 'FSL Receiving Clerk (synthetic)', sealIntact: false },
        SAMPLE_CHAIN[4],
      ],
    });
    assert.equal(broken.ok, true);
    if (broken.ok) {
      assert.equal(broken.report.chainStatus, 'gaps_detected');
      const codes = broken.report.findings.map((f) => f.code);
      assert.ok(codes.includes('MISSING_STEP'), codes.join(','));
      assert.ok(codes.includes('SEAL_NOT_INTACT'), codes.join(','));
    }

    const reordered = inspectPhase13ChainOfCustody({
      exhibitId: 'SYNTH-P13-EX-03',
      entries: [SAMPLE_CHAIN[1], SAMPLE_CHAIN[0], ...SAMPLE_CHAIN.slice(2)],
    });
    assert.equal(reordered.ok, true);
    if (reordered.ok) assert.ok(reordered.report.findings.some((f) => f.code === 'OUT_OF_ORDER'));

    for (const bad of [
      { exhibitId: 'REAL-EX-01', entries: SAMPLE_CHAIN },
      { exhibitId: 'SYNTH-P13-EX-01', entries: [] },
      { exhibitId: 'SYNTH-P13-EX-01', entries: [{ step: 'teleported', custodianRole: 'x', sealIntact: true }] },
      { exhibitId: 'SYNTH-P13-EX-01', entries: 'nope' },
    ]) {
      const res = inspectPhase13ChainOfCustody(bad as never);
      assert.equal(res.ok, false, JSON.stringify(bad));
      if (!res.ok) assert.equal(res.httpStatus, 422);
    }
  });

  it('compiles a study brief with filingReady=false and blocks PII/confidential client notes and filingReady=true', () => {
    const ok = compilePhase13StudyBrief({
      stageIds: ['p13-stage-3-fsl-chain-of-custody', 'p13-stage-4-sample-collection-sealing'],
      studyNote: 'Compare seal impressions on the synthetic parcel with the seizure memo.',
      language: 'bilingual',
    });
    assert.equal(ok.ok, true);
    if (ok.ok) {
      assert.equal(ok.brief.filingReady, false);
      assert.equal(ok.brief.requiresAdvocateVerification, true);
      assert.ok(ok.brief.advocateVerificationBanner.includes('NOT FILING-READY'));
      assert.equal(ok.brief.stagesIncluded.length, 2);
      assert.ok(ok.brief.syntheticFileId.includes('SYNTH-P13'));
    }

    const pii = compilePhase13StudyBrief({
      stageIds: ['p13-stage-1-mlr-injury-examination'],
      studyNote: 'Confidential client note for accused mobile 9876543210',
    });
    assert.equal(pii.ok, false);
    if (!pii.ok) {
      assert.equal(pii.httpStatus, 422);
      assert.equal(pii.code, 'CONFIDENTIAL_OR_PII_BLOCKED');
    }

    const filing = compilePhase13StudyBrief({ stageIds: ['p13-stage-1-mlr-injury-examination'], filingReady: true });
    assert.equal(filing.ok, false);
    if (!filing.ok) assert.equal(filing.code, 'FILING_READY_FORBIDDEN');

    const none = compilePhase13StudyBrief({ stageIds: ['nope'] });
    assert.equal(none.ok, false);
    if (!none.ok) assert.equal(none.code, 'NO_VALID_STAGES_SELECTED');
  });

  it('rejects good_law, filingReady=true, official-URL-only approval, unencrypted storage, paid AI, live payments, real client data, and incomplete 4-part verification via HTTP 422', () => {
    const stageId = 'p13-stage-3-fsl-chain-of-custody';
    for (const input of [
      { stageId, treatmentStatus: 'good_law' },
      { stageId, filingReady: true },
      { stageId, officialUrlOnlyApproval: true, officialSourceUrl: 'https://www.indiacode.nic.in/' },
      { stageId, persistClientNoteUnencrypted: true },
      { stageId, enableExternalPaidAi: true },
      { stageId, enableLivePayments: true },
      { stageId, enableRealClientData: true },
      { stageId: 'p13-unknown' },
      { stageId },
      {
        stageId,
        fourPartVerification: {
          officialSourceUrl: 'https://www.indiacode.nic.in/',
          documentVerified: true,
          caseIdentityVerified: true,
          relevantParagraphsVerified: true,
          subsequentTreatmentChecked: false,
          verifiedParagraphRefs: ['synthetic study paragraph'],
          reviewerId: 'sole-owner-review',
          reviewedAt: '2026-12-20T03:30:00.000Z',
        },
      },
    ]) {
      const res = validatePhase13VerificationSubmission(input);
      assert.equal(res.ok, false, JSON.stringify(input));
      assert.equal(res.httpStatus, 422);
    }

    const valid = validatePhase13VerificationSubmission({
      stageId,
      treatmentStatus: 'unverified',
      filingReady: false,
      fourPartVerification: {
        officialSourceUrl: 'https://www.indiacode.nic.in/',
        documentVerified: true,
        caseIdentityVerified: true,
        relevantParagraphsVerified: true,
        subsequentTreatmentChecked: true,
        verifiedParagraphRefs: ['synthetic study paragraph'],
        reviewerId: 'sole-owner-review',
        reviewedAt: '2026-12-20T03:30:00.000Z',
      },
    });
    assert.equal(valid.ok, true);
    assert.equal(valid.httpStatus, 200);
    if (valid.ok) {
      assert.equal(valid.editorialStage, 'legal_review');
      assert.equal(valid.filingReady, false);
    }
  });

  it('panel keeps checklist and practice state memory-only (no localStorage / sessionStorage) and calls only the local Phase 13 API', () => {
    const src = readFileSync(join(process.cwd(), 'components/courses/Phase13MedicalForensicRecordsPanel.tsx'), 'utf8');
    assert.equal(/localStorage|sessionStorage|indexedDB/.test(src), false);
    assert.ok(src.includes("'/api/phase13-medical-forensic-records'"));
    assert.ok(src.includes('id="phase13-medical-forensic-records"'));
    assert.ok(src.includes('export function Phase13MedicalForensicRecordsPanel()'));
    assert.equal(/https?:\/\/(?!www\.indiacode)/.test(src.replace(/https:\/\/www\.indiacode\.nic\.in[^'"]*/g, '')), false);
  });
});
