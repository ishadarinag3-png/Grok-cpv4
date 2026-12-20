import type { LanguageMode } from '@/lib/legal-data';
import {
  canPersistToUnencryptedLocalStorage,
  evaluateBriefExportReadiness,
  validatePrecedentTreatment,
  type BriefExportReadiness,
  type EditorialStage,
  type OfflineStorageRecordType,
  type PrecedentTreatmentStatus,
  type StatutoryCorrespondenceCategory,
} from '@/lib/legal-verification';
import { STATUTORY_MAPPINGS } from '@/lib/statutory-comparison';
import { INDEXED_JUDGMENT_RECORDS } from '@/lib/judgment-search';
import { PRECEDENT_RELATIONSHIP_GRAPH } from '@/lib/precedent-intelligence';
import { PUNJAB_LEGAL_UPDATES } from '@/lib/punjab-legal-updates';
import { BILINGUAL_LEGAL_LEXICON } from '@/lib/legal-digests-bilingual';
import { DRAFTING_TEMPLATES_PHASE56 } from '@/lib/drafting-studio';
import { FICTIONAL_CASE_DOSSIERS } from '@/lib/fir-evidence-analysis';
import { SIMULATOR_SCENARIOS } from '@/lib/courtroom-simulator';

export type HubLanguageMode = LanguageMode | 'en-pa';

export interface LocalizedHubText {
  en: string;
  pa: string;
  hi: string;
}

export const PRACTICE_HUB_POLICY = Object.freeze({
  paidAiEnabled: false as const,
  paymentProcessingEnabled: false as const,
  goodLawAllowed: false as const,
  filingReadyAllowed: false as const,
  unencryptedClientNotesAllowed: false as const,
  realClientDataProcessingEnabled: false as const,
  storageMode: 'memory-only-non-sensitive-preferences' as const,
});

export const PRACTICE_HUB_DOMAINS = [
  'statutory_mapping',
  'judgment',
  'precedent',
  'punjab_update',
  'bilingual_term',
  'drafting_template',
  'fir_checklist',
  'courtroom_scenario',
] as const;

export type PracticeHubDomain = (typeof PRACTICE_HUB_DOMAINS)[number];

export const TOPIC_HUB_SLUGS = [
  'anticipatory-regular-bail',
  'fir-quashing-zero-fir',
  'ndps-recovery-procedure',
  'electronic-evidence-bsa-63',
  'trial-cross-examination',
] as const;

export type TopicHubSlug = (typeof TOPIC_HUB_SLUGS)[number];

export const DOMAIN_LABELS: Record<PracticeHubDomain, LocalizedHubText> = {
  statutory_mapping: {
    en: 'Statutes',
    pa: 'ਕਾਨੂੰਨੀ ਧਾਰਾਵਾਂ',
    hi: 'वैधानिक धाराएँ',
  },
  judgment: {
    en: 'Judgments',
    pa: 'ਫੈਸਲੇ',
    hi: 'निर्णय',
  },
  precedent: {
    en: 'Precedents',
    pa: 'ਨਜ਼ੀਰਾਂ',
    hi: 'पूर्वनिर्णय',
  },
  punjab_update: {
    en: 'Punjab Updates',
    pa: 'ਪੰਜਾਬ ਅਪਡੇਟਸ',
    hi: 'पंजाब अपडेट',
  },
  bilingual_term: {
    en: 'Punjabi-English',
    pa: 'ਪੰਜਾਬੀ-ਅੰਗਰੇਜ਼ੀ',
    hi: 'पंजाबी-अंग्रेज़ी',
  },
  drafting_template: {
    en: 'Drafting',
    pa: 'ਡਰਾਫਟਿੰਗ',
    hi: 'ड्राफ्टिंग',
  },
  fir_checklist: {
    en: 'FIR & Evidence',
    pa: 'FIR ਅਤੇ ਸਬੂਤ',
    hi: 'FIR व साक्ष्य',
  },
  courtroom_scenario: {
    en: 'Courtroom',
    pa: 'ਕੋਰਟਰੂਮ',
    hi: 'न्यायालय अभ्यास',
  },
};

export const PRACTICE_HUB_DISCLAIMER: LocalizedHubText = {
  en: 'Unified Cross-Academy Search & Topic Hubs aggregate CLPAV4 draft and synthetic training records. No item is ever marked good_law or filing-ready; independently verify every statute and official judgment on IndiaCode, Supreme Court of India, Punjab & Haryana High Court, and eCourts.',
  pa: 'ਇਹ ਯੂਨੀਫਾਈਡ ਖੋਜ ਅਤੇ ਟਾਪਿਕ ਹੱਬ CLPAV4 ਦੇ ਡਰਾਫਟ ਅਤੇ ਕਾਲਪਨਿਕ ਅਭਿਆਸ ਰਿਕਾਰਡਾਂ ਨੂੰ ਇਕੱਠਾ ਕਰਦਾ ਹੈ। ਕੋਈ ਵੀ ਰਿਕਾਰਡ good_law ਜਾਂ ਦਾਇਰ ਕਰਨ ਲਈ ਤਿਆਰ (filing-ready) ਨਹੀਂ ਹੈ; ਅਧਿਕਾਰਤ ਸਰੋਤਾਂ ਤੋਂ ਸੁਤੰਤਰ ਤਸਦੀਕ ਲਾਜ਼ਮੀ ਹੈ।',
  hi: 'यह एकीकृत खोज एवं टॉपिक हब CLPAV4 के ड्राफ्ट और कृत्रिम प्रशिक्षण रिकॉर्ड एकत्रित करता है। कोई भी आइटम good_law या दाखिल करने हेतु तैयार नहीं है; आधिकारिक न्यायालय पोर्टल से स्वतंत्र सत्यापन अनिवार्य है।',
};

export interface CrossAcademySearchItem {
  id: string;
  domain: PracticeHubDomain;
  title: LocalizedHubText;
  subtitle: LocalizedHubText;
  summary: LocalizedHubText;
  href: string;
  verificationStatus: PrecedentTreatmentStatus;
  editorialStage: EditorialStage;
  isSyntheticDemo: boolean;
  statusBadge: string;
  correspondenceType?: StatutoryCorrespondenceCategory;
  statuteRefs: string[];
  topicHubs: TopicHubSlug[];
  searchTokens: string;
}

export interface CrossAcademySearchOptions {
  query?: string;
  domain?: PracticeHubDomain | 'all';
  hub?: TopicHubSlug | 'all';
  language?: HubLanguageMode;
}

