import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  EXHIBITS_EVIDENCE_JOURNEY_STAGES,
  PHASE14_ASSESSMENT_QUESTIONS,
  PHASE14_EXHIBIT_REGISTER,
  PHASE14_POLICY_LOCKS,
  PHASE14_STATUTORY_CROSSWALK,
  PHASE14_SYNTHETIC_RECORD_ID,
  analyzePhase14ChainOfCustody,
  checkPhase14HashIntegrity,
  compilePhase14StudyBrief,
  evaluatePhase14Assessment,
  validatePhase14VerificationSubmission,
} from '@/lib/phase14-exhibits-electronic-evidence';

const GURMUKHI = /[\u0A00-\u0A7F]/;
const DEVANAGARI = /[\u0900-\u097F]/;

const HASH_A = 'a'.repeat(64);
const HASH_B = 'b'.repeat(64);

describe('Phase 14 — Exhibits & Electronic Evidence (Subject Phase)', () => {
  it('provides 7 complete EN/PA (Gurmukhi)/HI (Devanagari) exhibit & electronic-evidence stages on a badged synthetic record', () => {
    assert.equal(EXHIBITS_EVIDENCE_JOURNEY_STAGES.length, 7);
    assert.deepEqual(
      EXHIBITS_EVIDENCE_JOURNEY_STAGES.map((s) => s.stageNumber),
      [1, 2, 3, 4, 5, 6, 7]
    );
    for (const stage of EXHIBITS_EVIDENCE_JOURNEY_STAGES) {
      assert.ok(stage.id.startsWith('p14-stage-'), stage.id);
      assert.ok(stage.titleEn.length > 5);
      assert.equal(GURMUKHI.test(stage.titlePa), true, stage.id);
      assert.equal(DEVANAGARI.test(stage.titleHi), true, stage.id);
      assert.equal(GURMUKHI.test(stage.summaryPa), true, stage.id);
      assert.equal(DEVANAGARI.test(stage.summaryHi), true, stage.id);
      assert.ok(stage.checklistEn.length >= 3);
      assert.equal(stage.checklistPa.length, stage.checklistEn.length);
      assert.equal(stage.checklistHi.length, stage.checklistEn.length);
      for (const item of stage.checklistPa) assert.equal(GURMUKHI.test(item), true, stage.id);
      for (const item of stage.checklistHi) assert.equal(DEVANAGARI.test(item), true, stage.id);
      assert.ok(stage.syntheticFileExcerpt.syntheticMarker.includes('FICTIONAL'));
      assert.ok(stage.syntheticFileExcerpt.syntheticMarker.includes('SYNTH-P14-'));
      assert.equal(stage.officialSourceLocator.officialSourceUrl.startsWith('https://'), true);
      assert.equal(stage.officialSourceLocator.fourPartStatus, 'pending_sole_owner_4_part_verification');
      assert.equal(stage.editorialStage, 'draft');
      assert.equal(stage.precedentTreatmentStatus, 'unverified');
      assert.equal(stage.filingReady, false);
      assert.equal(typeof stage.legalReviewRequired, 'boolean');
    }
    assert.ok(PHASE14_SYNTHETIC_RECORD_ID.startsWith('SYNTH-P14-'));
    const topics = EXHIBITS_EVIDENCE_JOURNEY_STAGES.map((s) => s.titleEn.toLowerCase()).join(' | ');
    for (const topic of ['seizure', 'marking', 'electronic record', 'hash', 'certificate', 'chain of custody', 'trial']) {
      assert.ok(topics.includes(topic), 'missing topic ' + topic);
    }
    const forums = EXHIBITS_EVIDENCE_JOURNEY_STAGES.map((s) => s.syntheticFileExcerpt.courtForum).join(' ');
    assert.ok(/Sunam|Sangrur/.test(forums));
  });

  it('publishes a synthetic exhibit & malkhana custody register covering physical and electronic exhibits', () => {
    assert.ok(PHASE14_EXHIBIT_REGISTER.length >= 4);
    const kinds = new Set(PHASE14_EXHIBIT_REGISTER.map((e) => e.kind));
    assert.equal(kinds.has('physical'), true);
    assert.equal(kinds.has('electronic'), true);
    for (const entry of PHASE14_EXHIBIT_REGISTER) {
      assert.ok(entry.syntheticMarker.includes('SYNTH-P14-'));
      assert.equal(GURMUKHI.test(entry.descriptionPa), true, entry.id);
      assert.equal(DEVANAGARI.test(entry.descriptionHi), true, entry.id);
      assert.equal(entry.filingReady, false);
    }
  });

  it('covers all 4 mandatory statutory correspondence categories distinctly and flags uncertain provisions for legal review', () => {
    const categories = new Set(PHASE14_STATUTORY_CROSSWALK.map((r) => r.correspondenceCategory));
    assert.deepEqual(
      [...categories].sort(),
      ['equivalent', 'newly_introduced', 'partial_correspondence', 'repealed']
    );
    const pairs = PHASE14_STATUTORY_CROSSWALK.map((r) => r.currentProvision + ' <- ' + r.formerProvision).join(' | ');
    assert.ok(pairs.includes('BSA 2023 s. 63'));
    assert.ok(pairs.includes('IEA 1872 s. 65B'));
    for (const row of PHASE14_STATUTORY_CROSSWALK) {
      assert.equal(GURMUKHI.test(row.practicalDifferencePa), true, row.id);
      assert.equal(DEVANAGARI.test(row.practicalDifferenceHi), true, row.id);
      assert.equal(typeof row.legalReviewRequired, 'boolean');
    }
    assert.equal(PHASE14_STATUTORY_CROSSWALK.some((r) => r.legalReviewRequired), true);
  });

  it('never uses good_law anywhere in Phase 14 content', () => {
    const blob = JSON.stringify([EXHIBITS_EVIDENCE_JOURNEY_STAGES, PHASE14_STATUTORY_CROSSWALK, PHASE14_EXHIBIT_REGISTER]);
    assert.equal(blob.includes('good_law'), false);
  });

  it('enforces hard policy locks (filingReady: false, payments/paidAi/realClientData disabled, memory-only)', () => {
    assert.equal(PHASE14_POLICY_LOCKS.filingReady, false);
    assert.equal(PHASE14_POLICY_LOCKS.requiresAdvocateVerification, true);
    assert.equal(PHASE14_POLICY_LOCKS.goodLawAllowed, false);
    assert.equal(PHASE14_POLICY_LOCKS.officialDomainUrlAloneVerifies, false);
    assert.equal(PHASE14_POLICY_LOCKS.paymentsEnabled, false);
    assert.equal(PHASE14_POLICY_LOCKS.externalPaidAiEnabled, false);
    assert.equal(PHASE14_POLICY_LOCKS.realClientDataProcessingEnabled, false);
    assert.equal(PHASE14_POLICY_LOCKS.unencryptedClientLocalStorageAllowed, false);
    assert.equal(PHASE14_POLICY_LOCKS.practiceStatePersistence, 'memory_only');
  });

  it('checks hash integrity deterministically (match, mismatch, malformed input)', () => {
    const match = checkPhase14HashIntegrity({ algorithm: 'SHA-256', recordedHash: HASH_A, currentHash: HASH_A.toUpperCase() });
    assert.equal(match.ok, true);
    if (match.ok) {
      assert.equal(match.result.status, 'match');
      assert.equal(match.result.filingReady, false);
    }
    const mismatch = checkPhase14HashIntegrity({ algorithm: 'SHA-256', recordedHash: HASH_A, currentHash: HASH_B });
    assert.equal(mismatch.ok, true);
    if (mismatch.ok) assert.equal(mismatch.result.status, 'mismatch');

    for (const bad of [
      { algorithm: 'SHA-256', recordedHash: 'abc', currentHash: HASH_A },
      { algorithm: 'MD5', recordedHash: HASH_A, currentHash: HASH_A },
      { algorithm: 'SHA-256', recordedHash: '', currentHash: HASH_A },
    ]) {
      const res = checkPhase14HashIntegrity(bad);
      assert.equal(res.ok, false, JSON.stringify(bad));
      if (!res.ok) assert.equal(res.httpStatus, 422);
    }
  });

  it('detects synthetic chain-of-custody gaps (seal mismatch, missing hash, missing certificate, unexplained delay, missing custodian)', () => {
    const res = analyzePhase14ChainOfCustody('SYNTH-P14-EX-02');
    assert.equal(res.ok, true);
    if (res.ok) {
      assert.ok(res.analysis.gaps.length >= 2);
      assert.equal(res.analysis.integrityStatus, 'gaps_found');
      assert.equal(res.analysis.filingReady, false);
      for (const gap of res.analysis.gaps) {
        assert.equal(GURMUKHI.test(gap.descriptionPa), true, gap.code);
        assert.equal(DEVANAGARI.test(gap.descriptionHi), true, gap.code);
      }
    }
    const clean = analyzePhase14ChainOfCustody('SYNTH-P14-EX-01');
    assert.equal(clean.ok, true);
    if (clean.ok) assert.equal(clean.analysis.integrityStatus, 'no_gaps_detected');

    const unknown = analyzePhase14ChainOfCustody('REAL-EX-1');
    assert.equal(unknown.ok, false);
    if (!unknown.ok) assert.equal(unknown.httpStatus, 422);
  });

  it('grades the 5-question Phase 14 assessment deterministically', () => {
    assert.equal(PHASE14_ASSESSMENT_QUESTIONS.length, 5);
    for (const q of PHASE14_ASSESSMENT_QUESTIONS) {
      assert.equal(q.options.length, 4);
      assert.ok(q.options.some((o) => o.id === q.correctOptionId));
      assert.equal(GURMUKHI.test(q.promptPa), true, q.id);
      assert.equal(DEVANAGARI.test(q.promptHi), true, q.id);
    }
    const perfect: Record<string, string> = {};
    for (const q of PHASE14_ASSESSMENT_QUESTIONS) perfect[q.id] = q.correctOptionId;
    const perfectResult = evaluatePhase14Assessment(perfect);
    assert.equal(perfectResult.score, 5);
    assert.equal(perfectResult.percentage, 100);
    assert.equal(perfectResult.masteryBand, 'proficient');
    assert.equal(perfectResult.filingReady, false);
    assert.equal(perfectResult.requiresAdvocateVerification, true);

    const empty = evaluatePhase14Assessment({});
    assert.equal(empty.score, 0);
    assert.equal(empty.masteryBand, 'needs_review');
  });

  it('compiles a study brief with filingReady=false and blocks PII/confidential notes and filingReady=true', () => {
    const ok = compilePhase14StudyBrief({
      stageIds: ['p14-stage-4-hash-integrity', 'p14-stage-5-electronic-record-certificate'],
      exhibitIds: ['SYNTH-P14-EX-02'],
      studyNote: 'Compare hash at seizure with hash at trial production.',
      language: 'bilingual',
    });
    assert.equal(ok.ok, true);
    if (ok.ok) {
      assert.equal(ok.brief.filingReady, false);
      assert.equal(ok.brief.requiresAdvocateVerification, true);
      assert.ok(ok.brief.advocateVerificationBanner.includes('NOT FILING-READY'));
      assert.equal(ok.brief.stagesIncluded.length, 2);
      assert.equal(ok.brief.exhibitsIncluded.length, 1);
    }
    const pii = compilePhase14StudyBrief({
      stageIds: ['p14-stage-1-seizure-sealing'],
      studyNote: 'Confidential client note for accused mobile 9876543210',
    });
    assert.equal(pii.ok, false);
    if (!pii.ok) {
      assert.equal(pii.httpStatus, 422);
      assert.equal(pii.code, 'CONFIDENTIAL_OR_PII_BLOCKED');
    }
    const filing = compilePhase14StudyBrief({ stageIds: ['p14-stage-1-seizure-sealing'], filingReady: true });
    assert.equal(filing.ok, false);
    if (!filing.ok) assert.equal(filing.code, 'FILING_READY_FORBIDDEN');
    const none = compilePhase14StudyBrief({ stageIds: ['nope'] });
    assert.equal(none.ok, false);
    if (!none.ok) assert.equal(none.code, 'NO_VALID_STAGES_SELECTED');
  });

  it('rejects good_law, filingReady=true, official-URL-only approval, unencrypted storage, paid AI, live payments, real client data, and incomplete 4-part verification via HTTP 422', () => {
    const stageId = 'p14-stage-5-electronic-record-certificate';
    for (const input of [
      { stageId, treatmentStatus: 'good_law' },
      { stageId, filingReady: true },
      { stageId, officialUrlOnlyApproval: true, officialSourceUrl: 'https://www.indiacode.nic.in/' },
      { stageId, persistClientNoteUnencrypted: true },
      { stageId, enableExternalPaidAi: true },
      { stageId, enableLivePayments: true },
      { stageId, enableRealClientData: true },
      { stageId: 'p14-unknown' },
      { stageId },
      {
        stageId,
        fourPartVerification: {
          officialSourceUrl: 'https://www.indiacode.nic.in/',
          documentVerified: true,
          caseIdentityVerified: true,
          relevantParagraphsVerified: true,
          subsequentTreatmentChecked: false,
          verifiedParagraphRefs: ['BSA 2023 s. 63'],
          reviewerId: 'sole-owner-review',
          reviewedAt: '2026-12-20T03:30:00.000Z',
        },
      },
    ]) {
      const res = validatePhase14VerificationSubmission(input);
      assert.equal(res.ok, false, JSON.stringify(input));
      assert.equal(res.httpStatus, 422);
    }
    const valid = validatePhase14VerificationSubmission({
      stageId,
      treatmentStatus: 'unverified',
      filingReady: false,
      fourPartVerification: {
        officialSourceUrl: 'https://www.indiacode.nic.in/',
        documentVerified: true,
        caseIdentityVerified: true,
        relevantParagraphsVerified: true,
        subsequentTreatmentChecked: true,
        verifiedParagraphRefs: ['BSA 2023 s. 63'],
        reviewerId: 'sole-owner-review',
        reviewedAt: '2026-12-20T03:30:00.000Z',
      },
    });
    assert.equal(valid.ok, true);
    assert.equal(valid.httpStatus, 200);
  });
});
