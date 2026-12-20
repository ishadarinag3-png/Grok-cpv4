import type { LanguageMode } from '@/lib/legal-data';
import {
  canPersistToUnencryptedLocalStorage,
  evaluateBriefExportReadiness,
  type BriefExportReadiness,
  type EditorialStage,
  type OfflineStorageRecordType,
  type PrecedentTreatmentStatus,
} from '@/lib/legal-verification';
import {
  STATUTORY_MAPPINGS,
  type StatutoryMappingRecord,
} from '@/lib/statutory-comparison';
import {
  BILINGUAL_LEGAL_LEXICON,
  type BilingualLexiconEntry,
} from '@/lib/legal-digests-bilingual';

export type TutorLanguageMode = LanguageMode | 'en-pa';

export interface LocalizedTutorText {
  en: string;
  pa: string;
  hi: string;
}

export const TUTOR_DEMO_BADGE =
  'DRAFT · SYNTHETIC DEMO · DETERMINISTIC LOCAL TUTOR (NO EXTERNAL PAID AI)' as const;

export const PRACTICE_TUTOR_POLICY = Object.freeze({
  paidAiEnabled: false as const,
  externalAiCallsAllowed: false as const,
  paymentProcessingEnabled: false as const,
  goodLawAllowed: false as const,
  filingReadyAllowed: false as const,
  unencryptedClientNotesAllowed: false as const,
  realClientDataProcessingEnabled: false as const,
  localDeterministicTutorOnly: true as const,
  ownerOnlyAdmin: true as const,
});

export const PRACTICE_TUTOR_DISCLAIMER: LocalizedTutorText = {
  en: 'DRAFT · SYNTHETIC DEMO · DETERMINISTIC LOCAL TUTOR (NO EXTERNAL PAID AI). Strictly educational Punjab criminal-practice issue-spotting & viva rehearsal for Sangrur, Sunam & P&H High Court trainees. Outputs are NEVER filing-ready and must never contain real client identifiers or confidential client notes.',
  pa: 'ਡਰਾਫਟ · ਸਿਨਥੈਟਿਕ ਡੈਮੋ · ਲੋਕਲ ਡਿਟਰਮਿਨਿਸਟਿਕ ਟਿਊਟਰ (ਕੋਈ ਬਾਹਰੀ ਪੇਡ AI ਨਹੀਂ)। ਸੰਗਰੂਰ, ਸੁਨਾਮ ਅਤੇ ਪੰਜਾਬ ਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ ਅਭਿਆਸ ਲਈ ਸਿਰਫ਼ ਸਿੱਖਿਆ-ਆਧਾਰਿਤ ਅਭਿਆਸ। ਨਤੀਜੇ ਕਦੇ ਵੀ ਅਦਾਲਤ ਵਿੱਚ ਫਾਈਲ ਕਰਨ ਲਈ ਤਿਆਰ ਨਹੀਂ ਹੁੰਦੇ।',
  hi: 'ड्राफ्ट · सिंथेटिक डेमो · लोकल डिटरमिनिस्टिक ट्यूटर (कोई बाहरी पेड AI नहीं)। संगरूर, सुनाम व पंजाब एवं हरियाणा उच्च न्यायालय अभ्यास हेतु केवल शैक्षणिक पूर्वाभ्यास। कोई भी आउटपुट न्यायालय में दाखिल करने हेतु तैयार नहीं है।',
};

export const TUTOR_DRILL_IDS = [
  'anticipatory-bail-viva',
  'zero-fir-quashing-drill',
  'ndps-recovery-safeguards',
  'electronic-evidence-bsa-63',
  'cross-examination-contradictions',
] as const;

export type TutorDrillId = (typeof TUTOR_DRILL_IDS)[number];

export interface TutorIssueOption {
  id: string;
  label: LocalizedTutorText;
  isCoreIssue: boolean;
  weight: number;
  rationale: LocalizedTutorText;
}

export interface RecommendedModuleRoute {
  href:
    | '/law-comparison'
    | '/practice-hub'
    | '/court-workflows'
    | '/courtroom-simulator'
    | '/drafting-studio'
    | '/fir-evidence-analysis';
  title: LocalizedTutorText;
  reason: LocalizedTutorText;
}

export interface TutorDrill {
  id: TutorDrillId;
  trackTitle: LocalizedTutorText;
  title: LocalizedTutorText;
  forum: LocalizedTutorText;
  statuteFocus: string;
  difficulty: 'Foundation' | 'Intermediate' | 'Advanced';
  editorialStage: EditorialStage;
  treatmentStatus: PrecedentTreatmentStatus;
  factPattern: LocalizedTutorText;
  vivaQuestion: LocalizedTutorText;
  issues: readonly TutorIssueOption[];
  socraticHints: readonly LocalizedTutorText[];
  linkedStatutoryMappingIds: readonly string[];
  linkedLexiconIds: readonly string[];
  recommendedRoutes: readonly RecommendedModuleRoute[];
}

export function formatTutorText(
  field: LocalizedTutorText,
  mode: TutorLanguageMode
): string {
  if (mode === 'pa') return field.pa;
  if (mode === 'hi') return field.hi;
  if (mode === 'en-pa') return `${field.en} · ${field.pa}`;
  return field.en;
}

const ROUTE_CATALOG: Record<RecommendedModuleRoute['href'], RecommendedModuleRoute> = {
  '/law-comparison': {
    href: '/law-comparison',
    title: {
      en: 'IPC/BNS · CrPC/BNSS · IEA/BSA Comparison',
      pa: 'IPC/BNS · CrPC/BNSS · IEA/BSA ਤੁਲਨਾ',
      hi: 'IPC/BNS · CrPC/BNSS · IEA/BSA तुलना',
    },
    reason: {
      en: 'Verify transitional statutory correspondence before framing viva submissions.',
      pa: 'ਬਹਿਸ ਤੋਂ ਪਹਿਲਾਂ ਪੁਰਾਣੇ ਅਤੇ ਨਵੇਂ ਕਾਨੂੰਨਾਂ ਦੀਆਂ ਧਾਰਾਵਾਂ ਦੀ ਤੁਲਨਾ ਕਰੋ।',
      hi: 'बहस से पहले पुराने व नए कानूनों की धाराओं की तुलना सत्यापित करें।',
    },
  },
  '/practice-hub': {
    href: '/practice-hub',
    title: {
      en: 'Unified Search & Criminal Topic Hubs',
      pa: 'ਏਕੀਕ੍ਰਿਤ ਖੋਜ ਅਤੇ ਵਿਸ਼ਾ ਹੱਬ',
      hi: 'एकीकृत खोज और विषय हब',
    },
    reason: {
      en: 'Review cross-academy bail, quashing, NDPS, and trial checklists together.',
      pa: 'ਜ਼ਮਾਨਤ, ਰੱਦ ਕਰਨ, NDPS ਅਤੇ ਟ੍ਰਾਇਲ ਚੈੱਕਲਿਸਟਾਂ ਇੱਕ ਥਾਂ ਪੜ੍ਹੋ।',
      hi: 'जमानत, रद्द करने, NDPS और ट्रायल चेकलिस्ट एक स्थान पर पढ़ें।',
    },
  },
  '/court-workflows': {
    href: '/court-workflows',
    title: {
      en: 'Citation Alerts & Punjab Court Workflows',
      pa: 'ਸਾਈਟੇਸ਼ਨ ਅਲਰਟ ਅਤੇ ਪੰਜਾਬ ਅਦਾਲਤੀ ਵਰਕਫਲੋ',
      hi: 'साइटेशन अलर्ट और पंजाब न्यायालय कार्यप्रवाह',
    },
    reason: {
      en: 'Walk through Sangrur, Sunam & P&H High Court procedural filing checklists.',
      pa: 'ਸੰਗਰੂਰ, ਸੁਨਾਮ ਅਤੇ ਹਾਈ ਕੋਰਟ ਦੀਆਂ ਪ੍ਰਕਿਰਿਆਤਮਕ ਚੈੱਕਲਿਸਟਾਂ ਦਾ ਅਭਿਆਸ ਕਰੋ।',
      hi: 'संगरूर, सुनाम व उच्च न्यायालय की प्रक्रियात्मक चेकलिस्ट का अभ्यास करें।',
    },
  },
  '/courtroom-simulator': {
    href: '/courtroom-simulator',
    title: {
      en: 'Virtual Courtroom Simulator',
      pa: 'ਵਰਚੁਅਲ ਕੋਰਟਰੂਮ ਸਿਮੂਲੇਟਰ',
      hi: 'वर्चुअल कोर्टरूम सिम्युलेटर',
    },
    reason: {
      en: 'Rehearse live bench questions and oral objections in a safe synthetic courtroom.',
      pa: 'ਬੈਂਚ ਦੇ ਸਵਾਲਾਂ ਅਤੇ ਮੌਖਿਕ ਇਤਰਾਜ਼ਾਂ ਦਾ ਸੁਰੱਖਿਅਤ ਅਭਿਆਸ ਕਰੋ।',
      hi: 'बेंच के प्रश्नों और मौखिक आपत्तियों का सुरक्षित अभ्यास करें।',
    },
  },
  '/drafting-studio': {
    href: '/drafting-studio',
    title: {
      en: 'Legal Drafting Studio (Educational Templates)',
      pa: 'ਕਾਨੂੰਨੀ ਡਰਾਫਟਿੰਗ ਸਟੂਡੀਓ',
      hi: 'विधिक ड्राफ्टिंग स्टूडियो',
    },
    reason: {
      en: 'Practice structuring bail petitions, quashing grounds, and verification clauses.',
      pa: 'ਜ਼ਮਾਨਤ ਅਰਜ਼ੀਆਂ ਅਤੇ ਰੱਦ ਕਰਨ ਦੇ ਆਧਾਰਾਂ ਦਾ ਢਾਂਚਾ ਤਿਆਰ ਕਰਨਾ ਸਿੱਖੋ।',
      hi: 'जमानत याचिका और रद्द करने के आधारों की संरचना तैयार करना सीखें।',
    },
  },
  '/fir-evidence-analysis': {
    href: '/fir-evidence-analysis',
    title: {
      en: 'FIR, Charge-Sheet & Evidence Contradiction Analysis',
      pa: 'FIR, ਚਲਾਨ ਅਤੇ ਸਬੂਤ ਵਿਰੋਧਾਭਾਸ ਵਿਸ਼ਲੇਸ਼ਣ',
      hi: 'FIR, चालान और साक्ष्य विरोधाभास विश्लेषण',
    },
    reason: {
      en: 'Practice spotting recovery-memo gaps, 161/180 omissions, and BSA s. 63 defects.',
      pa: 'ਬਰਾਮਦਗੀ ਮੀਮੋ ਦੀਆਂ ਖਾਮੀਆਂ ਅਤੇ ਬਿਆਨਾਂ ਦੇ ਵਿਰੋਧਾਭਾਸ ਪਛਾਣਨ ਦਾ ਅਭਿਆਸ ਕਰੋ।',
      hi: 'बरामदगी मीमो की खामियां और बयानों के विरोधाभास पहचानने का अभ्यास करें।',
    },
  },
};

