import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import {
  MATRIMONIAL_PROTECTIVE_JOURNEY_STAGES,
  PHASE17_ASSESSMENT_QUESTIONS,
  PHASE17_POLICY_LOCKS,
  PHASE17_RELIEF_TRACKS,
  PHASE17_STATUTORY_CROSSWALK,
  PHASE17_SYNTHETIC_RECORDS,
  compilePhase17StudyBrief,
  evaluatePhase17Assessment,
  validatePhase17VerificationSubmission,
} from '@/lib/phase17-matrimonial-protective-remedies';

const GURMUKHI = /[\u0A00-\u0A7F]/;
const DEVANAGARI = /[\u0900-\u097F]/;
const ROOT = path.resolve(__dirname, '..', '..');

describe('Phase 17 — Matrimonial & Protective Remedies (Subject Phase)', () => {
  it('provides 7 complete EN/PA (Gurmukhi)/HI (Devanagari) stages covering cruelty, dowry demands, DV relief, maintenance, mediation, bail/quashing and evidence',
    () => {
      assert.equal(MATRIMONIAL_PROTECTIVE_JOURNEY_STAGES.length, 7);
      assert.deepEqual(
        MATRIMONIAL_PROTECTIVE_JOURNEY_STAGES.map((s) => s.stageNumber),
        [1, 2, 3, 4, 5, 6, 7]
      );
      const topics = MATRIMONIAL_PROTECTIVE_JOURNEY_STAGES.map((s) => s.topicKey);
      for (const t of [
        'cruelty',
        'dowry_demands',
        'domestic_violence_relief',
        'maintenance',
        'mediation_settlement',
        'anticipatory_bail_quashing',
        'evidence',
      ]) {
        assert.ok(topics.includes(t as (typeof topics)[number]), `missing topic ${t}`);
      }
      for (const stage of MATRIMONIAL_PROTECTIVE_JOURNEY_STAGES) {
        assert.ok(stage.id.startsWith('p17-stage-'), stage.id);
        assert.ok(stage.titleEn.length > 5);
        for (const pa of [stage.titlePa, stage.summaryPa, stage.practicalRecordPa, ...stage.checklistPa]) {
          assert.equal(GURMUKHI.test(pa), true, `${stage.id} PA`);
        }
        for (const hi of [stage.titleHi, stage.summaryHi, stage.practicalRecordHi, ...stage.checklistHi]) {
          assert.equal(DEVANAGARI.test(hi), true, `${stage.id} HI`);
        }
        assert.ok(stage.checklistEn.length >= 3);
        assert.equal(stage.checklistPa.length, stage.checklistEn.length);
        assert.equal(stage.checklistHi.length, stage.checklistEn.length);
        assert.ok(stage.syntheticFileExcerpt.syntheticMarker.includes('FICTIONAL'));
        assert.ok(stage.syntheticFileExcerpt.syntheticMarker.includes('SYNTH-P17-'));
        assert.equal(stage.officialSourceLocator.officialSourceUrl.startsWith('https://'), true);
        assert.equal(stage.officialSourceLocator.fourPartStatus, 'pending_sole_owner_4_part_verification');
        assert.equal(stage.editorialStage, 'draft');
        assert.equal(stage.precedentTreatmentStatus, 'unverified');
        assert.equal(stage.filingReady, false);
        assert.ok(stage.proofQuestionsEn.length >= 3, `${stage.id} proof questions`);
      }
    }
  );

  it('uses distinct synthetic records (criminal-allegation file and nonfatal protective-relief application) set in Sunam/Sangrur',
    () => {
      assert.ok(PHASE17_SYNTHETIC_RECORDS.length >= 2);
      const ids = PHASE17_SYNTHETIC_RECORDS.map((r) => r.recordId);
      assert.equal(new Set(ids).size, ids.length);
      for (const rec of PHASE17_SYNTHETIC_RECORDS) {
        assert.ok(rec.recordId.startsWith('SYNTH-P17-'), rec.recordId);
        assert.ok(rec.badge.includes('FICTIONAL'));
        assert.match(`${rec.forumEn} ${rec.localityEn}`, /Sunam|Sangrur/);
      }
      assert.ok(PHASE17_SYNTHETIC_RECORDS.some((r) => r.track === 'protective_relief' && r.nonfatal === true));
      assert.ok(PHASE17_SYNTHETIC_RECORDS.some((r) => r.track === 'matrimonial_criminal'));
      const used = new Set(MATRIMONIAL_PROTECTIVE_JOURNEY_STAGES.map((s) => s.syntheticFileExcerpt.recordId));
      assert.ok(used.size >= 2, 'stages should draw on distinct synthetic records');
    }
  );

  it('separates parallel tracks: matrimonial criminal allegations, protective relief, maintenance and family proceedings',
    () => {
      const tracks = new Set(PHASE17_RELIEF_TRACKS.map((t) => t.id));
      for (const t of ['matrimonial_criminal', 'protective_relief', 'maintenance', 'family_proceedings']) {
        assert.equal(tracks.has(t as never), true, t);
      }
      for (const track of PHASE17_RELIEF_TRACKS) {
        assert.equal(GURMUKHI.test(track.namePa), true, track.id);
        assert.equal(DEVANAGARI.test(track.nameHi), true, track.id);
        assert.ok(track.legalTestEn.length > 10);
        assert.ok(track.forumEn.length > 3);
        assert.ok(track.reliefEn.length > 3);
      }
    }
  );

  it('flags every statutory reference for legal review and never asserts good_law or cites judgments as holdings',
    () => {
      const all = [
        ...MATRIMONIAL_PROTECTIVE_JOURNEY_STAGES.map((s) => s.statutoryReviewStatus),
        ...PHASE17_STATUTORY_CROSSWALK.map((r) => r.statutoryReviewStatus),
      ];
      for (const status of all) {
        assert.ok(
          status === 'research_lead_pending_legal_review' || status === 'standard_reference_pending_legal_review',
          status
        );
      }
      const serialized = JSON.stringify({
        MATRIMONIAL_PROTECTIVE_JOURNEY_STAGES,
        PHASE17_STATUTORY_CROSSWALK,
        PHASE17_ASSESSMENT_QUESTIONS,
      });
      assert.equal(/"good_law"/.test(serialized), false);
      assert.equal(/\b(19|20)\d\d\s*(SCC|SCR|AIR)\b|\(\d{4}\)\s*\d+\s*SCC/.test(serialized), false);
    }
  );

  it('keeps all 4 statutory correspondence categories distinct in the crosswalk',
    () => {
      const categories = PHASE17_STATUTORY_CROSSWALK.map((r) => r.correspondenceCategory);
      for (const c of ['equivalent', 'partial_correspondence', 'newly_introduced', 'repealed']) {
        assert.ok(categories.includes(c as (typeof categories)[number]), `missing ${c}`);
      }
      for (const row of PHASE17_STATUTORY_CROSSWALK) {
        assert.equal(GURMUKHI.test(row.practicalDifferencePa), true, row.id);
        assert.equal(DEVANAGARI.test(row.practicalDifferenceHi), true, row.id);
      }
    }
  );

  it('enforces hard policy locks',
    () => {
      assert.equal(PHASE17_POLICY_LOCKS.filingReady, false);
      assert.equal(PHASE17_POLICY_LOCKS.requiresAdvocateVerification, true);
      assert.equal(PHASE17_POLICY_LOCKS.goodLawAllowed, false);
      assert.equal(PHASE17_POLICY_LOCKS.officialDomainUrlAloneVerifies, false);
      assert.equal(PHASE17_POLICY_LOCKS.paymentsEnabled, false);
      assert.equal(PHASE17_POLICY_LOCKS.externalPaidAiEnabled, false);
      assert.equal(PHASE17_POLICY_LOCKS.realClientDataProcessingEnabled, false);
      assert.equal(PHASE17_POLICY_LOCKS.unencryptedClientLocalStorageAllowed, false);
      assert.equal(PHASE17_POLICY_LOCKS.externalNetworkCallsEnabled, false);
    }
  );

  it('grades the 5-question bilingual assessment deterministically',
    () => {
      assert.equal(PHASE17_ASSESSMENT_QUESTIONS.length, 5);
      for (const q of PHASE17_ASSESSMENT_QUESTIONS) {
        assert.equal(q.options.length, 4);
        assert.ok(q.options.some((o) => o.id === q.correctOptionId));
        assert.equal(GURMUKHI.test(q.promptPa), true, q.id);
        assert.equal(DEVANAGARI.test(q.promptHi), true, q.id);
        assert.ok(MATRIMONIAL_PROTECTIVE_JOURNEY_STAGES.some((s) => s.id === q.stageId), q.id);
      }
      const perfect: Record<string, string> = {};
      for (const q of PHASE17_ASSESSMENT_QUESTIONS) perfect[q.id] = q.correctOptionId;
      const perfectResult = evaluatePhase17Assessment(perfect);
      assert.equal(perfectResult.score, 5);
      assert.equal(perfectResult.percentage, 100);
      assert.equal(perfectResult.masteryBand, 'proficient');
      assert.equal(perfectResult.filingReady, false);
      assert.equal(perfectResult.requiresAdvocateVerification, true);

      const empty = evaluatePhase17Assessment({});
      assert.equal(empty.score, 0);
      assert.equal(empty.masteryBand, 'needs_review');
    }
  );

  it('compiles a study brief with filingReady=false and blocks PII notes, filingReady=true and unencrypted storage',
    () => {
      const ok = compilePhase17StudyBrief({
        stageIds: ['p17-stage-3-dv-protection-relief', 'p17-stage-4-maintenance'],
        studyNote: 'Separate protection order relief from maintenance proceedings; check forum for each.',
        language: 'bilingual',
      });
      assert.equal(ok.ok, true);
      if (ok.ok) {
        assert.equal(ok.brief.filingReady, false);
        assert.equal(ok.brief.requiresAdvocateVerification, true);
        assert.ok(ok.brief.advocateVerificationBanner.includes('NOT FILING-READY'));
        assert.equal(ok.brief.stagesIncluded.length, 2);
      }

      const pii = compilePhase17StudyBrief({
        stageIds: ['p17-stage-1-cruelty'],
        studyNote: 'Confidential client note for complainant mobile 9876543210',
      });
      assert.equal(pii.ok, false);
      if (!pii.ok) {
        assert.equal(pii.httpStatus, 422);
        assert.equal(pii.code, 'CONFIDENTIAL_OR_PII_BLOCKED');
      }

      const filing = compilePhase17StudyBrief({ stageIds: ['p17-stage-1-cruelty'], filingReady: true });
      assert.equal(filing.ok, false);
      if (!filing.ok) assert.equal(filing.code, 'FILING_READY_FORBIDDEN');

      const store = compilePhase17StudyBrief({ stageIds: ['p17-stage-1-cruelty'], persistClientNoteUnencrypted: true });
      assert.equal(store.ok, false);
      if (!store.ok) assert.equal(store.code, 'UNENCRYPTED_CLIENT_STORAGE_FORBIDDEN');

      const none = compilePhase17StudyBrief({ stageIds: ['nope'] });
      assert.equal(none.ok, false);
      if (!none.ok) assert.equal(none.code, 'NO_VALID_STAGES_SELECTED');
    }
  );

  it('rejects good_law, filingReady, official-URL-only approval, unencrypted storage, paid AI, payments, real client data and incomplete 4-part verification with HTTP 422',
    () => {
      const stageId = 'p17-stage-6-anticipatory-bail-quashing';
      for (const input of [
        { stageId, treatmentStatus: 'good_law' },
        { stageId, filingReady: true },
        { stageId, officialUrlOnlyApproval: true, officialSourceUrl: 'https://www.indiacode.nic.in/' },
        { stageId, persistClientNoteUnencrypted: true },
        { stageId, enableExternalPaidAi: true },
        { stageId, enableLivePayments: true },
        { stageId, enableRealClientData: true },
        { stageId: 'p17-unknown' },
        { stageId },
        {
          stageId,
          fourPartVerification: {
            officialSourceUrl: 'https://www.indiacode.nic.in/',
            documentVerified: true,
            caseIdentityVerified: true,
            relevantParagraphsVerified: true,
            subsequentTreatmentChecked: false,
            verifiedParagraphRefs: ['BNS 2023'],
            reviewerId: 'sole-owner-review',
            reviewedAt: '2026-12-20T03:30:00.000Z',
          },
        },
      ]) {
        const res = validatePhase17VerificationSubmission(input);
        assert.equal(res.ok, false, JSON.stringify(input));
        assert.equal(res.httpStatus, 422);
      }

      const valid = validatePhase17VerificationSubmission({
        stageId,
        treatmentStatus: 'unverified',
        filingReady: false,
        fourPartVerification: {
          officialSourceUrl: 'https://www.indiacode.nic.in/',
          documentVerified: true,
          caseIdentityVerified: true,
          relevantParagraphsVerified: true,
          subsequentTreatmentChecked: true,
          verifiedParagraphRefs: ['BNS 2023 research lead'],
          reviewerId: 'sole-owner-review',
          reviewedAt: '2026-12-20T03:30:00.000Z',
        },
      });
      assert.equal(valid.ok, true);
      assert.equal(valid.httpStatus, 200);
    }
  );

  it('ships a client panel with memory-only state (no localStorage/sessionStorage) and the phase17 anchor',
    () => {
      const src = readFileSync(path.join(ROOT, 'components/courses/Phase17MatrimonialProtectiveRemediesPanel.tsx'), 'utf8');
      assert.ok(src.startsWith("'use client'"));
      assert.ok(src.includes('id="phase17-matrimonial-protective-remedies"'));
      assert.ok(src.includes('export function Phase17MatrimonialProtectiveRemediesPanel('));
      assert.equal(/localStorage|sessionStorage/.test(src), false);
      assert.ok(src.includes('FILING-READY: FALSE'));
      const route = readFileSync(path.join(ROOT, 'app/api/phase17-matrimonial-protective-remedies/route.ts'), 'utf8');
      assert.equal(/fetch\(|axios/.test(route), false);
    }
  );
});
