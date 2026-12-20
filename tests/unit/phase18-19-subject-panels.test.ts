import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

import {
  MOTOR_ACCIDENT_MACT_JOURNEY_STAGES,
  PHASE18_ASSESSMENT_QUESTIONS,
  PHASE18_POLICY_LOCKS,
  PHASE18_PRACTICE_TRACKS,
  PHASE18_STATUTORY_CROSSWALK,
  PHASE18_SYNTHETIC_RECORDS,
  compilePhase18StudyBrief,
  evaluatePhase18Assessment,
  validatePhase18VerificationSubmission,
} from '@/lib/phase18-motor-accidents-mact';

import {
  PHASE19_ASSESSMENT_QUESTIONS,
  PHASE19_POLICY_LOCKS,
  PHASE19_PRACTICE_TRACKS,
  PHASE19_STATUTORY_CROSSWALK,
  PHASE19_SYNTHETIC_RECORDS,
  PUNJAB_SPECIAL_CYBER_JOURNEY_STAGES,
  compilePhase19StudyBrief,
  evaluatePhase19Assessment,
  validatePhase19VerificationSubmission,
} from '@/lib/phase19-punjab-special-cyber-financial';

import { GET as getPhase18, POST as postPhase18 } from '@/app/api/phase18-motor-accidents-mact/route';
import { GET as getPhase19, POST as postPhase19 } from '@/app/api/phase19-punjab-special-cyber-financial/route';
import { NextRequest } from 'next/server';

const GURMUKHI = /[\u0A00-\u0A7F]/;
const DEVANAGARI = /[\u0900-\u097F]/;