export interface CrossAcademySearchResult {
  items: CrossAcademySearchItem[];
  totalIndexed: number;
  totalMatched: number;
  facetCounts: Record<PracticeHubDomain | 'all', number>;
  activeQuery: string;
  activeDomain: PracticeHubDomain | 'all';
  activeHub: TopicHubSlug | 'all';
  policy: typeof PRACTICE_HUB_POLICY;
}

export interface TopicHubBlueprint {
  slug: TopicHubSlug;
  title: LocalizedHubText;
  subtitle: LocalizedHubText;
  punjabCourtFocus: LocalizedHubText;
  keyStatutes: string[];
  practiceChecklist: LocalizedHubText[];
  primaryModuleHref: string;
}

export interface CriminalPracticeTopicHubSummary extends TopicHubBlueprint {
  totalResources: number;
  countsByDomain: Record<PracticeHubDomain, number>;
}

export interface CriminalPracticeTopicHubDetail extends CriminalPracticeTopicHubSummary {
  statutoryMappings: CrossAcademySearchItem[];
  judgments: CrossAcademySearchItem[];
  precedents: CrossAcademySearchItem[];
  punjabUpdates: CrossAcademySearchItem[];
  bilingualTerms: CrossAcademySearchItem[];
  draftingTemplates: CrossAcademySearchItem[];
  firChecklists: CrossAcademySearchItem[];
  courtroomScenarios: CrossAcademySearchItem[];
  allItems: CrossAcademySearchItem[];
}

export interface TopicHubStudyPackInput {
  hubSlug: string;
  language?: HubLanguageMode;
  recordType?: OfflineStorageRecordType;
  containsConfidentialClientData?: boolean;
  isEncrypted?: boolean;
  paidAiEnabled?: boolean;
  paymentProcessingEnabled?: boolean;
  filingReady?: boolean;
  assertGoodLaw?: boolean;
  treatmentStatus?: string;
}

export interface TopicHubStudyPack {
  packId: string;
  compiledAtIso: string;
  language: HubLanguageMode;
  syntheticDemoBadge: 'DRAFT · SYNTHETIC DEMO · NOT FILING-READY';
  hub: CriminalPracticeTopicHubDetail;
  exportReadiness: BriefExportReadiness;
  policy: typeof PRACTICE_HUB_POLICY;
}

export interface TopicHubStudyPackResult {
  ok: boolean;
  error?: string;
  studyPack?: TopicHubStudyPack;
  policy: typeof PRACTICE_HUB_POLICY;
}

export function formatHubLocalizedText(
  text: LocalizedHubText,
  language: HubLanguageMode = 'bilingual'
): string {
  if (language === 'en') return text.en;
  if (language === 'pa') return text.pa;
  if (language === 'hi') return text.hi;
  return text.en + ' · ' + text.pa;
}

