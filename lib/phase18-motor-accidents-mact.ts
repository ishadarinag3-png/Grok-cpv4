import {
  OFFICIAL_LEGAL_DOMAINS,
  type EditorialStage,
  type FourPartVerificationRecord,
  type PrecedentTreatmentStatus,
  type StatutoryCorrespondenceCategory,
} from '@/lib/legal-verification';
import { detectConfidentialOrPiiContent } from '@/lib/storage-privacy-guard';

/**
 * Phase 18 — Motor Accidents, Rash & Negligent Driving & MACT Coordination (Subject Phase)
 *
 * Bilingual (English + Punjabi Gurmukhi ONLY) interactive training module covering dual-track
 * motor accident litigation in Punjab practice (Sunam Judicial Magistrate Courts, Sangrur MACT
 * Tribunal, and Punjab & Haryana High Court).
 *
 * Mandatory Legal, Security & Ethics Locks:
 * - Synthetic fictional training records only (SYNTH-P18-...); no real client data, FIRs or orders.
 * - Statutory references are research leads pending Sole-Owner 4-part legal verification.
 * - BNS/BNSS/BSA sections cross-checked against cached Official Gazette texts; MV Act / CMV Rules
 *   and unwritten Sangrur/Sunam local practices carry explicit VERIFICATION PENDING /
 *   PENDING LOCAL VERIFICATION markers.
 * - Never classify any authority as 'good_law'; no unverified case-law citation strings.
 * - All study briefs carry filingReady: false; practice state is memory-only.
 */

export const PHASE18_POLICY_LOCKS = {
  filingReady: false as const,
  requiresAdvocateVerification: true as const,
  goodLawAllowed: false as const,
  officialDomainUrlAloneVerifies: false as const,
  paymentsEnabled: false as const,
  externalPaidAiEnabled: false as const,
  externalNetworkCallsEnabled: false as const,
  realClientDataProcessingEnabled: false as const,
  unencryptedClientLocalStorageAllowed: false as const,
  notLegalAdvice: true as const,
  advocateVerificationBanner:
    'EDUCATIONAL STUDY BRIEF ONLY — NOT FILING-READY (filingReady: false). Every BNS/IPC, BNSS/CrPC and Motor Vehicles Act reference in this Phase 18 module is a research lead pending Sole-Owner 4-part legal verification; mandatory advocate verification before any filing.',
  dualTrackSeparationNote:
    'Dual-track rule: Criminal prosecution (proof beyond reasonable doubt before the Judicial Magistrate) and MACT compensation (preponderance of probabilities before the Motor Accident Claims Tribunal) remain strictly independent. No criminal outcome auto-populates MACT findings.',
} as const;

export type Phase18StatutoryReviewStatus =
  | 'research_lead_pending_legal_review'
  | 'standard_reference_pending_legal_review';

export type Phase18TrackId =
  | 'criminal_prosecution'
  | 'mact_compensation'
  | 'vehicle_insurance_supurdari'
  | 'local_tribunal_practice';

export type Phase18TopicKey =
  | 'fir_mlr_mechanical'
  | 'bns_ipc_crosswalk'
  | 'dar_mv_act'
  | 'supurdari_insurance'
  | 'mact_vs_criminal'
  | 'compensation_worksheet'
  | 'sangrur_sunam_practice';

export interface Phase18OfficialSourceLocator {
  actTitle: string;
  sectionLocator: string;
  officialSourceUrl: string;
  officialDomain: (typeof OFFICIAL_LEGAL_DOMAINS)[number];
  fourPartStatus: 'pending_sole_owner_4_part_verification';
  note: string;
}

export interface Phase18SyntheticExcerpt {
  recordId: string;
  syntheticMarker: string;
  policeStation: string;
  courtForum: string;
  documentTitleEn: string;
  documentTitlePa: string;
  excerptEn: string;
  excerptPa: string;
}

export interface MotorAccidentMactJourneyStage {
  id: string;
  stageNumber: number;
  topicKey: Phase18TopicKey;
  track: Phase18TrackId;
  titleEn: string;
  titlePa: string;
  newLawProvision: string;
  oldLawProvision: string;
  correspondenceCategory: StatutoryCorrespondenceCategory;
  correspondenceNoteEn: string;
  statutoryReviewStatus: Phase18StatutoryReviewStatus;
  summaryEn: string;
  summaryPa: string;
  practicalRecordEn: string;
  practicalRecordPa: string;
  checklistEn: string[];
  checklistPa: string[];
  proofQuestionsEn: string[];
  syntheticFileExcerpt: Phase18SyntheticExcerpt;
  officialSourceLocator: Phase18OfficialSourceLocator;
  editorialStage: EditorialStage;
  precedentTreatmentStatus: PrecedentTreatmentStatus;
  filingReady: false;
}

export interface Phase18SyntheticRecord {
  recordId: string;
  badge: string;
  track: Phase18TrackId;
  titleEn: string;
  titlePa: string;
  localityEn: string;
  forumEn: string;
  descriptionEn: string;
  filingReady: false;
}

export interface Phase18PracticeTrack {
  id: Phase18TrackId;
  nameEn: string;
  namePa: string;
  legalStandardEn: string;
  forumEn: string;
  primaryRecordsEn: string;
  remedyEn: string;
  appealRouteEn: string;
  stageIds: string[];
}

export interface Phase18StatutoryCrosswalkRow {
  id: string;
  topic: string;
  newLawProvision: string;
  oldLawProvision: string;
  correspondenceCategory: StatutoryCorrespondenceCategory;
  statutoryReviewStatus: Phase18StatutoryReviewStatus;
  practicalDifferenceEn: string;
  practicalDifferencePa: string;
}

export interface Phase18AssessmentOption {
  id: 'a' | 'b' | 'c' | 'd';
  labelEn: string;
  labelPa: string;
}

export interface Phase18AssessmentQuestion {
  id: string;
  stageId: string;
  promptEn: string;
  promptPa: string;
  options: Phase18AssessmentOption[];
  correctOptionId: 'a' | 'b' | 'c' | 'd';
  statutoryRef: string;
  rationaleEn: string;
  rationalePa: string;
}

export interface Phase18AssessmentFeedback {
  questionId: string;
  selectedOptionId: string | null;
  correctOptionId: 'a' | 'b' | 'c' | 'd';
  isCorrect: boolean;
  statutoryRef: string;
  rationaleEn: string;
  rationalePa: string;
}

export interface Phase18AssessmentResult {
  score: number;
  total: number;
  percentage: number;
  masteryBand: 'proficient' | 'developing' | 'needs_review';
  feedback: Phase18AssessmentFeedback[];
  filingReady: false;
  requiresAdvocateVerification: true;
  externalPaidAiEnabled: false;
  paymentsEnabled: false;
  realClientDataProcessingEnabled: false;
}

export const PHASE18_STATUTORY_CROSSWALK: Phase18StatutoryCrosswalkRow[] = [
  {
    id: 'p18-cw-rash-driving',
    topic: 'Rash driving or riding on a public way',
    newLawProvision: 'Sec. 281 BNS 2023 (Gazette verified)',
    oldLawProvision: 'Sec. 279 IPC 1860',
    correspondenceCategory: 'equivalent',
    statutoryReviewStatus: 'standard_reference_pending_legal_review',
    practicalDifferenceEn:
      'Substantive ingredients of rash or negligent driving on a public way remain equivalent; check date of collision under Sec. 531 BNSS before framing charge.',
    practicalDifferencePa:
      'ਜਨਤਕ ਰਸਤੇ ਉੱਤੇ ਤੇਜ਼-ਰਫ਼ਤਾਰ ਜਾਂ ਲਾਪਰਵਾਹੀ ਨਾਲ ਵਾਹਨ ਚਲਾਉਣ ਦੇ ਤੱਤ ਸਮਾਨ ਹਨ; ਚਾਰਜ ਫਰੇਮ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਧਾਰਾ 531 ਬੀ.ਐਨ.ਐਸ.ਐਸ. ਹੇਠ ਹਾਦਸੇ ਦੀ ਤਾਰੀਖ਼ ਜ਼ਰੂਰ ਜਾਂਚੋ.',
  },
  {
    id: 'p18-cw-death-negligence',
    topic: 'Causing death by negligence & hit-and-run sub-section',
    newLawProvision: 'Sec. 106(1) & Sec. 106(2) BNS 2023 (106(2) commencement: VERIFICATION PENDING)',
    oldLawProvision: 'Sec. 304A IPC 1860',
    correspondenceCategory: 'partial_correspondence',
    statutoryReviewStatus: 'research_lead_pending_legal_review',
    practicalDifferenceEn:
      'Sec. 106(1) BNS enhances maximum imprisonment to 5 years (2 years for registered medical practitioners); Sec. 106(2) creates a separate 10-year escape/non-reporting offence whose notification status must be verified against Official Gazette before relying on it.',
    practicalDifferencePa:
      'ਧਾਰਾ 106(1) ਬੀ.ਐਨ.ਐਸ. ਵਿੱਚ ਵੱਧ ਤੋਂ ਵੱਧ ਸਜ਼ਾ 5 ਸਾਲ ਹੈ; ਧਾਰਾ 106(2) ਹਾਦਸੇ ਤੋਂ ਬਾਅਦ ਭੱਜਣ ਅਤੇ ਰਿਪੋਰਟ ਨਾ ਕਰਨ ਬਾਰੇ ਵੱਖਰਾ ਜੁਰਮ ਬਣਾਉਂਦੀ ਹੈ, ਜਿਸ ਦੀ ਲਾਗੂ ਹੋਣ ਦੀ ਸੂਚਨਾ (VERIFICATION PENDING) ਗਜ਼ਟ ਤੋਂ ਜ਼ਰੂਰ ਜਾਂਚੋ.',
  },
  {
    id: 'p18-cw-endangering-life',
    topic: 'Act endangering life or personal safety / causing hurt by negligence',
    newLawProvision: 'Sec. 125, 125(a), 125(b) BNS 2023 (Gazette verified)',
    oldLawProvision: 'Sec. 336, 337, 338 IPC 1860',
    correspondenceCategory: 'partial_correspondence',
    statutoryReviewStatus: 'standard_reference_pending_legal_review',
    practicalDifferenceEn:
      'BNS consolidates former Sec. 336, 337 (simple hurt) and 338 (grievous hurt) IPC into Sec. 125 and its clauses (a) and (b) with revised fine ceilings.',
    practicalDifferencePa:
      'ਬੀ.ਐਨ.ਐਸ. ਨੇ ਪੁਰਾਣੀ ਧਾਰਾ 336, 337 ਅਤੇ 338 ਆਈ.ਪੀ.ਸੀ. ਨੂੰ ਧਾਰਾ 125 ਅਤੇ ਇਸ ਦੀਆਂ ਉਪ-ਧਾਰਾਵਾਂ (a) ਅਤੇ (b) ਵਿੱਚ ਇਕੱਠਾ ਕੀਤਾ ਹੈ.',
  },
  {
    id: 'p18-cw-supurdari',
    topic: 'Interim custody and release of seized motor vehicle (Supurdari)',
    newLawProvision: 'Sec. 497 BNSS 2023 (Gazette verified)',
    oldLawProvision: 'Sec. 451 CrPC 1973',
    correspondenceCategory: 'partial_correspondence',
    statutoryReviewStatus: 'standard_reference_pending_legal_review',
    practicalDifferenceEn:
      'Sec. 497 BNSS explicitly covers production during investigation as well as inquiry/trial and introduces statutory timelines for statement preparation, photography/videography, and disposal.',
    practicalDifferencePa:
      'ਧਾਰਾ 497 ਬੀ.ਐਨ.ਐਸ.ਐਸ. ਤਫ਼ਤੀਸ਼ ਦੌਰਾਨ ਵੀ ਵਾਹਨ ਦੀ ਸਪੁਰਦਾਰੀ ਅਤੇ ਫੋਟੋਗ੍ਰਾਫੀ/ਵੀਡੀਓਗ੍ਰਾਫੀ ਸਮੇਤ ਨਿਪਟਾਰੇ ਦੀ ਸਮਾਂ-ਸੀਮਾ ਨਿਰਧਾਰਤ ਕਰਦੀ ਹੈ.',
  },
  {
    id: 'p18-cw-dar-mv-act',
    topic: 'Mandatory police Detailed Accident Report (DAR) to MACT',
    newLawProvision: 'Sec. 159 Motor Vehicles Act, 1988 (as amended 2019) & CMV Rules Annexure XIII (VERIFICATION PENDING)',
    oldLawProvision: 'Former Sec. 158(6) MV Act, 1988 (pre-2019 amendment)',
    correspondenceCategory: 'newly_introduced',
    statutoryReviewStatus: 'research_lead_pending_legal_review',
    practicalDifferenceEn:
      'Post-2019 MV Act Sec. 159 requires time-bound Accident Information Reports to the MACT and insurer; verify exact Punjab state notification and current CMV Rules forms before filing.',
    practicalDifferencePa:
      '2019 ਦੀ ਸੋਧ ਤੋਂ ਬਾਅਦ ਮੋਟਰ ਵਹੀਕਲ ਐਕਟ ਦੀ ਧਾਰਾ 159 ਹੇਠ ਪੁਲਿਸ ਵੱਲੋਂ ਸਮਾਂ-ਬੱਧ ਡੀ.ਏ.ਆਰ. (DAR) ਟ੍ਰਿਬਿਊਨਲ ਅਤੇ ਬੀਮਾ ਕੰਪਨੀ ਨੂੰ ਭੇਜਣੀ ਲਾਜ਼ਮੀ ਹੈ (VERIFICATION PENDING).',
  },
  {
    id: 'p18-cw-repealed-sec140',
    topic: 'Legacy no-fault liability under repealed Sec. 140 MV Act',
    newLawProvision: 'Sec. 164 Motor Vehicles Act, 1988 (post-2019 fixed compensation — VERIFICATION PENDING)',
    oldLawProvision: 'Sec. 140 & Sec. 163A Motor Vehicles Act, 1988 (omitted by MV Amendment Act, 2019)',
    correspondenceCategory: 'repealed',
    statutoryReviewStatus: 'research_lead_pending_legal_review',
    practicalDifferenceEn:
      'Legacy Sec. 140 and Sec. 163A structured-formula provisions were omitted by the 2019 Amendment; always confirm the accident date against the commencement notification of Sec. 164.',
    practicalDifferencePa:
      'ਪੁਰਾਣੀਆਂ ਧਾਰਾਵਾਂ 140 ਅਤੇ 163A ਨੂੰ 2019 ਦੀ ਸੋਧ ਰਾਹੀਂ ਹਟਾ ਦਿੱਤਾ ਗਿਆ ਸੀ; ਧਾਰਾ 164 ਦੇ ਲਾਗੂ ਹੋਣ ਦੀ ਤਾਰੀਖ਼ ਹਾਦਸੇ ਦੀ ਤਾਰੀਖ਼ ਨਾਲ ਮਿਲਾ ਕੇ ਜ਼ਰੂਰ ਜਾਂਚੋ.',
  },
];

