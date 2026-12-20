import {
  OFFICIAL_LEGAL_DOMAINS,
  type EditorialStage,
  type FourPartVerificationRecord,
  type PrecedentTreatmentStatus,
  type StatutoryCorrespondenceCategory,
} from '@/lib/legal-verification';
import { detectConfidentialOrPiiContent } from '@/lib/storage-privacy-guard';

/**
 * Phase 12 — Custody, Bail & Court Offices (Subject Phase)
 *
 * Bilingual (EN / Punjabi Gurmukhi / Hindi Devanagari) custody & bail file journey for Punjab
 * District Court criminal practice (SDJM Sunam / Sessions Judge Sangrur / Punjab & Haryana High
 * Court) plus a court-office directory (Ahlmad, Nazir, Malkhana, Copying Agency, Surety & Bail
 * Bond desk).
 *
 * Mandatory Legal, Security & Ethics Locks:
 * - Synthetic fictional file only; no real client data.
 * - Never classify any provision/precedent as 'good_law'; require 4-part verification.
 * - Distinguish equivalent, partial_correspondence, newly_introduced, and repealed.
 * - Study briefs are never filing-ready (filingReady: false) + advocate-verification disclaimer.
 * - No confidential client notes in unencrypted localStorage (UI state is memory-only).
 * - Locality counter details stay "pending local verification" (never fabricated).
 * - Payments, live subscriptions, external paid AI, and real client data remain hard-disabled.
 */

export const PHASE12_POLICY_LOCKS = {
  filingReady: false as const,
  requiresAdvocateVerification: true as const,
  goodLawAllowed: false as const,
  officialDomainUrlAloneVerifies: false as const,
  paymentsEnabled: false as const,
  externalPaidAiEnabled: false as const,
  realClientDataProcessingEnabled: false as const,
  unencryptedClientLocalStorageAllowed: false as const,
  notLegalAdvice: true as const,
  advocateVerificationBanner:
    'EDUCATIONAL STUDY BRIEF ONLY — NOT FILING-READY (filingReady: false). Verify every BNSS/CrPC custody, remand and bail provision, custody day count, and local Sangrur/Sunam/P&H HC court-office practice against official bare acts, jail custody certificates and court orders; mandatory advocate verification before any filing.',
} as const;

export type Phase12Locality = 'sangrur' | 'sunam' | 'phhc';

export interface Phase12OfficialSourceLocator {
  actTitle: string;
  sectionLocator: string;
  officialSourceUrl: string;
  officialDomain: (typeof OFFICIAL_LEGAL_DOMAINS)[number];
  fourPartStatus: 'pending_sole_owner_4_part_verification';
  note: string;
}

export interface Phase12SyntheticExcerpt {
  syntheticMarker: string;
  policeStation: string;
  courtForum: string;
  documentTitleEn: string;
  documentTitlePa: string;
  documentTitleHi: string;
  excerptEn: string;
  excerptPa: string;
  excerptHi: string;
}

export interface CustodyBailJourneyStage {
  id: string;
  stageNumber: number;
  titleEn: string;
  titlePa: string;
  titleHi: string;
  bnssProvision: string;
  crpcProvision: string;
  correspondenceCategory: StatutoryCorrespondenceCategory;
  correspondenceNoteEn: string;
  summaryEn: string;
  summaryPa: string;
  summaryHi: string;
  practicalRecordEn: string;
  practicalRecordPa: string;
  practicalRecordHi: string;
  checklistEn: string[];
  checklistPa: string[];
  checklistHi: string[];
  syntheticFileExcerpt: Phase12SyntheticExcerpt;
  officialSourceLocator: Phase12OfficialSourceLocator;
  editorialStage: EditorialStage;
  precedentTreatmentStatus: PrecedentTreatmentStatus;
  filingReady: false;
}

export interface Phase12CourtOffice {
  id: string;
  nameEn: string;
  namePa: string;
  nameHi: string;
  localities: Phase12Locality[];
  roleEn: string;
  rolePa: string;
  roleHi: string;
  bailWorkflowTouchpointsEn: string[];
  documentsHandledEn: string[];
  advocateTipEn: string;
  localityCounterDetailsVerified: false;
  localityNote: string;
  filingReady: false;
}

export interface Phase12StatutoryCrosswalkRow {
  id: string;
  topic: string;
  bnssOrBnsProvision: string;
  crpcOrIpcProvision: string;
  correspondenceCategory: StatutoryCorrespondenceCategory;
  practicalDifferenceEn: string;
  practicalDifferencePa: string;
  practicalDifferenceHi: string;
}

export interface Phase12AssessmentOption {
  id: 'a' | 'b' | 'c' | 'd';
  labelEn: string;
  labelPa: string;
  labelHi: string;
}

export interface Phase12AssessmentQuestion {
  id: string;
  stageId: string;
  promptEn: string;
  promptPa: string;
  promptHi: string;
  options: Phase12AssessmentOption[];
  correctOptionId: 'a' | 'b' | 'c' | 'd';
  rationaleEn: string;
  rationalePa: string;
  rationaleHi: string;
  statutoryRef: string;
}

