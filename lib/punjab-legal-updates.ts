import {
  EDITORIAL_STAGES,
  canPersistToUnencryptedLocalStorage,
  canTransitionEditorialStage,
  validateFourPartVerification,
  validatePrecedentTreatment,
  type EditorialStage,
  type FourPartVerificationRecord,
  type PrecedentTreatmentStatus,
} from '@/lib/legal-verification';
import type { LanguageMode } from '@/lib/legal-data';

export const LEGAL_UPDATE_COURTS = [
  'phhc',
  'supreme-court',
  'sangrur-sunam-district',
] as const;
export type LegalUpdateCourt = (typeof LEGAL_UPDATE_COURTS)[number];

export const LEGAL_UPDATE_TOPICS = [
  'bail',
  'quashing',
  'ndps',
  'electronic-evidence',
  'bns-bnss-bsa-transition',
] as const;
export type LegalUpdateTopic = (typeof LEGAL_UPDATE_TOPICS)[number];

export interface LocalizedText {
  en: string;
  pa: string;
  hi: string;
}

export interface PunjabLegalUpdateItem {
  id: string;
  syntheticDemoRecord: true;
  syntheticBanner: LocalizedText;
  court: LegalUpdateCourt;
  topics: LegalUpdateTopic[];
  editorialStage: EditorialStage;
  precedentTreatment: PrecedentTreatmentStatus;
  headline: LocalizedText;
  practiceSummary: LocalizedText;
  punjabPracticeNote: LocalizedText;
  officialPortalUrl: string;
  draftPreparedDate: string;
  linkedStatutoryMappingIds: string[];
  linkedCaseIds: string[];
  verification: Partial<FourPartVerificationRecord>;
}

export interface LegalUpdatesQueryInput {
  q?: string;
  court?: string;
  topic?: string;
  editorialStage?: string;
  statutoryMappingId?: string;
  caseId?: string;
  treatment?: string;
}

export interface LegalUpdatesStoragePolicy {
  unencryptedClientNotesAllowed: boolean;
  nonSensitiveDigestPrefsAllowed: boolean;
  clientNoteReason: string;
  digestPrefReason: string;
}

export interface LegalUpdatePublicationPayload {
  updateId: string;
  fromStage: EditorialStage;
  toStage: EditorialStage;
  actorIsSoleOwner: boolean;
  precedentTreatment: string;
  evidenceCount?: number;
  verification?: Partial<FourPartVerificationRecord>;
  clientNoteForLocalStorage?: boolean;
}

export interface LegalUpdatePublicationResult {
  ok: boolean;
  errors: string[];
  resultingStage: EditorialStage;
  storagePolicy: LegalUpdatesStoragePolicy;
}

const SYNTHETIC_BANNER: LocalizedText = {
  en: 'SYNTHETIC EDITORIAL DEMO — NOT A PUBLISHED ORDER',
  pa: 'ਨਕਲੀ ਸੰਪਾਦਕੀ ਡੈਮੋ — ਪ੍ਰਕਾਸ਼ਿਤ ਅਦਾਲਤੀ ਹੁਕਮ ਨਹੀਂ',
  hi: 'कृत्रिम संपादकीय डेमो — प्रकाशित न्यायालय आदेश नहीं',
};

export const COURT_LABELS: Record<LegalUpdateCourt, LocalizedText> = {
  phhc: {
    en: 'Punjab & Haryana High Court',
    pa: 'ਪੰਜਾਬ ਅਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ',
    hi: 'पंजाब एवं हरियाणा उच्च न्यायालय',
  },
  'supreme-court': {
    en: 'Supreme Court of India',
    pa: 'ਭਾਰਤ ਦੀ ਸੁਪਰੀਮ ਕੋਰਟ',
    hi: 'भारत का सर्वोच्च न्यायालय',
  },
  'sangrur-sunam-district': {
    en: 'Sangrur & Sunam District Courts',
    pa: 'ਸੰਗਰੂਰ ਅਤੇ ਸੁਨਾਮ ਜ਼ਿਲ੍ਹਾ ਅਦਾਲਤਾਂ',
    hi: 'संगरूर एवं सुनाम ज़िला न्यायालय',
  },
};

export const TOPIC_LABELS: Record<LegalUpdateTopic, LocalizedText> = {
  bail: {
    en: 'Bail & Anticipatory Bail',
    pa: 'ਜ਼ਮਾਨਤ ਅਤੇ ਅਗਾਊਂ ਜ਼ਮਾਨਤ',
    hi: 'ज़मानत एवं अग्रिम ज़मानत',
  },
  quashing: {
    en: 'FIR & Proceedings Quashing',
    pa: 'ਐਫ.ਆਈ.ਆਰ. ਰੱਦ ਕਰਨਾ (Quashing)',
    hi: 'एफआईआर निरस्तीकरण (Quashing)',
  },
  ndps: {
    en: 'NDPS Act Practice',
    pa: 'ਐਨ.ਡੀ.ਪੀ.ਐਸ. ਐਕਟ ਅਭਿਆਸ',
    hi: 'एनडीपीएस अधिनियम अभ्यास',
  },
  'electronic-evidence': {
    en: 'Electronic Evidence (BSA 63 / IEA 65B)',
    pa: 'ਇਲੈਕਟ੍ਰਾਨਿਕ ਸਬੂਤ (BSA 63 / IEA 65B)',
    hi: 'इलेक्ट्रॉनिक साक्ष्य (BSA 63 / IEA 65B)',
  },
  'bns-bnss-bsa-transition': {
    en: 'BNS / BNSS / BSA Transition',
    pa: 'BNS / BNSS / BSA ਤਬਦੀਲੀ',
    hi: 'BNS / BNSS / BSA संक्रमण',
  },
};