export const PRACTICE_TUTOR_DRILLS: readonly TutorDrill[] = [
  {
    id: 'anticipatory-bail-viva',
    trackTitle: {
      en: 'Track 1 · Anticipatory Bail & Remand',
      pa: 'ਟਰੈਕ 1 · ਅਗਾਊਂ ਜ਼ਮਾਨਤ ਅਤੇ ਰਿਮਾਂਡ',
      hi: 'ट्रैक 1 · अग्रिम जमानत और रिमांड',
    },
    title: {
      en: 'Anticipatory Bail & Custodial Interrogation Arguments (BNSS s. 482)',
      pa: 'ਅਗਾਊਂ ਜ਼ਮਾਨਤ ਅਤੇ ਹਿਰਾਸਤੀ ਪੁੱਛਗਿੱਛ ਬਹਿਸ (BNSS ਧਾਰਾ 482)',
      hi: 'अग्रिम जमानत एवं हिरासती पूछताछ बहस (BNSS धारा 482)',
    },
    forum: {
      en: 'Sessions Court, Sangrur / Punjab & Haryana High Court',
      pa: 'ਸੈਸ਼ਨ ਕੋਰਟ, ਸੰਗਰੂਰ / ਪੰਜਾਬ ਅਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ',
      hi: 'सत्र न्यायालय, संगरूर / पंजाब एवं हरियाणा उच्च न्यायालय',
    },
    statuteFocus: 'BNSS s. 482 (CrPC s. 438) · BNS s. 318 (IPC s. 420)',
    difficulty: 'Foundation',
    editorialStage: 'draft',
    treatmentStatus: 'no_negative_treatment_found',
    factPattern: {
      en: 'Fictional Sangrur Demo: An FIR is registered at PS City Sangrur alleging a commercial supply dispute dressed up as cheating (BNS s. 318). All invoices and bank transfers are already with the Investigating Officer, and the fictional applicant is a local commission agent with deep roots in Sangrur.',
      pa: 'ਕਾਲਪਨਿਕ ਸੰਗਰੂਰ ਡੈਮੋ: ਥਾਣਾ ਸਿਟੀ ਸੰਗਰੂਰ ਵਿੱਚ ਵਪਾਰਕ ਲੈਣ-ਦੇਣ ਦੇ ਵਿਵਾਦ ਨੂੰ ਧੋਖਾਧੜੀ (BNS ਧਾਰਾ 318) ਵਜੋਂ ਦਰਜ ਕੀਤਾ ਗਿਆ ਹੈ। ਸਾਰੇ ਬਿੱਲ ਅਤੇ ਬੈਂਕ ਰਿਕਾਰਡ ਪਹਿਲਾਂ ਹੀ ਜਾਂਚ ਅਧਿਕਾਰੀ ਕੋਲ ਹਨ।',
      hi: 'काल्पनिक संगरूर डेमो: थाना सिटी संगरूर में व्यापारिक लेन-देन विवाद को धोखाधड़ी (BNS धारा 318) के रूप में दर्ज किया गया है। सभी बिल व बैंक रिकॉर्ड पहले से जांच अधिकारी के पास हैं।',
    },
    vivaQuestion: {
      en: 'Bench Viva Prompt: Identify the core legal issues you must establish before the Sessions Judge, Sangrur to secure interim protection under BNSS s. 482.',
      pa: 'ਬੈਂਚ ਵਾਈਵਾ ਸਵਾਲ: ਸੈਸ਼ਨ ਜੱਜ, ਸੰਗਰੂਰ ਅੱਗੇ BNSS ਧਾਰਾ 482 ਅਧੀਨ ਅੰਤਰਿਮ ਸੁਰੱਖਿਆ ਲਈ ਕਿਹੜੇ ਮੁੱਖ ਕਾਨੂੰਨੀ ਨੁਕਤੇ ਸਥਾਪਿਤ ਕਰਨੇ ਚਾਹੀਦੇ ਹਨ?',
      hi: 'बेंच वाइवा प्रश्न: सत्र न्यायाधीश, संगरूर के समक्ष BNSS धारा 482 के अंतर्गत अंतरिम संरक्षण हेतु कौन से मुख्य विधिक मुद्दे स्थापित करेंगे?',
    },
    issues: [
      {
        id: 'ab-issue-custodial-necessity',
        label: {
          en: 'Absence of custodial interrogation necessity where documentary/bank evidence is already seized',
          pa: 'ਦਸਤਾਵੇਜ਼ੀ ਅਤੇ ਬੈਂਕ ਸਬੂਤ ਪਹਿਲਾਂ ਹੀ ਕਬਜ਼ੇ ਵਿੱਚ ਹੋਣ ਕਾਰਨ ਹਿਰਾਸਤੀ ਪੁੱਛਗਿੱਛ ਦੀ ਲੋੜ ਨਹੀਂ',
          hi: 'दस्तावेजी व बैंक साक्ष्य पहले ही जब्त होने के कारण हिरासती पूछताछ आवश्यक नहीं',
        },
        isCoreIssue: true,
        weight: 35,
        rationale: {
          en: 'Courts scrutinise whether custodial interrogation is genuinely required or whether joining investigation suffices.',
          pa: 'ਅਦਾਲਤ ਇਹ ਵੇਖਦੀ ਹੈ ਕਿ ਕੀ ਹਿਰਾਸਤੀ ਪੁੱਛਗਿੱਛ ਅਸਲ ਵਿੱਚ ਜ਼ਰੂਰੀ ਹੈ ਜਾਂ ਜਾਂਚ ਵਿੱਚ ਸ਼ਾਮਲ ਹੋਣਾ ਕਾਫ਼ੀ ਹੈ।',
          hi: 'न्यायालय देखता है कि क्या हिरासती पूछताछ वास्तव में आवश्यक है या जांच में शामिल होना पर्याप्त है।',
        },
      },
      {
        id: 'ab-issue-bnss-482-factors',
        label: {
          en: 'BNSS s. 482 statutory factors: nature of accusation, antecedents, flight risk, and local roots',
          pa: 'BNSS ਧਾਰਾ 482 ਦੇ ਮਾਪਦੰਡ: ਦੋਸ਼ ਦੀ ਪ੍ਰਕਿਰਤੀ, ਪਿਛਲਾ ਰਿਕਾਰਡ ਅਤੇ ਫ਼ਰਾਰ ਹੋਣ ਦਾ ਖ਼ਤਰਾ ਨਾ ਹੋਣਾ',
          hi: 'BNSS धारा 482 के मानदंड: आरोप की प्रकृति, पूर्व रिकॉर्ड और फरार होने का जोखिम न होना',
        },
        isCoreIssue: true,
        weight: 35,
        rationale: {
          en: 'Structured submission on BNSS s. 482 factors addresses the exact judicial discretion framework.',
          pa: 'BNSS ਧਾਰਾ 482 ਦੇ ਮਾਪਦੰਡਾਂ ਤੇ ਸਪਸ਼ਟ ਬਹਿਸ ਅਦਾਲਤੀ ਵਿਵੇਕ ਨੂੰ ਸਹੀ ਦਿਸ਼ਾ ਦਿੰਦੀ ਹੈ।',
          hi: 'BNSS धारा 482 के मानदंडों पर संरचित प्रस्तुति न्यायिक विवेक को संबोधित करती है।',
        },
      },
      {
        id: 'ab-issue-civil-colour',
        label: {
          en: 'Distinguishing civil commercial breach from dishonest intention at inception',
          pa: 'ਸਿਵਲ ਵਪਾਰਕ ਵਿਵਾਦ ਅਤੇ ਸ਼ੁਰੂਆਤੀ ਬੇਈਮਾਨੀ ਨੀਅਤ ਵਿੱਚ ਫ਼ਰਕ',
          hi: 'सिविल व्यापारिक विवाद और प्रारंभिक बेईमान आशय में अंतर',
        },
        isCoreIssue: true,
        weight: 30,
        rationale: {
          en: 'Demonstrating an ongoing commercial ledger dispute helps counter mechanical arrest threats.',
          pa: 'ਵਪਾਰਕ ਖਾਤਾ-ਬਹੀ ਵਿਵਾਦ ਦਿਖਾਉਣਾ ਗੈਰ-ਜ਼ਰੂਰੀ ਗ੍ਰਿਫ਼ਤਾਰੀ ਦੇ ਖ਼ਤਰੇ ਨੂੰ ਘਟਾਉਂਦਾ ਹੈ।',
          hi: 'व्यापारिक लेजर विवाद दर्शाना यांत्रिक गिरफ्तारी के खतरे का प्रतिकार करता है।',
        },
      },
      {
        id: 'ab-distractor-good-law',
        label: {
          en: 'Claiming an unverified headnote is automatically "good_law" without checking subsequent treatment',
          pa: 'ਬਿਨਾਂ ਜਾਂਚ ਕੀਤੇ ਕਿਸੇ ਹੈੱਡਨੋਟ ਨੂੰ ਆਪਣੇ ਆਪ "good_law" ਕਹਿਣਾ',
          hi: 'बिना जांच किए किसी हेडनोट को स्वतः "good_law" घोषित करना',
        },
        isCoreIssue: false,
        weight: 0,
        rationale: {
          en: 'Never assert good_law without four-part official-source verification and subsequent treatment checks.',
          pa: 'ਚਾਰ-ਭਾਗੀ ਅਧਿਕਾਰਤ ਪੁਸ਼ਟੀ ਤੋਂ ਬਿਨਾਂ ਕਦੇ ਵੀ good_law ਦਾ ਦਾਅਵਾ ਨਾ ਕਰੋ।',
          hi: 'चार-भाग आधिकारिक सत्यापन के बिना कभी good_law का दावा न करें।',
        },
      },
    ],
    socraticHints: [
      {
        en: 'Hint 1: Ask what the Investigating Officer actually needs to recover from the accused if bank statements and invoices are already on record.',
        pa: 'ਸੰਕੇਤ 1: ਸੋਚੋ ਕਿ ਜਦੋਂ ਬੈਂਕ ਸਟੇਟਮੈਂਟਾਂ ਅਤੇ ਬਿੱਲ ਪਹਿਲਾਂ ਹੀ ਰਿਕਾਰਡ ਤੇ ਹਨ, ਤਾਂ ਜਾਂਚ ਅਧਿਕਾਰੀ ਨੇ ਕੀ ਬਰਾਮਦ ਕਰਨਾ ਹੈ?',
        hi: 'संकेत 1: सोचें कि जब बैंक स्टेटमेंट और बिल पहले से रिकॉर्ड में हैं, तो जांच अधिकारी को क्या बरामद करना है?',
      },
      {
        en: 'Hint 2: Anchor your oral submission to the four statutory touchstones in BNSS s. 482 (corresponding to CrPC s. 438).',
        pa: 'ਸੰਕੇਤ 2: ਆਪਣੀ ਬਹਿਸ ਨੂੰ BNSS ਧਾਰਾ 482 (ਪੁਰਾਣੀ CrPC 438) ਦੇ ਚਾਰ ਕਾਨੂੰਨੀ ਮਾਪਦੰਡਾਂ ਨਾਲ ਜੋੜੋ।',
        hi: 'संकेत 2: अपनी बहस को BNSS धारा 482 (पूर्व CrPC 438) के चार वैधानिक मानदंडों से जोड़ें।',
      },
      {
        en: 'Hint 3: Offer an explicit undertaking to join investigation and cooperate without conceding guilt.',
        pa: 'ਸੰਕੇਤ 3: ਦੋਸ਼ ਕਬੂਲ ਕੀਤੇ ਬਿਨਾਂ ਜਾਂਚ ਵਿੱਚ ਸ਼ਾਮਲ ਹੋਣ ਦਾ ਸਪਸ਼ਟ ਭਰੋਸਾ ਪੇਸ਼ ਕਰੋ।',
        hi: 'संकेत 3: दोष स्वीकार किए बिना जांच में शामिल होने का स्पष्ट वचन प्रस्तुत करें।',
      },
    ],
    linkedStatutoryMappingIds: ['map-crpc-438-bnss-482', 'map-ipc-415-420-bns-318'],
    linkedLexiconIds: ['lex-anticipatory-bail', 'lex-bail-submission-phrase', 'lex-remand'],
    recommendedRoutes: [
      ROUTE_CATALOG['/law-comparison'],
      ROUTE_CATALOG['/court-workflows'],
      ROUTE_CATALOG['/courtroom-simulator'],
      ROUTE_CATALOG['/drafting-studio'],
    ],
  },
  {
    id: 'zero-fir-quashing-drill',
    trackTitle: {
      en: 'Track 2 · Zero-FIR & High Court Quashing',
      pa: 'ਟਰੈਕ 2 · ਜ਼ੀਰੋ-FIR ਅਤੇ ਹਾਈ ਕੋਰਟ ਰੱਦ ਕਰਨ ਦੀ ਅਰਜ਼ੀ',
      hi: 'ट्रैक 2 · ज़ीरो-FIR एवं उच्च न्यायालय निरस्तीकरण',
    },
    title: {
      en: 'Zero-FIR Registration & High Court Quashing Grounds (BNSS s. 173 / 528)',
      pa: 'ਜ਼ੀਰੋ-FIR ਦਰਜ ਕਰਨਾ ਅਤੇ ਹਾਈ ਕੋਰਟ ਰੱਦ ਕਰਨ ਦੇ ਆਧਾਰ (BNSS ਧਾਰਾ 173 / 528)',
      hi: 'ज़ीरो-FIR पंजीकरण व उच्च न्यायालय निरस्तीकरण आधार (BNSS धारा 173 / 528)',
    },
    forum: {
      en: 'Punjab & Haryana High Court, Chandigarh',
      pa: 'ਪੰਜਾਬ ਅਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ, ਚੰਡੀਗੜ੍ਹ',
      hi: 'पंजाब एवं हरियाणा उच्च न्यायालय, चंडीगढ़',
    },
    statuteFocus: 'BNSS s. 173 (CrPC s. 154) · BNSS s. 528 (CrPC s. 482)',
    difficulty: 'Intermediate',
    editorialStage: 'draft',
    treatmentStatus: 'no_negative_treatment_found',
    factPattern: {
      en: 'Fictional P&H HC Demo: A Zero-FIR is registered at Sunam regarding an alleged agreement dispute occurring in Ludhiana and transferred late. Even taking the FIR allegations at face value, no cognizable offence ingredient is disclosed and a parallel civil suit is pending.',
      pa: 'ਕਾਲਪਨਿਕ ਹਾਈ ਕੋਰਟ ਡੈਮੋ: ਲੁਧਿਆਣਾ ਵਿੱਚ ਹੋਏ ਸਮਝੌਤੇ ਦੇ ਵਿਵਾਦ ਬਾਰੇ ਸੁਨਾਮ ਵਿੱਚ ਜ਼ੀਰੋ-FIR ਦਰਜ ਹੋਈ। FIR ਦੇ ਤੱਥਾਂ ਨੂੰ ਜਿਉਂ ਦਾ ਤਿਉਂ ਮੰਨਣ ਤੇ ਵੀ ਕੋਈ ਸੰਗਿਆਨਯੋਗ ਅਪਰਾਧ ਨਹੀਂ ਬਣਦਾ।',
      hi: 'काल्पनिक उच्च न्यायालय डेमो: लुधियाना के अनुबंध विवाद पर सुनाम में ज़ीरो-FIR दर्ज की गई। FIR के तथ्यों को जस का तस मानने पर भी कोई संज्ञेय अपराध नहीं बनता।',
    },
    vivaQuestion: {
      en: 'Bench Viva Prompt: Which legal issues must you distinguish when arguing territorial transfer of a Zero-FIR vs. inherent quashing under BNSS s. 528?',
      pa: 'ਬੈਂਚ ਵਾਈਵਾ ਸਵਾਲ: ਜ਼ੀਰੋ-FIR ਦੇ ਤਬਾਦਲੇ ਅਤੇ BNSS ਧਾਰਾ 528 ਅਧੀਨ ਰੱਦ ਕਰਨ ਦੀ ਬਹਿਸ ਵਿੱਚ ਕਿਹੜੇ ਨੁਕਤੇ ਵੱਖ-ਵੱਖ ਰੱਖਣੇ ਚਾਹੀਦੇ ਹਨ?',
      hi: 'बेंच वाइवा प्रश्न: ज़ीरो-FIR स्थानांतरण और BNSS धारा 528 के तहत निरस्तीकरण बहस में कौन से मुद्दे अलग स्पष्ट करने होंगे?',
    },
    issues: [
      {
        id: 'zf-issue-zero-fir-duty',
        label: {
          en: 'Zero-FIR registration under BNSS s. 173 is valid irrespective of territorial jurisdiction, so lack of territory alone rarely quashes an FIR',
          pa: 'BNSS ਧਾਰਾ 173 ਅਧੀਨ ਜ਼ੀਰੋ-FIR ਖੇਤਰੀ ਅਧਿਕਾਰ ਖੇਤਰ ਤੋਂ ਬਿਨਾਂ ਵੀ ਦਰਜ ਹੋ ਸਕਦੀ ਹੈ, ਸਿਰਫ਼ ਇਸ ਆਧਾਰ ਤੇ ਰੱਦ ਨਹੀਂ ਹੁੰਦੀ',
          hi: 'BNSS धारा 173 के तहत ज़ीरो-FIR बिना क्षेत्रीय अधिकार क्षेत्र के भी दर्ज हो सकती है, केवल इसी आधार पर रद्द नहीं होती',
        },
        isCoreIssue: true,
        weight: 35,
        rationale: {
          en: 'BNSS s. 173 codifies Zero-FIR registration and transfer; territorial objection alone will usually result in transfer, not quashing.',
          pa: 'BNSS ਧਾਰਾ 173 ਜ਼ੀਰੋ-FIR ਦਰਜ ਕਰਨ ਅਤੇ ਤਬਾਦਲੇ ਦੀ ਵਿਵਸਥਾ ਕਰਦੀ ਹੈ।',
          hi: 'BNSS धारा 173 ज़ीरो-FIR पंजीकरण व स्थानांतरण का प्रावधान करती है।',
        },
      },
      {
        id: 'zf-issue-face-value-test',
        label: {
          en: 'Face-value test under BNSS s. 528: uncontroverted FIR allegations fail to disclose essential ingredients of any offence',
          pa: 'BNSS ਧਾਰਾ 528 ਅਧੀਨ ਫੇਸ-ਵੈਲਿਊ ਟੈਸਟ: FIR ਦੇ ਦੋਸ਼ ਕਿਸੇ ਅਪਰਾਧ ਦੇ ਜ਼ਰੂਰੀ ਤੱਤ ਪੂਰੇ ਨਹੀਂ ਕਰਦੇ',
          hi: 'BNSS धारा 528 के तहत फेस-वैल्यू परीक्षण: FIR के आरोप किसी अपराध के आवश्यक तत्व पूरे नहीं करते',
        },
        isCoreIssue: true,
        weight: 40,
        rationale: {
          en: 'Inherent quashing requires demonstrating that even uncontroverted allegations do not constitute a cognizable offence or amount to abuse of process.',
          pa: 'ਹਾਈ ਕੋਰਟ ਵਿੱਚ ਰੱਦ ਕਰਨ ਲਈ ਦਿਖਾਉਣਾ ਪੈਂਦਾ ਹੈ ਕਿ FIR ਦੇ ਦੋਸ਼ ਅਪਰਾਧ ਦੇ ਤੱਤ ਨਹੀਂ ਬਣਾਉਂਦੇ।',
          hi: 'निरस्तीकरण हेतु दर्शाना होता है कि अविवादित आरोप भी संज्ञेय अपराध नहीं बनाते।',
        },
      },
      {
        id: 'zf-issue-no-mini-trial',
        label: {
          en: 'Avoiding disputed defence documents that invite a prohibited mini-trial at the quashing stage',
          pa: 'ਰੱਦ ਕਰਨ ਦੇ ਪੜਾਅ ਤੇ ਵਿਵਾਦਿਤ ਬਚਾਅ ਦਸਤਾਵੇਜ਼ਾਂ ਰਾਹੀਂ ਮਿੰਨੀ-ਟ੍ਰਾਇਲ ਤੋਂ ਬਚਣਾ',
          hi: 'निरस्तीकरण चरण पर विवादित बचाव दस्तावेजों से मिनी-ट्रायल से बचना',
        },
        isCoreIssue: true,
        weight: 25,
        rationale: {
          en: 'Only sterling, unimpeachable public/admitted material should be relied upon at the s. 528 stage.',
          pa: 'ਸਿਰਫ਼ ਨਿਰਵਿਵਾਦ ਅਤੇ ਸਪਸ਼ਟ ਰਿਕਾਰਡ ਤੇ ਹੀ ਭਰੋਸਾ ਕਰਨਾ ਚਾਹੀਦਾ ਹੈ।',
          hi: 'केवल निर्विवाद और स्पष्ट रिकॉर्ड पर ही भरोसा किया जाना चाहिए।',
        },
      },
      {
        id: 'zf-distractor-mini-trial',
        label: {
          en: 'Asking the High Court to cross-examine prosecution witnesses in s. 528 proceedings',
          pa: 'ਧਾਰਾ 528 ਦੀ ਕਾਰਵਾਈ ਵਿੱਚ ਹਾਈ ਕੋਰਟ ਨੂੰ ਗਵਾਹਾਂ ਦੀ ਜਿਰਾਹ ਕਰਨ ਲਈ ਕਹਿਣਾ',
          hi: 'धारा 528 कार्यवाही में उच्च न्यायालय से गवाहों के प्रतिपरीक्षण का अनुरोध करना',
        },
        isCoreIssue: false,
        weight: 0,
        rationale: {
          en: 'The High Court does not conduct a trial or weigh disputed witness credibility in quashing jurisdiction.',
          pa: 'ਹਾਈ ਕੋਰਟ ਰੱਦ ਕਰਨ ਦੀ ਕਾਰਵਾਈ ਵਿੱਚ ਗਵਾਹਾਂ ਦੀ ਜਿਰਾਹ ਨਹੀਂ ਕਰਦੀ।',
          hi: 'उच्च न्यायालय निरस्तीकरण कार्यवाही में गवाहों का प्रतिपरीक्षण नहीं करता।',
        },
      },
    ],
    socraticHints: [
      {
        en: 'Hint 1: Separate procedural transfer of a Zero-FIR (BNSS s. 173) from substantive quashing grounds (BNSS s. 528).',
        pa: 'ਸੰਕੇਤ 1: ਜ਼ੀਰੋ-FIR ਦੇ ਤਬਾਦਲੇ (BNSS 173) ਅਤੇ ਰੱਦ ਕਰਨ ਦੇ ਆਧਾਰਾਂ (BNSS 528) ਨੂੰ ਵੱਖ ਕਰੋ।',
        hi: 'संकेत 1: ज़ीरो-FIR स्थानांतरण (BNSS 173) व निरस्तीकरण आधारों (BNSS 528) को अलग करें।',
      },
      {
        en: 'Hint 2: Apply the face-value test directly to each statutory ingredient of the alleged offence.',
        pa: 'ਸੰਕੇਤ 2: ਦੋਸ਼ਿਤ ਅਪਰਾਧ ਦੇ ਹਰ ਕਾਨੂੰਨੀ ਤੱਤ ਤੇ ਫੇਸ-ਵੈਲਿਊ ਟੈਸਟ ਲਾਗੂ ਕਰੋ।',
        hi: 'संकेत 2: कथित अपराध के प्रत्येक वैधानिक तत्व पर फेस-वैल्यू परीक्षण लागू करें।',
      },
      {
        en: 'Hint 3: Keep your annexures restricted to the FIR, undisputed civil pleadings, and unimpeachable official records.',
        pa: 'ਸੰਕੇਤ 3: ਅਨੁਲੱਗਕਾਂ ਨੂੰ FIR ਅਤੇ ਨਿਰਵਿਵਾਦ ਅਧਿਕਾਰਤ ਰਿਕਾਰਡ ਤੱਕ ਸੀਮਤ ਰੱਖੋ।',
        hi: 'संकेत 3: अनुलग्नकों को FIR व निर्विवाद आधिकारिक रिकॉर्ड तक सीमित रखें।',
      },
    ],
    linkedStatutoryMappingIds: ['map-crpc-154-bnss-173', 'map-ipc-415-420-bns-318'],
    linkedLexiconIds: ['lex-fir-rapat', 'lex-quashing', 'lex-challan'],
    recommendedRoutes: [
      ROUTE_CATALOG['/practice-hub'],
      ROUTE_CATALOG['/court-workflows'],
      ROUTE_CATALOG['/law-comparison'],
      ROUTE_CATALOG['/drafting-studio'],
    ],
  },
  {
    id: 'ndps-recovery-safeguards',
    trackTitle: {
      en: 'Track 3 · NDPS Recovery & Bail Safeguards',
      pa: 'ਟਰੈਕ 3 · NDPS ਬਰਾਮਦਗੀ ਅਤੇ ਸੁਰੱਖਿਆ ਨਿਯਮ',
      hi: 'ट्रैक 3 · NDPS बरामदगी और सुरक्षा उपाय',
    },
    title: {
      en: 'NDPS Personal Search & Independent Witness Scrutiny',
      pa: 'NDPS ਨਿੱਜੀ ਤਲਾਸ਼ੀ ਅਤੇ ਸੁਤੰਤਰ ਗਵਾਹਾਂ ਦੀ ਪੜਤਾਲ',
      hi: 'NDPS व्यक्तिगत तलाशी एवं स्वतंत्र गवाह जांच',
    },
    forum: {
      en: 'Special Court (NDPS), Sangrur & Sunam',
      pa: 'ਸਪੈਸ਼ਲ ਕੋਰਟ (NDPS), ਸੰਗਰੂਰ ਅਤੇ ਸੁਨਾਮ',
      hi: 'विशेष न्यायालय (NDPS), संगरूर व सुनाम',
    },
    statuteFocus: 'NDPS Act ss. 42, 50, 52A · BSA s. 23 (IEA ss. 25–27)',
    difficulty: 'Advanced',
    editorialStage: 'draft',
    treatmentStatus: 'no_negative_treatment_found',
    factPattern: {
      en: 'Fictional Sangrur NDPS Demo: A police naka near Sunam records chance recovery from a personal jacket pocket and a shoulder bag. The recovery memo bears the FIR number printed in the same ink before sending the ruqa, no gazetted officer or Magistrate was offered in writing, and Form M-29 seal impression details are missing.',
      pa: 'ਕਾਲਪਨਿਕ ਸੰਗਰੂਰ NDPS ਡੈਮੋ: ਸੁਨਾਮ ਨੇੜੇ ਨਾਕੇ ਤੇ ਨਿੱਜੀ ਜੈਕਟ ਦੀ ਜੇਬ ਅਤੇ ਬੈਗ ਵਿੱਚੋਂ ਬਰਾਮਦਗੀ ਦਿਖਾਈ ਗਈ। ਰੁੱਕਾ ਭੇਜਣ ਤੋਂ ਪਹਿਲਾਂ ਹੀ ਬਰਾਮਦਗੀ ਮੀਮੋ ਤੇ FIR ਨੰਬਰ ਦਰਜ ਹੈ ਅਤੇ ਫਾਰਮ M-29 ਸੀਲ ਵੇਰਵੇ ਗਾਇਬ ਹਨ।',
      hi: 'काल्पनिक संगरूर NDPS डेमो: सुनाम के पास नाके पर व्यक्तिगत जैकेट की जेब व बैग से बरामदगी दर्शाई गई। रुक्का भेजने से पहले ही बरामदगी मीमो पर FIR संख्या अंकित है और फॉर्म M-29 सील विवरण अनुपस्थित हैं।',
    },
    vivaQuestion: {
      en: 'Bench Viva Prompt: Identify the mandatory statutory & evidentiary defects to highlight during bail / trial arguments before the Special Judge (NDPS), Sangrur.',
      pa: 'ਬੈਂਚ ਵਾਈਵਾ ਸਵਾਲ: ਸਪੈਸ਼ਲ ਜੱਜ (NDPS), ਸੰਗਰੂਰ ਅੱਗੇ ਜ਼ਮਾਨਤ ਜਾਂ ਟ੍ਰਾਇਲ ਬਹਿਸ ਵਿੱਚ ਕਿਹੜੀਆਂ ਕਾਨੂੰਨੀ ਅਤੇ ਸਬੂਤ ਸੰਬੰਧੀ ਖਾਮੀਆਂ ਉਠਾਉਣੀਆਂ ਚਾਹੀਦੀਆਂ ਹਨ?',
      hi: 'बेंच वाइवा प्रश्न: विशेष न्यायाधीश (NDPS), संगरूर के समक्ष जमानत/ट्रायल बहस में कौन सी वैधानिक व साक्ष्य खामियां उठाएंगे?',
    },
    issues: [
      {
        id: 'ndps-issue-s50-personal-search',
        label: {
          en: 'NDPS s. 50 compliance scrutiny for personal jacket-pocket search (offer of Gazetted Officer / Magistrate)',
          pa: 'ਨਿੱਜੀ ਜੇਬ ਦੀ ਤਲਾਸ਼ੀ ਲਈ NDPS ਧਾਰਾ 50 ਦੀ ਪਾਲਣਾ (ਗਜ਼ਟਿਡ ਅਫ਼ਸਰ / ਮੈਜਿਸਟ੍ਰੇਟ ਦੀ ਪੇਸ਼ਕਸ਼)',
          hi: 'व्यक्तिगत जेब की तलाशी हेतु NDPS धारा 50 अनुपालन (राजपत्रित अधिकारी / मजिस्ट्रेट का विकल्प)',
        },
        isCoreIssue: true,
        weight: 35,
        rationale: {
          en: 'Whenever personal search is conducted alongside bag search, s. 50 compliance is strictly scrutinised on facts.',
          pa: 'ਜਦੋਂ ਨਿੱਜੀ ਤਲਾਸ਼ੀ ਹੁੰਦੀ ਹੈ ਤਾਂ ਧਾਰਾ 50 ਦੀ ਪਾਲਣਾ ਦੀ ਸਖ਼ਤ ਜਾਂਚ ਕੀਤੀ ਜਾਂਦੀ ਹੈ।',
          hi: 'व्यक्तिगत तलाशी होने पर धारा 50 के अनुपालन की कड़ी जांच होती है।',
        },
      },
      {
        id: 'ndps-issue-s52a-chain-custody',
        label: {
          en: 'NDPS s. 52A Magistrate inventory/sampling certification and Form M-29 / seal chain-of-custody gaps',
          pa: 'NDPS ਧਾਰਾ 52A ਮੈਜਿਸਟ੍ਰੇਟ ਸੈਂਪਲਿੰਗ ਅਤੇ ਫਾਰਮ M-29 / ਸੀਲ ਚੇਨ-ਆਫ਼-ਕਸਟਡੀ ਦੀਆਂ ਖਾਮੀਆਂ',
          hi: 'NDPS धारा 52A मजिस्ट्रेट सैंपलिंग व फॉर्म M-29 / सील चेन-ऑफ-कस्टडी की खामियां',
        },
        isCoreIssue: true,
        weight: 35,
        rationale: {
          en: 'Link evidence from spot sealing to malkhana deposit and FSL receipt is foundational in NDPS trials.',
          pa: 'ਮੌਕੇ ਦੀ ਸੀਲ ਤੋਂ ਮਾਲਖਾਨਾ ਅਤੇ FSL ਤੱਕ ਲਿੰਕ ਸਬੂਤ NDPS ਕੇਸਾਂ ਦੀ ਬੁਨਿਆਦ ਹਨ।',
          hi: 'मौके की सील से मालखाना व FSL तक लिंक साक्ष्य NDPS मामलों की बुनियाद हैं।',
        },
      },
      {
        id: 'ndps-issue-fir-on-memo',
        label: {
          en: 'Presence of FIR number on pre-ruqa recovery memo casting doubt on spot documentation chronology',
          pa: 'ਰੁੱਕਾ ਭੇਜਣ ਤੋਂ ਪਹਿਲਾਂ ਬਣੇ ਬਰਾਮਦਗੀ ਮੀਮੋ ਤੇ FIR ਨੰਬਰ ਹੋਣਾ ਦਸਤਾਵੇਜ਼ਾਂ ਦੀ ਸਮਾਂ-ਸਾਰਣੀ ਤੇ ਸ਼ੱਕ ਪਾਉਂਦਾ ਹੈ',
          hi: 'रुक्का भेजने से पूर्व बने बरामदगी मीमो पर FIR संख्या होना दस्तावेजी कालक्रम पर संदेह डालता है',
        },
        isCoreIssue: true,
        weight: 30,
        rationale: {
          en: 'Unexplained FIR numbers on documents prepared before FIR registration require cross-examination of the IO.',
          pa: 'FIR ਦਰਜ ਹੋਣ ਤੋਂ ਪਹਿਲਾਂ ਬਣੇ ਕਾਗਜ਼ਾਂ ਤੇ FIR ਨੰਬਰ ਬਾਰੇ ਜਾਂਚ ਅਧਿਕਾਰੀ ਤੋਂ ਜਿਰਾਹ ਜ਼ਰੂਰੀ ਹੈ।',
          hi: 'FIR दर्ज होने से पूर्व बने दस्तावेजों पर FIR संख्या पर जांच अधिकारी से प्रतिपरीक्षण आवश्यक है।',
        },
      },
      {
        id: 'ndps-distractor-confession',
        label: {
          en: 'Treating a police-custody confession as substantive proof of possession under BSA s. 23',
          pa: 'ਪੁਲਿਸ ਹਿਰਾਸਤ ਦੇ ਇਕਬਾਲੀਆ ਬਿਆਨ ਨੂੰ BSA ਧਾਰਾ 23 ਅਧੀਨ ਮੁੱਖ ਸਬੂਤ ਮੰਨਣਾ',
          hi: 'पुलिस हिरासत के संस्वीकृति बयान को BSA धारा 23 के तहत मुख्य साक्ष्य मानना',
        },
        isCoreIssue: false,
        weight: 0,
        rationale: {
          en: 'Confessions to police are barred; only strictly proved discovery of a distinct fact is admissible under BSA s. 23 proviso.',
          pa: 'ਪੁਲਿਸ ਅੱਗੇ ਇਕਬਾਲੀਆ ਬਿਆਨ ਸਬੂਤ ਵਜੋਂ ਮਨਜ਼ੂਰ ਨਹੀਂ ਹੁੰਦਾ।',
          hi: 'पुलिस के समक्ष संस्वीकृति साक्ष्य में ग्राह्य नहीं है।',
        },
      },
    ],
    socraticHints: [
      {
        en: 'Hint 1: Distinguish search of a bag vs. search of the person (jacket pocket) when invoking NDPS s. 50.',
        pa: 'ਸੰਕੇਤ 1: NDPS ਧਾਰਾ 50 ਲਈ ਬੈਗ ਦੀ ਤਲਾਸ਼ੀ ਅਤੇ ਨਿੱਜੀ ਜੇਬ ਦੀ ਤਲਾਸ਼ੀ ਵਿੱਚ ਫ਼ਰਕ ਸਪਸ਼ਟ ਕਰੋ।',
        hi: 'संकेत 1: NDPS धारा 50 हेतु बैग की तलाशी व व्यक्तिगत जेब की तलाशी में अंतर स्पष्ट करें।',
      },
      {
        en: 'Hint 2: Trace the sample parcel chronologically: spot memo → seal handover → Magistrate s. 52A order → malkhana register No. 19 → FSL.',
        pa: 'ਸੰਕੇਤ 2: ਸੈਂਪਲ ਪਾਰਸਲ ਦੀ ਲੜੀ ਚੈੱਕ ਕਰੋ: ਮੌਕਾ ਮੀਮੋ → ਸੀਲ → ਮੈਜਿਸਟ੍ਰੇਟ 52A → ਮਾਲਖਾਨਾ ਰਜਿਸਟਰ 19 → FSL।',
        hi: 'संकेत 2: सैंपल पार्सल का क्रम जांचें: स्पॉट मीमो → सील → मजिस्ट्रेट 52A → मालखाना रजिस्टर 19 → FSL।',
      },
      {
        en: 'Hint 3: Check the timestamp of the ruqa against when the FIR number could physically have been known at the naka.',
        pa: 'ਸੰਕੇਤ 3: ਰੁੱਕਾ ਭੇਜਣ ਦੇ ਸਮੇਂ ਅਤੇ FIR ਨੰਬਰ ਮਿਲਣ ਦੇ ਸਮੇਂ ਦਾ ਮਿਲਾਣ ਕਰੋ।',
        hi: 'संकेत 3: रुक्का भेजने के समय और FIR संख्या प्राप्त होने के समय का मिलान करें।',
      },
    ],
    linkedStatutoryMappingIds: ['map-iea-25-27-bsa-23'],
    linkedLexiconIds: ['lex-recovery-memo', 'lex-remand-opposition-phrase', 'lex-challan'],
    recommendedRoutes: [
      ROUTE_CATALOG['/fir-evidence-analysis'],
      ROUTE_CATALOG['/practice-hub'],
      ROUTE_CATALOG['/court-workflows'],
      ROUTE_CATALOG['/courtroom-simulator'],
    ],
  },
  {
    id: 'electronic-evidence-bsa-63',
    trackTitle: {
      en: 'Track 4 · Electronic Evidence (BSA s. 63)',
      pa: 'ਟਰੈਕ 4 · ਇਲੈਕਟ੍ਰਾਨਿਕ ਸਬੂਤ (BSA ਧਾਰਾ 63)',
      hi: 'ट्रैक 4 · इलेक्ट्रॉनिक साक्ष्य (BSA धारा 63)',
    },
    title: {
      en: 'Electronic Evidence Certificate & Hash Integrity Drill (BSA s. 63 / IEA s. 65B)',
      pa: 'ਇਲੈਕਟ੍ਰਾਨਿਕ ਸਬੂਤ ਸਰਟੀਫਿਕੇਟ ਅਤੇ ਹੈਸ਼ ਇੰਟੈਗਰਿਟੀ ਅਭਿਆਸ (BSA ਧਾਰਾ 63 / IEA 65B)',
      hi: 'इलेक्ट्रॉनिक साक्ष्य प्रमाण-पत्र एवं हैश इंटीग्रिटी अभ्यास (BSA धारा 63 / IEA 65B)',
    },
    forum: {
      en: 'Sessions Court, Sangrur / SDJM Court, Sunam',
      pa: 'ਸੈਸ਼ਨ ਕੋਰਟ, ਸੰਗਰੂਰ / SDJM ਕੋਰਟ, ਸੁਨਾਮ',
      hi: 'सत्र न्यायालय, संगरूर / SDJM न्यायालय, सुनाम',
    },
    statuteFocus: 'BSA s. 63 (IEA s. 65B) · Schedule Certificate + Hash Value',
    difficulty: 'Intermediate',
    editorialStage: 'draft',
    treatmentStatus: 'no_negative_treatment_found',
    factPattern: {
      en: 'Fictional Sunam Trial Demo: Prosecution seeks to exhibit a pen-drive copy of CCTV footage and WhatsApp screenshots during examination-in-chief of PW-4. No original DVR is produced, the certificate is signed by a constable who never operated the DVR, and neither Part A nor Part B expert hash value is annexed.',
      pa: 'ਕਾਲਪਨਿਕ ਸੁਨਾਮ ਟ੍ਰਾਇਲ ਡੈਮੋ: ਪ੍ਰੌਸੀਕਿਊਸ਼ਨ PW-4 ਦੀ ਗਵਾਹੀ ਵਿੱਚ CCTV ਦੀ ਪੈੱਨ-ਡ੍ਰਾਈਵ ਕਾਪੀ ਅਤੇ WhatsApp ਸਕਰੀਨਸ਼ਾਟ ਪੇਸ਼ ਕਰ ਰਹੀ ਹੈ। ਅਸਲ DVR ਪੇਸ਼ ਨਹੀਂ ਹੋਇਆ ਅਤੇ ਨਾ ਹੀ ਸਹੀ BSA 63 ਸਰਟੀਫਿਕੇਟ ਜਾਂ ਹੈਸ਼ ਵੈਲਿਊ ਹੈ।',
      hi: 'काल्पनिक सुनाम ट्रायल डेमो: अभियोजन PW-4 की गवाही में CCTV की पेन-ड्राइव प्रति और WhatsApp स्क्रीनशॉट प्रस्तुत कर रहा है। मूल DVR पेश नहीं है और न ही वैध BSA 63 प्रमाण-पत्र या हैश वैल्यू संलग्न है।',
    },
    vivaQuestion: {
      en: 'Bench Viva Prompt: What precise objection must you record at the moment of exhibition under BSA s. 63 (and IEA s. 65B for pre-July 2024 transitional trials)?',
      pa: 'ਬੈਂਚ ਵਾਈਵਾ ਸਵਾਲ: ਦਸਤਾਵੇਜ਼ ਨੂੰ ਐਗਜ਼ਿਬਿਟ ਕਰਦੇ ਸਮੇਂ BSA ਧਾਰਾ 63 ਅਧੀਨ ਕਿਹੜਾ ਸਟੀਕ ਇਤਰਾਜ਼ ਰਿਕਾਰਡ ਕਰਵਾਉਣਾ ਚਾਹੀਦਾ ਹੈ?',
      hi: 'बेंच वाइवा प्रश्न: साक्ष्य अंकित (एग्ज़िबिट) करते समय BSA धारा 63 के अंतर्गत कौन सी सटीक आपत्ति दर्ज करानी चाहिए?',
    },
    issues: [
      {
        id: 'ee-issue-timely-objection',
        label: {
          en: 'Raising a specific mode-of-proof objection BEFORE the exhibit mark is formally endorsed on the record',
          pa: 'ਰਿਕਾਰਡ ਤੇ ਐਗਜ਼ਿਬਿਟ ਮਾਰਕ ਲੱਗਣ ਤੋਂ ਪਹਿਲਾਂ ਸਬੂਤ ਦੇ ਤਰੀਕੇ ਤੇ ਸਪਸ਼ਟ ਇਤਰਾਜ਼ ਦਰਜ ਕਰਵਾਉਣਾ',
          hi: 'रिकॉर्ड पर एग्ज़िबिट अंकित होने से पहले साक्ष्य के तरीके पर स्पष्ट आपत्ति दर्ज कराना',
        },
        isCoreIssue: true,
        weight: 35,
        rationale: {
          en: 'Objecting to mode of proof at the time of tendering prevents later waiver arguments.',
          pa: 'ਸਹੀ ਸਮੇਂ ਤੇ ਇਤਰਾਜ਼ ਦਰਜ ਕਰਵਾਉਣ ਨਾਲ ਬਾਅਦ ਵਿੱਚ ਛੋਟ (waiver) ਦੀ ਦਲੀਲ ਨਹੀਂ ਚੱਲਦੀ।',
          hi: 'सही समय पर आपत्ति दर्ज कराने से बाद में छूट (waiver) का तर्क निष्फल होता है।',
        },
      },
      {
        id: 'ee-issue-bsa63-dual-part',
        label: {
          en: 'Mandatory BSA s. 63 Schedule certificate (Part A device-control signatory + Part B expert hash value) for secondary electronic output',
          pa: 'ਸੈਕੰਡਰੀ ਇਲੈਕਟ੍ਰਾਨਿਕ ਕਾਪੀ ਲਈ BSA ਧਾਰਾ 63 ਅਨੁਸੂਚੀ ਸਰਟੀਫਿਕੇਟ (ਭਾਗ A + ਭਾਗ B ਹੈਸ਼ ਵੈਲਿਊ) ਲਾਜ਼ਮੀ ਹੈ',
          hi: 'द्वितीयक इलेक्ट्रॉनिक प्रति हेतु BSA धारा 63 अनुसूची प्रमाण-पत्र (भाग A + भाग B हैश वैल्यू) अनिवार्य है',
        },
        isCoreIssue: true,
        weight: 40,
        rationale: {
          en: 'BSA s. 63 expands IEA s. 65B by requiring the prescribed Schedule certificate with hash value and expert attestation.',
          pa: 'BSA ਧਾਰਾ 63 ਵਿੱਚ ਨਿਰਧਾਰਤ ਸਰਟੀਫਿਕੇਟ ਅਤੇ ਹੈਸ਼ ਵੈਲਿਊ ਲਾਜ਼ਮੀ ਹਨ।',
          hi: 'BSA धारा 63 में निर्धारित प्रमाण-पत्र और हैश वैल्यू अनिवार्य हैं।',
        },
      },
      {
        id: 'ee-issue-competent-signatory',
        label: {
          en: 'Incompetence of a signatory who had neither lawful control over the DVR nor personal knowledge of extraction',
          pa: 'ਜਿਸ ਵਿਅਕਤੀ ਕੋਲ DVR ਦਾ ਕੰਟਰੋਲ ਨਹੀਂ ਸੀ, ਉਸ ਦੇ ਦਸਤਖ਼ਤ ਵਾਲਾ ਸਰਟੀਫਿਕੇਟ ਅਯੋਗ ਹੈ',
          hi: 'जिस व्यक्ति के पास DVR का नियंत्रण नहीं था, उसके हस्ताक्षर वाला प्रमाण-पत्र अमान्य है',
        },
        isCoreIssue: true,
        weight: 25,
        rationale: {
          en: 'The person in charge of the computer/communication device must certify lawful control and proper working condition.',
          pa: 'ਡਿਵਾਈਸ ਦੇ ਇੰਚਾਰਜ ਵਿਅਕਤੀ ਵੱਲੋਂ ਹੀ ਸਹੀ ਕੰਮ ਕਰਨ ਦੀ ਪੁਸ਼ਟੀ ਜ਼ਰੂਰੀ ਹੈ।',
          hi: 'डिवाइस के प्रभारी व्यक्ति द्वारा ही उचित कार्यशीलता का प्रमाणन आवश्यक है।',
        },
      },
      {
        id: 'ee-distractor-screenshots-self-proving',
        label: {
          en: 'Assuming printed WhatsApp screenshots are primary self-proving documents needing no certificate',
          pa: 'WhatsApp ਸਕਰੀਨਸ਼ਾਟ ਪ੍ਰਿੰਟ ਨੂੰ ਬਿਨਾਂ ਸਰਟੀਫਿਕੇਟ ਆਪਣੇ ਆਪ ਸਾਬਤ ਮੰਨਣਾ',
          hi: 'WhatsApp स्क्रीनशॉट प्रिंट को बिना प्रमाण-पत्र स्वतः सिद्ध मानना',
        },
        isCoreIssue: false,
        weight: 0,
        rationale: {
          en: 'Printed screenshots are secondary electronic outputs and require strict statutory certification and authenticity proof.',
          pa: 'ਪ੍ਰਿੰਟ ਕੀਤੇ ਸਕਰੀਨਸ਼ਾਟ ਸੈਕੰਡਰੀ ਇਲੈਕਟ੍ਰਾਨਿਕ ਸਬੂਤ ਹਨ ਅਤੇ ਸਰਟੀਫਿਕੇਟ ਤੋਂ ਬਿਨਾਂ ਮਨਜ਼ੂਰ ਨਹੀਂ।',
          hi: 'प्रिंटेड स्क्रीनशॉट द्वितीयक इलेक्ट्रॉनिक साक्ष्य हैं और प्रमाण-पत्र के बिना ग्राह्य नहीं।',
        },
      },
    ],
    socraticHints: [
      {
        en: 'Hint 1: First verify whether the trial is governed by BSA s. 63 (post-01 July 2024) or transitional IEA s. 65B.',
        pa: 'ਸੰਕੇਤ 1: ਪਹਿਲਾਂ ਜਾਂਚੋ ਕਿ ਟ੍ਰਾਇਲ ਤੇ BSA ਧਾਰਾ 63 ਲਾਗੂ ਹੈ ਜਾਂ ਪੁਰਾਣੀ IEA 65B।',
        hi: 'संकेत 1: पहले जांचें कि ट्रायल पर BSA धारा 63 लागू है या पूर्व IEA 65B।',
      },
      {
        en: 'Hint 2: Check who had lawful control of the original DVR and whether a cryptographic hash value was generated at seizure.',
        pa: 'ਸੰਕੇਤ 2: ਚੈੱਕ ਕਰੋ ਕਿ ਅਸਲ DVR ਕਿਸ ਦੇ ਕੰਟਰੋਲ ਵਿੱਚ ਸੀ ਅਤੇ ਕੀ ਜ਼ਬਤੀ ਵੇਲੇ ਹੈਸ਼ ਵੈਲਿਊ ਬਣਾਈ ਗਈ ਸੀ।',
        hi: 'संकेत 2: जांचें कि मूल DVR किसके नियंत्रण में था और क्या जब्ती के समय हैश वैल्यू बनाई गई थी।',
      },
      {
        en: 'Hint 3: Request the Presiding Officer to record "Objected to as to mode of proof & admissibility under BSA s. 63" verbatim.',
        pa: 'ਸੰਕੇਤ 3: ਅਦਾਲਤ ਨੂੰ "BSA ਧਾਰਾ 63 ਅਧੀਨ ਸਬੂਤ ਦੇ ਤਰੀਕੇ ਤੇ ਇਤਰਾਜ਼" ਸ਼ਬਦ-ਬ-ਸ਼ਬਦ ਦਰਜ ਕਰਨ ਦੀ ਬੇਨਤੀ ਕਰੋ।',
        hi: 'संकेत 3: न्यायालय से "BSA धारा 63 के तहत साक्ष्य की विधि पर आपत्ति" शब्दशः दर्ज करने का अनुरोध करें।',
      },
    ],
    linkedStatutoryMappingIds: ['map-iea-65b-bsa-63'],
    linkedLexiconIds: ['lex-electronic-certificate', 'lex-objection-electronic-phrase'],
    recommendedRoutes: [
      ROUTE_CATALOG['/law-comparison'],
      ROUTE_CATALOG['/fir-evidence-analysis'],
      ROUTE_CATALOG['/courtroom-simulator'],
    ],
  },
  {
    id: 'cross-examination-contradictions',
    trackTitle: {
      en: 'Track 5 · Cross-Examination & Contradictions',
      pa: 'ਟਰੈਕ 5 · ਜਿਰਾਹ ਅਤੇ ਬਿਆਨਾਂ ਦੇ ਵਿਰੋਧਾਭਾਸ',
      hi: 'ट्रैक 5 · प्रतिपरीक्षण एवं विरोधाभास',
    },
    title: {
      en: 'Prior Statement Contradictions & Material Omissions (BSA s. 148 / BNSS s. 180)',
      pa: 'ਪਿਛਲੇ ਬਿਆਨਾਂ ਦੇ ਵਿਰੋਧਾਭਾਸ ਅਤੇ ਮਹੱਤਵਪੂਰਨ ਕਮੀਆਂ (BSA ਧਾਰਾ 148 / BNSS ਧਾਰਾ 180)',
      hi: 'पूर्व बयानों के विरोधाभास व महत्वपूर्ण लोप (BSA धारा 148 / BNSS धारा 180)',
    },
    forum: {
      en: 'SDJM Court, Sunam / Sessions Trial, Sangrur',
      pa: 'SDJM ਕੋਰਟ, ਸੁਨਾਮ / ਸੈਸ਼ਨ ਟ੍ਰਾਇਲ, ਸੰਗਰੂਰ',
      hi: 'SDJM न्यायालय, सुनाम / सत्र विचारण, संगरूर',
    },
    statuteFocus: 'BSA s. 148 (IEA s. 145) · BNSS ss. 180–181 (CrPC ss. 161–162)',
    difficulty: 'Advanced',
    editorialStage: 'draft',
    treatmentStatus: 'no_negative_treatment_found',
    factPattern: {
      en: 'Fictional Sangrur Sessions Demo: In court, eyewitness PW-1 names a specific iron rod and claims bright streetlight visibility, neither of which appeared in his BNSS s. 180 (CrPC s. 161) police statement. Defence counsel wants to prove this material omission cleanly on record.',
      pa: 'ਕਾਲਪਨਿਕ ਸੰਗਰੂਰ ਸੈਸ਼ਨ ਡੈਮੋ: ਅਦਾਲਤ ਵਿੱਚ ਗਵਾਹ PW-1 ਲੋਹੇ ਦੀ ਰਾਡ ਅਤੇ ਸਟ੍ਰੀਟ-ਲਾਈਟ ਦਾ ਜ਼ਿਕਰ ਕਰਦਾ ਹੈ, ਜੋ ਉਸ ਦੇ BNSS ਧਾਰਾ 180 (ਪੁਰਾਣੀ 161) ਬਿਆਨ ਵਿੱਚ ਨਹੀਂ ਸੀ। ਬਚਾਅ ਵਕੀਲ ਇਸ ਮਹੱਤਵਪੂਰਨ ਕਮੀ ਨੂੰ ਰਿਕਾਰਡ ਤੇ ਸਾਬਤ ਕਰਨਾ ਚਾਹੁੰਦਾ ਹੈ।',
      hi: 'काल्पनिक संगरूर सत्र डेमो: न्यायालय में गवाह PW-1 लोहे की रॉड और स्ट्रीट-लाइट का उल्लेख करता है, जो उसके BNSS धारा 180 (पूर्व 161) बयान में नहीं था। बचाव अधिवक्ता इस महत्वपूर्ण लोप को रिकॉर्ड पर सिद्ध करना चाहता है।',
    },
    vivaQuestion: {
      en: 'Bench Viva Prompt: Identify the exact two-step statutory sequence required to legally prove a contradiction or material omission from a BNSS s. 180 statement.',
      pa: 'ਬੈਂਚ ਵਾਈਵਾ ਸਵਾਲ: BNSS ਧਾਰਾ 180 ਦੇ ਬਿਆਨ ਵਿੱਚੋਂ ਵਿਰੋਧਾਭਾਸ ਜਾਂ ਮਹੱਤਵਪੂਰਨ ਕਮੀ ਸਾਬਤ ਕਰਨ ਦੇ ਦੋ ਲਾਜ਼ਮੀ ਕਾਨੂੰਨੀ ਪੜਾਅ ਕਿਹੜੇ ਹਨ?',
      hi: 'बेंच वाइवा प्रश्न: BNSS धारा 180 के बयान से विरोधाभास या महत्वपूर्ण लोप सिद्ध करने के दो अनिवार्य वैधानिक चरण कौन से हैं?',
    },
    issues: [
      {
        id: 'ce-issue-confront-witness',
        label: {
          en: 'Step 1 (BSA s. 148): Draw the witness’s attention specifically to the relevant portion of the prior statement and record their answer/denial',
          pa: 'ਪੜਾਅ 1 (BSA ਧਾਰਾ 148): ਗਵਾਹ ਦਾ ਧਿਆਨ ਪਿਛਲੇ ਬਿਆਨ ਦੇ ਖਾਸ ਹਿੱਸੇ ਵੱਲ ਦਿਵਾਓ ਅਤੇ ਉਸ ਦਾ ਜਵਾਬ ਰਿਕਾਰਡ ਕਰਵਾਓ',
          hi: 'चरण 1 (BSA धारा 148): गवाह का ध्यान पूर्व बयान के विशिष्ट अंश पर दिलाएं और उसका उत्तर दर्ज कराएं',
        },
        isCoreIssue: true,
        weight: 40,
        rationale: {
          en: 'Without confronting the witness under BSA s. 148 (IEA s. 145), the contradiction cannot be used at final arguments.',
          pa: 'BSA ਧਾਰਾ 148 ਅਧੀਨ ਗਵਾਹ ਨੂੰ ਬਿਆਨ ਦਿਖਾਏ ਬਿਨਾਂ ਵਿਰੋਧਾਭਾਸ ਵਰਤਿਆ ਨਹੀਂ ਜਾ ਸਕਦਾ।',
          hi: 'BSA धारा 148 के तहत गवाह से सामना कराए बिना विरोधाभास का उपयोग नहीं किया जा सकता।',
        },
      },
      {
        id: 'ce-issue-prove-through-io',
        label: {
          en: 'Step 2: Prove the exact confronted portion or material omission through the Investigating Officer who recorded the BNSS s. 180 statement',
          pa: 'ਪੜਾਅ 2: BNSS ਧਾਰਾ 180 ਦਾ ਬਿਆਨ ਲਿਖਣ ਵਾਲੇ ਜਾਂਚ ਅਧਿਕਾਰੀ ਰਾਹੀਂ ਉਸ ਕਮੀ ਜਾਂ ਵਿਰੋਧਾਭਾਸ ਨੂੰ ਸਾਬਤ ਕਰੋ',
          hi: 'चरण 2: BNSS धारा 180 का बयान लिखने वाले जांच अधिकारी के माध्यम से उस लोप या विरोधाभास को सिद्ध करें',
        },
        isCoreIssue: true,
        weight: 35,
        rationale: {
          en: 'Putting the omission to the IO completes the evidentiary chain so the trial court can rely on it.',
          pa: 'ਜਾਂਚ ਅਧਿਕਾਰੀ ਤੋਂ ਪੁਸ਼ਟੀ ਕਰਵਾਉਣ ਨਾਲ ਸਬੂਤ ਦੀ ਲੜੀ ਪੂਰੀ ਹੁੰਦੀ ਹੈ।',
          hi: 'जांच अधिकारी से पुष्टि कराने पर साक्ष्य की कड़ी पूर्ण होती है।',
        },
      },
      {
        id: 'ce-issue-material-omission',
        label: {
          en: 'Demonstrating that the omission is a material contradiction going to the root of identification/weapon rather than a trivial detail',
          pa: 'ਇਹ ਦਿਖਾਉਣਾ ਕਿ ਕਮੀ ਪਛਾਣ/ਹਥਿਆਰ ਦੀ ਜੜ੍ਹ ਨਾਲ ਜੁੜੀ ਮਹੱਤਵਪੂਰਨ ਕਮੀ ਹੈ, ਨਾ ਕਿ ਮਾਮੂਲੀ ਵੇਰਵਾ',
          hi: 'यह दर्शाना कि लोप पहचान/हथियार की जड़ से जुड़ा महत्वपूर्ण विरोधाभास है, न कि मामूली विवरण',
        },
        isCoreIssue: true,
        weight: 25,
        rationale: {
          en: 'Under BNSS s. 181 explanation (CrPC s. 162), only a significant omission amounts to a contradiction.',
          pa: 'BNSS ਧਾਰਾ 181 ਅਧੀਨ ਸਿਰਫ਼ ਮਹੱਤਵਪੂਰਨ ਕਮੀ ਹੀ ਵਿਰੋਧਾਭਾਸ ਮੰਨੀ ਜਾਂਦੀ ਹੈ।',
          hi: 'BNSS धारा 181 के तहत केवल महत्वपूर्ण लोप ही विरोधाभास माना जाता है।',
        },
      },
      {
        id: 'ce-distractor-argue-unconfronted',
        label: {
          en: 'Waiting until final arguments to read out the police statement without ever confronting PW-1 or the IO',
          pa: 'PW-1 ਜਾਂ IO ਨੂੰ ਪੁੱਛੇ ਬਿਨਾਂ ਸਿੱਧਾ ਅੰਤਿਮ ਬਹਿਸ ਵਿੱਚ ਪੁਲਿਸ ਬਿਆਨ ਪੜ੍ਹਨਾ',
          hi: 'PW-1 या IO से पूछे बिना सीधे अंतिम बहस में पुलिस बयान पढ़ना',
        },
        isCoreIssue: false,
        weight: 0,
        rationale: {
          en: 'An unconfronted BNSS s. 180 statement cannot be read as substantive evidence or contradiction at final arguments.',
          pa: 'ਬਿਨਾਂ ਸਾਹਮਣਾ ਕਰਵਾਏ ਪੁਲਿਸ ਬਿਆਨ ਅੰਤਿਮ ਬਹਿਸ ਵਿੱਚ ਨਹੀਂ ਵਰਤਿਆ ਜਾ ਸਕਦਾ।',
          hi: 'बिना सामना कराए पुलिस बयान अंतिम बहस में उपयोग नहीं किया जा सकता।',
        },
      },
    ],
    socraticHints: [
      {
        en: 'Hint 1: Remember the golden sequence: (a) witness asserts fact in court, (b) confront with marked portion of s. 180 statement, (c) prove omission via IO.',
        pa: 'ਸੰਕੇਤ 1: ਸੁਨਹਿਰੀ ਕ੍ਰਮ ਯਾਦ ਰੱਖੋ: ਗਵਾਹ ਦਾ ਬਿਆਨ → ਧਾਰਾ 180 ਨਾਲ ਸਾਹਮਣਾ → IO ਰਾਹੀਂ ਸਾਬਤ।',
        hi: 'संकेत 1: स्वर्णिम क्रम याद रखें: गवाह का बयान → धारा 180 से सामना → IO द्वारा सिद्धि।',
      },
      {
        en: 'Hint 2: Never ask "Why did you lie?" — ask cleanly whether the witness stated that specific fact to the police and confront with the written record.',
        pa: 'ਸੰਕੇਤ 2: "ਤੁਸੀਂ ਝੂਠ ਕਿਉਂ ਬੋਲਿਆ?" ਨਾ ਪੁੱਛੋ — ਸਪਸ਼ਟ ਪੁੱਛੋ ਕਿ ਕੀ ਇਹ ਤੱਥ ਪੁਲਿਸ ਨੂੰ ਲਿਖਵਾਇਆ ਸੀ।',
        hi: 'संकेत 2: "आपने झूठ क्यों बोला?" न पूछें — स्पष्ट पूछें कि क्या यह तथ्य पुलिस को लिखवाया था।',
      },
      {
        en: 'Hint 3: Link the omission to the core prosecution theory (weapon identity & light source for identification).',
        pa: 'ਸੰਕੇਤ 3: ਕਮੀ ਨੂੰ ਮੁੱਖ ਕੇਸ (ਹਥਿਆਰ ਦੀ ਪਛਾਣ ਅਤੇ ਰੋਸ਼ਨੀ) ਨਾਲ ਜੋੜੋ।',
        hi: 'संकेत 3: लोप को मुख्य अभियोजन आधार (हथियार व रोशनी) से जोड़ें।',
      },
    ],
    linkedStatutoryMappingIds: ['map-crpc-154-bnss-173', 'map-iea-25-27-bsa-23'],
    linkedLexiconIds: ['lex-cross-examination', 'lex-fir-rapat', 'lex-challan'],
    recommendedRoutes: [
      ROUTE_CATALOG['/fir-evidence-analysis'],
      ROUTE_CATALOG['/courtroom-simulator'],
      ROUTE_CATALOG['/practice-hub'],
    ],
  },
];

