import type { LanguageMode } from '@/lib/legal-data';
import {
  canPersistToUnencryptedLocalStorage,
  evaluateBriefExportReadiness,
  type BriefExportReadiness,
  type EditorialStage,
} from '@/lib/legal-verification';
import {
  STATUTORY_MAPPINGS,
  type LocalizedField,
  type StatutoryMappingRecord,
} from '@/lib/statutory-comparison';

export type DraftingTemplateId = 'anticipatory-bail' | 'regular-bail' | 'quashing-petition';
export type CourtForumId = 'sangrur-sessions' | 'sunam-sdjm' | 'phhc-chandigarh';

export interface CourtForumProfile {
  id: CourtForumId;
  heading: LocalizedField;
  jurisdictionNote: LocalizedField;
}

export interface DraftingTemplateSpec {
  id: DraftingTemplateId;
  title: LocalizedField;
  subtitle: LocalizedField;
  statutoryHeading: LocalizedField;
  transitionalCue: LocalizedField;
  defaultForumId: CourtForumId;
  linkedStatutoryIds: string[];
  advocateChecklist: LocalizedField[];
  editorialStage: EditorialStage;
  verificationStatus: 'unverified' | 'verified';
}

export interface PracticeDraftInput {
  templateId: string;
  forumId: CourtForumId;
  language: LanguageMode;
  petitionerAlias: string;
  respondentAlias: string;
  firReference: string;
  policeStation: string;
  briefFacts: string;
  reliefGrounds: string;
  checkedChecklistIndices?: number[];
}

export interface CompiledPracticeDraft {
  ok: true;
  template: DraftingTemplateSpec;
  forum: CourtForumProfile;
  readiness: BriefExportReadiness;
  linkedMappings: StatutoryMappingRecord[];
  previewText: string;
  storageNotice: string;
}

export const COURT_FORUM_PROFILES: CourtForumProfile[] = [
  {
    id: 'sangrur-sessions',
    heading: {
      en: 'IN THE COURT OF THE SESSIONS JUDGE, SANGRUR (PUNJAB)',
      pa: 'ਮਾਣਯੋਗ ਸੈਸ਼ਨ ਜੱਜ, ਸੰਗਰੂਰ (ਪੰਜਾਬ) ਦੀ ਅਦਾਲਤ ਵਿੱਚ',
      hi: 'माननीय सत्र न्यायाधीश, संगरूर (पंजाब) के न्यायालय में',
    },
    jurisdictionNote: {
      en: 'Sessions Division Sangrur · Practice Template (Verify Filing Counter & Roster Rules)',
      pa: 'ਸੈਸ਼ਨ ਡਿਵੀਜ਼ਨ ਸੰਗਰੂਰ · ਅਭਿਆਸ ਖਾਕਾ (ਦਾਖ਼ਲਾ ਕਾਊਂਟਰ ਅਤੇ ਰੋਸਟਰ ਨਿਯਮ ਤਸਦੀਕ ਕਰੋ)',
      hi: 'सत्र खंड संगरूर · अभ्यास प्रारूप (दाखिला काउंटर व रोस्टर नियम सत्यापित करें)',
    },
  },
  {
    id: 'sunam-sdjm',
    heading: {
      en: 'IN THE COURT OF THE SUB-DIVISIONAL JUDICIAL MAGISTRATE, SUNAM (SANGRUR, PUNJAB)',
      pa: 'ਮਾਣਯੋਗ ਐਸ.ਡੀ.ਜੇ.ਐਮ., ਸੁਨਾਮ (ਸੰਗਰੂਰ, ਪੰਜਾਬ) ਦੀ ਅਦਾਲਤ ਵਿੱਚ',
      hi: 'माननीय उप-मंडल न्यायिक मजिस्ट्रेट, सुनाम (संगरूर, पंजाब) के न्यायालय में',
    },
    jurisdictionNote: {
      en: 'Sunam Court Complex · Practice Template (Verify Illaqa Magistrate Jurisdiction)',
      pa: 'ਸੁਨਾਮ ਕੋਰਟ ਕੰਪਲੈਕਸ · ਅਭਿਆਸ ਖਾਕਾ (ਇਲਾਕਾ ਮੈਜਿਸਟ੍ਰੇਟ ਅਧਿਕਾਰ-ਖੇਤਰ ਤਸਦੀਕ ਕਰੋ)',
      hi: 'सुनाम कोर्ट कॉम्प्लेक्स · अभ्यास प्रारूप (इलाका मजिस्ट्रेट क्षेत्राधिकार सत्यापित करें)',
    },
  },
  {
    id: 'phhc-chandigarh',
    heading: {
      en: 'IN THE HIGH COURT OF PUNJAB AND HARYANA AT CHANDIGARH',
      pa: 'ਮਾਣਯੋਗ ਪੰਜਾਬ ਅਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ, ਚੰਡੀਗੜ੍ਹ ਵਿਖੇ',
      hi: 'माननीय पंजाब एवं हरियाणा उच्च न्यायालय, चंडीगढ़ में',
    },
    jurisdictionNote: {
      en: 'P&H High Court (Criminal Miscellaneous) · Verify High Court Rules & Orders Vol. V',
      pa: 'ਪੰਜਾਬ ਅਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ · ਹਾਈ ਕੋਰਟ ਨਿਯਮ ਅਤੇ ਹੁਕਮ (Volume V) ਤਸਦੀਕ ਕਰੋ',
      hi: 'पंजाब एवं हरियाणा उच्च न्यायालय · उच्च न्यायालय नियम व आदेश (खंड V) सत्यापित करें',
    },
  },
];

