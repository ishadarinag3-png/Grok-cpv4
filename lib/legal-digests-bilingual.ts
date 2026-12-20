import {
  canPersistToUnencryptedLocalStorage,
  evaluateBriefExportReadiness,
  type BriefCandidateItem,
  type BriefExportReadiness,
  type EditorialStage,
  type FourPartVerificationRecord,
  type OfflineStorageRecordType,
  type PrecedentTreatmentStatus,
} from '@/lib/legal-verification';
import {
  COURT_LABELS,
  LEGAL_UPDATE_COURTS,
  LEGAL_UPDATE_TOPICS,
  PUNJAB_LEGAL_UPDATES,
  TOPIC_LABELS,
  type LegalUpdateCourt,
  type LegalUpdateTopic,
  type LocalizedText,
  type PunjabLegalUpdateItem,
} from '@/lib/punjab-legal-updates';
import {
  STATUTORY_MAPPINGS,
  type StatutoryMappingRecord,
} from '@/lib/statutory-comparison';
import { PUNJABI_CRIMINAL_GLOSSARY } from '@/lib/fir-evidence-analysis';
import type { LanguageMode } from '@/lib/legal-data';

/**
 * Phase 47 & 48 — Personalised Legal Digests & Bilingual Punjabi-English Legal Assistance Hub
 * - Deterministic local digest compiler over Phase 46 synthetic updates + Phase 41 statutory mappings.
 * - Deterministic offline-safe Punjabi (Gurmukhi) <-> English <-> Hindi criminal-courtroom lexicon.
 * - Hard-locks paid AI, payments, external translation APIs, unencrypted client notes, and filingReady.
 */

export const DIGESTS_BILINGUAL_POLICY = Object.freeze({
  paidAiEnabled: false as const,
  paymentProcessingEnabled: false as const,
  unencryptedClientNotesAllowed: false as const,
  filingReadyAllowed: false as const,
  externalTranslationApiEnabled: false as const,
  offlineDeterministicLexicon: true as const,
});

export const DIGEST_CADENCES = ['daily', 'weekly'] as const;
export type DigestCadence = (typeof DIGEST_CADENCES)[number];

export const LEXICON_CATEGORIES = [
  'fir-investigation',
  'bail-remand',
  'evidence-trial',
  'high-court-remedies',
  'courtroom-phrases',
] as const;
export type LexiconCategory = (typeof LEXICON_CATEGORIES)[number];

export type DigestLanguageMode = LanguageMode | 'en-pa';

export interface BilingualLexiconEntry {
  id: string;
  category: LexiconCategory;
  syntheticDemoRecord: true;
  editorialStage: EditorialStage;
  verificationStatus: PrecedentTreatmentStatus;
  term: LocalizedText;
  punjabiGurmukhi: string;
  transliteration: string;
  hindiDevanagari: string;
  meaning: LocalizedText;
  courtroomUsageNote: LocalizedText;
  linkedStatutoryMappingIds: string[];
}

export interface BilingualLexiconSearchResult extends BilingualLexiconEntry {
  linkedStatutoryMappings: StatutoryMappingRecord[];
}

export interface PersonalisedDigestPreferences {
  courts?: LegalUpdateCourt[];
  topics?: LegalUpdateTopic[];
  cadence?: DigestCadence;
  language?: DigestLanguageMode;
  recordType?: OfflineStorageRecordType;
  containsConfidentialClientData?: boolean;
  isEncrypted?: boolean;
  clientNotes?: string;
}

export interface PersonalisedLegalDigest {
  id: string;
  syntheticDemoRecord: true;
  syntheticDemoBadge: 'DRAFT · SYNTHETIC DEMO';
  cadence: DigestCadence;
  cadenceLabel: string;
  language: DigestLanguageMode;
  selectedCourts: LegalUpdateCourt[];
  selectedTopics: LegalUpdateTopic[];
  title: string;
  summary: string;
  items: PunjabLegalUpdateItem[];
  linkedStatutoryMappings: StatutoryMappingRecord[];
  exportReadiness: BriefExportReadiness;
  storageDecision: { allowed: boolean; reason: string };
  printableDigestText: string;
}

export interface PersonalisedLegalDigestResult {
  ok: boolean;
  error?: string;
  policy: typeof DIGESTS_BILINGUAL_POLICY;
  storageDecision: { allowed: boolean; reason: string };
  digest?: PersonalisedLegalDigest;
}

export const CADENCE_LABELS: Record<DigestCadence, LocalizedText> = {
  daily: {
    en: 'Daily Briefing (Top Priority Window)',
    pa: 'ਰੋਜ਼ਾਨਾ ਬ੍ਰੀਫਿੰਗ (ਪ੍ਰਮੁੱਖ ਸੂਚੀਆਂ)',
    hi: 'दैनिक ब्रीफिंग (प्रमुख प्राथमिकता)',
  },
  weekly: {
    en: 'Weekly Practice Digest (Full Window)',
    pa: 'ਹਫ਼ਤਾਵਾਰੀ ਅਭਿਆਸ ਡਾਇਜੈਸਟ (ਪੂਰਾ ਸੰਗ੍ਰਹਿ)',
    hi: 'साप्ताहिक अभ्यास डाइजेस्ट (पूर्ण संकलन)',
  },
};

export const LEXICON_CATEGORY_LABELS: Record<LexiconCategory, LocalizedText> = {
  'fir-investigation': {
    en: 'FIR & Investigation',
    pa: 'ਐਫ.ਆਈ.ਆਰ. ਅਤੇ ਤਫ਼ਤੀਸ਼',
    hi: 'एफ.आई.आर. एवं जांच',
  },
  'bail-remand': {
    en: 'Bail & Remand',
    pa: 'ਜ਼ਮਾਨਤ ਅਤੇ ਰਿਮਾਂਡ',
    hi: 'जमानत एवं रिमांड',
  },
  'evidence-trial': {
    en: 'Evidence & Trial',
    pa: 'ਸਬੂਤ ਅਤੇ ਮੁਕੱਦਮਾ',
    hi: 'साक्ष्य एवं विचारण',
  },
  'high-court-remedies': {
    en: 'High Court Remedies',
    pa: 'ਹਾਈ ਕੋਰਟ ਉਪਚਾਰ',
    hi: 'उच्च न्यायालय उपचार',
  },
  'courtroom-phrases': {
    en: 'Courtroom Phrases',
    pa: 'ਅਦਾਲਤੀ ਵਾਕੰਸ਼',
    hi: 'न्यायालयीन वाक्यांश',
  },
};

