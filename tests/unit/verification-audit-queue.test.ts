import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  AUDIT_MODULE_KEYS,
  VERIFICATION_AUDIT_POLICY,
  compilePrintableAuditReport,
  evaluateEditorialReviewDecision,
  listEditorialReviewQueue,
  runLegalVerificationAudit,
} from '@/lib/verification-audit-queue';

describe('Phase 53 & 54 — Legal-Verification Audit Dashboard & Sole-Owner Editorial Review Queue', () => {
  it('runs a live 7-rule legal-verification audit across all CLPAV4 modules with 100% pass and filingReady=false', () => {
    const report = runLegalVerificationAudit();

    assert.equal(report.overallPassed, true);
    assert.equal(report.totalRulesChecked, 7);
    assert.equal(report.rulesPassedCount, 7);
    assert.equal(report.rules.length, 7);
    assert.ok(report.totalRecordsAudited >= 40);
    assert.equal(
      report.rules.every((r) => r.passed && r.violationCount === 0),
      true
    );

    assert.equal(VERIFICATION_AUDIT_POLICY.ownerOnlyAdmin, true);
    assert.equal(VERIFICATION_AUDIT_POLICY.goodLawAllowed, false);
    assert.equal(VERIFICATION_AUDIT_POLICY.officialUrlAloneVerifies, false);
    assert.equal(VERIFICATION_AUDIT_POLICY.fourPartVerificationRequired, true);
    assert.equal(VERIFICATION_AUDIT_POLICY.unencryptedClientNotesAllowed, false);
    assert.equal(VERIFICATION_AUDIT_POLICY.filingReadyAllowed, false);
    assert.equal(VERIFICATION_AUDIT_POLICY.paymentProcessingEnabled, false);
    assert.equal(VERIFICATION_AUDIT_POLICY.paidAiEnabled, false);
    assert.equal(VERIFICATION_AUDIT_POLICY.realClientDataProcessingEnabled, false);
    assert.equal(VERIFICATION_AUDIT_POLICY.paidClientReferralsAllowed, false);
    assert.equal(VERIFICATION_AUDIT_POLICY.advocateAdvertisingAllowed, false);

    assert.equal(report.exportReadiness.filingReady, false);
    assert.equal(report.exportReadiness.requiresAdvocateVerification, true);
  });

  it('lists queued draft/unverified records across all 6 editorial modules and supports module filtering', () => {
    const allItems = listEditorialReviewQueue();
    assert.ok(allItems.length >= 30);

    for (const mod of AUDIT_MODULE_KEYS) {
      const filtered = listEditorialReviewQueue({ module: mod });
      assert.ok(filtered.length > 0, `Expected queued items for ${mod}`);
      assert.equal(
        filtered.every((item) => item.moduleKey === mod),
        true
      );
      assert.equal(
        filtered.every((item) => (item.currentTreatment as string) !== 'good_law'),
        true
      );
    }
  });

  it('rejects good_law, partial 4-part verification, official-URL-only approval, filingReady=true, and unencrypted client notes', () => {
    const goodLawRes = evaluateEditorialReviewDecision({
      recordId: 'map-ipc438-bnss482',
      moduleKey: 'statutory_mapping',
      targetStatus: 'good_law',
      officialSourceUrl: 'https://indiacode.nic.in/handle/123456789/20099',
      documentVerified: true,
      caseIdentityVerified: true,
      relevantParagraphsVerified: true,
      subsequentTreatmentChecked: true,
      reviewerId: 'owner-babbu-shergill',
      sourceReference: 'Gazette of India BNSS 2023 s. 482',
    });
    assert.equal(goodLawRes.ok, false);
    if (!goodLawRes.ok) {
      assert.equal(goodLawRes.status, 422);
    }

    const partialCheckRes = evaluateEditorialReviewDecision({
      recordId: 'map-ipc438-bnss482',
      moduleKey: 'statutory_mapping',
      targetStatus: 'positively_verified_with_evidence',
      officialSourceUrl: 'https://indiacode.nic.in/handle/123456789/20099',
      documentVerified: true,
      caseIdentityVerified: true,
      relevantParagraphsVerified: false,
      subsequentTreatmentChecked: true,
      reviewerId: 'owner-babbu-shergill',
      sourceReference: 'Gazette of India BNSS 2023 s. 482',
    });
    assert.equal(partialCheckRes.ok, false);
    if (!partialCheckRes.ok) {
      assert.equal(partialCheckRes.status, 422);
    }

    const urlOnlyRes = evaluateEditorialReviewDecision({
      recordId: 'map-ipc438-bnss482',
      moduleKey: 'statutory_mapping',
      targetStatus: 'positively_verified_with_evidence',
      officialSourceUrl: 'https://highcourtchd.gov.in/',
      documentVerified: false,
      caseIdentityVerified: false,
      relevantParagraphsVerified: false,
      subsequentTreatmentChecked: false,
      reviewerId: 'owner-babbu-shergill',
      sourceReference: 'Official URL only',
      officialUrlOnly: true,
    });
    assert.equal(urlOnlyRes.ok, false);

    const missingMetaRes = evaluateEditorialReviewDecision({
      recordId: 'map-ipc438-bnss482',
      moduleKey: 'statutory_mapping',
      targetStatus: 'positively_verified_with_evidence',
      officialSourceUrl: 'https://indiacode.nic.in/handle/123456789/20099',
      documentVerified: true,
      caseIdentityVerified: true,
      relevantParagraphsVerified: true,
      subsequentTreatmentChecked: true,
      reviewerId: '   ',
      sourceReference: '',
    });
    assert.equal(missingMetaRes.ok, false);

    const filingReadyRes = evaluateEditorialReviewDecision({
      recordId: 'map-ipc438-bnss482',
      moduleKey: 'statutory_mapping',
      targetStatus: 'no_negative_treatment_found',
      officialSourceUrl: 'https://indiacode.nic.in/handle/123456789/20099',
      documentVerified: true,
      caseIdentityVerified: true,
      relevantParagraphsVerified: true,
      subsequentTreatmentChecked: true,
      reviewerId: 'owner-babbu-shergill',
      sourceReference: 'India Code BNSS 2023',
      filingReady: true,
    });
    assert.equal(filingReadyRes.ok, false);

    const clientNoteRes = evaluateEditorialReviewDecision({
      recordId: 'map-ipc438-bnss482',
      moduleKey: 'statutory_mapping',
      targetStatus: 'no_negative_treatment_found',
      officialSourceUrl: 'https://indiacode.nic.in/handle/123456789/20099',
      documentVerified: true,
      caseIdentityVerified: true,
      relevantParagraphsVerified: true,
      subsequentTreatmentChecked: true,
      reviewerId: 'owner-babbu-shergill',
      sourceReference: 'India Code BNSS 2023',
      recordType: 'client_note',
      containsConfidentialClientData: true,
      isEncrypted: false,
    });
    assert.equal(clientNoteRes.ok, false);
  });

  it('approves staging editorial promotion when all 4 verification booleans and reviewer metadata are present', () => {
    const res = evaluateEditorialReviewDecision({
      recordId: 'map-ipc438-bnss482',
      moduleKey: 'statutory_mapping',
      targetStatus: 'positively_verified_with_evidence',
      officialSourceUrl: 'https://indiacode.nic.in/handle/123456789/20099',
      documentVerified: true,
      caseIdentityVerified: true,
      relevantParagraphsVerified: true,
      subsequentTreatmentChecked: true,
      reviewerId: 'owner-babbu-shergill',
      sourceReference: 'Gazette of India BNSS 2023 s. 482 & India Code',
      paragraphRefs: ['s. 482(1)', 's. 482(2)'],
    });

    assert.equal(res.ok, true);
    if (res.ok) {
      assert.equal(res.approvedStatus, 'positively_verified_with_evidence');
      assert.equal(res.fourPartVerified, true);
      assert.equal(res.officialDomainMatched, true);
      assert.equal(res.recommendedEditorialStage, 'verified');
      assert.equal(res.filingReady, false);
      assert.equal(res.requiresAdvocateVerification, true);
    }
  });

  it('compiles a printable compliance audit summary that is strictly filingReady=false and rejects guardrail violations', () => {
    const compiled = compilePrintableAuditReport({ moduleFilter: 'judgment' });
    assert.equal(compiled.ok, true);
    if (compiled.ok) {
      assert.equal(compiled.filingReady, false);
      assert.equal(compiled.requiresAdvocateVerification, true);
      assert.equal(compiled.report.overallPassed, true);
      assert.ok(compiled.queuedCountForFilter > 0);
    }

    const rejected = compilePrintableAuditReport({ filingReady: true });
    assert.equal(rejected.ok, false);
    if (!rejected.ok) {
      assert.equal(rejected.status, 422);
    }
  });
});
