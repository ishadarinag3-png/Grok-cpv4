import {
  OFFICIAL_LEGAL_DOMAINS,
  type EditorialStage,
  type FourPartVerificationRecord,
  type PrecedentTreatmentStatus,
  type StatutoryCorrespondenceCategory,
} from '@/lib/legal-verification';
import { detectConfidentialOrPiiContent } from '@/lib/storage-privacy-guard';

/**
 * Phase 17 — Matrimonial & Protective Remedies (Subject Phase)
 *
 * Interactive multi-stage bilingual (EN / Punjabi Gurmukhi / Hindi Devanagari) training journey on
 * matrimonial criminal matters and protective remedies in Punjab practice (Sunam Court Complex,
 * Sangrur District Courts, Punjab & Haryana High Court). Modelled on the Phase 11 and Phase 12
 * subject journeys.
 *
 * Parallel tracks: matrimonial criminal allegations, protective relief, maintenance, family proceedings.
 *
 * Mandatory Legal, Security & Ethics Locks:
 * - Synthetic fictional training records only (SYNTH-P17-...); no real client data, FIRs or orders.
 * - Statutory references are research leads pending Sole-Owner 4-part legal verification.
 * - No judgments are cited as holdings; never classify anything as 'good_law'.
 * - An official-domain URL alone never verifies a claim (4-part verification required).
 * - equivalent, partial_correspondence, newly_introduced and repealed stay distinct.
 * - Study briefs are never filing-ready (filingReady: false).
 * - Practice state is memory-only; no confidential client notes in unencrypted localStorage.
 * - Parties are treated respectfully; no stereotypes, no presumption for or against any party.
 * - Payments, external paid AI, external network calls and real client data remain hard-disabled.
 */

export const PHASE17_POLICY_LOCKS = {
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
    'EDUCATIONAL STUDY BRIEF ONLY — NOT FILING-READY (filingReady: false). Every BNS/IPC, BNSS/CrPC, BSA/Evidence Act, Dowry Prohibition Act and PWDVA reference in this Phase 17 module is a research lead pending Sole-Owner 4-part legal verification; mandatory advocate verification before any filing.',
  respectfulPracticeNote:
    'Training note: treat every party with dignity. Do not stigmatise complainants, and do not presume that allegations against a husband or relatives are true or false.',
} as const;

export type Phase17StatutoryReviewStatus =
  | 'research_lead_pending_legal_review'
  | 'standard_reference_pending_legal_review';

export type Phase17TrackId = 'matrimonial_criminal' | 'protective_relief' | 'maintenance' | 'family_proceedings';

export type Phase17TopicKey =
  | 'cruelty'
  | 'dowry_demands'
  | 'domestic_violence_relief'
  | 'maintenance'
  | 'mediation_settlement'
  | 'anticipatory_bail_quashing'
  | 'evidence';

export interface Phase17OfficialSourceLocator {
  actTitle: string;
  sectionLocator: string;
  officialSourceUrl: string;
  officialDomain: (typeof OFFICIAL_LEGAL_DOMAINS)[number];
  fourPartStatus: 'pending_sole_owner_4_part_verification';
  note: string;
}

