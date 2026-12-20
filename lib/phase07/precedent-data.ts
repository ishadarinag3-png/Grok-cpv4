import {
  evaluateBriefExportReadiness,
  type BriefExportReadiness,
} from '../legal-verification';

/**
 * Phase 07 — Official Source Registry, Versioned Precedent Library,
 * Sentence-to-Source Citation Inspector, Private Research Cards & Corrections Propagation.
 * Implements P07.01–P07.17 and A07.01–A07.02.
 *
 * ZERO-FABRICATION RULE:
 * All seeded precedent fixtures MUST carry `isSample: true` and `[Sample Citation - Replace via Admin]`.
 * Never fabricate real case citations, neutral citations, bench names, or judgment dates.
 */

export type SourceClass = 'primary_official' | 'discovery_index';
export type SourceHealthStatus =
  | 'healthy'
  | 'degraded'
  | 'moved'
  | 'offline'
  | 'pending_verification';
export type SourceRegistryStatus = 'draft' | 'active' | 'superseded' | 'withdrawn';

export interface SourceRegistryEntry {
  sourceId: string;
  issuer: string;
  jurisdiction: string;
  sourceClass: SourceClass;
  officialUrl: string;
  permissions: string;
  verificationDate: string;
  healthStatus: SourceHealthStatus;
  replacementHistory?: string;
  notes?: string;
  status: SourceRegistryStatus;
  updatedByUid?: string;
}

export type SpeakerRole =
  | 'court_reasoning'
  | 'counsel_submission'
  | 'quoted_precedent'
  | 'final_direction';

export type ContentClassification =
  | 'quotation'
  | 'paraphrase'
  | 'commentary'
  | 'local_practice'
  | 'fictional_illustration';

export type PrecedentCollectionTag =
  | 'supreme_court_landmark'
  | 'constitution_bench'
  | 'punjab_haryana_hc'
  | 'recent_order'
  | 'subject_collection';

export type PrecedentReviewState = 'draft' | 'in_review' | 'approved' | 'withdrawn';

export type ReviewedBindingStatus =
  | 'binding_reviewed'
  | 'distinguished'
  | 'doubted_pending_review'
  | 'overruled_reviewed'
  | 'persuasive_hc'
  | 'sample_preview_unverified';

export interface PrecedentPinpoint {
  id: string;
  paragraphRef: string;
  proposition: string;
  quoteOrSummary: string;
  speakerRole: SpeakerRole;
  contentClassification: ContentClassification;
  statutoryProvision: string;
  sourceVersionNote: string;
}

export interface PrecedentRecord {
  precedentId: string;
  slug: string;
  court: string;
  caseTypeNumberYear: string;
  title: string;
  decisionDate: string;
  coram: string;
  neutralCitation?: string;
  reportedCitation?: string;
  applicableLaw: string[];
  facts: string;
  issues: string;
  petitionerArguments: string;
  respondentArguments: string;
  reasoning: string;
  ratio: string;
  obiter?: string;
  disposition: string;
  pinpoints: PrecedentPinpoint[];
  subsequentTreatment: string;
  reviewedBindingStatus: ReviewedBindingStatus;
  punjabRelevance: string;
  officialUrl?: string;
  pdfUrl?: string;
  unavailableFields: string[];
  redactedOrConfidential: boolean;
  redactionNotice?: string;
  collectionTag: PrecedentCollectionTag;
  revisionLabel: string;
  reviewState: PrecedentReviewState;
  withdrawalReason?: string;
  isSample: boolean;
  authorUid?: string;
  reviewerUid?: string;
}

export type StudyChangeType =
  | 'pinpoint_repair'
  | 'textual_correction'
  | 'subsequent_treatment'
  | 'source_replacement'
  | 'withdrawal'
  | 'local_variation';

export type EditorialNoticeStatus = 'pending_review' | 'approved' | 'rejected';

export interface StudyChangeNotice {
  noticeId: string;
  targetType: 'precedent' | 'judgment' | 'lesson' | 'sourceRegistry' | 'statute';
  targetId: string;
  targetTitle: string;
  changeType: StudyChangeType;
  revisionFrom: string;
  revisionTo: string;
  summary: string;
  beforeText?: string;
  afterText?: string;
  affectedLessons: string[];
  affectedTranslations: string[];
  affectedDiagrams: string[];
  editorialStatus: EditorialNoticeStatus;
  authorUid?: string;
  reviewerUid?: string;
}

export type ResearchCardRevisionStatus = 'active' | 'corrected' | 'superseded' | 'withdrawn';

export interface PrivateResearchCard {
  id: string;
  ownerId: string;
  precedentId: string;
  precedentTitle: string;
  proposition: string;
  passageLocator: string;
  sourceVersion: string;
  sourceRevisionStatus: ResearchCardRevisionStatus;
  accessDate: string;
  officialSourceUrl?: string;
  contentClassification: ContentClassification;
  learnerComment: string;
  redactedOrConfidential: boolean;
  updatedAtLabel?: string;
}

export interface PrecedentComparison {
  left: PrecedentRecord;
  right: PrecedentRecord;
  sharedStatutes: string[];
  leftOnlyStatutes: string[];
  rightOnlyStatutes: string[];
  distinguishingPoints: string[];
  warnings: string[];
}

export interface CitationInspectionResult {
  precedentId: string;
  precedentTitle: string;
  pinpoint: PrecedentPinpoint;
  speakerRoleLabel: string;
  classificationLabel: string;
  citationDisplay: string;
  revisionLabel: string;
  officialUrl: string;
  isWithdrawn: boolean;
  isRestrictedConfidential: boolean;
  warnings: string[];
}

export interface PropagatedResearchCardState {
  card: PrivateResearchCard;
  effectiveStatus: ResearchCardRevisionStatus;
  latestPrecedentRevision?: string;
  matchedNotices: StudyChangeNotice[];
  exportAllowed: boolean;
  statusNote: string;
}

export interface ExportedCitationResult {
  exportedText: string;
  includedCount: number;
  blockedWithdrawnIds: string[];
  redactedCardIds: string[];
  filingReady: false;
  exportReadiness: BriefExportReadiness;
}

export const SPEAKER_ROLE_LABELS: Record<SpeakerRole, string> = {
  court_reasoning: 'Court Reasoning / Holding',
  counsel_submission: 'Counsel Submission (Not Holding)',
  quoted_precedent: 'Quoted Earlier Precedent',
  final_direction: 'Final Operative Direction',
};

export const CONTENT_CLASSIFICATION_LABELS: Record<ContentClassification, string> = {
  quotation: 'Verbatim Quotation',
  paraphrase: 'Editorial Paraphrase',
  commentary: 'Practice Commentary',
  local_practice: 'Punjab Local Practice',
  fictional_illustration: 'Fictional Illustration / Sample',
};

export const COLLECTION_TAG_LABELS: Record<PrecedentCollectionTag, string> = {
  supreme_court_landmark: 'Supreme Court Landmark',
  constitution_bench: 'Constitution Bench',
  punjab_haryana_hc: 'Punjab & Haryana High Court',
  recent_order: 'Recent Procedural Order',
  subject_collection: 'Subject Collection (Bail / NDPS / Evidence)',
};

export const REVIEWED_BINDING_LABELS: Record<ReviewedBindingStatus, string> = {
  binding_reviewed: 'Binding Precedent (Editorially Reviewed)',
  distinguished: 'Distinguished on Facts / Statute',
  doubted_pending_review: 'Doubted — Pending Larger Bench Review',
  overruled_reviewed: 'Overruled / Superseded (Editorially Confirmed)',
  persuasive_hc: 'High Court Precedent (Punjab & Haryana HC)',
  sample_preview_unverified: 'Sample Preview Fixture (Not for Live Citation)',
};

export const INITIAL_SOURCE_REGISTRY: SourceRegistryEntry[] = [
  // 12 Primary Official Sources (P07.02)
  {
    sourceId: 'src-india-code',
    issuer: 'India Code — Legislative Department, Ministry of Law & Justice',
    jurisdiction: 'Union of India (Central Bare Acts: BNS, BNSS, BSA, IPC, CrPC, IEA, NDPS, NI Act)',
    sourceClass: 'primary_official',
    officialUrl: 'https://www.indiacode.nic.in/',
    permissions: 'Public official legislative repository; read & educational citation permitted.',
    verificationDate: '2026-12-01',
    healthStatus: 'healthy',
    replacementHistory: 'Primary authoritative Central bare-act repository.',
    notes: 'Mandatory primary check for statutory section numbering and amendments.',
    status: 'active',
  },
  {
    sourceId: 'src-egazette-central',
    issuer: 'eGazette of India — Department of Publication',
    jurisdiction: 'Union of India (Official Notifications & Commencement Dates)',
    sourceClass: 'primary_official',
    officialUrl: 'https://egazette.gov.in/',
    permissions: 'Public official Gazette portal; direct link & educational reference allowed.',
    verificationDate: '2026-12-01',
    healthStatus: 'healthy',
    replacementHistory: 'Migrated from legacy egazette.nic.in to egazette.gov.in.',
    notes: 'Authoritative for 01 July 2024 commencement notifications (S.O. 848(E)–850(E)).',
    status: 'active',
  },
  {
    sourceId: 'src-punjab-gazette',
    issuer: 'Punjab Government Gazette / Controller of Printing & Stationery, Punjab',
    jurisdiction: 'State of Punjab (State Amendments & Notifications)',
    sourceClass: 'primary_official',
    officialUrl: 'https://punjab.gov.in/',
    permissions: 'Official State Government portal; educational citation permitted.',
    verificationDate: '2026-12-01',
    healthStatus: 'healthy',
    notes: 'Verify Punjab Police Rules, Punjab Excise Rules, and State notifications.',
    status: 'active',
  },
  {
    sourceId: 'src-sci-official',
    issuer: 'Supreme Court of India — Official Judgments & Orders Portal',
    jurisdiction: 'National Appellate & Constitutional Jurisdiction',
    sourceClass: 'primary_official',
    officialUrl: 'https://www.sci.gov.in/',
    permissions: 'Public official court portal; non-automated educational linking permitted.',
    verificationDate: '2026-12-01',
    healthStatus: 'healthy',
    notes: 'Primary source for Supreme Court neutral citations ([Year] INSC No.) and direct signed api.sci.gov.in PDFs; 16 draft case briefs indexed in DRAFT_VERIFIED_PRECEDENT_RECORDS awaiting Sole-Owner 4-part review.',
    status: 'active',
  },
  {
    sourceId: 'src-scr-digiscr',
    issuer: 'Supreme Court Reports (e-SCR / DigiSCR Official Repository)',
    jurisdiction: 'Supreme Court of India Official Law Reports',
    sourceClass: 'primary_official',
    officialUrl: 'https://digiscr.sci.gov.in/',
    permissions: 'Official open-access Supreme Court Reports portal.',
    verificationDate: '2026-12-01',
    healthStatus: 'healthy',
    notes: 'Authoritative neutral-to-SCR volume cross-reference ([Year] SCR Vol Page).',
    status: 'active',
  },
  {
    sourceId: 'src-phhc-official',
    issuer: 'High Court of Punjab and Haryana, Chandigarh',
    jurisdiction: 'Punjab, Haryana & U.T. Chandigarh',
    sourceClass: 'primary_official',
    officialUrl: 'https://highcourtchd.gov.in/',
    permissions: 'Public official High Court portal; Rules & Orders Vol. III and certified judgment PDFs.',
    verificationDate: '2026-12-01',
    healthStatus: 'healthy',
    notes: 'Primary source for CRM-M / CRA-S orders and High Court Rules & Orders.',
    status: 'active',
  },
  {
    sourceId: 'src-ecourts-india',
    issuer: 'eCourts India Services Portal (e-Committee, Supreme Court of India)',
    jurisdiction: 'District & Taluka Courts Across India',
    sourceClass: 'primary_official',
    officialUrl: 'https://ecourts.gov.in/',
    permissions: 'Public case status & daily zimni order portal; manual verification only.',
    verificationDate: '2026-12-01',
    healthStatus: 'healthy',
    notes: 'Used for CNR verification; never scraped automatically in Phase 07.',
    status: 'active',
  },
  {
    sourceId: 'src-sangrur-dcourts',
    issuer: 'District & Sessions Courts, Sangrur (incl. Sunam Sub-Division)',
    jurisdiction: 'Sangrur District & Sessions Division, Punjab',
    sourceClass: 'primary_official',
    officialUrl: 'https://sangrur.dcourts.gov.in/',
    permissions: 'Official District Court portal; public notices, duty roster & court directory.',
    verificationDate: '2026-12-01',
    healthStatus: 'healthy',
    notes: 'Primary verification anchor for Sangrur and Sunam judicial postings.',
    status: 'active',
  },
  {
    sourceId: 'src-punjab-police',
    issuer: 'Punjab Police Official Portal & CCTNS Citizen Services',
    jurisdiction: 'State of Punjab Police Administration',
    sourceClass: 'primary_official',
    officialUrl: 'https://www.punjabpolice.gov.in/',
    permissions: 'Official police department portal; educational reference to Punjab Police Rules 1934.',
    verificationDate: '2026-12-01',
    healthStatus: 'healthy',
    status: 'active',
  },
  {
    sourceId: 'src-punjab-vigilance',
    issuer: 'Punjab Vigilance Bureau / Directorate of Prosecution & Litigation',
    jurisdiction: 'State of Punjab',
    sourceClass: 'primary_official',
    officialUrl: 'https://vigilancebureau.punjab.gov.in/',
    permissions: 'Official departmental portal; public notifications and anti-corruption advisories.',
    verificationDate: '2026-12-01',
    healthStatus: 'healthy',
    status: 'active',
  },
  {
    sourceId: 'src-punjab-prisons-pulsa',
    issuer: 'Punjab Prisons Department & PULSA / NALSA Legal Services',
    jurisdiction: 'Punjab State & National Legal Services Authorities',
    sourceClass: 'primary_official',
    officialUrl: 'https://pulsa.punjab.gov.in/',
    permissions: 'Official legal aid, jail remand & undertrial review committee notifications.',
    verificationDate: '2026-12-01',
    healthStatus: 'healthy',
    notes: 'Cross-reference with NALSA (https://nalsa.gov.in/) for free legal aid & bail support.',
    status: 'active',
  },
  {
    sourceId: 'src-mha-india',
    issuer: 'Ministry of Home Affairs (MHA), Government of India',
    jurisdiction: 'Union of India (Criminal Law Reforms, e-Sakshya & Forensic Advisories)',
    sourceClass: 'primary_official',
    officialUrl: 'https://www.mha.gov.in/',
    permissions: 'Official Union Ministry portal; public circulars on BNSS/BNS/BSA rollout.',
    verificationDate: '2026-12-01',
    healthStatus: 'healthy',
    status: 'active',
  },

  // 5 Non-Primary Discovery Indexes (P07.03)
  {
    sourceId: 'src-indian-kanoon',
    issuer: 'Indian Kanoon',
    jurisdiction: 'Private Search & Cross-Reference Index',
    sourceClass: 'discovery_index',
    officialUrl: 'https://indiankanoon.org/',
    permissions: 'Discovery index ONLY — cannot substitute for official court PDF or India Code for exact propositions.',
    verificationDate: '2026-12-01',
    healthStatus: 'healthy',
    notes: 'Verify paragraph numbers and neutral citations against SCI/SCR or High Court official PDF before citing.',
    status: 'active',
  },
  {
    sourceId: 'src-scc-online',
    issuer: 'SCC Online (Eastern Book Company)',
    jurisdiction: 'Commercial Editorial Law Report & Citator',
    sourceClass: 'discovery_index',
    officialUrl: 'https://www.scconline.com/',
    permissions: 'Secondary commercial editorial index; headnotes and paragraph numbering are proprietary.',
    verificationDate: '2026-12-01',
    healthStatus: 'healthy',
    notes: 'Never rely solely on commercial headnotes for exact court holdings without checking the official signed judgment.',
    status: 'active',
  },
  {
    sourceId: 'src-manupatra',
    issuer: 'Manupatra',
    jurisdiction: 'Commercial Legal Research Index',
    sourceClass: 'discovery_index',
    officialUrl: 'https://www.manupatrafast.com/',
    permissions: 'Secondary discovery index only; subject to subscription terms.',
    verificationDate: '2026-12-01',
    healthStatus: 'healthy',
    status: 'active',
  },
  {
    sourceId: 'src-livelaw',
    issuer: 'LiveLaw',
    jurisdiction: 'Legal News & Court Reporting Media',
    sourceClass: 'discovery_index',
    officialUrl: 'https://www.livelaw.in/',
    permissions: 'Journalistic discovery lead only; must NEVER be cited as primary authority in court pleadings.',
    verificationDate: '2026-12-01',
    healthStatus: 'healthy',
    notes: 'Always locate the underlying signed order on sci.gov.in or highcourtchd.gov.in.',
    status: 'active',
  },
  {
    sourceId: 'src-bar-and-bench',
    issuer: 'Bar & Bench',
    jurisdiction: 'Legal News & Court Coverage Media',
    sourceClass: 'discovery_index',
    officialUrl: 'https://www.barandbench.com/',
    permissions: 'Journalistic discovery lead only; verify against official court orders before relying on any proposition.',
    verificationDate: '2026-12-01',
    healthStatus: 'healthy',
    status: 'active',
  },
];

