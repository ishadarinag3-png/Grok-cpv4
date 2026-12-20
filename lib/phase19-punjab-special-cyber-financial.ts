import {
  OFFICIAL_LEGAL_DOMAINS,
  type EditorialStage,
  type FourPartVerificationRecord,
  type PrecedentTreatmentStatus,
  type StatutoryCorrespondenceCategory,
} from '@/lib/legal-verification';
import { detectConfidentialOrPiiContent } from '@/lib/storage-privacy-guard';

/**
 * Phase 19 — Punjab Special Statutes, Cyber & Financial Crime Files (Subject Phase)
 *
 * Bilingual (English + Punjabi Gurmukhi ONLY) interactive training module covering Punjab
 * special statutes (Excise, Gambling, Arms, Travel Professionals Regulation), cyber fraud FIRs,
 * Sec. 63 BSA electronic records, Sec. 94 / 106 / 107 BNSS bank-freeze and property attachment,
 * and Punjab & Haryana High Court remedies.
 *
 * Mandatory Legal, Security & Ethics Locks:
 * - Synthetic fictional training records only (SYNTH-P19-...); no real client data, FIRs or orders.
 * - Statutory references are research leads pending Sole-Owner 4-part legal verification.
 * - BNS/BNSS/BSA sections cross-checked against cached Official Gazette texts; state acts and
 *   special rules carry explicit VERIFICATION PENDING / PENDING LOCAL VERIFICATION markers.
 * - Never classify any authority as 'good_law'; no unverified case-law citation strings.
 * - All study briefs carry filingReady: false; practice state is memory-only.
 */

export const PHASE19_POLICY_LOCKS = {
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
    'EDUCATIONAL STUDY BRIEF ONLY — NOT FILING-READY (filingReady: false). Every BNS/IPC, BNSS/CrPC, BSA/IEA, IT Act and Punjab special-statute reference in this Phase 19 module is a research lead pending Sole-Owner 4-part legal verification; mandatory advocate verification before any filing.',
  evidenceIntegrityNote:
    'Special-statute & digital-evidence rule: Always verify statutory sanction, authorized officer competence, hash/chain-of-custody, and Sec. 63 BSA certification before relying on recovery memos, telecom logs, or bank-freeze notices.',
} as const;

export type Phase19StatutoryReviewStatus =
  | 'research_lead_pending_legal_review'
  | 'standard_reference_pending_legal_review';

export type Phase19TrackId =
  | 'punjab_special_statutes'
  | 'cyber_electronic_evidence'
  | 'financial_bank_attachment'
  | 'jurisdiction_high_court';

export type Phase19TopicKey =
  | 'punjab_excise_gambling_arms'
  | 'cyber_fir_it_act'
  | 'electronic_records_63_bsa'
  | 'bank_freeze_106_bnss'
  | 'financial_attachment_107_bnss'
  | 'punjab_travel_regulatory'
  | 'bail_jurisdiction_phhc';

export interface Phase19OfficialSourceLocator {
  actTitle: string;
  sectionLocator: string;
  officialSourceUrl: string;
  officialDomain: (typeof OFFICIAL_LEGAL_DOMAINS)[number];
  fourPartStatus: 'pending_sole_owner_4_part_verification';
  note: string;
}

export interface Phase19SyntheticExcerpt {
  recordId: string;
  syntheticMarker: string;
  policeStation: string;
  courtForum: string;
  documentTitleEn: string;
  documentTitlePa: string;
  excerptEn: string;
  excerptPa: string;
}

export interface PunjabSpecialCyberJourneyStage {
  id: string;
  stageNumber: number;
  topicKey: Phase19TopicKey;
  track: Phase19TrackId;
  titleEn: string;
  titlePa: string;
  newLawProvision: string;
  oldLawProvision: string;
  correspondenceCategory: StatutoryCorrespondenceCategory;
  correspondenceNoteEn: string;
  statutoryReviewStatus: Phase19StatutoryReviewStatus;
  summaryEn: string;
  summaryPa: string;
  practicalRecordEn: string;
  practicalRecordPa: string;
  checklistEn: string[];
  checklistPa: string[];
  proofQuestionsEn: string[];
  syntheticFileExcerpt: Phase19SyntheticExcerpt;
  officialSourceLocator: Phase19OfficialSourceLocator;
  editorialStage: EditorialStage;
  precedentTreatmentStatus: PrecedentTreatmentStatus;
  filingReady: false;
}

export interface Phase19SyntheticRecord {
  recordId: string;
  badge: string;
  track: Phase19TrackId;
  titleEn: string;
  titlePa: string;
  localityEn: string;
  forumEn: string;
  descriptionEn: string;
  filingReady: false;
}

export interface Phase19PracticeTrack {
  id: Phase19TrackId;
  nameEn: string;
  namePa: string;
  legalFocusEn: string;
  forumEn: string;
  primaryRecordsEn: string;
  remedyEn: string;
  appealRouteEn: string;
  stageIds: string[];
}

export interface Phase19StatutoryCrosswalkRow {
  id: string;
  topic: string;
  newLawProvision: string;
  oldLawProvision: string;
  correspondenceCategory: StatutoryCorrespondenceCategory;
  statutoryReviewStatus: Phase19StatutoryReviewStatus;
  practicalDifferenceEn: string;
  practicalDifferencePa: string;
}

export interface Phase19AssessmentOption {
  id: 'a' | 'b' | 'c' | 'd';
  labelEn: string;
  labelPa: string;
}

export interface Phase19AssessmentQuestion {
  id: string;
  stageId: string;
  promptEn: string;
  promptPa: string;
  options: Phase19AssessmentOption[];
  correctOptionId: 'a' | 'b' | 'c' | 'd';
  statutoryRef: string;
  rationaleEn: string;
  rationalePa: string;
}

export interface Phase19AssessmentFeedback {
  questionId: string;
  selectedOptionId: string | null;
  correctOptionId: 'a' | 'b' | 'c' | 'd';
  isCorrect: boolean;
  statutoryRef: string;
  rationaleEn: string;
  rationalePa: string;
}

export interface Phase19AssessmentResult {
  score: number;
  total: number;
  percentage: number;
  masteryBand: 'proficient' | 'developing' | 'needs_review';
  feedback: Phase19AssessmentFeedback[];
  filingReady: false;
  requiresAdvocateVerification: true;
  externalPaidAiEnabled: false;
  paymentsEnabled: false;
  realClientDataProcessingEnabled: false;
}

export const PHASE19_STATUTORY_CROSSWALK: Phase19StatutoryCrosswalkRow[] = [
  {
    id: 'p19-cw-production-94',
    topic: 'Summons / written order to produce documents & electronic communications',
    newLawProvision: 'Sec. 94 BNSS 2023 (Gazette verified)',
    oldLawProvision: 'Sec. 91 CrPC 1973',
    correspondenceCategory: 'partial_correspondence',
    statutoryReviewStatus: 'standard_reference_pending_legal_review',
    practicalDifferenceEn:
      'Sec. 94 BNSS explicitly adds "electronic communication, including communication devices" to the production power used for bank KYC, UPI logs, CDRs, and IPDRs.',
    practicalDifferencePa:
      'ਧਾਰਾ 94 ਬੀ.ਐਨ.ਐਸ.ਐਸ. ਵਿੱਚ ਬੈਂਕ ਕੇ.ਵਾਈ.ਸੀ., ਯੂ.ਪੀ.ਆਈ. ਲੌਗ, ਸੀ.ਡੀ.ਆਰ. ਅਤੇ ਆਈ.ਪੀ.ਡੀ.ਆਰ. ਮੰਗਵਾਉਣ ਲਈ "ਇਲੈਕਟ੍ਰਾਨਿਕ ਸੰਚਾਰ ਅਤੇ ਡਿਵਾਈਸ" ਸਪੱਸ਼ਟ ਤੌਰ ਉੱਤੇ ਸ਼ਾਮਲ ਕੀਤੇ ਗਏ ਹਨ.',
  },
  {
    id: 'p19-cw-electronic-63',
    topic: 'Admissibility of electronic records and hash certification',
    newLawProvision: 'Sec. 63 BSA 2023 (Gazette verified)',
    oldLawProvision: 'Sec. 65B Indian Evidence Act, 1872',
    correspondenceCategory: 'partial_correspondence',
    statutoryReviewStatus: 'standard_reference_pending_legal_review',
    practicalDifferenceEn:
      'Sec. 63 BSA expands coverage to semiconductor memory and communication devices and prescribes a Schedule certificate signed by both the person in charge and an expert.',
    practicalDifferencePa:
      'ਧਾਰਾ 63 ਬੀ.ਐਸ.ਏ. ਵਿੱਚ ਸੈਮੀਕੰਡਕਟਰ ਮੈਮੋਰੀ ਅਤੇ ਸੰਚਾਰ ਉਪਕਰਣ ਸ਼ਾਮਲ ਹਨ ਅਤੇ ਅਨੁਸੂਚੀ ਮੁਤਾਬਕ ਜ਼ਿੰਮੇਵਾਰ ਵਿਅਕਤੀ ਤੇ ਮਾਹਿਰ ਦੇ ਦਸਤਖ਼ਤ ਵਾਲਾ ਸਰਟੀਫਿਕੇਟ ਲੋੜੀਂਦਾ ਹੈ.',
  },
  {
    id: 'p19-cw-seizure-106',
    topic: 'Police power to seize property / freeze suspect bank accounts',
    newLawProvision: 'Sec. 106 BNSS 2023 (Gazette verified)',
    oldLawProvision: 'Sec. 102 CrPC 1973',
    correspondenceCategory: 'equivalent',
    statutoryReviewStatus: 'standard_reference_pending_legal_review',
    practicalDifferenceEn:
      'Police officers retain seizure power over suspected crime-linked accounts/property with mandatory reporting to the Magistrate having jurisdiction.',
    practicalDifferencePa:
      'ਪੁਲਿਸ ਅਧਿਕਾਰੀ ਕੋਲ ਸ਼ੱਕੀ ਖਾਤੇ/ਸੰਪਤੀ ਜ਼ਬਤ ਕਰਨ ਅਤੇ ਸਬੰਧਤ ਮੈਜਿਸਟ੍ਰੇਟ ਨੂੰ ਰਿਪੋਰਟ ਕਰਨ ਦੀ ਸ਼ਕਤੀ ਪਹਿਲਾਂ ਵਾਂਗ ਕਾਇਮ ਹੈ.',
  },
  {
    id: 'p19-cw-attachment-107',
    topic: 'Attachment, forfeiture or restoration of proceeds of crime',
    newLawProvision: 'Sec. 107 BNSS 2023 (Gazette verified)',
    oldLawProvision: 'No general CrPC 1973 equivalent for domestic offences',
    correspondenceCategory: 'newly_introduced',
    statutoryReviewStatus: 'research_lead_pending_legal_review',
    practicalDifferenceEn:
      'Sec. 107 BNSS newly empowers an IO, with SP/CP approval, to move the Magistrate for attachment, forfeiture, and victim distribution of property derived from criminal activity after show-cause notice.',
    practicalDifferencePa:
      'ਧਾਰਾ 107 ਬੀ.ਐਨ.ਐਸ.ਐਸ. ਨਵੀਂ ਵਿਵਸਥਾ ਹੈ ਜਿਸ ਹੇਠ ਤਫ਼ਤੀਸ਼ੀ ਅਧਿਕਾਰੀ ਐਸ.ਪੀ./ਸੀ.ਪੀ. ਦੀ ਮਨਜ਼ੂਰੀ ਨਾਲ ਅਪਰਾਧ ਤੋਂ ਬਣੀ ਸੰਪਤੀ ਕੁਰਕ ਕਰਨ ਅਤੇ ਪੀੜਤ ਨੂੰ ਵਾਪਸ ਕਰਨ ਲਈ ਮੈਜਿਸਟ੍ਰੇਟ ਕੋਲ ਅਰਜ਼ੀ ਦੇ ਸਕਦਾ ਹੈ.',
  },
  {
    id: 'p19-cw-cheating-318',
    topic: 'Cheating & dishonest inducement of property in financial/cyber fraud',
    newLawProvision: 'Sec. 318 BNS 2023 (Gazette verified)',
    oldLawProvision: 'Sec. 415–420 IPC 1860',
    correspondenceCategory: 'equivalent',
    statutoryReviewStatus: 'standard_reference_pending_legal_review',
    practicalDifferenceEn:
      'Substantive cheating ingredients under Sec. 318(1)–(4) BNS mirror Sec. 415–420 IPC; distinguish civil breach of contract from fraudulent inception.',
    practicalDifferencePa:
      'ਧਾਰਾ 318(1)–(4) ਬੀ.ਐਨ.ਐਸ. ਦੇ ਧੋਖਾਧੜੀ ਤੱਤ ਧਾਰਾ 415–420 ਆਈ.ਪੀ.ਸੀ. ਦੇ ਸਮਾਨ ਹਨ; ਦੀਵਾਨੀ ਇਕਰਾਰਨਾਮੇ ਦੀ ਉਲੰਘਣਾ ਅਤੇ ਸ਼ੁਰੂਆਤੀ ਧੋਖਾਧੜੀ ਵਿੱਚ ਫ਼ਰਕ ਕਰਨਾ ਜ਼ਰੂਰੀ ਹੈ.',
  },
  {
    id: 'p19-cw-it-66a-repealed',
    topic: 'Struck-down offensive-message provision under IT Act',
    newLawProvision: 'No replacement under IT Act Sec. 66A (invalidated — VERIFICATION PENDING)',
    oldLawProvision: 'Sec. 66A Information Technology Act, 2000 (struck down)',
    correspondenceCategory: 'repealed',
    statutoryReviewStatus: 'research_lead_pending_legal_review',
    practicalDifferenceEn:
      'Never permit legacy Sec. 66A IT Act charges to remain on an FIR or challan; flag immediately for deletion or High Court quashing under Sec. 528 BNSS.',
    practicalDifferencePa:
      'ਕਦੇ ਵੀ ਰੱਦ ਹੋ ਚੁੱਕੀ ਧਾਰਾ 66A ਆਈ.ਟੀ. ਐਕਟ ਨੂੰ ਐਫ.ਆਈ.ਆਰ. ਜਾਂ ਚਲਾਨ ਵਿੱਚ ਨਾ ਰਹਿਣ ਦਿਓ; ਤੁਰੰਤ ਧਾਰਾ 528 ਬੀ.ਐਨ.ਐਸ.ਐਸ. ਹੇਠ ਚੁਣੌਤੀ ਦਿਓ.',
  },
];