export const CUSTODY_BAIL_JOURNEY_STAGES: readonly CustodyBailJourneyStage[] = [
  {
    id: "p12-stage-1-arrest-production",
    stageNumber: 1,
    titleEn: "Arrest Safeguards, Written Grounds of Arrest & 24-Hour Production",
    titlePa: "ਗ੍ਰਿਫ਼ਤਾਰੀ ਸੁਰੱਖਿਆ ਉਪਾਅ, ਲਿਖਤੀ ਗ੍ਰਿਫ਼ਤਾਰੀ ਦੇ ਆਧਾਰ ਅਤੇ 24 ਘੰਟਿਆਂ ਵਿੱਚ ਪੇਸ਼ੀ",
    titleHi: "गिरफ्तारी सुरक्षा उपाय, लिखित गिरफ्तारी के आधार एवं 24 घंटे में पेशी",
    bnssProvision: "BNSS 2023 ss. 35(3), 47, 48 & 58",
    crpcProvision: "CrPC 1973 ss. 41A, 50, 50A & 57",
    correspondenceCategory: "partial_correspondence",
    correspondenceNoteEn: "Retains notice of appearance and 24-hour production rule, while codifying written communication of grounds of arrest and intimation to a nominated person.",
    summaryEn: "Check the notice of appearance for offences punishable up to 7 years, the arrest memo, written grounds of arrest, intimation to family or nominated person, and production before the nearest Magistrate within 24 hours excluding journey time.",
    summaryPa: "7 ਸਾਲ ਤੱਕ ਸਜ਼ਾ ਵਾਲੇ ਅਪਰਾਧਾਂ ਲਈ ਹਾਜ਼ਰੀ ਨੋਟਿਸ, ਗ੍ਰਿਫ਼ਤਾਰੀ ਮੈਮੋ, ਲਿਖਤੀ ਗ੍ਰਿਫ਼ਤਾਰੀ ਆਧਾਰ, ਪਰਿਵਾਰ ਜਾਂ ਨਾਮਜ਼ਦ ਵਿਅਕਤੀ ਨੂੰ ਸੂਚਨਾ ਅਤੇ ਸਫ਼ਰ ਦੇ ਸਮੇਂ ਨੂੰ ਛੱਡ ਕੇ 24 ਘੰਟਿਆਂ ਵਿੱਚ ਨਜ਼ਦੀਕੀ ਮੈਜਿਸਟ੍ਰੇਟ ਅੱਗੇ ਪੇਸ਼ੀ ਦੀ ਜਾਂਚ ਕਰੋ।",
    summaryHi: "7 वर्ष तक सजा वाले अपराधों के लिए उपस्थिति नोटिस, गिरफ्तारी मेमो, लिखित गिरफ्तारी आधार, परिवार या नामित व्यक्ति को सूचना और यात्रा समय छोड़कर 24 घंटे में निकटतम मजिस्ट्रेट के समक्ष पेशी की जांच करें।",
    practicalRecordEn: "Notice u/s 35(3) BNSS, Arrest Memo (Fard Giraftari), Written Grounds of Arrest, Family/Nominated Person Intimation, Arrest Medical Examination Record.",
    practicalRecordPa: "ਧਾਰਾ 35(3) BNSS ਨੋਟਿਸ, ਫ਼ਰਦ ਗ੍ਰਿਫ਼ਤਾਰੀ, ਲਿਖਤੀ ਗ੍ਰਿਫ਼ਤਾਰੀ ਆਧਾਰ, ਪਰਿਵਾਰ/ਨਾਮਜ਼ਦ ਵਿਅਕਤੀ ਨੂੰ ਸੂਚਨਾ ਅਤੇ ਗ੍ਰਿਫ਼ਤਾਰੀ ਵੇਲੇ ਡਾਕਟਰੀ ਜਾਂਚ ਰਿਕਾਰਡ।",
    practicalRecordHi: "धारा 35(3) BNSS नोटिस, गिरफ्तारी मेमो, लिखित गिरफ्तारी आधार, परिवार/नामित व्यक्ति को सूचना एवं गिरफ्तारी के समय चिकित्सकीय जांच रिकॉर्ड।",
    checklistEn: [
      "Compare actual time of apprehension in DDR Rawangi/Amad with arrest memo time.",
      "Verify written grounds of arrest were supplied to the accused.",
      "Check intimation to relative, friend or nominated person u/s 48 BNSS.",
      "Confirm production before Magistrate within 24 hours excluding journey time (BNSS s. 58).",
    ],
    checklistPa: [
      "ਡੀ.ਡੀ.ਆਰ. ਰਵਾਨਗੀ/ਆਮਦ ਵਿੱਚ ਅਸਲ ਫੜਨ ਦਾ ਸਮਾਂ ਗ੍ਰਿਫ਼ਤਾਰੀ ਮੈਮੋ ਦੇ ਸਮੇਂ ਨਾਲ ਮਿਲਾਓ।",
      "ਜਾਂਚੋ ਕਿ ਲਿਖਤੀ ਗ੍ਰਿਫ਼ਤਾਰੀ ਆਧਾਰ ਦੋਸ਼ੀ ਨੂੰ ਦਿੱਤੇ ਗਏ।",
      "ਧਾਰਾ 48 BNSS ਅਧੀਨ ਰਿਸ਼ਤੇਦਾਰ, ਦੋਸਤ ਜਾਂ ਨਾਮਜ਼ਦ ਵਿਅਕਤੀ ਨੂੰ ਸੂਚਨਾ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ।",
      "ਸਫ਼ਰ ਦਾ ਸਮਾਂ ਛੱਡ ਕੇ 24 ਘੰਟਿਆਂ ਵਿੱਚ ਮੈਜਿਸਟ੍ਰੇਟ ਅੱਗੇ ਪੇਸ਼ੀ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ (BNSS ਧਾਰਾ 58)।",
    ],
    checklistHi: [
      "डीडीआर रवानगी/आमद में वास्तविक पकड़ने का समय गिरफ्तारी मेमो के समय से मिलाएं।",
      "जांचें कि लिखित गिरफ्तारी आधार अभियुक्त को दिए गए।",
      "धारा 48 BNSS के तहत रिश्तेदार, मित्र या नामित व्यक्ति को सूचना की पुष्टि करें।",
      "यात्रा समय छोड़कर 24 घंटे में मजिस्ट्रेट के समक्ष पेशी की पुष्टि करें (BNSS धारा 58)।",
    ],
    syntheticFileExcerpt: {
      syntheticMarker: 'FICTIONAL CASE FILE · SYNTH-P12-2026-027 (EDUCATIONAL ONLY)',
      policeStation: 'PS Sunam City, District Sangrur (Synthetic Training Record)',
      courtForum: 'SDJM Sunam / Sessions Judge Sangrur / Punjab & Haryana High Court',
      documentTitleEn: "Synthetic Custody & Bail File Note — Stage 01",
      documentTitlePa: "ਕਾਲਪਨਿਕ ਹਿਰਾਸਤ ਅਤੇ ਜ਼ਮਾਨਤ ਫ਼ਾਈਲ ਨੋਟ — ਪੜਾਅ 01",
      documentTitleHi: "काल्पनिक हिरासत एवं जमानत फाइल नोट — चरण 01",
      excerptEn: "[FICTIONAL] Accused B. Kaur was served a notice u/s 35(3) BNSS on 28.09.2026 and produced before SDJM Sunam on 01.10.2026 at 11:20 hrs; written grounds of arrest attached to remand papers.",
      excerptPa: "[ਕਾਲਪਨਿਕ] ਸਿਖਲਾਈ ਰਿਕਾਰਡ: ਗ੍ਰਿਫ਼ਤਾਰੀ ਸੁਰੱਖਿਆ ਉਪਾਅ, ਲਿਖਤੀ ਗ੍ਰਿਫ਼ਤਾਰੀ ਦੇ ਆਧਾਰ ਅਤੇ 24 ਘੰਟਿਆਂ ਵਿੱਚ ਪੇਸ਼ੀ. ਅਸਲ ਧਿਰਾਂ ਜਾਂ ਮੁਕੱਦਮਿਆਂ ਨਾਲ ਕੋਈ ਸੰਬੰਧ ਨਹੀਂ।",
      excerptHi: "[काल्पनिक] प्रशिक्षण रिकॉर्ड: गिरफ्तारी सुरक्षा उपाय, लिखित गिरफ्तारी के आधार एवं 24 घंटे में पेशी. वास्तविक पक्षों या मामलों से कोई संबंध नहीं।",
    },
    officialSourceLocator: {
      actTitle: 'Bharatiya Nagarik Suraksha Sanhita, 2023 (Act No. 46 of 2023)',
      sectionLocator: "BNSS 2023 ss. 35(3), 47, 48 & 58",
      officialSourceUrl: 'https://www.indiacode.nic.in/handle/123456789/20099',
      officialDomain: 'indiacode.nic.in',
      fourPartStatus: 'pending_sole_owner_4_part_verification',
      note: 'Official URL is a locator only; Sole-Owner 4-part verification is required before live legal reliance.',
    },
    editorialStage: 'draft',
    precedentTreatmentStatus: 'unverified',
    filingReady: false,
  },
  {
    id: "p12-stage-2-remand-custody",
    stageNumber: 2,
    titleEn: "First Production, Police Custody vs Judicial Custody Remand",
    titlePa: "ਪਹਿਲੀ ਪੇਸ਼ੀ, ਪੁਲਿਸ ਹਿਰਾਸਤ ਬਨਾਮ ਨਿਆਂਇਕ ਹਿਰਾਸਤ ਰਿਮਾਂਡ",
    titleHi: "प्रथम पेशी, पुलिस हिरासत बनाम न्यायिक हिरासत रिमांड",
    bnssProvision: "BNSS 2023 s. 187(1)–(2)",
    crpcProvision: "CrPC 1973 s. 167(1)–(2)",
    correspondenceCategory: "partial_correspondence",
    correspondenceNoteEn: "Preserves the 15-day aggregate police custody cap but allows it in whole or in parts during the first 40 days (60-day cases) or 60 days (90-day cases) instead of only the first 15 days.",
    summaryEn: "Inspect the remand application, case diary (Zimni), reasoned remand order, and whether custody is police custody (with IO) or judicial custody (District Jail Sangrur). Track staggered police custody requests within the statutory window.",
    summaryPa: "ਰਿਮਾਂਡ ਅਰਜ਼ੀ, ਕੇਸ ਡਾਇਰੀ (ਜ਼ਿਮਨੀ), ਕਾਰਨ ਸਹਿਤ ਰਿਮਾਂਡ ਹੁਕਮ ਅਤੇ ਇਹ ਵੇਖੋ ਕਿ ਹਿਰਾਸਤ ਪੁਲਿਸ ਹਿਰਾਸਤ ਹੈ ਜਾਂ ਨਿਆਂਇਕ ਹਿਰਾਸਤ (ਜ਼ਿਲ੍ਹਾ ਜੇਲ੍ਹ ਸੰਗਰੂਰ)। ਕਾਨੂੰਨੀ ਮਿਆਦ ਅੰਦਰ ਵੰਡੇ ਹੋਏ ਪੁਲਿਸ ਰਿਮਾਂਡ ਦੀ ਜਾਂਚ ਕਰੋ।",
    summaryHi: "रिमांड आवेदन, केस डायरी (जिम्मी), कारण सहित रिमांड आदेश और यह देखें कि हिरासत पुलिस हिरासत है या न्यायिक हिरासत (जिला जेल संगरूर)। वैधानिक अवधि में विभाजित पुलिस रिमांड की जांच करें।",
    practicalRecordEn: "Remand Application, Case Diary (Zimni), Magistrate Remand Order, Jail Warrant (Judicial Custody), Medical Examination Report.",
    practicalRecordPa: "ਰਿਮਾਂਡ ਅਰਜ਼ੀ, ਕੇਸ ਡਾਇਰੀ (ਜ਼ਿਮਨੀ), ਮੈਜਿਸਟ੍ਰੇਟ ਰਿਮਾਂਡ ਹੁਕਮ, ਜੇਲ੍ਹ ਵਾਰੰਟ (ਨਿਆਂਇਕ ਹਿਰਾਸਤ) ਅਤੇ ਡਾਕਟਰੀ ਜਾਂਚ ਰਿਪੋਰਟ।",
    practicalRecordHi: "रिमांड आवेदन, केस डायरी (जिम्मी), मजिस्ट्रेट रिमांड आदेश, जेल वारंट (न्यायिक हिरासत) एवं चिकित्सकीय जांच रिपोर्ट।",
    checklistEn: [
      "Record the date of first remand — it is Day 1 for all later custody counts.",
      "Add up all police custody days; the aggregate cannot exceed 15 days.",
      "Check whether later police custody was sought within the first 40/60 days.",
      "Look for reasons recorded by the Magistrate for each remand extension.",
    ],
    checklistPa: [
      "ਪਹਿਲੇ ਰਿਮਾਂਡ ਦੀ ਤਾਰੀਖ਼ ਲਿਖੋ — ਇਹ ਅੱਗੇ ਦੀ ਹਰ ਹਿਰਾਸਤ ਗਿਣਤੀ ਲਈ ਦਿਨ 1 ਹੈ।",
      "ਸਾਰੇ ਪੁਲਿਸ ਹਿਰਾਸਤ ਦੇ ਦਿਨ ਜੋੜੋ; ਕੁੱਲ 15 ਦਿਨਾਂ ਤੋਂ ਵੱਧ ਨਹੀਂ ਹੋ ਸਕਦੇ।",
      "ਜਾਂਚੋ ਕਿ ਬਾਅਦ ਦਾ ਪੁਲਿਸ ਰਿਮਾਂਡ ਪਹਿਲੇ 40/60 ਦਿਨਾਂ ਅੰਦਰ ਮੰਗਿਆ ਗਿਆ ਸੀ।",
      "ਹਰ ਰਿਮਾਂਡ ਵਾਧੇ ਲਈ ਮੈਜਿਸਟ੍ਰੇਟ ਵੱਲੋਂ ਲਿਖੇ ਕਾਰਨ ਵੇਖੋ।",
    ],
    checklistHi: [
      "प्रथम रिमांड की तिथि लिखें — यह आगे की हर हिरासत गणना के लिए दिन 1 है।",
      "सभी पुलिस हिरासत के दिन जोड़ें; कुल 15 दिन से अधिक नहीं हो सकते।",
      "जांचें कि बाद का पुलिस रिमांड पहले 40/60 दिनों के भीतर मांगा गया था।",
      "हर रिमांड विस्तार के लिए मजिस्ट्रेट द्वारा लिखे कारण देखें।",
    ],
    syntheticFileExcerpt: {
      syntheticMarker: 'FICTIONAL CASE FILE · SYNTH-P12-2026-027 (EDUCATIONAL ONLY)',
      policeStation: 'PS Sunam City, District Sangrur (Synthetic Training Record)',
      courtForum: 'SDJM Sunam / Sessions Judge Sangrur / Punjab & Haryana High Court',
      documentTitleEn: "Synthetic Custody & Bail File Note — Stage 02",
      documentTitlePa: "ਕਾਲਪਨਿਕ ਹਿਰਾਸਤ ਅਤੇ ਜ਼ਮਾਨਤ ਫ਼ਾਈਲ ਨੋਟ — ਪੜਾਅ 02",
      documentTitleHi: "काल्पनिक हिरासत एवं जमानत फाइल नोट — चरण 02",
      excerptEn: "[FICTIONAL] First remand 01.10.2026: 3 days police custody granted; accused then sent to judicial custody, District Jail Sangrur. Further 2 days police custody sought on 20.10.2026 (aggregate 5 of 15 days).",
      excerptPa: "[ਕਾਲਪਨਿਕ] ਸਿਖਲਾਈ ਰਿਕਾਰਡ: ਪਹਿਲੀ ਪੇਸ਼ੀ, ਪੁਲਿਸ ਹਿਰਾਸਤ ਬਨਾਮ ਨਿਆਂਇਕ ਹਿਰਾਸਤ ਰਿਮਾਂਡ. ਅਸਲ ਧਿਰਾਂ ਜਾਂ ਮੁਕੱਦਮਿਆਂ ਨਾਲ ਕੋਈ ਸੰਬੰਧ ਨਹੀਂ।",
      excerptHi: "[काल्पनिक] प्रशिक्षण रिकॉर्ड: प्रथम पेशी, पुलिस हिरासत बनाम न्यायिक हिरासत रिमांड. वास्तविक पक्षों या मामलों से कोई संबंध नहीं।",
    },
    officialSourceLocator: {
      actTitle: 'Bharatiya Nagarik Suraksha Sanhita, 2023 (Act No. 46 of 2023)',
      sectionLocator: "BNSS 2023 s. 187(1)–(2)",
      officialSourceUrl: 'https://www.indiacode.nic.in/handle/123456789/20099',
      officialDomain: 'indiacode.nic.in',
      fourPartStatus: 'pending_sole_owner_4_part_verification',
      note: 'Official URL is a locator only; Sole-Owner 4-part verification is required before live legal reliance.',
    },
    editorialStage: 'draft',
    precedentTreatmentStatus: 'unverified',
    filingReady: false,
  },
  {
    id: "p12-stage-3-default-bail",
    stageNumber: 3,
    titleEn: "60/90-Day Default (Statutory) Bail Timeline u/s 187(3) BNSS",
    titlePa: "ਧਾਰਾ 187(3) BNSS ਅਧੀਨ 60/90-ਦਿਨਾਂ ਦੀ ਡਿਫਾਲਟ (ਕਾਨੂੰਨੀ) ਜ਼ਮਾਨਤ ਦੀ ਸਮਾਂ-ਰੇਖਾ",
    titleHi: "धारा 187(3) BNSS के तहत 60/90-दिन की डिफॉल्ट (वैधानिक) जमानत की समय-रेखा",
    bnssProvision: "BNSS 2023 s. 187(3)",
    crpcProvision: "CrPC 1973 s. 167(2) proviso (a)",
    correspondenceCategory: "equivalent",
    correspondenceNoteEn: "Preserves the indefeasible right to default bail if the investigation is not completed within 60 days (or 90 days for offences punishable with death, life imprisonment or imprisonment of not less than 10 years).",
    summaryEn: "Count custody days from the date of first remand, identify whether the 60-day or 90-day limit applies, and check whether a complete police report was filed before the period expired and before the accused applied for default bail.",
    summaryPa: "ਪਹਿਲੇ ਰਿਮਾਂਡ ਦੀ ਤਾਰੀਖ਼ ਤੋਂ ਹਿਰਾਸਤ ਦੇ ਦਿਨ ਗਿਣੋ, ਵੇਖੋ ਕਿ 60 ਜਾਂ 90 ਦਿਨਾਂ ਦੀ ਮਿਆਦ ਲਾਗੂ ਹੁੰਦੀ ਹੈ, ਅਤੇ ਜਾਂਚੋ ਕਿ ਮਿਆਦ ਖ਼ਤਮ ਹੋਣ ਅਤੇ ਡਿਫਾਲਟ ਜ਼ਮਾਨਤ ਅਰਜ਼ੀ ਤੋਂ ਪਹਿਲਾਂ ਪੂਰੀ ਪੁਲਿਸ ਰਿਪੋਰਟ ਦਾਇਰ ਹੋਈ ਸੀ।",
    summaryHi: "प्रथम रिमांड की तिथि से हिरासत के दिन गिनें, देखें कि 60 या 90 दिन की अवधि लागू होती है, और जांचें कि अवधि समाप्त होने और डिफॉल्ट जमानत आवेदन से पहले पूर्ण पुलिस रिपोर्ट दाखिल हुई थी।",
    practicalRecordEn: "Custody Certificate from Jail, Ahlmad Filing Endorsement on Challan, Default Bail Application u/s 187(3) BNSS, Order Sheet (Zimini Orders).",
    practicalRecordPa: "ਜੇਲ੍ਹ ਤੋਂ ਹਿਰਾਸਤ ਸਰਟੀਫਿਕੇਟ, ਚਲਾਨ ਉੱਤੇ ਅਹਿਲਮਦ ਦੀ ਦਾਇਰੀ ਇੰਦਰਾਜ, ਧਾਰਾ 187(3) BNSS ਡਿਫਾਲਟ ਜ਼ਮਾਨਤ ਅਰਜ਼ੀ ਅਤੇ ਹੁਕਮ-ਪੱਤਰ।",
    practicalRecordHi: "जेल से हिरासत प्रमाणपत्र, चालान पर अहलमद की दाखिला प्रविष्टि, धारा 187(3) BNSS डिफॉल्ट जमानत आवेदन एवं आदेश-पत्र।",
    checklistEn: [
      "Count the first remand date as Day 1.",
      "Classify the offence to choose the 60-day or 90-day limit.",
      "Check the Ahlmad filing stamp time of the challan against the expiry date.",
      "Confirm the accused was ready and offered to furnish bail.",
    ],
    checklistPa: [
      "ਪਹਿਲੇ ਰਿਮਾਂਡ ਦੀ ਤਾਰੀਖ਼ ਨੂੰ ਦਿਨ 1 ਗਿਣੋ।",
      "60 ਜਾਂ 90 ਦਿਨਾਂ ਦੀ ਮਿਆਦ ਚੁਣਨ ਲਈ ਅਪਰਾਧ ਦੀ ਸ਼੍ਰੇਣੀ ਵੇਖੋ।",
      "ਚਲਾਨ ਉੱਤੇ ਅਹਿਲਮਦ ਦੀ ਦਾਇਰੀ ਮੋਹਰ ਦਾ ਸਮਾਂ ਮਿਆਦ ਖ਼ਤਮ ਹੋਣ ਦੀ ਤਾਰੀਖ਼ ਨਾਲ ਮਿਲਾਓ।",
      "ਪੁਸ਼ਟੀ ਕਰੋ ਕਿ ਦੋਸ਼ੀ ਜ਼ਮਾਨਤ ਦੇਣ ਲਈ ਤਿਆਰ ਸੀ।",
    ],
    checklistHi: [
      "प्रथम रिमांड तिथि को दिन 1 गिनें।",
      "60 या 90 दिन की अवधि चुनने के लिए अपराध की श्रेणी देखें।",
      "चालान पर अहलमद की दाखिला मुहर का समय अवधि समाप्ति तिथि से मिलाएं।",
      "पुष्टि करें कि अभियुक्त जमानत देने के लिए तैयार था।",
    ],
    syntheticFileExcerpt: {
      syntheticMarker: 'FICTIONAL CASE FILE · SYNTH-P12-2026-027 (EDUCATIONAL ONLY)',
      policeStation: 'PS Sunam City, District Sangrur (Synthetic Training Record)',
      courtForum: 'SDJM Sunam / Sessions Judge Sangrur / Punjab & Haryana High Court',
      documentTitleEn: "Synthetic Custody & Bail File Note — Stage 03",
      documentTitlePa: "ਕਾਲਪਨਿਕ ਹਿਰਾਸਤ ਅਤੇ ਜ਼ਮਾਨਤ ਫ਼ਾਈਲ ਨੋਟ — ਪੜਾਅ 03",
      documentTitleHi: "काल्पनिक हिरासत एवं जमानत फाइल नोट — चरण 03",
      excerptEn: "[FICTIONAL] First remand 01.10.2026 (Day 1); 60-day period ends 29.11.2026; no challan filed by 30.11.2026; default bail application filed 30.11.2026 before SDJM Sunam.",
      excerptPa: "[ਕਾਲਪਨਿਕ] ਸਿਖਲਾਈ ਰਿਕਾਰਡ: ਧਾਰਾ 187(3) BNSS ਅਧੀਨ 60/90-ਦਿਨਾਂ ਦੀ ਡਿਫਾਲਟ (ਕਾਨੂੰਨੀ) ਜ਼ਮਾਨਤ ਦੀ ਸਮਾਂ-ਰੇਖਾ. ਅਸਲ ਧਿਰਾਂ ਜਾਂ ਮੁਕੱਦਮਿਆਂ ਨਾਲ ਕੋਈ ਸੰਬੰਧ ਨਹੀਂ।",
      excerptHi: "[काल्पनिक] प्रशिक्षण रिकॉर्ड: धारा 187(3) BNSS के तहत 60/90-दिन की डिफॉल्ट (वैधानिक) जमानत की समय-रेखा. वास्तविक पक्षों या मामलों से कोई संबंध नहीं।",
    },
    officialSourceLocator: {
      actTitle: 'Bharatiya Nagarik Suraksha Sanhita, 2023 (Act No. 46 of 2023)',
      sectionLocator: "BNSS 2023 s. 187(3)",
      officialSourceUrl: 'https://www.indiacode.nic.in/handle/123456789/20099',
      officialDomain: 'indiacode.nic.in',
      fourPartStatus: 'pending_sole_owner_4_part_verification',
      note: 'Official URL is a locator only; Sole-Owner 4-part verification is required before live legal reliance.',
    },
    editorialStage: 'draft',
    precedentTreatmentStatus: 'unverified',
    filingReady: false,
  },
  {
    id: "p12-stage-4-regular-bail",
    stageNumber: 4,
    titleEn: "Regular Bail: Bailable Offences & Magistrate Bail in Non-Bailable Offences",
    titlePa: "ਰੈਗੂਲਰ ਜ਼ਮਾਨਤ: ਜ਼ਮਾਨਤਯੋਗ ਅਪਰਾਧ ਅਤੇ ਗੈਰ-ਜ਼ਮਾਨਤਯੋਗ ਅਪਰਾਧਾਂ ਵਿੱਚ ਮੈਜਿਸਟ੍ਰੇਟ ਜ਼ਮਾਨਤ",
    titleHi: "नियमित जमानत: जमानतीय अपराध एवं गैर-जमानतीय अपराधों में मजिस्ट्रेट जमानत",
    bnssProvision: "BNSS 2023 ss. 478 & 480",
    crpcProvision: "CrPC 1973 ss. 436 & 437",
    correspondenceCategory: "partial_correspondence",
    correspondenceNoteEn: "Bail in bailable offences remains a right; BNSS s. 478 adds a specific relaxation for indigent persons unable to furnish surety, and BNSS s. 480 carries forward Magistrate bail limits in non-bailable offences.",
    summaryEn: "Identify whether the offence is bailable, prepare the bail application with custody certificate, and address statutory bars and conditions for Magistrate bail in non-bailable offences.",
    summaryPa: "ਪਛਾਣੋ ਕਿ ਅਪਰਾਧ ਜ਼ਮਾਨਤਯੋਗ ਹੈ ਜਾਂ ਨਹੀਂ, ਹਿਰਾਸਤ ਸਰਟੀਫਿਕੇਟ ਨਾਲ ਜ਼ਮਾਨਤ ਅਰਜ਼ੀ ਤਿਆਰ ਕਰੋ ਅਤੇ ਗੈਰ-ਜ਼ਮਾਨਤਯੋਗ ਅਪਰਾਧਾਂ ਵਿੱਚ ਮੈਜਿਸਟ੍ਰੇਟ ਜ਼ਮਾਨਤ ਦੀਆਂ ਕਾਨੂੰਨੀ ਰੋਕਾਂ ਅਤੇ ਸ਼ਰਤਾਂ ਬਾਰੇ ਦਲੀਲ ਦਿਓ।",
    summaryHi: "पहचानें कि अपराध जमानतीय है या नहीं, हिरासत प्रमाणपत्र के साथ जमानत आवेदन तैयार करें और गैर-जमानतीय अपराधों में मजिस्ट्रेट जमानत की वैधानिक रोक एवं शर्तों पर तर्क दें।",
    practicalRecordEn: "Bail Application, Custody Certificate, Vakalatnama, Copy of FIR, Previous Bail Order (if any).",
    practicalRecordPa: "ਜ਼ਮਾਨਤ ਅਰਜ਼ੀ, ਹਿਰਾਸਤ ਸਰਟੀਫਿਕੇਟ, ਵਕਾਲਤਨਾਮਾ, ਐਫ.ਆਈ.ਆਰ. ਦੀ ਨਕਲ ਅਤੇ ਪਿਛਲਾ ਜ਼ਮਾਨਤ ਹੁਕਮ (ਜੇ ਹੋਵੇ)।",
    practicalRecordHi: "जमानत आवेदन, हिरासत प्रमाणपत्र, वकालतनामा, एफआईआर की प्रति एवं पिछला जमानत आदेश (यदि हो)।",
    checklistEn: [
      "Check whether the offence is listed as bailable in the First Schedule.",
      "For indigent accused, consider the surety relaxation u/s 478 BNSS.",
      "Verify previous bail applications and their outcomes are disclosed.",
      "Check conditions imposed and whether they are proportionate.",
    ],
    checklistPa: [
      "ਜਾਂਚੋ ਕਿ ਅਪਰਾਧ ਪਹਿਲੀ ਅਨੁਸੂਚੀ ਵਿੱਚ ਜ਼ਮਾਨਤਯੋਗ ਦਰਜ ਹੈ।",
      "ਗਰੀਬ ਦੋਸ਼ੀ ਲਈ ਧਾਰਾ 478 BNSS ਅਧੀਨ ਜ਼ਮਾਨਤੀ ਵਿੱਚ ਛੋਟ ਬਾਰੇ ਵਿਚਾਰ ਕਰੋ।",
      "ਪਿਛਲੀਆਂ ਜ਼ਮਾਨਤ ਅਰਜ਼ੀਆਂ ਅਤੇ ਉਨ੍ਹਾਂ ਦੇ ਨਤੀਜੇ ਦੱਸੇ ਗਏ ਹਨ, ਇਹ ਪੁਸ਼ਟੀ ਕਰੋ।",
      "ਲਗਾਈਆਂ ਸ਼ਰਤਾਂ ਅਤੇ ਉਨ੍ਹਾਂ ਦੀ ਅਨੁਪਾਤਕਤਾ ਜਾਂਚੋ।",
    ],
    checklistHi: [
      "जांचें कि अपराध पहली अनुसूची में जमानतीय दर्ज है।",
      "निर्धन अभियुक्त के लिए धारा 478 BNSS के तहत जमानतदार में छूट पर विचार करें।",
      "पिछले जमानत आवेदन और उनके परिणाम बताए गए हैं, यह पुष्टि करें।",
      "लगाई गई शर्तें और उनकी आनुपातिकता जांचें।",
    ],
    syntheticFileExcerpt: {
      syntheticMarker: 'FICTIONAL CASE FILE · SYNTH-P12-2026-027 (EDUCATIONAL ONLY)',
      policeStation: 'PS Sunam City, District Sangrur (Synthetic Training Record)',
      courtForum: 'SDJM Sunam / Sessions Judge Sangrur / Punjab & Haryana High Court',
      documentTitleEn: "Synthetic Custody & Bail File Note — Stage 04",
      documentTitlePa: "ਕਾਲਪਨਿਕ ਹਿਰਾਸਤ ਅਤੇ ਜ਼ਮਾਨਤ ਫ਼ਾਈਲ ਨੋਟ — ਪੜਾਅ 04",
      documentTitleHi: "काल्पनिक हिरासत एवं जमानत फाइल नोट — चरण 04",
      excerptEn: "[FICTIONAL] Regular bail application filed before JMIC Sunam on 05.10.2026; custody certificate from District Jail Sangrur annexed; previous bail dismissal disclosed.",
      excerptPa: "[ਕਾਲਪਨਿਕ] ਸਿਖਲਾਈ ਰਿਕਾਰਡ: ਰੈਗੂਲਰ ਜ਼ਮਾਨਤ: ਜ਼ਮਾਨਤਯੋਗ ਅਪਰਾਧ ਅਤੇ ਗੈਰ-ਜ਼ਮਾਨਤਯੋਗ ਅਪਰਾਧਾਂ ਵਿੱਚ ਮੈਜਿਸਟ੍ਰੇਟ ਜ਼ਮਾਨਤ. ਅਸਲ ਧਿਰਾਂ ਜਾਂ ਮੁਕੱਦਮਿਆਂ ਨਾਲ ਕੋਈ ਸੰਬੰਧ ਨਹੀਂ।",
      excerptHi: "[काल्पनिक] प्रशिक्षण रिकॉर्ड: नियमित जमानत: जमानतीय अपराध एवं गैर-जमानतीय अपराधों में मजिस्ट्रेट जमानत. वास्तविक पक्षों या मामलों से कोई संबंध नहीं।",
    },
    officialSourceLocator: {
      actTitle: 'Bharatiya Nagarik Suraksha Sanhita, 2023 (Act No. 46 of 2023)',
      sectionLocator: "BNSS 2023 ss. 478 & 480",
      officialSourceUrl: 'https://www.indiacode.nic.in/handle/123456789/20099',
      officialDomain: 'indiacode.nic.in',
      fourPartStatus: 'pending_sole_owner_4_part_verification',
      note: 'Official URL is a locator only; Sole-Owner 4-part verification is required before live legal reliance.',
    },
    editorialStage: 'draft',
    precedentTreatmentStatus: 'unverified',
    filingReady: false,
  },
  {
    id: "p12-stage-5-anticipatory-sessions-hc-bail",
    stageNumber: 5,
    titleEn: "Anticipatory Bail & Sessions Court / High Court Bail",
    titlePa: "ਅਗਾਊਂ ਜ਼ਮਾਨਤ ਅਤੇ ਸੈਸ਼ਨ ਅਦਾਲਤ / ਹਾਈ ਕੋਰਟ ਜ਼ਮਾਨਤ",
    titleHi: "अग्रिम जमानत एवं सत्र न्यायालय / उच्च न्यायालय जमानत",
    bnssProvision: "BNSS 2023 ss. 482 & 483",
    crpcProvision: "CrPC 1973 ss. 438 & 439",
    correspondenceCategory: "partial_correspondence",
    correspondenceNoteEn: "Anticipatory bail (BNSS s. 482) and Sessions/High Court bail (BNSS s. 483) keep concurrent Sessions Court (Sangrur) and Punjab & Haryana High Court jurisdiction, while BNSS s. 482 drops some earlier CrPC s. 438 factors and conditions from the statutory text.",
    summaryEn: "For anticipatory bail, assess apprehension of arrest, cooperation with investigation, and forum choice between Sessions Court Sangrur and the Punjab & Haryana High Court. For regular bail, prepare grounds on custody duration, parity, and investigation status.",
    summaryPa: "ਅਗਾਊਂ ਜ਼ਮਾਨਤ ਲਈ ਗ੍ਰਿਫ਼ਤਾਰੀ ਦਾ ਡਰ, ਜਾਂਚ ਵਿੱਚ ਸਹਿਯੋਗ ਅਤੇ ਸੈਸ਼ਨ ਅਦਾਲਤ ਸੰਗਰੂਰ ਤੇ ਪੰਜਾਬ ਅਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ ਵਿੱਚੋਂ ਫੋਰਮ ਚੋਣ ਦਾ ਮੁਲਾਂਕਣ ਕਰੋ। ਰੈਗੂਲਰ ਜ਼ਮਾਨਤ ਲਈ ਹਿਰਾਸਤ ਦੀ ਮਿਆਦ, ਬਰਾਬਰੀ ਅਤੇ ਜਾਂਚ ਦੀ ਸਥਿਤੀ ਉੱਤੇ ਆਧਾਰ ਤਿਆਰ ਕਰੋ।",
    summaryHi: "अग्रिम जमानत के लिए गिरफ्तारी की आशंका, जांच में सहयोग और सत्र न्यायालय संगरूर व पंजाब एवं हरियाणा उच्च न्यायालय में से फोरम चयन का आकलन करें। नियमित जमानत के लिए हिरासत अवधि, समानता और जांच की स्थिति पर आधार तैयार करें।",
    practicalRecordEn: "Anticipatory Bail Application, Notice u/s 35(3) BNSS (if served), Bail Application before Sessions Court Sangrur, CRM-M Petition before P&H High Court, Custody Certificate.",
    practicalRecordPa: "ਅਗਾਊਂ ਜ਼ਮਾਨਤ ਅਰਜ਼ੀ, ਧਾਰਾ 35(3) BNSS ਨੋਟਿਸ (ਜੇ ਮਿਲਿਆ ਹੋਵੇ), ਸੈਸ਼ਨ ਅਦਾਲਤ ਸੰਗਰੂਰ ਵਿੱਚ ਜ਼ਮਾਨਤ ਅਰਜ਼ੀ, ਪੰਜਾਬ ਅਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ ਵਿੱਚ CRM-M ਪਟੀਸ਼ਨ ਅਤੇ ਹਿਰਾਸਤ ਸਰਟੀਫਿਕੇਟ।",
    practicalRecordHi: "अग्रिम जमानत आवेदन, धारा 35(3) BNSS नोटिस (यदि मिला हो), सत्र न्यायालय संगरूर में जमानत आवेदन, पंजाब एवं हरियाणा उच्च न्यायालय में CRM-M याचिका एवं हिरासत प्रमाणपत्र।",
    checklistEn: [
      "Identify the reasonable apprehension of arrest and its basis.",
      "Check cooperation with investigation and any notice served.",
      "Decide forum: Sessions Court Sangrur or P&H High Court.",
      "For s. 483 bail, verify notice to the Public Prosecutor where required.",
    ],
    checklistPa: [
      "ਗ੍ਰਿਫ਼ਤਾਰੀ ਦੇ ਵਾਜਬ ਡਰ ਅਤੇ ਉਸ ਦੇ ਆਧਾਰ ਦੀ ਪਛਾਣ ਕਰੋ।",
      "ਜਾਂਚ ਵਿੱਚ ਸਹਿਯੋਗ ਅਤੇ ਮਿਲੇ ਨੋਟਿਸ ਦੀ ਜਾਂਚ ਕਰੋ।",
      "ਫੋਰਮ ਚੁਣੋ: ਸੈਸ਼ਨ ਅਦਾਲਤ ਸੰਗਰੂਰ ਜਾਂ ਪੰਜਾਬ ਅਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ।",
      "ਧਾਰਾ 483 ਜ਼ਮਾਨਤ ਲਈ ਲੋੜ ਪੈਣ ਉੱਤੇ ਸਰਕਾਰੀ ਵਕੀਲ ਨੂੰ ਨੋਟਿਸ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ।",
    ],
    checklistHi: [
      "गिरफ्तारी की उचित आशंका और उसके आधार की पहचान करें।",
      "जांच में सहयोग और मिले नोटिस की जांच करें।",
      "फोरम चुनें: सत्र न्यायालय संगरूर या पंजाब एवं हरियाणा उच्च न्यायालय।",
      "धारा 483 जमानत के लिए आवश्यकता होने पर लोक अभियोजक को नोटिस की पुष्टि करें।",
    ],
    syntheticFileExcerpt: {
      syntheticMarker: 'FICTIONAL CASE FILE · SYNTH-P12-2026-027 (EDUCATIONAL ONLY)',
      policeStation: 'PS Sunam City, District Sangrur (Synthetic Training Record)',
      courtForum: 'SDJM Sunam / Sessions Judge Sangrur / Punjab & Haryana High Court',
      documentTitleEn: "Synthetic Custody & Bail File Note — Stage 05",
      documentTitlePa: "ਕਾਲਪਨਿਕ ਹਿਰਾਸਤ ਅਤੇ ਜ਼ਮਾਨਤ ਫ਼ਾਈਲ ਨੋਟ — ਪੜਾਅ 05",
      documentTitleHi: "काल्पनिक हिरासत एवं जमानत फाइल नोट — चरण 05",
      excerptEn: "[FICTIONAL] Anticipatory bail application filed before Sessions Judge Sangrur on 29.09.2026 after notice u/s 35(3) BNSS; interim protection granted till next date.",
      excerptPa: "[ਕਾਲਪਨਿਕ] ਸਿਖਲਾਈ ਰਿਕਾਰਡ: ਅਗਾਊਂ ਜ਼ਮਾਨਤ ਅਤੇ ਸੈਸ਼ਨ ਅਦਾਲਤ / ਹਾਈ ਕੋਰਟ ਜ਼ਮਾਨਤ. ਅਸਲ ਧਿਰਾਂ ਜਾਂ ਮੁਕੱਦਮਿਆਂ ਨਾਲ ਕੋਈ ਸੰਬੰਧ ਨਹੀਂ।",
      excerptHi: "[काल्पनिक] प्रशिक्षण रिकॉर्ड: अग्रिम जमानत एवं सत्र न्यायालय / उच्च न्यायालय जमानत. वास्तविक पक्षों या मामलों से कोई संबंध नहीं।",
    },
    officialSourceLocator: {
      actTitle: 'Bharatiya Nagarik Suraksha Sanhita, 2023 (Act No. 46 of 2023)',
      sectionLocator: "BNSS 2023 ss. 482 & 483",
      officialSourceUrl: 'https://www.indiacode.nic.in/handle/123456789/20099',
      officialDomain: 'indiacode.nic.in',
      fourPartStatus: 'pending_sole_owner_4_part_verification',
      note: 'Official URL is a locator only; Sole-Owner 4-part verification is required before live legal reliance.',
    },
    editorialStage: 'draft',
    precedentTreatmentStatus: 'unverified',
    filingReady: false,
  },
  {
    id: "p12-stage-6-court-offices-robkar",
    stageNumber: 6,
    titleEn: "Surety Bonds, Court Offices (Ahlmad, Nazir, Copying Agency) & Release Robkar",
    titlePa: "ਜ਼ਮਾਨਤੀ ਬਾਂਡ, ਅਦਾਲਤੀ ਦਫ਼ਤਰ (ਅਹਿਲਮਦ, ਨਾਜ਼ਰ, ਨਕਲ ਏਜੰਸੀ) ਅਤੇ ਰਿਹਾਈ ਰੋਬਕਾਰ",
    titleHi: "जमानत बांड, न्यायालय कार्यालय (अहलमद, नाजिर, नकल एजेंसी) एवं रिहाई रोबकार",
    bnssProvision: "BNSS 2023 ss. 484–487",
    crpcProvision: "CrPC 1973 ss. 440–445",
    correspondenceCategory: "equivalent",
    correspondenceNoteEn: "Bond amount, accused and surety bonds, discharge from custody, and deposit instead of recognizance substantially correspond to the CrPC provisions.",
    summaryEn: "After bail is granted, furnish bail and surety bonds with solvency proof before the Ahlmad/bond desk, obtain verification, and track dispatch of the release warrant (Robkar) to the jail. Use the Copying Agency for certified copies of orders.",
    summaryPa: "ਜ਼ਮਾਨਤ ਮਿਲਣ ਤੋਂ ਬਾਅਦ ਅਹਿਲਮਦ/ਬਾਂਡ ਡੈਸਕ ਅੱਗੇ ਸਮਰੱਥਾ ਦੇ ਸਬੂਤ ਨਾਲ ਜ਼ਮਾਨਤ ਅਤੇ ਜ਼ਮਾਨਤੀ ਬਾਂਡ ਦਿਓ, ਤਸਦੀਕ ਕਰਵਾਓ ਅਤੇ ਜੇਲ੍ਹ ਨੂੰ ਰਿਹਾਈ ਵਾਰੰਟ (ਰੋਬਕਾਰ) ਭੇਜਣ ਦੀ ਨਿਗਰਾਨੀ ਕਰੋ। ਹੁਕਮਾਂ ਦੀਆਂ ਤਸਦੀਕਸ਼ੁਦਾ ਨਕਲਾਂ ਲਈ ਨਕਲ ਏਜੰਸੀ ਵਰਤੋ।",
    summaryHi: "जमानत मिलने के बाद अहलमद/बांड डेस्क के समक्ष हैसियत के प्रमाण के साथ जमानत एवं जमानतदार बांड दें, सत्यापन करवाएं और जेल को रिहाई वारंट (रोबकार) भेजने पर नजर रखें। आदेशों की प्रमाणित प्रतियों के लिए नकल एजेंसी का उपयोग करें।",
    practicalRecordEn: "Bail Bond, Surety Bond with Jamabandi/Solvency Proof, Ahlmad Bond Verification Note, Release Warrant (Robkar), Certified Copy Application.",
    practicalRecordPa: "ਜ਼ਮਾਨਤ ਬਾਂਡ, ਜਮ੍ਹਾਂਬੰਦੀ/ਸਮਰੱਥਾ ਸਬੂਤ ਨਾਲ ਜ਼ਮਾਨਤੀ ਬਾਂਡ, ਅਹਿਲਮਦ ਬਾਂਡ ਤਸਦੀਕ ਨੋਟ, ਰਿਹਾਈ ਵਾਰੰਟ (ਰੋਬਕਾਰ) ਅਤੇ ਤਸਦੀਕਸ਼ੁਦਾ ਨਕਲ ਅਰਜ਼ੀ।",
    practicalRecordHi: "जमानत बांड, जमाबंदी/हैसियत प्रमाण के साथ जमानतदार बांड, अहलमद बांड सत्यापन नोट, रिहाई वारंट (रोबकार) एवं प्रमाणित प्रति आवेदन।",
    checklistEn: [
      "Match surety solvency documents (Jamabandi/RC) with bond amount.",
      "Obtain Ahlmad verification endorsement on the bonds.",
      "Track Robkar dispatch to the Jail Superintendent the same day.",
      "Apply to the Copying Agency for certified copy of the bail order.",
    ],
    checklistPa: [
      "ਜ਼ਮਾਨਤੀ ਦੇ ਸਮਰੱਥਾ ਦਸਤਾਵੇਜ਼ (ਜਮ੍ਹਾਂਬੰਦੀ/ਆਰ.ਸੀ.) ਬਾਂਡ ਰਕਮ ਨਾਲ ਮਿਲਾਓ।",
      "ਬਾਂਡਾਂ ਉੱਤੇ ਅਹਿਲਮਦ ਦੀ ਤਸਦੀਕ ਪ੍ਰਾਪਤ ਕਰੋ।",
      "ਉਸੇ ਦਿਨ ਜੇਲ੍ਹ ਸੁਪਰਡੈਂਟ ਨੂੰ ਰੋਬਕਾਰ ਭੇਜਣ ਦੀ ਨਿਗਰਾਨੀ ਕਰੋ।",
      "ਜ਼ਮਾਨਤ ਹੁਕਮ ਦੀ ਤਸਦੀਕਸ਼ੁਦਾ ਨਕਲ ਲਈ ਨਕਲ ਏਜੰਸੀ ਵਿੱਚ ਅਰਜ਼ੀ ਦਿਓ।",
    ],
    checklistHi: [
      "जमानतदार के हैसियत दस्तावेज (जमाबंदी/आरसी) बांड राशि से मिलाएं।",
      "बांडों पर अहलमद का सत्यापन प्राप्त करें।",
      "उसी दिन जेल अधीक्षक को रोबकार भेजने पर नजर रखें।",
      "जमानत आदेश की प्रमाणित प्रति के लिए नकल एजेंसी में आवेदन करें।",
    ],
    syntheticFileExcerpt: {
      syntheticMarker: 'FICTIONAL CASE FILE · SYNTH-P12-2026-027 (EDUCATIONAL ONLY)',
      policeStation: 'PS Sunam City, District Sangrur (Synthetic Training Record)',
      courtForum: 'SDJM Sunam / Sessions Judge Sangrur / Punjab & Haryana High Court',
      documentTitleEn: "Synthetic Custody & Bail File Note — Stage 06",
      documentTitlePa: "ਕਾਲਪਨਿਕ ਹਿਰਾਸਤ ਅਤੇ ਜ਼ਮਾਨਤ ਫ਼ਾਈਲ ਨੋਟ — ਪੜਾਅ 06",
      documentTitleHi: "काल्पनिक हिरासत एवं जमानत फाइल नोट — चरण 06",
      excerptEn: "[FICTIONAL] Bail granted 30.11.2026; surety bonds with Jamabandi verified by Ahlmad SDJM Sunam; Robkar dispatched to District Jail Sangrur the same evening.",
      excerptPa: "[ਕਾਲਪਨਿਕ] ਸਿਖਲਾਈ ਰਿਕਾਰਡ: ਜ਼ਮਾਨਤੀ ਬਾਂਡ, ਅਦਾਲਤੀ ਦਫ਼ਤਰ (ਅਹਿਲਮਦ, ਨਾਜ਼ਰ, ਨਕਲ ਏਜੰਸੀ) ਅਤੇ ਰਿਹਾਈ ਰੋਬਕਾਰ. ਅਸਲ ਧਿਰਾਂ ਜਾਂ ਮੁਕੱਦਮਿਆਂ ਨਾਲ ਕੋਈ ਸੰਬੰਧ ਨਹੀਂ।",
      excerptHi: "[काल्पनिक] प्रशिक्षण रिकॉर्ड: जमानत बांड, न्यायालय कार्यालय (अहलमद, नाजिर, नकल एजेंसी) एवं रिहाई रोबकार. वास्तविक पक्षों या मामलों से कोई संबंध नहीं।",
    },
    officialSourceLocator: {
      actTitle: 'Bharatiya Nagarik Suraksha Sanhita, 2023 (Act No. 46 of 2023)',
      sectionLocator: "BNSS 2023 ss. 484–487",
      officialSourceUrl: 'https://www.indiacode.nic.in/handle/123456789/20099',
      officialDomain: 'indiacode.nic.in',
      fourPartStatus: 'pending_sole_owner_4_part_verification',
      note: 'Official URL is a locator only; Sole-Owner 4-part verification is required before live legal reliance.',
    },
    editorialStage: 'draft',
    precedentTreatmentStatus: 'unverified',
    filingReady: false,
  },
];