export const PHASE18_SYNTHETIC_RECORDS: Phase18SyntheticRecord[] = [
  {
    recordId: 'SYNTH-P18-FIR-01',
    badge: 'FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE',
    track: 'criminal_prosecution',
    titleEn: 'Synthetic Accident FIR, Site Plan & Mechanical Inspection Packet (Sunam–Patiala Road)',
    titlePa: 'ਨਕਲੀ ਹਾਦਸਾ ਐਫ.ਆਈ.ਆਰ., ਨਕਸ਼ਾ-ਮੌਕਾ ਅਤੇ ਮਕੈਨੀਕਲ ਰਿਪੋਰਟ ਫਾਈਲ (ਸੁਨਾਮ-ਪਟਿਆਲਾ ਰੋਡ)',
    localityEn: 'Sunam Udham Singh Wala, District Sangrur (Fictional)',
    forumEn: 'Judicial Magistrate First Class, Sunam',
    descriptionEn:
      'Fictional daytime two-wheeler vs goods carrier collision file containing GD entry, rough site plan with skid marks, MLR, and Motor Mechanic report.',
    filingReady: false,
  },
  {
    recordId: 'SYNTH-P18-DAR-02',
    badge: 'FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE',
    track: 'mact_compensation',
    titleEn: 'Synthetic Detailed Accident Report (DAR) & Policy Verification Index',
    titlePa: 'ਨਕਲੀ ਡਿਟੇਲਡ ਐਕਸੀਡੈਂਟ ਰਿਪੋਰਟ (DAR) ਅਤੇ ਬੀਮਾ ਪਾਲਿਸੀ ਜਾਂਚ ਸੂਚੀ',
    localityEn: 'Sangrur District MACT (Fictional)',
    forumEn: 'Motor Accident Claims Tribunal, Sangrur',
    descriptionEn:
      'Fictional police DAR bundle linking driver licence verification, RC, route permit, fitness certificate, and third-party insurance policy schedule.',
    filingReady: false,
  },
  {
    recordId: 'SYNTH-P18-SUP-03',
    badge: 'FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE',
    track: 'vehicle_insurance_supurdari',
    titleEn: 'Synthetic Sec. 497 BNSS Vehicle Supurdari Application & Bond Specimen',
    titlePa: 'ਨਕਲੀ ਧਾਰਾ 497 ਬੀ.ਐਨ.ਐਸ.ਐਸ. ਵਾਹਨ ਸਪੁਰਦਾਰੀ ਅਰਜ਼ੀ ਅਤੇ ਮੁਚਲਕਾ ਨਮੂਨਾ',
    localityEn: 'Sunam Court Complex (Fictional)',
    forumEn: 'Judicial Magistrate First Class, Sunam',
    descriptionEn:
      'Fictional interim release application for a seized commercial light-goods vehicle after mechanical inspection and colour photographs on record.',
    filingReady: false,
  },
  {
    recordId: 'SYNTH-P18-CALC-04',
    badge: 'FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE',
    track: 'mact_compensation',
    titleEn: 'Synthetic Dual-Occupation Functional Disability & Missing-Income Worksheet',
    titlePa: 'ਨਕਲੀ ਕਿੱਤਾ-ਅਧਾਰਤ ਅਪੰਗਤਾ ਅਤੇ ਅਧੂਰੀ ਆਮਦਨ ਮੁਆਵਜ਼ਾ ਵਰਕਸ਼ੀਟ',
    localityEn: 'Sangrur MACT (Fictional)',
    forumEn: 'Motor Accident Claims Tribunal, Sangrur',
    descriptionEn:
      'Fictional comparison showing how identical 35% medical limb impairment affects a commercial driver differently from a clerical worker when wage proof is disputed.',
    filingReady: false,
  },
];

export const PHASE18_PRACTICE_TRACKS: Phase18PracticeTrack[] = [
  {
    id: 'criminal_prosecution',
    nameEn: 'Criminal Prosecution Track (Magistrate)',
    namePa: 'ਫ਼ੌਜਦਾਰੀ ਮੁਕੱਦਮਾ ਟਰੈਕ (ਮੈਜਿਸਟ੍ਰੇਟ)',
    legalStandardEn: 'Proof beyond reasonable doubt; rashness or criminal negligence must be affirmatively established.',
    forumEn: 'Judicial Magistrate First Class (Sunam / Sangrur)',
    primaryRecordsEn: 'FIR, rough & scaled site plan, mechanical inspection report, MLR/PMR, eye-witness statements, recovery memo.',
    remedyEn: 'Bail, discharge/notice of accusation, cross-examination of IO & mechanic, acquittal or conviction.',
    appealRouteEn: 'Appeal to Sessions Court (Sangrur) / Revision to Punjab & Haryana High Court.',
    stageIds: ['p18-stage-1-fir-mlr-mechanical', 'p18-stage-2-bns-ipc-crosswalk'],
  },
  {
    id: 'mact_compensation',
    nameEn: 'MACT Compensation Track (Tribunal)',
    namePa: 'ਐਮ.ਏ.ਸੀ.ਟੀ. ਮੁਆਵਜ਼ਾ ਟਰੈਕ (ਟ੍ਰਿਬਿਊਨਲ)',
    legalStandardEn: 'Preponderance of probabilities; summary beneficial inquiry independent of criminal acquittal.',
    forumEn: 'Motor Accident Claims Tribunal (District / Additional District Judge, Sangrur)',
    primaryRecordsEn: 'DAR / Claim Petition under Sec. 166 MV Act, disability certificate, medical bills, income/occupation proof, dependency affidavit.',
    remedyEn: 'Interim/final compensation award with statutory interest and apportionment/FDR directions.',
    appealRouteEn: 'Statutory appeal to Punjab & Haryana High Court under Sec. 173 MV Act (subject to statutory deposit — VERIFICATION PENDING).',
    stageIds: ['p18-stage-3-dar-mv-act', 'p18-stage-5-mact-vs-criminal', 'p18-stage-6-compensation-worksheet'],
  },
  {
    id: 'vehicle_insurance_supurdari',
    nameEn: 'Vehicle Supurdari & Insurance Verification',
    namePa: 'ਵਾਹਨ ਸਪੁਰਦਾਰੀ ਅਤੇ ਬੀਮਾ ਜਾਂਚ',
    legalStandardEn: 'Prima facie registered ownership, valid documents, and preservation of physical evidence via photographs/panchnama.',
    forumEn: 'Judicial Magistrate First Class (during investigation/trial under Sec. 497 BNSS)',
    primaryRecordsEn: 'Registration Certificate (RC), driving licence endorsement, route permit, fitness certificate, insurance cover note.',
    remedyEn: 'Interim release on supurdaginama bond with undertaking not to alter or alienate vehicle.',
    appealRouteEn: 'Criminal Revision before Sessions Judge / High Court if release is arbitrarily refused.',
    stageIds: ['p18-stage-4-supurdari-insurance'],
  },
  {
    id: 'local_tribunal_practice',
    nameEn: 'Sangrur & Sunam Local Court Practice',
    namePa: 'ਸੰਗਰੂਰ ਅਤੇ ਸੁਨਾਮ ਸਥਾਨਕ ਅਦਾਲਤੀ ਅਭਿਆਸ',
    legalStandardEn: 'Strict adherence to copying-agency timelines, insurer notice service, and execution verification (PENDING LOCAL VERIFICATION).',
    forumEn: 'Sunam Court Complex & Sangrur District Courts / MACT',
    primaryRecordsEn: 'Certified copies of criminal challan, MACT zimni orders, calculation sheet, bank account details for disbursement.',
    remedyEn: 'Timely execution petition, insurer deposit tracking, and certified copy synchronization across both files.',
    appealRouteEn: 'High Court FAO (First Appeal from Order) registry compliance (PENDING LOCAL VERIFICATION).',
    stageIds: ['p18-stage-7-sangrur-sunam-practice'],
  },
];

