import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  PUNJAB_LEGAL_UPDATES,
  queryPunjabLegalUpdates,
  evaluateLegalUpdatePublication,
  getLegalUpdatesStoragePolicy,
  formatLegalUpdateText,
} from '../../lib/punjab-legal-updates';

describe('Phase 46 — Punjab Legal News & Judgment Intelligence Centre (Unit)', () => {
  test('all seeded records are explicitly badged synthetic editorial demos and never verified or good_law', () => {
    assert.ok(PUNJAB_LEGAL_UPDATES.length >= 6);
    for (const item of PUNJAB_LEGAL_UPDATES) {
      assert.equal(item.syntheticDemoRecord, true);
      assert.match(item.syntheticBanner.en, /SYNTHETIC EDITORIAL DEMO/i);
      assert.notEqual(item.editorialStage, 'verified');
      assert.notEqual(item.precedentTreatment as string, 'good_law');
      assert.ok(item.linkedStatutoryMappingIds.length >= 1);
      assert.ok(item.linkedCaseIds.length >= 1);
    }
  });

  test('multi-facet filtering works across court, topic, editorialStage, statutoryMappingId, and search query, and rejects good_law', () => {
    const phhc = queryPunjabLegalUpdates({ court: 'phhc' });
    assert.equal(phhc.ok, true);
    assert.ok(phhc.items.length >= 2);
    assert.ok(phhc.items.every((item) => item.court === 'phhc'));

    const ndps = queryPunjabLegalUpdates({ topic: 'ndps' });
    assert.equal(ndps.ok, true);
    assert.ok(ndps.items.length >= 1);
    assert.ok(ndps.items.every((item) => item.topics.includes('ndps')));

    const byMapping = queryPunjabLegalUpdates({ statutoryMappingId: 'map-crpc-438-bnss-482' });
    assert.equal(byMapping.ok, true);
    assert.ok(byMapping.items.length >= 1);

    const byStage = queryPunjabLegalUpdates({ editorialStage: 'legal_review' });
    assert.equal(byStage.ok, true);
    assert.ok(byStage.items.length >= 1);
    assert.ok(byStage.items.every((item) => item.editorialStage === 'legal_review'));

    const bad = queryPunjabLegalUpdates({ treatment: 'good_law' });
    assert.equal(bad.ok, false);
    assert.ok(bad.errors.some((e) => e.includes('good_law')));
  });

  test('evaluateLegalUpdatePublication rejects good_law, draft->verified stage skip, non-owner verification, and URL-only verification', () => {
    const goodLawAttempt = evaluateLegalUpdatePublication({
      updateId: 'update-demo-phhc-bail-01',
      fromStage: 'legal_review',
      toStage: 'verified',
      actorIsSoleOwner: true,
      precedentTreatment: 'good_law',
      evidenceCount: 1,
      verification: {
        officialSourceUrl: 'https://highcourtchd.gov.in/',
        documentVerified: true,
        caseIdentityVerified: true,
        relevantParagraphsVerified: true,
        subsequentTreatmentChecked: true,
        verifiedParagraphRefs: ['Para 12'],
        reviewerId: 'sole-owner',
        reviewedAt: '2026-12-20T01:00:00.000Z',
      },
    });
    assert.equal(goodLawAttempt.ok, false);
    assert.ok(goodLawAttempt.errors.some((e) => e.includes('good_law')));

    const stageSkipAttempt = evaluateLegalUpdatePublication({
      updateId: 'update-demo-phhc-bail-01',
      fromStage: 'draft',
      toStage: 'verified',
      actorIsSoleOwner: true,
      precedentTreatment: 'no_negative_treatment_found',
      evidenceCount: 0,
      verification: {
        officialSourceUrl: 'https://highcourtchd.gov.in/',
        documentVerified: true,
        caseIdentityVerified: true,
        relevantParagraphsVerified: true,
        subsequentTreatmentChecked: true,
        verifiedParagraphRefs: ['Para 12'],
        reviewerId: 'sole-owner',
        reviewedAt: '2026-12-20T01:00:00.000Z',
      },
    });
    assert.equal(stageSkipAttempt.ok, false);
    assert.ok(stageSkipAttempt.errors.some((e) => e.includes('legal_review')));

    const nonOwnerAttempt = evaluateLegalUpdatePublication({
      updateId: 'update-demo-phhc-bail-01',
      fromStage: 'legal_review',
      toStage: 'verified',
      actorIsSoleOwner: false,
      precedentTreatment: 'no_negative_treatment_found',
      evidenceCount: 0,
      verification: {
        officialSourceUrl: 'https://highcourtchd.gov.in/',
        documentVerified: true,
        caseIdentityVerified: true,
        relevantParagraphsVerified: true,
        subsequentTreatmentChecked: true,
        verifiedParagraphRefs: ['Para 12'],
        reviewerId: 'contributor-01',
        reviewedAt: '2026-12-20T01:00:00.000Z',
      },
    });
    assert.equal(nonOwnerAttempt.ok, false);
    assert.ok(nonOwnerAttempt.errors.some((e) => /Sole Owner/i.test(e)));

    const urlOnlyAttempt = evaluateLegalUpdatePublication({
      updateId: 'update-demo-phhc-bail-01',
      fromStage: 'legal_review',
      toStage: 'verified',
      actorIsSoleOwner: true,
      precedentTreatment: 'no_negative_treatment_found',
      evidenceCount: 0,
      verification: {
        officialSourceUrl: 'https://highcourtchd.gov.in/',
        documentVerified: false,
        caseIdentityVerified: false,
        relevantParagraphsVerified: false,
        subsequentTreatmentChecked: false,
        verifiedParagraphRefs: [],
        reviewerId: 'sole-owner',
        reviewedAt: '2026-12-20T01:00:00.000Z',
      },
    });
    assert.equal(urlOnlyAttempt.ok, false);
    assert.ok(urlOnlyAttempt.errors.length >= 4);
  });

  test('evaluateLegalUpdatePublication accepts complete Sole-Owner 4-part verification from legal_review -> verified', () => {
    const valid = evaluateLegalUpdatePublication({
      updateId: 'update-demo-phhc-bail-01',
      fromStage: 'legal_review',
      toStage: 'verified',
      actorIsSoleOwner: true,
      precedentTreatment: 'positively_verified_with_evidence',
      evidenceCount: 1,
      verification: {
        officialSourceUrl: 'https://highcourtchd.gov.in/',
        documentVerified: true,
        caseIdentityVerified: true,
        relevantParagraphsVerified: true,
        subsequentTreatmentChecked: true,
        verifiedParagraphRefs: ['Para 14', 'Para 18'],
        reviewerId: 'sole-owner-advocate',
        reviewedAt: '2026-12-20T01:05:00.000Z',
      },
    });
    assert.equal(valid.ok, true);
    assert.equal(valid.errors.length, 0);
    assert.equal(valid.resultingStage, 'verified');
  });

  test('storage policy blocks unencrypted client notes in localStorage while allowing non-sensitive digest preferences', () => {
    const policy = getLegalUpdatesStoragePolicy();
    assert.equal(policy.unencryptedClientNotesAllowed, false);
    assert.equal(policy.nonSensitiveDigestPrefsAllowed, true);

    const blockedClientNote = evaluateLegalUpdatePublication({
      updateId: 'update-demo-phhc-bail-01',
      fromStage: 'draft',
      toStage: 'legal_review',
      actorIsSoleOwner: true,
      precedentTreatment: 'unverified',
      clientNoteForLocalStorage: true,
    });
    assert.equal(blockedClientNote.ok, false);
    assert.ok(blockedClientNote.errors.some((e) => /localStorage|client/i.test(e)));
  });

  test('supports EN, PA, HI, and bilingual (bilingual / en-pa) formatting and firestore.rules guards /legalUpdates/{updateId}', () => {
    const sample = { en: 'Anticipatory Bail Digest', pa: 'ਅਗਾਊਂ ਜ਼ਮਾਨਤ ਸੰਖੇਪ', hi: 'अग्रिम जमानत सार' };
    assert.equal(formatLegalUpdateText(sample, 'en'), 'Anticipatory Bail Digest');
    assert.equal(formatLegalUpdateText(sample, 'pa'), 'ਅਗਾਊਂ ਜ਼ਮਾਨਤ ਸੰਖੇਪ');
    assert.equal(formatLegalUpdateText(sample, 'hi'), 'अग्रिम जमानत सार');
    assert.equal(formatLegalUpdateText(sample, 'bilingual'), 'Anticipatory Bail Digest · ਅਗਾਊਂ ਜ਼ਮਾਨਤ ਸੰਖੇਪ');
    assert.equal(formatLegalUpdateText(sample, 'en-pa'), 'Anticipatory Bail Digest · ਅਗਾਊਂ ਜ਼ਮਾਨਤ ਸੰਖੇਪ');

    const rulesPath = path.resolve(process.cwd(), 'firestore.rules');
    const rules = fs.readFileSync(rulesPath, 'utf8');
    assert.match(rules, /match \/legalUpdates\/\{updateId\}/);
    assert.match(rules, /isValidLegalUpdate\(/);
    assert.match(rules, /isBootstrappedOwner\(\)/);
    assert.match(rules, /hasValidFourPartVerification\(/);
  });
});
