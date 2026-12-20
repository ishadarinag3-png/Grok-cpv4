import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  COURT_WORKFLOWS_ALERTS_POLICY,
  DEFAULT_CITATION_ALERT_RULES,
  PUNJAB_COURT_WORKFLOWS,
  evaluateCitationAlertRule,
  compileCourtWorkflowChecklist,
  formatWorkflowText,
  listPunjabCourtWorkflows,
} from '@/lib/court-workflows-alerts';

describe('Phase 44 & 62 — Case Citation Alerts & Punjab Court Procedure Workflows', () => {
  it('locks commercial, AI, good_law, filingReady, and unencrypted client-note guardrails', () => {
    assert.equal(COURT_WORKFLOWS_ALERTS_POLICY.paidAiEnabled, false);
    assert.equal(COURT_WORKFLOWS_ALERTS_POLICY.paymentProcessingEnabled, false);
    assert.equal(COURT_WORKFLOWS_ALERTS_POLICY.goodLawAllowed, false);
    assert.equal(COURT_WORKFLOWS_ALERTS_POLICY.filingReadyAllowed, false);
    assert.equal(COURT_WORKFLOWS_ALERTS_POLICY.unencryptedClientNotesAllowed, false);
    assert.equal(COURT_WORKFLOWS_ALERTS_POLICY.realClientDataProcessingEnabled, false);
    assert.equal(COURT_WORKFLOWS_ALERTS_POLICY.demoDataBadge, 'DRAFT · SYNTHETIC DEMO');
  });

  it('evaluates statutory, precedent, and court-update watch rules with full evidence metadata and demo badge', () => {
    assert.ok(DEFAULT_CITATION_ALERT_RULES.length >= 4);

    const statuteRes = evaluateCitationAlertRule({
      id: 'watch-bnss-482',
      targetType: 'statute',
      watchQuery: 'BNSS 482',
      cadence: 'daily',
    });
    assert.equal(statuteRes.ok, true);
    if (statuteRes.ok) {
      assert.equal(statuteRes.demoLabel, 'DRAFT · SYNTHETIC DEMO');
      assert.equal(statuteRes.filingReady, false);
      assert.ok(statuteRes.statutoryMatches.length >= 1);
      assert.ok(
        statuteRes.statutoryMatches.some((m) => m.id === 'map-crpc-438-bnss-482'),
        'Expected BNSS 482 statutory mapping match'
      );
      assert.equal(statuteRes.storagePolicy.confidentialClientNotesAllowedInLocalStorage, false);
    }

    const precedentRes = evaluateCitationAlertRule({
      id: 'watch-prec-bail',
      targetType: 'precedent',
      watchQuery: 'prec-sample-bail-checklist',
      cadence: 'weekly',
    });
    assert.equal(precedentRes.ok, true);
    if (precedentRes.ok) {
      assert.ok(precedentRes.precedentMatches.length >= 1);
      for (const link of precedentRes.precedentMatches) {
        assert.notEqual(link.relationshipType as string, 'good_law');
        assert.ok(link.citingCaseId.length > 0);
        assert.ok(link.targetCaseId.length > 0);
        assert.ok(link.sourceReference.length > 0);
        assert.ok(link.paragraphOrExcerptRef.length > 0);
        assert.ok(link.verificationRecordId.length > 0);
        assert.ok(link.reviewerId.length > 0);
        assert.ok(link.reviewedAt.length > 0);
      }
    }

    const updateRes = evaluateCitationAlertRule({
      id: 'watch-ndps',
      targetType: 'court_update',
      watchQuery: 'ndps',
      cadence: 'daily',
    });
    assert.equal(updateRes.ok, true);
    if (updateRes.ok) {
      assert.ok(updateRes.courtUpdateMatches.length >= 1);
      for (const upd of updateRes.courtUpdateMatches) {
        assert.notEqual(upd.precedentTreatment as string, 'good_law');
      }
    }
  });

  it('rejects good_law, paidAiEnabled, filingReady, and unencrypted confidential client notes in alert rules', () => {
    const goodLawRes = evaluateCitationAlertRule({
      id: 'bad-good-law',
      targetType: 'precedent',
      watchQuery: 'prec-sample-bail-checklist',
      cadence: 'daily',
      treatmentStatus: 'good_law',
    });
    assert.equal(goodLawRes.ok, false);
    if (!goodLawRes.ok) {
      assert.equal(goodLawRes.statusCode, 422);
      assert.ok(goodLawRes.errors.some((e) => e.toLowerCase().includes('good_law')));
    }

    const clientNoteRes = evaluateCitationAlertRule({
      id: 'bad-client-note',
      targetType: 'statute',
      watchQuery: 'BSA 63',
      cadence: 'daily',
      recordType: 'client_note',
      containsConfidentialClientData: true,
      isEncrypted: false,
    });
    assert.equal(clientNoteRes.ok, false);
    if (!clientNoteRes.ok) {
      assert.equal(clientNoteRes.statusCode, 422);
    }

    const paidAiRes = evaluateCitationAlertRule({
      id: 'bad-paid-ai',
      targetType: 'statute',
      watchQuery: 'BNSS 173',
      cadence: 'daily',
      paidAiEnabled: true,
    });
    assert.equal(paidAiRes.ok, false);
    if (!paidAiRes.ok) {
      assert.equal(paidAiRes.statusCode, 422);
    }

    const filingReadyRes = evaluateCitationAlertRule({
      id: 'bad-filing-ready',
      targetType: 'statute',
      watchQuery: 'BNSS 173',
      cadence: 'daily',
      filingReady: true,
    });
    assert.equal(filingReadyRes.ok, false);
    if (!filingReadyRes.ok) {
      assert.equal(filingReadyRes.statusCode, 422);
    }
  });

  it('provides all 5 Punjab court procedural workflows for Sangrur, Sunam, and P&H High Court', () => {
    const workflows = listPunjabCourtWorkflows();
    assert.equal(workflows.length, 5);
    assert.equal(PUNJAB_COURT_WORKFLOWS.length, 5);

    const expectedIds = [
      'anticipatory-bail-bnss-482',
      'regular-bail-surety-bond',
      'zero-fir-magistrate-175',
      'ndps-seizure-trial-scrutiny',
      'phhc-quashing-bnss-528',
    ];
    for (const id of expectedIds) {
      const wf = workflows.find((w) => w.id === id);
      assert.ok(wf, `Expected workflow ${id}`);
      assert.ok(wf.steps.length >= 5, `Workflow ${id} should have at least 5 steps`);
      assert.ok(wf.linkedDraftingTemplateIds.length >= 1);
      assert.ok(wf.linkedStatutoryMappingIds.length >= 1);
    }
  });

  it('compiles procedural workflow checklists with filingReady: false and rejects guardrail violations', () => {
    const wf = PUNJAB_COURT_WORKFLOWS[0];
    const checkedIds = wf.steps.slice(0, 2).map((s) => s.id);

    const compiled = compileCourtWorkflowChecklist(wf.id, checkedIds, {
      language: 'en-pa',
    });
    assert.equal(compiled.ok, true);
    if (compiled.ok) {
      assert.equal(compiled.exportReadiness.filingReady, false);
      assert.equal(compiled.exportReadiness.requiresAdvocateVerification, true);
      assert.equal(compiled.documentPack.filingReady, false);
      assert.equal(compiled.documentPack.demoBadge, 'DRAFT · SYNTHETIC DEMO');
      assert.equal(compiled.progress.completedCount, 2);
      assert.equal(compiled.progress.totalSteps, wf.steps.length);
      assert.ok(compiled.linkedDraftingTemplates.length >= 1);
      assert.ok(compiled.linkedStatutoryMappings.length >= 1);
      assert.ok(compiled.exportReadiness.mandatoryChecklist.length >= 3);
    }

    const badWorkflow = compileCourtWorkflowChecklist(wf.id, checkedIds, {
      language: 'en',
      filingReady: true,
    });
    assert.equal(badWorkflow.ok, false);
    if (!badWorkflow.ok) {
      assert.equal(badWorkflow.statusCode, 422);
    }

    const badClientNote = compileCourtWorkflowChecklist(wf.id, checkedIds, {
      language: 'en',
      containsConfidentialClientNotes: true,
      isEncrypted: false,
    });
    assert.equal(badClientNote.ok, false);
    if (!badClientNote.ok) {
      assert.equal(badClientNote.statusCode, 422);
    }

    const bilingual = formatWorkflowText(
      { en: 'Bail Checklist', pa: 'ਜ਼ਮਾਨਤ ਚੈੱਕਲਿਸਟ', hi: 'जमानत चेकलिस्ट' },
      'en-pa'
    );
    assert.ok(bilingual.includes('Bail Checklist'));
    assert.ok(bilingual.includes('ਜ਼ਮਾਨਤ ਚੈੱਕਲਿਸਟ'));
  });
});