export const DEFAULT_STUDY_TRACK_SCORES: Record<TutorDrillId, number> = {
  'anticipatory-bail-viva': 70,
  'zero-fir-quashing-drill': 55,
  'ndps-recovery-safeguards': 35,
  'electronic-evidence-bsa-63': 60,
  'cross-examination-contradictions': 45,
};

export function getTutorDrill(drillId: string): TutorDrill | undefined {
  return PRACTICE_TUTOR_DRILLS.find((drill) => drill.id === drillId);
}

export interface TutorPolicyCheckInput {
  paidAiEnabled?: boolean;
  externalAiCallsAllowed?: boolean;
  paymentProcessingEnabled?: boolean;
  filingReady?: boolean;
  treatmentStatus?: string;
  recordType?: OfflineStorageRecordType;
  containsConfidentialClientData?: boolean;
  isEncrypted?: boolean;
}

export function validateTutorPolicyGuards(input: TutorPolicyCheckInput): {
  ok: boolean;
  errors: string[];
} {
  const errors: string[] = [];

  if (input.paidAiEnabled === true) {
    errors.push('paidAiEnabled is hard-disabled; only deterministic local tutor evaluation is permitted.');
  }
  if (input.externalAiCallsAllowed === true) {
    errors.push('externalAiCallsAllowed is hard-disabled; zero external AI provider calls are allowed.');
  }
  if (input.paymentProcessingEnabled === true) {
    errors.push('paymentProcessingEnabled is hard-disabled.');
  }
  if (input.filingReady === true) {
    errors.push('filingReady: true is forbidden; tutor feedback reports are strictly educational and non-filing-ready.');
  }
  if (input.treatmentStatus === 'good_law') {
    errors.push('Precedent status "good_law" is forbidden; use verified evidence-backed treatment statuses only.');
  }

  const storageCheck = canPersistToUnencryptedLocalStorage({
    recordType: input.recordType ?? 'ui_preference',
    containsConfidentialClientData: Boolean(input.containsConfidentialClientData),
    isEncrypted: Boolean(input.isEncrypted),
  });
  if (!storageCheck.allowed) {
    errors.push(storageCheck.reason);
  }

  return { ok: errors.length === 0, errors };
}

