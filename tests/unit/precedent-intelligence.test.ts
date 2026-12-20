import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  PRECEDENT_RELATIONSHIP_GRAPH,
  assertPrecedentStorageSafety,
  derivePrecedentStatusFromEvidence,
  queryPrecedentIntelligence,
  validatePrecedentRelationshipSubmission,
  type EvidenceBackedPrecedentLink,
} from '../../lib/precedent-intelligence';
import type { FourPartVerificationRecord } from '../../lib/legal-verification';

const COMPLETE_FOUR_PART: FourPartVerificationRecord = {
  officialSourceUrl: 'https://highcourtchd.gov.in/sample-verified-judgment.pdf',
  documentVerified: true,
  caseIdentityVerified: true,
  relevantParagraphsVerified: true,
  subsequentTreatmentChecked: true,
  verifiedParagraphRefs: ['Para 14', 'Para 19'],
  reviewerId: 'sole-owner-01',
  reviewedAt: '2026-12-20T00:00:00.000Z',
};

const URL_ONLY_FOUR_PART: FourPartVerificationRecord = {
  officialSourceUrl: 'https://highcourtchd.gov.in/sample-judgment.pdf',
  documentVerified: false,
  caseIdentityVerified: false,
  relevantParagraphsVerified: false,
  subsequentTreatmentChecked: false,
  verifiedParagraphRefs: [],
  reviewerId: 'sole-owner-01',
  reviewedAt: '2026-12-20T00:00:00.000Z',
};