export const SAMPLE_PRECEDENT_RECORDS: PrecedentRecord[] = [
  {
    precedentId: 'prec-sample-bail-checklist',
    slug: 'sample-arrest-remand-bail-verification-fixture',
    court: 'Supreme Court of India',
    caseTypeNumberYear: 'Crl. Appeal No. [Sample Fixture 001]',
    title: '[Sample Citation - Replace via Admin] Arrest Safeguards & Remand Scrutiny Framework',
    decisionDate: '2024-07-15',
    coram: '[Sample Bench - Replace via Admin]',
    neutralCitation: '[Sample Citation - Replace via Admin] INSC 000',
    reportedCitation: '[Sample Reporter Citation - Replace via Admin]',
    applicableLaw: [
      'Section 35 BNSS 2023 (formerly Section 41 CrPC)',
      'Section 187 BNSS 2023 (formerly Section 167 CrPC)',
      'Article 22(1) & (2), Constitution of India',
    ],
    facts:
      '[Sample Fixture] Illustrative training record demonstrating how a Magistrate scrutinizes arrest grounds, compliance notice under Section 35(3) BNSS, and remand checklist entries prior to authorizing police or judicial custody.',
    issues:
      'Whether a Magistrate may authorize detention mechanically without verifying recorded reasons for arrest and service of written grounds of arrest.',
    petitionerArguments:
      'Defence counsel contended that non-supply of written arrest reasons and absence of checklist verification vitiates initial remand.',
    respondentArguments:
      'Prosecution submitted that case diary entries recorded investigative necessity and custodial interrogation grounds.',
    reasoning:
      'The sample framework highlights three distinct analytical layers: (1) threshold compliance with notice and arrest checklist; (2) judicial duty to record independent satisfaction at remand; and (3) separate evaluation of bail discretion after remand compliance.',
    ratio:
      '[Sample Ratio — Replace via Admin] A Magistrate considering initial remand must record independent judicial satisfaction regarding compliance with statutory arrest preconditions and written grounds of arrest; mechanical endorsement of remand papers is impermissible.',
    obiter:
      '[Sample Obiter — Clearly Separated from Ratio] Administrative coordination between police stations and legal aid remand counsel strengthens early compliance but does not alter statutory custody timelines.',
    disposition: '[Sample Disposition] Remand order scrutiny guidelines circulated for training preview.',
    pinpoints: [
      {
        id: 'pin-bail-1',
        paragraphRef: 'Para 14',
        proposition:
          'Magistrates must inspect written arrest checklist compliance before authorizing remand under Section 187 BNSS / Section 167 CrPC.',
        quoteOrSummary:
          '[Sample Paraphrase] Judicial satisfaction at first production requires verifying both written reasons for arrest and notice compliance on the remand file.',
        speakerRole: 'court_reasoning',
        contentClassification: 'fictional_illustration',
        statutoryProvision: 'Section 35 & Section 187 BNSS 2023',
        sourceVersionNote: 'Sample Fixture v1.1 (Updated pinpoint from Para 12 to Para 14)',
      },
      {
        id: 'pin-bail-2',
        paragraphRef: 'Para 19',
        proposition:
          'Defence submission urging immediate release whenever case diary pagination is incomplete was addressed cautiously.',
        quoteOrSummary:
          '[Sample Counsel Submission] Counsel argued any clerical omission automatically entitles the accused to discharge; the Court treated this strictly as a submission distinct from final directions.',
        speakerRole: 'counsel_submission',
        contentClassification: 'fictional_illustration',
        statutoryProvision: 'Section 187 BNSS 2023',
        sourceVersionNote: 'Sample Fixture v1.1',
      },
      {
        id: 'pin-bail-3',
        paragraphRef: 'Para 24',
        proposition:
          'Remand courts in Punjab practice record compliance checks explicitly on the zimni order before considering police custody.',
        quoteOrSummary:
          '[Punjab Local Practice Illustration] Recording Illaqa Magistrate inspection of MLR, arrest memo, and grounds notice prevents remand defects.',
        speakerRole: 'final_direction',
        contentClassification: 'local_practice',
        statutoryProvision: 'P&H High Court Rules & Orders Vol. III',
        sourceVersionNote: 'Sample Fixture v1.1',
      },
    ],
    subsequentTreatment:
      '[Sample Treatment] Editorially reviewed preview fixture demonstrating separation between judicial ratio, counsel submissions, and obiter dicta.',
    reviewedBindingStatus: 'sample_preview_unverified',
    punjabRelevance:
      'Directly maps to Module 01 (Arrest & Remand at Sangrur/Sunam Duty Magistrate) and Module 02 (Bail Practice).',
    officialUrl: 'https://www.sci.gov.in/',
    pdfUrl: '',
    unavailableFields: ['pdfUrl'],
    redactedOrConfidential: false,
    collectionTag: 'supreme_court_landmark',
    revisionLabel: 'v1.1',
    reviewState: 'approved',
    isSample: true,
  },
  {
    precedentId: 'prec-sample-constitution-531',
    slug: 'sample-constitution-bench-transitional-531-bnss',
    court: 'Supreme Court of India (Constitution Bench Training Fixture)',
    caseTypeNumberYear: 'W.P. (Crl.) No. [Sample Fixture 002]',
    title: '[Sample Citation - Replace via Admin] Transitional Savings & Pending Investigation Regime (Sec. 531 BNSS)',
    decisionDate: '2024-09-10',
    coram: '[Sample 5-Judge Constitution Bench - Replace via Admin]',
    neutralCitation: '[Sample Citation - Replace via Admin] INSC 001',
    reportedCitation: '[Sample SCR Volume Citation - Replace via Admin]',
    applicableLaw: [
      'Section 531 BNSS 2023 (Repeal & Savings)',
      'Section 358 BNS 2023',
      'Section 170 BSA 2023',
      'Article 20(1), Constitution of India',
    ],
    facts:
      '[Sample Fixture] Illustrates transitional analysis where an alleged offence occurred prior to 01 July 2024 while investigation, supplementary report, or procedural application was filed after 01 July 2024.',
    issues:
      'How substantive offence provisions (IPC vs. BNS) and procedural timelines (CrPC vs. BNSS) interact under Section 531(2)(a) BNSS savings.',
    petitionerArguments:
      'Applicant argued that new BNSS procedural safeguards should govern applications instituted after 01 July 2024 even for older FIRs.',
    respondentArguments:
      'State argued that an investigation or trial already pending prior to 01 July 2024 continues under CrPC 1973 by operation of Section 531(2)(a) BNSS.',
    reasoning:
      'The three axes—substantive offence date, procedural commencement date, and evidentiary event—must be evaluated separately rather than conflating IPC/CrPC/IEA into a single binary toggle.',
    ratio:
      '[Sample Ratio — Replace via Admin] Under Section 531(2)(a) BNSS 2023, any trial, inquiry, or investigation pending immediately before 01 July 2024 continues under the CrPC 1973 regime, while substantive penal liability remains anchored to the law in force on the date of the alleged act under Article 20(1).',
    obiter:
      '[Sample Obiter] Drafting hybrid headings showing both pre-cutoff and post-cutoff statutory equivalents avoids clerical objections at district filing counters.',
    disposition: '[Sample Disposition] Reference remanded for trial court regime determination.',
    pinpoints: [
      {
        id: 'pin-const-1',
        paragraphRef: 'Para 8',
        proposition:
          'Article 20(1) bars retrospective enhancement of substantive criminal liability from IPC to BNS for pre-01 July 2024 acts.',
        quoteOrSummary:
          '[Sample Paraphrase] Substantive penal provisions are fixed by the date of the alleged commission of the offence.',
        speakerRole: 'court_reasoning',
        contentClassification: 'fictional_illustration',
        statutoryProvision: 'Article 20(1) Constitution & Sec. 358 BNS',
        sourceVersionNote: 'Sample Fixture v1.0',
      },
      {
        id: 'pin-const-2',
        paragraphRef: 'Para 16',
        proposition:
          'Pending investigations initiated before 01 July 2024 remain governed by CrPC savings unless fresh distinct proceedings commence.',
        quoteOrSummary:
          '[Sample Paraphrase] Section 531(2)(a) BNSS preserves continuity of pending CrPC proceedings.',
        speakerRole: 'quoted_precedent',
        contentClassification: 'paraphrase',
        statutoryProvision: 'Section 531(2)(a) BNSS 2023',
        sourceVersionNote: 'Sample Fixture v1.0',
      },
    ],
    subsequentTreatment:
      '[Sample Treatment] Foundation training fixture aligned with Phase 06 Three-Axis Transitional Analyzer.',
    reviewedBindingStatus: 'sample_preview_unverified',
    punjabRelevance:
      'Essential for Sangrur & Sunam trial courts handling pre-2024 IPC/CrPC FIRs alongside post-July 2024 BNSS challans.',
    officialUrl: 'https://digiscr.sci.gov.in/',
    pdfUrl: '',
    unavailableFields: ['pdfUrl'],
    redactedOrConfidential: false,
    collectionTag: 'constitution_bench',
    revisionLabel: 'v1.0',
    reviewState: 'approved',
    isSample: true,
  },
  {
    precedentId: 'prec-sample-phhc-ndps-52a',
    slug: 'sample-phhc-ndps-52a-representative-sampling',
    court: 'High Court of Punjab and Haryana, Chandigarh',
    caseTypeNumberYear: 'CRM-M No. [Sample Fixture 003]',
    title: '[Sample Citation - Replace via Admin] NDPS Section 52A Magistrate Sampling & FSL Link Integrity',
    decisionDate: '2025-02-04',
    coram: '[Sample Single Bench, P&H HC - Replace via Admin]',
    neutralCitation: '[Sample Citation - Replace via Admin] PHHC 000',
    reportedCitation: '',
    applicableLaw: [
      'Section 52A NDPS Act 1985',
      'Section 37 NDPS Act 1985',
      'Punjab Police Rules 1934 — Register XIX & RC 21',
    ],
    facts:
      '[Sample Fixture] Illustrates regular bail and trial scrutiny in an alleged commercial-quantity recovery from Sangrur jurisdiction involving delay between seizure and Magistrate inventory under Section 52A NDPS Act.',
    issues:
      'Effect of unverified Malkhana-to-FSL seal chain and missing Magistrate inventory certification under Section 52A at the bail and trial stages.',
    petitionerArguments:
      'Petitioner highlighted absence of independent public witness and unexplained custody gap before Section 52A Magistrate certification.',
    respondentArguments:
      'State relied on recovery memo, Road Certificate (RC 21), and gazetted officer attestation.',
    reasoning:
      'Court distinguishes procedural irregularities curable at trial from foundational break in link evidence (Form M-29 seal impression and RC 21 dispatch entries).',
    ratio:
      '[Sample Ratio — Replace via Admin] While strict compliance with Section 52A NDPS inventory before the Illaqa Magistrate governs probative weight of bulk contraband at trial, bail scrutiny under Section 37 evaluates prima facie link-evidence continuity in Register XIX and RC 21.',
    obiter:
      '[Sample Obiter] Annotated Malkhana register extracts should always accompany bail oppositions in district courts.',
    disposition: '[Sample Disposition] Illustrative High Court training order.',
    pinpoints: [
      {
        id: 'pin-phhc-1',
        paragraphRef: 'Para 11',
        proposition:
          'Link evidence depends on continuous seal custody between Malkhana Register XIX, Road Certificate 21, and FSL receipt.',
        quoteOrSummary:
          '[Sample Paraphrase] Any discrepancy in sample seal impressions on Form M-29 warrants strict trial cross-examination.',
        speakerRole: 'court_reasoning',
        contentClassification: 'local_practice',
        statutoryProvision: 'Sec. 52A NDPS & PPR Reg. XIX / RC 21',
        sourceVersionNote: 'Sample Fixture v1.0',
      },
    ],
    subsequentTreatment:
      '[Sample Treatment] Cross-referenced with Module 03 (NDPS Special Statutes in Punjab).',
    reviewedBindingStatus: 'sample_preview_unverified',
    punjabRelevance:
      'High-frequency bail and trial issue in Sangrur Special Judge (NDPS) courts and P&H High Court.',
    officialUrl: 'https://highcourtchd.gov.in/',
    pdfUrl: '',
    unavailableFields: ['reportedCitation', 'pdfUrl'],
    redactedOrConfidential: false,
    collectionTag: 'punjab_haryana_hc',
    revisionLabel: 'v1.0',
    reviewState: 'approved',
    isSample: true,
  },
  {
    precedentId: 'prec-sample-redacted-pocso',
    slug: 'sample-redacted-victim-identity-electronic-proof',
    court: 'High Court of Punjab and Haryana, Chandigarh',
    caseTypeNumberYear: 'CRA-S No. [Sample Fixture 004 — Redacted]',
    title: '[Sample Citation - Replace via Admin] Victim Identity Protection & Section 63 BSA Electronic Certificate',
    decisionDate: '2025-05-20',
    coram: '[Sample Bench - Replace via Admin]',
    neutralCitation: '[Sample Citation - Replace via Admin] PHHC 001',
    reportedCitation: '',
    applicableLaw: [
      'Section 72 BNS 2023 / Section 228A IPC (Victim Identity Prohibition)',
      'Section 33(7) POCSO Act 2012',
      'Section 63 BSA 2023 (Electronic Record Certificate)',
    ],
    facts:
      '[Redacted / Confidential Summary] Victim identity, school records, and witness residential details are strictly masked under statutory confidentiality mandates. Only the procedural rule on Section 63 BSA electronic certificate admissibility is shown.',
    issues:
      'Admissibility of CCTV footage extracted to pen drive without Part A/B hash certification under Section 63 BSA.',
    petitionerArguments:
      'Appellant objected that uncertified secondary electronic media cannot be exhibited over defence objection.',
    respondentArguments:
      'Prosecution argued substantial compliance through oral testimony of the investigating officer.',
    reasoning:
      'Mandatory statutory preconditions under Section 63 BSA cannot be bypassed by oral assertion alone when the original DVR/device is not produced.',
    ratio:
      '[Sample Ratio — Replace via Admin] Secondary electronic evidence must satisfy Section 63 BSA (device identification and hash certification) before formal exhibit marking, while victim-identifying particulars must remain masked across all court summaries and learner exports.',
    obiter: '',
    disposition: '[Sample Disposition] Redacted procedural illustration.',
    pinpoints: [
      {
        id: 'pin-red-1',
        paragraphRef: 'Para 7',
        proposition:
          'Victim-identifying particulars remain confidential and barred from verbatim public export under Section 72 BNS / Section 33(7) POCSO.',
        quoteOrSummary:
          '[Confidentiality Guard] Only de-identified statutory principles may be studied or exported.',
        speakerRole: 'final_direction',
        contentClassification: 'commentary',
        statutoryProvision: 'Sec. 72 BNS / Sec. 33(7) POCSO / Sec. 63 BSA',
        sourceVersionNote: 'Sample Fixture v1.0 (Redacted)',
      },
    ],
    subsequentTreatment:
      '[Sample Treatment] Demonstrates restricted-export and unavailable-field safeguards (P07.06 & P07.13).',
    reviewedBindingStatus: 'sample_preview_unverified',
    punjabRelevance:
      'Guides Sangrur Special Courts (POCSO) and trial advocates on mandatory redaction and Section 63 BSA certificates.',
    officialUrl: 'https://highcourtchd.gov.in/',
    pdfUrl: '',
    unavailableFields: ['reportedCitation', 'pdfUrl', 'obiter'],
    redactedOrConfidential: true,
    redactionNotice:
      'Confidential / Statutory Redaction Active: Protected identity details are masked and restricted from bulk export.',
    collectionTag: 'subject_collection',
    revisionLabel: 'v1.0',
    reviewState: 'approved',
    isSample: true,
  },
];