export interface TutorEvaluationSuccess {
  ok: true;
  demoLabel: typeof TUTOR_DEMO_BADGE;
  drillId: TutorDrillId;
  drillTitle: LocalizedTutorText;
  scorePercent: number;
  readinessBand: 'foundation' | 'developing' | 'court_practice_ready_demo';
  matchedCoreIssues: TutorIssueOption[];
  missedCoreIssues: TutorIssueOption[];
  falsePositiveIssues: TutorIssueOption[];
  socraticHints: readonly LocalizedTutorText[];
  linkedStatutoryMappings: StatutoryMappingRecord[];
  linkedBilingualTerms: BilingualLexiconEntry[];
  exportReadiness: BriefExportReadiness;
  feedbackReport: {
    filingReady: false;
    title: string;
    summary: string;
    advocateNotePreview: string;
    mandatoryChecklist: string[];
  };
  recommendedRoutes: readonly RecommendedModuleRoute[];
  policy: typeof PRACTICE_TUTOR_POLICY;
}

export interface TutorErrorResult {
  ok: false;
  errors: string[];
}

export type TutorEvaluationResult = TutorEvaluationSuccess | TutorErrorResult;

export interface EvaluateTutorOptions extends TutorPolicyCheckInput {
  language?: TutorLanguageMode;
}

