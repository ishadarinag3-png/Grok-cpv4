import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { resolveIntegrationBaseUrl } from './_base-url';

const BASE_URL = resolveIntegrationBaseUrl();
const API = BASE_URL + '/api/phase17-matrimonial-protective-remedies';

async function post(payload: unknown) {
  return fetch(API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(15000),
  });
}

describe('Phase 17 Matrimonial & Protective Remedies HTTP Integration (/api/phase17-matrimonial-protective-remedies)', () => {
  it('GET returns 7 stages, synthetic records, 4 tracks, 5 questions without answers, 4 statutory categories, and hard policy locks', async () => {
    const res = await fetch(API, { signal: AbortSignal.timeout(15000) });
    assert.equal(res.status, 200);
    assert.equal(res.headers.get('cache-control'), 'no-store');
    const data = await res.json();
    assert.equal(data.ok, true);
    assert.equal(data.phase, 17);
    assert.equal(data.stages.length, 7);
    assert.ok(data.syntheticRecords.length >= 2);
    for (const rec of data.syntheticRecords) assert.ok(String(rec.recordId).startsWith('SYNTH-P17-'));
    assert.equal(data.reliefTracks.length, 4);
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

  it('POST grades the assessment and compiles a non-filing-ready study brief', async () => {
    const evalRes = await post({
      action: 'evaluate_assessment',
      answers: {
        'p17-q1-attribution': 'b',
        'p17-q2-stridhan': 'c',
        'p17-q3-dv-relief': 'a',
        'p17-q4-overlap': 'd',
        'p17-q5-verification': 'd',
      },
    });
    assert.equal(evalRes.status, 200);
    const evalData = await evalRes.json();
    assert.equal(evalData.ok, true);
    assert.equal(evalData.result.total, 5);
    assert.equal(evalData.result.score, 5);
    assert.equal(evalData.result.masteryBand, 'proficient');
    assert.equal(evalData.result.filingReady, false);

    const briefRes = await post({
      action: 'compile_study_brief',
      stageIds: ['p17-stage-3-dv-protection-relief', 'p17-stage-4-maintenance'],
      studyNote: 'Separate protective relief from maintenance; check disclosure of earlier orders.',
      language: 'bilingual',
    });
    assert.equal(briefRes.status, 200);
    const briefData = await briefRes.json();
    assert.equal(briefData.ok, true);
    assert.equal(briefData.brief.filingReady, false);
    assert.equal(briefData.brief.requiresAdvocateVerification, true);
    assert.ok(briefData.brief.advocateVerificationBanner.includes('NOT FILING-READY'));
  });

  it('POST accepts a complete 4-part verification submission for legal review without marking it filing-ready', async () => {
    const res = await post({
      action: 'validate_stage_verification',
      stageId: 'p17-stage-1-cruelty',
      treatmentStatus: 'unverified',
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
    assert.equal(res.status, 200);
    const data = await res.json();
    assert.equal(data.verification.filingReady, false);
  });

  it('POST enforces HTTP 422 on good_law, filingReady=true, official-URL-only approval, PII notes, unencrypted storage, paid AI, live payments, real client data and unknown stages', async () => {
    const blockedPayloads = [
      { action: 'validate_stage_verification', stageId: 'p17-stage-6-anticipatory-bail-quashing', treatmentStatus: 'good_law' },
      { action: 'validate_stage_verification', stageId: 'p17-stage-6-anticipatory-bail-quashing', filingReady: true },
      { action: 'compile_study_brief', stageIds: ['p17-stage-1-cruelty'], filingReady: true },
      {
        action: 'validate_stage_verification',
        stageId: 'p17-stage-6-anticipatory-bail-quashing',
        officialUrlOnlyApproval: true,
        officialSourceUrl: 'https://www.indiacode.nic.in/',
      },
      { action: 'compile_study_brief', stageIds: ['p17-stage-1-cruelty'], studyNote: 'Confidential client note mobile 9876543210' },
      { action: 'compile_study_brief', stageIds: ['p17-stage-1-cruelty'], persistClientNoteUnencrypted: true },
      { action: 'validate_stage_verification', stageId: 'p17-stage-6-anticipatory-bail-quashing', persistClientNoteUnencrypted: true },
      { action: 'validate_stage_verification', stageId: 'p17-stage-6-anticipatory-bail-quashing', enableExternalPaidAi: true },
      { action: 'evaluate_assessment', answers: {}, enableLivePayments: true },
      { action: 'evaluate_assessment', answers: {}, enableRealClientData: true },
      { action: 'validate_stage_verification', stageId: 'p17-unknown' },
      { action: 'compile_study_brief', stageIds: ['nope'] },
    ];
    for (const payload of blockedPayloads) {
      const res = await post(payload);
      assert.equal(res.status, 422, 'Expected HTTP 422 for payload ' + JSON.stringify(payload));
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