/**
 * Draft Primary Supreme Court Precedent Records (16 verified official api.sci.gov.in PDFs).
 *
 * EDITORIAL & VERIFICATION POLICY:
 * - Every record below is grounded ONLY in official api.sci.gov.in Supreme Court PDFs already retrieved
 *   and cross-verified in CLPAV4 curriculum primary-source audits (Modules 02, 05, 09, 10).
 * - Any metadata field not directly extracted from the retrieved PDF is explicitly flagged
 *   `VERIFICATION PENDING — official primary source retrieval pending` and listed in `unavailableFields`.
 * - Every record remains strictly `reviewState: 'draft'` and `reviewedBindingStatus: 'sample_preview_unverified'`
 *   until Sole-Owner 4-part legal verification is completed. Zero records are marked as unverified binding law.
 */
export const DRAFT_VERIFIED_PRECEDENT_RECORDS: PrecedentRecord[] = [
  {
    precedentId: 'prec-sci-sushila-aggarwal-2020',
    slug: 'sushila-aggarwal-v-state-nct-delhi-2020-anticipatory-bail',
    court: 'Supreme Court of India',
    caseTypeNumberYear: 'SLP (Criminal) Nos. 7281-7282/2017',
    title: 'Sushila Aggarwal and others v. State (NCT of Delhi) and another',
    decisionDate: '2020-01-29',
    coram: '5-Judge Constitution Bench — Arun Mishra, Indira Banerjee, Vineet Saran, M.R. Shah, and S. Ravindra Bhat, JJ.',
    neutralCitation: 'VERIFICATION PENDING — pre-INSC (2020) official PDF verified',
    reportedCitation: 'VERIFICATION PENDING — official primary source retrieval pending',
    applicableLaw: ['Sec. 482 BNSS 2023', 'Sec. 438 CrPC 1973'],
    facts:
      'Reference before a 5-Judge Constitution Bench to resolve conflicting Supreme Court opinions on whether anticipatory bail granted under Section 438 CrPC must invariably be limited to a fixed time period or until filing of the charge-sheet.',
    issues:
      'Whether protection granted under Section 438 CrPC (now Section 482 BNSS) should be restricted to a fixed duration or normally continue till the end of trial.',
    petitionerArguments:
      'Submitted that imposing an automatic expiry date on anticipatory bail undermines personal liberty and contradicts the statutory text of Section 438 CrPC.',
    respondentArguments:
      'Submitted that Courts must retain flexibility to attach conditions or time limits where investigation or special circumstances require supervision.',
    reasoning:
      'The Constitution Bench held that nothing in Section 438 CrPC mandates an automatic time limit on anticipatory bail; Courts retain case-specific discretion to impose conditions or limit duration only when special facts justify doing so.',
    ratio:
      'Protection granted under Section 438 CrPC (now Section 482 BNSS) should not invariably be limited to a fixed period and should normally continue till the end of trial, while Courts retain discretion to impose appropriate conditions or restrict duration in special circumstances.',
    obiter: '',
    disposition: 'Reference answered by 5-Judge Constitution Bench; contrary time-limit precedents overruled.',
    pinpoints: [
      {
        id: 'pin-sushila-1',
        paragraphRef: 'Constitution Bench Holding (29-Jan-2020 PDF)',
        proposition: 'Anticipatory bail is not invariably time-bound and normally operates until conclusion of trial.',
        quoteOrSummary:
          'Draft summary from official api.sci.gov.in PDF: Anticipatory bail under Sec. 438 CrPC / Sec. 482 BNSS normally continues till end of trial unless special circumstances justify limited duration.',
        speakerRole: 'court_reasoning',
        contentClassification: 'paraphrase',
        statutoryProvision: 'Sec. 482 BNSS 2023 / Sec. 438 CrPC 1973',
        sourceVersionNote: 'Draft — Legal Verification Pending (api.sci.gov.in PDF)',
      },
    ],
    subsequentTreatment: 'Draft — Legal Verification Pending (subsequent treatment audit pending Sole-Owner review).',
    reviewedBindingStatus: 'sample_preview_unverified',
    punjabRelevance:
      'Foundational authority cited in Sangrur Sessions Court and Punjab & Haryana High Court CRM-M anticipatory bail petitions opposing arbitrary time-limited protection orders.',
    officialUrl: 'https://api.sci.gov.in/supremecourt/2017/28027/28027_2017_3_1501_20088_Judgement_29-Jan-2020.pdf',
    pdfUrl: 'https://api.sci.gov.in/supremecourt/2017/28027/28027_2017_3_1501_20088_Judgement_29-Jan-2020.pdf',
    unavailableFields: ['reportedCitation', 'neutralCitation', 'obiter'],
    redactedOrConfidential: false,
    collectionTag: 'constitution_bench',
    revisionLabel: 'v1.0-draft',
    reviewState: 'draft',
    isSample: false,
  },
  {
    precedentId: 'prec-sci-satender-antil-2022',
    slug: 'satender-kumar-antil-v-cbi-2022-arrest-bail-guidelines',
    court: 'Supreme Court of India',
    caseTypeNumberYear: 'M.A. No. 1849 of 2021 in SLP (Crl.) No. 5191 of 2021',
    title: 'Satender Kumar Antil v. Central Bureau of Investigation & Anr. (2022 Judgment)',
    decisionDate: '2022-07-11',
    coram: '2-Judge Bench — Sanjay Kishan Kaul, J. and M.M. Sundresh, J. (authored by M.M. Sundresh, J.)',
    neutralCitation: 'VERIFICATION PENDING — pre-INSC (2022) official PDF verified',
    reportedCitation: 'VERIFICATION PENDING — official primary source retrieval pending',
    applicableLaw: ['Sec. 35 BNSS 2023', 'Sec. 41 CrPC 1973', 'Sec. 41A CrPC 1973', 'Sec. 480 BNSS 2023', 'Sec. 483 BNSS 2023'],
    facts:
      'Continuing directions issued by the Supreme Court addressing routine unnecessary arrests, non-compliance with Sections 41 and 41A CrPC, and prolonged undertrial incarceration across trial courts.',
    issues:
      'Consequences of police non-compliance with statutory arrest-notice safeguards and standards governing bail disposal for offences punishable up to 7 years.',
    petitionerArguments:
      'Emphasised that routine arrest and remand despite cooperation during investigation violate Article 21 and statutory notice requirements.',
    respondentArguments:
      'Submitted compliance frameworks and monitoring updates regarding investigating agencies and subordinate courts.',
    reasoning:
      'Reiterated presumption of innocence and personal liberty; directed that Magistrates must scrutinise strict compliance with Sections 41 and 41A CrPC (now Section 35 BNSS) and avoid routine judicial custody.',
    ratio:
      'Strict compliance with Section 41 and Section 41A CrPC (now Section 35 BNSS) is mandatory; non-compliance entitles the accused to bail, and trial courts must ensure timely disposal of bail applications without unnecessary custody.',
    obiter: '',
    disposition: 'Comprehensive nationwide bail and arrest-safeguard directions issued.',
    pinpoints: [
      {
        id: 'pin-antil2022-1',
        paragraphRef: 'Operative Directions (11-Jul-2022 PDF)',
        proposition: 'Non-compliance with statutory arrest-notice safeguards entitles the accused to bail.',
        quoteOrSummary:
          'Draft summary from official api.sci.gov.in PDF: Courts must enforce compliance with Sections 41/41A CrPC (Section 35 BNSS) and dispose of bail applications promptly.',
        speakerRole: 'final_direction',
        contentClassification: 'paraphrase',
        statutoryProvision: 'Sec. 35 BNSS 2023 / Sec. 41 & 41A CrPC 1973',
        sourceVersionNote: 'Draft — Legal Verification Pending (api.sci.gov.in PDF)',
      },
    ],
    subsequentTreatment: 'Further clarified for BNSS Section 35 in Satender Kumar Antil (2026 INSC 115, 15 Jan 2026). Full audit pending Sole-Owner review.',
    reviewedBindingStatus: 'sample_preview_unverified',
    punjabRelevance:
      'Primary citation used before Illaqa Magistrates (Sunam / Dhuri / Sangrur) during first production and remand opposition in offences punishable up to 7 years.',
    officialUrl: 'https://api.sci.gov.in/supremecourt/2021/27955/27955_2021_5_1505_36261_Judgement_11-Jul-2022.pdf',
    pdfUrl: 'https://api.sci.gov.in/supremecourt/2021/27955/27955_2021_5_1505_36261_Judgement_11-Jul-2022.pdf',
    unavailableFields: ['reportedCitation', 'neutralCitation', 'obiter'],
    redactedOrConfidential: false,
    collectionTag: 'supreme_court_landmark',
    revisionLabel: 'v1.0-draft',
    reviewState: 'draft',
    isSample: false,
  },
  {
    precedentId: 'prec-sci-satender-antil-2026-insc-115',
    slug: 'satender-kumar-antil-v-cbi-2026-insc-115-bnss-35',
    court: 'Supreme Court of India',
    caseTypeNumberYear: 'M.A. No. 2034 of 2022 in M.A. No. 1849 of 2021 in SLP (Crl.) No. 5191 of 2021 (with M.A. No. 2035 of 2022)',
    title: 'Satender Kumar Antil v. Central Bureau of Investigation & Anr. (2026 BNSS Section 35 Order)',
    decisionDate: '2026-01-15',
    coram: '2-Judge Bench — M.M. Sundresh, J. and Nongmeikapam Kotiswar Singh, J.',
    neutralCitation: '2026 INSC 115',
    reportedCitation: 'VERIFICATION PENDING — official primary source retrieval pending',
    applicableLaw: ['Sec. 35(1)(b) BNSS 2023', 'Sec. 35(3) BNSS 2023', 'Sec. 35(6) BNSS 2023'],
    facts:
      'Clarification proceedings in the Satender Kumar Antil monitoring matter interpreting the arrest threshold under Section 35 BNSS 2023 after issuance of a notice of appearance under Section 35(3) BNSS.',
    issues:
      'Whether police officers may routinely arrest an accused under Section 35(6) read with Section 35(1)(b) BNSS 2023 after issuing a notice under Section 35(3) BNSS.',
    petitionerArguments:
      'Highlighted continued mechanical arrests in post-BNSS investigations despite notice-of-appearance compliance.',
    respondentArguments:
      'Placed State and agency compliance notes before the Court.',
    reasoning:
      'The Bench underscored that arrest power under Section 35(6) read with Section 35(1)(b) BNSS is an exception, never a routine investigative step, requiring circumspection and necessity.',
    ratio:
      'The power of arrest under Section 35(6) read with Section 35(1)(b) BNSS 2023 pursuant to a notice under Section 35(3) BNSS is not a matter of routine but an exception; police officers must be circumspect and slow in exercising arrest power unless absolutely warranted.',
    obiter: '',
    disposition: 'Clarificatory directions issued under 2026 INSC 115.',
    pinpoints: [
      {
        id: 'pin-antil2026-1',
        paragraphRef: '2026 INSC 115 Operative Clarification (15-Jan-2026 PDF)',
        proposition: 'Arrest u/s 35(6) r/w 35(1)(b) BNSS pursuant to a s. 35(3) notice is an exception, not routine.',
        quoteOrSummary:
          'Draft summary from official api.sci.gov.in PDF (2026 INSC 115): Police officers must be circumspect and slow in exercising arrest power under Section 35 BNSS unless absolutely warranted.',
        speakerRole: 'court_reasoning',
        contentClassification: 'paraphrase',
        statutoryProvision: 'Sec. 35(1)(b), 35(3) & 35(6) BNSS 2023',
        sourceVersionNote: 'Draft — Legal Verification Pending (2026 INSC 115 PDF)',
      },
    ],
    subsequentTreatment: 'Draft — Legal Verification Pending (subsequent treatment audit pending Sole-Owner review).',
    reviewedBindingStatus: 'sample_preview_unverified',
    punjabRelevance:
      'Directly governs post-01.07.2024 Punjab FIRs where investigating officers threaten arrest despite appearance pursuant to Section 35(3) BNSS notice.',
    officialUrl: 'https://api.sci.gov.in/supremecourt/2022/37889/37889_2022_5_2_67463_Judgement_15-Jan-2026.pdf',
    pdfUrl: 'https://api.sci.gov.in/supremecourt/2022/37889/37889_2022_5_2_67463_Judgement_15-Jan-2026.pdf',
    unavailableFields: ['reportedCitation', 'obiter'],
    redactedOrConfidential: false,
    collectionTag: 'recent_order',
    revisionLabel: 'v1.0-draft',
    reviewState: 'draft',
    isSample: false,
  },
  {
    precedentId: 'prec-sci-rakesh-kumar-paul-2017',
    slug: 'rakesh-kumar-paul-v-state-of-assam-2017-default-bail',
    court: 'Supreme Court of India',
    caseTypeNumberYear: 'SLP (Crl.) No. 2009 of 2017 with SLP (Crl.) No. 2176 of 2017',
    title: 'Rakesh Kumar Paul v. State of Assam',
    decisionDate: '2017-08-16',
    coram: '3-Judge Bench — Madan B. Lokur, J., Deepak Gupta, J. (concurring), and Prafulla C. Pant, J. (dissenting in part)',
    neutralCitation: 'VERIFICATION PENDING — pre-INSC (2017) official PDF verified',
    reportedCitation: 'VERIFICATION PENDING — official primary source retrieval pending',
    applicableLaw: ['Sec. 187(3) BNSS 2023', 'Sec. 167(2) CrPC 1973'],
    facts:
      'Accused charged with offences punishable with imprisonment up to 10 years sought statutory default bail after 60 days of custody when no charge-sheet had been filed.',
    issues:
      'Whether offences punishable with imprisonment "up to 10 years" attract the 60-day or 90-day default bail period under Section 167(2) CrPC (now Section 187(3) BNSS).',
    petitionerArguments:
      'Contended that "not less than ten years" requires a statutory minimum sentence of 10 years, so offences punishable up to 10 years fall within the 60-day period.',
    respondentArguments:
      'Contended that offences punishable up to 10 years allow the investigating agency 90 days to file the charge-sheet.',
    reasoning:
      'Majority construed personal-liberty provisions strictly in favour of the accused, holding that 90 days applies only where minimum imprisonment is 10 years or more (or death/life), and the accused must avail the indefeasible right by offering to furnish bail before the challan is filed.',
    ratio:
      'The 90-day default bail period applies only where the offence carries a minimum punishment of not less than 10 years (or death/life imprisonment); offences punishable "up to 10 years" fall in the 60-day category, and default bail is an indefeasible right exercised by offering bail before challan filing.',
    obiter: '',
    disposition: 'Appeal allowed by 2:1 majority; default bail granted.',
    pinpoints: [
      {
        id: 'pin-rkp-1',
        paragraphRef: 'Majority Holding (16-Aug-2017 PDF)',
        proposition: 'Offences punishable up to 10 years attract the 60-day default bail window, not 90 days.',
        quoteOrSummary:
          'Draft summary from official api.sci.gov.in PDF: 90-day period applies only where minimum punishment is not less than 10 years, life imprisonment, or death.',
        speakerRole: 'court_reasoning',
        contentClassification: 'paraphrase',
        statutoryProvision: 'Sec. 187(3) BNSS 2023 / Sec. 167(2) CrPC 1973',
        sourceVersionNote: 'Draft — Legal Verification Pending (api.sci.gov.in PDF)',
      },
    ],
    subsequentTreatment: 'Draft — Legal Verification Pending (subsequent treatment audit pending Sole-Owner review).',
    reviewedBindingStatus: 'sample_preview_unverified',
    punjabRelevance:
      'Essential for Sangrur / Sunam trial advocates calculating the exact 60-day vs. 90-day challan deadline under Section 187(3) BNSS in non-commercial NDPS, fraud, and cheating prosecutions.',
    officialUrl: 'https://api.sci.gov.in/supremecourt/2017/7091/7091_2017_Judgement_16-Aug-2017.pdf',
    pdfUrl: 'https://api.sci.gov.in/supremecourt/2017/7091/7091_2017_Judgement_16-Aug-2017.pdf',
    unavailableFields: ['reportedCitation', 'neutralCitation', 'obiter'],
    redactedOrConfidential: false,
    collectionTag: 'supreme_court_landmark',
    revisionLabel: 'v1.0-draft',
    reviewState: 'draft',
    isSample: false,
  },
  {
    precedentId: 'prec-sci-deepak-yadav-2022',
    slug: 'deepak-yadav-v-state-of-up-2022-bail-cancellation-vs-setting-aside',
    court: 'Supreme Court of India',
    caseTypeNumberYear: 'Criminal Appeal No. 861 of 2022 (arising out of SLP (Crl.) No. 9655 of 2021)',
    title: 'Deepak Yadav v. State of U.P. & Anr.',
    decisionDate: '2022-05-20',
    coram: '3-Judge Bench — N.V. Ramana, CJI, Krishna Murari, J. (author), and Hima Kohli, J.',
    neutralCitation: 'VERIFICATION PENDING — pre-INSC (2022) official PDF verified',
    reportedCitation: 'VERIFICATION PENDING — official primary source retrieval pending',
    applicableLaw: ['Sec. 483(3) BNSS 2023', 'Sec. 439(2) CrPC 1973'],
    facts:
      'Complainant challenged a High Court order granting regular bail in a grave offence without assigning reasons or considering material factors on record.',
    issues:
      'Distinction between cancellation of bail for supervening post-release misconduct versus setting aside a perverse or unjustified bail order.',
    petitionerArguments:
      'Argued that the High Court ignored the gravity of the offence, specific role, and criminal antecedents while granting bail in a cryptic order.',
    respondentArguments:
      'Argued that liberty once granted should not be revoked absent supervening misuse of bail.',
    reasoning:
      'The 3-Judge Bench drew a sharp doctrinal distinction between revoking bail for post-release misconduct and appellate interference with an unreasoned or perverse grant of bail that omitted relevant material.',
    ratio:
      'Setting aside a perverse or unjustified bail order where the Court failed to consider material factors (gravity of offence, role, antecedents) is distinct from cancellation of bail for supervening post-release misconduct.',
    obiter: '',
    disposition: 'Appeal allowed; impugned bail order set aside.',
    pinpoints: [
      {
        id: 'pin-deepak-1',
        paragraphRef: '3-Judge Bench Holding (20-May-2022 PDF)',
        proposition: 'Perverse or unreasoned bail orders can be set aside even without supervening post-release misconduct.',
        quoteOrSummary:
          'Draft summary from official api.sci.gov.in PDF: Distinguishes supervening-misconduct cancellation from setting aside an unjustified bail order ignoring gravity, role, and antecedents.',
        speakerRole: 'court_reasoning',
        contentClassification: 'paraphrase',
        statutoryProvision: 'Sec. 483(3) BNSS 2023 / Sec. 439(2) CrPC 1973',
        sourceVersionNote: 'Draft — Legal Verification Pending (api.sci.gov.in PDF)',
      },
    ],
    subsequentTreatment: 'Draft — Legal Verification Pending (subsequent treatment audit pending Sole-Owner review).',
    reviewedBindingStatus: 'sample_preview_unverified',
    punjabRelevance:
      'Frequently invoked in Punjab & Haryana High Court CRM-M petitions seeking cancellation/setting aside of Sessions Court bail orders in grave BNS offences.',
    officialUrl: 'https://api.sci.gov.in/supremecourt/2021/28186/28186_2021_6_1502_36038_Judgement_20-May-2022.pdf',
    pdfUrl: 'https://api.sci.gov.in/supremecourt/2021/28186/28186_2021_6_1502_36038_Judgement_20-May-2022.pdf',
    unavailableFields: ['reportedCitation', 'neutralCitation', 'obiter'],
    redactedOrConfidential: false,
    collectionTag: 'supreme_court_landmark',
    revisionLabel: 'v1.0-draft',
    reviewState: 'draft',
    isSample: false,
  },
  {
    precedentId: 'prec-sci-tarun-kumar-2023-insc-1006',
    slug: 'tarun-kumar-v-assistant-director-ed-2023-insc-1006-bail-parity',
    court: 'Supreme Court of India',
    caseTypeNumberYear: 'Criminal Appeal arising out of SLP (Crl.) No. 9431 of 2023',
    title: 'Tarun Kumar v. Assistant Director, Directorate of Enforcement',
    decisionDate: '2023-11-20',
    coram: '2-Judge Bench — Aniruddha Bose, J. and Bela M. Trivedi, J. (authored by Bela M. Trivedi, J.)',
    neutralCitation: '2023 INSC 1006',
    reportedCitation: 'VERIFICATION PENDING — official primary source retrieval pending',
    applicableLaw: ['Sec. 483 BNSS 2023', 'Sec. 439 CrPC 1973', 'Sec. 45 PMLA 2002', 'Art. 21 Constitution of India'],
    facts:
      'Accused in an economic offence prosecution sought bail claiming parity with co-accused who had been released on bail.',
    issues:
      'Whether parity with a co-accused operates as an automatic entitlement to bail without comparing individual roles and incriminating material.',
    petitionerArguments:
      'Claimed parity with similarly placed co-accused granted bail and highlighted prolonged custody.',
    respondentArguments:
      'Distinguished the petitioner role and evidentiary material under PMLA statutory thresholds.',
    reasoning:
      'The Bench held that parity is a persuasive principle grounded in judicial consistency, never a mechanical rule; Courts must compare the exact role and material attributed to each accused while keeping Article 21 speedy-trial safeguards in view.',
    ratio:
      'Parity is not the sole or mechanical ground for granting bail; Courts must compare the exact role and material against each accused, while also emphasising speedy trial under Article 21 when detention continues.',
    obiter: '',
    disposition: 'Appeal disposed of per judgment (2023 INSC 1006).',
    pinpoints: [
      {
        id: 'pin-tarun-1',
        paragraphRef: '2023 INSC 1006 Parity Principle (20-Nov-2023 PDF)',
        proposition: 'Parity requires disciplined comparison of exact role and material, not mechanical replication.',
        quoteOrSummary:
          'Draft summary from official api.sci.gov.in PDF (2023 INSC 1006): Parity is never sole or mechanical; courts compare role and material while respecting Article 21 speedy trial.',
        speakerRole: 'court_reasoning',
        contentClassification: 'paraphrase',
        statutoryProvision: 'Sec. 483 BNSS 2023 / Sec. 439 CrPC 1973 / Art. 21',
        sourceVersionNote: 'Draft — Legal Verification Pending (2023 INSC 1006 PDF)',
      },
    ],
    subsequentTreatment: 'Draft — Legal Verification Pending (subsequent treatment audit pending Sole-Owner review).',
    reviewedBindingStatus: 'sample_preview_unverified',
    punjabRelevance:
      'Key precedent for drafting structured role-comparison parity charts in multi-accused bail petitions before Sangrur Sessions Court and P&H High Court.',
    officialUrl: 'https://api.sci.gov.in/supremecourt/2023/29998/29998_2023_17_1501_48447_Judgement_20-Nov-2023.pdf',
    pdfUrl: 'https://api.sci.gov.in/supremecourt/2023/29998/29998_2023_17_1501_48447_Judgement_20-Nov-2023.pdf',
    unavailableFields: ['reportedCitation', 'obiter'],
    redactedOrConfidential: false,
    collectionTag: 'supreme_court_landmark',
    revisionLabel: 'v1.0-draft',
    reviewState: 'draft',
    isSample: false,
  },
  {
    precedentId: 'prec-sci-inhuman-conditions-1382-prisons-2024',
    slug: 'in-re-inhuman-conditions-1382-prisons-2024-bnss-479',
    court: 'Supreme Court of India',
    caseTypeNumberYear: 'Writ Petition (Civil) No. 406/2013',
    title: 'In Re: Inhuman Conditions in 1382 Prisons (Section 479 BNSS Retroactive Application Order)',
    decisionDate: '2024-11-19',
    coram: '2-Judge Bench — Hrishikesh Roy, J. and S.V.N. Bhatti, J.',
    neutralCitation: 'VERIFICATION PENDING — Order dated 19-Nov-2024 official PDF verified',
    reportedCitation: 'VERIFICATION PENDING — official primary source retrieval pending',
    applicableLaw: ['Sec. 479 BNSS 2023', 'Sec. 436A CrPC 1973'],
    facts:
      'Monitoring directions in the prison-overcrowding writ petition addressing implementation of Section 479 BNSS 2023 for undertrial prisoners whose cases were registered before 1 July 2024.',
    issues:
      'Whether the beneficial first-time offender 1/3rd custody release threshold under Section 479 BNSS applies retrospectively to pre-BNSS pending cases.',
    petitionerArguments:
      'Amicus curiae sought nationwide compliance reports from Jail Superintendents and District Legal Services Authorities.',
    respondentArguments:
      'Union of India confirmed that Section 479 BNSS applies retrospectively to eligible undertrials in pre-01.07.2024 cases.',
    reasoning:
      'The Bench reaffirmed retrospective application of the beneficial provisions of Section 479 BNSS and enforced the Jail Superintendent statutory duty under Section 479(3) to move applications for eligible undertrials.',
    ratio:
      'The beneficial provisions of Section 479 BNSS 2023 (including the 1/3rd first-time offender threshold and the Jail Superintendent duty under Section 479(3)) apply retrospectively to all eligible undertrials in pending cases registered prior to 1 July 2024.',
    obiter: '',
    disposition: 'Compliance directions issued to States and Jail Superintendents.',
    pinpoints: [
      {
        id: 'pin-479-1',
        paragraphRef: 'Order dated 19-Nov-2024 (api.sci.gov.in PDF)',
        proposition: 'Section 479 BNSS 1/3rd first-time offender threshold applies retrospectively to pre-01.07.2024 cases.',
        quoteOrSummary:
          'Draft summary from official api.sci.gov.in Order PDF: Beneficial provisions of Sec. 479 BNSS and Sec. 479(3) Jail Superintendent duty apply to pending cases registered before 1 July 2024.',
        speakerRole: 'final_direction',
        contentClassification: 'paraphrase',
        statutoryProvision: 'Sec. 479 & 479(3) BNSS 2023 / Sec. 436A CrPC 1973',
        sourceVersionNote: 'Draft — Legal Verification Pending (api.sci.gov.in Order PDF)',
      },
    ],
    subsequentTreatment: 'Draft — Legal Verification Pending (subsequent treatment audit pending Sole-Owner review).',
    reviewedBindingStatus: 'sample_preview_unverified',
    punjabRelevance:
      'Directly actionable for District Jail Sangrur undertrial release audits and DLSA legal-aid bail applications for first-time offenders.',
    officialUrl: 'https://api.sci.gov.in/supremecourt/2013/18545/18545_2013_4_10_57306_Order_19-Nov-2024.pdf',
    pdfUrl: 'https://api.sci.gov.in/supremecourt/2013/18545/18545_2013_4_10_57306_Order_19-Nov-2024.pdf',
    unavailableFields: ['reportedCitation', 'neutralCitation', 'obiter'],
    redactedOrConfidential: false,
    collectionTag: 'recent_order',
    revisionLabel: 'v1.0-draft',
    reviewState: 'draft',
    isSample: false,
  },
  {
    precedentId: 'prec-sci-general-insurance-council-2010',
    slug: 'general-insurance-council-v-state-of-andhra-pradesh-2010-seized-vehicles',
    court: 'Supreme Court of India',
    caseTypeNumberYear: 'Writ Petition (C) No. 14 of 2008',
    title: 'General Insurance Council & Ors. v. State of Andhra Pradesh',
    decisionDate: '2010-04-19',
    coram: 'Authored by Hon\u2019ble Mr. Justice Deepak Verma (full co-judge Coram audit: VERIFICATION PENDING — official primary source retrieval pending)',
    neutralCitation: 'VERIFICATION PENDING — pre-INSC (2010) official PDF verified',
    reportedCitation: '(2010) 6 SCC 768',
    applicableLaw: ['Sec. 497 BNSS 2023', 'Sec. 451 CrPC 1973', 'Sec. 503 BNSS 2023', 'Sec. 457 CrPC 1973'],
    facts:
      'General insurers petitioned the Supreme Court highlighting widespread decay of seized, recovered, and abandoned insured vehicles lying in police station premises despite Sunderbhai Ambalal Desai directions.',
    issues:
      'Nationwide operational directions for expeditious release and disposal of seized and recovered vehicles involving registered owners and general insurers.',
    petitionerArguments:
      'Sought streamlined release procedures, photographic documentation, and insurer-claim settlement directives to prevent national waste.',
    respondentArguments:
      'State authorities outlined police malkhana storage constraints and procedural safeguards.',
    reasoning:
      'Supplemented Sunderbhai Ambalal Desai with structured directions for prompt vehicle release on Supurdari / bond after panchnama and photography so vehicles do not deteriorate at police stations.',
    ratio:
      'Nationwide directions supplement Sunderbhai Ambalal Desai to streamline prompt interim release and disposal of seized, recovered, and abandoned vehicles involving owners and general insurers.',
    obiter: '',
    disposition: 'Writ petition disposed of with nationwide directions.',
    pinpoints: [
      {
        id: 'pin-gic-1',
        paragraphRef: '19-Apr-2010 Judgment (api.sci.gov.in/jonew/judis/36239.pdf)',
        proposition: 'Seized and recovered vehicles should be released expeditiously after photography and panchnama.',
        quoteOrSummary:
          'Draft summary from official api.sci.gov.in PDF: Supplements Sunderbhai Ambalal Desai with nationwide vehicle release and insurer claim directions.',
        speakerRole: 'final_direction',
        contentClassification: 'paraphrase',
        statutoryProvision: 'Sec. 497 & 503 BNSS 2023 / Sec. 451 & 457 CrPC 1973',
        sourceVersionNote: 'Draft — Legal Verification Pending (api.sci.gov.in PDF)',
      },
    ],
    subsequentTreatment: 'Draft — Legal Verification Pending (subsequent treatment audit pending Sole-Owner review).',
    reviewedBindingStatus: 'sample_preview_unverified',
    punjabRelevance:
      'Routinely cited in Punjab JMIC / SDJM Supurdari applications for accident, theft-recovered, and insurance-claim vehicles.',
    officialUrl: 'https://api.sci.gov.in/jonew/judis/36239.pdf',
    pdfUrl: 'https://api.sci.gov.in/jonew/judis/36239.pdf',
    unavailableFields: ['neutralCitation', 'obiter'],
    redactedOrConfidential: false,
    collectionTag: 'supreme_court_landmark',
    revisionLabel: 'v1.0-draft',
    reviewState: 'draft',
    isSample: false,
  },
  {
    precedentId: 'prec-sci-bishwajit-dey-2025-insc-32',
    slug: 'bishwajit-dey-v-state-of-assam-2025-insc-32-ndps-vehicle-supurdari',
    court: 'Supreme Court of India',
    caseTypeNumberYear: 'Criminal Appeal No. 87 of 2025 (arising out of SLP (Crl.) No. 13370 of 2024)',
    title: 'Bishwajit Dey v. The State of Assam',
    decisionDate: '2025-01-07',
    coram: 'Authored by Hon\u2019ble Mr. Justice Manmohan (full co-judge Coram audit: VERIFICATION PENDING — official primary source retrieval pending)',
    neutralCitation: '2025 INSC 32',
    reportedCitation: 'VERIFICATION PENDING — official primary source retrieval pending',
    applicableLaw: ['Sec. 497 BNSS 2023', 'Sec. 503 BNSS 2023', 'Sec. 451 CrPC 1973', 'Sec. 60(3) NDPS Act 1985', 'Sec. 63 NDPS Act 1985'],
    facts:
      'Owner of a seized conveyance in an NDPS prosecution sought interim release on Supurdari after lower courts declined custody citing NDPS confiscation provisions.',
    issues:
      'Whether the NDPS Act bars interim release of a seized vehicle on Supurdari and what framework governs innocent third-party owners versus accused owners.',
    petitionerArguments:
      'Contended that an innocent vehicle owner without knowledge or connivance cannot be deprived of his conveyance indefinitely during protracted trial.',
    respondentArguments:
      'Relied on NDPS confiscation provisions under Sections 60(3) and 63 to oppose interim custody.',
    reasoning:
      'Held that the NDPS Act contains no specific bar against interim release and formulated four broad factual scenarios (paragraphs 29-30) distinguishing owner-accused cases from innocent third-party owner claims where interim release on Supurdarinama should normally be favoured.',
    ratio:
      'There is no specific bar under the NDPS Act against interim release of a seized vehicle; Courts must apply the four-scenario framework (paragraphs 29-30) favouring interim release on Supurdarinama to innocent third-party owners so vehicles do not decay in police custody.',
    obiter: '',
    disposition: 'Appeal allowed; interim release framework laid down (2025 INSC 32).',
    pinpoints: [
      {
        id: 'pin-bishwajit-1',
        paragraphRef: 'Paras 29-30 (2025 INSC 32 PDF)',
        proposition: 'Four broad factual scenarios govern interim release of NDPS-seized conveyances.',
        quoteOrSummary:
          'Draft summary from official api.sci.gov.in PDF (2025 INSC 32): No specific NDPS bar against interim vehicle release; innocent third-party owner scenarios normally favour release on Supurdarinama.',
        speakerRole: 'court_reasoning',
        contentClassification: 'paraphrase',
        statutoryProvision: 'Sec. 60(3) & 63 NDPS Act / Sec. 497 & 503 BNSS',
        sourceVersionNote: 'Draft — Legal Verification Pending (2025 INSC 32 PDF)',
      },
    ],
    subsequentTreatment: 'Reaffirmed in Tarun Kumar Majhi (03-Mar-2025) and Denash v. State of Tamil Nadu (2025 INSC 1258). Full audit pending Sole-Owner review.',
    reviewedBindingStatus: 'sample_preview_unverified',
    punjabRelevance:
      'Leading authority for Punjab Special Court (NDPS) Supurdari applications where commercial trucks, tractors, or cars owned by non-accused third parties are seized in Sangrur/Malwa NDPS FIRs.',
    officialUrl: 'https://api.sci.gov.in/supremecourt/2024/19464/19464_2024_15_1501_58331_Judgement_07-Jan-2025.pdf',
    pdfUrl: 'https://api.sci.gov.in/supremecourt/2024/19464/19464_2024_15_1501_58331_Judgement_07-Jan-2025.pdf',
    unavailableFields: ['reportedCitation', 'obiter'],
    redactedOrConfidential: false,
    collectionTag: 'recent_order',
    revisionLabel: 'v1.0-draft',
    reviewState: 'draft',
    isSample: false,
  },
  {
    precedentId: 'prec-sci-denash-2025-insc-1258',
    slug: 'denash-v-state-of-tamil-nadu-2025-insc-1258-ndps-rules-2022',
    court: 'Supreme Court of India',
    caseTypeNumberYear: 'SLP (Crl.) No. 8698 of 2025',
    title: 'Denash v. The State of Tamil Nadu',
    decisionDate: '2025-10-27',
    coram: '2-Judge Bench — Vikram Nath, J. and Sandeep Mehta, J. (authored by Sandeep Mehta, J.)',
    neutralCitation: '2025 INSC 1258',
    reportedCitation: 'VERIFICATION PENDING — official primary source retrieval pending',
    applicableLaw: ['Sec. 497 BNSS 2023', 'Sec. 503 BNSS 2023', 'Sec. 451 CrPC 1973', 'Sec. 457 CrPC 1973', 'Sec. 60(3) NDPS Act 1985', 'Sec. 63 NDPS Act 1985'],
    facts:
      'State opposed interim release of a seized conveyance in an NDPS case contending that the NDPS (Seizure, Storage, Sampling and Disposal) Rules, 2022 (Rules 17, 21, 22 — Drug Disposal Committee) ousted judicial jurisdiction and rendered Bishwajit Dey inapplicable.',
    issues:
      'Whether the subordinate NDPS Disposal Rules, 2022 override Sections 60(3) and 63 of the parent NDPS Act read with Sections 451/457 CrPC (Sections 497/503 BNSS).',
    petitionerArguments:
      'Argued that subordinate rules cannot divest the Special Court or Magistrate of statutory jurisdiction to order interim custody.',
    respondentArguments:
      'Contended that disposal of seized conveyances falls exclusively within Drug Disposal Committee authority under the 2022 Rules.',
    reasoning:
      'The Bench held that delegated legislation (the 2022 Rules) cannot travel beyond or override the parent NDPS Act or BNSS/CrPC interim-custody jurisdiction; confirmed Section 497 BNSS corresponds to Section 451 CrPC and Section 503 BNSS to Section 457 CrPC.',
    ratio:
      'Subordinate NDPS (Seizure, Storage, Sampling and Disposal) Rules, 2022 (Rules 17, 21, 22) cannot override the parent NDPS Act (Sections 60(3) and 63) read with Sections 451 and 457 CrPC (Sections 497 and 503 BNSS); Special Courts and Magistrates retain full jurisdiction to consider interim release to an innocent third-party owner.',
    obiter: '',
    disposition: 'Appeal allowed; judicial jurisdiction for interim release affirmed (2025 INSC 1258).',
    pinpoints: [
      {
        id: 'pin-denash-1',
        paragraphRef: '2025 INSC 1258 Holding (27-Oct-2025 PDF)',
        proposition: 'NDPS Disposal Rules 2022 cannot oust Special Court/Magistrate jurisdiction u/s 497 & 503 BNSS.',
        quoteOrSummary:
          'Draft summary from official api.sci.gov.in PDF (2025 INSC 1258): Drug Disposal Committee rules are subordinate legislation and cannot override Sections 60(3)/63 NDPS Act or Sections 497/503 BNSS.',
        speakerRole: 'court_reasoning',
        contentClassification: 'paraphrase',
        statutoryProvision: 'Sec. 497 & 503 BNSS / Sec. 60(3) & 63 NDPS Act / 2022 Rules',
        sourceVersionNote: 'Draft — Legal Verification Pending (2025 INSC 1258 PDF)',
      },
    ],
    subsequentTreatment: 'Draft — Legal Verification Pending (subsequent treatment audit pending Sole-Owner review).',
    reviewedBindingStatus: 'sample_preview_unverified',
    punjabRelevance:
      'Directly refutes prosecution objections in Punjab NDPS Special Courts claiming the Drug Disposal Committee bars vehicle Supurdari under the 2022 Rules.',
    officialUrl: 'https://api.sci.gov.in/supremecourt/2025/19950/19950_2025_3_1501_65256_Judgement_27-Oct-2025.pdf',
    pdfUrl: 'https://api.sci.gov.in/supremecourt/2025/19950/19950_2025_3_1501_65256_Judgement_27-Oct-2025.pdf',
    unavailableFields: ['reportedCitation', 'obiter'],
    redactedOrConfidential: false,
    collectionTag: 'recent_order',
    revisionLabel: 'v1.0-draft',
    reviewState: 'draft',
    isSample: false,
  },
  {
    precedentId: 'prec-sci-parvinder-singh-2026-insc-519',
    slug: 'parvinder-singh-v-directorate-of-enforcement-2026-insc-519-bnss-223-531',
    court: 'Supreme Court of India',
    caseTypeNumberYear: 'VERIFICATION PENDING — official primary source retrieval pending (Diary No. 44465/2025 PDF verified)',
    title: 'Parvinder Singh v. Directorate of Enforcement',
    decisionDate: '2026-05-19',
    coram: '2-Judge Bench — M.M. Sundresh, J. and Nongmeikapam Kotiswar Singh, J. (authored by M.M. Sundresh, J.)',
    neutralCitation: '2026 INSC 519',
    reportedCitation: 'VERIFICATION PENDING — official primary source retrieval pending',
    applicableLaw: ['Sec. 223(1) Proviso BNSS 2023', 'Sec. 531(2)(a) BNSS 2023', 'Sec. 2(1)(k) BNSS 2023', 'Art. 21 Constitution of India'],
    facts:
      'Prosecution complaint under PMLA was filed on 24 June 2024 (prior to 1 July 2024) and posted for cognizance on 28 June 2024, but judicial cognizance was taken on 2 July 2024 without affording the accused a pre-cognizance hearing under the First Proviso to Section 223(1) BNSS.',
    issues:
      'Whether the First Proviso to Section 223(1) BNSS is a mandatory substantive right and whether mere filing/registration before 1 July 2024 saves CrPC procedure under Section 531(2)(a) BNSS when cognizance occurs on or after 1 July 2024.',
    petitionerArguments:
      'Submitted that judicial inquiry commences only upon application of judicial mind and that cognizance taken on 2 July 2024 without a Section 223(1) Proviso hearing is void.',
    respondentArguments:
      'Relied on Section 531(2)(a) BNSS arguing that filing and administrative registration on 24-28 June 2024 preserved CrPC procedure.',
    reasoning:
      'Held that the First Proviso to Section 223(1) BNSS is a substantive fair-trial right rooted in Article 21; violation renders cognizance void ab initio; and an "inquiry" under Section 2(1)(k) and Section 531(2)(a) BNSS commences only when the Court applies its judicial mind.',
    ratio:
      'The First Proviso to Section 223(1) BNSS is a mandatory substantive fair-trial right under Article 21 whose breach renders cognizance void ab initio; under Section 531(2)(a) BNSS, mere filing or administrative registration does not commence an "inquiry" until judicial mind is applied.',
    obiter: '',
    disposition: 'Cognizance order set aside; pre-cognizance hearing directed within 8 weeks (2026 INSC 519).',
    pinpoints: [
      {
        id: 'pin-parvinder-1',
        paragraphRef: '2026 INSC 519 Holding (19-May-2026 PDF)',
        proposition: 'Section 223(1) Proviso hearing is a substantive Article 21 right; breach renders cognizance void ab initio.',
        quoteOrSummary:
          'Draft summary from official api.sci.gov.in PDF (2026 INSC 519): Inquiry u/s 531(2)(a) commences only upon judicial application of mind; cognizance post-01.07.2024 without s. 223(1) Proviso hearing is void ab initio.',
        speakerRole: 'court_reasoning',
        contentClassification: 'paraphrase',
        statutoryProvision: 'Sec. 223(1) Proviso, Sec. 531(2)(a) & Sec. 2(1)(k) BNSS 2023',
        sourceVersionNote: 'Draft — Legal Verification Pending (2026 INSC 519 PDF)',
      },
    ],
    subsequentTreatment: 'Draft — Legal Verification Pending (subsequent treatment audit pending Sole-Owner review).',
    reviewedBindingStatus: 'sample_preview_unverified',
    punjabRelevance:
      'Critical for Punjab private complaints (Istighasa) and transitional pre-01.07.2024 filings where Magistrates took cognizance after 1 July 2024 without notice to the proposed accused.',
    officialUrl: 'https://api.sci.gov.in/supremecourt/2025/44465/44465_2025_5_1501_71414_Judgement_19-May-2026.pdf',
    pdfUrl: 'https://api.sci.gov.in/supremecourt/2025/44465/44465_2025_5_1501_71414_Judgement_19-May-2026.pdf',
    unavailableFields: ['caseTypeNumberYear', 'reportedCitation', 'obiter'],
    redactedOrConfidential: false,
    collectionTag: 'recent_order',
    revisionLabel: 'v1.0-draft',
    reviewState: 'draft',
    isSample: false,
  },
  {
    precedentId: 'prec-sci-kushal-kumar-agarwal-2025-insc-760',
    slug: 'kushal-kumar-agarwal-v-directorate-of-enforcement-2025-insc-760-bnss-223',
    court: 'Supreme Court of India',
    caseTypeNumberYear: 'VERIFICATION PENDING — official primary source retrieval pending (Diary No. 4952/2025 PDF verified)',
    title: 'Kushal Kumar Agarwal v. Directorate of Enforcement',
    decisionDate: '2025-05-09',
    coram: '2-Judge Bench — Abhay S. Oka, J. and Ujjal Bhuyan, J.',
    neutralCitation: '2025 INSC 760',
    reportedCitation: 'VERIFICATION PENDING — official primary source retrieval pending',
    applicableLaw: ['Sec. 223(1) Proviso BNSS 2023', 'Sec. 44(1)(b) PMLA 2002'],
    facts:
      'Enforcement Directorate filed a prosecution complaint under Section 44(1)(b) PMLA on 2 August 2024 (after BNSS commenced on 1 July 2024), and the Special Judge took cognizance on 20 November 2024 without giving the accused a pre-cognizance hearing.',
    issues:
      'Whether post-BNSS prosecution complaints require mandatory pre-cognizance notice and opportunity of hearing under the First Proviso to Section 223(1) BNSS.',
    petitionerArguments:
      'Contended that Chapter XVI BNSS governs post-01.07.2024 complaints and expressly forbids taking cognizance without hearing the accused.',
    respondentArguments:
      'Defended the Special Judge cognizance order on the basis of special statute procedure.',
    reasoning:
      'Relying on Yash Tuteja and Tarsem Lal, the Bench held that Chapter XVI BNSS applies to PMLA complaints and the First Proviso to Section 223(1) BNSS imposes an express statutory embargo against cognizance without hearing the accused.',
    ratio:
      'The First Proviso to Section 223(1) BNSS imposes an express statutory embargo prohibiting cognizance on post-BNSS complaints without affording the accused an opportunity of being heard.',
    obiter: '',
    disposition: 'Cognizance order set aside on the sole ground of Section 223(1) Proviso violation (2025 INSC 760).',
    pinpoints: [
      {
        id: 'pin-kushal-1',
        paragraphRef: '2025 INSC 760 Holding (09-May-2025 PDF)',
        proposition: 'First Proviso to Section 223(1) BNSS imposes an express statutory embargo on ex parte cognizance.',
        quoteOrSummary:
          'Draft summary from official api.sci.gov.in PDF (2025 INSC 760): Cognizance on post-01.07.2024 complaints without affording pre-cognizance hearing u/s 223(1) Proviso must be set aside.',
        speakerRole: 'court_reasoning',
        contentClassification: 'paraphrase',
        statutoryProvision: 'Sec. 223(1) Proviso BNSS 2023 / Sec. 44(1)(b) PMLA 2002',
        sourceVersionNote: 'Draft — Legal Verification Pending (2025 INSC 760 PDF)',
      },
    ],
    subsequentTreatment: 'Reinforced in Parvinder Singh v. Directorate of Enforcement (2026 INSC 519). Full audit pending Sole-Owner review.',
    reviewedBindingStatus: 'sample_preview_unverified',
    punjabRelevance:
      'Foundational citation for challenging ex parte summoning orders in ordinary BNS private complaints (Istighasa) before Sangrur Sessions Revisional Courts and P&H High Court.',
    officialUrl: 'https://api.sci.gov.in/supremecourt/2025/4952/4952_2025_4_50_61678_Judgement_09-May-2025.pdf',
    pdfUrl: 'https://api.sci.gov.in/supremecourt/2025/4952/4952_2025_4_50_61678_Judgement_09-May-2025.pdf',
    unavailableFields: ['caseTypeNumberYear', 'reportedCitation', 'obiter'],
    redactedOrConfidential: false,
    collectionTag: 'recent_order',
    revisionLabel: 'v1.0-draft',
    reviewState: 'draft',
    isSample: false,
  },
  {
    precedentId: 'prec-sci-sanjabij-tari-2025-insc-1158',
    slug: 'sanjabij-tari-v-kishore-s-borcar-2025-insc-1158-ni-act-138',
    court: 'Supreme Court of India',
    caseTypeNumberYear: 'VERIFICATION PENDING — official primary source retrieval pending (Diary No. 31112/2009 PDF verified)',
    title: 'Sanjabij Tari v. Kishore S. Borcar & Anr.',
    decisionDate: '2025-09-25',
    coram: 'Supreme Court of India (full Coram audit: VERIFICATION PENDING — official primary source retrieval pending)',
    neutralCitation: '2025 INSC 1158',
    reportedCitation: 'VERIFICATION PENDING — official primary source retrieval pending',
    applicableLaw: ['Sec. 138 NI Act 1881', 'Sec. 147 NI Act 1881', 'Sec. 223(1) Proviso BNSS 2023', 'Sec. 5 BNSS 2023'],
    facts:
      'Supreme Court addressed systemic backlog in Section 138 NI Act cheque-dishonour trials, applicability of Section 223(1) Proviso BNSS to NI Act complaints, and revision of the Damodar S. Prabhu compounding cost scale.',
    issues:
      'Whether Section 223(1) Proviso BNSS pre-cognizance hearing applies to Section 138 NI Act complaints and what updated compounding-cost guidelines and filing safeguards govern NI Act trials.',
    petitionerArguments:
      'Submitted on procedural delays, compounding barriers, and statutory special-law carve-outs.',
    respondentArguments:
      'Addressed cheque-dishonour trial streamlining and settlement incentives.',
    reasoning:
      'Clarified that Section 138 NI Act complaints do not require a Section 223(1) Proviso BNSS pre-cognizance hearing; revised Damodar S. Prabhu compounding costs (0% before defence evidence, 5% before judgment, 7.5% at Sessions/HC, 10% at SC); and directed mandatory complaint synopses and modern summons/payment measures.',
    ratio:
      'Section 138 NI Act complaints are carved out from the mandatory Section 223(1) Proviso BNSS pre-cognizance hearing; compounding costs under Damodar S. Prabhu are revised to 0% before defence evidence, 5% before judgment, 7.5% in Sessions/High Court, and 10% in the Supreme Court, alongside mandatory complaint synopses and dasti/electronic summons.',
    obiter: '',
    disposition: 'Judgment delivered with nationwide Section 138 NI Act guidelines (2025 INSC 1158).',
    pinpoints: [
      {
        id: 'pin-sanjabij-1',
        paragraphRef: '2025 INSC 1158 Guidelines (25-Sep-2025 PDF)',
        proposition: 'Section 138 NI Act complaints are excluded from s. 223(1) Proviso BNSS hearing; compounding scale revised.',
        quoteOrSummary:
          'Draft summary from official api.sci.gov.in PDF (2025 INSC 1158): Carves out s. 138 NI Act from s. 223(1) Proviso hearing, updates compounding costs (0%/5%/7.5%/10%), and mandates complaint synopsis.',
        speakerRole: 'final_direction',
        contentClassification: 'paraphrase',
        statutoryProvision: 'Sec. 138 & 147 NI Act 1881 / Sec. 5 & 223(1) BNSS 2023',
        sourceVersionNote: 'Draft — Legal Verification Pending (2025 INSC 1158 PDF)',
      },
    ],
    subsequentTreatment: 'Modifies Damodar S. Prabhu (2010) 5 SCC 663 compounding cost scale. Full audit pending Sole-Owner review.',
    reviewedBindingStatus: 'sample_preview_unverified',
    punjabRelevance:
      'Directly governs every NACT complaint filed in Sunam, Dhuri, Moonak, and Sangrur JMIC courts — mandatory top synopsis and 0% compounding cost incentive before defence evidence.',
    officialUrl: 'https://api.sci.gov.in/supremecourt/2009/31112/31112_2009_12_1501_64549_Judgement_25-Sep-2025.pdf',
    pdfUrl: 'https://api.sci.gov.in/supremecourt/2009/31112/31112_2009_12_1501_64549_Judgement_25-Sep-2025.pdf',
    unavailableFields: ['caseTypeNumberYear', 'reportedCitation', 'coram', 'obiter'],
    redactedOrConfidential: false,
    collectionTag: 'recent_order',
    revisionLabel: 'v1.0-draft',
    reviewState: 'draft',
    isSample: false,
  },
  {
    precedentId: 'prec-sci-rakesh-ranjan-shrivastava-2024-insc-205',
    slug: 'rakesh-ranjan-shrivastava-v-state-of-jharkhand-2024-insc-205-ni-act-143a',
    court: 'Supreme Court of India',
    caseTypeNumberYear: 'VERIFICATION PENDING — official primary source retrieval pending (Diary No. 7859/2023 PDF verified)',
    title: 'Rakesh Ranjan Shrivastava v. State of Jharkhand',
    decisionDate: '2024-03-15',
    coram: 'Supreme Court of India (full Coram audit: VERIFICATION PENDING — official primary source retrieval pending)',
    neutralCitation: '2024 INSC 205',
    reportedCitation: 'VERIFICATION PENDING — official primary source retrieval pending',
    applicableLaw: ['Sec. 143A NI Act 1881', 'Sec. 138 NI Act 1881'],
    facts:
      'Accused in a Section 138 NI Act prosecution challenged a mechanical order directing deposit of 20% interim compensation under Section 143A NI Act without evaluating defence plausibility or financial hardship.',
    issues:
      'Whether Section 143A(1) NI Act interim compensation is mandatory or discretionary and what parameters must guide the Magistrate.',
    petitionerArguments:
      'Contended that the word "may" in Section 143A makes interim compensation discretionary and requires a reasoned order.',
    respondentArguments:
      'Argued for routine grant of 20% interim compensation to deter dilatory cheque-dishonour trials.',
    reasoning:
      'Held that Section 143A is strictly discretionary; Courts must apply judicial mind and pass a reasoned order weighing prima facie case of complainant, plausibility of defence, and financial capacity/hardship.',
    ratio:
      'Interim compensation up to 20% under Section 143A NI Act is strictly discretionary, not mandatory; Magistrates must record reasons weighing prima facie case, plausibility of defence, and financial hardship before fixing any quantum.',
    obiter: '',
    disposition: 'Appeal allowed; parameters for Section 143A discretion settled (2024 INSC 205).',
    pinpoints: [
      {
        id: 'pin-rrs-1',
        paragraphRef: '2024 INSC 205 Parameters (15-Mar-2024 PDF)',
        proposition: 'Section 143A interim compensation is discretionary and requires a reasoned multi-factor order.',
        quoteOrSummary:
          'Draft summary from official api.sci.gov.in PDF (2024 INSC 205): Mechanical 20% orders are impermissible; courts must weigh prima facie case, plausible defence, and financial hardship.',
        speakerRole: 'court_reasoning',
        contentClassification: 'paraphrase',
        statutoryProvision: 'Sec. 143A NI Act 1881',
        sourceVersionNote: 'Draft — Legal Verification Pending (2024 INSC 205 PDF)',
      },
    ],
    subsequentTreatment: 'Draft — Legal Verification Pending (subsequent treatment audit pending Sole-Owner review).',
    reviewedBindingStatus: 'sample_preview_unverified',
    punjabRelevance:
      'Standard defence authority in Punjab JMIC NACT courts to oppose routine 20% interim compensation applications and support Criminal Revisions under Section 438 BNSS.',
    officialUrl: 'https://api.sci.gov.in/supremecourt/2023/7859/7859_2023_8_1502_51462_Judgement_15-Mar-2024.pdf',
    pdfUrl: 'https://api.sci.gov.in/supremecourt/2023/7859/7859_2023_8_1502_51462_Judgement_15-Mar-2024.pdf',
    unavailableFields: ['caseTypeNumberYear', 'reportedCitation', 'coram', 'obiter'],
    redactedOrConfidential: false,
    collectionTag: 'subject_collection',
    revisionLabel: 'v1.0-draft',
    reviewState: 'draft',
    isSample: false,
  },
  {
    precedentId: 'prec-sci-srikant-upadhyay-2024-insc-202',
    slug: 'srikant-upadhyay-v-state-of-bihar-2024-insc-202-po-anticipatory-bail-bar',
    court: 'Supreme Court of India',
    caseTypeNumberYear: 'VERIFICATION PENDING — official primary source retrieval pending (Diary No. 24813/2023 PDF verified)',
    title: 'Srikant Upadhyay & Ors. v. State of Bihar & Anr.',
    decisionDate: '2024-03-14',
    coram: 'Supreme Court of India (full Coram audit: VERIFICATION PENDING — official primary source retrieval pending)',
    neutralCitation: '2024 INSC 202',
    reportedCitation: 'VERIFICATION PENDING — official primary source retrieval pending',
    applicableLaw: ['Sec. 84 BNSS 2023', 'Sec. 82 CrPC 1973', 'Sec. 482 BNSS 2023', 'Sec. 438 CrPC 1973'],
    facts:
      'Accused against whom non-bailable warrants and proclamation proceedings under Section 82 CrPC had been initiated sought anticipatory bail under Section 438 CrPC.',
    issues:
      'Maintainability and grant of anticipatory bail after issuance of proclamation proceedings under Section 82 CrPC (now Section 84 BNSS).',
    petitionerArguments:
      'Sought pre-arrest protection despite pending proclamation proceedings.',
    respondentArguments:
      'Opposed anticipatory bail on the ground that an absconder evading process cannot invoke extraordinary pre-arrest discretion.',
    reasoning:
      'Reaffirmed that once proclamation proceedings under Section 82 CrPC (Section 84 BNSS) are initiated and the accused is declared absconding/proclaimed, anticipatory bail is ordinarily barred except in exceptional circumstances.',
    ratio:
      'Once proclamation proceedings under Section 82 CrPC (now Section 84 BNSS) issue and an accused is declared proclaimed/absconding, anticipatory bail under Section 438 CrPC (Section 482 BNSS) is ordinarily barred; the proper remedy is to challenge the defective proclamation order directly.',
    obiter: '',
    disposition: 'Anticipatory bail bar for proclaimed/absconding accused reaffirmed (2024 INSC 202).',
    pinpoints: [
      {
        id: 'pin-srikant-1',
        paragraphRef: '2024 INSC 202 Holding (14-Mar-2024 PDF)',
        proposition: 'Anticipatory bail is ordinarily barred once proclamation proceedings under s. 82 CrPC / s. 84 BNSS issue.',
        quoteOrSummary:
          'Draft summary from official api.sci.gov.in PDF (2024 INSC 202): Proclaimed/absconding accused cannot ordinarily obtain anticipatory bail; challenge the underlying PO order directly.',
        speakerRole: 'court_reasoning',
        contentClassification: 'paraphrase',
        statutoryProvision: 'Sec. 84 & 482 BNSS 2023 / Sec. 82 & 438 CrPC 1973',
        sourceVersionNote: 'Draft — Legal Verification Pending (2024 INSC 202 PDF)',
      },
    ],
    subsequentTreatment: 'Draft — Legal Verification Pending (subsequent treatment audit pending Sole-Owner review).',
    reviewedBindingStatus: 'sample_preview_unverified',
    punjabRelevance:
      'Crucial strategic warning for Punjab practitioners: never file anticipatory bail u/s 482 BNSS while a live PO order stands; first file CRM-M u/s 528 BNSS or Revision u/s 438 BNSS challenging the PO order.',
    officialUrl: 'https://api.sci.gov.in/supremecourt/2023/24813/24813_2023_13_1501_51311_Judgement_14-Mar-2024.pdf',
    pdfUrl: 'https://api.sci.gov.in/supremecourt/2023/24813/24813_2023_13_1501_51311_Judgement_14-Mar-2024.pdf',
    unavailableFields: ['caseTypeNumberYear', 'reportedCitation', 'coram', 'obiter'],
    redactedOrConfidential: false,
    collectionTag: 'subject_collection',
    revisionLabel: 'v1.0-draft',
    reviewState: 'draft',
    isSample: false,
  },
  {
    precedentId: 'prec-sci-daljit-singh-2025-insc-21',
    slug: 'daljit-singh-v-state-of-haryana-2025-insc-21-sec-174a-ipc-209-bns',
    court: 'Supreme Court of India',
    caseTypeNumberYear: 'VERIFICATION PENDING — official primary source retrieval pending (Diary No. 35994/2023 PDF verified)',
    title: 'Daljit Singh v. State of Haryana & Anr.',
    decisionDate: '2025-01-02',
    coram: 'Supreme Court of India (full Coram audit: VERIFICATION PENDING — official primary source retrieval pending)',
    neutralCitation: '2025 INSC 21',
    reportedCitation: 'VERIFICATION PENDING — official primary source retrieval pending',
    applicableLaw: ['Sec. 209 BNS 2023', 'Sec. 174A IPC 1860', 'Sec. 84 BNSS 2023', 'Sec. 82 CrPC 1973', 'Sec. 138 NI Act 1881'],
    facts:
      'Accused declared a proclaimed person in a Section 138 NI Act matter faced a consequential FIR under Section 174A IPC (now Section 209 BNS) and sought quashing after settlement/challenge to the underlying proclamation.',
    issues:
      'Whether Section 174A IPC (Section 209 BNS) is an independent substantive offence and when consequential FIRs under it warrant quashing.',
    petitionerArguments:
      'Contended that once the underlying Section 138 NI Act dispute is resolved or the proclamation is set aside, continuing Section 174A prosecution serves no public purpose.',
    respondentArguments:
      'Submitted that Section 174A IPC is a standalone offence independent of the main complaint.',
    reasoning:
      'Clarified that while Section 174A IPC (now Section 209 BNS) is a standalone substantive offence, Courts may examine the validity of the underlying proclamation and subsequent compromise/acquittal when considering quashing.',
    ratio:
      'Section 174A IPC (now Section 209 BNS) is a standalone offence distinct from the underlying complaint, yet Courts assess defects in the proclamation order and settlement/closure of the main proceeding when adjudicating quashing petitions.',
    obiter: '',
    disposition: 'Judgment delivered clarifying Section 174A IPC / Section 209 BNS quashing principles (2025 INSC 21).',
    pinpoints: [
      {
        id: 'pin-daljit-1',
        paragraphRef: '2025 INSC 21 Holding (02-Jan-2025 PDF)',
        proposition: 'Clarifies standalone nature vs. quashing parameters of consequential Section 174A IPC / 209 BNS FIRs.',
        quoteOrSummary:
          'Draft summary from official api.sci.gov.in PDF (2025 INSC 21): Addresses standalone status of s. 174A IPC (s. 209 BNS) and quashing where proclamation is defective or underlying dispute is settled.',
        speakerRole: 'court_reasoning',
        contentClassification: 'paraphrase',
        statutoryProvision: 'Sec. 209 BNS 2023 / Sec. 174A IPC 1860 / Sec. 84 BNSS 2023',
        sourceVersionNote: 'Draft — Legal Verification Pending (2025 INSC 21 PDF)',
      },
    ],
    subsequentTreatment: 'Draft — Legal Verification Pending (subsequent treatment audit pending Sole-Owner review).',
    reviewedBindingStatus: 'sample_preview_unverified',
    punjabRelevance:
      'Directly arises from Punjab & Haryana jurisdiction and governs composite CRM-M quashing petitions for PO orders and consequential Section 209 BNS / 174A IPC FIRs across Punjab.',
    officialUrl: 'https://api.sci.gov.in/supremecourt/2023/35994/35994_2023_17_1506_58238_Judgement_02-Jan-2025.pdf',
    pdfUrl: 'https://api.sci.gov.in/supremecourt/2023/35994/35994_2023_17_1506_58238_Judgement_02-Jan-2025.pdf',
    unavailableFields: ['caseTypeNumberYear', 'reportedCitation', 'coram', 'obiter'],
    redactedOrConfidential: false,
    collectionTag: 'punjab_haryana_hc',
    revisionLabel: 'v1.0-draft',
    reviewState: 'draft',
    isSample: false,
  },
];

