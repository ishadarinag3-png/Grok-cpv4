import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  BULLETIN_JURISDICTIONS,
  PUNJAB_PRACTICE_BULLETINS,
  compilePracticeBulletinBrief,
  evaluateBulletinStageTransition,
  getPracticeBulletinStoragePolicy,
  queryPunjabPracticeBulletins,
} from '../../lib/punjab-practice-bulletin';
import {
  EDITORIAL_STAGES,
  STATUTORY_CORRESPONDENCE_CATEGORIES,
  validatePrecedentTreatment,
  validateStatutoryCorrespondence,
} from '../../lib/legal-verification';

describe('Phase 49 — Owner-Only Editorial Workflow & Punjab Practice Bulletin', () => {
  it('seeds synthetic Punjab Practice Bulletin issues with strict legal-verification and bilingual invariants', () => {
    assert.ok(PUNJAB_PRACTICE_BULLETINS.length >= 3);
    const seenIds = new Set<string>();

    for (const bulletin of PUNJAB_PRACTICE_BULLETINS) {
      assert.equal(seenIds.has(bulletin.id), false, `Duplicate bulletin id: ${bulletin.id}`);
      seenIds.add(bulletin.id);
      assert.equal(bulletin.syntheticDemoRecord, true);
      assert.equal(bulletin.filingReady, false);
      assert.equal(bulletin.paidAiEnabled, false);
      assert.equal(bulletin.notLegalAdvice, true);
      assert.ok((EDITORIAL_STAGES as readonly string[]).includes(bulletin.editorialStage));
      assert.ok((BULLETIN_JURISDICTIONS as readonly string[]).includes(bulletin.jurisdiction));
      assert.notEqual(bulletin.precedentTreatment, 'good_law');
      assert.match(bulletin.title.pa, /\p{Script=Gurmukhi}/u);
      assert.ok(bulletin.title.en.length > 5);
      assert.ok(bulletin.title.hi.length > 5);
      assert.ok(bulletin.entries.length >= 2);

      const treatmentCheck = validatePrecedentTreatment({
        status: bulletin.precedentTreatment,
        evidenceCount: bulletin.evidenceCount,
        verification: bulletin.verification,
      });
      assert.equal(treatmentCheck.ok, true, `Treatment invalid on ${bulletin.id}: ${treatmentCheck.errors.join('; ')}`);

      for (const entry of bulletin.entries) {
        const corrCheck = validateStatutoryCorrespondence(entry.statutoryCorrespondence);
        assert.equal(corrCheck.ok, true);
        assert.ok((STATUTORY_CORRESPONDENCE_CATEGORIES as readonly string[]).includes(entry.statutoryCorrespondence));
        assert.match(entry.heading.pa, /\p{Script=Gurmukhi}/u);
      }
    }
  });

  it('filters bulletins by jurisdiction, editorial stage, and bilingual query while rejecting good_law', () => {
    const all = queryPunjabPracticeBulletins({});
    assert.equal(all.ok, true);
    assert.equal(all.items.length, PUNJAB_PRACTICE_BULLETINS.length);

    const sangrur = queryPunjabPracticeBulletins({ jurisdiction: 'sangrur-sunam-district' });
    assert.equal(sangrur.ok, true);
    assert.ok(sangrur.items.length >= 1);
    assert.ok(sangrur.items.every((b) => b.jurisdiction === 'sangrur-sunam-district'));

    const draftOnly = queryPunjabPracticeBulletins({ editorialStage: 'draft' });
    assert.equal(draftOnly.ok, true);
    assert.ok(draftOnly.items.length >= 1);
    assert.ok(draftOnly.items.every((b) => b.editorialStage === 'draft'));

    const paSearch = queryPunjabPracticeBulletins({ q: 'ਜ਼ਮਾਨਤ' });
    assert.equal(paSearch.ok, true);
    assert.ok(paSearch.items.length >= 1);

    const badTreatment = queryPunjabPracticeBulletins({ treatment: 'good_law' });
    assert.equal(badTreatment.ok, false);
    assert.ok(badTreatment.errors.some((e) => e.toLowerCase().includes('good_law')));
  });

  it('enforces the 3-stage Sole-Owner editorial workflow (Draft -> Legal Review -> Verified)', () => {
    const draftBulletin = PUNJAB_PRACTICE_BULLETINS.find((b) => b.editorialStage === 'draft');
    assert.ok(draftBulletin);

    // 1. Draft -> Legal Review allowed for owner
    const toReview = evaluateBulletinStageTransition({
      bulletinId: draftBulletin.id,
      targetStage: 'legal_review',
      actorIsSoleOwner: true,
      precedentTreatment: 'no_negative_treatment_found',
      evidenceCount: 0,
      verification: draftBulletin.verification,
    });
    assert.equal(toReview.ok, true);
    assert.equal(toReview.resultingStage, 'legal_review');

    // 2. Draft -> Verified blocked (must pass through legal_review)
    const skipStage = evaluateBulletinStageTransition({
      bulletinId: draftBulletin.id,
      targetStage: 'verified',
      actorIsSoleOwner: true,
      precedentTreatment: 'no_negative_treatment_found',
      evidenceCount: 0,
      verification: {
        officialSourceUrl: 'https://highcourtchd.gov.in/',
        documentVerified: true,
        caseIdentityVerified: true,
        relevantParagraphsVerified: true,
        verifiedParagraphRefs: ['para 12'],
        subsequentTreatmentChecked: true,
        reviewerId: 'owner-shergill',
        reviewedAt: '2026-12-20T00:00:00.000Z',
      },
    });
    assert.equal(skipStage.ok, false);
    assert.ok(skipStage.errors.some((e) => e.includes('legal_review')));

    // 3. Non-owner cannot transition to verified
    const reviewBulletin = PUNJAB_PRACTICE_BULLETINS.find((b) => b.editorialStage === 'legal_review');
    assert.ok(reviewBulletin);
    const nonOwner = evaluateBulletinStageTransition({
      bulletinId: reviewBulletin.id,
      targetStage: 'verified',
      actorIsSoleOwner: false,
      precedentTreatment: 'no_negative_treatment_found',
      evidenceCount: 0,
      verification: {
        officialSourceUrl: 'https://highcourtchd.gov.in/',
        documentVerified: true,
        caseIdentityVerified: true,
        relevantParagraphsVerified: true,
        verifiedParagraphRefs: ['para 8'],
        subsequentTreatmentChecked: true,
        reviewerId: 'someone-else',
        reviewedAt: '2026-12-20T00:00:00.000Z',
      },
    });
    assert.equal(nonOwner.ok, false);
    assert.ok(nonOwner.errors.some((e) => e.includes('Sole Owner')));

    // 4. Official URL alone cannot satisfy 4-part verification
    const urlOnly = evaluateBulletinStageTransition({
      bulletinId: reviewBulletin.id,
      targetStage: 'verified',
      actorIsSoleOwner: true,
      precedentTreatment: 'no_negative_treatment_found',
      evidenceCount: 0,
      verification: {
        officialSourceUrl: 'https://highcourtchd.gov.in/',
        documentVerified: false,
        caseIdentityVerified: false,
        relevantParagraphsVerified: false,
        verifiedParagraphRefs: [],
        subsequentTreatmentChecked: false,
        reviewerId: 'owner-shergill',
        reviewedAt: '2026-12-20T00:00:00.000Z',
      },
    });
    assert.equal(urlOnly.ok, false);
    assert.ok(urlOnly.errors.length >= 3);

    // 5. good_law is always rejected
    const goodLaw = evaluateBulletinStageTransition({
      bulletinId: reviewBulletin.id,
      targetStage: 'verified',
      actorIsSoleOwner: true,
      precedentTreatment: 'good_law',
      evidenceCount: 2,
      verification: {
        officialSourceUrl: 'https://highcourtchd.gov.in/',
        documentVerified: true,
        caseIdentityVerified: true,
        relevantParagraphsVerified: true,
        verifiedParagraphRefs: ['para 8'],
        subsequentTreatmentChecked: true,
        reviewerId: 'owner-shergill',
        reviewedAt: '2026-12-20T00:00:00.000Z',
      },
    });
    assert.equal(goodLaw.ok, false);
    assert.ok(goodLaw.errors.some((e) => e.includes('good_law')));

    // 6. Sole Owner with complete 4-part verification and valid treatment passes legal_review -> verified
    const validVerified = evaluateBulletinStageTransition({
      bulletinId: reviewBulletin.id,
      targetStage: 'verified',
      actorIsSoleOwner: true,
      precedentTreatment: 'no_negative_treatment_found',
      evidenceCount: 0,
      verification: {
        officialSourceUrl: 'https://highcourtchd.gov.in/',
        documentVerified: true,
        caseIdentityVerified: true,
        relevantParagraphsVerified: true,
        verifiedParagraphRefs: ['para 8', 'para 14'],
        subsequentTreatmentChecked: true,
        reviewerId: 'owner-shergill',
        reviewedAt: '2026-12-20T00:00:00.000Z',
      },
    });
    assert.equal(validVerified.ok, true);
    assert.equal(validVerified.resultingStage, 'verified');
  });

  it('compiles printable study bulletin briefs with filingReady: false and mandatory advocate checklist', () => {
    const first = PUNJAB_PRACTICE_BULLETINS[0];
    const compiled = compilePracticeBulletinBrief(first.id, 'bilingual');
    assert.equal(compiled.ok, true);
    assert.ok(compiled.brief);
    assert.equal(compiled.brief.filingReady, false);
    assert.equal(compiled.brief.paidAiEnabled, false);
    assert.equal(compiled.brief.readiness.filingReady, false);
    assert.equal(compiled.brief.readiness.requiresAdvocateVerification, true);
    assert.ok(compiled.brief.readiness.mandatoryChecklist.length >= 3);
    assert.ok(compiled.brief.markdownPreview.includes('NOT READY FOR COURT FILING'));
    assert.match(compiled.brief.markdownPreview, /\p{Script=Gurmukhi}/u);

    const missing = compilePracticeBulletinBrief('non-existent-bulletin', 'en');
    assert.equal(missing.ok, false);
  });

  it('blocks unencrypted client notes in localStorage and locks /practiceBulletins in firestore.rules', () => {
    const storagePolicy = getPracticeBulletinStoragePolicy();
    assert.equal(storagePolicy.clientNoteLocalStorageAllowed, false);
    assert.equal(storagePolicy.caseFileNoteLocalStorageAllowed, false);
    assert.equal(storagePolicy.uiPreferenceLocalStorageAllowed, true);

    const rulesPath = path.join(process.cwd(), 'firestore.rules');
    const rules = fs.readFileSync(rulesPath, 'utf8');
    assert.ok(rules.includes('match /practiceBulletins/{bulletinId}'));
    assert.ok(rules.includes('isValidPracticeBulletin'));
    assert.ok(rules.includes('data.filingReady == false'));
  });
});