const LOCALITY_PENDING_NOTE =
  'Counter numbers, room locations and timings: pending local verification — intentionally not stated until independently verified for each locality (AGENTS.md locality rule).';

export const PHASE12_COURT_OFFICE_DIRECTORY: readonly Phase12CourtOffice[] = [
  {
    id: 'p12-office-ahlmad',
    nameEn: 'Criminal Ahlmad (Court Reader / Record Keeper)',
    namePa: 'ਫ਼ੌਜਦਾਰੀ ਅਹਿਲਮਦ (ਅਦਾਲਤੀ ਰਿਕਾਰਡ ਰਖਵਾਲਾ)',
    nameHi: 'आपराधिक अहलमद (न्यायालय अभिलेखपाल)',
    localities: ['sangrur', 'sunam'],
    roleEn: 'Maintains the judicial file and order sheets, records filing endorsements on the challan, keeps bail bonds, and prepares release warrants (Robkar) after bond verification.',
    rolePa: 'ਨਿਆਂਇਕ ਫ਼ਾਈਲ ਅਤੇ ਹੁਕਮ-ਪੱਤਰ ਰੱਖਦਾ ਹੈ, ਚਲਾਨ ਉੱਤੇ ਦਾਇਰੀ ਇੰਦਰਾਜ ਕਰਦਾ ਹੈ, ਜ਼ਮਾਨਤ ਬਾਂਡ ਸੰਭਾਲਦਾ ਹੈ ਅਤੇ ਬਾਂਡ ਤਸਦੀਕ ਤੋਂ ਬਾਅਦ ਰਿਹਾਈ ਵਾਰੰਟ (ਰੋਬਕਾਰ) ਤਿਆਰ ਕਰਦਾ ਹੈ।',
    roleHi: 'न्यायिक फाइल एवं आदेश-पत्र रखता है, चालान पर दाखिला प्रविष्टि करता है, जमानत बांड संभालता है और बांड सत्यापन के बाद रिहाई वारंट (रोबकार) तैयार करता है।',
    bailWorkflowTouchpointsEn: ['Inspect judicial file for remand dates and order sheets.', 'Check challan filing endorsement date for default bail.', 'Furnish and verify bail/surety bonds.', 'Obtain release Robkar for dispatch to jail.'],
    documentsHandledEn: ['Judicial file', 'Order sheets', 'Bail & surety bonds', 'Release warrant (Robkar)'],
    advocateTipEn: 'Note the exact date and time written on the challan filing endorsement when computing default bail.',
    localityCounterDetailsVerified: false,
    localityNote: LOCALITY_PENDING_NOTE,
    filingReady: false,
  },
  {
    id: 'p12-office-nazir',
    nameEn: 'Nazir (Court Cashier / Deposit & Process Office)',
    namePa: 'ਨਾਜ਼ਰ (ਅਦਾਲਤੀ ਖ਼ਜ਼ਾਨਚੀ / ਜਮ੍ਹਾਂ ਅਤੇ ਪ੍ਰਕਿਰਿਆ ਦਫ਼ਤਰ)',
    nameHi: 'नाजिर (न्यायालय कोषाध्यक्ष / जमा एवं प्रक्रिया कार्यालय)',
    localities: ['sangrur', 'sunam'],
    roleEn: 'Handles court deposits, fines and cash security where a deposit is offered instead of recognizance, and maintains judicial Malkhana custody of deposited articles.',
    rolePa: 'ਅਦਾਲਤੀ ਜਮ੍ਹਾਂ, ਜੁਰਮਾਨੇ ਅਤੇ ਜਿੱਥੇ ਮੁਚਲਕੇ ਦੀ ਥਾਂ ਜਮ੍ਹਾਂ ਰਕਮ ਦਿੱਤੀ ਜਾਂਦੀ ਹੈ ਉੱਥੇ ਨਕਦ ਜ਼ਮਾਨਤ ਸੰਭਾਲਦਾ ਹੈ ਅਤੇ ਜਮ੍ਹਾਂ ਵਸਤੂਆਂ ਦੀ ਨਿਆਂਇਕ ਮਾਲਖ਼ਾਨਾ ਹਿਰਾਸਤ ਰੱਖਦਾ ਹੈ।',
    roleHi: 'न्यायालय जमा, जुर्माना और जहां मुचलके के बदले जमा राशि दी जाती है वहां नकद जमानत संभालता है तथा जमा वस्तुओं की न्यायिक मालखाना हिरासत रखता है।',
    bailWorkflowTouchpointsEn: ['Deposit cash security in lieu of surety where permitted by court order.', 'Obtain deposit receipt for the judicial file.', 'Coordinate with judicial Malkhana for deposited articles.'],
    documentsHandledEn: ['Deposit receipt', 'Fine receipt', 'Judicial Malkhana register'],
    advocateTipEn: 'Attach the Nazir deposit receipt to the bond papers before requesting the Robkar.',
    localityCounterDetailsVerified: false,
    localityNote: LOCALITY_PENDING_NOTE,
    filingReady: false,
  },
  {
    id: 'p12-office-malkhana',
    nameEn: 'Malkhana (Police Station Case-Property Store / Judicial Malkhana)',
    namePa: 'ਮਾਲਖ਼ਾਨਾ (ਥਾਣਾ ਕੇਸ-ਜਾਇਦਾਦ ਭੰਡਾਰ / ਨਿਆਂਇਕ ਮਾਲਖ਼ਾਨਾ)',
    nameHi: 'मालखाना (थाना केस-संपत्ति भंडार / न्यायिक मालखाना)',
    localities: ['sangrur', 'sunam', 'phhc'],
    roleEn: 'Keeps seized case property and recovered articles; Register No. 19 entries and road certificates are scrutinised in bail arguments about recovery and chain of custody.',
    rolePa: 'ਜ਼ਬਤ ਕੀਤੀ ਕੇਸ ਜਾਇਦਾਦ ਅਤੇ ਬਰਾਮਦ ਵਸਤੂਆਂ ਰੱਖਦਾ ਹੈ; ਬਰਾਮਦਗੀ ਅਤੇ ਹਿਰਾਸਤ ਲੜੀ ਬਾਰੇ ਜ਼ਮਾਨਤ ਦਲੀਲਾਂ ਵਿੱਚ ਰਜਿਸਟਰ ਨੰ. 19 ਇੰਦਰਾਜ ਅਤੇ ਰੋਡ ਸਰਟੀਫਿਕੇਟ ਦੀ ਪੜਤਾਲ ਹੁੰਦੀ ਹੈ।',
    roleHi: 'जब्त केस संपत्ति एवं बरामद वस्तुएं रखता है; बरामदगी और हिरासत शृंखला पर जमानत तर्कों में रजिस्टर सं. 19 प्रविष्टि एवं रोड प्रमाणपत्र की जांच होती है।',
    bailWorkflowTouchpointsEn: ['Check recovery memos against Malkhana deposit entries.', 'Verify road certificate dispatch dates.', 'Use chain-of-custody gaps as bail grounds where relevant.'],
    documentsHandledEn: ['Malkhana Register No. 19', 'Road certificate', 'Recovery memo (Fard Baramadgi)'],
    advocateTipEn: 'A mismatch between seizure time and Malkhana deposit time can support a bail argument on recovery.',
    localityCounterDetailsVerified: false,
    localityNote: LOCALITY_PENDING_NOTE,
    filingReady: false,
  },
  {
    id: 'p12-office-copying-agency',
    nameEn: 'Copying Agency (Certified Copies Branch)',
    namePa: 'ਨਕਲ ਏਜੰਸੀ (ਤਸਦੀਕਸ਼ੁਦਾ ਨਕਲ ਸ਼ਾਖਾ)',
    nameHi: 'नकल एजेंसी (प्रमाणित प्रति शाखा)',
    localities: ['sangrur', 'sunam', 'phhc'],
    roleEn: 'Issues certified copies of remand orders, bail orders and order sheets needed for subsequent bail applications, revisions and High Court CRM-M petitions.',
    rolePa: 'ਅਗਲੀਆਂ ਜ਼ਮਾਨਤ ਅਰਜ਼ੀਆਂ, ਨਿਗਰਾਨੀ ਅਤੇ ਹਾਈ ਕੋਰਟ CRM-M ਪਟੀਸ਼ਨਾਂ ਲਈ ਲੋੜੀਂਦੇ ਰਿਮਾਂਡ ਹੁਕਮਾਂ, ਜ਼ਮਾਨਤ ਹੁਕਮਾਂ ਅਤੇ ਹੁਕਮ-ਪੱਤਰਾਂ ਦੀਆਂ ਤਸਦੀਕਸ਼ੁਦਾ ਨਕਲਾਂ ਜਾਰੀ ਕਰਦੀ ਹੈ।',
    roleHi: 'अगले जमानत आवेदनों, पुनरीक्षण और उच्च न्यायालय CRM-M याचिकाओं के लिए आवश्यक रिमांड आदेशों, जमानत आदेशों एवं आदेश-पत्रों की प्रमाणित प्रतियां जारी करती है।',
    bailWorkflowTouchpointsEn: ['Apply for certified copy of previous bail dismissal order.', 'Obtain remand order copies to prove first remand date.', 'Annex certified copies to Sessions/High Court bail petitions.'],
    documentsHandledEn: ['Certified copy application', 'Certified bail/remand orders'],
    advocateTipEn: 'Apply early for certified copies of earlier bail orders to disclose them in the next application.',
    localityCounterDetailsVerified: false,
    localityNote: LOCALITY_PENDING_NOTE,
    filingReady: false,
  },
  {
    id: 'p12-office-surety-bond-desk',
    nameEn: 'Surety & Bail Bond Desk',
    namePa: 'ਜ਼ਮਾਨਤੀ ਅਤੇ ਜ਼ਮਾਨਤ ਬਾਂਡ ਡੈਸਕ',
    nameHi: 'जमानतदार एवं जमानत बांड डेस्क',
    localities: ['sangrur', 'sunam', 'phhc'],
    roleEn: 'Receives bail and surety bonds with solvency proof (Jamabandi, RC, identity documents), checks them against the bail order conditions, and forwards verified bonds for release Robkar.',
    rolePa: 'ਸਮਰੱਥਾ ਸਬੂਤ (ਜਮ੍ਹਾਂਬੰਦੀ, ਆਰ.ਸੀ., ਪਛਾਣ ਦਸਤਾਵੇਜ਼) ਨਾਲ ਜ਼ਮਾਨਤ ਅਤੇ ਜ਼ਮਾਨਤੀ ਬਾਂਡ ਲੈਂਦਾ ਹੈ, ਉਨ੍ਹਾਂ ਨੂੰ ਜ਼ਮਾਨਤ ਹੁਕਮ ਦੀਆਂ ਸ਼ਰਤਾਂ ਨਾਲ ਮਿਲਾਉਂਦਾ ਹੈ ਅਤੇ ਤਸਦੀਕਸ਼ੁਦਾ ਬਾਂਡ ਰਿਹਾਈ ਰੋਬਕਾਰ ਲਈ ਭੇਜਦਾ ਹੈ।',
    roleHi: 'हैसियत प्रमाण (जमाबंदी, आरसी, पहचान दस्तावेज) के साथ जमानत एवं जमानतदार बांड लेता है, उन्हें जमानत आदेश की शर्तों से मिलाता है और सत्यापित बांड रिहाई रोबकार के लिए भेजता है।',
    bailWorkflowTouchpointsEn: ['Prepare bonds matching bail order amount and conditions.', 'Submit surety solvency proof and identity documents.', 'Follow up verification and Robkar dispatch to jail.'],
    documentsHandledEn: ['Bail bond', 'Surety bond', 'Jamabandi / solvency proof', 'Identity documents'],
    advocateTipEn: 'Check whether the accused is in custody in any other case before relying on the Robkar for release.',
    localityCounterDetailsVerified: false,
    localityNote: LOCALITY_PENDING_NOTE,
    filingReady: false,
  },
];

