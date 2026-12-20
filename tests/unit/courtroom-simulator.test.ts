import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import {
  COURTROOM_SIMULATOR_DISCLAIMER,
  SIMULATOR_FORUMS,
  SIMULATOR_SCENARIOS,
  assertSimulatorStorageSafety,
  evaluateSimulatorDebrief,
  evaluateSimulatorDecision,
  formatSimulatorText,
  getLinkedSimulatorStatutoryMapping,
  getLocalizedSimulatorStrings,
} from '../../lib/courtroom-simulator';

describe('Phase 60 — Interactive Fictional Courtroom Simulator', () => {
  test('seeds 3 fictional Punjab criminal-practice scenarios marked draft/unverified with zero fabricated citations', () => {
    assert.equal(SIMULATOR_SCENARIOS.length, 3);
    assert.equal(SIMULATOR_FORUMS.length, 3);

    const ids = SIMULATOR_SCENARIOS.map((s) => s.id);
    assert.ok(ids.includes('sim-sangrur-anticipatory-bail'));
    assert.ok(ids.includes('sim-sunam-first-remand'));
    assert.ok(ids.includes('sim-punjab-trial-cross-exam'));

    for (const scenario of SIMULATOR_SCENARIOS) {
      assert.equal(scenario.fictionalSimulation, true);
      assert.equal(scenario.editorialStage, 'draft');
      assert.equal(scenario.verificationStatus, 'unverified');
      assert.equal(scenario.filingReady, false);
      assert.equal(scenario.notLegalAdvice, true);
      assert.ok(scenario.steps.length >= 3);

      for (const step of scenario.steps) {
        assert.equal(step.choices.length, 3);
        const ratings = step.choices.map((c) => c.rating);
        assert.ok(ratings.includes('strong'));
        assert.ok(ratings.includes('risky'));
        assert.ok(ratings.includes('improper'));
      }
    }
  });

  test('links key scenarios directly to Phase 41 statutory comparison mappings', () => {
    const bailMapping = getLinkedSimulatorStatutoryMapping('map-crpc-438-bnss-482');
    assert.notEqual(bailMapping, null);
    assert.equal(bailMapping?.axis, 'crpc-bnss');

    const electronicMapping = getLinkedSimulatorStatutoryMapping('map-iea-65b-bsa-63');
    assert.notEqual(electronicMapping, null);
    assert.equal(electronicMapping?.axis, 'iea-bsa');

    assert.equal(getLinkedSimulatorStatutoryMapping('non-existent-id'), null);
  });

  test('evaluates valid procedural choices and rejects tampered or unknown scenario/step/choice IDs', () => {
    const scenario = SIMULATOR_SCENARIOS[0];
    const step = scenario.steps[0];
    const strongChoice = step.choices.find((c) => c.rating === 'strong')!;
    const improperChoice = step.choices.find((c) => c.rating === 'improper')!;

    const okResult = evaluateSimulatorDecision({
      scenarioId: scenario.id,
      stepId: step.id,
      choiceId: strongChoice.id,
    });
    assert.equal(okResult.ok, true);
    if (okResult.ok) {
      assert.equal(okResult.rating, 'strong');
      assert.ok(okResult.pointsAwarded > 0);
      assert.ok(okResult.feedback.en.length > 20);
    }

    const badChoiceResult = evaluateSimulatorDecision({
      scenarioId: scenario.id,
      stepId: step.id,
      choiceId: improperChoice.id,
    });
    assert.equal(badChoiceResult.ok, true);
    if (badChoiceResult.ok) {
      assert.equal(badChoiceResult.rating, 'improper');
      assert.equal(badChoiceResult.pointsAwarded, 0);
    }

    const invalidScenario = evaluateSimulatorDecision({
      scenarioId: 'unknown-scenario',
      stepId: step.id,
      choiceId: strongChoice.id,
    });
    assert.equal(invalidScenario.ok, false);

    const invalidChoice = evaluateSimulatorDecision({
      scenarioId: scenario.id,
      stepId: step.id,
      choiceId: 'tampered-choice-id',
    });
    assert.equal(invalidChoice.ok, false);
  });

  test('computes deterministic full debrief scorecard and never claims court-filing readiness or legal advice', () => {
    const scenario = SIMULATOR_SCENARIOS[0];
    const selections = scenario.steps.map((step) => ({
      stepId: step.id,
      choiceId: step.choices.find((c) => c.rating === 'strong')!.id,
    }));

    const debrief = evaluateSimulatorDebrief({
      scenarioId: scenario.id,
      selections,
    });

    assert.equal(debrief.ok, true);
    if (debrief.ok) {
      assert.equal(debrief.totalScore, debrief.maxScore);
      assert.equal(debrief.percentage, 100);
      assert.equal(debrief.fictionalSimulation, true);
      assert.equal(debrief.filingReady, false);
      assert.equal(debrief.notLegalAdvice, true);
      assert.equal(debrief.disclaimer, COURTROOM_SIMULATOR_DISCLAIMER);
      assert.equal(debrief.stepResults.length, scenario.steps.length);
    }

    const incomplete = evaluateSimulatorDebrief({
      scenarioId: scenario.id,
      selections: [selections[0]],
    });
    assert.equal(incomplete.ok, false);
  });

  test('enforces lib/legal-verification storage policy blocking unencrypted client/case-file notes', () => {
    const safety = assertSimulatorStorageSafety();
    assert.equal(safety.memoryOnlyEnforced, true);
    assert.equal(safety.clientNotesBlocked, true);
    assert.equal(safety.caseFileNotesBlocked, true);
  });

  test('provides localized UI strings and bilingual formatting across EN, PA, HI, and bilingual modes', () => {
    const enStrings = getLocalizedSimulatorStrings('en');
    const paStrings = getLocalizedSimulatorStrings('pa');
    const hiStrings = getLocalizedSimulatorStrings('hi');
    const biStrings = getLocalizedSimulatorStrings('bilingual');

    assert.ok(enStrings.title.includes('Courtroom Simulator'));
    assert.ok(paStrings.title.includes('ਅਦਾਲਤੀ'));
    assert.ok(hiStrings.title.includes('न्यायालय'));
    assert.ok(biStrings.title.includes('Courtroom Simulator'));
    assert.ok(biStrings.title.includes('ਅਦਾਲਤੀ'));

    const formatted = formatSimulatorText(SIMULATOR_SCENARIOS[0].title, 'bilingual');
    assert.ok(formatted.includes(SIMULATOR_SCENARIOS[0].title.en));
    assert.ok(formatted.includes(SIMULATOR_SCENARIOS[0].title.pa));
  });
});
