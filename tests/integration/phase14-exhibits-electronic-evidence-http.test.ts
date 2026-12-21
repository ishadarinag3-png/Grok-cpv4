import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { resolveIntegrationBaseUrl } from './_base-url';

const BASE_URL = resolveIntegrationBaseUrl();
const API = BASE_URL + '/api/phase14-exhibits-electronic-evidence';

async function post(payload: unknown) {
  return fetch(API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(15000),
  });
}

describe('Phase 14 Exhibits & Electronic Evidence HTTP Integration (/api/phase14-exhibits-electronic-evidence)', () => {
  it('GET returns 7 stages, synthetic exhibit register, 5 questions, 4 statutory categories, and hard policy locks', async () => {
    const res = await fetch(API, { signal: AbortSignal.timeout(15000) });
    assert.equal(res.status, 200);
    assert.equal(res.headers.get('cache-control'), 'no-store');
    const data = await res.json();
    assert.equal(data.ok, true);
    assert.equal(data.phase, 14);
    assert.equal(data.syntheticRecordId, 'SYNTH-P14-2026-014');
    assert.equal(data.stages.length, 7);
    assert.ok(data.exhibitRegister.length >= 4);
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

  it('POST grades assessments, checks hashes, analyses custody chains, and compiles non-filing-ready study briefs', async () => {
    const get = await (await fetch(API, { signal: AbortSignal.timeout(15000) })).json();
    assert.equal(get.assessmentQuestions.length, 5);

    const evalRes = await post({
      action: 'evaluate_assessment',
      answers: {
        'p14-q1-seal': 'b',
        'p14-q2-register': 'a',
        'p14-q3-hash': 'c',
        'p14-q4-certificate': 'a',
        'p14-q5-chain': 'd',
      },
    });
    assert.equal(evalRes.status, 200);
    const evalData = await evalRes.json();
    assert.equal(evalData.result.total, 5);
    assert.equal(evalData.result.score, 5);
    assert.equal(evalData.result.masteryBand, 'proficient');
    assert.equal(evalData.result.filingReady, false);

    const hash = await post({ action: 'check_hash_integrity', algorithm: 'SHA-256', recordedHash: 'a'.repeat(64), currentHash: 'b'.repeat(64) });
    assert.equal(hash.status, 200);
    const hashData = await hash.json();
    assert.equal(hashData.result.status, 'mismatch');
    assert.equal(hashData.result.filingReady, false);

    const chain = await post({ action: 'analyze_chain_of_custody', exhibitId: 'SYNTH-P14-EX-02' });
    assert.equal(chain.status, 200);
    const chainData = await chain.json();
    assert.equal(chainData.analysis.integrityStatus, 'gaps_found');
    assert.equal(chainData.analysis.filingReady, false);

    const briefRes = await post({
      action: 'compile_study_brief',
      stageIds: ['p14-stage-4-hash-integrity', 'p14-stage-6-chain-of-custody-gaps'],
      exhibitIds: ['SYNTH-P14-EX-03'],
      studyNote: 'Compare hash at copying with laboratory hash.',
      language: 'bilingual',
    });
    assert.equal(briefRes.status, 200);
    const briefData = await briefRes.json();
    assert.equal(briefData.brief.filingReady, false);
    assert.equal(briefData.brief.requiresAdvocateVerification, true);

    const ok = await post({
      action: 'validate_stage_verification',
      stageId: 'p14-stage-5-electronic-record-certificate',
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
    assert.equal(ok.status, 200);
  });

  it('POST enforces HTTP 422 on good_law, filingReady=true, official-URL-only approval, PII notes, unencrypted storage, paid AI, live payments, real client data, malformed hashes and non-synthetic exhibits', async () => {
    const blockedPayloads = [
      { action: 'validate_stage_verification', stageId: 'p14-stage-5-electronic-record-certificate', treatmentStatus: 'good_law' },
      { action: 'validate_stage_verification', stageId: 'p14-stage-5-electronic-record-certificate', filingReady: true },
      { action: 'compile_study_brief', stageIds: ['p14-stage-1-seizure-sealing'], filingReady: true },
      {
        action: 'validate_stage_verification',
        stageId: 'p14-stage-5-electronic-record-certificate',
        officialUrlOnlyApproval: true,
        officialSourceUrl: 'https://www.indiacode.nic.in/',
      },
      { action: 'compile_study_brief', stageIds: ['p14-stage-1-seizure-sealing'], studyNote: 'Confidential client note mobile 9876543210' },
      { action: 'compile_study_brief', stageIds: ['p14-stage-1-seizure-sealing'], persistClientNoteUnencrypted: true },
      { action: 'validate_stage_verification', stageId: 'p14-stage-5-electronic-record-certificate', persistClientNoteUnencrypted: true },
      { action: 'validate_stage_verification', stageId: 'p14-stage-5-electronic-record-certificate', enableExternalPaidAi: true },
      { action: 'evaluate_assessment', answers: {}, enableLivePayments: true },
      { action: 'evaluate_assessment', answers: {}, enableRealClientData: true },
      { action: 'validate_stage_verification', stageId: 'p14-stage-5-electronic-record-certificate' },
      { action: 'check_hash_integrity', algorithm: 'SHA-256', recordedHash: 'xyz', currentHash: 'a'.repeat(64) },
      { action: 'analyze_chain_of_custody', exhibitId: 'REAL-EXHIBIT-1' },
      { action: 'compile_study_brief', stageIds: ['nope'] },
    ];
    for (const payload of blockedPayloads) {
      const res = await post(payload);
      assert.equal(res.status, 422, 'Expected HTTP 422 for payload ' + JSON.stringify(payload));
    }
    const unknown = await post({ action: 'launch_missiles' });
    assert.equal(unknown.status, 400);
    const invalid = await fetch(API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: '{not json',
      signal: AbortSignal.timeout(15000),
    });
    assert.equal(invalid.status, 400);
  });
});