export const PHASE19_SYNTHETIC_RECORDS: Phase19SyntheticRecord[] = [
  {
    recordId: 'SYNTH-P19-EXC-01',
    badge: 'FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE',
    track: 'punjab_special_statutes',
    titleEn: 'Synthetic Punjab Excise Recovery Memo & Chemical Examiner Sample Packet',
    titlePa: 'ਨਕਲੀ ਪੰਜਾਬ ਆਬਕਾਰੀ ਬਰਾਮਦਗੀ ਮੀਮੋ ਅਤੇ ਕੈਮੀਕਲ ਸੈਂਪਲ ਫਾਈਲ',
    localityEn: 'Sunam Excise Checkpost, District Sangrur (Fictional)',
    forumEn: 'Judicial Magistrate First Class, Sunam',
    descriptionEn:
      'Fictional roadside recovery file showing Form M-29 seal impression, sample dispatch delay audit, and absence of independent public witness.',
    filingReady: false,
  },
  {
    recordId: 'SYNTH-P19-CYB-02',
    badge: 'FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE',
    track: 'cyber_electronic_evidence',
    titleEn: 'Synthetic Cyber-Fraud UPI Layering Trail & Sec. 63 BSA Certificate Specimen',
    titlePa: 'ਨਕਲੀ ਸਾਇਬਰ ਧੋਖਾਧੜੀ ਯੂ.ਪੀ.ਆਈ. ਟ੍ਰੇਲ ਅਤੇ ਧਾਰਾ 63 ਬੀ.ਐਸ.ਏ. ਸਰਟੀਫਿਕੇਟ ਨਮੂਨਾ',
    localityEn: 'Cyber Crime Police Station, Sangrur (Fictional)',
    forumEn: 'Chief Judicial Magistrate, Sangrur',
    descriptionEn:
      'Fictional 3-layer UPI transfer trail with bank nodal reply under Sec. 94 BNSS, incomplete hash value in Sec. 63 BSA certificate, and disputed SIM KYC.',
    filingReady: false,
  },
  {
    recordId: 'SYNTH-P19-FIN-03',
    badge: 'FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE',
    track: 'financial_bank_attachment',
    titleEn: 'Synthetic Sec. 106 BNSS Account-Freeze Lien Notice & Sec. 107 Attachment Application',
    titlePa: 'ਨਕਲੀ ਧਾਰਾ 106 ਬੀ.ਐਨ.ਐਸ.ਐਸ. ਖਾਤਾ-ਫ੍ਰੀਜ਼ ਨੋਟਿਸ ਅਤੇ ਧਾਰਾ 107 ਕੁਰਕੀ ਅਰਜ਼ੀ',
    localityEn: 'Sangrur District Courts (Fictional)',
    forumEn: 'Judicial Magistrate First Class, Sangrur',
    descriptionEn:
      'Fictional merchant account frozen at Layer-2 for Rs. 45,000 disputed credit while entire Rs. 6,20,000 balance was blocked without Magistrate reporting.',
    filingReady: false,
  },
  {
    recordId: 'SYNTH-P19-TRV-04',
    badge: 'FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE',
    track: 'jurisdiction_high_court',
    titleEn: 'Synthetic Punjab Travel-Agent Complaint & Sec. 528 BNSS Quashing Audit Note',
    titlePa: 'ਨਕਲੀ ਪੰਜਾਬ ਟਰੈਵਲ ਏਜੰਟ ਸ਼ਿਕਾਇਤ ਅਤੇ ਧਾਰਾ 528 ਬੀ.ਐਨ.ਐਸ.ਐਸ. ਕੁਐਸ਼ਿੰਗ ਨੋਟ',
    localityEn: 'Sangrur / Punjab & Haryana High Court, Chandigarh (Fictional)',
    forumEn: 'Punjab & Haryana High Court, Chandigarh',
    descriptionEn:
      'Fictional complaint distinguishing unlicensed Punjab travel-agent offences from central Emigration Act licensing and civil visa-refusal disputes.',
    filingReady: false,
  },
];

export const PHASE19_PRACTICE_TRACKS: Phase19PracticeTrack[] = [
  {
    id: 'punjab_special_statutes',
    nameEn: 'Punjab Special Statutes (Excise, Gambling, Arms & Regulatory)',
    namePa: 'ਪੰਜਾਬ ਵਿਸ਼ੇਸ਼ ਕਾਨੂੰਨ (ਆਬਕਾਰੀ, ਜੂਆ, ਅਸਲਾ ਅਤੇ ਰੈਗੂਲੇਟਰੀ)',
    legalFocusEn: 'Statutory competence of raiding officer, seal intactness, independent witnesses, chemical/ballistic report, and mandatory sanction.',
    forumEn: 'Judicial Magistrate / Special Courts (Sunam & Sangrur)',
    primaryRecordsEn: 'Recovery memo, ruqa, Form M-29 / FSL road certificate, District Magistrate sanction (Arms Act), inspector sampling memo.',
    remedyEn: 'Regular/anticipatory bail, discharge on sanction defect, cross-examination on link evidence.',
    appealRouteEn: 'Sessions Court (Sangrur) / Punjab & Haryana High Court.',
    stageIds: ['p19-stage-1-punjab-excise-gambling-arms', 'p19-stage-6-punjab-travel-immigration-regulatory'],
  },
  {
    id: 'cyber_electronic_evidence',
    nameEn: 'Cyber Fraud FIRs & Electronic Evidence (IT Act + Sec. 63 BSA)',
    namePa: 'ਸਾਇਬਰ ਧੋਖਾਧੜੀ ਐਫ.ਆਈ.ਆਰ. ਅਤੇ ਇਲੈਕਟ੍ਰਾਨਿਕ ਸਬੂਤ (ਧਾਰਾ 63 ਬੀ.ਐਸ.ਏ.)',
    legalFocusEn: 'Zero FIR / e-FIR registration, IT Act vs BNS Sec. 318 overlap, Sec. 94 BNSS telecom/bank orders, and Sec. 63 BSA hash verification.',
    forumEn: 'Cyber Crime Police Station & CJM / JMIC (Sangrur)',
    primaryRecordsEn: 'NCRP acknowledgment, bank transaction UTR trail, CDR/IPDR/CAF records, Sec. 63 BSA Schedule certificate, forensic hash log.',
    remedyEn: 'Suppression of uncertified electronic printouts, bail on lack of device attribution, preservation orders.',
    appealRouteEn: 'Revisional Court / High Court under Sec. 528 BNSS.',
    stageIds: ['p19-stage-2-cyber-fir-it-act', 'p19-stage-3-electronic-records-63-bsa'],
  },
  {
    id: 'financial_bank_attachment',
    nameEn: 'Bank Freezing & Proceeds Attachment (Sec. 106 & 107 BNSS)',
    namePa: 'ਬੈਂਕ ਖਾਤਾ ਫ੍ਰੀਜ਼ ਅਤੇ ਸੰਪਤੀ ਕੁਰਕੀ (ਧਾਰਾ 106 ਅਤੇ 107 ਬੀ.ਐਨ.ਐਸ.ਐਸ.)',
    legalFocusEn: 'Lien-limiting vs blanket debit freeze under Sec. 106 BNSS; SP/CP approval and show-cause notice under newly introduced Sec. 107 BNSS.',
    forumEn: 'Jurisdictional Magistrate (Sunam / Sangrur) & Designated Special Courts',
    primaryRecordsEn: 'Police freeze email/notice, bank lien letter, UTR layer chart, SP/CP approval memo, Magistrate show-cause notice.',
    remedyEn: 'Application for de-freezing / restricting lien to disputed amount, objection to Sec. 107 attachment, victim restoration claim.',
    appealRouteEn: 'Sessions Revision / Writ or Sec. 528 BNSS petition in Punjab & Haryana High Court.',
    stageIds: ['p19-stage-4-bank-freeze-106-bnss', 'p19-stage-5-financial-attachment-107-bnss'],
  },
  {
    id: 'jurisdiction_high_court',
    nameEn: 'Bail, Territorial Jurisdiction & P&H High Court Remedies',
    namePa: 'ਜ਼ਮਾਨਤ, ਖੇਤਰੀ ਅਧਿਕਾਰ-ਖੇਤਰ ਅਤੇ ਹਾਈ ਕੋਰਟ ਉਪਚਾਰ',
    legalFocusEn: 'Territorial jurisdiction in cross-state cyber/financial FIRs, anticipatory bail conditions, and Sec. 528 BNSS quashing.',
    forumEn: 'Sangrur District Courts & Punjab & Haryana High Court, Chandigarh',
    primaryRecordsEn: 'FIR, NCRP complaint, bank statement proving bona fide trade, compromise deed (where permissible), zimni orders.',
    remedyEn: 'Anticipatory/regular bail, clubbing/transfer pleas, quashing of civil disputes dressed as criminal cheating.',
    appealRouteEn: 'Special Leave Petition (Supreme Court) where applicable.',
    stageIds: ['p19-stage-7-bail-jurisdiction-phhc'],
  },
];

