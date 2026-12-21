import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { resolveIntegrationBaseUrl } from './_base-url';

const BASE_URL = resolveIntegrationBaseUrl();
const API = `${BASE_URL}/api/phase13-medical-forensic-records`;

async function post(payload: unknown) {
  return fetch(API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(15000),
  });
}

describe('Phase 13 Medical & Forensic Records HTTP Integration (/api/phase13-medical-forensic-records)', () => {
  it('GET returns 6 bilingual stages, 5 questions without answers, 4 statutory categories, legal-review register and hard policy locks', async () => {
    const res = await fetch(API, { signal: AbortSignal.timeout(15000) });
    assert.equal(res.status, 200);
    assert.equal(res.headers.get('cache-control'), 'no-store');
    const data = await res.json();
    assert.equal(data.ok, true);
    assert.equal(data.phase, 13);
    assert.equal(data.stages.length, 6);
    assert.ok(String(data.syntheticFileId).includes('SYNTH-P13'));
    assert.equal(data.assessmentQuestions.length, 5);
    assert.equal(data.assessmentQuestions[0].correctOptionId, undefined);
    const cats = new Set(data.statutoryCrosswalk.map((r: { correspondenceCategory: string }) => r.correspondenceCategory));
    assert.equal(cats.size, 4);
    assert.ok(Array.isArray(data.legalReviewRegister) && data.legalReviewRegister.length >= 1);
    assert.equal(data.policy.filingReady, false);
    assert.equal(data.policy.goodLawAllowed, false);
    assert.equal(data.policy.paymentsEnabled, false);
    assert.equal(data.policy.externalPaidAiEnabled, false);
    assert.equal(data.policy.realClientDataProcessingEnabled, false);
    assert.equal(data.policy.unencryptedClientLocalStorageAllowed, false);
  });

  it('POST grades assessments, inspects synthetic chain of custody, and compiles non-filing-ready study briefs', async () => {
    const evalRes = await post({ action: 'evaluate_assessment', answers: {} });
    assert.equal(evalRes.status, 200);
    const evalData = await evalRes.json();
    assert.equal(evalData.result.total, 5);
    assert.equal(evalData.result.filingReady, false);

    const chainRes = await post({
      action: 'inspect_chain_of_custody',
      exhibitId: 'SYNTH-P13-EX-01',
      entries: [
        { step: 'collected_and_sealed', custodianRole: 'Investigating Officer', sealIntact: true },
        { step: 'received_by_fsl', custodianRole: 'FSL Receiving Clerk (synthetic)', sealIntact: false },
      ],
    });
    assert.equal(chainRes.status, 200);
    const chainData = await chainRes.json();
    assert.equal(chainData.report.chainStatus, 'gaps_detected');
    assert.equal(chainData.report.filingReady, false);

    const briefRes = await post({
      action: 'compile_study_brief',
      stageIds: ['p13-stage-2-post-mortem-report', 'p13-stage-6-medical-vs-other-evidence'],
      studyNote: 'Compare synthetic post-mortem findings with the synthetic ocular account.',
      language: 'bilingual',
    });
    assert.equal(briefRes.status, 200);
    const briefData = await briefRes.json();
    assert.equal(briefData.brief.filingReady, false);
    assert.equal(briefData.brief.requiresAdvocateVerification, true);
    assert.ok(String(briefData.brief.advocateVerificationBanner).includes('NOT FILING-READY'));

    const verifyRes = await post({
      action: 'validate_stage_verification',
      stageId: 'p13-stage-3-fsl-chain-of-custody',
      treatmentStatus: 'unverified',
      fourPartVerification: {
        officialSourceUrl: 'https://www.indiacode.nic.in/',
        documentVerified: true,
        caseIdentityVerified: true,
        relevantParagraphsVerified: true,
        subsequentTreatmentChecked: true,
        verifiedParagraphRefs: ['synthetic study paragraph'],
        reviewerId: 'sole-owner-review',
        reviewedAt: '2026-12-20T03:30:00.000Z',
      },
    });
    assert.equal(verifyRes.status, 200);
    const verifyData = await verifyRes.json();
    assert.equal(verifyData.verification.editorialStage, 'legal_review');
  });

  it('POST rejects forbidden inputs with HTTP 422, unknown actions with 400, and invalid JSON with 400', async () => {
    const blockedPayloads: unknown[] = [
      { action: 'validate_stage_verification', stageId: 'p13-stage-3-fsl-chain-of-custody', treatmentStatus: 'good_law' },
      { action: 'compile_study_brief', stageIds: ['p13-stage-1-mlr-injury-examination'], filingReady: true },
      {
        action: 'validate_stage_verification',
        stageId: 'p13-stage-3-fsl-chain-of-custody',
        officialUrlOnlyApproval: true,
        officialSourceUrl: 'https://www.indiacode.nic.in/',
      },
      {
        action: 'compile_study_brief',
        stageIds: ['p13-stage-1-mlr-injury-examination'],
        studyNote: 'Confidential client note mobile 9876543210',
      },
      { action: 'validate_stage_verification', stageId: 'p13-stage-3-fsl-chain-of-custody', persistClientNoteUnencrypted: true },
      { action: 'validate_stage_verification', stageId: 'p13-stage-3-fsl-chain-of-custody', enableExternalPaidAi: true },
      { action: 'evaluate_assessment', answers: {}, enableLivePayments: true },
      { action: 'evaluate_assessment', answers: {}, enableRealClientData: true },
      { action: 'validate_stage_verification', stageId: 'p13-stage-3-fsl-chain-of-custody' },
      { action: 'inspect_chain_of_custody', exhibitId: 'CLIENT-EX-9', entries: [{ step: 'collected_and_sealed', custodianRole: 'IO', sealIntact: true }] },
      { action: 'compile_study_brief', stageIds: ['nope'] },
    ];
    for (const payload of blockedPayloads) {
      const res = await post(payload);
      assert.equal(res.status, 422, `Expected HTTP 422 for payload ${JSON.stringify(payload)}`);
    }

    const unknown = await post({ action: 'do_something_else' });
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
