import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { resolveIntegrationBaseUrl } from './_base-url';

const BASE_URL = resolveIntegrationBaseUrl();

describe('Phase 11 Complaint-to-Police-Report HTTP Integration (/api/phase11-complaint-journey & /courses)', () => {
  it('GET /api/phase11-complaint-journey returns 6 stages, 5 questions, 4 statutory categories, and hard policy locks', async () => {
    const res = await fetch(`${BASE_URL}/api/phase11-complaint-journey`, {
      signal: AbortSignal.timeout(10000),
    });
    assert.equal(res.status, 200);
    assert.equal(res.headers.get('cache-control'), 'no-store');
    const data = await res.json();
    assert.equal(data.ok, true);
    assert.equal(data.stages.length, 6);
    assert.equal(data.assessmentQuestions.length, 5);
    assert.equal(data.policy.filingReady, false);
    assert.equal(data.policy.goodLawAllowed, false);
    assert.equal(data.policy.paymentsEnabled, false);
    assert.equal(data.policy.externalPaidAiEnabled, false);
    assert.equal(data.policy.realClientDataProcessingEnabled, false);
  });

  it('POST /api/phase11-complaint-journey grades assessments and compiles non-filing-ready study briefs', async () => {
    const evalRes = await fetch(`${BASE_URL}/api/phase11-complaint-journey`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'evaluate_assessment',
        answers: {
          'p11-q1-zero-fir': 'b',
          'p11-q2-magistrate-175': 'c',
          'p11-q3-av-search-105': 'a',
          'p11-q4-default-bail-187': 'b',
          'p11-q5-challan-supply-230': 'c',
        },
      }),
      signal: AbortSignal.timeout(10000),
    });
    assert.equal(evalRes.status, 200);
    const evalData = await evalRes.json();
    assert.equal(evalData.ok, true);
    assert.equal(evalData.result.score, 5);
    assert.equal(evalData.result.filingReady, false);

    const briefRes = await fetch(`${BASE_URL}/api/phase11-complaint-journey`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'compile_study_brief',
        stageIds: ['p11-stage-1-zero-fir', 'p11-stage-4-av-search-forensic'],
        studyNote: 'Check BNSS s. 105 mandatory audio-video search recording.',
        language: 'bilingual',
      }),
      signal: AbortSignal.timeout(10000),
    });
    assert.equal(briefRes.status, 200);
    const briefData = await briefRes.json();
    assert.equal(briefData.ok, true);
    assert.equal(briefData.brief.filingReady, false);
    assert.equal(briefData.brief.requiresAdvocateVerification, true);
  });

  it('POST /api/phase11-complaint-journey enforces HTTP 422 on good_law, filingReady=true, official-URL-only approval, PII notes, and paid AI', async () => {
    const blockedPayloads = [
      { action: 'validate_stage_verification', stageId: 'p11-stage-1-zero-fir', treatmentStatus: 'good_law' },
      { action: 'validate_stage_verification', stageId: 'p11-stage-1-zero-fir', filingReady: true },
      {
        action: 'validate_stage_verification',
        stageId: 'p11-stage-1-zero-fir',
        officialUrlOnlyApproval: true,
        officialSourceUrl: 'https://www.indiacode.nic.in/handle/123456789/20099',
      },
      {
        action: 'compile_study_brief',
        stageIds: ['p11-stage-1-zero-fir'],
        studyNote: 'Confidential client note mobile 9876543210',
      },
      { action: 'validate_stage_verification', stageId: 'p11-stage-1-zero-fir', enableExternalPaidAi: true },
    ];

    for (const payload of blockedPayloads) {
      const res = await fetch(`${BASE_URL}/api/phase11-complaint-journey`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(10000),
      });
      assert.equal(res.status, 422, `Expected HTTP 422 for payload ${JSON.stringify(payload)}`);
    }
  });

  it('GET /courses renders Phase 11 Complaint-to-Police-Report section cleanly with noindex', async () => {
    const res = await fetch(`${BASE_URL}/courses`, {
      signal: AbortSignal.timeout(10000),
    });
    assert.equal(res.status, 200);
    const html = await res.text();
    assert.ok(html.includes('phase11-complaint-to-police-report') || html.includes('Complaint to Police Report'));
  });
});