/**
 * Combined Precedent Library catalog uniting the 4 Phase 07 structural sample fixtures
 * with the 16 draft primary Supreme Court records (20 records total).
 * Note: `filterPublicPrecedents()` automatically hides `reviewState: 'draft'` entries
 * until Sole-Owner 4-part verification approves them.
 */
export const ALL_PRECEDENT_LIBRARY_RECORDS: PrecedentRecord[] = [
  ...SAMPLE_PRECEDENT_RECORDS,
  ...DRAFT_VERIFIED_PRECEDENT_RECORDS,
];

export const SAMPLE_STUDY_CHANGE_NOTICES: StudyChangeNotice[] = [
  {
    noticeId: 'scn-sample-bail-pinpoint-v1-1',
    targetType: 'precedent',
    targetId: 'prec-sample-bail-checklist',
    targetTitle: '[Sample Citation - Replace via Admin] Arrest Safeguards & Remand Scrutiny Framework',
    changeType: 'pinpoint_repair',
    revisionFrom: 'v1.0',
    revisionTo: 'v1.1',
    summary:
      'Corrected pinpoint paragraph reference for the Magistrate remand checklist inspection rule from Para 12 to Para 14 after Owner editorial verification.',
    beforeText: 'Pinpoint locator: Para 12 (previous draft index)',
    afterText: 'Pinpoint locator: Para 14 (verified paragraph numbering in sample fixture v1.1)',
    affectedLessons: [
      'Module 01 — Opposing Police Remand (Sec. 187 BNSS)',
      'Module 02 — Bail Drafting & Surety Workflow',
    ],
    affectedTranslations: ['Punjabi (pa) remand glossary terminology aligned'],
    affectedDiagrams: ['Criminal Case Lifecycle Stage 04 — Arrest & First Production'],
    editorialStatus: 'approved',
  },
  {
    noticeId: 'scn-sample-local-var-sangrur',
    targetType: 'lesson',
    targetId: 'bail-drafting-and-surety-robkar-workflow',
    targetTitle: 'Module 02 — Bail Drafting, Surety Verification & Robkar Workflow',
    changeType: 'local_variation',
    revisionFrom: 'v2.0',
    revisionTo: 'v2.1',
    summary:
      'Added Punjab district practice clarification distinguishing Sangrur Nazarat / Patwari jamabandi verification timing prior to Robkar issuance.',
    beforeText: 'Surety bonds accepted upon oral verification of Aadhaar only.',
    afterText:
      'District practice requires verified property/fard valuation or FDR endorsement per Magistrate direction prior to Robkar issuance.',
    affectedLessons: ['Module 02 — Bail Drafting & Surety Robkar Workflow'],
    affectedTranslations: ['English & Punjabi surety-bond checklist updated'],
    affectedDiagrams: ['Stage 06 — Bail Bond & Robkar Release Flow'],
    editorialStatus: 'approved',
  },
  {
    noticeId: 'scn-unapproved-draft-notice',
    targetType: 'precedent',
    targetId: 'prec-sample-phhc-ndps-52a',
    targetTitle: 'Pending Review — Draft Notice (Must Not Surface Publicly)',
    changeType: 'textual_correction',
    revisionFrom: 'v1.0',
    revisionTo: 'v1.1-draft',
    summary: 'Unreviewed proposal awaiting Owner editorial approval.',
    affectedLessons: ['Module 03 — NDPS Section 52A'],
    affectedTranslations: [],
    affectedDiagrams: [],
    editorialStatus: 'pending_review',
  },
];

