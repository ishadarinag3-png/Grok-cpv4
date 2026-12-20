import {
  OFFICIAL_LEGAL_DOMAINS,
  type EditorialStage,
  type FourPartVerificationRecord,
  type PrecedentTreatmentStatus,
  type StatutoryCorrespondenceCategory,
} from '@/lib/legal-verification';
import { detectConfidentialOrPiiContent } from '@/lib/storage-privacy-guard';

/**
 * Phase 15 — Trial Advocacy (Subject Phase)
 *
 * Bilingual (EN / Punjabi Gurmukhi / Hindi Devanagari) criminal trial advocacy journey for Punjab
 * Sessions practice (Court of Session, Sangrur, on a synthetic committal from Sunam), covering:
 * charge / discharge, opening the prosecution case, examination-in-chief, cross-examination planning
 * and contradictions, re-examination, the accused's statement, defence evidence, final arguments,
 * and judgment & sentencing hearing.
 *
 * Mandatory Legal, Security & Ethics Locks:
 * - Synthetic fictional trial record only (SYNTH-P15-...); no real client data, FIRs, orders or judgments.
 * - Statutory locators follow the existing CLPAV4 course-stage map (lib/legal-data.ts); locators that are
 *   not confirmed there are marked legalReviewRequired instead of being invented.
 * - Never classify any provision/precedent as 'good_law'; require 4-part verification.
 * - Distinguish equivalent, partial_correspondence, newly_introduced, and repealed.
 * - Study briefs are never filing-ready (filingReady: false) + advocate-verification disclaimer.
 * - No confidential client notes in unencrypted localStorage (UI state is memory-only).
 * - Payments, live subscriptions, external paid AI, and real client data remain hard-disabled.
 */

export const PHASE15_POLICY_LOCKS = {
  filingReady: false as const,
  requiresAdvocateVerification: true as const,
  goodLawAllowed: false as const,
  officialDomainUrlAloneVerifies: false as const,
  paymentsEnabled: false as const,
  externalPaidAiEnabled: false as const,
  realClientDataProcessingEnabled: false as const,
  unencryptedClientLocalStorageAllowed: false as const,
  practiceStatePersistence: 'memory_only' as const,
  notLegalAdvice: true as const,
  advocateVerificationBanner:
    'EDUCATIONAL STUDY BRIEF ONLY — NOT FILING-READY (filingReady: false). Verify every BNSS/CrPC trial provision and BSA/IEA evidence rule, charge particular, deposition and local Sangrur/Sunam Sessions practice against official bare acts, certified copies and court orders; mandatory advocate verification before any filing.',
} as const;

export interface Phase15OfficialSourceLocator {
  actTitle: string;
  sectionLocator: string;
  officialSourceUrl: string;
  officialDomain: (typeof OFFICIAL_LEGAL_DOMAINS)[number];
  fourPartStatus: 'pending_sole_owner_4_part_verification';
  note: string;
}

