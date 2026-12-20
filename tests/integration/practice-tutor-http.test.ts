import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

const BASE_URL =
  process.env.SMOKE_BASE_URL ||
  process.env.CLPAV4_BASE_URL ||
  process.env.TEST_BASE_URL ||
  'http://127.0.0.1:3000';

describe('Phase 63 & 52 — /api/practice-tutor & /practice-tutor live HTTP checks', () => {
  it('GET /api/practice-tutor returns 5 drills, analytics snapshot, and hard-locked policy with no-store', async () => {
    const res = await fetch(`${BASE_URL}/api/practice-tutor?drill=electronic-evidence-bsa-63&lang=en-pa`, {
      signal: AbortSignal.timeout(10000),
    });
    assert.equal(res.status, 200);
    assert.equal(res.headers.get('cache-control'), 'no-store');
    const data = await res.json();
    assert.equal(data.ok, true);
    assert.equal(data.policy.paidAiEnabled, false);
    assert.equal(data.policy.externalAiCallsAllowed, false);
    assert.equal(data.policy.paymentProcessingEnabled, false);
    assert.equal(data.policy.goodLawAllowed, false);
    assert.equal(data.policy.filingReadyAllowed, false);
    assert.equal(data.policy.unencryptedClientNotesAllowed, false);
    assert.equal(data.drills.length, 5);
    assert.equal(data.selectedDrill.id, 'electronic-evidence-bsa-63');
    assert.equal(data.analytics.ok, true);
    assert.equal(data.analytics.tracks.length, 5);
    assert.equal(data.analytics.filingReady, false);
  });

  it('POST /api/practice-tutor evaluates drills & computes analytics, rejecting violations with HTTP 422', async () => {
    const evalRes = await fetch(`${BASE_URL}/api/practice-tutor`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'evaluate_drill',
        drillId: 'anticipatory-bail-viva',
        selectedIssueIds: ['ab-issue-custodial-necessity', 'ab-issue-bnss-482-factors'],
        advocateNote: 'Fictional Sangrur anticipatory bail viva rehearsal.',
        language: 'en-pa',
      }),
      signal: AbortSignal.timeout(10000),
    });
    assert.equal(evalRes.status, 200);
    assert.equal(evalRes.headers.get('cache-control'), 'no-store');
    const evalData = await evalRes.json();
    assert.equal(evalData.ok, true);
    assert.equal(evalData.evaluation.exportReadiness.filingReady, false);
    assert.equal(evalData.evaluation.feedbackReport.filingReady, false);
    assert.ok(evalData.evaluation.linkedStatutoryMappings.length >= 1);
    assert.ok(evalData.evaluation.linkedBilingualTerms.length >= 1);

    const analyticsRes = await fetch(`${BASE_URL}/api/practice-tutor`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'compute_analytics',
        completedTrackScores: {
          'anticipatory-bail-viva': 90,
          'zero-fir-quashing-drill': 65,
          'ndps-recovery-safeguards': 25,
          'electronic-evidence-bsa-63': 70,
          'cross-examination-contradictions': 55,
        },
      }),
      signal: AbortSignal.timeout(10000),
    });
    assert.equal(analyticsRes.status, 200);
    assert.equal(analyticsRes.headers.get('cache-control'), 'no-store');
    const analyticsData = await analyticsRes.json();
    assert.equal(analyticsData.ok, true);
    assert.equal(analyticsData.analytics.weakestTrack.drillId, 'ndps-recovery-safeguards');
    assert.equal(analyticsData.analytics.filingReady, false);

    const badPayloads = [
      {
        action: 'evaluate_drill',
        drillId: 'anticipatory-bail-viva',
        selectedIssueIds: [],
        paidAiEnabled: true,
      },
      {
        action: 'evaluate_drill',
        drillId: 'anticipatory-bail-viva',
        selectedIssueIds: [],
        externalAiCallsAllowed: true,
      },
      {
        action: 'evaluate_drill',
        drillId: 'anticipatory-bail-viva',
        selectedIssueIds: [],
        treatmentStatus: 'good_law',
      },
      {
        action: 'evaluate_drill',
        drillId: 'anticipatory-bail-viva',
        selectedIssueIds: [],
        filingReady: true,
      },
      {
        action: 'evaluate_drill',
        drillId: 'anticipatory-bail-viva',
        selectedIssueIds: [],
        recordType: 'client_note',
        containsConfidentialClientData: true,
        isEncrypted: false,
      },
      {
        action: 'compute_analytics',
        completedTrackScores: { 'anticipatory-bail-viva': 80 },
        recordType: 'case_file_note',
        containsConfidentialClientData: true,
        isEncrypted: false,
      },
      {
        action: 'compute_analytics',
        completedTrackScores: { 'anticipatory-bail-viva': 80 },
        paidAiEnabled: true,
      },
    ];

    for (const payload of badPayloads) {
      const badRes = await fetch(`${BASE_URL}/api/practice-tutor`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(10000),
      });
      assert.equal(badRes.status, 422, `Expected 422 for payload ${JSON.stringify(payload)}`);
      assert.equal(badRes.headers.get('cache-control'), 'no-store');
    }
  });

  it('GET /practice-tutor renders Phase 63 & 52 page with noindex metadata', async () => {
    const res = await fetch(`${BASE_URL}/practice-tutor`, {
      signal: AbortSignal.timeout(10000),
    });
    assert.equal(res.status, 200);
    const html = await res.text();
    assert.ok(html.includes('noindex'), 'Expected noindex meta tag on /practice-tutor');
    assert.ok(html.includes('Practice Tutor') || html.includes('Study Analytics'));
  });
});
