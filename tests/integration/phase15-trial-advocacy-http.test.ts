import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { resolveIntegrationBaseUrl } from './_base-url';

const BASE_URL = resolveIntegrationBaseUrl();
const API = BASE_URL + '/api/phase15-trial-advocacy';

async function post(payload: unknown) {
  return fetch(API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(15000),
  });
}

describe('Phase 15 Trial Advocacy HTTP Integration (/api/phase15-trial-advocacy)', () => {
  it('GET returns 9 stages, synthetic record badge, 5 questions without answers, 4 statutory categories, and hard policy locks', async () => {
    const res = await fetch(API, { signal: AbortSignal.timeout(15000) });
    assert.equal(res.status, 200);
    assert.equal(res.headers.get('cache-control'), 'no-store');
    const data = await res.json();
    assert.equal(data.ok, true);
    assert.equal(data.phase, 15);
    assert.equal(data.stages.length, 9);
    assert.ok(String(data.syntheticTrialRecord.badge).includes('SYNTHETIC'));
    assert.equal(data.assessmentQuestions.length, 5);
    assert.equal(data.assessmentQuestions[0].correctOptionId, undefined);
    const cats = new Set(data.statutoryCrosswalk.map((r: { correspondenceCategory: string }) => r.correspondenceCategory));
    assert.equal(cats.size, 4);
    assert.equal(data.policy.filingReady, false);
    assert.equal(data.policy.goodLawAllowed, false);
    assert.equal(data.policy.paymentsEnabled, false);
    assert.equal(data.policy.externalPaidAiEnabled, false);
    assert.equal(data.policy.realClientDataProcessingEnabled, false);
    assert.equal(data.policy.practiceStatePersistence, 'memory_only');
  });

  it('POST grades assessments, builds cross-examination plans, and compiles non-filing-ready study briefs', async () => {
    const evalRes = await post({
      action: 'evaluate_assessment',
      answers: {
        'p15-q1-discharge-window': 'b',
        'p15-q2-leading-chief': 'b',
        'p15-q3-contradiction-steps': 'b',
        'p15-q4-accused-statement': 'c',
        'p15-q5-written-arguments': 'a',
      },
    });
    assert.equal(evalRes.status, 200);
    const evalData = await evalRes.json();
    assert.equal(evalData.ok, true);
    assert.equal(evalData.result.total, 5);
    assert.equal(evalData.result.score, 5);
    assert.equal(evalData.result.masteryBand, 'proficient');
    assert.equal(evalData.result.filingReady, false);

    const planRes = await post({
      action: 'build_cross_examination_plan',
      witnessId: 'SYNTH-PW1',
      confrontationType: 'omission',
      courtAssertion: 'The witness says the accused carried an iron rod.',
      priorStatementRef: 'Synthetic Ex. DA — iron rod not mentioned',
    });
    assert.equal(planRes.status, 200);
    const planData = await planRes.json();
    assert.equal(planData.plan.steps.length, 3);
    assert.equal(planData.plan.filingReady, false);

    const briefRes = await post({
      action: 'compile_study_brief',
      stageIds: ['p15-stage-4-cross-examination', 'p15-stage-9-judgment-sentencing'],
      studyNote: 'Check mitigation notes before any sentencing hearing.',
      language: 'bilingual',
    });
    assert.equal(briefRes.status, 200);
    const briefData = await briefRes.json();
    assert.equal(briefData.ok, true);
    assert.equal(briefData.brief.filingReady, false);
    assert.equal(briefData.brief.requiresAdvocateVerification, true);
  });

  it('POST enforces HTTP 422 on good_law, filingReady=true, official-URL-only approval, PII notes, unencrypted storage, paid AI, live payments, real client data, and invalid planner input', async () => {
    const blockedPayloads = [
      { action: 'validate_stage_verification', stageId: 'p15-stage-4-cross-examination', treatmentStatus: 'good_law' },
      { action: 'validate_stage_verification', stageId: 'p15-stage-4-cross-examination', filingReady: true },
      { action: 'compile_study_brief', stageIds: ['p15-stage-1-charge-discharge'], filingReady: true },
      {
        action: 'validate_stage_verification',
        stageId: 'p15-stage-4-cross-examination',
        officialUrlOnlyApproval: true,
        officialSourceUrl: 'https://www.indiacode.nic.in/',
      },
      { action: 'validate_stage_verification', stageId: 'p15-stage-4-cross-examination' },
      {
        action: 'compile_study_brief',
        stageIds: ['p15-stage-1-charge-discharge'],
        studyNote: 'Confidential client note mobile 9876543210',
      },
      { action: 'validate_stage_verification', stageId: 'p15-stage-4-cross-examination', persistClientNoteUnencrypted: true },
      { action: 'validate_stage_verification', stageId: 'p15-stage-4-cross-examination', enableExternalPaidAi: true },
      { action: 'evaluate_assessment', answers: {}, enableLivePayments: true },
      { action: 'evaluate_assessment', answers: {}, enableRealClientData: true },
      { action: 'build_cross_examination_plan', witnessId: 'REAL-WITNESS', confrontationType: 'omission', courtAssertion: 'a', priorStatementRef: 'b' },
    ];
    for (const payload of blockedPayloads) {
      const res = await post(payload);
      assert.equal(res.status, 422, 'Expected HTTP 422 for payload ' + JSON.stringify(payload));
    }

    const unsupported = await post({ action: 'not_supported' });
    assert.equal(unsupported.status, 400);

    const invalid = await fetch(API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: '{not json',
      signal: AbortSignal.timeout(15000),
    });
    assert.equal(invalid.status, 400);
  });
});