function normalizeTokenText(input: string): string {
  return input
    .toLowerCase()
    .replace(/[.,;:()[\]{}'"’‘/\\-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function safeVerificationStatus(raw: string | undefined): PrecedentTreatmentStatus {
  if (!raw || raw === 'good_law') {
    return 'unverified';
  }
  const check = validatePrecedentTreatment({
    status: raw,
    evidenceCount: 1,
  });
  if (raw === 'positively_verified_with_evidence') {
    return 'no_negative_treatment_found';
  }
  return check.ok ? (raw as PrecedentTreatmentStatus) : 'unverified';
}

function makeStatusBadge(stage: EditorialStage, isSyntheticDemo: boolean): string {
  const stageLabel =
    stage === 'legal_review'
      ? 'LEGAL REVIEW'
      : stage === 'verified'
        ? 'VERIFIED'
        : 'DRAFT';
  return isSyntheticDemo ? stageLabel + ' · SYNTHETIC DEMO' : stageLabel + ' · UNVERIFIED';
}

function inferTopicHubs(text: string): TopicHubSlug[] {
  const hay = normalizeTokenText(text);
  const hubs = new Set<TopicHubSlug>();

  if (
    /\b(438|439|482|483|bail|anticipatory|regular bail|remand|arrest|custody|zamanat|ਜ਼ਮਾਨਤ)\b/.test(
      hay
    )
  ) {
    hubs.add('anticipatory-regular-bail');
  }
  if (
    /\b(154|173|528|482 crpc|fir|zero fir|e fir|quash|quashing|compounding|rapat|razinama|ਰੱਦ|ਰਾਜ਼ੀਨਾਮਾ|ਐਫ ਆਈ ਆਰ)\b/.test(
      hay
    )
  ) {
    hubs.add('fir-quashing-zero-fir');
  }
  if (
    /\b(ndps|52a|50 ndps|42 ndps|recovery|seizure|contraband|sampling|fard|ਬਰਾਮਦਗੀ|ਮਕਬੂਜ਼ਗੀ|23 bsa|27 iea)\b/.test(
      hay
    )
  ) {
    hubs.add('ndps-recovery-procedure');
  }
  if (
    /\b(63 bsa|bsa 63|sec 63|section 63|65b|electronic|cctv|hash|upi|digital|certificate|ਇਲੈਕਟ੍ਰਾਨਿਕ)\b/.test(
      hay
    )
  ) {
    hubs.add('electronic-evidence-bsa-63');
  }
  if (
    /\b(148 bsa|180 bnss|161 crpc|162 crpc|cross exam|cross examination|contradiction|witness|trial|challan|charge sheet|ਜਿਰਾਹ|ਚਲਾਨ|discrepanc)\b/.test(
      hay
    )
  ) {
    hubs.add('trial-cross-examination');
  }

  return Array.from(hubs);
}

const TOPIC_HUB_BLUEPRINTS: readonly TopicHubBlueprint[] = [
  {
    slug: 'anticipatory-regular-bail',
    title: {
      en: 'Anticipatory & Regular Bail (BNSS s. 482 / 483)',
      pa: 'ਅਗਾਊਂ ਅਤੇ ਨਿਯਮਤ ਜ਼ਮਾਨਤ (BNSS ਧਾਰਾ 482 / 483)',
      hi: 'अग्रिम व नियमित ज़मानत (BNSS धारा 482 / 483)',
    },
    subtitle: {
      en: 'Pre-arrest protection, remand opposition, transitional CrPC s. 438/439 vs BNSS s. 482/483 regime, and Sangrur Sessions / P&H High Court bail practice.',
      pa: 'ਗ੍ਰਿਫ਼ਤਾਰੀ ਤੋਂ ਪਹਿਲਾਂ ਸੁਰੱਖਿਆ, ਰਿਮਾਂਡ ਵਿਰੋਧ, CrPC 438/439 ਬਨਾਮ BNSS 482/483 ਅਤੇ ਸੰਗਰੂਰ ਸੈਸ਼ਨ / ਪੰਜਾਬ ਅਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ ਅਭਿਆਸ।',
      hi: 'गिरफ्तारी-पूर्व संरक्षण, रिमांड विरोध, CrPC 438/439 बनाम BNSS 482/483 तथा संगरूर सत्र व पंजाब एवं हरियाणा उच्च न्यायालय अभ्यास।',
    },
    punjabCourtFocus: {
      en: 'Punjab & Haryana High Court (Chandigarh), Sangrur Sessions Division & Sunam SDJM Court Complex',
      pa: 'ਪੰਜਾਬ ਅਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ (ਚੰਡੀਗੜ੍ਹ), ਸੰਗਰੂਰ ਸੈਸ਼ਨ ਡਿਵੀਜ਼ਨ ਅਤੇ ਸੁਨਾਮ ਅਦਾਲਤ',
      hi: 'पंजाब एवं हरियाणा उच्च न्यायालय (चंडीगढ़), संगरूर सत्र मंडल एवं सुनाम न्यायालय',
    },
    keyStatutes: [
      'Sec. 482 BNSS, 2023 (corresp. Sec. 438 CrPC)',
      'Sec. 483 BNSS, 2023 (corresp. Sec. 439 CrPC)',
      'Sec. 35 & 187 BNSS (Arrest & Remand)',
      'Sec. 531 BNSS (Transitional Savings)',
    ],
    practiceChecklist: [
      {
        en: 'Verify FIR registration date to determine CrPC 1973 vs BNSS 2023 applicability under Sec. 531 BNSS.',
        pa: 'ਧਾਰਾ 531 BNSS ਅਧੀਨ CrPC 1973 ਬਨਾਮ BNSS 2023 ਦੀ ਲਾਗੂਤਾ ਲਈ FIR ਦੀ ਮਿਤੀ ਤਸਦੀਕ ਕਰੋ।',
        hi: 'धारा 531 BNSS के तहत CrPC 1973 बनाम BNSS 2023 की प्रयोज्यता हेतु FIR तिथि सत्यापित करें।',
      },
      {
        en: 'Check prior Sessions Court rejection order, custody certificate, and criminal antecedents disclosure.',
        pa: 'ਸੈਸ਼ਨ ਅਦਾਲਤ ਦਾ ਰੱਦ ਕਰਨ ਦਾ ਹੁਕਮ, ਹਿਰਾਸਤ ਸਰਟੀਫਿਕੇਟ ਅਤੇ ਪਿਛਲੇ ਰਿਕਾਰਡ ਦਾ ਵੇਰਵਾ ਜਾਂਚੋ।',
        hi: 'सत्र न्यायालय का निरस्तीकरण आदेश, हिरासत प्रमाणपत्र एवं पूर्व आपराधिक इतिहास जांचें।',
      },
      {
        en: 'Prepare interim-protection joining-investigation undertaking and surety readiness for Sangrur / P&H HC.',
        pa: 'ਅੰਤਰਿਮ ਸੁਰੱਖਿਆ, ਤਫ਼ਤੀਸ਼ ਵਿੱਚ ਸ਼ਾਮਲ ਹੋਣ ਦੀ ਬੇਨਤੀ ਅਤੇ ਜ਼ਮਾਨਤੀ ਪ੍ਰਬੰਧ ਤਿਆਰ ਰੱਖੋ।',
        hi: 'अंतरिम संरक्षण, जांच में शामिल होने का वचन और ज़मानतदार की तैयारी रखें।',
      },
    ],
    primaryModuleHref: '/drafting-studio',
  },
  {
    slug: 'fir-quashing-zero-fir',
    title: {
      en: 'FIR Registration, Zero-FIR & High Court Quashing (BNSS s. 173 / 528)',
      pa: 'FIR ਦਰਜ ਕਰਨਾ, ਜ਼ੀਰੋ-FIR ਅਤੇ ਹਾਈ ਕੋਰਟ ਰੱਦ ਕਰਨਾ (BNSS 173 / 528)',
      hi: 'FIR पंजीकरण, जीरो-FIR व उच्च न्यायालय निरस्तीकरण (BNSS 173 / 528)',
    },
    subtitle: {
      en: 'Cognizable information, Zero-FIR / e-FIR safeguards, preliminary enquiry timelines, compromise quashing, and inherent jurisdiction under BNSS s. 528 / CrPC s. 482.',
      pa: 'ਜ਼ੀਰੋ-FIR / e-FIR ਸੁਰੱਖਿਆ, ਮੁੱਢਲੀ ਜਾਂਚ, ਰਾਜ਼ੀਨਾਮਾ ਆਧਾਰਿਤ ਰੱਦ ਕਰਨਾ ਅਤੇ BNSS 528 / CrPC 482 ਅਧੀਨ ਅਧਿਕਾਰ ਖੇਤਰ।',
      hi: 'जीरो-FIR / e-FIR सुरक्षा, प्रारंभिक जांच, समझौता आधारित निरस्तीकरण तथा BNSS 528 / CrPC 482 अधिकार क्षेत्र।',
    },
    punjabCourtFocus: {
      en: 'Punjab & Haryana High Court (Quashing Bench) & Sangrur / Sunam Police Station Jurisdiction',
      pa: 'ਪੰਜਾਬ ਅਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ (ਰੱਦ ਕਰਨ ਵਾਲੀ ਬੈਂਚ) ਅਤੇ ਸੰਗਰੂਰ / ਸੁਨਾਮ ਥਾਣਾ ਖੇਤਰ',
      hi: 'पंजाब एवं हरियाणा उच्च न्यायालय (निरस्तीकरण पीठ) तथा संगरूर / सुनाम थाना क्षेत्र',
    },
    keyStatutes: [
      'Sec. 173 BNSS, 2023 (corresp. Sec. 154 CrPC — FIR / Zero-FIR / e-FIR)',
      'Sec. 528 BNSS, 2023 (corresp. Sec. 482 CrPC — Inherent Powers)',
      'Sec. 359 BNSS (Compounding of Offences)',
    ],
    practiceChecklist: [
      {
        en: 'Examine FIR delay, DDR / Roznamcha entry timing, and jurisdictional transfer in Zero-FIR cases.',
        pa: 'FIR ਵਿੱਚ ਦੇਰੀ, ਰੋਜ਼ਨਾਮਚਾ (DDR) ਸਮਾਂ ਅਤੇ ਜ਼ੀਰੋ-FIR ਤਬਾਦਲੇ ਦੀ ਜਾਂਚ ਕਰੋ।',
        hi: 'FIR विलंब, रोजनामचा (DDR) समय और जीरो-FIR स्थानांतरण की जांच करें।',
      },
      {
        en: 'Confirm whether offences are heinous / non-compoundable before drafting compromise quashing under BNSS s. 528.',
        pa: 'BNSS 528 ਅਧੀਨ ਰਾਜ਼ੀਨਾਮਾ ਰੱਦ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਗੰਭੀਰ ਅਪਰਾਧਾਂ ਦੀਆਂ ਸੀਮਾਵਾਂ ਤਸਦੀਕ ਕਰੋ।',
        hi: 'BNSS 528 के अंतर्गत समझौता निरस्तीकरण से पूर्व गंभीर अपराधों की सीमाएं सत्यापित करें।',
      },
      {
        en: 'Attach certified FIR copy, English translation of Gurmukhi vernacular, and status of challan / trial.',
        pa: 'ਤਸਦੀਕਸ਼ੁਦਾ FIR ਕਾਪੀ, ਗੁਰਮੁਖੀ ਤੋਂ ਅੰਗਰੇਜ਼ੀ ਅਨੁਵਾਦ ਅਤੇ ਚਲਾਨ ਸਥਿਤੀ ਨੱਥੀ ਕਰੋ।',
        hi: 'प्रमाणित FIR प्रति, गुरुमुखी से अंग्रेज़ी अनुवाद एवं चालान की स्थिति संलग्न करें।',
      },
    ],
    primaryModuleHref: '/law-comparison',
  },
  {
    slug: 'ndps-recovery-procedure',
    title: {
      en: 'NDPS Recovery, Search Safeguards & Seizure Memos',
      pa: 'NDPS ਬਰਾਮਦਗੀ, ਤਲਾਸ਼ੀ ਸੁਰੱਖਿਆ ਅਤੇ ਫ਼ਰਦ ਮਕਬੂਜ਼ਗੀ',
      hi: 'NDPS बरामदगी, तलाशी सुरक्षा व जब्ती मेमो प्रक्रिया',
    },
    subtitle: {
      en: 'Mandatory search safeguards, inventory and representative sampling under Sec. 52A NDPS, recovery memo (Fard Makboozgi) defects, and Sec. 23 BSA discovery scrutiny.',
      pa: 'ਲਾਜ਼ਮੀ ਤਲਾਸ਼ੀ ਸੁਰੱਖਿਆ, ਧਾਰਾ 52A NDPS ਅਧੀਨ ਸੈਂਪਲਿੰਗ, ਬਰਾਮਦਗੀ ਮੀਮੋ (ਫ਼ਰਦ ਮਕਬੂਜ਼ਗੀ) ਤਰੁੱਟੀਆਂ ਅਤੇ ਧਾਰਾ 23 BSA ਜਾਂਚ।',
      hi: 'अनिवार्य तलाशी सुरक्षा, धारा 52A NDPS के अंतर्गत नमूनाकरण, बरामदगी मेमो त्रुटियां और धारा 23 BSA परीक्षण।',
    },
    punjabCourtFocus: {
      en: 'Special NDPS Courts (Sangrur), Sunam SDJM Magistrate Certification & P&H High Court',
      pa: 'ਸਪੈਸ਼ਲ NDPS ਅਦਾਲਤ (ਸੰਗਰੂਰ), ਸੁਨਾਮ ਮੈਜਿਸਟ੍ਰੇਟ ਤਸਦੀਕ ਅਤੇ ਪੰਜਾਬ ਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ',
      hi: 'विशेष NDPS न्यायालय (संगरूर), सुनाम मजिस्ट्रेट प्रमाणन एवं पंजाब व हरियाणा उच्च न्यायालय',
    },
    keyStatutes: [
      'Sec. 42 & 50 NDPS Act, 1985 (Information & Personal Search)',
      'Sec. 52A NDPS Act, 1985 (Magistrate Inventory & Representative Sampling)',
      'Sec. 23 BSA, 2023 (corresp. Sec. 25–27 IEA — Discovery Statements)',
    ],
    practiceChecklist: [
      {
        en: 'Audit Magistrate certification under Sec. 52A NDPS, seal impressions, and Malkhana register (Register No. 19) chain.',
        pa: 'ਧਾਰਾ 52A NDPS ਅਧੀਨ ਮੈਜਿਸਟ੍ਰੇਟ ਤਸਦੀਕ, ਮੋਹਰਾਂ ਅਤੇ ਮਾਲਖ਼ਾਨਾ ਰਜਿਸਟਰ ਨੰ. 19 ਦੀ ਲੜੀ ਜਾਂਚੋ।',
        hi: 'धारा 52A NDPS के तहत मजिस्ट्रेट प्रमाणन, मुहरों और मालखाना रजिस्टर नं. 19 की श्रृंखला जांचें।',
      },
      {
        en: 'Compare recovery memo (Fard Makboozgi) weight, independent witness presence, and CFSL dispatch delay.',
        pa: 'ਬਰਾਮਦਗੀ ਮੀਮੋ ਵਿੱਚ ਵਜ਼ਨ, ਸੁਤੰਤਰ ਗਵਾਹ ਦੀ ਮੌਜੂਦਗੀ ਅਤੇ CFSL ਭੇਜਣ ਵਿੱਚ ਦੇਰੀ ਦੀ ਤੁਲਨਾ ਕਰੋ।',
        hi: 'बरामदगी मेमो में वजन, स्वतंत्र गवाह की उपस्थिति और CFSL प्रेषण विलंब की तुलना करें।',
      },
      {
        en: 'Check Sec. 23 BSA proviso requirements for any custodial disclosure statement leading to recovery.',
        pa: 'ਬਰਾਮਦਗੀ ਵੱਲ ਲਿਜਾਣ ਵਾਲੇ ਹਿਰਾਸਤੀ ਬਿਆਨ ਲਈ ਧਾਰਾ 23 BSA ਦੀਆਂ ਸ਼ਰਤਾਂ ਜਾਂਚੋ।',
        hi: 'बरामदगी से जुड़े हिरासती प्रकटीकरण बयान के लिए धारा 23 BSA की शर्तें जांचें।',
      },
    ],
    primaryModuleHref: '/fir-evidence-analysis',
  },
  {
    slug: 'electronic-evidence-bsa-63',
    title: {
      en: 'Electronic Evidence Certificates & Chain of Custody (BSA s. 63 / IEA s. 65B)',
      pa: 'ਇਲੈਕਟ੍ਰਾਨਿਕ ਸਬੂਤ ਸਰਟੀਫਿਕੇਟ ਅਤੇ ਚੇਨ ਆਫ਼ ਕਸਟਡੀ (BSA 63 / IEA 65B)',
      hi: 'इलेक्ट्रॉनिक साक्ष्य प्रमाणपत्र व चेन ऑफ कस्टडी (BSA 63 / IEA 65B)',
    },
    subtitle: {
      en: 'Admissibility of CCTV footage, CDRs, WhatsApp/UPI logs, mandatory Schedule certificate & hash values under Sec. 63 BSA, and courtroom admissibility objections.',
      pa: 'CCTV ਫੁਟੇਜ, CDR, WhatsApp/UPI ਰਿਕਾਰਡ, ਧਾਰਾ 63 BSA ਅਧੀਨ ਲਾਜ਼ਮੀ ਸ਼ਡਿਊਲ ਸਰਟੀਫਿਕੇਟ ਤੇ ਹੈਸ਼ ਮੁੱਲ, ਅਤੇ ਅਦਾਲਤੀ ਇਤਰਾਜ਼।',
      hi: 'CCTV फुटेज, CDR, WhatsApp/UPI लॉग, धारा 63 BSA के अंतर्गत अनिवार्य अनुसूची प्रमाणपत्र व हैश मान, और न्यायालयीन आपत्तियाँ।',
    },
    punjabCourtFocus: {
      en: 'Sangrur & Sunam Trial Courts, Cyber Crime Investigation Files & P&H High Court Appeals',
      pa: 'ਸੰਗਰੂਰ ਅਤੇ ਸੁਨਾਮ ਟ੍ਰਾਇਲ ਅਦਾਲਤਾਂ, ਸਾਈਬਰ ਕ੍ਰਾਈਮ ਫਾਈਲਾਂ ਅਤੇ ਹਾਈ ਕੋਰਟ ਅਪੀਲਾਂ',
      hi: 'संगरूर व सुनाम विचारण न्यायालय, साइबर अपराध फाइलें और उच्च न्यायालय अपीलें',
    },
    keyStatutes: [
      'Sec. 63 BSA, 2023 & Schedule (Part A & Part B Certificate)',
      'Sec. 65B IEA, 1872 (Legacy Electronic Evidence Certificate)',
      'Sec. 62 BSA, 2023 (Special Provisions as to Electronic Record)',
    ],
    practiceChecklist: [
      {
        en: 'Verify Part A (device operator) and Part B (expert) signatures plus cryptographic hash value under the BSA Schedule.',
        pa: 'BSA ਸ਼ਡਿਊਲ ਅਧੀਨ ਭਾਗ A (ਆਪਰੇਟਰ), ਭਾਗ B (ਮਾਹਰ) ਦੇ ਦਸਤਖ਼ਤ ਅਤੇ ਹੈਸ਼ ਮੁੱਲ ਤਸਦੀਕ ਕਰੋ।',
        hi: 'BSA अनुसूची के तहत भाग A (ऑपरेटर), भाग B (विशेषज्ञ) के हस्ताक्षर व हैश मान सत्यापित करें।',
      },
      {
        en: 'Raise timely mode-of-proof objection before marking uncertified pen-drives, screenshots, or CCTV clips as exhibits.',
        pa: 'ਬਿਨਾਂ ਸਰਟੀਫਿਕੇਟ ਵਾਲੇ ਪੈਨ-ਡਰਾਈਵ, ਸਕਰੀਨਸ਼ਾਟ ਜਾਂ CCTV ਨੂੰ exhibit ਮਾਰਕ ਹੋਣ ਤੋਂ ਪਹਿਲਾਂ ਇਤਰਾਜ਼ ਦਰਜ ਕਰਵਾਓ।',
        hi: 'अप्रमाणित पेन-ड्राइव, स्क्रीनशॉट या CCTV को exhibit अंकित होने से पहले आपत्ति दर्ज कराएं।',
      },
      {
        en: 'Cross-check DVR timestamp drift, seizure memo hash parity, and uninterrupted chain of custody.',
        pa: 'DVR ਸਮੇਂ ਦੇ ਫ਼ਰਕ, ਜ਼ਬਤੀ ਮੀਮੋ ਹੈਸ਼ ਅਤੇ ਨਿਰੰਤਰ ਚੇਨ ਆਫ਼ ਕਸਟਡੀ ਦੀ ਜਾਂਚ ਕਰੋ।',
        hi: 'DVR समय अंतर, जब्ती मेमो हैश और निरंतर चेन ऑफ कस्टडी की जांच करें।',
      },
    ],
    primaryModuleHref: '/evidence-workbench',
  },
  {
    slug: 'trial-cross-examination',
    title: {
      en: 'Trial Contradictions, Charge-Sheet Scrutiny & Cross-Examination (BSA s. 148 / BNSS s. 180)',
      pa: 'ਟ੍ਰਾਇਲ ਵਿਰੋਧਾਭਾਸ, ਚਲਾਨ ਪੜਤਾਲ ਅਤੇ ਜਿਰਾਹ (BSA 148 / BNSS 180)',
      hi: 'विचारण विरोधाभास, आरोप-पत्र परीक्षण व जिरह (BSA 148 / BNSS 180)',
    },
    subtitle: {
      en: 'Confronting witnesses with prior police statements (BNSS s. 180 / CrPC s. 161), charge-sheet timeline contradictions, and structured defence cross-examination drills.',
      pa: 'ਪਿਛਲੇ ਪੁਲਿਸ ਬਿਆਨਾਂ (BNSS 180 / CrPC 161) ਨਾਲ ਗਵਾਹਾਂ ਦਾ ਸਾਹਮਣਾ, ਚਲਾਨ ਸਮਾਂ-ਰੇਖਾ ਵਿਰੋਧਾਭਾਸ ਅਤੇ ਬਚਾਅ ਪੱਖ ਦੀ ਜਿਰਾਹ।',
      hi: 'पूर्व पुलिस बयानों (BNSS 180 / CrPC 161) से गवाहों का सामना, आरोप-पत्र समय-रेखा विरोधाभास और बचाव पक्ष जिरह अभ्यास।',
    },
    punjabCourtFocus: {
      en: 'Sangrur Sessions Trials, Sunam SDJM Warrant/Summons Trials & P&H HC Criminal Appeals',
      pa: 'ਸੰਗਰੂਰ ਸੈਸ਼ਨ ਟ੍ਰਾਇਲ, ਸੁਨਾਮ ਮੈਜਿਸਟ੍ਰੇਟ ਟ੍ਰਾਇਲ ਅਤੇ ਹਾਈ ਕੋਰਟ ਫੌਜਦਾਰੀ ਅਪੀਲਾਂ',
      hi: 'संगरूर सत्र विचारण, सुनाम मजिस्ट्रेट विचारण एवं उच्च न्यायालय आपराधिक अपीलें',
    },
    keyStatutes: [
      'Sec. 148 BSA, 2023 (corresp. Sec. 145 IEA — Cross-Exam on Prior Statements)',
      'Sec. 180 & 181 BNSS, 2023 (corresp. Sec. 161 & 162 CrPC)',
      'Sec. 193 BNSS, 2023 (corresp. Sec. 173 CrPC — Final Report / Challan)',
    ],
    practiceChecklist: [
      {
        en: 'Build a three-column matrix comparing FIR, BNSS s. 180 / CrPC s. 161 statement, and examination-in-chief.',
        pa: 'FIR, BNSS 180 / CrPC 161 ਬਿਆਨ ਅਤੇ ਮੁੱਖ ਗਵਾਹੀ ਦੀ ਤਿੰਨ-ਕਾਲਮ ਤੁਲਨਾ ਤਿਆਰ ਕਰੋ।',
        hi: 'FIR, BNSS 180 / CrPC 161 बयान और मुख्य परीक्षण की तीन-स्तंभ तुलना तैयार करें।',
      },
      {
        en: 'Follow Sec. 148 BSA confrontation steps strictly before proving material omissions through the Investigating Officer.',
        pa: 'ਤਫ਼ਤੀਸ਼ੀ ਅਫ਼ਸਰ ਰਾਹੀਂ ਮਹੱਤਵਪੂਰਨ ਕਮੀਆਂ ਸਾਬਤ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਧਾਰਾ 148 BSA ਦੀ ਪ੍ਰਕਿਰਿਆ ਪੂਰੀ ਕਰੋ।',
        hi: 'जांच अधिकारी से महत्वपूर्ण लोप सिद्ध करने से पहले धारा 148 BSA की प्रक्रिया पूरी करें।',
      },
      {
        en: 'Verify supply of all relied-upon documents under BNSS s. 230 (CrPC s. 207) prior to framing of charge.',
        pa: 'ਦੋਸ਼ ਤੈਅ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ BNSS 230 (CrPC 207) ਅਧੀਨ ਸਾਰੇ ਦਸਤਾਵੇਜ਼ਾਂ ਦੀ ਸਪਲਾਈ ਤਸਦੀਕ ਕਰੋ।',
        hi: 'आरोप तय होने से पहले BNSS 230 (CrPC 207) के तहत सभी दस्तावेजों की आपूर्ति सत्यापित करें।',
      },
    ],
    primaryModuleHref: '/courtroom-simulator',
  },
];

function buildCrossAcademyIndex(): CrossAcademySearchItem[] {
  const items: CrossAcademySearchItem[] = [];

  for (const m of STATUTORY_MAPPINGS) {
    const legacyRefs = m.legacyProvisions.map((p) => p.label);
    const newRefs = m.newProvisions.map((p) => p.label);
    const statuteRefs = [...legacyRefs, ...newRefs];
    const querySection = m.newProvisions[0]?.section || m.legacyProvisions[0]?.section || m.id;
    const rawText = [
      m.id,
      m.axis,
      m.correspondence,
      m.title.en,
      m.title.pa,
      m.title.hi,
      m.substantiveChange.en,
      m.substantiveChange.pa,
      ...statuteRefs,
    ].join(' ');

    items.push({
      id: 'statute:' + m.id,
      domain: 'statutory_mapping',
      title: m.title,
      subtitle: {
        en: (legacyRefs.join(' + ') || 'Newly Introduced') + ' → ' + (newRefs.join(' + ') || 'Omitted / Repealed'),
        pa: (legacyRefs.join(' + ') || 'ਨਵੀਂ ਧਾਰਾ') + ' → ' + (newRefs.join(' + ') || 'ਹਟਾਈ ਗਈ'),
        hi: (legacyRefs.join(' + ') || 'नवीन प्रावधान') + ' → ' + (newRefs.join(' + ') || 'निरस्त'),
      },
      summary: m.substantiveChange,
      href: '/law-comparison?q=' + encodeURIComponent(querySection),
      verificationStatus: safeVerificationStatus(m.verificationStatus),
      editorialStage: m.editorialStage,
      isSyntheticDemo: false,
      statusBadge: makeStatusBadge(m.editorialStage, false),
      correspondenceType: m.correspondence,
      statuteRefs,
      topicHubs: inferTopicHubs(rawText),
      searchTokens: normalizeTokenText(rawText),
    });
  }

  for (const j of INDEXED_JUDGMENT_RECORDS) {
    const rawText = [
      j.id,
      j.caseTitle,
      j.citation,
      j.courtName,
      j.benchLabel,
      ...j.statutes,
      ...j.linkedStatutoryMappingIds,
      j.headnote.en,
      j.headnote.pa,
      j.summary,
    ].join(' ');

    items.push({
      id: 'judgment:' + j.id,
      domain: 'judgment',
      title: {
        en: j.caseTitle,
        pa: j.caseTitle,
        hi: j.caseTitle,
      },
      subtitle: {
        en: j.courtName + ' · ' + j.citation,
        pa: j.courtName + ' · ' + j.citation,
        hi: j.courtName + ' · ' + j.citation,
      },
      summary: j.headnote,
      href: '/judgment-search?q=' + encodeURIComponent(j.statutes[0] || j.id),
      verificationStatus: safeVerificationStatus(j.precedentTreatment),
      editorialStage: j.editorialStage,
      isSyntheticDemo: Boolean(j.syntheticDemoRecord),
      statusBadge: makeStatusBadge(j.editorialStage, Boolean(j.syntheticDemoRecord)),
      statuteRefs: j.statutes,
      topicHubs: inferTopicHubs(rawText),
      searchTokens: normalizeTokenText(rawText),
    });
  }

  for (const p of PRECEDENT_RELATIONSHIP_GRAPH) {
    const rawText = [
      p.id,
      p.citingCaseId,
      p.targetCaseId,
      p.relationshipType,
      p.sourceReference,
      p.paragraphOrExcerptRef,
      p.summaryNote.en,
      p.summaryNote.pa,
      p.summaryNote.hi,
    ].join(' ');

    const label = p.citingCaseId + ' → ' + p.targetCaseId + ' (' + p.relationshipType + ')';
    items.push({
      id: 'precedent:' + p.id,
      domain: 'precedent',
      title: { en: label, pa: label, hi: label },
      subtitle: {
        en: p.paragraphOrExcerptRef,
        pa: p.paragraphOrExcerptRef,
        hi: p.paragraphOrExcerptRef,
      },
      summary: p.summaryNote,
      href: '/precedent-intelligence',
      verificationStatus: safeVerificationStatus(p.relationshipType),
      editorialStage: p.editorialStage,
      isSyntheticDemo: Boolean(p.syntheticDemoRelationship),
      statusBadge: makeStatusBadge(p.editorialStage, Boolean(p.syntheticDemoRelationship)),
      statuteRefs: [p.citingCaseId, p.targetCaseId],
      topicHubs: inferTopicHubs(rawText),
      searchTokens: normalizeTokenText(rawText),
    });
  }

  for (const u of PUNJAB_LEGAL_UPDATES) {
    const rawText = [
      u.id,
      u.court,
      ...u.topics,
      u.headline.en,
      u.headline.pa,
      u.headline.hi,
      u.practiceSummary.en,
      u.practiceSummary.pa,
      u.punjabPracticeNote.en,
      ...u.linkedStatutoryMappingIds,
      ...u.linkedCaseIds,
    ].join(' ');

    items.push({
      id: 'update:' + u.id,
      domain: 'punjab_update',
      title: u.headline,
      subtitle: {
        en: u.court.toUpperCase() + ' · Topics: ' + u.topics.join(', '),
        pa: u.court.toUpperCase() + ' · ਵਿਸ਼ੇ: ' + u.topics.join(', '),
        hi: u.court.toUpperCase() + ' · विषय: ' + u.topics.join(', '),
      },
      summary: u.practiceSummary,
      href: '/legal-updates',
      verificationStatus: safeVerificationStatus(u.precedentTreatment),
      editorialStage: u.editorialStage,
      isSyntheticDemo: Boolean(u.syntheticDemoRecord),
      statusBadge: makeStatusBadge(u.editorialStage, Boolean(u.syntheticDemoRecord)),
      statuteRefs: u.linkedStatutoryMappingIds,
      topicHubs: inferTopicHubs(rawText),
      searchTokens: normalizeTokenText(rawText),
    });
  }

  for (const b of BILINGUAL_LEGAL_LEXICON) {
    const rawText = [
      b.id,
      b.category,
      b.term.en,
      b.term.pa,
      b.term.hi,
      b.punjabiGurmukhi,
      b.transliteration,
      b.hindiDevanagari,
      b.meaning.en,
      b.meaning.pa,
      b.courtroomUsageNote.en,
      ...b.linkedStatutoryMappingIds,
    ].join(' ');

    items.push({
      id: 'lexicon:' + b.id,
      domain: 'bilingual_term',
      title: {
        en: b.term.en + ' — ' + b.punjabiGurmukhi,
        pa: b.punjabiGurmukhi + ' (' + b.term.en + ')',
        hi: b.hindiDevanagari + ' — ' + b.punjabiGurmukhi,
      },
      subtitle: {
        en: 'Romanized: ' + b.transliteration + ' · Hindi: ' + b.hindiDevanagari,
        pa: 'ਉਚਾਰਨ: ' + b.transliteration + ' · ਹਿੰਦੀ: ' + b.hindiDevanagari,
        hi: 'उच्चारण: ' + b.transliteration + ' · पंजाबी: ' + b.punjabiGurmukhi,
      },
      summary: b.meaning,
      href: '/legal-digests',
      verificationStatus: safeVerificationStatus(b.verificationStatus),
      editorialStage: b.editorialStage,
      isSyntheticDemo: Boolean(b.syntheticDemoRecord),
      statusBadge: makeStatusBadge(b.editorialStage, Boolean(b.syntheticDemoRecord)),
      statuteRefs: b.linkedStatutoryMappingIds,
      topicHubs: inferTopicHubs(rawText),
      searchTokens: normalizeTokenText(rawText),
    });
  }

  for (const d of DRAFTING_TEMPLATES_PHASE56) {
    const rawText = [
      d.id,
      d.title.en,
      d.title.pa,
      d.title.hi,
      d.subtitle.en,
      d.statutoryHeading.en,
      d.statutoryHeading.pa,
      d.transitionalCue.en,
      d.defaultForumId,
      ...d.linkedStatutoryIds,
    ].join(' ');

    items.push({
      id: 'drafting:' + d.id,
      domain: 'drafting_template',
      title: d.title,
      subtitle: d.statutoryHeading,
      summary: d.subtitle,
      href: '/drafting-studio',
      verificationStatus: safeVerificationStatus(d.verificationStatus),
      editorialStage: d.editorialStage,
      isSyntheticDemo: true,
      statusBadge: makeStatusBadge(d.editorialStage, true),
      statuteRefs: d.linkedStatutoryIds,
      topicHubs: inferTopicHubs(rawText),
      searchTokens: normalizeTokenText(rawText),
    });
  }

  for (const f of FICTIONAL_CASE_DOSSIERS) {
    const rawText = [
      f.id,
      f.title.en,
      f.title.pa,
      f.title.hi,
      f.courtForum.en,
      f.practiceFocus.en,
      f.practiceFocus.pa,
      ...f.firSummary.sectionsInvoked,
      ...f.recoveryAndElectronicLog.map((r) => r.title.en + ' ' + r.certificateStatus.en + ' ' + r.linkedStatutoryMappingIds.join(' ')),
    ].join(' ');

    items.push({
      id: 'fir:' + f.id,
      domain: 'fir_checklist',
      title: f.title,
      subtitle: f.courtForum,
      summary: f.practiceFocus,
      href: '/fir-evidence-analysis',
      verificationStatus: safeVerificationStatus(f.verificationStatus),
      editorialStage: f.editorialStage,
      isSyntheticDemo: Boolean(f.syntheticCaseFile),
      statusBadge: makeStatusBadge(f.editorialStage, Boolean(f.syntheticCaseFile)),
      statuteRefs: f.firSummary.sectionsInvoked,
      topicHubs: inferTopicHubs(rawText),
      searchTokens: normalizeTokenText(rawText),
    });
  }

  for (const s of SIMULATOR_SCENARIOS) {
    const rawText = [
      s.id,
      s.forumId,
      s.title.en,
      s.title.pa,
      s.title.hi,
      s.subtitle.en,
      s.caseFactSummary.en,
      ...s.linkedStatutoryIds,
    ].join(' ');

    items.push({
      id: 'courtroom:' + s.id,
      domain: 'courtroom_scenario',
      title: s.title,
      subtitle: s.subtitle,
      summary: s.caseFactSummary,
      href: '/courtroom-simulator',
      verificationStatus: safeVerificationStatus(s.verificationStatus),
      editorialStage: s.editorialStage,
      isSyntheticDemo: Boolean(s.fictionalSimulation),
      statusBadge: makeStatusBadge(s.editorialStage, Boolean(s.fictionalSimulation)),
      statuteRefs: s.linkedStatutoryIds,
      topicHubs: inferTopicHubs(rawText),
      searchTokens: normalizeTokenText(rawText),
    });
  }

  return items;
}

const CROSS_ACADEMY_INDEX: readonly CrossAcademySearchItem[] = buildCrossAcademyIndex();

export function searchCrossAcademy(
  options: CrossAcademySearchOptions = {}
): CrossAcademySearchResult {
  const activeQuery = (options.query ?? '').trim();
  const activeDomain: PracticeHubDomain | 'all' =
    options.domain &&
    options.domain !== 'all' &&
    (PRACTICE_HUB_DOMAINS as readonly string[]).includes(options.domain)
      ? options.domain
      : 'all';
  const activeHub: TopicHubSlug | 'all' =
    options.hub &&
    options.hub !== 'all' &&
    (TOPIC_HUB_SLUGS as readonly string[]).includes(options.hub)
      ? options.hub
      : 'all';

  const tokens = normalizeTokenText(activeQuery)
    .split(' ')
    .filter((t) => t.length > 0);

  const hubAndQueryMatched = CROSS_ACADEMY_INDEX.filter((item) => {
    if (activeHub !== 'all' && !item.topicHubs.includes(activeHub)) {
      return false;
    }
    if (tokens.length === 0) return true;
    return tokens.every((tok) => item.searchTokens.includes(tok));
  });

  const facetCounts: Record<PracticeHubDomain | 'all', number> = {
    all: hubAndQueryMatched.length,
    statutory_mapping: 0,
    judgment: 0,
    precedent: 0,
    punjab_update: 0,
    bilingual_term: 0,
    drafting_template: 0,
    fir_checklist: 0,
    courtroom_scenario: 0,
  };

  for (const item of hubAndQueryMatched) {
    facetCounts[item.domain] += 1;
  }

  const items =
    activeDomain === 'all'
      ? hubAndQueryMatched
      : hubAndQueryMatched.filter((item) => item.domain === activeDomain);

  return {
    items,
    totalIndexed: CROSS_ACADEMY_INDEX.length,
    totalMatched: items.length,
    facetCounts,
    activeQuery,
    activeDomain,
    activeHub,
    policy: PRACTICE_HUB_POLICY,
  };
}

function buildHubDetail(blueprint: TopicHubBlueprint): CriminalPracticeTopicHubDetail {
  const matching = CROSS_ACADEMY_INDEX.filter((item) => item.topicHubs.includes(blueprint.slug));
  const countsByDomain: Record<PracticeHubDomain, number> = {
    statutory_mapping: 0,
    judgment: 0,
    precedent: 0,
    punjab_update: 0,
    bilingual_term: 0,
    drafting_template: 0,
    fir_checklist: 0,
    courtroom_scenario: 0,
  };
  for (const item of matching) {
    countsByDomain[item.domain] += 1;
  }

  return {
    ...blueprint,
    totalResources: matching.length,
    countsByDomain,
    statutoryMappings: matching.filter((i) => i.domain === 'statutory_mapping'),
    judgments: matching.filter((i) => i.domain === 'judgment'),
    precedents: matching.filter((i) => i.domain === 'precedent'),
    punjabUpdates: matching.filter((i) => i.domain === 'punjab_update'),
    bilingualTerms: matching.filter((i) => i.domain === 'bilingual_term'),
    draftingTemplates: matching.filter((i) => i.domain === 'drafting_template'),
    firChecklists: matching.filter((i) => i.domain === 'fir_checklist'),
    courtroomScenarios: matching.filter((i) => i.domain === 'courtroom_scenario'),
    allItems: matching,
  };
}

export function listCriminalPracticeTopicHubs(): CriminalPracticeTopicHubSummary[] {
  return TOPIC_HUB_BLUEPRINTS.map((bp) => {
    const detail = buildHubDetail(bp);
    return {
      slug: detail.slug,
      title: detail.title,
      subtitle: detail.subtitle,
      punjabCourtFocus: detail.punjabCourtFocus,
      keyStatutes: detail.keyStatutes,
      practiceChecklist: detail.practiceChecklist,
      primaryModuleHref: detail.primaryModuleHref,
      totalResources: detail.totalResources,
      countsByDomain: detail.countsByDomain,
    };
  });
}

export function getCriminalPracticeTopicHub(
  slug: string
): CriminalPracticeTopicHubDetail | null {
  const bp = TOPIC_HUB_BLUEPRINTS.find((h) => h.slug === slug);
  if (!bp) return null;
  return buildHubDetail(bp);
}

export function compileTopicHubStudyPack(
  input: TopicHubStudyPackInput
): TopicHubStudyPackResult {
  if (input.paidAiEnabled === true) {
    return {
      ok: false,
      error: 'Paid AI providers are hard-disabled (paidAiEnabled: false) across CLPAV4.',
      policy: PRACTICE_HUB_POLICY,
    };
  }

  if (input.paymentProcessingEnabled === true) {
    return {
      ok: false,
      error: 'Payment processing is hard-disabled (paymentProcessingEnabled: false) across CLPAV4.',
      policy: PRACTICE_HUB_POLICY,
    };
  }

  if (input.filingReady === true) {
    return {
      ok: false,
      error: 'Study packs and courtroom briefs are never filing-ready (filingReady must remain false).',
      policy: PRACTICE_HUB_POLICY,
    };
  }

  if (input.assertGoodLaw === true || input.treatmentStatus === 'good_law') {
    return {
      ok: false,
      error:
        'Status "good_law" is forbidden; use "unverified", "no_negative_treatment_found", or evidence-backed verification.',
      policy: PRACTICE_HUB_POLICY,
    };
  }

  const storageCheck = canPersistToUnencryptedLocalStorage({
    recordType: input.recordType ?? 'ui_preference',
    containsConfidentialClientData: Boolean(input.containsConfidentialClientData),
    isEncrypted: Boolean(input.isEncrypted),
  });
  if (!storageCheck.allowed) {
    return {
      ok: false,
      error: storageCheck.reason,
      policy: PRACTICE_HUB_POLICY,
    };
  }

  const hub = getCriminalPracticeTopicHub(input.hubSlug);
  if (!hub) {
    return {
      ok: false,
      error: 'Unknown criminal-practice topic hub "' + input.hubSlug + '".',
      policy: PRACTICE_HUB_POLICY,
    };
  }

  const exportReadiness = evaluateBriefExportReadiness(
    hub.allItems.map((item) => ({
      id: item.id,
      title: item.title.en,
      editorialStage: item.editorialStage,
    }))
  );

  const language: HubLanguageMode = input.language ?? 'bilingual';

  return {
    ok: true,
    policy: PRACTICE_HUB_POLICY,
    studyPack: {
      packId: 'study-pack-' + hub.slug,
      compiledAtIso: new Date().toISOString(),
      language,
      syntheticDemoBadge: 'DRAFT · SYNTHETIC DEMO · NOT FILING-READY',
      hub,
      exportReadiness,
      policy: PRACTICE_HUB_POLICY,
    },
  };
}