export function isDraftBlockedFromPublic(record: Pick<PrecedentRecord, 'reviewState'>): boolean {
  return record.reviewState === 'draft' || record.reviewState === 'in_review';
}

export function filterPublicPrecedents(
  records: PrecedentRecord[],
  options?: { includeWithdrawn?: boolean }
): PrecedentRecord[] {
  const includeWithdrawn = options?.includeWithdrawn ?? false;
  return records.filter((rec) => {
    if (isDraftBlockedFromPublic(rec)) return false;
    if (!includeWithdrawn && rec.reviewState === 'withdrawn') return false;
    return true;
  });
}

export function filterApprovedStudyNotices(notices: StudyChangeNotice[]): StudyChangeNotice[] {
  return notices.filter((notice) => notice.editorialStatus === 'approved');
}

export function isDiscoveryIndexOnly(source: Pick<SourceRegistryEntry, 'sourceClass'>): boolean {
  return source.sourceClass === 'discovery_index';
}

export function validatePrimaryCitationSource(
  sourceId: string,
  registry: SourceRegistryEntry[] = INITIAL_SOURCE_REGISTRY
): { allowedAsPrimary: boolean; source?: SourceRegistryEntry; warning?: string } {
  const entry = registry.find((s) => s.sourceId === sourceId);
  if (!entry) {
    return {
      allowedAsPrimary: false,
      warning: 'Unknown source ID: verify against official primary court or India Code portals.',
    };
  }
  if (entry.status === 'withdrawn' || entry.status === 'superseded') {
    return {
      allowedAsPrimary: false,
      source: entry,
      warning: `Source "${entry.issuer}" is marked ${entry.status}; check replacement history before relying on it.`,
    };
  }
  if (entry.sourceClass === 'discovery_index') {
    return {
      allowedAsPrimary: false,
      source: entry,
      warning: `${entry.issuer} is classified as a non-primary discovery index. Verify the exact proposition against a Primary Official source (India Code, SCI/e-SCR, P&H HC, or eGazette) before citing.`,
    };
  }
  return { allowedAsPrimary: true, source: entry };
}