export const PHASE12_STATUTORY_CROSSWALK: readonly Phase12StatutoryCrosswalkRow[] = [
  {
    id: 'p12-cw-58',
    topic: 'Production of Arrested Person within 24 Hours',
    bnssOrBnsProvision: 'BNSS 2023 s. 58',
    crpcOrIpcProvision: 'CrPC 1973 s. 57',
    correspondenceCategory: 'equivalent',
    practicalDifferenceEn: 'Retains the rule that an arrested person cannot be detained beyond 24 hours excluding journey time without Magistrate authority.',
    practicalDifferencePa: 'ਇਹ ਨਿਯਮ ਬਰਕਰਾਰ ਹੈ ਕਿ ਗ੍ਰਿਫ਼ਤਾਰ ਵਿਅਕਤੀ ਨੂੰ ਮੈਜਿਸਟ੍ਰੇਟ ਦੀ ਇਜਾਜ਼ਤ ਬਿਨਾਂ ਸਫ਼ਰ ਦਾ ਸਮਾਂ ਛੱਡ ਕੇ 24 ਘੰਟਿਆਂ ਤੋਂ ਵੱਧ ਹਿਰਾਸਤ ਵਿੱਚ ਨਹੀਂ ਰੱਖਿਆ ਜਾ ਸਕਦਾ।',
    practicalDifferenceHi: 'यह नियम बरकरार है कि गिरफ्तार व्यक्ति को मजिस्ट्रेट की अनुमति बिना यात्रा समय छोड़कर 24 घंटे से अधिक हिरासत में नहीं रखा जा सकता।',
  },
  {
    id: 'p12-cw-187',
    topic: 'Remand, Police / Judicial Custody & Default Bail',
    bnssOrBnsProvision: 'BNSS 2023 s. 187',
    crpcOrIpcProvision: 'CrPC 1973 s. 167',
    correspondenceCategory: 'partial_correspondence',
    practicalDifferenceEn: 'Keeps 60/90-day default bail but allows 15 days police custody in whole or in parts during the first 40 or 60 days of the detention period.',
    practicalDifferencePa: '60/90-ਦਿਨਾਂ ਦੀ ਡਿਫਾਲਟ ਜ਼ਮਾਨਤ ਬਰਕਰਾਰ ਹੈ ਪਰ ਹਿਰਾਸਤ ਦੇ ਪਹਿਲੇ 40 ਜਾਂ 60 ਦਿਨਾਂ ਦੌਰਾਨ 15 ਦਿਨਾਂ ਦੀ ਪੁਲਿਸ ਹਿਰਾਸਤ ਇਕੱਠੀ ਜਾਂ ਹਿੱਸਿਆਂ ਵਿੱਚ ਦੀ ਇਜਾਜ਼ਤ ਹੈ।',
    practicalDifferenceHi: '60/90-दिन की डिफॉल्ट जमानत बरकरार है पर हिरासत के पहले 40 या 60 दिनों के दौरान 15 दिन की पुलिस हिरासत एक साथ या भागों में दी जा सकती है।',
  },
  {
    id: 'p12-cw-478',
    topic: 'Bail in Bailable Offences & Indigent Accused',
    bnssOrBnsProvision: 'BNSS 2023 s. 478',
    crpcOrIpcProvision: 'CrPC 1973 s. 436',
    correspondenceCategory: 'partial_correspondence',
    practicalDifferenceEn: 'Bail in bailable offences remains a right; BNSS adds an express explanation treating an indigent person unable to furnish surety as indigent for release on personal bond.',
    practicalDifferencePa: 'ਜ਼ਮਾਨਤਯੋਗ ਅਪਰਾਧਾਂ ਵਿੱਚ ਜ਼ਮਾਨਤ ਅਧਿਕਾਰ ਬਰਕਰਾਰ ਹੈ; BNSS ਨੇ ਜ਼ਮਾਨਤੀ ਨਾ ਦੇ ਸਕਣ ਵਾਲੇ ਗਰੀਬ ਵਿਅਕਤੀ ਨੂੰ ਨਿੱਜੀ ਬਾਂਡ ਉੱਤੇ ਰਿਹਾਈ ਲਈ ਗਰੀਬ ਮੰਨਣ ਦੀ ਸਪਸ਼ਟ ਵਿਆਖਿਆ ਜੋੜੀ ਹੈ।',
    practicalDifferenceHi: 'जमानतीय अपराधों में जमानत अधिकार बरकरार है; BNSS ने जमानतदार न दे सकने वाले निर्धन व्यक्ति को निजी बांड पर रिहाई हेतु निर्धन मानने का स्पष्ट स्पष्टीकरण जोड़ा है।',
  },
  {
    id: 'p12-cw-482',
    topic: 'Anticipatory Bail',
    bnssOrBnsProvision: 'BNSS 2023 s. 482',
    crpcOrIpcProvision: 'CrPC 1973 s. 438',
    correspondenceCategory: 'partial_correspondence',
    practicalDifferenceEn: 'Concurrent Sessions Court and High Court jurisdiction retained; several factors and conditions listed in CrPC s. 438 are not reproduced in the BNSS text.',
    practicalDifferencePa: 'ਸੈਸ਼ਨ ਅਦਾਲਤ ਅਤੇ ਹਾਈ ਕੋਰਟ ਦਾ ਸਾਂਝਾ ਅਧਿਕਾਰ ਬਰਕਰਾਰ ਹੈ; CrPC ਧਾਰਾ 438 ਵਿੱਚ ਦਰਜ ਕਈ ਕਾਰਕ ਅਤੇ ਸ਼ਰਤਾਂ BNSS ਪਾਠ ਵਿੱਚ ਦੁਹਰਾਈਆਂ ਨਹੀਂ ਗਈਆਂ।',
    practicalDifferenceHi: 'सत्र न्यायालय एवं उच्च न्यायालय का समवर्ती क्षेत्राधिकार बरकरार है; CrPC धारा 438 में दर्ज कई कारक एवं शर्तें BNSS पाठ में दोहराई नहीं गईं।',
  },
  {
    id: 'p12-cw-483',
    topic: 'Special Powers of High Court / Sessions Court regarding Bail',
    bnssOrBnsProvision: 'BNSS 2023 s. 483',
    crpcOrIpcProvision: 'CrPC 1973 s. 439',
    correspondenceCategory: 'equivalent',
    practicalDifferenceEn: 'High Court and Court of Session retain power to grant bail, impose conditions and cancel bail substantially as under CrPC s. 439.',
    practicalDifferencePa: 'ਹਾਈ ਕੋਰਟ ਅਤੇ ਸੈਸ਼ਨ ਅਦਾਲਤ ਕੋਲ ਜ਼ਮਾਨਤ ਦੇਣ, ਸ਼ਰਤਾਂ ਲਾਉਣ ਅਤੇ ਜ਼ਮਾਨਤ ਰੱਦ ਕਰਨ ਦੀ ਸ਼ਕਤੀ ਲਗਭਗ CrPC ਧਾਰਾ 439 ਵਾਂਗ ਬਰਕਰਾਰ ਹੈ।',
    practicalDifferenceHi: 'उच्च न्यायालय एवं सत्र न्यायालय के पास जमानत देने, शर्तें लगाने एवं जमानत रद्द करने की शक्ति लगभग CrPC धारा 439 जैसी बरकरार है।',
  },
  {
    id: 'p12-cw-staggered',
    topic: 'Staggered Police Custody Window (in Parts)',
    bnssOrBnsProvision: 'BNSS 2023 s. 187(2) — police custody in whole or in parts',
    crpcOrIpcProvision: 'No direct CrPC 1973 counterpart (police custody confined to first 15 days)',
    correspondenceCategory: 'newly_introduced',
    practicalDifferenceEn: 'Newly permits police custody to be authorised in parts later in the investigation, within the first 40/60 days, subject to the 15-day aggregate cap.',
    practicalDifferencePa: 'ਨਵੀਂ ਵਿਵਸਥਾ ਅਨੁਸਾਰ ਪੁਲਿਸ ਹਿਰਾਸਤ ਜਾਂਚ ਦੇ ਬਾਅਦ ਦੇ ਪੜਾਅ ਵਿੱਚ, ਪਹਿਲੇ 40/60 ਦਿਨਾਂ ਅੰਦਰ, 15 ਦਿਨਾਂ ਦੀ ਕੁੱਲ ਹੱਦ ਦੇ ਅਧੀਨ ਹਿੱਸਿਆਂ ਵਿੱਚ ਦਿੱਤੀ ਜਾ ਸਕਦੀ ਹੈ।',
    practicalDifferenceHi: 'नई व्यवस्था के अनुसार पुलिस हिरासत जांच के बाद के चरण में, पहले 40/60 दिनों के भीतर, 15 दिन की कुल सीमा के अधीन भागों में दी जा सकती है।',
  },
  {
    id: 'p12-cw-first15',
    topic: 'Police Custody Only Within First 15 Days of Remand (Old Rule)',
    bnssOrBnsProvision: 'Not retained in BNSS 2023 s. 187(2) (replaced by staggered window)',
    crpcOrIpcProvision: 'CrPC 1973 s. 167(2) — police custody limited to first 15 days',
    correspondenceCategory: 'repealed',
    practicalDifferenceEn: 'The earlier restriction confining police custody to the first fifteen days following arrest/remand is not carried into BNSS; it applies only to pre-01 July 2024 matters under transitional rules.',
    practicalDifferencePa: 'ਗ੍ਰਿਫ਼ਤਾਰੀ/ਰਿਮਾਂਡ ਤੋਂ ਬਾਅਦ ਪਹਿਲੇ ਪੰਦਰਾਂ ਦਿਨਾਂ ਤੱਕ ਪੁਲਿਸ ਹਿਰਾਸਤ ਸੀਮਤ ਕਰਨ ਵਾਲੀ ਪੁਰਾਣੀ ਰੋਕ BNSS ਵਿੱਚ ਨਹੀਂ ਲਿਆਂਦੀ ਗਈ; ਇਹ ਸੰਕ੍ਰਮਣ ਨਿਯਮਾਂ ਅਧੀਨ ਸਿਰਫ਼ 01 ਜੁਲਾਈ 2024 ਤੋਂ ਪਹਿਲਾਂ ਦੇ ਮਾਮਲਿਆਂ ਉੱਤੇ ਲਾਗੂ ਹੈ।',
    practicalDifferenceHi: 'गिरफ्तारी/रिमांड के बाद पहले पंद्रह दिनों तक पुलिस हिरासत सीमित करने वाली पुरानी रोक BNSS में नहीं लाई गई; यह संक्रमण नियमों के तहत केवल 01 जुलाई 2024 से पहले के मामलों पर लागू है।',
  },
];

