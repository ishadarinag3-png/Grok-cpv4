import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import {
  PHASE16_ASSESSMENT_QUESTIONS,
  PHASE16_MEMORY_ONLY_CHECKLIST,
  PHASE16_POLICY_LOCKS,
  PHASE16_STATUTORY_CROSSWALK,
  PHASE16_TRACKS,
  VIGILANCE_NDPS_ARMS_JOURNEY_STAGES,
  classifyPhase16NdpsQuantityBand,
  compilePhase16StudyBrief,
  evaluatePhase16Assessment,
  evaluatePhase16StoragePolicy,
  validatePhase16VerificationSubmission,
} from '@/lib/phase16-vigilance-ndps-arms';

const GURMUKHI = /[\u0A00-\u0A7F]/;
const DEVANAGARI = /[\u0900-\u097F]/;

describe('Phase 16 — Vigilance, NDPS & Arms Act (Subject Phase)', () => {
  it('defines three bilingual tracks (Vigilance, NDPS, Arms Act), each a linked SYNTHETIC Punjab case file', () => {
    assert.deepEqual(
      PHASE16_TRACKS.map((t) => t.id),
      ['vigilance', 'ndps', 'arms']
    );
    const markers = new Set<string>();
    for (const track of PHASE16_TRACKS) {
      assert.equal(GURMUKHI.test(track.titlePa), true, track.id);
      assert.equal(DEVANAGARI.test(track.titleHi), true, track.id);
      assert.ok(track.syntheticCaseFileId.startsWith('SYNTH-P16-'), track.id);
      assert.ok(track.syntheticBadge.includes('SYNTHETIC'), track.id);
      assert.ok(/Sangrur|Sunam/.test(track.settingEn), track.id);
      assert.ok(track.stageIds.length >= 3, track.id);
      for (const sid of track.stageIds) {
        assert.ok(VIGILANCE_NDPS_ARMS_JOURNEY_STAGES.some((s) => s.id === sid && s.trackId === track.id), sid);
      }
      markers.add(track.syntheticCaseFileId);
    }
    assert.equal(markers.size, 3);
  });

  it('covers vigilance (trap, demand & acceptance, sanction, presumption), NDPS (search, sampling, conscious possession, quantity, bail) and Arms (licensing, possession, recovery, forensic, sanction)', () => {
    const text = (trackId: string) =>
      VIGILANCE_NDPS_ARMS_JOURNEY_STAGES.filter((s) => s.trackId === trackId)
        .map((s) => `${s.titleEn} ${s.summaryEn} ${s.checklistEn.join(' ')}`)
        .join(' ')
        .toLowerCase();
    const vig = text('vigilance');
    for (const k of ['trap', 'demand', 'acceptance', 'sanction', 'presumption']) assert.ok(vig.includes(k), `vigilance missing ${k}`);
    const ndps = text('ndps');
    for (const k of ['search', 'seizure', 'sampl', 'conscious possession', 'small quantity', 'intermediate', 'commercial quantity', 'bail'])
      assert.ok(ndps.includes(k), `ndps missing ${k}`);
    const arms = text('arms');
    for (const k of ['licen', 'possession', 'recovery', 'forensic', 'sanction']) assert.ok(arms.includes(k), `arms missing ${k}`);
  });

  it('provides complete EN/PA (Gurmukhi)/HI (Devanagari) stages with synthetic excerpts, unverified status and legal-review flags', () => {
    assert.ok(VIGILANCE_NDPS_ARMS_JOURNEY_STAGES.length >= 9);
    VIGILANCE_NDPS_ARMS_JOURNEY_STAGES.forEach((stage, i) => {
      assert.equal(stage.stageNumber, i + 1);
      assert.ok(stage.id.startsWith('p16-stage-'));
      assert.ok(stage.titleEn.length > 5);
      for (const f of [stage.titlePa, stage.summaryPa, stage.practicalRecordPa, ...stage.checklistPa]) {
        assert.equal(GURMUKHI.test(f), true, `${stage.id} PA`);
      }
      for (const f of [stage.titleHi, stage.summaryHi, stage.practicalRecordHi, ...stage.checklistHi]) {
        assert.equal(DEVANAGARI.test(f), true, `${stage.id} HI`);
      }
      assert.equal(stage.checklistPa.length, stage.checklistEn.length);
      assert.equal(stage.checklistHi.length, stage.checklistEn.length);
      assert.ok(stage.checklistEn.length >= 3);
      assert.ok(stage.syntheticFileExcerpt.syntheticMarker.includes('FICTIONAL'));
      assert.ok(stage.syntheticFileExcerpt.syntheticMarker.includes('SYNTH-P16-'));
      assert.ok(stage.syntheticFileExcerpt.excerptEn.includes('[FICTIONAL]'));
      assert.equal(stage.officialSourceLocator.fourPartStatus, 'pending_sole_owner_4_part_verification');
      assert.equal(typeof stage.legalReviewRequired, 'boolean');
      assert.equal(stage.editorialStage, 'draft');
      assert.equal(stage.precedentTreatmentStatus, 'unverified');
      assert.equal(stage.filingReady, false);
    });
  });

  it('never embeds real judgment citations or marks anything good_law', () => {
    const src = readFileSync(path.join(process.cwd(), 'lib/phase16-vigilance-ndps-arms.ts'), 'utf8');
    assert.equal(/precedentTreatmentStatus:\s*['"]good_law/.test(src), false);
    assert.equal(src.includes('goodLawAllowed: false'), true);
    assert.equal(/\b(AIR|SCC|SCR)\s*\d{4}|\(\d{4}\)\s*\d+\s*SCC|\bvs?\.\s+State of/i.test(src), false);
    for (const s of VIGILANCE_NDPS_ARMS_JOURNEY_STAGES) assert.notEqual(s.precedentTreatmentStatus as string, 'good_law');
  });

  it('covers all 4 mandatory statutory correspondence categories as distinct values', () => {
    const categories = new Set(PHASE16_STATUTORY_CROSSWALK.map((r) => r.correspondenceCategory));
    assert.deepEqual([...categories].sort(), ['equivalent', 'newly_introduced', 'partial_correspondence', 'repealed']);
    for (const row of PHASE16_STATUTORY_CROSSWALK) {
      assert.equal(GURMUKHI.test(row.practicalDifferencePa), true, row.id);
      assert.equal(DEVANAGARI.test(row.practicalDifferenceHi), true, row.id);
      assert.equal(typeof row.legalReviewRequired, 'boolean', row.id);
    }
    assert.ok(PHASE16_STATUTORY_CROSSWALK.some((r) => r.legalReviewRequired));
  });

  it('classifies NDPS quantity bands in words only (small / intermediate / commercial) and rejects unknown bands with 422', () => {
    const small = classifyPhase16NdpsQuantityBand('small');
    const mid = classifyPhase16NdpsQuantityBand('intermediate');
    const comm = classifyPhase16NdpsQuantityBand('commercial');
    for (const r of [small, mid, comm]) {
      assert.equal(r.ok, true);
      if (r.ok) {
        assert.equal(r.classification.filingReady, false);
        assert.equal(r.classification.legalReviewRequired, true);
        assert.equal(/\d+\s*(g|kg|gram)/i.test(r.classification.descriptionEn), false);
        assert.equal(GURMUKHI.test(r.classification.descriptionPa), true);
        assert.equal(DEVANAGARI.test(r.classification.descriptionHi), true);
      }
    }
    if (comm.ok) assert.equal(comm.classification.section37RigoursApply, true);
    if (small.ok) assert.equal(small.classification.section37RigoursApply, false);
    if (mid.ok) assert.equal(mid.classification.section37RigoursApply, false);
    const bad = classifyPhase16NdpsQuantityBand('huge');
    assert.equal(bad.ok, false);
    if (!bad.ok) assert.equal(bad.httpStatus, 422);
  });

  it('enforces hard policy locks and keeps checklist/practice state memory-only', () => {
    assert.equal(PHASE16_POLICY_LOCKS.filingReady, false);
    assert.equal(PHASE16_POLICY_LOCKS.requiresAdvocateVerification, true);
    assert.equal(PHASE16_POLICY_LOCKS.goodLawAllowed, false);
    assert.equal(PHASE16_POLICY_LOCKS.officialDomainUrlAloneVerifies, false);
    assert.equal(PHASE16_POLICY_LOCKS.paymentsEnabled, false);
    assert.equal(PHASE16_POLICY_LOCKS.externalPaidAiEnabled, false);
    assert.equal(PHASE16_POLICY_LOCKS.realClientDataProcessingEnabled, false);
    assert.equal(PHASE16_POLICY_LOCKS.unencryptedClientLocalStorageAllowed, false);
    assert.ok(PHASE16_MEMORY_ONLY_CHECKLIST.length >= 6);
    for (const item of PHASE16_MEMORY_ONLY_CHECKLIST) {
      assert.equal(GURMUKHI.test(item.labelPa), true, item.id);
      assert.equal(DEVANAGARI.test(item.labelHi), true, item.id);
    }
    const confidential = evaluatePhase16StoragePolicy({ storage: 'localStorage', confidential: true, content: 'Client trap notes' });
    assert.equal(confidential.allowed, false);
    const plain = evaluatePhase16StoragePolicy({ storage: 'memory', confidential: false, content: 'Stage 2 viewed' });
    assert.equal(plain.allowed, true);
    assert.equal(plain.persistence, 'memory_only');
  });

  it('panel component keeps practice state in memory (no localStorage / sessionStorage)', () => {
    const src = readFileSync(path.join(process.cwd(), 'components/courses/Phase16VigilanceNdpsArmsPanel.tsx'), 'utf8');
    assert.equal(/(window\.)?(localStorage|sessionStorage)\s*(\.\s*\w|\[)/.test(src), false);
    assert.ok(src.includes('Phase16VigilanceNdpsArmsPanel'));
  });

  it('grades the Phase 16 assessment deterministically across all three tracks', () => {
    assert.ok(PHASE16_ASSESSMENT_QUESTIONS.length >= 6);
    const tracks = new Set(PHASE16_ASSESSMENT_QUESTIONS.map((q) => q.trackId));
    assert.equal(tracks.size, 3);
    for (const q of PHASE16_ASSESSMENT_QUESTIONS) {
      assert.equal(q.options.length, 4);
      assert.ok(q.options.some((o) => o.id === q.correctOptionId));
      assert.equal(GURMUKHI.test(q.promptPa), true, q.id);
      assert.equal(DEVANAGARI.test(q.promptHi), true, q.id);
    }
    const perfect: Record<string, string> = {};
    for (const q of PHASE16_ASSESSMENT_QUESTIONS) perfect[q.id] = q.correctOptionId;
    const perfectResult = evaluatePhase16Assessment(perfect);
    assert.equal(perfectResult.score, PHASE16_ASSESSMENT_QUESTIONS.length);
    assert.equal(perfectResult.percentage, 100);
    assert.equal(perfectResult.masteryBand, 'proficient');
    assert.equal(perfectResult.filingReady, false);
    const empty = evaluatePhase16Assessment({});
    assert.equal(empty.score, 0);
    assert.equal(empty.masteryBand, 'needs_review');
  });

  it('compiles a study brief with filingReady=false and blocks PII/confidential notes, filingReady=true and invalid tracks', () => {
    const ok = compilePhase16StudyBrief({
      stageIds: ['p16-stage-2-vigilance-demand-acceptance'],
      trackIds: ['ndps'],
      studyNote: 'Compare seal and sample memo entries with the malkhana register.',
      language: 'bilingual',
    });
    assert.equal(ok.ok, true);
    if (ok.ok) {
      assert.equal(ok.brief.filingReady, false);
      assert.equal(ok.brief.requiresAdvocateVerification, true);
      assert.ok(ok.brief.advocateVerificationBanner.includes('NOT FILING-READY'));
      assert.ok(ok.brief.stagesIncluded.length >= 4);
      assert.ok(ok.brief.stagesIncluded.some((s) => s.trackId === 'ndps'));
    }
    const pii = compilePhase16StudyBrief({
      stageIds: ['p16-stage-1-vigilance-complaint-trap-planning'],
      studyNote: 'Confidential client note mobile 9876543210',
    });
    assert.equal(pii.ok, false);
    if (!pii.ok) assert.equal(pii.code, 'CONFIDENTIAL_OR_PII_BLOCKED');
    const filing = compilePhase16StudyBrief({ stageIds: ['p16-stage-1-vigilance-complaint-trap-planning'], filingReady: true });
    assert.equal(filing.ok, false);
    if (!filing.ok) assert.equal(filing.code, 'FILING_READY_FORBIDDEN');
    const none = compilePhase16StudyBrief({ stageIds: ['nope'], trackIds: ['nope'] });
    assert.equal(none.ok, false);
    if (!none.ok) assert.equal(none.code, 'NO_VALID_STAGES_SELECTED');
  });

  it('rejects good_law, filingReady=true, official-URL-only approval, unencrypted storage, paid AI, payments, real client data and incomplete 4-part verification with HTTP 422', () => {
    const stageId = 'p16-stage-5-ndps-sampling-52a';
    for (const input of [
      { stageId, treatmentStatus: 'good_law' },
      { stageId, filingReady: true },
      { stageId, officialUrlOnlyApproval: true, officialSourceUrl: 'https://www.indiacode.nic.in/' },
      { stageId, persistClientNoteUnencrypted: true },
      { stageId, enableExternalPaidAi: true },
      { stageId, enableLivePayments: true },
      { stageId, enableRealClientData: true },
      { stageId: 'p16-unknown' },
      { stageId },
      {
        stageId,
        fourPartVerification: {
          officialSourceUrl: 'https://www.indiacode.nic.in/',
          documentVerified: true,
          caseIdentityVerified: true,
          relevantParagraphsVerified: false,
          subsequentTreatmentChecked: true,
          verifiedParagraphRefs: ['NDPS Act s. 52A'],
          reviewerId: 'sole-owner-review',
          reviewedAt: '2026-12-20T03:30:00.000Z',
        },
      },
    ]) {
      const res = validatePhase16VerificationSubmission(input);
      assert.equal(res.ok, false, JSON.stringify(input));
      assert.equal(res.httpStatus, 422);
    }
    const valid = validatePhase16VerificationSubmission({
      stageId,
      treatmentStatus: 'unverified',
      filingReady: false,
      fourPartVerification: {
        officialSourceUrl: 'https://www.indiacode.nic.in/',
        documentVerified: true,
        caseIdentityVerified: true,
        relevantParagraphsVerified: true,
        subsequentTreatmentChecked: true,
        verifiedParagraphRefs: ['NDPS Act s. 52A'],
        reviewerId: 'sole-owner-review',
        reviewedAt: '2026-12-20T03:30:00.000Z',
      },
    });
    assert.equal(valid.ok, true);
    assert.equal(valid.httpStatus, 200);
    if (valid.ok) assert.equal(valid.filingReady, false);
  });
});
