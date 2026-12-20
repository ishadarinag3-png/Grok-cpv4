import {
  OFFICIAL_LEGAL_DOMAINS,
  type EditorialStage,
  type FourPartVerificationRecord,
  type PrecedentTreatmentStatus,
  type StatutoryCorrespondenceCategory,
} from '@/lib/legal-verification';
import { detectConfidentialOrPiiContent } from '@/lib/storage-privacy-guard';

/**
 * Phase 13 — Medical & Forensic Records (Subject Phase)
 *
 * Bilingual (EN / Punjabi Gurmukhi / Hindi Devanagari) training journey on medical and forensic
 * records in a Punjab criminal case (PS Sunam City → SDJM Sunam → Sessions Judge Sangrur):
 * medico-legal report (MLR) and injury examination, post-mortem report, FSL exhibits and chain of
 * custody, sample collection and sealing, expert opinion and examination of the medical/forensic
 * witness, and contradictions between medical and other evidence.
 *
 * Legal-accuracy stance: section numbers are given ONLY where already used elsewhere in this
 * repository (BSA s. 63 / IEA s. 65B electronic-record certificates). Every other provision is
 * described in words and marked "pending Sole-Owner legal review" instead of guessing a number.
 *
 * Mandatory Legal, Security & Ethics Locks:
 * - Synthetic fictional file only (SYNTH-P13-2026-013); no real client, patient or case data.
 * - Never classify any provision/precedent as 'good_law'; require 4-part verification.
 * - An official-domain URL alone never verifies a claim.
 * - Distinguish equivalent, partial_correspondence, newly_introduced, and repealed.
 * - Study briefs are never filing-ready (filingReady: false).
 * - Practice state is memory-only; no confidential notes in unencrypted localStorage.
 * - Payments, external paid AI, external network calls and real client data remain hard-disabled.
 */

export const PHASE13_SYNTHETIC_FILE_ID = 'SYNTH-P13-2026-013';

export const PHASE13_POLICY_LOCKS = {
  filingReady: false as const,
  requiresAdvocateVerification: true as const,
  goodLawAllowed: false as const,
  officialDomainUrlAloneVerifies: false as const,
  paymentsEnabled: false as const,
  externalPaidAiEnabled: false as const,
  realClientDataProcessingEnabled: false as const,
  unencryptedClientLocalStorageAllowed: false as const,
  practiceStateStorage: 'memory_only' as const,
  externalNetworkCallsEnabled: false as const,
  notLegalAdvice: true as const,
  legalReviewStatus: 'pending_sole_owner_legal_review' as const,
  advocateVerificationBanner:
    'EDUCATIONAL STUDY BRIEF ONLY — NOT FILING-READY (filingReady: false). Synthetic medical/forensic training record. Every statutory description, section reference, medical/forensic procedure and local Sangrur/Sunam practice is pending Sole-Owner legal review and independent Punjabi/Hindi editorial review; mandatory advocate verification before any filing.',
} as const;

export type Phase13LegalReviewStatus = 'pending_sole_owner_legal_review';
export type Phase13StatutoryReferenceStatus =
  | 'repository_referenced_pending_legal_review'
  | 'described_in_words_pending_legal_review';

export interface Phase13LegalReviewItem {
  id: string;
  reference: string;
  reason: string;
  status: Phase13LegalReviewStatus;
}

export const PHASE13_LEGAL_REVIEW_REGISTER: readonly Phase13LegalReviewItem[] = [
  {
    id: 'p13-lr-mlr',
    reference: 'Medico-legal examination and MLR preparation duties of the examining medical officer',
    reason: 'Section numbers for medical examination of injured persons / accused deliberately not stated; describe in words pending Sole-Owner legal review.',
    status: 'pending_sole_owner_legal_review',
  },
  {
    id: 'p13-lr-pmr',
    reference: 'Inquest and post-mortem examination procedure (police inquest and Magistrate inquiry into cause of death)',
    reason: 'BNSS / CrPC section numbers for inquest and post-mortem not stated; pending Sole-Owner legal review.',
    status: 'pending_sole_owner_legal_review',
  },
  {
    id: 'p13-lr-forensic-investigation',
    reference: 'Forensic investigation / forensic team visit and videography for serious offences under BNSS 2023',
    reason: 'Believed to be newly introduced by BNSS; section number not stated pending Sole-Owner legal review.',
    status: 'pending_sole_owner_legal_review',
  },
  {
    id: 'p13-lr-expert-opinion',
    reference: 'Relevancy of expert opinion (medical and forensic science) under BSA 2023 and IEA 1872',
    reason: 'Section numbers for the expert-opinion provisions not stated; pending Sole-Owner legal review.',
    status: 'pending_sole_owner_legal_review',
  },
  {
    id: 'p13-lr-expert-reports',
    reference: 'Use of reports of Government scientific experts and deposition of medical witnesses under BNSS 2023 and CrPC 1973',
    reason: 'Section numbers not stated; pending Sole-Owner legal review.',
    status: 'pending_sole_owner_legal_review',
  },
  {
    id: 'p13-lr-bsa63',
    reference: 'BSA 2023 s. 63 / IEA 1872 s. 65B electronic-record certificate (hash value, Schedule)',
    reason: 'Referenced elsewhere in this repository; correspondence category and Schedule details still pending Sole-Owner legal review.',
    status: 'pending_sole_owner_legal_review',
  },
  {
    id: 'p13-lr-contradiction',
    reference: 'Evidentiary weight of medical opinion when it conflicts with ocular or other evidence',
    reason: 'Principle described generally; no judgment or citation is given, and any precedent reliance needs Sole-Owner 4-part verification.',
    status: 'pending_sole_owner_legal_review',
  },
];

const PENDING = 'pending Sole-Owner legal review';

export interface Phase13OfficialSourceLocator {
  actTitle: string;
  sectionLocator: string;
  officialSourceUrl: string;
  officialDomain: (typeof OFFICIAL_LEGAL_DOMAINS)[number];
  fourPartStatus: 'pending_sole_owner_4_part_verification';
  note: string;
}