export const STAGE_LABELS: Record<EditorialStage, LocalizedText> = {
  draft: {
    en: 'Draft (Unverified)',
    pa: 'ਡਰਾਫਟ (ਅਣ-ਪ੍ਰਮਾਣਿਤ)',
    hi: 'ड्राफ्ट (असत्यापित)',
  },
  legal_review: {
    en: 'Legal Review Queue',
    pa: 'ਕਾਨੂੰਨੀ ਸਮੀਖਿਆ ਕਤਾਰ',
    hi: 'विधिक समीक्षा कतार',
  },
  verified: {
    en: 'Verified (Sole Owner 4-Part)',
    pa: 'ਪ੍ਰਮਾਣਿਤ (ਮਾਲਕ 4-ਭਾਗ)',
    hi: 'सत्यापित (स्वामी 4-भाग)',
  },
};

export const LEGAL_UPDATES_DISCLAIMER: LocalizedText = {
  en: 'Clean-Room Editorial Desk: All items below are synthetic editorial demo templates awaiting Sole-Owner 4-part verification from official court portals (sci.gov.in, highcourtchd.gov.in, ecourts.gov.in). They are NOT published court orders and must never be cited in court.',
  pa: 'ਕਲੀਨ-ਰੂਮ ਸੰਪਾਦਕੀ ਡੈਸਕ: ਹੇਠਾਂ ਦਿੱਤੀਆਂ ਸਾਰੀਆਂ ਐਂਟਰੀਆਂ ਨਕਲੀ ਸੰਪਾਦਕੀ ਡੈਮੋ ਹਨ ਜੋ ਅਧਿਕਾਰਤ ਅਦਾਲਤੀ ਪੋਰਟਲਾਂ ਤੋਂ 4-ਭਾਗ ਮਾਲਕ ਪ੍ਰਮਾਣੀਕਰਨ ਦੀ ਉਡੀਕ ਕਰ ਰਹੀਆਂ ਹਨ। ਇਹ ਪ੍ਰਕਾਸ਼ਿਤ ਅਦਾਲਤੀ ਹੁਕਮ ਨਹੀਂ ਹਨ।',
  hi: 'क्लीन-रूम संपादकीय डेस्क: नीचे दी गई सभी प्रविष्टियाँ कृत्रिम संपादकीय डेमो हैं जो आधिकारिक न्यायालय पोर्टलों से 4-भाग स्वामी सत्यापन की प्रतीक्षा कर रही हैं। ये प्रकाशित न्यायालय आदेश नहीं हैं।',
};