export const DRAFTING_TEMPLATES_PHASE56: DraftingTemplateSpec[] = [
  {
    id: 'anticipatory-bail',
    title: {
      en: 'Anticipatory Bail Application (Practice Template)',
      pa: 'ਅਗਾਊਂ ਜ਼ਮਾਨਤ ਅਰਜ਼ੀ (ਅਭਿਆਸ ਖਾਕਾ)',
      hi: 'अग्रिम जमानत आवेदन (अभ्यास प्रारूप)',
    },
    subtitle: {
      en: 'Pre-arrest bail structure for Sessions Court Sangrur or P&H High Court (BNSS s. 482 ↔ CrPC s. 438)',
      pa: 'ਸੈਸ਼ਨ ਕੋਰਟ ਸੰਗਰੂਰ ਜਾਂ ਪੰਜਾਬ ਅਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ ਲਈ ਗ੍ਰਿਫ਼ਤਾਰੀ ਤੋਂ ਪਹਿਲਾਂ ਜ਼ਮਾਨਤ ਖਾਕਾ',
      hi: 'सत्र न्यायालय संगरूर या पंजाब एवं हरियाणा उच्च न्यायालय हेतु गिरफ्तारी-पूर्व जमानत प्रारूप',
    },
    statutoryHeading: {
      en: 'Application under Section 482 BNSS, 2023 (Corresponding to Section 438 CrPC, 1973 — verify transitional regime under Sec. 531 BNSS)',
      pa: 'ਧਾਰਾ 482 BNSS, 2023 (ਪੁਰਾਣੀ ਧਾਰਾ 438 CrPC, 1973 — ਧਾਰਾ 531 BNSS ਤਸਦੀਕ ਕਰੋ) ਅਧੀਨ ਅਰਜ਼ੀ',
      hi: 'धारा 482 BNSS, 2023 (पूर्व धारा 438 CrPC, 1973 — धारा 531 BNSS सत्यापित करें) के अंतर्गत आवेदन',
    },
    transitionalCue: {
      en: 'Verify FIR registration date (pre vs. post 01 July 2024) and applicable P&H High Court transitional rulings under Section 531 BNSS before citing CrPC or BNSS.',
      pa: 'FIR ਦਰਜ ਹੋਣ ਦੀ ਮਿਤੀ (01 ਜੁਲਾਈ 2024 ਤੋਂ ਪਹਿਲਾਂ/ਬਾਅਦ) ਅਤੇ ਧਾਰਾ 531 BNSS ਅਧੀਨ P&H HC ਦੇ ਫੈਸਲੇ ਤਸਦੀਕ ਕਰੋ।',
      hi: 'FIR दर्ज होने की तिथि (01 जुलाई 2024 से पूर्व/पश्चात) और धारा 531 BNSS पर P&H HC के निर्णय सत्यापित करें।',
    },
    defaultForumId: 'sangrur-sessions',
    linkedStatutoryIds: ['map-crpc-438-bnss-482', 'map-crpc-154-bnss-173'],
    advocateChecklist: [
      {
        en: 'Confirm FIR copy, exact statutory offences, and whether any special statute bar (e.g. SC/ST Act or NDPS) restricts anticipatory bail.',
        pa: 'FIR ਦੀ ਕਾਪੀ, ਸਹੀ ਧਾਰਾਵਾਂ, ਅਤੇ ਵਿਸ਼ੇਸ਼ ਕਾਨੂੰਨਾਂ (SC/ST ਜਾਂ NDPS) ਦੀ ਕੋਈ ਰੋਕ ਤਸਦੀਕ ਕਰੋ।',
        hi: 'FIR प्रति, सटीक धाराएं तथा विशेष अधिनियमों (SC/ST या NDPS) के किसी प्रतिबंध की पुष्टि करें।',
      },
      {
        en: 'Verify first-bail / prior-application disclosure and attach signed Vakalatnama & supporting affidavit per local court rules.',
        pa: 'ਪਹਿਲੀ/ਪਿਛਲੀ ਜ਼ਮਾਨਤ ਅਰਜ਼ੀ ਦਾ ਖੁਲਾਸਾ, ਦਸਤਖਤਸ਼ੁਦਾ ਵਕਾਲਤਨਾਮਾ ਅਤੇ ਹਲਫ਼ਨਾਮਾ ਤਸਦੀਕ ਕਰੋ।',
        hi: 'प्रथम/पूर्व जमानत आवेदन का प्रकटीकरण, हस्ताक्षरित वकालतनामा व शपथ-पत्र संलग्न करें।',
      },
      {
        en: 'Cross-check BNS/IPC and BNSS/CrPC section numbers against the official India Code text before court filing.',
        pa: 'ਅਦਾਲਤ ਵਿੱਚ ਦਾਖ਼ਲ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਅਧਿਕਾਰਤ India Code ਪਾਠ ਨਾਲ ਸਾਰੀਆਂ ਧਾਰਾਵਾਂ ਦੀ ਜਾਂਚ ਕਰੋ।',
        hi: 'न्यायालय में दाखिल करने से पूर्व आधिकारिक India Code पाठ से सभी धाराओं का मिलान करें।',
      },
    ],
    editorialStage: 'draft',
    verificationStatus: 'unverified',
  },
  {
    id: 'regular-bail',
    title: {
      en: 'Regular Bail Application (Practice Template)',
      pa: 'ਨਿਯਮਤ ਜ਼ਮਾਨਤ ਅਰਜ਼ੀ (ਅਭਿਆਸ ਖਾਕਾ)',
      hi: 'नियमित जमानत आवेदन (अभ्यास प्रारूप)',
    },
    subtitle: {
      en: 'Post-arrest bail skeleton for Illaqa Magistrate Sunam, Sessions Sangrur, or P&H High Court',
      pa: 'ਸੁਨਾਮ ਮੈਜਿਸਟ੍ਰੇਟ, ਸੈਸ਼ਨ ਸੰਗਰੂਰ ਜਾਂ ਹਾਈ ਕੋਰਟ ਲਈ ਗ੍ਰਿਫ਼ਤਾਰੀ ਤੋਂ ਬਾਅਦ ਜ਼ਮਾਨਤ ਖਾਕਾ',
      hi: 'सुनाम मजिस्ट्रेट, सत्र संगरूर या उच्च न्यायालय हेतु गिरफ्तारी-पश्चात जमानत प्रारूप',
    },
    statutoryHeading: {
      en: 'Application for Regular Bail (Verify Magistrate vs. Sessions/HC provision under BNSS 2023 / CrPC 1973 and Sec. 531 BNSS savings)',
      pa: 'ਨਿਯਮਤ ਜ਼ਮਾਨਤ ਲਈ ਅਰਜ਼ੀ (BNSS 2023 / CrPC 1973 ਅਤੇ ਧਾਰਾ 531 BNSS ਅਧੀਨ ਢੁਕਵੀਂ ਧਾਰਾ ਤਸਦੀਕ ਕਰੋ)',
      hi: 'नियमित जमानत आवेदन (BNSS 2023 / CrPC 1973 व धारा 531 BNSS के अंतर्गत लागू धारा सत्यापित करें)',
    },
    transitionalCue: {
      en: 'Confirm custody date, challan filing status, and whether default-bail or regular-bail statutory conditions apply to the specific offence and special statute.',
      pa: 'ਹਿਰਾਸਤ ਦੀ ਮਿਤੀ, ਚਲਾਨ ਪੇਸ਼ ਹੋਣ ਦੀ ਸਥਿਤੀ, ਅਤੇ ਵਿਸ਼ੇਸ਼ ਕਾਨੂੰਨ ਦੀਆਂ ਜ਼ਮਾਨਤ ਸ਼ਰਤਾਂ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ।',
      hi: 'अभिरक्षा तिथि, चालान प्रस्तुति स्थिति तथा विशेष अधिनियम की जमानत शर्तों की पुष्टि करें।',
    },
    defaultForumId: 'sunam-sdjm',
    linkedStatutoryIds: ['map-crpc-154-bnss-173', 'map-ipc-415-420-bns-318'],
    advocateChecklist: [
      {
        en: 'Verify date of arrest, custody period, and whether challan / final report has been presented.',
        pa: 'ਗ੍ਰਿਫ਼ਤਾਰੀ ਦੀ ਮਿਤੀ, ਹਿਰਾਸਤ ਦੀ ਮਿਆਦ ਅਤੇ ਚਲਾਨ ਪੇਸ਼ ਹੋਣ ਦੀ ਸਥਿਤੀ ਤਸਦੀਕ ਕਰੋ।',
        hi: 'गिरफ्तारी तिथि, अभिरक्षा अवधि तथा चालान प्रस्तुत होने की स्थिति सत्यापित करें।',
      },
      {
        en: 'Confirm whether any lower-court bail order exists and attach certified copy before approaching Sessions or High Court.',
        pa: 'ਹੇਠਲੀ ਅਦਾਲਤ ਦੇ ਜ਼ਮਾਨਤ ਹੁਕਮ ਦੀ ਤਸਦੀਕਸ਼ੁਦਾ ਕਾਪੀ ਨਾਲ ਨੱਥੀ ਕਰਨ ਦੀ ਜਾਂਚ ਕਰੋ।',
        hi: 'अधीनस्थ न्यायालय के जमानत आदेश की प्रमाणित प्रति संलग्न करने की पुष्टि करें।',
      },
      {
        en: 'Ensure all synthetic placeholders are replaced and verified by counsel before any real court use.',
        pa: 'ਅਸਲ ਵਰਤੋਂ ਤੋਂ ਪਹਿਲਾਂ ਵਕੀਲ ਵੱਲੋਂ ਸਾਰੇ ਵੇਰਵੇ ਅਤੇ ਧਾਰਾਵਾਂ ਦੀ ਸੁਤੰਤਰ ਤਸਦੀਕ ਲਾਜ਼ਮੀ ਹੈ।',
        hi: 'वास्तविक उपयोग से पूर्व अधिवक्ता द्वारा सभी विवरणों व धाराओं का स्वतंत्र सत्यापन अनिवार्य है।',
      },
    ],
    editorialStage: 'draft',
    verificationStatus: 'unverified',
  },
  {
    id: 'quashing-petition',
    title: {
      en: 'Quashing Petition Skeleton & Checklist (Practice Template)',
      pa: 'FIR ਰੱਦ ਕਰਨ ਦੀ ਪਟੀਸ਼ਨ ਖਾਕਾ ਅਤੇ ਚੈੱਕਲਿਸਟ (Quashing Skeleton)',
      hi: 'FIR निरस्तीकरण याचिका प्रारूप एवं जांच-सूची (Quashing Skeleton)',
    },
    subtitle: {
      en: 'High Court inherent-jurisdiction practice skeleton (P&H High Court Chandigarh — BNSS/CrPC transitional check)',
      pa: 'ਪੰਜਾਬ ਅਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ ਲਈ ਅੰਤਰੀਵ ਅਧਿਕਾਰ-ਖੇਤਰ ਪਟੀਸ਼ਨ ਖਾਕਾ',
      hi: 'पंजाब एवं हरियाणा उच्च न्यायालय हेतु अंतर्निहित क्षेत्राधिकार याचिका प्रारूप',
    },
    statutoryHeading: {
      en: 'Petition invoking Inherent Jurisdiction of the High Court (Verify BNSS 2023 / CrPC 1973 section & Sec. 531 BNSS transitional applicability)',
      pa: 'ਹਾਈ ਕੋਰਟ ਦੇ ਅੰਤਰੀਵ ਅਧਿਕਾਰ-ਖੇਤਰ ਅਧੀਨ ਪਟੀਸ਼ਨ (BNSS 2023 / CrPC 1973 ਅਤੇ ਧਾਰਾ 531 BNSS ਤਸਦੀਕ ਕਰੋ)',
      hi: 'उच्च न्यायालय के अंतर्निहित क्षेत्राधिकार के अंतर्गत याचिका (BNSS 2023 / CrPC 1973 व धारा 531 BNSS सत्यापित करें)',
    },
    transitionalCue: {
      en: 'Verify whether FIR is post-01 July 2024 or pre-01 July 2024, verify P&H High Court filing format, index, memo of parties, and annexure pagination rules.',
      pa: 'FIR ਦੀ ਮਿਤੀ, P&H ਹਾਈ ਕੋਰਟ ਦਾ ਇੰਡੈਕਸ, ਪਾਰਟੀਆਂ ਦਾ ਮੈਮੋ ਅਤੇ ਅਨੈਕਸਚਰ ਨੰਬਰਿੰਗ ਨਿਯਮ ਤਸਦੀਕ ਕਰੋ।',
      hi: 'FIR की तिथि, P&H उच्च न्यायालय का सूचकांक, पक्षकार ज्ञापन व संलग्नक पृष्ठांकन नियम सत्यापित करें।',
    },
    defaultForumId: 'phhc-chandigarh',
    linkedStatutoryIds: ['map-crpc-154-bnss-173', 'map-iea-65b-bsa-63'],
    advocateChecklist: [
      {
        en: 'Confirm whether quashing is sought on merits or compromise, and verify whether offences are non-heinous / legally compoundable under binding Supreme Court & P&H HC law.',
        pa: 'ਜਾਂਚ ਕਰੋ ਕਿ ਪਟੀਸ਼ਨ ਗੁਣ-ਦੋਸ਼ ਤੇ ਹੈ ਜਾਂ ਸਮਝੌਤੇ ਤੇ, ਅਤੇ ਕੀ ਅਪਰਾਧ ਕਾਨੂੰਨੀ ਤੌਰ ਤੇ ਰੱਦ ਹੋਣ ਯੋਗ ਹਨ।',
        hi: 'जांचें कि याचिका गुण-दोष पर है या समझौते पर, और क्या अपराध विधिक रूप से निरस्त किए जाने योग्य हैं।',
      },
      {
        en: 'Verify all annexures (certified/true copy of FIR, compromise deed if any, challan/order copies) with accurate Punjabi-to-English translations.',
        pa: 'ਸਾਰੇ ਅਨੈਕਸਚਰ (FIR ਕਾਪੀ, ਸਮਝੌਤਾ, ਚਲਾਨ) ਅਤੇ ਪੰਜਾਬੀ ਤੋਂ ਅੰਗਰੇਜ਼ੀ ਅਨੁਵਾਦ ਤਸਦੀਕ ਕਰੋ।',
        hi: 'सभी संलग्नक (FIR प्रति, समझौता, चालान) तथा प्रमाणित अनुवाद सत्यापित करें।',
      },
      {
        en: 'Confirm mandatory P&H High Court affidavit, non-pendency declaration, and scrutiny objection checklist prior to filing.',
        pa: 'P&H ਹਾਈ ਕੋਰਟ ਦੇ ਹਲਫ਼ਨਾਮੇ, ਗੈਰ-ਬਕਾਇਆ ਘੋਸ਼ਣਾ ਅਤੇ ਸਕਰੂਟਨੀ ਚੈੱਕਲਿਸਟ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ।',
        hi: 'P&H उच्च न्यायालय का शपथ-पत्र, गैर-लंबित घोषणा व स्क्रूटनी जांच-सूची सत्यापित करें।',
      },
    ],
    editorialStage: 'draft',
    verificationStatus: 'unverified',
  },
];

