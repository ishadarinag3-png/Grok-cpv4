import type { LanguageMode } from '@/lib/legal-data';
import {
  canPersistToUnencryptedLocalStorage,
  evaluateBriefExportReadiness,
  type BriefExportReadiness,
  type EditorialStage,
} from '@/lib/legal-verification';
import { STATUTORY_MAPPINGS, type StatutoryMappingRecord } from '@/lib/statutory-comparison';

export interface LocalizedText {
  en: string;
  pa: string;
  hi: string;
}

export const CONTRADICTION_CATEGORIES = [
  'timeline_delay',
  'place_recovery',
  'witness_vs_fir',
  'electronic_chain',
] as const;

export type ContradictionCategory = (typeof CONTRADICTION_CATEGORIES)[number];

export type ContradictionSeverity = 'high' | 'medium' | 'check';

export interface FirExcerpt {
  syntheticFirNumber: string;
  policeStation: LocalizedText;
  district: LocalizedText;
  lodgingTime: string;
  allegedOccurrenceWindow: string;
  delayHours: number;
  informantAlias: string;
  informantVersion: LocalizedText;
  sectionsInvoked: string[];
  statutoryRegimeNote: LocalizedText;
}

export interface ChargeSheetExcerpt {
  syntheticChallanNumber: string;
  filingDate: string;
  investigatingOfficerAlias: string;
  finalReportSections: string[];
  timelineNotes: LocalizedText;
  witnessList: Array<{
    code: string;
    role: LocalizedText;
    status: string;
  }>;
}

export interface WitnessStatementExcerpt {
  id: string;
  witnessCode: string;
  provisionRef: string;
  recordedDate: string;
  statementExcerpt: LocalizedText;
  firComparisonNote: LocalizedText;
}

export interface RecoveryElectronicItem {
  id: string;
  exhibitCode: string;
  kind: 'recovery_memo' | 'electronic_record' | 'site_plan';
  title: LocalizedText;
  recordedTimeAndPlace: string;
  hashOrSealStatus: LocalizedText;
  certificateStatus: LocalizedText;
  linkedStatutoryMappingIds: string[];
}

export interface DiscrepancyFinding {
  id: string;
  category: ContradictionCategory;
  severity: ContradictionSeverity;
  title: LocalizedText;
  summary: LocalizedText;
  sourceExcerptRefs: string[];
  linkedStatutoryMappingIds: string[];
  crossExaminationPrompts: {
    en: string[];
    pa: string[];
    hi: string[];
  };
  isCustomNoteFinding?: boolean;
}

export interface FictionalCaseDossier {
  id: string;
  syntheticCaseFile: true;
  editorialStage: EditorialStage;
  verificationStatus: 'unverified';
  syntheticBadge: LocalizedText;
  title: LocalizedText;
  courtForum: LocalizedText;
  practiceFocus: LocalizedText;
  firSummary: FirExcerpt;
  chargeSheetSummary: ChargeSheetExcerpt;
  witnessStatements: WitnessStatementExcerpt[];
  recoveryAndElectronicLog: RecoveryElectronicItem[];
  baselineDiscrepancies: DiscrepancyFinding[];
}

export interface PunjabiGlossaryEntry {
  id: string;
  term: LocalizedText;
  transliteration: string;
  meaning: LocalizedText;
  practiceTip: LocalizedText;
}

export interface ContradictionAnalysisOptions {
  category?: ContradictionCategory | 'all';
  severity?: ContradictionSeverity | 'all';
  customNote?: string;
}

export interface ContradictionAnalysisResult {
  dossierId: string;
  syntheticCaseFile: true;
  editorialStage: EditorialStage;
  totalFindingsBeforeFilter: number;
  contradictions: DiscrepancyFinding[];
  customNoteFindings: DiscrepancyFinding[];
  categoryCounts: Record<ContradictionCategory, number>;
  severityCounts: Record<ContradictionSeverity, number>;
  linkedMappings: StatutoryMappingRecord[];
  storagePolicy: ReturnType<typeof assertAnalysisStorageSafety>;
}

export interface ContradictionBriefExport {
  dossierId: string;
  dossierTitle: string;
  generatedAt: string;
  readiness: BriefExportReadiness;
  summaryText: string;
}

export const CATEGORY_LABELS: Record<ContradictionCategory, LocalizedText> = {
  timeline_delay: {
    en: 'Timeline / Delay',
    pa: 'ਸਮਾਂ-ਰੇਖਾ / ਦੇਰੀ',
    hi: 'समय-रेखा / विलंब',
  },
  place_recovery: {
    en: 'Place / Recovery Memo',
    pa: 'ਮੌਕਾ / ਬਰਾਮਦਗੀ ਮੀਮੋ',
    hi: 'स्थान / बरामदगी मेमो',
  },
  witness_vs_fir: {
    en: 'Witness Statement vs FIR',
    pa: 'ਗਵਾਹ ਬਿਆਨ ਬਨਾਮ ਐਫ.ਆਈ.ਆਰ.',
    hi: 'गवाह बयान बनाम एफआईआर',
  },
  electronic_chain: {
    en: 'Electronic Evidence / Chain of Custody',
    pa: 'ਇਲੈਕਟ੍ਰਾਨਿਕ ਸਬੂਤ / ਚੇਨ-ਆਫ-ਕਸਟਡੀ',
    hi: 'इलेक्ट्रॉनिक साक्ष्य / चेन ऑफ कस्टडी',
  },
};

export const SEVERITY_LABELS: Record<ContradictionSeverity, LocalizedText> = {
  high: {
    en: 'High Priority Discrepancy',
    pa: 'ਉੱਚ ਤਰਜੀਹ ਵਿਰੋਧਾਭਾਸ',
    hi: 'उच्च प्राथमिकता विरोधाभास',
  },
  medium: {
    en: 'Material Gap',
    pa: 'ਮਹੱਤਵਪੂਰਨ ਖਾਮੀ',
    hi: 'महत्वपूर्ण अंतर',
  },
  check: {
    en: 'Procedural Check',
    pa: 'ਪ੍ਰਕਿਰਿਆਤਮਕ ਜਾਂਚ',
    hi: 'प्रक्रियात्मक जांच',
  },
};

export const ANALYSIS_DISCLAIMER: LocalizedText = {
  en: 'FICTIONAL TRAINING WORKBENCH ONLY — NOT LEGAL ADVICE & NOT FILING-READY. All dossiers are synthetic Punjab criminal-practice simulations. Real client notes are blocked from unencrypted localStorage; every statutory or evidentiary point must be independently verified by an advocate.',
  pa: 'ਸਿਰਫ਼ ਕਾਲਪਨਿਕ ਅਭਿਆਸ ਵਰਕਬੈਂਚ — ਕਾਨੂੰਨੀ ਸਲਾਹ ਜਾਂ ਦਾਖ਼ਲ ਕਰਨ ਲਈ ਤਿਆਰ ਨਹੀਂ। ਸਾਰੇ ਕੇਸ ਕਾਲਪਨਿਕ ਪੰਜਾਬ ਅਪਰਾਧਿਕ ਅਭਿਆਸ ਨਮੂਨੇ ਹਨ। ਅਸਲ ਕਲਾਇੰਟ ਨੋਟਸ ਅਣ-ਐਨਕ੍ਰਿਪਟਡ localStorage ਵਿੱਚ ਸੇਵ ਨਹੀਂ ਕੀਤੇ ਜਾਂਦੇ।',
  hi: 'केवल काल्पनिक प्रशिक्षण कार्यक्षेत्र — कानूनी सलाह या फाइलिंग हेतु तैयार नहीं। सभी डोजियर काल्पनिक पंजाब आपराधिक अभ्यास सिमुलेशन हैं। वास्तविक क्लाइंट नोट्स अन-एन्क्रिप्टेड localStorage में सहेजे नहीं जाते।',
};