export interface Phase13SyntheticExcerpt {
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

export interface MedicalForensicJourneyStage {
  id: string;
  stageNumber: number;
  titleEn: string;
  titlePa: string;
  titleHi: string;
  newLawProvision: string;
  oldLawProvision: string;
  statutoryReferenceStatus: Phase13StatutoryReferenceStatus;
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
  syntheticFileExcerpt: Phase13SyntheticExcerpt;
  officialSourceLocator: Phase13OfficialSourceLocator;
  editorialStage: EditorialStage;
  precedentTreatmentStatus: PrecedentTreatmentStatus;
  legalReviewStatus: Phase13LegalReviewStatus;
  filingReady: false;
}

const SYNTH_MARKER = `FICTIONAL CASE FILE · ${PHASE13_SYNTHETIC_FILE_ID} (EDUCATIONAL ONLY)`;
const SYNTH_PS = 'PS Sunam City, District Sangrur (Synthetic Training Record)';
const SYNTH_FORUM = 'SDJM Sunam / Sessions Judge Sangrur (Synthetic Training Record)';

function locator(actTitle: string, sectionLocator: string): Phase13OfficialSourceLocator {
  return {
    actTitle,
    sectionLocator,
    officialSourceUrl: 'https://www.indiacode.nic.in/',
    officialDomain: 'indiacode.nic.in',
    fourPartStatus: 'pending_sole_owner_4_part_verification',
    note: 'Official URL is a locator only; an official-domain URL alone never verifies a claim. Sole-Owner 4-part verification is required before live legal reliance.',
  };
}

function excerpt(
  n: number,
  titleEn: string,
  titlePa: string,
  titleHi: string,
  excerptEn: string,
  excerptPa: string,
  excerptHi: string
): Phase13SyntheticExcerpt {
  const pad = String(n).padStart(2, '0');
  return {
    syntheticMarker: SYNTH_MARKER,
    policeStation: SYNTH_PS,
    courtForum: SYNTH_FORUM,
    documentTitleEn: `${titleEn} — Stage ${pad}`,
    documentTitlePa: `${titlePa} — ਪੜਾਅ ${pad}`,
    documentTitleHi: `${titleHi} — चरण ${pad}`,
    excerptEn: `[FICTIONAL] ${excerptEn}`,
    excerptPa: `[ਕਾਲਪਨਿਕ] ${excerptPa} ਅਸਲ ਧਿਰਾਂ, ਮਰੀਜ਼ਾਂ ਜਾਂ ਮੁਕੱਦਮਿਆਂ ਨਾਲ ਕੋਈ ਸੰਬੰਧ ਨਹੀਂ।`,
    excerptHi: `[काल्पनिक] ${excerptHi} वास्तविक पक्षों, मरीजों या मामलों से कोई संबंध नहीं।`,
  };
}

export const MEDICAL_FORENSIC_JOURNEY_STAGES: readonly MedicalForensicJourneyStage[] = [
  {
    id: 'p13-stage-1-mlr-injury-examination',
    stageNumber: 1,
    titleEn: 'Medico-Legal Report (MLR) & Injury Examination',
    titlePa: 'ਮੈਡੀਕੋ-ਲੀਗਲ ਰਿਪੋਰਟ (MLR) ਅਤੇ ਸੱਟਾਂ ਦੀ ਜਾਂਚ',
    titleHi: 'मेडिको-लीगल रिपोर्ट (MLR) एवं चोटों की जांच',
    newLawProvision: `Medical examination of injured persons and of arrested persons (BNSS 2023) — provision described in words, ${PENDING}`,
    oldLawProvision: `Medical examination provisions (CrPC 1973) — provision described in words, ${PENDING}`,
    statutoryReferenceStatus: 'described_in_words_pending_legal_review',
    correspondenceCategory: 'partial_correspondence',
    correspondenceNoteEn:
      'Core MLR practice continues, but the exact BNSS ↔ CrPC correspondence for medical examination provisions is pending Sole-Owner legal review; no section numbers are asserted here.',
    summaryEn:
      'Read the MLR as a document: patient identification marks, date and time of examination, history as told, each injury with size, site and weapon opinion, nature (simple/grievous) and duration, and the doctor’s signature. Compare the MLR time with the DDR and FIR times.',
    summaryPa:
      'MLR ਨੂੰ ਇੱਕ ਦਸਤਾਵੇਜ਼ ਵਜੋਂ ਪੜ੍ਹੋ: ਮਰੀਜ਼ ਦੀ ਪਛਾਣ ਦੇ ਨਿਸ਼ਾਨ, ਜਾਂਚ ਦੀ ਮਿਤੀ ਅਤੇ ਸਮਾਂ, ਦੱਸਿਆ ਗਿਆ ਇਤਿਹਾਸ, ਹਰ ਸੱਟ ਦਾ ਆਕਾਰ, ਥਾਂ ਅਤੇ ਹਥਿਆਰ ਬਾਰੇ ਰਾਏ, ਕਿਸਮ (ਸਧਾਰਨ/ਗੰਭੀਰ) ਅਤੇ ਮਿਆਦ, ਅਤੇ ਡਾਕਟਰ ਦੇ ਦਸਤਖ਼ਤ। MLR ਦੇ ਸਮੇਂ ਨੂੰ ਡੀ.ਡੀ.ਆਰ. ਅਤੇ ਐੱਫ.ਆਈ.ਆਰ. ਦੇ ਸਮੇਂ ਨਾਲ ਮਿਲਾਓ।',
    summaryHi:
      'MLR को एक दस्तावेज के रूप में पढ़ें: मरीज की पहचान के निशान, जांच की तिथि और समय, बताया गया इतिहास, हर चोट का आकार, स्थान और हथियार पर राय, प्रकृति (साधारण/गंभीर) और अवधि, तथा डॉक्टर के हस्ताक्षर। MLR के समय को डीडीआर और एफआईआर के समय से मिलाएं।',
    practicalRecordEn:
      'MLR form, police request (ruqa) for medical examination, X-ray / CT requisition and report, supplementary opinion on weapon and nature of injury, discharge summary if admitted.',
    practicalRecordPa:
      'MLR ਫ਼ਾਰਮ, ਡਾਕਟਰੀ ਜਾਂਚ ਲਈ ਪੁਲਿਸ ਬੇਨਤੀ (ਰੁੱਕਾ), ਐਕਸ-ਰੇ / ਸੀ.ਟੀ. ਬੇਨਤੀ ਅਤੇ ਰਿਪੋਰਟ, ਹਥਿਆਰ ਅਤੇ ਸੱਟ ਦੀ ਕਿਸਮ ਬਾਰੇ ਪੂਰਕ ਰਾਏ, ਦਾਖ਼ਲ ਹੋਣ ਉੱਤੇ ਡਿਸਚਾਰਜ ਸਾਰ।',
    practicalRecordHi:
      'MLR फॉर्म, चिकित्सकीय जांच हेतु पुलिस अनुरोध (रुक्का), एक्स-रे / सीटी अनुरोध एवं रिपोर्ट, हथियार और चोट की प्रकृति पर पूरक राय, भर्ती होने पर डिस्चार्ज सार।',
    checklistEn: [
      'Note identification marks and the name of the person who brought the patient.',
      'Compare MLR examination time with DDR arrival and FIR registration times.',
      'List each injury with size, site, age and the opinion on the kind of weapon.',
      'Check whether a later opinion changed simple injury to grievous, and on what basis (e.g. X-ray).',
    ],
    checklistPa: [
      'ਪਛਾਣ ਦੇ ਨਿਸ਼ਾਨ ਅਤੇ ਮਰੀਜ਼ ਨੂੰ ਲਿਆਉਣ ਵਾਲੇ ਵਿਅਕਤੀ ਦਾ ਨਾਂ ਨੋਟ ਕਰੋ।',
      'MLR ਜਾਂਚ ਦੇ ਸਮੇਂ ਨੂੰ ਡੀ.ਡੀ.ਆਰ. ਆਮਦ ਅਤੇ ਐੱਫ.ਆਈ.ਆਰ. ਦਰਜ ਹੋਣ ਦੇ ਸਮੇਂ ਨਾਲ ਮਿਲਾਓ।',
      'ਹਰ ਸੱਟ ਦਾ ਆਕਾਰ, ਥਾਂ, ਉਮਰ ਅਤੇ ਹਥਿਆਰ ਦੀ ਕਿਸਮ ਬਾਰੇ ਰਾਏ ਦਰਜ ਕਰੋ।',
      'ਜਾਂਚੋ ਕਿ ਕੀ ਬਾਅਦ ਦੀ ਰਾਏ ਨੇ ਸਧਾਰਨ ਸੱਟ ਨੂੰ ਗੰਭੀਰ ਬਣਾਇਆ, ਅਤੇ ਕਿਸ ਆਧਾਰ ਉੱਤੇ (ਜਿਵੇਂ ਐਕਸ-ਰੇ)।',
    ],
    checklistHi: [
      'पहचान के निशान और मरीज को लाने वाले व्यक्ति का नाम नोट करें।',
      'MLR जांच के समय को डीडीआर आमद और एफआईआर दर्ज होने के समय से मिलाएं।',
      'हर चोट का आकार, स्थान, आयु और हथियार के प्रकार पर राय दर्ज करें।',
      'जांचें कि क्या बाद की राय ने साधारण चोट को गंभीर बनाया, और किस आधार पर (जैसे एक्स-रे)।',
    ],
    syntheticFileExcerpt: excerpt(
      1,
      'Synthetic MLR Extract',
      'ਕਾਲਪਨਿਕ MLR ਅੰਸ਼',
      'काल्पनिक MLR अंश',
      'MLR No. SYNTH-MLR-041: Patient "A" examined at 21:40 hrs; two lacerated wounds on the scalp; opinion reserved pending X-ray. Brought by a synthetic police official from PS Sunam City.',
      'ਸਿਖਲਾਈ MLR: ਸਿਰ ਉੱਤੇ ਦੋ ਫਟੇ ਹੋਏ ਜ਼ਖ਼ਮ; ਐਕਸ-ਰੇ ਤੱਕ ਰਾਏ ਰਾਖਵੀਂ।',
      'प्रशिक्षण MLR: सिर पर दो फटे घाव; एक्स-रे तक राय सुरक्षित।'
    ),
    officialSourceLocator: locator('Bharatiya Nagarik Suraksha Sanhita, 2023', `Medical examination provisions — ${PENDING}`),
    editorialStage: 'draft',
    precedentTreatmentStatus: 'unverified',
    legalReviewStatus: 'pending_sole_owner_legal_review',
    filingReady: false,
  },
  {
    id: 'p13-stage-2-post-mortem-report',
    stageNumber: 2,
    titleEn: 'Post-Mortem Examination Report (PMR) & Inquest Papers',
    titlePa: 'ਪੋਸਟਮਾਰਟਮ ਜਾਂਚ ਰਿਪੋਰਟ (PMR) ਅਤੇ ਮੌਤ ਦੀ ਪੜਤਾਲ ਦੇ ਕਾਗਜ਼',
    titleHi: 'पोस्टमार्टम जांच रिपोर्ट (PMR) एवं मृत्यु जांच के कागज',
    newLawProvision: `Inquest and post-mortem examination procedure (BNSS 2023) — provision described in words, ${PENDING}`,
    oldLawProvision: `Inquest and post-mortem examination procedure (CrPC 1973) — provision described in words, ${PENDING}`,
    statutoryReferenceStatus: 'described_in_words_pending_legal_review',
    correspondenceCategory: 'partial_correspondence',
    correspondenceNoteEn:
      'Post-mortem practice continues; correspondence of inquest provisions between CrPC and BNSS, including any audio-video recording requirement, is pending Sole-Owner legal review.',
    summaryEn:
      'Study the PMR structure: external and internal findings, injuries, estimated time since death, cause of death, and viscera preserved for chemical examination. Read it with the inquest report and the police request for post-mortem.',
    summaryPa:
      'PMR ਦੀ ਬਣਤਰ ਦਾ ਅਧਿਐਨ ਕਰੋ: ਬਾਹਰੀ ਅਤੇ ਅੰਦਰੂਨੀ ਨਤੀਜੇ, ਸੱਟਾਂ, ਮੌਤ ਤੋਂ ਬਾਅਦ ਦਾ ਅੰਦਾਜ਼ਨ ਸਮਾਂ, ਮੌਤ ਦਾ ਕਾਰਨ, ਅਤੇ ਰਸਾਇਣਕ ਜਾਂਚ ਲਈ ਸੰਭਾਲੇ ਗਏ ਅੰਗ। ਇਸ ਨੂੰ ਮੌਤ ਦੀ ਪੜਤਾਲ ਰਿਪੋਰਟ ਅਤੇ ਪੋਸਟਮਾਰਟਮ ਲਈ ਪੁਲਿਸ ਬੇਨਤੀ ਨਾਲ ਪੜ੍ਹੋ।',
    summaryHi:
      'PMR की संरचना का अध्ययन करें: बाहरी और आंतरिक निष्कर्ष, चोटें, मृत्यु के बाद का अनुमानित समय, मृत्यु का कारण, और रासायनिक जांच हेतु सुरक्षित अंग। इसे मृत्यु जांच रिपोर्ट और पोस्टमार्टम हेतु पुलिस अनुरोध के साथ पढ़ें।',
    practicalRecordEn:
      'Inquest report, police request for post-mortem, PMR, viscera preservation and dispatch note, FSL chemical examiner report on viscera.',
    practicalRecordPa:
      'ਮੌਤ ਦੀ ਪੜਤਾਲ ਰਿਪੋਰਟ, ਪੋਸਟਮਾਰਟਮ ਲਈ ਪੁਲਿਸ ਬੇਨਤੀ, PMR, ਅੰਗਾਂ ਦੀ ਸੰਭਾਲ ਅਤੇ ਭੇਜਣ ਦਾ ਨੋਟ, ਅੰਗਾਂ ਉੱਤੇ FSL ਰਸਾਇਣ ਪਰੀਖਕ ਦੀ ਰਿਪੋਰਟ।',
    practicalRecordHi:
      'मृत्यु जांच रिपोर्ट, पोस्टमार्टम हेतु पुलिस अनुरोध, PMR, अंगों के संरक्षण एवं प्रेषण का नोट, अंगों पर FSL रासायनिक परीक्षक की रिपोर्ट।',
    checklistEn: [
      'Match the PMR number and date with the inquest report and police request.',
      'Note estimated time since death and compare it with the alleged time of occurrence.',
      'Check whether viscera were preserved, sealed and sent, and whether the chemical report is on file.',
      'Separate observed findings from the doctor’s opinion on cause of death.',
    ],
    checklistPa: [
      'PMR ਨੰਬਰ ਅਤੇ ਮਿਤੀ ਨੂੰ ਮੌਤ ਦੀ ਪੜਤਾਲ ਰਿਪੋਰਟ ਅਤੇ ਪੁਲਿਸ ਬੇਨਤੀ ਨਾਲ ਮਿਲਾਓ।',
      'ਮੌਤ ਤੋਂ ਬਾਅਦ ਦਾ ਅੰਦਾਜ਼ਨ ਸਮਾਂ ਨੋਟ ਕਰੋ ਅਤੇ ਇਸ ਨੂੰ ਦੱਸੇ ਗਏ ਘਟਨਾ ਸਮੇਂ ਨਾਲ ਮਿਲਾਓ।',
      'ਜਾਂਚੋ ਕਿ ਅੰਗ ਸੰਭਾਲੇ, ਸੀਲ ਕੀਤੇ ਅਤੇ ਭੇਜੇ ਗਏ ਸਨ, ਅਤੇ ਕੀ ਰਸਾਇਣਕ ਰਿਪੋਰਟ ਫ਼ਾਈਲ ਵਿੱਚ ਹੈ।',
      'ਵੇਖੇ ਗਏ ਨਤੀਜਿਆਂ ਨੂੰ ਮੌਤ ਦੇ ਕਾਰਨ ਬਾਰੇ ਡਾਕਟਰ ਦੀ ਰਾਏ ਤੋਂ ਵੱਖ ਕਰੋ।',
    ],
    checklistHi: [
      'PMR संख्या और तिथि को मृत्यु जांच रिपोर्ट और पुलिस अनुरोध से मिलाएं।',
      'मृत्यु के बाद का अनुमानित समय नोट करें और उसे बताए गए घटना समय से मिलाएं।',
      'जांचें कि अंग सुरक्षित, सील और भेजे गए थे, और क्या रासायनिक रिपोर्ट फाइल में है।',
      'देखे गए निष्कर्षों को मृत्यु के कारण पर डॉक्टर की राय से अलग करें।',
    ],
    syntheticFileExcerpt: excerpt(
      2,
      'Synthetic PMR Extract',
      'ਕਾਲਪਨਿਕ PMR ਅੰਸ਼',
      'काल्पनिक PMR अंश',
      'PMR No. SYNTH-PMR-017: Time since death estimated as 12–24 hours; viscera preserved and sealed for chemical examination; cause of death reserved pending chemical report.',
      'ਸਿਖਲਾਈ PMR: ਮੌਤ ਤੋਂ ਬਾਅਦ 12–24 ਘੰਟੇ; ਰਸਾਇਣਕ ਜਾਂਚ ਲਈ ਅੰਗ ਸੀਲ; ਰਸਾਇਣਕ ਰਿਪੋਰਟ ਤੱਕ ਮੌਤ ਦਾ ਕਾਰਨ ਰਾਖਵਾਂ।',
      'प्रशिक्षण PMR: मृत्यु के बाद 12–24 घंटे; रासायनिक जांच हेतु अंग सील; रासायनिक रिपोर्ट तक मृत्यु का कारण सुरक्षित।'
    ),
    officialSourceLocator: locator('Bharatiya Nagarik Suraksha Sanhita, 2023', `Inquest / post-mortem provisions — ${PENDING}`),
    editorialStage: 'draft',
    precedentTreatmentStatus: 'unverified',
    legalReviewStatus: 'pending_sole_owner_legal_review',
    filingReady: false,
  },
  {
    id: 'p13-stage-3-fsl-chain-of-custody',
    stageNumber: 3,
    titleEn: 'Forensic Science Laboratory (FSL) Exhibits & Chain of Custody',
    titlePa: 'ਫੋਰੈਂਸਿਕ ਸਾਇੰਸ ਲੈਬਾਰਟਰੀ (FSL) ਨਮੂਨੇ ਅਤੇ ਹਿਰਾਸਤ ਦੀ ਲੜੀ',
    titleHi: 'फोरेंसिक साइंस लेबोरेटरी (FSL) प्रदर्श एवं अभिरक्षा श्रृंखला',
    newLawProvision: `Forensic investigation and forensic team visit for serious offences (BNSS 2023) — ${PENDING}`,
    oldLawProvision: 'No direct CrPC 1973 counterpart identified in this training draft — pending Sole-Owner legal review',
    statutoryReferenceStatus: 'described_in_words_pending_legal_review',
    correspondenceCategory: 'newly_introduced',
    correspondenceNoteEn:
      'The BNSS forensic-investigation requirement for serious offences is treated here as newly introduced; the section number and exact scope are pending Sole-Owner legal review.',
    summaryEn:
      'Trace each exhibit from seizure to FSL and back: seizure memo, seal impression, Malkhana (Register No. 19) entries, road certificate, FSL receipt noting seal condition, examination, and return. Any unexplained gap or broken seal is a point to examine.',
    summaryPa:
      'ਹਰ ਨਮੂਨੇ ਨੂੰ ਜ਼ਬਤੀ ਤੋਂ FSL ਅਤੇ ਵਾਪਸੀ ਤੱਕ ਟਰੇਸ ਕਰੋ: ਜ਼ਬਤੀ ਮੈਮੋ, ਮੋਹਰ ਦਾ ਨਮੂਨਾ, ਮਾਲਖ਼ਾਨਾ (ਰਜਿਸਟਰ ਨੰ. 19) ਇੰਦਰਾਜ, ਰੋਡ ਸਰਟੀਫਿਕੇਟ, ਮੋਹਰ ਦੀ ਹਾਲਤ ਦੱਸਣ ਵਾਲੀ FSL ਰਸੀਦ, ਜਾਂਚ ਅਤੇ ਵਾਪਸੀ। ਕੋਈ ਵੀ ਨਾ-ਸਮਝਾਈ ਖਾਲੀ ਥਾਂ ਜਾਂ ਟੁੱਟੀ ਮੋਹਰ ਜਾਂਚ ਦਾ ਨੁਕਤਾ ਹੈ।',
    summaryHi:
      'हर प्रदर्श को जब्ती से FSL और वापसी तक ट्रेस करें: जब्ती मेमो, मुहर का नमूना, मालखाना (रजिस्टर सं. 19) प्रविष्टियां, रोड सर्टिफिकेट, मुहर की स्थिति बताने वाली FSL रसीद, जांच और वापसी। कोई भी अस्पष्ट अंतराल या टूटी मुहर जांच का बिंदु है।',
    practicalRecordEn:
      'Seizure memo with seal impression, Register No. 19 (Malkhana) extract, road certificate, FSL forwarding letter and receipt, FSL report, returned parcel with seal.',
    practicalRecordPa:
      'ਮੋਹਰ ਦੇ ਨਮੂਨੇ ਨਾਲ ਜ਼ਬਤੀ ਮੈਮੋ, ਰਜਿਸਟਰ ਨੰ. 19 (ਮਾਲਖ਼ਾਨਾ) ਅੰਸ਼, ਰੋਡ ਸਰਟੀਫਿਕੇਟ, FSL ਭੇਜਣ ਪੱਤਰ ਅਤੇ ਰਸੀਦ, FSL ਰਿਪੋਰਟ, ਮੋਹਰ ਸਮੇਤ ਵਾਪਸ ਆਇਆ ਪਾਰਸਲ।',
    practicalRecordHi:
      'मुहर के नमूने सहित जब्ती मेमो, रजिस्टर सं. 19 (मालखाना) अंश, रोड सर्टिफिकेट, FSL प्रेषण पत्र एवं रसीद, FSL रिपोर्ट, मुहर सहित लौटा पार्सल।',
    checklistEn: [
      'Compare the seal impression on the seizure memo with the seal described by the FSL on receipt.',
      'Check Register No. 19 deposit and withdrawal dates against the road certificate.',
      'Look for unexplained delays between deposit in the Malkhana and dispatch to the FSL.',
      'Confirm the FSL report identifies the same parcel, seal and exhibit numbers.',
    ],
    checklistPa: [
      'ਜ਼ਬਤੀ ਮੈਮੋ ਉੱਤੇ ਮੋਹਰ ਦੇ ਨਮੂਨੇ ਨੂੰ FSL ਵੱਲੋਂ ਪ੍ਰਾਪਤੀ ਵੇਲੇ ਦੱਸੀ ਮੋਹਰ ਨਾਲ ਮਿਲਾਓ।',
      'ਰਜਿਸਟਰ ਨੰ. 19 ਦੀਆਂ ਜਮ੍ਹਾਂ ਅਤੇ ਕਢਵਾਉਣ ਦੀਆਂ ਮਿਤੀਆਂ ਨੂੰ ਰੋਡ ਸਰਟੀਫਿਕੇਟ ਨਾਲ ਜਾਂਚੋ।',
      'ਮਾਲਖ਼ਾਨੇ ਵਿੱਚ ਜਮ੍ਹਾਂ ਅਤੇ FSL ਨੂੰ ਭੇਜਣ ਵਿਚਕਾਰ ਨਾ-ਸਮਝਾਈ ਦੇਰੀ ਲੱਭੋ।',
      'ਪੁਸ਼ਟੀ ਕਰੋ ਕਿ FSL ਰਿਪੋਰਟ ਉਹੀ ਪਾਰਸਲ, ਮੋਹਰ ਅਤੇ ਨਮੂਨਾ ਨੰਬਰ ਦੱਸਦੀ ਹੈ।',
    ],
    checklistHi: [
      'जब्ती मेमो पर मुहर के नमूने को FSL द्वारा प्राप्ति पर बताई मुहर से मिलाएं।',
      'रजिस्टर सं. 19 की जमा और निकासी तिथियों को रोड सर्टिफिकेट से जांचें।',
      'मालखाना में जमा और FSL को भेजने के बीच अस्पष्ट देरी खोजें।',
      'पुष्टि करें कि FSL रिपोर्ट वही पार्सल, मुहर और प्रदर्श संख्या बताती है।',
    ],
    syntheticFileExcerpt: excerpt(
      3,
      'Synthetic FSL Chain-of-Custody Log',
      'ਕਾਲਪਨਿਕ FSL ਹਿਰਾਸਤ-ਲੜੀ ਲੌਗ',
      'काल्पनिक FSL अभिरक्षा-श्रृंखला लॉग',
      'Exhibit SYNTH-P13-EX-01 sealed with seal "SYN"; deposited in Malkhana; dispatched to FSL after 9 days; FSL receipt records seal intact.',
      'ਸਿਖਲਾਈ ਨਮੂਨਾ SYNTH-P13-EX-01 "SYN" ਮੋਹਰ ਨਾਲ ਸੀਲ; ਮਾਲਖ਼ਾਨੇ ਵਿੱਚ ਜਮ੍ਹਾਂ; 9 ਦਿਨਾਂ ਬਾਅਦ FSL ਭੇਜਿਆ।',
      'प्रशिक्षण प्रदर्श SYNTH-P13-EX-01 "SYN" मुहर से सील; मालखाना में जमा; 9 दिन बाद FSL भेजा।'
    ),
    officialSourceLocator: locator('Bharatiya Nagarik Suraksha Sanhita, 2023', `Forensic investigation provision — ${PENDING}`),
    editorialStage: 'draft',
    precedentTreatmentStatus: 'unverified',
    legalReviewStatus: 'pending_sole_owner_legal_review',
    filingReady: false,
  },
  {
    id: 'p13-stage-4-sample-collection-sealing',
    stageNumber: 4,
    titleEn: 'Sample Collection, Preservation & Sealing',
    titlePa: 'ਨਮੂਨਾ ਇਕੱਠਾ ਕਰਨਾ, ਸੰਭਾਲ ਅਤੇ ਸੀਲ ਕਰਨਾ',
    titleHi: 'नमूना संग्रह, संरक्षण एवं सीलिंग',
    newLawProvision: `Sample collection, preservation and sealing procedure (BNSS 2023 / special statutes) — ${PENDING}`,
    oldLawProvision: `Sample collection, preservation and sealing procedure (CrPC 1973 / special statutes) — ${PENDING}`,
    statutoryReferenceStatus: 'described_in_words_pending_legal_review',
    correspondenceCategory: 'equivalent',
    correspondenceNoteEn:
      'General collection, preservation and sealing practice is treated as continuing; any special-statute sampling rule (e.g. NDPS) and exact correspondence are pending Sole-Owner legal review.',
    summaryEn:
      'Check who collected the sample, where and when, how it was preserved, the seal used and who kept the seal, witness signatures on the parcel, and whether the sample seal was sent with the forwarding letter for comparison by the FSL.',
    summaryPa:
      'ਜਾਂਚੋ ਕਿ ਨਮੂਨਾ ਕਿਸ ਨੇ, ਕਿੱਥੇ ਅਤੇ ਕਦੋਂ ਇਕੱਠਾ ਕੀਤਾ, ਇਸ ਨੂੰ ਕਿਵੇਂ ਸੰਭਾਲਿਆ, ਕਿਹੜੀ ਮੋਹਰ ਵਰਤੀ ਅਤੇ ਮੋਹਰ ਕਿਸ ਕੋਲ ਰਹੀ, ਪਾਰਸਲ ਉੱਤੇ ਗਵਾਹਾਂ ਦੇ ਦਸਤਖ਼ਤ, ਅਤੇ ਕੀ FSL ਵੱਲੋਂ ਮਿਲਾਣ ਲਈ ਨਮੂਨਾ ਮੋਹਰ ਭੇਜਣ ਪੱਤਰ ਨਾਲ ਭੇਜੀ ਗਈ।',
    summaryHi:
      'जांचें कि नमूना किसने, कहां और कब लिया, इसे कैसे संरक्षित किया, कौन-सी मुहर लगी और मुहर किसके पास रही, पार्सल पर गवाहों के हस्ताक्षर, और क्या FSL द्वारा मिलान हेतु नमूना मुहर प्रेषण पत्र के साथ भेजी गई।',
    practicalRecordEn:
      'Sample collection memo, seal impression slip, witness attestations, forwarding letter with specimen seal, storage record.',
    practicalRecordPa:
      'ਨਮੂਨਾ ਇਕੱਠਾ ਕਰਨ ਦਾ ਮੈਮੋ, ਮੋਹਰ ਨਮੂਨਾ ਪਰਚੀ, ਗਵਾਹਾਂ ਦੀ ਤਸਦੀਕ, ਨਮੂਨਾ ਮੋਹਰ ਨਾਲ ਭੇਜਣ ਪੱਤਰ, ਭੰਡਾਰਨ ਰਿਕਾਰਡ।',
    practicalRecordHi:
      'नमूना संग्रह मेमो, मुहर नमूना पर्ची, गवाहों का सत्यापन, नमूना मुहर सहित प्रेषण पत्र, भंडारण रिकॉर्ड।',
    checklistEn: [
      'Identify the person who collected the sample and the place and time of collection.',
      'Check the seal used, who retained it, and whether a specimen seal accompanied the parcel.',
      'Verify witness signatures on the sealed parcel and memo.',
      'Check storage conditions and dates between collection and sealing.',
    ],
    checklistPa: [
      'ਨਮੂਨਾ ਇਕੱਠਾ ਕਰਨ ਵਾਲੇ ਵਿਅਕਤੀ ਅਤੇ ਇਕੱਠਾ ਕਰਨ ਦੀ ਥਾਂ ਤੇ ਸਮਾਂ ਪਛਾਣੋ।',
      'ਵਰਤੀ ਗਈ ਮੋਹਰ, ਇਸ ਨੂੰ ਰੱਖਣ ਵਾਲਾ, ਅਤੇ ਕੀ ਨਮੂਨਾ ਮੋਹਰ ਪਾਰਸਲ ਨਾਲ ਗਈ, ਜਾਂਚੋ।',
      'ਸੀਲ ਕੀਤੇ ਪਾਰਸਲ ਅਤੇ ਮੈਮੋ ਉੱਤੇ ਗਵਾਹਾਂ ਦੇ ਦਸਤਖ਼ਤ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ।',
      'ਇਕੱਠਾ ਕਰਨ ਅਤੇ ਸੀਲ ਕਰਨ ਵਿਚਕਾਰ ਭੰਡਾਰਨ ਹਾਲਤਾਂ ਅਤੇ ਮਿਤੀਆਂ ਜਾਂਚੋ।',
    ],
    checklistHi: [
      'नमूना लेने वाले व्यक्ति और संग्रह का स्थान व समय पहचानें।',
      'लगी मुहर, उसे रखने वाला, और क्या नमूना मुहर पार्सल के साथ गई, जांचें।',
      'सील किए पार्सल और मेमो पर गवाहों के हस्ताक्षर की पुष्टि करें।',
      'संग्रह और सीलिंग के बीच भंडारण स्थितियां और तिथियां जांचें।',
    ],
    syntheticFileExcerpt: excerpt(
      4,
      'Synthetic Sample & Seal Memo',
      'ਕਾਲਪਨਿਕ ਨਮੂਨਾ ਅਤੇ ਮੋਹਰ ਮੈਮੋ',
      'काल्पनिक नमूना एवं मुहर मेमो',
      'Sample SYNTH-P13-S-03 collected at scene; sealed with seal "SYN"; specimen seal enclosed with forwarding letter; two synthetic witnesses signed.',
      'ਸਿਖਲਾਈ ਨਮੂਨਾ SYNTH-P13-S-03 ਮੌਕੇ ਤੋਂ ਇਕੱਠਾ; "SYN" ਮੋਹਰ ਨਾਲ ਸੀਲ; ਨਮੂਨਾ ਮੋਹਰ ਨਾਲ ਨੱਥੀ।',
      'प्रशिक्षण नमूना SYNTH-P13-S-03 मौके से लिया; "SYN" मुहर से सील; नमूना मुहर संलग्न।'
    ),
    officialSourceLocator: locator('Bharatiya Nagarik Suraksha Sanhita, 2023', `Sampling and sealing provisions — ${PENDING}`),
    editorialStage: 'draft',
    precedentTreatmentStatus: 'unverified',
    legalReviewStatus: 'pending_sole_owner_legal_review',
    filingReady: false,
  },
  {
    id: 'p13-stage-5-expert-opinion-witness',
    stageNumber: 5,
    titleEn: 'Expert Opinion & Examination of the Medical / Forensic Witness',
    titlePa: 'ਮਾਹਰ ਦੀ ਰਾਏ ਅਤੇ ਡਾਕਟਰੀ / ਫੋਰੈਂਸਿਕ ਗਵਾਹ ਦੀ ਜਾਂਚ',
    titleHi: 'विशेषज्ञ राय एवं चिकित्सकीय / फोरेंसिक गवाह की परीक्षा',
    newLawProvision: `Relevancy of expert opinion (BSA 2023) and reports/deposition of medical and scientific experts (BNSS 2023) — ${PENDING}`,
    oldLawProvision: `Relevancy of expert opinion (IEA 1872) and reports/deposition of medical and scientific experts (CrPC 1973) — ${PENDING}`,
    statutoryReferenceStatus: 'described_in_words_pending_legal_review',
    correspondenceCategory: 'partial_correspondence',
    correspondenceNoteEn:
      'Expert-opinion rules continue in substance, but exact BSA/BNSS correspondence and any changes to use of expert reports are pending Sole-Owner legal review.',
    summaryEn:
      'Expert opinion is opinion evidence: examine the expert’s qualifications, the material examined, the method, the reasons given, and whether the opinion is definite or reserved. Prepare document-anchored questions for examination-in-chief and cross-examination.',
    summaryPa:
      'ਮਾਹਰ ਦੀ ਰਾਏ ਰਾਏ ਵਾਲਾ ਸਬੂਤ ਹੈ: ਮਾਹਰ ਦੀਆਂ ਯੋਗਤਾਵਾਂ, ਜਾਂਚੀ ਗਈ ਸਮੱਗਰੀ, ਤਰੀਕਾ, ਦਿੱਤੇ ਗਏ ਕਾਰਨ, ਅਤੇ ਕੀ ਰਾਏ ਨਿਸ਼ਚਿਤ ਹੈ ਜਾਂ ਰਾਖਵੀਂ, ਇਹ ਸਭ ਜਾਂਚੋ। ਮੁੱਖ ਜਾਂਚ ਅਤੇ ਜਿਰਾਹ ਲਈ ਦਸਤਾਵੇਜ਼-ਅਧਾਰਿਤ ਸਵਾਲ ਤਿਆਰ ਕਰੋ।',
    summaryHi:
      'विशेषज्ञ राय, राय वाला साक्ष्य है: विशेषज्ञ की योग्यताएं, जांची गई सामग्री, विधि, दिए गए कारण, और क्या राय निश्चित है या सुरक्षित, यह सब जांचें। मुख्य परीक्षा और प्रतिपरीक्षा हेतु दस्तावेज-आधारित प्रश्न तैयार करें।',
    practicalRecordEn:
      'MLR / PMR / FSL report, expert’s qualifications, police forwarding letter listing articles sent, deposition of the doctor or scientific officer.',
    practicalRecordPa:
      'MLR / PMR / FSL ਰਿਪੋਰਟ, ਮਾਹਰ ਦੀਆਂ ਯੋਗਤਾਵਾਂ, ਭੇਜੀਆਂ ਵਸਤੂਆਂ ਦੀ ਸੂਚੀ ਵਾਲਾ ਪੁਲਿਸ ਭੇਜਣ ਪੱਤਰ, ਡਾਕਟਰ ਜਾਂ ਵਿਗਿਆਨਕ ਅਧਿਕਾਰੀ ਦੀ ਗਵਾਹੀ।',
    practicalRecordHi:
      'MLR / PMR / FSL रिपोर्ट, विशेषज्ञ की योग्यताएं, भेजी गई वस्तुओं की सूची वाला पुलिस प्रेषण पत्र, डॉक्टर या वैज्ञानिक अधिकारी का बयान।',
    checklistEn: [
      'Record the expert’s qualifications and experience relevant to the opinion.',
      'List the articles or records the expert actually examined.',
      'Note whether reasons are given and whether the opinion is definite, probable or reserved.',
      'Prepare questions that test the opinion against the documents, without coaching or inventing facts.',
    ],
    checklistPa: [
      'ਰਾਏ ਨਾਲ ਸੰਬੰਧਿਤ ਮਾਹਰ ਦੀਆਂ ਯੋਗਤਾਵਾਂ ਅਤੇ ਤਜਰਬਾ ਦਰਜ ਕਰੋ।',
      'ਉਹ ਵਸਤੂਆਂ ਜਾਂ ਰਿਕਾਰਡ ਦਰਜ ਕਰੋ ਜੋ ਮਾਹਰ ਨੇ ਅਸਲ ਵਿੱਚ ਜਾਂਚੇ।',
      'ਨੋਟ ਕਰੋ ਕਿ ਕਾਰਨ ਦਿੱਤੇ ਗਏ ਹਨ ਅਤੇ ਕੀ ਰਾਏ ਨਿਸ਼ਚਿਤ, ਸੰਭਾਵੀ ਜਾਂ ਰਾਖਵੀਂ ਹੈ।',
      'ਅਜਿਹੇ ਸਵਾਲ ਤਿਆਰ ਕਰੋ ਜੋ ਰਾਏ ਨੂੰ ਦਸਤਾਵੇਜ਼ਾਂ ਨਾਲ ਪਰਖਣ, ਬਿਨਾਂ ਸਿਖਾਏ ਜਾਂ ਤੱਥ ਘੜੇ।',
    ],
    checklistHi: [
      'राय से संबंधित विशेषज्ञ की योग्यताएं और अनुभव दर्ज करें।',
      'वे वस्तुएं या रिकॉर्ड दर्ज करें जो विशेषज्ञ ने वास्तव में जांचे।',
      'नोट करें कि कारण दिए गए हैं और क्या राय निश्चित, संभावित या सुरक्षित है।',
      'ऐसे प्रश्न तैयार करें जो राय को दस्तावेजों से परखें, बिना सिखाए या तथ्य गढ़े।',
    ],
    syntheticFileExcerpt: excerpt(
      5,
      'Synthetic Expert Deposition Note',
      'ਕਾਲਪਨਿਕ ਮਾਹਰ ਗਵਾਹੀ ਨੋਟ',
      'काल्पनिक विशेषज्ञ बयान नोट',
      'Synthetic medical officer stated the scalp injuries "could be caused by a blunt weapon"; opinion given as possibility, not certainty.',
      'ਸਿਖਲਾਈ ਡਾਕਟਰੀ ਅਧਿਕਾਰੀ ਨੇ ਕਿਹਾ ਕਿ ਸਿਰ ਦੀਆਂ ਸੱਟਾਂ "ਖੁੰਢੇ ਹਥਿਆਰ ਨਾਲ ਹੋ ਸਕਦੀਆਂ ਹਨ"; ਰਾਏ ਸੰਭਾਵਨਾ ਵਜੋਂ।',
      'प्रशिक्षण चिकित्सा अधिकारी ने कहा कि सिर की चोटें "कुंद हथियार से हो सकती हैं"; राय संभावना के रूप में।'
    ),
    officialSourceLocator: locator('Bharatiya Sakshya Adhiniyam, 2023', `Expert opinion provisions — ${PENDING}`),
    editorialStage: 'draft',
    precedentTreatmentStatus: 'unverified',
    legalReviewStatus: 'pending_sole_owner_legal_review',
    filingReady: false,
  },
  {
    id: 'p13-stage-6-medical-vs-other-evidence',
    stageNumber: 6,
    titleEn: 'Contradictions Between Medical Evidence & Other Evidence',
    titlePa: 'ਡਾਕਟਰੀ ਸਬੂਤ ਅਤੇ ਹੋਰ ਸਬੂਤਾਂ ਵਿਚਕਾਰ ਵਿਰੋਧ',
    titleHi: 'चिकित्सकीय साक्ष्य एवं अन्य साक्ष्य के बीच विरोधाभास',
    newLawProvision: `Evaluation of medical opinion against ocular and other evidence (BSA 2023) — principle described generally, ${PENDING}`,
    oldLawProvision: `Evaluation of medical opinion against ocular and other evidence (IEA 1872) — principle described generally, ${PENDING}`,
    statutoryReferenceStatus: 'described_in_words_pending_legal_review',
    correspondenceCategory: 'equivalent',
    correspondenceNoteEn:
      'The general approach to weighing medical opinion against other evidence is treated as continuing; no judgment is cited, and any precedent reliance requires Sole-Owner 4-part verification.',
    summaryEn:
      'Build a comparison table: weapon and injury type, number of injuries, time of occurrence vs time since death or injury age, and place of injury vs site plan. Distinguish a real conflict from a mere possibility, and never present the comparison as a final conclusion.',
    summaryPa:
      'ਤੁਲਨਾ ਸਾਰਣੀ ਬਣਾਓ: ਹਥਿਆਰ ਅਤੇ ਸੱਟ ਦੀ ਕਿਸਮ, ਸੱਟਾਂ ਦੀ ਗਿਣਤੀ, ਘਟਨਾ ਦਾ ਸਮਾਂ ਬਨਾਮ ਮੌਤ ਤੋਂ ਬਾਅਦ ਦਾ ਸਮਾਂ ਜਾਂ ਸੱਟ ਦੀ ਉਮਰ, ਅਤੇ ਸੱਟ ਦੀ ਥਾਂ ਬਨਾਮ ਨਕਸ਼ਾ ਮੌਕਾ। ਅਸਲ ਵਿਰੋਧ ਨੂੰ ਸਿਰਫ਼ ਸੰਭਾਵਨਾ ਤੋਂ ਵੱਖ ਕਰੋ, ਅਤੇ ਤੁਲਨਾ ਨੂੰ ਕਦੇ ਅੰਤਿਮ ਸਿੱਟੇ ਵਜੋਂ ਪੇਸ਼ ਨਾ ਕਰੋ।',
    summaryHi:
      'तुलना तालिका बनाएं: हथियार और चोट का प्रकार, चोटों की संख्या, घटना का समय बनाम मृत्यु के बाद का समय या चोट की आयु, और चोट का स्थान बनाम नक्शा मौका। वास्तविक विरोध को केवल संभावना से अलग करें, और तुलना को कभी अंतिम निष्कर्ष के रूप में प्रस्तुत न करें।',
    practicalRecordEn:
      'MLR / PMR, FIR and witness statements, site plan (Naksha Mauka), recovery memo of weapon, FSL report, comparison table.',
    practicalRecordPa:
      'MLR / PMR, ਐੱਫ.ਆਈ.ਆਰ. ਅਤੇ ਗਵਾਹਾਂ ਦੇ ਬਿਆਨ, ਨਕਸ਼ਾ ਮੌਕਾ, ਹਥਿਆਰ ਦਾ ਬਰਾਮਦਗੀ ਮੈਮੋ, FSL ਰਿਪੋਰਟ, ਤੁਲਨਾ ਸਾਰਣੀ।',
    practicalRecordHi:
      'MLR / PMR, एफआईआर एवं गवाहों के बयान, नक्शा मौका, हथियार का बरामदगी मेमो, FSL रिपोर्ट, तुलना तालिका।',
    checklistEn: [
      'Compare the weapon described by witnesses with the weapon opinion in the MLR / PMR.',
      'Compare the alleged time of occurrence with the medical estimate of time.',
      'Check the number and location of injuries against each witness account.',
      'Mark each difference as a conflict, a possibility, or unexplained — for advocate review.',
    ],
    checklistPa: [
      'ਗਵਾਹਾਂ ਵੱਲੋਂ ਦੱਸੇ ਹਥਿਆਰ ਨੂੰ MLR / PMR ਵਿੱਚ ਹਥਿਆਰ ਬਾਰੇ ਰਾਏ ਨਾਲ ਮਿਲਾਓ।',
      'ਦੱਸੇ ਗਏ ਘਟਨਾ ਸਮੇਂ ਨੂੰ ਸਮੇਂ ਦੇ ਡਾਕਟਰੀ ਅੰਦਾਜ਼ੇ ਨਾਲ ਮਿਲਾਓ।',
      'ਹਰ ਗਵਾਹ ਦੇ ਬਿਆਨ ਨਾਲ ਸੱਟਾਂ ਦੀ ਗਿਣਤੀ ਅਤੇ ਥਾਂ ਜਾਂਚੋ।',
      'ਹਰ ਫ਼ਰਕ ਨੂੰ ਵਿਰੋਧ, ਸੰਭਾਵਨਾ ਜਾਂ ਨਾ-ਸਮਝਾਇਆ ਵਜੋਂ ਨਿਸ਼ਾਨ ਲਾਓ — ਵਕੀਲ ਦੀ ਸਮੀਖਿਆ ਲਈ।',
    ],
    checklistHi: [
      'गवाहों द्वारा बताए हथियार को MLR / PMR में हथियार पर राय से मिलाएं।',
      'बताए गए घटना समय को समय के चिकित्सकीय अनुमान से मिलाएं।',
      'हर गवाह के बयान से चोटों की संख्या और स्थान जांचें।',
      'हर अंतर को विरोध, संभावना या अस्पष्ट के रूप में चिह्नित करें — अधिवक्ता समीक्षा हेतु।',
    ],
    syntheticFileExcerpt: excerpt(
      6,
      'Synthetic Medical vs Ocular Comparison',
      'ਕਾਲਪਨਿਕ ਡਾਕਟਰੀ ਬਨਾਮ ਚਸ਼ਮਦੀਦ ਤੁਲਨਾ',
      'काल्पनिक चिकित्सकीय बनाम चश्मदीद तुलना',
      'Synthetic witness "W" described a sharp-edged weapon; synthetic MLR records lacerated wounds with blunt-weapon possibility. Difference marked for advocate review.',
      'ਸਿਖਲਾਈ ਗਵਾਹ "W" ਨੇ ਤਿੱਖੇ ਧਾਰ ਵਾਲਾ ਹਥਿਆਰ ਦੱਸਿਆ; ਸਿਖਲਾਈ MLR ਵਿੱਚ ਖੁੰਢੇ ਹਥਿਆਰ ਦੀ ਸੰਭਾਵਨਾ ਵਾਲੇ ਫਟੇ ਜ਼ਖ਼ਮ।',
      'प्रशिक्षण गवाह "W" ने तेज धार वाला हथियार बताया; प्रशिक्षण MLR में कुंद हथियार की संभावना वाले फटे घाव।'
    ),
    officialSourceLocator: locator('Bharatiya Sakshya Adhiniyam, 2023', `Weighing medical opinion — ${PENDING}`),
    editorialStage: 'draft',
    precedentTreatmentStatus: 'unverified',
    legalReviewStatus: 'pending_sole_owner_legal_review',
    filingReady: false,
  },
];

export interface Phase13StatutoryCrosswalkRow {
  id: string;
  topic: string;
  newLawProvision: string;
  oldLawProvision: string;
  correspondenceCategory: StatutoryCorrespondenceCategory;
  practicalDifferenceEn: string;
  practicalDifferencePa: string;
  practicalDifferenceHi: string;
  legalReviewStatus: Phase13LegalReviewStatus;
}

export const PHASE13_STATUTORY_CROSSWALK: readonly Phase13StatutoryCrosswalkRow[] = [
  {
    id: 'p13-cw-sampling-sealing',
    topic: 'Sample Collection, Preservation & Sealing Practice',
    newLawProvision: `BNSS 2023 sampling / sealing procedure — described in words, ${PENDING}`,
    oldLawProvision: `CrPC 1973 sampling / sealing procedure — described in words, ${PENDING}`,
    correspondenceCategory: 'equivalent',
    practicalDifferenceEn:
      'General practice of recording collection, preservation, seal and custody continues; exact correspondence pending Sole-Owner legal review.',
    practicalDifferencePa:
      'ਇਕੱਠਾ ਕਰਨ, ਸੰਭਾਲ, ਮੋਹਰ ਅਤੇ ਹਿਰਾਸਤ ਦਰਜ ਕਰਨ ਦਾ ਆਮ ਅਭਿਆਸ ਜਾਰੀ ਹੈ; ਸਹੀ ਪੱਤਰ-ਵਿਹਾਰ Sole-Owner ਕਾਨੂੰਨੀ ਸਮੀਖਿਆ ਲਈ ਬਾਕੀ ਹੈ।',
    practicalDifferenceHi:
      'संग्रह, संरक्षण, मुहर और अभिरक्षा दर्ज करने का सामान्य अभ्यास जारी है; सटीक पत्राचार Sole-Owner कानूनी समीक्षा हेतु लंबित है।',
    legalReviewStatus: 'pending_sole_owner_legal_review',
  },
  {
    id: 'p13-cw-bsa63',
    topic: 'Electronic Forensic Records (CCTV / digital exhibits) Certificate',
    newLawProvision: 'BSA 2023 s. 63 (Schedule certificate with hash value) — referenced in this repository, pending Sole-Owner legal review',
    oldLawProvision: 'IEA 1872 s. 65B — referenced in this repository, pending Sole-Owner legal review',
    correspondenceCategory: 'partial_correspondence',
    practicalDifferenceEn:
      'The electronic-record certificate continues, and this repository notes that BSA s. 63 adds a prescribed Schedule with hash value and expert attestation; confirm against the bare act.',
    practicalDifferencePa:
      'ਇਲੈਕਟ੍ਰਾਨਿਕ ਰਿਕਾਰਡ ਸਰਟੀਫਿਕੇਟ ਜਾਰੀ ਹੈ, ਅਤੇ ਇਹ ਰਿਪੋਜ਼ਟਰੀ ਨੋਟ ਕਰਦੀ ਹੈ ਕਿ BSA ਧਾਰਾ 63 ਹੈਸ਼ ਮੁੱਲ ਅਤੇ ਮਾਹਰ ਤਸਦੀਕ ਨਾਲ ਨਿਰਧਾਰਤ ਅਨੁਸੂਚੀ ਜੋੜਦੀ ਹੈ; ਮੂਲ ਐਕਟ ਨਾਲ ਪੁਸ਼ਟੀ ਕਰੋ।',
    practicalDifferenceHi:
      'इलेक्ट्रॉनिक रिकॉर्ड प्रमाणपत्र जारी है, और यह रिपॉजिटरी नोट करती है कि BSA धारा 63 हैश मान एवं विशेषज्ञ सत्यापन सहित निर्धारित अनुसूची जोड़ती है; मूल अधिनियम से पुष्टि करें।',
    legalReviewStatus: 'pending_sole_owner_legal_review',
  },
  {
    id: 'p13-cw-forensic-investigation',
    topic: 'Forensic Investigation / Forensic Team Visit for Serious Offences',
    newLawProvision: `BNSS 2023 forensic investigation requirement — ${PENDING}`,
    oldLawProvision: 'No direct CrPC 1973 counterpart identified in this training draft — pending Sole-Owner legal review',
    correspondenceCategory: 'newly_introduced',
    practicalDifferenceEn:
      'Treated as a newly introduced requirement for forensic investigation in serious offences; section number and scope pending Sole-Owner legal review.',
    practicalDifferencePa:
      'ਗੰਭੀਰ ਅਪਰਾਧਾਂ ਵਿੱਚ ਫੋਰੈਂਸਿਕ ਜਾਂਚ ਲਈ ਨਵੀਂ ਲੋੜ ਵਜੋਂ ਮੰਨਿਆ ਗਿਆ; ਧਾਰਾ ਨੰਬਰ ਅਤੇ ਘੇਰਾ Sole-Owner ਕਾਨੂੰਨੀ ਸਮੀਖਿਆ ਲਈ ਬਾਕੀ।',
    practicalDifferenceHi:
      'गंभीर अपराधों में फोरेंसिक जांच हेतु नई आवश्यकता के रूप में माना गया; धारा संख्या एवं दायरा Sole-Owner कानूनी समीक्षा हेतु लंबित।',
    legalReviewStatus: 'pending_sole_owner_legal_review',
  },
  {
    id: 'p13-cw-iea-replaced',
    topic: 'Indian Evidence Act, 1872 Framework for Expert & Medical Evidence',
    newLawProvision: 'Bharatiya Sakshya Adhiniyam, 2023 applies to proceedings from 01 July 2024, subject to transitional savings — pending Sole-Owner legal review',
    oldLawProvision: 'Indian Evidence Act, 1872 — repealed and replaced by BSA 2023 (transitional application for earlier proceedings) — pending Sole-Owner legal review',
    correspondenceCategory: 'repealed',
    practicalDifferenceEn:
      'The IEA 1872 stands repealed and replaced; for occurrences or proceedings before 01 July 2024, transitional rules may still apply and must be checked.',
    practicalDifferencePa:
      'IEA 1872 ਰੱਦ ਕਰਕੇ ਬਦਲ ਦਿੱਤਾ ਗਿਆ ਹੈ; 01 ਜੁਲਾਈ 2024 ਤੋਂ ਪਹਿਲਾਂ ਦੀਆਂ ਘਟਨਾਵਾਂ ਜਾਂ ਕਾਰਵਾਈਆਂ ਲਈ ਸੰਕ੍ਰਮਣ ਨਿਯਮ ਅਜੇ ਵੀ ਲਾਗੂ ਹੋ ਸਕਦੇ ਹਨ ਅਤੇ ਜਾਂਚਣੇ ਲਾਜ਼ਮੀ ਹਨ।',
    practicalDifferenceHi:
      'IEA 1872 निरस्त होकर प्रतिस्थापित है; 01 जुलाई 2024 से पहले की घटनाओं या कार्यवाहियों हेतु संक्रमण नियम अभी भी लागू हो सकते हैं और जांचने आवश्यक हैं।',
    legalReviewStatus: 'pending_sole_owner_legal_review',
  },
];

export interface Phase13AssessmentOption {
  id: 'a' | 'b' | 'c' | 'd';
  labelEn: string;
  labelPa: string;
  labelHi: string;
}

export interface Phase13AssessmentQuestion {
  id: string;
  stageId: string;
  promptEn: string;
  promptPa: string;
  promptHi: string;
  options: Phase13AssessmentOption[];
  correctOptionId: 'a' | 'b' | 'c' | 'd';
  rationaleEn: string;
  rationalePa: string;
  rationaleHi: string;
  statutoryRef: string;
}

export const PHASE13_ASSESSMENT_QUESTIONS: readonly Phase13AssessmentQuestion[] = [
  {
    id: 'p13-q1-mlr-time',
    stageId: 'p13-stage-1-mlr-injury-examination',
    promptEn: 'Which comparison is most useful when first checking a synthetic MLR against the police record?',
    promptPa: 'ਕਾਲਪਨਿਕ MLR ਨੂੰ ਪੁਲਿਸ ਰਿਕਾਰਡ ਨਾਲ ਪਹਿਲੀ ਵਾਰ ਜਾਂਚਣ ਵੇਲੇ ਕਿਹੜੀ ਤੁਲਨਾ ਸਭ ਤੋਂ ਲਾਭਦਾਇਕ ਹੈ?',
    promptHi: 'काल्पनिक MLR को पुलिस रिकॉर्ड से पहली बार जांचते समय कौन-सी तुलना सबसे उपयोगी है?',
    options: [
      { id: 'a', labelEn: 'Doctor’s handwriting style', labelPa: 'ਡਾਕਟਰ ਦੀ ਲਿਖਾਈ ਦੀ ਸ਼ੈਲੀ', labelHi: 'डॉक्टर की लिखावट की शैली' },
      { id: 'b', labelEn: 'MLR examination time vs DDR arrival and FIR registration times', labelPa: 'MLR ਜਾਂਚ ਸਮਾਂ ਬਨਾਮ ਡੀ.ਡੀ.ਆਰ. ਆਮਦ ਅਤੇ ਐੱਫ.ਆਈ.ਆਰ. ਦਰਜ ਹੋਣ ਦਾ ਸਮਾਂ', labelHi: 'MLR जांच समय बनाम डीडीआर आमद एवं एफआईआर दर्ज होने का समय' },
      { id: 'c', labelEn: 'Colour of the MLR form', labelPa: 'MLR ਫ਼ਾਰਮ ਦਾ ਰੰਗ', labelHi: 'MLR फॉर्म का रंग' },
      { id: 'd', labelEn: 'Hospital fee receipt', labelPa: 'ਹਸਪਤਾਲ ਫ਼ੀਸ ਰਸੀਦ', labelHi: 'अस्पताल शुल्क रसीद' },
    ],
    correctOptionId: 'b',
    rationaleEn: 'Timing comparison helps detect unexplained delays; it is a study check, not a conclusion.',
    rationalePa: 'ਸਮੇਂ ਦੀ ਤੁਲਨਾ ਨਾ-ਸਮਝਾਈ ਦੇਰੀ ਲੱਭਣ ਵਿੱਚ ਮਦਦ ਕਰਦੀ ਹੈ; ਇਹ ਅਧਿਐਨ ਜਾਂਚ ਹੈ, ਸਿੱਟਾ ਨਹੀਂ।',
    rationaleHi: 'समय की तुलना अस्पष्ट देरी खोजने में मदद करती है; यह अध्ययन जांच है, निष्कर्ष नहीं।',
    statutoryRef: `MLR timing check — procedural study point, ${PENDING}`,
  },
  {
    id: 'p13-q2-viscera',
    stageId: 'p13-stage-2-post-mortem-report',
    promptEn: 'When a synthetic PMR reserves the cause of death pending chemical examination, what should the learner check next?',
    promptPa: 'ਜਦੋਂ ਕਾਲਪਨਿਕ PMR ਰਸਾਇਣਕ ਜਾਂਚ ਤੱਕ ਮੌਤ ਦਾ ਕਾਰਨ ਰਾਖਵਾਂ ਰੱਖਦੀ ਹੈ, ਤਾਂ ਸਿੱਖਣ ਵਾਲੇ ਨੂੰ ਅੱਗੇ ਕੀ ਜਾਂਚਣਾ ਚਾਹੀਦਾ ਹੈ?',
    promptHi: 'जब काल्पनिक PMR रासायनिक जांच तक मृत्यु का कारण सुरक्षित रखती है, तो शिक्षार्थी को आगे क्या जांचना चाहिए?',
    options: [
      { id: 'a', labelEn: 'Whether viscera were preserved, sealed and sent, and the chemical report is on file', labelPa: 'ਕੀ ਅੰਗ ਸੰਭਾਲੇ, ਸੀਲ ਕੀਤੇ ਅਤੇ ਭੇਜੇ ਗਏ, ਅਤੇ ਰਸਾਇਣਕ ਰਿਪੋਰਟ ਫ਼ਾਈਲ ਵਿੱਚ ਹੈ', labelHi: 'क्या अंग सुरक्षित, सील और भेजे गए, और रासायनिक रिपोर्ट फाइल में है' },
      { id: 'b', labelEn: 'Nothing; the PMR is final', labelPa: 'ਕੁਝ ਨਹੀਂ; PMR ਅੰਤਿਮ ਹੈ', labelHi: 'कुछ नहीं; PMR अंतिम है' },
      { id: 'c', labelEn: 'Only the name of the hospital', labelPa: 'ਸਿਰਫ਼ ਹਸਪਤਾਲ ਦਾ ਨਾਂ', labelHi: 'केवल अस्पताल का नाम' },
      { id: 'd', labelEn: 'The accused’s bail application', labelPa: 'ਦੋਸ਼ੀ ਦੀ ਜ਼ਮਾਨਤ ਅਰਜ਼ੀ', labelHi: 'अभियुक्त का जमानत आवेदन' },
    ],
    correctOptionId: 'a',
    rationaleEn: 'A reserved opinion depends on the viscera chain and the chemical examiner’s report.',
    rationalePa: 'ਰਾਖਵੀਂ ਰਾਏ ਅੰਗਾਂ ਦੀ ਹਿਰਾਸਤ ਲੜੀ ਅਤੇ ਰਸਾਇਣ ਪਰੀਖਕ ਦੀ ਰਿਪੋਰਟ ਉੱਤੇ ਨਿਰਭਰ ਕਰਦੀ ਹੈ।',
    rationaleHi: 'सुरक्षित राय अंगों की अभिरक्षा श्रृंखला और रासायनिक परीक्षक की रिपोर्ट पर निर्भर करती है।',
    statutoryRef: `Post-mortem / viscera procedure — ${PENDING}`,
  },
  {
    id: 'p13-q3-seal',
    stageId: 'p13-stage-3-fsl-chain-of-custody',
    promptEn: 'Which record helps test whether an FSL parcel’s seal matched the seal at seizure?',
    promptPa: 'ਕਿਹੜਾ ਰਿਕਾਰਡ ਇਹ ਪਰਖਣ ਵਿੱਚ ਮਦਦ ਕਰਦਾ ਹੈ ਕਿ FSL ਪਾਰਸਲ ਦੀ ਮੋਹਰ ਜ਼ਬਤੀ ਵੇਲੇ ਦੀ ਮੋਹਰ ਨਾਲ ਮੇਲ ਖਾਂਦੀ ਸੀ?',
    promptHi: 'कौन-सा रिकॉर्ड यह परखने में मदद करता है कि FSL पार्सल की मुहर जब्ती के समय की मुहर से मेल खाती थी?',
    options: [
      { id: 'a', labelEn: 'Seal impression on the seizure memo compared with the FSL receipt’s seal note', labelPa: 'ਜ਼ਬਤੀ ਮੈਮੋ ਉੱਤੇ ਮੋਹਰ ਨਮੂਨਾ ਬਨਾਮ FSL ਰਸੀਦ ਦਾ ਮੋਹਰ ਨੋਟ', labelHi: 'जब्ती मेमो पर मुहर नमूना बनाम FSL रसीद का मुहर नोट' },
      { id: 'b', labelEn: 'The court cause list', labelPa: 'ਅਦਾਲਤੀ ਕਾਜ਼ ਲਿਸਟ', labelHi: 'न्यायालय कॉज लिस्ट' },
      { id: 'c', labelEn: 'The surety bond', labelPa: 'ਜ਼ਮਾਨਤੀ ਬਾਂਡ', labelHi: 'जमानत बांड' },
      { id: 'd', labelEn: 'The vakalatnama', labelPa: 'ਵਕਾਲਤਨਾਮਾ', labelHi: 'वकालतनामा' },
    ],
    correctOptionId: 'a',
    rationaleEn: 'Seal impressions and the FSL receipt’s seal-condition note are the core chain-of-custody comparison.',
    rationalePa: 'ਮੋਹਰ ਦੇ ਨਮੂਨੇ ਅਤੇ FSL ਰਸੀਦ ਦਾ ਮੋਹਰ-ਹਾਲਤ ਨੋਟ ਹਿਰਾਸਤ ਲੜੀ ਦੀ ਮੁੱਖ ਤੁਲਨਾ ਹਨ।',
    rationaleHi: 'मुहर के नमूने और FSL रसीद का मुहर-स्थिति नोट अभिरक्षा श्रृंखला की मुख्य तुलना हैं।',
    statutoryRef: `Chain of custody — practice study point, ${PENDING}`,
  },
  {
    id: 'p13-q4-specimen-seal',
    stageId: 'p13-stage-4-sample-collection-sealing',
    promptEn: 'Why is a specimen seal sent with the forwarding letter to the FSL in the training example?',
    promptPa: 'ਸਿਖਲਾਈ ਉਦਾਹਰਨ ਵਿੱਚ FSL ਨੂੰ ਭੇਜਣ ਪੱਤਰ ਨਾਲ ਨਮੂਨਾ ਮੋਹਰ ਕਿਉਂ ਭੇਜੀ ਜਾਂਦੀ ਹੈ?',
    promptHi: 'प्रशिक्षण उदाहरण में FSL को प्रेषण पत्र के साथ नमूना मुहर क्यों भेजी जाती है?',
    options: [
      { id: 'a', labelEn: 'To decorate the parcel', labelPa: 'ਪਾਰਸਲ ਸਜਾਉਣ ਲਈ', labelHi: 'पार्सल सजाने के लिए' },
      { id: 'b', labelEn: 'So the FSL can compare it with the seal on the parcel', labelPa: 'ਤਾਂ ਜੋ FSL ਇਸ ਨੂੰ ਪਾਰਸਲ ਦੀ ਮੋਹਰ ਨਾਲ ਮਿਲਾ ਸਕੇ', labelHi: 'ताकि FSL इसे पार्सल की मुहर से मिला सके' },
      { id: 'c', labelEn: 'To replace the witness signatures', labelPa: 'ਗਵਾਹਾਂ ਦੇ ਦਸਤਖ਼ਤਾਂ ਦੀ ਥਾਂ ਲੈਣ ਲਈ', labelHi: 'गवाहों के हस्ताक्षर के स्थान पर' },
      { id: 'd', labelEn: 'To calculate court fees', labelPa: 'ਅਦਾਲਤੀ ਫ਼ੀਸ ਗਿਣਨ ਲਈ', labelHi: 'न्यायालय शुल्क गणना हेतु' },
    ],
    correctOptionId: 'b',
    rationaleEn: 'A specimen seal allows comparison with the seal on the parcel when it is received.',
    rationalePa: 'ਨਮੂਨਾ ਮੋਹਰ ਪ੍ਰਾਪਤੀ ਵੇਲੇ ਪਾਰਸਲ ਦੀ ਮੋਹਰ ਨਾਲ ਮਿਲਾਣ ਦੀ ਇਜਾਜ਼ਤ ਦਿੰਦੀ ਹੈ।',
    rationaleHi: 'नमूना मुहर प्राप्ति पर पार्सल की मुहर से मिलान की अनुमति देती है।',
    statutoryRef: `Sealing practice — ${PENDING}`,
  },
  {
    id: 'p13-q5-contradiction',
    stageId: 'p13-stage-6-medical-vs-other-evidence',
    promptEn: 'A synthetic witness says a sharp weapon was used; the synthetic MLR notes lacerated wounds with a blunt-weapon possibility. What is the best study response?',
    promptPa: 'ਕਾਲਪਨਿਕ ਗਵਾਹ ਕਹਿੰਦਾ ਹੈ ਕਿ ਤਿੱਖਾ ਹਥਿਆਰ ਵਰਤਿਆ ਗਿਆ; ਕਾਲਪਨਿਕ MLR ਖੁੰਢੇ ਹਥਿਆਰ ਦੀ ਸੰਭਾਵਨਾ ਵਾਲੇ ਫਟੇ ਜ਼ਖ਼ਮ ਦੱਸਦੀ ਹੈ। ਸਭ ਤੋਂ ਵਧੀਆ ਅਧਿਐਨ ਜਵਾਬ ਕੀ ਹੈ?',
    promptHi: 'काल्पनिक गवाह कहता है कि तेज हथियार इस्तेमाल हुआ; काल्पनिक MLR कुंद हथियार की संभावना वाले फटे घाव बताती है। सबसे अच्छा अध्ययन उत्तर क्या है?',
    options: [
      { id: 'a', labelEn: 'Record the difference in a comparison table and mark it for advocate review', labelPa: 'ਫ਼ਰਕ ਨੂੰ ਤੁਲਨਾ ਸਾਰਣੀ ਵਿੱਚ ਦਰਜ ਕਰੋ ਅਤੇ ਵਕੀਲ ਦੀ ਸਮੀਖਿਆ ਲਈ ਨਿਸ਼ਾਨ ਲਾਓ', labelHi: 'अंतर को तुलना तालिका में दर्ज करें और अधिवक्ता समीक्षा हेतु चिह्नित करें' },
      { id: 'b', labelEn: 'Declare the witness false immediately', labelPa: 'ਗਵਾਹ ਨੂੰ ਤੁਰੰਤ ਝੂਠਾ ਘੋਸ਼ਿਤ ਕਰੋ', labelHi: 'गवाह को तुरंत झूठा घोषित करें' },
      { id: 'c', labelEn: 'Ignore the MLR', labelPa: 'MLR ਨੂੰ ਅਣਡਿੱਠਾ ਕਰੋ', labelHi: 'MLR को अनदेखा करें' },
      { id: 'd', labelEn: 'Mark the study brief filing-ready', labelPa: 'ਅਧਿਐਨ ਸੰਖੇਪ ਨੂੰ ਦਾਇਰ ਕਰਨ ਯੋਗ ਨਿਸ਼ਾਨ ਲਾਓ', labelHi: 'अध्ययन सार को दाखिल योग्य चिह्नित करें' },
    ],
    correctOptionId: 'a',
    rationaleEn: 'Differences must be analysed carefully and reviewed by an advocate; study output is never filing-ready.',
    rationalePa: 'ਫ਼ਰਕਾਂ ਦਾ ਧਿਆਨ ਨਾਲ ਵਿਸ਼ਲੇਸ਼ਣ ਅਤੇ ਵਕੀਲ ਵੱਲੋਂ ਸਮੀਖਿਆ ਲਾਜ਼ਮੀ ਹੈ; ਅਧਿਐਨ ਨਤੀਜਾ ਕਦੇ ਦਾਇਰ ਕਰਨ ਯੋਗ ਨਹੀਂ।',
    rationaleHi: 'अंतरों का सावधानी से विश्लेषण और अधिवक्ता द्वारा समीक्षा आवश्यक है; अध्ययन परिणाम कभी दाखिल योग्य नहीं।',
    statutoryRef: `Medical vs ocular evidence — principle described generally, ${PENDING}`,
  },
];

export interface Phase13AssessmentFeedback {
  questionId: string;
  selectedOptionId: string | null;
  correctOptionId: string;
  isCorrect: boolean;
  statutoryRef: string;
  rationaleEn: string;
  rationalePa: string;
  rationaleHi: string;
}

export interface Phase13AssessmentResult {
  score: number;
  total: number;
  percentage: number;
  masteryBand: 'proficient' | 'developing' | 'needs_review';
  feedback: Phase13AssessmentFeedback[];
  filingReady: false;
  requiresAdvocateVerification: true;
  externalPaidAiEnabled: false;
  paymentsEnabled: false;
  realClientDataProcessingEnabled: false;
}

export function evaluatePhase13Assessment(
  answers: Record<string, string | undefined>
): Phase13AssessmentResult {
  let score = 0;
  const feedback: Phase13AssessmentFeedback[] = PHASE13_ASSESSMENT_QUESTIONS.map((q) => {
    const selected = typeof answers[q.id] === 'string' ? (answers[q.id] as string) : null;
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
  const total = PHASE13_ASSESSMENT_QUESTIONS.length;
  const percentage = Math.round((score / total) * 100);
  const masteryBand: Phase13AssessmentResult['masteryBand'] =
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
// Synthetic FSL exhibit chain-of-custody inspector (study aid)
// ---------------------------------------------------------------------------

export const PHASE13_CHAIN_STEPS = [
  'collected_and_sealed',
  'deposited_malkhana',
  'dispatched_to_fsl',
  'received_by_fsl',
  'examined_by_fsl',
  'returned_after_examination',
] as const;

export type Phase13ChainStep = (typeof PHASE13_CHAIN_STEPS)[number];

export interface Phase13ChainEntry {
  step: Phase13ChainStep;
  custodianRole: string;
  sealIntact: boolean;
}

export interface Phase13ChainFinding {
  code: 'MISSING_STEP' | 'SEAL_NOT_INTACT' | 'OUT_OF_ORDER' | 'DUPLICATE_STEP';
  step: Phase13ChainStep;
  messageEn: string;
}

export interface Phase13ChainReport {
  exhibitId: string;
  syntheticOnly: true;
  entriesChecked: number;
  chainStatus: 'no_gaps_detected_in_synthetic_log' | 'gaps_detected';
  findings: Phase13ChainFinding[];
  studyNoteEn: string;
  filingReady: false;
  requiresAdvocateVerification: true;
}

export type Phase13ChainResult =
  | { ok: true; httpStatus: 200; report: Phase13ChainReport }
  | { ok: false; httpStatus: 422; code: string; error: string };

export function inspectPhase13ChainOfCustody(input: { exhibitId: unknown; entries: unknown }): Phase13ChainResult {
  const exhibitId = typeof input.exhibitId === 'string' ? input.exhibitId.trim() : '';
  if (!/^SYNTH-P13-[A-Z0-9-]{1,40}$/.test(exhibitId)) {
    return {
      ok: false,
      httpStatus: 422,
      code: 'NON_SYNTHETIC_EXHIBIT_BLOCKED',
      error: 'Only synthetic training exhibits with an ID starting "SYNTH-P13-" are accepted. Real client or case exhibits are not processed.',
    };
  }
  if (!Array.isArray(input.entries) || input.entries.length === 0 || input.entries.length > 50) {
    return { ok: false, httpStatus: 422, code: 'INVALID_CHAIN_ENTRIES', error: 'entries must be a non-empty array (max 50).' };
  }
  const entries: Phase13ChainEntry[] = [];
  for (const raw of input.entries) {
    if (!raw || typeof raw !== 'object') {
      return { ok: false, httpStatus: 422, code: 'INVALID_CHAIN_ENTRIES', error: 'Each entry must be an object.' };
    }
    const e = raw as Record<string, unknown>;
    if (typeof e.step !== 'string' || !(PHASE13_CHAIN_STEPS as readonly string[]).includes(e.step)) {
      return {
        ok: false,
        httpStatus: 422,
        code: 'UNKNOWN_CHAIN_STEP',
        error: `Unknown chain step. Use: ${PHASE13_CHAIN_STEPS.join(', ')}.`,
      };
    }
    entries.push({
      step: e.step as Phase13ChainStep,
      custodianRole: typeof e.custodianRole === 'string' ? e.custodianRole.slice(0, 120) : '',
      sealIntact: e.sealIntact !== false,
    });
  }

  const findings: Phase13ChainFinding[] = [];
  const seen = new Set<Phase13ChainStep>();
  let lastIndex = -1;
  for (const e of entries) {
    const idx = PHASE13_CHAIN_STEPS.indexOf(e.step);
    if (seen.has(e.step)) {
      findings.push({ code: 'DUPLICATE_STEP', step: e.step, messageEn: `Step "${e.step}" appears more than once.` });
    }
    if (idx < lastIndex) {
      findings.push({ code: 'OUT_OF_ORDER', step: e.step, messageEn: `Step "${e.step}" is recorded out of the expected custody order.` });
    }
    lastIndex = Math.max(lastIndex, idx);
    seen.add(e.step);
    if (!e.sealIntact) {
      findings.push({ code: 'SEAL_NOT_INTACT', step: e.step, messageEn: `Seal not recorded as intact at step "${e.step}".` });
    }
  }
  for (const step of PHASE13_CHAIN_STEPS) {
    if (!seen.has(step)) {
      findings.push({ code: 'MISSING_STEP', step, messageEn: `No entry for custody step "${step}".` });
    }
  }

  return {
    ok: true,
    httpStatus: 200,
    report: {
      exhibitId,
      syntheticOnly: true,
      entriesChecked: entries.length,
      chainStatus: findings.length === 0 ? 'no_gaps_detected_in_synthetic_log' : 'gaps_detected',
      findings,
      studyNoteEn:
        'Study aid only. A log with no detected gaps does not prove integrity, and a detected gap is not a legal conclusion; verify against the original memos, Malkhana register and FSL records with advocate review.',
      filingReady: false,
      requiresAdvocateVerification: true,
    },
  };
}

// ---------------------------------------------------------------------------
// Study brief compiler
// ---------------------------------------------------------------------------

export interface CompilePhase13StudyBriefInput {
  stageIds: string[];
  studyNote?: string;
  language?: 'en' | 'pa' | 'hi' | 'bilingual';
  filingReady?: boolean;
  persistClientNoteUnencrypted?: boolean;
}

export interface Phase13CompiledBrief {
  generatedAt: string;
  language: 'en' | 'pa' | 'hi' | 'bilingual';
  syntheticFileId: string;
  filingReady: false;
  requiresAdvocateVerification: true;
  advocateVerificationBanner: string;
  legalReviewStatus: Phase13LegalReviewStatus;
  stagesIncluded: Array<{
    id: string;
    stageNumber: number;
    titleEn: string;
    titlePa: string;
    titleHi: string;
    newLawProvision: string;
    oldLawProvision: string;
    correspondenceCategory: StatutoryCorrespondenceCategory;
    checklistEn: string[];
  }>;
  studyNote: string;
}

export type CompilePhase13StudyBriefResult =
  | { ok: true; httpStatus: 200; brief: Phase13CompiledBrief }
  | { ok: false; httpStatus: 422; error: string; code: string };

export function compilePhase13StudyBrief(input: CompilePhase13StudyBriefInput): CompilePhase13StudyBriefResult {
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
  const matched = MEDICAL_FORENSIC_JOURNEY_STAGES.filter((s) => idSet.has(s.id));
  if (matched.length === 0) {
    return {
      ok: false,
      httpStatus: 422,
      code: 'NO_VALID_STAGES_SELECTED',
      error: 'Select at least one valid Phase 13 Medical & Forensic Records stage.',
    };
  }
  return {
    ok: true,
    httpStatus: 200,
    brief: {
      generatedAt: new Date().toISOString(),
      language: input.language ?? 'bilingual',
      syntheticFileId: PHASE13_SYNTHETIC_FILE_ID,
      filingReady: false,
      requiresAdvocateVerification: true,
      advocateVerificationBanner: PHASE13_POLICY_LOCKS.advocateVerificationBanner,
      legalReviewStatus: 'pending_sole_owner_legal_review',
      stagesIncluded: matched.map((s) => ({
        id: s.id,
        stageNumber: s.stageNumber,
        titleEn: s.titleEn,
        titlePa: s.titlePa,
        titleHi: s.titleHi,
        newLawProvision: s.newLawProvision,
        oldLawProvision: s.oldLawProvision,
        correspondenceCategory: s.correspondenceCategory,
        checklistEn: s.checklistEn,
      })),
      studyNote: cleanNote,
    },
  };
}

// ---------------------------------------------------------------------------
// Verification submission gate
// ---------------------------------------------------------------------------

export interface Phase13VerificationSubmissionInput {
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

export type Phase13VerificationSubmissionResult =
  | { ok: true; httpStatus: 200; stageId: string; editorialStage: 'legal_review'; filingReady: false }
  | { ok: false; httpStatus: 422; code: string; error: string };

export function validatePhase13VerificationSubmission(
  input: Phase13VerificationSubmissionInput
): Phase13VerificationSubmissionResult {
  const stage = MEDICAL_FORENSIC_JOURNEY_STAGES.find((s) => s.id === input.stageId);
  if (!stage) {
    return { ok: false, httpStatus: 422, code: 'UNKNOWN_STAGE_ID', error: `Unknown Phase 13 stageId: ${input.stageId}` };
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
    return { ok: false, httpStatus: 422, code: 'FILING_READY_FORBIDDEN', error: 'Phase 13 study records can never be marked filingReady=true.' };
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