export function evaluateTutorResponse(
  drillId: string,
  selectedIssueIds: readonly string[],
  advocateNote?: string,
  options: EvaluateTutorOptions = {}
): TutorEvaluationResult {
  const guard = validateTutorPolicyGuards(options);
  if (!guard.ok) {
    return { ok: false, errors: guard.errors };
  }

  const drill = getTutorDrill(drillId);
  if (!drill) {
    return { ok: false, errors: [`Unknown practice tutor drill "${drillId}".`] };
  }

  const lang: TutorLanguageMode = options.language ?? 'en';
  const selectedSet = new Set(
    selectedIssueIds.filter((id): id is string => typeof id === 'string')
  );

  const matchedCoreIssues: TutorIssueOption[] = [];
  const missedCoreIssues: TutorIssueOption[] = [];
  const falsePositiveIssues: TutorIssueOption[] = [];

  let earnedWeight = 0;
  let totalCoreWeight = 0;

  for (const issue of drill.issues) {
    if (issue.isCoreIssue) {
      totalCoreWeight += issue.weight;
      if (selectedSet.has(issue.id)) {
        matchedCoreIssues.push(issue);
        earnedWeight += issue.weight;
      } else {
        missedCoreIssues.push(issue);
      }
    } else if (selectedSet.has(issue.id)) {
      falsePositiveIssues.push(issue);
    }
  }

  // Deterministic penalty for selecting a legal-error distractor
  const penalty = falsePositiveIssues.length * 15;
  const rawScore =
    totalCoreWeight > 0 ? Math.round((earnedWeight / totalCoreWeight) * 100) : 0;
  const scorePercent = Math.max(0, Math.min(100, rawScore - penalty));

  const readinessBand: TutorEvaluationSuccess['readinessBand'] =
    scorePercent >= 80
      ? 'court_practice_ready_demo'
      : scorePercent >= 50
        ? 'developing'
        : 'foundation';

  const linkedStatutoryMappings = STATUTORY_MAPPINGS.filter((m) =>
    drill.linkedStatutoryMappingIds.includes(m.id)
  );
  const linkedBilingualTerms = BILINGUAL_LEGAL_LEXICON.filter((entry) =>
    drill.linkedLexiconIds.includes(entry.id)
  );

  const exportReadiness = evaluateBriefExportReadiness([
    {
      id: `tutor-drill-${drill.id}`,
      title: drill.title.en,
      editorialStage: drill.editorialStage,
    },
  ]);

  const cleanNote = (advocateNote ?? '').trim().slice(0, 400);

  return {
    ok: true,
    demoLabel: TUTOR_DEMO_BADGE,
    drillId: drill.id,
    drillTitle: drill.title,
    scorePercent,
    readinessBand,
    matchedCoreIssues,
    missedCoreIssues,
    falsePositiveIssues,
    socraticHints: drill.socraticHints,
    linkedStatutoryMappings,
    linkedBilingualTerms,
    exportReadiness,
    feedbackReport: {
      filingReady: false,
      title: `${TUTOR_DEMO_BADGE} — ${formatTutorText(drill.title, lang)}`,
      summary: `Matched ${matchedCoreIssues.length}/${matchedCoreIssues.length + missedCoreIssues.length} core legal issues (score: ${scorePercent}%). Distractors selected: ${falsePositiveIssues.length}. Strictly educational practice feedback; NOT filing-ready.`,
      advocateNotePreview:
        cleanNote || 'No optional synthetic viva note entered (memory-only rehearsal).',
      mandatoryChecklist: exportReadiness.mandatoryChecklist,
    },
    recommendedRoutes: drill.recommendedRoutes,
    policy: PRACTICE_TUTOR_POLICY,
  };
}