// Pattern guard blocking accidental 12-digit ID/Aadhaar-like PII in synthetic practice drafts
const POTENTIAL_PII_PATTERN = /\b\d{4}[\s-]?\d{4}[\s-]?\d{4}\b/;

export function assertDraftStorageSafety(): {
  unencryptedDraftStorageAllowed: false;
  storageMode: 'memory-only';
  reason: string;
} {
  const check = canPersistToUnencryptedLocalStorage({
    recordType: 'case_file_note',
    containsConfidentialClientData: true,
    isEncrypted: false,
  });
  return {
    unencryptedDraftStorageAllowed: check.allowed as false,
    storageMode: 'memory-only',
    reason: check.reason,
  };
}

export function getLocalizedDraftingTemplate(
  tpl: DraftingTemplateSpec,
  language: LanguageMode
): {
  title: string;
  secondaryTitle?: string;
  subtitle: string;
  statutoryHeading: string;
  transitionalCue: string;
  checklist: string[];
} {
  if (language === 'pa') {
    return {
      title: tpl.title.pa,
      subtitle: tpl.subtitle.pa,
      statutoryHeading: tpl.statutoryHeading.pa,
      transitionalCue: tpl.transitionalCue.pa,
      checklist: tpl.advocateChecklist.map((c) => c.pa),
    };
  }
  if (language === 'hi') {
    return {
      title: tpl.title.hi,
      subtitle: tpl.subtitle.hi,
      statutoryHeading: tpl.statutoryHeading.hi,
      transitionalCue: tpl.transitionalCue.hi,
      checklist: tpl.advocateChecklist.map((c) => c.hi),
    };
  }
  if (language === 'bilingual') {
    return {
      title: tpl.title.en,
      secondaryTitle: tpl.title.pa,
      subtitle: `${tpl.subtitle.en} · ${tpl.subtitle.pa}`,
      statutoryHeading: `${tpl.statutoryHeading.en}\n${tpl.statutoryHeading.pa}`,
      transitionalCue: `${tpl.transitionalCue.en} (${tpl.transitionalCue.pa})`,
      checklist: tpl.advocateChecklist.map((c) => `${c.en} — ${c.pa}`),
    };
  }
  return {
    title: tpl.title.en,
    subtitle: tpl.subtitle.en,
    statutoryHeading: tpl.statutoryHeading.en,
    transitionalCue: tpl.transitionalCue.en,
    checklist: tpl.advocateChecklist.map((c) => c.en),
  };
}

