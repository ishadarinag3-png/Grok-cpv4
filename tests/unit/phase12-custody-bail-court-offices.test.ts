import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  CUSTODY_BAIL_JOURNEY_STAGES,
  PHASE12_ASSESSMENT_QUESTIONS,
  PHASE12_COURT_OFFICE_DIRECTORY,
  PHASE12_POLICY_LOCKS,
  PHASE12_STATUTORY_CROSSWALK,
  compilePhase12StudyBrief,
  computePhase12DefaultBailTimeline,
  evaluatePhase12Assessment,
  validatePhase12VerificationSubmission,
} from '@/lib/phase12-custody-bail-court-offices';

const GURMUKHI = /[\u0A00-\u0A7F]/;
const DEVANAGARI = /[\u0900-\u097F]/;

describe('Phase 12 — Custody, Bail & Court Offices (Subject Phase)', () => {
  it('provides 6 complete EN/PA (Gurmukhi)/HI (Devanagari) custody & bail stages with synthetic records and unverified 4-part status', () => {
    assert.equal(CUSTODY_BAIL_JOURNEY_STAGES.length, 6);
    const numbers = CUSTODY_BAIL_JOURNEY_STAGES.map((s) => s.stageNumber);
    assert.deepEqual(numbers, [1, 2, 3, 4, 5, 6]);
    for (const stage of CUSTODY_BAIL_JOURNEY_STAGES) {
      assert.ok(stage.id.startsWith('p12-stage-'));
      assert.ok(stage.titleEn.length > 5);
      assert.equal(GURMUKHI.test(stage.titlePa), true, stage.id);
      assert.equal(DEVANAGARI.test(stage.titleHi), true, stage.id);
      assert.equal(GURMUKHI.test(stage.summaryPa), true, stage.id);
      assert.equal(DEVANAGARI.test(stage.summaryHi), true, stage.id);
      assert.ok(stage.checklistEn.length >= 3);
      assert.equal(stage.checklistPa.length, stage.checklistEn.length);
      assert.equal(stage.checklistHi.length, stage.checklistEn.length);
      assert.ok(stage.syntheticFileExcerpt.syntheticMarker.includes('FICTIONAL'));
      assert.equal(stage.officialSourceLocator.officialSourceUrl.startsWith('https://'), true);
      assert.equal(stage.officialSourceLocator.fourPartStatus, 'pending_sole_owner_4_part_verification');
      assert.equal(stage.editorialStage, 'draft');
      assert.equal(stage.precedentTreatmentStatus, 'unverified');
      assert.equal(stage.filingReady, false);
    }
    const provisions = CUSTODY_BAIL_JOURNEY_STAGES.map((s) => s.bnssProvision).join(' | ');
    for (const sec of ['187', '480', '482', '483']) {
      assert.ok(provisions.includes(sec), `expected BNSS ${sec} coverage`);
    }
  });

  it('publishes a Punjab court-office directory (Ahlmad, Nazir, Malkhana, Copying Agency, Surety & Bail Bond desk) across Sangrur/Sunam/P&H HC without fabricating locality facts', () => {
    assert.ok(PHASE12_COURT_OFFICE_DIRECTORY.length >= 5);
    const names = PHASE12_COURT_OFFICE_DIRECTORY.map((o) => o.nameEn).join(' | ').toLowerCase();
    for (const office of ['ahlmad', 'nazir', 'malkhana', 'copying agency', 'surety']) {
      assert.ok(names.includes(office), `missing office ${office}`);
    }
    const localities = new Set(PHASE12_COURT_OFFICE_DIRECTORY.flatMap((o) => o.localities));
    assert.equal(localities.has('sangrur'), true);
    assert.equal(localities.has('sunam'), true);
    assert.equal(localities.has('phhc'), true);
    for (const office of PHASE12_COURT_OFFICE_DIRECTORY) {
      assert.equal(GURMUKHI.test(office.namePa), true, office.id);
      assert.equal(DEVANAGARI.test(office.nameHi), true, office.id);
      assert.equal(GURMUKHI.test(office.rolePa), true, office.id);
      assert.equal(DEVANAGARI.test(office.roleHi), true, office.id);
      assert.equal(office.localityCounterDetailsVerified, false);
      assert.ok(office.localityNote.includes('pending local verification'));
      assert.equal(office.filingReady, false);
    }
  });

  it('covers all 4 mandatory statutory correspondence categories (equivalent, partial_correspondence, newly_introduced, repealed)', () => {
    const categories = new Set(PHASE12_STATUTORY_CROSSWALK.map((r) => r.correspondenceCategory));
    assert.equal(categories.has('equivalent'), true);
    assert.equal(categories.has('partial_correspondence'), true);
    assert.equal(categories.has('newly_introduced'), true);
    assert.equal(categories.has('repealed'), true);
    const pairs = PHASE12_STATUTORY_CROSSWALK.map((r) => `${r.crpcOrIpcProvision} -> ${r.bnssOrBnsProvision}`).join(' | ');
    assert.ok(pairs.includes('167') && pairs.includes('187'));
    assert.ok(pairs.includes('438') && pairs.includes('482'));
    for (const row of PHASE12_STATUTORY_CROSSWALK) {
      assert.equal(GURMUKHI.test(row.practicalDifferencePa), true, row.id);
      assert.equal(DEVANAGARI.test(row.practicalDifferenceHi), true, row.id);
    }
  });

  it('enforces hard policy locks (filingReady: false, payments/paidAi/realClientData disabled)', () => {
    assert.equal(PHASE12_POLICY_LOCKS.filingReady, false);
    assert.equal(PHASE12_POLICY_LOCKS.requiresAdvocateVerification, true);
    assert.equal(PHASE12_POLICY_LOCKS.goodLawAllowed, false);
    assert.equal(PHASE12_POLICY_LOCKS.officialDomainUrlAloneVerifies, false);
    assert.equal(PHASE12_POLICY_LOCKS.paymentsEnabled, false);
    assert.equal(PHASE12_POLICY_LOCKS.externalPaidAiEnabled, false);
    assert.equal(PHASE12_POLICY_LOCKS.realClientDataProcessingEnabled, false);
    assert.equal(PHASE12_POLICY_LOCKS.unencryptedClientLocalStorageAllowed, false);
  });

  it('computes 60/90-day default bail timelines from the first remand date (Day 1) deterministically', () => {
    const sixty = computePhase12DefaultBailTimeline({
      firstRemandDate: '2026-10-01',
      statutoryLimitDays: 60,
      asOfDate: '2026-11-30',
    });
    assert.equal(sixty.ok, true);
    if (sixty.ok) {
      assert.equal(sixty.timeline.statutoryPeriodLastDay, '2026-11-29');
      assert.equal(sixty.timeline.defaultBailAvailableFrom, '2026-11-30');
      assert.equal(sixty.timeline.custodyDayCountAsOf, 61);
      assert.equal(sixty.timeline.statutoryPeriodExpired, true);
      assert.equal(sixty.timeline.filingReady, false);
    }

    const ninety = computePhase12DefaultBailTimeline({
      firstRemandDate: '2026-10-01',
      statutoryLimitDays: 90,
      asOfDate: '2026-10-10',
    });
    assert.equal(ninety.ok, true);
    if (ninety.ok) {
      assert.equal(ninety.timeline.statutoryPeriodLastDay, '2026-12-29');
      assert.equal(ninety.timeline.defaultBailAvailableFrom, '2026-12-30');
      assert.equal(ninety.timeline.custodyDayCountAsOf, 10);
      assert.equal(ninety.timeline.statutoryPeriodExpired, false);
      assert.equal(ninety.timeline.daysRemaining, 80);
    }

    const badLimit = computePhase12DefaultBailTimeline({
      firstRemandDate: '2026-10-01',
      statutoryLimitDays: 75 as 60,
      asOfDate: '2026-10-10',
    });
    assert.equal(badLimit.ok, false);
    if (!badLimit.ok) assert.equal(badLimit.httpStatus, 422);

    const badDate = computePhase12DefaultBailTimeline({
      firstRemandDate: '2026-02-30',
      statutoryLimitDays: 60,
      asOfDate: '2026-10-10',
    });
    assert.equal(badDate.ok, false);
    if (!badDate.ok) assert.equal(badDate.httpStatus, 422);
  });

  it('grades the 5-question Phase 12 custody & bail assessment deterministically', () => {
    assert.equal(PHASE12_ASSESSMENT_QUESTIONS.length, 5);
    for (const q of PHASE12_ASSESSMENT_QUESTIONS) {
      assert.equal(q.options.length, 4);
      assert.ok(q.options.some((o) => o.id === q.correctOptionId));
      assert.equal(GURMUKHI.test(q.promptPa), true, q.id);
      assert.equal(DEVANAGARI.test(q.promptHi), true, q.id);
    }
    const perfect: Record<string, string> = {};
    for (const q of PHASE12_ASSESSMENT_QUESTIONS) perfect[q.id] = q.correctOptionId;
    const perfectResult = evaluatePhase12Assessment(perfect);
    assert.equal(perfectResult.score, 5);
    assert.equal(perfectResult.percentage, 100);
    assert.equal(perfectResult.masteryBand, 'proficient');
    assert.equal(perfectResult.filingReady, false);
    assert.equal(perfectResult.requiresAdvocateVerification, true);

    const empty = evaluatePhase12Assessment({});
    assert.equal(empty.score, 0);
    assert.equal(empty.masteryBand, 'needs_review');
  });

  it('compiles a printable study brief with filingReady=false and blocks PII/confidential client notes and filingReady=true', () => {
    const ok = compilePhase12StudyBrief({
      stageIds: ['p12-stage-2-remand-custody', 'p12-stage-3-default-bail'],
      officeIds: ['p12-office-surety-bond-desk'],
      studyNote: 'Check BNSS s. 187(3) 60/90-day default bail day count from first remand.',
      language: 'bilingual',
    });
    assert.equal(ok.ok, true);
    if (ok.ok) {
      assert.equal(ok.brief.filingReady, false);
      assert.equal(ok.brief.requiresAdvocateVerification, true);
      assert.ok(ok.brief.advocateVerificationBanner.includes('NOT FILING-READY'));
      assert.equal(ok.brief.stagesIncluded.length, 2);
      assert.equal(ok.brief.officesIncluded.length, 1);
    }

    const pii = compilePhase12StudyBrief({
      stageIds: ['p12-stage-1-arrest-production'],
      studyNote: 'Confidential client note for accused mobile 9876543210',
    });
    assert.equal(pii.ok, false);
    if (!pii.ok) {
      assert.equal(pii.httpStatus, 422);
      assert.equal(pii.code, 'CONFIDENTIAL_OR_PII_BLOCKED');
    }

    const filing = compilePhase12StudyBrief({ stageIds: ['p12-stage-1-arrest-production'], filingReady: true });
    assert.equal(filing.ok, false);
    if (!filing.ok) assert.equal(filing.code, 'FILING_READY_FORBIDDEN');

    const none = compilePhase12StudyBrief({ stageIds: ['nope'] });
    assert.equal(none.ok, false);
    if (!none.ok) assert.equal(none.code, 'NO_VALID_STAGES_SELECTED');
  });

  it('rejects good_law, filingReady=true, official-URL-only approval, unencrypted storage, paid AI, live payments, real client data, and incomplete 4-part verification via HTTP 422', () => {
    const stageId = 'p12-stage-3-default-bail';
    for (const input of [
      { stageId, treatmentStatus: 'good_law' },
      { stageId, filingReady: true },
      { stageId, officialUrlOnlyApproval: true, officialSourceUrl: 'https://www.indiacode.nic.in/handle/123456789/20099' },
      { stageId, persistClientNoteUnencrypted: true },
      { stageId, enableExternalPaidAi: true },
      { stageId, enableLivePayments: true },
      { stageId, enableRealClientData: true },
      { stageId: 'p12-unknown' },
      { stageId },
      {
        stageId,
        fourPartVerification: {
          officialSourceUrl: 'https://www.indiacode.nic.in/handle/123456789/20099',
          documentVerified: true,
          caseIdentityVerified: true,
          relevantParagraphsVerified: true,
          subsequentTreatmentChecked: false,
          verifiedParagraphRefs: ['BNSS 2023 s. 187(3)'],
          reviewerId: 'sole-owner-review',
          reviewedAt: '2026-12-20T03:30:00.000Z',
        },
      },
    ]) {
      const res = validatePhase12VerificationSubmission(input);
      assert.equal(res.ok, false, JSON.stringify(input));
      assert.equal(res.httpStatus, 422);
    }

    const valid = validatePhase12VerificationSubmission({
      stageId,
      treatmentStatus: 'unverified',
      filingReady: false,
      fourPartVerification: {
        officialSourceUrl: 'https://www.indiacode.nic.in/handle/123456789/20099',
        documentVerified: true,
        caseIdentityVerified: true,
        relevantParagraphsVerified: true,
        subsequentTreatmentChecked: true,
        verifiedParagraphRefs: ['BNSS 2023 s. 187(3)'],
        reviewerId: 'sole-owner-review',
        reviewedAt: '2026-12-20T03:30:00.000Z',
      },
    });
    assert.equal(valid.ok, true);
    assert.equal(valid.httpStatus, 200);
  });
});