export const PUNJAB_SPECIAL_CYBER_JOURNEY_STAGES: PunjabSpecialCyberJourneyStage[] = [
  {
    id: 'p19-stage-1-punjab-excise-gambling-arms',
    stageNumber: 1,
    topicKey: 'punjab_excise_gambling_arms',
    track: 'punjab_special_statutes',
    titleEn: 'Punjab Excise, Gambling & Arms Act Files — Recovery, Seals & Sanction',
    titlePa: 'ਪੰਜਾਬ ਆਬਕਾਰੀ, ਜੂਆ ਅਤੇ ਅਸਲਾ ਐਕਟ ਫਾਈਲਾਂ — ਬਰਾਮਦਗੀ, ਸੀਲ ਅਤੇ ਮਨਜ਼ੂਰੀ',
    newLawProvision: 'Sec. 105 BNSS 2023 (Audio-video search/seizure — Gazette verified) & Special Acts (VERIFICATION PENDING)',
    oldLawProvision: 'Sec. 100 CrPC 1973, Punjab Excise Act 1914 (s. 61), Public Gambling Act 1867, Arms Act 1959 (s. 25/39)',
    correspondenceCategory: 'partial_correspondence',
    correspondenceNoteEn:
      'Special statutes continue to govern substantive offences (VERIFICATION PENDING), while BNSS Sec. 105 adds mandatory audio-video recording of search and seizure.',
    statutoryReviewStatus: 'research_lead_pending_legal_review',
    summaryEn:
      'District-court dockets in Sunam and Sangrur carry heavy volumes of Punjab Excise Act (s. 61 — VERIFICATION PENDING), Public Gambling Act, and Arms Act (s. 25) files. Every defence or prosecution audit turns on link evidence: whether the raiding officer recorded search/seizure under Sec. 105 BNSS, joined independent witnesses, preserved Form M-29 seal impressions intact until chemical/ballistic testing, and obtained mandatory District Magistrate sanction under Sec. 39 Arms Act.',
    summaryPa:
      'ਸੁਨਾਮ ਅਤੇ ਸੰਗਰੂਰ ਦੀਆਂ ਅਦਾਲਤਾਂ ਵਿੱਚ ਪੰਜਾਬ ਆਬਕਾਰੀ ਐਕਟ (ਧਾਰਾ 61 — VERIFICATION PENDING), ਜੂਆ ਐਕਟ ਅਤੇ ਅਸਲਾ ਐਕਟ (ਧਾਰਾ 25) ਦੇ ਬਹੁਤ ਕੇਸ ਚੱਲਦੇ ਹਨ. ਹਰ ਫਾਈਲ ਦੀ ਜਾਂਚ ਲਿੰਕ-ਸਬੂਤ ਉੱਤੇ ਟਿਕਦੀ ਹੈ: ਧਾਰਾ 105 ਬੀ.ਐਨ.ਐਸ.ਐਸ. ਹੇਠ ਵੀਡੀਓਗ੍ਰਾਫੀ, ਸੁਤੰਤਰ ਗਵਾਹ, ਫਾਰਮ M-29 ਸੀਲ ਦੀ ਸੁਰੱਖਿਆ ਅਤੇ ਅਸਲਾ ਐਕਟ ਧਾਰਾ 39 ਹੇਠ ਜ਼ਿਲ੍ਹਾ ਮੈਜਿਸਟ੍ਰੇਟ ਦੀ ਮਨਜ਼ੂਰੀ.',
    practicalRecordEn:
      'Check the exact seal handover note (whether the seal after use was handed to an independent witness or retained by a subordinate police official) and compare the malkhana register No. 19 entry date with the chemical examiner dispatch date.',
    practicalRecordPa:
      'ਸੀਲ ਸੌਂਪਣ ਦਾ ਨੋਟ ਜਾਂਚੋ (ਕੀ ਸੀਲ ਸੁਤੰਤਰ ਗਵਾਹ ਨੂੰ ਦਿੱਤੀ ਗਈ ਜਾਂ ਪੁਲਿਸ ਮੁਲਾਜ਼ਮ ਕੋਲ ਰਹੀ) ਅਤੇ ਮਾਲਖਾਨਾ ਰਜਿਸਟਰ ਨੰਬਰ 19 ਦੀ ਐਂਟਰੀ ਦਾ ਕੈਮੀਕਲ ਲੈਬ ਭੇਜਣ ਦੀ ਤਾਰੀਖ਼ ਨਾਲ ਮਿਲਾਨ ਕਰੋ.',
    checklistEn: [
      'Verify whether audio-video recording of search/seizure was forwarded to the Magistrate under Sec. 105 BNSS.',
      'Audit seal impressions, Form M-29 / FSL road certificate, and unexplained delay in sending samples to the laboratory.',
      'Check mandatory previous sanction of the District Magistrate under Sec. 39 Arms Act before cognizance (VERIFICATION PENDING).',
      'Inspect recovery memo for FIR number interpolation (whether FIR number was written on spot memos before FIR registration).',
    ],
    checklistPa: [
      'ਜਾਂਚੋ ਕਿ ਧਾਰਾ 105 ਬੀ.ਐਨ.ਐਸ.ਐਸ. ਹੇਠ ਤਲਾਸ਼ੀ/ਬਰਾਮਦਗੀ ਦੀ ਵੀਡੀਓਗ੍ਰਾਫੀ ਮੈਜਿਸਟ੍ਰੇਟ ਨੂੰ ਭੇਜੀ ਗਈ ਸੀ ਜਾਂ ਨਹੀਂ.',
      'ਸੀਲ ਨਿਸ਼ਾਨ, ਫਾਰਮ M-29 / ਐਫ.ਐਸ.ਐਲ. ਰੋਡ ਸਰਟੀਫਿਕੇਟ ਅਤੇ ਸੈਂਪਲ ਭੇਜਣ ਵਿੱਚ ਬੇਵਜ੍ਹਾ ਦੇਰੀ ਦੀ ਜਾਂਚ ਕਰੋ.',
      'ਅਸਲਾ ਐਕਟ ਧਾਰਾ 39 ਹੇਠ ਜ਼ਿਲ੍ਹਾ ਮੈਜਿਸਟ੍ਰੇਟ ਦੀ ਲਾਜ਼ਮੀ ਮਨਜ਼ੂਰੀ (VERIFICATION PENDING) ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ.',
      'ਬਰਾਮਦਗੀ ਮੀਮੋ ਉੱਤੇ ਐਫ.ਆਈ.ਆਰ. ਨੰਬਰ ਪਹਿਲਾਂ ਲਿਖੇ ਜਾਣ ਦੀ ਵਿਰੋਧਾਭਾਸੀ ਗ਼ਲਤੀ ਪਰਖੋ.',
    ],
    proofQuestionsEn: [
      'Was the sample seal handed over to an independent witness, and did the malkhana moharrir testify that nobody tampered with the case property?',
      'Does the raiding officer possess statutory authorization under the relevant Punjab Excise / Gambling provision (VERIFICATION PENDING)?',
    ],
    syntheticFileExcerpt: {
      recordId: 'SYNTH-P19-EXC-01',
      syntheticMarker: 'FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE',
      policeStation: 'PS Sadar Sunam (Fictional Training Station)',
      courtForum: 'Judicial Magistrate First Class, Sunam',
      documentTitleEn: 'Fictional Excise Link-Evidence Audit Extract (SYNTH-P19-EXC-01)',
      documentTitlePa: 'ਨਕਲੀ ਆਬਕਾਰੀ ਲਿੰਕ-ਸਬੂਤ ਜਾਂਚ ਅੰਸ਼ (SYNTH-P19-EXC-01)',
      excerptEn:
        'Recovery dated 12-08-2026: 24 bottles alleged illicit liquor seized at fictional naka. Audit flags: no Sec. 105 BNSS video clip on challan, seal handed to Head Constable, and sample sent to Chemical Examiner after 14 days without explanation.',
      excerptPa:
        'ਬਰਾਮਦਗੀ 12-08-2026: ਨਕਲੀ ਨਾਕੇ ਉੱਤੇ 24 ਬੋਤਲਾਂ ਨਾਜਾਇਜ਼ ਸ਼ਰਾਬ. ਜਾਂਚ ਨੁਕਤੇ: ਚਲਾਨ ਨਾਲ ਧਾਰਾ 105 ਬੀ.ਐਨ.ਐਸ.ਐਸ. ਵੀਡੀਓ ਨਹੀਂ, ਸੀਲ ਹੈੱਡ ਕਾਂਸਟੇਬਲ ਨੂੰ ਦਿੱਤੀ ਗਈ ਅਤੇ ਸੈਂਪਲ 14 ਦਿਨ ਦੇਰੀ ਨਾਲ ਲੈਬ ਭੇਜਿਆ ਗਿਆ.',
    },
    officialSourceLocator: {
      actTitle: 'BNSS 2023 (Sec. 105) & Punjab Excise Act, 1914 / Arms Act, 1959',
      sectionLocator: 'Sec. 105 BNSS (Gazette verified); Punjab Excise & Arms Rules (VERIFICATION PENDING)',
      officialSourceUrl: 'https://www.indiacode.nic.in/',
      officialDomain: 'indiacode.nic.in',
      fourPartStatus: 'pending_sole_owner_4_part_verification',
      note: 'Verify current Punjab state amendments to the Punjab Excise Act, 1914 and Arms Act sanction rules before filing.',
    },
    editorialStage: 'draft',
    precedentTreatmentStatus: 'unverified',
    filingReady: false,
  },
  {
    id: 'p19-stage-2-cyber-fir-it-act',
    stageNumber: 2,
    topicKey: 'cyber_fir_it_act',
    track: 'cyber_electronic_evidence',
    titleEn: 'Cyber Fraud FIRs — Zero FIR / e-FIR, IT Act & Sec. 318 BNS',
    titlePa: 'ਸਾਇਬਰ ਧੋਖਾਧੜੀ ਐਫ.ਆਈ.ਆਰ. — ਜ਼ੀਰੋ ਐਫ.ਆਈ.ਆਰ. / ਈ-ਐਫ.ਆਈ.ਆਰ., ਆਈ.ਟੀ. ਐਕਟ ਅਤੇ ਧਾਰਾ 318 ਬੀ.ਐਨ.ਐਸ.',
    newLawProvision: 'Sec. 173 BNSS 2023 & Sec. 318 BNS 2023 (Gazette verified); IT Act ss. 43, 66C, 66D (VERIFICATION PENDING)',
    oldLawProvision: 'Sec. 154 CrPC 1973 & Sec. 420 IPC 1860; IT Act ss. 43, 66C, 66D',
    correspondenceCategory: 'partial_correspondence',
    correspondenceNoteEn:
      'Sec. 173 BNSS codifies Zero FIR and electronic FIR (e-FIR) with 3-day signature confirmation; IT Act special provisions apply alongside BNS Sec. 318 where ingredients overlap.',
    statutoryReviewStatus: 'research_lead_pending_legal_review',
    summaryEn:
      'Cyber financial frauds (UPI/QR phishing, fake investment apps, digital-arrest impersonation, SIM-swap) start with an NCRP (1930) report and a Zero FIR or e-FIR under Sec. 173 BNSS. Counsel must distinguish pure IT Act offences (Sec. 66C identity theft, Sec. 66D cheating by personation using computer resource — VERIFICATION PENDING) from BNS Sec. 318 (cheating) and verify whether an Inspector-rank officer is required under Sec. 78 IT Act.',
    summaryPa:
      'ਸਾਇਬਰ ਵਿੱਤੀ ਧੋਖਾਧੜੀ (ਯੂ.ਪੀ.ਆਈ. ਠੱਗੀ, ਨਕਲੀ ਨਿਵੇਸ਼ ਐਪ, ਡਿਜੀਟਲ ਅਰੈਸਟ) ਦੀ ਸ਼ੁਰੂਆਤ 1930/NCRP ਸ਼ਿਕਾਇਤ ਅਤੇ ਧਾਰਾ 173 ਬੀ.ਐਨ.ਐਸ.ਐਸ. ਹੇਠ ਜ਼ੀਰੋ/ਈ-ਐਫ.ਆਈ.ਆਰ. ਨਾਲ ਹੁੰਦੀ ਹੈ. ਆਈ.ਟੀ. ਐਕਟ ਧਾਰਾ 66C/66D (VERIFICATION PENDING) ਅਤੇ ਧਾਰਾ 318 ਬੀ.ਐਨ.ਐਸ. ਦੇ ਤੱਤਾਂ ਵਿੱਚ ਫ਼ਰਕ ਕਰੋ ਅਤੇ ਧਾਰਾ 78 ਆਈ.ਟੀ. ਐਕਟ ਹੇਠ ਇੰਸਪੈਕਟਰ ਰੈਂਕ ਅਧਿਕਾਰੀ ਦੀ ਯੋਗਤਾ ਜਾਂਚੋ.',
    practicalRecordEn:
      'Check if the FIR invokes repealed/struck-down Sec. 66A IT Act or charges an innocent mule/merchant account holder without proving dishonest mens rea or knowledge of the upstream fraud.',
    practicalRecordPa:
      'ਜਾਂਚੋ ਕਿ ਐਫ.ਆਈ.ਆਰ. ਵਿੱਚ ਰੱਦ ਹੋ ਚੁੱਕੀ ਧਾਰਾ 66A ਆਈ.ਟੀ. ਐਕਟ ਤਾਂ ਨਹੀਂ ਲਗਾਈ ਗਈ ਜਾਂ ਕਿਸੇ ਵਪਾਰੀ ਖਾਤਾਧਾਰਕ ਉੱਤੇ ਬਿਨਾਂ ਬੇਈਮਾਨ ਇਰਾਦੇ (mens rea) ਦੇ ਦੋਸ਼ ਤਾਂ ਨਹੀਂ ਮੜ੍ਹਿਆ ਗਿਆ.',
    checklistEn: [
      'Verify e-FIR / Zero FIR compliance under Sec. 173(1) BNSS (signature within 3 days for electronic information).',
      'Check investigating officer rank competence under Sec. 78 IT Act, 2000 (Inspector or above — VERIFICATION PENDING).',
      'Confirm no struck-down Sec. 66A IT Act provision appears in the FIR or charge-sheet.',
      'Separate complainant victim loss trail from third-party merchant or peer-to-peer crypto/UPI counterparty accounts.',
    ],
    checklistPa: [
      'ਧਾਰਾ 173(1) ਬੀ.ਐਨ.ਐਸ.ਐਸ. ਹੇਠ ਈ-ਐਫ.ਆਈ.ਆਰ. (3 ਦਿਨਾਂ ਅੰਦਰ ਦਸਤਖ਼ਤ) ਦੀ ਪਾਲਣਾ ਜਾਂਚੋ.',
      'ਆਈ.ਟੀ. ਐਕਟ ਧਾਰਾ 78 ਹੇਠ ਤਫ਼ਤੀਸ਼ੀ ਅਧਿਕਾਰੀ ਦੇ ਰੈਂਕ (ਇੰਸਪੈਕਟਰ ਜਾਂ ਉੱਪਰ — VERIFICATION PENDING) ਦੀ ਜਾਂਚ ਕਰੋ.',
      'ਪੁਸ਼ਟੀ ਕਰੋ ਕਿ ਰੱਦ ਹੋ ਚੁੱਕੀ ਧਾਰਾ 66A ਆਈ.ਟੀ. ਐਕਟ ਐਫ.ਆਈ.ਆਰ. ਵਿੱਚ ਨਾ ਹੋਵੇ.',
      'ਪੀੜਤ ਦੇ ਪੈਸੇ ਦੇ ਰਾਹ ਨੂੰ ਨਿਰਦੋਸ਼ ਵਪਾਰੀ ਖਾਤਿਆਂ ਤੋਂ ਵੱਖਰਾ ਕਰਕੇ ਪਰਖੋ.',
    ],
    proofQuestionsEn: [
      'Does the FIR disclose dishonest inducement at inception under Sec. 318 BNS, or merely a disputed commercial/digital transaction?',
      'Was the investigation into IT Act offences conducted by an officer of at least Inspector rank under Sec. 78 IT Act?',
    ],
    syntheticFileExcerpt: {
      recordId: 'SYNTH-P19-CYB-02',
      syntheticMarker: 'FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE',
      policeStation: 'Cyber Crime PS, Sangrur (Fictional Training Station)',
      courtForum: 'Chief Judicial Magistrate, Sangrur',
      documentTitleEn: 'Fictional Cyber-Fraud FIR & Layer-Trail Extract (SYNTH-P19-CYB-02)',
      documentTitlePa: 'ਨਕਲੀ ਸਾਇਬਰ ਐਫ.ਆਈ.ਆਰ. ਅਤੇ ਲੇਅਰ ਟ੍ਰੇਲ ਅੰਸ਼ (SYNTH-P19-CYB-02)',
      excerptEn:
        'Complainant transferred Rs. 1,50,000 via UPI UTR-SYNTH-771 to Account-L1; Rs. 45,000 moved within 4 minutes to Merchant Account-L2 against an invoice for mobile accessories. Audit flags: Merchant L2 has GST invoices and no call-log link to Account-L1.',
      excerptPa:
        'ਸ਼ਿਕਾਇਤਕਰਤਾ ਨੇ UPI UTR-SYNTH-771 ਰਾਹੀਂ 1,50,000 ਰੁਪਏ ਖਾਤਾ-L1 ਵਿੱਚ ਭੇਜੇ; 4 ਮਿੰਟਾਂ ਵਿੱਚ 45,000 ਰੁਪਏ ਵਪਾਰੀ ਖਾਤਾ-L2 ਵਿੱਚ ਗਏ. ਜਾਂਚ: ਵਪਾਰੀ L2 ਕੋਲ ਜੀ.ਐਸ.ਟੀ. ਬਿੱਲ ਹਨ ਅਤੇ ਖਾਤਾ-L1 ਨਾਲ ਕੋਈ ਕਾਲ-ਲੌਗ ਸਬੰਧ ਨਹੀਂ.',
    },
    officialSourceLocator: {
      actTitle: 'BNSS 2023 (Sec. 173), BNS 2023 (Sec. 318) & IT Act, 2000',
      sectionLocator: 'Sec. 173 BNSS & Sec. 318 BNS (Gazette verified); IT Act ss. 43, 66C, 66D, 78 (VERIFICATION PENDING)',
      officialSourceUrl: 'https://www.indiacode.nic.in/',
      officialDomain: 'indiacode.nic.in',
      fourPartStatus: 'pending_sole_owner_4_part_verification',
      note: 'Cross-checked BNS/BNSS against cached Gazettes; IT Act sections and intermediary rules remain VERIFICATION PENDING.',
    },
    editorialStage: 'draft',
    precedentTreatmentStatus: 'unverified',
    filingReady: false,
  },
  {
    id: 'p19-stage-3-electronic-records-63-bsa',
    stageNumber: 3,
    topicKey: 'electronic_records_63_bsa',
    track: 'cyber_electronic_evidence',
    titleEn: 'Sec. 63 BSA Certificates, Sec. 94 BNSS Telecom/Bank Orders & Deepfake Checks',
    titlePa: 'ਧਾਰਾ 63 ਬੀ.ਐਸ.ਏ. ਸਰਟੀਫਿਕੇਟ, ਧਾਰਾ 94 ਬੀ.ਐਨ.ਐਸ.ਐਸ. ਰਿਕਾਰਡ ਅਤੇ ਡੀਪਫੇਕ ਜਾਂਚ',
    newLawProvision: 'Sec. 63 BSA 2023 & Sec. 94 BNSS 2023 (Gazette verified)',
    oldLawProvision: 'Sec. 65B Indian Evidence Act, 1872 & Sec. 91 CrPC 1973',
    correspondenceCategory: 'partial_correspondence',
    correspondenceNoteEn:
      'Sec. 63 BSA introduces the Schedule certificate with hash value and expert attestation; Sec. 94 BNSS explicitly covers electronic communications and devices.',
    statutoryReviewStatus: 'standard_reference_pending_legal_review',
    summaryEn:
      'Bank statements, UPI UTR logs, telecom CDR/IPDR/tower-location sheets, WhatsApp chats, and CCTV/voice clips are inadmissible as secondary electronic records unless backed by a compliant Sec. 63 BSA certificate (for post-01-07-2024 trials) or Sec. 65B IEA certificate (for pre-01-07-2024 trials). Use Sec. 94 BNSS early to preserve telecom CDRs and bank CCTV before automatic deletion windows expire, and challenge unverified audio/video clips where AI voice-cloning or deepfake manipulation is alleged.',
    summaryPa:
      'ਬੈਂਕ ਸਟੇਟਮੈਂਟ, ਯੂ.ਪੀ.ਆਈ. ਲੌਗ, ਟੈਲੀਕਾਮ ਸੀ.ਡੀ.ਆਰ./ਆਈ.ਪੀ.ਡੀ.ਆਰ., ਵਟਸਐਪ ਚੈਟ ਅਤੇ ਸੀ.ਸੀ.ਟੀ.ਵੀ. ਕਲਿੱਪ ਧਾਰਾ 63 ਬੀ.ਐਸ.ਏ. ਸਰਟੀਫਿਕੇਟ ਤੋਂ ਬਿਨਾਂ ਸਬੂਤ ਵਜੋਂ ਮੰਨਣਯੋਗ ਨਹੀਂ ਹੁੰਦੇ. ਟੈਲੀਕਾਮ ਅਤੇ ਬੈਂਕ ਰਿਕਾਰਡ ਮਿਟਣ ਤੋਂ ਪਹਿਲਾਂ ਧਾਰਾ 94 ਬੀ.ਐਨ.ਐਸ.ਐਸ. ਹੇਠ ਸੁਰੱਖਿਅਤ ਕਰਵਾਓ ਅਤੇ ਸ਼ੱਕੀ ਆਡੀਓ/ਵੀਡੀਓ ਉੱਤੇ ਡੀਪਫੇਕ ਜਾਂਚ ਦੀ ਮੰਗ ਕਰੋ.',
    practicalRecordEn:
      'Audit every Sec. 63 BSA Schedule certificate for: (1) device description and unique identifier, (2) SHA-256 / cryptographic hash value, (3) Part A signature by the person in control of the device, and (4) Part B signature by a designated expert.',
    practicalRecordPa:
      'ਹਰ ਧਾਰਾ 63 ਬੀ.ਐਸ.ਏ. ਸਰਟੀਫਿਕੇਟ ਵਿੱਚ ਚਾਰ ਚੀਜ਼ਾਂ ਜ਼ਰੂਰ ਜਾਂਚੋ: (1) ਡਿਵਾਈਸ ਦਾ ਵੇਰਵਾ, (2) SHA-256 ਹੈਸ਼ ਵੈਲਿਊ, (3) ਭਾਗ A ਵਿੱਚ ਜ਼ਿੰਮੇਵਾਰ ਵਿਅਕਤੀ ਦੇ ਦਸਤਖ਼ਤ, ਅਤੇ (4) ਭਾਗ B ਵਿੱਚ ਮਾਹਿਰ ਦੇ ਦਸਤਖ਼ਤ.',
    checklistEn: [
      'Move an urgent Sec. 94 BNSS preservation application for CDR, tower location, IPDR, and ATM/bank CCTV before retention periods lapse.',
      'Audit Sec. 63 BSA Schedule Part A & Part B signatures and verify matching hash values from seizure to forensic lab.',
      'Verify Bankers’ Books Evidence Act certification alongside Sec. 63 BSA for electronic bank-ledger printouts (VERIFICATION PENDING).',
      'Where synthetic voice or deepfake video is disputed, seek forensic metadata, original source device examination, and chain-of-custody proof.',
    ],
    checklistPa: [
      'ਸੀ.ਡੀ.ਆਰ., ਟਾਵਰ ਲੋਕੇਸ਼ਨ, ਆਈ.ਪੀ.ਡੀ.ਆਰ. ਅਤੇ ਬੈਂਕ ਸੀ.ਸੀ.ਟੀ.ਵੀ. ਮਿਟਣ ਤੋਂ ਪਹਿਲਾਂ ਧਾਰਾ 94 ਬੀ.ਐਨ.ਐਸ.ਐਸ. ਹੇਠ ਸੁਰੱਖਿਆ ਅਰਜ਼ੀ ਦਿਓ.',
      'ਧਾਰਾ 63 ਬੀ.ਐਸ.ਏ. ਅਨੁਸੂਚੀ ਭਾਗ A ਤੇ ਭਾਗ B ਦੇ ਦਸਤਖ਼ਤ ਅਤੇ ਹੈਸ਼ ਵੈਲਿਊ ਦਾ ਮਿਲਾਨ ਕਰੋ.',
      'ਬੈਂਕ ਲੇਜਰ ਪ੍ਰਿੰਟਆਊਟ ਲਈ ਬੈਂਕਰਜ਼ ਬੁੱਕਸ ਐਵੀਡੈਂਸ ਐਕਟ ਤਸਦੀਕ (VERIFICATION PENDING) ਵੀ ਜਾਂਚੋ.',
      'ਡੀਪਫੇਕ ਜਾਂ ਨਕਲੀ ਆਵਾਜ਼ ਦੇ ਇਤਰਾਜ਼ ਉੱਤੇ ਅਸਲ ਡਿਵਾਈਸ ਅਤੇ ਫੋਰੈਂਸਿਕ ਮੈਟਾਡਾਟਾ ਜਾਂਚ ਦੀ ਮੰਗ ਕਰੋ.',
    ],
    proofQuestionsEn: [
      'Does the electronic printout carry a matching SHA-256 hash value in both the seizure memo and the Sec. 63 BSA Schedule certificate?',
      'Were the original mobile handset and SIM card seized and linked to the accused through verified CAF/IMEI records?',
    ],
    syntheticFileExcerpt: {
      recordId: 'SYNTH-P19-CYB-02',
      syntheticMarker: 'FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE',
      policeStation: 'Cyber Crime PS, Sangrur (Fictional Training Station)',
      courtForum: 'Chief Judicial Magistrate, Sangrur',
      documentTitleEn: 'Fictional Sec. 63 BSA Certificate Defect Audit (SYNTH-P19-CYB-02)',
      documentTitlePa: 'ਨਕਲੀ ਧਾਰਾ 63 ਬੀ.ਐਸ.ਏ. ਸਰਟੀਫਿਕੇਟ ਕਮੀ ਜਾਂਚ (SYNTH-P19-CYB-02)',
      excerptEn:
        'Proffered WhatsApp screenshot printout lacks: (a) hash value field in Schedule certificate, (b) Part B expert signature, and (c) device IMEI/serial linkage. Counsel flags admissibility objection prior to exhibition.',
      excerptPa:
        'ਪੇਸ਼ ਕੀਤੇ ਵਟਸਐਪ ਸਕ੍ਰੀਨਸ਼ਾਟ ਪ੍ਰਿੰਟਆਊਟ ਵਿੱਚ: (a) ਹੈਸ਼ ਵੈਲਿਊ ਖਾਲੀ, (b) ਭਾਗ B ਮਾਹਿਰ ਦੇ ਦਸਤਖ਼ਤ ਗ਼ੈਰ-ਹਾਜ਼ਰ, ਅਤੇ (c) ਡਿਵਾਈਸ IMEI/ਸੀਰੀਅਲ ਨੰਬਰ ਦਰਜ ਨਹੀਂ. ਵਕੀਲ ਨੇ ਐਗਜ਼ੀਬਿਟ ਤੋਂ ਪਹਿਲਾਂ ਇਤਰਾਜ਼ ਦਰਜ ਕੀਤਾ.',
    },
    officialSourceLocator: {
      actTitle: 'Bharatiya Sakshya Adhiniyam, 2023 (Sec. 63) & BNSS 2023 (Sec. 94)',
      sectionLocator: 'Sec. 63 & Schedule BSA 2023; Sec. 94 BNSS 2023',
      officialSourceUrl: 'https://www.indiacode.nic.in/',
      officialDomain: 'indiacode.nic.in',
      fourPartStatus: 'pending_sole_owner_4_part_verification',
      note: 'Cross-checked against cached Official Gazettes CG-DL-E-25122023-250882 (BSA) and CG-DL-E-25122023-250884 (BNSS).',
    },
    editorialStage: 'draft',
    precedentTreatmentStatus: 'unverified',
    filingReady: false,
  },
  {
    id: 'p19-stage-4-bank-freeze-106-bnss',
    stageNumber: 4,
    topicKey: 'bank_freeze_106_bnss',
    track: 'financial_bank_attachment',
    titleEn: 'Bank Account Freezing (Sec. 106 BNSS) & De-Freezing Remedies',
    titlePa: 'ਬੈਂਕ ਖਾਤਾ ਫ੍ਰੀਜ਼ (ਧਾਰਾ 106 ਬੀ.ਐਨ.ਐਸ.ਐਸ.) ਅਤੇ ਡੀ-ਫ੍ਰੀਜ਼ ਉਪਚਾਰ',
    newLawProvision: 'Sec. 106 BNSS 2023 (Gazette verified)',
    oldLawProvision: 'Sec. 102 CrPC 1973',
    correspondenceCategory: 'equivalent',
    correspondenceNoteEn:
      'Sec. 106 BNSS continues police seizure power over suspected crime-linked accounts with mandatory reporting to the jurisdictional Magistrate.',
    statutoryReviewStatus: 'standard_reference_pending_legal_review',
    summaryEn:
      'Cyber-police freeze notices routinely place a blanket debit freeze on downstream merchant or salaried accounts even when only a small disputed sum entered at Layer-2 or Layer-3. Under Sec. 106 BNSS, the police officer must report the seizure forthwith to the jurisdictional Magistrate. Affected account holders can apply to the Magistrate (or seek writ/inherent relief where cross-state notices paralyze livelihood) to restrict the hold to the disputed lien amount and release the remaining balance.',
    summaryPa:
      'ਸਾਇਬਰ ਪੁਲਿਸ ਦੇ ਨੋਟਿਸ ਅਕਸਰ ਲੇਅਰ-2 ਜਾਂ ਲੇਅਰ-3 ਦੇ ਵਪਾਰੀ/ਤਨਖ਼ਾਹ ਖਾਤਿਆਂ ਉੱਤੇ ਪੂਰਾ ਡੈਬਿਟ-ਫ੍ਰੀਜ਼ ਲਗਾ ਦਿੰਦੇ ਹਨ, ਭਾਵੇਂ ਵਿਵਾਦਤ ਰਕਮ ਬਹੁਤ ਛੋਟੀ ਹੋਵੇ. ਧਾਰਾ 106 ਬੀ.ਐਨ.ਐਸ.ਐਸ. ਹੇਠ ਪੁਲਿਸ ਨੂੰ ਤੁਰੰਤ ਮੈਜਿਸਟ੍ਰੇਟ ਨੂੰ ਰਿਪੋਰਟ ਕਰਨੀ ਹੁੰਦੀ ਹੈ. ਪ੍ਰਭਾਵਿਤ ਖਾਤਾਧਾਰਕ ਸਿਰਫ਼ ਵਿਵਾਦਤ ਰਕਮ ਉੱਤੇ ਲੀਅਨ ਰੱਖ ਕੇ ਬਾਕੀ ਖਾਤਾ ਖੋਲ੍ਹਣ (ਡੀ-ਫ੍ਰੀਜ਼) ਦੀ ਅਰਜ਼ੀ ਦੇ ਸਕਦਾ ਹੈ.',
    practicalRecordEn:
      'Always collect from the bank branch: (1) NCRP acknowledgment number, (2) investigating police station & state, (3) exact disputed lien amount, and (4) copy of the police Sec. 106 BNSS / Sec. 102 CrPC requisition email before drafting the de-freezing plea.',
    practicalRecordPa:
      'ਡੀ-ਫ੍ਰੀਜ਼ ਅਰਜ਼ੀ ਤਿਆਰ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਬੈਂਕ ਬ੍ਰਾਂਚ ਤੋਂ ਚਾਰ ਵੇਰਵੇ ਲਓ: (1) NCRP ਨੰਬਰ, (2) ਤਫ਼ਤੀਸ਼ੀ ਥਾਣਾ ਤੇ ਰਾਜ, (3) ਸਹੀ ਵਿਵਾਦਤ ਲੀਅਨ ਰਕਮ, ਅਤੇ (4) ਪੁਲਿਸ ਵੱਲੋਂ ਭੇਜੀ ਈਮੇਲ/ਨੋਟਿਸ ਦੀ ਨਕਲ.',
    checklistEn: [
      'Obtain written bank confirmation specifying the exact disputed UTR, layer number, and freeze-originating police station.',
      'Check whether the IO complied with mandatory reporting of the freeze to the Magistrate under Sec. 106(3) BNSS.',
      'Compile bona fide commercial/salary proof (GST bills, delivery receipts, bank history) showing absence of complicity.',
      'Seek lien-only restriction (holding only the disputed sum) instead of an indefinite total debit freeze.',
    ],
    checklistPa: [
      'ਬੈਂਕ ਤੋਂ ਲਿਖਤੀ ਵੇਰਵਾ ਲਓ ਕਿ ਕਿਸ UTR, ਕਿਸ ਲੇਅਰ ਅਤੇ ਕਿਸ ਥਾਣੇ ਦੇ ਨੋਟਿਸ ਉੱਤੇ ਖਾਤਾ ਫ੍ਰੀਜ਼ ਹੋਇਆ ਹੈ.',
      'ਜਾਂਚੋ ਕਿ ਤਫ਼ਤੀਸ਼ੀ ਅਧਿਕਾਰੀ ਨੇ ਧਾਰਾ 106(3) ਬੀ.ਐਨ.ਐਸ.ਐਸ. ਹੇਠ ਮੈਜਿਸਟ੍ਰੇਟ ਨੂੰ ਰਿਪੋਰਟ ਦਿੱਤੀ ਹੈ ਜਾਂ ਨਹੀਂ.',
      'ਸੱਚੇ ਵਪਾਰ ਜਾਂ ਤਨਖ਼ਾਹ ਦੇ ਸਬੂਤ (ਜੀ.ਐਸ.ਟੀ. ਬਿੱਲ, ਡਿਲਿਵਰੀ ਰਸੀਦਾਂ) ਇਕੱਠੇ ਕਰੋ.',
      'ਪੂਰੇ ਖਾਤੇ ਨੂੰ ਬੰਦ ਰੱਖਣ ਦੀ ਬਜਾਏ ਸਿਰਫ਼ ਵਿਵਾਦਤ ਰਕਮ ਉੱਤੇ ਲੀਅਨ ਸੀਮਤ ਕਰਨ ਦੀ ਮੰਗ ਕਰੋ.',
    ],
    proofQuestionsEn: [
      'Did the freezing police officer report the account seizure to the Magistrate having jurisdiction under Sec. 106(3) BNSS?',
      'What documentary proof demonstrates that the Layer-2 account holder received funds for bona fide goods or services without notice of fraud?',
    ],
    syntheticFileExcerpt: {
      recordId: 'SYNTH-P19-FIN-03',
      syntheticMarker: 'FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE',
      policeStation: 'Cyber Crime PS, Sangrur (Fictional Training Station)',
      courtForum: 'Judicial Magistrate First Class, Sangrur',
      documentTitleEn: 'Fictional Account-Freeze Lien Audit (SYNTH-P19-FIN-03)',
      documentTitlePa: 'ਨਕਲੀ ਖਾਤਾ-ਫ੍ਰੀਜ਼ ਲੀਅਨ ਜਾਂਚ (SYNTH-P19-FIN-03)',
      excerptEn:
        'Disputed credit: Rs. 45,000 via UPI Layer-2. Bank applied total debit freeze blocking Rs. 6,20,000 working capital. Magistrate application seeks restriction of lien to Rs. 45,000 on undertaking/indemnity bond.',
      excerptPa:
        'ਵਿਵਾਦਤ ਰਕਮ: 45,000 ਰੁਪਏ (ਯੂ.ਪੀ.ਆਈ. ਲੇਅਰ-2). ਬੈਂਕ ਨੇ 6,20,000 ਰੁਪਏ ਵਾਲਾ ਪੂਰਾ ਖਾਤਾ ਬੰਦ ਕਰ ਦਿੱਤਾ. ਮੈਜਿਸਟ੍ਰੇਟ ਅੱਗੇ ਅਰਜ਼ੀ ਵਿੱਚ ਸਿਰਫ਼ 45,000 ਰੁਪਏ ਉੱਤੇ ਲੀਅਨ ਰੱਖ ਕੇ ਬਾਕੀ ਰਕਮ ਚਾਲੂ ਕਰਨ ਦੀ ਮੰਗ.',
    },
    officialSourceLocator: {
      actTitle: 'Bharatiya Nagarik Suraksha Sanhita, 2023 (Act 46 of 2023)',
      sectionLocator: 'Sec. 106 (Power of police officer to seize certain property)',
      officialSourceUrl: 'https://www.indiacode.nic.in/',
      officialDomain: 'indiacode.nic.in',
      fourPartStatus: 'pending_sole_owner_4_part_verification',
      note: 'Cross-checked against cached Official Gazette CG-DL-E-25122023-250884; verify latest P&H High Court lien-restriction directions before filing.',
    },
    editorialStage: 'draft',
    precedentTreatmentStatus: 'unverified',
    filingReady: false,
  },
  {
    id: 'p19-stage-5-financial-attachment-107-bnss',
    stageNumber: 5,
    topicKey: 'financial_attachment_107_bnss',
    track: 'financial_bank_attachment',
    titleEn: 'Economic Offences & Newly Introduced Sec. 107 BNSS Property Attachment',
    titlePa: 'ਆਰਥਿਕ ਅਪਰਾਧ ਅਤੇ ਨਵੀਂ ਧਾਰਾ 107 ਬੀ.ਐਨ.ਐਸ.ਐਸ. ਸੰਪਤੀ ਕੁਰਕੀ',
    newLawProvision: 'Sec. 107 BNSS 2023 (Gazette verified)',
    oldLawProvision: 'No general CrPC 1973 equivalent (distinct from PMLA 2002 special attachment — VERIFICATION PENDING)',
    correspondenceCategory: 'newly_introduced',
    correspondenceNoteEn:
      'Sec. 107 BNSS newly empowers Magistrates to attach, forfeit, and restore proceeds of crime on an IO application approved by the SP/CP.',
    statutoryReviewStatus: 'research_lead_pending_legal_review',
    summaryEn:
      'For the first time in general criminal procedure, Sec. 107 BNSS allows an Investigating Officer—strictly with prior approval of the Superintendent of Police or Commissioner of Police—to apply to the Magistrate for attachment of property derived directly or indirectly from criminal activity. The Magistrate must issue a 14-day show-cause notice before confirming attachment (unless ex parte interim attachment is justified to prevent disposal), and may later order rateable distribution to victims.',
    summaryPa:
      'ਆਮ ਫ਼ੌਜਦਾਰੀ ਪ੍ਰਕਿਰਿਆ ਵਿੱਚ ਪਹਿਲੀ ਵਾਰ ਧਾਰਾ 107 ਬੀ.ਐਨ.ਐਸ.ਐਸ. ਤਫ਼ਤੀਸ਼ੀ ਅਧਿਕਾਰੀ ਨੂੰ—ਸਿਰਫ਼ ਐਸ.ਪੀ. ਜਾਂ ਸੀ.ਪੀ. ਦੀ ਅਗਾਊਂ ਮਨਜ਼ੂਰੀ ਨਾਲ—ਅਪਰਾਧ ਤੋਂ ਬਣੀ ਸੰਪਤੀ ਕੁਰਕ ਕਰਨ ਲਈ ਮੈਜਿਸਟ੍ਰੇਟ ਕੋਲ ਅਰਜ਼ੀ ਦੇਣ ਦੀ ਸ਼ਕਤੀ ਦਿੰਦੀ ਹੈ. ਮੈਜਿਸਟ੍ਰੇਟ 14 ਦਿਨਾਂ ਦਾ ਕਾਰਨ-ਦੱਸੋ ਨੋਟਿਸ ਜਾਰੀ ਕਰਦਾ ਹੈ ਅਤੇ ਬਾਅਦ ਵਿੱਚ ਪੀੜਤਾਂ ਨੂੰ ਰਕਮ ਵੰਡਣ ਦਾ ਹੁਕਮ ਦੇ ਸਕਦਾ ਹੈ.',
    practicalRecordEn:
      'Always audit three jurisdictional prerequisites under Sec. 107 BNSS: (1) written SP/CP prior approval, (2) nexus showing the specific asset was derived from the alleged offence rather than pre-existing lawful income, and (3) statutory 14-day show-cause opportunity.',
    practicalRecordPa:
      'ਧਾਰਾ 107 ਬੀ.ਐਨ.ਐਸ.ਐਸ. ਹੇਠ ਤਿੰਨ ਲਾਜ਼ਮੀ ਸ਼ਰਤਾਂ ਜਾਂਚੋ: (1) ਐਸ.ਪੀ./ਸੀ.ਪੀ. ਦੀ ਲਿਖਤੀ ਮਨਜ਼ੂਰੀ, (2) ਸਬੂਤ ਕਿ ਸੰਪਤੀ ਅਪਰਾਧ ਤੋਂ ਬਣੀ ਹੈ ਨਾ ਕਿ ਪੁਰਾਣੀ ਕਾਨੂੰਨੀ ਆਮਦਨ ਤੋਂ, ਅਤੇ (3) 14 ਦਿਨਾਂ ਦਾ ਕਾਰਨ-ਦੱਸੋ ਨੋਟਿਸ.',
    checklistEn: [
      'Verify written prior approval of Superintendent of Police / Commissioner of Police under Sec. 107(1) BNSS.',
      'Audit whether the alleged asset pre-dates the FIR period (defeating "derived from criminal activity" nexus).',
      'Check compliance with the 14-day show-cause notice under Sec. 107(2) BNSS and reasons recorded for any ex parte interim attachment.',
      'Distinguish general Sec. 107 BNSS Magistrate attachment from special-statute PMLA 2002 / BUDS Act proceedings (VERIFICATION PENDING).',
    ],
    checklistPa: [
      'ਧਾਰਾ 107(1) ਬੀ.ਐਨ.ਐਸ.ਐਸ. ਹੇਠ ਐਸ.ਪੀ./ਸੀ.ਪੀ. ਦੀ ਲਿਖਤੀ ਅਗਾਊਂ ਮਨਜ਼ੂਰੀ ਦੀ ਜਾਂਚ ਕਰੋ.',
      'ਵੇਖੋ ਕਿ ਕੁਰਕ ਕੀਤੀ ਜਾ ਰਹੀ ਸੰਪਤੀ ਐਫ.ਆਈ.ਆਰ. ਦੇ ਸਮੇਂ ਤੋਂ ਪਹਿਲਾਂ ਦੀ ਤਾਂ ਨਹੀਂ.',
      'ਧਾਰਾ 107(2) ਹੇਠ 14 ਦਿਨਾਂ ਦੇ ਕਾਰਨ-ਦੱਸੋ ਨੋਟਿਸ ਅਤੇ ਅੰਤਰਿਮ ਕੁਰਕੀ ਦੇ ਕਾਰਨਾਂ ਦੀ ਜਾਂਚ ਕਰੋ.',
      'ਧਾਰਾ 107 ਬੀ.ਐਨ.ਐਸ.ਐਸ. ਅਤੇ ਪੀ.ਐਮ.ਐਲ.ਏ. 2002 ਵਰਗੇ ਵਿਸ਼ੇਸ਼ ਕਾਨੂੰਨਾਂ (VERIFICATION PENDING) ਵਿੱਚ ਫ਼ਰਕ ਰੱਖੋ.',
    ],
    proofQuestionsEn: [
      'Is there documentary proof of SP/CP approval and a direct financial trail linking the attached property to the offence?',
      'Have third-party bona fide claimants (co-owners or mortgagees) been given notice to contest forfeiture?',
    ],
    syntheticFileExcerpt: {
      recordId: 'SYNTH-P19-FIN-03',
      syntheticMarker: 'FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE',
      policeStation: 'PS City Sangrur (Fictional Training Station)',
      courtForum: 'Judicial Magistrate First Class, Sangrur',
      documentTitleEn: 'Fictional Sec. 107 BNSS Attachment Objection Note (SYNTH-P19-FIN-03)',
      documentTitlePa: 'ਨਕਲੀ ਧਾਰਾ 107 ਬੀ.ਐਨ.ਐਸ.ਐਸ. ਕੁਰਕੀ ਇਤਰਾਜ਼ ਨੋਟ (SYNTH-P19-FIN-03)',
      excerptEn:
        'IO moved Sec. 107 BNSS application to attach residential plot purchased in 2018 for an alleged 2026 cyber-cheating FIR. Defence objection: (1) no SP approval annexed, (2) 2018 sale deed pre-dates alleged offence by 8 years.',
      excerptPa:
        'ਤਫ਼ਤੀਸ਼ੀ ਅਧਿਕਾਰੀ ਨੇ 2026 ਦੀ ਐਫ.ਆਈ.ਆਰ. ਵਿੱਚ 2018 ਵਿੱਚ ਖ਼ਰੀਦੇ ਪਲਾਟ ਦੀ ਧਾਰਾ 107 ਬੀ.ਐਨ.ਐਸ.ਐਸ. ਕੁਰਕੀ ਮੰਗੀ. ਬਚਾਅ ਇਤਰਾਜ਼: (1) ਐਸ.ਪੀ. ਦੀ ਮਨਜ਼ੂਰੀ ਨੱਥੀ ਨਹੀਂ, (2) 2018 ਦੀ ਰਜਿਸਟਰੀ ਅਪਰਾਧ ਤੋਂ 8 ਸਾਲ ਪਹਿਲਾਂ ਦੀ ਹੈ.',
    },
    officialSourceLocator: {
      actTitle: 'Bharatiya Nagarik Suraksha Sanhita, 2023 (Act 46 of 2023)',
      sectionLocator: 'Sec. 107(1)–(8) (Attachment, forfeiture or restoration of property)',
      officialSourceUrl: 'https://www.indiacode.nic.in/',
      officialDomain: 'indiacode.nic.in',
      fourPartStatus: 'pending_sole_owner_4_part_verification',
      note: 'Cross-checked against cached Official Gazette CG-DL-E-25122023-250884; PMLA / special economic statutes marked VERIFICATION PENDING.',
    },
    editorialStage: 'draft',
    precedentTreatmentStatus: 'unverified',
    filingReady: false,
  },
  {
    id: 'p19-stage-6-punjab-travel-immigration-regulatory',
    stageNumber: 6,
    topicKey: 'punjab_travel_regulatory',
    track: 'punjab_special_statutes',
    titleEn: 'Punjab Travel Professionals Regulation, Mining & Food/Drug Inspector Files',
    titlePa: 'ਪੰਜਾਬ ਟਰੈਵਲ ਪ੍ਰੋਫੈਸ਼ਨਲਜ਼ ਐਕਟ, ਮਾਈਨਿੰਗ ਅਤੇ ਫੂਡ/ਡਰੱਗ ਇੰਸਪੈਕਟਰ ਫਾਈਲਾਂ',
    newLawProvision: 'Punjab Travel Professionals’ Regulation Act, 2014 & Sectoral Regulatory Acts (VERIFICATION PENDING)',
    oldLawProvision: 'Emigration Act, 1983; Mines & Minerals (DR) Act, 1957; Drugs & Cosmetics Act, 1940; FSSA 2006 (VERIFICATION PENDING)',
    correspondenceCategory: 'partial_correspondence',
    correspondenceNoteEn:
      'State travel-agent regulation operates alongside central immigration and criminal cheating statutes; verify exact complaint vs FIR cognizance rules (VERIFICATION PENDING).',
    statutoryReviewStatus: 'research_lead_pending_legal_review',
    summaryEn:
      'Punjab district courts frequently encounter three specialized regulatory clusters: (1) immigration / travel-agent disputes under the Punjab Travel Professionals’ Regulation Act, 2014 (distinguishing state licence violations from central Emigration Act offences and bona fide visa refusals) [Title note: official Sangrur district (Government of Punjab) material states that the Punjab Prevention of Human Smuggling Act, 2012 (Punjab Act No. 2 of 2013) was renamed the Punjab Travel Professionals Regulation Act, 2014, and a 16 September 2014 notification renamed the 2013 Rules as the Travel Professionals’ Regulation Rules. A reference to a "2012 (Act 2 of 2013)" travel law therefore points to the earlier title and to the Act number of the predecessor Act. The renaming amendment of the Act itself was not retrieved: VERIFICATION PENDING — official primary source retrieval pending. Draft — Legal Verification Pending.], (2) illegal mining complaints under the MMDR Act (where cognizance restrictions on police reports vs authorized-officer complaints require careful audit), and (3) Food Safety / Drugs & Cosmetics inspector files turning on statutory sampling timelines and re-testing rights.',
    summaryPa:
      'ਪੰਜਾਬ ਦੀਆਂ ਜ਼ਿਲ੍ਹਾ ਅਦਾਲਤਾਂ ਵਿੱਚ ਤਿੰਨ ਵਿਸ਼ੇਸ਼ ਰੈਗੂਲੇਟਰੀ ਮਾਮਲੇ ਆਮ ਹਨ: (1) ਪੰਜਾਬ ਟਰੈਵਲ ਪ੍ਰੋਫੈਸ਼ਨਲਜ਼ ਰੈਗੂਲੇਸ਼ਨ ਐਕਟ, 2014 (ਸਟੇਟ ਲਾਇਸੰਸ ਅਤੇ ਕੇਂਦਰੀ ਇਮੀਗ੍ਰੇਸ਼ਨ ਐਕਟ ਵਿੱਚ ਫ਼ਰਕ), (2) [ਨਾਂ ਬਾਰੇ ਨੋਟ: ਸੰਗਰੂਰ ਜ਼ਿਲ੍ਹੇ (ਪੰਜਾਬ ਸਰਕਾਰ) ਦੀ ਅਧਿਕਾਰਤ ਸਮੱਗਰੀ ਦੱਸਦੀ ਹੈ ਕਿ ਪੰਜਾਬ ਪ੍ਰੀਵੈਨਸ਼ਨ ਆਫ਼ ਹਿਊਮਨ ਸਮਗਲਿੰਗ ਐਕਟ, 2012 (ਪੰਜਾਬ ਐਕਟ ਨੰ. 2 ਆਫ਼ 2013) ਦਾ ਨਾਂ ਬਦਲ ਕੇ ਪੰਜਾਬ ਟਰੈਵਲ ਪ੍ਰੋਫੈਸ਼ਨਲਜ਼ ਰੈਗੂਲੇਸ਼ਨ ਐਕਟ, 2014 ਰੱਖਿਆ ਗਿਆ. ਇਸ ਲਈ "2012 (ਐਕਟ 2 ਆਫ਼ 2013)" ਦਾ ਹਵਾਲਾ ਪਹਿਲਾਂ ਵਾਲੇ ਨਾਂ ਅਤੇ ਪਹਿਲੇ ਐਕਟ ਦੇ ਨੰਬਰ ਵੱਲ ਇਸ਼ਾਰਾ ਕਰਦਾ ਹੈ. ਨਾਂ ਬਦਲਣ ਵਾਲੀ ਸੋਧ ਦੀ ਅਧਿਕਾਰਤ ਕਾਪੀ ਨਹੀਂ ਮਿਲੀ: VERIFICATION PENDING — official primary source retrieval pending. ਖਰੜਾ — ਕਾਨੂੰਨੀ ਤਸਦੀਕ ਬਾਕੀ.] ਗ਼ੈਰ-ਕਾਨੂੰਨੀ ਮਾਈਨਿੰਗ (ਅਧਿਕਾਰਤ ਅਧਿਕਾਰੀ ਦੀ ਸ਼ਿਕਾਇਤ ਬਨਾਮ ਪੁਲਿਸ ਰਿਪੋਰਟ), ਅਤੇ (3) ਫੂਡ ਸੇਫ਼ਟੀ/ਡਰੱਗ ਇੰਸਪੈਕਟਰ ਫਾਈਲਾਂ ਵਿੱਚ ਸੈਂਪਲਿੰਗ ਸਮਾਂ-ਸੀਮਾ ਅਤੇ ਰੀ-ਟੈਸਟਿੰਗ ਅਧਿਕਾਰ.',
    practicalRecordEn:
      'In every special regulatory file, check first whether the statute requires a written complaint by an authorized officer (rather than a routine police FIR/challan) before the Magistrate can take cognizance (VERIFICATION PENDING).',
    practicalRecordPa:
      'ਹਰ ਵਿਸ਼ੇਸ਼ ਰੈਗੂਲੇਟਰੀ ਫਾਈਲ ਵਿੱਚ ਸਭ ਤੋਂ ਪਹਿਲਾਂ ਜਾਂਚੋ ਕਿ ਕਾਨੂੰਨ ਹੇਠ ਮੈਜਿਸਟ੍ਰੇਟ ਵੱਲੋਂ ਸੰਗਿਆਨ ਲੈਣ ਲਈ ਅਧਿਕਾਰਤ ਅਧਿਕਾਰੀ ਦੀ ਲਿਖਤੀ ਸ਼ਿਕਾਇਤ ਲਾਜ਼ਮੀ ਹੈ ਜਾਂ ਪੁਲਿਸ ਚਲਾਨ (VERIFICATION PENDING).',
    checklistEn: [
      'Check licensing status under the Punjab Travel Professionals’ Regulation Act, 2014 and verify whether payment receipts and visa-rejection letters show civil dispute vs cheating (VERIFICATION PENDING).',
      'In mining, drugs, or food-safety matters, verify authorized-officer complaint requirements and statutory re-analysis timelines (VERIFICATION PENDING).',
      'Check whether an independent BNS theft/cheating offence is validly made out alongside the special-statute bar.',
      'Keep administrative licence-suspension appeals distinct from criminal trial proceedings.',
    ],
    checklistPa: [
      'ਪੰਜਾਬ ਟਰੈਵਲ ਪ੍ਰੋਫੈਸ਼ਨਲਜ਼ ਐਕਟ, 2014 ਹੇਠ ਲਾਇਸੰਸ ਸਥਿਤੀ ਅਤੇ ਵੀਜ਼ਾ ਰਸੀਦਾਂ ਦੀ ਜਾਂਚ ਕਰੋ (VERIFICATION PENDING).',
      'ਮਾਈਨਿੰਗ, ਡਰੱਗ ਜਾਂ ਫੂਡ ਸੇਫ਼ਟੀ ਕੇਸਾਂ ਵਿੱਚ ਅਧਿਕਾਰਤ ਅਧਿਕਾਰੀ ਦੀ ਸ਼ਿਕਾਇਤ ਅਤੇ ਰੀ-ਟੈਸਟ ਸਮਾਂ-ਸੀਮਾ (VERIFICATION PENDING) ਪਰਖੋ.',
      'ਜਾਂਚੋ ਕਿ ਵਿਸ਼ੇਸ਼ ਕਾਨੂੰਨ ਤੋਂ ਇਲਾਵਾ ਬੀ.ਐਨ.ਐਸ. ਚੋਰੀ ਜਾਂ ਧੋਖਾਧੜੀ ਦੇ ਵੱਖਰੇ ਤੱਤ ਬਣਦੇ ਹਨ ਜਾਂ ਨਹੀਂ.',
      'ਪ੍ਰਸ਼ਾਸਕੀ ਲਾਇਸੰਸ ਰੱਦ ਕਰਨ ਦੀ ਅਪੀਲ ਅਤੇ ਫ਼ੌਜਦਾਰੀ ਮੁਕੱਦਮੇ ਨੂੰ ਵੱਖਰਾ ਰੱਖੋ.',
    ],
    proofQuestionsEn: [
      'Does the special statute bar Magistrate cognizance except on a complaint in writing by an authorized public officer?',
      'Was the accused given timely statutory notice and sample portion to exercise the right of re-testing before shelf-life expiry?',
    ],
    syntheticFileExcerpt: {
      recordId: 'SYNTH-P19-TRV-04',
      syntheticMarker: 'FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE',
      policeStation: 'PS City Sangrur (Fictional Training Station)',
      courtForum: 'Judicial Magistrate First Class, Sangrur',
      documentTitleEn: 'Fictional Travel-Agent Licence & Payment Audit (SYNTH-P19-TRV-04)',
      documentTitlePa: 'ਨਕਲੀ ਟਰੈਵਲ ਏਜੰਟ ਲਾਇਸੰਸ ਅਤੇ ਭੁਗਤਾਨ ਜਾਂਚ (SYNTH-P19-TRV-04)',
      excerptEn:
        'Complainant alleges Rs. 4,50,000 paid for overseas study visa. Audit notes: consultancy held valid Punjab district licence on payment date, embassy refusal letter cites insufficient IELTS score, and refund clause is documented in written agreement.',
      excerptPa:
        'ਸ਼ਿਕਾਇਤਕਰਤਾ ਨੇ ਵਿਦੇਸ਼ ਸਟੱਡੀ ਵੀਜ਼ਾ ਲਈ 4,50,000 ਰੁਪਏ ਦੇਣ ਦਾ ਦੋਸ਼ ਲਾਇਆ. ਜਾਂਚ: ਭੁਗਤਾਨ ਵੇਲੇ ਪੰਜਾਬ ਜ਼ਿਲ੍ਹਾ ਲਾਇਸੰਸ ਵੈਧ ਸੀ, ਅੰਬੈਸੀ ਇਨਕਾਰ ਪੱਤਰ ਵਿੱਚ IELTS ਸਕੋਰ ਘੱਟ ਦੱਸਿਆ ਗਿਆ ਅਤੇ ਲਿਖਤੀ ਇਕਰਾਰਨਾਮੇ ਵਿੱਚ ਰਿਫੰਡ ਸ਼ਰਤ ਮੌਜੂਦ ਹੈ.',
    },
    officialSourceLocator: {
      actTitle: 'Punjab Travel Professionals’ Regulation Act, 2014 & Sectoral Regulatory Acts',
      sectionLocator: 'State Rules & Cognizance Provisions (VERIFICATION PENDING)',
      officialSourceUrl: 'https://www.indiacode.nic.in/',
      officialDomain: 'indiacode.nic.in',
      fourPartStatus: 'pending_sole_owner_4_part_verification',
      note: 'Unretrieved Punjab state rules and sectoral notifications are explicitly flagged VERIFICATION PENDING.',
    },
    editorialStage: 'draft',
    precedentTreatmentStatus: 'unverified',
    filingReady: false,
  },
  {
    id: 'p19-stage-7-bail-jurisdiction-phhc',
    stageNumber: 7,
    topicKey: 'bail_jurisdiction_phhc',
    track: 'jurisdiction_high_court',
    titleEn: 'Bail, Territorial Jurisdiction & P&H High Court Remedies (Sec. 528 BNSS)',
    titlePa: 'ਜ਼ਮਾਨਤ, ਖੇਤਰੀ ਅਧਿਕਾਰ-ਖੇਤਰ ਅਤੇ ਪੰਜਾਬ ਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ ਉਪਚਾਰ (ਧਾਰਾ 528 ਬੀ.ਐਨ.ਐਸ.ਐਸ.)',
    newLawProvision: 'Sec. 482, Sec. 483 & Sec. 528 BNSS 2023 (Gazette verified)',
    oldLawProvision: 'Sec. 438, Sec. 439 & Sec. 482 CrPC 1973',
    correspondenceCategory: 'equivalent',
    correspondenceNoteEn:
      'Anticipatory bail (Sec. 482 BNSS), regular bail (Sec. 483 BNSS), and High Court inherent quashing power (Sec. 528 BNSS) preserve the core CrPC remedies.',
    statutoryReviewStatus: 'standard_reference_pending_legal_review',
    summaryEn:
      'Cyber and economic-offence files frequently span multiple districts and states. Map territorial jurisdiction, check whether custodial interrogation is genuinely required when all evidence is documentary/electronic (bank ledgers and CDRs already with the police), and prepare structured petitions before the Sessions Court (Sangrur) or Punjab & Haryana High Court (Chandigarh) for anticipatory bail (Sec. 482 BNSS), regular bail (Sec. 483 BNSS), or quashing of civil disputes dressed as criminal offences (Sec. 528 BNSS).',
    summaryPa:
      'ਸਾਇਬਰ ਅਤੇ ਆਰਥਿਕ ਅਪਰਾਧਾਂ ਦੀਆਂ ਫਾਈਲਾਂ ਅਕਸਰ ਕਈ ਜ਼ਿਲ੍ਹਿਆਂ ਤੇ ਰਾਜਾਂ ਵਿੱਚ ਫੈਲੀਆਂ ਹੁੰਦੀਆਂ ਹਨ. ਖੇਤਰੀ ਅਧਿਕਾਰ-ਖੇਤਰ ਦੀ ਜਾਂਚ ਕਰੋ, ਵੇਖੋ ਕਿ ਜਿੱਥੇ ਸਾਰਾ ਸਬੂਤ ਦਸਤਾਵੇਜ਼ੀ/ਇਲੈਕਟ੍ਰਾਨਿਕ ਹੈ ਉੱਥੇ ਹਿਰਾਸਤੀ ਪੁੱਛਗਿੱਛ ਜ਼ਰੂਰੀ ਹੈ ਜਾਂ ਨਹੀਂ, ਅਤੇ ਸੰਗਰੂਰ ਸੈਸ਼ਨ ਕੋਰਟ ਜਾਂ ਪੰਜਾਬ ਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ ਵਿੱਚ ਧਾਰਾ 482, 483 ਜਾਂ 528 ਬੀ.ਐਨ.ਐਸ.ਐਸ. ਹੇਠ ਅਰਜ਼ੀ ਤਿਆਰ ਕਰੋ.',
    practicalRecordEn:
      'PENDING LOCAL VERIFICATION: Confirm current Punjab & Haryana High Court e-filing checklist, Sangrur Sessions anticipatory-bail roster, and transit-bail practice for out-of-state cyber FIRs before filing.',
    practicalRecordPa:
      'PENDING LOCAL VERIFICATION: ਦਾਇਰ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਪੰਜਾਬ ਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ ਦੀ ਈ-ਫਾਈਲਿੰਗ ਸੂਚੀ, ਸੰਗਰੂਰ ਸੈਸ਼ਨ ਕੋਰਟ ਜ਼ਮਾਨਤ ਰੋਸਟਰ ਅਤੇ ਦੂਜੇ ਰਾਜ ਦੀ ਸਾਇਬਰ ਐਫ.ਆਈ.ਆਰ. ਵਿੱਚ ਟਰਾਂਜ਼ਿਟ ਜ਼ਮਾਨਤ ਅਭਿਆਸ ਸਥਾਨਕ ਤੌਰ ਉੱਤੇ ਤਸਦੀਕ ਕਰੋ.',
    checklistEn: [
      'Check if statutory bail restrictions under special acts (if invoked) apply or if general BNSS Sec. 482/483 standards govern.',
      'Highlight documentary/electronic nature of evidence and accused cooperation with Sec. 35(3) BNSS notice.',
      'For Sec. 528 BNSS quashing, separate predominantly civil/commercial breaches or settlement-eligible disputes from non-compoundable serious economic frauds.',
      'Verify Sangrur Sessions & P&H High Court filing/affidavit formalities locally (PENDING LOCAL VERIFICATION).',
    ],
    checklistPa: [
      'ਜਾਂਚੋ ਕਿ ਕਿਸੇ ਵਿਸ਼ੇਸ਼ ਕਾਨੂੰਨ ਦੀ ਸਖ਼ਤ ਜ਼ਮਾਨਤ ਸ਼ਰਤ ਲਾਗੂ ਹੁੰਦੀ ਹੈ ਜਾਂ ਆਮ ਧਾਰਾ 482/483 ਬੀ.ਐਨ.ਐਸ.ਐਸ..',
      'ਸਬੂਤ ਦੇ ਦਸਤਾਵੇਜ਼ੀ/ਇਲੈਕਟ੍ਰਾਨਿਕ ਸਰੂਪ ਅਤੇ ਧਾਰਾ 35(3) ਬੀ.ਐਨ.ਐਸ.ਐਸ. ਨੋਟਿਸ ਵਿੱਚ ਸਹਿਯੋਗ ਨੂੰ ਉਜਾਗਰ ਕਰੋ.',
      'ਧਾਰਾ 528 ਬੀ.ਐਨ.ਐਸ.ਐਸ. ਕੁਐਸ਼ਿੰਗ ਵਿੱਚ ਦੀਵਾਨੀ ਵਿਵਾਦ ਅਤੇ ਸਮਝੌਤਾ-ਯੋਗ ਮਾਮਲਿਆਂ ਨੂੰ ਗੰਭੀਰ ਆਰਥਿਕ ਧੋਖਾਧੜੀ ਤੋਂ ਵੱਖਰਾ ਦਰਸਾਓ.',
      'ਸੰਗਰੂਰ ਸੈਸ਼ਨ ਅਤੇ ਹਾਈ ਕੋਰਟ ਦੀਆਂ ਫਾਈਲਿੰਗ ਰਸਮਾਂ ਸਥਾਨਕ ਤੌਰ ਉੱਤੇ ਤਸਦੀਕ ਕਰੋ (PENDING LOCAL VERIFICATION).',
    ],
    proofQuestionsEn: [
      'If all bank statements and server logs are already in official custody under Sec. 94 BNSS, what specific ground justifies custodial interrogation?',
      'Does the FIR face a jurisdictional or statutory-sanction bar warranting High Court intervention under Sec. 528 BNSS?',
    ],
    syntheticFileExcerpt: {
      recordId: 'SYNTH-P19-TRV-04',
      syntheticMarker: 'FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE',
      policeStation: 'PS City Sangrur (Fictional Training Station)',
      courtForum: 'Punjab & Haryana High Court, Chandigarh (PENDING LOCAL VERIFICATION)',
      documentTitleEn: 'Fictional Sec. 528 BNSS Quashing Synopsis Checklist (SYNTH-P19-TRV-04)',
      documentTitlePa: 'ਨਕਲੀ ਧਾਰਾ 528 ਬੀ.ਐਨ.ਐਸ.ਐਸ. ਕੁਐਸ਼ਿੰਗ ਸੂਚੀ (SYNTH-P19-TRV-04)',
      excerptEn:
        'Synopsis notes: (1) written commercial agreement & bank refund offer pre-date FIR, (2) accused joined investigation on Sec. 35(3) BNSS notice, (3) entire trail is documentary. Local registry rules marked PENDING LOCAL VERIFICATION.',
      excerptPa:
        'ਸੰਖੇਪ ਨੋਟ: (1) ਲਿਖਤੀ ਵਪਾਰਕ ਇਕਰਾਰਨਾਮਾ ਅਤੇ ਬੈਂਕ ਰਿਫੰਡ ਪੇਸ਼ਕਸ਼ ਐਫ.ਆਈ.ਆਰ. ਤੋਂ ਪਹਿਲਾਂ ਦੀ ਹੈ, (2) ਮੁਲਜ਼ਮ ਧਾਰਾ 35(3) ਨੋਟਿਸ ਉੱਤੇ ਤਫ਼ਤੀਸ਼ ਵਿੱਚ ਸ਼ਾਮਲ ਹੋਇਆ, (3) ਸਾਰਾ ਰਿਕਾਰਡ ਦਸਤਾਵੇਜ਼ੀ ਹੈ (ਸਥਾਨਕ ਰਜਿਸਟਰੀ ਨਿਯਮ: PENDING LOCAL VERIFICATION).',
    },
    officialSourceLocator: {
      actTitle: 'Bharatiya Nagarik Suraksha Sanhita, 2023 (Act 46 of 2023)',
      sectionLocator: 'Sec. 482, Sec. 483 & Sec. 528 BNSS 2023',
      officialSourceUrl: 'https://highcourtchd.gov.in/',
      officialDomain: 'highcourtchd.gov.in',
      fourPartStatus: 'pending_sole_owner_4_part_verification',
      note: 'Cross-checked Sec. 528 BNSS against cached Official Gazette CG-DL-E-25122023-250884; High Court filing rules marked PENDING LOCAL VERIFICATION.',
    },
    editorialStage: 'draft',
    precedentTreatmentStatus: 'unverified',
    filingReady: false,
  },
];