export const LEGAL_UPDATES_UI_COPY = {
  title: {
    en: 'Punjab Legal News & Judgment Intelligence Centre',
    pa: 'ਪੰਜਾਬ ਕਾਨੂੰਨੀ ਖ਼ਬਰਾਂ ਅਤੇ ਫ਼ੈਸਲਾ ਸੂਝ ਕੇਂਦਰ',
    hi: 'पंजाब विधिक समाचार एवं निर्णय बुद्धिमत्ता केंद्र',
  },
  subtitle: {
    en: 'Phase 46 — Official-source criminal law update desk for Punjab & Haryana High Court, Supreme Court of India, and Sangrur / Sunam District practice with 3-stage Sole-Owner 4-part verification.',
    pa: 'ਪੜਾਅ 46 — ਪੰਜਾਬ ਅਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ, ਸੁਪਰੀਮ ਕੋਰਟ ਅਤੇ ਸੰਗਰੂਰ / ਸੁਨਾਮ ਜ਼ਿਲ੍ਹਾ ਅਭਿਆਸ ਲਈ 3-ਪੜਾਅ ਮਾਲਕ ਪ੍ਰਮਾਣੀਕਰਨ ਵਾਲਾ ਕਾਨੂੰਨੀ ਡੈਸਕ।',
    hi: 'चरण 46 — पंजाब एवं हरियाणा उच्च न्यायालय, सर्वोच्च न्यायालय तथा संगरूर / सुनाम ज़िला अभ्यास हेतु 3-चरणीय स्वामी सत्यापन विधिक डेस्क।',
  },
  searchPlaceholder: {
    en: 'Search headline, practice note, statute mapping, or topic…',
    pa: 'ਸਿਰਲੇਖ, ਅਭਿਆਸ ਨੋਟ, ਕਾਨੂੰਨੀ ਧਾਰਾ ਜਾਂ ਵਿਸ਼ਾ ਖੋਜੋ…',
    hi: 'शीर्षक, अभ्यास नोट, विधिक धारा या विषय खोजें…',
  },
  allCourts: {
    en: 'All Courts',
    pa: 'ਸਾਰੀਆਂ ਅਦਾਲਤਾਂ',
    hi: 'सभी न्यायालय',
  },
  allTopics: {
    en: 'All Topics',
    pa: 'ਸਾਰੇ ਵਿਸ਼ੇ',
    hi: 'सभी विषय',
  },
  allStages: {
    en: 'All Editorial Stages',
    pa: 'ਸਾਰੇ ਸੰਪਾਦਕੀ ਪੜਾਅ',
    hi: 'सभी संपादकीय चरण',
  },
  verificationAuditHeading: {
    en: '4-Part Verification Audit',
    pa: '4-ਭਾਗ ਪ੍ਰਮਾਣੀਕਰਨ ਜਾਂਚ',
    hi: '4-भाग सत्यापन ऑडिट',
  },
  gateTesterHeading: {
    en: 'Interactive 3-Stage Sole-Owner Editorial Gate Tester',
    pa: 'ਇੰਟਰਐਕਟਿਵ 3-ਪੜਾਅ ਮਾਲਕ ਸੰਪਾਦਕੀ ਗੇਟ ਟੈਸਟਰ',
    hi: 'इंटरैक्टिव 3-चरणीय स्वामी संपादकीय गेट टेस्टर',
  },
  storagePolicyBanner: {
    en: 'Privacy Guard Active: Confidential client notes are blocked from unencrypted localStorage; only non-sensitive court/topic digest preferences may be kept locally.',
    pa: 'ਗੋਪਨੀਯਤਾ ਸੁਰੱਖਿਆ ਸਰਗਰਮ: ਗੁਪਤ ਕਲਾਇੰਟ ਨੋਟਸ localStorage ਵਿੱਚ ਬੰਦ ਹਨ; ਸਿਰਫ਼ ਗੈਰ-ਸੰਵੇਦਨਸ਼ੀਲ ਪਸੰਦਾਂ ਦੀ ਇਜਾਜ਼ਤ ਹੈ।',
    hi: 'गोपनीयता सुरक्षा सक्रिय: गोपनीय क्लाइंट नोट्स अनएन्क्रिप्टेड localStorage में अवरुद्ध हैं; केवल गैर-संवेदनशील प्राथमिकताएँ अनुमत हैं।',
  },
} as const;

export function formatLegalUpdateText(
  text: LocalizedText,
  lang: LanguageMode | 'en-pa'
): string {
  if (lang === 'pa') return text.pa;
  if (lang === 'hi') return text.hi;
  if (lang === 'bilingual' || lang === 'en-pa') return `${text.en} · ${text.pa}`;
  return text.en;
}

export function getLegalUpdatesStoragePolicy(): LegalUpdatesStoragePolicy {
  const clientCheck = canPersistToUnencryptedLocalStorage({
    recordType: 'client_note',
    containsConfidentialClientData: true,
    isEncrypted: false,
  });
  const prefCheck = canPersistToUnencryptedLocalStorage({
    recordType: 'ui_preference',
    containsConfidentialClientData: false,
    isEncrypted: false,
  });

  return {
    unencryptedClientNotesAllowed: clientCheck.allowed,
    nonSensitiveDigestPrefsAllowed: prefCheck.allowed,
    clientNoteReason: clientCheck.reason,
    digestPrefReason: prefCheck.reason,
  };
}

/**
 * Clean-room synthetic editorial demo feed — zero fabricated real court orders,
 * judge names, real case numbers, or scraped competitor text.
 */