export interface Phase15SyntheticExcerpt {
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

export interface TrialAdvocacyJourneyStage {
  id: string;
  stageNumber: number;
  titleEn: string;
  titlePa: string;
  titleHi: string;
  newLawProvision: string;
  oldLawProvision: string;
  correspondenceCategory: StatutoryCorrespondenceCategory;
  correspondenceNoteEn: string;
  summaryEn: string;
  summaryPa: string;
  summaryHi: string;
  practicalRecordEn: string;
  practicalRecordPa: string;
  practicalRecordHi: string;
  advocacyFocusEn: string[];
  checklistEn: string[];
  checklistPa: string[];
  checklistHi: string[];
  syntheticFileExcerpt: Phase15SyntheticExcerpt;
  officialSourceLocator: Phase15OfficialSourceLocator;
  legalReviewRequired: boolean;
  legalReviewNote: string;
  editorialStage: EditorialStage;
  precedentTreatmentStatus: PrecedentTreatmentStatus;
  filingReady: false;
}

export interface Phase15SyntheticWitness {
  id: string;
  labelEn: string;
  roleEn: string;
  rolePa: string;
  roleHi: string;
  crossExaminationThemeEn: string;
}

export interface Phase15SyntheticTrialRecord {
  id: string;
  badge: string;
  caseTitleEn: string;
  courtForum: string;
  policeStation: string;
  summaryEn: string;
  summaryPa: string;
  summaryHi: string;
  prosecutionWitnesses: Phase15SyntheticWitness[];
  realClientData: false;
  filingReady: false;
}

export interface Phase15StatutoryCrosswalkRow {
  id: string;
  topic: string;
  newLawProvision: string;
  oldLawProvision: string;
  correspondenceCategory: StatutoryCorrespondenceCategory;
  practicalDifferenceEn: string;
  practicalDifferencePa: string;
  practicalDifferenceHi: string;
  legalReviewRequired: boolean;
}

export interface Phase15AssessmentOption {
  id: 'a' | 'b' | 'c' | 'd';
  labelEn: string;
  labelPa: string;
  labelHi: string;
}

export interface Phase15AssessmentQuestion {
  id: string;
  stageId: string;
  promptEn: string;
  promptPa: string;
  promptHi: string;
  options: Phase15AssessmentOption[];
  correctOptionId: 'a' | 'b' | 'c' | 'd';
  rationaleEn: string;
  rationalePa: string;
  rationaleHi: string;
  statutoryRef: string;
}

const SYNTH_MARKER = 'FICTIONAL CASE FILE · SYNTH-P15-2026-031 (EDUCATIONAL ONLY)';
const SYNTH_PS = 'PS Sunam City, District Sangrur (Synthetic Training Record)';
const SYNTH_FORUM = 'Court of Session, Sangrur (Synthetic Sessions Trial, committed from Sunam)';
const BNSS_ACT = 'Bharatiya Nagarik Suraksha Sanhita, 2023 (Act No. 46 of 2023)';
const BSA_ACT = 'Bharatiya Sakshya Adhiniyam, 2023';
const INDIA_CODE = 'https://www.indiacode.nic.in/';
const LOCATOR_NOTE =
  'Official URL is a locator only; Sole-Owner 4-part verification is required before live legal reliance.';
const REVIEW_OK = 'Statutory locator follows the existing CLPAV4 course-stage map; still pending Sole-Owner 4-part legal verification.';

function bnssLocator(sectionLocator: string): Phase15OfficialSourceLocator {
  return {
    actTitle: BNSS_ACT,
    sectionLocator,
    officialSourceUrl: INDIA_CODE,
    officialDomain: 'indiacode.nic.in',
    fourPartStatus: 'pending_sole_owner_4_part_verification',
    note: LOCATOR_NOTE,
  };
}

function bsaLocator(sectionLocator: string): Phase15OfficialSourceLocator {
  return {
    actTitle: BSA_ACT,
    sectionLocator,
    officialSourceUrl: INDIA_CODE,
    officialDomain: 'indiacode.nic.in',
    fourPartStatus: 'pending_sole_owner_4_part_verification',
    note: LOCATOR_NOTE,
  };
}

function excerpt(
  n: number,
  titleEn: string,
  titlePa: string,
  titleHi: string,
  excerptEn: string,
  topicPa: string,
  topicHi: string
): Phase15SyntheticExcerpt {
  const pad = String(n).padStart(2, '0');
  return {
    syntheticMarker: SYNTH_MARKER,
    policeStation: SYNTH_PS,
    courtForum: SYNTH_FORUM,
    documentTitleEn: titleEn + ' — Stage ' + pad,
    documentTitlePa: titlePa + ' — ਪੜਾਅ ' + pad,
    documentTitleHi: titleHi + ' — चरण ' + pad,
    excerptEn,
    excerptPa:
      '[ਕਾਲਪਨਿਕ] ਸਿਖਲਾਈ ਰਿਕਾਰਡ SYNTH-P15-2026-031: ' + topicPa + '। ਅਸਲ ਧਿਰਾਂ, ਐਫ.ਆਈ.ਆਰ. ਜਾਂ ਅਦਾਲਤੀ ਹੁਕਮਾਂ ਨਾਲ ਕੋਈ ਸੰਬੰਧ ਨਹੀਂ।',
    excerptHi:
      '[काल्पनिक] प्रशिक्षण रिकॉर्ड SYNTH-P15-2026-031: ' + topicHi + '। वास्तविक पक्षों, एफआईआर या न्यायालय आदेशों से कोई संबंध नहीं।',
  };
}

export const PHASE15_SYNTHETIC_TRIAL_RECORD: Phase15SyntheticTrialRecord = {
  id: 'SYNTH-P15-2026-031',
  badge: 'SYNTHETIC / FICTIONAL TRAINING RECORD — NOT A REAL CASE, FIR, ORDER OR JUDGMENT',
  caseTitleEn: 'State (Synthetic) v. Accused "S" & Accused "R" — Synthetic Sessions Trial',
  courtForum: SYNTH_FORUM,
  policeStation: SYNTH_PS,
  summaryEn:
    'A fictional Sessions trial used only for advocacy practice: two synthetic accused face trial before the Court of Session, Sangrur, after a synthetic committal from Sunam. Four synthetic prosecution witnesses (complainant, recovery witness, medical officer, investigating officer) are examined. No real person, FIR, order or judgment is represented.',
  summaryPa:
    'ਸਿਰਫ਼ ਵਕਾਲਤ ਅਭਿਆਸ ਲਈ ਕਾਲਪਨਿਕ ਸੈਸ਼ਨ ਮੁਕੱਦਮਾ: ਸੁਨਾਮ ਤੋਂ ਕਾਲਪਨਿਕ ਕਮਿਟਲ ਤੋਂ ਬਾਅਦ ਦੋ ਕਾਲਪਨਿਕ ਮੁਲਜ਼ਮਾਂ ਉੱਤੇ ਸੈਸ਼ਨ ਅਦਾਲਤ ਸੰਗਰੂਰ ਵਿੱਚ ਮੁਕੱਦਮਾ ਚੱਲਦਾ ਹੈ। ਚਾਰ ਕਾਲਪਨਿਕ ਇਸਤਗਾਸਾ ਗਵਾਹ (ਸ਼ਿਕਾਇਤਕਰਤਾ, ਬਰਾਮਦਗੀ ਗਵਾਹ, ਡਾਕਟਰ, ਤਫ਼ਤੀਸ਼ੀ ਅਫ਼ਸਰ) ਪੇਸ਼ ਹੁੰਦੇ ਹਨ। ਕਿਸੇ ਅਸਲ ਵਿਅਕਤੀ, ਐਫ.ਆਈ.ਆਰ., ਹੁਕਮ ਜਾਂ ਫੈਸਲੇ ਨੂੰ ਨਹੀਂ ਦਰਸਾਇਆ ਗਿਆ।',
  summaryHi:
    'केवल वकालत अभ्यास के लिए काल्पनिक सत्र विचारण: सुनाम से काल्पनिक कमिटल के बाद दो काल्पनिक अभियुक्तों पर सत्र न्यायालय संगरूर में विचारण चलता है। चार काल्पनिक अभियोजन साक्षी (शिकायतकर्ता, बरामदगी गवाह, चिकित्सक, अन्वेषण अधिकारी) पेश होते हैं। किसी वास्तविक व्यक्ति, एफआईआर, आदेश या निर्णय का प्रतिनिधित्व नहीं किया गया है।',
  prosecutionWitnesses: [
    {
      id: 'SYNTH-PW1',
      labelEn: 'PW-1 (Synthetic Complainant)',
      roleEn: 'Complainant / alleged eye-witness',
      rolePa: 'ਸ਼ਿਕਾਇਤਕਰਤਾ / ਕਥਿਤ ਚਸ਼ਮਦੀਦ ਗਵਾਹ',
      roleHi: 'शिकायतकर्ता / कथित चश्मदीद गवाह',
      crossExaminationThemeEn: 'Omissions in the police statement; prior enmity; lighting and distance.',
    },
    {
      id: 'SYNTH-PW2',
      labelEn: 'PW-2 (Synthetic Recovery Witness)',
      roleEn: 'Recovery / seizure witness',
      rolePa: 'ਬਰਾਮਦਗੀ / ਕਬਜ਼ਾ ਗਵਾਹ',
      roleHi: 'बरामदगी / जब्ती गवाह',
      crossExaminationThemeEn: 'Presence at recovery; contradictions about time and place; independent witness availability.',
    },
    {
      id: 'SYNTH-PW3',
      labelEn: 'PW-3 (Synthetic Medical Officer)',
      roleEn: 'Medical officer (MLR / post-mortem)',
      rolePa: 'ਡਾਕਟਰ (ਐਮ.ਐਲ.ਆਰ. / ਪੋਸਟਮਾਰਟਮ)',
      roleHi: 'चिकित्सा अधिकारी (एमएलआर / पोस्टमार्टम)',
      crossExaminationThemeEn: 'Consistency of injuries with the prosecution version; weapon and timing opinions.',
    },
    {
      id: 'SYNTH-PW4',
      labelEn: 'PW-4 (Synthetic Investigating Officer)',
      roleEn: 'Investigating Officer',
      rolePa: 'ਤਫ਼ਤੀਸ਼ੀ ਅਫ਼ਸਰ',
      roleHi: 'अन्वेषण अधिकारी',
      crossExaminationThemeEn: 'Proving omissions and contradictions; case diary entries; investigation gaps.',
    },
  ],
  realClientData: false,
  filingReady: false,
};

export const TRIAL_ADVOCACY_JOURNEY_STAGES: readonly TrialAdvocacyJourneyStage[] = [
  {
    id: 'p15-stage-1-charge-discharge',
    stageNumber: 1,
    titleEn: 'Framing of Charge & Discharge Arguments',
    titlePa: 'ਦੋਸ਼ ਆਇਦ ਕਰਨਾ ਅਤੇ ਡਿਸਚਾਰਜ (ਉਨਮੋਚਨ) ਦਲੀਲਾਂ',
    titleHi: 'आरोप विरचन एवं उन्मोचन (डिस्चार्ज) तर्क',
    newLawProvision: 'BNSS 2023 ss. 250–251 (Sessions) & ss. 262–263 (Warrant case on police report)',
    oldLawProvision: 'CrPC 1973 ss. 227–228 (Sessions) & ss. 239–240 (Warrant)',
    correspondenceCategory: 'partial_correspondence',
    correspondenceNoteEn:
      'The discharge / charge framework is retained, while BNSS adds express timelines (e.g. the 60-day window for a discharge application) that must be diarised; exact sub-section mapping is pending legal review.',
    summaryEn:
      'Before charge, test whether the synthetic record discloses a prima facie case or only suspicion. The defence argues discharge where statutory ingredients, sanction or admissible material are missing; the prosecution shows grave suspicion. After charge is framed it is read and explained to the accused, who pleads.',
    summaryPa:
      'ਦੋਸ਼ ਆਇਦ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਜਾਂਚੋ ਕਿ ਕਾਲਪਨਿਕ ਰਿਕਾਰਡ ਪਹਿਲੀ ਨਜ਼ਰੇ ਮੁਕੱਦਮਾ ਦਿਖਾਉਂਦਾ ਹੈ ਜਾਂ ਸਿਰਫ਼ ਸ਼ੱਕ। ਜਿੱਥੇ ਕਾਨੂੰਨੀ ਤੱਤ, ਮਨਜ਼ੂਰੀ ਜਾਂ ਮੰਨਣਯੋਗ ਸਮੱਗਰੀ ਨਹੀਂ, ਬਚਾਅ ਪੱਖ ਡਿਸਚਾਰਜ ਦੀ ਦਲੀਲ ਦਿੰਦਾ ਹੈ; ਇਸਤਗਾਸਾ ਗੰਭੀਰ ਸ਼ੱਕ ਦਿਖਾਉਂਦਾ ਹੈ। ਦੋਸ਼ ਆਇਦ ਹੋਣ ਤੋਂ ਬਾਅਦ ਇਹ ਮੁਲਜ਼ਮ ਨੂੰ ਪੜ੍ਹ ਕੇ ਸਮਝਾਇਆ ਜਾਂਦਾ ਹੈ ਅਤੇ ਮੁਲਜ਼ਮ ਆਪਣਾ ਪੱਖ ਦੱਸਦਾ ਹੈ।',
    summaryHi:
      'आरोप तय करने से पहले जांचें कि काल्पनिक रिकॉर्ड प्रथम दृष्टया मामला दिखाता है या केवल संदेह। जहां वैधानिक तत्व, मंजूरी या ग्राह्य सामग्री नहीं है, बचाव पक्ष उन्मोचन का तर्क देता है; अभियोजन गंभीर संदेह दिखाता है। आरोप विरचित होने के बाद उसे अभियुक्त को पढ़कर समझाया जाता है और अभियुक्त अपना पक्ष बताता है।',
    practicalRecordEn:
      'Written discharge application, supplied police report copies (BNSS s. 230), draft charge, charge order, plea of the accused.',
    practicalRecordPa:
      'ਲਿਖਤੀ ਡਿਸਚਾਰਜ ਅਰਜ਼ੀ, ਦਿੱਤੀਆਂ ਗਈਆਂ ਪੁਲਿਸ ਰਿਪੋਰਟ ਦੀਆਂ ਕਾਪੀਆਂ (BNSS ਧਾਰਾ 230), ਖਰੜਾ ਦੋਸ਼, ਦੋਸ਼ ਹੁਕਮ, ਮੁਲਜ਼ਮ ਦਾ ਪੱਖ।',
    practicalRecordHi:
      'लिखित उन्मोचन आवेदन, दी गई पुलिस रिपोर्ट की प्रतियां (BNSS धारा 230), प्रारूप आरोप, आरोप आदेश, अभियुक्त का पक्ष।',
    advocacyFocusEn: [
      'Map each charge ingredient to a specific document or statement in the synthetic record.',
      'Separate grave suspicion from mere suspicion when arguing for or against discharge.',
      'Check charge particulars: date, time, place and sections.',
    ],
    checklistEn: [
      'Verify every supplied copy of the police report before charge arguments.',
      'Diarise the BNSS discharge-application window from committal / supply of copies.',
      'List missing ingredients, legal bars or absent sanction for each accused.',
      'After framing, confirm the charge was read and explained and the plea recorded.',
    ],
    checklistPa: [
      'ਦੋਸ਼ ਦੀਆਂ ਦਲੀਲਾਂ ਤੋਂ ਪਹਿਲਾਂ ਪੁਲਿਸ ਰਿਪੋਰਟ ਦੀ ਹਰ ਦਿੱਤੀ ਕਾਪੀ ਦੀ ਜਾਂਚ ਕਰੋ।',
      'ਕਮਿਟਲ / ਕਾਪੀਆਂ ਮਿਲਣ ਤੋਂ BNSS ਡਿਸਚਾਰਜ ਅਰਜ਼ੀ ਦੀ ਮਿਆਦ ਡਾਇਰੀ ਵਿੱਚ ਲਿਖੋ।',
      'ਹਰ ਮੁਲਜ਼ਮ ਲਈ ਗੈਰ-ਮੌਜੂਦ ਤੱਤ, ਕਾਨੂੰਨੀ ਰੁਕਾਵਟਾਂ ਜਾਂ ਗੈਰ-ਮੌਜੂਦ ਮਨਜ਼ੂਰੀ ਦੀ ਸੂਚੀ ਬਣਾਓ।',
      'ਦੋਸ਼ ਆਇਦ ਹੋਣ ਤੋਂ ਬਾਅਦ ਪੁਸ਼ਟੀ ਕਰੋ ਕਿ ਦੋਸ਼ ਪੜ੍ਹ ਕੇ ਸਮਝਾਇਆ ਗਿਆ ਅਤੇ ਪੱਖ ਦਰਜ ਹੋਇਆ।',
    ],
    checklistHi: [
      'आरोप पर तर्कों से पहले पुलिस रिपोर्ट की हर दी गई प्रति की जांच करें।',
      'कमिटल / प्रतियां मिलने से BNSS उन्मोचन आवेदन की अवधि डायरी में लिखें।',
      'हर अभियुक्त के लिए अनुपस्थित तत्व, विधिक बाधाएं या अनुपस्थित मंजूरी की सूची बनाएं।',
      'आरोप विरचन के बाद पुष्टि करें कि आरोप पढ़कर समझाया गया और पक्ष दर्ज हुआ।',
    ],
    syntheticFileExcerpt: excerpt(
      1,
      'Synthetic Charge-Stage Note',
      'ਕਾਲਪਨਿਕ ਦੋਸ਼-ਪੜਾਅ ਨੋਟ',
      'काल्पनिक आरोप-चरण नोट',
      '[FICTIONAL] In SYNTH-P15-2026-031, defence counsel for synthetic accused "R" files a discharge application arguing that "R" is named only in a co-accused disclosure memo, with no independent recovery. The Court of Session, Sangrur lists arguments on charge.',
      'ਦੋਸ਼ ਆਇਦ ਕਰਨਾ ਅਤੇ ਡਿਸਚਾਰਜ ਦਲੀਲਾਂ',
      'आरोप विरचन एवं उन्मोचन तर्क'
    ),
    officialSourceLocator: bnssLocator('BNSS 2023 ss. 250–251 & 262–263'),
    legalReviewRequired: true,
    legalReviewNote:
      'Pending legal review: confirm the BNSS 60-day discharge window and sub-section mapping against the official bare act. ' + REVIEW_OK,
    editorialStage: 'draft',
    precedentTreatmentStatus: 'unverified',
    filingReady: false,
  },
  {
    id: 'p15-stage-2-opening-prosecution',
    stageNumber: 2,
    titleEn: 'Opening the Prosecution Case',
    titlePa: 'ਇਸਤਗਾਸਾ ਪੱਖ ਦਾ ਆਰੰਭ',
    titleHi: 'अभियोजन पक्ष का आरंभ',
    newLawProvision: 'BNSS 2023 — prosecution opens its case by describing the charge and proposed evidence (section locator pending legal review)',
    oldLawProvision: 'CrPC 1973 — opening case for prosecution in a Sessions trial (section locator pending legal review)',
    correspondenceCategory: 'equivalent',
    correspondenceNoteEn:
      'The prosecution opening — stating the charge and the evidence proposed to prove it — is treated as retained in substance; the exact BNSS/CrPC section numbers are pending legal review and are deliberately not stated here.',
    summaryEn:
      'The prosecutor opens by describing the charge and the witnesses and documents proposed to prove it. Defence counsel listens for the theory of the case, the sequence of witnesses, and any fact the prosecution says it will prove but may not be able to.',
    summaryPa:
      'ਸਰਕਾਰੀ ਵਕੀਲ ਦੋਸ਼ ਅਤੇ ਉਸ ਨੂੰ ਸਾਬਤ ਕਰਨ ਲਈ ਪੇਸ਼ ਕੀਤੇ ਜਾਣ ਵਾਲੇ ਗਵਾਹਾਂ ਅਤੇ ਦਸਤਾਵੇਜ਼ਾਂ ਦਾ ਵਰਣਨ ਕਰਕੇ ਮੁਕੱਦਮਾ ਖੋਲ੍ਹਦਾ ਹੈ। ਬਚਾਅ ਵਕੀਲ ਮੁਕੱਦਮੇ ਦੀ ਥਿਊਰੀ, ਗਵਾਹਾਂ ਦਾ ਕ੍ਰਮ ਅਤੇ ਅਜਿਹੇ ਤੱਥ ਸੁਣਦਾ ਹੈ ਜਿਨ੍ਹਾਂ ਨੂੰ ਇਸਤਗਾਸਾ ਸਾਬਤ ਕਰਨ ਦਾ ਦਾਅਵਾ ਕਰਦਾ ਹੈ ਪਰ ਸ਼ਾਇਦ ਨਾ ਕਰ ਸਕੇ।',
    summaryHi:
      'अभियोक्ता आरोप और उसे सिद्ध करने के लिए प्रस्तावित साक्षियों व दस्तावेजों का वर्णन करके मामला खोलता है। बचाव अधिवक्ता मामले की थ्योरी, साक्षियों का क्रम और ऐसे तथ्य सुनता है जिन्हें अभियोजन सिद्ध करने का दावा करता है पर शायद न कर सके।',
    practicalRecordEn: 'Order sheet entry of prosecution opening, list of prosecution witnesses, list of documents relied upon.',
    practicalRecordPa: 'ਇਸਤਗਾਸਾ ਆਰੰਭ ਦੀ ਆਰਡਰ ਸ਼ੀਟ ਐਂਟਰੀ, ਇਸਤਗਾਸਾ ਗਵਾਹਾਂ ਦੀ ਸੂਚੀ, ਭਰੋਸਾ ਕੀਤੇ ਦਸਤਾਵੇਜ਼ਾਂ ਦੀ ਸੂਚੀ।',
    practicalRecordHi: 'अभियोजन आरंभ की आदेश-पत्र प्रविष्टि, अभियोजन साक्षियों की सूची, भरोसा किए गए दस्तावेजों की सूची।',
    advocacyFocusEn: [
      'Note the prosecution theory and promised evidence.',
      'Prepare a witness-by-witness plan for the defence.',
    ],
    checklistEn: [
      'Record the charge as opened and the evidence the prosecution proposes to lead.',
      'Compare the opened case with the supplied police report for new or dropped facts.',
      'Prepare the defence witness-order and exhibit plan.',
    ],
    checklistPa: [
      'ਖੋਲ੍ਹੇ ਗਏ ਦੋਸ਼ ਅਤੇ ਇਸਤਗਾਸਾ ਵੱਲੋਂ ਪੇਸ਼ ਕੀਤੀ ਜਾਣ ਵਾਲੀ ਗਵਾਹੀ ਦਰਜ ਕਰੋ।',
      'ਖੋਲ੍ਹੇ ਗਏ ਮੁਕੱਦਮੇ ਦੀ ਤੁਲਨਾ ਦਿੱਤੀ ਪੁਲਿਸ ਰਿਪੋਰਟ ਨਾਲ ਕਰੋ ਕਿ ਕੋਈ ਨਵਾਂ ਜਾਂ ਛੱਡਿਆ ਤੱਥ ਹੈ।',
      'ਬਚਾਅ ਪੱਖ ਲਈ ਗਵਾਹਾਂ ਦੇ ਕ੍ਰਮ ਅਤੇ ਪ੍ਰਦਰਸ਼ਨੀ ਯੋਜਨਾ ਤਿਆਰ ਕਰੋ।',
    ],
    checklistHi: [
      'खोले गए आरोप और अभियोजन द्वारा प्रस्तुत किए जाने वाले साक्ष्य को दर्ज करें।',
      'खोले गए मामले की तुलना दी गई पुलिस रिपोर्ट से करें कि कोई नया या छोड़ा गया तथ्य है।',
      'बचाव पक्ष के लिए साक्षियों के क्रम और प्रदर्श योजना तैयार करें।',
    ],
    syntheticFileExcerpt: excerpt(
      2,
      'Synthetic Prosecution Opening Note',
      'ਕਾਲਪਨਿਕ ਇਸਤਗਾਸਾ ਆਰੰਭ ਨੋਟ',
      'काल्पनिक अभियोजन आरंभ नोट',
      '[FICTIONAL] The synthetic Public Prosecutor opens: the prosecution will examine PW-1 to PW-4 and rely on the synthetic recovery memo and medical record. Defence counsel notes that the opening mentions a weapon that is not described in PW-1\'s synthetic police statement.',
      'ਇਸਤਗਾਸਾ ਪੱਖ ਦਾ ਆਰੰਭ',
      'अभियोजन पक्ष का आरंभ'
    ),
    officialSourceLocator: bnssLocator('Opening of the prosecution case (section locator pending legal review)'),
    legalReviewRequired: true,
    legalReviewNote:
      'Pending legal review: the BNSS and CrPC section numbers for the prosecution opening are not confirmed in the CLPAV4 course-stage map and are intentionally left unstated.',
    editorialStage: 'draft',
    precedentTreatmentStatus: 'unverified',
    filingReady: false,
  },
  {
    id: 'p15-stage-3-examination-in-chief',
    stageNumber: 3,
    titleEn: 'Examination-in-Chief of Prosecution Witnesses',
    titlePa: 'ਇਸਤਗਾਸਾ ਗਵਾਹਾਂ ਦੀ ਮੁੱਖ ਪੁੱਛਗਿੱਛ',
    titleHi: 'अभियोजन साक्षियों की मुख्य परीक्षा',
    newLawProvision: 'BNSS 2023 ss. 254 & 265; BSA 2023 ss. 142–143',
    oldLawProvision: 'CrPC 1973 ss. 231 & 242; IEA 1872 ss. 137–138',
    correspondenceCategory: 'partial_correspondence',
    correspondenceNoteEn:
      'Order of examination and the prosecution evidence stage are retained; the existing CLPAV4 map notes that audio-video testimony is allowed under the new framework.',
    summaryEn:
      'The prosecutor examines each witness in chief and lays the foundation for documents and case property. Defence counsel objects immediately to leading questions on disputed facts and to documents tendered without proper mode of proof, before an exhibit number is marked.',
    summaryPa:
      'ਸਰਕਾਰੀ ਵਕੀਲ ਹਰ ਗਵਾਹ ਦੀ ਮੁੱਖ ਪੁੱਛਗਿੱਛ ਕਰਦਾ ਹੈ ਅਤੇ ਦਸਤਾਵੇਜ਼ਾਂ ਤੇ ਕੇਸ ਜਾਇਦਾਦ ਲਈ ਆਧਾਰ ਰੱਖਦਾ ਹੈ। ਬਚਾਅ ਵਕੀਲ ਵਿਵਾਦਿਤ ਤੱਥਾਂ ਉੱਤੇ ਸੁਝਾਊ ਸਵਾਲਾਂ ਅਤੇ ਸਹੀ ਸਬੂਤ ਦੇ ਢੰਗ ਤੋਂ ਬਿਨਾਂ ਪੇਸ਼ ਦਸਤਾਵੇਜ਼ਾਂ ਉੱਤੇ ਪ੍ਰਦਰਸ਼ਨੀ ਨੰਬਰ ਲੱਗਣ ਤੋਂ ਪਹਿਲਾਂ ਤੁਰੰਤ ਇਤਰਾਜ਼ ਕਰਦਾ ਹੈ।',
    summaryHi:
      'अभियोक्ता हर साक्षी की मुख्य परीक्षा करता है और दस्तावेजों व केस संपत्ति के लिए आधार रखता है। बचाव अधिवक्ता विवादित तथ्यों पर सूचक प्रश्नों और उचित प्रमाण-पद्धति के बिना प्रस्तुत दस्तावेजों पर प्रदर्श संख्या लगने से पहले तुरंत आपत्ति करता है।',
    practicalRecordEn:
      'Deposition sheets (PW-1 … PW-4), exhibit list (Ex. P1, Ex. PA …), electronic-record certificate where relied upon, recorded objections.',
    practicalRecordPa:
      'ਬਿਆਨ ਸ਼ੀਟਾਂ (PW-1 … PW-4), ਪ੍ਰਦਰਸ਼ਨੀ ਸੂਚੀ (Ex. P1, Ex. PA …), ਜਿੱਥੇ ਭਰੋਸਾ ਕੀਤਾ ਗਿਆ ਹੋਵੇ ਇਲੈਕਟ੍ਰਾਨਿਕ ਰਿਕਾਰਡ ਸਰਟੀਫਿਕੇਟ, ਦਰਜ ਇਤਰਾਜ਼।',
    practicalRecordHi:
      'बयान शीट (PW-1 … PW-4), प्रदर्श सूची (Ex. P1, Ex. PA …), जहां भरोसा किया गया हो इलेक्ट्रॉनिक रिकॉर्ड प्रमाणपत्र, दर्ज आपत्तियां।',
    advocacyFocusEn: [
      'Build examination-in-chief chronologically and without leading on disputed facts.',
      'Object to mode of proof at the moment of tender.',
    ],
    checklistEn: [
      'For the prosecution: prepare each witness chronologically; avoid leading questions on disputed facts.',
      'For the defence: object immediately to leading questions and defective mode of proof.',
      'Check that every document marked as an exhibit has a proper foundation.',
      'Note any testimony recorded through audio-video means.',
    ],
    checklistPa: [
      'ਇਸਤਗਾਸਾ ਲਈ: ਹਰ ਗਵਾਹ ਨੂੰ ਕਾਲਕ੍ਰਮ ਵਿੱਚ ਤਿਆਰ ਕਰੋ; ਵਿਵਾਦਿਤ ਤੱਥਾਂ ਉੱਤੇ ਸੁਝਾਊ ਸਵਾਲਾਂ ਤੋਂ ਬਚੋ।',
      'ਬਚਾਅ ਲਈ: ਸੁਝਾਊ ਸਵਾਲਾਂ ਅਤੇ ਗਲਤ ਸਬੂਤ ਦੇ ਢੰਗ ਉੱਤੇ ਤੁਰੰਤ ਇਤਰਾਜ਼ ਕਰੋ।',
      'ਜਾਂਚੋ ਕਿ ਪ੍ਰਦਰਸ਼ਨੀ ਵਜੋਂ ਅੰਕਿਤ ਹਰ ਦਸਤਾਵੇਜ਼ ਦਾ ਸਹੀ ਆਧਾਰ ਹੈ।',
      'ਆਡੀਓ-ਵੀਡੀਓ ਰਾਹੀਂ ਦਰਜ ਕਿਸੇ ਵੀ ਗਵਾਹੀ ਨੂੰ ਨੋਟ ਕਰੋ।',
    ],
    checklistHi: [
      'अभियोजन के लिए: हर साक्षी को कालक्रम में तैयार करें; विवादित तथ्यों पर सूचक प्रश्नों से बचें।',
      'बचाव के लिए: सूचक प्रश्नों और दोषपूर्ण प्रमाण-पद्धति पर तुरंत आपत्ति करें।',
      'जांचें कि प्रदर्श के रूप में अंकित हर दस्तावेज का उचित आधार है।',
      'ऑडियो-वीडियो माध्यम से दर्ज किसी भी साक्ष्य को नोट करें।',
    ],
    syntheticFileExcerpt: excerpt(
      3,
      'Synthetic Deposition Extract (Chief)',
      'ਕਾਲਪਨਿਕ ਬਿਆਨ ਅੰਸ਼ (ਮੁੱਖ)',
      'काल्पनिक बयान अंश (मुख्य)',
      '[FICTIONAL] PW-1 in chief: "I saw the accused near the synthetic shop at about 9 pm." The prosecutor tenders a photocopy of a synthetic receipt. Defence: "Objected to as to mode of proof."',
      'ਇਸਤਗਾਸਾ ਗਵਾਹਾਂ ਦੀ ਮੁੱਖ ਪੁੱਛਗਿੱਛ',
      'अभियोजन साक्षियों की मुख्य परीक्षा'
    ),
    officialSourceLocator: bsaLocator('BSA 2023 ss. 142–143; BNSS 2023 ss. 254 & 265'),
    legalReviewRequired: false,
    legalReviewNote: REVIEW_OK,
    editorialStage: 'draft',
    precedentTreatmentStatus: 'unverified',
    filingReady: false,
  },
  {
    id: 'p15-stage-4-cross-examination',
    stageNumber: 4,
    titleEn: 'Cross-Examination Planning & Contradictions',
    titlePa: 'ਜਿਰ੍ਹਾ ਦੀ ਯੋਜਨਾਬੰਦੀ ਅਤੇ ਵਿਰੋਧਾਭਾਸ',
    titleHi: 'प्रतिपरीक्षा की योजना एवं विरोधाभास',
    newLawProvision: 'BSA 2023 ss. 143, 148, 149 & 158; BNSS 2023 s. 181',
    oldLawProvision: 'IEA 1872 ss. 138, 145, 146 & 155; CrPC 1973 s. 162',
    correspondenceCategory: 'equivalent',
    correspondenceNoteEn:
      'The confrontation rule for previous written statements and the limited use of police statements (contradiction, not corroboration) are retained under renumbered provisions.',
    summaryEn:
      'Plan cross-examination witness by witness. For contradictions and omissions, follow the 3-step loop: lock the court statement, confront the witness with the marked portion of the prior statement, and prove the contradiction or omission through the Investigating Officer.',
    summaryPa:
      'ਹਰ ਗਵਾਹ ਲਈ ਵੱਖਰੀ ਜਿਰ੍ਹਾ ਦੀ ਯੋਜਨਾ ਬਣਾਓ। ਵਿਰੋਧਾਭਾਸਾਂ ਅਤੇ ਛੱਡੇ ਗਏ ਤੱਥਾਂ ਲਈ 3-ਪੜਾਵੀ ਤਰੀਕਾ ਅਪਣਾਓ: ਅਦਾਲਤੀ ਬਿਆਨ ਨੂੰ ਪੱਕਾ ਕਰੋ, ਗਵਾਹ ਨੂੰ ਪਿਛਲੇ ਬਿਆਨ ਦੇ ਅੰਕਿਤ ਹਿੱਸੇ ਨਾਲ ਟਕਰਾਓ, ਅਤੇ ਤਫ਼ਤੀਸ਼ੀ ਅਫ਼ਸਰ ਰਾਹੀਂ ਵਿਰੋਧਾਭਾਸ ਜਾਂ ਛੱਡਿਆ ਤੱਥ ਸਾਬਤ ਕਰੋ।',
    summaryHi:
      'हर साक्षी के लिए अलग प्रतिपरीक्षा की योजना बनाएं। विरोधाभासों और छूटे तथ्यों के लिए 3-चरणीय तरीका अपनाएं: न्यायालय बयान को पक्का करें, साक्षी को पूर्व बयान के अंकित भाग से आमना-सामना कराएं, और अन्वेषण अधिकारी के माध्यम से विरोधाभास या छूटा तथ्य सिद्ध करें।',
    practicalRecordEn:
      'Marked statements u/s 180 BNSS (Ex. DA …), contradiction chart, MLR, site plan, FIR copy, cross-examination deposition.',
    practicalRecordPa:
      'ਧਾਰਾ 180 BNSS ਦੇ ਅੰਕਿਤ ਬਿਆਨ (Ex. DA …), ਵਿਰੋਧਾਭਾਸ ਚਾਰਟ, ਐਮ.ਐਲ.ਆਰ., ਮੌਕਾ ਨਕਸ਼ਾ, ਐਫ.ਆਈ.ਆਰ. ਕਾਪੀ, ਜਿਰ੍ਹਾ ਬਿਆਨ।',
    practicalRecordHi:
      'धारा 180 BNSS के अंकित बयान (Ex. DA …), विरोधाभास चार्ट, एमएलआर, मौका नक्शा, एफआईआर प्रति, प्रतिपरीक्षा बयान।',
    advocacyFocusEn: [
      'Use short, single-fact leading questions.',
      'Stop once a favourable admission is extracted.',
      'Put the specific defence suggestion at the end.',
    ],
    checklistEn: [
      'Prepare a contradiction / omission chart for each prosecution witness.',
      'Lock the court assertion before confronting the witness.',
      'Draw attention to the exact marked portion of the prior statement.',
      'Prove omissions and contradictions through the Investigating Officer.',
    ],
    checklistPa: [
      'ਹਰ ਇਸਤਗਾਸਾ ਗਵਾਹ ਲਈ ਵਿਰੋਧਾਭਾਸ / ਛੱਡੇ ਤੱਥਾਂ ਦਾ ਚਾਰਟ ਤਿਆਰ ਕਰੋ।',
      'ਗਵਾਹ ਨਾਲ ਟਕਰਾਅ ਤੋਂ ਪਹਿਲਾਂ ਅਦਾਲਤੀ ਦਾਅਵੇ ਨੂੰ ਪੱਕਾ ਕਰੋ।',
      'ਪਿਛਲੇ ਬਿਆਨ ਦੇ ਸਹੀ ਅੰਕਿਤ ਹਿੱਸੇ ਵੱਲ ਧਿਆਨ ਦਿਵਾਓ।',
      'ਤਫ਼ਤੀਸ਼ੀ ਅਫ਼ਸਰ ਰਾਹੀਂ ਛੱਡੇ ਤੱਥ ਅਤੇ ਵਿਰੋਧਾਭਾਸ ਸਾਬਤ ਕਰੋ।',
    ],
    checklistHi: [
      'हर अभियोजन साक्षी के लिए विरोधाभास / छूटे तथ्यों का चार्ट तैयार करें।',
      'साक्षी से आमना-सामना कराने से पहले न्यायालय में दिए दावे को पक्का करें।',
      'पूर्व बयान के सटीक अंकित भाग की ओर ध्यान दिलाएं।',
      'अन्वेषण अधिकारी के माध्यम से छूटे तथ्य और विरोधाभास सिद्ध करें।',
    ],
    syntheticFileExcerpt: excerpt(
      4,
      'Synthetic Cross-Examination Extract',
      'ਕਾਲਪਨਿਕ ਜਿਰ੍ਹਾ ਅੰਸ਼',
      'काल्पनिक प्रतिपरीक्षा अंश',
      '[FICTIONAL] Defence to PW-1: "You say the accused carried an iron rod?" — "Yes." — "Attention of the witness is drawn to statement Ex. DA, where no iron rod is mentioned." PW-1: "I told the police everything." The omission is to be proved through PW-4 (IO).',
      'ਜਿਰ੍ਹਾ ਦੀ ਯੋਜਨਾਬੰਦੀ ਅਤੇ ਵਿਰੋਧਾਭਾਸ',
      'प्रतिपरीक्षा की योजना एवं विरोधाभास'
    ),
    officialSourceLocator: bsaLocator('BSA 2023 ss. 143, 148, 149 & 158; BNSS 2023 s. 181'),
    legalReviewRequired: false,
    legalReviewNote: REVIEW_OK,
    editorialStage: 'draft',
    precedentTreatmentStatus: 'unverified',
    filingReady: false,
  },
  {
    id: 'p15-stage-5-re-examination',
    stageNumber: 5,
    titleEn: 'Re-Examination of Witnesses',
    titlePa: 'ਗਵਾਹਾਂ ਦੀ ਮੁੜ-ਪੁੱਛਗਿੱਛ',
    titleHi: 'साक्षियों की पुनःपरीक्षा',
    newLawProvision: 'BSA 2023 ss. 142–143 (examination-in-chief, cross-examination and re-examination)',
    oldLawProvision: 'IEA 1872 ss. 137–138',
    correspondenceCategory: 'equivalent',
    correspondenceNoteEn:
      'The three-part order of examination, with re-examination directed to explaining matters referred to in cross-examination, is retained under renumbered provisions.',
    summaryEn:
      'After cross-examination, the party who called the witness may re-examine to explain matters raised in cross-examination. New matter introduced in re-examination may open further cross-examination. Defence counsel objects if re-examination is used to fill gaps with new facts.',
    summaryPa:
      'ਜਿਰ੍ਹਾ ਤੋਂ ਬਾਅਦ, ਗਵਾਹ ਨੂੰ ਪੇਸ਼ ਕਰਨ ਵਾਲੀ ਧਿਰ ਜਿਰ੍ਹਾ ਵਿੱਚ ਉੱਠੇ ਮਾਮਲਿਆਂ ਦੀ ਵਿਆਖਿਆ ਲਈ ਮੁੜ-ਪੁੱਛਗਿੱਛ ਕਰ ਸਕਦੀ ਹੈ। ਮੁੜ-ਪੁੱਛਗਿੱਛ ਵਿੱਚ ਲਿਆਂਦਾ ਨਵਾਂ ਮਾਮਲਾ ਹੋਰ ਜਿਰ੍ਹਾ ਦਾ ਰਾਹ ਖੋਲ੍ਹ ਸਕਦਾ ਹੈ। ਜੇ ਮੁੜ-ਪੁੱਛਗਿੱਛ ਨਵੇਂ ਤੱਥਾਂ ਨਾਲ ਖਾਮੀਆਂ ਭਰਨ ਲਈ ਵਰਤੀ ਜਾਵੇ ਤਾਂ ਬਚਾਅ ਵਕੀਲ ਇਤਰਾਜ਼ ਕਰਦਾ ਹੈ।',
    summaryHi:
      'प्रतिपरीक्षा के बाद, साक्षी को प्रस्तुत करने वाला पक्ष प्रतिपरीक्षा में उठे विषयों की व्याख्या के लिए पुनःपरीक्षा कर सकता है। पुनःपरीक्षा में लाया गया नया विषय आगे की प्रतिपरीक्षा का मार्ग खोल सकता है। यदि पुनःपरीक्षा नए तथ्यों से कमियां भरने के लिए उपयोग हो तो बचाव अधिवक्ता आपत्ति करता है।',
    practicalRecordEn: 'Deposition sheet continuation marked "Re-examination", recorded objections, discharge of witness.',
    practicalRecordPa: 'ਬਿਆਨ ਸ਼ੀਟ ਦਾ ਅਗਲਾ ਹਿੱਸਾ "ਮੁੜ-ਪੁੱਛਗਿੱਛ" ਅੰਕਿਤ, ਦਰਜ ਇਤਰਾਜ਼, ਗਵਾਹ ਦੀ ਛੁੱਟੀ।',
    practicalRecordHi: 'बयान शीट का अगला भाग "पुनःपरीक्षा" अंकित, दर्ज आपत्तियां, साक्षी की विदाई।',
    advocacyFocusEn: [
      'Limit re-examination to explanation of cross-examination answers.',
      'Seek permission for further cross-examination on new matter.',
    ],
    checklistEn: [
      'Check whether re-examination only explains matters from cross-examination.',
      'Object if new facts are introduced without leave.',
      'Ask for further cross-examination if new matter is allowed.',
    ],
    checklistPa: [
      'ਜਾਂਚੋ ਕਿ ਮੁੜ-ਪੁੱਛਗਿੱਛ ਸਿਰਫ਼ ਜਿਰ੍ਹਾ ਦੇ ਮਾਮਲਿਆਂ ਦੀ ਵਿਆਖਿਆ ਕਰਦੀ ਹੈ।',
      'ਜੇ ਇਜਾਜ਼ਤ ਤੋਂ ਬਿਨਾਂ ਨਵੇਂ ਤੱਥ ਲਿਆਂਦੇ ਜਾਣ ਤਾਂ ਇਤਰਾਜ਼ ਕਰੋ।',
      'ਜੇ ਨਵਾਂ ਮਾਮਲਾ ਮਨਜ਼ੂਰ ਹੋਵੇ ਤਾਂ ਹੋਰ ਜਿਰ੍ਹਾ ਦੀ ਮੰਗ ਕਰੋ।',
    ],
    checklistHi: [
      'जांचें कि पुनःपरीक्षा केवल प्रतिपरीक्षा के विषयों की व्याख्या करती है।',
      'यदि अनुमति के बिना नए तथ्य लाए जाएं तो आपत्ति करें।',
      'यदि नया विषय स्वीकार हो तो आगे की प्रतिपरीक्षा की मांग करें।',
    ],
    syntheticFileExcerpt: excerpt(
      5,
      'Synthetic Re-Examination Extract',
      'ਕਾਲਪਨਿਕ ਮੁੜ-ਪੁੱਛਗਿੱਛ ਅੰਸ਼',
      'काल्पनिक पुनःपरीक्षा अंश',
      '[FICTIONAL] In re-examination, the synthetic prosecutor asks PW-2 why he did not sign the recovery memo at the spot. Defence objects that the question introduces a new fact not raised in cross-examination.',
      'ਗਵਾਹਾਂ ਦੀ ਮੁੜ-ਪੁੱਛਗਿੱਛ',
      'साक्षियों की पुनःपरीक्षा'
    ),
    officialSourceLocator: bsaLocator('BSA 2023 ss. 142–143'),
    legalReviewRequired: true,
    legalReviewNote:
      'Pending legal review: confirm the scope of re-examination and further cross-examination on new matter against the official BSA text. ' + REVIEW_OK,
    editorialStage: 'draft',
    precedentTreatmentStatus: 'unverified',
    filingReady: false,
  },
  {
    id: 'p15-stage-6-accused-statement',
    stageNumber: 6,
    titleEn: "Examination of the Accused's Statement",
    titlePa: 'ਮੁਲਜ਼ਮ ਦੇ ਬਿਆਨ ਦੀ ਪੜਤਾਲ',
    titleHi: 'अभियुक्त के बयान की जांच',
    newLawProvision: 'BNSS 2023 s. 351',
    oldLawProvision: 'CrPC 1973 s. 313',
    correspondenceCategory: 'equivalent',
    correspondenceNoteEn:
      'The examination of the accused without oath, and the written statement of the accused, are retained under the renumbered provision.',
    summaryEn:
      'After prosecution evidence closes, the court puts the incriminating circumstances to the accused personally, without oath. Defence counsel checks that every circumstance relied upon is put, and may file a written statement setting out the defence version.',
    summaryPa:
      'ਇਸਤਗਾਸਾ ਗਵਾਹੀ ਬੰਦ ਹੋਣ ਤੋਂ ਬਾਅਦ ਅਦਾਲਤ ਦੋਸ਼-ਸੂਚਕ ਹਾਲਾਤ ਖੁਦ ਮੁਲਜ਼ਮ ਅੱਗੇ, ਬਿਨਾਂ ਸਹੁੰ, ਰੱਖਦੀ ਹੈ। ਬਚਾਅ ਵਕੀਲ ਜਾਂਚਦਾ ਹੈ ਕਿ ਭਰੋਸਾ ਕੀਤਾ ਹਰ ਹਾਲਾਤ ਪੇਸ਼ ਕੀਤਾ ਗਿਆ ਹੈ, ਅਤੇ ਬਚਾਅ ਪੱਖ ਦਾ ਵਰਣਨ ਕਰਦਾ ਲਿਖਤੀ ਬਿਆਨ ਦਾਇਰ ਕਰ ਸਕਦਾ ਹੈ।',
    summaryHi:
      'अभियोजन साक्ष्य बंद होने के बाद न्यायालय दोष-सूचक परिस्थितियों को स्वयं अभियुक्त के समक्ष, बिना शपथ, रखता है। बचाव अधिवक्ता जांचता है कि भरोसा की गई हर परिस्थिति रखी गई है, और बचाव पक्ष का वर्णन करता लिखित बयान दाखिल कर सकता है।',
    practicalRecordEn: 'Question-answer statement of the accused, written statement u/s 351(5) BNSS, order sheet.',
    practicalRecordPa: 'ਮੁਲਜ਼ਮ ਦਾ ਸਵਾਲ-ਜਵਾਬ ਬਿਆਨ, ਧਾਰਾ 351(5) BNSS ਅਧੀਨ ਲਿਖਤੀ ਬਿਆਨ, ਆਰਡਰ ਸ਼ੀਟ।',
    practicalRecordHi: 'अभियुक्त का प्रश्न-उत्तर बयान, धारा 351(5) BNSS के तहत लिखित बयान, आदेश-पत्र।',
    advocacyFocusEn: [
      'Review each question before the accused signs.',
      'Prepare a concise written statement with the defence version.',
    ],
    checklistEn: [
      'Compare the questions with the prosecution evidence for missing incriminating circumstances.',
      'Confirm no oath was administered to the accused.',
      'Draft a written statement u/s 351(5) BNSS without admitting unproved facts.',
      'Record whether the accused wishes to lead defence evidence.',
    ],
    checklistPa: [
      'ਗੈਰ-ਪੇਸ਼ ਦੋਸ਼-ਸੂਚਕ ਹਾਲਾਤ ਲਈ ਸਵਾਲਾਂ ਦੀ ਤੁਲਨਾ ਇਸਤਗਾਸਾ ਗਵਾਹੀ ਨਾਲ ਕਰੋ।',
      'ਪੁਸ਼ਟੀ ਕਰੋ ਕਿ ਮੁਲਜ਼ਮ ਨੂੰ ਸਹੁੰ ਨਹੀਂ ਚੁਕਾਈ ਗਈ।',
      'ਬਿਨਾਂ ਸਾਬਤ ਤੱਥ ਮੰਨੇ ਧਾਰਾ 351(5) BNSS ਅਧੀਨ ਲਿਖਤੀ ਬਿਆਨ ਤਿਆਰ ਕਰੋ।',
      'ਦਰਜ ਕਰੋ ਕਿ ਕੀ ਮੁਲਜ਼ਮ ਬਚਾਅ ਗਵਾਹੀ ਪੇਸ਼ ਕਰਨਾ ਚਾਹੁੰਦਾ ਹੈ।',
    ],
    checklistHi: [
      'न रखी गई दोष-सूचक परिस्थितियों के लिए प्रश्नों की तुलना अभियोजन साक्ष्य से करें।',
      'पुष्टि करें कि अभियुक्त को शपथ नहीं दिलाई गई।',
      'बिना सिद्ध तथ्य स्वीकार किए धारा 351(5) BNSS के तहत लिखित बयान तैयार करें।',
      'दर्ज करें कि क्या अभियुक्त बचाव साक्ष्य प्रस्तुत करना चाहता है।',
    ],
    syntheticFileExcerpt: excerpt(
      6,
      'Synthetic Accused Statement Extract',
      'ਕਾਲਪਨਿਕ ਮੁਲਜ਼ਮ ਬਿਆਨ ਅੰਸ਼',
      'काल्पनिक अभियुक्त बयान अंश',
      '[FICTIONAL] Q: "It is in evidence that PW-1 saw you near the synthetic shop at 9 pm. What do you say?" A: "It is incorrect. I was at the synthetic bus stand." Defence files a written statement u/s 351(5) BNSS.',
      'ਮੁਲਜ਼ਮ ਦੇ ਬਿਆਨ ਦੀ ਪੜਤਾਲ',
      'अभियुक्त के बयान की जांच'
    ),
    officialSourceLocator: bnssLocator('BNSS 2023 s. 351'),
    legalReviewRequired: false,
    legalReviewNote: REVIEW_OK,
    editorialStage: 'draft',
    precedentTreatmentStatus: 'unverified',
    filingReady: false,
  },
  {
    id: 'p15-stage-7-defence-evidence',
    stageNumber: 7,
    titleEn: 'Defence Evidence & Summoning Records',
    titlePa: 'ਬਚਾਅ ਪੱਖ ਦੀ ਗਵਾਹੀ ਅਤੇ ਰਿਕਾਰਡ ਤਲਬ ਕਰਨਾ',
    titleHi: 'बचाव पक्ष का साक्ष्य एवं रिकॉर्ड तलब करना',
    newLawProvision: 'BNSS 2023 ss. 256, 266 & 353',
    oldLawProvision: 'CrPC 1973 ss. 233, 243 & 315',
    correspondenceCategory: 'equivalent',
    correspondenceNoteEn:
      'The accused\'s opportunity to lead defence evidence, court assistance in compelling witnesses, and the accused as a competent witness are retained under renumbered provisions.',
    summaryEn:
      'The defence decides whether defence evidence strengthens the case: defence witnesses, official records, or the accused as a witness. Court process may be sought to compel attendance or production. Leading defence evidence is optional and strategic.',
    summaryPa:
      'ਬਚਾਅ ਪੱਖ ਫ਼ੈਸਲਾ ਕਰਦਾ ਹੈ ਕਿ ਕੀ ਬਚਾਅ ਗਵਾਹੀ ਮੁਕੱਦਮੇ ਨੂੰ ਮਜ਼ਬੂਤ ਕਰਦੀ ਹੈ: ਬਚਾਅ ਗਵਾਹ, ਸਰਕਾਰੀ ਰਿਕਾਰਡ, ਜਾਂ ਮੁਲਜ਼ਮ ਖੁਦ ਗਵਾਹ ਵਜੋਂ। ਹਾਜ਼ਰੀ ਜਾਂ ਪੇਸ਼ਕਾਰੀ ਲਈ ਅਦਾਲਤੀ ਪ੍ਰਕਿਰਿਆ ਮੰਗੀ ਜਾ ਸਕਦੀ ਹੈ। ਬਚਾਅ ਗਵਾਹੀ ਪੇਸ਼ ਕਰਨਾ ਵਿਕਲਪਿਕ ਅਤੇ ਰਣਨੀਤਕ ਹੈ।',
    summaryHi:
      'बचाव पक्ष निर्णय करता है कि क्या बचाव साक्ष्य मामले को मजबूत करता है: बचाव साक्षी, सरकारी रिकॉर्ड, या अभियुक्त स्वयं साक्षी के रूप में। उपस्थिति या प्रस्तुति के लिए न्यायालय प्रक्रिया मांगी जा सकती है। बचाव साक्ष्य प्रस्तुत करना वैकल्पिक और रणनीतिक है।',
    practicalRecordEn: 'List of defence witnesses, application to summon records, diet money / process fee receipt, DW depositions.',
    practicalRecordPa: 'ਬਚਾਅ ਗਵਾਹਾਂ ਦੀ ਸੂਚੀ, ਰਿਕਾਰਡ ਤਲਬ ਕਰਨ ਦੀ ਅਰਜ਼ੀ, ਖੁਰਾਕੀ ਭੱਤਾ / ਪ੍ਰਕਿਰਿਆ ਫ਼ੀਸ ਰਸੀਦ, DW ਬਿਆਨ।',
    practicalRecordHi: 'बचाव साक्षियों की सूची, रिकॉर्ड तलब करने का आवेदन, खुराकी भत्ता / प्रक्रिया शुल्क रसीद, DW बयान।',
    advocacyFocusEn: [
      'Lead defence evidence only if it strengthens the defence.',
      'Weigh cross-examination exposure before putting the accused in the witness box.',
    ],
    checklistEn: [
      'Decide whether to lead defence evidence at all.',
      'File the list of defence witnesses and applications to summon records.',
      'Deposit diet money / process fee in time.',
      'Prepare defence witnesses for prosecution cross-examination.',
    ],
    checklistPa: [
      'ਫ਼ੈਸਲਾ ਕਰੋ ਕਿ ਬਚਾਅ ਗਵਾਹੀ ਪੇਸ਼ ਕਰਨੀ ਹੈ ਜਾਂ ਨਹੀਂ।',
      'ਬਚਾਅ ਗਵਾਹਾਂ ਦੀ ਸੂਚੀ ਅਤੇ ਰਿਕਾਰਡ ਤਲਬ ਕਰਨ ਦੀਆਂ ਅਰਜ਼ੀਆਂ ਦਾਇਰ ਕਰੋ।',
      'ਖੁਰਾਕੀ ਭੱਤਾ / ਪ੍ਰਕਿਰਿਆ ਫ਼ੀਸ ਸਮੇਂ ਸਿਰ ਜਮ੍ਹਾਂ ਕਰੋ।',
      'ਬਚਾਅ ਗਵਾਹਾਂ ਨੂੰ ਇਸਤਗਾਸਾ ਜਿਰ੍ਹਾ ਲਈ ਤਿਆਰ ਕਰੋ।',
    ],
    checklistHi: [
      'निर्णय करें कि बचाव साक्ष्य प्रस्तुत करना है या नहीं।',
      'बचाव साक्षियों की सूची और रिकॉर्ड तलब करने के आवेदन दाखिल करें।',
      'खुराकी भत्ता / प्रक्रिया शुल्क समय पर जमा करें।',
      'बचाव साक्षियों को अभियोजन प्रतिपरीक्षा के लिए तैयार करें।',
    ],
    syntheticFileExcerpt: excerpt(
      7,
      'Synthetic Defence Evidence Note',
      'ਕਾਲਪਨਿਕ ਬਚਾਅ ਗਵਾਹੀ ਨੋਟ',
      'काल्पनिक बचाव साक्ष्य नोट',
      '[FICTIONAL] Defence for synthetic accused "S" lists DW-1, the synthetic bus-stand ticket clerk, and applies to summon the synthetic duty register for the date of occurrence.',
      'ਬਚਾਅ ਪੱਖ ਦੀ ਗਵਾਹੀ ਅਤੇ ਰਿਕਾਰਡ ਤਲਬ ਕਰਨਾ',
      'बचाव पक्ष का साक्ष्य एवं रिकॉर्ड तलब करना'
    ),
    officialSourceLocator: bnssLocator('BNSS 2023 ss. 256, 266 & 353'),
    legalReviewRequired: false,
    legalReviewNote: REVIEW_OK,
    editorialStage: 'draft',
    precedentTreatmentStatus: 'unverified',
    filingReady: false,
  },
  {
    id: 'p15-stage-8-final-arguments',
    stageNumber: 8,
    titleEn: 'Final Arguments & Written Arguments',
    titlePa: 'ਅੰਤਿਮ ਬਹਿਸ ਅਤੇ ਲਿਖਤੀ ਦਲੀਲਾਂ',
    titleHi: 'अंतिम बहस एवं लिखित तर्क',
    newLawProvision: 'BNSS 2023 ss. 257 & 352',
    oldLawProvision: 'CrPC 1973 ss. 234 & 314',
    correspondenceCategory: 'equivalent',
    correspondenceNoteEn:
      'Oral final arguments, with the option of concise written arguments placed on the record, are retained under renumbered provisions.',
    summaryEn:
      'The prosecution argues first and the defence replies. Arguments marshal the chronology, proved exhibits, contradictions and omissions. A concise written memorandum of arguments keeps the core points on the judicial file. Every cited precedent must have its subsequent treatment checked.',
    summaryPa:
      'ਇਸਤਗਾਸਾ ਪਹਿਲਾਂ ਬਹਿਸ ਕਰਦਾ ਹੈ ਅਤੇ ਬਚਾਅ ਪੱਖ ਜਵਾਬ ਦਿੰਦਾ ਹੈ। ਦਲੀਲਾਂ ਕਾਲਕ੍ਰਮ, ਸਾਬਤ ਪ੍ਰਦਰਸ਼ਨੀਆਂ, ਵਿਰੋਧਾਭਾਸ ਅਤੇ ਛੱਡੇ ਤੱਥ ਇਕੱਠੇ ਕਰਦੀਆਂ ਹਨ। ਸੰਖੇਪ ਲਿਖਤੀ ਦਲੀਲਾਂ ਮੁੱਖ ਨੁਕਤੇ ਅਦਾਲਤੀ ਫ਼ਾਈਲ ਉੱਤੇ ਰੱਖਦੀਆਂ ਹਨ। ਹਵਾਲਾ ਦਿੱਤੇ ਹਰ ਫੈਸਲੇ ਦੇ ਬਾਅਦ ਦੇ ਵਰਤਾਓ ਦੀ ਜਾਂਚ ਲਾਜ਼ਮੀ ਹੈ।',
    summaryHi:
      'अभियोजन पहले बहस करता है और बचाव पक्ष उत्तर देता है। तर्क कालक्रम, सिद्ध प्रदर्श, विरोधाभास और छूटे तथ्य एकत्र करते हैं। संक्षिप्त लिखित तर्क मुख्य बिंदु न्यायिक फाइल पर रखते हैं। उद्धृत हर निर्णय के बाद के व्यवहार की जांच अनिवार्य है।',
    practicalRecordEn: 'Chronology table, contradiction chart, written arguments u/s 352 BNSS, precedent compendium with treatment checks.',
    practicalRecordPa: 'ਕਾਲਕ੍ਰਮ ਸਾਰਣੀ, ਵਿਰੋਧਾਭਾਸ ਚਾਰਟ, ਧਾਰਾ 352 BNSS ਅਧੀਨ ਲਿਖਤੀ ਦਲੀਲਾਂ, ਵਰਤਾਓ ਜਾਂਚ ਸਹਿਤ ਫੈਸਲਾ ਸੰਗ੍ਰਹਿ।',
    practicalRecordHi: 'कालक्रम तालिका, विरोधाभास चार्ट, धारा 352 BNSS के तहत लिखित तर्क, व्यवहार जांच सहित निर्णय संकलन।',
    advocacyFocusEn: [
      'Structure arguments around proved exhibits and proved contradictions.',
      'Never cite a precedent without checking subsequent treatment.',
    ],
    checklistEn: [
      'Prepare a chronology from occurrence to closure of evidence.',
      'Tie each contradiction / omission to the witness who proved it.',
      'File concise written arguments and serve a copy on the other side.',
      'Verify subsequent treatment of every cited judgment (never assume good law).',
    ],
    checklistPa: [
      'ਘਟਨਾ ਤੋਂ ਗਵਾਹੀ ਬੰਦ ਹੋਣ ਤੱਕ ਦਾ ਕਾਲਕ੍ਰਮ ਤਿਆਰ ਕਰੋ।',
      'ਹਰ ਵਿਰੋਧਾਭਾਸ / ਛੱਡੇ ਤੱਥ ਨੂੰ ਉਸ ਗਵਾਹ ਨਾਲ ਜੋੜੋ ਜਿਸ ਨੇ ਉਸ ਨੂੰ ਸਾਬਤ ਕੀਤਾ।',
      'ਸੰਖੇਪ ਲਿਖਤੀ ਦਲੀਲਾਂ ਦਾਇਰ ਕਰੋ ਅਤੇ ਦੂਜੀ ਧਿਰ ਨੂੰ ਕਾਪੀ ਦਿਓ।',
      'ਹਵਾਲਾ ਦਿੱਤੇ ਹਰ ਫੈਸਲੇ ਦੇ ਬਾਅਦ ਦੇ ਵਰਤਾਓ ਦੀ ਜਾਂਚ ਕਰੋ (ਕਦੇ ਵੀ ਚੰਗਾ ਕਾਨੂੰਨ ਨਾ ਮੰਨੋ)।',
    ],
    checklistHi: [
      'घटना से साक्ष्य बंद होने तक का कालक्रम तैयार करें।',
      'हर विरोधाभास / छूटे तथ्य को उस साक्षी से जोड़ें जिसने उसे सिद्ध किया।',
      'संक्षिप्त लिखित तर्क दाखिल करें और दूसरे पक्ष को प्रति दें।',
      'उद्धृत हर निर्णय के बाद के व्यवहार की जांच करें (कभी भी अच्छा कानून न मानें)।',
    ],
    syntheticFileExcerpt: excerpt(
      8,
      'Synthetic Written Arguments Extract',
      'ਕਾਲਪਨਿਕ ਲਿਖਤੀ ਦਲੀਲਾਂ ਅੰਸ਼',
      'काल्पनिक लिखित तर्क अंश',
      '[FICTIONAL] Defence written arguments: "(i) PW-1 omitted the iron rod in Ex. DA, proved through PW-4; (ii) DW-1 places accused S at the synthetic bus stand; (iii) no independent recovery witness supports PW-2."',
      'ਅੰਤਿਮ ਬਹਿਸ ਅਤੇ ਲਿਖਤੀ ਦਲੀਲਾਂ',
      'अंतिम बहस एवं लिखित तर्क'
    ),
    officialSourceLocator: bnssLocator('BNSS 2023 ss. 257 & 352'),
    legalReviewRequired: false,
    legalReviewNote: REVIEW_OK,
    editorialStage: 'draft',
    precedentTreatmentStatus: 'unverified',
    filingReady: false,
  },
  {
    id: 'p15-stage-9-judgment-sentencing',
    stageNumber: 9,
    titleEn: 'Judgment & Sentencing Hearing',
    titlePa: 'ਫੈਸਲਾ ਅਤੇ ਸਜ਼ਾ ਬਾਰੇ ਸੁਣਵਾਈ',
    titleHi: 'निर्णय एवं दंड पर सुनवाई',
    newLawProvision: 'BNSS 2023 ss. 258, 392, 393 & 401',
    oldLawProvision: 'CrPC 1973 ss. 235, 353, 354 & 360',
    correspondenceCategory: 'partial_correspondence',
    correspondenceNoteEn:
      'Judgment, hearing on sentence, contents of judgment and probation are retained; the existing CLPAV4 map notes a BNSS timeline for pronouncing judgment after arguments.',
    summaryEn:
      'The court pronounces judgment. On conviction, the accused is heard on the question of sentence, including mitigating circumstances and probation. Counsel prepares for certified copies and appeal steps, such as interim bail by the convicting court where available.',
    summaryPa:
      'ਅਦਾਲਤ ਫੈਸਲਾ ਸੁਣਾਉਂਦੀ ਹੈ। ਦੋਸ਼ੀ ਠਹਿਰਾਏ ਜਾਣ ਉੱਤੇ ਮੁਲਜ਼ਮ ਨੂੰ ਸਜ਼ਾ ਦੇ ਸਵਾਲ ਉੱਤੇ ਸੁਣਿਆ ਜਾਂਦਾ ਹੈ, ਜਿਸ ਵਿੱਚ ਘਟਾਉਣ ਵਾਲੇ ਹਾਲਾਤ ਅਤੇ ਪ੍ਰੋਬੇਸ਼ਨ ਸ਼ਾਮਲ ਹਨ। ਵਕੀਲ ਤਸਦੀਕਸ਼ੁਦਾ ਕਾਪੀਆਂ ਅਤੇ ਅਪੀਲ ਦੇ ਕਦਮਾਂ ਲਈ ਤਿਆਰੀ ਕਰਦਾ ਹੈ, ਜਿਵੇਂ ਜਿੱਥੇ ਉਪਲਬਧ ਹੋਵੇ ਸਜ਼ਾ ਦੇਣ ਵਾਲੀ ਅਦਾਲਤ ਵੱਲੋਂ ਆਰਜ਼ੀ ਜ਼ਮਾਨਤ।',
    summaryHi:
      'न्यायालय निर्णय सुनाता है। दोषसिद्धि पर अभियुक्त को दंड के प्रश्न पर सुना जाता है, जिसमें कम करने वाली परिस्थितियां और परिवीक्षा शामिल हैं। अधिवक्ता प्रमाणित प्रतियों और अपील के कदमों की तैयारी करता है, जैसे जहां उपलब्ध हो दंड देने वाले न्यायालय द्वारा अंतरिम जमानत।',
    practicalRecordEn:
      'Judgment copy, order on sentence, probation report where called, certified copy application, interim bail application u/s 430(3) BNSS where applicable.',
    practicalRecordPa:
      'ਫੈਸਲੇ ਦੀ ਕਾਪੀ, ਸਜ਼ਾ ਬਾਰੇ ਹੁਕਮ, ਜਿੱਥੇ ਮੰਗੀ ਗਈ ਪ੍ਰੋਬੇਸ਼ਨ ਰਿਪੋਰਟ, ਤਸਦੀਕਸ਼ੁਦਾ ਕਾਪੀ ਅਰਜ਼ੀ, ਜਿੱਥੇ ਲਾਗੂ ਹੋਵੇ ਧਾਰਾ 430(3) BNSS ਅਧੀਨ ਆਰਜ਼ੀ ਜ਼ਮਾਨਤ ਅਰਜ਼ੀ।',
    practicalRecordHi:
      'निर्णय की प्रति, दंड पर आदेश, जहां मांगी गई परिवीक्षा रिपोर्ट, प्रमाणित प्रति आवेदन, जहां लागू हो धारा 430(3) BNSS के तहत अंतरिम जमानत आवेदन।',
    advocacyFocusEn: [
      'Prepare mitigation: age, antecedents, dependents, custody already undergone.',
      'Check probation eligibility where applicable.',
    ],
    checklistEn: [
      'Confirm the judgment date and the BNSS judgment timeline.',
      'On conviction, prepare submissions on sentence and mitigation.',
      'Apply for the certified copy on the day of judgment.',
      'Advise on appeal and interim bail options where available.',
    ],
    checklistPa: [
      'ਫੈਸਲੇ ਦੀ ਮਿਤੀ ਅਤੇ BNSS ਫੈਸਲਾ ਮਿਆਦ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ।',
      'ਦੋਸ਼ੀ ਠਹਿਰਾਏ ਜਾਣ ਉੱਤੇ ਸਜ਼ਾ ਅਤੇ ਘਟਾਉਣ ਵਾਲੇ ਹਾਲਾਤ ਬਾਰੇ ਦਲੀਲਾਂ ਤਿਆਰ ਕਰੋ।',
      'ਫੈਸਲੇ ਵਾਲੇ ਦਿਨ ਹੀ ਤਸਦੀਕਸ਼ੁਦਾ ਕਾਪੀ ਲਈ ਅਰਜ਼ੀ ਦਿਓ।',
      'ਜਿੱਥੇ ਉਪਲਬਧ ਹੋਵੇ ਅਪੀਲ ਅਤੇ ਆਰਜ਼ੀ ਜ਼ਮਾਨਤ ਦੇ ਵਿਕਲਪਾਂ ਬਾਰੇ ਸਲਾਹ ਦਿਓ।',
    ],
    checklistHi: [
      'निर्णय की तिथि और BNSS निर्णय अवधि की पुष्टि करें।',
      'दोषसिद्धि पर दंड और कम करने वाली परिस्थितियों पर तर्क तैयार करें।',
      'निर्णय वाले दिन ही प्रमाणित प्रति के लिए आवेदन करें।',
      'जहां उपलब्ध हो अपील और अंतरिम जमानत के विकल्पों पर सलाह दें।',
    ],
    syntheticFileExcerpt: excerpt(
      9,
      'Synthetic Judgment & Sentence Note',
      'ਕਾਲਪਨਿਕ ਫੈਸਲਾ ਅਤੇ ਸਜ਼ਾ ਨੋਟ',
      'काल्पनिक निर्णय एवं दंड नोट',
      '[FICTIONAL] The synthetic Court of Session, Sangrur reserves judgment in SYNTH-P15-2026-031. Defence prepares a mitigation note for synthetic accused "S" (first offender, sole earner) for any sentencing hearing.',
      'ਫੈਸਲਾ ਅਤੇ ਸਜ਼ਾ ਬਾਰੇ ਸੁਣਵਾਈ',
      'निर्णय एवं दंड पर सुनवाई'
    ),
    officialSourceLocator: bnssLocator('BNSS 2023 ss. 258, 392, 393 & 401'),
    legalReviewRequired: true,
    legalReviewNote:
      'Pending legal review: confirm the BNSS judgment timeline (30 days, extendable to 45 days as noted in the CLPAV4 curriculum) and sentencing-hearing mapping against the official bare act.',
    editorialStage: 'draft',
    precedentTreatmentStatus: 'unverified',
    filingReady: false,
  },
];

export const PHASE15_STATUTORY_CROSSWALK: readonly Phase15StatutoryCrosswalkRow[] = [
  {
    id: 'p15-cw-351',
    topic: "Examination of the Accused",
    newLawProvision: 'BNSS 2023 s. 351',
    oldLawProvision: 'CrPC 1973 s. 313',
    correspondenceCategory: 'equivalent',
    practicalDifferenceEn: 'The accused is examined without oath on the incriminating circumstances, and may file a written statement; retained under the renumbered provision.',
    practicalDifferencePa: 'ਮੁਲਜ਼ਮ ਤੋਂ ਦੋਸ਼-ਸੂਚਕ ਹਾਲਾਤ ਬਾਰੇ ਬਿਨਾਂ ਸਹੁੰ ਪੁੱਛਗਿੱਛ ਹੁੰਦੀ ਹੈ ਅਤੇ ਉਹ ਲਿਖਤੀ ਬਿਆਨ ਦਾਇਰ ਕਰ ਸਕਦਾ ਹੈ; ਨਵੇਂ ਨੰਬਰ ਵਾਲੀ ਧਾਰਾ ਵਿੱਚ ਬਰਕਰਾਰ।',
    practicalDifferenceHi: 'अभियुक्त से दोष-सूचक परिस्थितियों पर बिना शपथ पूछताछ होती है और वह लिखित बयान दाखिल कर सकता है; नए क्रमांक वाली धारा में बरकरार।',
    legalReviewRequired: false,
  },
  {
    id: 'p15-cw-148-bsa',
    topic: 'Contradiction by Previous Written Statement',
    newLawProvision: 'BSA 2023 s. 148',
    oldLawProvision: 'IEA 1872 s. 145',
    correspondenceCategory: 'equivalent',
    practicalDifferenceEn: 'A witness may be cross-examined as to previous written statements and confronted with the relevant parts; the 3-step confrontation practice continues.',
    practicalDifferencePa: 'ਗਵਾਹ ਤੋਂ ਪਿਛਲੇ ਲਿਖਤੀ ਬਿਆਨਾਂ ਬਾਰੇ ਜਿਰ੍ਹਾ ਕੀਤੀ ਜਾ ਸਕਦੀ ਹੈ ਅਤੇ ਸੰਬੰਧਿਤ ਹਿੱਸਿਆਂ ਨਾਲ ਟਕਰਾਇਆ ਜਾ ਸਕਦਾ ਹੈ; 3-ਪੜਾਵੀ ਟਕਰਾਅ ਅਭਿਆਸ ਜਾਰੀ ਹੈ।',
    practicalDifferenceHi: 'साक्षी से पूर्व लिखित बयानों पर प्रतिपरीक्षा की जा सकती है और संबंधित भागों से आमना-सामना कराया जा सकता है; 3-चरणीय आमना-सामना अभ्यास जारी है।',
    legalReviewRequired: false,
  },
  {
    id: 'p15-cw-352',
    topic: 'Oral & Written Arguments',
    newLawProvision: 'BNSS 2023 s. 352',
    oldLawProvision: 'CrPC 1973 s. 314',
    correspondenceCategory: 'equivalent',
    practicalDifferenceEn: 'Parties may address oral arguments and submit concise written arguments that form part of the record.',
    practicalDifferencePa: 'ਧਿਰਾਂ ਜ਼ਬਾਨੀ ਬਹਿਸ ਕਰ ਸਕਦੀਆਂ ਹਨ ਅਤੇ ਸੰਖੇਪ ਲਿਖਤੀ ਦਲੀਲਾਂ ਦੇ ਸਕਦੀਆਂ ਹਨ ਜੋ ਰਿਕਾਰਡ ਦਾ ਹਿੱਸਾ ਬਣਦੀਆਂ ਹਨ।',
    practicalDifferenceHi: 'पक्ष मौखिक बहस कर सकते हैं और संक्षिप्त लिखित तर्क दे सकते हैं जो रिकॉर्ड का भाग बनते हैं।',
    legalReviewRequired: false,
  },
  {
    id: 'p15-cw-250',
    topic: 'Discharge & Framing of Charge (Sessions Trial)',
    newLawProvision: 'BNSS 2023 ss. 250–251',
    oldLawProvision: 'CrPC 1973 ss. 227–228',
    correspondenceCategory: 'partial_correspondence',
    practicalDifferenceEn: 'The discharge / charge framework is retained, with BNSS adding express timelines for discharge applications and framing of charge.',
    practicalDifferencePa: 'ਡਿਸਚਾਰਜ / ਦੋਸ਼ ਆਇਦ ਕਰਨ ਦਾ ਢਾਂਚਾ ਬਰਕਰਾਰ ਹੈ, ਅਤੇ BNSS ਨੇ ਡਿਸਚਾਰਜ ਅਰਜ਼ੀਆਂ ਅਤੇ ਦੋਸ਼ ਆਇਦ ਕਰਨ ਲਈ ਸਪਸ਼ਟ ਮਿਆਦਾਂ ਜੋੜੀਆਂ ਹਨ।',
    practicalDifferenceHi: 'उन्मोचन / आरोप विरचन का ढांचा बरकरार है, और BNSS ने उन्मोचन आवेदनों और आरोप विरचन के लिए स्पष्ट अवधियां जोड़ी हैं।',
    legalReviewRequired: true,
  },
  {
    id: 'p15-cw-254',
    topic: 'Prosecution Evidence (Examination-in-Chief)',
    newLawProvision: 'BNSS 2023 ss. 254 & 265; BSA 2023 ss. 142–143',
    oldLawProvision: 'CrPC 1973 ss. 231 & 242; IEA 1872 ss. 137–138',
    correspondenceCategory: 'partial_correspondence',
    practicalDifferenceEn: 'The prosecution evidence stage is retained; the CLPAV4 course map notes that audio-video testimony is allowed under the new framework.',
    practicalDifferencePa: 'ਇਸਤਗਾਸਾ ਗਵਾਹੀ ਦਾ ਪੜਾਅ ਬਰਕਰਾਰ ਹੈ; CLPAV4 ਕੋਰਸ ਨਕਸ਼ਾ ਦੱਸਦਾ ਹੈ ਕਿ ਨਵੇਂ ਢਾਂਚੇ ਵਿੱਚ ਆਡੀਓ-ਵੀਡੀਓ ਗਵਾਹੀ ਦੀ ਇਜਾਜ਼ਤ ਹੈ।',
    practicalDifferenceHi: 'अभियोजन साक्ष्य का चरण बरकरार है; CLPAV4 पाठ्यक्रम मानचित्र बताता है कि नए ढांचे में ऑडियो-वीडियो साक्ष्य की अनुमति है।',
    legalReviewRequired: true,
  },
  {
    id: 'p15-cw-258',
    topic: 'Judgment & Hearing on Sentence',
    newLawProvision: 'BNSS 2023 ss. 258, 392, 393 & 401',
    oldLawProvision: 'CrPC 1973 ss. 235, 353, 354 & 360',
    correspondenceCategory: 'partial_correspondence',
    practicalDifferenceEn: 'Judgment and the hearing on sentence are retained; the CLPAV4 curriculum notes a BNSS timeline for pronouncing judgment after arguments.',
    practicalDifferencePa: 'ਫੈਸਲਾ ਅਤੇ ਸਜ਼ਾ ਬਾਰੇ ਸੁਣਵਾਈ ਬਰਕਰਾਰ ਹਨ; CLPAV4 ਪਾਠਕ੍ਰਮ ਬਹਿਸ ਤੋਂ ਬਾਅਦ ਫੈਸਲਾ ਸੁਣਾਉਣ ਲਈ BNSS ਮਿਆਦ ਦੱਸਦਾ ਹੈ।',
    practicalDifferenceHi: 'निर्णय और दंड पर सुनवाई बरकरार हैं; CLPAV4 पाठ्यक्रम बहस के बाद निर्णय सुनाने के लिए BNSS अवधि बताता है।',
    legalReviewRequired: true,
  },
  {
    id: 'p15-cw-60day-discharge',
    topic: 'Express Timeline for Discharge Application (Sessions Trial)',
    newLawProvision: 'BNSS 2023 s. 250(1) — discharge application within 60 days from committal',
    oldLawProvision: 'CrPC 1973 s. 227 — no express statutory day limit for the discharge application',
    correspondenceCategory: 'newly_introduced',
    practicalDifferenceEn: 'BNSS introduces an express window to prefer a discharge application; advocates should diarise it from committal and verify the exact wording.',
    practicalDifferencePa: 'BNSS ਡਿਸਚਾਰਜ ਅਰਜ਼ੀ ਦੇਣ ਲਈ ਸਪਸ਼ਟ ਮਿਆਦ ਲਿਆਉਂਦਾ ਹੈ; ਵਕੀਲ ਇਸ ਨੂੰ ਕਮਿਟਲ ਤੋਂ ਡਾਇਰੀ ਵਿੱਚ ਲਿਖਣ ਅਤੇ ਸਹੀ ਸ਼ਬਦਾਵਲੀ ਦੀ ਜਾਂਚ ਕਰਨ।',
    practicalDifferenceHi: 'BNSS उन्मोचन आवेदन देने के लिए स्पष्ट अवधि लाता है; अधिवक्ता इसे कमिटल से डायरी में लिखें और सटीक शब्दावली की जांच करें।',
    legalReviewRequired: true,
  },
  {
    id: 'p15-cw-124a',
    topic: 'Charge Referring to the Omitted Sedition Offence',
    newLawProvision: 'Omitted in BNS 2023 (separate s. 152 sovereignty offence — not a verbatim equivalent)',
    oldLawProvision: 'IPC 1860 s. 124A (repealed / omitted)',
    correspondenceCategory: 'repealed',
    practicalDifferenceEn: 'At charge and discharge, a synthetic or old charge citing IPC s. 124A must be checked under BNSS s. 531 transitional savings and never treated as equivalent to BNS s. 152.',
    practicalDifferencePa: 'ਦੋਸ਼ ਅਤੇ ਡਿਸਚਾਰਜ ਵੇਲੇ IPC ਧਾਰਾ 124A ਦਾ ਹਵਾਲਾ ਦੇਣ ਵਾਲੇ ਦੋਸ਼ ਦੀ ਜਾਂਚ BNSS ਧਾਰਾ 531 ਦੇ ਸੰਕ੍ਰਮਣ ਬਚਾਅ ਅਧੀਨ ਕਰੋ ਅਤੇ ਇਸ ਨੂੰ BNS ਧਾਰਾ 152 ਦੇ ਬਰਾਬਰ ਨਾ ਮੰਨੋ।',
    practicalDifferenceHi: 'आरोप और उन्मोचन के समय IPC धारा 124A का उल्लेख करने वाले आरोप की जांच BNSS धारा 531 के संक्रमणकालीन बचाव के तहत करें और इसे BNS धारा 152 के समतुल्य न मानें।',
    legalReviewRequired: true,
  },
];

export const PHASE15_ASSESSMENT_QUESTIONS: readonly Phase15AssessmentQuestion[] = [
  {
    id: 'p15-q1-discharge-window',
    stageId: 'p15-stage-1-charge-discharge',
    promptEn: 'In a Sessions trial under BNSS 2023, from which date is the 60-day window for a discharge application counted?',
    promptPa: 'BNSS 2023 ਅਧੀਨ ਸੈਸ਼ਨ ਮੁਕੱਦਮੇ ਵਿੱਚ ਡਿਸਚਾਰਜ ਅਰਜ਼ੀ ਲਈ 60 ਦਿਨਾਂ ਦੀ ਮਿਆਦ ਕਿਸ ਮਿਤੀ ਤੋਂ ਗਿਣੀ ਜਾਂਦੀ ਹੈ?',
    promptHi: 'BNSS 2023 के तहत सत्र विचारण में उन्मोचन आवेदन के लिए 60 दिन की अवधि किस तिथि से गिनी जाती है?',
    options: [
      { id: 'a', labelEn: 'From the date of the FIR', labelPa: 'ਐਫ.ਆਈ.ਆਰ. ਦੀ ਮਿਤੀ ਤੋਂ', labelHi: 'एफआईआर की तिथि से' },
      { id: 'b', labelEn: 'From the date of committal', labelPa: 'ਕਮਿਟਲ ਦੀ ਮਿਤੀ ਤੋਂ', labelHi: 'कमिटल की तिथि से' },
      { id: 'c', labelEn: 'From the date of judgment', labelPa: 'ਫੈਸਲੇ ਦੀ ਮਿਤੀ ਤੋਂ', labelHi: 'निर्णय की तिथि से' },
      { id: 'd', labelEn: 'From the first defence witness', labelPa: 'ਪਹਿਲੇ ਬਚਾਅ ਗਵਾਹ ਤੋਂ', labelHi: 'पहले बचाव साक्षी से' },
    ],
    correctOptionId: 'b',
    rationaleEn: 'The CLPAV4 curriculum notes that under BNSS s. 250(1) a discharge application in a Sessions trial may be preferred within 60 days from committal (pending legal review of the exact wording).',
    rationalePa: 'CLPAV4 ਪਾਠਕ੍ਰਮ ਦੱਸਦਾ ਹੈ ਕਿ BNSS ਧਾਰਾ 250(1) ਅਧੀਨ ਸੈਸ਼ਨ ਮੁਕੱਦਮੇ ਵਿੱਚ ਡਿਸਚਾਰਜ ਅਰਜ਼ੀ ਕਮਿਟਲ ਤੋਂ 60 ਦਿਨਾਂ ਅੰਦਰ ਦਿੱਤੀ ਜਾ ਸਕਦੀ ਹੈ (ਸਹੀ ਸ਼ਬਦਾਵਲੀ ਦੀ ਕਾਨੂੰਨੀ ਸਮੀਖਿਆ ਬਾਕੀ)।',
    rationaleHi: 'CLPAV4 पाठ्यक्रम बताता है कि BNSS धारा 250(1) के तहत सत्र विचारण में उन्मोचन आवेदन कमिटल से 60 दिन के भीतर दिया जा सकता है (सटीक शब्दावली की विधिक समीक्षा शेष)।',
    statutoryRef: 'BNSS 2023 s. 250(1) (pending legal review)',
  },
  {
    id: 'p15-q2-leading-chief',
    stageId: 'p15-stage-3-examination-in-chief',
    promptEn: 'During examination-in-chief, what should defence counsel do if the prosecutor asks a leading question on a disputed fact?',
    promptPa: 'ਮੁੱਖ ਪੁੱਛਗਿੱਛ ਦੌਰਾਨ, ਜੇ ਸਰਕਾਰੀ ਵਕੀਲ ਵਿਵਾਦਿਤ ਤੱਥ ਉੱਤੇ ਸੁਝਾਊ ਸਵਾਲ ਪੁੱਛੇ ਤਾਂ ਬਚਾਅ ਵਕੀਲ ਨੂੰ ਕੀ ਕਰਨਾ ਚਾਹੀਦਾ ਹੈ?',
    promptHi: 'मुख्य परीक्षा के दौरान, यदि अभियोक्ता विवादित तथ्य पर सूचक प्रश्न पूछे तो बचाव अधिवक्ता को क्या करना चाहिए?',
    options: [
      { id: 'a', labelEn: 'Wait until final arguments', labelPa: 'ਅੰਤਿਮ ਬਹਿਸ ਤੱਕ ਉਡੀਕ ਕਰੋ', labelHi: 'अंतिम बहस तक प्रतीक्षा करें' },
      { id: 'b', labelEn: 'Raise the objection immediately on record', labelPa: 'ਤੁਰੰਤ ਰਿਕਾਰਡ ਉੱਤੇ ਇਤਰਾਜ਼ ਕਰੋ', labelHi: 'तुरंत रिकॉर्ड पर आपत्ति करें' },
      { id: 'c', labelEn: 'Ask the witness to answer anyway', labelPa: 'ਗਵਾਹ ਨੂੰ ਫਿਰ ਵੀ ਜਵਾਬ ਦੇਣ ਲਈ ਕਹੋ', labelHi: 'साक्षी से फिर भी उत्तर देने को कहें' },
      { id: 'd', labelEn: 'Ignore it, leading questions are always allowed', labelPa: 'ਅਣਡਿੱਠ ਕਰੋ, ਸੁਝਾਊ ਸਵਾਲ ਹਮੇਸ਼ਾ ਮਨਜ਼ੂਰ ਹਨ', labelHi: 'अनदेखा करें, सूचक प्रश्न हमेशा स्वीकार्य हैं' },
    ],
    correctOptionId: 'b',
    rationaleEn: 'Leading questions on disputed facts are restricted in examination-in-chief (BSA s. 146; old IEA s. 142); objections should be raised immediately.',
    rationalePa: 'ਮੁੱਖ ਪੁੱਛਗਿੱਛ ਵਿੱਚ ਵਿਵਾਦਿਤ ਤੱਥਾਂ ਉੱਤੇ ਸੁਝਾਊ ਸਵਾਲ ਸੀਮਿਤ ਹਨ (BSA ਧਾਰਾ 146; ਪੁਰਾਣੀ IEA ਧਾਰਾ 142); ਇਤਰਾਜ਼ ਤੁਰੰਤ ਕਰਨਾ ਚਾਹੀਦਾ ਹੈ।',
    rationaleHi: 'मुख्य परीक्षा में विवादित तथ्यों पर सूचक प्रश्न सीमित हैं (BSA धारा 146; पुरानी IEA धारा 142); आपत्ति तुरंत करनी चाहिए।',
    statutoryRef: 'BSA 2023 s. 146 / IEA 1872 s. 142',
  },
  {
    id: 'p15-q3-contradiction-steps',
    stageId: 'p15-stage-4-cross-examination',
    promptEn: 'Which sequence correctly proves an omission in a witness\'s police statement?',
    promptPa: 'ਗਵਾਹ ਦੇ ਪੁਲਿਸ ਬਿਆਨ ਵਿੱਚ ਛੱਡੇ ਗਏ ਤੱਥ ਨੂੰ ਕਿਹੜਾ ਕ੍ਰਮ ਸਹੀ ਢੰਗ ਨਾਲ ਸਾਬਤ ਕਰਦਾ ਹੈ?',
    promptHi: 'साक्षी के पुलिस बयान में छूटे तथ्य को कौन सा क्रम सही ढंग से सिद्ध करता है?',
    options: [
      { id: 'a', labelEn: 'Confront first, then ask the court assertion, then skip the IO', labelPa: 'ਪਹਿਲਾਂ ਟਕਰਾਓ, ਫਿਰ ਅਦਾਲਤੀ ਦਾਅਵਾ ਪੁੱਛੋ, ਫਿਰ IO ਨੂੰ ਛੱਡੋ', labelHi: 'पहले आमना-सामना, फिर न्यायालय दावा पूछें, फिर IO को छोड़ें' },
      { id: 'b', labelEn: 'Lock the court assertion, confront with the marked prior statement, prove through the IO', labelPa: 'ਅਦਾਲਤੀ ਦਾਅਵਾ ਪੱਕਾ ਕਰੋ, ਅੰਕਿਤ ਪਿਛਲੇ ਬਿਆਨ ਨਾਲ ਟਕਰਾਓ, IO ਰਾਹੀਂ ਸਾਬਤ ਕਰੋ', labelHi: 'न्यायालय दावा पक्का करें, अंकित पूर्व बयान से आमना-सामना कराएं, IO के माध्यम से सिद्ध करें' },
      { id: 'c', labelEn: 'Use the police statement to corroborate the witness', labelPa: 'ਗਵਾਹ ਦੀ ਪੁਸ਼ਟੀ ਲਈ ਪੁਲਿਸ ਬਿਆਨ ਵਰਤੋ', labelHi: 'साक्षी की पुष्टि के लिए पुलिस बयान का उपयोग करें' },
      { id: 'd', labelEn: 'Read the police statement aloud without confronting', labelPa: 'ਟਕਰਾਅ ਤੋਂ ਬਿਨਾਂ ਪੁਲਿਸ ਬਿਆਨ ਉੱਚੀ ਆਵਾਜ਼ ਵਿੱਚ ਪੜ੍ਹੋ', labelHi: 'आमना-सामना किए बिना पुलिस बयान जोर से पढ़ें' },
    ],
    correctOptionId: 'b',
    rationaleEn: 'The 3-step loop under BSA s. 148 with BNSS s. 181: lock, confront with the marked portion, and prove the omission through the Investigating Officer. Police statements are used to contradict, not corroborate.',
    rationalePa: 'BSA ਧਾਰਾ 148 ਅਤੇ BNSS ਧਾਰਾ 181 ਅਧੀਨ 3-ਪੜਾਵੀ ਤਰੀਕਾ: ਪੱਕਾ ਕਰੋ, ਅੰਕਿਤ ਹਿੱਸੇ ਨਾਲ ਟਕਰਾਓ, ਅਤੇ ਤਫ਼ਤੀਸ਼ੀ ਅਫ਼ਸਰ ਰਾਹੀਂ ਸਾਬਤ ਕਰੋ। ਪੁਲਿਸ ਬਿਆਨ ਵਿਰੋਧਾਭਾਸ ਲਈ ਵਰਤੇ ਜਾਂਦੇ ਹਨ, ਪੁਸ਼ਟੀ ਲਈ ਨਹੀਂ।',
    rationaleHi: 'BSA धारा 148 और BNSS धारा 181 के तहत 3-चरणीय तरीका: पक्का करें, अंकित भाग से आमना-सामना कराएं, और अन्वेषण अधिकारी के माध्यम से सिद्ध करें। पुलिस बयान विरोधाभास के लिए उपयोग होते हैं, पुष्टि के लिए नहीं।',
    statutoryRef: 'BSA 2023 s. 148; BNSS 2023 s. 181',
  },
  {
    id: 'p15-q4-accused-statement',
    stageId: 'p15-stage-6-accused-statement',
    promptEn: 'Which BNSS provision corresponds to the examination of the accused under old Section 313 CrPC?',
    promptPa: 'ਪੁਰਾਣੀ ਧਾਰਾ 313 CrPC ਅਧੀਨ ਮੁਲਜ਼ਮ ਦੀ ਪੁੱਛਗਿੱਛ ਨਾਲ ਕਿਹੜੀ BNSS ਧਾਰਾ ਮੇਲ ਖਾਂਦੀ ਹੈ?',
    promptHi: 'पुरानी धारा 313 CrPC के तहत अभियुक्त की परीक्षा से कौन सी BNSS धारा मेल खाती है?',
    options: [
      { id: 'a', labelEn: 'BNSS s. 250', labelPa: 'BNSS ਧਾਰਾ 250', labelHi: 'BNSS धारा 250' },
      { id: 'b', labelEn: 'BNSS s. 352', labelPa: 'BNSS ਧਾਰਾ 352', labelHi: 'BNSS धारा 352' },
      { id: 'c', labelEn: 'BNSS s. 351', labelPa: 'BNSS ਧਾਰਾ 351', labelHi: 'BNSS धारा 351' },
      { id: 'd', labelEn: 'BNSS s. 258', labelPa: 'BNSS ਧਾਰਾ 258', labelHi: 'BNSS धारा 258' },
    ],
    correctOptionId: 'c',
    rationaleEn: 'BNSS s. 351 corresponds to CrPC s. 313; the accused is not administered an oath and may file a written statement u/s 351(5).',
    rationalePa: 'BNSS ਧਾਰਾ 351, CrPC ਧਾਰਾ 313 ਨਾਲ ਮੇਲ ਖਾਂਦੀ ਹੈ; ਮੁਲਜ਼ਮ ਨੂੰ ਸਹੁੰ ਨਹੀਂ ਚੁਕਾਈ ਜਾਂਦੀ ਅਤੇ ਉਹ ਧਾਰਾ 351(5) ਅਧੀਨ ਲਿਖਤੀ ਬਿਆਨ ਦਾਇਰ ਕਰ ਸਕਦਾ ਹੈ।',
    rationaleHi: 'BNSS धारा 351, CrPC धारा 313 से मेल खाती है; अभियुक्त को शपथ नहीं दिलाई जाती और वह धारा 351(5) के तहत लिखित बयान दाखिल कर सकता है।',
    statutoryRef: 'BNSS 2023 s. 351 / CrPC 1973 s. 313',
  },
  {
    id: 'p15-q5-written-arguments',
    stageId: 'p15-stage-8-final-arguments',
    promptEn: 'Under which BNSS provision may a party file concise written arguments that are placed on the record?',
    promptPa: 'ਕਿਸ BNSS ਧਾਰਾ ਅਧੀਨ ਧਿਰ ਸੰਖੇਪ ਲਿਖਤੀ ਦਲੀਲਾਂ ਦਾਇਰ ਕਰ ਸਕਦੀ ਹੈ ਜੋ ਰਿਕਾਰਡ ਉੱਤੇ ਰੱਖੀਆਂ ਜਾਂਦੀਆਂ ਹਨ?',
    promptHi: 'किस BNSS धारा के तहत पक्ष संक्षिप्त लिखित तर्क दाखिल कर सकता है जो रिकॉर्ड पर रखे जाते हैं?',
    options: [
      { id: 'a', labelEn: 'BNSS s. 352', labelPa: 'BNSS ਧਾਰਾ 352', labelHi: 'BNSS धारा 352' },
      { id: 'b', labelEn: 'BNSS s. 187', labelPa: 'BNSS ਧਾਰਾ 187', labelHi: 'BNSS धारा 187' },
      { id: 'c', labelEn: 'BNSS s. 230', labelPa: 'BNSS ਧਾਰਾ 230', labelHi: 'BNSS धारा 230' },
      { id: 'd', labelEn: 'BNSS s. 483', labelPa: 'BNSS ਧਾਰਾ 483', labelHi: 'BNSS धारा 483' },
    ],
    correctOptionId: 'a',
    rationaleEn: 'BNSS s. 352 (old CrPC s. 314) deals with oral and written arguments; the written memorandum keeps core points on the judicial file.',
    rationalePa: 'BNSS ਧਾਰਾ 352 (ਪੁਰਾਣੀ CrPC ਧਾਰਾ 314) ਜ਼ਬਾਨੀ ਅਤੇ ਲਿਖਤੀ ਦਲੀਲਾਂ ਨਾਲ ਸੰਬੰਧਿਤ ਹੈ; ਲਿਖਤੀ ਦਲੀਲਾਂ ਮੁੱਖ ਨੁਕਤੇ ਅਦਾਲਤੀ ਫ਼ਾਈਲ ਉੱਤੇ ਰੱਖਦੀਆਂ ਹਨ।',
    rationaleHi: 'BNSS धारा 352 (पुरानी CrPC धारा 314) मौखिक और लिखित तर्कों से संबंधित है; लिखित तर्क मुख्य बिंदु न्यायिक फाइल पर रखते हैं।',
    statutoryRef: 'BNSS 2023 s. 352 / CrPC 1973 s. 314',
  },
];

// ---------------------------------------------------------------------------
// Assessment grading
// ---------------------------------------------------------------------------

export interface Phase15AssessmentFeedback {
  questionId: string;
  selectedOptionId: string | null;
  correctOptionId: string;
  isCorrect: boolean;
  statutoryRef: string;
  rationaleEn: string;
  rationalePa: string;
  rationaleHi: string;
}

export interface Phase15AssessmentResult {
  score: number;
  total: number;
  percentage: number;
  masteryBand: 'proficient' | 'developing' | 'needs_review';
  feedback: Phase15AssessmentFeedback[];
  filingReady: false;
  requiresAdvocateVerification: true;
  externalPaidAiEnabled: false;
  paymentsEnabled: false;
  realClientDataProcessingEnabled: false;
}

export function evaluatePhase15Assessment(
  answers: Record<string, string | undefined>
): Phase15AssessmentResult {
  let score = 0;
  const feedback: Phase15AssessmentFeedback[] = PHASE15_ASSESSMENT_QUESTIONS.map((q) => {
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
  const total = PHASE15_ASSESSMENT_QUESTIONS.length;
  const percentage = Math.round((score / total) * 100);
  const masteryBand: Phase15AssessmentResult['masteryBand'] =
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
// Cross-examination contradiction planner (study aid)
// ---------------------------------------------------------------------------

export type Phase15ConfrontationType = 'contradiction' | 'omission';

export interface Phase15CrossExaminationPlanInput {
  witnessId: unknown;
  confrontationType: unknown;
  courtAssertion: unknown;
  priorStatementRef: unknown;
  persistClientNoteUnencrypted?: boolean;
}

export interface Phase15CrossExaminationStep {
  stepNumber: 1 | 2 | 3;
  labelEn: string;
  instructionEn: string;
  instructionPa: string;
  instructionHi: string;
}

export interface Phase15CrossExaminationPlan {
  witnessId: string;
  witnessLabelEn: string;
  confrontationType: Phase15ConfrontationType;
  courtAssertion: string;
  priorStatementRef: string;
  statutoryBasis: string;
  steps: Phase15CrossExaminationStep[];
  studyNoteEn: string;
  syntheticRecordId: string;
  filingReady: false;
  requiresAdvocateVerification: true;
}

export type Phase15CrossExaminationPlanResult =
  | { ok: true; httpStatus: 200; plan: Phase15CrossExaminationPlan }
  | { ok: false; httpStatus: 422; code: string; error: string };

export function buildPhase15CrossExaminationPlan(
  input: Phase15CrossExaminationPlanInput
): Phase15CrossExaminationPlanResult {
  if (input.persistClientNoteUnencrypted === true) {
    return {
      ok: false,
      httpStatus: 422,
      code: 'UNENCRYPTED_CLIENT_STORAGE_FORBIDDEN',
      error: 'Cross-examination plans are memory-only; confidential client notes must never be stored in unencrypted localStorage.',
    };
  }
  const witnessId = typeof input.witnessId === 'string' ? input.witnessId : '';
  const witness = PHASE15_SYNTHETIC_TRIAL_RECORD.prosecutionWitnesses.find((w) => w.id === witnessId);
  if (!witness) {
    return {
      ok: false,
      httpStatus: 422,
      code: 'UNKNOWN_SYNTHETIC_WITNESS',
      error: 'witnessId must be one of the synthetic Phase 15 prosecution witnesses (SYNTH-PW1 … SYNTH-PW4).',
    };
  }
  const type = input.confrontationType;
  if (type !== 'contradiction' && type !== 'omission') {
    return {
      ok: false,
      httpStatus: 422,
      code: 'INVALID_CONFRONTATION_TYPE',
      error: 'confrontationType must be "contradiction" or "omission".',
    };
  }
  const assertion = typeof input.courtAssertion === 'string' ? input.courtAssertion.trim().slice(0, 600) : '';
  const prior = typeof input.priorStatementRef === 'string' ? input.priorStatementRef.trim().slice(0, 600) : '';
  if (!assertion || !prior) {
    return {
      ok: false,
      httpStatus: 422,
      code: 'MISSING_CONFRONTATION_INPUT',
      error: 'courtAssertion and priorStatementRef are required.',
    };
  }
  for (const text of [assertion, prior]) {
    const pii = detectConfidentialOrPiiContent(text);
    if (pii.hasConfidentialOrPii) {
      return {
        ok: false,
        httpStatus: 422,
        code: 'CONFIDENTIAL_OR_PII_BLOCKED',
        error: 'Blocked confidential/PII content: ' + pii.reasons.join(' '),
      };
    }
  }
  const isOmission = type === 'omission';
  return {
    ok: true,
    httpStatus: 200,
    plan: {
      witnessId: witness.id,
      witnessLabelEn: witness.labelEn,
      confrontationType: type,
      courtAssertion: assertion,
      priorStatementRef: prior,
      statutoryBasis: 'BSA 2023 s. 148 (IEA 1872 s. 145); BNSS 2023 s. 181 (CrPC 1973 s. 162)',
      steps: [
        {
          stepNumber: 1,
          labelEn: 'Lock the court statement',
          instructionEn: 'Confirm and record the exact assertion made in court: "' + assertion + '"',
          instructionPa: 'ਅਦਾਲਤ ਵਿੱਚ ਕੀਤੇ ਸਹੀ ਦਾਅਵੇ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ ਅਤੇ ਦਰਜ ਕਰੋ: "' + assertion + '"',
          instructionHi: 'न्यायालय में किए गए सटीक दावे की पुष्टि करें और दर्ज करें: "' + assertion + '"',
        },
        {
          stepNumber: 2,
          labelEn: 'Confront with the prior statement',
          instructionEn: isOmission
            ? 'Ask whether the witness told this to the police, then draw attention to the marked prior statement where it is absent: ' + prior
            : 'Draw the witness\'s attention to the marked portion of the prior statement that differs: ' + prior,
          instructionPa: isOmission
            ? 'ਪੁੱਛੋ ਕਿ ਕੀ ਗਵਾਹ ਨੇ ਇਹ ਗੱਲ ਪੁਲਿਸ ਨੂੰ ਦੱਸੀ ਸੀ, ਫਿਰ ਅੰਕਿਤ ਪਿਛਲੇ ਬਿਆਨ ਵੱਲ ਧਿਆਨ ਦਿਵਾਓ ਜਿੱਥੇ ਇਹ ਨਹੀਂ ਹੈ: ' + prior
            : 'ਗਵਾਹ ਦਾ ਧਿਆਨ ਪਿਛਲੇ ਬਿਆਨ ਦੇ ਅੰਕਿਤ ਹਿੱਸੇ ਵੱਲ ਦਿਵਾਓ ਜੋ ਵੱਖਰਾ ਹੈ: ' + prior,
          instructionHi: isOmission
            ? 'पूछें कि क्या साक्षी ने यह बात पुलिस को बताई थी, फिर अंकित पूर्व बयान की ओर ध्यान दिलाएं जहां यह नहीं है: ' + prior
            : 'साक्षी का ध्यान पूर्व बयान के अंकित भाग की ओर दिलाएं जो भिन्न है: ' + prior,
        },
        {
          stepNumber: 3,
          labelEn: 'Prove through the Investigating Officer',
          instructionEn: isOmission
            ? 'In the Investigating Officer\'s cross-examination, prove that the fact was not recorded in the prior statement.'
            : 'In the Investigating Officer\'s cross-examination, prove that the prior statement was recorded as confronted.',
          instructionPa: isOmission
            ? 'ਤਫ਼ਤੀਸ਼ੀ ਅਫ਼ਸਰ ਦੀ ਜਿਰ੍ਹਾ ਵਿੱਚ ਸਾਬਤ ਕਰੋ ਕਿ ਇਹ ਤੱਥ ਪਿਛਲੇ ਬਿਆਨ ਵਿੱਚ ਦਰਜ ਨਹੀਂ ਸੀ।'
            : 'ਤਫ਼ਤੀਸ਼ੀ ਅਫ਼ਸਰ ਦੀ ਜਿਰ੍ਹਾ ਵਿੱਚ ਸਾਬਤ ਕਰੋ ਕਿ ਪਿਛਲਾ ਬਿਆਨ ਟਕਰਾਅ ਅਨੁਸਾਰ ਹੀ ਦਰਜ ਹੋਇਆ ਸੀ।',
          instructionHi: isOmission
            ? 'अन्वेषण अधिकारी की प्रतिपरीक्षा में सिद्ध करें कि यह तथ्य पूर्व बयान में दर्ज नहीं था।'
            : 'अन्वेषण अधिकारी की प्रतिपरीक्षा में सिद्ध करें कि पूर्व बयान आमना-सामना के अनुसार ही दर्ज हुआ था।',
        },
      ],
      studyNoteEn:
        'Study aid on a synthetic record only. Previous police statements may be used to contradict, not to corroborate. Verify the deposition and the marked statement on the certified record before relying on any contradiction.',
      syntheticRecordId: PHASE15_SYNTHETIC_TRIAL_RECORD.id,
      filingReady: false,
      requiresAdvocateVerification: true,
    },
  };
}

// ---------------------------------------------------------------------------
// Study brief compiler
// ---------------------------------------------------------------------------

export interface CompilePhase15StudyBriefInput {
  stageIds: string[];
  studyNote?: string;
  language?: 'en' | 'pa' | 'hi' | 'bilingual';
  filingReady?: boolean;
  persistClientNoteUnencrypted?: boolean;
}

export interface Phase15CompiledBrief {
  generatedAt: string;
  language: 'en' | 'pa' | 'hi' | 'bilingual';
  syntheticRecordId: string;
  syntheticBadge: string;
  filingReady: false;
  requiresAdvocateVerification: true;
  advocateVerificationBanner: string;
  stagesIncluded: Array<{
    id: string;
    stageNumber: number;
    titleEn: string;
    titlePa: string;
    titleHi: string;
    newLawProvision: string;
    oldLawProvision: string;
    correspondenceCategory: StatutoryCorrespondenceCategory;
    legalReviewRequired: boolean;
    checklistEn: string[];
  }>;
  studyNote: string;
}

export type CompilePhase15StudyBriefResult =
  | { ok: true; httpStatus: 200; brief: Phase15CompiledBrief }
  | { ok: false; httpStatus: 422; error: string; code: string };

export function compilePhase15StudyBrief(
  input: CompilePhase15StudyBriefInput
): CompilePhase15StudyBriefResult {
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
        error: 'Blocked confidential/PII study note: ' + pii.reasons.join(' '),
      };
    }
  }
  const idSet = new Set(input.stageIds);
  const matched = TRIAL_ADVOCACY_JOURNEY_STAGES.filter((s) => idSet.has(s.id));
  if (matched.length === 0) {
    return {
      ok: false,
      httpStatus: 422,
      code: 'NO_VALID_STAGES_SELECTED',
      error: 'Select at least one valid Phase 15 Trial Advocacy stage.',
    };
  }
  return {
    ok: true,
    httpStatus: 200,
    brief: {
      generatedAt: new Date().toISOString(),
      language: input.language ?? 'bilingual',
      syntheticRecordId: PHASE15_SYNTHETIC_TRIAL_RECORD.id,
      syntheticBadge: PHASE15_SYNTHETIC_TRIAL_RECORD.badge,
      filingReady: false,
      requiresAdvocateVerification: true,
      advocateVerificationBanner: PHASE15_POLICY_LOCKS.advocateVerificationBanner,
      stagesIncluded: matched.map((s) => ({
        id: s.id,
        stageNumber: s.stageNumber,
        titleEn: s.titleEn,
        titlePa: s.titlePa,
        titleHi: s.titleHi,
        newLawProvision: s.newLawProvision,
        oldLawProvision: s.oldLawProvision,
        correspondenceCategory: s.correspondenceCategory,
        legalReviewRequired: s.legalReviewRequired,
        checklistEn: s.checklistEn,
      })),
      studyNote: cleanNote,
    },
  };
}

// ---------------------------------------------------------------------------
// Verification submission gate
// ---------------------------------------------------------------------------

export interface Phase15VerificationSubmissionInput {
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

export type Phase15VerificationSubmissionResult =
  | { ok: true; httpStatus: 200; stageId: string; editorialStage: 'legal_review'; filingReady: false }
  | { ok: false; httpStatus: 422; code: string; error: string };

export function validatePhase15VerificationSubmission(
  input: Phase15VerificationSubmissionInput
): Phase15VerificationSubmissionResult {
  const stage = TRIAL_ADVOCACY_JOURNEY_STAGES.find((s) => s.id === input.stageId);
  if (!stage) {
    return { ok: false, httpStatus: 422, code: 'UNKNOWN_STAGE_ID', error: 'Unknown Phase 15 stageId: ' + input.stageId };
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
    return { ok: false, httpStatus: 422, code: 'FILING_READY_FORBIDDEN', error: 'Phase 15 study records can never be marked filingReady=true.' };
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