export const MOTOR_ACCIDENT_MACT_JOURNEY_STAGES: MotorAccidentMactJourneyStage[] = [
  {
    id: 'p18-stage-1-fir-mlr-mechanical',
    stageNumber: 1,
    topicKey: 'fir_mlr_mechanical',
    track: 'criminal_prosecution',
    titleEn: 'FIR, Site Plan, MLR / Post-Mortem & Mechanical Inspection Report',
    titlePa: 'ਐਫ.ਆਈ.ਆਰ., ਨਕਸ਼ਾ-ਮੌਕਾ, ਐਮ.ਐਲ.ਆਰ. / ਪੋਸਟ-ਮਾਰਟਮ ਅਤੇ ਮਕੈਨੀਕਲ ਰਿਪੋਰਟ',
    newLawProvision: 'Sec. 173 & Sec. 193 BNSS 2023 (Gazette verified)',
    oldLawProvision: 'Sec. 154 & Sec. 173 CrPC 1973',
    correspondenceCategory: 'partial_correspondence',
    correspondenceNoteEn:
      'BNSS Sec. 173 and 193 carry forward FIR and police-report procedure with added electronic communication and victim-update duties.',
    statutoryReviewStatus: 'standard_reference_pending_legal_review',
    summaryEn:
      'Every motor accident file splits into two parallel tracks from day one. Before arguing rashness or claim quantum, map four foundational police records: the FIR/ruqa timing, the site plan showing road width and impact point, the MLR or post-mortem report linking injuries to road-traffic trauma, and the mechanical inspection report ruling out sudden brake or steering failure.',
    summaryPa:
      'ਹਰ ਸੜਕ ਹਾਦਸੇ ਦੀ ਫਾਈਲ ਪਹਿਲੇ ਦਿਨ ਤੋਂ ਦੋ ਵੱਖਰੇ ਟਰੈਕਾਂ ਵਿੱਚ ਵੰਡੀ ਜਾਂਦੀ ਹੈ. ਤੇਜ਼-ਰਫ਼ਤਾਰ ਜਾਂ ਮੁਆਵਜ਼ੇ ਉੱਤੇ ਬਹਿਸ ਤੋਂ ਪਹਿਲਾਂ ਚਾਰ ਬੁਨਿਆਦੀ ਰਿਕਾਰਡ ਮਿਲਾਓ: ਐਫ.ਆਈ.ਆਰ./ਰੁੱਕਾ ਦਾ ਸਮਾਂ, ਸੜਕ ਦੀ ਚੌੜਾਈ ਤੇ ਟੱਕਰ ਵਾਲਾ ਨਕਸ਼ਾ-ਮੌਕਾ, ਐਮ.ਐਲ.ਆਰ. ਜਾਂ ਪੋਸਟ-ਮਾਰਟਮ ਰਿਪੋਰਟ, ਅਤੇ ਮਕੈਨੀਕਲ ਰਿਪੋਰਟ.',
    practicalRecordEn:
      'Compare the exact point of impact (Mark A) on the site plan against damage zones on both vehicles in the mechanical report. Unexplained delay between hospital ruqa and FIR registration often becomes the central dispute on driver identity.',
    practicalRecordPa:
      'ਨਕਸ਼ਾ-ਮੌਕਾ ਉੱਤੇ ਟੱਕਰ ਦੇ ਬਿੰਦੂ (Mark A) ਦਾ ਮਕੈਨੀਕਲ ਰਿਪੋਰਟ ਵਿੱਚ ਦਰਜ ਦੋਵੇਂ ਵਾਹਨਾਂ ਦੇ ਨੁਕਸਾਨ ਨਾਲ ਮਿਲਾਨ ਕਰੋ. ਹਸਪਤਾਲ ਰੁੱਕੇ ਅਤੇ ਐਫ.ਆਈ.ਆਰ. ਵਿਚਕਾਰ ਬੇਵਜ੍ਹਾ ਦੇਰੀ ਅਕਸਰ ਡਰਾਈਵਰ ਦੀ ਪਛਾਣ ਉੱਤੇ ਵਿਵਾਦ ਪੈਦਾ ਕਰਦੀ ਹੈ.',
    checklistEn: [
      'Record exact collision date to confirm whether BNS/BNSS (on or after 01-07-2024) or IPC/CrPC governs the criminal trial.',
      'Check hospital ruqa time, MLR injury numbering, and whether driver name or registration number appeared in the first version.',
      'Verify whether the mechanical inspector noted fresh paint transfer, tyre skid marks, and brake/steering condition.',
      'Index common documents with stable IDs so criminal and MACT files stay cross-referenced without conflating findings.',
    ],
    checklistPa: [
      'ਹਾਦਸੇ ਦੀ ਸਹੀ ਤਾਰੀਖ਼ ਦਰਜ ਕਰੋ ਤਾਂ ਜੋ ਪਤਾ ਲੱਗੇ ਕਿ ਬੀ.ਐਨ.ਐਸ./ਬੀ.ਐਨ.ਐਸ.ਐਸ. ਲਾਗੂ ਹੈ ਜਾਂ ਆਈ.ਪੀ.ਸੀ./ਸੀ.ਆਰ.ਪੀ.ਸੀ..',
      'ਹਸਪਤਾਲ ਰੁੱਕੇ ਦਾ ਸਮਾਂ, ਐਮ.ਐਲ.ਆਰ. ਸੱਟਾਂ ਅਤੇ ਪਹਿਲੇ ਬਿਆਨ ਵਿੱਚ ਵਾਹਨ ਨੰਬਰ/ਡਰਾਈਵਰ ਦਾ ਨਾਮ ਜਾਂਚੋ.',
      'ਮਕੈਨੀਕਲ ਰਿਪੋਰਟ ਵਿੱਚ ਤਾਜ਼ਾ ਰੰਗ ਲੱਗਣਾ, ਟਾਇਰਾਂ ਦੇ ਨਿਸ਼ਾਨ ਅਤੇ ਬ੍ਰੇਕ/ਸਟੇਅਰਿੰਗ ਦੀ ਹਾਲਤ ਵੇਖੋ.',
      'ਫ਼ੌਜਦਾਰੀ ਅਤੇ ਐਮ.ਏ.ਸੀ.ਟੀ. ਫਾਈਲਾਂ ਲਈ ਸਾਂਝੇ ਦਸਤਾਵੇਜ਼ਾਂ ਦੀ ਵੱਖਰੀ ਸੂਚੀ (Index) ਬਣਾਓ.',
    ],
    proofQuestionsEn: [
      'Was the site plan drawn to scale with road width, divider position, and direction of travel of both vehicles?',
      'Does the mechanical inspection report rule out latent mechanical failure and corroborate the alleged point of impact?',
    ],
    syntheticFileExcerpt: {
      recordId: 'SYNTH-P18-FIR-01',
      syntheticMarker: 'FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE',
      policeStation: 'PS City Sunam (Fictional Training Station)',
      courtForum: 'Judicial Magistrate First Class, Sunam',
      documentTitleEn: 'Fictional Mechanical Inspection & Site-Plan Extract (SYNTH-P18-FIR-01)',
      documentTitlePa: 'ਨਕਲੀ ਮਕੈਨੀਕਲ ਅਤੇ ਨਕਸ਼ਾ-ਮੌਕਾ ਅੰਸ਼ (SYNTH-P18-FIR-01)',
      excerptEn:
        'Vehicle PB-13-XX-0001 (fictional light-goods carrier): front-right bumper dented, right headlamp shattered, service brakes functional on road test. Point of impact marked 2.4 m inside the left edge of the 7.0 m carriageway.',
      excerptPa:
        'ਵਾਹਨ PB-13-XX-0001 (ਨਕਲੀ): ਅਗਲਾ ਸੱਜਾ ਬੰਪਰ ਦੱਬਿਆ ਹੋਇਆ, ਸੱਜੀ ਹੈੱਡਲਾਈਟ ਟੁੱਟੀ, ਰੋਡ ਟੈਸਟ ਦੌਰਾਨ ਬ੍ਰੇਕ ਠੀਕ. ਟੱਕਰ ਦਾ ਬਿੰਦੂ 7.0 ਮੀਟਰ ਸੜਕ ਦੇ ਖੱਬੇ ਕਿਨਾਰੇ ਤੋਂ 2.4 ਮੀਟਰ ਅੰਦਰ ਦਰਜ.',
    },
    officialSourceLocator: {
      actTitle: 'Bharatiya Nagarik Suraksha Sanhita, 2023 (Act 46 of 2023)',
      sectionLocator: 'Sec. 173 (FIR) & Sec. 193 (Police Report)',
      officialSourceUrl: 'https://www.indiacode.nic.in/',
      officialDomain: 'indiacode.nic.in',
      fourPartStatus: 'pending_sole_owner_4_part_verification',
      note: 'Cross-checked against cached Official Gazette CG-DL-E-25122023-250884; Sole-Owner 4-part legal verification still required.',
    },
    editorialStage: 'draft',
    precedentTreatmentStatus: 'unverified',
    filingReady: false,
  },
  {
    id: 'p18-stage-2-bns-ipc-crosswalk',
    stageNumber: 2,
    topicKey: 'bns_ipc_crosswalk',
    track: 'criminal_prosecution',
    titleEn: 'Sec. 281, 125 & 106 BNS vs Sec. 279, 337/338 & 304A IPC Crosswalk',
    titlePa: 'ਧਾਰਾ 281, 125 ਅਤੇ 106 ਬੀ.ਐਨ.ਐਸ. ਬਨਾਮ ਧਾਰਾ 279, 337/338 ਅਤੇ 304A ਆਈ.ਪੀ.ਸੀ.',
    newLawProvision: 'Sec. 281, Sec. 125 & Sec. 106(1)/(2) BNS 2023 (106(2) commencement: VERIFICATION PENDING)',
    oldLawProvision: 'Sec. 279, Sec. 337/338 & Sec. 304A IPC 1860',
    correspondenceCategory: 'partial_correspondence',
    correspondenceNoteEn:
      'Sec. 281 BNS mirrors Sec. 279 IPC, Sec. 125 consolidates 336–338 IPC, and Sec. 106(1) raises punishment to 5 years while Sec. 106(2) hit-and-run commencement requires Gazette verification.',
    statutoryReviewStatus: 'research_lead_pending_legal_review',
    summaryEn:
      'Criminal liability in road collisions turns on culpable rashness or gross negligence, not mere error of judgment or high speed alone. Distinguish Sec. 281 BNS (rash driving), Sec. 125(a)/(b) BNS (hurt/grievous hurt endangering life), and Sec. 106(1) BNS (causing death by negligence). Always check the current Official Gazette notification status of Sec. 106(2) BNS before advising on hit-and-run charges.',
    summaryPa:
      'ਸੜਕ ਹਾਦਸੇ ਵਿੱਚ ਫ਼ੌਜਦਾਰੀ ਜ਼ਿੰਮੇਵਾਰੀ ਸਿਰਫ਼ ਤੇਜ਼ ਰਫ਼ਤਾਰ ਨਾਲ ਨਹੀਂ ਸਗੋਂ ਘੋਰ ਲਾਪਰਵਾਹੀ ਸਾਬਤ ਕਰਨ ਨਾਲ ਬਣਦੀ ਹੈ. ਧਾਰਾ 281, 125(a)/(b) ਅਤੇ 106(1) ਬੀ.ਐਨ.ਐਸ. ਵਿਚਕਾਰ ਫ਼ਰਕ ਸਮਝੋ ਅਤੇ ਧਾਰਾ 106(2) ਦੇ ਲਾਗੂ ਹੋਣ ਦੀ ਸੂਚਨਾ (VERIFICATION PENDING) ਜ਼ਰੂਰ ਜਾਂਚੋ.',
    practicalRecordEn:
      'For collisions prior to 01-07-2024, IPC sections continue to apply under the saving framework; for post-01-07-2024 collisions, verify whether the police invoked Sec. 106(2) prematurely despite pending commencement notification.',
    practicalRecordPa:
      '01-07-2024 ਤੋਂ ਪਹਿਲਾਂ ਦੇ ਹਾਦਸਿਆਂ ਵਿੱਚ ਆਈ.ਪੀ.ਸੀ. ਦੀਆਂ ਧਾਰਾਵਾਂ ਲਾਗੂ ਰਹਿੰਦੀਆਂ ਹਨ; 01-07-2024 ਤੋਂ ਬਾਅਦ ਦੇ ਮਾਮਲਿਆਂ ਵਿੱਚ ਜਾਂਚੋ ਕਿ ਪੁਲਿਸ ਨੇ ਧਾਰਾ 106(2) ਗ਼ਲਤ ਤਰੀਕੇ ਨਾਲ ਤਾਂ ਨਹੀਂ ਲਗਾਈ.',
    checklistEn: [
      'Verify exact commencement notification for Sec. 106(2) BNS in the Official Gazette (VERIFICATION PENDING).',
      'Separate speed allegations from concrete rash acts (wrong side, overtaking on blind curve, ignoring traffic control).',
      'Check if driver identification relies solely on dock identification without prior TIP or owner notice under Sec. 133 MV Act.',
      'Confirm bailability and trial forum (Magistrate) for Sec. 281, 125, and 106(1) BNS.',
    ],
    checklistPa: [
      'ਧਾਰਾ 106(2) ਬੀ.ਐਨ.ਐਸ. ਦੀ ਲਾਗੂ ਹੋਣ ਦੀ ਗਜ਼ਟ ਸੂਚਨਾ (VERIFICATION PENDING) ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ.',
      'ਸਿਰਫ਼ ਤੇਜ਼ ਰਫ਼ਤਾਰ ਦੀ ਬਜਾਏ ਠੋਸ ਲਾਪਰਵਾਹੀ (ਗ਼ਲਤ ਸਾਈਡ, ਅੰਨ੍ਹੇ ਮੋੜ ਉੱਤੇ ਓਵਰਟੇਕ) ਦੇ ਸਬੂਤ ਪਰਖੋ.',
      'ਜਾਂਚੋ ਕਿ ਡਰਾਈਵਰ ਦੀ ਪਛਾਣ ਬਿਨਾਂ ਟੀ.ਆਈ.ਪੀ. ਜਾਂ ਧਾਰਾ 133 ਐਮ.ਵੀ. ਐਕਟ ਨੋਟਿਸ ਦੇ ਤਾਂ ਨਹੀਂ ਕੀਤੀ ਗਈ.',
      'ਧਾਰਾ 281, 125 ਅਤੇ 106(1) ਬੀ.ਐਨ.ਐਸ. ਲਈ ਜ਼ਮਾਨਤ ਅਤੇ ਅਦਾਲਤੀ ਅਧਿਕਾਰ-ਖੇਤਰ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ.',
    ],
    proofQuestionsEn: [
      'Did the prosecution prove the accused was actually driving the offending vehicle at the material time?',
      'Is there independent corroboration of culpable rashness beyond a bare witness statement that the vehicle was "fast"?',
    ],
    syntheticFileExcerpt: {
      recordId: 'SYNTH-P18-FIR-01',
      syntheticMarker: 'FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE',
      policeStation: 'PS City Sunam (Fictional Training Station)',
      courtForum: 'Judicial Magistrate First Class, Sunam',
      documentTitleEn: 'Fictional Charge-Sheet Provision Audit Note (SYNTH-P18-FIR-01)',
      documentTitlePa: 'ਨਕਲੀ ਚਲਾਨ ਧਾਰਾ ਜਾਂਚ ਨੋਟ (SYNTH-P18-FIR-01)',
      excerptEn:
        'Challan invokes Sec. 281 & 125(b) BNS 2023. Defence audit flags: owner reply to Sec. 133 MV Act notice is unsigned, and eye-witness statement was recorded 36 hours after hospital admission.',
      excerptPa:
        'ਚਲਾਨ ਵਿੱਚ ਧਾਰਾ 281 ਅਤੇ 125(b) ਬੀ.ਐਨ.ਐਸ. 2023 ਲਗਾਈ ਗਈ. ਬਚਾਅ ਪੱਖ ਦੀ ਜਾਂਚ: ਧਾਰਾ 133 ਐਮ.ਵੀ. ਐਕਟ ਨੋਟਿਸ ਦੇ ਜਵਾਬ ਉੱਤੇ ਦਸਤਖ਼ਤ ਨਹੀਂ ਹਨ ਅਤੇ ਗਵਾਹ ਦਾ ਬਿਆਨ 36 ਘੰਟੇ ਬਾਅਦ ਦਰਜ ਹੋਇਆ.',
    },
    officialSourceLocator: {
      actTitle: 'Bharatiya Nyaya Sanhita, 2023 (Act 45 of 2023)',
      sectionLocator: 'Sec. 106(1), Sec. 106(2), Sec. 125 & Sec. 281',
      officialSourceUrl: 'https://www.indiacode.nic.in/',
      officialDomain: 'indiacode.nic.in',
      fourPartStatus: 'pending_sole_owner_4_part_verification',
      note: 'Statutory text cross-checked against cached Gazette CG-DL-E-25122023-250883; Sec. 106(2) enforcement notification status is VERIFICATION PENDING.',
    },
    editorialStage: 'draft',
    precedentTreatmentStatus: 'unverified',
    filingReady: false,
  },
  {
    id: 'p18-stage-3-dar-mv-act',
    stageNumber: 3,
    topicKey: 'dar_mv_act',
    track: 'mact_compensation',
    titleEn: 'Detailed Accident Report (DAR) & Motor Vehicles Act Coordination',
    titlePa: 'ਡਿਟੇਲਡ ਐਕਸੀਡੈਂਟ ਰਿਪੋਰਟ (DAR) ਅਤੇ ਮੋਟਰ ਵਹੀਕਲ ਐਕਟ ਤਾਲਮੇਲ',
    newLawProvision: 'Sec. 159, Sec. 166, Sec. 164 & Sec. 161 MV Act, 1988 (post-2019 — VERIFICATION PENDING)',
    oldLawProvision: 'Former Sec. 158(6), Sec. 140 & Sec. 163A MV Act, 1988',
    correspondenceCategory: 'newly_introduced',
    correspondenceNoteEn:
      'Post-2019 MV Act Sec. 159 and CMV Rules Annexure XIII (VERIFICATION PENDING) standardize police DAR filing and insurer verification.',
    statutoryReviewStatus: 'research_lead_pending_legal_review',
    summaryEn:
      'On the MACT track, claimants choose between fault-based compensation (Sec. 166 MV Act), fixed no-fault compensation (Sec. 164 MV Act), or the statutory hit-and-run solatium scheme (Sec. 161 MV Act). Under Sec. 159 MV Act, the Investigating Officer files a Detailed Accident Report (DAR) with verified vehicle, licence, and policy records, which the Tribunal may treat as a claim petition.',
    summaryPa:
      'ਐਮ.ਏ.ਸੀ.ਟੀ. ਟਰੈਕ ਉੱਤੇ ਦਾਅਵੇਦਾਰ ਧਾਰਾ 166 (ਕਸੂਰ-ਅਧਾਰਤ ਮੁਆਵਜ਼ਾ), ਧਾਰਾ 164 (ਨਿਸ਼ਚਿਤ ਮੁਆਵਜ਼ਾ) ਜਾਂ ਧਾਰਾ 161 (ਹਿੱਟ-ਐਂਡ-ਰਨ ਸਕੀਮ) ਵਿੱਚੋਂ ਢੁੱਕਵਾਂ ਰਾਹ ਚੁਣਦੇ ਹਨ. ਧਾਰਾ 159 ਹੇਠ ਪੁਲਿਸ ਵੱਲੋਂ ਦਾਇਰ ਡੀ.ਏ.ਆਰ. (DAR) ਨੂੰ ਟ੍ਰਿਬਿਊਨਲ ਕਲੇਮ ਪਟੀਸ਼ਨ ਵਜੋਂ ਲੈ ਸਕਦਾ ਹੈ.',
    practicalRecordEn:
      'Verify limitation periods under post-2019 Sec. 166(3) MV Act (six months from occurrence — verify current judicial orders on condonation/applicability: VERIFICATION PENDING) and ensure all necessary parties (driver, registered owner, insurer) are properly impleaded.',
    practicalRecordPa:
      'ਧਾਰਾ 166(3) ਐਮ.ਵੀ. ਐਕਟ ਹੇਠ ਸਮਾਂ-ਸੀਮਾ (VERIFICATION PENDING) ਦੀ ਜਾਂਚ ਕਰੋ ਅਤੇ ਯਕੀਨੀ ਬਣਾਓ ਕਿ ਡਰਾਈਵਰ, ਰਜਿਸਟਰਡ ਮਾਲਕ ਅਤੇ ਬੀਮਾ ਕੰਪਨੀ ਸਭ ਨੂੰ ਪਾਰਟੀ ਬਣਾਇਆ ਗਿਆ ਹੈ.',
    checklistEn: [
      'Confirm whether the claim proceeds under Sec. 166 (fault), Sec. 164 (no-fault fixed), or Sec. 161 (untraced hit-and-run).',
      'Check territorial jurisdiction under Sec. 166(2) MV Act (accident place, claimant residence/business, or defendant residence).',
      'Audit DAR annexures (Forms I–X under CMV Rules — VERIFICATION PENDING) for verified DL, RC, permit, fitness, and policy.',
      'Check limitation date under Sec. 166(3) MV Act and any pending Supreme Court / High Court directions (VERIFICATION PENDING).',
    ],
    checklistPa: [
      'ਪੁਸ਼ਟੀ ਕਰੋ ਕਿ ਦਾਅਵਾ ਧਾਰਾ 166, ਧਾਰਾ 164 ਜਾਂ ਧਾਰਾ 161 ਐਮ.ਵੀ. ਐਕਟ ਹੇਠ ਦਾਇਰ ਕਰਨਾ ਹੈ.',
      'ਧਾਰਾ 166(2) ਹੇਠ ਟ੍ਰਿਬਿਊਨਲ ਦੇ ਖੇਤਰੀ ਅਧਿਕਾਰ-ਖੇਤਰ (ਹਾਦਸੇ ਦੀ ਥਾਂ ਜਾਂ ਦਾਅਵੇਦਾਰ ਦੀ ਰਿਹਾਇਸ਼) ਦੀ ਜਾਂਚ ਕਰੋ.',
      'ਡੀ.ਏ.ਆਰ. (DAR) ਨਾਲ ਲੱਗੇ ਡੀ.ਐਲ., ਆਰ.ਸੀ., ਪਰਮਿਟ, ਫਿਟਨੈੱਸ ਅਤੇ ਬੀਮਾ ਪਾਲਿਸੀ ਦੀ ਤਸਦੀਕ ਕਰੋ.',
      'ਧਾਰਾ 166(3) ਹੇਠ ਸਮਾਂ-ਸੀਮਾ ਅਤੇ ਤਾਜ਼ਾ ਅਦਾਲਤੀ ਹੁਕਮਾਂ (VERIFICATION PENDING) ਦੀ ਜਾਂਚ ਕਰੋ.',
    ],
    proofQuestionsEn: [
      'Does the DAR contain verified insurance policy validity covering the exact hour and date of the collision?',
      'Have all legal representatives of a deceased victim been joined as claimants or proforma respondents?',
    ],
    syntheticFileExcerpt: {
      recordId: 'SYNTH-P18-DAR-02',
      syntheticMarker: 'FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE',
      policeStation: 'PS City Sunam (Fictional Training Station)',
      courtForum: 'Motor Accident Claims Tribunal, Sangrur',
      documentTitleEn: 'Fictional DAR Verification Index (SYNTH-P18-DAR-02)',
      documentTitlePa: 'ਨਕਲੀ ਡੀ.ਏ.ਆਰ. ਜਾਂਚ ਸੂਚੀ (SYNTH-P18-DAR-02)',
      excerptEn:
        'DAR Packet: (1) FIR copy, (2) Policy No. POL-SYNTH-991 valid 01-04-2026 to 31-03-2027, (3) Transport DL endorsement valid up to 2028, (4) Fitness certificate expired 12 days prior to collision — insurer raises statutory breach plea.',
      excerptPa:
        'ਡੀ.ਏ.ਆਰ. ਫਾਈਲ: (1) ਐਫ.ਆਈ.ਆਰ. ਨਕਲ, (2) ਪਾਲਿਸੀ POL-SYNTH-991 ਵੈਧ 01-04-2026 ਤੋਂ 31-03-2027, (3) ਟਰਾਂਸਪੋਰਟ ਡੀ.ਐਲ. ਵੈਧ 2028 ਤੱਕ, (4) ਫਿਟਨੈੱਸ ਸਰਟੀਫਿਕੇਟ ਹਾਦਸੇ ਤੋਂ 12 ਦਿਨ ਪਹਿਲਾਂ ਖ਼ਤਮ — ਬੀਮਾ ਕੰਪਨੀ ਨੇ ਸ਼ਰਤ-ਉਲੰਘਣਾ ਦਾ ਇਤਰਾਜ਼ ਲਿਆ.',
    },
    officialSourceLocator: {
      actTitle: 'Motor Vehicles Act, 1988 (as amended by Act 32 of 2019)',
      sectionLocator: 'Sec. 159, Sec. 161, Sec. 164 & Sec. 166 (VERIFICATION PENDING)',
      officialSourceUrl: 'https://www.indiacode.nic.in/',
      officialDomain: 'indiacode.nic.in',
      fourPartStatus: 'pending_sole_owner_4_part_verification',
      note: 'CMV Rules Annexure XIII DAR forms and state implementation circulars are marked VERIFICATION PENDING until verified from official gazettes.',
    },
    editorialStage: 'draft',
    precedentTreatmentStatus: 'unverified',
    filingReady: false,
  },
  {
    id: 'p18-stage-4-supurdari-insurance',
    stageNumber: 4,
    topicKey: 'supurdari_insurance',
    track: 'vehicle_insurance_supurdari',
    titleEn: 'Vehicle Supurdari (Sec. 497 BNSS) & Insurance / Document Verification',
    titlePa: 'ਵਾਹਨ ਸਪੁਰਦਾਰੀ (ਧਾਰਾ 497 ਬੀ.ਐਨ.ਐਸ.ਐਸ.) ਅਤੇ ਬੀਮਾ/ਦਸਤਾਵੇਜ਼ ਜਾਂਚ',
    newLawProvision: 'Sec. 497 BNSS 2023 (Gazette verified)',
    oldLawProvision: 'Sec. 451 CrPC 1973',
    correspondenceCategory: 'partial_correspondence',
    correspondenceNoteEn:
      'Sec. 497 BNSS codifies interim custody during investigation as well as trial and mandates photography/videography before release.',
    statutoryReviewStatus: 'standard_reference_pending_legal_review',
    summaryEn:
      'Seized vehicles deteriorate rapidly in police malkhanas. Under Sec. 497 BNSS, the registered owner applies for interim release (supurdari) once mechanical inspection is completed and colour photographs / panchnama are placed on record. Simultaneously, both criminal and MACT counsel must audit the driving licence class, route permit, fitness certificate, and third-party insurance cover.',
    summaryPa:
      'ਥਾਣੇ ਦੇ ਮਾਲਖਾਨੇ ਵਿੱਚ ਖੜ੍ਹੇ ਜ਼ਬਤ ਵਾਹਨ ਜਲਦੀ ਖ਼ਰਾਬ ਹੋ ਜਾਂਦੇ ਹਨ. ਧਾਰਾ 497 ਬੀ.ਐਨ.ਐਸ.ਐਸ. ਹੇਠ ਮਕੈਨੀਕਲ ਜਾਂਚ ਅਤੇ ਰੰਗਦਾਰ ਫੋਟੋਆਂ/ਪੰਚਨਾਮਾ ਰਿਕਾਰਡ ਉੱਤੇ ਆਉਣ ਤੋਂ ਬਾਅਦ ਰਜਿਸਟਰਡ ਮਾਲਕ ਸਪੁਰਦਾਰੀ ਲਈ ਅਰਜ਼ੀ ਦਿੰਦਾ ਹੈ. ਨਾਲ ਹੀ ਡੀ.ਐਲ., ਪਰਮਿਟ, ਫਿਟਨੈੱਸ ਅਤੇ ਬੀਮਾ ਪਾਲਿਸੀ ਦੀ ਜਾਂਚ ਜ਼ਰੂਰੀ ਹੈ.',
    practicalRecordEn:
      'Verify whether the vehicle is uninsured (in which case state rules/court orders may require security deposit for MACT satisfaction — VERIFICATION PENDING) and verify hypothecation/financier NOC if the owner is not the sole titleholder.',
    practicalRecordPa:
      'ਜਾਂਚੋ ਕਿ ਵਾਹਨ ਬੀਮਾ-ਰਹਿਤ ਤਾਂ ਨਹੀਂ (ਅਜਿਹੀ ਸੂਰਤ ਵਿੱਚ ਸੁਰੱਖਿਆ ਜਮ੍ਹਾਂ ਕਰਵਾਉਣ ਦੀਆਂ ਸ਼ਰਤਾਂ — VERIFICATION PENDING) ਅਤੇ ਲੋਨ/ਫਾਇਨਾਂਸਰ ਦੀ ਸਥਿਤੀ ਵੀ ਵੇਖੋ.',
    checklistEn: [
      'Attach original RC, valid insurance policy, driving licence, and owner ID to the Sec. 497 BNSS supurdari application.',
      'Obtain police report confirming mechanical inspection is complete and the vehicle is no longer required at the station.',
      'Ensure colour photographs from all four angles and chassis/engine number verification are placed on the Magistrate file.',
      'Check if third-party insurance was active at the exact collision timestamp to assess "pay and recover" exposure.',
    ],
    checklistPa: [
      'ਧਾਰਾ 497 ਬੀ.ਐਨ.ਐਸ.ਐਸ. ਸਪੁਰਦਾਰੀ ਅਰਜ਼ੀ ਨਾਲ ਅਸਲ ਆਰ.ਸੀ., ਵੈਧ ਬੀਮਾ ਪਾਲਿਸੀ, ਡੀ.ਐਲ. ਅਤੇ ਮਾਲਕ ਦਾ ਪਛਾਣ-ਪੱਤਰ ਲਗਾਓ.',
      'ਪੁਲਿਸ ਰਿਪੋਰਟ ਲਓ ਕਿ ਮਕੈਨੀਕਲ ਜਾਂਚ ਪੂਰੀ ਹੋ ਚੁੱਕੀ ਹੈ ਅਤੇ ਵਾਹਨ ਦੀ ਥਾਣੇ ਵਿੱਚ ਲੋੜ ਨਹੀਂ.',
      'ਚਾਰੋਂ ਪਾਸਿਆਂ ਤੋਂ ਰੰਗਦਾਰ ਫੋਟੋਆਂ ਅਤੇ ਚੈਸੀ/ਇੰਜਣ ਨੰਬਰ ਦੀ ਤਸਦੀਕ ਮੈਜਿਸਟ੍ਰੇਟ ਫਾਈਲ ਉੱਤੇ ਰਖਵਾਓ.',
      'ਹਾਦਸੇ ਦੇ ਸਹੀ ਸਮੇਂ ਉੱਤੇ ਥਰਡ-ਪਾਰਟੀ ਬੀਮਾ ਚਾਲੂ ਹੋਣ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ.',
    ],
    proofQuestionsEn: [
      'Has the police officer prepared the mandatory statement and photography/videography record under Sec. 497 BNSS?',
      'Does any policy breach (expired fitness or wrong licence class) entitle the insurer to seek recovery rights against the owner?',
    ],
    syntheticFileExcerpt: {
      recordId: 'SYNTH-P18-SUP-03',
      syntheticMarker: 'FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE',
      policeStation: 'PS City Sunam (Fictional Training Station)',
      courtForum: 'Judicial Magistrate First Class, Sunam',
      documentTitleEn: 'Fictional Supurdari Bond Undertaking (SYNTH-P18-SUP-03)',
      documentTitlePa: 'ਨਕਲੀ ਸਪੁਰਦਾਰੀ ਮੁਚਲਕਾ ਸ਼ਰਤਾਂ (SYNTH-P18-SUP-03)',
      excerptEn:
        'Applicant registered owner undertakes to produce vehicle PB-13-XX-0001 whenever directed by Court, not to change its colour/chassis identity, and not to transfer ownership without prior permission of the Magistrate.',
      excerptPa:
        'ਅਰਜ਼ੀਦਾਰ ਰਜਿਸਟਰਡ ਮਾਲਕ ਵਚਨ ਦਿੰਦਾ ਹੈ ਕਿ ਅਦਾਲਤ ਦੇ ਹੁਕਮ ਉੱਤੇ ਵਾਹਨ PB-13-XX-0001 ਪੇਸ਼ ਕਰੇਗਾ, ਰੰਗ ਜਾਂ ਚੈਸੀ ਪਛਾਣ ਨਹੀਂ ਬਦਲੇਗਾ ਅਤੇ ਬਿਨਾਂ ਇਜਾਜ਼ਤ ਵਾਹਨ ਨਹੀਂ ਵੇਚੇਗਾ.',
    },
    officialSourceLocator: {
      actTitle: 'Bharatiya Nagarik Suraksha Sanhita, 2023 (Act 46 of 2023)',
      sectionLocator: 'Sec. 497 (Order for custody and disposal of property pending trial)',
      officialSourceUrl: 'https://www.indiacode.nic.in/',
      officialDomain: 'indiacode.nic.in',
      fourPartStatus: 'pending_sole_owner_4_part_verification',
      note: 'Cross-checked against cached Gazette CG-DL-E-25122023-250884; uninsured vehicle security rules marked VERIFICATION PENDING.',
    },
    editorialStage: 'draft',
    precedentTreatmentStatus: 'unverified',
    filingReady: false,
  },
  {
    id: 'p18-stage-5-mact-vs-criminal',
    stageNumber: 5,
    topicKey: 'mact_vs_criminal',
    track: 'mact_compensation',
    titleEn: 'MACT vs Criminal Trial Evidentiary Coordination',
    titlePa: 'ਐਮ.ਏ.ਸੀ.ਟੀ. ਬਨਾਮ ਫ਼ੌਜਦਾਰੀ ਮੁਕੱਦਮਾ ਸਬੂਤ ਤਾਲਮੇਲ',
    newLawProvision: 'Sec. 34–38 BSA 2023 (Relevancy of judgments — VERIFICATION PENDING) & Sec. 169 MV Act',
    oldLawProvision: 'Sec. 40–44 Indian Evidence Act, 1872 & Sec. 169 MV Act',
    correspondenceCategory: 'equivalent',
    correspondenceNoteEn:
      'Evidentiary independence between criminal courts and civil/MACT tribunals continues under BSA 2023 and Sec. 169 MV Act.',
    statutoryReviewStatus: 'research_lead_pending_legal_review',
    summaryEn:
      'A criminal acquittal for rash driving does not automatically defeat a MACT claim, because MACT evaluates negligence on preponderance of probabilities under summary procedure (Sec. 169 MV Act). Conversely, a criminal conviction or charge-sheet does not automatically establish compensation quantum or functional disability. Coordinate witness testimony carefully so contradictions in the criminal court are not weaponized in MACT cross-examination.',
    summaryPa:
      'ਫ਼ੌਜਦਾਰੀ ਅਦਾਲਤ ਵਿੱਚੋਂ ਬਰੀ ਹੋਣਾ ਐਮ.ਏ.ਸੀ.ਟੀ. ਕਲੇਮ ਨੂੰ ਆਪਣੇ ਆਪ ਖ਼ਾਰਜ ਨਹੀਂ ਕਰਦਾ, ਕਿਉਂਕਿ ਟ੍ਰਿਬਿਊਨਲ ਸੰਭਾਵਨਾਵਾਂ ਦੇ ਪਲੜੇ (preponderance of probabilities) ਉੱਤੇ ਫ਼ੈਸਲਾ ਕਰਦਾ ਹੈ. ਇਸੇ ਤਰ੍ਹਾਂ ਫ਼ੌਜਦਾਰੀ ਸਜ਼ਾ ਨਾਲ ਮੁਆਵਜ਼ੇ ਦੀ ਰਕਮ ਆਪਣੇ ਆਪ ਤੈਅ ਨਹੀਂ ਹੁੰਦੀ. ਦੋਵਾਂ ਅਦਾਲਤਾਂ ਵਿੱਚ ਗਵਾਹਾਂ ਦੇ ਬਿਆਨਾਂ ਵਿੱਚ ਵਿਰੋਧਾਭਾਸ ਤੋਂ ਬਚਣ ਲਈ ਤਾਲਮੇਲ ਜ਼ਰੂਰੀ ਹੈ.',
    practicalRecordEn:
      'Use certified copies of the FIR, site plan, mechanical report, and MLR/PMR across both forums, but prove negligence and income independently before the MACT through eye-witness affidavit and documentary exhibits.',
    practicalRecordPa:
      'ਐਫ.ਆਈ.ਆਰ., ਨਕਸ਼ਾ-ਮੌਕਾ, ਮਕੈਨੀਕਲ ਰਿਪੋਰਟ ਅਤੇ ਐਮ.ਐਲ.ਆਰ./ਪੀ.ਐਮ.ਆਰ. ਦੀਆਂ ਤਸਦੀਕਸ਼ੁਦਾ ਨਕਲਾਂ ਦੋਵਾਂ ਅਦਾਲਤਾਂ ਵਿੱਚ ਵਰਤੋ, ਪਰ ਐਮ.ਏ.ਸੀ.ਟੀ. ਅੱਗੇ ਲਾਪਰਵਾਹੀ ਅਤੇ ਆਮਦਨ ਵੱਖਰੇ ਤੌਰ ਉੱਤੇ ਸਾਬਤ ਕਰੋ.',
    checklistEn: [
      'Never assume criminal acquittal bars MACT compensation, or that a challan alone proves MACT quantum.',
      'Compare prior criminal cross-examination statements before filing the eye-witness examination-in-chief affidavit in MACT.',
      'Prove medical bills, hospital discharge summary, and disability board certificate through proper witnesses if disputed.',
      'Keep separate issue lists: criminal court decides guilt; MACT decides negligence, contributory fault, liability, and quantum.',
    ],
    checklistPa: [
      'ਕਦੇ ਇਹ ਨਾ ਮੰਨੋ ਕਿ ਫ਼ੌਜਦਾਰੀ ਬਰੀਅਤ ਨਾਲ ਐਮ.ਏ.ਸੀ.ਟੀ. ਕਲੇਮ ਖ਼ਤਮ ਹੋ ਗਿਆ, ਜਾਂ ਸਿਰਫ਼ ਚਲਾਨ ਨਾਲ ਮੁਆਵਜ਼ਾ ਸਾਬਤ ਹੋ ਗਿਆ.',
      'ਐਮ.ਏ.ਸੀ.ਟੀ. ਵਿੱਚ ਗਵਾਹ ਦਾ ਹਲਫ਼ਨਾਮਾ ਦਾਇਰ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਫ਼ੌਜਦਾਰੀ ਅਦਾਲਤ ਦੀ ਜਿਰਾਹ ਮਿਲਾਓ.',
      'ਮੈਡੀਕਲ ਬਿੱਲ, ਡਿਸਚਾਰਜ ਸਮਰੀ ਅਤੇ ਅਪੰਗਤਾ ਸਰਟੀਫਿਕੇਟ ਇਤਰਾਜ਼ ਹੋਣ ਉੱਤੇ ਗਵਾਹ ਰਾਹੀਂ ਸਾਬਤ ਕਰੋ.',
      'ਦੋਵਾਂ ਅਦਾਲਤਾਂ ਦੇ ਮੁੱਦੇ ਵੱਖਰੇ ਰੱਖੋ: ਫ਼ੌਜਦਾਰੀ ਅਦਾਲਤ ਦੋਸ਼ ਤੈਅ ਕਰਦੀ ਹੈ, ਐਮ.ਏ.ਸੀ.ਟੀ. ਮੁਆਵਜ਼ਾ ਅਤੇ ਜ਼ਿੰਮੇਵਾਰੀ.',
    ],
    proofQuestionsEn: [
      'If the sole eye-witness turned hostile in the Magistrate court, what independent record establishes involvement of the vehicle before MACT?',
      'Is contributory negligence pleaded by the insurer with supporting site-plan measurements?',
    ],
    syntheticFileExcerpt: {
      recordId: 'SYNTH-P18-DAR-02',
      syntheticMarker: 'FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE',
      policeStation: 'PS City Sunam (Fictional Training Station)',
      courtForum: 'Motor Accident Claims Tribunal, Sangrur',
      documentTitleEn: 'Fictional Dual-Forum Evidence Matrix (SYNTH-P18-DAR-02)',
      documentTitlePa: 'ਨਕਲੀ ਦੋ-ਅਦਾਲਤੀ ਸਬੂਤ ਸਾਰਣੀ (SYNTH-P18-DAR-02)',
      excerptEn:
        'Criminal Court (Sunam): accused acquitted on benefit of doubt as prosecution failed to examine the mechanical inspector. MACT (Sangrur): Tribunal independently evaluates eye-witness affidavit, MLR, and owner admission of vehicle presence.',
      excerptPa:
        'ਫ਼ੌਜਦਾਰੀ ਅਦਾਲਤ (ਸੁਨਾਮ): ਮਕੈਨੀਕਲ ਇੰਸਪੈਕਟਰ ਦੀ ਗਵਾਹੀ ਨਾ ਹੋਣ ਕਾਰਨ ਸ਼ੱਕ ਦੇ ਲਾਭ ਉੱਤੇ ਬਰੀ. ਐਮ.ਏ.ਸੀ.ਟੀ. (ਸੰਗਰੂਰ): ਟ੍ਰਿਬਿਊਨਲ ਗਵਾਹ ਦੇ ਹਲਫ਼ਨਾਮੇ, ਐਮ.ਐਲ.ਆਰ. ਅਤੇ ਵਾਹਨ ਦੀ ਮੌਜੂਦਗੀ ਦੀ ਵੱਖਰੀ ਜਾਂਚ ਕਰਦਾ ਹੈ.',
    },
    officialSourceLocator: {
      actTitle: 'Motor Vehicles Act, 1988 & Bharatiya Sakshya Adhiniyam, 2023',
      sectionLocator: 'Sec. 169 MV Act & Sec. 34–38 BSA 2023 (VERIFICATION PENDING)',
      officialSourceUrl: 'https://www.indiacode.nic.in/',
      officialDomain: 'indiacode.nic.in',
      fourPartStatus: 'pending_sole_owner_4_part_verification',
      note: 'Research lead only; verify current Supreme Court and Punjab & Haryana High Court precedents via 4-part legal verification.',
    },
    editorialStage: 'draft',
    precedentTreatmentStatus: 'unverified',
    filingReady: false,
  },
  {
    id: 'p18-stage-6-compensation-worksheet',
    stageNumber: 6,
    topicKey: 'compensation_worksheet',
    track: 'mact_compensation',
    titleEn: 'Transparent Injury & Fatal Compensation Worksheet (Disputed & Missing Inputs)',
    titlePa: 'ਸੱਟ ਅਤੇ ਮੌਤ ਮੁਆਵਜ਼ਾ ਵਰਕਸ਼ੀਟ (ਵਿਵਾਦਤ ਅਤੇ ਅਧੂਰੇ ਤੱਥਾਂ ਸਮੇਤ)',
    newLawProvision: 'Sec. 166 & Sec. 168 MV Act, 1988 (Just compensation framework — VERIFICATION PENDING)',
    oldLawProvision: 'Sec. 166 & Sec. 168 MV Act, 1988',
    correspondenceCategory: 'equivalent',
    correspondenceNoteEn:
      'Just-compensation computation relies on statutory heads and verified judicial methodology (research leads pending 4-part verification; never predict guaranteed awards).',
    statutoryReviewStatus: 'research_lead_pending_legal_review',
    summaryEn:
      'Never quote a guaranteed award figure or fee. Build a transparent computation worksheet separating: (1) proved vs disputed monthly income (using notified Punjab minimum wages only where documentary wage proof is missing, marking uncertainty clearly), (2) age-based multiplier, (3) future prospects percentage, (4) personal-expense deduction in fatal claims, and (5) functional disability vs raw physical impairment in injury claims.',
    summaryPa:
      'ਕਦੇ ਵੀ ਪੱਕੀ ਮੁਆਵਜ਼ਾ ਰਕਮ ਦੀ ਗਾਰੰਟੀ ਨਾ ਦਿਓ. ਇੱਕ ਪਾਰਦਰਸ਼ੀ ਵਰਕਸ਼ੀਟ ਬਣਾਓ ਜੋ ਵੱਖਰੇ ਤੌਰ ਉੱਤੇ ਦਰਸਾਵੇ: (1) ਸਾਬਤ ਬਨਾਮ ਵਿਵਾਦਤ ਮਹੀਨਾਵਾਰ ਆਮਦਨ, (2) ਉਮਰ-ਅਧਾਰਤ ਮਲਟੀਪਲਾਇਰ, (3) ਭਵਿੱਖੀ ਤਰੱਕੀ, (4) ਮੌਤ ਦੇ ਮਾਮਲੇ ਵਿੱਚ ਨਿੱਜੀ ਖ਼ਰਚ ਕਟੌਤੀ, ਅਤੇ (5) ਸੱਟ ਦੇ ਮਾਮਲੇ ਵਿੱਚ ਸਰੀਰਕ ਅਪੰਗਤਾ ਬਨਾਮ ਕਮਾਈ-ਸਮਰੱਥਾ (functional disability).',
    practicalRecordEn:
      'Identical 35% right-leg medical impairment produces sharply different functional earning loss for a heavy-vehicle driver versus a desk clerk. Always flag missing ITRs, bank statements, or employer attendance registers as explicit uncertainty items.',
    practicalRecordPa:
      'ਇੱਕੋ ਜਿਹੀ 35% ਸੱਜੀ ਲੱਤ ਦੀ ਅਪੰਗਤਾ ਦਾ ਅਸਰ ਟਰੱਕ ਡਰਾਈਵਰ ਅਤੇ ਦਫ਼ਤਰੀ ਕਲਰਕ ਦੀ ਕਮਾਈ ਉੱਤੇ ਵੱਖ-ਵੱਖ ਹੁੰਦਾ ਹੈ. ਆਈ.ਟੀ.ਆਰ., ਬੈਂਕ ਸਟੇਟਮੈਂਟ ਜਾਂ ਤਨਖ਼ਾਹ ਰਜਿਸਟਰ ਨਾ ਹੋਣ ਉੱਤੇ ਅਨਿਸ਼ਚਿਤਤਾ ਸਪੱਸ਼ਟ ਲਿਖੋ.',
    checklistEn: [
      'Separate pecuniary heads (medical expenses, loss of income/dependency, attendant, special diet, conveyance) from non-pecuniary heads (pain & suffering, consortium, funeral/estate).',
      'Distinguish permanent physical limb disability from whole-body functional loss of earning capacity.',
      'Flag missing or disputed income records explicitly; verify Punjab notified minimum wages for the exact accident date (VERIFICATION PENDING).',
      'Never guarantee an award figure or percentage fee; present calculation ranges strictly as advocate-review study notes.',
    ],
    checklistPa: [
      'ਆਰਥਿਕ ਮੁਆਵਜ਼ਾ (ਇਲਾਜ ਖ਼ਰਚ, ਆਮਦਨ/ਨਿਰਭਰਤਾ ਨੁਕਸਾਨ, ਸਹਾਇਕ, ਖ਼ੁਰਾਕ, ਆਵਾਜਾਈ) ਅਤੇ ਗ਼ੈਰ-ਆਰਥਿਕ ਮੁਆਵਜ਼ਾ ਵੱਖਰੇ ਰੱਖੋ.',
      'ਅੰਗ ਦੀ ਸਥਾਈ ਅਪੰਗਤਾ ਅਤੇ ਕਮਾਈ-ਸਮਰੱਥਾ ਦੇ ਅਸਲ ਨੁਕਸਾਨ (functional disability) ਵਿੱਚ ਫ਼ਰਕ ਕਰੋ.',
      'ਅਧੂਰੀ ਜਾਂ ਵਿਵਾਦਤ ਆਮਦਨ ਸਪੱਸ਼ਟ ਦਰਜ ਕਰੋ ਅਤੇ ਹਾਦਸੇ ਦੀ ਤਾਰੀਖ਼ ਮੁਤਾਬਕ ਪੰਜਾਬ ਦੀਆਂ ਘੱਟੋ-ਘੱਟ ਉਜਰਤਾਂ (VERIFICATION PENDING) ਜਾਂਚੋ.',
      'ਕਦੇ ਵੀ ਪੱਕੇ ਮੁਆਵਜ਼ੇ ਜਾਂ ਫ਼ੀਸ ਦੀ ਗਾਰੰਟੀ ਨਾ ਦਿਓ; ਗਣਨਾ ਸਿਰਫ਼ ਵਕੀਲ ਦੀ ਜਾਂਚ ਲਈ ਅਧਿਐਨ ਨੋਟ ਹੈ.',
    ],
    proofQuestionsEn: [
      'Why does the same 35% limb disability certificate require different occupational testimony for a commercial driver vs an office clerk?',
      'What documentary evidence proves actual earnings if the claimant was self-employed without income-tax returns?',
    ],
    syntheticFileExcerpt: {
      recordId: 'SYNTH-P18-CALC-04',
      syntheticMarker: 'FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE',
      policeStation: 'PS City Sunam (Fictional Training Station)',
      courtForum: 'Motor Accident Claims Tribunal, Sangrur',
      documentTitleEn: 'Fictional Occupation-Sensitive Functional Disability Note (SYNTH-P18-CALC-04)',
      documentTitlePa: 'ਨਕਲੀ ਕਿੱਤਾ-ਅਧਾਰਤ ਅਪੰਗਤਾ ਗਣਨਾ ਨੋਟ (SYNTH-P18-CALC-04)',
      excerptEn:
        'Case A (Commercial Driver, 35% right lower-limb impairment, wages disputed — no salary slips): high functional impact on driving profession; missing income flagged as uncertainty. Case B (Clerical Assistant, same 35% impairment, verified salary slips): lower functional loss of desk earning capacity; non-pecuniary loss of amenities remains distinct.',
      excerptPa:
        'ਕੇਸ A (ਕਮਰਸ਼ੀਅਲ ਡਰਾਈਵਰ, 35% ਸੱਜੀ ਲੱਤ ਅਪੰਗਤਾ, ਤਨਖ਼ਾਹ ਸਲਿੱਪ ਨਹੀਂ): ਡਰਾਈਵਿੰਗ ਕਿੱਤੇ ਉੱਤੇ ਵੱਡਾ ਅਸਰ, ਅਧੂਰੀ ਆਮਦਨ ਉੱਤੇ ਅਨਿਸ਼ਚਿਤਤਾ ਦਰਜ. ਕੇਸ B (ਦਫ਼ਤਰੀ ਸਹਾਇਕ, ਉਹੀ 35% ਅਪੰਗਤਾ, ਤਨਖ਼ਾਹ ਸਲਿੱਪ ਮੌਜੂਦ): ਦਫ਼ਤਰੀ ਕਮਾਈ ਉੱਤੇ ਘੱਟ ਅਸਰ.',
    },
    officialSourceLocator: {
      actTitle: 'Motor Vehicles Act, 1988',
      sectionLocator: 'Sec. 166 & Sec. 168 (Just Compensation — VERIFICATION PENDING)',
      officialSourceUrl: 'https://www.indiacode.nic.in/',
      officialDomain: 'indiacode.nic.in',
      fourPartStatus: 'pending_sole_owner_4_part_verification',
      note: 'Multiplier, future prospects, and functional disability authorities (e.g., constitutional-bench compensation principles) must undergo Sole-Owner 4-part verification before citation.',
    },
    editorialStage: 'draft',
    precedentTreatmentStatus: 'unverified',
    filingReady: false,
  },
  {
    id: 'p18-stage-7-sangrur-sunam-practice',
    stageNumber: 7,
    topicKey: 'sangrur_sunam_practice',
    track: 'local_tribunal_practice',
    titleEn: 'Sangrur MACT & Sunam Court Practice — Certified Copies, Execution & Appeals',
    titlePa: 'ਸੰਗਰੂਰ ਐਮ.ਏ.ਸੀ.ਟੀ. ਅਤੇ ਸੁਨਾਮ ਅਦਾਲਤੀ ਅਭਿਆਸ — ਨਕਲਾਂ, ਐਗਜ਼ੀਕਿਊਸ਼ਨ ਅਤੇ ਅਪੀਲ',
    newLawProvision: 'Sec. 173 & Sec. 174 MV Act, 1988 (Appeal & Recovery — VERIFICATION PENDING)',
    oldLawProvision: 'Sec. 173 & Sec. 174 MV Act, 1988',
    correspondenceCategory: 'equivalent',
    correspondenceNoteEn:
      'Appeals against MACT awards lie to the Punjab & Haryana High Court under Sec. 173 MV Act; unwritten Sangrur/Sunam desk practices are marked PENDING LOCAL VERIFICATION.',
    statutoryReviewStatus: 'research_lead_pending_legal_review',
    summaryEn:
      'Practical coordination between the Sunam Magistrate complex (criminal trial and supurdari) and the Sangrur District MACT (claim petition and execution) prevents adjournments. Track certified copies of the police challan, winter/summer diary dates, insurer deposit timelines, bank account/FDR disbursement orders, and the 90-day appeal window to the Punjab & Haryana High Court under Sec. 173 MV Act.',
    summaryPa:
      'ਸੁਨਾਮ ਮੈਜਿਸਟ੍ਰੇਟ ਅਦਾਲਤ (ਫ਼ੌਜਦਾਰੀ ਮੁਕੱਦਮਾ ਅਤੇ ਸਪੁਰਦਾਰੀ) ਅਤੇ ਸੰਗਰੂਰ ਜ਼ਿਲ੍ਹਾ ਐਮ.ਏ.ਸੀ.ਟੀ. (ਕਲੇਮ ਅਤੇ ਐਗਜ਼ੀਕਿਊਸ਼ਨ) ਵਿਚਕਾਰ ਸਹੀ ਤਾਲਮੇਲ ਬੇਲੋੜੀਆਂ ਤਾਰੀਖ਼ਾਂ ਤੋਂ ਬਚਾਉਂਦਾ ਹੈ. ਚਲਾਨ ਦੀਆਂ ਤਸਦੀਕਸ਼ੁਦਾ ਨਕਲਾਂ, ਬੀਮਾ ਕੰਪਨੀ ਵੱਲੋਂ ਰਕਮ ਜਮ੍ਹਾਂ ਕਰਵਾਉਣ ਅਤੇ ਪੰਜਾਬ ਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ ਵਿੱਚ ਧਾਰਾ 173 ਹੇਠ ਅਪੀਲ ਦੀ ਸਮਾਂ-ਸੀਮਾ ਉੱਤੇ ਨਜ਼ਰ ਰੱਖੋ.',
    practicalRecordEn:
      'PENDING LOCAL VERIFICATION: Confirm current Sangrur MACT filing counter timings, e-Courts CIS filing codes, copying-agency urgent fees, and district nazarat disbursement cheque/RTGS procedure directly at the Sangrur / Sunam bar office before filing.',
    practicalRecordPa:
      'PENDING LOCAL VERIFICATION: ਦਾਇਰ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਸੰਗਰੂਰ ਐਮ.ਏ.ਸੀ.ਟੀ. ਫਾਈਲਿੰਗ ਕਾਊਂਟਰ ਦਾ ਸਮਾਂ, ਨਕਲ ਏਜੰਸੀ ਫ਼ੀਸ ਅਤੇ ਨਾਜ਼ਰਤ ਰਾਹੀਂ ਰਕਮ ਭੁਗਤਾਨ ਦੀ ਪ੍ਰਕਿਰਿਆ ਸਥਾਨਕ ਬਾਰ ਦਫ਼ਤਰ ਤੋਂ ਜ਼ਰੂਰ ਤਸਦੀਕ ਕਰੋ.',
    checklistEn: [
      'Apply early for certified copies of the FIR, site plan, mechanical report, and challan from Sunam copying agency (PENDING LOCAL VERIFICATION).',
      'Track MACT award date, insurer statutory deposit, and execution petition under Sec. 174 MV Act if award stays unpaid.',
      'Verify 90-day appeal limitation and statutory pre-deposit requirement under Sec. 173 MV Act before filing an FAO in P&H High Court (VERIFICATION PENDING).',
      'Prepare a clean next-hearing diary brief separating criminal prosecution steps from MACT claim steps.',
    ],
    checklistPa: [
      'ਸੁਨਾਮ ਨਕਲ ਏਜੰਸੀ ਤੋਂ ਐਫ.ਆਈ.ਆਰ., ਨਕਸ਼ਾ-ਮੌਕਾ, ਮਕੈਨੀਕਲ ਰਿਪੋਰਟ ਅਤੇ ਚਲਾਨ ਦੀਆਂ ਤਸਦੀਕਸ਼ੁਦਾ ਨਕਲਾਂ ਸਮੇਂ ਸਿਰ ਲਓ (PENDING LOCAL VERIFICATION).',
      'ਐਮ.ਏ.ਸੀ.ਟੀ. ਅਵਾਰਡ ਦੀ ਤਾਰੀਖ਼, ਬੀਮਾ ਕੰਪਨੀ ਵੱਲੋਂ ਜਮ੍ਹਾਂ ਰਕਮ ਅਤੇ ਧਾਰਾ 174 ਹੇਠ ਐਗਜ਼ੀਕਿਊਸ਼ਨ ਉੱਤੇ ਨਜ਼ਰ ਰੱਖੋ.',
      'ਹਾਈ ਕੋਰਟ ਵਿੱਚ ਧਾਰਾ 173 ਐਮ.ਵੀ. ਐਕਟ ਅਪੀਲ ਲਈ 90 ਦਿਨਾਂ ਦੀ ਮਿਆਦ ਅਤੇ ਜਮ੍ਹਾਂ ਸ਼ਰਤ (VERIFICATION PENDING) ਜਾਂਚੋ.',
      'ਅਗਲੀ ਤਾਰੀਖ਼ ਦੀ ਡਾਇਰੀ ਵਿੱਚ ਫ਼ੌਜਦਾਰੀ ਅਤੇ ਐਮ.ਏ.ਸੀ.ਟੀ. ਕਾਰਵਾਈ ਵੱਖ-ਵੱਖ ਦਰਜ ਕਰੋ.',
    ],
    proofQuestionsEn: [
      'Which certified documents from the Sunam criminal file must be exhibited in the Sangrur MACT record before closing claimant evidence?',
      'What statutory deposit condition applies when an owner or insurer appeals an MACT award under Sec. 173 MV Act?',
    ],
    syntheticFileExcerpt: {
      recordId: 'SYNTH-P18-SUP-03',
      syntheticMarker: 'FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE',
      policeStation: 'PS City Sunam (Fictional Training Station)',
      courtForum: 'Sunam Court Complex & Sangrur MACT (PENDING LOCAL VERIFICATION)',
      documentTitleEn: 'Fictional Next-Hearing Coordination Checklist (SYNTH-P18-SUP-03)',
      documentTitlePa: 'ਨਕਲੀ ਅਗਲੀ ਤਾਰੀਖ਼ ਤਾਲਮੇਲ ਸੂਚੀ (SYNTH-P18-SUP-03)',
      excerptEn:
        'Sunam JMIC file: next date for prosecution witness (mechanical inspector); certified copy of site plan received. Sangrur MACT file: next date for disability board doctor examination; insurer written statement verified (PENDING LOCAL VERIFICATION of local desk filing rules).',
      excerptPa:
        'ਸੁਨਾਮ ਜੇ.ਐਮ.ਆਈ.ਸੀ. ਫਾਈਲ: ਅਗਲੀ ਤਾਰੀਖ਼ ਮਕੈਨੀਕਲ ਇੰਸਪੈਕਟਰ ਦੀ ਗਵਾਹੀ ਲਈ; ਨਕਸ਼ਾ-ਮੌਕਾ ਦੀ ਨਕਲ ਪ੍ਰਾਪਤ. ਸੰਗਰੂਰ ਐਮ.ਏ.ਸੀ.ਟੀ. ਫਾਈਲ: ਅਗਲੀ ਤਾਰੀਖ਼ ਅਪੰਗਤਾ ਬੋਰਡ ਡਾਕਟਰ ਦੀ ਗਵਾਹੀ ਲਈ (ਸਥਾਨਕ ਨਿਯਮ: PENDING LOCAL VERIFICATION).',
    },
    officialSourceLocator: {
      actTitle: 'Motor Vehicles Act, 1988 & Punjab & Haryana High Court Rules',
      sectionLocator: 'Sec. 173 & Sec. 174 MV Act (PENDING LOCAL VERIFICATION)',
      officialSourceUrl: 'https://highcourtchd.gov.in/',
      officialDomain: 'highcourtchd.gov.in',
      fourPartStatus: 'pending_sole_owner_4_part_verification',
      note: 'Verify current Sangrur MACT / Sunam desk procedures and High Court FAO filing rules locally before acting.',
    },
    editorialStage: 'draft',
    precedentTreatmentStatus: 'unverified',
    filingReady: false,
  },
];