export const PUNJABI_CRIMINAL_GLOSSARY: PunjabiGlossaryEntry[] = [
  {
    id: 'gloss-rapat',
    term: {
      en: 'Rapat / DDR (Daily Diary Report)',
      pa: 'ਰਪਟ / ਰੋਜ਼ਨਾਮਚਾ (Rapat)',
      hi: 'रपट / रोजनामचा (Rapat)',
    },
    transliteration: 'Rapat / Roznamcha',
    meaning: {
      en: 'Police station general diary entry recording departure, arrival, seizure, or initial information before or alongside an FIR.',
      pa: 'ਥਾਣੇ ਦੇ ਰੋਜ਼ਨਾਮਚੇ ਵਿੱਚ ਰਵਾਨਗੀ, ਆਮਦ, ਬਰਾਮਦਗੀ ਜਾਂ ਮੁੱਢਲੀ ਸੂਚਨਾ ਦੀ ਦਰਜ ਐਂਟਰੀ।',
      hi: 'थाने के रोजनामचे में रवानगी, आमद, बरामदगी या प्रारंभिक सूचना की दर्ज प्रविष्टि।',
    },
    practiceTip: {
      en: 'Cross-check DDR departure/arrival timestamps against the alleged recovery memo time.',
      pa: 'ਰੋਜ਼ਨਾਮਚਾ ਰਵਾਨਗੀ/ਆਮਦ ਦੇ ਸਮੇਂ ਦੀ ਬਰਾਮਦਗੀ ਮੀਮੋ ਦੇ ਸਮੇਂ ਨਾਲ ਤੁਲਨਾ ਕਰੋ।',
      hi: 'रोजनामचा रवानगी/आमद के समय का बरामदगी मेमो के समय से मिलान करें।',
    },
  },
  {
    id: 'gloss-challan',
    term: {
      en: 'Challan / Police Charge-Sheet (BNSS s. 193 / CrPC s. 173)',
      pa: 'ਚਾਲਾਨ / ਚਾਰਜ-ਸ਼ੀਟ (Challan)',
      hi: 'चालान / आरोप-पत्र (Challan)',
    },
    transliteration: 'Challan',
    meaning: {
      en: 'Final investigation report filed before the Magistrate enclosing witness statements, memos, and list of relied-upon documents.',
      pa: 'ਜਾਂਚ ਪੂਰੀ ਹੋਣ ਉਪਰੰਤ ਮੈਜਿਸਟ੍ਰੇਟ ਅੱਗੇ ਪੇਸ਼ ਕੀਤੀ ਅੰਤਿਮ ਪੁਲਿਸ ਰਿਪੋਰਟ।',
      hi: 'जांच पूरी होने के बाद मजिस्ट्रेट के समक्ष पेश की जाने वाली अंतिम पुलिस रिपोर्ट।',
    },
    practiceTip: {
      en: 'Verify whether sections added in the Challan match the FIR allegations and whether all relied-upon electronic records are supplied.',
      pa: 'ਜਾਂਚ ਕਰੋ ਕਿ ਚਾਲਾਨ ਵਿੱਚ ਜੋੜੀਆਂ ਧਾਰਾਵਾਂ ਐਫ.ਆਈ.ਆਰ. ਦੇ ਤੱਥਾਂ ਨਾਲ ਮੇਲ ਖਾਂਦੀਆਂ ਹਨ ਜਾਂ ਨਹੀਂ।',
      hi: 'जांचें कि चालान में जोड़ी गई धाराएं एफआईआर के तथ्यों से मेल खाती हैं या नहीं।',
    },
  },
  {
    id: 'gloss-mauka-naksha',
    term: {
      en: 'Site Plan (Mauka Naksha)',
      pa: 'ਮੌਕਾ ਨਕਸ਼ਾ (Mauka Naksha)',
      hi: 'मौका नक्शा (Site Plan)',
    },
    transliteration: 'Mauka Naksha',
    meaning: {
      en: 'Rough or scaled sketch prepared by the Investigating Officer showing the alleged place of occurrence or recovery and surrounding landmarks.',
      pa: 'ਤਫ਼ਤੀਸ਼ੀ ਅਫ਼ਸਰ ਵੱਲੋਂ ਘਟਨਾ ਜਾਂ ਬਰਾਮਦਗੀ ਵਾਲੀ ਥਾਂ ਅਤੇ ਆਲੇ-ਦੁਆਲੇ ਦੇ ਨਿਸ਼ਾਨਾਂ ਦਾ ਤਿਆਰ ਨਕਸ਼ਾ।',
      hi: 'विवेचना अधिकारी द्वारा घटना या बरामदगी स्थल और आसपास के चिह्नों का तैयार नक्शा।',
    },
    practiceTip: {
      en: 'Compare witness vantage points and street-light or CCTV camera positions shown on the Site Plan against oral testimony.',
      pa: 'ਮੌਕਾ ਨਕਸ਼ੇ ਵਿੱਚ ਦਿਖਾਏ ਗਵਾਹਾਂ ਦੀ ਥਾਂ ਅਤੇ ਸੀ.ਸੀ.ਟੀ.ਵੀ. ਕੈਮਰਿਆਂ ਦੀ ਸਥਿਤੀ ਦੀ ਬਿਆਨਾਂ ਨਾਲ ਜਾਂਚ ਕਰੋ।',
      hi: 'मौका नक्शे में दर्शाए गए गवाहों के स्थान और सीसीटीवी कैमरों की स्थिति का बयानों से मिलान करें।',
    },
  },
  {
    id: 'gloss-recovery-memo',
    term: {
      en: 'Recovery Memo (Baramadgi Memo / Fard Maqboozgi)',
      pa: 'ਬਰਾਮਦਗੀ ਮੀਮੋ / ਫ਼ਰਦ ਮਕਬੂਜ਼ਗੀ (Recovery Memo)',
      hi: 'बरामदगी मेमो / फर्द मकबूजगी (Recovery Memo)',
    },
    transliteration: 'Baramadgi Memo / Fard Maqboozgi',
    meaning: {
      en: 'Seizure document recording the article recovered, seal impression, weight/serial number, date, place, and attesting witnesses.',
      pa: 'ਬਰਾਮਦ ਕੀਤੀ ਵਸਤੂ, ਮੋਹਰ, ਮਿਤੀ, ਥਾਂ ਅਤੇ ਗਵਾਹਾਂ ਦੇ ਦਸਤਖਤਾਂ ਵਾਲਾ ਜ਼ਬਤੀ ਦਸਤਾਵੇਜ਼।',
      hi: 'बरामद वस्तु, मुहर, तिथि, स्थान और गवाहों के हस्ताक्षर दर्ज करने वाला जब्ती दस्तावेज।',
    },
    practiceTip: {
      en: 'Check whether the FIR number appears on a pre-FIR recovery memo and whether independent public witnesses were joined.',
      pa: 'ਜਾਂਚ ਕਰੋ ਕਿ ਐਫ.ਆਈ.ਆਰ. ਦਰਜ ਹੋਣ ਤੋਂ ਪਹਿਲਾਂ ਦੇ ਮੀਮੋ ਉੱਤੇ ਐਫ.ਆਈ.ਆਰ. ਨੰਬਰ ਤਾਂ ਨਹੀਂ ਲਿਖਿਆ।',
      hi: 'जांचें कि एफआईआर दर्ज होने से पहले के मेमो पर एफआईआर नंबर तो अंकित नहीं है।',
    },
  },
  {
    id: 'gloss-zamanat',
    term: {
      en: 'Bail (Zamanat)',
      pa: 'ਜ਼ਮਾਨਤ (Zamanat)',
      hi: 'जमानत (Zamanat)',
    },
    transliteration: 'Zamanat',
    meaning: {
      en: 'Conditional release from custody or anticipatory protection from arrest under BNSS ss. 480–483 (formerly CrPC ss. 437–439).',
      pa: 'BNSS ਧਾਰਾਵਾਂ 480–483 (ਪੁਰਾਣੀ CrPC 437–439) ਹੇਠ ਹਿਰਾਸਤ ਤੋਂ ਜਾਂ ਗ੍ਰਿਫ਼ਤਾਰੀ ਤੋਂ ਪਹਿਲਾਂ ਸ਼ਰਤੀਆ ਰਿਹਾਈ।',
      hi: 'BNSS धारा 480–483 (पूर्व CrPC 437–439) के अंतर्गत हिरासत या गिरफ्तारी से पूर्व सशर्त राहत।',
    },
    practiceTip: {
      en: 'Material FIR delay and missing independent witnesses are often highlighted in Sangrur Sessions / P&H High Court bail arguments.',
      pa: 'ਐਫ.ਆਈ.ਆਰ. ਵਿੱਚ ਦੇਰੀ ਅਤੇ ਸੁਤੰਤਰ ਗਵਾਹਾਂ ਦੀ ਗੈਰ-ਮੌਜੂਦਗੀ ਜ਼ਮਾਨਤ ਬਹਿਸ ਵਿੱਚ ਅਹਿਮ ਨੁਕਤੇ ਹੁੰਦੇ ਹਨ।',
      hi: 'एफआईआर में विलंब और स्वतंत्र गवाहों की अनुपस्थिति जमानत बहस में महत्वपूर्ण बिंदु होते हैं।',
    },
  },
  {
    id: 'gloss-zimni',
    term: {
      en: 'Case Diary (Zimni / BNSS s. 192)',
      pa: 'ਜ਼ਿਮਨੀ / ਕੇਸ ਡਾਇਰੀ (Zimni)',
      hi: 'जिमनी / केस डायरी (Zimni)',
    },
    transliteration: 'Zimni',
    meaning: {
      en: 'Day-to-day chronological log of investigative steps maintained by the Investigating Officer in a paginated volume.',
      pa: 'ਤਫ਼ਤੀਸ਼ੀ ਅਫ਼ਸਰ ਵੱਲੋਂ ਰੋਜ਼ਾਨਾ ਜਾਂਚ ਕਾਰਵਾਈਆਂ ਦਾ ਕ੍ਰਮਵਾਰ ਰਿਕਾਰਡ।',
      hi: 'विवेचना अधिकारी द्वारा दैनिक जांच कार्यवाहियों का क्रमिक अभिलेख।',
    },
    practiceTip: {
      en: 'Used to check whether investigation steps occurred in the claimed chronological sequence.',
      pa: 'ਜਾਂਚ ਕਾਰਵਾਈਆਂ ਦੇ ਸਹੀ ਸਮੇਂ-ਕ੍ਰਮ ਦੀ ਪੁਸ਼ਟੀ ਲਈ ਅਹਿਮ।',
      hi: 'जांच कार्यवाहियों के वास्तविक कालक्रम की पुष्टि हेतु उपयोगी।',
    },
  },
  {
    id: 'gloss-electronic-cert',
    term: {
      en: 'Electronic Record Certificate (BSA s. 63 / IEA s. 65B)',
      pa: 'ਇਲੈਕਟ੍ਰਾਨਿਕ ਸਬੂਤ ਸਰਟੀਫਿਕੇਟ (BSA 63 / IEA 65B)',
      hi: 'इलेक्ट्रॉनिक साक्ष्य प्रमाणपत्र (BSA 63 / IEA 65B)',
    },
    transliteration: 'Electronic Saboot Certificate',
    meaning: {
      en: 'Mandatory statutory certificate (plus hash value in BSA Schedule Part A/B) required to make secondary electronic output such as CCTV pen drives admissible.',
      pa: 'ਸੀ.ਸੀ.ਟੀ.ਵੀ. ਪੈੱਨ-ਡਰਾਈਵ ਵਰਗੇ ਇਲੈਕਟ੍ਰਾਨਿਕ ਸਬੂਤ ਦੀ ਮਨਜ਼ੂਰੀ ਲਈ ਲਾਜ਼ਮੀ ਸਰਟੀਫਿਕੇਟ ਅਤੇ ਹੈਸ਼ ਵੈਲਯੂ।',
      hi: 'सीसीटीवी पेन-ड्राइव जैसे इलेक्ट्रॉनिक साक्ष्य की ग्राह्यता के लिए अनिवार्य प्रमाणपत्र एवं हैश वैल्यू।',
    },
    practiceTip: {
      en: 'Check BSA s. 63(4) Schedule compliance, hash algorithm disclosure, and signatory custody over the DVR.',
      pa: 'BSA 63(4) ਸ਼ਡਿਊਲ, ਹੈਸ਼ ਵੈਲਯੂ ਅਤੇ DVR ਦੇ ਕਬਜ਼ੇ ਵਾਲੇ ਵਿਅਕਤੀ ਦੇ ਦਸਤਖਤ ਜਾਂਚੋ।',
      hi: 'BSA 63(4) अनुसूची, हैश वैल्यू और DVR के नियंत्रक के हस्ताक्षर की जांच करें।',
    },
  },
  {
    id: "gloss-ruqa",
    term: {
      en: "Ruqa (Written Police Information / Memo)",
      pa: "ਰੁੱਕਾ (ਪੁਲਿਸ ਵੱਲੋਂ ਭੇਜੀ ਲਿਖਤੀ ਸੂਚਨਾ)",
      hi: "Ruqa (Written Police Information / Memo)",
    },
    transliteration: "Ruqa",
    meaning: {
      en: "A written note or memo sent by a police officer, commonly the written information sent from the spot to the police station on the basis of which an FIR is recorded.",
      pa: "ਪੁਲਿਸ ਅਫ਼ਸਰ ਵੱਲੋਂ ਭੇਜੀ ਲਿਖਤੀ ਚਿੱਠੀ ਜਾਂ ਯਾਦਦਾਸ਼ਤ; ਆਮ ਤੌਰ ਤੇ ਮੌਕੇ ਤੋਂ ਥਾਣੇ ਭੇਜੀ ਲਿਖਤੀ ਸੂਚਨਾ ਜਿਸ ਦੇ ਆਧਾਰ ਉੱਤੇ ਐਫ.ਆਈ.ਆਰ. ਦਰਜ ਹੁੰਦੀ ਹੈ.",
      hi: "A written note or memo sent by a police officer, commonly the written information sent from the spot to the police station on the basis of which an FIR is recorded.",
    },
    practiceTip: {
      en: "Compare the time the ruqa was dispatched and received with the FIR registration time and the roznamcha entry.",
      pa: "ਰੁੱਕਾ ਭੇਜਣ ਅਤੇ ਮਿਲਣ ਦੇ ਸਮੇਂ ਦੀ ਤੁਲਨਾ ਐਫ.ਆਈ.ਆਰ. ਦਰਜ ਹੋਣ ਦੇ ਸਮੇਂ ਅਤੇ ਰੋਜ਼ਨਾਮਚਾ ਐਂਟਰੀ ਨਾਲ ਕਰੋ.",
      hi: "Compare the time the ruqa was dispatched and received with the FIR registration time and the roznamcha entry.",
    },
  },
  {
    id: "gloss-ddr",
    term: {
      en: "DDR (Daily Diary Report / Roznamcha Entry)",
      pa: "ਡੀ.ਡੀ.ਆਰ. (ਰੋਜ਼ਨਾਮਚਾ ਰਿਪੋਰਟ)",
      hi: "DDR (Daily Diary Report / Roznamcha Entry)",
    },
    transliteration: "DDR / Roznamcha Rapat",
    meaning: {
      en: "A numbered entry in the police station daily diary recording routine events, departures, arrivals and reports, including matters that are not registered as FIRs.",
      pa: "ਥਾਣੇ ਦੇ ਰੋਜ਼ਨਾਮਚੇ ਵਿੱਚ ਨੰਬਰ ਵਾਲੀ ਐਂਟਰੀ ਜਿਸ ਵਿੱਚ ਰੋਜ਼ਮੱਰਾ ਦੀਆਂ ਘਟਨਾਵਾਂ, ਰਵਾਨਗੀ, ਆਮਦ ਅਤੇ ਰਿਪੋਰਟਾਂ ਦਰਜ ਹੁੰਦੀਆਂ ਹਨ, ਜਿਨ੍ਹਾਂ ਵਿੱਚ ਉਹ ਮਾਮਲੇ ਵੀ ਹੁੰਦੇ ਹਨ ਜੋ ਐਫ.ਆਈ.ਆਰ. ਵਜੋਂ ਦਰਜ ਨਹੀਂ ਹੁੰਦੇ.",
      hi: "A numbered entry in the police station daily diary recording routine events, departures, arrivals and reports, including matters that are not registered as FIRs.",
    },
    practiceTip: {
      en: "Do not treat every DDR as an FIR; record the DDR number, date and subject, and seek certified copies through the proper route.",
      pa: "ਹਰ ਡੀ.ਡੀ.ਆਰ. ਨੂੰ ਐਫ.ਆਈ.ਆਰ. ਨਾ ਸਮਝੋ; ਡੀ.ਡੀ.ਆਰ. ਨੰਬਰ, ਮਿਤੀ ਅਤੇ ਵਿਸ਼ਾ ਦਰਜ ਕਰੋ ਅਤੇ ਸਹੀ ਰਸਤੇ ਰਾਹੀਂ ਤਸਦੀਕਸ਼ੁਦਾ ਨਕਲਾਂ ਮੰਗੋ.",
      hi: "Do not treat every DDR as an FIR; record the DDR number, date and subject, and seek certified copies through the proper route.",
    },
  },
  {
    id: "gloss-fir",
    term: {
      en: "FIR (First Information Report, BNSS s. 173)",
      pa: "ਐਫ.ਆਈ.ਆਰ. / ਪਹਿਲੀ ਸੂਚਨਾ ਰਿਪੋਰਟ (BNSS ਧਾਰਾ 173)",
      hi: "FIR (First Information Report, BNSS s. 173)",
    },
    transliteration: "Pehli Soochna Report",
    meaning: {
      en: "The record of information about a cognizable offence given to the police, registered under BNSS s. 173 (corresponding to CrPC s. 154), which sets the investigation in motion.",
      pa: "ਪੁਲਿਸ ਨੂੰ ਦਿੱਤੀ ਸੰਗੀਨ ਅਪਰਾਧ ਬਾਰੇ ਸੂਚਨਾ ਦਾ ਰਿਕਾਰਡ, ਜੋ BNSS ਧਾਰਾ 173 (CrPC ਧਾਰਾ 154 ਦੇ ਬਰਾਬਰ) ਅਧੀਨ ਦਰਜ ਹੁੰਦਾ ਹੈ ਅਤੇ ਜਾਂਚ ਸ਼ੁਰੂ ਕਰਦਾ ਹੈ.",
      hi: "The record of information about a cognizable offence given to the police, registered under BNSS s. 173 (corresponding to CrPC s. 154), which sets the investigation in motion.",
    },
    practiceTip: {
      en: "Note the date and time of occurrence, information and registration, and check for unexplained delay between them.",
      pa: "ਘਟਨਾ, ਸੂਚਨਾ ਅਤੇ ਦਰਜ ਹੋਣ ਦੀ ਮਿਤੀ ਅਤੇ ਸਮਾਂ ਨੋਟ ਕਰੋ, ਅਤੇ ਇਨ੍ਹਾਂ ਵਿਚਕਾਰ ਕਿਸੇ ਬਿਨਾਂ ਵਿਆਖਿਆ ਦੇਰੀ ਦੀ ਜਾਂਚ ਕਰੋ.",
      hi: "Note the date and time of occurrence, information and registration, and check for unexplained delay between them.",
    },
  },
  {
    id: "gloss-zero-fir",
    term: {
      en: "Zero FIR",
      pa: "ਜ਼ੀਰੋ ਐਫ.ਆਈ.ਆਰ.",
      hi: "Zero FIR",
    },
    transliteration: "Zero FIR",
    meaning: {
      en: "An FIR registered without regard to the territorial police station, later transferred to the police station having jurisdiction. BNSS s. 173 addresses information irrespective of area.",
      pa: "ਖੇਤਰੀ ਥਾਣੇ ਦੀ ਹੱਦ ਦੀ ਪਰਵਾਹ ਕੀਤੇ ਬਿਨਾਂ ਦਰਜ ਕੀਤੀ ਐਫ.ਆਈ.ਆਰ., ਜੋ ਬਾਅਦ ਵਿੱਚ ਅਧਿਕਾਰ ਖੇਤਰ ਵਾਲੇ ਥਾਣੇ ਭੇਜੀ ਜਾਂਦੀ ਹੈ. BNSS ਧਾਰਾ 173 ਖੇਤਰ ਦੀ ਪਰਵਾਹ ਕੀਤੇ ਬਿਨਾਂ ਸੂਚਨਾ ਬਾਰੇ ਹੈ.",
      hi: "An FIR registered without regard to the territorial police station, later transferred to the police station having jurisdiction. BNSS s. 173 addresses information irrespective of area.",
    },
    practiceTip: {
      en: "Trace the transfer: note the receiving station, the transfer entry and the number later given by the jurisdictional station.",
      pa: "ਤਬਾਦਲੇ ਦਾ ਪਤਾ ਕਰੋ: ਸੂਚਨਾ ਲੈਣ ਵਾਲਾ ਥਾਣਾ, ਤਬਾਦਲੇ ਦੀ ਐਂਟਰੀ ਅਤੇ ਅਧਿਕਾਰ ਖੇਤਰ ਵਾਲੇ ਥਾਣੇ ਵੱਲੋਂ ਬਾਅਦ ਵਿੱਚ ਦਿੱਤਾ ਨੰਬਰ ਨੋਟ ਕਰੋ.",
      hi: "Trace the transfer: note the receiving station, the transfer entry and the number later given by the jurisdictional station.",
    },
  },
  {
    id: "gloss-tatima-challan",
    term: {
      en: "Tatima Challan (Supplementary Police Report)",
      pa: "ਤਤੀਮਾ ਚਲਾਨ (ਪੂਰਕ ਪੁਲਿਸ ਰਿਪੋਰਟ)",
      hi: "Tatima Challan (Supplementary Police Report)",
    },
    transliteration: "Tatima Challan",
    meaning: {
      en: "Local name for a supplementary report filed after the main challan, for example after a forensic report or further investigation permitted under BNSS s. 193(9).",
      pa: "ਮੁੱਖ ਚਲਾਨ ਤੋਂ ਬਾਅਦ ਦਾਖ਼ਲ ਕੀਤੀ ਪੂਰਕ ਰਿਪੋਰਟ ਦਾ ਸਥਾਨਕ ਨਾਂ, ਜਿਵੇਂ ਫੋਰੈਂਸਿਕ ਰਿਪੋਰਟ ਜਾਂ BNSS ਧਾਰਾ 193(9) ਅਧੀਨ ਹੋਰ ਜਾਂਚ ਤੋਂ ਬਾਅਦ.",
      hi: "Local name for a supplementary report filed after the main challan, for example after a forensic report or further investigation permitted under BNSS s. 193(9).",
    },
    practiceTip: {
      en: "Check whether newly added accused, sections or documents were supplied to the defence under BNSS s. 230.",
      pa: "ਜਾਂਚੋ ਕਿ ਨਵੇਂ ਜੋੜੇ ਗਏ ਮੁਲਜ਼ਮ, ਧਾਰਾਵਾਂ ਜਾਂ ਦਸਤਾਵੇਜ਼ BNSS ਧਾਰਾ 230 ਅਧੀਨ ਬਚਾਅ ਪੱਖ ਨੂੰ ਦਿੱਤੇ ਗਏ ਹਨ ਜਾਂ ਨਹੀਂ.",
      hi: "Check whether newly added accused, sections or documents were supplied to the defence under BNSS s. 230.",
    },
  },
  {
    id: "gloss-robkar",
    term: {
      en: "Robkar (Court Release Warrant / Official Court Communication)",
      pa: "ਰੋਬਕਾਰ (ਰਿਹਾਈ ਵਾਰੰਟ / ਅਦਾਲਤੀ ਸਰਕਾਰੀ ਸੂਚਨਾ)",
      hi: "Robkar (Court Release Warrant / Official Court Communication)",
    },
    transliteration: "Robkar",
    meaning: {
      en: "An official written communication issued by a court; in bail practice it commonly means the release warrant sent by the Ahlmad to the jail after bail bonds are accepted.",
      pa: "ਅਦਾਲਤ ਵੱਲੋਂ ਜਾਰੀ ਸਰਕਾਰੀ ਲਿਖਤੀ ਸੂਚਨਾ; ਜ਼ਮਾਨਤ ਦੇ ਅਭਿਆਸ ਵਿੱਚ ਇਹ ਆਮ ਤੌਰ ਤੇ ਜ਼ਮਾਨਤੀ ਬਾਂਡ ਪ੍ਰਵਾਨ ਹੋਣ ਤੋਂ ਬਾਅਦ ਅਹਿਲਮਦ ਵੱਲੋਂ ਜੇਲ੍ਹ ਨੂੰ ਭੇਜਿਆ ਰਿਹਾਈ ਵਾਰੰਟ ਹੁੰਦਾ ਹੈ.",
      hi: "An official written communication issued by a court; in bail practice it commonly means the release warrant sent by the Ahlmad to the jail after bail bonds are accepted.",
    },
    practiceTip: {
      en: "A bail grant alone does not release the accused; confirm bond acceptance, robkar dispatch and jail receipt.",
      pa: "ਸਿਰਫ਼ ਜ਼ਮਾਨਤ ਮਨਜ਼ੂਰ ਹੋਣ ਨਾਲ ਮੁਲਜ਼ਮ ਰਿਹਾਅ ਨਹੀਂ ਹੁੰਦਾ; ਬਾਂਡ ਦੀ ਪ੍ਰਵਾਨਗੀ, ਰੋਬਕਾਰ ਭੇਜਣ ਅਤੇ ਜੇਲ੍ਹ ਵਿੱਚ ਪ੍ਰਾਪਤੀ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ.",
      hi: "A bail grant alone does not release the accused; confirm bond acceptance, robkar dispatch and jail receipt.",
    },
  },
  {
    id: "gloss-malkhana",
    term: {
      en: "Malkhana (Property Store / Register)",
      pa: "ਮਾਲਖ਼ਾਨਾ (ਮਾਲ ਰੱਖਣ ਦੀ ਥਾਂ / ਰਜਿਸਟਰ)",
      hi: "Malkhana (Property Store / Register)",
    },
    transliteration: "Malkhana",
    meaning: {
      en: "The store where seized case property is kept, at the police station or in the judicial malkhana of the court complex, with entries in the malkhana register.",
      pa: "ਉਹ ਥਾਂ ਜਿੱਥੇ ਜ਼ਬਤ ਕੀਤਾ ਮਾਲ-ਮੁਕੱਦਮਾ ਰੱਖਿਆ ਜਾਂਦਾ ਹੈ, ਥਾਣੇ ਵਿੱਚ ਜਾਂ ਅਦਾਲਤੀ ਕੰਪਲੈਕਸ ਦੇ ਨਿਆਂਇਕ ਮਾਲਖ਼ਾਨੇ ਵਿੱਚ, ਜਿਸ ਦੀਆਂ ਐਂਟਰੀਆਂ ਮਾਲਖ਼ਾਨਾ ਰਜਿਸਟਰ ਵਿੱਚ ਹੁੰਦੀਆਂ ਹਨ.",
      hi: "The store where seized case property is kept, at the police station or in the judicial malkhana of the court complex, with entries in the malkhana register.",
    },
    practiceTip: {
      en: "Match deposit date, seal impression and later withdrawal for forensic dispatch or court production with the seizure memo.",
      pa: "ਜਮ੍ਹਾਂ ਕਰਨ ਦੀ ਮਿਤੀ, ਮੋਹਰ ਅਤੇ ਫੋਰੈਂਸਿਕ ਜਾਂਚ ਜਾਂ ਅਦਾਲਤ ਵਿੱਚ ਪੇਸ਼ ਕਰਨ ਲਈ ਬਾਅਦ ਵਿੱਚ ਕੱਢਣ ਦਾ ਮਿਲਾਨ ਜ਼ਬਤੀ ਮੀਮੋ ਨਾਲ ਕਰੋ.",
      hi: "Match deposit date, seal impression and later withdrawal for forensic dispatch or court production with the seizure memo.",
    },
  },
  {
    id: "gloss-munshi",
    term: {
      en: "Munshi (Advocate Clerk / Station Clerk)",
      pa: "ਮੁਨਸ਼ੀ (ਵਕੀਲ ਦਾ ਕਲਰਕ / ਥਾਣੇ ਦਾ ਕਲਰਕ)",
      hi: "Munshi (Advocate Clerk / Station Clerk)",
    },
    transliteration: "Munshi",
    meaning: {
      en: "Commonly the registered clerk of an advocate who tracks hearing dates, files routine papers and coordinates with court Ahlmads; in a police station the word may refer to a clerical official.",
      pa: "ਆਮ ਤੌਰ ਤੇ ਵਕੀਲ ਦਾ ਕਲਰਕ ਜੋ ਪੇਸ਼ੀ ਦੀਆਂ ਤਾਰੀਖ਼ਾਂ ਦਾ ਧਿਆਨ ਰੱਖਦਾ ਹੈ, ਆਮ ਕਾਗ਼ਜ਼ ਦਾਖ਼ਲ ਕਰਦਾ ਹੈ ਅਤੇ ਅਦਾਲਤੀ ਅਹਿਲਮਦਾਂ ਨਾਲ ਤਾਲਮੇਲ ਕਰਦਾ ਹੈ; ਥਾਣੇ ਵਿੱਚ ਇਹ ਸ਼ਬਦ ਕਲਰਕੀ ਕਰਮਚਾਰੀ ਲਈ ਵੀ ਵਰਤਿਆ ਜਾ ਸਕਦਾ ਹੈ.",
      hi: "Commonly the registered clerk of an advocate who tracks hearing dates, files routine papers and coordinates with court Ahlmads; in a police station the word may refer to a clerical official.",
    },
    practiceTip: {
      en: "Confirm the role and authority of the person before relying on information about dates or handing over documents.",
      pa: "ਤਾਰੀਖ਼ਾਂ ਬਾਰੇ ਜਾਣਕਾਰੀ ਉੱਤੇ ਭਰੋਸਾ ਕਰਨ ਜਾਂ ਦਸਤਾਵੇਜ਼ ਦੇਣ ਤੋਂ ਪਹਿਲਾਂ ਵਿਅਕਤੀ ਦੀ ਭੂਮਿਕਾ ਅਤੇ ਅਧਿਕਾਰ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ.",
      hi: "Confirm the role and authority of the person before relying on information about dates or handing over documents.",
    },
  },
  {
    id: "gloss-naib-court",
    term: {
      en: "Naib Court (Police Official Attached to Court)",
      pa: "ਨਾਇਬ ਕੋਰਟ (ਅਦਾਲਤ ਨਾਲ ਜੁੜਿਆ ਪੁਲਿਸ ਕਰਮਚਾਰੀ)",
      hi: "Naib Court (Police Official Attached to Court)",
    },
    transliteration: "Naib Court",
    meaning: {
      en: "A police official attached to a criminal court who helps coordinate between the police and the court, such as producing accused persons and handling police papers. Duties at Sangrur and Sunam: PENDING LOCAL VERIFICATION.",
      pa: "ਫ਼ੌਜਦਾਰੀ ਅਦਾਲਤ ਨਾਲ ਜੁੜਿਆ ਪੁਲਿਸ ਕਰਮਚਾਰੀ ਜੋ ਪੁਲਿਸ ਅਤੇ ਅਦਾਲਤ ਵਿਚਕਾਰ ਤਾਲਮੇਲ ਵਿੱਚ ਮਦਦ ਕਰਦਾ ਹੈ, ਜਿਵੇਂ ਮੁਲਜ਼ਮਾਂ ਨੂੰ ਪੇਸ਼ ਕਰਨਾ ਅਤੇ ਪੁਲਿਸ ਕਾਗ਼ਜ਼ ਸੰਭਾਲਣਾ. ਸੰਗਰੂਰ ਅਤੇ ਸੁਨਾਮ ਵਿੱਚ ਡਿਊਟੀਆਂ: PENDING LOCAL VERIFICATION.",
      hi: "A police official attached to a criminal court who helps coordinate between the police and the court, such as producing accused persons and handling police papers. Duties at Sangrur and Sunam: PENDING LOCAL VERIFICATION.",
    },
    practiceTip: {
      en: "Use the Naib Court for procedural coordination only; rely on the court order and official records for case status.",
      pa: "ਨਾਇਬ ਕੋਰਟ ਨੂੰ ਸਿਰਫ਼ ਪ੍ਰਕਿਰਿਆਤਮਕ ਤਾਲਮੇਲ ਲਈ ਵਰਤੋ; ਕੇਸ ਦੀ ਸਥਿਤੀ ਲਈ ਅਦਾਲਤੀ ਹੁਕਮ ਅਤੇ ਅਧਿਕਾਰਤ ਰਿਕਾਰਡ ਉੱਤੇ ਭਰੋਸਾ ਕਰੋ.",
      hi: "Use the Naib Court for procedural coordination only; rely on the court order and official records for case status.",
    },
  },
  {
    id: "gloss-ahlmad",
    term: {
      en: "Ahlmad (Court Record Clerk)",
      pa: "ਅਹਿਲਮਦ (ਅਦਾਲਤੀ ਮਿਸਲ ਕਲਰਕ)",
      hi: "Ahlmad (Court Record Clerk)",
    },
    transliteration: "Ahlmad",
    meaning: {
      en: "The court clerk who keeps pending case files, issues summons, warrants and robkars, and prepares decided files for consignment to the record room.",
      pa: "ਅਦਾਲਤੀ ਕਲਰਕ ਜੋ ਚੱਲ ਰਹੀਆਂ ਮਿਸਲਾਂ ਸੰਭਾਲਦਾ ਹੈ, ਸੰਮਨ, ਵਾਰੰਟ ਅਤੇ ਰੋਬਕਾਰ ਜਾਰੀ ਕਰਦਾ ਹੈ, ਅਤੇ ਫ਼ੈਸਲਾ ਹੋਈਆਂ ਮਿਸਲਾਂ ਰਿਕਾਰਡ ਰੂਮ ਵਿੱਚ ਦਾਖ਼ਲ ਦਫ਼ਤਰ ਲਈ ਤਿਆਰ ਕਰਦਾ ਹੈ.",
      hi: "The court clerk who keeps pending case files, issues summons, warrants and robkars, and prepares decided files for consignment to the record room.",
    },
    practiceTip: {
      en: "Give the full case number and next date when asking the Ahlmad about a pending file, summons or robkar.",
      pa: "ਚੱਲ ਰਹੀ ਮਿਸਲ, ਸੰਮਨ ਜਾਂ ਰੋਬਕਾਰ ਬਾਰੇ ਅਹਿਲਮਦ ਤੋਂ ਪੁੱਛਣ ਵੇਲੇ ਪੂਰਾ ਕੇਸ ਨੰਬਰ ਅਤੇ ਅਗਲੀ ਤਾਰੀਖ਼ ਦੱਸੋ.",
      hi: "Give the full case number and next date when asking the Ahlmad about a pending file, summons or robkar.",
    },
  },
  {
    id: "gloss-supurdari",
    term: {
      en: "Supurdari (Interim Custody of Case Property)",
      pa: "ਸਪੁਰਦਾਰੀ (ਮਾਲ-ਮੁਕੱਦਮਾ ਅੰਤਰਿਮ ਸੰਭਾਲ ਲਈ ਸੌਂਪਣਾ)",
      hi: "Supurdari (Interim Custody of Case Property)",
    },
    transliteration: "Supurdari / Superdari",
    meaning: {
      en: "Entrusting case property, such as a vehicle, to a person on a bond (supurdnama) pending trial, under BNSS s. 497 on custody and disposal of property pending trial.",
      pa: "ਮੁਕੱਦਮੇ ਦੌਰਾਨ ਮਾਲ-ਮੁਕੱਦਮਾ, ਜਿਵੇਂ ਗੱਡੀ, ਸਪੁਰਦਨਾਮੇ ਉੱਤੇ ਕਿਸੇ ਵਿਅਕਤੀ ਨੂੰ ਸੌਂਪਣਾ, ਜੋ ਮੁਕੱਦਮੇ ਦੌਰਾਨ ਜਾਇਦਾਦ ਦੀ ਸੰਭਾਲ ਅਤੇ ਨਿਪਟਾਰੇ ਬਾਰੇ BNSS ਧਾਰਾ 497 ਅਧੀਨ ਹੁੰਦਾ ਹੈ.",
      hi: "Entrusting case property, such as a vehicle, to a person on a bond (supurdnama) pending trial, under BNSS s. 497 on custody and disposal of property pending trial.",
    },
    practiceTip: {
      en: "Check proof of ownership, photographs, bond conditions and any special confiscation rule under a special statute.",
      pa: "ਮਾਲਕੀ ਦਾ ਸਬੂਤ, ਫ਼ੋਟੋਆਂ, ਸਪੁਰਦਨਾਮੇ ਦੀਆਂ ਸ਼ਰਤਾਂ ਅਤੇ ਕਿਸੇ ਵਿਸ਼ੇਸ਼ ਕਾਨੂੰਨ ਅਧੀਨ ਜ਼ਬਤੀ ਦਾ ਨਿਯਮ ਜਾਂਚੋ.",
      hi: "Check proof of ownership, photographs, bond conditions and any special confiscation rule under a special statute.",
    },
  },
  {
    id: "gloss-istagasa",
    term: {
      en: "Istagasa (Private Criminal Complaint)",
      pa: "ਇਸਤਗਾਸਾ (ਨਿੱਜੀ ਫ਼ੌਜਦਾਰੀ ਸ਼ਿਕਾਇਤ)",
      hi: "Istagasa (Private Criminal Complaint)",
    },
    transliteration: "Istagasa / Istighasa",
    meaning: {
      en: "A private criminal complaint filed directly before the Magistrate, as distinct from a challan filed by police after investigation.",
      pa: "ਮੈਜਿਸਟ੍ਰੇਟ ਅੱਗੇ ਸਿੱਧੀ ਦਾਖ਼ਲ ਕੀਤੀ ਨਿੱਜੀ ਫ਼ੌਜਦਾਰੀ ਸ਼ਿਕਾਇਤ, ਜੋ ਜਾਂਚ ਤੋਂ ਬਾਅਦ ਪੁਲਿਸ ਵੱਲੋਂ ਦਾਖ਼ਲ ਚਲਾਨ ਤੋਂ ਵੱਖ ਹੈ.",
      hi: "A private criminal complaint filed directly before the Magistrate, as distinct from a challan filed by police after investigation.",
    },
    practiceTip: {
      en: "In a complaint case, check the examination of the complainant under BNSS s. 223 and the process order under BNSS s. 227.",
      pa: "ਸ਼ਿਕਾਇਤ ਵਾਲੇ ਕੇਸ ਵਿੱਚ BNSS ਧਾਰਾ 223 ਅਧੀਨ ਸ਼ਿਕਾਇਤਕਰਤਾ ਦਾ ਬਿਆਨ ਅਤੇ BNSS ਧਾਰਾ 227 ਅਧੀਨ ਪ੍ਰੋਸੈਸ ਦਾ ਹੁਕਮ ਜਾਂਚੋ.",
      hi: "In a complaint case, check the examination of the complainant under BNSS s. 223 and the process order under BNSS s. 227.",
    },
  },
  {
    id: "gloss-kalandra",
    term: {
      en: "Kalandra (Police Complaint / Report)",
      pa: "ਕਲੰਡਰਾ (ਪੁਲਿਸ ਵੱਲੋਂ ਪੇਸ਼ ਸ਼ਿਕਾਇਤ / ਰਿਪੋਰਟ)",
      hi: "Kalandra (Police Complaint / Report)",
    },
    transliteration: "Kalandra",
    meaning: {
      en: "A police complaint or report placed before a Magistrate, commonly used for preventive proceedings or minor matters rather than a challan after investigation of a cognizable offence. Exact local usage in Sangrur and Sunam: PENDING LOCAL VERIFICATION.",
      pa: "ਮੈਜਿਸਟ੍ਰੇਟ ਅੱਗੇ ਪੇਸ਼ ਕੀਤੀ ਪੁਲਿਸ ਸ਼ਿਕਾਇਤ ਜਾਂ ਰਿਪੋਰਟ, ਜੋ ਆਮ ਤੌਰ ਤੇ ਸੰਗੀਨ ਅਪਰਾਧ ਦੀ ਜਾਂਚ ਤੋਂ ਬਾਅਦ ਚਲਾਨ ਦੀ ਥਾਂ ਰੋਕਥਾਮ ਕਾਰਵਾਈਆਂ ਜਾਂ ਛੋਟੇ ਮਾਮਲਿਆਂ ਲਈ ਵਰਤੀ ਜਾਂਦੀ ਹੈ. ਸੰਗਰੂਰ ਅਤੇ ਸੁਨਾਮ ਵਿੱਚ ਸਹੀ ਸਥਾਨਕ ਵਰਤੋਂ: PENDING LOCAL VERIFICATION.",
      hi: "A police complaint or report placed before a Magistrate, commonly used for preventive proceedings or minor matters rather than a challan after investigation of a cognizable offence. Exact local usage in Sangrur and Sunam: PENDING LOCAL VERIFICATION.",
    },
    practiceTip: {
      en: "Read the heading and the provision cited in the kalandra to identify the proceeding, and do not assume it is a challan.",
      pa: "ਕਾਰਵਾਈ ਪਛਾਣਨ ਲਈ ਕਲੰਡਰੇ ਦਾ ਸਿਰਲੇਖ ਅਤੇ ਉਸ ਵਿੱਚ ਹਵਾਲਾ ਦਿੱਤੀ ਧਾਰਾ ਪੜ੍ਹੋ, ਅਤੇ ਇਸ ਨੂੰ ਚਲਾਨ ਨਾ ਮੰਨ ਲਓ.",
      hi: "Read the heading and the provision cited in the kalandra to identify the proceeding, and do not assume it is a challan.",
    },
  },
  {
    id: "gloss-parwana",
    term: {
      en: "Parwana (Warrant / Written Court Order)",
      pa: "ਪਰਵਾਨਾ (ਵਾਰੰਟ / ਅਦਾਲਤੀ ਲਿਖਤੀ ਹੁਕਮ)",
      hi: "Parwana (Warrant / Written Court Order)",
    },
    transliteration: "Parwana",
    meaning: {
      en: "A written order or warrant issued by a court or authority, such as a warrant of arrest (giraftari parwana). BNSS s. 72 deals with the form of warrant of arrest and its duration.",
      pa: "ਅਦਾਲਤ ਜਾਂ ਅਧਿਕਾਰੀ ਵੱਲੋਂ ਜਾਰੀ ਲਿਖਤੀ ਹੁਕਮ ਜਾਂ ਵਾਰੰਟ, ਜਿਵੇਂ ਗ੍ਰਿਫ਼ਤਾਰੀ ਪਰਵਾਨਾ. BNSS ਧਾਰਾ 72 ਗ੍ਰਿਫ਼ਤਾਰੀ ਵਾਰੰਟ ਦੇ ਰੂਪ ਅਤੇ ਮਿਆਦ ਬਾਰੇ ਹੈ.",
      hi: "A written order or warrant issued by a court or authority, such as a warrant of arrest (giraftari parwana). BNSS s. 72 deals with the form of warrant of arrest and its duration.",
    },
    practiceTip: {
      en: "Check the issuing court, date, person named and whether the warrant is bailable or non-bailable.",
      pa: "ਜਾਰੀ ਕਰਨ ਵਾਲੀ ਅਦਾਲਤ, ਮਿਤੀ, ਨਾਮਜ਼ਦ ਵਿਅਕਤੀ ਅਤੇ ਇਹ ਜਾਂਚੋ ਕਿ ਵਾਰੰਟ ਜ਼ਮਾਨਤੀ ਹੈ ਜਾਂ ਗ਼ੈਰ-ਜ਼ਮਾਨਤੀ.",
      hi: "Check the issuing court, date, person named and whether the warrant is bailable or non-bailable.",
    },
  },
  {
    id: "gloss-tazkira",
    term: {
      en: "Tazkira (Mention / Reference in Record)",
      pa: "ਤਜ਼ਕਿਰਾ (ਰਿਕਾਰਡ ਵਿੱਚ ਜ਼ਿਕਰ / ਹਵਾਲਾ)",
      hi: "Tazkira (Mention / Reference in Record)",
    },
    transliteration: "Tazkira",
    meaning: {
      en: "A mention or reference to a person, fact or earlier record in a police or court document. Usage differs by context: PENDING LOCAL VERIFICATION.",
      pa: "ਪੁਲਿਸ ਜਾਂ ਅਦਾਲਤੀ ਦਸਤਾਵੇਜ਼ ਵਿੱਚ ਕਿਸੇ ਵਿਅਕਤੀ, ਤੱਥ ਜਾਂ ਪਹਿਲੇ ਰਿਕਾਰਡ ਦਾ ਜ਼ਿਕਰ ਜਾਂ ਹਵਾਲਾ. ਵਰਤੋਂ ਸੰਦਰਭ ਅਨੁਸਾਰ ਵੱਖਰੀ ਹੋ ਸਕਦੀ ਹੈ: PENDING LOCAL VERIFICATION.",
      hi: "A mention or reference to a person, fact or earlier record in a police or court document. Usage differs by context: PENDING LOCAL VERIFICATION.",
    },
    practiceTip: {
      en: "Read the sentence around the word and identify which earlier record or person is referred to.",
      pa: "ਸ਼ਬਦ ਦੇ ਆਲੇ-ਦੁਆਲੇ ਦਾ ਵਾਕ ਪੜ੍ਹੋ ਅਤੇ ਪਛਾਣੋ ਕਿ ਕਿਹੜੇ ਪਹਿਲੇ ਰਿਕਾਰਡ ਜਾਂ ਵਿਅਕਤੀ ਦਾ ਹਵਾਲਾ ਦਿੱਤਾ ਗਿਆ ਹੈ.",
      hi: "Read the sentence around the word and identify which earlier record or person is referred to.",
    },
  },
  {
    id: "gloss-peshkar",
    term: {
      en: "Peshkar / Reader (Court Reader)",
      pa: "ਪੇਸ਼ਕਾਰ / ਰੀਡਰ (ਅਦਾਲਤੀ ਰੀਡਰ)",
      hi: "Peshkar / Reader (Court Reader)",
    },
    transliteration: "Peshkar",
    meaning: {
      en: "The court official who sits beside the Presiding Officer, calls cases from the cause list and records next hearing dates in the peshi register.",
      pa: "ਅਦਾਲਤੀ ਅਧਿਕਾਰੀ ਜੋ ਜੱਜ ਸਾਹਿਬ ਦੇ ਨਾਲ ਬੈਠਦਾ ਹੈ, ਕਾਰਨ-ਸੂਚੀ ਵਿੱਚੋਂ ਮੁਕੱਦਮੇ ਪੁਕਾਰਦਾ ਹੈ ਅਤੇ ਪੇਸ਼ੀ ਰਜਿਸਟਰ ਵਿੱਚ ਅਗਲੀਆਂ ਤਾਰੀਖ਼ਾਂ ਦਰਜ ਕਰਦਾ ਹੈ.",
      hi: "The court official who sits beside the Presiding Officer, calls cases from the cause list and records next hearing dates in the peshi register.",
    },
    practiceTip: {
      en: "Confirm the next date and purpose from the signed zimni order rather than from an oral remark.",
      pa: "ਅਗਲੀ ਤਾਰੀਖ਼ ਅਤੇ ਮਕਸਦ ਦੀ ਪੁਸ਼ਟੀ ਜ਼ਬਾਨੀ ਗੱਲ ਦੀ ਥਾਂ ਦਸਤਖ਼ਤਸ਼ੁਦਾ ਜ਼ਿਮਨੀ ਹੁਕਮ ਤੋਂ ਕਰੋ.",
      hi: "Confirm the next date and purpose from the signed zimni order rather than from an oral remark.",
    },
  },
  {
    id: "gloss-fard-jamatalashi",
    term: {
      en: "Fard Jamatalashi (Personal Search Memo)",
      pa: "ਫ਼ਰਦ ਜਾਮਾਤਲਾਸ਼ੀ (ਨਿੱਜੀ ਤਲਾਸ਼ੀ ਮੀਮੋ)",
      hi: "Fard Jamatalashi (Personal Search Memo)",
    },
    transliteration: "Fard Jamatalashi",
    meaning: {
      en: "The memorandum recording the personal search of a person and the articles found on them. BNSS s. 49 deals with search of an arrested person.",
      pa: "ਕਿਸੇ ਵਿਅਕਤੀ ਦੀ ਨਿੱਜੀ ਤਲਾਸ਼ੀ ਅਤੇ ਉਸ ਤੋਂ ਮਿਲੀਆਂ ਵਸਤੂਆਂ ਦਰਜ ਕਰਨ ਵਾਲੀ ਯਾਦਦਾਸ਼ਤ. BNSS ਧਾਰਾ 49 ਗ੍ਰਿਫ਼ਤਾਰ ਵਿਅਕਤੀ ਦੀ ਤਲਾਸ਼ੀ ਬਾਰੇ ਹੈ.",
      hi: "The memorandum recording the personal search of a person and the articles found on them. BNSS s. 49 deals with search of an arrested person.",
    },
    practiceTip: {
      en: "Compare the items listed with the arrest memo, malkhana entry and witness signatures.",
      pa: "ਦਰਜ ਵਸਤੂਆਂ ਦਾ ਮਿਲਾਨ ਗ੍ਰਿਫ਼ਤਾਰੀ ਮੀਮੋ, ਮਾਲਖ਼ਾਨਾ ਐਂਟਰੀ ਅਤੇ ਗਵਾਹਾਂ ਦੇ ਦਸਤਖ਼ਤਾਂ ਨਾਲ ਕਰੋ.",
      hi: "Compare the items listed with the arrest memo, malkhana entry and witness signatures.",
    },
  },
  {
    id: "gloss-giraftari-memo",
    term: {
      en: "Arrest Memo (Giraftari Memo)",
      pa: "ਗ੍ਰਿਫ਼ਤਾਰੀ ਮੀਮੋ (Arrest Memo)",
      hi: "Arrest Memo (Giraftari Memo)",
    },
    transliteration: "Giraftari Memo",
    meaning: {
      en: "The memorandum of arrest recording the date, time and place of arrest, and intimation to a relative or friend, prepared under BNSS s. 36.",
      pa: "ਗ੍ਰਿਫ਼ਤਾਰੀ ਦੀ ਮਿਤੀ, ਸਮਾਂ ਅਤੇ ਥਾਂ ਅਤੇ ਰਿਸ਼ਤੇਦਾਰ ਜਾਂ ਦੋਸਤ ਨੂੰ ਸੂਚਨਾ ਦਰਜ ਕਰਨ ਵਾਲੀ ਗ੍ਰਿਫ਼ਤਾਰੀ ਯਾਦਦਾਸ਼ਤ, ਜੋ BNSS ਧਾਰਾ 36 ਅਧੀਨ ਤਿਆਰ ਹੁੰਦੀ ਹੈ.",
      hi: "The memorandum of arrest recording the date, time and place of arrest, and intimation to a relative or friend, prepared under BNSS s. 36.",
    },
    practiceTip: {
      en: "Check grounds of arrest (BNSS s. 47), intimation (BNSS s. 48), and production before a Magistrate within twenty-four hours (BNSS s. 58).",
      pa: "ਗ੍ਰਿਫ਼ਤਾਰੀ ਦੇ ਆਧਾਰ (BNSS ਧਾਰਾ 47), ਸੂਚਨਾ (BNSS ਧਾਰਾ 48), ਅਤੇ ਚੌਵੀ ਘੰਟਿਆਂ ਅੰਦਰ ਮੈਜਿਸਟ੍ਰੇਟ ਅੱਗੇ ਪੇਸ਼ੀ (BNSS ਧਾਰਾ 58) ਜਾਂਚੋ.",
      hi: "Check grounds of arrest (BNSS s. 47), intimation (BNSS s. 48), and production before a Magistrate within twenty-four hours (BNSS s. 58).",
    },
  },
  {
    id: "gloss-zamanatnama",
    term: {
      en: "Zamanatnama (Surety Bond)",
      pa: "ਜ਼ਮਾਨਤਨਾਮਾ (ਜ਼ਾਮਨੀ ਬਾਂਡ)",
      hi: "Zamanatnama (Surety Bond)",
    },
    transliteration: "Zamanatnama",
    meaning: {
      en: "The bond executed by a surety for the appearance of the accused, governed by BNSS s. 485 on the bond of accused and sureties.",
      pa: "ਮੁਲਜ਼ਮ ਦੀ ਪੇਸ਼ੀ ਲਈ ਜ਼ਾਮਨ ਵੱਲੋਂ ਭਰਿਆ ਜਾਣ ਵਾਲਾ ਬਾਂਡ, ਜੋ ਮੁਲਜ਼ਮ ਅਤੇ ਜ਼ਾਮਨਾਂ ਦੇ ਬਾਂਡ ਬਾਰੇ BNSS ਧਾਰਾ 485 ਅਧੀਨ ਹੈ.",
      hi: "The bond executed by a surety for the appearance of the accused, governed by BNSS s. 485 on the bond of accused and sureties.",
    },
    practiceTip: {
      en: "Check surety identity, supporting documents such as fard jamabandi, and acceptance by the court before expecting release.",
      pa: "ਰਿਹਾਈ ਦੀ ਉਮੀਦ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਜ਼ਾਮਨ ਦੀ ਪਛਾਣ, ਫ਼ਰਦ ਜਮ੍ਹਾਂਬੰਦੀ ਵਰਗੇ ਸਹਾਇਕ ਦਸਤਾਵੇਜ਼ ਅਤੇ ਅਦਾਲਤ ਵੱਲੋਂ ਪ੍ਰਵਾਨਗੀ ਜਾਂਚੋ.",
      hi: "Check surety identity, supporting documents such as fard jamabandi, and acceptance by the court before expecting release.",
    },
  },
  {
    id: "gloss-muchalka",
    term: {
      en: "Muchalka (Personal Bond)",
      pa: "ਮੁਚਲਕਾ (ਨਿੱਜੀ ਬਾਂਡ)",
      hi: "Muchalka (Personal Bond)",
    },
    transliteration: "Muchalka",
    meaning: {
      en: "A bond or personal undertaking, commonly the personal bond of the accused without surety, as distinct from the surety bond.",
      pa: "ਬਾਂਡ ਜਾਂ ਨਿੱਜੀ ਵਚਨ, ਆਮ ਤੌਰ ਤੇ ਬਿਨਾਂ ਜ਼ਾਮਨ ਮੁਲਜ਼ਮ ਦਾ ਨਿੱਜੀ ਬਾਂਡ, ਜੋ ਜ਼ਾਮਨੀ ਬਾਂਡ ਤੋਂ ਵੱਖ ਹੈ.",
      hi: "A bond or personal undertaking, commonly the personal bond of the accused without surety, as distinct from the surety bond.",
    },
    practiceTip: {
      en: "Read the conditions of the bond, including appearance on each date, before the client signs.",
      pa: "ਕਲਾਇੰਟ ਦੇ ਦਸਤਖ਼ਤ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਬਾਂਡ ਦੀਆਂ ਸ਼ਰਤਾਂ, ਜਿਵੇਂ ਹਰ ਪੇਸ਼ੀ ਉੱਤੇ ਹਾਜ਼ਰ ਹੋਣਾ, ਪੜ੍ਹੋ.",
      hi: "Read the conditions of the bond, including appearance on each date, before the client signs.",
    },
  },
  {
    id: "gloss-saman",
    term: {
      en: "Saman (Summons)",
      pa: "ਸੰਮਨ (Summons)",
      hi: "Saman (Summons)",
    },
    transliteration: "Saman",
    meaning: {
      en: "A court order requiring a person to appear or produce a document. BNSS s. 63 deals with the form of summons and ss. 64 to 71 with service.",
      pa: "ਅਦਾਲਤੀ ਹੁਕਮ ਜੋ ਕਿਸੇ ਵਿਅਕਤੀ ਨੂੰ ਪੇਸ਼ ਹੋਣ ਜਾਂ ਦਸਤਾਵੇਜ਼ ਪੇਸ਼ ਕਰਨ ਲਈ ਕਹਿੰਦਾ ਹੈ. BNSS ਧਾਰਾ 63 ਸੰਮਨ ਦੇ ਰੂਪ ਬਾਰੇ ਅਤੇ ਧਾਰਾਵਾਂ 64 ਤੋਂ 71 ਤਾਮੀਲ ਬਾਰੇ ਹਨ.",
      hi: "A court order requiring a person to appear or produce a document. BNSS s. 63 deals with the form of summons and ss. 64 to 71 with service.",
    },
    practiceTip: {
      en: "Check the service report: tameel ho gayi means served, adam tameel means returned unserved.",
      pa: "ਤਾਮੀਲ ਰਿਪੋਰਟ ਜਾਂਚੋ: ਤਾਮੀਲ ਹੋ ਗਈ ਦਾ ਮਤਲਬ ਪਹੁੰਚਾ ਦਿੱਤਾ ਗਿਆ, ਅਦਮ-ਤਾਮੀਲ ਦਾ ਮਤਲਬ ਬਿਨਾਂ ਤਾਮੀਲ ਵਾਪਸ ਆਇਆ.",
      hi: "Check the service report: tameel ho gayi means served, adam tameel means returned unserved.",
    },
  },
  {
    id: "gloss-zamanati-zamanat-ghair",
    term: {
      en: "Bailable / Non-Bailable Warrant",
      pa: "ਜ਼ਮਾਨਤੀ / ਗ਼ੈਰ-ਜ਼ਮਾਨਤੀ ਵਾਰੰਟ",
      hi: "Bailable / Non-Bailable Warrant",
    },
    transliteration: "Zamanati / Gair-Zamanati Warrant",
    meaning: {
      en: "A bailable warrant permits release on furnishing a bond, while a non-bailable warrant requires the person to be brought before the court. BNSS s. 73 allows a court to direct security to be taken.",
      pa: "ਜ਼ਮਾਨਤੀ ਵਾਰੰਟ ਬਾਂਡ ਦੇਣ ਉੱਤੇ ਰਿਹਾਈ ਦੀ ਇਜਾਜ਼ਤ ਦਿੰਦਾ ਹੈ, ਜਦਕਿ ਗ਼ੈਰ-ਜ਼ਮਾਨਤੀ ਵਾਰੰਟ ਵਿੱਚ ਵਿਅਕਤੀ ਨੂੰ ਅਦਾਲਤ ਅੱਗੇ ਲਿਆਉਣਾ ਪੈਂਦਾ ਹੈ. BNSS ਧਾਰਾ 73 ਅਦਾਲਤ ਨੂੰ ਜ਼ਮਾਨਤ ਲੈਣ ਦਾ ਨਿਰਦੇਸ਼ ਦੇਣ ਦੀ ਇਜਾਜ਼ਤ ਦਿੰਦੀ ਹੈ.",
      hi: "A bailable warrant permits release on furnishing a bond, while a non-bailable warrant requires the person to be brought before the court. BNSS s. 73 allows a court to direct security to be taken.",
    },
    practiceTip: {
      en: "Read the zimni order that issued the warrant and check whether cancellation or recall was sought and allowed.",
      pa: "ਵਾਰੰਟ ਜਾਰੀ ਕਰਨ ਵਾਲਾ ਜ਼ਿਮਨੀ ਹੁਕਮ ਪੜ੍ਹੋ ਅਤੇ ਜਾਂਚੋ ਕਿ ਵਾਰੰਟ ਰੱਦ ਕਰਨ ਜਾਂ ਵਾਪਸ ਲੈਣ ਦੀ ਬੇਨਤੀ ਕੀਤੀ ਅਤੇ ਮੰਨੀ ਗਈ ਸੀ ਜਾਂ ਨਹੀਂ.",
      hi: "Read the zimni order that issued the warrant and check whether cancellation or recall was sought and allowed.",
    },
  },
  {
    id: "gloss-bayanaat-180",
    term: {
      en: "Police Statement (BNSS s. 180 / CrPC s. 161)",
      pa: "ਪੁਲਿਸ ਬਿਆਨ (BNSS ਧਾਰਾ 180 / CrPC ਧਾਰਾ 161)",
      hi: "Police Statement (BNSS s. 180 / CrPC s. 161)",
    },
    transliteration: "Police Bayaan",
    meaning: {
      en: "A statement of a witness recorded by police during investigation under BNSS s. 180; BNSS s. 181 limits its use at trial.",
      pa: "ਜਾਂਚ ਦੌਰਾਨ BNSS ਧਾਰਾ 180 ਅਧੀਨ ਪੁਲਿਸ ਵੱਲੋਂ ਦਰਜ ਕੀਤਾ ਗਵਾਹ ਦਾ ਬਿਆਨ; BNSS ਧਾਰਾ 181 ਟ੍ਰਾਇਲ ਵਿੱਚ ਇਸ ਦੀ ਵਰਤੋਂ ਸੀਮਤ ਕਰਦੀ ਹੈ.",
      hi: "A statement of a witness recorded by police during investigation under BNSS s. 180; BNSS s. 181 limits its use at trial.",
    },
    practiceTip: {
      en: "Compare it with the FIR and examination-in-chief, and confront the witness under BSA s. 148 before proving contradictions.",
      pa: "ਇਸ ਦੀ ਤੁਲਨਾ ਐਫ.ਆਈ.ਆਰ. ਅਤੇ ਮੁੱਖ ਗਵਾਹੀ ਨਾਲ ਕਰੋ, ਅਤੇ ਵਿਰੋਧਾਭਾਸ ਸਾਬਤ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ BSA ਧਾਰਾ 148 ਅਧੀਨ ਗਵਾਹ ਦਾ ਸਾਹਮਣਾ ਕਰਵਾਓ.",
      hi: "Compare it with the FIR and examination-in-chief, and confront the witness under BSA s. 148 before proving contradictions.",
    },
  },
  {
    id: "gloss-bayan-183",
    term: {
      en: "Magistrate-Recorded Statement or Confession (BNSS s. 183)",
      pa: "ਮੈਜਿਸਟ੍ਰੇਟ ਵੱਲੋਂ ਦਰਜ ਬਿਆਨ ਜਾਂ ਇਕਬਾਲ (BNSS ਧਾਰਾ 183)",
      hi: "Magistrate-Recorded Statement or Confession (BNSS s. 183)",
    },
    transliteration: "Magistrate Bayaan",
    meaning: {
      en: "A confession or statement recorded by a Magistrate under BNSS s. 183 (corresponding to CrPC s. 164), with safeguards for voluntariness.",
      pa: "BNSS ਧਾਰਾ 183 (CrPC ਧਾਰਾ 164 ਦੇ ਬਰਾਬਰ) ਅਧੀਨ ਮੈਜਿਸਟ੍ਰੇਟ ਵੱਲੋਂ ਦਰਜ ਇਕਬਾਲ ਜਾਂ ਬਿਆਨ, ਜਿਸ ਵਿੱਚ ਮਰਜ਼ੀ ਨਾਲ ਦਿੱਤੇ ਜਾਣ ਦੀਆਂ ਸੁਰੱਖਿਆਵਾਂ ਹਨ.",
      hi: "A confession or statement recorded by a Magistrate under BNSS s. 183 (corresponding to CrPC s. 164), with safeguards for voluntariness.",
    },
    practiceTip: {
      en: "Check the warnings, time given for reflection and the certificate of the Magistrate.",
      pa: "ਚਿਤਾਵਨੀਆਂ, ਸੋਚਣ ਲਈ ਦਿੱਤਾ ਸਮਾਂ ਅਤੇ ਮੈਜਿਸਟ੍ਰੇਟ ਦਾ ਸਰਟੀਫਿਕੇਟ ਜਾਂਚੋ.",
      hi: "Check the warnings, time given for reflection and the certificate of the Magistrate.",
    },
  },
  {
    id: "gloss-murasla",
    term: {
      en: "Murasla (Police Communication)",
      pa: "ਮੁਰਾਸਲਾ (ਪੁਲਿਸ ਸੰਚਾਰ / ਚਿੱਠੀ)",
      hi: "Murasla (Police Communication)",
    },
    transliteration: "Murasla",
    meaning: {
      en: "A written communication sent by police, for example to a doctor for medical examination or to another office. Exact local usage: PENDING LOCAL VERIFICATION.",
      pa: "ਪੁਲਿਸ ਵੱਲੋਂ ਭੇਜਿਆ ਲਿਖਤੀ ਸੰਚਾਰ, ਜਿਵੇਂ ਡਾਕਟਰੀ ਜਾਂਚ ਲਈ ਡਾਕਟਰ ਨੂੰ ਜਾਂ ਕਿਸੇ ਹੋਰ ਦਫ਼ਤਰ ਨੂੰ. ਸਹੀ ਸਥਾਨਕ ਵਰਤੋਂ: PENDING LOCAL VERIFICATION.",
      hi: "A written communication sent by police, for example to a doctor for medical examination or to another office. Exact local usage: PENDING LOCAL VERIFICATION.",
    },
    practiceTip: {
      en: "Note the date, sender, addressee and reference number, and match them with the record received in reply.",
      pa: "ਮਿਤੀ, ਭੇਜਣ ਵਾਲਾ, ਪ੍ਰਾਪਤਕਰਤਾ ਅਤੇ ਹਵਾਲਾ ਨੰਬਰ ਨੋਟ ਕਰੋ, ਅਤੇ ਉਨ੍ਹਾਂ ਦਾ ਮਿਲਾਨ ਜਵਾਬ ਵਿੱਚ ਮਿਲੇ ਰਿਕਾਰਡ ਨਾਲ ਕਰੋ.",
      hi: "Note the date, sender, addressee and reference number, and match them with the record received in reply.",
    },
  },
  {
    id: "gloss-naqsha-mauka-index",
    term: {
      en: "Index of Papers in Challan (Index / Fehrist)",
      pa: "ਚਲਾਨ ਵਿੱਚ ਕਾਗ਼ਜ਼ਾਂ ਦੀ ਸੂਚੀ (ਫ਼ਿਹਰਿਸਤ)",
      hi: "Index of Papers in Challan (Index / Fehrist)",
    },
    transliteration: "Fehrist",
    meaning: {
      en: "The list of documents and witnesses enclosed with the police report, used to check whether the defence has received everything relied upon.",
      pa: "ਪੁਲਿਸ ਰਿਪੋਰਟ ਨਾਲ ਨੱਥੀ ਦਸਤਾਵੇਜ਼ਾਂ ਅਤੇ ਗਵਾਹਾਂ ਦੀ ਸੂਚੀ, ਜੋ ਇਹ ਜਾਂਚਣ ਲਈ ਵਰਤੀ ਜਾਂਦੀ ਹੈ ਕਿ ਬਚਾਅ ਪੱਖ ਨੂੰ ਭਰੋਸਾ ਕੀਤੀ ਹਰ ਚੀਜ਼ ਮਿਲੀ ਹੈ ਜਾਂ ਨਹੀਂ.",
      hi: "The list of documents and witnesses enclosed with the police report, used to check whether the defence has received everything relied upon.",
    },
    practiceTip: {
      en: "Tick each listed item against the copies supplied under BNSS s. 230 and ask for missing items in writing.",
      pa: "BNSS ਧਾਰਾ 230 ਅਧੀਨ ਮਿਲੀਆਂ ਨਕਲਾਂ ਨਾਲ ਸੂਚੀ ਦੀ ਹਰ ਚੀਜ਼ ਦਾ ਮਿਲਾਨ ਕਰੋ ਅਤੇ ਗੁੰਮ ਚੀਜ਼ਾਂ ਲਿਖਤੀ ਰੂਪ ਵਿੱਚ ਮੰਗੋ.",
      hi: "Tick each listed item against the copies supplied under BNSS s. 230 and ask for missing items in writing.",
    },
  },
  {
    id: "gloss-jamabandi",
    term: {
      en: "Fard Jamabandi (Record of Rights)",
      pa: "ਫ਼ਰਦ ਜਮ੍ਹਾਂਬੰਦੀ (ਮਾਲ ਰਿਕਾਰਡ / ਹੱਕਾਂ ਦਾ ਰਿਕਾਰਡ)",
      hi: "Fard Jamabandi (Record of Rights)",
    },
    transliteration: "Fard Jamabandi",
    meaning: {
      en: "The revenue record of rights showing land ownership, commonly produced by a surety in bail matters in Punjab.",
      pa: "ਜ਼ਮੀਨ ਦੀ ਮਾਲਕੀ ਦੱਸਣ ਵਾਲਾ ਮਾਲ ਰਿਕਾਰਡ, ਜੋ ਪੰਜਾਬ ਵਿੱਚ ਜ਼ਮਾਨਤ ਦੇ ਮਾਮਲਿਆਂ ਵਿੱਚ ਜ਼ਾਮਨ ਵੱਲੋਂ ਆਮ ਤੌਰ ਤੇ ਪੇਸ਼ ਕੀਤਾ ਜਾਂਦਾ ਹੈ.",
      hi: "The revenue record of rights showing land ownership, commonly produced by a surety in bail matters in Punjab.",
    },
    practiceTip: {
      en: "Check the year of the jamabandi, the owner name and share; local surety verification practice: PENDING LOCAL VERIFICATION.",
      pa: "ਜਮ੍ਹਾਂਬੰਦੀ ਦਾ ਸਾਲ, ਮਾਲਕ ਦਾ ਨਾਂ ਅਤੇ ਹਿੱਸਾ ਜਾਂਚੋ; ਜ਼ਾਮਨ ਦੀ ਤਸਦੀਕ ਦਾ ਸਥਾਨਕ ਤਰੀਕਾ: PENDING LOCAL VERIFICATION.",
      hi: "Check the year of the jamabandi, the owner name and share; local surety verification practice: PENDING LOCAL VERIFICATION.",
    },
  },
  {
    id: "gloss-nakal-khana",
    term: {
      en: "Nakal Khana (Copying Agency)",
      pa: "ਨਕਲਖਾਨਾ (ਨਕਲ ਸ਼ਾਖਾ)",
      hi: "Nakal Khana (Copying Agency)",
    },
    transliteration: "Nakal Khana",
    meaning: {
      en: "The copying branch where litigants apply for and collect certified copies of orders, judgments and statements, as urgent or ordinary applications.",
      pa: "ਨਕਲ ਸ਼ਾਖਾ ਜਿੱਥੇ ਧਿਰਾਂ ਹੁਕਮਾਂ, ਫ਼ੈਸਲਿਆਂ ਅਤੇ ਬਿਆਨਾਂ ਦੀਆਂ ਤਸਦੀਕਸ਼ੁਦਾ ਨਕਲਾਂ ਲਈ ਅਰਜੈਂਟ ਜਾਂ ਆਮ ਅਰਜ਼ੀ ਦਿੰਦੀਆਂ ਅਤੇ ਨਕਲਾਂ ਲੈਂਦੀਆਂ ਹਨ.",
      hi: "The copying branch where litigants apply for and collect certified copies of orders, judgments and statements, as urgent or ordinary applications.",
    },
    practiceTip: {
      en: "Keep the receipt; delivery time at Sangrur and Sunam: PENDING LOCAL VERIFICATION.",
      pa: "ਰਸੀਦ ਸੰਭਾਲੋ; ਸੰਗਰੂਰ ਅਤੇ ਸੁਨਾਮ ਵਿੱਚ ਨਕਲ ਦੇਣ ਦਾ ਸਮਾਂ: PENDING LOCAL VERIFICATION.",
      hi: "Keep the receipt; delivery time at Sangrur and Sunam: PENDING LOCAL VERIFICATION.",
    },
  },
  {
    id: "gloss-peshi",
    term: {
      en: "Peshi (Hearing Date)",
      pa: "ਪੇਸ਼ੀ (ਸੁਣਵਾਈ ਦੀ ਤਾਰੀਖ਼)",
      hi: "Peshi (Hearing Date)",
    },
    transliteration: "Peshi",
    meaning: {
      en: "The date on which a case is listed before the court; litigants say ajj meri peshi hai.",
      pa: "ਉਹ ਤਾਰੀਖ਼ ਜਿਸ ਦਿਨ ਮੁਕੱਦਮਾ ਅਦਾਲਤ ਅੱਗੇ ਲੱਗਦਾ ਹੈ; ਲੋਕ ਕਹਿੰਦੇ ਹਨ ਅੱਜ ਮੇਰੀ ਪੇਸ਼ੀ ਹੈ.",
      hi: "The date on which a case is listed before the court; litigants say ajj meri peshi hai.",
    },
    practiceTip: {
      en: "Record the purpose fixed for the next peshi, such as prosecution evidence or arguments on charge.",
      pa: "ਅਗਲੀ ਪੇਸ਼ੀ ਲਈ ਤੈਅ ਮਕਸਦ ਦਰਜ ਕਰੋ, ਜਿਵੇਂ ਸਰਕਾਰੀ ਗਵਾਹੀ ਜਾਂ ਦੋਸ਼ ਉੱਤੇ ਬਹਿਸ.",
      hi: "Record the purpose fixed for the next peshi, such as prosecution evidence or arguments on charge.",
    },
  },
  {
    id: "gloss-hazri-muafi",
    term: {
      en: "Hazri Muafi (Exemption from Personal Appearance)",
      pa: "ਹਾਜ਼ਰੀ ਮੁਆਫ਼ੀ (ਨਿੱਜੀ ਹਾਜ਼ਰੀ ਤੋਂ ਛੋਟ)",
      hi: "Hazri Muafi (Exemption from Personal Appearance)",
    },
    transliteration: "Hazri Muafi",
    meaning: {
      en: "Exemption from personal attendance, which a Magistrate may grant under BNSS s. 228 (corresponding to CrPC s. 205).",
      pa: "ਨਿੱਜੀ ਹਾਜ਼ਰੀ ਤੋਂ ਛੋਟ, ਜੋ ਮੈਜਿਸਟ੍ਰੇਟ BNSS ਧਾਰਾ 228 (CrPC ਧਾਰਾ 205 ਦੇ ਬਰਾਬਰ) ਅਧੀਨ ਦੇ ਸਕਦਾ ਹੈ.",
      hi: "Exemption from personal attendance, which a Magistrate may grant under BNSS s. 228 (corresponding to CrPC s. 205).",
    },
    practiceTip: {
      en: "A filed application is not an allowed application; confirm the order before the accused stays away.",
      pa: "ਅਰਜ਼ੀ ਦਾਖ਼ਲ ਕਰਨਾ ਅਤੇ ਮਨਜ਼ੂਰ ਹੋਣਾ ਇੱਕ ਗੱਲ ਨਹੀਂ; ਮੁਲਜ਼ਮ ਦੇ ਗ਼ੈਰ-ਹਾਜ਼ਰ ਰਹਿਣ ਤੋਂ ਪਹਿਲਾਂ ਹੁਕਮ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ.",
      hi: "A filed application is not an allowed application; confirm the order before the accused stays away.",
    },
  },
];

