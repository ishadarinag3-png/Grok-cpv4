import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { resolveIntegrationBaseUrl } from './_base-url';

const BASE_URL = resolveIntegrationBaseUrl();

describe('Phase 60 — Courtroom Simulator Live HTTP Integration', () => {
  test('GET /api/courtroom-simulator returns 3 fictional scenarios with privacy and draft flags', async () => {
    const res = await fetch(`${BASE_URL}/api/courtroom-simulator`, {
      signal: AbortSignal.timeout(10000),
    });
    assert.equal(res.status, 200);
    assert.equal(res.headers.get('cache-control'), 'no-store');

    const data = (await res.json()) as {
      fictionalTrainingOnly: boolean;
      unencryptedClientNotesAllowed: boolean;
      filingReady: boolean;
      editorialStage: string;
      scenarios: Array<{ id: string; steps: Array<{ id: string; choices: Array<{ id: string }> }> }>;
    };
    assert.equal(data.fictionalTrainingOnly, true);
    assert.equal(data.unencryptedClientNotesAllowed, false);
    assert.equal(data.filingReady, false);
    assert.equal(data.editorialStage, 'draft');
    assert.equal(data.scenarios.length, 3);
  });

  test('POST /api/courtroom-simulator evaluates step decisions, computes debrief, and rejects invalid inputs', async () => {
    const getRes = await fetch(`${BASE_URL}/api/courtroom-simulator`, {
      signal: AbortSignal.timeout(10000),
    });
    const payload = (await getRes.json()) as {
      scenarios: Array<{ id: string; steps: Array<{ id: string; choices: Array<{ id: string }> }> }>;
    };
    const scenario = payload.scenarios[0];
    const firstStep = scenario.steps[0];
    const firstChoice = firstStep.choices[0];

    const stepRes = await fetch(`${BASE_URL}/api/courtroom-simulator`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'evaluate_step',
        scenarioId: scenario.id,
        stepId: firstStep.id,
        choiceId: firstChoice.id,
      }),
      signal: AbortSignal.timeout(10000),
    });
    assert.equal(stepRes.status, 200);
    assert.equal(stepRes.headers.get('cache-control'), 'no-store');
    const stepData = (await stepRes.json()) as { ok: boolean; rating: string; fictionalSimulation: boolean };
    assert.equal(stepData.ok, true);
    assert.equal(stepData.fictionalSimulation, true);
    assert.ok(['strong', 'risky', 'improper'].includes(stepData.rating));

    const debriefRes = await fetch(`${BASE_URL}/api/courtroom-simulator`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'evaluate_debrief',
        scenarioId: scenario.id,
        selections: scenario.steps.map((s) => ({ stepId: s.id, choiceId: s.choices[0].id })),
      }),
      signal: AbortSignal.timeout(10000),
    });
    assert.equal(debriefRes.status, 200);
    const debriefData = (await debriefRes.json()) as { ok: boolean; filingReady: boolean; percentage: number };
    assert.equal(debriefData.ok, true);
    assert.equal(debriefData.filingReady, false);
    assert.ok(debriefData.percentage >= 0 && debriefData.percentage <= 100);

    const badRes = await fetch(`${BASE_URL}/api/courtroom-simulator`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'evaluate_step',
        scenarioId: 'tampered-scenario',
        stepId: 'bad-step',
        choiceId: 'bad-choice',
      }),
      signal: AbortSignal.timeout(10000),
    });
    assert.equal(badRes.status, 422);
  });

  test('GET /courtroom-simulator renders SSR HTML with noindex robots meta', async () => {
    const res = await fetch(`${BASE_URL}/courtroom-simulator`, {
      signal: AbortSignal.timeout(10000),
    });
    assert.equal(res.status, 200);
    const html = await res.text();
    assert.ok(html.includes('noindex'), 'Expected noindex metadata on /courtroom-simulator');
    assert.ok(html.includes('Courtroom Simulator'), 'Expected Courtroom Simulator heading');
  });
});