export const PHASE18_ASSESSMENT_QUESTIONS: Phase18AssessmentQuestion[] = [
  {
    id: 'p18-q1-dual-track',
    stageId: 'p18-stage-5-mact-vs-criminal',
    promptEn:
      'If the driver is acquitted on benefit of doubt in the Sunam Magistrate court, what is the automatic legal effect on the pending Sangrur MACT claim petition?',
    promptPa:
      'ਜੇਕਰ ਸੁਨਾਮ ਮੈਜਿਸਟ੍ਰੇਟ ਅਦਾਲਤ ਵਿੱਚ ਡਰਾਈਵਰ ਸ਼ੱਕ ਦੇ ਲਾਭ ਉੱਤੇ ਬਰੀ ਹੋ ਜਾਂਦਾ ਹੈ, ਤਾਂ ਸੰਗਰੂਰ ਐਮ.ਏ.ਸੀ.ਟੀ. ਕਲੇਮ ਪਟੀਸ਼ਨ ਉੱਤੇ ਇਸ ਦਾ ਕੀ ਸਿੱਧਾ ਕਾਨੂੰਨੀ ਅਸਰ ਪੈਂਦਾ ਹੈ?',
    options: [
      {
        id: 'a',
        labelEn: 'The MACT claim is automatically dismissed with costs.',
        labelPa: 'ਐਮ.ਏ.ਸੀ.ਟੀ. ਕਲੇਮ ਆਪਣੇ ਆਪ ਖ਼ਾਰਜ ਹੋ ਜਾਂਦਾ ਹੈ.',
      },
      {
        id: 'b',
        labelEn: 'No automatic dismissal — MACT decides negligence independently on preponderance of probabilities.',
        labelPa: 'ਆਪਣੇ ਆਪ ਖ਼ਾਰਜ ਨਹੀਂ ਹੁੰਦਾ — ਐਮ.ਏ.ਸੀ.ਟੀ. ਸੰਭਾਵਨਾਵਾਂ ਦੇ ਪਲੜੇ ਉੱਤੇ ਵੱਖਰੇ ਤੌਰ ਉੱਤੇ ਫ਼ੈਸਲਾ ਕਰਦਾ ਹੈ.',
      },
      {
        id: 'c',
        labelEn: 'The insurer must automatically pay double compensation.',
        labelPa: 'ਬੀਮਾ ਕੰਪਨੀ ਨੂੰ ਆਪਣੇ ਆਪ ਦੁੱਗਣਾ ਮੁਆਵਜ਼ਾ ਦੇਣਾ ਪੈਂਦਾ ਹੈ.',
      },
      {
        id: 'd',
        labelEn: 'The MACT transfers the claim back to the Judicial Magistrate.',
        labelPa: 'ਐਮ.ਏ.ਸੀ.ਟੀ. ਕਲੇਮ ਨੂੰ ਵਾਪਸ ਮੈਜਿਸਟ੍ਰੇਟ ਕੋਲ ਭੇਜ ਦਿੰਦਾ ਹੈ.',
      },
    ],
    correctOptionId: 'b',
    statutoryRef: 'Sec. 169 MV Act & independent civil/criminal standards',
    rationaleEn:
      'Criminal trials require proof beyond reasonable doubt, whereas MACT conducts a summary beneficial inquiry on preponderance of probabilities.',
    rationalePa:
      'ਫ਼ੌਜਦਾਰੀ ਮੁਕੱਦਮੇ ਵਿੱਚ ਸ਼ੱਕ ਤੋਂ ਪਰੇ ਸਬੂਤ ਚਾਹੀਦੇ ਹਨ, ਜਦਕਿ ਐਮ.ਏ.ਸੀ.ਟੀ. ਸੰਭਾਵਨਾਵਾਂ ਦੇ ਪਲੜੇ ਉੱਤੇ ਵੱਖਰੀ ਜਾਂਚ ਕਰਦਾ ਹੈ.',
  },
  {
    id: 'p18-q2-bns-106',
    stageId: 'p18-stage-2-bns-ipc-crosswalk',
    promptEn:
      'Before relying on Sec. 106(2) BNS 2023 (escape and non-reporting after fatal road collision), what mandatory verification must counsel perform?',
    promptPa:
      'ਧਾਰਾ 106(2) ਬੀ.ਐਨ.ਐਸ. 2023 (ਹਾਦਸੇ ਤੋਂ ਬਾਅਦ ਭੱਜਣ ਅਤੇ ਰਿਪੋਰਟ ਨਾ ਕਰਨ) ਉੱਤੇ ਨਿਰਭਰ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਵਕੀਲ ਨੂੰ ਕਿਹੜੀ ਲਾਜ਼ਮੀ ਜਾਂਚ ਕਰਨੀ ਚਾਹੀਦੀ ਹੈ?',
    options: [
      {
        id: 'a',
        labelEn: 'Verify the exact collision date and Official Gazette commencement notification for Sec. 106(2).',
        labelPa: 'ਹਾਦਸੇ ਦੀ ਤਾਰੀਖ਼ ਅਤੇ ਧਾਰਾ 106(2) ਦੇ ਲਾਗੂ ਹੋਣ ਦੀ ਸਰਕਾਰੀ ਗਜ਼ਟ ਸੂਚਨਾ ਦੀ ਪੁਸ਼ਟੀ ਕਰਨੀ.',
      },
      {
        id: 'b',
        labelEn: 'Assume Sec. 106(2) applies retroactively to all pre-2024 IPC FIRs.',
        labelPa: 'ਇਹ ਮੰਨ ਲੈਣਾ ਕਿ ਧਾਰਾ 106(2) 2024 ਤੋਂ ਪਹਿਲਾਂ ਦੀਆਂ ਸਾਰੀਆਂ ਐਫ.ਆਈ.ਆਰ. ਉੱਤੇ ਲਾਗੂ ਹੈ.',
      },
      {
        id: 'c',
        labelEn: 'Treat Sec. 106(2) as an MACT compensation formula.',
        labelPa: 'ਧਾਰਾ 106(2) ਨੂੰ ਐਮ.ਏ.ਸੀ.ਟੀ. ਮੁਆਵਜ਼ਾ ਫਾਰਮੂਲਾ ਮੰਨ ਲੈਣਾ.',
      },
      {
        id: 'd',
        labelEn: 'Skip mechanical inspection because Sec. 106(2) dispenses with causation.',
        labelPa: 'ਮਕੈਨੀਕਲ ਰਿਪੋਰਟ ਛੱਡ ਦੇਣੀ ਕਿਉਂਕਿ ਕਾਰਨ ਸਾਬਤ ਕਰਨ ਦੀ ਲੋੜ ਨਹੀਂ.',
      },
    ],
    correctOptionId: 'a',
    statutoryRef: 'Sec. 106(1)/(2) BNS 2023 & Sec. 531 BNSS 2023',
    rationaleEn:
      'Criminal statutes do not apply retrospectively to enhance punishment, and Sec. 106(2) BNS commencement requires Official Gazette verification.',
    rationalePa:
      'ਫ਼ੌਜਦਾਰੀ ਸਜ਼ਾ ਵਧਾਉਣ ਵਾਲਾ ਕਾਨੂੰਨ ਪਿਛਲੀ ਤਾਰੀਖ਼ ਤੋਂ ਲਾਗੂ ਨਹੀਂ ਹੁੰਦਾ ਅਤੇ ਧਾਰਾ 106(2) ਦੀ ਲਾਗੂ ਸੂਚਨਾ ਗਜ਼ਟ ਤੋਂ ਜਾਂਚਣੀ ਲਾਜ਼ਮੀ ਹੈ.',
  },
  {
    id: 'p18-q3-supurdari',
    stageId: 'p18-stage-4-supurdari-insurance',
    promptEn:
      'Under which BNSS 2023 provision does the registered owner seek interim custody (supurdari) of a seized motor vehicle?',
    promptPa:
      'ਬੀ.ਐਨ.ਐਸ.ਐਸ. 2023 ਦੀ ਕਿਸ ਧਾਰਾ ਹੇਠ ਰਜਿਸਟਰਡ ਮਾਲਕ ਜ਼ਬਤ ਵਾਹਨ ਦੀ ਅੰਤਰਿਮ ਸਪੁਰਦਾਰੀ ਮੰਗਦਾ ਹੈ?',
    options: [
      {
        id: 'a',
        labelEn: 'Sec. 173 BNSS',
        labelPa: 'ਧਾਰਾ 173 ਬੀ.ਐਨ.ਐਸ.ਐਸ.',
      },
      {
        id: 'b',
        labelEn: 'Sec. 497 BNSS (corresponding to Sec. 451 CrPC)',
        labelPa: 'ਧਾਰਾ 497 ਬੀ.ਐਨ.ਐਸ.ਐਸ. (ਪੁਰਾਣੀ ਧਾਰਾ 451 ਸੀ.ਆਰ.ਪੀ.ਸੀ.)',
      },
      {
        id: 'c',
        labelEn: 'Sec. 528 BNSS',
        labelPa: 'ਧਾਰਾ 528 ਬੀ.ਐਨ.ਐਸ.ਐਸ.',
      },
      {
        id: 'd',
        labelEn: 'Sec. 281 BNS',
        labelPa: 'ਧਾਰਾ 281 ਬੀ.ਐਨ.ਐਸ.',
      },
    ],
    correctOptionId: 'b',
    statutoryRef: 'Sec. 497 BNSS 2023 (Gazette verified)',
    rationaleEn:
      'Sec. 497 BNSS governs interim custody and disposal of property produced during investigation, inquiry, or trial, with photography/videography safeguards.',
    rationalePa:
      'ਧਾਰਾ 497 ਬੀ.ਐਨ.ਐਸ.ਐਸ. ਤਫ਼ਤੀਸ਼, ਜਾਂਚ ਜਾਂ ਮੁਕੱਦਮੇ ਦੌਰਾਨ ਜ਼ਬਤ ਵਾਹਨ ਦੀ ਸਪੁਰਦਾਰੀ ਅਤੇ ਫੋਟੋਗ੍ਰਾਫੀ/ਵੀਡੀਓਗ੍ਰਾਫੀ ਦੀ ਵਿਵਸਥਾ ਕਰਦੀ ਹੈ.',
  },
  {
    id: 'p18-q4-functional-disability',
    stageId: 'p18-stage-6-compensation-worksheet',
    promptEn:
      'Two claimants suffer the exact same 35% permanent impairment of the right leg — one is a commercial truck driver without salary slips and the other is a salaried desk clerk. How should the MACT worksheet treat them?',
    promptPa:
      'ਦੋ ਦਾਅਵੇਦਾਰਾਂ ਦੀ ਸੱਜੀ ਲੱਤ ਵਿੱਚ ਇੱਕੋ ਜਿਹੀ 35% ਸਥਾਈ ਅਪੰਗਤਾ ਹੈ — ਇੱਕ ਬਿਨਾਂ ਤਨਖ਼ਾਹ-ਸਲਿੱਪ ਵਾਲਾ ਟਰੱਕ ਡਰਾਈਵਰ ਹੈ ਅਤੇ ਦੂਜਾ ਤਨਖ਼ਾਹਦਾਰ ਦਫ਼ਤਰੀ ਕਲਰਕ. ਵਰਕਸ਼ੀਟ ਵਿੱਚ ਇਨ੍ਹਾਂ ਨਾਲ ਕਿਵੇਂ ਨਿਪਟਣਾ ਚਾਹੀਦਾ ਹੈ?',
    options: [
      {
        id: 'a',
        labelEn: 'Assign the exact same functional earning loss and identical award to both.',
        labelPa: 'ਦੋਵਾਂ ਨੂੰ ਬਿਲਕੁਲ ਇੱਕੋ ਜਿਹਾ ਕਮਾਈ ਨੁਕਸਾਨ ਅਤੇ ਇੱਕੋ ਮੁਆਵਜ਼ਾ ਦੇਣਾ.',
      },
      {
        id: 'b',
        labelEn: 'Assess functional disability separately by occupation and flag the driver’s missing wage proof as an uncertainty item.',
        labelPa: 'ਕਿੱਤੇ ਮੁਤਾਬਕ ਕਮਾਈ-ਸਮਰੱਥਾ ਦੇ ਨੁਕਸਾਨ ਦਾ ਵੱਖਰਾ ਮੁਲਾਂਕਣ ਕਰਨਾ ਅਤੇ ਡਰਾਈਵਰ ਦੀ ਅਧੂਰੀ ਆਮਦਨ ਉੱਤੇ ਅਨਿਸ਼ਚਿਤਤਾ ਦਰਜ ਕਰਨੀ.',
      },
      {
        id: 'c',
        labelEn: 'Reject the driver’s claim completely because he lacks salary slips.',
        labelPa: 'ਤਨਖ਼ਾਹ ਸਲਿੱਪ ਨਾ ਹੋਣ ਕਾਰਨ ਡਰਾਈਵਰ ਦਾ ਕਲੇਮ ਪੂਰੀ ਤਰ੍ਹਾਂ ਖ਼ਾਰਜ ਕਰਨਾ.',
      },
      {
        id: 'd',
        labelEn: 'Guarantee a fixed lump-sum award without examining medical or occupational evidence.',
        labelPa: 'ਬਿਨਾਂ ਸਬੂਤ ਵੇਖੇ ਪੱਕੀ ਰਕਮ ਦੀ ਗਾਰੰਟੀ ਦੇ ਦੇਣੀ.',
      },
    ],
    correctOptionId: 'b',
    statutoryRef: 'Sec. 166 & Sec. 168 MV Act (Functional disability vs medical impairment)',
    rationaleEn:
      'Functional loss of earning capacity depends on the claimant’s actual vocation, and missing income proof must be flagged transparently rather than guessed or dismissed.',
    rationalePa:
      'ਕਮਾਈ-ਸਮਰੱਥਾ ਦਾ ਨੁਕਸਾਨ ਕਿੱਤੇ ਉੱਤੇ ਨਿਰਭਰ ਕਰਦਾ ਹੈ ਅਤੇ ਆਮਦਨ ਦੇ ਅਧੂਰੇ ਸਬੂਤ ਉੱਤੇ ਅਨਿਸ਼ਚਿਤਤਾ ਸਪੱਸ਼ਟ ਦਰਜ ਕਰਨੀ ਚਾਹੀਦੀ ਹੈ.',
  },
  {
    id: 'p18-q5-dar-role',
    stageId: 'p18-stage-3-dar-mv-act',
    promptEn:
      'What is the core practical value of auditing the Detailed Accident Report (DAR) under Sec. 159 MV Act early in an MACT matter?',
    promptPa:
      'ਐਮ.ਏ.ਸੀ.ਟੀ. ਕੇਸ ਦੇ ਸ਼ੁਰੂ ਵਿੱਚ ਧਾਰਾ 159 ਐਮ.ਵੀ. ਐਕਟ ਹੇਠ ਡਿਟੇਲਡ ਐਕਸੀਡੈਂਟ ਰਿਪੋਰਟ (DAR) ਦੀ ਜਾਂਚ ਕਰਨ ਦਾ ਮੁੱਖ ਵਿਹਾਰਕ ਲਾਭ ਕੀ ਹੈ?',
    options: [
      {
        id: 'a',
        labelEn: 'It consolidates verified FIR, driving licence, RC, permit, fitness, and insurance policy records before pleadings close.',
        labelPa: 'ਇਹ ਬਿਆਨਬੰਦੀ ਤੋਂ ਪਹਿਲਾਂ ਹੀ ਤਸਦੀਕਸ਼ੁਦਾ ਐਫ.ਆਈ.ਆਰ., ਡੀ.ਐਲ., ਆਰ.ਸੀ., ਪਰਮਿਟ, ਫਿਟਨੈੱਸ ਅਤੇ ਬੀਮਾ ਪਾਲਿਸੀ ਇਕੱਠੇ ਕਰਦੀ ਹੈ.',
      },
      {
        id: 'b',
        labelEn: 'It automatically convicts the accused driver in the Magistrate court.',
        labelPa: 'ਇਹ ਮੈਜਿਸਟ੍ਰੇਟ ਅਦਾਲਤ ਵਿੱਚ ਡਰਾਈਵਰ ਨੂੰ ਆਪਣੇ ਆਪ ਸਜ਼ਾ ਦਿਵਾਉਂਦੀ ਹੈ.',
      },
      {
        id: 'c',
        labelEn: 'It replaces the need for medical bills or disability evidence.',
        labelPa: 'ਇਸ ਤੋਂ ਬਾਅਦ ਮੈਡੀਕਲ ਬਿੱਲਾਂ ਜਾਂ ਅਪੰਗਤਾ ਸਰਟੀਫਿਕੇਟ ਦੀ ਲੋੜ ਨਹੀਂ ਰਹਿੰਦੀ.',
      },
      {
        id: 'd',
        labelEn: 'It waives the 90-day High Court appeal limitation.',
        labelPa: 'ਇਹ ਹਾਈ ਕੋਰਟ ਅਪੀਲ ਦੀ 90 ਦਿਨਾਂ ਦੀ ਮਿਆਦ ਮੁਆਫ਼ ਕਰ ਦਿੰਦੀ ਹੈ.',
      },
    ],
    correctOptionId: 'a',
    statutoryRef: 'Sec. 159 MV Act, 1988 (VERIFICATION PENDING)',
    rationaleEn:
      'Early DAR inspection uncovers insurance validity, licence/permit/fitness breaches, and necessary parties before evidence begins.',
    rationalePa:
      'ਸ਼ੁਰੂਆਤੀ ਡੀ.ਏ.ਆਰ. ਜਾਂਚ ਨਾਲ ਬੀਮਾ ਪਾਲਿਸੀ ਦੀ ਵੈਧਤਾ, ਪਰਮਿਟ/ਫਿਟਨੈੱਸ ਦੀਆਂ ਕਮੀਆਂ ਅਤੇ ਜ਼ਰੂਰੀ ਪਾਰਟੀਆਂ ਦਾ ਸਮੇਂ ਸਿਰ ਪਤਾ ਲੱਗ ਜਾਂਦਾ ਹੈ.',
  },
];