describe('Phase 43 — Evidence-Backed Precedent Intelligence Engine', () => {
  test('never fabricates real judgments: every seeded relationship references existing indexed IDs and is explicitly marked synthetic demo', () => {
    assert.ok(PRECEDENT_RELATIONSHIP_GRAPH.length >= 4);
    for (const link of PRECEDENT_RELATIONSHIP_GRAPH) {
      assert.notEqual(link.relationshipType as string, 'good_law');
      assert.equal(link.syntheticDemoRelationship, true);
      assert.ok(link.syntheticDemoNotice?.includes('SYNTHETIC DEMO'));
      assert.ok(link.citingCaseId.length > 0 && link.targetCaseId.length > 0);
      assert.notEqual(link.citingCaseId, link.targetCaseId);
      assert.ok(link.sourceReference.length > 0);
      assert.ok(link.paragraphOrExcerptRef.length > 0);
      assert.ok(link.verificationRecordId.length > 0);
      assert.ok(link.reviewerId.length > 0);
      assert.ok(link.reviewedAt.length > 0);
    }
  });

  test('derivePrecedentStatusFromEvidence NEVER infers good_law and strictly distinguishes unverified, no_negative_treatment_found, positively_verified_with_evidence, and negative treatments', () => {
    // 1. No links & no 4-part check -> unverified
    const unverified = derivePrecedentStatusFromEvidence('sample-j-01', [], URL_ONLY_FOUR_PART);
    assert.equal(unverified.derivedStatus, 'unverified');
    assert.equal(unverified.fourPartVerified, false);

    // 2. No links & complete 4-part check -> no_negative_treatment_found (NEVER good_law)
    const noNeg = derivePrecedentStatusFromEvidence('sample-j-01', [], COMPLETE_FOUR_PART);
    assert.equal(noNeg.derivedStatus, 'no_negative_treatment_found');
    assert.notEqual(noNeg.derivedStatus as string, 'good_law');
    assert.equal(noNeg.fourPartVerified, true);

    // 3. Positive link with ONLY URL-only verification does NOT qualify as positively_verified_with_evidence
    const draftPositiveLink: EvidenceBackedPrecedentLink = {
      id: 'test-pos-draft',
      citingCaseId: 'sample-j-02',
      targetCaseId: 'sample-j-01',
      relationshipType: 'positively_verified_with_evidence',
      sourceReference: 'https://highcourtchd.gov.in/sample.pdf',
      paragraphOrExcerptRef: 'Para 8',
      verificationRecordId: 'ver-draft-01',
      reviewerId: 'reviewer-1',
      reviewedAt: '2026-12-20T00:00:00.000Z',
      editorialStage: 'draft',
      fourPartVerification: URL_ONLY_FOUR_PART,
      syntheticDemoRelationship: true,
      summaryNote: { en: 'Draft positive link', pa: 'ਡਰਾਫਟ', hi: 'ड्राफ्ट' },
    };
    const posUnverified = derivePrecedentStatusFromEvidence('sample-j-01', [draftPositiveLink], URL_ONLY_FOUR_PART);
    assert.equal(posUnverified.derivedStatus, 'unverified');

    // 4. Positive link with COMPLETE 4-part verification -> positively_verified_with_evidence
    const verifiedPositiveLink: EvidenceBackedPrecedentLink = {
      ...draftPositiveLink,
      id: 'test-pos-verified',
      editorialStage: 'verified',
      fourPartVerification: COMPLETE_FOUR_PART,
    };
    const posVerified = derivePrecedentStatusFromEvidence('sample-j-01', [verifiedPositiveLink], COMPLETE_FOUR_PART);
    assert.equal(posVerified.derivedStatus, 'positively_verified_with_evidence');

    // 5. Negative treatment with complete evidence metadata overrides positive treatment (overruled > overruled_in_part > doubted > distinguished)
    const distinguishedLink: EvidenceBackedPrecedentLink = {
      ...draftPositiveLink,
      id: 'test-dist',
      relationshipType: 'distinguished',
    };
    const overruledLink: EvidenceBackedPrecedentLink = {
      ...draftPositiveLink,
      id: 'test-overruled',
      citingCaseId: 'sample-j-03',
      relationshipType: 'overruled',
    };
    const distResult = derivePrecedentStatusFromEvidence(
      'sample-j-01',
      [verifiedPositiveLink, distinguishedLink],
      COMPLETE_FOUR_PART
    );
    assert.equal(distResult.derivedStatus, 'distinguished');

    const overruledResult = derivePrecedentStatusFromEvidence(
      'sample-j-01',
      [verifiedPositiveLink, distinguishedLink, overruledLink],
      COMPLETE_FOUR_PART
    );
    assert.equal(overruledResult.derivedStatus, 'overruled');

    // 6. Evidence-free link is rejected and ignored
    const brokenLink = {
      ...distinguishedLink,
      id: 'test-missing-evidence',
      sourceReference: '',
      paragraphOrExcerptRef: '',
    };
    const ignored = derivePrecedentStatusFromEvidence('sample-j-01', [brokenLink], COMPLETE_FOUR_PART);
    assert.equal(ignored.derivedStatus, 'no_negative_treatment_found');
    assert.equal(ignored.rejectedEvidenceFreeCount, 1);
  });

  test('validatePrecedentRelationshipSubmission rejects good_law, missing evidence, self-citation, and URL-only verification, and accepts complete 4-part evidence', () => {
    const goodLawRes = validatePrecedentRelationshipSubmission({
      citingCaseId: 'sample-j-01',
      targetCaseId: 'sample-j-02',
      relationshipType: 'good_law',
      sourceReference: 'https://sci.gov.in/sample.pdf',
      paragraphOrExcerptRef: 'Para 4',
      verificationRecordId: 'ver-1',
      reviewerId: 'sole-owner',
      reviewedAt: '2026-12-20T00:00:00.000Z',
      fourPartVerification: COMPLETE_FOUR_PART,
    });
    assert.equal(goodLawRes.ok, false);
    assert.ok(goodLawRes.errors.some((e) => e.toLowerCase().includes('good_law')));

    const urlOnlyRes = validatePrecedentRelationshipSubmission({
      citingCaseId: 'sample-j-01',
      targetCaseId: 'sample-j-02',
      relationshipType: 'distinguished',
      sourceReference: 'https://highcourtchd.gov.in/sample.pdf',
      paragraphOrExcerptRef: 'Para 12',
      verificationRecordId: 'ver-2',
      reviewerId: 'sole-owner',
      reviewedAt: '2026-12-20T00:00:00.000Z',
      fourPartVerification: URL_ONLY_FOUR_PART,
    });
    assert.equal(urlOnlyRes.ok, false);
    assert.ok(urlOnlyRes.errors.some((e) => e.includes('pillar 1 of 4')));

    const missingEvidenceRes = validatePrecedentRelationshipSubmission({
      citingCaseId: 'sample-j-01',
      targetCaseId: 'sample-j-02',
      relationshipType: 'doubted',
      sourceReference: '',
      paragraphOrExcerptRef: '',
      verificationRecordId: '',
      reviewerId: 'sole-owner',
      reviewedAt: '2026-12-20T00:00:00.000Z',
      fourPartVerification: COMPLETE_FOUR_PART,
    });
    assert.equal(missingEvidenceRes.ok, false);

    const selfCiteRes = validatePrecedentRelationshipSubmission({
      citingCaseId: 'sample-j-01',
      targetCaseId: 'sample-j-01',
      relationshipType: 'distinguished',
      sourceReference: 'https://highcourtchd.gov.in/sample.pdf',
      paragraphOrExcerptRef: 'Para 12',
      verificationRecordId: 'ver-3',
      reviewerId: 'sole-owner',
      reviewedAt: '2026-12-20T00:00:00.000Z',
      fourPartVerification: COMPLETE_FOUR_PART,
    });
    assert.equal(selfCiteRes.ok, false);

    const validRes = validatePrecedentRelationshipSubmission({
      citingCaseId: 'sample-j-01',
      targetCaseId: 'sample-j-02',
      relationshipType: 'positively_verified_with_evidence',
      sourceReference: 'https://highcourtchd.gov.in/sample-verified-judgment.pdf',
      paragraphOrExcerptRef: 'Para 14 — Explicitly affirms transitional savings principle',
      verificationRecordId: 'ver-2026-001',
      reviewerId: 'sole-owner-01',
      reviewedAt: '2026-12-20T00:00:00.000Z',
      fourPartVerification: COMPLETE_FOUR_PART,
    });
    assert.equal(validRes.ok, true);
    assert.equal(validRes.errors.length, 0);
    assert.equal(validRes.derivedStatusPreview, 'positively_verified_with_evidence');
  });

  test('queryPrecedentIntelligence filters chains, rejects good_law query, and enforces unencrypted localStorage privacy policy', () => {
    const blocked = queryPrecedentIntelligence({ derivedStatus: 'good_law' });
    assert.equal(blocked.ok, false);

    const all = queryPrecedentIntelligence({});
    assert.equal(all.ok, true);
    assert.ok(all.cases.length >= 9);
    assert.ok(all.relationships.length >= 4);
    assert.equal(all.storagePolicy.unencryptedClientNotesAllowed, false);

    const byCase = queryPrecedentIntelligence({ caseId: 'prec-sample-bail-checklist' });
    assert.equal(byCase.ok, true);
    assert.equal(byCase.chains.length, 1);
    assert.equal(byCase.chains[0].caseId, 'prec-sample-bail-checklist');
    assert.equal(byCase.chains[0].derivedStatus, 'distinguished');

    const storage = assertPrecedentStorageSafety();
    assert.equal(storage.unencryptedClientNotesAllowed, false);
  });

  test('firestore.rules enforces /precedentRelationships/{linkId} sole-owner write, full evidence fields, and forbids good_law', () => {
    const rulesPath = path.resolve(process.cwd(), 'firestore.rules');
    const rules = fs.readFileSync(rulesPath, 'utf8');
    assert.ok(rules.includes('match /precedentRelationships/{linkId}'), 'Missing /precedentRelationships/{linkId} match block');
    assert.ok(rules.includes('citingCaseId'), 'Missing citingCaseId enforcement');
    assert.ok(rules.includes('targetCaseId'), 'Missing targetCaseId enforcement');
    assert.ok(rules.includes('sourceReference'), 'Missing sourceReference enforcement');
    assert.ok(rules.includes('paragraphOrExcerptRef'), 'Missing paragraphOrExcerptRef enforcement');
    assert.ok(rules.includes('verificationRecordId'), 'Missing verificationRecordId enforcement');
    assert.ok(rules.includes('reviewerId'), 'Missing reviewerId enforcement');
    assert.ok(rules.includes('reviewedAt'), 'Missing reviewedAt enforcement');
    assert.ok(rules.includes("data.relationshipType != 'good_law'"), 'Missing explicit relationshipType != good_law guard');
  });
});