export const PHASE19_ASSESSMENT_QUESTIONS: Phase19AssessmentQuestion[] = [
  {
    id: 'p19-q1-bnss-107',
    stageId: 'p19-stage-5-financial-attachment-107-bnss',
    promptEn:
      'Before an Investigating Officer can move the Magistrate to attach alleged proceeds of crime under newly introduced Sec. 107 BNSS, whose prior approval is statutorily required?',
    promptPa:
      'ਨਵੀਂ ਧਾਰਾ 107 ਬੀ.ਐਨ.ਐਸ.ਐਸ. ਹੇਠ ਅਪਰਾਧ ਤੋਂ ਬਣੀ ਸੰਪਤੀ ਕੁਰਕ ਕਰਨ ਲਈ ਮੈਜਿਸਟ੍ਰੇਟ ਕੋਲ ਅਰਜ਼ੀ ਦੇਣ ਤੋਂ ਪਹਿਲਾਂ ਕਿਸ ਦੀ ਅਗਾਊਂ ਮਨਜ਼ੂਰੀ ਲਾਜ਼ਮੀ ਹੈ?',
    options: [
      {
        id: 'a',
        labelEn: 'Superintendent of Police or Commissioner of Police.',
        labelPa: 'ਸੁਪਰਡੈਂਟ ਆਫ਼ ਪੁਲਿਸ (SP) ਜਾਂ ਕਮਿਸ਼ਨਰ ਆਫ਼ ਪੁਲਿਸ (CP).',
      },
      {
        id: 'b',
        labelEn: 'The bank branch manager alone.',
        labelPa: 'ਸਿਰਫ਼ ਬੈਂਕ ਬ੍ਰਾਂਚ ਮੈਨੇਜਰ.',
      },
      {
        id: 'c',
        labelEn: 'No approval is needed; any constable may attach immovable property directly.',
        labelPa: 'ਕੋਈ ਮਨਜ਼ੂਰੀ ਨਹੀਂ ਚਾਹੀਦੀ; ਕੋਈ ਵੀ ਕਾਂਸਟੇਬਲ ਸਿੱਧੀ ਕੁਰਕੀ ਕਰ ਸਕਦਾ ਹੈ.',
      },
      {
        id: 'd',
        labelEn: 'The complainant’s advocate.',
        labelPa: 'ਸ਼ਿਕਾਇਤਕਰਤਾ ਦਾ ਵਕੀਲ.',
      },
    ],
    correctOptionId: 'a',
    statutoryRef: 'Sec. 107(1) BNSS 2023 (Gazette verified)',
    rationaleEn:
      'Sec. 107(1) BNSS expressly requires approval of the Superintendent of Police or Commissioner of Police before applying to the Court/Magistrate.',
    rationalePa:
      'ਧਾਰਾ 107(1) ਬੀ.ਐਨ.ਐਸ.ਐਸ. ਸਪੱਸ਼ਟ ਤੌਰ ਉੱਤੇ ਅਦਾਲਤ ਵਿੱਚ ਅਰਜ਼ੀ ਦੇਣ ਤੋਂ ਪਹਿਲਾਂ ਐਸ.ਪੀ. ਜਾਂ ਸੀ.ਪੀ. ਦੀ ਮਨਜ਼ੂਰੀ ਲਾਜ਼ਮੀ ਕਰਦੀ ਹੈ.',
  },
  {
    id: 'p19-q2-bsa-63',
    stageId: 'p19-stage-3-electronic-records-63-bsa',
    promptEn:
      'What key elements must counsel check in a Sec. 63 BSA 2023 Schedule certificate accompanying electronic bank/telecom printouts?',
    promptPa:
      'ਇਲੈਕਟ੍ਰਾਨਿਕ ਬੈਂਕ ਜਾਂ ਟੈਲੀਕਾਮ ਪ੍ਰਿੰਟਆਊਟ ਨਾਲ ਲੱਗੇ ਧਾਰਾ 63 ਬੀ.ਐਸ.ਏ. 2023 ਸਰਟੀਫਿਕੇਟ ਵਿੱਚ ਵਕੀਲ ਨੂੰ ਕਿਹੜੇ ਮੁੱਖ ਤੱਤ ਜਾਂਚਣੇ ਚਾਹੀਦੇ ਹਨ?',
    options: [
      {
        id: 'a',
        labelEn: 'Device details, hash value, Part A signature by the person in control, and Part B expert signature.',
        labelPa: 'ਡਿਵਾਈਸ ਵੇਰਵਾ, ਹੈਸ਼ ਵੈਲਿਊ, ਭਾਗ A ਵਿੱਚ ਜ਼ਿੰਮੇਵਾਰ ਵਿਅਕਤੀ ਦੇ ਦਸਤਖ਼ਤ ਅਤੇ ਭਾਗ B ਵਿੱਚ ਮਾਹਿਰ ਦੇ ਦਸਤਖ਼ਤ.',
      },
      {
        id: 'b',
        labelEn: 'Only an unsigned screenshot from a complainant’s phone.',
        labelPa: 'ਸਿਰਫ਼ ਸ਼ਿਕਾਇਤਕਰਤਾ ਦੇ ਫ਼ੋਨ ਦਾ ਬਿਨਾਂ ਦਸਤਖ਼ਤ ਵਾਲਾ ਸਕ੍ਰੀਨਸ਼ਾਟ.',
      },
      {
        id: 'c',
        labelEn: 'A verbal assurance from the Investigating Officer.',
        labelPa: 'ਤਫ਼ਤੀਸ਼ੀ ਅਧਿਕਾਰੀ ਦਾ ਜ਼ੁਬਾਨੀ ਭਰੋਸਾ.',
      },
      {
        id: 'd',
        labelEn: 'Sec. 63 BSA abolished certificates for all secondary electronic records.',
        labelPa: 'ਧਾਰਾ 63 ਬੀ.ਐਸ.ਏ. ਨੇ ਸਾਰੇ ਇਲੈਕਟ੍ਰਾਨਿਕ ਸਰਟੀਫਿਕੇਟ ਖ਼ਤਮ ਕਰ ਦਿੱਤੇ ਹਨ.',
      },
    ],
    correctOptionId: 'a',
    statutoryRef: 'Sec. 63 & Schedule BSA 2023 (Gazette verified)',
    rationaleEn:
      'Sec. 63 BSA requires Schedule certification identifying the device and hash value, signed by both the person in charge (Part A) and an expert (Part B).',
    rationalePa:
      'ਧਾਰਾ 63 ਬੀ.ਐਸ.ਏ. ਹੇਠ ਡਿਵਾਈਸ ਵੇਰਵਾ, ਹੈਸ਼ ਵੈਲਿਊ ਅਤੇ ਭਾਗ A ਤੇ ਭਾਗ B ਦੇ ਦਸਤਖ਼ਤ ਜ਼ਰੂਰੀ ਹਨ.',
  },
  {
    id: 'p19-q3-bank-freeze',
    stageId: 'p19-stage-4-bank-freeze-106-bnss',
    promptEn:
      'A Layer-2 merchant account with Rs. 6,20,000 balance faces a blanket debit freeze over a Rs. 45,000 disputed UPI credit. What is the standard primary remedy?',
    promptPa:
      '6,20,000 ਰੁਪਏ ਬੈਲੇਂਸ ਵਾਲੇ ਲੇਅਰ-2 ਵਪਾਰੀ ਖਾਤੇ ਉੱਤੇ 45,000 ਰੁਪਏ ਦੀ ਵਿਵਾਦਤ ਯੂ.ਪੀ.ਆਈ. ਰਕਮ ਕਾਰਨ ਪੂਰਾ ਡੈਬਿਟ-ਫ੍ਰੀਜ਼ ਲੱਗਾ ਹੈ. ਮੁੱਖ ਕਾਨੂੰਨੀ ਉਪਚਾਰ ਕੀ ਹੈ?',
    options: [
      {
        id: 'a',
        labelEn: 'Apply to restrict the hold to the Rs. 45,000 disputed lien amount and de-freeze the remaining balance.',
        labelPa: 'ਸਿਰਫ਼ 45,000 ਰੁਪਏ ਦੀ ਵਿਵਾਦਤ ਰਕਮ ਉੱਤੇ ਲੀਅਨ ਸੀਮਤ ਕਰਕੇ ਬਾਕੀ ਖਾਤਾ ਡੀ-ਫ੍ਰੀਜ਼ ਕਰਵਾਉਣ ਦੀ ਅਰਜ਼ੀ ਦੇਣੀ.',
      },
      {
        id: 'b',
        labelEn: 'Forfeit all Rs. 6,20,000 immediately to the complainant without inquiry.',
        labelPa: 'ਬਿਨਾਂ ਜਾਂਚ ਦੇ ਸਾਰੇ 6,20,000 ਰੁਪਏ ਸ਼ਿਕਾਇਤਕਰਤਾ ਨੂੰ ਦੇ ਦੇਣੇ.',
      },
      {
        id: 'c',
        labelEn: 'Wait until final criminal acquittal years later before moving any court.',
        labelPa: 'ਸਾਲਾਂ ਬਾਅਦ ਮੁਕੱਦਮੇ ਦੇ ਫ਼ੈਸਲੇ ਤੱਕ ਕੋਈ ਅਰਜ਼ੀ ਨਾ ਦੇਣੀ.',
      },
      {
        id: 'd',
        labelEn: 'File an MACT claim petition under Sec. 166 MV Act.',
        labelPa: 'ਧਾਰਾ 166 ਐਮ.ਵੀ. ਐਕਟ ਹੇਠ ਐਮ.ਏ.ਸੀ.ਟੀ. ਪਟੀਸ਼ਨ ਦਾਇਰ ਕਰਨੀ.',
      },
    ],
    correctOptionId: 'a',
    statutoryRef: 'Sec. 106 BNSS 2023 (Gazette verified)',
    rationaleEn:
      'Restricting the lien to the disputed amount protects the investigation while preventing disproportionate destruction of an innocent merchant’s working capital.',
    rationalePa:
      'ਸਿਰਫ਼ ਵਿਵਾਦਤ ਰਕਮ ਉੱਤੇ ਲੀਅਨ ਰੱਖਣ ਨਾਲ ਤਫ਼ਤੀਸ਼ ਵੀ ਸੁਰੱਖਿਅਤ ਰਹਿੰਦੀ ਹੈ ਅਤੇ ਵਪਾਰੀ ਦਾ ਬਾਕੀ ਕਾਰੋਬਾਰ ਵੀ ਨਹੀਂ ਰੁਕਦਾ.',
  },
  {
    id: 'p19-q4-bnss-94',
    stageId: 'p19-stage-3-electronic-records-63-bsa',
    promptEn:
      'Which BNSS 2023 provision specifically empowers a Court or officer in charge of a police station to summon production of electronic communications and communication devices?',
    promptPa:
      'ਬੀ.ਐਨ.ਐਸ.ਐਸ. 2023 ਦੀ ਕਿਹੜੀ ਧਾਰਾ ਅਦਾਲਤ ਜਾਂ ਥਾਣਾ ਮੁਖੀ ਨੂੰ ਇਲੈਕਟ੍ਰਾਨਿਕ ਸੰਚਾਰ ਅਤੇ ਡਿਵਾਈਸ ਪੇਸ਼ ਕਰਵਾਉਣ ਦੀ ਸ਼ਕਤੀ ਦਿੰਦੀ ਹੈ?',
    options: [
      {
        id: 'a',
        labelEn: 'Sec. 94 BNSS (corresponding to Sec. 91 CrPC)',
        labelPa: 'ਧਾਰਾ 94 ਬੀ.ਐਨ.ਐਸ.ਐਸ. (ਪੁਰਾਣੀ ਧਾਰਾ 91 ਸੀ.ਆਰ.ਪੀ.ਸੀ.)',
      },
      {
        id: 'b',
        labelEn: 'Sec. 281 BNS',
        labelPa: 'ਧਾਰਾ 281 ਬੀ.ਐਨ.ਐਸ.',
      },
      {
        id: 'c',
        labelEn: 'Sec. 497 BNSS',
        labelPa: 'ਧਾਰਾ 497 ਬੀ.ਐਨ.ਐਸ.ਐਸ.',
      },
      {
        id: 'd',
        labelEn: 'Sec. 106 BNS',
        labelPa: 'ਧਾਰਾ 106 ਬੀ.ਐਨ.ਐਸ.',
      },
    ],
    correctOptionId: 'a',
    statutoryRef: 'Sec. 94(1) BNSS 2023 (Gazette verified)',
    rationaleEn:
      'Sec. 94(1) BNSS expands former Sec. 91 CrPC to explicitly include electronic communications and communication devices.',
    rationalePa:
      'ਧਾਰਾ 94(1) ਬੀ.ਐਨ.ਐਸ.ਐਸ. ਨੇ ਪੁਰਾਣੀ ਧਾਰਾ 91 ਸੀ.ਆਰ.ਪੀ.ਸੀ. ਵਿੱਚ ਇਲੈਕਟ੍ਰਾਨਿਕ ਸੰਚਾਰ ਅਤੇ ਡਿਵਾਈਸ ਸਪੱਸ਼ਟ ਤੌਰ ਉੱਤੇ ਸ਼ਾਮਲ ਕੀਤੇ ਹਨ.',
  },
  {
    id: 'p19-q5-special-sanction',
    stageId: 'p19-stage-1-punjab-excise-gambling-arms',
    promptEn:
      'In Punjab Excise and Arms Act recovery files, which procedural defect most commonly undermines the prosecution’s link evidence?',
    promptPa:
      'ਪੰਜਾਬ ਆਬਕਾਰੀ ਅਤੇ ਅਸਲਾ ਐਕਟ ਦੀਆਂ ਬਰਾਮਦਗੀ ਫਾਈਲਾਂ ਵਿੱਚ ਕਿਹੜੀ ਪ੍ਰਕਿਰਿਆਤਮਕ ਕਮੀ ਅਕਸਰ ਇਸਤਗਾਸਾ ਦੇ ਲਿੰਕ-ਸਬੂਤ ਨੂੰ ਕਮਜ਼ੋਰ ਕਰਦੀ ਹੈ?',
    options: [
      {
        id: 'a',
        labelEn: 'Missing Sec. 105 BNSS audio-video seizure record, unexplained sample-dispatch delay, or absent District Magistrate sanction under Arms Act.',
        labelPa: 'ਧਾਰਾ 105 ਬੀ.ਐਨ.ਐਸ.ਐਸ. ਵੀਡੀਓਗ੍ਰਾਫੀ ਦੀ ਗ਼ੈਰ-ਹਾਜ਼ਰੀ, ਸੈਂਪਲ ਭੇਜਣ ਵਿੱਚ ਬੇਵਜ੍ਹਾ ਦੇਰੀ, ਜਾਂ ਅਸਲਾ ਐਕਟ ਹੇਠ ਜ਼ਿਲ੍ਹਾ ਮੈਜਿਸਟ੍ਰੇਟ ਦੀ ਮਨਜ਼ੂਰੀ ਨਾ ਹੋਣੀ.',
      },
      {
        id: 'b',
        labelEn: 'Filing the case in English instead of Latin.',
        labelPa: 'ਕੇਸ ਲਾਤੀਨੀ ਦੀ ਬਜਾਏ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਦਾਇਰ ਕਰਨਾ.',
      },
      {
        id: 'c',
        labelEn: 'Preserving intact Form M-29 seal impressions.',
        labelPa: 'ਫਾਰਮ M-29 ਸੀਲ ਨਿਸ਼ਾਨ ਸੁਰੱਖਿਅਤ ਰੱਖਣਾ.',
      },
      {
        id: 'd',
        labelEn: 'Examining independent public witnesses promptly.',
        labelPa: 'ਸੁਤੰਤਰ ਜਨਤਕ ਗਵਾਹਾਂ ਦੀ ਸਮੇਂ ਸਿਰ ਗਵਾਹੀ ਕਰਵਾਉਣੀ.',
      },
    ],
    correctOptionId: 'a',
    statutoryRef: 'Sec. 105 BNSS 2023 & Special Statutes (VERIFICATION PENDING)',
    rationaleEn:
      'Unexplained sample delays, broken seal custody, absent Sec. 105 BNSS seizure recording, and missing statutory sanctions directly impair special-statute prosecutions.',
    rationalePa:
      'ਸੈਂਪਲ ਭੇਜਣ ਵਿੱਚ ਦੇਰੀ, ਸੀਲ ਸੁਰੱਖਿਆ ਦੀ ਕਮੀ, ਧਾਰਾ 105 ਵੀਡੀਓਗ੍ਰਾਫੀ ਨਾ ਹੋਣੀ ਅਤੇ ਲਾਜ਼ਮੀ ਮਨਜ਼ੂਰੀ ਦੀ ਗ਼ੈਰ-ਹਾਜ਼ਰੀ ਕੇਸ ਨੂੰ ਸਿੱਧਾ ਕਮਜ਼ੋਰ ਕਰਦੀ ਹੈ.',
  },
];