export function compilePracticeDraft(
  input: PracticeDraftInput
): CompiledPracticeDraft | { ok: false; errors: string[] } {
  const errors: string[] = [];
  const template = DRAFTING_TEMPLATES_PHASE56.find((t) => t.id === input.templateId);
  if (!template) {
    errors.push(`Unknown drafting template "${input.templateId}".`);
  }
  const forum = COURT_FORUM_PROFILES.find((f) => f.id === input.forumId);
  if (!forum) {
    errors.push(`Unknown court forum "${input.forumId}".`);
  }

  const combinedInput = [
    input.petitionerAlias,
    input.respondentAlias,
    input.firReference,
    input.policeStation,
    input.briefFacts,
    input.reliefGrounds,
  ].join(' ');

  if (POTENTIAL_PII_PATTERN.test(combinedInput)) {
    errors.push(
      'Potential 12-digit personal identification number detected. Use synthetic/anonymized practice placeholders only—never enter real client PII.'
    );
  }

  if (!input.petitionerAlias.trim()) errors.push('Synthetic petitioner/applicant placeholder is required.');
  if (!input.briefFacts.trim()) errors.push('Brief synthetic facts summary is required.');
  if (!input.reliefGrounds.trim()) errors.push('Draft grounds / relief points are required.');

  if (errors.length > 0 || !template || !forum) {
    return { ok: false, errors };
  }

  const linkedMappings = STATUTORY_MAPPINGS.filter((m) =>
    template.linkedStatutoryIds.includes(m.id)
  );

  // Enforce lib/legal-verification.ts brief export readiness gate (ALWAYS filingReady: false)
  const readiness = evaluateBriefExportReadiness([
    {
      id: template.id,
      title: template.title.en,
      editorialStage: template.editorialStage,
    },
    ...linkedMappings.map((m) => ({
      id: m.id,
      title: m.title.en,
      editorialStage: m.editorialStage,
      verification: m.verification,
    })),
  ]);

  const storageCheck = assertDraftStorageSafety();
  const loc = getLocalizedDraftingTemplate(template, input.language);
  const forumTitle =
    input.language === 'pa'
      ? forum.heading.pa
      : input.language === 'hi'
        ? forum.heading.hi
        : forum.heading.en;

  const statutoryRefsBlock = linkedMappings
    .map(
      (m) =>
        `- [${m.correspondence.toUpperCase()} · ${m.verificationStatus.toUpperCase()}] ${m.title.en} (Commencement: ${m.commencementDate})`
    )
    .join('\n');

  const previewText = [
    '====================================================================',
    readiness.disclaimer,
    'STATUS: EDUCATIONAL / PRACTICE DRAFT · FILING-READY: FALSE',
    '====================================================================',
    '',
    forumTitle,
    '',
    loc.statutoryHeading,
    '',
    `IN THE MATTER OF: ${input.petitionerAlias.trim()} ... Petitioner / Applicant (Synthetic)`,
    `VERSUS:           ${input.respondentAlias.trim() || 'State of Punjab (Practice Placeholder)'} ... Respondent`,
    `REFERENCE:        ${input.firReference.trim() || '[Synthetic FIR / Case Ref]'} · ${input.policeStation.trim() || '[Synthetic Police Station]'}`,
    '',
    '1. BRIEF SYNTHETIC FACTS:',
    input.briefFacts.trim(),
    '',
    '2. GROUNDS & RELIEF SOUGHT (DRAFT FOR COUNSEL REVIEW):',
    input.reliefGrounds.trim(),
    '',
    '3. TRANSITIONAL & STATUTORY CROSS-CHECK CUES:',
    loc.transitionalCue,
    statutoryRefsBlock,
    '',
    '4. MANDATORY ADVOCATE VERIFICATION CHECKLIST BEFORE ANY COURT FILING:',
    ...readiness.mandatoryChecklist.map((item, idx) => `   [ ] ${idx + 1}. ${item}`),
  ].join('\n');

  return {
    ok: true,
    template,
    forum,
    readiness,
    linkedMappings,
    previewText,
    storageNotice: `Memory-only practice session (${storageCheck.reason})`,
  };
}
