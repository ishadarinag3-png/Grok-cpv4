import {
  OFFICIAL_LEGAL_DOMAINS,
  type EditorialStage,
  type FourPartVerificationRecord,
  type PrecedentTreatmentStatus,
  type StatutoryCorrespondenceCategory,
} from '@/lib/legal-verification';
import { detectConfidentialOrPiiContent } from '@/lib/storage-privacy-guard';

/**
 * Phase 11 — Complaint to Police Report (Subject Phase)
 *
 * Independent educational file-journey module for Punjab District Court criminal practice
 * (PS Sunam City / Sangrur Judicial Complex / Punjab & Haryana High Court).
 *
 * Mandatory Legal, Security & Ethics Locks:
 * - Zero fabricated real judgments, zero real client data (synthetic fictional file only).
 * - Never classify any provision/precedent as 'good_law'; require 4-part verification.
 * - Clearly distinguish equivalent, partial_correspondence, newly_introduced, and repealed.
 * - Never mark generated study briefs as filing-ready (filingReady: false).
 * - Block confidential client notes from unencrypted localStorage.
 * - Payments, live subscriptions, external paid AI, and real client data remain hard-disabled.
 */

export const PHASE11_POLICY_LOCKS = {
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
    'EDUCATIONAL STUDY BRIEF ONLY — NOT FILING-READY (filingReady: false). Verify every BNSS/BNS/BSA/CrPC/IPC provision and local Punjab Police Rule against official bare acts and Punjab & Haryana High Court orders before court use.',
} as const;

export interface Phase11OfficialSourceLocator {
  actTitle: string;
  sectionLocator: string;
  officialSourceUrl: string;
  officialDomain: (typeof OFFICIAL_LEGAL_DOMAINS)[number];
  fourPartStatus: 'pending_sole_owner_4_part_verification';
  note: string;
}