export const FICTIONAL_CASE_DOSSIERS: FictionalCaseDossier[] = [
  {
    id: 'dossier-sangrur-cheating-01',
    syntheticCaseFile: true,
    editorialStage: 'draft',
    verificationStatus: 'unverified',
    syntheticBadge: {
      en: 'FICTIONAL TRAINING DOSSIER — NOT A REAL CASE',
      pa: 'ਕਾਲਪਨਿਕ ਅਭਿਆਸ ਕੇਸ — ਅਸਲ ਮੁਕੱਦਮਾ ਨਹੀਂ',
      hi: 'काल्पनिक प्रशिक्षण डोजियर — वास्तविक मामला नहीं',
    },
    title: {
      en: 'Sangrur Fictional Commercial Cheating & UPI Transfer Dossier',
      pa: 'ਸੰਗਰੂਰ ਕਾਲਪਨਿਕ ਧੋਖਾਧੜੀ ਅਤੇ UPI ਟਰਾਂਸਫਰ ਅਭਿਆਸ ਕੇਸ',
      hi: 'संगरूर काल्पनिक धोखाधड़ी एवं UPI ट्रांसफर अभ्यास मामला',
    },
    courtForum: {
      en: 'Court of CJM / Sessions Division, Sangrur (Synthetic Training Simulation)',
      pa: 'ਸੀ.ਜੇ.ਐਮ. / ਸੈਸ਼ਨ ਡਿਵੀਜ਼ਨ, ਸੰਗਰੂਰ (ਕਾਲਪਨਿਕ ਸਿਮੂਲੇਸ਼ਨ)',
      hi: 'सीजेएम / सेशन डिवीजन, संगरूर (काल्पनिक सिमुलेशन)',
    },
    practiceFocus: {
      en: 'FIR delay analysis, BNSS s. 180 / CrPC s. 161 improvements, recovery memo inconsistency & BSA s. 63 electronic payment records',
      pa: 'ਐਫ.ਆਈ.ਆਰ. ਦੇਰੀ, BNSS 180 ਬਿਆਨ ਸੁਧਾਰ, ਬਰਾਮਦਗੀ ਮੀਮੋ ਅਤੇ BSA 63 ਇਲੈਕਟ੍ਰਾਨਿਕ ਰਿਕਾਰਡ',
      hi: 'एफआईआर विलंब, BNSS 180 बयान सुधार, बरामदगी मेमो और BSA 63 इलेक्ट्रॉनिक रिकॉर्ड',
    },
    firSummary: {
      syntheticFirNumber: 'SYN-FIR-SGR-2026-001 (Fictional)',
      policeStation: {
        en: 'PS City Sangrur (Fictional Training Station)',
        pa: 'ਥਾਣਾ ਸਿਟੀ ਸੰਗਰੂਰ (ਕਾਲਪਨਿਕ)',
        hi: 'थाना सिटी संगरूर (काल्पनिक)',
      },
      district: {
        en: 'Sangrur, Punjab',
        pa: 'ਸੰਗਰੂਰ, ਪੰਜਾਬ',
        hi: 'संगरूर, पंजाब',
      },
      lodgingTime: '2026-08-18 19:40 IST',
      allegedOccurrenceWindow: '2026-08-14 11:00–13:00 IST (Grain Market Road, Sangrur)',
      delayHours: 102,
      informantAlias: 'Informant A (Fictional Grain Merchant)',
      informantVersion: {
        en: 'Alleges that Accused X induced him on 14 Aug 2026 at 11:30 AM to hand over ₹2.40 lakh in cash at Shop No. 14 for seed supply, without mentioning any bank/UPI transfer or any third-party eyewitness.',
        pa: 'ਦੋਸ਼ ਹੈ ਕਿ ਮੁਲਜ਼ਮ X ਨੇ 14 ਅਗਸਤ 2026 ਨੂੰ ਸਵੇਰੇ 11:30 ਵਜੇ ਦੁਕਾਨ ਨੰ. 14 ਵਿਖੇ ਬੀਜ ਸਪਲਾਈ ਲਈ ₹2.40 ਲੱਖ ਨਕਦ ਲਏ, ਪਰ ਕਿਸੇ UPI ਟਰਾਂਸਫਰ ਜਾਂ ਗਵਾਹ ਦਾ ਜ਼ਿਕਰ ਨਹੀਂ ਕੀਤਾ।',
        hi: 'आरोप है कि अभियुक्त X ने 14 अगस्त 2026 को सुबह 11:30 बजे दुकान नं. 14 पर बीज आपूर्ति हेतु ₹2.40 लाख नकद लिए, बिना किसी UPI या प्रत्यक्षदर्शी के उल्लेख के।',
      },
      sectionsInvoked: ['BNS s. 318(4) (IPC s. 420)', 'BNSS s. 173 (CrPC s. 154)'],
      statutoryRegimeNote: {
        en: 'Post-01 July 2024 occurrence — governed by BNS 2023, BNSS 2023, and BSA 2023.',
        pa: '01 ਜੁਲਾਈ 2024 ਤੋਂ ਬਾਅਦ ਦੀ ਕਾਲਪਨਿਕ ਘਟਨਾ — BNS, BNSS ਅਤੇ BSA 2023 ਲਾਗੂ।',
        hi: '01 जुलाई 2024 के बाद की काल्पनिक घटना — BNS, BNSS और BSA 2023 लागू।',
      },
    },
    chargeSheetSummary: {
      syntheticChallanNumber: 'SYN-CHALLAN-SGR-2026-014 (Fictional)',
      filingDate: '2026-10-05',
      investigatingOfficerAlias: 'SI Training Officer R. Singh (Fictional)',
      finalReportSections: ['BNS s. 318(4)', 'BNS s. 316(2) (added in Challan)'],
      timelineNotes: {
        en: 'Challan introduces a new theory of ₹1.40 lakh UPI transfer + ₹1.00 lakh cash at Bus Stand Sangrur (2.5 km away from Shop No. 14) and cites an uncertified bank screenshot printout.',
        pa: 'ਚਾਲਾਨ ਵਿੱਚ ਬੱਸ ਸਟੈਂਡ ਸੰਗਰੂਰ ਵਿਖੇ ₹1.40 ਲੱਖ UPI + ₹1.00 ਲੱਖ ਨਕਦ ਦੀ ਨਵੀਂ ਕਹਾਣੀ ਅਤੇ ਬਿਨਾਂ ਸਰਟੀਫਿਕੇਟ ਬੈਂਕ ਸਕਰੀਨਸ਼ਾਟ ਸ਼ਾਮਲ ਕੀਤਾ ਗਿਆ।',
        hi: 'चालान में बस स्टैंड संगरूर पर ₹1.40 लाख UPI + ₹1.00 लाख नकद की नई कहानी और बिना प्रमाणपत्र बैंक स्क्रीनशॉट जोड़ा गया।',
      },
      witnessList: [
        { code: 'PW-1', role: { en: 'Informant A (Complainant)', pa: 'ਸ਼ਿਕਾਇਤਕਰਤਾ A', hi: 'शिकायतकर्ता A' }, status: 'BNSS s. 180 recorded' },
        { code: 'PW-2', role: { en: 'Accountant B (Not named in FIR)', pa: 'ਮੁਨੀਮ B (FIR ਵਿੱਚ ਨਾਮ ਨਹੀਂ)', hi: 'मुनीम B (FIR में नाम नहीं)' }, status: 'BNSS s. 180 recorded 12 days later' },
        { code: 'PW-3', role: { en: 'HC Recovery Witness C', pa: 'ਹੌਲਦਾਰ ਗਵਾਹ C', hi: 'हेड कांस्टेबल गवाह C' }, status: 'Attested Recovery Memo' },
      ],
    },
    witnessStatements: [
      {
        id: 'ws-sgr-01',
        witnessCode: 'PW-2 (Accountant B)',
        provisionRef: 'BNSS s. 180 (CrPC s. 161)',
        recordedDate: '2026-08-30',
        statementExcerpt: {
          en: 'Claims he personally watched Accused X receive ₹1.00 lakh cash at Sangrur Bus Stand at 4:15 PM on 14 Aug 2026 and also watched a UPI transfer of ₹1.40 lakh.',
          pa: 'ਦਾਅਵਾ ਕਰਦਾ ਹੈ ਕਿ ਉਸ ਨੇ 14 ਅਗਸਤ 2026 ਸ਼ਾਮ 4:15 ਵਜੇ ਸੰਗਰੂਰ ਬੱਸ ਸਟੈਂਡ ਵਿਖੇ ₹1.00 ਲੱਖ ਨਕਦ ਅਤੇ ₹1.40 ਲੱਖ UPI ਟਰਾਂਸਫਰ ਹੁੰਦੇ ਦੇਖੇ।',
          hi: 'दावा करता है कि उसने 14 अगस्त 2026 शाम 4:15 बजे संगरूर बस स्टैंड पर ₹1.00 लाख नकद और ₹1.40 लाख UPI ट्रांसफर होते देखा।',
        },
        firComparisonNote: {
          en: 'Contradicts FIR on place (Bus Stand vs Shop No. 14), time (4:15 PM vs 11:30 AM), mode of payment (UPI+cash vs all cash), and presence of eyewitness.',
          pa: 'FIR ਨਾਲ ਥਾਂ, ਸਮੇਂ, ਭੁਗਤਾਨ ਦੇ ਢੰਗ ਅਤੇ ਗਵਾਹ ਦੀ ਮੌਜੂਦਗੀ ਵਿੱਚ ਸਿੱਧਾ ਵਿਰੋਧਾਭਾਸ।',
          hi: 'FIR से स्थान, समय, भुगतान के तरीके और गवाह की उपस्थिति में सीधा विरोधाभास।',
        },
      },
    ],
    recoveryAndElectronicLog: [
      {
        id: 'rec-sgr-01',
        exhibitCode: 'Ex. P-1 (Recovery Memo)',
        kind: 'recovery_memo',
        title: {
          en: 'Alleged Receipt Book Recovery from Open Office Desk',
          pa: 'ਖੁੱਲ੍ਹੇ ਦਫ਼ਤਰ ਮੇਜ਼ ਤੋਂ ਕਥਿਤ ਰਸੀਦ ਬੁੱਕ ਦੀ ਬਰਾਮਦਗੀ',
          hi: 'खुले दफ्तर की मेज से कथित रसीद बुक की बरामदगी',
        },
        recordedTimeAndPlace: '2026-08-22 14:20 IST · Grain Market, Sangrur',
        hashOrSealStatus: {
          en: 'No independent shopkeeper joined despite busy market hours; disclosure statement under BSA s. 23 lacks prior distinct discovery.',
          pa: 'ਭੀੜ ਵਾਲੇ ਬਾਜ਼ਾਰ ਦੇ ਬਾਵਜੂਦ ਕੋਈ ਸੁਤੰਤਰ ਦੁਕਾਨਦਾਰ ਗਵਾਹ ਨਹੀਂ ਜੋੜਿਆ ਗਿਆ।',
          hi: 'व्यस्त बाजार के बावजूद कोई स्वतंत्र दुकानदार गवाह नहीं जोड़ा गया।',
        },
        certificateStatus: {
          en: 'Site plan omits distance from Shop No. 14.',
          pa: 'ਮੌਕਾ ਨਕਸ਼ੇ ਵਿੱਚ ਦੁਕਾਨ ਨੰ. 14 ਤੋਂ ਦੂਰੀ ਦਰਜ ਨਹੀਂ।',
          hi: 'मौका नक्शे में दुकान नं. 14 से दूरी दर्ज नहीं।',
        },
        linkedStatutoryMappingIds: ['map-iea-25-27-bsa-23', 'map-ipc-415-420-bns-318'],
      },
      {
        id: 'rec-sgr-02',
        exhibitCode: 'Ex. P-2 (Electronic Record)',
        kind: 'electronic_record',
        title: {
          en: 'Uncertified WhatsApp & UPI Screenshot Printouts',
          pa: 'ਬਿਨਾਂ ਸਰਟੀਫਿਕੇਟ WhatsApp ਅਤੇ UPI ਸਕਰੀਨਸ਼ਾਟ ਪ੍ਰਿੰਟਆਊਟ',
          hi: 'बिना प्रमाणपत्र WhatsApp और UPI स्क्रीनशॉट प्रिंटआउट',
        },
        recordedTimeAndPlace: '2026-09-02 · Attached with Challan',
        hashOrSealStatus: {
          en: 'No SHA-256 hash value recorded; original handset never seized or examined.',
          pa: 'ਕੋਈ SHA-256 ਹੈਸ਼ ਵੈਲਯੂ ਦਰਜ ਨਹੀਂ; ਅਸਲ ਮੋਬਾਈਲ ਜ਼ਬਤ ਨਹੀਂ ਕੀਤਾ ਗਿਆ।',
          hi: 'कोई SHA-256 हैश वैल्यू दर्ज नहीं; मूल मोबाइल फोन जब्त नहीं किया गया।',
        },
        certificateStatus: {
          en: 'BSA s. 63(4) Schedule Part A/B certificate completely absent.',
          pa: 'BSA ਧਾਰਾ 63(4) ਦਾ ਸਰਟੀਫਿਕੇਟ ਪੂਰੀ ਤਰ੍ਹਾਂ ਗੈਰ-ਮੌਜੂਦ।',
          hi: 'BSA धारा 63(4) का प्रमाणपत्र पूर्णतः अनुपस्थित।',
        },
        linkedStatutoryMappingIds: ['map-iea-65b-bsa-63'],
      },
    ],
    baselineDiscrepancies: [
      {
        id: 'disc-sgr-timeline',
        category: 'timeline_delay',
        severity: 'high',
        title: {
          en: 'Unexplained 102-Hour (4+ Day) Delay in FIR Registration',
          pa: 'FIR ਦਰਜ ਕਰਨ ਵਿੱਚ 102 ਘੰਟਿਆਂ (4+ ਦਿਨਾਂ) ਦੀ ਬਿਨਾਂ ਸਪੱਸ਼ਟੀਕਰਨ ਦੇਰੀ',
          hi: 'FIR दर्ज करने में 102 घंटे (4+ दिन) का अस्पष्ट विलंब',
        },
        summary: {
          en: 'Occurrence is dated 14 Aug 2026 (11:30 AM) but FIR was lodged on 18 Aug 2026 (7:40 PM) despite PS City Sangrur being 1.8 km away, with no prior DDR/Rapat entry.',
          pa: 'ਘਟਨਾ 14 ਅਗਸਤ 2026 ਦੀ ਹੈ ਪਰ FIR 18 ਅਗਸਤ ਸ਼ਾਮ 7:40 ਵਜੇ ਦਰਜ ਹੋਈ, ਹਾਲਾਂਕਿ ਥਾਣਾ ਸਿਰਫ਼ 1.8 ਕਿ.ਮੀ. ਦੂਰ ਹੈ।',
          hi: 'घटना 14 अगस्त 2026 की है पर FIR 18 अगस्त शाम 7:40 बजे दर्ज हुई, जबकि थाना केवल 1.8 किमी दूर है।',
        },
        sourceExcerptRefs: ['FIR §Lodging Time (2026-08-18 19:40)', 'FIR §Occurrence (2026-08-14 11:00)'],
        linkedStatutoryMappingIds: ['map-crpc-154-bnss-173', 'map-ipc-415-420-bns-318'],
        crossExaminationPrompts: {
          en: [
            'Ask PW-1 why no written complaint or Rapat was submitted between 14 Aug and 18 Aug.',
            'Confront IO with DDR register to confirm zero prior intimation during the 102-hour window.',
          ],
          pa: [
            'PW-1 ਤੋਂ ਪੁੱਛੋ ਕਿ 14 ਤੋਂ 18 ਅਗਸਤ ਦਰਮਿਆਨ ਕੋਈ ਲਿਖਤੀ ਦਰਖ਼ਾਸਤ ਜਾਂ ਰਪਟ ਕਿਉਂ ਨਹੀਂ ਦਿੱਤੀ ਗਈ।',
            'ਤਫ਼ਤੀਸ਼ੀ ਅਫ਼ਸਰ ਨੂੰ ਰੋਜ਼ਨਾਮਚਾ ਰਜਿਸਟਰ ਦਿਖਾ ਕੇ 102 ਘੰਟਿਆਂ ਦੌਰਾਨ ਕੋਈ ਸੂਚਨਾ ਨਾ ਹੋਣ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ।',
          ],
          hi: [
            'PW-1 से पूछें कि 14 से 18 अगस्त के बीच कोई लिखित शिकायत या रपट क्यों नहीं दी गई।',
            'विवेचक से रोजनामचा रजिस्टर के संदर्भ में 102 घंटे की अवधि में शून्य पूर्व सूचना की पुष्टि कराएं।',
          ],
        },
      },
      {
        id: 'disc-sgr-witness',
        category: 'witness_vs_fir',
        severity: 'high',
        title: {
          en: 'Material Contradiction: FIR (All Cash at Shop, 11:30 AM) vs PW-2 BNSS s. 180 (UPI+Cash at Bus Stand, 4:15 PM)',
          pa: 'ਵੱਡਾ ਵਿਰੋਧਾਭਾਸ: FIR (ਦੁਕਾਨ ਤੇ ਨਕਦ, 11:30) ਬਨਾਮ PW-2 ਬਿਆਨ (ਬੱਸ ਸਟੈਂਡ ਤੇ UPI+ਨਕਦ, 4:15)',
          hi: 'महत्वपूर्ण विरोधाभास: FIR (दुकान पर नकद, 11:30) बनाम PW-2 बयान (बस स्टैंड पर UPI+नकद, 4:15)',
        },
        summary: {
          en: 'PW-2 was unmentioned in the FIR, examined 12 days later, and shifts the place, time, and payment mode of the core transaction.',
          pa: 'PW-2 ਦਾ FIR ਵਿੱਚ ਜ਼ਿਕਰ ਨਹੀਂ ਸੀ, ਬਿਆਨ 12 ਦਿਨ ਬਾਅਦ ਹੋਇਆ, ਅਤੇ ਥਾਂ, ਸਮਾਂ ਤੇ ਭੁਗਤਾਨ ਢੰਗ ਬਦਲ ਦਿੱਤੇ।',
          hi: 'PW-2 का FIR में उल्लेख नहीं था, बयान 12 दिन बाद हुआ, और स्थान, समय व भुगतान माध्यम बदल दिए गए।',
        },
        sourceExcerptRefs: ['FIR §Informant Version', 'Witness Statement PW-2 (BNSS s. 180)'],
        linkedStatutoryMappingIds: ['map-ipc-415-420-bns-318'],
        crossExaminationPrompts: {
          en: [
            'Confront PW-1 with the omission of PW-2 and UPI transfer in the original FIR under BSA s. 148.',
            'Ask PW-2 to reconcile the 4 hour 45 minute gap and 2.5 km location shift.',
          ],
          pa: [
            'PW-1 ਨੂੰ ਮੂਲ FIR ਵਿੱਚ PW-2 ਅਤੇ UPI ਟਰਾਂਸਫਰ ਦੇ ਗੈਰ-ਜ਼ਿਕਰ ਬਾਰੇ ਸਵਾਲ ਕਰੋ।',
            'PW-2 ਤੋਂ 4 ਘੰਟੇ 45 ਮਿੰਟ ਦੇ ਫ਼ਰਕ ਅਤੇ 2.5 ਕਿ.ਮੀ. ਥਾਂ ਦੇ ਬਦਲਾਅ ਬਾਰੇ ਸਪੱਸ਼ਟੀਕਰਨ ਲਓ।',
          ],
          hi: [
            'PW-1 को मूल FIR में PW-2 और UPI ट्रांसफर के अभाव से confronted करें।',
            'PW-2 से 4 घंटे 45 मिनट के अंतर और 2.5 किमी स्थान परिवर्तन का स्पष्टीकरण पूछें।',
          ],
        },
      },
      {
        id: 'disc-sgr-recovery',
        category: 'place_recovery',
        severity: 'medium',
        title: {
          en: 'Recovery from Accessible Market Desk Without Independent Public Witnesses',
          pa: 'ਖੁੱਲ੍ਹੇ ਬਾਜ਼ਾਰ ਦੇ ਦਫ਼ਤਰ ਤੋਂ ਸੁਤੰਤਰ ਗਵਾਹਾਂ ਬਿਨਾਂ ਬਰਾਮਦਗੀ',
          hi: 'खुले बाजार कार्यालय से स्वतंत्र गवाहों के बिना बरामदगी',
        },
        summary: {
          en: 'Ex. P-1 claims recovery from an accessible desk during market hours with only police personnel as attesting witnesses, weakening BSA s. 23 exclusivity.',
          pa: 'Ex. P-1 ਵਿੱਚ ਸਿਰਫ਼ ਪੁਲਿਸ ਮੁਲਾਜ਼ਮ ਗਵਾਹ ਹਨ ਅਤੇ ਥਾਂ ਸਾਰਿਆਂ ਦੀ ਪਹੁੰਚ ਵਿੱਚ ਸੀ, ਜੋ BSA 23 ਨੂੰ ਕਮਜ਼ੋਰ ਕਰਦਾ ਹੈ।',
          hi: 'Ex. P-1 में केवल पुलिसकर्मी गवाह हैं और स्थान सर्वसुलभ था, जिससे BSA 23 के तहत विशिष्ट ज्ञान कमजोर पड़ता है।',
        },
        sourceExcerptRefs: ['Ex. P-1 Recovery Memo (2026-08-22)'],
        linkedStatutoryMappingIds: ['map-iea-25-27-bsa-23'],
        crossExaminationPrompts: {
          en: [
            'Ask PW-3 whether neighbouring shopkeepers were requested in writing to join the recovery.',
            'Establish whether the office desk was locked or accessible to staff.',
          ],
          pa: [
            'PW-3 ਤੋਂ ਪੁੱਛੋ ਕਿ ਕੀ ਨਾਲ ਦੇ ਦੁਕਾਨਦਾਰਾਂ ਨੂੰ ਗਵਾਹ ਬਣਨ ਲਈ ਲਿਖਤੀ ਨੋਟਿਸ ਦਿੱਤਾ ਗਿਆ।',
            'ਪੁਸ਼ਟੀ ਕਰੋ ਕਿ ਦਫ਼ਤਰ ਦਾ ਮੇਜ਼ ਤਾਲੇ ਵਿੱਚ ਸੀ ਜਾਂ ਸਟਾਫ਼ ਦੀ ਪਹੁੰਚ ਵਿੱਚ।',
          ],
          hi: [
            'PW-3 से पूछें कि क्या पड़ोसी दुकानदारों को गवाह बनने हेतु लिखित अनुरोध किया गया।',
            'स्पष्ट करें कि कार्यालय की मेज ताले में थी या अन्य कर्मचारियों की पहुंच में।',
          ],
        },
      },
      {
        id: 'disc-sgr-electronic',
        category: 'electronic_chain',
        severity: 'high',
        title: {
          en: 'Missing BSA s. 63(4) Certificate & Hash Value for UPI/WhatsApp Screenshots',
          pa: 'UPI/WhatsApp ਸਕਰੀਨਸ਼ਾਟ ਲਈ BSA ਧਾਰਾ 63(4) ਸਰਟੀਫਿਕੇਟ ਅਤੇ ਹੈਸ਼ ਵੈਲਯੂ ਗੈਰ-ਮੌਜੂਦ',
          hi: 'UPI/WhatsApp स्क्रीनशॉट हेतु BSA धारा 63(4) प्रमाणपत्र एवं हैश वैल्यू अनुपस्थित',
        },
        summary: {
          en: 'Challan relies on loose printouts (Ex. P-2) without a BSA s. 63 Schedule Part A/B certificate, device seizure, or SHA-256 hash verification.',
          pa: 'ਚਾਲਾਨ ਵਿੱਚ BSA 63(4) ਸਰਟੀਫਿਕੇਟ, ਮੋਬਾਈਲ ਜ਼ਬਤੀ ਜਾਂ ਹੈਸ਼ ਵੈਲਯੂ ਤੋਂ ਬਿਨਾਂ ਪ੍ਰਿੰਟਆਊਟ ਲਾਏ ਗਏ ਹਨ।',
          hi: 'चालान में BSA 63(4) प्रमाणपत्र, उपकरण जब्ती या हैश वैल्यू के बिना प्रिंटआउट संलग्न हैं।',
        },
        sourceExcerptRefs: ['Ex. P-2 Electronic Record Log', 'Challan §Relied Documents'],
        linkedStatutoryMappingIds: ['map-iea-65b-bsa-63'],
        crossExaminationPrompts: {
          en: [
            'Object to exhibition of Ex. P-2 for non-compliance with mandatory BSA s. 63(4) certification.',
            'Ask IO who printed the screenshots and whether any hash value was generated at seizure.',
          ],
          pa: [
            'BSA 63(4) ਸਰਟੀਫਿਕੇਟ ਨਾ ਹੋਣ ਕਾਰਨ Ex. P-2 ਦੀ ਮਨਜ਼ੂਰੀ ਤੇ ਇਤਰਾਜ਼ ਦਰਜ ਕਰਵਾਓ।',
            'IO ਤੋਂ ਪੁੱਛੋ ਕਿ ਸਕਰੀਨਸ਼ਾਟ ਕਿਸ ਨੇ ਪ੍ਰਿੰਟ ਕੀਤੇ ਅਤੇ ਕੀ ਕੋਈ ਹੈਸ਼ ਵੈਲਯੂ ਬਣਾਈ ਗਈ।',
          ],
          hi: [
            'BSA 63(4) प्रमाणपत्र के अभाव में Ex. P-2 की ग्राह्यता पर आपत्ति दर्ज कराएं।',
            'विवेचक से पूछें कि स्क्रीनशॉट किसने प्रिंट किए और क्या कोई हैश वैल्यू तैयार हुई।',
          ],
        },
      },
    ],
  },
  {
    id: 'dossier-sunam-recovery-cctv-02',
    syntheticCaseFile: true,
    editorialStage: 'draft',
    verificationStatus: 'unverified',
    syntheticBadge: {
      en: 'FICTIONAL TRAINING DOSSIER — NOT A REAL CASE',
      pa: 'ਕਾਲਪਨਿਕ ਅਭਿਆਸ ਕੇਸ — ਅਸਲ ਮੁਕੱਦਮਾ ਨਹੀਂ',
      hi: 'काल्पनिक प्रशिक्षण डोजियर — वास्तविक मामला नहीं',
    },
    title: {
      en: 'Sunam Fictional Night-Check Recovery & CCTV Electronic-Record Dossier',
      pa: 'ਸੁਨਾਮ ਕਾਲਪਨਿਕ ਨਾਕਾ ਬਰਾਮਦਗੀ ਅਤੇ CCTV ਇਲੈਕਟ੍ਰਾਨਿਕ ਰਿਕਾਰਡ ਅਭਿਆਸ ਕੇਸ',
      hi: 'सुनाम काल्पनिक नाका बरामदगी एवं CCTV इलेक्ट्रॉनिक रिकॉर्ड अभ्यास मामला',
    },
    courtForum: {
      en: 'SDJM Sunam / Special Court Sangrur (Synthetic Training Simulation)',
      pa: 'SDJM ਸੁਨਾਮ / ਸਪੈਸ਼ਲ ਕੋਰਟ ਸੰਗਰੂਰ (ਕਾਲਪਨਿਕ ਸਿਮੂਲੇਸ਼ਨ)',
      hi: 'SDJM सुनाम / स्पेशल कोर्ट संगरूर (काल्पनिक सिमुलेशन)',
    },
    practiceFocus: {
      en: 'Pre-FIR recovery memo timestamp anomaly, CCTV DVR chain-of-custody & BSA s. 62–63 / IEA s. 65A–65B compliance, Site Plan contradictions',
      pa: 'FIR ਤੋਂ ਪਹਿਲਾਂ ਮੀਮੋ ਸਮੇਂ ਦੀ ਗਲਤੀ, CCTV DVR ਚੇਨ-ਆਫ-ਕਸਟਡੀ, BSA 62–63 ਅਤੇ ਮੌਕਾ ਨਕਸ਼ਾ ਵਿਰੋਧਾਭਾਸ',
      hi: 'FIR से पूर्व मेमो समय विसंगति, CCTV DVR चेन-ऑफ-कस्टडी, BSA 62–63 एवं मौका नक्शा विरोधाभास',
    },
    firSummary: {
      syntheticFirNumber: 'SYN-FIR-SNM-2026-002 (Fictional)',
      policeStation: {
        en: 'PS City Sunam (Fictional Training Station)',
        pa: 'ਥਾਣਾ ਸਿਟੀ ਸੁਨਾਮ (ਕਾਲਪਨਿਕ)',
        hi: 'थाना सिटी सुनाम (काल्पनिक)',
      },
      district: {
        en: 'Sangrur (Sunam Sub-Division), Punjab',
        pa: 'ਸੰਗਰੂਰ (ਸੁਨਾਮ ਸਬ-ਡਿਵੀਜ਼ਨ), ਪੰਜਾਬ',
        hi: 'संगरूर (सुनाम उप-मंडल), पंजाब',
      },
      lodgingTime: '2026-09-09 23:55 IST',
      allegedOccurrenceWindow: '2026-09-09 21:10 IST (Patiala Bypass Naka, Sunam)',
      delayHours: 2.75,
      informantAlias: 'ASI Patrol Informant D (Fictional)',
      informantVersion: {
        en: 'Ruqa sent at 22:45 IST claims recovery of a sealed parcel from a parked motorcycle at Patiala Bypass Naka at 21:10 IST in presence of patrolling staff.',
        pa: '22:45 ਵਜੇ ਭੇਜੇ ਰੁੱਕੇ ਅਨੁਸਾਰ ਰਾਤ 21:10 ਵਜੇ ਪਟਿਆਲਾ ਬਾਈਪਾਸ ਨਾਕੇ ਤੇ ਖੜ੍ਹੇ ਮੋਟਰਸਾਈਕਲ ਤੋਂ ਸੀਲਬੰਦ ਪਾਰਸਲ ਬਰਾਮਦ ਹੋਇਆ।',
        hi: '22:45 बजे भेजे रुक्का के अनुसार रात 21:10 बजे पटियाला बाईपास नाका पर खड़े मोटरसाइकिल से सीलबंद पार्सल बरामद हुआ।',
      },
      sectionsInvoked: ['BNSS s. 173 (CrPC s. 154)', 'Synthetic Recovery Practice Count'],
      statutoryRegimeNote: {
        en: 'Synthetic evidentiary drill focusing on BSA s. 23 (IEA ss. 25–27) and BSA ss. 62–63 (IEA ss. 65A–65B).',
        pa: 'BSA ਧਾਰਾ 23 ਅਤੇ BSA 62–63 ਦੀ ਕਾਲਪਨਿਕ ਸਬੂਤ ਅਭਿਆਸ ਡ੍ਰਿਲ।',
        hi: 'BSA धारा 23 तथा BSA 62–63 पर आधारित काल्पनिक साक्ष्य अभ्यास ड्रिल।',
      },
    },
    chargeSheetSummary: {
      syntheticChallanNumber: 'SYN-CHALLAN-SNM-2026-021 (Fictional)',
      filingDate: '2026-11-12',
      investigatingOfficerAlias: 'ASI Training IO M. Kaur (Fictional)',
      finalReportSections: ['Synthetic Recovery Practice Count', 'BNSS s. 193 Final Report'],
      timelineNotes: {
        en: 'Challan encloses a recovery memo timed 21:30 IST bearing the full FIR number (though FIR was registered at 23:55 IST) and an unsealed 16 GB CCTV pen drive from a nearby petrol pump.',
        pa: 'ਚਾਲਾਨ ਵਿੱਚ 21:30 ਵਜੇ ਦੇ ਬਰਾਮਦਗੀ ਮੀਮੋ ਤੇ ਪੂਰਾ FIR ਨੰਬਰ ਦਰਜ ਹੈ (ਜਦਕਿ FIR 23:55 ਵਜੇ ਹੋਈ) ਅਤੇ ਪੈਟਰੋਲ ਪੰਪ ਦੀ ਅਣ-ਸੀਲ CCTV ਪੈੱਨ-ਡਰਾਈਵ ਲੱਗੀ ਹੈ।',
        hi: 'चालान में 21:30 बजे के बरामदगी मेमो पर पूर्ण FIR नंबर अंकित है (जबकि FIR 23:55 पर हुई) और पेट्रोल पंप की अन-सील्ड CCTV पेन-ड्राइव संलग्न है।',
      },
      witnessList: [
        { code: 'PW-1', role: { en: 'ASI Patrol Informant D', pa: 'ਏ.ਐਸ.ਆਈ. ਗਸ਼ਤ ਸ਼ਿਕਾਇਤਕਰਤਾ D', hi: 'एएसआई गश्त शिकायतकर्ता D' }, status: 'Ruqa author' },
        { code: 'PW-2', role: { en: 'Constable E (Naka Member)', pa: 'ਕਾਂਸਟੇਬਲ E (ਨਾਕਾ ਮੈਂਬਰ)', hi: 'कांस्टेबल E (नाका सदस्य)' }, status: 'BNSS s. 180 recorded' },
        { code: 'PW-3', role: { en: 'Petrol Pump Manager F', pa: 'ਪੈਟਰੋਲ ਪੰਪ ਮੈਨੇਜਰ F', hi: 'पेट्रोल पंप मैनेजर F' }, status: 'Handed over CCTV clip' },
      ],
    },
    witnessStatements: [
      {
        id: 'ws-snm-01',
        witnessCode: 'PW-2 (Constable E)',
        provisionRef: 'BNSS s. 180 (CrPC s. 161)',
        recordedDate: '2026-09-10',
        statementExcerpt: {
          en: 'States all paperwork including the recovery memo and site plan was completed on the spot under street lights by 21:40 IST before the ruqa left for the police station.',
          pa: 'ਕਹਿੰਦਾ ਹੈ ਕਿ ਬਰਾਮਦਗੀ ਮੀਮੋ ਅਤੇ ਮੌਕਾ ਨਕਸ਼ਾ 21:40 ਵਜੇ ਤੱਕ ਮੌਕੇ ਤੇ ਹੀ ਸਟ੍ਰੀਟ ਲਾਈਟ ਹੇਠ ਤਿਆਰ ਹੋ ਗਏ ਸਨ।',
          hi: 'कहता है कि बरामदगी मेमो और मौका नक्शा 21:40 बजे तक मौके पर ही स्ट्रीट लाइट के नीचे तैयार हो गए थे।',
        },
        firComparisonNote: {
          en: 'If paperwork ended at 21:40 IST, the presence of FIR No. SYN-FIR-SNM-2026-002 (lodged at 23:55 IST) in the same ink on the top of the Recovery Memo is unexplained.',
          pa: 'ਜੇ ਕਾਗਜ਼ੀ ਕਾਰਵਾਈ 21:40 ਤੇ ਮੁੱਕ ਗਈ ਸੀ, ਤਾਂ 23:55 ਵਜੇ ਦਰਜ FIR ਨੰਬਰ ਮੀਮੋ ਉੱਤੇ ਉਸੇ ਸਿਆਹੀ ਵਿੱਚ ਕਿਵੇਂ ਆਇਆ?',
          hi: 'यदि कागजी कार्यवाही 21:40 पर पूरी हो गई, तो 23:55 बजे दर्ज FIR नंबर मेमो पर उसी स्याही में कैसे आया?',
        },
      },
      {
        id: 'ws-snm-02',
        witnessCode: 'PW-3 (Petrol Pump Manager F)',
        provisionRef: 'BNSS s. 180 (CrPC s. 161)',
        recordedDate: '2026-09-14',
        statementExcerpt: {
          en: 'Admits he copied a 6-minute clip onto a personal pen drive without generating a hash value and that the DVR clock runs 18 minutes fast.',
          pa: 'ਮੰਨਦਾ ਹੈ ਕਿ ਉਸ ਨੇ ਬਿਨਾਂ ਹੈਸ਼ ਵੈਲਯੂ ਦੇ ਨਿੱਜੀ ਪੈੱਨ-ਡਰਾਈਵ ਵਿੱਚ 6 ਮਿੰਟ ਦੀ ਕਲਿੱਪ ਕਾਪੀ ਕੀਤੀ ਅਤੇ DVR ਘੜੀ 18 ਮਿੰਟ ਅੱਗੇ ਚੱਲਦੀ ਹੈ।',
          hi: 'स्वीकार करता है कि उसने बिना हैश वैल्यू के निजी पेन-ड्राइव में 6 मिनट की क्लिप कॉपी की और DVR घड़ी 18 मिनट आगे चलती है।',
        },
        firComparisonNote: {
          en: 'Undercuts electronic authenticity and timestamp alignment with the 21:10 IST alleged naka interception.',
          pa: 'ਇਲੈਕਟ੍ਰਾਨਿਕ ਪ੍ਰਮਾਣਿਕਤਾ ਅਤੇ 21:10 ਵਜੇ ਦੇ ਨਾਕਾ ਸਮੇਂ ਨਾਲ ਮੇਲ ਨੂੰ ਕਮਜ਼ੋਰ ਕਰਦਾ ਹੈ।',
          hi: 'इलेक्ट्रॉनिक प्रामाणिकता और 21:10 बजे के नाका समय के मिलान को कमजोर करता है।',
        },
      },
    ],
    recoveryAndElectronicLog: [
      {
        id: 'rec-snm-01',
        exhibitCode: 'Ex. P-1 (Recovery Memo & Site Plan)',
        kind: 'recovery_memo',
        title: {
          en: 'Pre-FIR Recovery Memo Bearing Full FIR Number',
          pa: 'FIR ਤੋਂ ਪਹਿਲਾਂ ਦੇ ਬਰਾਮਦਗੀ ਮੀਮੋ ਤੇ ਪੂਰਾ FIR ਨੰਬਰ',
          hi: 'FIR से पूर्व बरामदगी मेमो पर पूर्ण FIR नंबर',
        },
        recordedTimeAndPlace: '2026-09-09 21:30 IST · Patiala Bypass Naka, Sunam',
        hashOrSealStatus: {
          en: 'Seal impression specimen not handed to an independent witness; Site Plan shows no street light pole despite PW-2 claiming work under street light.',
          pa: 'ਮੋਹਰ ਦਾ ਨਮੂਨਾ ਸੁਤੰਤਰ ਗਵਾਹ ਨੂੰ ਨਹੀਂ ਦਿੱਤਾ ਗਿਆ; ਮੌਕਾ ਨਕਸ਼ੇ ਵਿੱਚ ਕੋਈ ਸਟ੍ਰੀਟ ਲਾਈਟ ਨਹੀਂ।',
          hi: 'मुहर का नमूना स्वतंत्र गवाह को नहीं सौंपा गया; मौका नक्शे में कोई स्ट्रीट लाइट नहीं।',
        },
        certificateStatus: {
          en: 'Requires DDR arrival/departure cross-check.',
          pa: 'ਰੋਜ਼ਨਾਮਚਾ ਆਮਦ/ਰਵਾਨਗੀ ਨਾਲ ਮਿਲਾਨ ਲੋੜੀਂਦਾ।',
          hi: 'रोजनामचा आमद/रवानगी से मिलान आवश्यक।',
        },
        linkedStatutoryMappingIds: ['map-iea-25-27-bsa-23', 'map-crpc-154-bnss-173'],
      },
      {
        id: 'rec-snm-02',
        exhibitCode: 'Ex. P-3 (CCTV Pen Drive)',
        kind: 'electronic_record',
        title: {
          en: '16 GB Unsealed Petrol Pump CCTV Pen Drive',
          pa: '16 GB ਅਣ-ਸੀਲ ਪੈਟਰੋਲ ਪੰਪ CCTV ਪੈੱਨ-ਡਰਾਈਵ',
          hi: '16 GB अन-सील्ड पेट्रोल पंप CCTV पेन-ड्राइव',
        },
        recordedTimeAndPlace: '2026-09-14 · Collected 5 days post-incident',
        hashOrSealStatus: {
          en: 'Unsealed personal pen drive; zero SHA-256/MD5 hash recorded; DVR clock offset by +18 minutes.',
          pa: 'ਅਣ-ਸੀਲ ਨਿੱਜੀ ਪੈੱਨ-ਡਰਾਈਵ; ਕੋਈ ਹੈਸ਼ ਵੈਲਯੂ ਨਹੀਂ; DVR ਘੜੀ +18 ਮਿੰਟ ਅੱਗੇ।',
          hi: 'अन-सील्ड निजी पेन-ड्राइव; कोई हैश वैल्यू नहीं; DVR घड़ी +18 मिनट आगे।',
        },
        certificateStatus: {
          en: 'Incomplete BSA s. 63(4) certificate (Part B expert/hash section blank).',
          pa: 'ਅਧੂਰਾ BSA 63(4) ਸਰਟੀਫਿਕੇਟ (Part B ਹੈਸ਼ ਭਾਗ ਖਾਲੀ)।',
          hi: 'अधूरा BSA 63(4) प्रमाणपत्र (Part B हैश भाग रिक्त)।',
        },
        linkedStatutoryMappingIds: ['map-iea-65b-bsa-63'],
      },
    ],
    baselineDiscrepancies: [
      {
        id: 'disc-snm-timeline',
        category: 'timeline_delay',
        severity: 'high',
        title: {
          en: 'FIR Number Appearing on 21:30 IST Recovery Memo 2 Hours Before FIR Registration (23:55 IST)',
          pa: '23:55 ਵਜੇ FIR ਦਰਜ ਹੋਣ ਤੋਂ 2 ਘੰਟੇ ਪਹਿਲਾਂ 21:30 ਦੇ ਬਰਾਮਦਗੀ ਮੀਮੋ ਤੇ FIR ਨੰਬਰ',
          hi: '23:55 बजे FIR दर्ज होने से 2 घंटे पूर्व 21:30 के बरामदगी मेमो पर FIR नंबर',
        },
        summary: {
          en: 'Ex. P-1 was completed at 21:30–21:40 IST per PW-2, yet carries FIR No. SYN-FIR-SNM-2026-002 registered at 23:55 IST in identical handwriting without explanation.',
          pa: 'PW-2 ਅਨੁਸਾਰ ਮੀਮੋ 21:40 ਤੇ ਪੂਰਾ ਹੋਇਆ, ਪਰ 23:55 ਵਜੇ ਦਰਜ FIR ਨੰਬਰ ਉਸੇ ਲਿਖਾਈ ਵਿੱਚ ਦਰਜ ਹੈ।',
          hi: 'PW-2 के अनुसार मेमो 21:40 पर पूरा हुआ, फिर भी 23:55 पर दर्ज FIR नंबर उसी लिखावट में अंकित है।',
        },
        sourceExcerptRefs: ['Ex. P-1 Recovery Memo (21:30 IST)', 'FIR §Lodging Time (23:55 IST)', 'Witness Statement PW-2'],
        linkedStatutoryMappingIds: ['map-crpc-154-bnss-173'],
        crossExaminationPrompts: {
          en: [
            'Ask PW-1 and PW-2 to explain how the FIR number entered Ex. P-1 before the ruqa reached PS City Sunam.',
            'Demand production of DDR entry showing Constable departure and return with FIR copy.',
          ],
          pa: [
            'PW-1 ਅਤੇ PW-2 ਤੋਂ ਪੁੱਛੋ ਕਿ ਰੁੱਕਾ ਥਾਣੇ ਪਹੁੰਚਣ ਤੋਂ ਪਹਿਲਾਂ Ex. P-1 ਤੇ FIR ਨੰਬਰ ਕਿਵੇਂ ਲਿਖਿਆ ਗਿਆ।',
            'ਰੋਜ਼ਨਾਮਚਾ ਐਂਟਰੀ ਪੇਸ਼ ਕਰਨ ਦੀ ਮੰਗ ਕਰੋ ਜੋ ਕਾਂਸਟੇਬਲ ਦੀ ਰਵਾਨਗੀ ਅਤੇ ਵਾਪਸੀ ਦਿਖਾਉਂਦੀ ਹੈ।',
          ],
          hi: [
            'PW-1 और PW-2 से पूछें कि रुक्का थाने पहुंचने से पहले Ex. P-1 पर FIR नंबर कैसे लिखा गया।',
            'कांस्टेबल की रवानगी व वापसी दर्शाने वाली रोजनामचा प्रविष्टि पेश करने की मांग करें।',
          ],
        },
      },
      {
        id: 'disc-snm-place',
        category: 'place_recovery',
        severity: 'medium',
        title: {
          en: 'Site Plan (Mauka Naksha) Omits Street Light Claimed by PW-2 & Seal Handover Missing',
          pa: 'ਮੌਕਾ ਨਕਸ਼ੇ ਵਿੱਚ PW-2 ਵੱਲੋਂ ਦੱਸੀ ਸਟ੍ਰੀਟ ਲਾਈਟ ਗੈਰ-ਮੌਜੂਦ ਅਤੇ ਮੋਹਰ ਸੁਤੰਤਰ ਗਵਾਹ ਕੋਲ ਨਹੀਂ',
          hi: 'मौका नक्शे में PW-2 द्वारा बताई गई स्ट्रीट लाइट अनुपस्थित व मुहर स्वतंत्र गवाह को नहीं सौंपी गई',
        },
        summary: {
          en: 'PW-2 asserts memos were drafted under a street light at 21:30 IST, but the Site Plan shows no light source, and seal custody remained within police ranks.',
          pa: 'PW-2 ਸਟ੍ਰੀਟ ਲਾਈਟ ਹੇਠ ਲਿਖਾਈ ਦਾ ਦਾਅਵਾ ਕਰਦਾ ਹੈ ਪਰ ਮੌਕਾ ਨਕਸ਼ੇ ਵਿੱਚ ਕੋਈ ਲਾਈਟ ਨਹੀਂ ਅਤੇ ਮੋਹਰ ਪੁਲਿਸ ਕੋਲ ਹੀ ਰਹੀ।',
          hi: 'PW-2 स्ट्रीट लाइट के नीचे लेखन का दावा करता है पर मौका नक्शे में कोई प्रकाश स्रोत नहीं और मुहर पुलिस के पास रही।',
        },
        sourceExcerptRefs: ['Ex. P-1 Site Plan', 'Witness Statement PW-2'],
        linkedStatutoryMappingIds: ['map-iea-25-27-bsa-23'],
        crossExaminationPrompts: {
          en: [
            'Confront IO with the Site Plan to confirm absence of any street-light marker.',
            'Ask to whom the seal impression was handed after sealing the parcel and when it was returned.',
          ],
          pa: [
            'IO ਨੂੰ ਮੌਕਾ ਨਕਸ਼ਾ ਦਿਖਾ ਕੇ ਸਟ੍ਰੀਟ ਲਾਈਟ ਨਾ ਹੋਣ ਦੀ ਪੁਸ਼ਟੀ ਕਰਵਾਓ।',
            'ਪੁੱਛੋ ਕਿ ਮੋਹਰ ਕਿਸ ਨੂੰ ਸੌਂਪੀ ਗਈ ਅਤੇ ਵਾਪਸ ਕਦੋਂ ਲਈ ਗਈ।',
          ],
          hi: [
            'विवेचक को मौका नक्शा दिखाकर स्ट्रीट लाइट न होने की पुष्टि कराएं।',
            'पूछें कि पार्सल सील करने के बाद मुहर किसे सौंपी गई और कब वापस ली गई।',
          ],
        },
      },
      {
        id: 'disc-snm-witness',
        category: 'witness_vs_fir',
        severity: 'check',
        title: {
          en: 'PW-3 DVR Clock Offset (+18 Min) Conflicts with Ruqa Interception Window',
          pa: 'PW-3 ਦੀ DVR ਘੜੀ (+18 ਮਿੰਟ) ਅਤੇ ਰੁੱਕੇ ਦੇ ਸਮੇਂ ਵਿੱਚ ਅੰਤਰ',
          hi: 'PW-3 की DVR घड़ी (+18 मिनट) और रुक्का के समय में अंतर',
        },
        summary: {
          en: 'PW-3 admitted the petrol pump DVR runs 18 minutes fast without any time-sync memo, creating timestamp ambiguity against the 21:10 IST ruqa narrative.',
          pa: 'PW-3 ਨੇ ਮੰਨਿਆ ਕਿ DVR ਘੜੀ 18 ਮਿੰਟ ਅੱਗੇ ਹੈ, ਜਿਸ ਨਾਲ 21:10 ਵਜੇ ਦੇ ਰੁੱਕੇ ਨਾਲ ਸਮੇਂ ਦਾ ਅੰਤਰ ਬਣਦਾ ਹੈ।',
          hi: 'PW-3 ने स्वीकार किया कि DVR घड़ी 18 मिनट आगे है, जिससे 21:10 बजे के रुक्का से समय-असंगति उत्पन्न होती है।',
        },
        sourceExcerptRefs: ['Witness Statement PW-3 (BNSS s. 180)', 'FIR §Occurrence (21:10 IST)'],
        linkedStatutoryMappingIds: ['map-iea-65b-bsa-63'],
        crossExaminationPrompts: {
          en: [
            'Ask PW-3 whether IO prepared any contemporaneous DVR clock-offset memo on 14 Sept 2026.',
          ],
          pa: [
            'PW-3 ਤੋਂ ਪੁੱਛੋ ਕਿ ਕੀ IO ਨੇ 14 ਸਤੰਬਰ 2026 ਨੂੰ DVR ਘੜੀ ਦੇ ਫ਼ਰਕ ਬਾਰੇ ਕੋਈ ਮੀਮੋ ਤਿਆਰ ਕੀਤਾ।',
          ],
          hi: [
            'PW-3 से पूछें कि क्या विवेचक ने 14 सितंबर 2026 को DVR घड़ी अंतर का कोई मेमो बनाया।',
          ],
        },
      },
      {
        id: 'disc-snm-electronic',
        category: 'electronic_chain',
        severity: 'high',
        title: {
          en: 'Unsealed CCTV Pen Drive, Missing Hash Value & Incomplete BSA s. 63(4) Certificate',
          pa: 'ਅਣ-ਸੀਲ CCTV ਪੈੱਨ-ਡਰਾਈਵ, ਹੈਸ਼ ਵੈਲਯੂ ਗੈਰ-ਮੌਜੂਦ ਅਤੇ ਅਧੂਰਾ BSA 63(4) ਸਰਟੀਫਿਕੇਟ',
          hi: 'अन-सील्ड CCTV पेन-ड्राइव, हैश वैल्यू अनुपस्थित और अधूरा BSA 63(4) प्रमाणपत्र',
        },
        summary: {
          en: 'Ex. P-3 was copied onto a personal unsealed pen drive 5 days post-incident with Part B of the BSA s. 63(4) Schedule left blank and zero hash value recorded.',
          pa: 'Ex. P-3 ਨੂੰ 5 ਦਿਨ ਬਾਅਦ ਅਣ-ਸੀਲ ਪੈੱਨ-ਡਰਾਈਵ ਵਿੱਚ ਕਾਪੀ ਕੀਤਾ ਗਿਆ ਅਤੇ BSA 63(4) Part B ਤੇ ਹੈਸ਼ ਵੈਲਯੂ ਖਾਲੀ ਹਨ।',
          hi: 'Ex. P-3 को 5 दिन बाद अन-सील्ड पेन-ड्राइव में कॉपी किया गया तथा BSA 63(4) Part B और हैश वैल्यू रिक्त हैं।',
        },
        sourceExcerptRefs: ['Ex. P-3 Electronic Evidence Log', 'Witness Statement PW-3'],
        linkedStatutoryMappingIds: ['map-iea-65b-bsa-63'],
        crossExaminationPrompts: {
          en: [
            'Challenge admissibility under BSA s. 63(4) (and legacy IEA s. 65B jurisprudence) due to blank Part B hash certification.',
            'Establish chain-of-custody break between 09 Sept and 14 Sept and unsealed transport to malkhana.',
          ],
          pa: [
            'ਖਾਲੀ Part B ਹੈਸ਼ ਸਰਟੀਫਿਕੇਟ ਕਾਰਨ BSA 63(4) ਹੇਠ ਸਬੂਤ ਦੀ ਮਨਜ਼ੂਰੀ ਨੂੰ ਚੁਣੌਤੀ ਦਿਓ।',
            '09 ਤੋਂ 14 ਸਤੰਬਰ ਦਰਮਿਆਨ ਚੇਨ-ਆਫ-ਕਸਟਡੀ ਟੁੱਟਣ ਅਤੇ ਅਣ-ਸੀਲ ਰੱਖ-ਰਖਾਅ ਬਾਰੇ ਸਵਾਲ ਕਰੋ।',
          ],
          hi: [
            'रिक्त Part B हैश प्रमाणपत्र के कारण BSA 63(4) के अंतर्गत ग्राह्यता को चुनौती दें।',
            '09 से 14 सितंबर के बीच चेन-ऑफ-कस्टडी टूटने और अन-सील्ड परिवहन पर प्रश्न करें।',
          ],
        },
      },
    ],
  },
];