export function comparePrecedents(
  left: PrecedentRecord,
  right: PrecedentRecord
): PrecedentComparison {
  const leftLawSet = new Set(left.applicableLaw);
  const rightLawSet = new Set(right.applicableLaw);

  const sharedStatutes = left.applicableLaw.filter((s) => rightLawSet.has(s));
  const leftOnlyStatutes = left.applicableLaw.filter((s) => !rightLawSet.has(s));
  const rightOnlyStatutes = right.applicableLaw.filter((s) => !leftLawSet.has(s));

  const distinguishingPoints: string[] = [];
  if (left.court !== right.court) {
    distinguishingPoints.push(`Forum hierarchy differs: ${left.court} vs. ${right.court}.`);
  }
  if (left.collectionTag !== right.collectionTag) {
    distinguishingPoints.push(
      `Collection category differs: ${COLLECTION_TAG_LABELS[left.collectionTag]} vs. ${COLLECTION_TAG_LABELS[right.collectionTag]}.`
    );
  }
  if (leftOnlyStatutes.length > 0 || rightOnlyStatutes.length > 0) {
    distinguishingPoints.push(
      `Statutory scope diverges (${leftOnlyStatutes.length} unique to left; ${rightOnlyStatutes.length} unique to right).`
    );
  }
  if (left.disposition !== right.disposition) {
    distinguishingPoints.push('Operative dispositions and procedural outcomes differ.');
  }

  const warnings: string[] = [];
  if (left.isSample || right.isSample) {
    warnings.push('One or both records are Sample Training Fixtures — replace via Owner Studio before live court reliance.');
  }
  if (left.reviewState === 'withdrawn' || right.reviewState === 'withdrawn') {
    warnings.push('WITHDRAWN ALERT: One compared precedent has been withdrawn by editorial review.');
  }
  if (left.redactedOrConfidential || right.redactedOrConfidential) {
    warnings.push('CONFIDENTIAL / REDACTED: One record restricts sensitive factual disclosure.');
  }

  return {
    left,
    right,
    sharedStatutes,
    leftOnlyStatutes,
    rightOnlyStatutes,
    distinguishingPoints,
    warnings,
  };
}

