import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  EDITORIAL_STAGES,
  PRECEDENT_TREATMENT_STATUSES,
  STATUTORY_CORRESPONDENCE_CATEGORIES,
  validateFourPartVerification,
  canTransitionEditorialStage,
  validatePrecedentTreatment,
  validatePrecedentRelationship,
  validateStatutoryCorrespondence,
  canPersistToUnencryptedLocalStorage,
  evaluateBriefExportReadiness,
  type FourPartVerificationRecord,
  type PrecedentRelationshipInput,
} from '../../lib/legal-verification';

describe('Priority #1 — Verified Legal-Data Core & 7 Mandatory Architecture Corrections', () => {
  const completeFourPart: FourPartVerificationRecord = {
    officialSourceUrl: 'https://main.sci.gov.in/supremecourt/2025/sample-order.pdf',
    documentVerified: true,
    caseIdentityVerified: true,
    relevantParagraphsVerified: true,
    subsequentTreatmentChecked: true,
    verifiedParagraphRefs: ['para 14', 'para 22'],
    reviewerId: 'BabbuShergill73@gmail.com',
    reviewedAt: '2026-12-19T18:00:00Z',
  };

  const validRelationship: PrecedentRelationshipInput = {
    citingCaseId: 'CLPA-PHHC-2026-0009',
    targetCaseId: 'CLPA-SCI-2025-0002',
    relationshipType: 'distinguished',
    sourceReference: 'https://highcourtchd.gov.in/orders/sample.pdf',
    paragraphOrExcerptRef: 'para 18',
    verificationRecordId: 'ver-2026-001',
    reviewerId: 'BabbuShergill73@gmail.com',
    reviewedAt: '2026-12-19T18:00:00Z',
  };

  it('Correction #3: rejects official-domain URL alone without all 4 verification checks', () => {
    const urlOnly = validateFourPartVerification({
      officialSourceUrl: 'https://main.sci.gov.in/supremecourt/2025/sample.pdf',
      documentVerified: false,
      caseIdentityVerified: false,
      relevantParagraphsVerified: false,
      subsequentTreatmentChecked: false,
      verifiedParagraphRefs: [],
      reviewerId: 'BabbuShergill73@gmail.com',
      reviewedAt: '2026-12-19T18:00:00Z',
    });
    assert.equal(urlOnly.ok, false);
    assert.ok(urlOnly.errors.length >= 4);

    // Missing even 1 of the 4 checks must fail
    const missingTreatment = validateFourPartVerification({
      ...completeFourPart,
      subsequentTreatmentChecked: false,
    });
    assert.equal(missingTreatment.ok, false);

    // Complete 4-part verification passes
    const complete = validateFourPartVerification(completeFourPart);
    assert.equal(complete.ok, true);
    assert.equal(complete.errors.length, 0);
  });

  it('enforces 3-stage sole-owner editorial state machine (draft -> legal_review -> verified)', () => {
    assert.deepEqual(EDITORIAL_STAGES, ['draft', 'legal_review', 'verified']);

    // Cannot skip legal_review (draft -> verified blocked even with complete verification)
    const skipAttempt = canTransitionEditorialStage({
      from: 'draft',
      to: 'verified',
      actorIsSoleOwner: true,
      verification: completeFourPart,
    });
    assert.equal(skipAttempt.allowed, false);

    // Non-owner cannot verify
    const nonOwnerAttempt = canTransitionEditorialStage({
      from: 'legal_review',
      to: 'verified',
      actorIsSoleOwner: false,
      verification: completeFourPart,
    });
    assert.equal(nonOwnerAttempt.allowed, false);

    // Valid transitions: draft -> legal_review, then legal_review -> verified with 4-part proof
    const toReview = canTransitionEditorialStage({
      from: 'draft',
      to: 'legal_review',
      actorIsSoleOwner: true,
    });
    assert.equal(toReview.allowed, true);

    const toVerified = canTransitionEditorialStage({
      from: 'legal_review',
      to: 'verified',
      actorIsSoleOwner: true,
      verification: completeFourPart,
    });
    assert.equal(toVerified.allowed, true);
  });

  it('Correction #1: forbids assumed good_law and requires explicit evidence for positive verification', () => {
    assert.equal((PRECEDENT_TREATMENT_STATUSES as readonly string[]).includes('good_law'), false);
    assert.ok(PRECEDENT_TREATMENT_STATUSES.includes('unverified'));
    assert.ok(PRECEDENT_TREATMENT_STATUSES.includes('no_negative_treatment_found'));
    assert.ok(PRECEDENT_TREATMENT_STATUSES.includes('positively_verified_with_evidence'));

    // Rejects legacy/assumed 'good_law'
    const assumedGood = validatePrecedentTreatment({
      status: 'good_law',
      evidenceCount: 0,
    });
    assert.equal(assumedGood.ok, false);

    // Rejects positively_verified_with_evidence without evidence or verification record
    const positiveWithoutEvidence = validatePrecedentTreatment({
      status: 'positively_verified_with_evidence',
      evidenceCount: 0,
    });
    assert.equal(positiveWithoutEvidence.ok, false);

    // Allows no_negative_treatment_found explicitly distinct from positive verification
    const noNeg = validatePrecedentTreatment({
      status: 'no_negative_treatment_found',
      evidenceCount: 0,
      verification: completeFourPart,
    });
    assert.equal(noNeg.ok, true);
    assert.equal(noNeg.isPositivelyVerified, false);

    // Allows positively_verified_with_evidence only with explicit evidence + 4-part check
    const positiveWithEvidence = validatePrecedentTreatment({
      status: 'positively_verified_with_evidence',
      evidenceCount: 1,
      verification: completeFourPart,
    });
    assert.equal(positiveWithEvidence.ok, true);
    assert.equal(positiveWithEvidence.isPositivelyVerified, true);
  });

  it('Correction #2: requires full evidence metadata on every precedent relationship', () => {
    const valid = validatePrecedentRelationship(validRelationship);
    assert.equal(valid.ok, true);

    const missingPara = validatePrecedentRelationship({
      ...validRelationship,
      paragraphOrExcerptRef: '   ',
    });
    assert.equal(missingPara.ok, false);

    const missingReviewer = validatePrecedentRelationship({
      ...validRelationship,
      reviewerId: '',
    });
    assert.equal(missingReviewer.ok, false);
  });

  it('Correction #5: enforces the 4 statutory correspondence categories', () => {
    assert.deepEqual(STATUTORY_CORRESPONDENCE_CATEGORIES, [
      'equivalent',
      'partial_correspondence',
      'newly_introduced',
      'repealed',
    ]);

    for (const cat of STATUTORY_CORRESPONDENCE_CATEGORIES) {
      assert.equal(validateStatutoryCorrespondence(cat).ok, true);
    }
    assert.equal(validateStatutoryCorrespondence('exact').ok, false);
    assert.equal(validateStatutoryCorrespondence('modified').ok, false);
  });

  it('Correction #4: blocks confidential client notes from unencrypted localStorage while allowing non-sensitive bookmarks/UI prefs', () => {
    const confidentialNote = canPersistToUnencryptedLocalStorage({
      recordType: 'client_note',
      containsConfidentialClientData: true,
      isEncrypted: false,
    });
    assert.equal(confidentialNote.allowed, false);

    const anyClientNoteUnencrypted = canPersistToUnencryptedLocalStorage({
      recordType: 'client_note',
      containsConfidentialClientData: false,
      isEncrypted: false,
    });
    assert.equal(anyClientNoteUnencrypted.allowed, false);

    const publicBookmark = canPersistToUnencryptedLocalStorage({
      recordType: 'public_bookmark',
      containsConfidentialClientData: false,
      isEncrypted: false,
    });
    assert.equal(publicBookmark.allowed, true);

    const uiPrefs = canPersistToUnencryptedLocalStorage({
      recordType: 'ui_preference',
      containsConfidentialClientData: false,
      isEncrypted: false,
    });
    assert.equal(uiPrefs.allowed, true);
  });

  it('Correction #6: marks generated courtroom briefs as non-filing-ready with mandatory advocate verification and excludes drafts by default', () => {
    const readiness = evaluateBriefExportReadiness([
      { id: 'item-1', title: 'Verified Precedent', editorialStage: 'verified', verification: completeFourPart },
      { id: 'item-2', title: 'Draft Note', editorialStage: 'draft' },
      { id: 'item-3', title: 'In Review', editorialStage: 'legal_review' },
    ]);

    assert.equal(readiness.filingReady, false);
    assert.equal(readiness.requiresAdvocateVerification, true);
    assert.ok(readiness.disclaimer.length > 20);
    assert.ok(readiness.mandatoryChecklist.length >= 3);
    assert.deepEqual(readiness.includedItemIds, ['item-1']);
    assert.deepEqual(readiness.excludedUnverifiedIds, ['item-2', 'item-3']);
  });
});