export const PUNJAB_LEGAL_UPDATES: readonly PunjabLegalUpdateItem[] = [
  {
    id: 'update-demo-phhc-bail-01',
    syntheticDemoRecord: true,
    syntheticBanner: SYNTHETIC_BANNER,
    court: 'phhc',
    topics: ['bail', 'bns-bnss-bsa-transition'],
    editorialStage: 'legal_review',
    precedentTreatment: 'unverified',
    headline: {
      en: '[Demo Template] Anticipatory Bail Checklist under BNSS Section 482 vs CrPC Section 438',
      pa: '[ਡੈਮੋ ਟੈਂਪਲੇਟ] BNSS ਧਾਰਾ 482 ਬਨਾਮ CrPC ਧਾਰਾ 438 ਅਧੀਨ ਅਗਾਊਂ ਜ਼ਮਾਨਤ ਚੈੱਕਲਿਸਟ',
      hi: '[डेमो टेम्पलेट] BNSS धारा 482 बनाम CrPC धारा 438 के अंतर्गत अग्रिम ज़मानत चेकलिस्ट',
    },
    practiceSummary: {
      en: 'Synthetic editorial workflow template showing how a Punjab & Haryana High Court anticipatory-bail practice note is staged for 4-part Sole-Owner verification before publication.',
      pa: 'ਨਕਲੀ ਸੰਪਾਦਕੀ ਡੈਮੋ ਜੋ ਦਰਸਾਉਂਦਾ ਹੈ ਕਿ ਪੰਜਾਬ ਅਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ ਅਗਾਊਂ ਜ਼ਮਾਨਤ ਨੋਟ ਨੂੰ ਪ੍ਰਕਾਸ਼ਨ ਤੋਂ ਪਹਿਲਾਂ 4-ਭਾਗ ਪ੍ਰਮਾਣੀਕਰਨ ਲਈ ਕਿਵੇਂ ਤਿਆਰ ਕੀਤਾ ਜਾਂਦਾ ਹੈ।',
      hi: 'कृत्रिम संपादकीय डेमो जो दर्शाता है कि प्रकाशन से पूर्व पंजाब एवं हरियाणा उच्च न्यायालय अग्रिम ज़मानत नोट का 4-भाग सत्यापन कैसे किया जाता है।',
    },
    punjabPracticeNote: {
      en: 'Cross-check FIR registration date (pre- or post-1 July 2024) and confirm transitional savings under BNSS Section 531 before drafting in Chandigarh or Sangrur Sessions.',
      pa: 'ਚੰਡੀਗੜ੍ਹ ਜਾਂ ਸੰਗਰੂਰ ਸੈਸ਼ਨਜ਼ ਵਿੱਚ ਡਰਾਫਟ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ FIR ਦੀ ਮਿਤੀ (1 ਜੁਲਾਈ 2024 ਤੋਂ ਪਹਿਲਾਂ ਜਾਂ ਬਾਅਦ) ਅਤੇ BNSS ਧਾਰਾ 531 ਦੀ ਜਾਂਚ ਕਰੋ।',
      hi: 'चंडीगढ़ या संगरूर सत्र न्यायालय में प्रारूपण से पूर्व FIR तिथि (1 जुलाई 2024 से पूर्व या पश्चात) तथा BNSS धारा 531 की पुष्टि करें।',
    },
    officialPortalUrl: 'https://highcourtchd.gov.in/',
    draftPreparedDate: '2026-12-20',
    linkedStatutoryMappingIds: ['map-crpc-438-bnss-482'],
    linkedCaseIds: ['prec-sample-bail-checklist', 'synth-demo-sangrur-bail-482'],
    verification: {
      officialSourceUrl: 'https://highcourtchd.gov.in/',
      documentVerified: true,
      caseIdentityVerified: false,
      relevantParagraphsVerified: false,
      subsequentTreatmentChecked: false,
      verifiedParagraphRefs: [],
      reviewerId: 'pending-sole-owner',
      reviewedAt: '',
    },
  },
  {
    id: 'update-demo-phhc-quashing-02',
    syntheticDemoRecord: true,
    syntheticBanner: SYNTHETIC_BANNER,
    court: 'phhc',
    topics: ['quashing', 'bns-bnss-bsa-transition'],
    editorialStage: 'draft',
    precedentTreatment: 'unverified',
    headline: {
      en: '[Demo Template] Inherent Quashing Petition Filing Audit (CrPC 482 / BNSS 528) & Compromise Verification',
      pa: '[ਡੈਮੋ ਟੈਂਪਲੇਟ] FIR ਰੱਦ ਕਰਨ ਦੀ ਪਟੀਸ਼ਨ (CrPC 482 / BNSS 528) ਅਤੇ ਸਮਝੌਤਾ ਜਾਂਚ',
      hi: '[डेमो टेम्पलेट] FIR निरस्तीकरण याचिका (CrPC 482 / BNSS 528) एवं समझौता सत्यापन ऑडिट',
    },
    practiceSummary: {
      en: 'Synthetic editorial draft illustrating High Court compromise-quashing procedural checkpoints, statement recording before the Illaqa Magistrate, and mandatory verification gates.',
      pa: 'ਨਕਲੀ ਸੰਪਾਦਕੀ ਡਰਾਫਟ ਜੋ ਹਾਈ ਕੋਰਟ ਵਿੱਚ ਸਮਝੌਤੇ ਰਾਹੀਂ FIR ਰੱਦ ਕਰਨ ਅਤੇ ਇਲਾਕਾ ਮੈਜਿਸਟ੍ਰੇਟ ਸਾਹਮਣੇ ਬਿਆਨ ਦਰਜ ਕਰਨ ਦੇ ਕਦਮ ਦਿਖਾਉਂਦਾ ਹੈ।',
      hi: 'कृत्रिम संपादकीय ड्राफ्ट जो उच्च न्यायालय में समझौते से FIR निरस्तीकरण व इलाका मजिस्ट्रेट के समक्ष बयान दर्ज करने के बिंदु दर्शाता है।',
    },
    punjabPracticeNote: {
      en: 'Always verify whether non-compoundable offences or pending proclamation proceedings bar compromise quashing before advising parties in Punjab.',
      pa: 'ਪੰਜਾਬ ਵਿੱਚ ਪਾਰਟੀਆਂ ਨੂੰ ਸਲਾਹ ਦੇਣ ਤੋਂ ਪਹਿਲਾਂ ਗੈਰ-ਸਮਝੌਤਾਯੋਗ ਅਪਰਾਧਾਂ ਜਾਂ ਭਗੌੜਾ ਕਾਰਵਾਈ ਦੀ ਸਥਿਤੀ ਜ਼ਰੂਰ ਜਾਂਚੋ।',
      hi: 'पंजाब में पक्षकारों को परामर्श देने से पहले गैर-शमनीय अपराधों या उद्घोषणा कार्यवाही की स्थिति अवश्य जाँचें।',
    },
    officialPortalUrl: 'https://highcourtchd.gov.in/',
    draftPreparedDate: '2026-12-20',
    linkedStatutoryMappingIds: ['map-crpc-154-bnss-173', 'map-ipc-415-420-bns-318'],
    linkedCaseIds: ['prec-sample-bail-checklist'],
    verification: {
      officialSourceUrl: 'https://highcourtchd.gov.in/',
      documentVerified: false,
      caseIdentityVerified: false,
      relevantParagraphsVerified: false,
      subsequentTreatmentChecked: false,
      verifiedParagraphRefs: [],
      reviewerId: 'pending-sole-owner',
      reviewedAt: '',
    },
  },
  {
    id: 'update-demo-sci-ndps-03',
    syntheticDemoRecord: true,
    syntheticBanner: SYNTHETIC_BANNER,
    court: 'supreme-court',
    topics: ['ndps', 'bail'],
    editorialStage: 'legal_review',
    precedentTreatment: 'no_negative_treatment_found',
    headline: {
      en: '[Demo Template] NDPS Section 37 Twin Conditions & Section 52A Sampling Compliance Review',
      pa: '[ਡੈਮੋ ਟੈਂਪਲੇਟ] NDPS ਧਾਰਾ 37 ਦੀਆਂ ਸ਼ਰਤਾਂ ਅਤੇ ਧਾਰਾ 52A ਸੈਂਪਲਿੰਗ ਪਾਲਣਾ ਸਮੀਖਿਆ',
      hi: '[डेमो टेम्पलेट] NDPS धारा 37 की दोहरी शर्तें एवं धारा 52A नमूनाकरण अनुपालन समीक्षा',
    },
    practiceSummary: {
      en: 'Synthetic Supreme Court intelligence brief template tracking how commercial-quantity NDPS bail arguments and Magistrate-certified sampling inventories are verified before release.',
      pa: 'ਨਕਲੀ ਸੁਪਰੀਮ ਕੋਰਟ ਸੰਖੇਪ ਟੈਂਪਲੇਟ ਜੋ NDPS ਵਪਾਰਕ ਮਾਤਰਾ ਜ਼ਮਾਨਤ ਅਤੇ ਮੈਜਿਸਟ੍ਰੇਟ-ਪ੍ਰਮਾਣਿਤ ਸੈਂਪਲਿੰਗ ਜਾਂਚ ਦੀ ਪ੍ਰਕਿਰਿਆ ਦਿਖਾਉਂਦਾ ਹੈ।',
      hi: 'कृत्रिम सर्वोच्च न्यायालय सार टेम्पलेट जो NDPS वाणिज्यिक मात्रा ज़मानत व मजिस्ट्रेट-प्रमाणित नमूनाकरण अनुपालन की सत्यापन प्रक्रिया दर्शाता है।',
    },
    punjabPracticeNote: {
      en: 'For Sangrur Special Judge (NDPS) matters, inspect Form M-29, Malkhana Register No. 19, and Section 52A inventory certification timestamps side by side.',
      pa: 'ਸੰਗਰੂਰ ਸਪੈਸ਼ਲ ਜੱਜ (NDPS) ਕੇਸਾਂ ਵਿੱਚ ਫਾਰਮ M-29, ਮਾਲਖਾਨਾ ਰਜਿਸਟਰ ਨੰ. 19 ਅਤੇ ਧਾਰਾ 52A ਸੂਚੀ ਪ੍ਰਮਾਣੀਕਰਨ ਦੀ ਤੁਲਨਾ ਕਰੋ।',
      hi: 'संगरूर विशेष न्यायाधीश (NDPS) मामलों में फॉर्म M-29, मालखाना रजिस्टर संख्या 19 तथा धारा 52A सूची प्रमाणन की तुलना करें।',
    },
    officialPortalUrl: 'https://main.sci.gov.in/',
    draftPreparedDate: '2026-12-20',
    linkedStatutoryMappingIds: ['map-iea-25-27-bsa-23'],
    linkedCaseIds: ['synth-demo-phhc-db-bsa-23'],
    verification: {
      officialSourceUrl: 'https://main.sci.gov.in/',
      documentVerified: true,
      caseIdentityVerified: true,
      relevantParagraphsVerified: false,
      subsequentTreatmentChecked: false,
      verifiedParagraphRefs: [],
      reviewerId: 'pending-sole-owner',
      reviewedAt: '',
    },
  },
  {
    id: 'update-demo-sci-electronic-04',
    syntheticDemoRecord: true,
    syntheticBanner: SYNTHETIC_BANNER,
    court: 'supreme-court',
    topics: ['electronic-evidence', 'bns-bnss-bsa-transition'],
    editorialStage: 'legal_review',
    precedentTreatment: 'distinguished',
    headline: {
      en: '[Demo Template] Electronic Record Admissibility: BSA Section 63 Hash & Schedule Certificate vs IEA Section 65B',
      pa: '[ਡੈਮੋ ਟੈਂਪਲੇਟ] ਇਲੈਕਟ੍ਰਾਨਿਕ ਸਬੂਤ: BSA ਧਾਰਾ 63 ਹੈਸ਼ ਅਤੇ ਸਰਟੀਫਿਕੇਟ ਬਨਾਮ IEA ਧਾਰਾ 65B',
      hi: '[डेमो टेम्पलेट] इलेक्ट्रॉनिक साक्ष्य ग्राह्यता: BSA धारा 63 हैश व प्रमाणपत्र बनाम IEA धारा 65B',
    },
    practiceSummary: {
      en: 'Synthetic editorial update demonstrating substantive BSA Section 63 changes—including mandatory hash-value certification and expert Part-B sign-off—awaiting Sole-Owner verification.',
      pa: 'ਨਕਲੀ ਸੰਪਾਦਕੀ ਅੱਪਡੇਟ ਜੋ BSA ਧਾਰਾ 63 ਦੀਆਂ ਮੁੱਖ ਤਬਦੀਲੀਆਂ (ਹੈਸ਼ ਵੈਲਿਊ ਅਤੇ ਮਾਹਿਰ ਸਰਟੀਫਿਕੇਟ) ਨੂੰ ਦਰਸਾਉਂਦਾ ਹੈ।',
      hi: 'कृत्रिम संपादकीय अपडेट जो BSA धारा 63 के महत्वपूर्ण बदलावों (हैश मान व विशेषज्ञ प्रमाणपत्र) को दर्शाता है।',
    },
    punjabPracticeNote: {
      en: 'When challenging CCTV, CDR, or WhatsApp exhibits in Punjab trials, check whether both Part A (custodian) and Part B (expert) of the BSA Schedule certificate are enclosed.',
      pa: 'ਪੰਜਾਬ ਟ੍ਰਾਇਲਾਂ ਵਿੱਚ CCTV, CDR ਜਾਂ WhatsApp ਸਬੂਤਾਂ ਲਈ BSA ਸ਼ਡਿਊਲ ਸਰਟੀਫਿਕੇਟ ਦੇ ਭਾਗ A ਅਤੇ ਭਾਗ B ਦੋਵਾਂ ਦੀ ਜਾਂਚ ਕਰੋ।',
      hi: 'पंजाब विचारण में CCTV, CDR या WhatsApp प्रदर्शन हेतु BSA अनुसूची प्रमाणपत्र के भाग A और भाग B दोनों की जाँच करें।',
    },
    officialPortalUrl: 'https://main.sci.gov.in/',
    draftPreparedDate: '2026-12-20',
    linkedStatutoryMappingIds: ['map-iea-65b-bsa-63'],
    linkedCaseIds: ['synth-demo-phhc-db-bsa-23'],
    verification: {
      officialSourceUrl: 'https://main.sci.gov.in/',
      documentVerified: true,
      caseIdentityVerified: true,
      relevantParagraphsVerified: true,
      subsequentTreatmentChecked: false,
      verifiedParagraphRefs: ['Demo Para Ref Pending'],
      reviewerId: 'pending-sole-owner',
      reviewedAt: '',
    },
  },
  {
    id: 'update-demo-sangrur-remand-05',
    syntheticDemoRecord: true,
    syntheticBanner: SYNTHETIC_BANNER,
    court: 'sangrur-sunam-district',
    topics: ['bail', 'bns-bnss-bsa-transition'],
    editorialStage: 'draft',
    precedentTreatment: 'unverified',
    headline: {
      en: '[Demo Template] Sunam SDJM & Sangrur Duty Magistrate First-Remand Checklist under BNSS Section 187',
      pa: '[ਡੈਮੋ ਟੈਂਪਲੇਟ] ਸੁਨਾਮ SDJM ਅਤੇ ਸੰਗਰੂਰ ਡਿਊਟੀ ਮੈਜਿਸਟ੍ਰੇਟ BNSS ਧਾਰਾ 187 ਰਿਮਾਂਡ ਚੈੱਕਲਿਸਟ',
      hi: '[डेमो टेम्पलेट] सुनाम SDJM एवं संगरूर ड्यूटी मजिस्ट्रेट BNSS धारा 187 रिमांड चेकलिस्ट',
    },
    practiceSummary: {
      en: 'Synthetic district-practice brief showing how local remand, medical-examination, and grounds-of-arrest compliance updates are staged for official eCourts verification.',
      pa: 'ਨਕਲੀ ਜ਼ਿਲ੍ਹਾ-ਅਭਿਆਸ ਨੋਟ ਜੋ ਰਿਮਾਂਡ, ਮੈਡੀਕਲ ਜਾਂਚ ਅਤੇ ਗ੍ਰਿਫ਼ਤਾਰੀ ਦੇ ਆਧਾਰ ਦੀ ਪਾਲਣਾ ਨੂੰ ਦਰਸਾਉਂਦਾ ਹੈ।',
      hi: 'कृत्रिम ज़िला-अभ्यास नोट जो रिमांड, चिकित्सीय परीक्षण व गिरफ्तारी के आधार के अनुपालन को दर्शाता है।',
    },
    punjabPracticeNote: {
      en: 'Record written grounds-of-arrest service time and check staggered police-custody limits before opposing remand at Sunam Sub-Divisional Judicial Magistrate Court.',
      pa: 'ਸੁਨਾਮ SDJM ਅਦਾਲਤ ਵਿੱਚ ਰਿਮਾਂਡ ਦਾ ਵਿਰੋਧ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਗ੍ਰਿਫ਼ਤਾਰੀ ਦੇ ਲਿਖਤੀ ਕਾਰਨ ਦੇਣ ਦਾ ਸਮਾਂ ਜ਼ਰੂਰ ਨੋਟ ਕਰੋ।',
      hi: 'सुनाम SDJM न्यायालय में रिमांड विरोध से पहले गिरफ्तारी के लिखित कारण देने का समय अवश्य दर्ज करें।',
    },
    officialPortalUrl: 'https://services.ecourts.gov.in/',
    draftPreparedDate: '2026-12-20',
    linkedStatutoryMappingIds: ['map-crpc-154-bnss-173', 'map-crpc-438-bnss-482'],
    linkedCaseIds: ['synth-demo-sangrur-bail-482'],
    verification: {
      officialSourceUrl: 'https://services.ecourts.gov.in/',
      documentVerified: false,
      caseIdentityVerified: false,
      relevantParagraphsVerified: false,
      subsequentTreatmentChecked: false,
      verifiedParagraphRefs: [],
      reviewerId: 'pending-sole-owner',
      reviewedAt: '',
    },
  },
  {
    id: 'update-demo-sangrur-trial-06',
    syntheticDemoRecord: true,
    syntheticBanner: SYNTHETIC_BANNER,
    court: 'sangrur-sunam-district',
    topics: ['electronic-evidence', 'ndps'],
    editorialStage: 'draft',
    precedentTreatment: 'unverified',
    headline: {
      en: '[Demo Template] Sangrur Sessions Trial Note: Video-Recorded Search & Seizure under BNSS Section 105',
      pa: '[ਡੈਮੋ ਟੈਂਪਲੇਟ] ਸੰਗਰੂਰ ਸੈਸ਼ਨਜ਼ ਟ੍ਰਾਇਲ ਨੋਟ: BNSS ਧਾਰਾ 105 ਅਧੀਨ ਵੀਡੀਓ-ਰਿਕਾਰਡਡ ਤਲਾਸ਼ੀ',
      hi: '[डेमो टेम्पलेट] संगरूर सत्र विचारण नोट: BNSS धारा 105 के तहत वीडियो-रिकॉर्डेड तलाशी व ज़ब्ती',
    },
    practiceSummary: {
      en: 'Synthetic trial-advocacy practice update demonstrating audio-visual search/seizure recording audit points under BNSS Section 105 and BSA Section 63 cross-examination.',
      pa: 'ਨਕਲੀ ਟ੍ਰਾਇਲ-ਅਭਿਆਸ ਅੱਪਡੇਟ ਜੋ BNSS ਧਾਰਾ 105 ਤਲਾਸ਼ੀ ਵੀਡੀਓ ਰਿਕਾਰਡਿੰਗ ਅਤੇ BSA ਧਾਰਾ 63 ਜਿਰ੍ਹਾ ਨੁਕਤੇ ਦਿਖਾਉਂਦਾ ਹੈ।',
      hi: 'कृत्रिम विचारण-अभ्यास अपडेट जो BNSS धारा 105 तलाशी वीडियो रिकॉर्डिंग एवं BSA धारा 63 प्रतिपरीक्षा बिंदु दर्शाता है।',
    },
    punjabPracticeNote: {
      en: 'Verify whether the audio-visual recording was forwarded without delay to the District Magistrate / SDJM and matched against the seizure memo timestamps.',
      pa: 'ਜਾਂਚ ਕਰੋ ਕਿ ਕੀ ਤਲਾਸ਼ੀ ਦੀ ਵੀਡੀਓ ਰਿਕਾਰਡਿੰਗ ਬਿਨਾਂ ਦੇਰੀ ਮੈਜਿਸਟ੍ਰੇਟ ਨੂੰ ਭੇਜੀ ਗਈ ਅਤੇ ਜ਼ਬਤੀ ਮੀਮੋ ਨਾਲ ਮੇਲ ਖਾਂਦੀ ਹੈ।',
      hi: 'जाँचें कि क्या तलाशी की वीडियो रिकॉर्डिंग बिना विलंब मजिस्ट्रेट को भेजी गई और ज़ब्ती मेमो के समय से मेल खाती है।',
    },
    officialPortalUrl: 'https://services.ecourts.gov.in/',
    draftPreparedDate: '2026-12-20',
    linkedStatutoryMappingIds: ['map-iea-65b-bsa-63', 'map-ipc-302-bns-103'],
    linkedCaseIds: ['synth-demo-phhc-db-bsa-23', 'synth-demo-sangrur-bail-482'],
    verification: {
      officialSourceUrl: 'https://services.ecourts.gov.in/',
      documentVerified: false,
      caseIdentityVerified: false,
      relevantParagraphsVerified: false,
      subsequentTreatmentChecked: false,
      verifiedParagraphRefs: [],
      reviewerId: 'pending-sole-owner',
      reviewedAt: '',
    },
  },
];