export function inspectSentencePinpoint(
  precedent: PrecedentRecord,
  pinpointId?: string
): CitationInspectionResult {
  const pinpoint =
    precedent.pinpoints.find((p) => p.id === pinpointId) ?? precedent.pinpoints[0];

  const citationParts = [
    precedent.neutralCitation?.trim() ? `Neutral: ${precedent.neutralCitation}` : null,
    precedent.reportedCitation?.trim() ? `Reported: ${precedent.reportedCitation}` : null,
  ].filter(Boolean);

  const warnings: string[] = [];
  if (precedent.isSample) {
    warnings.push('Sample fixture (isSample: true) — not for real filing without official court verification.');
  }
  if (precedent.reviewState === 'withdrawn') {
    warnings.push(`Withdrawn: ${precedent.withdrawalReason || 'Withdrawn by editorial review.'}`);
  }
  if (precedent.redactedOrConfidential) {
    warnings.push(precedent.redactionNotice || 'Confidentiality redaction active.');
  }
  if (pinpoint.speakerRole === 'counsel_submission') {
    warnings.push('Speaker caution: This pinpoint records counsel submission, NOT the court holding.');
  }
  if (pinpoint.speakerRole === 'quoted_precedent') {
    warnings.push('Attribution caution: This passage quotes an earlier precedent; verify original judgment.');
  }

  return {
    precedentId: precedent.precedentId,
    precedentTitle: precedent.title,
    pinpoint,
    speakerRoleLabel: SPEAKER_ROLE_LABELS[pinpoint.speakerRole],
    classificationLabel: CONTENT_CLASSIFICATION_LABELS[pinpoint.contentClassification],
    citationDisplay: citationParts.join(' · ') || precedent.caseTypeNumberYear,
    revisionLabel: precedent.revisionLabel,
    officialUrl: precedent.officialUrl || 'https://www.sci.gov.in/',
    isWithdrawn: precedent.reviewState === 'withdrawn',
    isRestrictedConfidential: precedent.redactedOrConfidential,
    warnings,
  };
}

