import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { resolveIntegrationBaseUrl } from './_base-url';

const BASE_URL = resolveIntegrationBaseUrl();
const API = `${BASE_URL}/api/phase12-custody-bail-offices`;

async function post(payload: unknown) {
  return fetch(API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(15000),
  });
}

describe('Phase 12 Custody, Bail & Court Offices HTTP Integration (/api/phase12-custody-bail-offices & /courses)', () => {
  it('GET /api/phase12-custody-bail-offices returns 6 stages, office directory, 5 questions, 4 statutory categories, and hard policy locks', async () => {
    const res = await fetch(API, { signal: AbortSignal.timeout(15000) });
    assert.equal(res.status, 200);
    assert.equal(res.headers.get('cache-control'), 'no-store');
    const data = await res.json();
    assert.equal(data.ok, true);
    assert.equal(data.phase, 12);
    assert.equal(data.stages.length, 6);
    assert.ok(data.courtOfficeDirectory.length >= 5);
    assert.equal(data.assessmentQuestions.length, 5);
    assert.equal(data.assessmentQuestions[0].correctOptionId, undefined);
    const cats = new Set(data.statutoryCrosswalk.map((r: { correspondenceCategory: string }) => r.correspondenceCategory));
    assert.equal(cats.size, 4);
    assert.equal(data.policy.filingReady, false);
    assert.equal(data.policy.goodLawAllowed, false);
    assert.equal(data.policy.paymentsEnabled, false);
    assert.equal(data.policy.externalPaidAiEnabled, false);
    assert.equal(data.policy.realClientDataProcessingEnabled, false);
  });

  it('POST grades assessments, computes default-bail timelines, and compiles non-filing-ready study briefs', async () => {
    const evalRes = await post({
      action: 'evaluate_assessment',
      answers: {
        'p12-q1-production-24h': 'b',
        'p12-q2-police-custody-window': 'c',
        'p12-q3-default-bail-187': 'a',
        'p12-q4-anticipatory-482': 'd',
        'p12-q5-robkar-office': 'b',
      },
    });
    assert.equal(evalRes.status, 200);
    const evalData = await evalRes.json();
    assert.equal(evalData.ok, true);
    assert.equal(evalData.result.total, 5);
    assert.equal(evalData.result.score, 5);
    assert.equal(evalData.result.masteryBand, 'proficient');
    assert.equal(evalData.result.filingReady, false);

    const tl = await post({
      action: 'compute_default_bail_timeline',
      firstRemandDate: '2026-10-01',
      statutoryLimitDays: 60,
      asOfDate: '2026-11-30',
    });
    assert.equal(tl.status, 200);
    const tlData = await tl.json();
    assert.equal(tlData.timeline.defaultBailAvailableFrom, '2026-11-30');
    assert.equal(tlData.timeline.filingReady, false);

    const briefRes = await post({
      action: 'compile_study_brief',
      stageIds: ['p12-stage-2-remand-custody', 'p12-stage-6-court-offices-robkar'],
      officeIds: ['p12-office-ahlmad'],
      studyNote: 'Check surety verification by Ahlmad before Robkar dispatch.',
      language: 'bilingual',
    });
    assert.equal(briefRes.status, 200);
    const briefData = await briefRes.json();
    assert.equal(briefData.ok, true);
    assert.equal(briefData.brief.filingReady, false);
    assert.equal(briefData.brief.requiresAdvocateVerification, true);
  });

  it('POST enforces HTTP 422 on good_law, filingReady=true, official-URL-only approval, PII notes, unencrypted storage, paid AI, live payments, and real client data', async () => {
    const blockedPayloads = [
      { action: 'validate_stage_verification', stageId: 'p12-stage-3-default-bail', treatmentStatus: 'good_law' },
      { action: 'validate_stage_verification', stageId: 'p12-stage-3-default-bail', filingReady: true },
      { action: 'compile_study_brief', stageIds: ['p12-stage-1-arrest-production'], filingReady: true },
      {
        action: 'validate_stage_verification',
        stageId: 'p12-stage-3-default-bail',
        officialUrlOnlyApproval: true,
        officialSourceUrl: 'https://www.indiacode.nic.in/handle/123456789/20099',
      },
      {
        action: 'compile_study_brief',
        stageIds: ['p12-stage-1-arrest-production'],
        studyNote: 'Confidential client note mobile 9876543210',
      },
      { action: 'validate_stage_verification', stageId: 'p12-stage-3-default-bail', persistClientNoteUnencrypted: true },
      { action: 'validate_stage_verification', stageId: 'p12-stage-3-default-bail', enableExternalPaidAi: true },
      { action: 'evaluate_assessment', answers: {}, enableLivePayments: true },
      { action: 'evaluate_assessment', answers: {}, enableRealClientData: true },
      { action: 'compute_default_bail_timeline', firstRemandDate: 'bad', statutoryLimitDays: 60 },
    ];
    for (const payload of blockedPayloads) {
      const res = await post(payload);
      assert.equal(res.status, 422, `Expected HTTP 422 for payload ${JSON.stringify(payload)}`);
    }

    const invalid = await fetch(API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: '{not json',
      signal: AbortSignal.timeout(15000),
    });
    assert.equal(invalid.status, 400);
  });

  it('GET /courses renders Phase 12 Custody, Bail & Court Offices section and top jump links', async () => {
    const res = await fetch(`${BASE_URL}/courses`, { signal: AbortSignal.timeout(15000) });
    assert.equal(res.status, 200);
    const html = await res.text();
    assert.ok(html.includes('id="phase12-custody-bail-offices"'));
    assert.ok(html.includes('href="#phase12-custody-bail-offices"'));
    assert.ok(html.includes('Custody, Bail'));
  });
});