export const PHASE12_ASSESSMENT_QUESTIONS: readonly Phase12AssessmentQuestion[] = [
  {
    id: 'p12-q1-production-24h',
    stageId: 'p12-stage-1-arrest-production',
    promptEn: 'Within what period, excluding journey time, must an arrested person be produced before a Magistrate (BNSS s. 58)?',
    promptPa: 'ਸਫ਼ਰ ਦਾ ਸਮਾਂ ਛੱਡ ਕੇ, ਗ੍ਰਿਫ਼ਤਾਰ ਵਿਅਕਤੀ ਨੂੰ ਕਿੰਨੀ ਮਿਆਦ ਅੰਦਰ ਮੈਜਿਸਟ੍ਰੇਟ ਅੱਗੇ ਪੇਸ਼ ਕਰਨਾ ਲਾਜ਼ਮੀ ਹੈ (BNSS ਧਾਰਾ 58)?',
    promptHi: 'यात्रा समय छोड़कर, गिरफ्तार व्यक्ति को कितनी अवधि के भीतर मजिस्ट्रेट के समक्ष पेश करना अनिवार्य है (BNSS धारा 58)?',
    options: [
      { id: 'a', labelEn: 'Within 12 hours', labelPa: '12 ਘੰਟਿਆਂ ਅੰਦਰ', labelHi: '12 घंटे के भीतर' },
      { id: 'b', labelEn: 'Within 24 hours', labelPa: '24 ਘੰਟਿਆਂ ਅੰਦਰ', labelHi: '24 घंटे के भीतर' },
      { id: 'c', labelEn: 'Within 48 hours', labelPa: '48 ਘੰਟਿਆਂ ਅੰਦਰ', labelHi: '48 घंटे के भीतर' },
      { id: 'd', labelEn: 'Within 7 days', labelPa: '7 ਦਿਨਾਂ ਅੰਦਰ', labelHi: '7 दिनों के भीतर' },
    ],
    correctOptionId: 'b',
    rationaleEn: 'BNSS s. 58 prohibits detention beyond 24 hours exclusive of journey time without a Magistrate order under s. 187.',
    rationalePa: 'BNSS ਧਾਰਾ 58 ਧਾਰਾ 187 ਅਧੀਨ ਮੈਜਿਸਟ੍ਰੇਟ ਹੁਕਮ ਬਿਨਾਂ ਸਫ਼ਰ ਦਾ ਸਮਾਂ ਛੱਡ ਕੇ 24 ਘੰਟਿਆਂ ਤੋਂ ਵੱਧ ਹਿਰਾਸਤ ਉੱਤੇ ਰੋਕ ਲਾਉਂਦੀ ਹੈ।',
    rationaleHi: 'BNSS धारा 58 धारा 187 के तहत मजिस्ट्रेट आदेश बिना यात्रा समय छोड़कर 24 घंटे से अधिक हिरासत पर रोक लगाती है।',
    statutoryRef: 'BNSS 2023 s. 58',
  },
  {
    id: 'p12-q2-police-custody-window',
    stageId: 'p12-stage-2-remand-custody',
    promptEn: 'Under BNSS s. 187(2), what is the maximum aggregate period of police custody that may be authorised?',
    promptPa: 'BNSS ਧਾਰਾ 187(2) ਅਧੀਨ, ਪੁਲਿਸ ਹਿਰਾਸਤ ਦੀ ਵੱਧ ਤੋਂ ਵੱਧ ਕੁੱਲ ਮਿਆਦ ਕਿੰਨੀ ਹੋ ਸਕਦੀ ਹੈ?',
    promptHi: 'BNSS धारा 187(2) के तहत, पुलिस हिरासत की अधिकतम कुल अवधि कितनी हो सकती है?',
    options: [
      { id: 'a', labelEn: '7 days', labelPa: '7 ਦਿਨ', labelHi: '7 दिन' },
      { id: 'b', labelEn: '40 days', labelPa: '40 ਦਿਨ', labelHi: '40 दिन' },
      { id: 'c', labelEn: '15 days (in whole or in parts)', labelPa: '15 ਦਿਨ (ਇਕੱਠੇ ਜਾਂ ਹਿੱਸਿਆਂ ਵਿੱਚ)', labelHi: '15 दिन (एक साथ या भागों में)' },
      { id: 'd', labelEn: '60 days', labelPa: '60 ਦਿਨ', labelHi: '60 दिन' },
    ],
    correctOptionId: 'c',
    rationaleEn: 'Police custody may total up to 15 days, authorised in whole or in parts within the first 40 or 60 days.',
    rationalePa: 'ਪੁਲਿਸ ਹਿਰਾਸਤ ਕੁੱਲ 15 ਦਿਨਾਂ ਤੱਕ ਹੋ ਸਕਦੀ ਹੈ, ਜੋ ਪਹਿਲੇ 40 ਜਾਂ 60 ਦਿਨਾਂ ਅੰਦਰ ਇਕੱਠੀ ਜਾਂ ਹਿੱਸਿਆਂ ਵਿੱਚ ਦਿੱਤੀ ਜਾਂਦੀ ਹੈ।',
    rationaleHi: 'पुलिस हिरासत कुल 15 दिन तक हो सकती है, जो पहले 40 या 60 दिनों के भीतर एक साथ या भागों में दी जाती है।',
    statutoryRef: 'BNSS 2023 s. 187(2)',
  },
  {
    id: 'p12-q3-default-bail-187',
    stageId: 'p12-stage-3-default-bail',
    promptEn: 'For an offence punishable with imprisonment up to 7 years, after how many days of custody does default bail arise if no police report is filed (BNSS s. 187(3))?',
    promptPa: '7 ਸਾਲ ਤੱਕ ਕੈਦ ਨਾਲ ਸਜ਼ਾਯੋਗ ਅਪਰਾਧ ਵਿੱਚ, ਜੇ ਪੁਲਿਸ ਰਿਪੋਰਟ ਦਾਇਰ ਨਾ ਹੋਵੇ ਤਾਂ ਹਿਰਾਸਤ ਦੇ ਕਿੰਨੇ ਦਿਨਾਂ ਬਾਅਦ ਡਿਫਾਲਟ ਜ਼ਮਾਨਤ ਬਣਦੀ ਹੈ (BNSS ਧਾਰਾ 187(3))?',
    promptHi: '7 वर्ष तक कारावास से दंडनीय अपराध में, यदि पुलिस रिपोर्ट दाखिल न हो तो हिरासत के कितने दिनों बाद डिफॉल्ट जमानत बनती है (BNSS धारा 187(3))?',
    options: [
      { id: 'a', labelEn: '60 days', labelPa: '60 ਦਿਨ', labelHi: '60 दिन' },
      { id: 'b', labelEn: '90 days', labelPa: '90 ਦਿਨ', labelHi: '90 दिन' },
      { id: 'c', labelEn: '15 days', labelPa: '15 ਦਿਨ', labelHi: '15 दिन' },
      { id: 'd', labelEn: '180 days', labelPa: '180 ਦਿਨ', labelHi: '180 दिन' },
    ],
    correctOptionId: 'a',
    rationaleEn: 'The 90-day limit applies to offences punishable with death, life imprisonment or imprisonment for not less than 10 years; otherwise the limit is 60 days.',
    rationalePa: '90 ਦਿਨਾਂ ਦੀ ਮਿਆਦ ਮੌਤ, ਉਮਰ ਕੈਦ ਜਾਂ ਘੱਟੋ-ਘੱਟ 10 ਸਾਲ ਕੈਦ ਨਾਲ ਸਜ਼ਾਯੋਗ ਅਪਰਾਧਾਂ ਲਈ ਹੈ; ਬਾਕੀ ਮਾਮਲਿਆਂ ਵਿੱਚ ਮਿਆਦ 60 ਦਿਨ ਹੈ।',
    rationaleHi: '90 दिन की अवधि मृत्यु, आजीवन कारावास या कम से कम 10 वर्ष कारावास से दंडनीय अपराधों के लिए है; अन्य मामलों में अवधि 60 दिन है।',
    statutoryRef: 'BNSS 2023 s. 187(3)',
  },
  {
    id: 'p12-q4-anticipatory-482',
    stageId: 'p12-stage-5-anticipatory-sessions-hc-bail',
    promptEn: 'Which BNSS provision governs anticipatory bail (direction for bail to a person apprehending arrest), corresponding to CrPC s. 438?',
    promptPa: 'ਗ੍ਰਿਫ਼ਤਾਰੀ ਦਾ ਡਰ ਰੱਖਣ ਵਾਲੇ ਵਿਅਕਤੀ ਲਈ ਅਗਾਊਂ ਜ਼ਮਾਨਤ ਕਿਹੜੀ BNSS ਧਾਰਾ ਅਧੀਨ ਹੈ, ਜੋ CrPC ਧਾਰਾ 438 ਦੇ ਬਰਾਬਰ ਹੈ?',
    promptHi: 'गिरफ्तारी की आशंका वाले व्यक्ति के लिए अग्रिम जमानत किस BNSS धारा के तहत है, जो CrPC धारा 438 के समरूप है?',
    options: [
      { id: 'a', labelEn: 'BNSS s. 478', labelPa: 'BNSS ਧਾਰਾ 478', labelHi: 'BNSS धारा 478' },
      { id: 'b', labelEn: 'BNSS s. 480', labelPa: 'BNSS ਧਾਰਾ 480', labelHi: 'BNSS धारा 480' },
      { id: 'c', labelEn: 'BNSS s. 483', labelPa: 'BNSS ਧਾਰਾ 483', labelHi: 'BNSS धारा 483' },
      { id: 'd', labelEn: 'BNSS s. 482', labelPa: 'BNSS ਧਾਰਾ 482', labelHi: 'BNSS धारा 482' },
    ],
    correctOptionId: 'd',
    rationaleEn: 'BNSS s. 482 corresponds to CrPC s. 438 (anticipatory bail); BNSS s. 483 corresponds to CrPC s. 439.',
    rationalePa: 'BNSS ਧਾਰਾ 482, CrPC ਧਾਰਾ 438 (ਅਗਾਊਂ ਜ਼ਮਾਨਤ) ਦੇ ਬਰਾਬਰ ਹੈ; BNSS ਧਾਰਾ 483, CrPC ਧਾਰਾ 439 ਦੇ ਬਰਾਬਰ ਹੈ।',
    rationaleHi: 'BNSS धारा 482, CrPC धारा 438 (अग्रिम जमानत) के समरूप है; BNSS धारा 483, CrPC धारा 439 के समरूप है।',
    statutoryRef: 'BNSS 2023 s. 482',
  },
  {
    id: 'p12-q5-robkar-office',
    stageId: 'p12-stage-6-court-offices-robkar',
    promptEn: 'In a Punjab District Court, which court office maintains the judicial file, verifies bail bonds and prepares the release Robkar?',
    promptPa: 'ਪੰਜਾਬ ਦੀ ਜ਼ਿਲ੍ਹਾ ਅਦਾਲਤ ਵਿੱਚ ਕਿਹੜਾ ਅਦਾਲਤੀ ਦਫ਼ਤਰ ਨਿਆਂਇਕ ਫ਼ਾਈਲ ਰੱਖਦਾ ਹੈ, ਜ਼ਮਾਨਤ ਬਾਂਡ ਤਸਦੀਕ ਕਰਦਾ ਹੈ ਅਤੇ ਰਿਹਾਈ ਰੋਬਕਾਰ ਤਿਆਰ ਕਰਦਾ ਹੈ?',
    promptHi: 'पंजाब के जिला न्यायालय में कौन सा न्यायालय कार्यालय न्यायिक फाइल रखता है, जमानत बांड सत्यापित करता है और रिहाई रोबकार तैयार करता है?',
    options: [
      { id: 'a', labelEn: 'Copying Agency', labelPa: 'ਨਕਲ ਏਜੰਸੀ', labelHi: 'नकल एजेंसी' },
      { id: 'b', labelEn: 'Criminal Ahlmad', labelPa: 'ਫ਼ੌਜਦਾਰੀ ਅਹਿਲਮਦ', labelHi: 'आपराधिक अहलमद' },
      { id: 'c', labelEn: 'Police Station Malkhana', labelPa: 'ਥਾਣਾ ਮਾਲਖ਼ਾਨਾ', labelHi: 'थाना मालखाना' },
      { id: 'd', labelEn: 'Facilitation Centre only', labelPa: 'ਸਿਰਫ਼ ਸਹੂਲਤ ਕੇਂਦਰ', labelHi: 'केवल सुविधा केंद्र' },
    ],
    correctOptionId: 'b',
    rationaleEn: 'The Criminal Ahlmad keeps the judicial file and bonds and prepares the release warrant (Robkar) after bond verification.',
    rationalePa: 'ਫ਼ੌਜਦਾਰੀ ਅਹਿਲਮਦ ਨਿਆਂਇਕ ਫ਼ਾਈਲ ਅਤੇ ਬਾਂਡ ਰੱਖਦਾ ਹੈ ਅਤੇ ਬਾਂਡ ਤਸਦੀਕ ਤੋਂ ਬਾਅਦ ਰਿਹਾਈ ਵਾਰੰਟ (ਰੋਬਕਾਰ) ਤਿਆਰ ਕਰਦਾ ਹੈ।',
    rationaleHi: 'आपराधिक अहलमद न्यायिक फाइल एवं बांड रखता है और बांड सत्यापन के बाद रिहाई वारंट (रोबकार) तैयार करता है।',
    statutoryRef: 'BNSS 2023 ss. 484–486 (bond & release practice)',
  },
];