export function evaluatePhase18Assessment(
  answers: Record<string, string | undefined>
): Phase18AssessmentResult {
  let score = 0;
  const feedback: Phase18AssessmentFeedback[] = PHASE18_ASSESSMENT_QUESTIONS.map((q) => {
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
    };
  });
  const total = PHASE18_ASSESSMENT_QUESTIONS.length;
  const percentage = Math.round((score / total) * 100);
  const masteryBand: Phase18AssessmentResult['masteryBand'] =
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

export interface CompilePhase18StudyBriefInput {
  stageIds: string[];
  studyNote?: string;
  language?: 'en' | 'pa' | 'bilingual';
  filingReady?: boolean;
  persistClientNoteUnencrypted?: boolean;
}

export interface Phase18CompiledBrief {
  generatedAt: string;
  language: 'en' | 'pa' | 'bilingual';
  filingReady: false;
  requiresAdvocateVerification: true;
  advocateVerificationBanner: string;
  dualTrackSeparationNote: string;
  syntheticRecordIds: string[];
  stagesIncluded: Array<{
    id: string;
    stageNumber: number;
    titleEn: string;
    titlePa: string;
    newLawProvision: string;
    oldLawProvision: string;
    correspondenceCategory: StatutoryCorrespondenceCategory;
    statutoryReviewStatus: Phase18StatutoryReviewStatus;
    checklistEn: string[];
    proofQuestionsEn: string[];
  }>;
  studyNote: string;
}