export const DIGESTS_DISCLAIMER: LocalizedText = {
  en: 'DRAFT · SYNTHETIC DEMO — Compiled deterministically from Phase 46 synthetic updates and Phase 41 statutory mappings. Zero external paid AI. Never filing-ready; advocate must verify official orders and bare acts.',
  pa: 'ਡਰਾਫ਼ਟ · ਨਕਲੀ ਡੈਮੋ — ਫੇਜ਼ 46 ਨਕਲੀ ਅੱਪਡੇਟਾਂ ਅਤੇ ਫੇਜ਼ 41 ਕਾਨੂੰਨੀ ਮੈਪਿੰਗਾਂ ਤੋਂ ਸਥਾਨਕ ਤੌਰ ’ਤੇ ਤਿਆਰ। ਕੋਈ ਬਾਹਰੀ ਪੇਡ AI ਨਹੀਂ। ਅਦਾਲਤੀ ਫਾਈਲਿੰਗ ਲਈ ਤਿਆਰ ਨਹੀਂ; ਵਕੀਲ ਅਧਿਕਾਰਤ ਹੁਕਮਾਂ ਦੀ ਜਾਂਚ ਕਰਨ।',
  hi: 'ड्राफ्ट · सिंथेटिक डेमो — फेज 46 सिंथेटिक अपडेट और फेज 41 वैधानिक मैपिंग से स्थानीय रूप से संकलित। कोई बाहरी पेड AI नहीं। कोर्ट फाइलिंग हेतु तैयार नहीं; अधिवक्ता आधिकारिक आदेशों की जांच करें।',
};

export const RELATED_FIR_GLOSSARY_COUNT = PUNJABI_CRIMINAL_GLOSSARY.length;

export function formatDigestBilingualText(
  field: LocalizedText,
  language: DigestLanguageMode
): string {
  if (language === 'pa') return field.pa;
  if (language === 'hi') return field.hi;
  if (language === 'bilingual' || language === 'en-pa') {
    return `${field.en} · ${field.pa}`;
  }
  return field.en;
}

export function validateDigestPreferenceStorage(input: {
  recordType?: OfflineStorageRecordType;
  containsConfidentialClientData?: boolean;
  isEncrypted?: boolean;
  clientNotes?: string;
}): { allowed: boolean; reason: string } {
  const hasNotes = typeof input.clientNotes === 'string' && input.clientNotes.trim().length > 0;
  return canPersistToUnencryptedLocalStorage({
    recordType: hasNotes ? 'client_note' : (input.recordType ?? 'ui_preference'),
    containsConfidentialClientData: Boolean(input.containsConfidentialClientData || hasNotes),
    isEncrypted: Boolean(input.isEncrypted),
  });
}