export function formatAnalysisText(field: LocalizedText, language: LanguageMode): string {
  if (language === 'pa') return field.pa;
  if (language === 'hi') return field.hi;
  if (language === 'bilingual') return `${field.en} · ${field.pa}`;
  return field.en;
}

export function getDossierById(id: string): FictionalCaseDossier | undefined {
  return FICTIONAL_CASE_DOSSIERS.find((d) => d.id === id);
}

/**
 * Enforces Correction #4 from lib/legal-verification.ts:
 * Confidential case-file notes must NEVER be persisted to unencrypted localStorage.
 */
export function assertAnalysisStorageSafety(): {
  unencryptedClientNotesAllowed: false;
  memoryOnlyEnforced: true;
  reason: string;
} {
  const verdict = canPersistToUnencryptedLocalStorage({
    recordType: 'case_file_note',
    containsConfidentialClientData: true,
    isEncrypted: false,
  });

  if (verdict.allowed) {
    throw new Error('Invariant violation: unencrypted case_file_note storage must remain blocked.');
  }

  return {
    unencryptedClientNotesAllowed: false,
    memoryOnlyEnforced: true,
    reason: verdict.reason,
  };
}

function buildCustomNoteFindings(customNote: string): DiscrepancyFinding[] {
  const trimmed = customNote.trim();
  if (!trimmed) return [];

  const lower = trimmed.toLowerCase();
  const findings: DiscrepancyFinding[] = [];

  if (/(cctv|hash|65b|63|bsa|dvr|electronic|whatsapp|upi|pen drive)/i.test(lower)) {
    findings.push({
      id: 'custom-electronic-check',
      category: 'electronic_chain',
      severity: 'high',
      title: {
        en: 'Custom Observation — Electronic Evidence & BSA s. 63 / IEA s. 65B Check',
        pa: 'ਕਸਟਮ ਨੋਟ — ਇਲੈਕਟ੍ਰਾਨਿਕ ਸਬੂਤ ਅਤੇ BSA 63 / IEA 65B ਜਾਂਚ',
        hi: 'कस्टम नोट — इलेक्ट्रॉनिक साक्ष्य एवं BSA 63 / IEA 65B जांच',
      },
      summary: {
        en: `Memory-only practice note flagged for electronic chain-of-custody verification: "${trimmed.slice(0, 180)}"`,
        pa: `ਮੈਮੋਰੀ-ਓਨਲੀ ਅਭਿਆਸ ਨੋਟ ਇਲੈਕਟ੍ਰਾਨਿਕ ਚੇਨ-ਆਫ-ਕਸਟਡੀ ਜਾਂਚ ਲਈ ਚਿੰਨ੍ਹਿਤ: "${trimmed.slice(0, 180)}"`,
        hi: `मेमोरी-ओनली अभ्यास नोट इलेक्ट्रॉनिक चेन-ऑफ-कस्टडी जांच हेतु चिह्नित: "${trimmed.slice(0, 180)}"`,
      },
      sourceExcerptRefs: ['Advocate Custom Practice Note (Memory-Only Session)'],
      linkedStatutoryMappingIds: ['map-iea-65b-bsa-63'],
      crossExaminationPrompts: {
        en: ['Verify BSA s. 63(4) Schedule Part A/B certificate, hash algorithm, and original device custody.'],
        pa: ['BSA 63(4) ਸ਼ਡਿਊਲ Part A/B ਸਰਟੀਫਿਕੇਟ, ਹੈਸ਼ ਵੈਲਯੂ ਅਤੇ ਅਸਲ ਡਿਵਾਈਸ ਕਸਟਡੀ ਦੀ ਜਾਂਚ ਕਰੋ।'],
        hi: ['BSA 63(4) अनुसूची Part A/B प्रमाणपत्र, हैश वैल्यू और मूल उपकरण कस्टडी की जांच करें।'],
      },
      isCustomNoteFinding: true,
    });
  }

  if (/(delay|hour|late|time|fir|rapat|ddr)/i.test(lower)) {
    findings.push({
      id: 'custom-timeline-check',
      category: 'timeline_delay',
      severity: 'medium',
      title: {
        en: 'Custom Observation — FIR / Rapat Timeline & Delay Verification',
        pa: 'ਕਸਟਮ ਨੋਟ — FIR / ਰਪਟ ਸਮਾਂ-ਰੇਖਾ ਅਤੇ ਦੇਰੀ ਜਾਂਚ',
        hi: 'कस्टम नोट — FIR / रपट समय-रेखा एवं विलंब जांच',
      },
      summary: {
        en: `Memory-only practice note flagged for timeline & DDR/Rapat cross-verification: "${trimmed.slice(0, 180)}"`,
        pa: `ਮੈਮੋਰੀ-ਓਨਲੀ ਅਭਿਆਸ ਨੋਟ ਸਮਾਂ-ਰੇਖਾ ਅਤੇ ਰੋਜ਼ਨਾਮਚਾ ਜਾਂਚ ਲਈ ਚਿੰਨ੍ਹਿਤ: "${trimmed.slice(0, 180)}"`,
        hi: `मेमोरी-ओनली अभ्यास नोट समय-रेखा और रोजनामचा जांच हेतु चिह्नित: "${trimmed.slice(0, 180)}"`,
      },
      sourceExcerptRefs: ['Advocate Custom Practice Note (Memory-Only Session)'],
      linkedStatutoryMappingIds: ['map-crpc-154-bnss-173'],
      crossExaminationPrompts: {
        en: ['Cross-check DDR/Rapat timestamps and special report dispatch under BNSS s. 176.'],
        pa: ['ਰੋਜ਼ਨਾਮਚਾ ਸਮੇਂ ਅਤੇ ਸਪੈਸ਼ਲ ਰਿਪੋਰਟ ਭੇਜਣ ਦੇ ਸਮੇਂ ਦੀ ਜਾਂਚ ਕਰੋ।'],
        hi: ['रोजनामचा समय और स्पेशल रिपोर्ट प्रेषण समय का मिलान करें।'],
      },
      isCustomNoteFinding: true,
    });
  }

  if (/(recovery|memo|site plan|mauka|seal|witness|161|180|contradict)/i.test(lower)) {
    const isWitness = /(witness|161|180|contradict)/i.test(lower);
    findings.push({
      id: isWitness ? 'custom-witness-check' : 'custom-recovery-check',
      category: isWitness ? 'witness_vs_fir' : 'place_recovery',
      severity: 'medium',
      title: {
        en: isWitness
          ? 'Custom Observation — Witness Statement vs FIR Contradiction Check'
          : 'Custom Observation — Place / Recovery Memo & Site Plan Check',
        pa: isWitness
          ? 'ਕਸਟਮ ਨੋਟ — ਗਵਾਹ ਬਿਆਨ ਬਨਾਮ FIR ਵਿਰੋਧਾਭਾਸ ਜਾਂਚ'
          : 'ਕਸਟਮ ਨੋਟ — ਮੌਕਾ / ਬਰਾਮਦਗੀ ਮੀਮੋ ਅਤੇ ਮੌਕਾ ਨਕਸ਼ਾ ਜਾਂਚ',
        hi: isWitness
          ? 'कस्टम नोट — गवाह बयान बनाम FIR विरोधाभास जांच'
          : 'कस्टम नोट — स्थान / बरामदगी मेमो एवं मौका नक्शा जांच',
      },
      summary: {
        en: `Memory-only practice note queued for cross-examination comparison: "${trimmed.slice(0, 180)}"`,
        pa: `ਮੈਮੋਰੀ-ਓਨਲੀ ਅਭਿਆਸ ਨੋਟ ਜਿਰ੍ਹਾ ਤੁਲਨਾ ਲਈ ਚਿੰਨ੍ਹਿਤ: "${trimmed.slice(0, 180)}"`,
        hi: `मेमोरी-ओनली अभ्यास नोट जिरह तुलना हेतु चिह्नित: "${trimmed.slice(0, 180)}"`,
      },
      sourceExcerptRefs: ['Advocate Custom Practice Note (Memory-Only Session)'],
      linkedStatutoryMappingIds: ['map-iea-25-27-bsa-23'],
      crossExaminationPrompts: {
        en: ['Put exact prior statement / recovery memo omission to witness in cross-examination.'],
        pa: ['ਜਿਰ੍ਹਾ ਦੌਰਾਨ ਗਵਾਹ ਨੂੰ ਪਿਛਲੇ ਬਿਆਨ ਜਾਂ ਬਰਾਮਦਗੀ ਮੀਮੋ ਦੀ ਖਾਮੀ ਬਾਰੇ ਸਿੱਧਾ ਸਵਾਲ ਕਰੋ।'],
        hi: ['जिरह के दौरान गवाह को पूर्व बयान या बरामदगी मेमो की विसंगति से सीधे confront करें।'],
      },
      isCustomNoteFinding: true,
    });
  }

  if (findings.length === 0) {
    findings.push({
      id: 'custom-general-check',
      category: 'witness_vs_fir',
      severity: 'check',
      title: {
        en: 'Custom Practice Note — Manual Advocate Verification Required',
        pa: 'ਕਸਟਮ ਅਭਿਆਸ ਨੋਟ — ਵਕੀਲ ਵੱਲੋਂ ਸੁਤੰਤਰ ਜਾਂਚ ਲੋੜੀਂਦੀ',
        hi: 'कस्टम अभ्यास नोट — अधिवक्ता द्वारा स्वतंत्र सत्यापन आवश्यक',
      },
      summary: {
        en: `Memory-only observation recorded for session review: "${trimmed.slice(0, 180)}"`,
        pa: `ਸੈਸ਼ਨ ਸਮੀਖਿਆ ਲਈ ਮੈਮੋਰੀ-ਓਨਲੀ ਨੋਟ: "${trimmed.slice(0, 180)}"`,
        hi: `सत्र समीक्षा हेतु मेमोरी-ओनली टिप्पणी: "${trimmed.slice(0, 180)}"`,
      },
      sourceExcerptRefs: ['Advocate Custom Practice Note (Memory-Only Session)'],
      linkedStatutoryMappingIds: ['map-crpc-154-bnss-173'],
      crossExaminationPrompts: {
        en: ['Cross-verify this observation against certified court copies before relying on it.'],
        pa: ['ਇਸ ਨੋਟ ਦੀ ਵਰਤੋਂ ਤੋਂ ਪਹਿਲਾਂ ਪ੍ਰਮਾਣਿਤ ਅਦਾਲਤੀ ਕਾਪੀਆਂ ਨਾਲ ਪੁਸ਼ਟੀ ਕਰੋ।'],
        hi: ['इस टिप्पणी पर निर्भर होने से पहले प्रमाणित न्यायालय प्रतियों से पुष्टि करें।'],
      },
      isCustomNoteFinding: true,
    });
  }

  return findings;
}