export interface Phase12AssessmentFeedback {
  questionId: string;
  selectedOptionId: string | null;
  correctOptionId: string;
  isCorrect: boolean;
  statutoryRef: string;
  rationaleEn: string;
  rationalePa: string;
  rationaleHi: string;
}

export interface Phase12AssessmentResult {
  score: number;
  total: number;
  percentage: number;
  masteryBand: 'proficient' | 'developing' | 'needs_review';
  feedback: Phase12AssessmentFeedback[];
  filingReady: false;
  requiresAdvocateVerification: true;
  externalPaidAiEnabled: false;
  paymentsEnabled: false;
  realClientDataProcessingEnabled: false;
}

export function evaluatePhase12Assessment(
  answers: Record<string, string | undefined>
): Phase12AssessmentResult {
  let score = 0;
  const feedback: Phase12AssessmentFeedback[] = PHASE12_ASSESSMENT_QUESTIONS.map((q) => {
    const selected = answers[q.id] ?? null;
    const isCorrect = selected === q.correctOptionId;
    if (isCorrect) score += 1;
    return {
      questionId: q.id,
      selectedOptionId: selected,
      correctOptionId: q.correctOptionId,
      isCorrect,
      statutoryRef: q.statutoryRef,
      rationaleEn: q.rationaleEn,
      rationalePa: q.rationalePa,
      rationaleHi: q.rationaleHi,
    };
  });
  const total = PHASE12_ASSESSMENT_QUESTIONS.length;
  const percentage = Math.round((score / total) * 100);
  const masteryBand: Phase12AssessmentResult['masteryBand'] =
    percentage >= 80 ? 'proficient' : percentage >= 40 ? 'developing' : 'needs_review';
  return {
    score,
    total,
    percentage,
    masteryBand,
    feedback,
    filingReady: false,
    requiresAdvocateVerification: true,
    externalPaidAiEnabled: false,
    paymentsEnabled: false,
    realClientDataProcessingEnabled: false,
  };
}