export const BILINGUAL_LEGAL_LEXICON: readonly BilingualLexiconEntry[] = [
  {
    id: 'lex-fir-rapat',
    category: 'fir-investigation',
    syntheticDemoRecord: true,
    editorialStage: 'draft',
    verificationStatus: 'unverified',
    term: {
      en: 'FIR / Rapat (Daily Diary Report)',
      pa: 'ਐਫ.ਆਈ.ਆਰ. / ਰਪਟ (ਰੋਜ਼ਨਾਮਚਾ)',
      hi: 'एफ.आई.आर. / रपट (रोजनामचा)',
    },
    punjabiGurmukhi: 'ਐਫ.ਆਈ.ਆਰ. / ਰਪਟ / ਰੋਜ਼ਨਾਮਚਾ',
    transliteration: 'FIR / Rapat / Roznamcha',
    hindiDevanagari: 'एफ.आई.आर. / रपट / रोजनामचा',
    meaning: {
      en: 'First Information Report for cognizable offences alongside the Police Station Daily Diary (DDR/Rapat) recording departure, arrival, and initial steps.',
      pa: 'ਸੰਗੀਨ ਜੁਰਮ ਦੀ ਪਹਿਲੀ ਸੂਚਨਾ ਰਿਪੋਰਟ (FIR) ਅਤੇ ਥਾਣੇ ਦੇ ਰੋਜ਼ਨਾਮਚੇ (ਰਪਟ) ਵਿੱਚ ਦਰਜ ਰਵਾਨਗੀ, ਆਮਦ ਤੇ ਮੁੱਢਲੀ ਕਾਰਵਾਈ।',
      hi: 'संज्ञेय अपराध की प्रथम सूचना रिपोर्ट (FIR) तथा थाने के रोजनामचा (रपट) में दर्ज रवानगी, आमद व प्रारंभिक कार्यवाही।',
    },
    courtroomUsageNote: {
      en: 'In Sangrur & Sunam trial courts, cross-check DDR/Rapat timestamps against FIR registration time under CrPC s. 154 / BNSS s. 173 to test unexplained delay.',
      pa: 'ਸੰਗਰੂਰ ਅਤੇ ਸੁਨਾਮ ਦੀਆਂ ਅਦਾਲਤਾਂ ਵਿੱਚ ਦੇਰੀ ਦੀ ਜਾਂਚ ਲਈ ਰਪਟ ਦੇ ਸਮੇਂ ਦਾ FIR (CrPC 154 / BNSS 173) ਨਾਲ ਮਿਲਾਨ ਕਰੋ।',
      hi: 'संगरूर व सुनाम की अदालतों में देरी की जांच हेतु रपट के समय का FIR (CrPC 154 / BNSS 173) से मिलान करें।',
    },
    linkedStatutoryMappingIds: ['map-crpc-154-bnss-173'],
  },
  {
    id: 'lex-challan',
    category: 'fir-investigation',
    syntheticDemoRecord: true,
    editorialStage: 'draft',
    verificationStatus: 'unverified',
    term: {
      en: 'Challan (Final Police Report)',
      pa: 'ਚਲਾਨ (ਅੰਤਿਮ ਪੁਲਿਸ ਰਿਪੋਰਟ)',
      hi: 'चालान (अंतिम पुलिस रिपोर्ट)',
    },
    punjabiGurmukhi: 'ਚਲਾਨ / ਅੰਤਿਮ ਰਿਪੋਰਟ',
    transliteration: 'Challan / Antim Police Report',
    hindiDevanagari: 'चालान / अंतिम पुलिस रिपोर्ट',
    meaning: {
      en: 'Final investigation report submitted before the Magistrate listing offences, accused, witness statements, and relied-upon documents.',
      pa: 'ਤਫ਼ਤੀਸ਼ ਮੁਕੰਮਲ ਹੋਣ ਉਪਰੰਤ ਮੈਜਿਸਟ੍ਰੇਟ ਅੱਗੇ ਪੇਸ਼ ਕੀਤੀ ਅੰਤਿਮ ਪੁਲਿਸ ਰਿਪੋਰਟ, ਜਿਸ ਵਿੱਚ ਗਵਾਹਾਂ ਅਤੇ ਦਸਤਾਵੇਜ਼ਾਂ ਦੀ ਸੂਚੀ ਹੁੰਦੀ ਹੈ।',
      hi: 'जांच पूर्ण होने पर मजिस्ट्रेट के समक्ष प्रस्तुत अंतिम पुलिस रिपोर्ट, जिसमें गवाहों व दस्तावेजों की सूची रहती है।',
    },
    courtroomUsageNote: {
      en: 'Verify statutory filing timelines (60/90 days for default bail) and confirm whether supplementary challan documents were supplied to the accused.',
      pa: 'ਡਿਫ਼ਾਲਟ ਜ਼ਮਾਨਤ ਲਈ 60/90 ਦਿਨਾਂ ਦੀ ਮਿਆਦ ਅਤੇ ਦੋਸ਼ੀ ਨੂੰ ਚਲਾਨ ਦੀਆਂ ਨਕਲਾਂ ਮਿਲਣ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ।',
      hi: 'डिफ़ॉल्ट जमानत हेतु 60/90 दिन की अवधि व अभियुक्त को चालान की प्रतियां मिलने की पुष्टि करें।',
    },
    linkedStatutoryMappingIds: ['map-crpc-154-bnss-173'],
  },
  {
    id: 'lex-anticipatory-bail',
    category: 'bail-remand',
    syntheticDemoRecord: true,
    editorialStage: 'draft',
    verificationStatus: 'unverified',
    term: {
      en: 'Anticipatory Bail (Pre-Arrest Bail)',
      pa: 'ਅਗਾਊਂ ਜ਼ਮਾਨਤ',
      hi: 'अग्रिम जमानत',
    },
    punjabiGurmukhi: 'ਅਗਾਊਂ ਜ਼ਮਾਨਤ',
    transliteration: 'Agau Zamanat / Anticipatory Bail',
    hindiDevanagari: 'अग्रिम जमानत',
    meaning: {
      en: 'Direction for release on bail in the event of arrest, sought before the Sessions Court (Sangrur) or Punjab & Haryana High Court under CrPC s. 438 / BNSS s. 482.',
      pa: 'ਗ੍ਰਿਫ਼ਤਾਰੀ ਦੀ ਸੂਰਤ ਵਿੱਚ ਜ਼ਮਾਨਤ ’ਤੇ ਰਿਹਾਈ ਦਾ ਹੁਕਮ, ਜੋ ਸੈਸ਼ਨ ਕੋਰਟ (ਸੰਗਰੂਰ) ਜਾਂ ਪੰਜਾਬ ਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ ਵਿੱਚ CrPC 438 / BNSS 482 ਅਧੀਨ ਮੰਗਿਆ ਜਾਂਦਾ ਹੈ।',
      hi: 'गिरफ्तारी की स्थिति में जमानत पर रिहाई का आदेश, जिसे सत्र न्यायालय (संगरूर) या पंजाब एवं हरियाणा उच्च न्यायालय में CrPC 438 / BNSS 482 के तहत मांगा जाता है।',
    },
    courtroomUsageNote: {
      en: 'Highlight readiness to join investigation, absence of custodial recovery need, and applicable transitional regime (BNSS s. 482 vs CrPC s. 438).',
      pa: 'ਤਫ਼ਤੀਸ਼ ਵਿੱਚ ਸ਼ਾਮਲ ਹੋਣ ਦੀ ਤਿਆਰੀ, ਹਿਰਾਸਤੀ ਬਰਾਮਦਗੀ ਦੀ ਲੋੜ ਨਾ ਹੋਣ ਅਤੇ ਲਾਗੂ ਕਾਨੂੰਨ (BNSS 482 / CrPC 438) ’ਤੇ ਜ਼ੋਰ ਦਿਓ।',
      hi: 'जांच में शामिल होने की तत्परता, हिरासती बरामदगी की आवश्यकता न होने और लागू अधिनियम (BNSS 482 / CrPC 438) पर बल दें।',
    },
    linkedStatutoryMappingIds: ['map-crpc-438-bnss-482'],
  },
  {
    id: 'lex-remand',
    category: 'bail-remand',
    syntheticDemoRecord: true,
    editorialStage: 'draft',
    verificationStatus: 'unverified',
    term: {
      en: 'Police / Judicial Remand',
      pa: 'ਪੁਲਿਸ / ਨਿਆਂਇਕ ਰਿਮਾਂਡ',
      hi: 'पुलिस / न्यायिक रिमांड',
    },
    punjabiGurmukhi: 'ਰਿਮਾਂਡ (ਪੁਲਿਸ / ਨਿਆਂਇਕ)',
    transliteration: 'Remand / Police Custody / Judicial Custody',
    hindiDevanagari: 'रिमांड (पुलिस / न्यायिक)',
    meaning: {
      en: 'Magistrate order authorizing continued custody either in police custody for investigation or judicial custody in jail.',
      pa: 'ਮੈਜਿਸਟ੍ਰੇਟ ਦਾ ਹੁਕਮ ਜਿਸ ਰਾਹੀਂ ਦੋਸ਼ੀ ਨੂੰ ਤਫ਼ਤੀਸ਼ ਲਈ ਪੁਲਿਸ ਹਿਰਾਸਤ ਜਾਂ ਜੇਲ੍ਹ (ਨਿਆਂਇਕ ਹਿਰਾਸਤ) ਵਿੱਚ ਭੇਜਿਆ ਜਾਂਦਾ ਹੈ।',
      hi: 'मजिस्ट्रेट का आदेश जिसके तहत अभियुक्त को जांच हेतु पुलिस अभिरक्षा या जेल (न्यायिक अभिरक्षा) में भेजा जाता है।',
    },
    courtroomUsageNote: {
      en: 'At Sunam / Sangrur Illaqa Magistrate remand hearings, inspect case diary (Zimni), arrest grounds, medical report, and necessity of police custody.',
      pa: 'ਸੁਨਾਮ/ਸੰਗਰੂਰ ਇਲਾਕਾ ਮੈਜਿਸਟ੍ਰੇਟ ਅੱਗੇ ਰਿਮਾਂਡ ਸੁਣਵਾਈ ਸਮੇਂ ਜ਼ਿਮਨੀ, ਗ੍ਰਿਫ਼ਤਾਰੀ ਦੇ ਕਾਰਨ ਅਤੇ ਮੈਡੀਕਲ ਰਿਪੋਰਟ ਜ਼ਰੂਰ ਵੇਖੋ।',
      hi: 'सुनाम/संगरूर इलाका मजिस्ट्रेट के समक्ष रिमांड सुनवाई में जिमनी, गिरफ्तारी के आधार व मेडिकल रिपोर्ट अवश्य देखें।',
    },
    linkedStatutoryMappingIds: ['map-crpc-154-bnss-173'],
  },
  {
    id: 'lex-recovery-memo',
    category: 'evidence-trial',
    syntheticDemoRecord: true,
    editorialStage: 'draft',
    verificationStatus: 'unverified',
    term: {
      en: 'Recovery Memo (Fard Maqboozgi)',
      pa: 'ਬਰਾਮਦਗੀ ਮੀਮੋ (ਫ਼ਰਦ ਮਕਬੂਜ਼ਗੀ)',
      hi: 'बरामदगी मेमो (फर्द मकबूजगी)',
    },
    punjabiGurmukhi: 'ਬਰਾਮਦਗੀ ਮੀਮੋ / ਫ਼ਰਦ ਮਕਬੂਜ਼ਗੀ',
    transliteration: 'Baramadgi Memo / Fard Maqboozgi',
    hindiDevanagari: 'बरामदगी मेमो / फर्द मकबूजगी',
    meaning: {
      en: 'Contemporaneous seizure document listing recovered articles, seal impressions, independent witness signatures, and disclosure nexus under IEA s. 27 / BSA s. 23.',
      pa: 'ਬਰਾਮਦ ਹੋਈਆਂ ਵਸਤੂਆਂ, ਮੋਹਰਾਂ, ਗਵਾਹਾਂ ਦੇ ਦਸਤਖ਼ਤ ਅਤੇ ਇੰਕਸ਼ਾਫ਼ੀ ਬਿਆਨ (IEA 27 / BSA 23) ਦਾ ਵੇਰਵਾ ਦਰਜ ਕਰਨ ਵਾਲੀ ਫ਼ਰਦ।',
      hi: 'बरामद वस्तुओं, मुहरों, स्वतंत्र गवाहों के हस्ताक्षर व प्रकटीकरण कथन (IEA 27 / BSA 23) का विवरण दर्ज करने वाली फर्द।',
    },
    courtroomUsageNote: {
      en: 'Verify whether FIR number already appears on pre-FIR recovery memos and check independent witness availability during trial.',
      pa: 'ਇਹ ਜਾਂਚ ਕਰੋ ਕਿ ਕੀ FIR ਦਰਜ ਹੋਣ ਤੋਂ ਪਹਿਲਾਂ ਬਣੇ ਮੀਮੋ ’ਤੇ FIR ਨੰਬਰ ਲਿਖਿਆ ਹੈ ਅਤੇ ਸੁਤੰਤਰ ਗਵਾਹ ਸ਼ਾਮਲ ਕੀਤੇ ਗਏ ਸਨ ਜਾਂ ਨਹੀਂ।',
      hi: 'जांचें कि क्या FIR दर्ज होने से पूर्व बने मेमो पर FIR संख्या अंकित है और स्वतंत्र गवाह शामिल थे या नहीं।',
    },
    linkedStatutoryMappingIds: ['map-iea-25-27-bsa-23'],
  },
  {
    id: 'lex-electronic-certificate',
    category: 'evidence-trial',
    syntheticDemoRecord: true,
    editorialStage: 'draft',
    verificationStatus: 'unverified',
    term: {
      en: 'Electronic Evidence Certificate (BSA s. 63 / IEA s. 65B)',
      pa: 'ਇਲੈਕਟ੍ਰਾਨਿਕ ਸਬੂਤ ਸਰਟੀਫਿਕੇਟ (BSA 63 / IEA 65B)',
      hi: 'इलेक्ट्रॉनिक साक्ष्य प्रमाण-पत्र (BSA 63 / IEA 65B)',
    },
    punjabiGurmukhi: 'ਇਲੈਕਟ੍ਰਾਨਿਕ ਸਬੂਤ ਸਰਟੀਫਿਕੇਟ',
    transliteration: 'Electronic Saboot Certificate / BSA 63 / IEA 65B',
    hindiDevanagari: 'इलेक्ट्रॉनिक साक्ष्य प्रमाण-पत्र',
    meaning: {
      en: 'Mandatory statutory certificate accompanying secondary electronic records (CCTV, CDR, WhatsApp chats, pen drives) including hash-value and expert attestation under BSA s. 63.',
      pa: 'CCTV, CDR ਜਾਂ ਮੋਬਾਈਲ ਰਿਕਾਰਡ ਵਰਗੇ ਇਲੈਕਟ੍ਰਾਨਿਕ ਸਬੂਤਾਂ ਨਾਲ ਲਾਜ਼ਮੀ ਕਾਨੂੰਨੀ ਸਰਟੀਫਿਕੇਟ (IEA 65B / BSA 63 ਹੈਸ਼ ਵੈਲਿਊ ਸਮੇਤ)।',
      hi: 'CCTV, CDR या मोबाइल रिकॉर्ड जैसे इलेक्ट्रॉनिक साक्ष्यों के साथ अनिवार्य वैधानिक प्रमाण-पत्र (IEA 65B / BSA 63 हैश वैल्यू सहित)।',
    },
    courtroomUsageNote: {
      en: 'Always record a timely objection to mode of proof when CCTV/CDR printouts are tendered without a compliant BSA s. 63 / IEA s. 65B certificate.',
      pa: 'ਬਿਨਾਂ BSA 63 / IEA 65B ਸਰਟੀਫਿਕੇਟ ਦੇ CCTV ਜਾਂ CDR ਪੇਸ਼ ਹੋਣ ’ਤੇ ਸਬੂਤ ਦੀ ਵਿਧੀ (mode of proof) ’ਤੇ ਤੁਰੰਤ ਇਤਰਾਜ਼ ਦਰਜ ਕਰਵਾਓ।',
      hi: 'बिना BSA 63 / IEA 65B प्रमाण-पत्र के CCTV या CDR प्रस्तुत होने पर साक्ष्य की रीति (mode of proof) पर तुरंत आपत्ति दर्ज कराएं।',
    },
    linkedStatutoryMappingIds: ['map-iea-65b-bsa-63'],
  },
  {
    id: 'lex-cross-examination',
    category: 'evidence-trial',
    syntheticDemoRecord: true,
    editorialStage: 'draft',
    verificationStatus: 'unverified',
    term: {
      en: 'Cross-Examination',
      pa: 'ਜਿਰਾਹ',
      hi: 'जिरह (प्रतिपरीक्षण)',
    },
    punjabiGurmukhi: 'ਜਿਰਾਹ',
    transliteration: 'Jirah / Cross-Examination',
    hindiDevanagari: 'जिरह / प्रतिपरीक्षण',
    meaning: {
      en: 'Questioning of an opposing witness to test veracity, confront material contradictions with prior statements, and establish defence suggestions.',
      pa: 'ਵਿਰੋਧੀ ਗਵਾਹ ਦੀ ਸੱਚਾਈ ਪਰਖਣ, ਪਹਿਲੇ ਬਿਆਨਾਂ ਨਾਲ ਵਿਰੋਧਾਭਾਸ ਸਾਹਮਣੇ ਲਿਆਉਣ ਅਤੇ ਬਚਾਅ ਪੱਖ ਦੇ ਸੁਝਾਅ (suggestions) ਰੱਖਣ ਦੀ ਪ੍ਰਕਿਰਿਆ।',
      hi: 'विरोधी गवाह की सत्यता परखने, पूर्व बयानों से विरोधाभास उजागर करने व बचाव पक्ष के सुझाव रखने की प्रक्रिया।',
    },
    courtroomUsageNote: {
      en: 'Confront witnesses strictly with specific portions of prior statements and ensure formal defence suggestions are placed on the trial record.',
      pa: 'ਗਵਾਹ ਨੂੰ ਪਹਿਲੇ ਬਿਆਨ ਦੇ ਖ਼ਾਸ ਹਿੱਸਿਆਂ ਨਾਲ ਟਕਰਾਓ ਅਤੇ ਬਚਾਅ ਪੱਖ ਦੇ ਸੁਝਾਅ ਰਿਕਾਰਡ ’ਤੇ ਜ਼ਰੂਰ ਦਰਜ ਕਰਵਾਓ।',
      hi: 'गवाह को पूर्व बयान के विशिष्ट अंशों से सामना कराएं और बचाव पक्ष के सुझाव रिकॉर्ड पर अवश्य दर्ज कराएं।',
    },
    linkedStatutoryMappingIds: ['map-iea-25-27-bsa-23', 'map-iea-65b-bsa-63'],
  },
  {
    id: 'lex-compounding',
    category: 'high-court-remedies',
    syntheticDemoRecord: true,
    editorialStage: 'draft',
    verificationStatus: 'unverified',
    term: {
      en: 'Compounding / Compromise',
      pa: 'ਰਾਜ਼ੀਨਾਮਾ / ਸਮਝੌਤਾ',
      hi: 'राजीनामा / शमन (समझौता)',
    },
    punjabiGurmukhi: 'ਰਾਜ਼ੀਨਾਮਾ',
    transliteration: 'Razinama / Compounding / Compromise',
    hindiDevanagari: 'राजीनामा / शमन',
    meaning: {
      en: 'Lawful settlement of compoundable offences before the trial court, or basis for compromise-quashing petitions before the High Court where permissible.',
      pa: 'ਸਮਝੌਤਾ-ਯੋਗ ਜੁਰਮਾਂ ਦਾ ਅਦਾਲਤ ਵਿੱਚ ਕਾਨੂੰਨੀ ਨਿਪਟਾਰਾ, ਜਾਂ ਯੋਗ ਮਾਮਲਿਆਂ ਵਿੱਚ ਹਾਈ ਕੋਰਟ ਵਿੱਚ ਰਾਜ਼ੀਨਾਮੇ ਦੇ ਆਧਾਰ ’ਤੇ FIR ਰੱਦ ਕਰਵਾਉਣ ਦਾ ਆਧਾਰ।',
      hi: 'शमनीय अपराधों का न्यायालय में विधिक निपटारा, या उपयुक्त मामलों में उच्च न्यायालय में राजीनामे के आधार पर FIR निरस्त कराने का आधार।',
    },
    courtroomUsageNote: {
      en: 'Distinguish statutory compounding before Magistrate from High Court inherent-power compromise quashing (non-heinous private disputes).',
      pa: 'ਮੈਜਿਸਟ੍ਰੇਟ ਅੱਗੇ ਕਾਨੂੰਨੀ ਸਮਝੌਤੇ ਅਤੇ ਹਾਈ ਕੋਰਟ ਵਿੱਚ ਰਾਜ਼ੀਨਾਮਾ-ਆਧਾਰਤ FIR ਰੱਦ ਕਰਵਾਉਣ ਵਿਚਲੇ ਫ਼ਰਕ ਨੂੰ ਸਪਸ਼ਟ ਰੱਖੋ।',
      hi: 'मजिस्ट्रेट के समक्ष वैधानिक शमन और उच्च न्यायालय में राजीनामा-आधारित FIR निरस्तीकरण के अंतर को स्पष्ट रखें।',
    },
    linkedStatutoryMappingIds: ['map-ipc-415-420-bns-318'],
  },
  {
    id: 'lex-quashing',
    category: 'high-court-remedies',
    syntheticDemoRecord: true,
    editorialStage: 'draft',
    verificationStatus: 'unverified',
    term: {
      en: 'Quashing Petition (FIR / Proceedings)',
      pa: 'ਐਫ.ਆਈ.ਆਰ. ਰੱਦ ਕਰਨ ਦੀ ਅਰਜ਼ੀ',
      hi: 'एफ.आई.आर. निरस्तीकरण याचिका',
    },
    punjabiGurmukhi: 'ਰੱਦ ਕਰਨਾ / ਐਫ.ਆਈ.ਆਰ. ਰੱਦ ਕਰਨ ਦੀ ਅਰਜ਼ੀ',
    transliteration: 'Radd Karna / Quashing Petition',
    hindiDevanagari: 'निरस्त करना / एफ.आई.आर. निरस्तीकरण याचिका',
    meaning: {
      en: 'Petition invoking inherent jurisdiction of the Punjab & Haryana High Court to quash an FIR or criminal proceedings constituting abuse of process or settled private dispute.',
      pa: 'ਕਾਨੂੰਨੀ ਪ੍ਰਕਿਰਿਆ ਦੀ ਦੁਰਵਰਤੋਂ ਜਾਂ ਨਿੱਜੀ ਸਮਝੌਤੇ ਵਾਲੇ ਮਾਮਲਿਆਂ ਵਿੱਚ ਪੰਜਾਬ ਅਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ ਦੀਆਂ ਅੰਦਰੂਨੀ ਸ਼ਕਤੀਆਂ ਅਧੀਨ FIR ਰੱਦ ਕਰਵਾਉਣ ਦੀ ਅਰਜ਼ੀ।',
      hi: 'विधिक प्रक्रिया के दुरुपयोग या समझौता-युक्त निजी विवादों में पंजाब एवं हरियाणा उच्च न्यायालय की अंतर्निहित शक्तियों के तहत FIR निरस्त कराने की याचिका।',
    },
    courtroomUsageNote: {
      en: 'In P&H High Court quashing petitions, annex complete FIR, vernacular translation, compromise deed (if applicable), and status of trial/proclaimed-offender proceedings.',
      pa: 'ਪੰਜਾਬ ਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ ਵਿੱਚ ਅਰਜ਼ੀ ਨਾਲ ਪੂਰੀ FIR, ਅੰਗਰੇਜ਼ੀ ਅਨੁਵਾਦ, ਰਾਜ਼ੀਨਾਮਾ (ਜੇ ਹੋਵੇ) ਅਤੇ ਮੁਕੱਦਮੇ ਦੀ ਸਥਿਤੀ ਨੱਥੀ ਕਰੋ।',
      hi: 'पंजाब एवं हरियाणा उच्च न्यायालय की याचिका के साथ पूर्ण FIR, अंग्रेजी अनुवाद, राजीनामा (यदि हो) और विचारण स्थिति संलग्न करें।',
    },
    linkedStatutoryMappingIds: ['map-crpc-154-bnss-173', 'map-ipc-415-420-bns-318'],
  },
  {
    id: 'lex-bail-submission-phrase',
    category: 'courtroom-phrases',
    syntheticDemoRecord: true,
    editorialStage: 'draft',
    verificationStatus: 'unverified',
    term: {
      en: 'Courtroom Phrase: Seeking Interim Protection & Notice of Motion',
      pa: 'ਅਦਾਲਤੀ ਵਾਕੰਸ਼: ਅੰਤਰਿਮ ਸੁਰੱਖਿਆ ਅਤੇ ਨੋਟਿਸ ਆਫ਼ ਮੋਸ਼ਨ ਦੀ ਬੇਨਤੀ',
      hi: 'न्यायालयीन वाक्यांश: अंतरिम सुरक्षा एवं नोटिस ऑफ मोशन का निवेदन',
    },
    punjabiGurmukhi: 'ਮਾਨਯੋਗ ਅਦਾਲਤ ਅੱਗੇ ਅੰਤਰਿਮ ਸੁਰੱਖਿਆ ਅਤੇ ਤਫ਼ਤੀਸ਼ ਵਿੱਚ ਸ਼ਾਮਲ ਹੋਣ ਦੀ ਬੇਨਤੀ ਹੈ।',
    transliteration: 'Maanyog Adalat Agge Antarim Surakhiya Ate Tafteesh Vich Shamil Hon Di Benti Hai',
    hindiDevanagari: 'माननीय न्यायालय के समक्ष अंतरिम सुरक्षा एवं जांच में शामिल होने का निवेदन है।',
    meaning: {
      en: 'Polite oral submission requesting notice to the State and interim protection from arrest while undertaking to join investigation.',
      pa: 'ਰਾਜ ਨੂੰ ਨੋਟਿਸ ਜਾਰੀ ਕਰਨ ਅਤੇ ਤਫ਼ਤੀਸ਼ ਵਿੱਚ ਸ਼ਾਮਲ ਹੋਣ ਦੀ ਸ਼ਰਤ ’ਤੇ ਗ੍ਰਿਫ਼ਤਾਰੀ ਤੋਂ ਅੰਤਰਿਮ ਸੁਰੱਖਿਆ ਦੀ ਨਿਮਰ ਬੇਨਤੀ।',
      hi: 'राज्य को नोटिस जारी करने और जांच में शामिल होने के आश्वासन पर गिरफ्तारी से अंतरिम सुरक्षा का विनम्र निवेदन।',
    },
    courtroomUsageNote: {
      en: 'State the FIR date, alleged role, clean antecedents, and readiness to join investigation in the first 60 seconds of hearing.',
      pa: 'ਸੁਣਵਾਈ ਦੇ ਪਹਿਲੇ 60 ਸਕਿੰਟਾਂ ਵਿੱਚ FIR ਦੀ ਮਿਤੀ, ਦੋਸ਼ ਦੀ ਭੂਮਿਕਾ, ਸਾਫ਼ ਪਿਛੋਕੜ ਅਤੇ ਤਫ਼ਤੀਸ਼ ਵਿੱਚ ਸ਼ਾਮਲ ਹੋਣ ਦੀ ਤਿਆਰੀ ਦੱਸੋ।',
      hi: 'सुनवाई के पहले 60 सेकंड में FIR दिनांक, कथित भूमिका, स्वच्छ पृष्ठभूमि और जांच में सहयोग की तत्परता बताएं।',
    },
    linkedStatutoryMappingIds: ['map-crpc-438-bnss-482'],
  },
  {
    id: 'lex-remand-opposition-phrase',
    category: 'courtroom-phrases',
    syntheticDemoRecord: true,
    editorialStage: 'draft',
    verificationStatus: 'unverified',
    term: {
      en: 'Courtroom Phrase: Opposing Police Custody Remand',
      pa: 'ਅਦਾਲਤੀ ਵਾਕੰਸ਼: ਪੁਲਿਸ ਰਿਮਾਂਡ ਦਾ ਵਿਰੋਧ ਕਰਨਾ',
      hi: 'न्यायालयीन वाक्यांश: पुलिस रिमांड का विरोध करना',
    },
    punjabiGurmukhi: 'ਪੁਲਿਸ ਰਿਮਾਂਡ ਲਈ ਕੋਈ ਠੋਸ ਆਧਾਰ ਨਹੀਂ ਹੈ; ਨਿਆਂਇਕ ਹਿਰਾਸਤ ਵਿੱਚ ਭੇਜਿਆ ਜਾਵੇ।',
    transliteration: 'Police Remand Layi Koi Thos Aadhar Nahi Hai; Niyayik Hirasat Vich Bhejia Jave',
    hindiDevanagari: 'पुलिस रिमांड के लिए कोई ठोस आधार नहीं है; न्यायिक अभिरक्षा में भेजा जाए।',
    meaning: {
      en: 'Oral opposition before the Illaqa Magistrate arguing that custodial interrogation is unnecessary and requesting judicial custody instead.',
      pa: 'ਇਲਾਕਾ ਮੈਜਿਸਟ੍ਰੇਟ ਅੱਗੇ ਇਹ ਦਲੀਲ ਦੇਣੀ ਕਿ ਪੁਲਿਸ ਹਿਰਾਸਤ ਦੀ ਲੋੜ ਨਹੀਂ ਹੈ ਅਤੇ ਦੋਸ਼ੀ ਨੂੰ ਨਿਆਂਇਕ ਹਿਰਾਸਤ ਵਿੱਚ ਭੇਜਿਆ ਜਾਵੇ।',
      hi: 'इलाका मजिस्ट्रेट के समक्ष यह तर्क रखना कि पुलिस अभिरक्षा अनावश्यक है और अभियुक्त को न्यायिक अभिरक्षा में भेजा जाए।',
    },
    courtroomUsageNote: {
      en: 'Point to already-completed recoveries or documentary nature of allegations and request medical examination compliance on record.',
      pa: 'ਪਹਿਲਾਂ ਹੋ ਚੁੱਕੀ ਬਰਾਮਦਗੀ ਜਾਂ ਦਸਤਾਵੇਜ਼ੀ ਮਾਮਲੇ ਦਾ ਹਵਾਲਾ ਦਿਓ ਅਤੇ ਮੈਡੀਕਲ ਜਾਂਚ ਰਿਕਾਰਡ ’ਤੇ ਦਰਜ ਕਰਵਾਓ।',
      hi: 'पूर्व में हो चुकी बरामदगी या दस्तावेजी प्रकृति का उल्लेख करें तथा मेडिकल जांच रिकॉर्ड पर दर्ज कराएं।',
    },
    linkedStatutoryMappingIds: ['map-crpc-154-bnss-173', 'map-iea-25-27-bsa-23'],
  },
  {
    id: 'lex-objection-electronic-phrase',
    category: 'courtroom-phrases',
    syntheticDemoRecord: true,
    editorialStage: 'draft',
    verificationStatus: 'unverified',
    term: {
      en: 'Courtroom Phrase: Objecting to Uncertified Electronic Record',
      pa: 'ਅਦਾਲਤੀ ਵਾਕੰਸ਼: ਬਿਨਾਂ ਸਰਟੀਫਿਕੇਟ ਇਲੈਕਟ੍ਰਾਨਿਕ ਰਿਕਾਰਡ ’ਤੇ ਇਤਰਾਜ਼',
      hi: 'न्यायालयीन वाक्यांश: बिना प्रमाण-पत्र इलेक्ट्रॉनिक रिकॉर्ड पर आपत्ति',
    },
    punjabiGurmukhi: 'BSA ਧਾਰਾ 63 / IEA 65B ਸਰਟੀਫਿਕੇਟ ਤੋਂ ਬਿਨਾਂ ਇਸ ਇਲੈਕਟ੍ਰਾਨਿਕ ਰਿਕਾਰਡ ਦੇ ਦਾਖ਼ਲੇ ’ਤੇ ਇਤਰਾਜ਼ ਹੈ।',
    transliteration: 'BSA Dhara 63 / IEA 65B Certificate Ton Bina Is Electronic Record De Dakhle Te Itraaz Hai',
    hindiDevanagari: 'BSA धारा 63 / IEA 65B प्रमाण-पत्र के बिना इस इलेक्ट्रॉनिक रिकॉर्ड के प्रवेश पर आपत्ति है।',
    meaning: {
      en: 'Formal trial objection requesting the Court to record objection to admissibility and mode of proof of uncertified electronic output.',
      pa: 'ਮੁਕੱਦਮੇ ਦੌਰਾਨ ਬਿਨਾਂ ਸਰਟੀਫਿਕੇਟ ਪੇਸ਼ ਕੀਤੇ ਇਲੈਕਟ੍ਰਾਨਿਕ ਸਬੂਤ ਦੀ ਗ੍ਰਹਿਣਯੋਗਤਾ ’ਤੇ ਅਦਾਲਤੀ ਰਿਕਾਰਡ ਵਿੱਚ ਇਤਰਾਜ਼ ਦਰਜ ਕਰਵਾਉਣ ਦੀ ਬੇਨਤੀ।',
      hi: 'विचारण के दौरान बिना प्रमाण-पत्र प्रस्तुत इलेक्ट्रॉनिक साक्ष्य की ग्राह्यता पर न्यायालयीन अभिलेख में आपत्ति दर्ज कराने का निवेदन।',
    },
    courtroomUsageNote: {
      en: 'Ensure the objection is typed in the deposition sheet immediately when the exhibit mark is proposed, before cross-examination proceeds.',
      pa: 'ਇਹ ਯਕੀਨੀ ਬਣਾਓ ਕਿ ਗਵਾਹੀ ਦੀ ਸ਼ੀਟ ’ਤੇ exhibit ਨੰਬਰ ਲੱਗਣ ਵੇਲੇ ਹੀ ਇਤਰਾਜ਼ ਦਰਜ ਹੋ ਜਾਵੇ।',
      hi: 'सुनिश्चित करें कि साक्ष्य शीट पर exhibit अंकित होते समय ही आपत्ति दर्ज हो जाए।',
    },
    linkedStatutoryMappingIds: ['map-iea-65b-bsa-63'],
  },
];