export function analyzeCaseContradictions(
  dossier: FictionalCaseDossier,
  options: ContradictionAnalysisOptions = {}
): ContradictionAnalysisResult {
  const storagePolicy = assertAnalysisStorageSafety();
  const customNoteFindings = options.customNote ? buildCustomNoteFindings(options.customNote) : [];
  const allFindings = [...dossier.baselineDiscrepancies, ...customNoteFindings];

  const categoryCounts: Record<ContradictionCategory, number> = {
    timeline_delay: 0,
    place_recovery: 0,
    witness_vs_fir: 0,
    electronic_chain: 0,
  };
  const severityCounts: Record<ContradictionSeverity, number> = {
    high: 0,
    medium: 0,
    check: 0,
  };

  for (const finding of allFindings) {
    categoryCounts[finding.category] += 1;
    severityCounts[finding.severity] += 1;
  }

  const filtered = allFindings.filter((f) => {
    if (options.category && options.category !== 'all' && f.category !== options.category) {
      return false;
    }
    if (options.severity && options.severity !== 'all' && f.severity !== options.severity) {
      return false;
    }
    return true;
  });

  const mappingIdSet = new Set<string>();
  for (const finding of allFindings) {
    for (const id of finding.linkedStatutoryMappingIds) {
      mappingIdSet.add(id);
    }
  }
  const linkedMappings = STATUTORY_MAPPINGS.filter((m) => mappingIdSet.has(m.id));

  return {
    dossierId: dossier.id,
    syntheticCaseFile: true,
    editorialStage: dossier.editorialStage,
    totalFindingsBeforeFilter: allFindings.length,
    contradictions: filtered,
    customNoteFindings,
    categoryCounts,
    severityCounts,
    linkedMappings,
    storagePolicy,
  };
}