export interface Phase17SyntheticExcerpt {
  recordId: string;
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

export interface MatrimonialProtectiveJourneyStage {
  id: string;
  stageNumber: number;
  topicKey: Phase17TopicKey;
  track: Phase17TrackId;
  titleEn: string;
  titlePa: string;
  titleHi: string;
  newLawProvision: string;
  oldLawProvision: string;
  correspondenceCategory: StatutoryCorrespondenceCategory;
  correspondenceNoteEn: string;
  statutoryReviewStatus: Phase17StatutoryReviewStatus;
  summaryEn: string;
  summaryPa: string;
  summaryHi: string;
  practicalRecordEn: string;
  practicalRecordPa: string;
  practicalRecordHi: string;
  checklistEn: string[];
  checklistPa: string[];
  checklistHi: string[];
  proofQuestionsEn: string[];
  syntheticFileExcerpt: Phase17SyntheticExcerpt;
  officialSourceLocator: Phase17OfficialSourceLocator;
  editorialStage: EditorialStage;
  precedentTreatmentStatus: PrecedentTreatmentStatus;
  filingReady: false;
}

export interface Phase17SyntheticRecord {
  recordId: string;
  badge: string;
  track: Phase17TrackId;
  nonfatal: boolean;
  titleEn: string;
  titlePa: string;
  titleHi: string;
  localityEn: string;
  forumEn: string;
  descriptionEn: string;
  filingReady: false;
}

export interface Phase17ReliefTrack {
  id: Phase17TrackId;
  nameEn: string;
  namePa: string;
  nameHi: string;
  legalTestEn: string;
  partyEn: string;
  forumEn: string;
  supportingMaterialEn: string;
  reliefEn: string;
  burdenOrPresumptionEn: string;
  remedyEn: string;
  stageIds: string[];
}

export interface Phase17StatutoryCrosswalkRow {
  id: string;
  topic: string;
  newLawProvision: string;
  oldLawProvision: string;
  correspondenceCategory: StatutoryCorrespondenceCategory;
  statutoryReviewStatus: Phase17StatutoryReviewStatus;
  practicalDifferenceEn: string;
  practicalDifferencePa: string;
  practicalDifferenceHi: string;
}

export interface Phase17AssessmentOption {
  id: 'a' | 'b' | 'c' | 'd';
  labelEn: string;
  labelPa: string;
  labelHi: string;
}

export interface Phase17AssessmentQuestion {
  id: string;
  stageId: string;
  promptEn: string;
  promptPa: string;
  promptHi: string;
  options: Phase17AssessmentOption[];
  correctOptionId: 'a' | 'b' | 'c' | 'd';
  rationaleEn: string;
  rationalePa: string;
  rationaleHi: string;
  statutoryRef: string;
}

export const PHASE17_SYNTHETIC_RECORDS: readonly Phase17SyntheticRecord[] = [
  {
    recordId: 'SYNTH-P17-2026-041',
    badge: 'FICTIONAL TRAINING RECORD · SYNTH-P17-2026-041',
    track: 'matrimonial_criminal',
    nonfatal: true,
    titleEn: 'Synthetic matrimonial criminal-allegation training file (PS Sunam City)',
    titlePa: 'ਕਾਲਪਨਿਕ ਵਿਆਹੁਤਾ ਫ਼ੌਜਦਾਰੀ ਦੋਸ਼ ਸਿਖਲਾਈ ਫ਼ਾਈਲ (ਥਾਣਾ ਸੁਨਾਮ ਸ਼ਹਿਰ)',
    titleHi: 'काल्पनिक वैवाहिक आपराधिक आरोप प्रशिक्षण फाइल (थाना सुनाम शहर)',
    localityEn: 'PS Sunam City, District Sangrur',
    forumEn: 'SDJM Sunam / Sessions Judge Sangrur / Punjab & Haryana High Court',
    descriptionEn:
      'Fictional complaint alleging cruelty and dowry-related demands, with article lists, mediation draft terms and anticipatory-bail questions. Parties are unnamed or initialled. No real FIR, person or order is represented.',
    filingReady: false,
  },
  {
    recordId: 'SYNTH-P17-DV-2026-012',
    badge: 'FICTIONAL TRAINING RECORD · SYNTH-P17-DV-2026-012',
    track: 'protective_relief',
    nonfatal: true,
    titleEn: 'Synthetic nonfatal protective-relief application (Sunam)',
    titlePa: 'ਕਾਲਪਨਿਕ ਗੈਰ-ਘਾਤਕ ਸੁਰੱਖਿਆ ਰਾਹਤ ਅਰਜ਼ੀ (ਸੁਨਾਮ)',
    titleHi: 'काल्पनिक गैर-घातक संरक्षण राहत आवेदन (सुनाम)',
    localityEn: 'Sunam Court Complex, District Sangrur',
    forumEn: 'Magistrate, Sunam (PWDVA reliefs)',
    descriptionEn:
      'Distinct fictional application seeking a protection order, residence order and monetary relief. No criminal case is alleged in this record.',
    filingReady: false,
  },
  {
    recordId: 'SYNTH-P17-MNT-2026-019',
    badge: 'FICTIONAL TRAINING RECORD · SYNTH-P17-MNT-2026-019',
    track: 'maintenance',
    nonfatal: true,
    titleEn: 'Synthetic maintenance study file with overlapping monetary relief (Sunam)',
    titlePa: 'ਓਵਰਲੈਪ ਹੁੰਦੀ ਆਰਥਿਕ ਰਾਹਤ ਵਾਲੀ ਕਾਲਪਨਿਕ ਗੁਜ਼ਾਰਾ ਭੱਤਾ ਸਿਖਲਾਈ ਫ਼ਾਈਲ (ਸੁਨਾਮ)',
    titleHi: 'ओवरलैप होती आर्थिक राहत वाली काल्पनिक भरण-पोषण प्रशिक्षण फाइल (सुनाम)',
    localityEn: 'Sunam Court Complex, District Sangrur',
    forumEn: 'Magistrate / Family Court, Sangrur',
    descriptionEn:
      'Fictional maintenance petition pending alongside an earlier protective-relief order granting monthly monetary relief, used to study disclosure and adjustment of overlapping orders.',
    filingReady: false,
  },
];

export const PHASE17_RELIEF_TRACKS: readonly Phase17ReliefTrack[] = [
  {
    id: 'matrimonial_criminal',
    nameEn: 'Matrimonial criminal allegations',
    namePa: 'ਵਿਆਹੁਤਾ ਫ਼ੌਜਦਾਰੀ ਦੋਸ਼',
    nameHi: 'वैवाहिक आपराधिक आरोप',
    legalTestEn: 'Whether the alleged conduct meets the ingredients of the charged offence, attributed to a specific person.',
    partyEn: 'Complainant / prosecution and each named accused person.',
    forumEn: 'Police, Magistrate (SDJM Sunam), Sessions Court Sangrur, High Court for quashing.',
    supportingMaterialEn: 'Complaint, FIR, statements, article lists, messages, medical records.',
    reliefEn: 'Investigation, trial, bail; quashing where grounds exist.',
    burdenOrPresumptionEn: 'Prosecution bears the burden beyond reasonable doubt; any presumption applies only if its statutory conditions are proved (pending legal review).',
    remedyEn: 'Anticipatory/regular bail, discharge, trial remedies, appeal, quashing.',
    stageIds: ['p17-stage-1-cruelty', 'p17-stage-2-dowry-demands', 'p17-stage-6-anticipatory-bail-quashing', 'p17-stage-7-evidence'],
  },
  {
    id: 'protective_relief',
    nameEn: 'Protective relief (domestic violence)',
    namePa: 'ਸੁਰੱਖਿਆ ਰਾਹਤ (ਘਰੇਲੂ ਹਿੰਸਾ)',
    nameHi: 'संरक्षण राहत (घरेलू हिंसा)',
    legalTestEn: 'Whether domestic violence in a domestic relationship is shown for the specific relief sought.',
    partyEn: 'Aggrieved person (applicant) and respondent(s).',
    forumEn: 'Magistrate (PWDVA application), Sunam.',
    supportingMaterialEn: 'Application, domestic incident report, shared-household and income material.',
    reliefEn: 'Protection, residence, monetary relief, custody, compensation; interim/ex-parte orders.',
    burdenOrPresumptionEn: 'Standard and burden for civil-nature reliefs differ from criminal proof (pending legal review).',
    remedyEn: 'Appeal against orders; separate proceedings for alleged breach of a protection order.',
    stageIds: ['p17-stage-3-dv-protection-relief'],
  },
  {
    id: 'maintenance',
    nameEn: 'Maintenance',
    namePa: 'ਗੁਜ਼ਾਰਾ ਭੱਤਾ',
    nameHi: 'भरण-पोषण',
    legalTestEn: 'Neglect or refusal to maintain a person entitled to maintenance who is unable to maintain herself or himself, subject to statutory conditions.',
    partyEn: 'Claimant and the person from whom maintenance is claimed.',
    forumEn: 'Magistrate / Family Court, Sunam or Sangrur.',
    supportingMaterialEn: 'Petition, income affidavits, salary or income records, earlier orders.',
    reliefEn: 'Interim and final monthly maintenance.',
    burdenOrPresumptionEn: 'Each party places income and needs material before the court (pending legal review).',
    remedyEn: 'Revision or challenge to maintenance orders; adjustment of overlapping orders.',
    stageIds: ['p17-stage-4-maintenance'],
  },
  {
    id: 'family_proceedings',
    nameEn: 'Family proceedings, mediation & settlement',
    namePa: 'ਪਰਿਵਾਰਕ ਕਾਰਵਾਈਆਂ, ਸਾਲਸੀ ਅਤੇ ਸਮਝੌਤਾ',
    nameHi: 'पारिवारिक कार्यवाहियां, मध्यस्थता एवं समझौता',
    legalTestEn: 'Whether a voluntary settlement exists, what it covers, and what effect it can have in each forum.',
    partyEn: 'Spouses and, where relevant, family members involved in settlement.',
    forumEn: 'Family Court Sangrur, mediation centre, Women Cell (where locally verified), High Court.',
    supportingMaterialEn: 'Settlement terms, mediation records, statements recorded before court.',
    reliefEn: 'Recording of settlement, compounding where permitted, quashing on settlement where permissible.',
    burdenOrPresumptionEn: 'Voluntariness of settlement must be shown to the court (pending legal review).',
    remedyEn: 'Applications to give effect to settlement in each pending proceeding.',
    stageIds: ['p17-stage-5-mediation-settlement'],
  },
];

export const MATRIMONIAL_PROTECTIVE_JOURNEY_STAGES: readonly MatrimonialProtectiveJourneyStage[] = [
  {
    id: "p17-stage-1-cruelty",
    stageNumber: 1,
    topicKey: "cruelty",
    track: "matrimonial_criminal",
    titleEn: "Cruelty by Husband or Relatives — Elements, Parties & Attribution",
    titlePa: "ਪਤੀ ਜਾਂ ਰਿਸ਼ਤੇਦਾਰਾਂ ਵੱਲੋਂ ਜ਼ੁਲਮ — ਤੱਤ, ਧਿਰਾਂ ਅਤੇ ਦੋਸ਼ ਦਾ ਸਹੀ ਵਿਅਕਤੀ ਨਾਲ ਸੰਬੰਧ",
    titleHi: "पति या रिश्तेदारों द्वारा क्रूरता — तत्व, पक्षकार एवं आचरण का सही व्यक्ति से संबंध",
    newLawProvision: "BNS 2023 ss. 85–86 (research lead)",
    oldLawProvision: "IPC 1860 s. 498A",
    correspondenceCategory: "partial_correspondence",
    correspondenceNoteEn: "Research lead: the former IPC cruelty offence appears to be carried into BNS with the offence and its definition placed in separate sections. Confirm the exact split against the official BNS text before teaching or relying on it.",
    statutoryReviewStatus: 'research_lead_pending_legal_review',
    summaryEn: "Identify who is alleged to have done what, when and where. Separate the legal test for cruelty (wilful conduct likely to drive the woman to harm herself, or harassment connected with unlawful demands) from general marital discord, and attribute each alleged act to the specific named person rather than to the family as a whole.",
    summaryPa: "ਪਛਾਣੋ ਕਿ ਕਿਸ ਵਿਅਕਤੀ ਨੇ ਕੀ, ਕਦੋਂ ਅਤੇ ਕਿੱਥੇ ਕੀਤਾ ਦੱਸਿਆ ਗਿਆ ਹੈ। ਜ਼ੁਲਮ ਦੀ ਕਾਨੂੰਨੀ ਪਰਖ ਨੂੰ ਆਮ ਵਿਆਹੁਤਾ ਅਣਬਣ ਤੋਂ ਵੱਖ ਕਰੋ ਅਤੇ ਹਰ ਦੋਸ਼ ਨੂੰ ਪੂਰੇ ਪਰਿਵਾਰ ਦੀ ਥਾਂ ਸਹੀ ਨਾਮਜ਼ਦ ਵਿਅਕਤੀ ਨਾਲ ਜੋੜੋ।",
    summaryHi: "पहचानें कि किस व्यक्ति ने क्या, कब और कहाँ किया बताया गया है। क्रूरता की कानूनी कसौटी को सामान्य वैवाहिक अनबन से अलग करें और हर आरोप को पूरे परिवार के बजाय सही नामित व्यक्ति से जोड़ें।",
    practicalRecordEn: "Complaint to police / Women Cell (where locally verified), FIR, statements of complainant and witnesses, list of named persons with specific allegations, prior complaints.",
    practicalRecordPa: "ਪੁਲਿਸ / ਮਹਿਲਾ ਸੈੱਲ (ਜਿੱਥੇ ਸਥਾਨਕ ਤੌਰ ਤੇ ਤਸਦੀਕ ਹੋਵੇ) ਨੂੰ ਸ਼ਿਕਾਇਤ, ਐੱਫ.ਆਈ.ਆਰ., ਸ਼ਿਕਾਇਤਕਰਤਾ ਅਤੇ ਗਵਾਹਾਂ ਦੇ ਬਿਆਨ, ਖ਼ਾਸ ਦੋਸ਼ਾਂ ਸਮੇਤ ਨਾਮਜ਼ਦ ਵਿਅਕਤੀਆਂ ਦੀ ਸੂਚੀ ਅਤੇ ਪਹਿਲੀਆਂ ਸ਼ਿਕਾਇਤਾਂ।",
    practicalRecordHi: "पुलिस / महिला सेल (जहाँ स्थानीय रूप से सत्यापित हो) को शिकायत, एफआईआर, शिकायतकर्ता एवं गवाहों के बयान, विशिष्ट आरोपों सहित नामित व्यक्तियों की सूची एवं पूर्व शिकायतें।",
    checklistEn: [
      "Map each allegation to the person alleged to have committed it.",
      "Separate specific incidents (date, place, words or acts) from general or omnibus statements.",
      "Check whether Women Cell / mediation steps preceded the FIR, and record dates neutrally.",
      "Treat every party with respect; do not presume allegations against relatives or disbelieve the complainant.",
    ],
    checklistPa: [
      "ਹਰ ਦੋਸ਼ ਨੂੰ ਉਸ ਵਿਅਕਤੀ ਨਾਲ ਜੋੜੋ ਜਿਸ ਉੱਤੇ ਉਹ ਲਾਇਆ ਗਿਆ ਹੈ।",
      "ਖ਼ਾਸ ਘਟਨਾਵਾਂ (ਮਿਤੀ, ਥਾਂ, ਸ਼ਬਦ ਜਾਂ ਹਰਕਤਾਂ) ਨੂੰ ਆਮ ਜਾਂ ਸਮੂਹਿਕ ਬਿਆਨਾਂ ਤੋਂ ਵੱਖ ਕਰੋ।",
      "ਜਾਂਚੋ ਕਿ ਐੱਫ.ਆਈ.ਆਰ. ਤੋਂ ਪਹਿਲਾਂ ਮਹਿਲਾ ਸੈੱਲ / ਸਾਲਸੀ ਦੇ ਕਦਮ ਹੋਏ ਸਨ ਅਤੇ ਮਿਤੀਆਂ ਨਿਰਪੱਖ ਤੌਰ ਤੇ ਦਰਜ ਕਰੋ।",
      "ਹਰ ਧਿਰ ਨਾਲ ਸਤਿਕਾਰ ਨਾਲ ਪੇਸ਼ ਆਓ; ਰਿਸ਼ਤੇਦਾਰਾਂ ਵਿਰੁੱਧ ਦੋਸ਼ ਪਹਿਲਾਂ ਤੋਂ ਸੱਚ ਨਾ ਮੰਨੋ ਅਤੇ ਸ਼ਿਕਾਇਤਕਰਤਾ ਉੱਤੇ ਅਵਿਸ਼ਵਾਸ ਨਾ ਕਰੋ।",
    ],
    checklistHi: [
      "हर आरोप को उस व्यक्ति से जोड़ें जिस पर वह लगाया गया है।",
      "विशिष्ट घटनाओं (तिथि, स्थान, शब्द या कार्य) को सामान्य या सामूहिक कथनों से अलग करें।",
      "जांचें कि एफआईआर से पहले महिला सेल / मध्यस्थता के कदम हुए थे और तिथियां निष्पक्ष रूप से दर्ज करें।",
      "हर पक्ष का सम्मान करें; रिश्तेदारों के विरुद्ध आरोपों को पहले से सत्य न मानें और शिकायतकर्ता पर अविश्वास न करें।",
    ],
    proofQuestionsEn: [
      "Which named person is alleged to have made each demand or committed each act?",
      "Are the incidents dated and located, or only described generally?",
      "What contemporaneous material (complaints, messages, medical records) supports or contradicts each allegation?",
    ],
    syntheticFileExcerpt: {
      recordId: "SYNTH-P17-2026-041",
      syntheticMarker: "FICTIONAL TRAINING RECORD · SYNTH-P17-2026-041 (EDUCATIONAL ONLY)",
      policeStation: 'PS Sunam City / Sunam Court Complex, District Sangrur (Synthetic Training Record)',
      courtForum: 'SDJM Sunam / Family Court & Sessions Judge Sangrur / Punjab & Haryana High Court',
      documentTitleEn: "Synthetic Matrimonial & Protective Remedies File Note — Stage 01",
      documentTitlePa: "ਕਾਲਪਨਿਕ ਵਿਆਹੁਤਾ ਅਤੇ ਸੁਰੱਖਿਆ ਉਪਾਅ ਫ਼ਾਈਲ ਨੋਟ — ਪੜਾਅ 01",
      documentTitleHi: "काल्पनिक वैवाहिक एवं संरक्षण उपचार फाइल नोट — चरण 01",
      excerptEn: "[FICTIONAL] Training complaint SYNTH-P17-2026-041: the complainant states that specific demands were made on two dated occasions; allegations against two relatives are described only in general terms. Learner task: attribute each allegation to the correct person and list evidentiary gaps. No finding is made about any party.",
      excerptPa: "[ਕਾਲਪਨਿਕ] ਸਿਖਲਾਈ ਰਿਕਾਰਡ SYNTH-P17-2026-041: ਪਤੀ ਜਾਂ ਰਿਸ਼ਤੇਦਾਰਾਂ ਵੱਲੋਂ ਜ਼ੁਲਮ — ਤੱਤ, ਧਿਰਾਂ ਅਤੇ ਦੋਸ਼ ਦਾ ਸਹੀ ਵਿਅਕਤੀ ਨਾਲ ਸੰਬੰਧ। ਅਸਲ ਧਿਰਾਂ ਜਾਂ ਮੁਕੱਦਮਿਆਂ ਨਾਲ ਕੋਈ ਸੰਬੰਧ ਨਹੀਂ।",
      excerptHi: "[काल्पनिक] प्रशिक्षण रिकॉर्ड SYNTH-P17-2026-041: पति या रिश्तेदारों द्वारा क्रूरता — तत्व, पक्षकार एवं आचरण का सही व्यक्ति से संबंध। वास्तविक पक्षों या मामलों से कोई संबंध नहीं।",
    },
    officialSourceLocator: {
      actTitle: "BNS 2023 ss. 85–86 (research lead)",
      sectionLocator: "BNS 2023 ss. 85–86 (research lead) ↔ IPC 1860 s. 498A",
      officialSourceUrl: "https://www.indiacode.nic.in/",
      officialDomain: 'indiacode.nic.in',
      fourPartStatus: 'pending_sole_owner_4_part_verification',
      note: 'Official URL is a locator only; it never verifies a claim. Sole-Owner 4-part verification is required before live legal reliance.',
    },
    editorialStage: 'draft',
    precedentTreatmentStatus: 'unverified',
    filingReady: false,
  },
  {
    id: "p17-stage-2-dowry-demands",
    stageNumber: 2,
    topicKey: "dowry_demands",
    track: "matrimonial_criminal",
    titleEn: "Dowry-Related Demands, Entrustment & Stridhan",
    titlePa: "ਦਾਜ ਸੰਬੰਧੀ ਮੰਗਾਂ, ਸੌਂਪਣਾ ਅਤੇ ਸਤ੍ਰੀਧਨ",
    titleHi: "दहेज संबंधी मांगें, सौंपना एवं स्त्रीधन",
    newLawProvision: "Dowry Prohibition Act 1961 ss. 3–4; BNS 2023 s. 316 (stridhan entrustment — research lead)",
    oldLawProvision: "Dowry Prohibition Act 1961 ss. 3–4; IPC 1860 s. 406 (stridhan — research lead)",
    correspondenceCategory: "partial_correspondence",
    correspondenceNoteEn: "The Dowry Prohibition Act, 1961 is a special statute outside the IPC/BNS renumbering. Stridhan-retention allegations are commonly examined as criminal breach of trust; the BNS section number is a research lead pending legal review.",
    statutoryReviewStatus: 'research_lead_pending_legal_review',
    summaryEn: "Identify the prerequisites: who demanded, what was demanded, from whom, and when; and for stridhan, what articles were entrusted, to whom, and whether a demand for return and refusal are recorded. Keep dowry demands distinct from customary gifts, which may raise separate fact questions.",
    summaryPa: "ਲੋੜੀਂਦੀਆਂ ਸ਼ਰਤਾਂ ਪਛਾਣੋ: ਕਿਸ ਨੇ ਮੰਗ ਕੀਤੀ, ਕੀ ਮੰਗਿਆ, ਕਿਸ ਤੋਂ ਅਤੇ ਕਦੋਂ; ਅਤੇ ਸਤ੍ਰੀਧਨ ਲਈ ਕਿਹੜੀਆਂ ਵਸਤਾਂ ਕਿਸ ਨੂੰ ਸੌਂਪੀਆਂ ਗਈਆਂ ਅਤੇ ਕੀ ਵਾਪਸੀ ਦੀ ਮੰਗ ਅਤੇ ਇਨਕਾਰ ਦਰਜ ਹੈ। ਦਾਜ ਦੀਆਂ ਮੰਗਾਂ ਨੂੰ ਰਿਵਾਜੀ ਤੋਹਫ਼ਿਆਂ ਤੋਂ ਵੱਖ ਰੱਖੋ।",
    summaryHi: "आवश्यक शर्तें पहचानें: किसने मांग की, क्या मांगा, किससे और कब; और स्त्रीधन के लिए कौन सी वस्तुएं किसे सौंपी गईं और क्या वापसी की मांग एवं इनकार दर्ज है। दहेज की मांगों को पारंपरिक उपहारों से अलग रखें।",
    practicalRecordEn: "List of dowry articles, bills/receipts, photographs, stridhan entrustment list, written or recorded demand for return, replies or refusals.",
    practicalRecordPa: "ਦਾਜ ਦੀਆਂ ਵਸਤਾਂ ਦੀ ਸੂਚੀ, ਬਿੱਲ/ਰਸੀਦਾਂ, ਫ਼ੋਟੋਆਂ, ਸਤ੍ਰੀਧਨ ਸੌਂਪਣ ਦੀ ਸੂਚੀ, ਵਾਪਸੀ ਦੀ ਲਿਖਤੀ ਜਾਂ ਦਰਜ ਮੰਗ, ਜਵਾਬ ਜਾਂ ਇਨਕਾਰ।",
    practicalRecordHi: "दहेज वस्तुओं की सूची, बिल/रसीदें, फोटो, स्त्रीधन सौंपने की सूची, वापसी की लिखित या दर्ज मांग, उत्तर या इनकार।",
    checklistEn: [
      "List each demanded item with the person who allegedly demanded it and the date.",
      "For stridhan, identify entrustment: which articles, to whom, and proof of entrustment.",
      "Check whether return was demanded and refused, and where that is recorded.",
    ],
    checklistPa: [
      "ਹਰ ਮੰਗੀ ਗਈ ਵਸਤੂ ਨੂੰ ਮੰਗ ਕਰਨ ਵਾਲੇ ਕਥਿਤ ਵਿਅਕਤੀ ਅਤੇ ਮਿਤੀ ਨਾਲ ਦਰਜ ਕਰੋ।",
      "ਸਤ੍ਰੀਧਨ ਲਈ ਸੌਂਪਣਾ ਪਛਾਣੋ: ਕਿਹੜੀਆਂ ਵਸਤਾਂ, ਕਿਸ ਨੂੰ, ਅਤੇ ਸੌਂਪਣ ਦਾ ਸਬੂਤ।",
      "ਜਾਂਚੋ ਕਿ ਵਾਪਸੀ ਦੀ ਮੰਗ ਕੀਤੀ ਗਈ ਅਤੇ ਇਨਕਾਰ ਹੋਇਆ, ਅਤੇ ਇਹ ਕਿੱਥੇ ਦਰਜ ਹੈ।",
    ],
    checklistHi: [
      "हर मांगी गई वस्तु को कथित मांग करने वाले व्यक्ति एवं तिथि के साथ दर्ज करें।",
      "स्त्रीधन के लिए सौंपना पहचानें: कौन सी वस्तुएं, किसे, एवं सौंपने का प्रमाण।",
      "जांचें कि वापसी की मांग की गई एवं इनकार हुआ, और यह कहां दर्ज है।",
    ],
    proofQuestionsEn: [
      "Is there a specific demand, by a specific person, at a specific time?",
      "Which articles were entrusted, and to whom?",
      "Is there evidence of demand for return and refusal?",
    ],
    syntheticFileExcerpt: {
      recordId: "SYNTH-P17-2026-041",
      syntheticMarker: "FICTIONAL TRAINING RECORD · SYNTH-P17-2026-041 (EDUCATIONAL ONLY)",
      policeStation: 'PS Sunam City / Sunam Court Complex, District Sangrur (Synthetic Training Record)',
      courtForum: 'SDJM Sunam / Family Court & Sessions Judge Sangrur / Punjab & Haryana High Court',
      documentTitleEn: "Synthetic Matrimonial & Protective Remedies File Note — Stage 02",
      documentTitlePa: "ਕਾਲਪਨਿਕ ਵਿਆਹੁਤਾ ਅਤੇ ਸੁਰੱਖਿਆ ਉਪਾਅ ਫ਼ਾਈਲ ਨੋਟ — ਪੜਾਅ 02",
      documentTitleHi: "काल्पनिक वैवाहिक एवं संरक्षण उपचार फाइल नोट — चरण 02",
      excerptEn: "[FICTIONAL] Training file SYNTH-P17-2026-041: an article list prepared at the marriage is annexed; a written request for return of listed articles is dated later. Learner task: identify entrustment, demand and refusal as separate facts.",
      excerptPa: "[ਕਾਲਪਨਿਕ] ਸਿਖਲਾਈ ਰਿਕਾਰਡ SYNTH-P17-2026-041: ਦਾਜ ਸੰਬੰਧੀ ਮੰਗਾਂ, ਸੌਂਪਣਾ ਅਤੇ ਸਤ੍ਰੀਧਨ। ਅਸਲ ਧਿਰਾਂ ਜਾਂ ਮੁਕੱਦਮਿਆਂ ਨਾਲ ਕੋਈ ਸੰਬੰਧ ਨਹੀਂ।",
      excerptHi: "[काल्पनिक] प्रशिक्षण रिकॉर्ड SYNTH-P17-2026-041: दहेज संबंधी मांगें, सौंपना एवं स्त्रीधन। वास्तविक पक्षों या मामलों से कोई संबंध नहीं।",
    },
    officialSourceLocator: {
      actTitle: "Dowry Prohibition Act 1961 ss. 3–4; BNS 2023 s. 316 (stridhan entrustment — research lead)",
      sectionLocator: "Dowry Prohibition Act 1961 ss. 3–4; BNS 2023 s. 316 (stridhan entrustment — research lead) ↔ Dowry Prohibition Act 1961 ss. 3–4; IPC 1860 s. 406 (stridhan — research lead)",
      officialSourceUrl: "https://www.indiacode.nic.in/",
      officialDomain: 'indiacode.nic.in',
      fourPartStatus: 'pending_sole_owner_4_part_verification',
      note: 'Official URL is a locator only; it never verifies a claim. Sole-Owner 4-part verification is required before live legal reliance.',
    },
    editorialStage: 'draft',
    precedentTreatmentStatus: 'unverified',
    filingReady: false,
  },
  {
    id: "p17-stage-3-dv-protection-relief",
    stageNumber: 3,
    topicKey: "domestic_violence_relief",
    track: "protective_relief",
    titleEn: "Domestic Violence — Protection Orders, Residence & Monetary Relief",
    titlePa: "ਘਰੇਲੂ ਹਿੰਸਾ — ਸੁਰੱਖਿਆ ਹੁਕਮ, ਰਿਹਾਇਸ਼ ਅਤੇ ਆਰਥਿਕ ਰਾਹਤ",
    titleHi: "घरेलू हिंसा — संरक्षण आदेश, निवास एवं आर्थिक राहत",
    newLawProvision: "PWDVA 2005 ss. 12, 18, 19, 20, 23 & 31 (reliefs; research lead for exact sub-sections)",
    oldLawProvision: "PWDVA 2005 (special statute; not renumbered by the 2023 criminal codes)",
    correspondenceCategory: "equivalent",
    correspondenceNoteEn: "The Protection of Women from Domestic Violence Act, 2005 provides reliefs before the Magistrate (application, protection orders, residence orders, monetary relief, interim/ex-parte orders) and treats breach of a protection order separately. It was not renumbered by BNS/BNSS; confirm each section against the official text.",
    statutoryReviewStatus: 'research_lead_pending_legal_review',
    summaryEn: "A nonfatal protective-relief application is a distinct track from a criminal prosecution. Separate each relief sought — protection order, residence order, monetary relief, custody or compensation — with its own supporting material, and keep alleged breach of a protection order as a separate question.",
    summaryPa: "ਗੈਰ-ਘਾਤਕ ਸੁਰੱਖਿਆ ਰਾਹਤ ਲਈ ਅਰਜ਼ੀ ਫ਼ੌਜਦਾਰੀ ਮੁਕੱਦਮੇ ਤੋਂ ਵੱਖਰਾ ਰਸਤਾ ਹੈ। ਹਰ ਮੰਗੀ ਰਾਹਤ — ਸੁਰੱਖਿਆ ਹੁਕਮ, ਰਿਹਾਇਸ਼ ਹੁਕਮ, ਆਰਥਿਕ ਰਾਹਤ, ਬੱਚਿਆਂ ਦੀ ਹਿਰਾਸਤ ਜਾਂ ਮੁਆਵਜ਼ਾ — ਨੂੰ ਉਸ ਦੀ ਆਪਣੀ ਸਹਾਇਕ ਸਮੱਗਰੀ ਨਾਲ ਵੱਖ ਕਰੋ ਅਤੇ ਸੁਰੱਖਿਆ ਹੁਕਮ ਦੀ ਕਥਿਤ ਉਲੰਘਣਾ ਨੂੰ ਵੱਖਰਾ ਸਵਾਲ ਰੱਖੋ।",
    summaryHi: "गैर-घातक संरक्षण राहत हेतु आवेदन आपराधिक अभियोजन से अलग मार्ग है। मांगी गई हर राहत — संरक्षण आदेश, निवास आदेश, आर्थिक राहत, बच्चों की अभिरक्षा या मुआवजा — को उसकी सहायक सामग्री के साथ अलग करें और संरक्षण आदेश के कथित उल्लंघन को अलग प्रश्न रखें।",
    practicalRecordEn: "Application for reliefs, domestic incident report (where prepared), proof of shared household, income and expense material, interim/ex-parte order, service record, alleged breach complaint.",
    practicalRecordPa: "ਰਾਹਤਾਂ ਲਈ ਅਰਜ਼ੀ, ਘਰੇਲੂ ਘਟਨਾ ਰਿਪੋਰਟ (ਜਿੱਥੇ ਤਿਆਰ ਹੋਵੇ), ਸਾਂਝੇ ਘਰ ਦਾ ਸਬੂਤ, ਆਮਦਨ ਅਤੇ ਖ਼ਰਚ ਦੀ ਸਮੱਗਰੀ, ਅੰਤਰਿਮ/ਇਕਪੱਖੀ ਹੁਕਮ, ਤਾਮੀਲ ਰਿਕਾਰਡ ਅਤੇ ਕਥਿਤ ਉਲੰਘਣਾ ਦੀ ਸ਼ਿਕਾਇਤ।",
    practicalRecordHi: "राहतों हेतु आवेदन, घरेलू घटना रिपोर्ट (जहां तैयार हो), साझा घर का प्रमाण, आय एवं व्यय सामग्री, अंतरिम/एकपक्षीय आदेश, तामील रिकॉर्ड एवं कथित उल्लंघन की शिकायत।",
    checklistEn: [
      "List each relief sought and the material supporting that specific relief.",
      "Identify the shared household and residence facts separately from protection facts.",
      "Check service of any interim order before assessing an alleged breach.",
      "Note independent legal aid and safety resources available to the applicant.",
    ],
    checklistPa: [
      "ਹਰ ਮੰਗੀ ਗਈ ਰਾਹਤ ਅਤੇ ਉਸ ਖ਼ਾਸ ਰਾਹਤ ਦੀ ਸਹਾਇਕ ਸਮੱਗਰੀ ਦੀ ਸੂਚੀ ਬਣਾਓ।",
      "ਸਾਂਝੇ ਘਰ ਅਤੇ ਰਿਹਾਇਸ਼ ਦੇ ਤੱਥਾਂ ਨੂੰ ਸੁਰੱਖਿਆ ਦੇ ਤੱਥਾਂ ਤੋਂ ਵੱਖ ਪਛਾਣੋ।",
      "ਕਥਿਤ ਉਲੰਘਣਾ ਦਾ ਮੁਲਾਂਕਣ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਕਿਸੇ ਵੀ ਅੰਤਰਿਮ ਹੁਕਮ ਦੀ ਤਾਮੀਲ ਜਾਂਚੋ।",
      "ਅਰਜ਼ੀਕਰਤਾ ਲਈ ਉਪਲਬਧ ਸੁਤੰਤਰ ਕਾਨੂੰਨੀ ਸਹਾਇਤਾ ਅਤੇ ਸੁਰੱਖਿਆ ਸਰੋਤਾਂ ਦਾ ਜ਼ਿਕਰ ਕਰੋ।",
    ],
    checklistHi: [
      "मांगी गई हर राहत एवं उस विशिष्ट राहत की सहायक सामग्री की सूची बनाएं।",
      "साझा घर एवं निवास के तथ्यों को संरक्षण के तथ्यों से अलग पहचानें।",
      "कथित उल्लंघन का आकलन करने से पहले किसी भी अंतरिम आदेश की तामील जांचें।",
      "आवेदक के लिए उपलब्ध स्वतंत्र विधिक सहायता एवं सुरक्षा संसाधनों का उल्लेख करें।",
    ],
    proofQuestionsEn: [
      "Which relief is sought, and what material supports it?",
      "Was any interim order served on the respondent?",
      "Is an alleged breach supported by dated material?",
    ],
    syntheticFileExcerpt: {
      recordId: "SYNTH-P17-DV-2026-012",
      syntheticMarker: "FICTIONAL TRAINING RECORD · SYNTH-P17-DV-2026-012 (EDUCATIONAL ONLY)",
      policeStation: 'PS Sunam City / Sunam Court Complex, District Sangrur (Synthetic Training Record)',
      courtForum: 'SDJM Sunam / Family Court & Sessions Judge Sangrur / Punjab & Haryana High Court',
      documentTitleEn: "Synthetic Matrimonial & Protective Remedies File Note — Stage 03",
      documentTitlePa: "ਕਾਲਪਨਿਕ ਵਿਆਹੁਤਾ ਅਤੇ ਸੁਰੱਖਿਆ ਉਪਾਅ ਫ਼ਾਈਲ ਨੋਟ — ਪੜਾਅ 03",
      documentTitleHi: "काल्पनिक वैवाहिक एवं संरक्षण उपचार फाइल नोट — चरण 03",
      excerptEn: "[FICTIONAL] Nonfatal protective-relief application SYNTH-P17-DV-2026-012 before the Magistrate at Sunam: the applicant seeks a protection order, a residence order and monthly monetary relief. No criminal case is alleged in this record. Learner task: match each relief to its supporting material.",
      excerptPa: "[ਕਾਲਪਨਿਕ] ਸਿਖਲਾਈ ਰਿਕਾਰਡ SYNTH-P17-DV-2026-012: ਘਰੇਲੂ ਹਿੰਸਾ — ਸੁਰੱਖਿਆ ਹੁਕਮ, ਰਿਹਾਇਸ਼ ਅਤੇ ਆਰਥਿਕ ਰਾਹਤ। ਅਸਲ ਧਿਰਾਂ ਜਾਂ ਮੁਕੱਦਮਿਆਂ ਨਾਲ ਕੋਈ ਸੰਬੰਧ ਨਹੀਂ।",
      excerptHi: "[काल्पनिक] प्रशिक्षण रिकॉर्ड SYNTH-P17-DV-2026-012: घरेलू हिंसा — संरक्षण आदेश, निवास एवं आर्थिक राहत। वास्तविक पक्षों या मामलों से कोई संबंध नहीं।",
    },
    officialSourceLocator: {
      actTitle: "PWDVA 2005 ss. 12, 18, 19, 20, 23 & 31 (reliefs; research lead for exact sub-sections)",
      sectionLocator: "PWDVA 2005 ss. 12, 18, 19, 20, 23 & 31 (reliefs; research lead for exact sub-sections) ↔ PWDVA 2005 (special statute; not renumbered by the 2023 criminal codes)",
      officialSourceUrl: "https://www.indiacode.nic.in/",
      officialDomain: 'indiacode.nic.in',
      fourPartStatus: 'pending_sole_owner_4_part_verification',
      note: 'Official URL is a locator only; it never verifies a claim. Sole-Owner 4-part verification is required before live legal reliance.',
    },
    editorialStage: 'draft',
    precedentTreatmentStatus: 'unverified',
    filingReady: false,
  },
  {
    id: "p17-stage-4-maintenance",
    stageNumber: 4,
    topicKey: "maintenance",
    track: "maintenance",
    titleEn: "Maintenance Proceedings & Overlapping Orders",
    titlePa: "ਗੁਜ਼ਾਰਾ ਭੱਤਾ ਕਾਰਵਾਈਆਂ ਅਤੇ ਆਪਸ ਵਿੱਚ ਓਵਰਲੈਪ ਹੁੰਦੇ ਹੁਕਮ",
    titleHi: "भरण-पोषण कार्यवाहियां एवं परस्पर ओवरलैप होते आदेश",
    newLawProvision: "BNSS 2023 s. 144 (research lead)",
    oldLawProvision: "CrPC 1973 s. 125",
    correspondenceCategory: "partial_correspondence",
    correspondenceNoteEn: "Research lead: the maintenance provision formerly in CrPC s. 125 is listed in the owner plan as BNSS s. 144. Confirm numbering and any changes against the official BNSS text.",
    statutoryReviewStatus: 'research_lead_pending_legal_review',
    summaryEn: "Maintenance may be claimed in more than one proceeding (for example under the maintenance provision, as domestic-violence monetary relief, or in family-court proceedings). Identify the forum, the income material of each party, interim maintenance, and how overlapping orders are adjusted so that amounts are not counted twice.",
    summaryPa: "ਗੁਜ਼ਾਰਾ ਭੱਤਾ ਇੱਕ ਤੋਂ ਵੱਧ ਕਾਰਵਾਈਆਂ ਵਿੱਚ ਮੰਗਿਆ ਜਾ ਸਕਦਾ ਹੈ (ਜਿਵੇਂ ਗੁਜ਼ਾਰਾ ਭੱਤਾ ਵਿਵਸਥਾ, ਘਰੇਲੂ ਹਿੰਸਾ ਆਰਥਿਕ ਰਾਹਤ, ਜਾਂ ਪਰਿਵਾਰਕ ਅਦਾਲਤ ਦੀ ਕਾਰਵਾਈ)। ਫ਼ੋਰਮ, ਹਰ ਧਿਰ ਦੀ ਆਮਦਨ ਸਮੱਗਰੀ, ਅੰਤਰਿਮ ਗੁਜ਼ਾਰਾ ਭੱਤਾ ਅਤੇ ਓਵਰਲੈਪ ਹੁੰਦੇ ਹੁਕਮਾਂ ਦਾ ਸਮਾਯੋਜਨ ਪਛਾਣੋ ਤਾਂ ਜੋ ਰਕਮ ਦੋ ਵਾਰ ਨਾ ਗਿਣੀ ਜਾਵੇ।",
    summaryHi: "भरण-पोषण एक से अधिक कार्यवाहियों में मांगा जा सकता है (जैसे भरण-पोषण प्रावधान, घरेलू हिंसा आर्थिक राहत, या परिवार न्यायालय कार्यवाही)। फोरम, हर पक्ष की आय सामग्री, अंतरिम भरण-पोषण और ओवरलैप होते आदेशों का समायोजन पहचानें ताकि राशि दो बार न गिनी जाए।",
    practicalRecordEn: "Maintenance petition, interim maintenance application, income affidavits, salary slips or income records, earlier orders granting maintenance or monetary relief.",
    practicalRecordPa: "ਗੁਜ਼ਾਰਾ ਭੱਤਾ ਪਟੀਸ਼ਨ, ਅੰਤਰਿਮ ਗੁਜ਼ਾਰਾ ਭੱਤਾ ਅਰਜ਼ੀ, ਆਮਦਨ ਹਲਫ਼ਨਾਮੇ, ਤਨਖ਼ਾਹ ਪਰਚੀਆਂ ਜਾਂ ਆਮਦਨ ਰਿਕਾਰਡ, ਪਹਿਲਾਂ ਦੇ ਗੁਜ਼ਾਰਾ ਭੱਤਾ ਜਾਂ ਆਰਥਿਕ ਰਾਹਤ ਦੇ ਹੁਕਮ।",
    practicalRecordHi: "भरण-पोषण याचिका, अंतरिम भरण-पोषण आवेदन, आय शपथपत्र, वेतन पर्चियां या आय रिकॉर्ड, पूर्व भरण-पोषण या आर्थिक राहत आदेश।",
    checklistEn: [
      "Identify every pending or decided proceeding in which maintenance or monetary relief was claimed.",
      "Collect income and liability material for both parties neutrally.",
      "Check whether an earlier order must be disclosed and adjusted against a later one.",
    ],
    checklistPa: [
      "ਹਰ ਲੰਬਿਤ ਜਾਂ ਫ਼ੈਸਲਾਸ਼ੁਦਾ ਕਾਰਵਾਈ ਪਛਾਣੋ ਜਿਸ ਵਿੱਚ ਗੁਜ਼ਾਰਾ ਭੱਤਾ ਜਾਂ ਆਰਥਿਕ ਰਾਹਤ ਮੰਗੀ ਗਈ ਸੀ।",
      "ਦੋਵਾਂ ਧਿਰਾਂ ਦੀ ਆਮਦਨ ਅਤੇ ਜ਼ਿੰਮੇਵਾਰੀਆਂ ਦੀ ਸਮੱਗਰੀ ਨਿਰਪੱਖ ਤੌਰ ਤੇ ਇਕੱਠੀ ਕਰੋ।",
      "ਜਾਂਚੋ ਕਿ ਕੀ ਪਹਿਲਾਂ ਦਾ ਹੁਕਮ ਜ਼ਾਹਰ ਕਰਨਾ ਅਤੇ ਬਾਅਦ ਦੇ ਹੁਕਮ ਨਾਲ ਸਮਾਯੋਜਿਤ ਕਰਨਾ ਜ਼ਰੂਰੀ ਹੈ।",
    ],
    checklistHi: [
      "हर लंबित या निर्णीत कार्यवाही पहचानें जिसमें भरण-पोषण या आर्थिक राहत मांगी गई थी।",
      "दोनों पक्षों की आय एवं दायित्वों की सामग्री निष्पक्ष रूप से एकत्र करें।",
      "जांचें कि क्या पूर्व आदेश प्रकट करना एवं बाद के आदेश से समायोजित करना आवश्यक है।",
    ],
    proofQuestionsEn: [
      "In which forum is maintenance claimed?",
      "What income material exists for each party?",
      "Are there overlapping orders, and how should they be adjusted?",
    ],
    syntheticFileExcerpt: {
      recordId: "SYNTH-P17-MNT-2026-019",
      syntheticMarker: "FICTIONAL TRAINING RECORD · SYNTH-P17-MNT-2026-019 (EDUCATIONAL ONLY)",
      policeStation: 'PS Sunam City / Sunam Court Complex, District Sangrur (Synthetic Training Record)',
      courtForum: 'SDJM Sunam / Family Court & Sessions Judge Sangrur / Punjab & Haryana High Court',
      documentTitleEn: "Synthetic Matrimonial & Protective Remedies File Note — Stage 04",
      documentTitlePa: "ਕਾਲਪਨਿਕ ਵਿਆਹੁਤਾ ਅਤੇ ਸੁਰੱਖਿਆ ਉਪਾਅ ਫ਼ਾਈਲ ਨੋਟ — ਪੜਾਅ 04",
      documentTitleHi: "काल्पनिक वैवाहिक एवं संरक्षण उपचार फाइल नोट — चरण 04",
      excerptEn: "[FICTIONAL] Maintenance study file SYNTH-P17-MNT-2026-019 at Sunam: a maintenance petition is pending while an earlier protective-relief order granted monthly monetary relief. Learner task: identify the overlap and the disclosure required.",
      excerptPa: "[ਕਾਲਪਨਿਕ] ਸਿਖਲਾਈ ਰਿਕਾਰਡ SYNTH-P17-MNT-2026-019: ਗੁਜ਼ਾਰਾ ਭੱਤਾ ਕਾਰਵਾਈਆਂ ਅਤੇ ਆਪਸ ਵਿੱਚ ਓਵਰਲੈਪ ਹੁੰਦੇ ਹੁਕਮ। ਅਸਲ ਧਿਰਾਂ ਜਾਂ ਮੁਕੱਦਮਿਆਂ ਨਾਲ ਕੋਈ ਸੰਬੰਧ ਨਹੀਂ।",
      excerptHi: "[काल्पनिक] प्रशिक्षण रिकॉर्ड SYNTH-P17-MNT-2026-019: भरण-पोषण कार्यवाहियां एवं परस्पर ओवरलैप होते आदेश। वास्तविक पक्षों या मामलों से कोई संबंध नहीं।",
    },
    officialSourceLocator: {
      actTitle: "BNSS 2023 s. 144 (research lead)",
      sectionLocator: "BNSS 2023 s. 144 (research lead) ↔ CrPC 1973 s. 125",
      officialSourceUrl: "https://www.indiacode.nic.in/",
      officialDomain: 'indiacode.nic.in',
      fourPartStatus: 'pending_sole_owner_4_part_verification',
      note: 'Official URL is a locator only; it never verifies a claim. Sole-Owner 4-part verification is required before live legal reliance.',
    },
    editorialStage: 'draft',
    precedentTreatmentStatus: 'unverified',
    filingReady: false,
  },
  {
    id: "p17-stage-5-mediation-settlement",
    stageNumber: 5,
    topicKey: "mediation_settlement",
    track: "family_proceedings",
    titleEn: "Mediation, Settlement & Its Limits",
    titlePa: "ਸਾਲਸੀ, ਸਮਝੌਤਾ ਅਤੇ ਇਸ ਦੀਆਂ ਹੱਦਾਂ",
    titleHi: "मध्यस्थता, समझौता एवं इसकी सीमाएं",
    newLawProvision: "Mediation / settlement in matrimonial disputes (forum-specific; pending legal review)",
    oldLawProvision: "Corresponding earlier practice (forum-specific; pending legal review)",
    correspondenceCategory: "partial_correspondence",
    correspondenceNoteEn: "Settlement routes differ by forum (Women Cell, mediation centre, court-referred mediation, family court). Compoundability and the effect of settlement on each proceeding must be verified for the specific offence and forum.",
    statutoryReviewStatus: 'research_lead_pending_legal_review',
    summaryEn: "Mediation can help parties reach a voluntary settlement, but it has limits: participation must be voluntary and safe, statements made in mediation are generally treated as confidential, and a settlement in one proceeding does not automatically end another. Check which offences are compoundable and how a settlement is placed before the court.",
    summaryPa: "ਸਾਲਸੀ ਧਿਰਾਂ ਨੂੰ ਸਵੈ-ਇੱਛਤ ਸਮਝੌਤੇ ਤੱਕ ਪਹੁੰਚਣ ਵਿੱਚ ਮਦਦ ਕਰ ਸਕਦੀ ਹੈ, ਪਰ ਇਸ ਦੀਆਂ ਹੱਦਾਂ ਹਨ: ਭਾਗੀਦਾਰੀ ਸਵੈ-ਇੱਛਤ ਅਤੇ ਸੁਰੱਖਿਅਤ ਹੋਣੀ ਚਾਹੀਦੀ ਹੈ, ਸਾਲਸੀ ਵਿੱਚ ਕੀਤੇ ਬਿਆਨ ਆਮ ਤੌਰ ਤੇ ਗੁਪਤ ਮੰਨੇ ਜਾਂਦੇ ਹਨ, ਅਤੇ ਇੱਕ ਕਾਰਵਾਈ ਦਾ ਸਮਝੌਤਾ ਦੂਜੀ ਨੂੰ ਆਪਣੇ ਆਪ ਖ਼ਤਮ ਨਹੀਂ ਕਰਦਾ।",
    summaryHi: "मध्यस्थता पक्षों को स्वैच्छिक समझौते तक पहुंचने में मदद कर सकती है, पर इसकी सीमाएं हैं: भागीदारी स्वैच्छिक एवं सुरक्षित होनी चाहिए, मध्यस्थता में दिए कथन सामान्यतः गोपनीय माने जाते हैं, और एक कार्यवाही का समझौता दूसरी को स्वतः समाप्त नहीं करता।",
    practicalRecordEn: "Women Cell proceedings record, mediation referral order, settlement terms sheet, statements of parties recorded before court, applications to give effect to settlement.",
    practicalRecordPa: "ਮਹਿਲਾ ਸੈੱਲ ਕਾਰਵਾਈ ਰਿਕਾਰਡ, ਸਾਲਸੀ ਰੈਫ਼ਰਲ ਹੁਕਮ, ਸਮਝੌਤਾ ਸ਼ਰਤਾਂ ਦੀ ਸ਼ੀਟ, ਅਦਾਲਤ ਅੱਗੇ ਦਰਜ ਧਿਰਾਂ ਦੇ ਬਿਆਨ, ਸਮਝੌਤੇ ਨੂੰ ਲਾਗੂ ਕਰਨ ਲਈ ਅਰਜ਼ੀਆਂ।",
    practicalRecordHi: "महिला सेल कार्यवाही रिकॉर्ड, मध्यस्थता रेफरल आदेश, समझौता शर्तों की शीट, न्यायालय के समक्ष दर्ज पक्षों के बयान, समझौता लागू कराने हेतु आवेदन।",
    checklistEn: [
      "Confirm participation in mediation was voluntary and safety concerns were considered.",
      "List every pending proceeding and whether the settlement covers each one.",
      "Verify compoundability of each alleged offence before advising on settlement.",
    ],
    checklistPa: [
      "ਪੁਸ਼ਟੀ ਕਰੋ ਕਿ ਸਾਲਸੀ ਵਿੱਚ ਭਾਗੀਦਾਰੀ ਸਵੈ-ਇੱਛਤ ਸੀ ਅਤੇ ਸੁਰੱਖਿਆ ਚਿੰਤਾਵਾਂ ਉੱਤੇ ਵਿਚਾਰ ਕੀਤਾ ਗਿਆ।",
      "ਹਰ ਲੰਬਿਤ ਕਾਰਵਾਈ ਦੀ ਸੂਚੀ ਬਣਾਓ ਅਤੇ ਦੇਖੋ ਕਿ ਸਮਝੌਤਾ ਹਰ ਇੱਕ ਨੂੰ ਕਵਰ ਕਰਦਾ ਹੈ ਜਾਂ ਨਹੀਂ।",
      "ਸਮਝੌਤੇ ਬਾਰੇ ਸਲਾਹ ਦੇਣ ਤੋਂ ਪਹਿਲਾਂ ਹਰ ਕਥਿਤ ਅਪਰਾਧ ਦੀ ਰਾਜ਼ੀਨਾਮਾਯੋਗਤਾ ਤਸਦੀਕ ਕਰੋ।",
    ],
    checklistHi: [
      "पुष्टि करें कि मध्यस्थता में भागीदारी स्वैच्छिक थी एवं सुरक्षा चिंताओं पर विचार हुआ।",
      "हर लंबित कार्यवाही की सूची बनाएं एवं देखें कि समझौता हर एक को कवर करता है या नहीं।",
      "समझौते पर सलाह देने से पहले हर कथित अपराध की शमनीयता सत्यापित करें।",
    ],
    proofQuestionsEn: [
      "Was the settlement voluntary?",
      "Which proceedings does it expressly cover?",
      "Which forum must record or act on the settlement?",
    ],
    syntheticFileExcerpt: {
      recordId: "SYNTH-P17-2026-041",
      syntheticMarker: "FICTIONAL TRAINING RECORD · SYNTH-P17-2026-041 (EDUCATIONAL ONLY)",
      policeStation: 'PS Sunam City / Sunam Court Complex, District Sangrur (Synthetic Training Record)',
      courtForum: 'SDJM Sunam / Family Court & Sessions Judge Sangrur / Punjab & Haryana High Court',
      documentTitleEn: "Synthetic Matrimonial & Protective Remedies File Note — Stage 05",
      documentTitlePa: "ਕਾਲਪਨਿਕ ਵਿਆਹੁਤਾ ਅਤੇ ਸੁਰੱਖਿਆ ਉਪਾਅ ਫ਼ਾਈਲ ਨੋਟ — ਪੜਾਅ 05",
      documentTitleHi: "काल्पनिक वैवाहिक एवं संरक्षण उपचार फाइल नोट — चरण 05",
      excerptEn: "[FICTIONAL] Training file SYNTH-P17-2026-041: the parties attended a mediation session and signed draft terms covering return of articles; the draft does not mention the pending maintenance petition. Learner task: identify what the settlement covers and what remains open.",
      excerptPa: "[ਕਾਲਪਨਿਕ] ਸਿਖਲਾਈ ਰਿਕਾਰਡ SYNTH-P17-2026-041: ਸਾਲਸੀ, ਸਮਝੌਤਾ ਅਤੇ ਇਸ ਦੀਆਂ ਹੱਦਾਂ। ਅਸਲ ਧਿਰਾਂ ਜਾਂ ਮੁਕੱਦਮਿਆਂ ਨਾਲ ਕੋਈ ਸੰਬੰਧ ਨਹੀਂ।",
      excerptHi: "[काल्पनिक] प्रशिक्षण रिकॉर्ड SYNTH-P17-2026-041: मध्यस्थता, समझौता एवं इसकी सीमाएं। वास्तविक पक्षों या मामलों से कोई संबंध नहीं।",
    },
    officialSourceLocator: {
      actTitle: "Mediation / settlement in matrimonial disputes (forum-specific; pending legal review)",
      sectionLocator: "Mediation / settlement in matrimonial disputes (forum-specific; pending legal review) ↔ Corresponding earlier practice (forum-specific; pending legal review)",
      officialSourceUrl: "https://www.indiacode.nic.in/",
      officialDomain: 'indiacode.nic.in',
      fourPartStatus: 'pending_sole_owner_4_part_verification',
      note: 'Official URL is a locator only; it never verifies a claim. Sole-Owner 4-part verification is required before live legal reliance.',
    },
    editorialStage: 'draft',
    precedentTreatmentStatus: 'unverified',
    filingReady: false,
  },
  {
    id: "p17-stage-6-anticipatory-bail-quashing",
    stageNumber: 6,
    topicKey: "anticipatory_bail_quashing",
    track: "matrimonial_criminal",
    titleEn: "Arrest Safeguards, Anticipatory Bail & Quashing Considerations",
    titlePa: "ਗ੍ਰਿਫ਼ਤਾਰੀ ਸੁਰੱਖਿਆ ਉਪਾਅ, ਅਗਾਊਂ ਜ਼ਮਾਨਤ ਅਤੇ ਰੱਦ ਕਰਨ ਦੇ ਵਿਚਾਰ",
    titleHi: "गिरफ्तारी सुरक्षा उपाय, अग्रिम जमानत एवं निरस्तीकरण पर विचार",
    newLawProvision: "BNSS 2023 ss. 35, 482 & 528",
    oldLawProvision: "CrPC 1973 ss. 41A, 438 & 482",
    correspondenceCategory: "partial_correspondence",
    correspondenceNoteEn: "Anticipatory bail (BNSS s. 482 / CrPC s. 438) and inherent-power quashing (BNSS s. 528 / CrPC s. 482) follow the Phase 12 crosswalk and existing academy mappings. Arrest-safeguard notices are covered in Phase 12.",
    statutoryReviewStatus: 'research_lead_pending_legal_review',
    summaryEn: "Consider arrest safeguards and notice of appearance, anticipatory bail before the Sessions Court or High Court, and quashing before the High Court. For quashing, keep the face-value reading of the FIR, attribution to each named person, and any voluntary settlement as separate considerations. Outcomes depend on facts and current law; nothing here predicts a result.",
    summaryPa: "ਗ੍ਰਿਫ਼ਤਾਰੀ ਸੁਰੱਖਿਆ ਉਪਾਅ ਅਤੇ ਹਾਜ਼ਰੀ ਨੋਟਿਸ, ਸੈਸ਼ਨ ਅਦਾਲਤ ਜਾਂ ਹਾਈ ਕੋਰਟ ਅੱਗੇ ਅਗਾਊਂ ਜ਼ਮਾਨਤ, ਅਤੇ ਹਾਈ ਕੋਰਟ ਅੱਗੇ ਰੱਦ ਕਰਨ ਬਾਰੇ ਵਿਚਾਰ ਕਰੋ। ਰੱਦ ਕਰਨ ਲਈ ਐੱਫ.ਆਈ.ਆਰ. ਦੀ ਫ਼ੇਸ-ਵੈਲਿਊ ਪੜ੍ਹਤ, ਹਰ ਨਾਮਜ਼ਦ ਵਿਅਕਤੀ ਨਾਲ ਦੋਸ਼ ਦਾ ਸੰਬੰਧ ਅਤੇ ਕਿਸੇ ਸਵੈ-ਇੱਛਤ ਸਮਝੌਤੇ ਨੂੰ ਵੱਖਰੇ ਵਿਚਾਰ ਰੱਖੋ।",
    summaryHi: "गिरफ्तारी सुरक्षा उपाय एवं उपस्थिति नोटिस, सत्र न्यायालय या उच्च न्यायालय के समक्ष अग्रिम जमानत, और उच्च न्यायालय के समक्ष निरस्तीकरण पर विचार करें। निरस्तीकरण हेतु एफआईआर का फेस-वैल्यू पठन, हर नामित व्यक्ति से आरोप का संबंध और किसी स्वैच्छिक समझौते को अलग विचार रखें।",
    practicalRecordEn: "Notice of appearance, anticipatory bail application, status report, settlement documents (if any), quashing petition before the Punjab & Haryana High Court.",
    practicalRecordPa: "ਹਾਜ਼ਰੀ ਨੋਟਿਸ, ਅਗਾਊਂ ਜ਼ਮਾਨਤ ਅਰਜ਼ੀ, ਸਥਿਤੀ ਰਿਪੋਰਟ, ਸਮਝੌਤਾ ਦਸਤਾਵੇਜ਼ (ਜੇ ਹੋਣ), ਅਤੇ ਪੰਜਾਬ ਅਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ ਅੱਗੇ ਰੱਦ ਕਰਨ ਦੀ ਪਟੀਸ਼ਨ।",
    practicalRecordHi: "उपस्थिति नोटिस, अग्रिम जमानत आवेदन, स्थिति रिपोर्ट, समझौता दस्तावेज (यदि हों), एवं पंजाब एवं हरियाणा उच्च न्यायालय के समक्ष निरस्तीकरण याचिका।",
    checklistEn: [
      "Check whether notices of appearance were issued and complied with.",
      "For each applicant, list the specific allegations attributed to that person.",
      "Keep anticipatory bail and quashing as separate remedies in separate forums.",
    ],
    checklistPa: [
      "ਜਾਂਚੋ ਕਿ ਹਾਜ਼ਰੀ ਨੋਟਿਸ ਜਾਰੀ ਹੋਏ ਅਤੇ ਉਨ੍ਹਾਂ ਦੀ ਪਾਲਣਾ ਹੋਈ।",
      "ਹਰ ਅਰਜ਼ੀਕਰਤਾ ਲਈ ਉਸ ਵਿਅਕਤੀ ਨਾਲ ਜੋੜੇ ਗਏ ਖ਼ਾਸ ਦੋਸ਼ਾਂ ਦੀ ਸੂਚੀ ਬਣਾਓ।",
      "ਅਗਾਊਂ ਜ਼ਮਾਨਤ ਅਤੇ ਰੱਦ ਕਰਨ ਨੂੰ ਵੱਖਰੇ ਫ਼ੋਰਮਾਂ ਵਿੱਚ ਵੱਖਰੇ ਉਪਾਅ ਰੱਖੋ।",
    ],
    checklistHi: [
      "जांचें कि उपस्थिति नोटिस जारी हुए एवं उनका पालन हुआ।",
      "हर आवेदक के लिए उस व्यक्ति से जोड़े गए विशिष्ट आरोपों की सूची बनाएं।",
      "अग्रिम जमानत एवं निरस्तीकरण को अलग फोरमों में अलग उपचार रखें।",
    ],
    proofQuestionsEn: [
      "Which forum hears anticipatory bail, and which hears quashing?",
      "What is specifically alleged against each applicant?",
      "Is there a voluntary settlement, and how is it relevant?",
    ],
    syntheticFileExcerpt: {
      recordId: "SYNTH-P17-2026-041",
      syntheticMarker: "FICTIONAL TRAINING RECORD · SYNTH-P17-2026-041 (EDUCATIONAL ONLY)",
      policeStation: 'PS Sunam City / Sunam Court Complex, District Sangrur (Synthetic Training Record)',
      courtForum: 'SDJM Sunam / Family Court & Sessions Judge Sangrur / Punjab & Haryana High Court',
      documentTitleEn: "Synthetic Matrimonial & Protective Remedies File Note — Stage 06",
      documentTitlePa: "ਕਾਲਪਨਿਕ ਵਿਆਹੁਤਾ ਅਤੇ ਸੁਰੱਖਿਆ ਉਪਾਅ ਫ਼ਾਈਲ ਨੋਟ — ਪੜਾਅ 06",
      documentTitleHi: "काल्पनिक वैवाहिक एवं संरक्षण उपचार फाइल नोट — चरण 06",
      excerptEn: "[FICTIONAL] Training file SYNTH-P17-2026-041: two relatives named in general terms seek anticipatory bail before the Sessions Judge Sangrur. Learner task: list the allegations attributed to each applicant and the safeguards to check.",
      excerptPa: "[ਕਾਲਪਨਿਕ] ਸਿਖਲਾਈ ਰਿਕਾਰਡ SYNTH-P17-2026-041: ਗ੍ਰਿਫ਼ਤਾਰੀ ਸੁਰੱਖਿਆ ਉਪਾਅ, ਅਗਾਊਂ ਜ਼ਮਾਨਤ ਅਤੇ ਰੱਦ ਕਰਨ ਦੇ ਵਿਚਾਰ। ਅਸਲ ਧਿਰਾਂ ਜਾਂ ਮੁਕੱਦਮਿਆਂ ਨਾਲ ਕੋਈ ਸੰਬੰਧ ਨਹੀਂ।",
      excerptHi: "[काल्पनिक] प्रशिक्षण रिकॉर्ड SYNTH-P17-2026-041: गिरफ्तारी सुरक्षा उपाय, अग्रिम जमानत एवं निरस्तीकरण पर विचार। वास्तविक पक्षों या मामलों से कोई संबंध नहीं।",
    },
    officialSourceLocator: {
      actTitle: "BNSS 2023 ss. 35, 482 & 528",
      sectionLocator: "BNSS 2023 ss. 35, 482 & 528 ↔ CrPC 1973 ss. 41A, 438 & 482",
      officialSourceUrl: "https://www.indiacode.nic.in/",
      officialDomain: 'indiacode.nic.in',
      fourPartStatus: 'pending_sole_owner_4_part_verification',
      note: 'Official URL is a locator only; it never verifies a claim. Sole-Owner 4-part verification is required before live legal reliance.',
    },
    editorialStage: 'draft',
    precedentTreatmentStatus: 'unverified',
    filingReady: false,
  },
  {
    id: "p17-stage-7-evidence",
    stageNumber: 7,
    topicKey: "evidence",
    track: "matrimonial_criminal",
    titleEn: "Evidence in Matrimonial Cases — Proof Questions, Presumptions & Attribution",
    titlePa: "ਵਿਆਹੁਤਾ ਮਾਮਲਿਆਂ ਵਿੱਚ ਸਬੂਤ — ਸਬੂਤ ਦੇ ਸਵਾਲ, ਧਾਰਨਾਵਾਂ ਅਤੇ ਦੋਸ਼ ਦਾ ਸੰਬੰਧ",
    titleHi: "वैवाहिक मामलों में साक्ष्य — प्रमाण के प्रश्न, उपधारणाएं एवं आरोप का संबंध",
    newLawProvision: "BSA 2023 ss. 117–118 (presumptions — research lead)",
    oldLawProvision: "Indian Evidence Act 1872 ss. 113A & 113B (research lead)",
    correspondenceCategory: "partial_correspondence",
    correspondenceNoteEn: "Research lead from the owner plan: BSA ss. 117–118 and the earlier Evidence Act presumptions. Which BSA section corresponds to which earlier presumption, and their exact conditions, must be confirmed by legal review.",
    statutoryReviewStatus: 'research_lead_pending_legal_review',
    summaryEn: "Treat each element as a separate proof question. For a death inquiry, keep the date of marriage, date of death, alleged harassment and any connection with dowry as separate questions, and identify the source for interpreting timing requirements. Attribute conduct to the correct person and record evidentiary gaps neutrally.",
    summaryPa: "ਹਰ ਤੱਤ ਨੂੰ ਸਬੂਤ ਦਾ ਵੱਖਰਾ ਸਵਾਲ ਮੰਨੋ। ਮੌਤ ਦੀ ਜਾਂਚ ਲਈ ਵਿਆਹ ਦੀ ਮਿਤੀ, ਮੌਤ ਦੀ ਮਿਤੀ, ਕਥਿਤ ਤੰਗ-ਪ੍ਰੇਸ਼ਾਨੀ ਅਤੇ ਦਾਜ ਨਾਲ ਕਿਸੇ ਸੰਬੰਧ ਨੂੰ ਵੱਖਰੇ ਸਵਾਲ ਰੱਖੋ, ਅਤੇ ਸਮੇਂ ਦੀਆਂ ਸ਼ਰਤਾਂ ਦੀ ਵਿਆਖਿਆ ਲਈ ਸਰੋਤ ਪਛਾਣੋ। ਹਰਕਤ ਨੂੰ ਸਹੀ ਵਿਅਕਤੀ ਨਾਲ ਜੋੜੋ ਅਤੇ ਸਬੂਤ ਦੀਆਂ ਕਮੀਆਂ ਨਿਰਪੱਖ ਤੌਰ ਤੇ ਦਰਜ ਕਰੋ।",
    summaryHi: "हर तत्व को प्रमाण का अलग प्रश्न मानें। मृत्यु जांच हेतु विवाह की तिथि, मृत्यु की तिथि, कथित उत्पीड़न एवं दहेज से किसी संबंध को अलग प्रश्न रखें, और समय संबंधी शर्तों की व्याख्या हेतु स्रोत पहचानें। आचरण को सही व्यक्ति से जोड़ें एवं साक्ष्य की कमियां निष्पक्ष रूप से दर्ज करें।",
    practicalRecordEn: "Marriage certificate or proof, post-mortem and inquest record (death inquiry), prior complaints, electronic messages with certificate requirements, witness statements, presumption analysis note.",
    practicalRecordPa: "ਵਿਆਹ ਸਰਟੀਫਿਕੇਟ ਜਾਂ ਸਬੂਤ, ਪੋਸਟਮਾਰਟਮ ਅਤੇ ਇਨਕੁਐਸਟ ਰਿਕਾਰਡ (ਮੌਤ ਦੀ ਜਾਂਚ), ਪਹਿਲੀਆਂ ਸ਼ਿਕਾਇਤਾਂ, ਸਰਟੀਫਿਕੇਟ ਸ਼ਰਤਾਂ ਸਮੇਤ ਇਲੈਕਟ੍ਰਾਨਿਕ ਸੁਨੇਹੇ, ਗਵਾਹਾਂ ਦੇ ਬਿਆਨ ਅਤੇ ਧਾਰਨਾ ਵਿਸ਼ਲੇਸ਼ਣ ਨੋਟ।",
    practicalRecordHi: "विवाह प्रमाणपत्र या प्रमाण, पोस्टमार्टम एवं इंक्वेस्ट रिकॉर्ड (मृत्यु जांच), पूर्व शिकायतें, प्रमाणपत्र शर्तों सहित इलेक्ट्रॉनिक संदेश, गवाहों के बयान एवं उपधारणा विश्लेषण नोट।",
    checklistEn: [
      "List date of marriage, date of death (if any), and dates of alleged harassment separately.",
      "Identify the source relied on for interpreting any timing requirement; do not rely on memory.",
      "Attribute each piece of evidence to the person whose conduct it concerns.",
      "Record evidentiary gaps without drawing conclusions about guilt or falsity.",
    ],
    checklistPa: [
      "ਵਿਆਹ ਦੀ ਮਿਤੀ, ਮੌਤ ਦੀ ਮਿਤੀ (ਜੇ ਹੋਵੇ) ਅਤੇ ਕਥਿਤ ਤੰਗ-ਪ੍ਰੇਸ਼ਾਨੀ ਦੀਆਂ ਮਿਤੀਆਂ ਵੱਖ-ਵੱਖ ਦਰਜ ਕਰੋ।",
      "ਕਿਸੇ ਵੀ ਸਮਾਂ-ਸੰਬੰਧੀ ਸ਼ਰਤ ਦੀ ਵਿਆਖਿਆ ਲਈ ਭਰੋਸੇਯੋਗ ਸਰੋਤ ਪਛਾਣੋ; ਯਾਦ ਉੱਤੇ ਭਰੋਸਾ ਨਾ ਕਰੋ।",
      "ਹਰ ਸਬੂਤ ਨੂੰ ਉਸ ਵਿਅਕਤੀ ਨਾਲ ਜੋੜੋ ਜਿਸ ਦੀ ਹਰਕਤ ਨਾਲ ਉਹ ਸੰਬੰਧਿਤ ਹੈ।",
      "ਦੋਸ਼ ਜਾਂ ਝੂਠ ਬਾਰੇ ਸਿੱਟਾ ਕੱਢੇ ਬਿਨਾਂ ਸਬੂਤ ਦੀਆਂ ਕਮੀਆਂ ਦਰਜ ਕਰੋ।",
    ],
    checklistHi: [
      "विवाह की तिथि, मृत्यु की तिथि (यदि हो) एवं कथित उत्पीड़न की तिथियां अलग-अलग दर्ज करें।",
      "किसी भी समय-संबंधी शर्त की व्याख्या हेतु स्रोत पहचानें; स्मृति पर भरोसा न करें।",
      "हर साक्ष्य को उस व्यक्ति से जोड़ें जिसके आचरण से वह संबंधित है।",
      "दोष या असत्यता पर निष्कर्ष निकाले बिना साक्ष्य की कमियां दर्ज करें।",
    ],
    proofQuestionsEn: [
      "What is the date of marriage, and how is it proved?",
      "What is the date of death or of each alleged incident?",
      "Which evidence connects alleged harassment with a dowry demand, and to which person?",
    ],
    syntheticFileExcerpt: {
      recordId: "SYNTH-P17-2026-041",
      syntheticMarker: "FICTIONAL TRAINING RECORD · SYNTH-P17-2026-041 (EDUCATIONAL ONLY)",
      policeStation: 'PS Sunam City / Sunam Court Complex, District Sangrur (Synthetic Training Record)',
      courtForum: 'SDJM Sunam / Family Court & Sessions Judge Sangrur / Punjab & Haryana High Court',
      documentTitleEn: "Synthetic Matrimonial & Protective Remedies File Note — Stage 07",
      documentTitlePa: "ਕਾਲਪਨਿਕ ਵਿਆਹੁਤਾ ਅਤੇ ਸੁਰੱਖਿਆ ਉਪਾਅ ਫ਼ਾਈਲ ਨੋਟ — ਪੜਾਅ 07",
      documentTitleHi: "काल्पनिक वैवाहिक एवं संरक्षण उपचार फाइल नोट — चरण 07",
      excerptEn: "[FICTIONAL] Training file SYNTH-P17-2026-041: a timeline lists the marriage date, two dated complaints and later messages. Learner task: build a proof-question table and mark which entries are supported, disputed or missing.",
      excerptPa: "[ਕਾਲਪਨਿਕ] ਸਿਖਲਾਈ ਰਿਕਾਰਡ SYNTH-P17-2026-041: ਵਿਆਹੁਤਾ ਮਾਮਲਿਆਂ ਵਿੱਚ ਸਬੂਤ — ਸਬੂਤ ਦੇ ਸਵਾਲ, ਧਾਰਨਾਵਾਂ ਅਤੇ ਦੋਸ਼ ਦਾ ਸੰਬੰਧ। ਅਸਲ ਧਿਰਾਂ ਜਾਂ ਮੁਕੱਦਮਿਆਂ ਨਾਲ ਕੋਈ ਸੰਬੰਧ ਨਹੀਂ।",
      excerptHi: "[काल्पनिक] प्रशिक्षण रिकॉर्ड SYNTH-P17-2026-041: वैवाहिक मामलों में साक्ष्य — प्रमाण के प्रश्न, उपधारणाएं एवं आरोप का संबंध। वास्तविक पक्षों या मामलों से कोई संबंध नहीं।",
    },
    officialSourceLocator: {
      actTitle: "BSA 2023 ss. 117–118 (presumptions — research lead)",
      sectionLocator: "BSA 2023 ss. 117–118 (presumptions — research lead) ↔ Indian Evidence Act 1872 ss. 113A & 113B (research lead)",
      officialSourceUrl: "https://www.indiacode.nic.in/",
      officialDomain: 'indiacode.nic.in',
      fourPartStatus: 'pending_sole_owner_4_part_verification',
      note: 'Official URL is a locator only; it never verifies a claim. Sole-Owner 4-part verification is required before live legal reliance.',
    },
    editorialStage: 'draft',
    precedentTreatmentStatus: 'unverified',
    filingReady: false,
  },];

export const PHASE17_STATUTORY_CROSSWALK: readonly Phase17StatutoryCrosswalkRow[] = [
  {
    id: 'p17-cw-pwdva',
    topic: 'Domestic Violence Protection, Residence & Monetary Reliefs (Special Statute)',
    newLawProvision: 'PWDVA 2005 ss. 18, 19 & 20 (unchanged by the 2023 criminal codes)',
    oldLawProvision: 'PWDVA 2005 ss. 18, 19 & 20',
    correspondenceCategory: 'equivalent',
    statutoryReviewStatus: 'standard_reference_pending_legal_review',
    practicalDifferenceEn: 'The Protection of Women from Domestic Violence Act, 2005 continues as a special statute; the 2023 criminal codes did not renumber its relief provisions. Confirm section text before reliance.',
    practicalDifferencePa: 'ਘਰੇਲੂ ਹਿੰਸਾ ਤੋਂ ਔਰਤਾਂ ਦੀ ਸੁਰੱਖਿਆ ਐਕਟ, 2005 ਇੱਕ ਵਿਸ਼ੇਸ਼ ਕਾਨੂੰਨ ਵਜੋਂ ਜਾਰੀ ਹੈ; 2023 ਦੇ ਫ਼ੌਜਦਾਰੀ ਕਾਨੂੰਨਾਂ ਨੇ ਇਸ ਦੀਆਂ ਰਾਹਤ ਵਿਵਸਥਾਵਾਂ ਦੇ ਨੰਬਰ ਨਹੀਂ ਬਦਲੇ। ਭਰੋਸਾ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਧਾਰਾ ਦਾ ਪਾਠ ਤਸਦੀਕ ਕਰੋ।',
    practicalDifferenceHi: 'घरेलू हिंसा से महिलाओं का संरक्षण अधिनियम, 2005 एक विशेष कानून के रूप में जारी है; 2023 के आपराधिक कानूनों ने इसके राहत प्रावधानों के क्रमांक नहीं बदले। भरोसा करने से पहले धारा का पाठ सत्यापित करें।',
  },
  {
    id: 'p17-cw-quashing',
    topic: 'High Court Inherent Powers & Quashing',
    newLawProvision: 'BNSS 2023 s. 528',
    oldLawProvision: 'CrPC 1973 s. 482',
    correspondenceCategory: 'equivalent',
    statutoryReviewStatus: 'standard_reference_pending_legal_review',
    practicalDifferenceEn: 'Mapped as equivalent in existing academy material (practice hub, bulletin, court workflows); confirm wording against the official BNSS text.',
    practicalDifferencePa: 'ਅਕੈਡਮੀ ਦੀ ਮੌਜੂਦਾ ਸਮੱਗਰੀ ਵਿੱਚ ਸਮਾਨ ਵਜੋਂ ਦਰਜ; ਅਧਿਕਾਰਤ BNSS ਪਾਠ ਨਾਲ ਸ਼ਬਦਾਵਲੀ ਤਸਦੀਕ ਕਰੋ।',
    practicalDifferenceHi: 'अकादमी की मौजूदा सामग्री में समकक्ष के रूप में दर्ज; आधिकारिक BNSS पाठ से शब्दावली सत्यापित करें।',
  },
  {
    id: 'p17-cw-cruelty',
    topic: 'Cruelty by Husband or Relatives of Husband',
    newLawProvision: 'BNS 2023 ss. 85–86 (research lead)',
    oldLawProvision: 'IPC 1860 s. 498A',
    correspondenceCategory: 'partial_correspondence',
    statutoryReviewStatus: 'research_lead_pending_legal_review',
    practicalDifferenceEn: 'Research lead: the cruelty offence and its definition appear in separate BNS sections. Verify the split and any change in wording before teaching it as settled.',
    practicalDifferencePa: 'ਖੋਜ ਸੰਕੇਤ: ਜ਼ੁਲਮ ਦਾ ਅਪਰਾਧ ਅਤੇ ਇਸ ਦੀ ਪਰਿਭਾਸ਼ਾ BNS ਦੀਆਂ ਵੱਖ-ਵੱਖ ਧਾਰਾਵਾਂ ਵਿੱਚ ਦਿਖਾਈ ਦਿੰਦੇ ਹਨ। ਇਸ ਨੂੰ ਸਥਾਪਿਤ ਮੰਨ ਕੇ ਪੜ੍ਹਾਉਣ ਤੋਂ ਪਹਿਲਾਂ ਵੰਡ ਅਤੇ ਸ਼ਬਦਾਵਲੀ ਦੀ ਕੋਈ ਤਬਦੀਲੀ ਤਸਦੀਕ ਕਰੋ।',
    practicalDifferenceHi: 'शोध संकेत: क्रूरता का अपराध एवं उसकी परिभाषा BNS की अलग-अलग धाराओं में दिखते हैं। इसे स्थापित मानकर पढ़ाने से पहले विभाजन एवं शब्दावली में कोई बदलाव सत्यापित करें।',
  },
  {
    id: 'p17-cw-maintenance',
    topic: 'Maintenance of Wives, Children & Parents',
    newLawProvision: 'BNSS 2023 s. 144 (research lead)',
    oldLawProvision: 'CrPC 1973 s. 125',
    correspondenceCategory: 'partial_correspondence',
    statutoryReviewStatus: 'research_lead_pending_legal_review',
    practicalDifferenceEn: 'Research lead from the owner plan. Confirm the BNSS numbering and whether any procedural change affects interim maintenance or enforcement.',
    practicalDifferencePa: 'ਮਾਲਕ ਦੀ ਯੋਜਨਾ ਤੋਂ ਖੋਜ ਸੰਕੇਤ। BNSS ਨੰਬਰਿੰਗ ਅਤੇ ਇਹ ਤਸਦੀਕ ਕਰੋ ਕਿ ਕੋਈ ਪ੍ਰਕਿਰਿਆਤਮਕ ਤਬਦੀਲੀ ਅੰਤਰਿਮ ਗੁਜ਼ਾਰਾ ਭੱਤੇ ਜਾਂ ਲਾਗੂਕਰਨ ਨੂੰ ਪ੍ਰਭਾਵਿਤ ਕਰਦੀ ਹੈ।',
    practicalDifferenceHi: 'स्वामी की योजना से शोध संकेत। BNSS क्रमांकन एवं यह सत्यापित करें कि कोई प्रक्रियात्मक बदलाव अंतरिम भरण-पोषण या प्रवर्तन को प्रभावित करता है।',
  },
  {
    id: 'p17-cw-anticipatory',
    topic: 'Anticipatory Bail',
    newLawProvision: 'BNSS 2023 s. 482',
    oldLawProvision: 'CrPC 1973 s. 438',
    correspondenceCategory: 'partial_correspondence',
    statutoryReviewStatus: 'standard_reference_pending_legal_review',
    practicalDifferenceEn: 'Follows the Phase 12 crosswalk: concurrent Sessions Court and High Court jurisdiction retained, while several factors and conditions listed in CrPC s. 438 are not reproduced in the BNSS text.',
    practicalDifferencePa: 'ਪੜਾਅ 12 ਦੇ ਕ੍ਰਾਸਵਾਕ ਅਨੁਸਾਰ: ਸੈਸ਼ਨ ਅਦਾਲਤ ਅਤੇ ਹਾਈ ਕੋਰਟ ਦਾ ਸਾਂਝਾ ਅਧਿਕਾਰ ਬਰਕਰਾਰ ਹੈ, ਜਦਕਿ CrPC ਧਾਰਾ 438 ਵਿੱਚ ਦਰਜ ਕਈ ਕਾਰਕ ਅਤੇ ਸ਼ਰਤਾਂ BNSS ਪਾਠ ਵਿੱਚ ਦੁਹਰਾਈਆਂ ਨਹੀਂ ਗਈਆਂ।',
    practicalDifferenceHi: 'चरण 12 के क्रॉसवॉक के अनुसार: सत्र न्यायालय एवं उच्च न्यायालय का समवर्ती क्षेत्राधिकार बरकरार है, जबकि CrPC धारा 438 में दर्ज कई कारक एवं शर्तें BNSS पाठ में दोहराई नहीं गईं।',
  },
  {
    id: 'p17-cw-presumptions',
    topic: 'Presumptions Relevant to Matrimonial Evidence',
    newLawProvision: 'BSA 2023 ss. 117–118 (research lead)',
    oldLawProvision: 'Indian Evidence Act 1872 ss. 113A & 113B (research lead)',
    correspondenceCategory: 'partial_correspondence',
    statutoryReviewStatus: 'research_lead_pending_legal_review',
    practicalDifferenceEn: 'Research lead only. Which new section corresponds to which earlier presumption, and the conditions for each, require legal review; the interpretation of timing requirements needs a cited source.',
    practicalDifferencePa: 'ਸਿਰਫ਼ ਖੋਜ ਸੰਕੇਤ। ਕਿਹੜੀ ਨਵੀਂ ਧਾਰਾ ਕਿਹੜੀ ਪਹਿਲੀ ਧਾਰਨਾ ਨਾਲ ਮੇਲ ਖਾਂਦੀ ਹੈ ਅਤੇ ਹਰ ਇੱਕ ਦੀਆਂ ਸ਼ਰਤਾਂ ਲਈ ਕਾਨੂੰਨੀ ਸਮੀਖਿਆ ਲੋੜੀਂਦੀ ਹੈ; ਸਮੇਂ ਦੀਆਂ ਸ਼ਰਤਾਂ ਦੀ ਵਿਆਖਿਆ ਲਈ ਹਵਾਲਾ ਸਰੋਤ ਚਾਹੀਦਾ ਹੈ।',
    practicalDifferenceHi: 'केवल शोध संकेत। कौन सी नई धारा किस पूर्व उपधारणा से मेल खाती है एवं हर एक की शर्तों हेतु विधिक समीक्षा आवश्यक है; समय संबंधी शर्तों की व्याख्या हेतु उद्धृत स्रोत चाहिए।',
  },
  {
    id: 'p17-cw-dowry-death',
    topic: 'Dowry Death Offence & Related Death Inquiry (Study Context)',
    newLawProvision: 'BNS 2023 s. 80 (research lead)',
    oldLawProvision: 'IPC 1860 s. 304B (research lead)',
    correspondenceCategory: 'partial_correspondence',
    statutoryReviewStatus: 'research_lead_pending_legal_review',
    practicalDifferenceEn: 'Research lead from the owner plan, included for the death-inquiry proof questions (date of marriage, date of death, alleged harassment, dowry connection). Section mapping and ingredients require legal review.',
    practicalDifferencePa: 'ਮੌਤ ਦੀ ਜਾਂਚ ਦੇ ਸਬੂਤ ਸਵਾਲਾਂ (ਵਿਆਹ ਦੀ ਮਿਤੀ, ਮੌਤ ਦੀ ਮਿਤੀ, ਕਥਿਤ ਤੰਗ-ਪ੍ਰੇਸ਼ਾਨੀ, ਦਾਜ ਸੰਬੰਧ) ਲਈ ਮਾਲਕ ਦੀ ਯੋਜਨਾ ਤੋਂ ਖੋਜ ਸੰਕੇਤ। ਧਾਰਾ ਮੈਪਿੰਗ ਅਤੇ ਤੱਤਾਂ ਲਈ ਕਾਨੂੰਨੀ ਸਮੀਖਿਆ ਲੋੜੀਂਦੀ ਹੈ।',
    practicalDifferenceHi: 'मृत्यु जांच के प्रमाण प्रश्नों (विवाह तिथि, मृत्यु तिथि, कथित उत्पीड़न, दहेज संबंध) हेतु स्वामी की योजना से शोध संकेत। धारा मैपिंग एवं तत्वों हेतु विधिक समीक्षा आवश्यक है।',
  },
  {
    id: 'p17-cw-forensic',
    topic: 'Mandatory Forensic Investigation for Serious Offences (Investigation Context)',
    newLawProvision: 'BNSS 2023 s. 176(3) — forensic expert visit for offences punishable ≥ 7 years',
    oldLawProvision: 'No direct CrPC 1973 counterpart',
    correspondenceCategory: 'newly_introduced',
    statutoryReviewStatus: 'standard_reference_pending_legal_review',
    practicalDifferenceEn: 'Listed as newly introduced in the Phase 11 crosswalk. Relevant when investigating serious matrimonial-death allegations; whether it applies to a given offence depends on the prescribed punishment and needs legal review.',
    practicalDifferencePa: 'ਪੜਾਅ 11 ਦੇ ਕ੍ਰਾਸਵਾਕ ਵਿੱਚ ਨਵੀਂ ਸ਼ਾਮਲ ਵਜੋਂ ਦਰਜ। ਗੰਭੀਰ ਵਿਆਹੁਤਾ-ਮੌਤ ਦੋਸ਼ਾਂ ਦੀ ਜਾਂਚ ਵੇਲੇ ਸੰਬੰਧਿਤ; ਕਿਸੇ ਖ਼ਾਸ ਅਪਰਾਧ ਉੱਤੇ ਲਾਗੂ ਹੋਣਾ ਨਿਰਧਾਰਤ ਸਜ਼ਾ ਉੱਤੇ ਨਿਰਭਰ ਹੈ ਅਤੇ ਕਾਨੂੰਨੀ ਸਮੀਖਿਆ ਚਾਹੀਦੀ ਹੈ।',
    practicalDifferenceHi: 'चरण 11 के क्रॉसवॉक में नए जोड़े गए के रूप में दर्ज। गंभीर वैवाहिक-मृत्यु आरोपों की जांच में प्रासंगिक; किसी अपराध पर लागू होना निर्धारित सजा पर निर्भर है एवं विधिक समीक्षा चाहिए।',
  },
  {
    id: 'p17-cw-ipc-repealed',
    topic: 'Indian Penal Code, 1860 as Charging Code for Offences on or after 01.07.2024',
    newLawProvision: 'BNS 2023 (IPC repealed, subject to savings for earlier offences)',
    oldLawProvision: 'IPC 1860 (e.g. s. 498A, s. 304B, s. 406 as research leads)',
    correspondenceCategory: 'repealed',
    statutoryReviewStatus: 'research_lead_pending_legal_review',
    practicalDifferenceEn: 'For offences on or after 01.07.2024 the new codes apply; earlier offences continue under the repealed laws through transitional savings. Identify the date of the alleged offence before choosing the charging provision.',
    practicalDifferencePa: '01.07.2024 ਜਾਂ ਉਸ ਤੋਂ ਬਾਅਦ ਦੇ ਅਪਰਾਧਾਂ ਲਈ ਨਵੇਂ ਕਾਨੂੰਨ ਲਾਗੂ ਹਨ; ਪਹਿਲਾਂ ਦੇ ਅਪਰਾਧ ਸੰਕ੍ਰਮਣ ਬਚਾਅ ਰਾਹੀਂ ਰੱਦ ਕਾਨੂੰਨਾਂ ਅਧੀਨ ਜਾਰੀ ਰਹਿੰਦੇ ਹਨ। ਦੋਸ਼ ਲਾਉਣ ਵਾਲੀ ਵਿਵਸਥਾ ਚੁਣਨ ਤੋਂ ਪਹਿਲਾਂ ਕਥਿਤ ਅਪਰਾਧ ਦੀ ਮਿਤੀ ਪਛਾਣੋ।',
    practicalDifferenceHi: '01.07.2024 या उसके बाद के अपराधों हेतु नए कानून लागू हैं; पूर्व अपराध संक्रमणकालीन व्यावृत्ति के माध्यम से निरस्त कानूनों के तहत जारी रहते हैं। आरोप लगाने वाला प्रावधान चुनने से पहले कथित अपराध की तिथि पहचानें।',
  },
];

export const PHASE17_ASSESSMENT_QUESTIONS: readonly Phase17AssessmentQuestion[] = [
  {
    id: 'p17-q1-attribution',
    stageId: 'p17-stage-1-cruelty',
    promptEn: 'When a matrimonial complaint names several relatives, what should the learner do first?',
    promptPa: 'ਜਦੋਂ ਕੋਈ ਵਿਆਹੁਤਾ ਸ਼ਿਕਾਇਤ ਕਈ ਰਿਸ਼ਤੇਦਾਰਾਂ ਦਾ ਨਾਮ ਲੈਂਦੀ ਹੈ, ਤਾਂ ਸਿਖਿਆਰਥੀ ਨੂੰ ਪਹਿਲਾਂ ਕੀ ਕਰਨਾ ਚਾਹੀਦਾ ਹੈ?',
    promptHi: 'जब कोई वैवाहिक शिकायत कई रिश्तेदारों का नाम लेती है, तो शिक्षार्थी को पहले क्या करना चाहिए?',
    options: [
      { id: 'a', labelEn: 'Treat all named relatives as equally responsible', labelPa: 'ਸਾਰੇ ਨਾਮਜ਼ਦ ਰਿਸ਼ਤੇਦਾਰਾਂ ਨੂੰ ਬਰਾਬਰ ਜ਼ਿੰਮੇਵਾਰ ਮੰਨੋ', labelHi: 'सभी नामित रिश्तेदारों को समान रूप से जिम्मेदार मानें' },
      { id: 'b', labelEn: 'Attribute each alleged act or demand to the specific person and note evidentiary gaps', labelPa: 'ਹਰ ਕਥਿਤ ਹਰਕਤ ਜਾਂ ਮੰਗ ਨੂੰ ਖ਼ਾਸ ਵਿਅਕਤੀ ਨਾਲ ਜੋੜੋ ਅਤੇ ਸਬੂਤ ਦੀਆਂ ਕਮੀਆਂ ਦਰਜ ਕਰੋ', labelHi: 'हर कथित कार्य या मांग को विशिष्ट व्यक्ति से जोड़ें एवं साक्ष्य की कमियां दर्ज करें' },
      { id: 'c', labelEn: 'Assume the complaint is false because relatives are named', labelPa: 'ਰਿਸ਼ਤੇਦਾਰਾਂ ਦਾ ਨਾਮ ਹੋਣ ਕਰਕੇ ਸ਼ਿਕਾਇਤ ਨੂੰ ਝੂਠੀ ਮੰਨ ਲਓ', labelHi: 'रिश्तेदारों का नाम होने के कारण शिकायत को झूठी मान लें' },
      { id: 'd', labelEn: 'Ignore the complaint until mediation finishes', labelPa: 'ਸਾਲਸੀ ਖ਼ਤਮ ਹੋਣ ਤੱਕ ਸ਼ਿਕਾਇਤ ਨੂੰ ਅਣਡਿੱਠ ਕਰੋ', labelHi: 'मध्यस्थता समाप्त होने तक शिकायत की अनदेखी करें' },
    ],
    correctOptionId: 'b',
    rationaleEn: 'Conduct must be attributed to the correct person, and gaps recorded neutrally, without presuming guilt or falsity.',
    rationalePa: 'ਹਰਕਤ ਨੂੰ ਸਹੀ ਵਿਅਕਤੀ ਨਾਲ ਜੋੜਨਾ ਚਾਹੀਦਾ ਹੈ ਅਤੇ ਕਮੀਆਂ ਨਿਰਪੱਖ ਤੌਰ ਤੇ ਦਰਜ ਕਰਨੀਆਂ ਚਾਹੀਦੀਆਂ ਹਨ, ਦੋਸ਼ ਜਾਂ ਝੂਠ ਮੰਨੇ ਬਿਨਾਂ।',
    rationaleHi: 'आचरण को सही व्यक्ति से जोड़ना चाहिए एवं कमियां निष्पक्ष रूप से दर्ज करनी चाहिए, दोष या असत्यता माने बिना।',
    statutoryRef: 'BNS 2023 ss. 85–86 ↔ IPC 1860 s. 498A (research lead)',
  },
  {
    id: 'p17-q2-stridhan',
    stageId: 'p17-stage-2-dowry-demands',
    promptEn: 'For a stridhan-retention allegation, which set of facts should be identified separately?',
    promptPa: 'ਸਤ੍ਰੀਧਨ ਰੱਖ ਲੈਣ ਦੇ ਦੋਸ਼ ਲਈ ਕਿਹੜੇ ਤੱਥ ਵੱਖ-ਵੱਖ ਪਛਾਣੇ ਜਾਣੇ ਚਾਹੀਦੇ ਹਨ?',
    promptHi: 'स्त्रीधन रख लेने के आरोप हेतु कौन से तथ्य अलग-अलग पहचाने जाने चाहिए?',
    options: [
      { id: 'a', labelEn: 'Only the date of marriage', labelPa: 'ਸਿਰਫ਼ ਵਿਆਹ ਦੀ ਮਿਤੀ', labelHi: 'केवल विवाह की तिथि' },
      { id: 'b', labelEn: 'Only the names of wedding guests', labelPa: 'ਸਿਰਫ਼ ਵਿਆਹ ਦੇ ਮਹਿਮਾਨਾਂ ਦੇ ਨਾਮ', labelHi: 'केवल विवाह के मेहमानों के नाम' },
      { id: 'c', labelEn: 'Entrustment of articles, the person entrusted, and demand for return with refusal', labelPa: 'ਵਸਤਾਂ ਦਾ ਸੌਂਪਣਾ, ਜਿਸ ਨੂੰ ਸੌਂਪੀਆਂ ਗਈਆਂ, ਅਤੇ ਵਾਪਸੀ ਦੀ ਮੰਗ ਨਾਲ ਇਨਕਾਰ', labelHi: 'वस्तुओं का सौंपना, जिसे सौंपी गईं, एवं वापसी की मांग के साथ इनकार' },
      { id: 'd', labelEn: 'Only the police station jurisdiction', labelPa: 'ਸਿਰਫ਼ ਥਾਣੇ ਦਾ ਅਧਿਕਾਰ ਖੇਤਰ', labelHi: 'केवल थाने का अधिकार क्षेत्र' },
    ],
    correctOptionId: 'c',
    rationaleEn: 'Entrustment, demand and refusal are separate material facts to be checked against the record.',
    rationalePa: 'ਸੌਂਪਣਾ, ਮੰਗ ਅਤੇ ਇਨਕਾਰ ਵੱਖ-ਵੱਖ ਮਹੱਤਵਪੂਰਨ ਤੱਥ ਹਨ ਜਿਨ੍ਹਾਂ ਨੂੰ ਰਿਕਾਰਡ ਨਾਲ ਜਾਂਚਣਾ ਚਾਹੀਦਾ ਹੈ।',
    rationaleHi: 'सौंपना, मांग एवं इनकार अलग-अलग महत्वपूर्ण तथ्य हैं जिन्हें रिकॉर्ड से जांचना चाहिए।',
    statutoryRef: 'Dowry Prohibition Act 1961 ss. 3–4; BNS 2023 s. 316 / IPC 1860 s. 406 (research lead)',
  },
  {
    id: 'p17-q3-dv-relief',
    stageId: 'p17-stage-3-dv-protection-relief',
    promptEn: 'Which statement best describes a protection-order application under the domestic violence law?',
    promptPa: 'ਘਰੇਲੂ ਹਿੰਸਾ ਕਾਨੂੰਨ ਅਧੀਨ ਸੁਰੱਖਿਆ ਹੁਕਮ ਦੀ ਅਰਜ਼ੀ ਨੂੰ ਕਿਹੜਾ ਬਿਆਨ ਸਭ ਤੋਂ ਵਧੀਆ ਬਿਆਨ ਕਰਦਾ ਹੈ?',
    promptHi: 'घरेलू हिंसा कानून के तहत संरक्षण आदेश आवेदन का कौन सा कथन सबसे अच्छा वर्णन करता है?',
    options: [
      { id: 'a', labelEn: 'It is a protective-relief track distinct from criminal prosecution, with each relief matched to its own supporting material', labelPa: 'ਇਹ ਫ਼ੌਜਦਾਰੀ ਮੁਕੱਦਮੇ ਤੋਂ ਵੱਖਰਾ ਸੁਰੱਖਿਆ ਰਾਹਤ ਰਸਤਾ ਹੈ, ਜਿਸ ਵਿੱਚ ਹਰ ਰਾਹਤ ਆਪਣੀ ਸਹਾਇਕ ਸਮੱਗਰੀ ਨਾਲ ਜੋੜੀ ਜਾਂਦੀ ਹੈ', labelHi: 'यह आपराधिक अभियोजन से अलग संरक्षण राहत मार्ग है, जिसमें हर राहत अपनी सहायक सामग्री से जोड़ी जाती है' },
      { id: 'b', labelEn: 'It automatically convicts the respondent', labelPa: 'ਇਹ ਉੱਤਰਦਾਤਾ ਨੂੰ ਆਪਣੇ ਆਪ ਦੋਸ਼ੀ ਠਹਿਰਾਉਂਦੀ ਹੈ', labelHi: 'यह प्रत्यर्थी को स्वतः दोषी ठहराता है' },
      { id: 'c', labelEn: 'It can only be filed after a criminal conviction', labelPa: 'ਇਹ ਸਿਰਫ਼ ਫ਼ੌਜਦਾਰੀ ਸਜ਼ਾ ਤੋਂ ਬਾਅਦ ਹੀ ਦਾਇਰ ਹੋ ਸਕਦੀ ਹੈ', labelHi: 'यह केवल आपराधिक दोषसिद्धि के बाद ही दाखिल हो सकता है' },
      { id: 'd', labelEn: 'It replaces all maintenance proceedings', labelPa: 'ਇਹ ਸਾਰੀਆਂ ਗੁਜ਼ਾਰਾ ਭੱਤਾ ਕਾਰਵਾਈਆਂ ਦੀ ਥਾਂ ਲੈਂਦੀ ਹੈ', labelHi: 'यह सभी भरण-पोषण कार्यवाहियों का स्थान लेता है' },
    ],
    correctOptionId: 'a',
    rationaleEn: 'Protective reliefs are a separate track; protection, residence and monetary relief are analysed individually.',
    rationalePa: 'ਸੁਰੱਖਿਆ ਰਾਹਤਾਂ ਇੱਕ ਵੱਖਰਾ ਰਸਤਾ ਹਨ; ਸੁਰੱਖਿਆ, ਰਿਹਾਇਸ਼ ਅਤੇ ਆਰਥਿਕ ਰਾਹਤ ਦਾ ਵੱਖ-ਵੱਖ ਵਿਸ਼ਲੇਸ਼ਣ ਕੀਤਾ ਜਾਂਦਾ ਹੈ।',
    rationaleHi: 'संरक्षण राहतें अलग मार्ग हैं; संरक्षण, निवास एवं आर्थिक राहत का अलग-अलग विश्लेषण किया जाता है।',
    statutoryRef: 'PWDVA 2005 ss. 12, 18, 19, 20 & 31 (research lead for sub-sections)',
  },
  {
    id: 'p17-q4-overlap',
    stageId: 'p17-stage-4-maintenance',
    promptEn: 'If monetary relief was already granted in a protective-relief proceeding, what should be checked in a later maintenance petition?',
    promptPa: 'ਜੇ ਸੁਰੱਖਿਆ ਰਾਹਤ ਕਾਰਵਾਈ ਵਿੱਚ ਪਹਿਲਾਂ ਹੀ ਆਰਥਿਕ ਰਾਹਤ ਦਿੱਤੀ ਗਈ ਸੀ, ਤਾਂ ਬਾਅਦ ਦੀ ਗੁਜ਼ਾਰਾ ਭੱਤਾ ਪਟੀਸ਼ਨ ਵਿੱਚ ਕੀ ਜਾਂਚਣਾ ਚਾਹੀਦਾ ਹੈ?',
    promptHi: 'यदि संरक्षण राहत कार्यवाही में पहले ही आर्थिक राहत दी गई थी, तो बाद की भरण-पोषण याचिका में क्या जांचना चाहिए?',
    options: [
      { id: 'a', labelEn: 'Nothing, because the proceedings are unrelated', labelPa: 'ਕੁਝ ਨਹੀਂ, ਕਿਉਂਕਿ ਕਾਰਵਾਈਆਂ ਆਪਸ ਵਿੱਚ ਸੰਬੰਧਿਤ ਨਹੀਂ', labelHi: 'कुछ नहीं, क्योंकि कार्यवाहियां असंबंधित हैं' },
      { id: 'b', labelEn: 'Whether the earlier order can be kept undisclosed', labelPa: 'ਕੀ ਪਹਿਲਾਂ ਦਾ ਹੁਕਮ ਲੁਕਾਇਆ ਜਾ ਸਕਦਾ ਹੈ', labelHi: 'क्या पूर्व आदेश छिपाया जा सकता है' },
      { id: 'c', labelEn: 'Whether the maintenance petition is automatically barred', labelPa: 'ਕੀ ਗੁਜ਼ਾਰਾ ਭੱਤਾ ਪਟੀਸ਼ਨ ਆਪਣੇ ਆਪ ਰੋਕੀ ਜਾਂਦੀ ਹੈ', labelHi: 'क्या भरण-पोषण याचिका स्वतः वर्जित है' },
      { id: 'd', labelEn: 'Whether the earlier order is disclosed and how overlapping amounts are adjusted', labelPa: 'ਕੀ ਪਹਿਲਾਂ ਦਾ ਹੁਕਮ ਜ਼ਾਹਰ ਕੀਤਾ ਗਿਆ ਹੈ ਅਤੇ ਓਵਰਲੈਪ ਹੁੰਦੀਆਂ ਰਕਮਾਂ ਕਿਵੇਂ ਸਮਾਯੋਜਿਤ ਹੁੰਦੀਆਂ ਹਨ', labelHi: 'क्या पूर्व आदेश प्रकट किया गया है एवं ओवरलैप होती राशियां कैसे समायोजित होती हैं' },
    ],
    correctOptionId: 'd',
    rationaleEn: 'Overlapping maintenance and monetary-relief orders should be disclosed and adjusted; the precise rule requires legal review.',
    rationalePa: 'ਓਵਰਲੈਪ ਹੁੰਦੇ ਗੁਜ਼ਾਰਾ ਭੱਤਾ ਅਤੇ ਆਰਥਿਕ ਰਾਹਤ ਹੁਕਮ ਜ਼ਾਹਰ ਅਤੇ ਸਮਾਯੋਜਿਤ ਕੀਤੇ ਜਾਣੇ ਚਾਹੀਦੇ ਹਨ; ਸਹੀ ਨਿਯਮ ਲਈ ਕਾਨੂੰਨੀ ਸਮੀਖਿਆ ਲੋੜੀਂਦੀ ਹੈ।',
    rationaleHi: 'ओवरलैप होते भरण-पोषण एवं आर्थिक राहत आदेश प्रकट एवं समायोजित किए जाने चाहिए; सटीक नियम हेतु विधिक समीक्षा आवश्यक है।',
    statutoryRef: 'BNSS 2023 s. 144 ↔ CrPC 1973 s. 125; PWDVA 2005 s. 20 (research lead)',
  },
  {
    id: 'p17-q5-verification',
    stageId: 'p17-stage-7-evidence',
    promptEn: 'A statute page is found on an official government website. What does this establish for a Phase 17 study claim?',
    promptPa: 'ਇੱਕ ਅਧਿਕਾਰਤ ਸਰਕਾਰੀ ਵੈੱਬਸਾਈਟ ਉੱਤੇ ਕਾਨੂੰਨ ਦਾ ਪੰਨਾ ਮਿਲਦਾ ਹੈ। ਇਹ ਪੜਾਅ 17 ਦੇ ਅਧਿਐਨ ਦਾਅਵੇ ਲਈ ਕੀ ਸਥਾਪਿਤ ਕਰਦਾ ਹੈ?',
    promptHi: 'एक आधिकारिक सरकारी वेबसाइट पर कानून का पेज मिलता है। यह चरण 17 के अध्ययन दावे हेतु क्या स्थापित करता है?',
    options: [
      { id: 'a', labelEn: 'The claim is verified and may be marked good_law', labelPa: 'ਦਾਅਵਾ ਤਸਦੀਕਸ਼ੁਦਾ ਹੈ ਅਤੇ ਇਸ ਨੂੰ good_law ਚਿੰਨ੍ਹਿਤ ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ', labelHi: 'दावा सत्यापित है एवं इसे good_law चिह्नित किया जा सकता है' },
      { id: 'b', labelEn: 'Nothing more is needed if the URL is official', labelPa: 'ਜੇ URL ਅਧਿਕਾਰਤ ਹੈ ਤਾਂ ਹੋਰ ਕੁਝ ਲੋੜੀਂਦਾ ਨਹੀਂ', labelHi: 'यदि URL आधिकारिक है तो और कुछ आवश्यक नहीं' },
      { id: 'c', labelEn: 'The study brief becomes filing-ready', labelPa: 'ਅਧਿਐਨ ਸੰਖੇਪ ਦਾਇਰ ਕਰਨ ਲਈ ਤਿਆਰ ਹੋ ਜਾਂਦਾ ਹੈ', labelHi: 'अध्ययन सारांश दाखिल करने योग्य हो जाता है' },
      { id: 'd', labelEn: 'It is only a locator; all 4 verification parts are still required', labelPa: 'ਇਹ ਸਿਰਫ਼ ਇੱਕ ਲੋਕੇਟਰ ਹੈ; ਤਸਦੀਕ ਦੇ ਸਾਰੇ 4 ਹਿੱਸੇ ਅਜੇ ਵੀ ਲੋੜੀਂਦੇ ਹਨ', labelHi: 'यह केवल एक लोकेटर है; सत्यापन के सभी 4 भाग अभी भी आवश्यक हैं' },
    ],
    correctOptionId: 'd',
    rationaleEn: 'An official-domain URL alone never verifies a claim; document, identity, relevant paragraphs and subsequent treatment must all be checked.',
    rationalePa: 'ਸਿਰਫ਼ ਅਧਿਕਾਰਤ-ਡੋਮੇਨ URL ਕਦੇ ਵੀ ਦਾਅਵੇ ਦੀ ਤਸਦੀਕ ਨਹੀਂ ਕਰਦਾ; ਦਸਤਾਵੇਜ਼, ਪਛਾਣ, ਸੰਬੰਧਿਤ ਪੈਰੇ ਅਤੇ ਬਾਅਦ ਦਾ ਵਰਤਾਓ ਸਭ ਜਾਂਚੇ ਜਾਣੇ ਚਾਹੀਦੇ ਹਨ।',
    rationaleHi: 'केवल आधिकारिक-डोमेन URL कभी दावे को सत्यापित नहीं करता; दस्तावेज, पहचान, संबंधित पैराग्राफ एवं बाद का व्यवहार सभी जांचे जाने चाहिए।',
    statutoryRef: 'CLPAV4 legal-verification architecture (4-part verification)',
  },
];

export interface Phase17AssessmentFeedback {
  questionId: string;
  selectedOptionId: string | null;
  correctOptionId: string;
  isCorrect: boolean;
  statutoryRef: string;
  rationaleEn: string;
  rationalePa: string;
  rationaleHi: string;
}

export interface Phase17AssessmentResult {
  score: number;
  total: number;
  percentage: number;
  masteryBand: 'proficient' | 'developing' | 'needs_review';
  feedback: Phase17AssessmentFeedback[];
  filingReady: false;
  requiresAdvocateVerification: true;
  externalPaidAiEnabled: false;
  paymentsEnabled: false;
  realClientDataProcessingEnabled: false;
}

export function evaluatePhase17Assessment(
  answers: Record<string, string | undefined>
): Phase17AssessmentResult {
  let score = 0;
  const feedback: Phase17AssessmentFeedback[] = PHASE17_ASSESSMENT_QUESTIONS.map((q) => {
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
  const total = PHASE17_ASSESSMENT_QUESTIONS.length;
  const percentage = Math.round((score / total) * 100);
  const masteryBand: Phase17AssessmentResult['masteryBand'] =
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
// Study brief compiler
// ---------------------------------------------------------------------------

export interface CompilePhase17StudyBriefInput {
  stageIds: string[];
  studyNote?: string;
  language?: 'en' | 'pa' | 'hi' | 'bilingual';
  filingReady?: boolean;
  persistClientNoteUnencrypted?: boolean;
}

export interface Phase17CompiledBrief {
  generatedAt: string;
  language: 'en' | 'pa' | 'hi' | 'bilingual';
  filingReady: false;
  requiresAdvocateVerification: true;
  advocateVerificationBanner: string;
  respectfulPracticeNote: string;
  syntheticRecordIds: string[];
  stagesIncluded: Array<{
    id: string;
    stageNumber: number;
    titleEn: string;
    titlePa: string;
    titleHi: string;
    newLawProvision: string;
    oldLawProvision: string;
    correspondenceCategory: StatutoryCorrespondenceCategory;
    statutoryReviewStatus: Phase17StatutoryReviewStatus;
    checklistEn: string[];
    proofQuestionsEn: string[];
  }>;
  studyNote: string;
}

export type CompilePhase17StudyBriefResult =
  | { ok: true; httpStatus: 200; brief: Phase17CompiledBrief }
  | { ok: false; httpStatus: 422; error: string; code: string };

export function compilePhase17StudyBrief(
  input: CompilePhase17StudyBriefInput
): CompilePhase17StudyBriefResult {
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
  const matched = MATRIMONIAL_PROTECTIVE_JOURNEY_STAGES.filter((s) => idSet.has(s.id));
  if (matched.length === 0) {
    return {
      ok: false,
      httpStatus: 422,
      code: 'NO_VALID_STAGES_SELECTED',
      error: 'Select at least one valid Phase 17 Matrimonial & Protective Remedies stage.',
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
      advocateVerificationBanner: PHASE17_POLICY_LOCKS.advocateVerificationBanner,
      respectfulPracticeNote: PHASE17_POLICY_LOCKS.respectfulPracticeNote,
      syntheticRecordIds: Array.from(new Set(matched.map((s) => s.syntheticFileExcerpt.recordId))),
      stagesIncluded: matched.map((s) => ({
        id: s.id,
        stageNumber: s.stageNumber,
        titleEn: s.titleEn,
        titlePa: s.titlePa,
        titleHi: s.titleHi,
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

// ---------------------------------------------------------------------------
// Verification submission gate
// ---------------------------------------------------------------------------

export interface Phase17VerificationSubmissionInput {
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

export type Phase17VerificationSubmissionResult =
  | { ok: true; httpStatus: 200; stageId: string; editorialStage: 'legal_review'; filingReady: false }
  | { ok: false; httpStatus: 422; code: string; error: string };

export function validatePhase17VerificationSubmission(
  input: Phase17VerificationSubmissionInput
): Phase17VerificationSubmissionResult {
  const stage = MATRIMONIAL_PROTECTIVE_JOURNEY_STAGES.find((s) => s.id === input.stageId);
  if (!stage) {
    return { ok: false, httpStatus: 422, code: 'UNKNOWN_STAGE_ID', error: 'Unknown Phase 17 stageId: ' + input.stageId };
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
    return { ok: false, httpStatus: 422, code: 'FILING_READY_FORBIDDEN', error: 'Phase 17 study records can never be marked filingReady=true.' };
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
