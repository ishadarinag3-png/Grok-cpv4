import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { resolveIntegrationBaseUrl } from './_base-url';

const BASE_URL = resolveIntegrationBaseUrl();
const API = `${BASE_URL}/api/phase16-vigilance-ndps-arms`;

async function post(payload: unknown) {
  return fetch(API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(15000),
  });
}

describe('Phase 16 Vigilance, NDPS & Arms Act HTTP Integration (/api/phase16-vigilance-ndps-arms)', () => {
  it('GET returns 3 tracks, >=9 stages, 5+ assessment questions without answers, 4 statutory categories and hard locks', async () => {
    const res = await fetch(API, { signal: AbortSignal.timeout(15000) });
    assert.equal(res.status, 200);
    assert.equal(res.headers.get('cache-control'), 'no-store');
    const data = await res.json();
    assert.equal(data.ok, true);
    assert.equal(data.phase, 16);
    assert.equal(data.tracks.length, 3);
    assert.ok(data.stages.length >= 9);
    assert.ok(data.assessmentQuestions.length >= 6);
    assert.equal(data.assessmentQuestions[0].correctOptionId, undefined);
    const cats = new Set(data.statutoryCrosswalk.map((r: { correspondenceCategory: string }) => r.correspondenceCategory));
    assert.equal(cats.size, 4);
    assert.equal(data.policy.filingReady, false);
    assert.equal(data.policy.goodLawAllowed, false);
    assert.equal(data.policy.paymentsEnabled, false);
    assert.equal(data.policy.externalPaidAiEnabled, false);
    assert.equal(data.policy.realClientDataProcessingEnabled, false);
  });

  it('POST grades assessments, classifies NDPS quantity bands and compiles non-filing-ready study briefs', async () => {
    const get = await (await fetch(API, { signal: AbortSignal.timeout(15000) })).json();
    const evalRes = await post({ action: 'evaluate_assessment', answers: {} });
    assert.equal(evalRes.status, 200);
    const evalData = await evalRes.json();
    assert.equal(evalData.result.total, get.assessmentQuestions.length);
    assert.equal(evalData.result.score, 0);
    assert.equal(evalData.result.filingReady, false);

    const q = await post({ action: 'classify_ndps_quantity', quantityBand: 'commercial' });
    assert.equal(q.status, 200);
    const qData = await q.json();
    assert.equal(qData.classification.section37RigoursApply, true);
    assert.equal(qData.classification.filingReady, false);

    const brief = await post({ action: 'compile_study_brief', trackIds: ['vigilance', 'arms'], language: 'bilingual' });
    assert.equal(brief.status, 200);
    const briefData = await brief.json();
    assert.equal(briefData.brief.filingReady, false);
    assert.ok(briefData.brief.stagesIncluded.length >= 6);

    const verify = await post({
      action: 'validate_stage_verification',
      stageId: 'p16-stage-5-ndps-sampling-52a',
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
    assert.equal(verify.status, 200);
    assert.equal((await verify.json()).verification.filingReady, false);
  });

  it('POST rejects forbidden inputs with HTTP 422 and malformed JSON with 400', async () => {
    const sid = 'p16-stage-2-vigilance-demand-acceptance';
    const blockedPayloads: unknown[] = [
      { action: 'validate_stage_verification', stageId: sid, treatmentStatus: 'good_law' },
      { action: 'compile_study_brief', stageIds: [sid], filingReady: true },
      { action: 'validate_stage_verification', stageId: sid, officialUrlOnlyApproval: true, officialSourceUrl: 'https://www.indiacode.nic.in/' },
      { action: 'compile_study_brief', stageIds: [sid], studyNote: 'Confidential client note mobile 9876543210' },
      { action: 'validate_stage_verification', stageId: sid, persistClientNoteUnencrypted: true },
      { action: 'validate_stage_verification', stageId: sid, enableExternalPaidAi: true },
      { action: 'evaluate_assessment', answers: {}, enableLivePayments: true },
      { action: 'evaluate_assessment', answers: {}, enableRealClientData: true },
      { action: 'validate_stage_verification', stageId: 'p16-unknown' },
      { action: 'compile_study_brief', stageIds: ['nope'] },
      { action: 'classify_ndps_quantity', quantityBand: 'huge' },
      { action: 'persist_checklist', storage: 'localStorage', confidential: true, content: 'Client trap strategy' },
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
    const unsupported = await post({ action: 'do_something_else' });
    assert.equal(unsupported.status, 400);
  });
});
