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
    notes: 'Primary source for Supreme Court neutral citations ([Year] INSC No.) and signed PDFs.',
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