export type CompilePhase18StudyBriefResult =
  | { ok: true; httpStatus: 200; brief: Phase18CompiledBrief }
  | { ok: false; httpStatus: 422; error: string; code: string };

export function compilePhase18StudyBrief(
  input: CompilePhase18StudyBriefInput
): CompilePhase18StudyBriefResult {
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
  const chosen = MOTOR_ACCIDENT_MACT_JOURNEY_STAGES.filter((s) => idSet.has(s.id));
  if (chosen.length === 0) {
    return {
      ok: false,
      httpStatus: 422,
      code: 'NO_VALID_STAGES_SELECTED',
      error: 'Select at least one valid Phase 18 journey stage to compile a study brief.',
    };
  }
  const syntheticRecordIds = Array.from(new Set(chosen.map((s) => s.syntheticFileExcerpt.recordId)));
  return {
    ok: true,
    httpStatus: 200,
    brief: {
      generatedAt: new Date().toISOString(),
      language: input.language ?? 'bilingual',
      filingReady: false,
      requiresAdvocateVerification: true,
      advocateVerificationBanner: PHASE18_POLICY_LOCKS.advocateVerificationBanner,
      dualTrackSeparationNote: PHASE18_POLICY_LOCKS.dualTrackSeparationNote,
      syntheticRecordIds,
      stagesIncluded: chosen.map((s) => ({
        id: s.id,
        stageNumber: s.stageNumber,
        titleEn: s.titleEn,
        titlePa: s.titlePa,
        newLawProvision: s.newLawProvision,
        oldLawProvision: s.oldLawProvision,
        correspondenceCategory: s.correspondenceCategory,
        statutoryReviewStatus: s.statutoryReviewStatus,
        checklistEn: s.checklistEn,
        proofQuestionsEn: s.proofQuestionsEn,
      })),
      studyNote: cleanNote,
    },
  };
}

