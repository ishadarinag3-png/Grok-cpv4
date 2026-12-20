import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import {
  INDEXED_JUDGMENT_RECORDS,
  JUDGMENT_SEARCH_DISCLAIMER,
  assertJudgmentSearchStorageSafety,
  getLocalizedJudgmentSearchStrings,
  getLinkedJudgmentStatutoryMappings,
  searchJudgments,
  validateJudgmentVerificationSubmission,
} from '../../lib/judgment-search';

describe('Phase 42 — Advanced Judgment & Citation Search Engine', () => {
  test('indexes existing repository sample records without fabricating real judgments or assuming good_law', () => {
    assert.ok(INDEXED_JUDGMENT_RECORDS.length >= 7, 'Expected all existing repo sample judgments & precedents to be indexed');

    for (const record of INDEXED_JUDGMENT_RECORDS) {
      assert.notEqual(
        record.precedentTreatment as string,
        'good_law',
        `Record ${record.id} must never carry forbidden good_law treatment`
      );
      assert.equal(
        record.editorialStage,
        'draft',
        `Unverified repository record ${record.id} must stay in draft stage until 4-part owner verification`
      );
      assert.equal(record.fourPartVerification.documentVerified, false);
      assert.equal(record.fourPartVerification.caseIdentityVerified, false);
      assert.equal(record.fourPartVerification.relevantParagraphsVerified, false);
      assert.equal(record.fourPartVerification.subsequentTreatmentChecked, false);
      if (record.syntheticDemoRecord) {
        assert.ok(
          record.syntheticDemoNotice && record.syntheticDemoNotice.includes('SYNTHETIC DEMO'),
          `Synthetic demo record ${record.id} must carry an explicit SYNTHETIC DEMO notice`
        );
      }
      for (const rel of record.precedentRelationships) {
        assert.ok(rel.citingCaseId.trim().length > 0);
        assert.ok(rel.targetCaseId.trim().length > 0);
        assert.ok(rel.sourceReference.trim().length > 0);
        assert.ok(rel.paragraphOrExcerptRef.trim().length > 0);
        assert.ok(rel.verificationRecordId.trim().length > 0);
        assert.ok(rel.reviewerId.trim().length > 0);
        assert.ok(rel.reviewedAt.trim().length > 0);
      }
    }
  });

  test('supports multi-facet filtering by free-text, court, bench, year range, Phase 41 statute, and treatment', () => {
    const allRes = searchJudgments({});
    assert.equal(allRes.ok, true);
    assert.equal(allRes.results.length, INDEXED_JUDGMENT_RECORDS.length);
    assert.ok(allRes.facets.courts.supreme_court > 0);
    assert.ok(allRes.facets.courts.phhc > 0);
    assert.ok(allRes.facets.courts.district_sessions > 0);

    const scConst = searchJudgments({
      court: 'supreme_court',
      bench: 'full_constitution_bench',
      yearFrom: 2024,
      yearTo: 2024,
    });
    assert.equal(scConst.ok, true);
    assert.ok(scConst.results.length >= 1);
    assert.ok(scConst.results.every((r) => r.courtKey === 'supreme_court' && r.benchStrength === 'full_constitution_bench' && r.decisionYear === 2024));

    const statuteFiltered = searchJudgments({ statute: 'map-iea-65b-bsa-63' });
    assert.equal(statuteFiltered.ok, true);
    assert.ok(statuteFiltered.results.length >= 1);
    assert.ok(statuteFiltered.results.every((r) => r.linkedStatutoryMappingIds.includes('map-iea-65b-bsa-63')));

    const linkedMappings = getLinkedJudgmentStatutoryMappings(statuteFiltered.results[0]);
    assert.ok(linkedMappings.some((m) => m.id === 'map-iea-65b-bsa-63'));

    const textFiltered = searchJudgments({ q: '52A NDPS' });
    assert.equal(textFiltered.ok, true);
    assert.ok(textFiltered.results.length >= 2);
  });

  test('strictly rejects good_law filter and invalid year ranges', () => {
    const goodLawRes = searchJudgments({ treatment: 'good_law' });
    assert.equal(goodLawRes.ok, false);
    assert.ok(goodLawRes.error?.toLowerCase().includes('good_law'));

    const invalidRange = searchJudgments({ yearFrom: 2026, yearTo: 2023 });
    assert.equal(invalidRange.ok, false);
    assert.ok(invalidRange.error?.toLowerCase().includes('year'));
  });

  test('enforces 4-part verification, sole-owner transition, and evidence-backed precedent links on submissions', () => {
    // 1. Rejects good_law
    const badTreatment = validateJudgmentVerificationSubmission({
      recordId: 'sample-j-01',
      fromStage: 'legal_review',
      toStage: 'verified',
      actorIsSoleOwner: true,
      precedentTreatment: 'good_law',
      verification: {
        officialSourceUrl: 'https://highcourtchd.gov.in/',
        documentVerified: true,
        caseIdentityVerified: true,
        relevantParagraphsVerified: true,
        subsequentTreatmentChecked: true,
        verifiedParagraphRefs: ['Para 14'],
        reviewerId: 'owner-sole-1',
        reviewedAt: '2026-12-20T00:00:00.000Z',
      },
      precedentRelationships: [],
    });
    assert.equal(badTreatment.ok, false);
    assert.ok(badTreatment.errors.some((e) => e.includes('good_law')));

    // 2. Rejects official URL alone without 4-part verification
    const urlOnly = validateJudgmentVerificationSubmission({
      recordId: 'sample-j-01',
      fromStage: 'legal_review',
      toStage: 'verified',
      actorIsSoleOwner: true,
      precedentTreatment: 'no_negative_treatment_found',
      verification: {
        officialSourceUrl: 'https://highcourtchd.gov.in/',
        documentVerified: false,
        caseIdentityVerified: false,
        relevantParagraphsVerified: false,
        subsequentTreatmentChecked: false,
        verifiedParagraphRefs: [],
        reviewerId: 'owner-sole-1',
        reviewedAt: '2026-12-20T00:00:00.000Z',
      },
      precedentRelationships: [],
    });
    assert.equal(urlOnly.ok, false);
    assert.ok(urlOnly.errors.length >= 4);

    // 3. Rejects evidence-free precedent relationship
    const evidenceFree = validateJudgmentVerificationSubmission({
      recordId: 'sample-j-01',
      fromStage: 'draft',
      toStage: 'legal_review',
      actorIsSoleOwner: true,
      precedentTreatment: 'distinguished',
      precedentRelationships: [
        {
          citingCaseId: 'case-a',
          targetCaseId: 'sample-j-01',
          relationshipType: 'distinguished',
          sourceReference: '',
          paragraphOrExcerptRef: '',
          verificationRecordId: '',
          reviewerId: '',
          reviewedAt: '',
        },
      ],
    });
    assert.equal(evidenceFree.ok, false);
    assert.ok(evidenceFree.errors.length > 0);

    // 4. Accepts complete sole-owner 4-part verification with evidence-backed precedent link
    const valid = validateJudgmentVerificationSubmission({
      recordId: 'sample-j-01',
      fromStage: 'legal_review',
      toStage: 'verified',
      actorIsSoleOwner: true,
      precedentTreatment: 'positively_verified_with_evidence',
      verification: {
        officialSourceUrl: 'https://highcourtchd.gov.in/sample.pdf',
        documentVerified: true,
        caseIdentityVerified: true,
        relevantParagraphsVerified: true,
        subsequentTreatmentChecked: true,
        verifiedParagraphRefs: ['Para 12', 'Para 18'],
        reviewerId: 'owner-sole-1',
        reviewedAt: '2026-12-20T00:00:00.000Z',
      },
      precedentRelationships: [
        {
          citingCaseId: 'citing-case-01',
          targetCaseId: 'sample-j-01',
          relationshipType: 'positively_verified_with_evidence',
          sourceReference: 'https://highcourtchd.gov.in/sample-citing.pdf',
          paragraphOrExcerptRef: 'Para 22',
          verificationRecordId: 'ver-rec-001',
          reviewerId: 'owner-sole-1',
          reviewedAt: '2026-12-20T00:00:00.000Z',
        },
      ],
    });
    assert.equal(valid.ok, true, `Expected valid submission, got: ${valid.errors.join('; ')}`);
    assert.equal(valid.isPositivelyVerified, true);
  });

  test('enforces unencrypted localStorage block for confidential client research notes and provides EN/PA/HI/bilingual strings', () => {
    const policy = assertJudgmentSearchStorageSafety();
    assert.equal(policy.unencryptedClientNotesAllowed, false);
    assert.equal(policy.publicUiBookmarksAllowed, true);
    assert.ok(JUDGMENT_SEARCH_DISCLAIMER.en.length > 30);

    const en = getLocalizedJudgmentSearchStrings('en');
    const pa = getLocalizedJudgmentSearchStrings('pa');
    const hi = getLocalizedJudgmentSearchStrings('hi');
    const bi = getLocalizedJudgmentSearchStrings('bilingual');
    assert.ok(en.pageTitle.includes('Judgment'));
    assert.ok(pa.pageTitle.length > 5 && pa.pageTitle !== en.pageTitle);
    assert.ok(hi.pageTitle.length > 5 && hi.pageTitle !== en.pageTitle);
    assert.ok(bi.pageTitle.includes('/') || bi.pageTitle.includes('·'));
  });
});