/**
 * Enforces Correction #6 from lib/legal-verification.ts:
 * ALWAYS marks exported contradiction summaries/checklists as filingReady: false.
 */
export function buildContradictionBriefExport(
  dossier: FictionalCaseDossier,
  analysis: ContradictionAnalysisResult,
  language: LanguageMode = 'en'
): ContradictionBriefExport {
  const readiness = evaluateBriefExportReadiness(
    analysis.contradictions.map((c) => ({
      id: c.id,
      title: formatAnalysisText(c.title, language),
      editorialStage: dossier.editorialStage,
    }))
  );

  const lines: string[] = [
    '============================================================',
    readiness.disclaimer,
    '============================================================',
    `Dossier: ${formatAnalysisText(dossier.title, language)}`,
    `Badge: ${formatAnalysisText(dossier.syntheticBadge, language)}`,
    `Court Forum: ${formatAnalysisText(dossier.courtForum, language)}`,
    `Synthetic FIR: ${dossier.firSummary.syntheticFirNumber} | Challan: ${dossier.chargeSheetSummary.syntheticChallanNumber}`,
    `Filing Ready: ${String(readiness.filingReady)} (Advocate Verification Mandatory)`,
    '',
    '--- CONTRADICTION & EVIDENCE GAP CHECKLIST ---',
    ...analysis.contradictions.map(
      (c, idx) =>
        `${idx + 1}. [${c.severity.toUpperCase()} · ${formatAnalysisText(CATEGORY_LABELS[c.category], language)}] ${formatAnalysisText(c.title, language)}
   Summary: ${formatAnalysisText(c.summary, language)}
   Refs: ${c.sourceExcerptRefs.join(' | ')}`
    ),
    '',
    '--- MANDATORY ADVOCATE VERIFICATION CHECKLIST ---',
    ...readiness.mandatoryChecklist.map((step, idx) => `[ ] ${idx + 1}. ${step}`),
  ];

  return {
    dossierId: dossier.id,
    dossierTitle: formatAnalysisText(dossier.title, language),
    generatedAt: new Date().toISOString(),
    readiness,
    summaryText: lines.join('\n'),
  };
}