export function queryPunjabLegalUpdates(input: LegalUpdatesQueryInput = {}) {
  const storagePolicy = getLegalUpdatesStoragePolicy();
  const editorialPolicy = {
    goodLawForbidden: true,
    officialUrlAloneInsufficient: true,
    soleOwnerRequiredForVerification: true,
    stages: [...EDITORIAL_STAGES],
  };

  if (input.treatment && input.treatment.trim().toLowerCase() === 'good_law') {
    return {
      ok: false as const,
      errors: [
        'Status "good_law" is forbidden; use "unverified", "no_negative_treatment_found", or "positively_verified_with_evidence".',
      ],
      items: [] as PunjabLegalUpdateItem[],
      totalCount: 0,
      facets: {
        byCourt: {} as Record<string, number>,
        byTopic: {} as Record<string, number>,
        byStage: {} as Record<string, number>,
      },
      storagePolicy,
      editorialPolicy,
    };
  }

  const normalizedQ = input.q?.trim().toLowerCase() ?? '';
  const courtFilter = input.court?.trim() || '';
  const topicFilter = input.topic?.trim() || '';
  const stageFilter = input.editorialStage?.trim() || '';
  const mappingFilter = input.statutoryMappingId?.trim() || '';
  const caseFilter = input.caseId?.trim() || '';
  const treatmentFilter = input.treatment?.trim() || '';

  const filtered = PUNJAB_LEGAL_UPDATES.filter((item) => {
    if (courtFilter && courtFilter !== 'all' && item.court !== courtFilter) return false;
    if (
      topicFilter &&
      topicFilter !== 'all' &&
      !item.topics.includes(topicFilter as LegalUpdateTopic)
    ) {
      return false;
    }
    if (stageFilter && stageFilter !== 'all' && item.editorialStage !== stageFilter) return false;
    if (mappingFilter && !item.linkedStatutoryMappingIds.includes(mappingFilter)) return false;
    if (caseFilter && !item.linkedCaseIds.includes(caseFilter)) return false;
    if (treatmentFilter && treatmentFilter !== 'all' && item.precedentTreatment !== treatmentFilter) {
      return false;
    }

    if (normalizedQ) {
      const haystack = [
        item.id,
        item.headline.en,
        item.headline.pa,
        item.headline.hi,
        item.practiceSummary.en,
        item.practiceSummary.pa,
        item.practiceSummary.hi,
        item.punjabPracticeNote.en,
        ...item.topics,
        ...item.linkedStatutoryMappingIds,
        ...item.linkedCaseIds,
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(normalizedQ)) return false;
    }

    return true;
  });

  const byCourt: Record<string, number> = {};
  const byTopic: Record<string, number> = {};
  const byStage: Record<string, number> = {};

  for (const item of PUNJAB_LEGAL_UPDATES) {
    byCourt[item.court] = (byCourt[item.court] ?? 0) + 1;
    byStage[item.editorialStage] = (byStage[item.editorialStage] ?? 0) + 1;
    for (const topic of item.topics) {
      byTopic[topic] = (byTopic[topic] ?? 0) + 1;
    }
  }

  return {
    ok: true as const,
    errors: [] as string[],
    items: filtered,
    totalCount: filtered.length,
    facets: { byCourt, byTopic, byStage },
    storagePolicy,
    editorialPolicy,
  };
}

