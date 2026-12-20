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
    slug: "anticipatory-regular-bail",
    title: {
      en: "Anticipatory & Regular Bail (BNSS s. 482 / 483)",
      pa: "ਅਗਾਊਂ ਅਤੇ ਨਿਯਮਤ ਜ਼ਮਾਨਤ (BNSS ਧਾਰਾ 482 / 483)",
      hi: "अग्रिम व नियमित ज़मानत (BNSS धारा 482 / 483)",
    },
    subtitle: {
      en: "Pre-arrest protection, remand opposition, transitional CrPC s. 438/439 vs BNSS s. 482/483 regime, and Sangrur Sessions / P&H High Court bail practice. Practitioner briefing (Draft): Anticipatory bail under BNSS s. 482 is sought before arrest from the Court of Session or High Court; regular bail after arrest is considered by a Magistrate under BNSS s. 480 for non-bailable offences or by the High Court or Court of Session under BNSS s. 483. Separate three stages: the order granting bail, acceptance of the bond and sureties under BNSS s. 485, and actual release through the robkar sent to jail. For offences registered before 1 July 2024, check transitional applicability under BNSS s. 531.",
      pa: "ਗ੍ਰਿਫ਼ਤਾਰੀ ਤੋਂ ਪਹਿਲਾਂ ਸੁਰੱਖਿਆ, ਰਿਮਾਂਡ ਵਿਰੋਧ, CrPC 438/439 ਬਨਾਮ BNSS 482/483 ਅਤੇ ਸੰਗਰੂਰ ਸੈਸ਼ਨ / ਪੰਜਾਬ ਅਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ ਅਭਿਆਸ। ਪ੍ਰੈਕਟੀਸ਼ਨਰ ਬ੍ਰੀਫਿੰਗ (ਡਰਾਫਟ): BNSS ਧਾਰਾ 482 ਅਧੀਨ ਪੇਸ਼ਗੀ ਜ਼ਮਾਨਤ ਗ੍ਰਿਫ਼ਤਾਰੀ ਤੋਂ ਪਹਿਲਾਂ ਸੈਸ਼ਨ ਅਦਾਲਤ ਜਾਂ ਹਾਈ ਕੋਰਟ ਤੋਂ ਮੰਗੀ ਜਾਂਦੀ ਹੈ; ਗ੍ਰਿਫ਼ਤਾਰੀ ਤੋਂ ਬਾਅਦ ਨਿਯਮਤ ਜ਼ਮਾਨਤ ਉੱਤੇ ਗ਼ੈਰ-ਜ਼ਮਾਨਤੀ ਅਪਰਾਧਾਂ ਵਿੱਚ ਮੈਜਿਸਟ੍ਰੇਟ BNSS ਧਾਰਾ 480 ਅਧੀਨ ਜਾਂ ਹਾਈ ਕੋਰਟ ਜਾਂ ਸੈਸ਼ਨ ਅਦਾਲਤ BNSS ਧਾਰਾ 483 ਅਧੀਨ ਵਿਚਾਰ ਕਰਦੀ ਹੈ. ਤਿੰਨ ਪੜਾਅ ਵੱਖ ਰੱਖੋ: ਜ਼ਮਾਨਤ ਮਨਜ਼ੂਰ ਕਰਨ ਵਾਲਾ ਹੁਕਮ, BNSS ਧਾਰਾ 485 ਅਧੀਨ ਬਾਂਡ ਅਤੇ ਜ਼ਾਮਨਾਂ ਦੀ ਪ੍ਰਵਾਨਗੀ, ਅਤੇ ਜੇਲ੍ਹ ਨੂੰ ਭੇਜੇ ਰੋਬਕਾਰ ਰਾਹੀਂ ਅਸਲ ਰਿਹਾਈ. 1 ਜੁਲਾਈ 2024 ਤੋਂ ਪਹਿਲਾਂ ਦਰਜ ਅਪਰਾਧਾਂ ਲਈ BNSS ਧਾਰਾ 531 ਅਧੀਨ ਤਬਦੀਲੀ ਦੀ ਲਾਗੂਤਾ ਜਾਂਚੋ.",
      hi: "गिरफ्तारी-पूर्व संरक्षण, रिमांड विरोध, CrPC 438/439 बनाम BNSS 482/483 तथा संगरूर सत्र व पंजाब एवं हरियाणा उच्च न्यायालय अभ्यास।",
    },
    punjabCourtFocus: {
      en: "Punjab & Haryana High Court (Chandigarh), Sangrur Sessions Division & Sunam SDJM Court Complex",
      pa: "ਪੰਜਾਬ ਅਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ (ਚੰਡੀਗੜ੍ਹ), ਸੰਗਰੂਰ ਸੈਸ਼ਨ ਡਿਵੀਜ਼ਨ ਅਤੇ ਸੁਨਾਮ ਅਦਾਲਤ",
      hi: "पंजाब एवं हरियाणा उच्च न्यायालय (चंडीगढ़), संगरूर सत्र मंडल एवं सुनाम न्यायालय",
    },
    keyStatutes: [
      "Sec. 482 BNSS, 2023 (corresp. Sec. 438 CrPC)",
      "Sec. 483 BNSS, 2023 (corresp. Sec. 439 CrPC)",
      "Sec. 35 & 187 BNSS (Arrest & Remand)",
      "Sec. 531 BNSS (Transitional Savings)",
      "Sec. 480 BNSS, 2023 (corresp. Sec. 437 CrPC — Bail in non-bailable offence)",
      "Sec. 485 BNSS, 2023 (corresp. Sec. 441 CrPC — Bond of accused and sureties)",
    ],
    practiceChecklist: [
      {
        en: "Verify FIR registration date to determine CrPC 1973 vs BNSS 2023 applicability under Sec. 531 BNSS.",
        pa: "ਧਾਰਾ 531 BNSS ਅਧੀਨ CrPC 1973 ਬਨਾਮ BNSS 2023 ਦੀ ਲਾਗੂਤਾ ਲਈ FIR ਦੀ ਮਿਤੀ ਤਸਦੀਕ ਕਰੋ।",
        hi: "धारा 531 BNSS के तहत CrPC 1973 बनाम BNSS 2023 की प्रयोज्यता हेतु FIR तिथि सत्यापित करें।",
      },
      {
        en: "Check prior Sessions Court rejection order, custody certificate, and criminal antecedents disclosure.",
        pa: "ਸੈਸ਼ਨ ਅਦਾਲਤ ਦਾ ਰੱਦ ਕਰਨ ਦਾ ਹੁਕਮ, ਹਿਰਾਸਤ ਸਰਟੀਫਿਕੇਟ ਅਤੇ ਪਿਛਲੇ ਰਿਕਾਰਡ ਦਾ ਵੇਰਵਾ ਜਾਂਚੋ।",
        hi: "सत्र न्यायालय का निरस्तीकरण आदेश, हिरासत प्रमाणपत्र एवं पूर्व आपराधिक इतिहास जांचें।",
      },
      {
        en: "Prepare interim-protection joining-investigation undertaking and surety readiness for Sangrur / P&H HC.",
        pa: "ਅੰਤਰਿਮ ਸੁਰੱਖਿਆ, ਤਫ਼ਤੀਸ਼ ਵਿੱਚ ਸ਼ਾਮਲ ਹੋਣ ਦੀ ਬੇਨਤੀ ਅਤੇ ਜ਼ਮਾਨਤੀ ਪ੍ਰਬੰਧ ਤਿਆਰ ਰੱਖੋ।",
        hi: "अंतरिम संरक्षण, जांच में शामिल होने का वचन और ज़मानतदार की तैयारी रखें।",
      },
      {
        en: "Briefing: Read the FIR, the sections invoked and the role attributed to the applicant before drafting; identify whether custodial interrogation is claimed to be necessary.",
        pa: "ਬ੍ਰੀਫਿੰਗ: ਡਰਾਫਟਿੰਗ ਤੋਂ ਪਹਿਲਾਂ ਐਫ.ਆਈ.ਆਰ., ਲਾਈਆਂ ਧਾਰਾਵਾਂ ਅਤੇ ਬਿਨੈਕਾਰ ਨੂੰ ਦਿੱਤੀ ਭੂਮਿਕਾ ਪੜ੍ਹੋ; ਪਛਾਣੋ ਕਿ ਹਿਰਾਸਤੀ ਪੁੱਛਗਿੱਛ ਨੂੰ ਜ਼ਰੂਰੀ ਦੱਸਿਆ ਗਿਆ ਹੈ ਜਾਂ ਨਹੀਂ.",
        hi: "Briefing: Read the FIR, the sections invoked and the role attributed to the applicant before drafting; identify whether custodial interrogation is claimed to be necessary.",
      },
      {
        en: "Check whether a notice under BNSS s. 35(3) was issued and complied with, and record the arrest memo details if arrest has taken place.",
        pa: "ਜਾਂਚੋ ਕਿ BNSS ਧਾਰਾ 35(3) ਅਧੀਨ ਨੋਟਿਸ ਦਿੱਤਾ ਗਿਆ ਸੀ ਅਤੇ ਉਸ ਦੀ ਪਾਲਣਾ ਹੋਈ ਸੀ, ਅਤੇ ਜੇ ਗ੍ਰਿਫ਼ਤਾਰੀ ਹੋ ਚੁੱਕੀ ਹੈ ਤਾਂ ਗ੍ਰਿਫ਼ਤਾਰੀ ਮੀਮੋ ਦਾ ਵੇਰਵਾ ਦਰਜ ਕਰੋ.",
        hi: "Check whether a notice under BNSS s. 35(3) was issued and complied with, and record the arrest memo details if arrest has taken place.",
      },
      {
        en: "For default bail, calculate the statutory period under the proviso to BNSS s. 187 from remand and verify the challan filing date and time.",
        pa: "ਡਿਫਾਲਟ ਜ਼ਮਾਨਤ ਲਈ ਰਿਮਾਂਡ ਤੋਂ BNSS ਧਾਰਾ 187 ਦੇ ਪਰੰਤੁਕ ਅਧੀਨ ਕਾਨੂੰਨੀ ਮਿਆਦ ਗਿਣੋ ਅਤੇ ਚਲਾਨ ਦਾਖ਼ਲ ਹੋਣ ਦੀ ਮਿਤੀ ਅਤੇ ਸਮਾਂ ਤਸਦੀਕ ਕਰੋ.",
        hi: "For default bail, calculate the statutory period under the proviso to BNSS s. 187 from remand and verify the challan filing date and time.",
      },
      {
        en: "Prepare surety documents such as fard jamabandi or vehicle registration in advance; documents accepted and verification steps at Sangrur and Sunam: PENDING LOCAL VERIFICATION.",
        pa: "ਫ਼ਰਦ ਜਮ੍ਹਾਂਬੰਦੀ ਜਾਂ ਗੱਡੀ ਦੀ ਰਜਿਸਟ੍ਰੇਸ਼ਨ ਵਰਗੇ ਜ਼ਾਮਨੀ ਦਸਤਾਵੇਜ਼ ਪਹਿਲਾਂ ਤੋਂ ਤਿਆਰ ਰੱਖੋ; ਸੰਗਰੂਰ ਅਤੇ ਸੁਨਾਮ ਵਿੱਚ ਪ੍ਰਵਾਨ ਕੀਤੇ ਦਸਤਾਵੇਜ਼ ਅਤੇ ਤਸਦੀਕ ਦੇ ਕਦਮ: PENDING LOCAL VERIFICATION.",
        hi: "Prepare surety documents such as fard jamabandi or vehicle registration in advance; documents accepted and verification steps at Sangrur and Sunam: PENDING LOCAL VERIFICATION.",
      },
      {
        en: "After grant, track bond acceptance, robkar dispatch by the Ahlmad and jail receipt before informing the family that release is complete.",
        pa: "ਮਨਜ਼ੂਰੀ ਤੋਂ ਬਾਅਦ ਪਰਿਵਾਰ ਨੂੰ ਰਿਹਾਈ ਪੂਰੀ ਹੋਣ ਬਾਰੇ ਦੱਸਣ ਤੋਂ ਪਹਿਲਾਂ ਬਾਂਡ ਪ੍ਰਵਾਨਗੀ, ਅਹਿਲਮਦ ਵੱਲੋਂ ਰੋਬਕਾਰ ਭੇਜਣ ਅਤੇ ਜੇਲ੍ਹ ਵਿੱਚ ਪ੍ਰਾਪਤੀ ਦਾ ਧਿਆਨ ਰੱਖੋ.",
        hi: "After grant, track bond acceptance, robkar dispatch by the Ahlmad and jail receipt before informing the family that release is complete.",
      },
    ],
    primaryModuleHref: "/drafting-studio",
  },
  {
    slug: "fir-quashing-zero-fir",
    title: {
      en: "FIR Registration, Zero-FIR & High Court Quashing (BNSS s. 173 / 528)",
      pa: "FIR ਦਰਜ ਕਰਨਾ, ਜ਼ੀਰੋ-FIR ਅਤੇ ਹਾਈ ਕੋਰਟ ਰੱਦ ਕਰਨਾ (BNSS 173 / 528)",
      hi: "FIR पंजीकरण, जीरो-FIR व उच्च न्यायालय निरस्तीकरण (BNSS 173 / 528)",
    },
    subtitle: {
      en: "Cognizable information, Zero-FIR / e-FIR safeguards, preliminary enquiry timelines, compromise quashing, and inherent jurisdiction under BNSS s. 528 / CrPC s. 482. Practitioner briefing (Draft): BNSS s. 173 requires information relating to a cognizable offence to be recorded, and states that such information may be given irrespective of the area where the offence is committed, which is the statutory basis discussed for Zero FIR. Quashing is sought from the High Court under its inherent powers saved by BNSS s. 528 (corresponding to CrPC s. 482), often after a compromise recorded as a razinama; compounding of listed offences is separately governed by BNSS s. 359. Check the stage reached: investigation, challan, charge or trial.",
      pa: "ਜ਼ੀਰੋ-FIR / e-FIR ਸੁਰੱਖਿਆ, ਮੁੱਢਲੀ ਜਾਂਚ, ਰਾਜ਼ੀਨਾਮਾ ਆਧਾਰਿਤ ਰੱਦ ਕਰਨਾ ਅਤੇ BNSS 528 / CrPC 482 ਅਧੀਨ ਅਧਿਕਾਰ ਖੇਤਰ। ਪ੍ਰੈਕਟੀਸ਼ਨਰ ਬ੍ਰੀਫਿੰਗ (ਡਰਾਫਟ): BNSS ਧਾਰਾ 173 ਸੰਗੀਨ ਅਪਰਾਧ ਬਾਰੇ ਸੂਚਨਾ ਦਰਜ ਕਰਨ ਦੀ ਲੋੜ ਦੱਸਦੀ ਹੈ, ਅਤੇ ਕਹਿੰਦੀ ਹੈ ਕਿ ਅਜਿਹੀ ਸੂਚਨਾ ਅਪਰਾਧ ਵਾਲੇ ਖੇਤਰ ਦੀ ਪਰਵਾਹ ਕੀਤੇ ਬਿਨਾਂ ਦਿੱਤੀ ਜਾ ਸਕਦੀ ਹੈ, ਜੋ ਜ਼ੀਰੋ ਐਫ.ਆਈ.ਆਰ. ਲਈ ਚਰਚਿਤ ਕਾਨੂੰਨੀ ਆਧਾਰ ਹੈ. ਐਫ.ਆਈ.ਆਰ. ਰੱਦ ਕਰਨ ਲਈ ਹਾਈ ਕੋਰਟ ਦੇ BNSS ਧਾਰਾ 528 (CrPC ਧਾਰਾ 482 ਦੇ ਬਰਾਬਰ) ਅਧੀਨ ਸੁਰੱਖਿਅਤ ਅੰਤਰਨਿਹਿਤ ਅਧਿਕਾਰ ਵਰਤੇ ਜਾਂਦੇ ਹਨ, ਅਕਸਰ ਰਾਜ਼ੀਨਾਮੇ ਵਜੋਂ ਦਰਜ ਸਮਝੌਤੇ ਤੋਂ ਬਾਅਦ; ਸੂਚੀਬੱਧ ਅਪਰਾਧਾਂ ਦਾ ਸਮਝੌਤਾ ਵੱਖਰੇ ਤੌਰ ਤੇ BNSS ਧਾਰਾ 359 ਅਧੀਨ ਹੈ. ਜਾਂਚੋ ਕਿ ਮਾਮਲਾ ਕਿਹੜੇ ਪੜਾਅ ਉੱਤੇ ਹੈ: ਜਾਂਚ, ਚਲਾਨ, ਦੋਸ਼ ਜਾਂ ਟ੍ਰਾਇਲ.",
      hi: "जीरो-FIR / e-FIR सुरक्षा, प्रारंभिक जांच, समझौता आधारित निरस्तीकरण तथा BNSS 528 / CrPC 482 अधिकार क्षेत्र।",
    },
    punjabCourtFocus: {
      en: "Punjab & Haryana High Court (Quashing Bench) & Sangrur / Sunam Police Station Jurisdiction",
      pa: "ਪੰਜਾਬ ਅਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ (ਰੱਦ ਕਰਨ ਵਾਲੀ ਬੈਂਚ) ਅਤੇ ਸੰਗਰੂਰ / ਸੁਨਾਮ ਥਾਣਾ ਖੇਤਰ",
      hi: "पंजाब एवं हरियाणा उच्च न्यायालय (निरस्तीकरण पीठ) तथा संगरूर / सुनाम थाना क्षेत्र",
    },
    keyStatutes: [
      "Sec. 173 BNSS, 2023 (corresp. Sec. 154 CrPC — FIR / Zero-FIR / e-FIR)",
      "Sec. 528 BNSS, 2023 (corresp. Sec. 482 CrPC — Inherent Powers)",
      "Sec. 359 BNSS (Compounding of Offences)",
      "Sec. 174 BNSS, 2023 (corresp. Sec. 155 CrPC — Non-cognizable information)",
    ],
    practiceChecklist: [
      {
        en: "Examine FIR delay, DDR / Roznamcha entry timing, and jurisdictional transfer in Zero-FIR cases.",
        pa: "FIR ਵਿੱਚ ਦੇਰੀ, ਰੋਜ਼ਨਾਮਚਾ (DDR) ਸਮਾਂ ਅਤੇ ਜ਼ੀਰੋ-FIR ਤਬਾਦਲੇ ਦੀ ਜਾਂਚ ਕਰੋ।",
        hi: "FIR विलंब, रोजनामचा (DDR) समय और जीरो-FIR स्थानांतरण की जांच करें।",
      },
      {
        en: "Confirm whether offences are heinous / non-compoundable before drafting compromise quashing under BNSS s. 528.",
        pa: "BNSS 528 ਅਧੀਨ ਰਾਜ਼ੀਨਾਮਾ ਰੱਦ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਗੰਭੀਰ ਅਪਰਾਧਾਂ ਦੀਆਂ ਸੀਮਾਵਾਂ ਤਸਦੀਕ ਕਰੋ।",
        hi: "BNSS 528 के अंतर्गत समझौता निरस्तीकरण से पूर्व गंभीर अपराधों की सीमाएं सत्यापित करें।",
      },
      {
        en: "Attach certified FIR copy, English translation of Gurmukhi vernacular, and status of challan / trial.",
        pa: "ਤਸਦੀਕਸ਼ੁਦਾ FIR ਕਾਪੀ, ਗੁਰਮੁਖੀ ਤੋਂ ਅੰਗਰੇਜ਼ੀ ਅਨੁਵਾਦ ਅਤੇ ਚਲਾਨ ਸਥਿਤੀ ਨੱਥੀ ਕਰੋ।",
        hi: "प्रमाणित FIR प्रति, गुरुमुखी से अंग्रेज़ी अनुवाद एवं चालान की स्थिति संलग्न करें।",
      },
      {
        en: "Briefing: Identify whether the FIR discloses a cognizable offence on its face, and list each section with its ingredients.",
        pa: "ਬ੍ਰੀਫਿੰਗ: ਪਛਾਣੋ ਕਿ ਐਫ.ਆਈ.ਆਰ. ਪਹਿਲੀ ਨਜ਼ਰੇ ਸੰਗੀਨ ਅਪਰਾਧ ਦੱਸਦੀ ਹੈ ਜਾਂ ਨਹੀਂ, ਅਤੇ ਹਰ ਧਾਰਾ ਉਸ ਦੇ ਤੱਤਾਂ ਸਮੇਤ ਸੂਚੀਬੱਧ ਕਰੋ.",
        hi: "Briefing: Identify whether the FIR discloses a cognizable offence on its face, and list each section with its ingredients.",
      },
      {
        en: "Obtain the DDR / roznamcha entries around registration where delay or earlier complaints are relevant.",
        pa: "ਜਿੱਥੇ ਦੇਰੀ ਜਾਂ ਪਹਿਲੀਆਂ ਸ਼ਿਕਾਇਤਾਂ ਸੰਬੰਧਤ ਹੋਣ, ਉੱਥੇ ਦਰਜ ਹੋਣ ਦੇ ਆਲੇ-ਦੁਆਲੇ ਦੀਆਂ ਡੀ.ਡੀ.ਆਰ. / ਰੋਜ਼ਨਾਮਚਾ ਐਂਟਰੀਆਂ ਪ੍ਰਾਪਤ ਕਰੋ.",
        hi: "Obtain the DDR / roznamcha entries around registration where delay or earlier complaints are relevant.",
      },
      {
        en: "For compromise quashing, check that the compromise is voluntary, identify the complainant, and record statements as directed by the High Court; procedure at Sangrur: PENDING LOCAL VERIFICATION.",
        pa: "ਸਮਝੌਤੇ ਆਧਾਰਿਤ ਰੱਦ ਕਰਨ ਲਈ ਜਾਂਚੋ ਕਿ ਸਮਝੌਤਾ ਮਰਜ਼ੀ ਨਾਲ ਹੋਇਆ ਹੈ, ਸ਼ਿਕਾਇਤਕਰਤਾ ਦੀ ਪਛਾਣ ਕਰੋ, ਅਤੇ ਹਾਈ ਕੋਰਟ ਦੇ ਨਿਰਦੇਸ਼ ਅਨੁਸਾਰ ਬਿਆਨ ਦਰਜ ਕਰਵਾਓ; ਸੰਗਰੂਰ ਦੀ ਪ੍ਰਕਿਰਿਆ: PENDING LOCAL VERIFICATION.",
        hi: "For compromise quashing, check that the compromise is voluntary, identify the complainant, and record statements as directed by the High Court; procedure at Sangrur: PENDING LOCAL VERIFICATION.",
      },
      {
        en: "Consider whether an alternative remedy, such as discharge, is available before invoking inherent powers.",
        pa: "ਅੰਤਰਨਿਹਿਤ ਅਧਿਕਾਰ ਵਰਤਣ ਤੋਂ ਪਹਿਲਾਂ ਵਿਚਾਰ ਕਰੋ ਕਿ ਕੋਈ ਬਦਲਵਾਂ ਉਪਾਅ, ਜਿਵੇਂ ਡਿਸਚਾਰਜ, ਉਪਲਬਧ ਹੈ ਜਾਂ ਨਹੀਂ.",
        hi: "Consider whether an alternative remedy, such as discharge, is available before invoking inherent powers.",
      },
    ],
    primaryModuleHref: "/law-comparison",
  },
  {
    slug: "ndps-recovery-procedure",
    title: {
      en: "NDPS Recovery, Search Safeguards & Seizure Memos",
      pa: "NDPS ਬਰਾਮਦਗੀ, ਤਲਾਸ਼ੀ ਸੁਰੱਖਿਆ ਅਤੇ ਫ਼ਰਦ ਮਕਬੂਜ਼ਗੀ",
      hi: "NDPS बरामदगी, तलाशी सुरक्षा व जब्ती मेमो प्रक्रिया",
    },
    subtitle: {
      en: "Mandatory search safeguards, inventory and representative sampling under Sec. 52A NDPS, recovery memo (Fard Makboozgi) defects, and Sec. 23 BSA discovery scrutiny. Practitioner briefing (Draft): NDPS cases turn heavily on procedure. Check recording and forwarding of information under NDPS s. 42, the personal search safeguard under NDPS s. 50, inventory, photographs and certified sampling before a Magistrate under NDPS s. 52A, and the seizure memo (fard maqboozgi), seal handling and Malkhana entries. A disclosure statement in custody is examined under BSA s. 23. Bail is also subject to NDPS s. 37 where it applies.",
      pa: "ਲਾਜ਼ਮੀ ਤਲਾਸ਼ੀ ਸੁਰੱਖਿਆ, ਧਾਰਾ 52A NDPS ਅਧੀਨ ਸੈਂਪਲਿੰਗ, ਬਰਾਮਦਗੀ ਮੀਮੋ (ਫ਼ਰਦ ਮਕਬੂਜ਼ਗੀ) ਤਰੁੱਟੀਆਂ ਅਤੇ ਧਾਰਾ 23 BSA ਜਾਂਚ। ਪ੍ਰੈਕਟੀਸ਼ਨਰ ਬ੍ਰੀਫਿੰਗ (ਡਰਾਫਟ): NDPS ਕੇਸ ਬਹੁਤ ਹੱਦ ਤੱਕ ਪ੍ਰਕਿਰਿਆ ਉੱਤੇ ਨਿਰਭਰ ਕਰਦੇ ਹਨ. NDPS ਧਾਰਾ 42 ਅਧੀਨ ਸੂਚਨਾ ਦਰਜ ਕਰਨ ਅਤੇ ਭੇਜਣ, NDPS ਧਾਰਾ 50 ਅਧੀਨ ਨਿੱਜੀ ਤਲਾਸ਼ੀ ਦੀ ਸੁਰੱਖਿਆ, NDPS ਧਾਰਾ 52A ਅਧੀਨ ਮੈਜਿਸਟ੍ਰੇਟ ਅੱਗੇ ਇਨਵੈਂਟਰੀ, ਫ਼ੋਟੋਆਂ ਅਤੇ ਤਸਦੀਕਸ਼ੁਦਾ ਸੈਂਪਲਿੰਗ, ਅਤੇ ਜ਼ਬਤੀ ਮੀਮੋ (ਫ਼ਰਦ ਮਕਬੂਜ਼ਗੀ), ਮੋਹਰ ਦੀ ਸੰਭਾਲ ਅਤੇ ਮਾਲਖ਼ਾਨਾ ਐਂਟਰੀਆਂ ਜਾਂਚੋ. ਹਿਰਾਸਤ ਵਿੱਚ ਦਿੱਤੇ ਖੁਲਾਸਾ ਬਿਆਨ ਦੀ ਜਾਂਚ BSA ਧਾਰਾ 23 ਅਧੀਨ ਹੁੰਦੀ ਹੈ. ਜਿੱਥੇ NDPS ਧਾਰਾ 37 ਲਾਗੂ ਹੋਵੇ, ਜ਼ਮਾਨਤ ਉਸ ਦੇ ਵੀ ਅਧੀਨ ਹੈ.",
      hi: "अनिवार्य तलाशी सुरक्षा, धारा 52A NDPS के अंतर्गत नमूनाकरण, बरामदगी मेमो त्रुटियां और धारा 23 BSA परीक्षण।",
    },
    punjabCourtFocus: {
      en: "Special NDPS Courts (Sangrur), Sunam SDJM Magistrate Certification & P&H High Court",
      pa: "ਸਪੈਸ਼ਲ NDPS ਅਦਾਲਤ (ਸੰਗਰੂਰ), ਸੁਨਾਮ ਮੈਜਿਸਟ੍ਰੇਟ ਤਸਦੀਕ ਅਤੇ ਪੰਜਾਬ ਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ",
      hi: "विशेष NDPS न्यायालय (संगरूर), सुनाम मजिस्ट्रेट प्रमाणन एवं पंजाब व हरियाणा उच्च न्यायालय",
    },
    keyStatutes: [
      "Sec. 42 & 50 NDPS Act, 1985 (Information & Personal Search)",
      "Sec. 52A NDPS Act, 1985 (Magistrate Inventory & Representative Sampling)",
      "Sec. 23 BSA, 2023 (corresp. Sec. 25–27 IEA — Discovery Statements)",
      "Sec. 37 NDPS Act, 1985 (Bail limitations for specified offences)",
      "Sec. 52A NDPS Act, 1985 — exact text and rules: VERIFICATION PENDING — official primary source retrieval pending",
    ],
    practiceChecklist: [
      {
        en: "Audit Magistrate certification under Sec. 52A NDPS, seal impressions, and Malkhana register (Register No. 19) chain.",
        pa: "ਧਾਰਾ 52A NDPS ਅਧੀਨ ਮੈਜਿਸਟ੍ਰੇਟ ਤਸਦੀਕ, ਮੋਹਰਾਂ ਅਤੇ ਮਾਲਖ਼ਾਨਾ ਰਜਿਸਟਰ ਨੰ. 19 ਦੀ ਲੜੀ ਜਾਂਚੋ।",
        hi: "धारा 52A NDPS के तहत मजिस्ट्रेट प्रमाणन, मुहरों और मालखाना रजिस्टर नं. 19 की श्रृंखला जांचें।",
      },
      {
        en: "Compare recovery memo (Fard Makboozgi) weight, independent witness presence, and CFSL dispatch delay.",
        pa: "ਬਰਾਮਦਗੀ ਮੀਮੋ ਵਿੱਚ ਵਜ਼ਨ, ਸੁਤੰਤਰ ਗਵਾਹ ਦੀ ਮੌਜੂਦਗੀ ਅਤੇ CFSL ਭੇਜਣ ਵਿੱਚ ਦੇਰੀ ਦੀ ਤੁਲਨਾ ਕਰੋ।",
        hi: "बरामदगी मेमो में वजन, स्वतंत्र गवाह की उपस्थिति और CFSL प्रेषण विलंब की तुलना करें।",
      },
      {
        en: "Check Sec. 23 BSA proviso requirements for any custodial disclosure statement leading to recovery.",
        pa: "ਬਰਾਮਦਗੀ ਵੱਲ ਲਿਜਾਣ ਵਾਲੇ ਹਿਰਾਸਤੀ ਬਿਆਨ ਲਈ ਧਾਰਾ 23 BSA ਦੀਆਂ ਸ਼ਰਤਾਂ ਜਾਂਚੋ।",
        hi: "बरामदगी से जुड़े हिरासती प्रकटीकरण बयान के लिए धारा 23 BSA की शर्तें जांचें।",
      },
      {
        en: "Briefing: Build a timeline from secret information or DDR entry, departure rapat, search, seizure, sealing, deposit in Malkhana and dispatch to the laboratory.",
        pa: "ਬ੍ਰੀਫਿੰਗ: ਗੁਪਤ ਸੂਚਨਾ ਜਾਂ ਡੀ.ਡੀ.ਆਰ. ਐਂਟਰੀ, ਰਵਾਨਗੀ ਰਪਟ, ਤਲਾਸ਼ੀ, ਜ਼ਬਤੀ, ਮੋਹਰ, ਮਾਲਖ਼ਾਨੇ ਵਿੱਚ ਜਮ੍ਹਾਂ ਅਤੇ ਲੈਬ ਭੇਜਣ ਤੱਕ ਦੀ ਸਮਾਂ-ਰੇਖਾ ਬਣਾਓ.",
        hi: "Briefing: Build a timeline from secret information or DDR entry, departure rapat, search, seizure, sealing, deposit in Malkhana and dispatch to the laboratory.",
      },
      {
        en: "Check whether the offer of search before a Magistrate or Gazetted Officer under NDPS s. 50 is recorded in writing and signed.",
        pa: "ਜਾਂਚੋ ਕਿ NDPS ਧਾਰਾ 50 ਅਧੀਨ ਮੈਜਿਸਟ੍ਰੇਟ ਜਾਂ ਗਜ਼ਟਿਡ ਅਫ਼ਸਰ ਅੱਗੇ ਤਲਾਸ਼ੀ ਦੀ ਪੇਸ਼ਕਸ਼ ਲਿਖਤੀ ਰੂਪ ਵਿੱਚ ਦਰਜ ਅਤੇ ਦਸਤਖ਼ਤਸ਼ੁਦਾ ਹੈ ਜਾਂ ਨਹੀਂ.",
        hi: "Check whether the offer of search before a Magistrate or Gazetted Officer under NDPS s. 50 is recorded in writing and signed.",
      },
      {
        en: "Compare sample seal impressions on the memo, Malkhana register and laboratory report.",
        pa: "ਮੀਮੋ, ਮਾਲਖ਼ਾਨਾ ਰਜਿਸਟਰ ਅਤੇ ਲੈਬ ਰਿਪੋਰਟ ਉੱਤੇ ਨਮੂਨਾ ਮੋਹਰਾਂ ਦੀ ਤੁਲਨਾ ਕਰੋ.",
        hi: "Compare sample seal impressions on the memo, Malkhana register and laboratory report.",
      },
      {
        en: "Verify independent witness participation and any videography of search and seizure under BNSS s. 105.",
        pa: "ਸੁਤੰਤਰ ਗਵਾਹਾਂ ਦੀ ਸ਼ਮੂਲੀਅਤ ਅਤੇ BNSS ਧਾਰਾ 105 ਅਧੀਨ ਤਲਾਸ਼ੀ ਅਤੇ ਜ਼ਬਤੀ ਦੀ ਕਿਸੇ ਵੀਡੀਓਗ੍ਰਾਫੀ ਦੀ ਤਸਦੀਕ ਕਰੋ.",
        hi: "Verify independent witness participation and any videography of search and seizure under BNSS s. 105.",
      },
    ],
    primaryModuleHref: "/fir-evidence-analysis",
  },
  {
    slug: "electronic-evidence-bsa-63",
    title: {
      en: "Electronic Evidence Certificates & Chain of Custody (BSA s. 63 / IEA s. 65B)",
      pa: "ਇਲੈਕਟ੍ਰਾਨਿਕ ਸਬੂਤ ਸਰਟੀਫਿਕੇਟ ਅਤੇ ਚੇਨ ਆਫ਼ ਕਸਟਡੀ (BSA 63 / IEA 65B)",
      hi: "इलेक्ट्रॉनिक साक्ष्य प्रमाणपत्र व चेन ऑफ कस्टडी (BSA 63 / IEA 65B)",
    },
    subtitle: {
      en: "Admissibility of CCTV footage, CDRs, WhatsApp/UPI logs, mandatory Schedule certificate & hash values under Sec. 63 BSA, and courtroom admissibility objections. Practitioner briefing (Draft): BSA s. 61 says nothing in the Adhiniyam denies admissibility of an electronic record on the ground that it is electronic, and BSA s. 62 allows contents of electronic records to be proved under BSA s. 63. BSA s. 63 sets conditions for admissibility of computer output and requires a certificate in the prescribed Schedule, with Part A by the person in charge and Part B by an expert. Check hash values, device identity and chain of custody from seizure to production.",
      pa: "CCTV ਫੁਟੇਜ, CDR, WhatsApp/UPI ਰਿਕਾਰਡ, ਧਾਰਾ 63 BSA ਅਧੀਨ ਲਾਜ਼ਮੀ ਸ਼ਡਿਊਲ ਸਰਟੀਫਿਕੇਟ ਤੇ ਹੈਸ਼ ਮੁੱਲ, ਅਤੇ ਅਦਾਲਤੀ ਇਤਰਾਜ਼। ਪ੍ਰੈਕਟੀਸ਼ਨਰ ਬ੍ਰੀਫਿੰਗ (ਡਰਾਫਟ): BSA ਧਾਰਾ 61 ਕਹਿੰਦੀ ਹੈ ਕਿ ਇਸ ਅਧਿਨਿਯਮ ਵਿੱਚ ਕੁਝ ਵੀ ਇਲੈਕਟ੍ਰਾਨਿਕ ਰਿਕਾਰਡ ਨੂੰ ਸਿਰਫ਼ ਇਲੈਕਟ੍ਰਾਨਿਕ ਹੋਣ ਕਰਕੇ ਗ੍ਰਾਹਤਾ ਤੋਂ ਨਹੀਂ ਰੋਕਦਾ, ਅਤੇ BSA ਧਾਰਾ 62 ਇਲੈਕਟ੍ਰਾਨਿਕ ਰਿਕਾਰਡ ਦੇ ਵਿਸ਼ੇ ਨੂੰ BSA ਧਾਰਾ 63 ਅਧੀਨ ਸਾਬਤ ਕਰਨ ਦਿੰਦੀ ਹੈ. BSA ਧਾਰਾ 63 ਕੰਪਿਊਟਰ ਆਉਟਪੁੱਟ ਦੀ ਗ੍ਰਾਹਤਾ ਲਈ ਸ਼ਰਤਾਂ ਤੈਅ ਕਰਦੀ ਹੈ ਅਤੇ ਨਿਰਧਾਰਤ ਸ਼ਡਿਊਲ ਵਿੱਚ ਸਰਟੀਫਿਕੇਟ ਮੰਗਦੀ ਹੈ, ਜਿਸ ਦਾ ਭਾਗ A ਇੰਚਾਰਜ ਵਿਅਕਤੀ ਅਤੇ ਭਾਗ B ਮਾਹਰ ਵੱਲੋਂ ਹੁੰਦਾ ਹੈ. ਹੈਸ਼ ਮੁੱਲ, ਡਿਵਾਈਸ ਦੀ ਪਛਾਣ ਅਤੇ ਜ਼ਬਤੀ ਤੋਂ ਪੇਸ਼ ਕਰਨ ਤੱਕ ਸੰਭਾਲ ਦੀ ਲੜੀ ਜਾਂਚੋ.",
      hi: "CCTV फुटेज, CDR, WhatsApp/UPI लॉग, धारा 63 BSA के अंतर्गत अनिवार्य अनुसूची प्रमाणपत्र व हैश मान, और न्यायालयीन आपत्तियाँ।",
    },
    punjabCourtFocus: {
      en: "Sangrur & Sunam Trial Courts, Cyber Crime Investigation Files & P&H High Court Appeals",
      pa: "ਸੰਗਰੂਰ ਅਤੇ ਸੁਨਾਮ ਟ੍ਰਾਇਲ ਅਦਾਲਤਾਂ, ਸਾਈਬਰ ਕ੍ਰਾਈਮ ਫਾਈਲਾਂ ਅਤੇ ਹਾਈ ਕੋਰਟ ਅਪੀਲਾਂ",
      hi: "संगरूर व सुनाम विचारण न्यायालय, साइबर अपराध फाइलें और उच्च न्यायालय अपीलें",
    },
    keyStatutes: [
      "Sec. 63 BSA, 2023 & Schedule (Part A & Part B Certificate)",
      "Sec. 65B IEA, 1872 (Legacy Electronic Evidence Certificate)",
      "Sec. 62 BSA, 2023 (Special Provisions as to Electronic Record)",
      "Sec. 61 BSA, 2023 (Admissibility of electronic or digital record)",
      "Sec. 63(4) BSA, 2023 & Schedule — certificate requirement: VERIFICATION PENDING — official primary source retrieval pending",
    ],
    practiceChecklist: [
      {
        en: "Verify Part A (device operator) and Part B (expert) signatures plus cryptographic hash value under the BSA Schedule.",
        pa: "BSA ਸ਼ਡਿਊਲ ਅਧੀਨ ਭਾਗ A (ਆਪਰੇਟਰ), ਭਾਗ B (ਮਾਹਰ) ਦੇ ਦਸਤਖ਼ਤ ਅਤੇ ਹੈਸ਼ ਮੁੱਲ ਤਸਦੀਕ ਕਰੋ।",
        hi: "BSA अनुसूची के तहत भाग A (ऑपरेटर), भाग B (विशेषज्ञ) के हस्ताक्षर व हैश मान सत्यापित करें।",
      },
      {
        en: "Raise timely mode-of-proof objection before marking uncertified pen-drives, screenshots, or CCTV clips as exhibits.",
        pa: "ਬਿਨਾਂ ਸਰਟੀਫਿਕੇਟ ਵਾਲੇ ਪੈਨ-ਡਰਾਈਵ, ਸਕਰੀਨਸ਼ਾਟ ਜਾਂ CCTV ਨੂੰ exhibit ਮਾਰਕ ਹੋਣ ਤੋਂ ਪਹਿਲਾਂ ਇਤਰਾਜ਼ ਦਰਜ ਕਰਵਾਓ।",
        hi: "अप्रमाणित पेन-ड्राइव, स्क्रीनशॉट या CCTV को exhibit अंकित होने से पहले आपत्ति दर्ज कराएं।",
      },
      {
        en: "Cross-check DVR timestamp drift, seizure memo hash parity, and uninterrupted chain of custody.",
        pa: "DVR ਸਮੇਂ ਦੇ ਫ਼ਰਕ, ਜ਼ਬਤੀ ਮੀਮੋ ਹੈਸ਼ ਅਤੇ ਨਿਰੰਤਰ ਚੇਨ ਆਫ਼ ਕਸਟਡੀ ਦੀ ਜਾਂਚ ਕਰੋ।",
        hi: "DVR समय अंतर, जब्ती मेमो हैश और निरंतर चेन ऑफ कस्टडी की जांच करें।",
      },
      {
        en: "Briefing: Identify the original device, who controlled it, when it was seized, and whether the seizure memo records make, model and identifiers.",
        pa: "ਬ੍ਰੀਫਿੰਗ: ਅਸਲ ਡਿਵਾਈਸ, ਉਸ ਉੱਤੇ ਕੰਟਰੋਲ ਰੱਖਣ ਵਾਲਾ, ਜ਼ਬਤੀ ਦਾ ਸਮਾਂ, ਅਤੇ ਇਹ ਪਛਾਣੋ ਕਿ ਜ਼ਬਤੀ ਮੀਮੋ ਵਿੱਚ ਬਣਾਉਣ ਵਾਲੀ ਕੰਪਨੀ, ਮਾਡਲ ਅਤੇ ਪਛਾਣ ਨੰਬਰ ਦਰਜ ਹਨ ਜਾਂ ਨਹੀਂ.",
        hi: "Briefing: Identify the original device, who controlled it, when it was seized, and whether the seizure memo records make, model and identifiers.",
      },
      {
        en: "Check that the certificate identifies the electronic record, describes the manner of production and gives hash values with the algorithm used.",
        pa: "ਜਾਂਚੋ ਕਿ ਸਰਟੀਫਿਕੇਟ ਇਲੈਕਟ੍ਰਾਨਿਕ ਰਿਕਾਰਡ ਦੀ ਪਛਾਣ ਕਰਦਾ ਹੈ, ਤਿਆਰ ਕਰਨ ਦਾ ਤਰੀਕਾ ਦੱਸਦਾ ਹੈ ਅਤੇ ਵਰਤੇ ਗਏ ਐਲਗੋਰਿਦਮ ਸਮੇਤ ਹੈਸ਼ ਮੁੱਲ ਦਿੰਦਾ ਹੈ.",
        hi: "Check that the certificate identifies the electronic record, describes the manner of production and gives hash values with the algorithm used.",
      },
      {
        en: "For CCTV, compare DVR time with actual time, and check continuity of footage and export logs.",
        pa: "ਸੀ.ਸੀ.ਟੀ.ਵੀ. ਲਈ ਡੀ.ਵੀ.ਆਰ. ਦੇ ਸਮੇਂ ਦੀ ਤੁਲਨਾ ਅਸਲ ਸਮੇਂ ਨਾਲ ਕਰੋ, ਅਤੇ ਫੁਟੇਜ ਦੀ ਨਿਰੰਤਰਤਾ ਅਤੇ ਐਕਸਪੋਰਟ ਲੌਗ ਜਾਂਚੋ.",
        hi: "For CCTV, compare DVR time with actual time, and check continuity of footage and export logs.",
      },
      {
        en: "For call detail records, check the nodal officer certificate and the tower location interpretation before relying on location.",
        pa: "ਕਾਲ ਡਿਟੇਲ ਰਿਕਾਰਡ ਲਈ, ਲੋਕੇਸ਼ਨ ਉੱਤੇ ਭਰੋਸਾ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਨੋਡਲ ਅਫ਼ਸਰ ਦਾ ਸਰਟੀਫਿਕੇਟ ਅਤੇ ਟਾਵਰ ਲੋਕੇਸ਼ਨ ਦੀ ਵਿਆਖਿਆ ਜਾਂਚੋ.",
        hi: "For call detail records, check the nodal officer certificate and the tower location interpretation before relying on location.",
      },
    ],
    primaryModuleHref: "/evidence-workbench",
  },
  {
    slug: "trial-cross-examination",
    title: {
      en: "Trial Contradictions, Charge-Sheet Scrutiny & Cross-Examination (BSA s. 148 / BNSS s. 180)",
      pa: "ਟ੍ਰਾਇਲ ਵਿਰੋਧਾਭਾਸ, ਚਲਾਨ ਪੜਤਾਲ ਅਤੇ ਜਿਰਾਹ (BSA 148 / BNSS 180)",
      hi: "विचारण विरोधाभास, आरोप-पत्र परीक्षण व जिरह (BSA 148 / BNSS 180)",
    },
    subtitle: {
      en: "Confronting witnesses with prior police statements (BNSS s. 180 / CrPC s. 161), charge-sheet timeline contradictions, and structured defence cross-examination drills. Practitioner briefing (Draft): Trial preparation starts with the papers supplied under BNSS s. 230. Witnesses are examined in the order set by BSA s. 143: examination-in-chief, cross-examination and re-examination. A witness may be contradicted with a previous written statement under BSA s. 148 after attention is drawn to the relevant parts, and statements to police are governed by BNSS ss. 180 and 181. After prosecution evidence, the accused is examined under BNSS s. 351 and may lead defence evidence.",
      pa: "ਪਿਛਲੇ ਪੁਲਿਸ ਬਿਆਨਾਂ (BNSS 180 / CrPC 161) ਨਾਲ ਗਵਾਹਾਂ ਦਾ ਸਾਹਮਣਾ, ਚਲਾਨ ਸਮਾਂ-ਰੇਖਾ ਵਿਰੋਧਾਭਾਸ ਅਤੇ ਬਚਾਅ ਪੱਖ ਦੀ ਜਿਰਾਹ। ਪ੍ਰੈਕਟੀਸ਼ਨਰ ਬ੍ਰੀਫਿੰਗ (ਡਰਾਫਟ): ਟ੍ਰਾਇਲ ਦੀ ਤਿਆਰੀ BNSS ਧਾਰਾ 230 ਅਧੀਨ ਮਿਲੇ ਕਾਗ਼ਜ਼ਾਂ ਤੋਂ ਸ਼ੁਰੂ ਹੁੰਦੀ ਹੈ. ਗਵਾਹਾਂ ਦੀ ਪੁੱਛਗਿੱਛ BSA ਧਾਰਾ 143 ਵਿੱਚ ਤੈਅ ਕ੍ਰਮ ਅਨੁਸਾਰ ਹੁੰਦੀ ਹੈ: ਮੁੱਖ ਗਵਾਹੀ, ਜਿਰ੍ਹਾ ਅਤੇ ਮੁੜ-ਪੁੱਛਗਿੱਛ. ਗਵਾਹ ਦਾ ਧਿਆਨ ਸੰਬੰਧਤ ਹਿੱਸਿਆਂ ਵੱਲ ਦਿਵਾਉਣ ਤੋਂ ਬਾਅਦ BSA ਧਾਰਾ 148 ਅਧੀਨ ਪਿਛਲੇ ਲਿਖਤੀ ਬਿਆਨ ਨਾਲ ਖੰਡਨ ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ, ਅਤੇ ਪੁਲਿਸ ਨੂੰ ਦਿੱਤੇ ਬਿਆਨ BNSS ਧਾਰਾਵਾਂ 180 ਅਤੇ 181 ਅਧੀਨ ਹਨ. ਸਰਕਾਰੀ ਗਵਾਹੀ ਤੋਂ ਬਾਅਦ ਮੁਲਜ਼ਮ ਦੀ ਪੁੱਛਗਿੱਛ BNSS ਧਾਰਾ 351 ਅਧੀਨ ਹੁੰਦੀ ਹੈ ਅਤੇ ਬਚਾਅ ਪੱਖ ਗਵਾਹੀ ਪੇਸ਼ ਕਰ ਸਕਦਾ ਹੈ.",
      hi: "पूर्व पुलिस बयानों (BNSS 180 / CrPC 161) से गवाहों का सामना, आरोप-पत्र समय-रेखा विरोधाभास और बचाव पक्ष जिरह अभ्यास।",
    },
    punjabCourtFocus: {
      en: "Sangrur Sessions Trials, Sunam SDJM Warrant/Summons Trials & P&H HC Criminal Appeals",
      pa: "ਸੰਗਰੂਰ ਸੈਸ਼ਨ ਟ੍ਰਾਇਲ, ਸੁਨਾਮ ਮੈਜਿਸਟ੍ਰੇਟ ਟ੍ਰਾਇਲ ਅਤੇ ਹਾਈ ਕੋਰਟ ਫੌਜਦਾਰੀ ਅਪੀਲਾਂ",
      hi: "संगरूर सत्र विचारण, सुनाम मजिस्ट्रेट विचारण एवं उच्च न्यायालय आपराधिक अपीलें",
    },
    keyStatutes: [
      "Sec. 148 BSA, 2023 (corresp. Sec. 145 IEA — Cross-Exam on Prior Statements)",
      "Sec. 180 & 181 BNSS, 2023 (corresp. Sec. 161 & 162 CrPC)",
      "Sec. 193 BNSS, 2023 (corresp. Sec. 173 CrPC — Final Report / Challan)",
      "Sec. 143 BSA, 2023 (corresp. Sec. 138 IEA — Order of examinations)",
      "Sec. 351 BNSS, 2023 (corresp. Sec. 313 CrPC — Examination of accused)",
    ],
    practiceChecklist: [
      {
        en: "Build a three-column matrix comparing FIR, BNSS s. 180 / CrPC s. 161 statement, and examination-in-chief.",
        pa: "FIR, BNSS 180 / CrPC 161 ਬਿਆਨ ਅਤੇ ਮੁੱਖ ਗਵਾਹੀ ਦੀ ਤਿੰਨ-ਕਾਲਮ ਤੁਲਨਾ ਤਿਆਰ ਕਰੋ।",
        hi: "FIR, BNSS 180 / CrPC 161 बयान और मुख्य परीक्षण की तीन-स्तंभ तुलना तैयार करें।",
      },
      {
        en: "Follow Sec. 148 BSA confrontation steps strictly before proving material omissions through the Investigating Officer.",
        pa: "ਤਫ਼ਤੀਸ਼ੀ ਅਫ਼ਸਰ ਰਾਹੀਂ ਮਹੱਤਵਪੂਰਨ ਕਮੀਆਂ ਸਾਬਤ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਧਾਰਾ 148 BSA ਦੀ ਪ੍ਰਕਿਰਿਆ ਪੂਰੀ ਕਰੋ।",
        hi: "जांच अधिकारी से महत्वपूर्ण लोप सिद्ध करने से पहले धारा 148 BSA की प्रक्रिया पूरी करें।",
      },
      {
        en: "Verify supply of all relied-upon documents under BNSS s. 230 (CrPC s. 207) prior to framing of charge.",
        pa: "ਦੋਸ਼ ਤੈਅ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ BNSS 230 (CrPC 207) ਅਧੀਨ ਸਾਰੇ ਦਸਤਾਵੇਜ਼ਾਂ ਦੀ ਸਪਲਾਈ ਤਸਦੀਕ ਕਰੋ।",
        hi: "आरोप तय होने से पहले BNSS 230 (CrPC 207) के तहत सभी दस्तावेजों की आपूर्ति सत्यापित करें।",
      },
      {
        en: "Briefing: Prepare a witness-wise chart listing each prosecution witness, the facts to be proved through that witness and the documents relied on.",
        pa: "ਬ੍ਰੀਫਿੰਗ: ਹਰ ਸਰਕਾਰੀ ਗਵਾਹ, ਉਸ ਰਾਹੀਂ ਸਾਬਤ ਕੀਤੇ ਜਾਣ ਵਾਲੇ ਤੱਥ ਅਤੇ ਭਰੋਸਾ ਕੀਤੇ ਦਸਤਾਵੇਜ਼ ਦੱਸਣ ਵਾਲਾ ਗਵਾਹ-ਵਾਰ ਚਾਰਟ ਤਿਆਰ ਕਰੋ.",
        hi: "Briefing: Prepare a witness-wise chart listing each prosecution witness, the facts to be proved through that witness and the documents relied on.",
      },
      {
        en: "Mark contradictions and omissions between the FIR, BNSS s. 180 statement and deposition, and plan confrontation in that sequence.",
        pa: "ਐਫ.ਆਈ.ਆਰ., BNSS ਧਾਰਾ 180 ਬਿਆਨ ਅਤੇ ਗਵਾਹੀ ਵਿਚਕਾਰ ਵਿਰੋਧਾਭਾਸ ਅਤੇ ਕਮੀਆਂ ਨਿਸ਼ਾਨਬੱਧ ਕਰੋ, ਅਤੇ ਉਸੇ ਕ੍ਰਮ ਵਿੱਚ ਸਾਹਮਣਾ ਕਰਵਾਉਣ ਦੀ ਯੋਜਨਾ ਬਣਾਓ.",
        hi: "Mark contradictions and omissions between the FIR, BNSS s. 180 statement and deposition, and plan confrontation in that sequence.",
      },
      {
        en: "Object to leading questions on disputed matters during examination-in-chief under BSA s. 146.",
        pa: "BSA ਧਾਰਾ 146 ਅਧੀਨ ਮੁੱਖ ਗਵਾਹੀ ਦੌਰਾਨ ਵਿਵਾਦਤ ਗੱਲਾਂ ਉੱਤੇ ਸੁਝਾਊ ਸਵਾਲਾਂ ਉੱਤੇ ਇਤਰਾਜ਼ ਕਰੋ.",
        hi: "Object to leading questions on disputed matters during examination-in-chief under BSA s. 146.",
      },
      {
        en: "Review the examination of the accused under BNSS s. 351 to ensure incriminating circumstances were put clearly.",
        pa: "BNSS ਧਾਰਾ 351 ਅਧੀਨ ਮੁਲਜ਼ਮ ਦੀ ਪੁੱਛਗਿੱਛ ਦੀ ਸਮੀਖਿਆ ਕਰੋ ਤਾਂ ਜੋ ਪੱਕਾ ਹੋਵੇ ਕਿ ਦੋਸ਼ ਵੱਲ ਇਸ਼ਾਰਾ ਕਰਨ ਵਾਲੇ ਹਾਲਾਤ ਸਾਫ਼ ਤੌਰ ਤੇ ਰੱਖੇ ਗਏ ਸਨ.",
        hi: "Review the examination of the accused under BNSS s. 351 to ensure incriminating circumstances were put clearly.",
      },
    ],
    primaryModuleHref: "/courtroom-simulator",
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