export interface StudyTrackAnalyticsItem {
  drillId: TutorDrillId;
  trackTitle: LocalizedTutorText;
  drillTitle: LocalizedTutorText;
  statuteFocus: string;
  scorePercent: number;
  status: 'needs_focus' | 'in_progress' | 'strong_demo';
  primaryRecommendedRoute: RecommendedModuleRoute;
}

export interface GuidedStudyAnalyticsSuccess {
  ok: true;
  demoLabel: typeof TUTOR_DEMO_BADGE;
  filingReady: false;
  overallReadinessPercent: number;
  completedTracksCount: number;
  readinessBand: 'foundation' | 'developing' | 'court_practice_ready_demo';
  tracks: StudyTrackAnalyticsItem[];
  weakestTrack: StudyTrackAnalyticsItem;
  recommendedNextModules: RecommendedModuleRoute[];
  storageSafety: { allowed: true; reason: string };
  policy: typeof PRACTICE_TUTOR_POLICY;
}

export type GuidedStudyAnalyticsResult = GuidedStudyAnalyticsSuccess | TutorErrorResult;

export function computeGuidedStudyAnalytics(
  completedTrackScores: Partial<Record<string, number>>,
  options: TutorPolicyCheckInput = {}
): GuidedStudyAnalyticsResult {
  const guard = validateTutorPolicyGuards({
    ...options,
    recordType: options.recordType ?? 'ui_preference',
  });
  if (!guard.ok) {
    return { ok: false, errors: guard.errors };
  }

  const tracks: StudyTrackAnalyticsItem[] = PRACTICE_TUTOR_DRILLS.map((drill) => {
    const raw = completedTrackScores[drill.id];
    const clamped =
      typeof raw === 'number' && Number.isFinite(raw)
        ? Math.max(0, Math.min(100, Math.round(raw)))
        : 0;
    const status: StudyTrackAnalyticsItem['status'] =
      clamped >= 75 ? 'strong_demo' : clamped >= 45 ? 'in_progress' : 'needs_focus';

    return {
      drillId: drill.id,
      trackTitle: drill.trackTitle,
      drillTitle: drill.title,
      statuteFocus: drill.statuteFocus,
      scorePercent: clamped,
      status,
      primaryRecommendedRoute: drill.recommendedRoutes[0],
    };
  });

  const totalScore = tracks.reduce((acc, item) => acc + item.scorePercent, 0);
  const overallReadinessPercent = Math.round(totalScore / tracks.length);
  const completedTracksCount = tracks.filter((t) => t.scorePercent > 0).length;

  const sortedByWeakest = [...tracks].sort((a, b) => a.scorePercent - b.scorePercent);
  const weakestTrack = sortedByWeakest[0];

  const weakestDrill = getTutorDrill(weakestTrack.drillId) ?? PRACTICE_TUTOR_DRILLS[0];
  const recommendedMap = new Map<string, RecommendedModuleRoute>();
  for (const route of weakestDrill.recommendedRoutes) {
    recommendedMap.set(route.href, route);
  }
  for (const item of sortedByWeakest.slice(1, 3)) {
    recommendedMap.set(item.primaryRecommendedRoute.href, item.primaryRecommendedRoute);
  }

  const readinessBand: GuidedStudyAnalyticsSuccess['readinessBand'] =
    overallReadinessPercent >= 75
      ? 'court_practice_ready_demo'
      : overallReadinessPercent >= 45
        ? 'developing'
        : 'foundation';

  return {
    ok: true,
    demoLabel: TUTOR_DEMO_BADGE,
    filingReady: false,
    overallReadinessPercent,
    completedTracksCount,
    readinessBand,
    tracks,
    weakestTrack,
    recommendedNextModules: Array.from(recommendedMap.values()),
    storageSafety: {
      allowed: true,
      reason: 'Non-sensitive synthetic practice scores only; confidential client notes are blocked.',
    },
    policy: PRACTICE_TUTOR_POLICY,
  };
}