/**
 * Interactive 3-Stage Sole-Owner Editorial Verification Gate.
 * Strictly enforces lib/legal-verification.ts across transitions, 4-part proof,
 * precedent treatment (never good_law), and unencrypted localStorage blocking.
 */
export function evaluateLegalUpdatePublication(
  payload: LegalUpdatePublicationPayload
): LegalUpdatePublicationResult {
  const errors: string[] = [];
  const storagePolicy = getLegalUpdatesStoragePolicy();

  if (!payload || typeof payload !== 'object') {
    return {
      ok: false,
      errors: ['Missing legal update publication payload.'],
      resultingStage: 'draft',
      storagePolicy,
    };
  }

  if (!payload.updateId || !payload.updateId.trim()) {
    errors.push('updateId is required.');
  }

  if (payload.clientNoteForLocalStorage) {
    const storageCheck = canPersistToUnencryptedLocalStorage({
      recordType: 'client_note',
      containsConfidentialClientData: true,
      isEncrypted: false,
    });
    if (!storageCheck.allowed) {
      errors.push(storageCheck.reason);
    }
  }

  const treatmentCheck = validatePrecedentTreatment({
    status: payload.precedentTreatment,
    evidenceCount: payload.evidenceCount ?? 0,
    verification: payload.verification as FourPartVerificationRecord | undefined,
  });
  if (!treatmentCheck.ok) {
    errors.push(...treatmentCheck.errors);
  }

  const transitionCheck = canTransitionEditorialStage({
    from: payload.fromStage,
    to: payload.toStage,
    actorIsSoleOwner: Boolean(payload.actorIsSoleOwner),
    verification: payload.verification as FourPartVerificationRecord | undefined,
  });
  if (!transitionCheck.allowed) {
    errors.push(...transitionCheck.reasons);
  }

  if (payload.toStage === 'verified') {
    const fourPart = validateFourPartVerification(payload.verification);
    if (!fourPart.ok) {
      for (const err of fourPart.errors) {
        if (!errors.includes(err)) errors.push(err);
      }
    }
  }

  return {
    ok: errors.length === 0,
    errors,
    resultingStage: errors.length === 0 ? payload.toStage : payload.fromStage,
    storagePolicy,
  };
}