describe('Phase 18 — Motor Accidents, Rash & Negligent Driving & MACT Coordination', () => {
  it('provides 7 bilingual (EN + PA only, 0 Devanagari) draft stages with synthetic excerpts and hard locks', () => {
    assert.equal(MOTOR_ACCIDENT_MACT_JOURNEY_STAGES.length, 7);
    assert.equal(PHASE18_SYNTHETIC_RECORDS.length, 4);
    assert.equal(PHASE18_PRACTICE_TRACKS.length, 4);

    for (const stage of MOTOR_ACCIDENT_MACT_JOURNEY_STAGES) {
      assert.equal(stage.editorialStage, 'draft', stage.id);
      assert.equal(stage.filingReady, false, stage.id);
      assert.equal(stage.precedentTreatmentStatus, 'unverified', stage.id);
      assert.equal(stage.syntheticFileExcerpt.syntheticMarker, 'FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE', stage.id);
      assert.equal(GURMUKHI.test(stage.titlePa), true, stage.id);
      assert.equal(GURMUKHI.test(stage.summaryPa), true, stage.id);
      assert.equal(DEVANAGARI.test(stage.titlePa + stage.summaryPa + stage.practicalRecordPa + stage.checklistPa.join(' ')), false, stage.id);
    }

    const serialized = JSON.stringify({
      MOTOR_ACCIDENT_MACT_JOURNEY_STAGES,
      PHASE18_STATUTORY_CROSSWALK,
      PHASE18_ASSESSMENT_QUESTIONS,
    });
    assert.equal(/"good_law"/.test(serialized), false);
    assert.equal(DEVANAGARI.test(serialized), false);
    assert.equal(/PENDING LOCAL VERIFICATION/.test(serialized), true);
    assert.equal(/VERIFICATION PENDING/.test(serialized), true);
    assert.equal(/\b(19|20)\d\d\s*(SCC|SCR|AIR)\b|\(\d{4}\)\s*\d+\s*SCC/.test(serialized), false);
  });

  it('keeps all 4 statutory correspondence categories distinct in Phase 18 crosswalk', () => {
    const categories = PHASE18_STATUTORY_CROSSWALK.map((r) => r.correspondenceCategory);
    for (const c of ['equivalent', 'partial_correspondence', 'newly_introduced', 'repealed'] as const) {
      assert.ok(categories.includes(c), `missing ${c}`);
    }
    for (const row of PHASE18_STATUTORY_CROSSWALK) {
      assert.equal(GURMUKHI.test(row.practicalDifferencePa), true, row.id);
      assert.equal(DEVANAGARI.test(row.practicalDifferencePa), false, row.id);
    }
  });

  it('enforces Phase 18 policy locks, assessment grading, brief compilation, and verification gates', () => {
    assert.equal(PHASE18_POLICY_LOCKS.filingReady, false);
    assert.equal(PHASE18_POLICY_LOCKS.goodLawAllowed, false);
    assert.equal(PHASE18_POLICY_LOCKS.paymentsEnabled, false);
    assert.equal(PHASE18_POLICY_LOCKS.externalPaidAiEnabled, false);

    assert.equal(PHASE18_ASSESSMENT_QUESTIONS.length, 5);
    const perfectAnswers = Object.fromEntries(PHASE18_ASSESSMENT_QUESTIONS.map((q) => [q.id, q.correctOptionId]));
    const graded = evaluatePhase18Assessment(perfectAnswers);
    assert.equal(graded.score, 5);
    assert.equal(graded.percentage, 100);
    assert.equal(graded.masteryBand, 'proficient');
    assert.equal(graded.filingReady, false);

    const blockedBrief = compilePhase18StudyBrief({
      stageIds: ['p18-stage-1-fir-mlr-mechanical'],
      filingReady: true,
    });
    assert.equal(blockedBrief.ok, false);

    const piiBrief = compilePhase18StudyBrief({
      stageIds: ['p18-stage-1-fir-mlr-mechanical'],
      studyNote: 'Client mobile 9876543210',
    });
    assert.equal(piiBrief.ok, false);

    const okBrief = compilePhase18StudyBrief({
      stageIds: ['p18-stage-1-fir-mlr-mechanical', 'p18-stage-3-dar-mv-act'],
      studyNote: 'Comparing mechanical inspection against DAR policy timeline.',
      language: 'bilingual',
    });
    assert.equal(okBrief.ok, true);
    if (okBrief.ok) {
      assert.equal(okBrief.brief.filingReady, false);
      assert.equal(okBrief.brief.stagesIncluded.length, 2);
    }

    const badVer = validatePhase18VerificationSubmission({
      stageId: 'p18-stage-2-bns-ipc-crosswalk',
      treatmentStatus: 'good_law',
    });
    assert.equal(badVer.ok, false);
  });

  it('serves GET and enforces 422 hard locks on POST for /api/phase18-motor-accidents-mact', async () => {
    const getRes = await getPhase18();
    assert.equal(getRes.status, 200);
    const payload = await getRes.json();
    assert.equal(payload.ok, true);
    assert.equal(payload.phase, 18);
    assert.equal(payload.stages.length, 7);

    const req = new NextRequest('http://localhost/api/phase18-motor-accidents-mact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'compile_study_brief', stageIds: ['p18-stage-1-fir-mlr-mechanical'], filingReady: true }),
    });
    const postRes = await postPhase18(req);
    assert.equal(postRes.status, 422);
  });
});