export function evaluatePhase19Assessment(
  answers: Record<string, string | undefined>
): Phase19AssessmentResult {
  let score = 0;
  const feedback: Phase19AssessmentFeedback[] = PHASE19_ASSESSMENT_QUESTIONS.map((q) => {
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
  const total = PHASE19_ASSESSMENT_QUESTIONS.length;
  const percentage = Math.round((score / total) * 100);
  const masteryBand: Phase19AssessmentResult['masteryBand'] =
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

export interface CompilePhase19StudyBriefInput {
  stageIds: string[];
  studyNote?: string;
  language?: 'en' | 'pa' | 'bilingual';
  filingReady?: boolean;
  persistClientNoteUnencrypted?: boolean;
}

export interface Phase19CompiledBrief {
  generatedAt: string;
  language: 'en' | 'pa' | 'bilingual';
  filingReady: false;
  requiresAdvocateVerification: true;
  advocateVerificationBanner: string;
  evidenceIntegrityNote: string;
  syntheticRecordIds: string[];
  stagesIncluded: Array<{
    id: string;
    stageNumber: number;
    titleEn: string;
    titlePa: string;
    newLawProvision: string;
    oldLawProvision: string;
    correspondenceCategory: StatutoryCorrespondenceCategory;
    statutoryReviewStatus: Phase19StatutoryReviewStatus;
    checklistEn: string[];
    proofQuestionsEn: string[];
  }>;
  studyNote: string;
}

export type CompilePhase19StudyBriefResult =
  | { ok: true; httpStatus: 200; brief: Phase19CompiledBrief }
  | { ok: false; httpStatus: 422; error: string; code: string };

export function compilePhase19StudyBrief(
  input: CompilePhase19StudyBriefInput
): CompilePhase19StudyBriefResult {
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
  const chosen = PUNJAB_SPECIAL_CYBER_JOURNEY_STAGES.filter((s) => idSet.has(s.id));
  if (chosen.length === 0) {
    return {
      ok: false,
      httpStatus: 422,
      code: 'NO_VALID_STAGES_SELECTED',
      error: 'Select at least one valid Phase 19 journey stage to compile a study brief.',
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
      advocateVerificationBanner: PHASE19_POLICY_LOCKS.advocateVerificationBanner,
      evidenceIntegrityNote: PHASE19_POLICY_LOCKS.evidenceIntegrityNote,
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

export interface Phase19VerificationSubmissionInput {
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

export type Phase19VerificationSubmissionResult =
  | { ok: true; httpStatus: 200; stageId: string; editorialStage: 'legal_review'; filingReady: false }
  | { ok: false; httpStatus: 422; code: string; error: string };

export function validatePhase19VerificationSubmission(
  input: Phase19VerificationSubmissionInput
): Phase19VerificationSubmissionResult {
  const stage = PUNJAB_SPECIAL_CYBER_JOURNEY_STAGES.find((s) => s.id === input.stageId);
  if (!stage) {
    return { ok: false, httpStatus: 422, code: 'UNKNOWN_STAGE_ID', error: 'Unknown Phase 19 stageId: ' + input.stageId };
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
    return { ok: false, httpStatus: 422, code: 'FILING_READY_FORBIDDEN', error: 'Phase 19 study records can never be marked filingReady=true.' };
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