function resolveLinkedMappings(ids: readonly string[]): StatutoryMappingRecord[] {
  const uniqueIds = Array.from(new Set(ids));
  return uniqueIds
    .map((id) => STATUTORY_MAPPINGS.find((m) => m.id === id))
    .filter((m): m is StatutoryMappingRecord => Boolean(m));
}

export function buildPersonalisedLegalDigest(
  preferences: PersonalisedDigestPreferences = {}
): PersonalisedLegalDigestResult {
  const storageDecision = validateDigestPreferenceStorage({
    recordType: preferences.recordType,
    containsConfidentialClientData: preferences.containsConfidentialClientData,
    isEncrypted: preferences.isEncrypted,
    clientNotes: preferences.clientNotes,
  });

  if (!storageDecision.allowed) {
    return {
      ok: false,
      error: storageDecision.reason,
      policy: DIGESTS_BILINGUAL_POLICY,
      storageDecision,
    };
  }

  const selectedCourts: LegalUpdateCourt[] =
    preferences.courts && preferences.courts.length > 0
      ? preferences.courts.filter((c): c is LegalUpdateCourt =>
          (LEGAL_UPDATE_COURTS as readonly string[]).includes(c)
        )
      : [...LEGAL_UPDATE_COURTS];

  const selectedTopics: LegalUpdateTopic[] =
    preferences.topics && preferences.topics.length > 0
      ? preferences.topics.filter((t): t is LegalUpdateTopic =>
          (LEGAL_UPDATE_TOPICS as readonly string[]).includes(t)
        )
      : [...LEGAL_UPDATE_TOPICS];

  const cadence: DigestCadence =
    preferences.cadence && (DIGEST_CADENCES as readonly string[]).includes(preferences.cadence)
      ? preferences.cadence
      : 'weekly';

  const language: DigestLanguageMode = preferences.language ?? 'bilingual';

  const filtered = PUNJAB_LEGAL_UPDATES.filter((item) => {
    const courtMatch = selectedCourts.length === 0 || selectedCourts.includes(item.court);
    const topicMatch =
      selectedTopics.length === 0 || item.topics.some((topic) => selectedTopics.includes(topic));
    return courtMatch && topicMatch;
  }).sort((a, b) => b.draftPreparedDate.localeCompare(a.draftPreparedDate));

  const items = cadence === 'daily' ? filtered.slice(0, 3) : filtered;

  const mappingIds = items.flatMap((item) => item.linkedStatutoryMappingIds);
  const linkedStatutoryMappings = resolveLinkedMappings(mappingIds);

  const briefCandidates: BriefCandidateItem[] = items.map((item) => ({
    id: item.id,
    title: item.headline.en,
    editorialStage: item.editorialStage,
    verification: item.editorialStage === 'verified' && item.verification.officialSourceUrl ? (item.verification as FourPartVerificationRecord) : undefined,
  }));

  const exportReadiness = evaluateBriefExportReadiness(briefCandidates);

  const cadenceLabel = formatDigestBilingualText(CADENCE_LABELS[cadence], language);
  const courtSummary = selectedCourts
    .map((c) => formatDigestBilingualText(COURT_LABELS[c], language))
    .join(', ');
  const topicSummary = selectedTopics
    .map((t) => formatDigestBilingualText(TOPIC_LABELS[t], language))
    .join(', ');

  const title =
    language === 'pa'
      ? `ਪੰਜਾਬ ਅਪਰਾਧਿਕ ਅਭਿਆਸ ਡਾਇਜੈਸਟ (${cadenceLabel})`
      : language === 'hi'
        ? `पंजाब आपराधिक अभ्यास डाइजेस्ट (${cadenceLabel})`
        : `Punjab Criminal Practice Digest (${cadenceLabel})`;

  const summary = `${items.length} synthetic practice update(s) & ${linkedStatutoryMappings.length} Phase 41 statutory mapping(s) · Courts: ${courtSummary || 'All'} · Topics: ${topicSummary || 'All'}`;

  const printableLines = [
    '====================================================================',
    'DRAFT · SYNTHETIC DEMO — NOT READY FOR COURT FILING (filingReady: false)',
    '====================================================================',
    title,
    `Cadence: ${cadenceLabel}`,
    `Courts: ${courtSummary || 'All'}`,
    `Topics: ${topicSummary || 'All'}`,
    `Policy: paidAiEnabled=false | paymentProcessingEnabled=false | unencryptedClientNotesAllowed=false`,
    '',
    '--- MATCHED SYNTHETIC PRACTICE UPDATES ---',
    ...items.map(
      (item, idx) =>
        `${idx + 1}. [${item.draftPreparedDate}] [${item.editorialStage.toUpperCase()}] ${formatDigestBilingualText(item.headline, language)}
   ${formatDigestBilingualText(item.practiceSummary, language)}`
    ),
    '',
    '--- LINKED PHASE 41 STATUTORY MAPPINGS ---',
    ...linkedStatutoryMappings.map(
      (m) =>
        `- ${m.legacyProvisions.map((p) => p.label).join(', ') || 'New'} <-> ${m.newProvisions.map((p) => p.label).join(', ') || 'Repealed'} [${m.correspondence}]`
    ),
    '',
    '--- MANDATORY ADVOCATE VERIFICATION CHECKLIST ---',
    exportReadiness.disclaimer,
    ...exportReadiness.mandatoryChecklist.map((c, idx) => `${idx + 1}. ${c}`),
  ];

  return {
    ok: true,
    policy: DIGESTS_BILINGUAL_POLICY,
    storageDecision,
    digest: {
      id: `digest-${cadence}-${selectedCourts.join('_') || 'all'}`,
      syntheticDemoRecord: true,
      syntheticDemoBadge: 'DRAFT · SYNTHETIC DEMO',
      cadence,
      cadenceLabel,
      language,
      selectedCourts,
      selectedTopics,
      title,
      summary,
      items,
      linkedStatutoryMappings,
      exportReadiness,
      storageDecision,
      printableDigestText: printableLines.join('\n'),
    },
  };
}

export function searchBilingualLegalLexicon(
  query: string = '',
  category?: LexiconCategory | 'all'
): BilingualLexiconSearchResult[] {
  const normalizedQuery = query.trim().toLowerCase();
  const activeCategory =
    category && category !== 'all' && (LEXICON_CATEGORIES as readonly string[]).includes(category)
      ? category
      : null;

  return BILINGUAL_LEGAL_LEXICON.filter((entry) => {
    if (activeCategory && entry.category !== activeCategory) {
      return false;
    }
    if (!normalizedQuery) {
      return true;
    }

    const haystack = [
      entry.id,
      entry.term.en,
      entry.term.pa,
      entry.term.hi,
      entry.punjabiGurmukhi,
      entry.transliteration,
      entry.hindiDevanagari,
      entry.meaning.en,
      entry.meaning.pa,
      entry.meaning.hi,
      entry.courtroomUsageNote.en,
      entry.courtroomUsageNote.pa,
      entry.courtroomUsageNote.hi,
      ...entry.linkedStatutoryMappingIds,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  }).map((entry) => ({
    ...entry,
    linkedStatutoryMappings: resolveLinkedMappings(entry.linkedStatutoryMappingIds),
  }));
}