// ---------------------------------------------------------------------------
// Default bail (BNSS 187(3) / CrPC 167(2)) study timeline calculator
// ---------------------------------------------------------------------------

const DAY_MS = 24 * 60 * 60 * 1000;

function parseIsoDateUtc(value: unknown): number | null {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const [y, m, d] = value.split('-').map((p) => Number(p));
  const ts = Date.UTC(y, m - 1, d);
  const dt = new Date(ts);
  if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== m - 1 || dt.getUTCDate() !== d) return null;
  return ts;
}

function toIsoDate(ts: number): string {
  return new Date(ts).toISOString().slice(0, 10);
}

export interface Phase12DefaultBailTimelineInput {
  firstRemandDate: unknown;
  statutoryLimitDays: unknown;
  asOfDate?: unknown;
}

export interface Phase12DefaultBailTimeline {
  firstRemandDate: string;
  statutoryLimitDays: 60 | 90;
  dayCountingConvention: 'first_remand_date_is_day_1';
  statutoryPeriodLastDay: string;
  defaultBailAvailableFrom: string;
  asOfDate: string;
  custodyDayCountAsOf: number;
  daysRemaining: number;
  statutoryPeriodExpired: boolean;
  policeCustodyWindowDays: 40 | 60;
  policeCustodyAggregateCapDays: 15;
  studyNoteEn: string;
  filingReady: false;
  requiresAdvocateVerification: true;
}