export function propagateCorrectionOrWithdrawal(
  cards: PrivateResearchCard[],
  precedents: PrecedentRecord[],
  notices: StudyChangeNotice[]
): PropagatedResearchCardState[] {
  const precedentMap = new Map(precedents.map((p) => [p.precedentId, p]));
  const approvedNotices = filterApprovedStudyNotices(notices);

  return cards.map((card) => {
    const precedent = precedentMap.get(card.precedentId);
    const matchedNotices = approvedNotices.filter(
      (n) => n.targetId === card.precedentId || n.targetTitle === card.precedentTitle
    );

    if (precedent?.reviewState === 'withdrawn' || card.sourceRevisionStatus === 'withdrawn') {
      return {
        card,
        effectiveStatus: 'withdrawn',
        latestPrecedentRevision: precedent?.revisionLabel,
        matchedNotices,
        exportAllowed: false,
        statusNote:
          precedent?.withdrawalReason ||
          'Source withdrawn by editorial governance — blocked from citation export.',
      };
    }

    const hasWithdrawalNotice = matchedNotices.some((n) => n.changeType === 'withdrawal');
    if (hasWithdrawalNotice) {
      return {
        card,
        effectiveStatus: 'withdrawn',
        latestPrecedentRevision: precedent?.revisionLabel,
        matchedNotices,
        exportAllowed: false,
        statusNote: 'Approved withdrawal notice blocks citation export until replaced.',
      };
    }

    const hasRevisionAdvance =
      Boolean(precedent && precedent.revisionLabel !== card.sourceVersion) ||
      matchedNotices.length > 0;

    if (hasRevisionAdvance) {
      return {
        card,
        effectiveStatus: 'corrected',
        latestPrecedentRevision: precedent?.revisionLabel ?? matchedNotices[0]?.revisionTo,
        matchedNotices,
        exportAllowed: !card.redactedOrConfidential && !(precedent?.redactedOrConfidential ?? false),
        statusNote: matchedNotices[0]?.summary ||
          `Updated source revision available (${precedent?.revisionLabel}). Review pinpoint locator before citing.`,
      };
    }

    const isRedacted = card.redactedOrConfidential || (precedent?.redactedOrConfidential ?? false);
    return {
      card,
      effectiveStatus: card.sourceRevisionStatus,
      latestPrecedentRevision: precedent?.revisionLabel,
      matchedNotices: [],
      exportAllowed: !isRedacted,
      statusNote: isRedacted
        ? 'Confidential / Redacted source: verbatim export restricted.'
        : 'Current with verified source revision.',
    };
  });
}

export function exportResearchCardsRestricted(
  cards: PrivateResearchCard[],
  precedents: PrecedentRecord[],
  notices: StudyChangeNotice[] = [],
  format: 'markdown' | 'text' = 'markdown'
): ExportedCitationResult {
  const propagated = propagateCorrectionOrWithdrawal(cards, precedents, notices);
  const blockedWithdrawnIds: string[] = [];
  const redactedCardIds: string[] = [];
  const blocks: string[] = [];

  for (const state of propagated) {
    const { card } = state;
    if (state.effectiveStatus === 'withdrawn') {
      blockedWithdrawnIds.push(card.id);
      blocks.push(
        format === 'markdown'
          ? `> **[EXPORT BLOCKED — WITHDRAWN SOURCE]** ${card.precedentTitle} (${card.passageLocator}) — ${state.statusNote}`
          : `[EXPORT BLOCKED — WITHDRAWN SOURCE] ${card.precedentTitle} (${card.passageLocator}) — ${state.statusNote}`
      );
      continue;
    }

    if (card.redactedOrConfidential || !state.exportAllowed) {
      redactedCardIds.push(card.id);
      blocks.push(
        format === 'markdown'
          ? `### [REDACTED / RESTRICTED] ${card.precedentTitle}\n- **Locator:** ${card.passageLocator}\n- **Source Version:** ${card.sourceVersion}\n- **Notice:** Verbatim proposition suppressed due to statutory confidentiality / redaction.`
          : `[REDACTED / RESTRICTED] ${card.precedentTitle}\nLocator: ${card.passageLocator}\nSource Version: ${card.sourceVersion}\nNotice: Verbatim proposition suppressed due to statutory confidentiality / redaction.`
      );
      continue;
    }

    const revisionTag =
      state.effectiveStatus === 'corrected' && state.latestPrecedentRevision
        ? `${card.sourceVersion} (Updated to ${state.latestPrecedentRevision}: ${state.statusNote})`
        : card.sourceVersion;

    if (format === 'markdown') {
      blocks.push(
        [
          `### ${card.precedentTitle}`,
          `- **Classification:** ${CONTENT_CLASSIFICATION_LABELS[card.contentClassification]}`,
          `- **Judicial Proposition:** ${card.proposition}`,
          `- **Passage Locator:** ${card.passageLocator}`,
          `- **Source Version:** ${revisionTag}`,
          `- **Access Date:** ${card.accessDate}`,
          `- **Official Source URL:** ${card.officialSourceUrl || 'Verify via primary court portal'}`,
          card.learnerComment.trim()
            ? `- **Learner Comment (Separate from Holding):** ${card.learnerComment}`
            : null,
        ]
          .filter(Boolean)
          .join('\n')
      );
    } else {
      blocks.push(
        [
          card.precedentTitle,
          `Classification: ${CONTENT_CLASSIFICATION_LABELS[card.contentClassification]}`,
          `Judicial Proposition: ${card.proposition}`,
          `Passage Locator: ${card.passageLocator}`,
          `Source Version: ${revisionTag}`,
          `Access Date: ${card.accessDate}`,
          `Official Source URL: ${card.officialSourceUrl || 'Verify via primary court portal'}`,
          card.learnerComment.trim()
            ? `Learner Comment (Separate from Holding): ${card.learnerComment}`
            : null,
        ]
          .filter(Boolean)
          .join('\n')
      );
    }
  }

  const exportReadiness = evaluateBriefExportReadiness(
    cards.map((card) => ({
      id: card.id,
      title: card.precedentTitle,
      editorialStage: 'draft' as const,
      verification: {
        officialSourceUrl: card.officialSourceUrl || 'https://www.sci.gov.in/',
        documentVerified: false,
        caseIdentityVerified: false,
        relevantParagraphsVerified: false,
        subsequentTreatmentChecked: false,
        verifiedParagraphRefs: [],
        reviewerId: '',
        reviewedAt: '',
      },
    }))
  );

  const header =
    format === 'markdown'
      ? `# CLPA Private Research Citation Export\n\n_${exportReadiness.disclaimer}_\n\n`
      : `CLPA PRIVATE RESEARCH CITATION EXPORT\n${exportReadiness.disclaimer}\n\n`;

  return {
    exportedText: header + blocks.join('\n\n---\n\n'),
    includedCount: cards.length - blockedWithdrawnIds.length - redactedCardIds.length,
    blockedWithdrawnIds,
    redactedCardIds,
    filingReady: false,
    exportReadiness,
  };
}
