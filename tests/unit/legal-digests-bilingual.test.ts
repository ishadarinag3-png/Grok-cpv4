import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  DIGESTS_BILINGUAL_POLICY,
  DIGEST_CADENCES,
  LEXICON_CATEGORIES,
  BILINGUAL_LEGAL_LEXICON,
  buildPersonalisedLegalDigest,
  searchBilingualLegalLexicon,
  validateDigestPreferenceStorage,
  formatDigestBilingualText,
} from '@/lib/legal-digests-bilingual';

describe('Phase 47 & 48 — Personalised Legal Digests & Bilingual Punjabi-English Legal Assistance Hub', () => {
  it('hard-locks paidAiEnabled, paymentProcessingEnabled, unencryptedClientNotesAllowed, and filingReadyAllowed to false', () => {
    assert.equal(DIGESTS_BILINGUAL_POLICY.paidAiEnabled, false);
    assert.equal(DIGESTS_BILINGUAL_POLICY.paymentProcessingEnabled, false);
    assert.equal(DIGESTS_BILINGUAL_POLICY.unencryptedClientNotesAllowed, false);
    assert.equal(DIGESTS_BILINGUAL_POLICY.filingReadyAllowed, false);
    assert.equal(DIGESTS_BILINGUAL_POLICY.externalTranslationApiEnabled, false);
    assert.equal(DIGESTS_BILINGUAL_POLICY.offlineDeterministicLexicon, true);
    assert.deepEqual([...DIGEST_CADENCES], ['daily', 'weekly']);
    assert.ok(LEXICON_CATEGORIES.length >= 4);
  });

  it('compiles a personalised legal digest filtered by court, topic, and cadence with filingReady ALWAYS false and Phase 41 links', () => {
    const weeklyResult = buildPersonalisedLegalDigest({
      courts: ['phhc', 'sangrur-sunam-district'],
      topics: ['bail', 'bns-bnss-bsa-transition'],
      cadence: 'weekly',
      language: 'bilingual',
    });

    assert.equal(weeklyResult.ok, true);
    assert.ok(weeklyResult.digest);
    assert.equal(weeklyResult.digest.syntheticDemoRecord, true);
    assert.equal(weeklyResult.digest.syntheticDemoBadge, 'DRAFT · SYNTHETIC DEMO');
    assert.equal(weeklyResult.digest.cadence, 'weekly');
    assert.equal(weeklyResult.digest.exportReadiness.filingReady, false);
    assert.equal(weeklyResult.digest.exportReadiness.requiresAdvocateVerification, true);
    assert.ok(weeklyResult.digest.items.length >= 1);
    assert.ok(
      weeklyResult.digest.items.every((item) =>
        ['phhc', 'sangrur-sunam-district'].includes(item.court)
      )
    );
    assert.ok(weeklyResult.digest.linkedStatutoryMappings.length >= 1);
    assert.ok(weeklyResult.digest.printableDigestText.includes('NOT READY FOR COURT FILING'));

    const dailyResult = buildPersonalisedLegalDigest({
      courts: ['phhc', 'supreme-court', 'sangrur-sunam-district'],
      topics: ['bail', 'quashing', 'ndps', 'electronic-evidence', 'bns-bnss-bsa-transition'],
      cadence: 'daily',
      language: 'pa',
    });
    assert.equal(dailyResult.ok, true);
    assert.ok(dailyResult.digest);
    assert.equal(dailyResult.digest.cadence, 'daily');
    assert.ok(dailyResult.digest.items.length <= 3);
    assert.equal(dailyResult.digest.exportReadiness.filingReady, false);
  });

  it('blocks confidential client notes from unencrypted localStorage in digest preferences via canPersistToUnencryptedLocalStorage', () => {
    const allowedPrefs = validateDigestPreferenceStorage({
      recordType: 'ui_preference',
      containsConfidentialClientData: false,
      isEncrypted: false,
    });
    assert.equal(allowedPrefs.allowed, true);

    const blockedNotes = validateDigestPreferenceStorage({
      recordType: 'client_note',
      containsConfidentialClientData: true,
      isEncrypted: false,
    });
    assert.equal(blockedNotes.allowed, false);

    const rejectedDigest = buildPersonalisedLegalDigest({
      courts: ['phhc'],
      topics: ['bail'],
      cadence: 'daily',
      language: 'en',
      containsConfidentialClientData: true,
      isEncrypted: false,
    });
    assert.equal(rejectedDigest.ok, false);
    assert.equal(rejectedDigest.storageDecision.allowed, false);
  });

  it('searches the deterministic bilingual Punjabi-English-Hindi courtroom lexicon across Gurmukhi, Romanized Punjabi, English, and Hindi', () => {
    assert.ok(BILINGUAL_LEGAL_LEXICON.length >= 10);

    const gurmukhiHits = searchBilingualLegalLexicon('ਅਗਾਊਂ ਜ਼ਮਾਨਤ');
    assert.ok(gurmukhiHits.length >= 1);
    assert.equal(gurmukhiHits[0].id, 'lex-anticipatory-bail');
    assert.equal(gurmukhiHits[0].editorialStage, 'draft');
    assert.equal(gurmukhiHits[0].verificationStatus, 'unverified');
    assert.ok(gurmukhiHits[0].linkedStatutoryMappings.some((m) => m.id === 'map-crpc-438-bnss-482'));

    const romanHits = searchBilingualLegalLexicon('Jirah');
    assert.ok(romanHits.some((e) => e.id === 'lex-cross-examination'));

    const bsaHits = searchBilingualLegalLexicon('BSA 63', 'evidence-trial');
    assert.ok(bsaHits.some((e) => e.id === 'lex-electronic-certificate'));

    const quashingHits = searchBilingualLegalLexicon('ਰੱਦ ਕਰਨਾ', 'high-court-remedies');
    assert.ok(quashingHits.some((e) => e.id === 'lex-quashing'));
  });

  it('formats EN, PA, HI, and bilingual (en-pa) localized text cleanly', () => {
    const sample = { en: 'Anticipatory Bail', pa: 'ਅਗਾਊਂ ਜ਼ਮਾਨਤ', hi: 'अग्रिम जमानत' };
    assert.equal(formatDigestBilingualText(sample, 'en'), 'Anticipatory Bail');
    assert.equal(formatDigestBilingualText(sample, 'pa'), 'ਅਗਾਊਂ ਜ਼ਮਾਨਤ');
    assert.equal(formatDigestBilingualText(sample, 'hi'), 'अग्रिम जमानत');
    assert.equal(formatDigestBilingualText(sample, 'bilingual'), 'Anticipatory Bail · ਅਗਾਊਂ ਜ਼ਮਾਨਤ');
    assert.equal(formatDigestBilingualText(sample, 'en-pa'), 'Anticipatory Bail · ਅਗਾਊਂ ਜ਼ਮਾਨਤ');
  });
});