export type Phase12DefaultBailTimelineResult =
  | { ok: true; httpStatus: 200; timeline: Phase12DefaultBailTimeline }
  | { ok: false; httpStatus: 422; code: string; error: string };

export function computePhase12DefaultBailTimeline(
  input: Phase12DefaultBailTimelineInput
): Phase12DefaultBailTimelineResult {
  const first = parseIsoDateUtc(input.firstRemandDate);
  if (first === null) {
    return {
      ok: false,
      httpStatus: 422,
      code: 'INVALID_FIRST_REMAND_DATE',
      error: 'firstRemandDate must be a valid calendar date in YYYY-MM-DD format.',
    };
  }
  const limit = Number(input.statutoryLimitDays);
  if (limit !== 60 && limit !== 90) {
    return {
      ok: false,
      httpStatus: 422,
      code: 'INVALID_STATUTORY_LIMIT',
      error: 'statutoryLimitDays must be 60 or 90 (BNSS s. 187(3) study limits).',
    };
  }
  let asOf: number;
  if (input.asOfDate === undefined || input.asOfDate === null || input.asOfDate === '') {
    const now = new Date();
    asOf = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  } else {
    const parsed = parseIsoDateUtc(input.asOfDate);
    if (parsed === null) {
      return {
        ok: false,
        httpStatus: 422,
        code: 'INVALID_AS_OF_DATE',
        error: 'asOfDate must be a valid calendar date in YYYY-MM-DD format.',
      };
    }
    asOf = parsed;
  }
  if (asOf < first) {
    return {
      ok: false,
      httpStatus: 422,
      code: 'AS_OF_BEFORE_FIRST_REMAND',
      error: 'asOfDate cannot be earlier than the first remand date.',
    };
  }

  const lastDay = first + (limit - 1) * DAY_MS;
  const availableFrom = first + limit * DAY_MS;
  const custodyDayCountAsOf = Math.round((asOf - first) / DAY_MS) + 1;
  const expired = asOf > lastDay;
  const daysRemaining = Math.max(0, limit - custodyDayCountAsOf);

  return {
    ok: true,
    httpStatus: 200,
    timeline: {
      firstRemandDate: toIsoDate(first),
      statutoryLimitDays: limit,
      dayCountingConvention: 'first_remand_date_is_day_1',
      statutoryPeriodLastDay: toIsoDate(lastDay),
      defaultBailAvailableFrom: toIsoDate(availableFrom),
      asOfDate: toIsoDate(asOf),
      custodyDayCountAsOf,
      daysRemaining,
      statutoryPeriodExpired: expired,
      policeCustodyWindowDays: limit === 60 ? 40 : 60,
      policeCustodyAggregateCapDays: 15,
      studyNoteEn:
        'Study aid only: counts the first remand date as Day 1. Whether default bail survives depends on filing of a complete police report and the timing of the bail application; verify with the custody certificate, Ahlmad endorsements and current precedent with advocate review.',
      filingReady: false,
      requiresAdvocateVerification: true,
    },
  };
}

// ---------------------------------------------------------------------------
// Study brief compiler
// ---------------------------------------------------------------------------

export interface CompilePhase12StudyBriefInput {
  stageIds: string[];
  officeIds?: string[];
  studyNote?: string;
  language?: 'en' | 'pa' | 'hi' | 'bilingual';
  filingReady?: boolean;
  persistClientNoteUnencrypted?: boolean;
}

export interface Phase12CompiledBrief {
  generatedAt: string;
  language: 'en' | 'pa' | 'hi' | 'bilingual';
  filingReady: false;
  requiresAdvocateVerification: true;
  advocateVerificationBanner: string;
  stagesIncluded: Array<{
    id: string;
    stageNumber: number;
    titleEn: string;
    titlePa: string;
    titleHi: string;
    bnssProvision: string;
    crpcProvision: string;
    correspondenceCategory: StatutoryCorrespondenceCategory;
    checklistEn: string[];
  }>;
  officesIncluded: Array<{
    id: string;
    nameEn: string;
    namePa: string;
    nameHi: string;
    roleEn: string;
    localityNote: string;
  }>;
  studyNote: string;
}

export type CompilePhase12StudyBriefResult =
  | { ok: true; httpStatus: 200; brief: Phase12CompiledBrief }
  | { ok: false; httpStatus: 422; error: string; code: string };

export function compilePhase12StudyBrief(
  input: CompilePhase12StudyBriefInput
): CompilePhase12StudyBriefResult {
  if (input.filingReady === true) {
    return {
      ok: false,
      httpStatus: 422,
      code: 'FILING_READY_FORBIDDEN',
      error: 'Generated study briefs can never be marked filingReady=true. Advocate verification is mandatory.',
    };
  }
  if (input.persistClientNoteUnencrypted === true) {
    return {
      ok: false,
      httpStatus: 422,
      code: 'UNENCRYPTED_CLIENT_STORAGE_FORBIDDEN',
      error: 'Confidential client notes cannot be persisted in unencrypted localStorage.',
    };
  }
  const cleanNote = (input.studyNote ?? '').trim().slice(0, 2000);
  if (cleanNote.length > 0) {
    const pii = detectConfidentialOrPiiContent(cleanNote);
    if (pii.hasConfidentialOrPii) {
      return {
        ok: false,
        httpStatus: 422,
        code: 'CONFIDENTIAL_OR_PII_BLOCKED',
        error: `Blocked confidential/PII study note: ${pii.reasons.join(' ')}`,
      };
    }
  }
  const idSet = new Set(input.stageIds);
  const matched = CUSTODY_BAIL_JOURNEY_STAGES.filter((s) => idSet.has(s.id));
  if (matched.length === 0) {
    return {
      ok: false,
      httpStatus: 422,
      code: 'NO_VALID_STAGES_SELECTED',
      error: 'Select at least one valid Phase 12 Custody, Bail & Court Offices stage.',
    };
  }
  const officeSet = new Set(input.officeIds ?? []);
  const offices = PHASE12_COURT_OFFICE_DIRECTORY.filter((o) => officeSet.has(o.id));

  return {
    ok: true,
    httpStatus: 200,
    brief: {
      generatedAt: new Date().toISOString(),
      language: input.language ?? 'bilingual',
      filingReady: false,
      requiresAdvocateVerification: true,
      advocateVerificationBanner: PHASE12_POLICY_LOCKS.advocateVerificationBanner,
      stagesIncluded: matched.map((s) => ({
        id: s.id,
        stageNumber: s.stageNumber,
        titleEn: s.titleEn,
        titlePa: s.titlePa,
        titleHi: s.titleHi,
        bnssProvision: s.bnssProvision,
        crpcProvision: s.crpcProvision,
        correspondenceCategory: s.correspondenceCategory,
        checklistEn: s.checklistEn,
      })),
      officesIncluded: offices.map((o) => ({
        id: o.id,
        nameEn: o.nameEn,
        namePa: o.namePa,
        nameHi: o.nameHi,
        roleEn: o.roleEn,
        localityNote: o.localityNote,
      })),
      studyNote: cleanNote,
    },
  };
}

// ---------------------------------------------------------------------------
// Verification submission gate
// ---------------------------------------------------------------------------

export interface Phase12VerificationSubmissionInput {
  stageId: string;
  treatmentStatus?: string;
  filingReady?: boolean;
  officialUrlOnlyApproval?: boolean;
  officialSourceUrl?: string;
  persistClientNoteUnencrypted?: boolean;
  enableExternalPaidAi?: boolean;
  enableLivePayments?: boolean;
  enableRealClientData?: boolean;
  fourPartVerification?: FourPartVerificationRecord;
}

export type Phase12VerificationSubmissionResult =
  | { ok: true; httpStatus: 200; stageId: string; editorialStage: 'legal_review'; filingReady: false }
  | { ok: false; httpStatus: 422; code: string; error: string };

export function validatePhase12VerificationSubmission(
  input: Phase12VerificationSubmissionInput
): Phase12VerificationSubmissionResult {
  const stage = CUSTODY_BAIL_JOURNEY_STAGES.find((s) => s.id === input.stageId);
  if (!stage) {
    return { ok: false, httpStatus: 422, code: 'UNKNOWN_STAGE_ID', error: `Unknown Phase 12 stageId: ${input.stageId}` };
  }
  if (input.treatmentStatus === 'good_law') {
    return {
      ok: false,
      httpStatus: 422,
      code: 'GOOD_LAW_FORBIDDEN',
      error: 'Classification "good_law" is permanently forbidden. Use evidence-backed verification states only.',
    };
  }
  if (input.filingReady === true) {
    return { ok: false, httpStatus: 422, code: 'FILING_READY_FORBIDDEN', error: 'Phase 12 study records can never be marked filingReady=true.' };
  }
  if (input.officialUrlOnlyApproval === true) {
    return {
      ok: false,
      httpStatus: 422,
      code: 'OFFICIAL_URL_ONLY_INSUFFICIENT',
      error: 'An official-domain URL alone never verifies a legal claim. Complete all 4 verification parts.',
    };
  }
  if (input.persistClientNoteUnencrypted === true) {
    return {
      ok: false,
      httpStatus: 422,
      code: 'UNENCRYPTED_CLIENT_STORAGE_FORBIDDEN',
      error: 'Confidential client notes must never be stored in unencrypted localStorage.',
    };
  }
  if (input.enableExternalPaidAi === true || input.enableLivePayments === true || input.enableRealClientData === true) {
    return {
      ok: false,
      httpStatus: 422,
      code: 'HARD_LOCKED_CAPABILITY_FORBIDDEN',
      error: 'External paid AI, live payments, and real client-data processing are hard-disabled.',
    };
  }
  const fp = input.fourPartVerification;
  if (
    !fp ||
    !fp.documentVerified ||
    !fp.caseIdentityVerified ||
    !fp.relevantParagraphsVerified ||
    !fp.subsequentTreatmentChecked ||
    !Array.isArray(fp.verifiedParagraphRefs) ||
    !fp.verifiedParagraphRefs.length
  ) {
    return {
      ok: false,
      httpStatus: 422,
      code: 'INCOMPLETE_FOUR_PART_VERIFICATION',
      error: 'All 4 verification parts (document, identity, paragraphs, subsequent treatment) are required.',
    };
  }
  return { ok: true, httpStatus: 200, stageId: stage.id, editorialStage: 'legal_review', filingReady: false };
}