describe('Phase 19 — Punjab Special Statutes, Cyber & Financial Crime Files', () => {
  it('provides 7 bilingual (EN + PA only, 0 Devanagari) draft stages with synthetic excerpts and hard locks', () => {
    assert.equal(PUNJAB_SPECIAL_CYBER_JOURNEY_STAGES.length, 7);
    assert.equal(PHASE19_SYNTHETIC_RECORDS.length, 4);
    assert.equal(PHASE19_PRACTICE_TRACKS.length, 4);

    for (const stage of PUNJAB_SPECIAL_CYBER_JOURNEY_STAGES) {
      assert.equal(stage.editorialStage, 'draft', stage.id);
      assert.equal(stage.filingReady, false, stage.id);
      assert.equal(stage.precedentTreatmentStatus, 'unverified', stage.id);
      assert.equal(stage.syntheticFileExcerpt.syntheticMarker, 'FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE', stage.id);
      assert.equal(GURMUKHI.test(stage.titlePa), true, stage.id);
      assert.equal(GURMUKHI.test(stage.summaryPa), true, stage.id);
      assert.equal(DEVANAGARI.test(stage.titlePa + stage.summaryPa + stage.practicalRecordPa + stage.checklistPa.join(' ')), false, stage.id);
    }

    const serialized = JSON.stringify({
      PUNJAB_SPECIAL_CYBER_JOURNEY_STAGES,
      PHASE19_STATUTORY_CROSSWALK,
      PHASE19_ASSESSMENT_QUESTIONS,
    });
    assert.equal(/"good_law"/.test(serialized), false);
    assert.equal(DEVANAGARI.test(serialized), false);
    assert.equal(/PENDING LOCAL VERIFICATION/.test(serialized), true);
    assert.equal(/VERIFICATION PENDING/.test(serialized), true);
    assert.equal(/\b(19|20)\d\d\s*(SCC|SCR|AIR)\b|\(\d{4}\)\s*\d+\s*SCC/.test(serialized), false);
  });

  it('keeps all 4 statutory correspondence categories distinct in Phase 19 crosswalk', () => {
    const categories = PHASE19_STATUTORY_CROSSWALK.map((r) => r.correspondenceCategory);
    for (const c of ['equivalent', 'partial_correspondence', 'newly_introduced', 'repealed'] as const) {
      assert.ok(categories.includes(c), `missing ${c}`);
    }
    for (const row of PHASE19_STATUTORY_CROSSWALK) {
      assert.equal(GURMUKHI.test(row.practicalDifferencePa), true, row.id);
      assert.equal(DEVANAGARI.test(row.practicalDifferencePa), false, row.id);
    }
  });

  it('enforces Phase 19 policy locks, assessment grading, brief compilation, and verification gates', () => {
    assert.equal(PHASE19_POLICY_LOCKS.filingReady, false);
    assert.equal(PHASE19_POLICY_LOCKS.goodLawAllowed, false);
    assert.equal(PHASE19_POLICY_LOCKS.paymentsEnabled, false);
    assert.equal(PHASE19_POLICY_LOCKS.externalPaidAiEnabled, false);

    assert.equal(PHASE19_ASSESSMENT_QUESTIONS.length, 5);
    const perfectAnswers = Object.fromEntries(PHASE19_ASSESSMENT_QUESTIONS.map((q) => [q.id, q.correctOptionId]));
    const graded = evaluatePhase19Assessment(perfectAnswers);
    assert.equal(graded.score, 5);
    assert.equal(graded.percentage, 100);
    assert.equal(graded.masteryBand, 'proficient');
    assert.equal(graded.filingReady, false);

    const okBrief = compilePhase19StudyBrief({
      stageIds: ['p19-stage-3-electronic-records-63-bsa', 'p19-stage-5-financial-attachment-107-bnss'],
      studyNote: 'Checking Sec. 63 BSA hash and SP approval under Sec. 107 BNSS.',
      language: 'bilingual',
    });
    assert.equal(okBrief.ok, true);
    if (okBrief.ok) {
      assert.equal(okBrief.brief.filingReady, false);
      assert.equal(okBrief.brief.stagesIncluded.length, 2);
    }

    const badUrl = validatePhase19VerificationSubmission({
      stageId: 'p19-stage-5-financial-attachment-107-bnss',
      officialUrlOnlyApproval: true,
    });
    assert.equal(badUrl.ok, false);
  });

  it('serves GET and enforces 422 hard locks on POST for /api/phase19-punjab-special-cyber-financial', async () => {
    const getRes = await getPhase19();
    assert.equal(getRes.status, 200);
    const payload = await getRes.json();
    assert.equal(payload.ok, true);
    assert.equal(payload.phase, 19);
    assert.equal(payload.stages.length, 7);

    const req = new NextRequest('http://localhost/api/phase19-punjab-special-cyber-financial', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'validate_stage_verification', stageId: 'p19-stage-1-punjab-excise-gambling-arms', treatmentStatus: 'good_law' }),
    });
    const postRes = await postPhase19(req);
    assert.equal(postRes.status, 422);
  });
});