export interface Phase11SyntheticExcerpt {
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

export interface ComplaintJourneyStage {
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
  syntheticFileExcerpt: Phase11SyntheticExcerpt;
  officialSourceLocator: Phase11OfficialSourceLocator;
  editorialStage: EditorialStage;
  precedentTreatmentStatus: PrecedentTreatmentStatus;
  filingReady: false;
}

export interface Phase11StatutoryCrosswalkRow {
  id: string;
  topic: string;
  bnssOrBnsProvision: string;
  crpcOrIpcProvision: string;
  correspondenceCategory: StatutoryCorrespondenceCategory;
  practicalDifferenceEn: string;
  practicalDifferencePa: string;
  practicalDifferenceHi: string;
}

export interface Phase11AssessmentOption {
  id: 'a' | 'b' | 'c' | 'd';
  labelEn: string;
  labelPa: string;
  labelHi: string;
}

export interface Phase11AssessmentQuestion {
  id: string;
  stageId: string;
  promptEn: string;
  promptPa: string;
  promptHi: string;
  options: Phase11AssessmentOption[];
  correctOptionId: 'a' | 'b' | 'c' | 'd';
  rationaleEn: string;
  rationalePa: string;
  rationaleHi: string;
  statutoryRef: string;
}

export const PHASE11_STATUTORY_CROSSWALK: readonly Phase11StatutoryCrosswalkRow[] = [
  {
    id: 'p11-cw-173',
    topic: 'FIR, Zero FIR, e-FIR & Preliminary Enquiry',
    bnssOrBnsProvision: 'BNSS 2023 s. 173(1)–(4)',
    crpcOrIpcProvision: 'CrPC 1973 s. 154',
    correspondenceCategory: 'partial_correspondence',
    practicalDifferenceEn:
      'Codifies Zero FIR across jurisdictions, electronic FIR (signature within 3 days), and 14-day preliminary enquiry with DSP permission for 3–7 year offences.',
    practicalDifferencePa:
      'ਜ਼ੀਰੋ ਐਫ.ਆਈ.ਆਰ., ਈ-ਐਫ.ਆਈ.ਆਰ. (3 ਦਿਨਾਂ ਵਿੱਚ ਦਸਤਖ਼ਤ) ਅਤੇ 3–7 ਸਾਲ ਸਜ਼ਾ ਵਾਲੇ ਮਾਮਲਿਆਂ ਵਿੱਚ ਡੀ.ਐਸ.ਪੀ. ਮਨਜ਼ੂਰੀ ਨਾਲ 14-ਦਿਨਾਂ ਦੀ ਮੁੱਢਲੀ ਜਾਂਚ ਦਰਜ ਹੈ।',
    practicalDifferenceHi:
      'जीरो एफआईआर, ई-एफआईआर (3 दिन में हस्ताक्षर) और 3–7 वर्ष सजा वाले मामलों में डीएसपी अनुमति से 14 दिन की प्रारंभिक जांच शामिल है।',
  },
  {
    id: 'p11-cw-174',
    topic: 'Non-Cognizable Report (NCR) & Roznamcha Entry',
    bnssOrBnsProvision: 'BNSS 2023 s. 174',
    crpcOrIpcProvision: 'CrPC 1973 s. 155',
    correspondenceCategory: 'equivalent',
    practicalDifferenceEn:
      'Retains core prohibition on police investigation of non-cognizable offences without Magistrate order, while adding fortnightly forwarding of NCR diary report.',
    practicalDifferencePa:
      'ਮੈਜਿਸਟ੍ਰੇਟ ਦੇ ਹੁਕਮ ਬਿਨਾਂ ਗੈਰ-ਸੰਗੀਨ ਅਪਰਾਧ ਦੀ ਜਾਂਚ ਉੱਤੇ ਰੋਕ ਬਰਕਰਾਰ ਹੈ ਅਤੇ ਪੰਦਰਵਾੜੇ ਦੀ ਡਾਇਰੀ ਰਿਪੋਰਟ ਭੇਜਣ ਦਾ ਪ੍ਰਬੰਧ ਹੈ।',
    practicalDifferenceHi:
      'मजिस्ट्रेट के आदेश बिना असंज्ञेय अपराध की जांच पर रोक बरकरार है और पाक्षिक दैनिकी रिपोर्ट भेजने का प्रावधान है।',
  },
  {
    id: 'p11-cw-105',
    topic: 'Mandatory Audio-Video Recording of Search & Seizure',
    bnssOrBnsProvision: 'BNSS 2023 s. 105 & s. 176(3)',
    crpcOrIpcProvision: 'No direct CrPC 1973 counterpart',
    correspondenceCategory: 'newly_introduced',
    practicalDifferenceEn:
      'Introduces mandatory audio-video recording of search/seizure lists forwarded promptly to the Magistrate and mandatory forensic visits for offences punishable ≥ 7 years.',
    practicalDifferencePa:
      'ਤਲਾਸ਼ੀ ਅਤੇ ਜ਼ਬਤੀ ਸੂਚੀ ਦੀ ਲਾਜ਼ਮੀ ਆਡੀਓ-ਵੀਡੀਓ ਰਿਕਾਰਡਿੰਗ ਅਤੇ 7 ਸਾਲ ਜਾਂ ਵੱਧ ਸਜ਼ਾ ਵਾਲੇ ਅਪਰਾਧਾਂ ਵਿੱਚ ਫੋਰੈਂਸਿਕ ਟੀਮ ਦੀ ਲਾਜ਼ਮੀ ਹਾਜ਼ਰੀ ਨਵੀਂ ਜੋੜੀ ਗਈ ਹੈ।',
    practicalDifferenceHi:
      'तलाशी व जब्ती सूची की अनिवार्य ऑडियो-वीडियो रिकॉर्डिंग तथा 7 वर्ष या अधिक सजा वाले अपराधों में फोरेंसिक टीम का अनिवार्य दौरा नया जोड़ा गया है।',
  },
  {
    id: 'p11-cw-192',
    topic: 'Police Case Diary (Zimni) Maintenance',
    bnssOrBnsProvision: 'BNSS 2023 s. 192',
    crpcOrIpcProvision: 'CrPC 1973 s. 172',
    correspondenceCategory: 'equivalent',
    practicalDifferenceEn:
      'Preserves volume-bound, paginated day-to-day Case Diary (Zimni) entries and bar on accused calling for case diary except limited contradiction use.',
    practicalDifferencePa:
      'ਰੋਜ਼ਾਨਾ ਕੇਸ ਡਾਇਰੀ (ਜ਼ਿਮਨੀ) ਦੇ ਪੰਨੇ-ਬੱਧ ਰਿਕਾਰਡ ਅਤੇ ਮੁਲਜ਼ਮ ਵੱਲੋਂ ਡਾਇਰੀ ਮੰਗਣ ਉੱਤੇ ਸੀਮਤ ਰੋਕ ਪਹਿਲਾਂ ਵਾਂਗ ਕਾਇਮ ਹੈ।',
    practicalDifferenceHi:
      'दैनिक केस डायरी (जिमनी) के पृष्ठांकित अभिलेख और अभियुक्त द्वारा डायरी मांगने पर सीमित रोक पूर्ववत कायम है।',
  },
  {
    id: 'p11-cw-124a',
    topic: 'Colonial Sedition Offence (Omitted from BNS 2023)',
    bnssOrBnsProvision: 'Omitted in BNS 2023 (separate s. 152 sovereignty offence)',
    crpcOrIpcProvision: 'IPC 1860 s. 124A',
    correspondenceCategory: 'repealed',
    practicalDifferenceEn:
      'IPC s. 124A is repealed/omitted in BNS 2023; pending pre-01.07.2024 FIRs must be verified under BNSS s. 531 transitional savings rather than conflated with BNS s. 152.',
    practicalDifferencePa:
      'ਆਈ.ਪੀ.ਸੀ. ਧਾਰਾ 124A ਬੀ.ਐਨ.ਐਸ. 2023 ਵਿੱਚ ਖ਼ਤਮ ਕੀਤੀ ਗਈ ਹੈ; 01.07.2024 ਤੋਂ ਪਹਿਲਾਂ ਦੀਆਂ ਐਫ.ਆਈ.ਆਰ. ਦੀ ਜਾਂਚ BNSS ਧਾਰਾ 531 ਅਧੀਨ ਕਰੋ।',
    practicalDifferenceHi:
      'आईपीसी धारा 124A बीएनएस 2023 में निरस्त/विलुप्त है; 01.07.2024 से पूर्व की एफआईआर की जांच BNSS धारा 531 के अंतर्गत करें।',
  },
];

export const COMPLAINT_TO_POLICE_REPORT_STAGES: readonly ComplaintJourneyStage[] = [
  {
    id: 'p11-stage-1-zero-fir',
    stageNumber: 1,
    titleEn: 'Initial Complaint, Zero FIR & 14-Day Preliminary Enquiry',
    titlePa: 'ਮੁੱਢਲੀ ਸ਼ਿਕਾਇਤ, ਜ਼ੀਰੋ ਐਫ.ਆਈ.ਆਰ. ਅਤੇ 14-ਦਿਨਾਂ ਦੀ ਮੁੱਢਲੀ ਜਾਂਚ',
    titleHi: 'प्रारंभिक शिकायत, जीरो एफआईआर और 14-दिन की प्रारंभिक जांच',
    bnssProvision: 'BNSS 2023 s. 173(1)–(3)',
    crpcProvision: 'CrPC 1973 s. 154',
    correspondenceCategory: 'partial_correspondence',
    correspondenceNoteEn:
      'Expands CrPC s. 154 by statutorily recognizing Zero FIR, e-FIR (signature within 3 days), and 14-day preliminary enquiry for 3–7 year offences with DSP permission.',
    summaryEn:
      'Trace how a written or electronic complaint at a Punjab police station enters the Daily Diary (Roznamcha, PPR 24.1), triggers mandatory cognizable registration or Zero FIR transfer, and sets the 3-day signature window for e-FIR.',
    summaryPa:
      'ਪੰਜਾਬ ਦੇ ਥਾਣੇ ਵਿੱਚ ਲਿਖਤੀ ਜਾਂ ਇਲੈਕਟ੍ਰਾਨਿਕ ਸ਼ਿਕਾਇਤ ਰੋਜ਼ਨਾਮਚਾ (PPR 24.1) ਵਿੱਚ ਕਿਵੇਂ ਦਰਜ ਹੁੰਦੀ ਹੈ, ਜ਼ੀਰੋ ਐਫ.ਆਈ.ਆਰ. ਕਿਵੇਂ ਤਬਦੀਲ ਹੁੰਦੀ ਹੈ ਅਤੇ ਈ-ਐਫ.ਆਈ.ਆਰ. ਲਈ 3 ਦਿਨਾਂ ਦੇ ਦਸਤਖ਼ਤ ਦੀ ਮਿਆਦ ਕਿਵੇਂ ਲਾਗੂ ਹੁੰਦੀ ਹੈ।',
    summaryHi:
      'पंजाब के थाने में लिखित या इलेक्ट्रॉनिक शिकायत रोजनामचा (PPR 24.1) में कैसे दर्ज होती है, जीरो एफआईआर कैसे स्थानांतरित होती है और ई-एफआईआर के लिए 3 दिन के हस्ताक्षर नियम कैसे लागू होते हैं।',
    practicalRecordEn:
      'Roznamcha (DDR / GD Entry), Signed Informant Statement, Free Copy Receipt u/s 173(2) BNSS, and Special Report Dispatch Log to Area Magistrate (Ilaqa Magistrate, Sunam).',
    practicalRecordPa:
      'ਰੋਜ਼ਨਾਮਚਾ (ਡੀ.ਡੀ.ਆਰ. / ਜੀ.ਡੀ. ਐਂਟਰੀ), ਸ਼ਿਕਾਇਤਕਰਤਾ ਦੇ ਦਸਤਖ਼ਤ ਵਾਲਾ ਬਿਆਨ, ਧਾਰਾ 173(2) ਅਧੀਨ ਮੁਫ਼ਤ ਨਕਲ ਰਸੀਦ ਅਤੇ ਇਲਾਕਾ ਮੈਜਿਸਟ੍ਰੇਟ ਸੁਨਾਮ ਨੂੰ ਭੇਜੀ ਸਪੈਸ਼ਲ ਰਿਪੋਰਟ।',
    practicalRecordHi:
      'रोजनामचा (डीडीआर / जीडी प्रविष्टि), सूचनादाता का हस्ताक्षरित बयान, धारा 173(2) के तहत निःशुल्क प्रति रसीद तथा इलाका मजिस्ट्रेट सुनाम को भेजी विशेष रिपोर्ट।',
    checklistEn: [
      'Verify exact date, time, and GD/DDR number of initial information receipt.',
      'Check whether offence date is before or on/after 01 July 2024 (BNSS s. 531 transitional check).',
      'Confirm whether free copy of FIR was supplied forthwith to the informant u/s 173(2) BNSS.',
      'Check DSP prior written permission if a 14-day preliminary enquiry u/s 173(3) was conducted.',
    ],
    checklistPa: [
      'ਮੁੱਢਲੀ ਸੂਚਨਾ ਪ੍ਰਾਪਤੀ ਦੀ ਸਹੀ ਤਾਰੀਖ਼, ਸਮਾਂ ਅਤੇ ਡੀ.ਡੀ.ਆਰ. ਨੰਬਰ ਦੀ ਜਾਂਚ ਕਰੋ।',
      'ਜਾਂਚੋ ਕਿ ਘਟਨਾ 01 ਜੁਲਾਈ 2024 ਤੋਂ ਪਹਿਲਾਂ ਦੀ ਹੈ ਜਾਂ ਬਾਅਦ ਦੀ (BNSS ਧਾਰਾ 531)।',
      'ਪੁਸ਼ਟੀ ਕਰੋ ਕਿ ਸ਼ਿਕਾਇਤਕਰਤਾ ਨੂੰ ਧਾਰਾ 173(2) ਅਧੀਨ ਐਫ.ਆਈ.ਆਰ. ਦੀ ਮੁਫ਼ਤ ਨਕਲ ਤੁਰੰਤ ਮਿਲੀ।',
      'ਜੇ ਧਾਰਾ 173(3) ਅਧੀਨ 14-ਦਿਨਾਂ ਦੀ ਮੁੱਢਲੀ ਜਾਂਚ ਹੋਈ ਤਾਂ ਡੀ.ਐਸ.ਪੀ. ਦੀ ਲਿਖਤੀ ਮਨਜ਼ੂਰੀ ਵੇਖੋ।',
    ],
    checklistHi: [
      'प्रारंभिक सूचना प्राप्ति की सटीक तिथि, समय और डीडीआर नंबर की जांच करें।',
      'जांचें कि घटना 01 जुलाई 2024 से पहले की है या बाद की (BNSS धारा 531)।',
      'पुष्टि करें कि सूचनादाता को धारा 173(2) के तहत एफआईआर की निःशुल्क प्रति तुरंत मिली।',
      'यदि धारा 173(3) के तहत 14-दिन की प्रारंभिक जांच हुई तो डीएसपी की लिखित अनुमति देखें।',
    ],
    syntheticFileExcerpt: {
      syntheticMarker: 'FICTIONAL CASE FILE · SYNTH-P11-2026-014 (EDUCATIONAL ONLY)',
      policeStation: 'PS Sunam City, District Sangrur (Synthetic Training Record)',
      courtForum: 'Court of Sub-Divisional Judicial Magistrate (SDJM), Sunam',
      documentTitleEn: 'Synthetic Daily Diary (DDR No. 19) & FIR Intake Note',
      documentTitlePa: 'ਕਾਲਪਨਿਕ ਰੋਜ਼ਨਾਮਚਾ (ਡੀ.ਡੀ.ਆਰ. ਨੰ. 19) ਅਤੇ ਐਫ.ਆਈ.ਆਰ. ਦਰਜ ਨੋਟ',
      documentTitleHi: 'काल्पनिक रोजनामचा (डीडीआर सं. 19) एवं एफआईआर दर्ज नोट',
      excerptEn:
        '[FICTIONAL] Informant A. Singh submitted an e-complaint on 12.10.2026 alleging dishonest misappropriation of agricultural machinery near Sunam grain market. Signed in person within 48 hours u/s 173(1)(ii) BNSS; Special Report dispatched to Ilaqa Magistrate.',
      excerptPa:
        '[ਕਾਲਪਨਿਕ] ਸ਼ਿਕਾਇਤਕਰਤਾ ਏ. ਸਿੰਘ ਨੇ 12.10.2026 ਨੂੰ ਸੁਨਾਮ ਅਨਾਜ ਮੰਡੀ ਨੇੜੇ ਖੇਤੀਬਾੜੀ ਮਸ਼ੀਨਰੀ ਦੀ ਬੇਈਮਾਨੀ ਨਾਲ ਹੜੱਪਣ ਬਾਰੇ ਈ-ਸ਼ਿਕਾਇਤ ਦਿੱਤੀ। BNSS ਧਾਰਾ 173(1)(ii) ਅਧੀਨ 48 ਘੰਟਿਆਂ ਵਿੱਚ ਦਸਤਖ਼ਤ ਕੀਤੇ ਗਏ।',
      excerptHi:
        '[काल्पनिक] सूचनादाता ए. सिंह ने 12.10.2026 को सुनाम अनाज मंडी के पास कृषि मशीनरी के बेईमानी से गबन की ई-शिकायत दी। BNSS धारा 173(1)(ii) के तहत 48 घंटे में हस्ताक्षर किए गए।',
    },
    officialSourceLocator: {
      actTitle: 'Bharatiya Nagarik Suraksha Sanhita, 2023 (Act No. 46 of 2023)',
      sectionLocator: 'Chapter XIII · Section 173 (Information in cognizable cases)',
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
    id: 'p11-stage-2-ncr-magistrate-175',
    stageNumber: 2,
    titleEn: 'NCR Diary & Magistrate Direction u/s 175(3) BNSS',
    titlePa: 'ਗੈਰ-ਸੰਗੀਨ ਰਿਪੋਰਟ (NCR) ਅਤੇ ਮੈਜਿਸਟ੍ਰੇਟ ਹੁਕਮ ਧਾਰਾ 175(3) BNSS',
    titleHi: 'असंज्ञेय रिपोर्ट (NCR) एवं मजिस्ट्रेट आदेश धारा 175(3) BNSS',
    bnssProvision: 'BNSS 2023 ss. 174 & 175(3)',
    crpcProvision: 'CrPC 1973 ss. 155 & 156(3)',
    correspondenceCategory: 'partial_correspondence',
    correspondenceNoteEn:
      'BNSS s. 175(3) codifies mandatory prior application to SSP/SP u/s 173(4), supporting affidavit, and Magistrate consideration of police submissions before ordering investigation.',
    summaryEn:
      'Distinguish non-cognizable DDR/NCR entries from cognizable refusal remedies. Inspect the mandatory statutory prerequisites before filing a Magistrate application u/s 175(3) BNSS at Sangrur or Sunam.',
    summaryPa:
      'ਗੈਰ-ਸੰਗੀਨ ਡੀ.ਡੀ.ਆਰ./ਐਨ.ਸੀ.ਆਰ. ਅਤੇ ਸੰਗੀਨ ਮਾਮਲੇ ਵਿੱਚ ਐਫ.ਆਈ.ਆਰ. ਇਨਕਾਰ ਦੇ ਉਪਚਾਰਾਂ ਵਿੱਚ ਫ਼ਰਕ ਸਮਝੋ। ਧਾਰਾ 175(3) BNSS ਅਧੀਨ ਮੈਜਿਸਟ੍ਰੇਟ ਅਰਜ਼ੀ ਤੋਂ ਪਹਿਲਾਂ ਐਸ.ਐਸ.ਪੀ. ਨੂੰ ਭੇਜੀ ਅਰਜ਼ੀ ਅਤੇ ਹਲਫ਼ਨਾਮਾ ਲਾਜ਼ਮੀ ਹੈ।',
    summaryHi:
      'असंज्ञेय डीडीआर/एनसीआर और संज्ञेय मामले में एफआईआर अस्वीकृति के उपचारों में अंतर समझें। धारा 175(3) BNSS के तहत मजिस्ट्रेट आवेदन से पूर्व एसएसपी को आवेदन और शपथपत्र अनिवार्य है।',
    practicalRecordEn:
      'Registered-Post Receipt to SSP Sangrur u/s 173(4) BNSS, Sworn Affidavit of Complainant, Non-Cognizable DDR Extract, and Speaking Order of SDJM calling for police status report.',
    practicalRecordPa:
      'ਐਸ.ਐਸ.ਪੀ. ਸੰਗਰੂਰ ਨੂੰ ਧਾਰਾ 173(4) ਅਧੀਨ ਰਜਿਸਟਰਡ ਡਾਕ ਰਸੀਦ, ਸ਼ਿਕਾਇਤਕਰਤਾ ਦਾ ਹਲਫ਼ਨਾਮਾ, ਐਨ.ਸੀ.ਆਰ. ਨਕਲ ਅਤੇ ਐਸ.ਡੀ.ਜੇ.ਐਮ. ਵੱਲੋਂ ਪੁਲਿਸ ਰਿਪੋਰਟ ਮੰਗਣ ਦਾ ਹੁਕਮ।',
    practicalRecordHi:
      'एसएसपी संगरूर को धारा 173(4) के तहत पंजीकृत डाक रसीद, शिकायतकर्ता का शपथपत्र, एनसीआर प्रति और एसडीजेएम द्वारा पुलिस रिपोर्ट मंगाने का आदेश।',
    checklistEn: [
      'Attach proof of prior written approach to SHO u/s 173(1) and SSP Sangrur u/s 173(4) BNSS.',
      'Ensure application u/s 175(3) BNSS is supported by a properly sworn complainant affidavit.',
      'Check whether the Magistrate considered police officer submissions before issuing direction.',
      'Verify public-servant protection proviso u/s 175(4) BNSS if an official act is alleged.',
    ],
    checklistPa: [
      'ਐਸ.ਐਚ.ਓ. (ਧਾਰਾ 173(1)) ਅਤੇ ਐਸ.ਐਸ.ਪੀ. ਸੰਗਰੂਰ (ਧਾਰਾ 173(4)) ਨੂੰ ਪਹਿਲਾਂ ਭੇਜੀ ਸ਼ਿਕਾਇਤ ਦਾ ਸਬੂਤ ਲਗਾਓ।',
      'ਯਕੀਨੀ ਬਣਾਓ ਕਿ ਧਾਰਾ 175(3) BNSS ਅਰਜ਼ੀ ਨਾਲ ਸ਼ਿਕਾਇਤਕਰਤਾ ਦਾ ਸਹੀ ਹਲਫ਼ਨਾਮਾ ਲੱਗਿਆ ਹੈ।',
      'ਜਾਂਚੋ ਕਿ ਮੈਜਿਸਟ੍ਰੇਟ ਨੇ ਹੁਕਮ ਤੋਂ ਪਹਿਲਾਂ ਪੁਲਿਸ ਅਧਿਕਾਰੀ ਦੀ ਰਿਪੋਰਟ ਉੱਤੇ ਵਿਚਾਰ ਕੀਤਾ।',
      'ਜੇ ਲੋਕ ਸੇਵਕ ਵਿਰੁੱਧ ਦੋਸ਼ ਹੈ ਤਾਂ ਧਾਰਾ 175(4) BNSS ਦੀ ਵਿਸ਼ੇਸ਼ ਸ਼ਰਤ ਦੀ ਜਾਂਚ ਕਰੋ।',
    ],
    checklistHi: [
      'एसएचओ (धारा 173(1)) और एसएसपी संगरूर (धारा 173(4)) को पूर्व में भेजी शिकायत का प्रमाण संलग्न करें।',
      'सुनिश्चित करें कि धारा 175(3) BNSS आवेदन के साथ विधिवत शपथपत्र संलग्न है।',
      'जांचें कि मजिस्ट्रेट ने आदेश से पूर्व पुलिस अधिकारी के अभ्यावेदन पर विचार किया।',
      'यदि लोक सेवक के विरुद्ध आरोप है तो धारा 175(4) BNSS के विशेष प्रावधान की जांच करें।',
    ],
    syntheticFileExcerpt: {
      syntheticMarker: 'FICTIONAL CASE FILE · SYNTH-P11-2026-014 (EDUCATIONAL ONLY)',
      policeStation: 'Office of SSP Sangrur & PS Sunam City (Synthetic Record)',
      courtForum: 'Court of SDJM, Sunam',
      documentTitleEn: 'Synthetic u/s 175(3) BNSS Scrutiny Checklist & Order Sheet',
      documentTitlePa: 'ਕਾਲਪਨਿਕ ਧਾਰਾ 175(3) BNSS ਜਾਂਚ ਸੂਚੀ ਅਤੇ ਹੁਕਮਨਾਮਾ',
      documentTitleHi: 'काल्पनिक धारा 175(3) BNSS जांच सूची एवं आदेश पत्रक',
      excerptEn:
        '[FICTIONAL] SDJM Sunam recorded: "Complainant placed postal receipt dated 14.10.2026 addressed to SSP Sangrur u/s 173(4) BNSS along with sworn affidavit. Call for report from SHO PS Sunam City for 21.10.2026."',
      excerptPa:
        '[ਕਾਲਪਨਿਕ] ਐਸ.ਡੀ.ਜੇ.ਐਮ. ਸੁਨਾਮ ਦਾ ਹੁਕਮ: "ਸ਼ਿਕਾਇਤਕਰਤਾ ਨੇ ਐਸ.ਐਸ.ਪੀ. ਸੰਗਰੂਰ ਨੂੰ ਧਾਰਾ 173(4) ਅਧੀਨ ਭੇਜੀ ਡਾਕ ਰਸੀਦ ਅਤੇ ਹਲਫ਼ਨਾਮਾ ਪੇਸ਼ ਕੀਤਾ ਹੈ। ਐਸ.ਐਚ.ਓ. ਸੁਨਾਮ ਸਿਟੀ ਤੋਂ 21.10.2026 ਲਈ ਰਿਪੋਰਟ ਮੰਗੀ ਜਾਵੇ।"',
      excerptHi:
        '[काल्पनिक] एसडीजेएम सुनाम का आदेश: "शिकायतकर्ता ने एसएसपी संगरूर को धारा 173(4) के तहत भेजी डाक रसीद और शपथपत्र प्रस्तुत किया है। एसएचओ सुनाम सिटी से 21.10.2026 के लिए रिपोर्ट मंगाई जाए।"',
    },
    officialSourceLocator: {
      actTitle: 'Bharatiya Nagarik Suraksha Sanhita, 2023 (Act No. 46 of 2023)',
      sectionLocator: 'Chapter XIII · Sections 174 & 175(3)–(4)',
      officialSourceUrl: 'https://www.indiacode.nic.in/handle/123456789/20099',
      officialDomain: 'indiacode.nic.in',
      fourPartStatus: 'pending_sole_owner_4_part_verification',
      note: 'Verify local Punjab & Haryana High Court practice directions independently.',
    },
    editorialStage: 'draft',
    precedentTreatmentStatus: 'unverified',
    filingReady: false,
  },
  {
    id: 'p11-stage-3-arrest-notice-zimni',
    stageNumber: 3,
    titleEn: 'Notice of Appearance, Arrest Safeguards & Case Diary (Zimni)',
    titlePa: 'ਹਾਜ਼ਰੀ ਨੋਟਿਸ, ਗ੍ਰਿਫ਼ਤਾਰੀ ਸੁਰੱਖਿਆ ਅਤੇ ਕੇਸ ਡਾਇਰੀ (ਜ਼ਿਮਨੀ)',
    titleHi: 'उपस्थिति नोटिस, गिरफ्तारी सुरक्षा एवं केस डायरी (जिमनी)',
    bnssProvision: 'BNSS 2023 ss. 35 & 192',
    crpcProvision: 'CrPC 1973 ss. 41, 41A & 172',
    correspondenceCategory: 'partial_correspondence',
    correspondenceNoteEn:
      'Merges CrPC ss. 41 & 41A into BNSS s. 35 (with DSP permission for arrest of infirm/above-60 persons in <3 yr offences) and preserves Case Diary rules in BNSS s. 192.',
    summaryEn:
      'Examine the notice of appearance for offences punishable up to 7 years, grounds-of-arrest communication, arrest memo witnesses, medical examination memo, and paginated Zimni (Case Diary) maintenance.',
    summaryPa:
      '7 ਸਾਲ ਤੱਕ ਸਜ਼ਾ ਵਾਲੇ ਅਪਰਾਧਾਂ ਵਿੱਚ ਹਾਜ਼ਰੀ ਨੋਟਿਸ, ਗ੍ਰਿਫ਼ਤਾਰੀ ਦੇ ਕਾਰਨਾਂ ਦੀ ਲਿਖਤੀ ਸੂਚਨਾ, ਗ੍ਰਿਫ਼ਤਾਰੀ ਮੈਮੋ ਦੇ ਗਵਾਹ, ਮੈਡੀਕਲ ਜਾਂਚ ਅਤੇ ਪੰਨੇ-ਬੱਧ ਜ਼ਿਮਨੀ (ਕੇਸ ਡਾਇਰੀ) ਦੀ ਪੜਤਾਲ ਕਰੋ।',
    summaryHi:
      '7 वर्ष तक सजा वाले अपराधों में उपस्थिति नोटिस, गिरफ्तारी के आधार की लिखित सूचना, गिरफ्तारी मेमो के गवाह, चिकित्सा परीक्षण और पृष्ठांकित जिमनी (केस डायरी) की जांच करें।',
    practicalRecordEn:
      'Notice u/s 35(3) BNSS, Arrest Memo & Personal Search Memo (Jama Talashi), Grounds of Arrest Intimation to Relative/Friend u/s 36 & 48 BNSS, MLR/Medical Memo, and Paginated Zimni Register.',
    practicalRecordPa:
      'ਧਾਰਾ 35(3) BNSS ਨੋਟਿਸ, ਗ੍ਰਿਫ਼ਤਾਰੀ ਮੈਮੋ ਅਤੇ ਜਾਮਾ ਤਲਾਸ਼ੀ ਮੈਮੋ, ਰਿਸ਼ਤੇਦਾਰ ਨੂੰ ਸੂਚਨਾ (ਧਾਰਾ 36/48), ਮੈਡੀਕਲ ਰਿਪੋਰਟ ਅਤੇ ਪੰਨੇ-ਬੱਧ ਜ਼ਿਮਨੀ ਰਜਿਸਟਰ।',
    practicalRecordHi:
      'धारा 35(3) BNSS नोटिस, गिरफ्तारी मेमो व जामा तलाशी मेमो, परिजन को सूचना (धारा 36/48), चिकित्सा रिपोर्ट एवं पृष्ठांकित जिमनी रजिस्टर।',
    checklistEn: [
      'Check whether notice of appearance u/s 35(3) BNSS was issued for offences punishable up to 7 years.',
      'Inspect written reasons for arrest recorded by IO u/s 35(1)(b)(ii) BNSS.',
      'Verify Arrest Memo signature of family member/respectable witness and countersignature of arrestee.',
      'Check 24-hour production timeline excluding journey time u/s 58 BNSS.',
    ],
    checklistPa: [
      'ਜਾਂਚੋ ਕਿ 7 ਸਾਲ ਤੱਕ ਸਜ਼ਾ ਵਾਲੇ ਅਪਰਾਧ ਵਿੱਚ ਧਾਰਾ 35(3) BNSS ਦਾ ਹਾਜ਼ਰੀ ਨੋਟਿਸ ਜਾਰੀ ਹੋਇਆ ਜਾਂ ਨਹੀਂ।',
      'ਆਈ.ਓ. ਵੱਲੋਂ ਧਾਰਾ 35(1)(b)(ii) ਅਧੀਨ ਦਰਜ ਕੀਤੇ ਗ੍ਰਿਫ਼ਤਾਰੀ ਦੇ ਲਿਖਤੀ ਕਾਰਨਾਂ ਦੀ ਪੜਤਾਲ ਕਰੋ।',
      'ਗ੍ਰਿਫ਼ਤਾਰੀ ਮੈਮੋ ਉੱਤੇ ਪਰਿਵਾਰਕ ਮੈਂਬਰ/ਗਵਾਹ ਅਤੇ ਗ੍ਰਿਫ਼ਤਾਰ ਵਿਅਕਤੀ ਦੇ ਦਸਤਖ਼ਤ ਵੇਖੋ।',
      'ਧਾਰਾ 58 BNSS ਅਧੀਨ 24 ਘੰਟਿਆਂ ਵਿੱਚ ਮੈਜਿਸਟ੍ਰੇਟ ਅੱਗੇ ਪੇਸ਼ੀ ਦੀ ਸਮਾਂ-ਸੀਮਾ ਮਿਲਾਓ।',
    ],
    checklistHi: [
      'जांचें कि 7 वर्ष तक सजा वाले अपराध में धारा 35(3) BNSS का उपस्थिति नोटिस जारी हुआ या नहीं।',
      'आईओ द्वारा धारा 35(1)(b)(ii) के तहत दर्ज गिरफ्तारी के लिखित कारणों की जांच करें।',
      'गिरफ्तारी मेमो पर परिजन/गवाह और गिरफ्तार व्यक्ति के हस्ताक्षर देखें।',
      'धारा 58 BNSS के तहत 24 घंटे के भीतर मजिस्ट्रेट के समक्ष पेशी की समय-सीमा मिलाएं।',
    ],
    syntheticFileExcerpt: {
      syntheticMarker: 'FICTIONAL CASE FILE · SYNTH-P11-2026-014 (EDUCATIONAL ONLY)',
      policeStation: 'PS Sunam City, District Sangrur (Synthetic Record)',
      courtForum: 'Duty / Ilaqa Magistrate, Sunam',
      documentTitleEn: 'Synthetic Arrest Memo & Notice Compliance Note',
      documentTitlePa: 'ਕਾਲਪਨਿਕ ਗ੍ਰਿਫ਼ਤਾਰੀ ਮੈਮੋ ਅਤੇ ਨੋਟਿਸ ਪਾਲਣਾ ਨੋਟ',
      documentTitleHi: 'काल्पनिक गिरफ्तारी मेमो एवं नोटिस अनुपालन नोट',
      excerptEn:
        '[FICTIONAL] Notice u/s 35(3) BNSS served on 16.10.2026 directing appearance on 18.10.2026 at 10:30 AM. Zimni No. 4 records joining of investigation and seizure verification without unnecessary custodial arrest.',
      excerptPa:
        '[ਕਾਲਪਨਿਕ] 16.10.2026 ਨੂੰ ਧਾਰਾ 35(3) BNSS ਦਾ ਨੋਟਿਸ ਤਾਮੀਲ ਕਰਕੇ 18.10.2026 ਸਵੇਰੇ 10:30 ਵਜੇ ਪੇਸ਼ ਹੋਣ ਲਈ ਕਿਹਾ ਗਿਆ। ਜ਼ਿਮਨੀ ਨੰ. 4 ਵਿੱਚ ਜਾਂਚ ਵਿੱਚ ਸ਼ਾਮਲ ਹੋਣ ਦਾ ਇੰਦਰਾਜ ਹੈ।',
      excerptHi:
        '[काल्पनिक] 16.10.2026 को धारा 35(3) BNSS का नोटिस तामील कर 18.10.2026 प्रातः 10:30 बजे उपस्थित होने को कहा गया। जिमनी सं. 4 में जांच में शामिल होने की प्रविष्टि है।',
    },
    officialSourceLocator: {
      actTitle: 'Bharatiya Nagarik Suraksha Sanhita, 2023 (Act No. 46 of 2023)',
      sectionLocator: 'Chapter V (ss. 35, 36, 48, 58) & Chapter XIII (s. 192)',
      officialSourceUrl: 'https://www.indiacode.nic.in/handle/123456789/20099',
      officialDomain: 'indiacode.nic.in',
      fourPartStatus: 'pending_sole_owner_4_part_verification',
      note: 'Statutory locator only; check arrest-grounds jurisprudence independently.',
    },
    editorialStage: 'draft',
    precedentTreatmentStatus: 'unverified',
    filingReady: false,
  },
  {
    id: 'p11-stage-4-av-search-forensic',
    stageNumber: 4,
    titleEn: 'Audio-Video Search/Seizure & Mandatory Forensic Visit',
    titlePa: 'ਆਡੀਓ-ਵੀਡੀਓ ਤਲਾਸ਼ੀ/ਜ਼ਬਤੀ ਅਤੇ ਲਾਜ਼ਮੀ ਫੋਰੈਂਸਿਕ ਟੀਮ ਦੌਰਾ',
    titleHi: 'ऑडियो-वीडियो तलाशी/जब्ती एवं अनिवार्य फोरेंसिक टीम दौरा',
    bnssProvision: 'BNSS 2023 ss. 105 & 176(3)',
    crpcProvision: 'No direct CrPC 1973 counterpart',
    correspondenceCategory: 'newly_introduced',
    correspondenceNoteEn:
      'Newly introduced under BNSS 2023: audio-video recording of search and seizure list (s. 105) forwarded promptly to Magistrate, plus forensic expert visit for offences punishable ≥ 7 years (s. 176(3)).',
    summaryEn:
      'Audit recovery memos (Fard Baramadgi), independent witness signatures, audio-video clip hash/forwarding to the Magistrate u/s 105 BNSS, Malkhana Register No. 19 entries, and BSA s. 63 certificate readiness.',
    summaryPa:
      'ਫ਼ਰਦ ਬਰਾਮਦਗੀ, ਆਜ਼ਾਦ ਗਵਾਹਾਂ ਦੇ ਦਸਤਖ਼ਤ, ਧਾਰਾ 105 BNSS ਅਧੀਨ ਆਡੀਓ-ਵੀਡੀਓ ਰਿਕਾਰਡਿੰਗ ਦੀ ਮੈਜਿਸਟ੍ਰੇਟ ਨੂੰ ਰਵਾਨਗੀ, ਮਾਲਖ਼ਾਨਾ ਰਜਿਸਟਰ ਨੰ. 19 ਅਤੇ BSA ਧਾਰਾ 63 ਸਰਟੀਫਿਕੇਟ ਦੀ ਜਾਂਚ ਕਰੋ।',
    summaryHi:
      'फर्द बरामदगी, स्वतंत्र गवाहों के हस्ताक्षर, धारा 105 BNSS के तहत ऑडियो-वीडियो रिकॉर्डिंग का मजिस्ट्रेट को प्रेषण, मालखाना रजिस्टर सं. 19 और BSA धारा 63 प्रमाणपत्र की जांच करें।',
    practicalRecordEn:
      'Recovery Memo (Fard Baramadgi), Audio-Video Recording Forwarding Memo u/s 105 BNSS, Site Plan (Naksha Mauka), Malkhana Register No. 19 Entry, and Forensic Scene Report u/s 176(3).',
    practicalRecordPa:
      'ਫ਼ਰਦ ਬਰਾਮਦਗੀ, ਧਾਰਾ 105 BNSS ਆਡੀਓ-ਵੀਡੀਓ ਰਵਾਨਗੀ ਮੈਮੋ, ਨਕਸ਼ਾ ਮੌਕਾ, ਮਾਲਖ਼ਾਨਾ ਰਜਿਸਟਰ ਨੰ. 19 ਐਂਟਰੀ ਅਤੇ ਧਾਰਾ 176(3) ਫੋਰੈਂਸਿਕ ਰਿਪੋਰਟ।',
    practicalRecordHi:
      'फर्द बरामदगी, धारा 105 BNSS ऑडियो-वीडियो प्रेषण मेमो, नक्शा मौका, मालखाना रजिस्टर सं. 19 प्रविष्टि एवं धारा 176(3) फोरेंसिक रिपोर्ट।',
    checklistEn: [
      'Check whether search and preparation of seizure list was audio-video recorded u/s 105 BNSS.',
      'Confirm prompt forwarding of the audio-video recording to the District/Sub-Divisional Magistrate.',
      'Verify seal impression, Malkhana Register No. 19 deposit date, and chain-of-custody road certificate.',
      'If offence carries ≥ 7 years imprisonment, check forensic team videography compliance u/s 176(3) BNSS.',
    ],
    checklistPa: [
      'ਜਾਂਚੋ ਕਿ ਤਲਾਸ਼ੀ ਅਤੇ ਜ਼ਬਤੀ ਸੂਚੀ ਦੀ ਧਾਰਾ 105 BNSS ਅਧੀਨ ਆਡੀਓ-ਵੀਡੀਓ ਰਿਕਾਰਡਿੰਗ ਹੋਈ ਜਾਂ ਨਹੀਂ।',
      'ਪੁਸ਼ਟੀ ਕਰੋ ਕਿ ਆਡੀਓ-ਵੀਡੀਓ ਰਿਕਾਰਡਿੰਗ ਬਿਨਾਂ ਦੇਰੀ ਮੈਜਿਸਟ੍ਰੇਟ ਨੂੰ ਭੇਜੀ ਗਈ।',
      'ਮੋਹਰ ਨਮੂਨਾ, ਮਾਲਖ਼ਾਨਾ ਰਜਿਸਟਰ ਨੰ. 19 ਜਮ੍ਹਾਂ ਤਾਰੀਖ਼ ਅਤੇ ਰੋਡ ਸਰਟੀਫਿਕੇਟ ਮਿਲਾਓ।',
      'ਜੇ ਅਪਰਾਧ ਦੀ ਸਜ਼ਾ 7 ਸਾਲ ਜਾਂ ਵੱਧ ਹੈ ਤਾਂ ਧਾਰਾ 176(3) ਫੋਰੈਂਸਿਕ ਟੀਮ ਹਾਜ਼ਰੀ ਵੇਖੋ।',
    ],
    checklistHi: [
      'जांचें कि तलाशी और जब्ती सूची की धारा 105 BNSS के तहत ऑडियो-वीडियो रिकॉर्डिंग हुई या नहीं।',
      'पुष्टि करें कि ऑडियो-वीडियो रिकॉर्डिंग बिना देरी मजिस्ट्रेट को भेजी गई।',
      'मुहर नमूना, मालखाना रजिस्टर सं. 19 जमा तिथि और रोड सर्टिफिकेट मिलाएं।',
      'यदि अपराध की सजा 7 वर्ष या अधिक है तो धारा 176(3) फोरेंसिक टीम उपस्थिति देखें।',
    ],
    syntheticFileExcerpt: {
      syntheticMarker: 'FICTIONAL CASE FILE · SYNTH-P11-2026-014 (EDUCATIONAL ONLY)',
      policeStation: 'PS Sunam City, District Sangrur (Synthetic Record)',
      courtForum: 'Court of SDJM, Sunam',
      documentTitleEn: 'Synthetic Fard Baramadgi & s. 105 BNSS Recording Log',
      documentTitlePa: 'ਕਾਲਪਨਿਕ ਫ਼ਰਦ ਬਰਾਮਦਗੀ ਅਤੇ ਧਾਰਾ 105 BNSS ਰਿਕਾਰਡਿੰਗ ਲਾਗ',
      documentTitleHi: 'काल्पनिक फर्द बरामदगी एवं धारा 105 BNSS रिकॉर्डिंग लॉग',
      excerptEn:
        '[FICTIONAL] Recovery Memo records seizure of disputed thresher serial plate at 14:20 hrs. Audio-video clip (SHA-256 hash noted in Zimni) forwarded to SDJM Sunam within 24 hours u/s 105 BNSS.',
      excerptPa:
        '[ਕਾਲਪਨਿਕ] ਫ਼ਰਦ ਬਰਾਮਦਗੀ ਵਿੱਚ ਦੁਪਹਿਰ 14:20 ਵਜੇ ਮਸ਼ੀਨਰੀ ਸੀਰੀਅਲ ਪਲੇਟ ਜ਼ਬਤ ਦਰਜ ਹੈ। ਆਡੀਓ-ਵੀਡੀਓ ਕਲਿੱਪ (SHA-256 ਹੈਸ਼ ਸਮੇਤ) 24 ਘੰਟਿਆਂ ਵਿੱਚ ਐਸ.ਡੀ.ਜੇ.ਐਮ. ਸੁਨਾਮ ਨੂੰ ਭੇਜੀ ਗਈ।',
      excerptHi:
        '[काल्पनिक] फर्द बरामदगी में दोपहर 14:20 बजे मशीनरी सीरियल प्लेट जब्ती दर्ज है। ऑडियो-वीडियो क्लिप (SHA-256 हैश सहित) 24 घंटे में एसडीजेएम सुनाम को भेजी गई।',
    },
    officialSourceLocator: {
      actTitle: 'Bharatiya Nagarik Suraksha Sanhita, 2023 (Act No. 46 of 2023)',
      sectionLocator: 'Chapter VII (s. 105) & Chapter XIII (s. 176(3))',
      officialSourceUrl: 'https://www.indiacode.nic.in/handle/123456789/20099',
      officialDomain: 'indiacode.nic.in',
      fourPartStatus: 'pending_sole_owner_4_part_verification',
      note: 'Check Punjab state notification dates for forensic infrastructure rollout u/s 176(3).',
    },
    editorialStage: 'draft',
    precedentTreatmentStatus: 'unverified',
    filingReady: false,
  },
  {
    id: 'p11-stage-5-remand-default-bail',
    stageNumber: 5,
    titleEn: 'Remand Scrutiny & 60/90-Day Default Bail Timeline',
    titlePa: 'ਰਿਮਾਂਡ ਪੜਤਾਲ ਅਤੇ 60/90-ਦਿਨਾਂ ਦੀ ਡਿਫਾਲਟ ਜ਼ਮਾਨਤ ਸਮਾਂ-ਰੇਖਾ',
    titleHi: 'रिमांड जांच एवं 60/90-दिन की डिफॉल्ट जमानत समय-सीमा',
    bnssProvision: 'BNSS 2023 s. 187',
    crpcProvision: 'CrPC 1973 s. 167',
    correspondenceCategory: 'partial_correspondence',
    correspondenceNoteEn:
      'Preserves 60/90-day statutory default bail outer limit while modifying police-custody scheduling (up to 15 days in whole or in parts within initial 40 or 60 days).',
    summaryEn:
      'Audit police remand requests, verify judicial-custody vs police-custody day counts, inspect reasoned remand orders, and calculate indefeasible default bail eligibility u/s 187(3) BNSS.',
    summaryPa:
      'ਪੁਲਿਸ ਰਿਮਾਂਡ ਅਰਜ਼ੀ ਦੀ ਪੜਤਾਲ ਕਰੋ, ਪੁਲਿਸ ਹਿਰਾਸਤ ਅਤੇ ਨਿਆਂਇਕ ਹਿਰਾਸਤ ਦੇ ਦਿਨਾਂ ਦੀ ਗਿਣਤੀ ਮਿਲਾਓ ਅਤੇ ਧਾਰਾ 187(3) BNSS ਅਧੀਨ 60/90-ਦਿਨਾਂ ਦੀ ਡਿਫਾਲਟ ਜ਼ਮਾਨਤ ਦੀ ਮਿਆਦ ਗਿਣੋ।',
    summaryHi:
      'पुलिस रिमांड आवेदन की जांच करें, पुलिस व न्यायिक हिरासत के दिनों की गणना मिलाएं और धारा 187(3) BNSS के तहत 60/90-दिन की डिफॉल्ट जमानत की समय-सीमा परखें।',
    practicalRecordEn:
      'IO Remand Application, Defence Written Objections, Reasoned Judicial Remand Order, Custody Warrant (Jail Warrant), and Statutory Day-Count Sheet (Day 1 to Day 60/90).',
    practicalRecordPa:
      'ਆਈ.ਓ. ਰਿਮਾਂਡ ਅਰਜ਼ੀ, ਬਚਾਅ ਪੱਖ ਦੇ ਲਿਖਤੀ ਇਤਰਾਜ਼, ਕਾਰਨ-ਸਹਿਤ ਰਿਮਾਂਡ ਹੁਕਮ, ਜੇਲ੍ਹ ਵਾਰੰਟ ਅਤੇ 60/90 ਦਿਨਾਂ ਦੀ ਗਿਣਤੀ ਸੂਚੀ।',
    practicalRecordHi:
      'आईओ रिमांड आवेदन, बचाव पक्ष की लिखित आपत्तियां, सकारण रिमांड आदेश, जेल वारंट तथा 60/90 दिनों की गणना सूची।',
    checklistEn: [
      'Record exact date of first judicial remand (excluding date of arrest) to compute 60/90-day limit.',
      'Check total police custody days granted (cannot exceed 15 days in aggregate u/s 187(2) BNSS).',
      'Verify whether detention is outside the initial 40-day (60-day offences) or 60-day (90-day offences) window.',
      'Confirm accused was represented by counsel or legal-aid advocate during remand production.',
    ],
    checklistPa: [
      '60/90 ਦਿਨਾਂ ਦੀ ਗਿਣਤੀ ਲਈ ਪਹਿਲੇ ਨਿਆਂਇਕ ਰਿਮਾਂਡ ਦੀ ਸਹੀ ਤਾਰੀਖ਼ ਦਰਜ ਕਰੋ।',
      'ਜਾਂਚੋ ਕਿ ਕੁੱਲ ਪੁਲਿਸ ਰਿਮਾਂਡ 15 ਦਿਨਾਂ ਤੋਂ ਵੱਧ ਤਾਂ ਨਹੀਂ ਹੋਇਆ (ਧਾਰਾ 187(2) BNSS)।',
      'ਵੇਖੋ ਕਿ ਪੁਲਿਸ ਹਿਰਾਸਤ ਸ਼ੁਰੂਆਤੀ 40/60 ਦਿਨਾਂ ਦੀ ਸੀਮਾ ਅੰਦਰ ਹੀ ਮੰਗੀ ਗਈ ਹੈ।',
      'ਪੁਸ਼ਟੀ ਕਰੋ ਕਿ ਰਿਮਾਂਡ ਪੇਸ਼ੀ ਵੇਲੇ ਮੁਲਜ਼ਮ ਕੋਲ ਵਕੀਲ ਜਾਂ ਕਾਨੂੰਨੀ ਸਹਾਇਤਾ ਉਪਲਬਧ ਸੀ।',
    ],
    checklistHi: [
      '60/90 दिनों की गणना के लिए प्रथम न्यायिक रिमांड की सटीक तिथि दर्ज करें।',
      'जांचें कि कुल पुलिस रिमांड 15 दिनों से अधिक तो नहीं हुआ (धारा 187(2) BNSS)।',
      'देखें कि पुलिस हिरासत प्रारंभिक 40/60 दिनों की अवधि के भीतर ही मांगी गई है।',
      'पुष्टि करें कि रिमांड पेशी के समय अभियुक्त को अधिवक्ता या विधिक सहायता उपलब्ध थी।',
    ],
    syntheticFileExcerpt: {
      syntheticMarker: 'FICTIONAL CASE FILE · SYNTH-P11-2026-014 (EDUCATIONAL ONLY)',
      policeStation: 'PS Sunam City, District Sangrur (Synthetic Record)',
      courtForum: 'Court of SDJM, Sunam',
      documentTitleEn: 'Synthetic Remand Day-Count & Bail Eligibility Ledger',
      documentTitlePa: 'ਕਾਲਪਨਿਕ ਰਿਮਾਂਡ ਦਿਨ-ਗਿਣਤੀ ਅਤੇ ਜ਼ਮਾਨਤ ਯੋਗਤਾ ਖਾਤਾ',
      documentTitleHi: 'काल्पनिक रिमांड दिन-गणना एवं जमानत पात्रता खाता',
      excerptEn:
        '[FICTIONAL] Offence punishable up to 7 years → 60-day outer investigation limit u/s 187(3)(ii) BNSS. Police custody window confined to first 40 days; Challan due before expiry of Day 60.',
      excerptPa:
        '[ਕਾਲਪਨਿਕ] 7 ਸਾਲ ਤੱਕ ਸਜ਼ਾ ਵਾਲਾ ਅਪਰਾਧ → ਧਾਰਾ 187(3)(ii) BNSS ਅਧੀਨ 60-ਦਿਨਾਂ ਦੀ ਸੀਮਾ। ਪੁਲਿਸ ਹਿਰਾਸਤ ਪਹਿਲੇ 40 ਦਿਨਾਂ ਤੱਕ ਸੀਮਤ; 60ਵੇਂ ਦਿਨ ਤੋਂ ਪਹਿਲਾਂ ਚਲਾਨ ਪੇਸ਼ ਕਰਨਾ ਲਾਜ਼ਮੀ।',
      excerptHi:
        '[काल्पनिक] 7 वर्ष तक सजा वाला अपराध → धारा 187(3)(ii) BNSS के तहत 60-दिन की सीमा। पुलिस हिरासत प्रथम 40 दिनों तक सीमित; 60वें दिन से पूर्व चालान प्रस्तुत करना अनिवार्य।',
    },
    officialSourceLocator: {
      actTitle: 'Bharatiya Nagarik Suraksha Sanhita, 2023 (Act No. 46 of 2023)',
      sectionLocator: 'Chapter XIII · Section 187(1)–(3)',
      officialSourceUrl: 'https://www.indiacode.nic.in/handle/123456789/20099',
      officialDomain: 'indiacode.nic.in',
      fourPartStatus: 'pending_sole_owner_4_part_verification',
      note: 'Check special-statute timelines (e.g., NDPS s. 36A(4) 180-day rule) separately.',
    },
    editorialStage: 'draft',
    precedentTreatmentStatus: 'unverified',
    filingReady: false,
  },
  {
    id: 'p11-stage-6-challan-supply',
    stageNumber: 6,
    titleEn: 'Police Report (Challan), 14-Day Electronic Supply & Protest Petition',
    titlePa: 'ਪੁਲਿਸ ਰਿਪੋਰਟ (ਚਲਾਨ), 14-ਦਿਨਾਂ ਵਿੱਚ ਨਕਲਾਂ ਸਪਲਾਈ ਅਤੇ ਪ੍ਰੋਟੈਸਟ ਪਟੀਸ਼ਨ',
    titleHi: 'पुलिस रिपोर्ट (चालान), 14-दिन में प्रति आपूर्ति एवं प्रोटेस्ट पिटीशन',
    bnssProvision: 'BNSS 2023 ss. 193 & 230',
    crpcProvision: 'CrPC 1973 ss. 173 & 207',
    correspondenceCategory: 'partial_correspondence',
    correspondenceNoteEn:
      'Adds 90-day investigation progress update to informant/victim (s. 193(3)(ii)), Court-permission requirement for further investigation during trial (s. 193(9)), and 14-day electronic supply of Challan copies (s. 230).',
    summaryEn:
      'Inspect the final Police Report (Challan / Cancellation / Untraced Report) filed before the Magistrate, verify complete enclosure of s. 180 statements, FSL reports, and BSA s. 63 certificates, and confirm 14-day free copy supply u/s 230 BNSS.',
    summaryPa:
      'ਮੈਜਿਸਟ੍ਰੇਟ ਅੱਗੇ ਪੇਸ਼ ਪੁਲਿਸ ਰਿਪੋਰਟ (ਚਲਾਨ / ਕੈਂਸਲੇਸ਼ਨ / ਅਣਟਰੇਸਡ ਰਿਪੋਰਟ), ਧਾਰਾ 180 ਦੇ ਬਿਆਨ, ਐਫ.ਐਸ.ਐਲ. ਰਿਪੋਰਟ, BSA ਧਾਰਾ 63 ਸਰਟੀਫਿਕੇਟ ਅਤੇ ਧਾਰਾ 230 BNSS ਅਧੀਨ 14 ਦਿਨਾਂ ਵਿੱਚ ਮੁਫ਼ਤ ਨਕਲਾਂ ਦੀ ਜਾਂਚ ਕਰੋ।',
    summaryHi:
      'मजिस्ट्रेट के समक्ष प्रस्तुत पुलिस रिपोर्ट (चालान / कैंसिलेशन / अनट्रेस्ड रिपोर्ट), धारा 180 के बयान, एफएसएल रिपोर्ट, BSA धारा 63 प्रमाणपत्र तथा धारा 230 BNSS के तहत 14 दिन में निःशुल्क प्रति की जांच करें।',
    practicalRecordEn:
      'Final Report u/s 193 BNSS (Challan Index + List of Witnesses + List of Documents), Copy Supply Receipt u/s 230 BNSS (within 14 days), Informant Notice on Cancellation Report, and Protest Petition Checklist.',
    practicalRecordPa:
      'ਧਾਰਾ 193 BNSS ਅਧੀਨ ਅੰਤਿਮ ਰਿਪੋਰਟ (ਚਲਾਨ ਸੂਚੀ + ਗਵਾਹ ਸੂਚੀ + ਦਸਤਾਵੇਜ਼ ਸੂਚੀ), ਧਾਰਾ 230 ਨਕਲਾਂ ਪ੍ਰਾਪਤੀ ਰਸੀਦ (14 ਦਿਨਾਂ ਵਿੱਚ) ਅਤੇ ਕੈਂਸਲੇਸ਼ਨ ਉੱਤੇ ਪ੍ਰੋਟੈਸਟ ਪਟੀਸ਼ਨ ਸੂਚੀ।',
    practicalRecordHi:
      'धारा 193 BNSS के तहत अंतिम रिपोर्ट (चालान सूची + गवाह सूची + दस्तावेज सूची), धारा 230 प्रति प्राप्ति रसीद (14 दिन में) एवं कैंसिलेशन पर प्रोटेस्ट पिटीशन सूची।',
    checklistEn: [
      'Verify Challan index matches every listed witness statement u/s 180 BNSS and recovery memo.',
      'Confirm free supply of police report & relied-upon documents within 14 days of appearance u/s 230 BNSS (electronic form permitted).',
      'Check if supplementary report u/s 193(9) BNSS during trial has prior permission of the Court.',
      'If Cancellation/Untraced Report is filed, verify mandatory notice to informant for filing a Protest Petition.',
    ],
    checklistPa: [
      'ਮਿਲਾਓ ਕਿ ਚਲਾਨ ਸੂਚੀ ਵਿੱਚ ਧਾਰਾ 180 ਦੇ ਸਾਰੇ ਗਵਾਹ ਬਿਆਨ ਅਤੇ ਫ਼ਰਦ ਬਰਾਮਦਗੀ ਸ਼ਾਮਲ ਹਨ।',
      'ਪੁਸ਼ਟੀ ਕਰੋ ਕਿ ਪੇਸ਼ੀ ਦੇ 14 ਦਿਨਾਂ ਅੰਦਰ ਧਾਰਾ 230 BNSS ਅਧੀਨ ਮੁਫ਼ਤ ਨਕਲਾਂ (ਜਾਂ ਇਲੈਕਟ੍ਰਾਨਿਕ ਨਕਲ) ਮਿਲੀਆਂ।',
      'ਜੇ ਮੁਕੱਦਮੇ ਦੌਰਾਨ ਧਾਰਾ 193(9) ਅਧੀਨ ਪੂਰਕ ਚਲਾਨ ਆਇਆ ਤਾਂ ਅਦਾਲਤ ਦੀ ਅਗਾਊਂ ਮਨਜ਼ੂਰੀ ਵੇਖੋ।',
      'ਜੇ ਕੈਂਸਲੇਸ਼ਨ ਰਿਪੋਰਟ ਆਈ ਹੈ ਤਾਂ ਸ਼ਿਕਾਇਤਕਰਤਾ ਨੂੰ ਪ੍ਰੋਟੈਸਟ ਪਟੀਸ਼ਨ ਲਈ ਨੋਟਿਸ ਦੀ ਜਾਂਚ ਕਰੋ।',
    ],
    checklistHi: [
      'मिलाएं कि चालान सूची में धारा 180 के सभी गवाह बयान और फर्द बरामदगी शामिल हैं।',
      'पुष्टि करें कि उपस्थिति के 14 दिनों के भीतर धारा 230 BNSS के तहत निःशुल्क प्रति (या इलेक्ट्रॉनिक प्रति) मिली।',
      'यदि विचारण के दौरान धारा 193(9) के तहत पूरक चालान आया तो न्यायालय की पूर्व अनुमति देखें।',
      'यदि कैंसिलेशन रिपोर्ट आई है तो सूचनादाता को प्रोटेस्ट पिटीशन हेतु नोटिस की जांच करें।',
    ],
    syntheticFileExcerpt: {
      syntheticMarker: 'FICTIONAL CASE FILE · SYNTH-P11-2026-014 (EDUCATIONAL ONLY)',
      policeStation: 'PS Sunam City, District Sangrur (Synthetic Record)',
      courtForum: 'Court of SDJM, Sunam',
      documentTitleEn: 'Synthetic Challan Index & u/s 230 BNSS Supply Receipt',
      documentTitlePa: 'ਕਾਲਪਨਿਕ ਚਲਾਨ ਸੂਚੀ ਅਤੇ ਧਾਰਾ 230 BNSS ਨਕਲਾਂ ਰਸੀਦ',
      documentTitleHi: 'काल्पनिक चालान सूची एवं धारा 230 BNSS प्रति रसीद',
      excerptEn:
        '[FICTIONAL] Final Report u/s 193 BNSS filed on Day 47 with 9 cited witnesses, Fard Baramadgi, s. 105 AV hash memo, and BSA s. 63 certificate. Electronic + bound copy supplied to accused within 7 days u/s 230 BNSS.',
      excerptPa:
        '[ਕਾਲਪਨਿਕ] 47ਵੇਂ ਦਿਨ ਧਾਰਾ 193 BNSS ਅਧੀਨ ਅੰਤਿਮ ਰਿਪੋਰਟ (9 ਗਵਾਹ, ਫ਼ਰਦ ਬਰਾਮਦਗੀ, ਧਾਰਾ 105 AV ਹੈਸ਼ ਮੈਮੋ ਅਤੇ BSA ਧਾਰਾ 63 ਸਰਟੀਫਿਕੇਟ) ਪੇਸ਼। ਧਾਰਾ 230 ਅਧੀਨ 7 ਦਿਨਾਂ ਵਿੱਚ ਨਕਲਾਂ ਸਪਲਾਈ।',
      excerptHi:
        '[काल्पनिक] 47वें दिन धारा 193 BNSS के तहत अंतिम रिपोर्ट (9 गवाह, फर्द बरामदगी, धारा 105 AV हैश मेमो और BSA धारा 63 प्रमाणपत्र) प्रस्तुत। धारा 230 के तहत 7 दिनों में प्रति आपूर्ति।',
    },
    officialSourceLocator: {
      actTitle: 'Bharatiya Nagarik Suraksha Sanhita, 2023 (Act No. 46 of 2023)',
      sectionLocator: 'Chapter XIII (s. 193) & Chapter XVII (s. 230)',
      officialSourceUrl: 'https://www.indiacode.nic.in/handle/123456789/20099',
      officialDomain: 'indiacode.nic.in',
      fourPartStatus: 'pending_sole_owner_4_part_verification',
      note: 'Verify exact electronic copy-supply rules notified by the Punjab & Haryana High Court.',
    },
    editorialStage: 'draft',
    precedentTreatmentStatus: 'unverified',
    filingReady: false,
  },
];

export const PHASE11_ASSESSMENT_QUESTIONS: readonly Phase11AssessmentQuestion[] = [
  {
    id: 'p11-q1-zero-fir',
    stageId: 'p11-stage-1-zero-fir',
    promptEn:
      'Under BNSS 2023 s. 173(1)(ii), within how many days must an informant sign an electronically communicated FIR for it to be taken on record?',
    promptPa:
      'BNSS 2023 ਧਾਰਾ 173(1)(ii) ਅਧੀਨ, ਇਲੈਕਟ੍ਰਾਨਿਕ ਰੂਪ ਵਿੱਚ ਭੇਜੀ ਐਫ.ਆਈ.ਆਰ. ਉੱਤੇ ਸ਼ਿਕਾਇਤਕਰਤਾ ਨੂੰ ਕਿੰਨੇ ਦਿਨਾਂ ਅੰਦਰ ਦਸਤਖ਼ਤ ਕਰਨੇ ਲਾਜ਼ਮੀ ਹਨ?',
    promptHi:
      'BNSS 2023 धारा 173(1)(ii) के तहत, इलेक्ट्रॉनिक रूप से भेजी गई एफआईआर पर सूचनादाता को कितने दिनों के भीतर हस्ताक्षर करना अनिवार्य है?',
    options: [
      { id: 'a', labelEn: 'Within 24 hours', labelPa: '24 ਘੰਟਿਆਂ ਅੰਦਰ', labelHi: '24 घंटे के भीतर' },
      { id: 'b', labelEn: 'Within 3 days', labelPa: '3 ਦਿਨਾਂ ਅੰਦਰ', labelHi: '3 दिनों के भीतर' },
      { id: 'c', labelEn: 'Within 14 days', labelPa: '14 ਦਿਨਾਂ ਅੰਦਰ', labelHi: '14 दिनों के भीतर' },
      { id: 'd', labelEn: 'No signature is ever required', labelPa: 'ਕਦੇ ਦਸਤਖ਼ਤ ਲੋੜੀਂਦੇ ਨਹੀਂ', labelHi: 'हस्ताक्षर कभी आवश्यक नहीं' },
    ],
    correctOptionId: 'b',
    rationaleEn:
      'BNSS s. 173(1)(ii) provides that information given by electronic communication shall be taken on record on being signed by the informant within three days.',
    rationalePa:
      'BNSS ਧਾਰਾ 173(1)(ii) ਅਨੁਸਾਰ ਇਲੈਕਟ੍ਰਾਨਿਕ ਸੂਚਨਾ 3 ਦਿਨਾਂ ਅੰਦਰ ਸ਼ਿਕਾਇਤਕਰਤਾ ਦੇ ਦਸਤਖ਼ਤ ਹੋਣ ਉੱਤੇ ਰਿਕਾਰਡ ਉੱਤੇ ਲਈ ਜਾਂਦੀ ਹੈ।',
    rationaleHi:
      'BNSS धारा 173(1)(ii) के अनुसार इलेक्ट्रॉनिक सूचना पर सूचनादाता द्वारा 3 दिनों के भीतर हस्ताक्षर करने पर उसे अभिलेख पर लिया जाता है।',
    statutoryRef: 'BNSS 2023 s. 173(1)(ii)',
  },
  {
    id: 'p11-q2-magistrate-175',
    stageId: 'p11-stage-2-ncr-magistrate-175',
    promptEn:
      'Before moving an application before the Magistrate u/s 175(3) BNSS for directing police investigation, what statutory prerequisite must the complainant satisfy?',
    promptPa:
      'ਪੁਲਿਸ ਜਾਂਚ ਦੇ ਹੁਕਮ ਲਈ ਧਾਰਾ 175(3) BNSS ਅਧੀਨ ਮੈਜਿਸਟ੍ਰੇਟ ਅੱਗੇ ਅਰਜ਼ੀ ਦੇਣ ਤੋਂ ਪਹਿਲਾਂ ਸ਼ਿਕਾਇਤਕਰਤਾ ਲਈ ਕਿਹੜੀ ਸ਼ਰਤ ਲਾਜ਼ਮੀ ਹੈ?',
    promptHi:
      'पुलिस जांच के आदेश हेतु धारा 175(3) BNSS के तहत मजिस्ट्रेट के समक्ष आवेदन से पूर्व शिकायतकर्ता के लिए कौन सी शर्त अनिवार्य है?',
    options: [
      { id: 'a', labelEn: 'Pay court fee equal to 10% of disputed amount', labelPa: 'ਵਿਵਾਦਤ ਰਕਮ ਦੀ 10% ਕੋਰਟ ਫੀਸ', labelHi: 'विवादित राशि का 10% न्यायालय शुल्क' },
      { id: 'b', labelEn: 'Obtain prior permission of the High Court', labelPa: 'ਹਾਈ ਕੋਰਟ ਦੀ ਅਗਾਊਂ ਮਨਜ਼ੂਰੀ', labelHi: 'उच्च न्यायालय की पूर्व अनुमति' },
      { id: 'c', labelEn: 'Prior application to SP/SSP u/s 173(4) supported by a sworn affidavit', labelPa: 'ਧਾਰਾ 173(4) ਅਧੀਨ SP/SSP ਨੂੰ ਅਰਜ਼ੀ ਅਤੇ ਹਲਫ਼ਨਾਮਾ', labelHi: 'धारा 173(4) के तहत SP/SSP को आवेदन एवं शपथपत्र' },
      { id: 'd', labelEn: 'File a civil suit first', labelPa: 'ਪਹਿਲਾਂ ਦੀਵਾਨੀ ਦਾਅਵਾ ਦਾਇਰ ਕਰਨਾ', labelHi: 'पहले दीवानी वाद दायर करना' },
    ],
    correctOptionId: 'c',
    rationaleEn:
      'BNSS s. 175(3) explicitly requires an application supported by an affidavit after making a prior application to the Superintendent of Police u/s 173(4), and requires the Magistrate to consider police submissions.',
    rationalePa:
      'BNSS ਧਾਰਾ 175(3) ਅਨੁਸਾਰ ਧਾਰਾ 173(4) ਅਧੀਨ ਐਸ.ਪੀ./ਐਸ.ਐਸ.ਪੀ. ਨੂੰ ਅਰਜ਼ੀ ਦੇਣ ਤੋਂ ਬਾਅਦ ਹਲਫ਼ਨਾਮੇ ਸਹਿਤ ਅਰਜ਼ੀ ਦੇਣੀ ਲਾਜ਼ਮੀ ਹੈ।',
    rationaleHi:
      'BNSS धारा 175(3) के अनुसार धारा 173(4) के तहत एसपी/एसएसपी को आवेदन के बाद शपथपत्र सहित आवेदन देना अनिवार्य है।',
    statutoryRef: 'BNSS 2023 ss. 173(4) & 175(3)',
  },
  {
    id: 'p11-q3-av-search-105',
    stageId: 'p11-stage-4-av-search-forensic',
    promptEn:
      'How is BNSS 2023 s. 105 (mandatory audio-video recording of search and seizure forwarded to Magistrate) classified in CLPAV4 statutory correspondence?',
    promptPa:
      'BNSS 2023 ਧਾਰਾ 105 (ਤਲਾਸ਼ੀ ਅਤੇ ਜ਼ਬਤੀ ਦੀ ਲਾਜ਼ਮੀ ਆਡੀਓ-ਵੀਡੀਓ ਰਿਕਾਰਡਿੰਗ) ਨੂੰ CLPAV4 ਕਾਨੂੰਨੀ ਤੁਲਨਾ ਵਿੱਚ ਕਿਸ ਸ਼੍ਰੇਣੀ ਵਿੱਚ ਰੱਖਿਆ ਗਿਆ ਹੈ?',
    promptHi:
      'BNSS 2023 धारा 105 (तलाशी व जब्ती की अनिवार्य ऑडियो-वीडियो रिकॉर्डिंग) को CLPAV4 सांविधिक तुलना में किस श्रेणी में रखा गया है?',
    options: [
      { id: 'a', labelEn: 'newly_introduced (no direct CrPC 1973 counterpart)', labelPa: 'newly_introduced (CrPC 1973 ਵਿੱਚ ਸਿੱਧਾ ਪ੍ਰਬੰਧ ਨਹੀਂ ਸੀ)', labelHi: 'newly_introduced (CrPC 1973 में सीधा प्रावधान नहीं था)' },
      { id: 'b', labelEn: 'repealed', labelPa: 'repealed (ਰੱਦ ਕੀਤਾ ਗਿਆ)', labelHi: 'repealed (निरस्त)' },
      { id: 'c', labelEn: 'equivalent', labelPa: 'equivalent (ਬਰਾਬਰ)', labelHi: 'equivalent (समतुल्य)' },
      { id: 'd', labelEn: 'good_law', labelPa: 'good_law (ਵਰਜਿਤ ਲੇਬਲ)', labelHi: 'good_law (वर्जित लेबल)' },
    ],
    correctOptionId: 'a',
    rationaleEn:
      'BNSS s. 105 is a newly_introduced safeguard with no direct equivalent in CrPC 1973. Note also that "good_law" is never a valid classification in CLPAV4.',
    rationalePa:
      'BNSS ਧਾਰਾ 105 ਇੱਕ ਨਵਾਂ ਜੋੜਿਆ ਗਿਆ (newly_introduced) ਪ੍ਰਬੰਧ ਹੈ; CrPC 1973 ਵਿੱਚ ਇਸਦਾ ਸਿੱਧਾ ਸਮਾਨ ਪ੍ਰਬੰਧ ਨਹੀਂ ਸੀ।',
    rationaleHi:
      'BNSS धारा 105 एक नया जोड़ा गया (newly_introduced) प्रावधान है; CrPC 1973 में इसका सीधा समतुल्य प्रावधान नहीं था।',
    statutoryRef: 'BNSS 2023 s. 105',
  },
  {
    id: 'p11-q4-default-bail-187',
    stageId: 'p11-stage-5-remand-default-bail',
    promptEn:
      'Under BNSS 2023 s. 187(2)–(3), what is the maximum aggregate police custody permissible during the initial 40-day or 60-day window?',
    promptPa:
      'BNSS 2023 ਧਾਰਾ 187(2)–(3) ਅਧੀਨ, ਸ਼ੁਰੂਆਤੀ 40 ਜਾਂ 60 ਦਿਨਾਂ ਦੀ ਮਿਆਦ ਵਿੱਚ ਕੁੱਲ ਵੱਧ ਤੋਂ ਵੱਧ ਕਿੰਨੇ ਦਿਨ ਪੁਲਿਸ ਰਿਮਾਂਡ ਮਿਲ ਸਕਦਾ ਹੈ?',
    promptHi:
      'BNSS 2023 धारा 187(2)–(3) के तहत, प्रारंभिक 40 या 60 दिनों की अवधि में कुल अधिकतम कितने दिन पुलिस रिमांड मिल सकता है?',
    options: [
      { id: 'a', labelEn: '30 days', labelPa: '30 ਦਿਨ', labelHi: '30 दिन' },
      { id: 'b', labelEn: '15 days in the whole (in one spell or parts)', labelPa: 'ਕੁੱਲ 15 ਦਿਨ (ਇੱਕੋ ਵਾਰ ਜਾਂ ਹਿੱਸਿਆਂ ਵਿੱਚ)', labelHi: 'कुल 15 दिन (एक बार में या भागों में)' },
      { id: 'c', labelEn: '40 days', labelPa: '40 ਦਿਨ', labelHi: '40 दिन' },
      { id: 'd', labelEn: '60 days', labelPa: '60 ਦਿਨ', labelHi: '60 दिन' },
    ],
    correctOptionId: 'b',
    rationaleEn:
      'BNSS s. 187(2) limits total police custody to 15 days in the whole, exercisable in whole or in parts during the initial 40 days (where outer limit is 60 days) or initial 60 days (where outer limit is 90 days).',
    rationalePa:
      'BNSS ਧਾਰਾ 187(2) ਅਨੁਸਾਰ ਕੁੱਲ ਪੁਲਿਸ ਹਿਰਾਸਤ ਵੱਧ ਤੋਂ ਵੱਧ 15 ਦਿਨ ਹੀ ਹੋ ਸਕਦੀ ਹੈ, ਜੋ ਸ਼ੁਰੂਆਤੀ 40 ਜਾਂ 60 ਦਿਨਾਂ ਵਿੱਚ ਲਈ ਜਾ ਸਕਦੀ ਹੈ।',
    rationaleHi:
      'BNSS धारा 187(2) के अनुसार कुल पुलिस हिरासत अधिकतम 15 दिन ही हो सकती है, जो प्रारंभिक 40 या 60 दिनों में ली जा सकती है।',
    statutoryRef: 'BNSS 2023 s. 187(2)–(3)',
  },
  {
    id: 'p11-q5-challan-supply-230',
    stageId: 'p11-stage-6-challan-supply',
    promptEn:
      'Under BNSS 2023 s. 230, within what period from appearance/production of the accused must the Magistrate furnish free copies of the Police Report (Challan) and relied-upon documents?',
    promptPa:
      'BNSS 2023 ਧਾਰਾ 230 ਅਧੀਨ, ਮੁਲਜ਼ਮ ਦੀ ਪੇਸ਼ੀ ਤੋਂ ਕਿੰਨੇ ਦਿਨਾਂ ਅੰਦਰ ਮੈਜਿਸਟ੍ਰੇਟ ਵੱਲੋਂ ਪੁਲਿਸ ਰਿਪੋਰਟ (ਚਲਾਨ) ਅਤੇ ਦਸਤਾਵੇਜ਼ਾਂ ਦੀਆਂ ਮੁਫ਼ਤ ਨਕਲਾਂ ਦੇਣੀਆਂ ਲਾਜ਼ਮੀ ਹਨ?',
    promptHi:
      'BNSS 2023 धारा 230 के तहत, अभियुक्त की उपस्थिति से कितने दिनों के भीतर मजिस्ट्रेट द्वारा पुलिस रिपोर्ट (चालान) व दस्तावेजों की निःशुल्क प्रति देना अनिवार्य है?',
    options: [
      { id: 'a', labelEn: 'Within 90 days', labelPa: '90 ਦਿਨਾਂ ਅੰਦਰ', labelHi: '90 दिनों के भीतर' },
      { id: 'b', labelEn: 'Only after framing of charge', labelPa: 'ਸਿਰਫ਼ ਦੋਸ਼ ਤੈਅ ਹੋਣ ਤੋਂ ਬਾਅਦ', labelHi: 'केवल आरोप तय होने के बाद' },
      { id: 'c', labelEn: 'Without delay and in no case beyond 14 days (electronic form permitted)', labelPa: 'ਬਿਨਾਂ ਦੇਰੀ ਅਤੇ 14 ਦਿਨਾਂ ਤੋਂ ਵੱਧ ਨਹੀਂ (ਇਲੈਕਟ੍ਰਾਨਿਕ ਰੂਪ ਮਨਜ਼ੂਰ)', labelHi: 'बिना देरी और 14 दिनों से अधिक नहीं (इलेक्ट्रॉनिक रूप अनुमत)' },
      { id: 'd', labelEn: 'Copies are optional in Punjab courts', labelPa: 'ਨਕਲਾਂ ਦੇਣੀਆਂ ਵਿਕਲਪਿਕ ਹਨ', labelHi: 'प्रतियां देना वैकल्पिक है' },
    ],
    correctOptionId: 'c',
    rationaleEn:
      'BNSS s. 230 mandates free supply of the police report, FIR, s. 180 statements, and relied-upon documents without delay and in no case beyond 14 days from production/appearance, including in electronic form.',
    rationalePa:
      'BNSS ਧਾਰਾ 230 ਅਨੁਸਾਰ ਮੁਲਜ਼ਮ ਦੀ ਪੇਸ਼ੀ ਤੋਂ 14 ਦਿਨਾਂ ਅੰਦਰ ਚਲਾਨ ਅਤੇ ਦਸਤਾਵੇਜ਼ਾਂ ਦੀਆਂ ਮੁਫ਼ਤ ਨਕਲਾਂ (ਇਲੈਕਟ੍ਰਾਨਿਕ ਰੂਪ ਸਮੇਤ) ਦੇਣੀਆਂ ਲਾਜ਼ਮੀ ਹਨ।',
    rationaleHi:
      'BNSS धारा 230 के अनुसार अभियुक्त की उपस्थिति से 14 दिनों के भीतर चालान व दस्तावेजों की निःशुल्क प्रति (इलेक्ट्रॉनिक रूप सहित) देना अनिवार्य है।',
    statutoryRef: 'BNSS 2023 s. 230',
  },
];

export interface Phase11AssessmentFeedback {
  questionId: string;
  selectedOptionId: string | null;
  correctOptionId: string;
  isCorrect: boolean;
  statutoryRef: string;
  rationaleEn: string;
  rationalePa: string;
  rationaleHi: string;
}

export interface Phase11AssessmentResult {
  score: number;
  total: number;
  percentage: number;
  masteryBand: 'proficient' | 'developing' | 'needs_review';
  feedback: Phase11AssessmentFeedback[];
  filingReady: false;
  requiresAdvocateVerification: true;
  externalPaidAiEnabled: false;
  paymentsEnabled: false;
  realClientDataProcessingEnabled: false;
}

export function evaluatePhase11Assessment(
  answers: Record<string, string | undefined>
): Phase11AssessmentResult {
  let score = 0;
  const feedback: Phase11AssessmentFeedback[] = PHASE11_ASSESSMENT_QUESTIONS.map((q) => {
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

  const total = PHASE11_ASSESSMENT_QUESTIONS.length;
  const percentage = Math.round((score / total) * 100);
  const masteryBand: Phase11AssessmentResult['masteryBand'] =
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

export interface CompilePhase11StudyBriefInput {
  stageIds: string[];
  studyNote?: string;
  language?: 'en' | 'pa' | 'hi' | 'bilingual';
  filingReady?: boolean;
  persistClientNoteUnencrypted?: boolean;
}

export type CompilePhase11StudyBriefResult =
  | {
      ok: true;
      httpStatus: 200;
      brief: {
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
          bnssProvision: string;
          crpcProvision: string;
          correspondenceCategory: StatutoryCorrespondenceCategory;
          checklistEn: string[];
        }>;
        studyNote: string;
      };
    }
  | {
      ok: false;
      httpStatus: 422;
      error: string;
      code: string;
    };

export function compilePhase11StudyBrief(
  input: CompilePhase11StudyBriefInput
): CompilePhase11StudyBriefResult {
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

  const cleanNote = (input.studyNote ?? '').trim();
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
  const matched = COMPLAINT_TO_POLICE_REPORT_STAGES.filter((s) => idSet.has(s.id));
  if (matched.length === 0) {
    return {
      ok: false,
      httpStatus: 422,
      code: 'NO_VALID_STAGES_SELECTED',
      error: 'Select at least one valid Phase 11 Complaint-to-Police-Report stage.',
    };
  }

  return {
    ok: true,
    httpStatus: 200,
    brief: {
      generatedAt: new Date().toISOString(),
      language: input.language ?? 'bilingual',
      filingReady: false,
      requiresAdvocateVerification: true,
      advocateVerificationBanner: PHASE11_POLICY_LOCKS.advocateVerificationBanner,
      stagesIncluded: matched.map((s) => ({
        id: s.id,
        stageNumber: s.stageNumber,
        titleEn: s.titleEn,
        titlePa: s.titlePa,
        bnssProvision: s.bnssProvision,
        crpcProvision: s.crpcProvision,
        correspondenceCategory: s.correspondenceCategory,
        checklistEn: s.checklistEn,
      })),
      studyNote: cleanNote,
    },
  };
}

export interface Phase11VerificationSubmissionInput {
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

export function validatePhase11VerificationSubmission(
  input: Phase11VerificationSubmissionInput
):
  | { ok: true; httpStatus: 200; stageId: string; editorialStage: 'legal_review'; filingReady: false }
  | { ok: false; httpStatus: 422; code: string; error: string } {
  const stage = COMPLAINT_TO_POLICE_REPORT_STAGES.find((s) => s.id === input.stageId);
  if (!stage) {
    return {
      ok: false,
      httpStatus: 422,
      code: 'UNKNOWN_STAGE_ID',
      error: `Unknown Phase 11 stageId: ${input.stageId}`,
    };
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
    return {
      ok: false,
      httpStatus: 422,
      code: 'FILING_READY_FORBIDDEN',
      error: 'Phase 11 study records can never be marked filingReady=true.',
    };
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

  if (
    input.enableExternalPaidAi === true ||
    input.enableLivePayments === true ||
    input.enableRealClientData === true
  ) {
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
    !fp.verifiedParagraphRefs.length
  ) {
    return {
      ok: false,
      httpStatus: 422,
      code: 'INCOMPLETE_FOUR_PART_VERIFICATION',
      error: 'All 4 verification parts (document, identity, paragraphs, subsequent treatment) are required.',
    };
  }

  return {
    ok: true,
    httpStatus: 200,
    stageId: stage.id,
    editorialStage: 'legal_review',
    filingReady: false,
  };
}