export interface Phase18VerificationSubmissionInput {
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

export type Phase18VerificationSubmissionResult =
  | { ok: true; httpStatus: 200; stageId: string; editorialStage: 'legal_review'; filingReady: false }
  | { ok: false; httpStatus: 422; code: string; error: string };

export function validatePhase18VerificationSubmission(
  input: Phase18VerificationSubmissionInput
): Phase18VerificationSubmissionResult {
  const stage = MOTOR_ACCIDENT_MACT_JOURNEY_STAGES.find((s) => s.id === input.stageId);
  if (!stage) {
    return { ok: false, httpStatus: 422, code: 'UNKNOWN_STAGE_ID', error: 'Unknown Phase 18 stageId: ' + input.stageId };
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
    return { ok: false, httpStatus: 422, code: 'FILING_READY_FORBIDDEN', error: 'Phase 18 study records can never be marked filingReady=true.' };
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
    fp.documentVerified !== true ||
    fp.caseIdentityVerified !== true ||
    fp.relevantParagraphsVerified !== true ||
    fp.subsequentTreatmentChecked !== true ||
    !Array.isArray(fp.verifiedParagraphRefs) ||
    !fp.verifiedParagraphRefs.length ||
    typeof fp.reviewerId !== 'string' ||
    !fp.reviewerId.trim() ||
    typeof fp.reviewedAt !== 'string' ||
    !fp.reviewedAt.trim()
  ) {
    return {
      ok: false,
      httpStatus: 422,
      code: 'INCOMPLETE_FOUR_PART_VERIFICATION',
      error: 'All 4 verification parts (document, identity, paragraphs, subsequent treatment) plus reviewer and review time are required.',
    };
  }
  return { ok: true, httpStatus: 200, stageId: stage.id, editorialStage: 'legal_review', filingReady: false };
}
