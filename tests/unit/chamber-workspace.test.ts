import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  COMMERCIAL_SAFETY_POLICY,
  DEFAULT_COMMERCIAL_TIERS,
  SEEDED_CHAMBER_MEMBERS,
  SEEDED_CHAMBER_TASKS,
  SEEDED_RESEARCH_FOLDERS,
  compilePrintableResearchBrief,
  createChamberDelegationTask,
  createResearchFolder,
  formatChamberText,
  validateCommercialTierConfig,
  validateFolderStoragePolicy,
} from '@/lib/chamber-workspace';

describe('Phase 45, 61 & 64 — Research Folders, Chamber Management & Configurable Tiers', () => {
  it('enforces hard-disabled commercial, paid AI, real client data, and BCI Rule 36 invariants', () => {
    assert.equal(COMMERCIAL_SAFETY_POLICY.paymentProcessingEnabled, false);
    assert.equal(COMMERCIAL_SAFETY_POLICY.paidAiEnabled, false);
    assert.equal(COMMERCIAL_SAFETY_POLICY.realClientDataProcessingEnabled, false);
    assert.equal(COMMERCIAL_SAFETY_POLICY.paidClientReferralsAllowed, false);
    assert.equal(COMMERCIAL_SAFETY_POLICY.advocateAdvertisingAllowed, false);
    assert.equal(COMMERCIAL_SAFETY_POLICY.unencryptedClientNotesAllowed, false);
    assert.equal(COMMERCIAL_SAFETY_POLICY.filingReadyExportsAllowed, false);
    assert.equal(COMMERCIAL_SAFETY_POLICY.demoBadge, 'DEMO — PAYMENTS DISABLED');
  });

  it('seeds research folders linked to Phase 41 statutes and Phase 42/43 judgments and enforces non-filing-ready briefs', () => {
    assert.ok(SEEDED_RESEARCH_FOLDERS.length >= 2);
    const firstFolder = SEEDED_RESEARCH_FOLDERS[0];
    assert.equal(firstFolder.syntheticPracticeRecord, true);
    assert.ok(firstFolder.bookmarks.some((b) => b.kind === 'statute'));
    assert.ok(firstFolder.bookmarks.some((b) => b.kind === 'judgment'));

    const brief = compilePrintableResearchBrief(firstFolder, {
      language: 'bilingual',
      customPracticeNote: 'Check BNSS 482 transitional applicability.',
    });
    assert.equal(brief.filingReady, false);
    assert.equal(brief.requiresAdvocateVerification, true);
    assert.ok(brief.readiness.excludedUnverifiedIds.length >= 1);
    assert.ok(brief.printableText.includes('NOT FILING-READY'));
  });

  it('blocks confidential client notes from unencrypted localStorage while allowing non-sensitive folder IDs and public bookmarks', () => {
    const blockedNote = validateFolderStoragePolicy({
      recordType: 'client_note',
      containsConfidentialClientData: true,
      isEncrypted: false,
    });
    assert.equal(blockedNote.allowed, false);

    const allowedFolder = validateFolderStoragePolicy({
      recordType: 'folder_id',
      containsConfidentialClientData: false,
      isEncrypted: false,
    });
    assert.equal(allowedFolder.allowed, true);

    const rejectedCreate = createResearchFolder({
      nameEn: 'Client X confidential confession',
      containsConfidentialClientData: true,
    });
    assert.equal(rejectedCreate.ok, false);

    const okCreate = createResearchFolder({
      nameEn: 'BNSS Bail Practice Notes (Public)',
      courtFocusEn: 'Sangrur Sessions Court',
      containsConfidentialClientData: false,
    });
    assert.equal(okCreate.ok, true);
    if (okCreate.ok) {
      assert.equal(okCreate.folder.syntheticPracticeRecord, true);
    }
  });

  it('seeds synthetic Punjab chamber roles & tasks and creates validated synthetic delegation tasks', () => {
    assert.equal(SEEDED_CHAMBER_MEMBERS.length, 3);
    assert.ok(SEEDED_CHAMBER_MEMBERS.every((m) => m.syntheticPracticeRecord === true));
    assert.ok(SEEDED_CHAMBER_TASKS.length >= 3);
    assert.ok(SEEDED_CHAMBER_TASKS.every((t) => t.syntheticPracticeRecord === true));

    const created = createChamberDelegationTask({
      titleEn: 'Verify BSA 63 certificate checklist for mock hearing',
      assignedMemberId: SEEDED_CHAMBER_MEMBERS[1].id,
      courtVenueEn: 'Sangrur Sessions Court (Demo)',
      priority: 'high',
      dueLabel: 'Next Mock Hearing',
    });
    assert.equal(created.ok, true);
    if (created.ok) {
      assert.equal(created.task.syntheticPracticeRecord, true);
      assert.equal(created.task.status, 'pending');
    }
  });

  it('exposes 5 owner-configurable tiers and rejects enabling payments, paid AI, referrals, or advocate ads', () => {
    assert.equal(DEFAULT_COMMERCIAL_TIERS.length, 5);
    const tierIds = DEFAULT_COMMERCIAL_TIERS.map((t) => t.id);
    assert.deepEqual(tierIds, ['free', 'student', 'advocate', 'chamber', 'institutional']);

    const validPreview = validateCommercialTierConfig({
      id: 'advocate',
      monthlyPriceInr: 499,
      draftingTemplatesQuota: 40,
      courseBundlesIncluded: 11,
      mockAiCreditsPerMonth: 250,
      institutionalAdminSeats: 1,
      paymentProcessingEnabled: false,
      paidAiEnabled: false,
      realClientDataProcessingEnabled: false,
      paidClientReferralsAllowed: false,
      advocateAdvertisingAllowed: false,
    });
    assert.equal(validPreview.ok, true);

    const badPayments = validateCommercialTierConfig({
      id: 'advocate',
      monthlyPriceInr: 499,
      paymentProcessingEnabled: true,
    });
    assert.equal(badPayments.ok, false);

    const badPaidAi = validateCommercialTierConfig({
      id: 'chamber',
      monthlyPriceInr: 1499,
      paidAiEnabled: true,
    });
    assert.equal(badPaidAi.ok, false);

    const badBciReferrals = validateCommercialTierConfig({
      id: 'chamber',
      monthlyPriceInr: 1499,
      paidClientReferralsAllowed: true,
    });
    assert.equal(badBciReferrals.ok, false);

    const badBciAds = validateCommercialTierConfig({
      id: 'institutional',
      monthlyPriceInr: 4999,
      advocateAdvertisingAllowed: true,
    });
    assert.equal(badBciAds.ok, false);
  });

  it('supports EN, PA, HI, and bilingual text formatting and enforces /chamberConfig/{configId} in firestore.rules', () => {
    const sample = { en: 'Chamber Workspace', pa: 'ਚੈਂਬਰ ਵਰਕਸਪੇਸ', hi: 'चैंबर कार्यक्षेत्र' };
    assert.equal(formatChamberText(sample, 'en'), 'Chamber Workspace');
    assert.equal(formatChamberText(sample, 'pa'), 'ਚੈਂਬਰ ਵਰਕਸਪੇਸ');
    assert.equal(formatChamberText(sample, 'hi'), 'चैंबर कार्यक्षेत्र');
    assert.equal(formatChamberText(sample, 'bilingual'), 'Chamber Workspace · ਚੈਂਬਰ ਵਰਕਸਪੇਸ');

    const rulesPath = path.join(process.cwd(), 'firestore.rules');
    const rules = fs.readFileSync(rulesPath, 'utf8');
    assert.ok(rules.includes('match /chamberConfig/{configId}'));
    assert.ok(rules.includes('paymentProcessingEnabled == false'));
    assert.ok(rules.includes('paidClientReferralsAllowed == false'));
    assert.ok(rules.includes('advocateAdvertisingAllowed == false'));
  });
});
