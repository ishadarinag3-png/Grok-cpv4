import {
  canPersistToUnencryptedLocalStorage,
  evaluateBriefExportReadiness,
  type BriefCandidateItem,
  type BriefExportReadiness,
} from '../legal-verification';

function hasWholeWordCaseInsensitive(haystack: string, needle: string): boolean {
  const lowerNeedle = needle.toLowerCase();
  if (!lowerNeedle) return false;
  const lowerHaystack = haystack.toLowerCase();
  const isWordChar = (ch: string | undefined): boolean =>
    ch !== undefined &&
    ((ch >= 'a' && ch <= 'z') || (ch >= '0' && ch <= '9') || ch === '_');

  let index = lowerHaystack.indexOf(lowerNeedle);
  while (index !== -1) {
    const before = index > 0 ? lowerHaystack[index - 1] : undefined;
    const after =
      index + lowerNeedle.length < lowerHaystack.length
        ? lowerHaystack[index + lowerNeedle.length]
        : undefined;
    if (!isWordChar(before) && !isWordChar(after)) {
      return true;
    }
    index = lowerHaystack.indexOf(lowerNeedle, index + 1);
  }
  return false;
}

/**
 * Phase 06 (P06.01–P06.04, P06.07–P06.13) — Shared Fictional Matter,
 * Canonical Court-Office Workflow, Drafting Template Registry, Validation Engine,
 * and Idempotent Learner-Scoped Branch State Machine.
 *
 * Governance Invariants:
 * - Zero fabricated real case citations or real litigant PII.
 * - One canonical versioned fictional matter (`MATTER-PB-SYN-001`) shared across
 *   Tracker, Court-Office Simulator, Drafting Lab, Virtual Courtroom, Next-Hearing
 *   Preparation Desk, linked lessons, exercises, and printable checklists.
 * - Learner edits apply only to learner-scoped branches; shared templates stay immutable.
 * - Real client uploads are rejected both in UI and server handlers (P06.13).
 */

export type VerificationStatusTag =
  | 'fictional-training-fact'
  | 'locally-verified-official-source'
  | 'private-mechanics-fixture'
  | 'awaiting-legal-review'
  | 'pending-local-verification';

export type WorkflowOutcomeKind =
  | 'in-progress'
  | 'objection-raised'
  | 'accepted-for-hearing'
  | 'order-recorded'
  | 'referred-to-proper-forum'
  | 'rejected-returned';

export interface BeginnerFourQuestions {
  whoHasFile: string;
  whatHappenedAndDisputed: string;
  whatNextAndSource: string;
  verificationClassification: string;
}

export interface CanonicalWorkflowStep {
  stepId: string;
  order: number;
  swimlane: 'advocate-chamber' | 'filing-counter-ahlmad' | 'scrutiny-reader' | 'presiding-court';
  swimlaneLabel: string;
  swimlaneLabelPa: string;
  titleEn: string;
  titlePa: string;
  titleHi: string;
  preparer: string;
  submitter: string;
  receivingOffice: string;
  receivingOfficial: string;
  locality: string;
  incomingDocRevision: string;
  outgoingDocRevision: string;
  registerOrEndorsement: string;
  scrutinyResult: 'pending' | 'passed' | 'objection' | 'referred' | 'rejected';
  objectionNote?: string;
  responsiblePerson: string;
  availableCorrectiveActions: string[];
  outcome: WorkflowOutcomeKind;
  custodyHolder: string;
  possibleNextSteps: string[];
  sourceRef: string;
  sourceUrl: string;
  verificationStatus: VerificationStatusTag;
  linkedLessonHref: string;
  linkedLessonLabel: string;
  glossaryTerms: string[];
  beginnerFour: BeginnerFourQuestions;
  isAlternativeEnding?: boolean;
}

export interface SyntheticAttachmentSpec {
  id: string;
  code: string;
  label: string;
  labelPa: string;
  description: string;
  isFictional: true;
  requiredByDefault: boolean;
}

export interface DraftingTemplateFamily {
  id: string;
  familyKey:
    | 'applications'
    | 'exemption'
    | 'bonds'
    | 'sureties'
    | 'superdari'
    | 'inspection-copies'
    | 'witnesses'
    | 'compounding'
    | 'submissions'
    | 'appeals';
  title: string;
  titlePa: string;
  titleHi: string;
  availability: 'private-mechanics-fixture' | 'educational-content-pending';
  commissioningStatus: 'awaiting-legal-review' | 'commissioned-pending-authoring';
  purpose: string;
  locality: string;
  version: string;
  approvedAnnotations: string[];
  requiredFields: Array<{
    fieldId: string;
    label: string;
    placeholder: string;
    defaultFixtureValue: string;
  }>;
  syntheticAttachments: SyntheticAttachmentSpec[];
  sourceRefs: Array<{ label: string; url: string }>;
  defaultBodyTemplate: string;
}

export interface DraftValidationIssue {
  code:
    | 'UNFILLED_PLACEHOLDER'
    | 'MISSING_REQUIRED_FIELD'
    | 'MISSING_ANNEXURE'
    | 'STALE_ANNEXURE_NUMBERING'
    | 'BROKEN_CROSS_REFERENCE';
  fieldId: string;
  message: string;
  messagePa: string;
}

export interface DocumentIndexEntry {
  srNo: number;
  annexureCode: string;
  title: string;
  revisionLabel: string;
  status: 'attached' | 'missing-referenced';
  pageRangeLabel: string;
}

export interface SubmittedDraftRevision {
  revisionNumber: number;
  revisionLabel: string;
  templateId: string;
  submittedAt: string;
  fields: Record<string, string>;
  bodyText: string;
  attachedIds: string[];
  documentIndex: DocumentIndexEntry[];
  validationIssues: DraftValidationIssue[];
  scrutinyOutcome: 'objection-raised' | 'accepted';
  objectionSummary?: string;
}

export interface SimulatedOrderRecord {
  orderId: string;
  orderReference: string;
  eventId: string;
  scenarioRevision: string;
  rubricRevision: string;
  issuedAt: string;
  presidingForum: string;
  orderSummary: string;
  orderSummaryPa: string;
  communicationStatus: 'recorded-in-zimni' | 'copy-applied' | 'communicated';
  complianceStatus: 'pending' | 'in-progress' | 'verified';
  nextHearingDate: string | null; // Never fabricated unless explicitly supplied
}

export interface HearingPreparationTask {
  id: string;
  title: string;
  titlePa: string;
  ownerRole: string;
  status: 'pending' | 'in-progress' | 'done';
  supportingDocRef: string;
  derivedFromOrderId?: string;
}

export interface MatterActionEntry {
  sequence: number;
  operationId: string;
  timestamp: string;
  actorRole: string;
  stepId: string;
  actionType:
    | 'save-draft'
    | 'submit-scrutiny'
    | 'raise-objection'
    | 'revise-resubmit'
    | 'record-referral'
    | 'record-rejection'
    | 'courtroom-decision'
    | 'update-task'
    | 'branch-reset';
  documentRevisionLabel: string;
  summary: string;
  outcome: WorkflowOutcomeKind;
}

export interface MatterBranchState {
  matterId: string;
  matterRevision: string;
  branchId: string;
  branchLabel: string;
  branchVersion: number;
  lastOperationId: string;
  currentStepId: string;
  outcomeStatus: WorkflowOutcomeKind;
  custodyHolder: string;
  activeTemplateId: string;
  draftFields: Record<string, string>;
  draftBody: string;
  attachedIds: string[];
  submittedRevisions: SubmittedDraftRevision[];
  activeObjection: {
    id: string;
    raisedAt: string;
    raisedBy: string;
    registerEntry: string;
    defects: DraftValidationIssue[];
    resolvedInRevision?: number;
  } | null;
  referralDestination: string | null;
  rejectionReason: string | null;
  courtroomEvaluations: Array<{
    eventId: string;
    scenarioRevision: string;
    rubricRevision: string;
    selectedChoiceId: string;
    evaluatedAt: string;
    recordUseFeedback: string;
    reasoningFeedback: string;
    remainingUncertainty: string;
    status: 'acceptable' | 'needs-refinement';
  }>;
  latestOrder: SimulatedOrderRecord | null;
  confirmedIssues: string[];
  disputedIssues: string[];
  evidenceSummary: string[];
  tasks: HearingPreparationTask[];
  actionLog: MatterActionEntry[];
  updatedAt: string;
}

export const CANONICAL_FICTIONAL_MATTER = {
  matterId: 'MATTER-PB-SYN-001',
  matterRevision: 'rev-2026.06.1',
  isFictional: true as const,
  reviewStatus: 'private-mechanics-fixture' as VerificationStatusTag,
  titleEn:
    'State of Punjab (Fictional Training File) v. Harpreet Singh [Synthetic Accused] — Bail & Seized Vehicle Superdari Practice',
  titlePa:
    'ਪੰਜਾਬ ਰਾਜ (ਕਾਲਪਨਿਕ ਅਭਿਆਸ ਫ਼ਾਈਲ) ਬਨਾਮ ਹਰਪ੍ਰੀਤ ਸਿੰਘ [ਸਿੰਥੈਟਿਕ ਦੋਸ਼ੀ] — ਜ਼ਮਾਨਤ ਅਤੇ ਵਾਹਨ ਸੁਪਰਦਾਰੀ ਅਭਿਆਸ',
  titleHi:
    'पंजाब राज्य (काल्पनिक अभ्यास फ़ाइल) बनाम हरप्रीत सिंह [सिंथेटिक अभियुक्त] — जमानत एवं वाहन सुपुर्दगी अभ्यास',
  fictionalFirRef: 'SYN-FIR No. 000/2026 (Fictional Training Fixture — Not a Real Police Record)',
  locality: 'Sangrur District Courts (with Sunam Sub-Division & P&H High Court comparative notes)',
  governingFrameworkNote:
    'Post-01 July 2024 BNSS 2023 / BSA 2023 procedural framework (cross-referenced with CrPC / IEA where pre-cutoff comparison is studied).',
  disclaimers: {
    educationalUse:
      'Strictly fictional training matter for educational mechanics testing. Contains zero real litigants, zero real FIRs, and zero fabricated case citations.',
    localVerification:
      'Office counters, cause-list timings, and filing formats must always be independently verified at the relevant District Court or High Court Registry.',
    noAdvocateClient:
      'Using this simulator does not create an advocate–client relationship or constitute legal advice for any real proceeding.',
    nonAffiliation:
      'Criminal Law Practice Academy (Developed by Shergill) is an independent educational platform not affiliated with any court, judiciary, or government body.',
  },
} as const;

export const SYNTHETIC_ATTACHMENTS: SyntheticAttachmentSpec[] = [
  {
    id: 'syn-att-a',
    code: 'Annexure A',
    label: 'Synthetic Attachment A — Fictional FIR & Seizure Memo Extract (SYN-DOC-A)',
    labelPa: 'ਸਿੰਥੈਟਿਕ ਨੱਥੀ A — ਕਾਲਪਨਿਕ FIR ਅਤੇ ਜ਼ਬਤੀ ਮੈਮੋ ਨਕਲ',
    description:
      'Fictional training extract used to test index cross-referencing and filing-counter scrutiny objection resolution.',
    isFictional: true,
    requiredByDefault: true,
  },
  {
    id: 'syn-att-b',
    code: 'Annexure B',
    label: 'Synthetic Attachment B — Fictional Vakalatnama & Power of Attorney (SYN-DOC-B)',
    labelPa: 'ਸਿੰਥੈਟਿਕ ਨੱਥੀ B — ਕਾਲਪਨਿਕ ਵਕਾਲਤਨਾਮਾ',
    description: 'Fictional signed counsel authority fixture.',
    isFictional: true,
    requiredByDefault: true,
  },
  {
    id: 'syn-att-c',
    code: 'Annexure C',
    label: 'Synthetic Attachment C — Fictional RC / Surety Valuation Fixture (SYN-DOC-C)',
    labelPa: 'ਸਿੰਥੈਟਿਕ ਨੱਥੀ C — ਕਾਲਪਨਿਕ RC / ਜ਼ਮਾਨਤੀ ਦਸਤਾਵੇਜ਼',
    description: 'Fictional registration certificate and bond valuation sheet for Superdari / Surety drills.',
    isFictional: true,
    requiredByDefault: false,
  },
];

export const DRAFTING_TEMPLATE_FAMILIES: DraftingTemplateFamily[] = [
  {
    id: 'tpl-applications-bail',
    familyKey: 'applications',
    title: 'Criminal Bail / Miscellaneous Application (Fixture)',
    titlePa: 'ਫੌਜਦਾਰੀ ਜ਼ਮਾਨਤ / ਫੁਟਕਲ ਅਰਜ਼ੀ (ਅਭਿਆਸ ਨਮੂਨਾ)',
    titleHi: 'फौजदारी जमानत / विविध आवेदन (अभ्यास प्रारूप)',
    availability: 'private-mechanics-fixture',
    commissioningStatus: 'awaiting-legal-review',
    purpose:
      'Primary end-to-end Phase 06 demonstration: draft an application, trigger missing Annexure A scrutiny objection, attach Annexure A, revise, and resubmit.',
    locality: 'Sangrur District Courts / Illaqa Magistrate',
    version: 'tpl-v0.6-fixture',
    approvedAnnotations: [
      'Court heading must identify exact forum (e.g., Illaqa Magistrate / Sessions Judge, Sangrur).',
      'Every Annexure cited in the body text must appear in the Document Index and be physically attached.',
      'Verification clause and counsel signature block are checked at the Filing Counter / Ahlmad desk.',
    ],
    requiredFields: [
      {
        fieldId: 'courtHeading',
        label: 'Court Heading & Locality',
        placeholder: 'IN THE COURT OF ILLAQA MAGISTRATE, SANGRUR (FICTIONAL TRAINING)',
        defaultFixtureValue: 'IN THE COURT OF ILLAQA MAGISTRATE, SANGRUR (FICTIONAL TRAINING)',
      },
      {
        fieldId: 'applicantName',
        label: 'Fictional Applicant / Accused Name',
        placeholder: 'Harpreet Singh (Fictional Training Accused)',
        defaultFixtureValue: 'Harpreet Singh (Fictional Training Accused)',
      },
      {
        fieldId: 'statuteProvision',
        label: 'Invoked Statutory Provision',
        placeholder: 'Section 480 / 483 BNSS, 2023 (read with Sec. 497 BNSS where applicable)',
        defaultFixtureValue: 'Section 480 BNSS, 2023 (Fictional Bail Practice Fixture)',
      },
      {
        fieldId: 'reliefPrayer',
        label: 'Specific Relief / Prayer',
        placeholder: 'Grant regular bail / interim relief subject to surety conditions',
        defaultFixtureValue:
          'Grant regular bail to the fictional applicant in SYN-FIR No. 000/2026 on such surety terms as the Court deems fit.',
      },
    ],
    syntheticAttachments: SYNTHETIC_ATTACHMENTS,
    sourceRefs: [
      {
        label: 'BNSS 2023 — Official Bare Act (India Code)',
        url: 'https://www.indiacode.nic.in/',
      },
      {
        label: 'Punjab & Haryana High Court Rules & Orders Vol. III (Criminal)',
        url: 'https://highcourtchd.gov.in/',
      },
    ],
    defaultBodyTemplate:
      '1. That the fictional applicant is arrayed in SYN-FIR No. 000/2026 as reflected in Annexure A (Synthetic Attachment A).\n2. That counsel is duly authorised via Annexure B (Vakalatnama).\n3. That the applicant undertakes to join trial and furnish local surety.',
  },
  {
    id: 'tpl-exemption',
    familyKey: 'exemption',
    title: 'Personal Appearance Exemption Application',
    titlePa: 'ਨਿੱਜੀ ਹਾਜ਼ਰੀ ਤੋਂ ਛੋਟ ਦੀ ਅਰਜ਼ੀ',
    titleHi: 'व्यक्तिगत उपस्थिति से छूट का आवेदन',
    availability: 'private-mechanics-fixture',
    commissioningStatus: 'awaiting-legal-review',
    purpose: 'Seek one-day exemption from personal appearance with counsel undertaking not to dispute identity.',
    locality: 'Sangrur / Sunam Magisterial & Sessions Courts',
    version: 'tpl-v0.6-fixture',
    approvedAnnotations: [
      'State specific reason for absence for the date fixed (Peshi).',
      'Include explicit undertaking that counsel will cross-examine witnesses and identity of accused will not be disputed.',
    ],
    requiredFields: [
      {
        fieldId: 'courtHeading',
        label: 'Court Heading',
        placeholder: 'IN THE COURT OF JMIC, SUNAM / SANGRUR (FICTIONAL)',
        defaultFixtureValue: 'IN THE COURT OF JMIC, SANGRUR (FICTIONAL TRAINING)',
      },
      {
        fieldId: 'applicantName',
        label: 'Fictional Accused Name',
        placeholder: 'Harpreet Singh (Synthetic)',
        defaultFixtureValue: 'Harpreet Singh (Synthetic)',
      },
      {
        fieldId: 'statuteProvision',
        label: 'Statutory Provision',
        placeholder: 'Sec. 228 / 355 BNSS, 2023 (Corresponding Sec. 205 / 317 CrPC)',
        defaultFixtureValue: 'Sec. 355 BNSS, 2023 (Corresponding Sec. 317 CrPC)',
      },
      {
        fieldId: 'reliefPrayer',
        label: 'Reason & Undertaking',
        placeholder: 'Medical / unavoidable cause with counsel undertaking',
        defaultFixtureValue:
          'Exempt personal appearance for today’s fictional Peshi; counsel undertakes to conduct proceedings without disputing identity.',
      },
    ],
    syntheticAttachments: [SYNTHETIC_ATTACHMENTS[1]],
    sourceRefs: [{ label: 'India Code — BNSS 2023', url: 'https://www.indiacode.nic.in/' }],
    defaultBodyTemplate:
      '1. That the fictional accused is unable to attend today due to documented exigency.\n2. That counsel appears under Annexure B and undertakes that no adjournment shall be sought on this ground.',
  },
  {
    id: 'tpl-bonds',
    familyKey: 'bonds',
    title: 'Personal Bail Bond & Undertaking',
    titlePa: 'ਨਿੱਜੀ ਜ਼ਮਾਨਤ ਬਾਂਡ (Personal Bond)',
    titleHi: 'व्यक्तिगत जमानत बंध-पत्र (Personal Bond)',
    availability: 'private-mechanics-fixture',
    commissioningStatus: 'awaiting-legal-review',
    purpose: 'Post-order compliance filing before Ahlmad / Magistrate to trigger release Robkar.',
    locality: 'Sangrur & Sunam Trial Courts',
    version: 'tpl-v0.6-fixture',
    approvedAnnotations: [
      'Bond amount must match the exact figure ordered in the Zimni bail order.',
      'Ensure accurate parentage and residential address matching court record.',
    ],
    requiredFields: [
      {
        fieldId: 'courtHeading',
        label: 'Court Heading',
        placeholder: 'IN THE COURT OF ILLAQA MAGISTRATE, SANGRUR',
        defaultFixtureValue: 'IN THE COURT OF ILLAQA MAGISTRATE, SANGRUR (FICTIONAL)',
      },
      {
        fieldId: 'applicantName',
        label: 'Executant Name',
        placeholder: 'Harpreet Singh (Synthetic)',
        defaultFixtureValue: 'Harpreet Singh (Synthetic)',
      },
      {
        fieldId: 'statuteProvision',
        label: 'Statutory Reference',
        placeholder: 'Section 484 BNSS, 2023 (Sec. 441 CrPC)',
        defaultFixtureValue: 'Section 484 BNSS, 2023 (Corresponding Sec. 441 CrPC)',
      },
      {
        fieldId: 'reliefPrayer',
        label: 'Bond Amount & Undertaking',
        placeholder: 'State exact bond amount ordered by Court',
        defaultFixtureValue: 'Personal bond in the fictional sum ordered by the Court with appearance undertaking.',
      },
    ],
    syntheticAttachments: [SYNTHETIC_ATTACHMENTS[0]],
    sourceRefs: [{ label: 'P&H High Court Rules & Orders Vol. III Ch. 10', url: 'https://highcourtchd.gov.in/' }],
    defaultBodyTemplate:
      'I, the fictional executant in SYN-FIR No. 000/2026 (Annexure A), bind myself to attend the Court on every date fixed until conclusion of trial.',
  },
  {
    id: 'tpl-sureties',
    familyKey: 'sureties',
    title: 'Surety Affidavit & Jamabandi / RC Verification Sheet',
    titlePa: 'ਜ਼ਮਾਨਤੀ ਹਲਫ਼ਨਾਮਾ ਅਤੇ ਜਮ੍ਹਾਂਬੰਦੀ / RC ਤਸਦੀਕ',
    titleHi: 'जमानती शपथ-पत्र एवं जमाबंदी / RC सत्यापन',
    availability: 'private-mechanics-fixture',
    commissioningStatus: 'awaiting-legal-review',
    purpose: 'Furnish solvent surety papers with identification and valuation proofs per High Court Rules Vol. III.',
    locality: 'Sangrur & Sunam Trial Courts',
    version: 'tpl-v0.6-fixture',
    approvedAnnotations: [
      'Attach synthetic valuation proof (Jamabandi or RC — Annexure C) and surety declaration of non-standing in excess cases.',
    ],
    requiredFields: [
      {
        fieldId: 'courtHeading',
        label: 'Court Heading',
        placeholder: 'IN THE COURT OF ILLAQA MAGISTRATE, SANGRUR',
        defaultFixtureValue: 'IN THE COURT OF ILLAQA MAGISTRATE, SANGRUR (FICTIONAL)',
      },
      {
        fieldId: 'applicantName',
        label: 'Fictional Surety Name',
        placeholder: 'Gurmeet Kaur (Synthetic Surety)',
        defaultFixtureValue: 'Gurmeet Kaur (Synthetic Surety)',
      },
      {
        fieldId: 'statuteProvision',
        label: 'Statutory Reference',
        placeholder: 'Section 484–485 BNSS, 2023',
        defaultFixtureValue: 'Section 484–485 BNSS, 2023',
      },
      {
        fieldId: 'reliefPrayer',
        label: 'Solvency Declaration',
        placeholder: 'Valuation matching court order',
        defaultFixtureValue: 'Accept fictional surety bond backed by Annexure C valuation fixture and issue release Robkar.',
      },
    ],
    syntheticAttachments: [SYNTHETIC_ATTACHMENTS[2]],
    sourceRefs: [{ label: 'P&H High Court Rules & Orders Vol. III Ch. 10', url: 'https://highcourtchd.gov.in/' }],
    defaultBodyTemplate:
      'That the fictional deponent stands surety for the accused and relies upon Annexure C (Synthetic Valuation Fixture).',
  },
  {
    id: 'tpl-superdari',
    familyKey: 'superdari',
    title: 'Seized Vehicle / Case Property Superdari Application',
    titlePa: 'ਜ਼ਬਤ ਵਾਹਨ / ਮਾਲ-ਮੁਕੱਦਮਾ ਸੁਪਰਦਾਰੀ ਅਰਜ਼ੀ',
    titleHi: 'ज़ब्त वाहन / केस प्रॉपर्टी सुपुर्दगी आवेदन',
    availability: 'private-mechanics-fixture',
    commissioningStatus: 'awaiting-legal-review',
    purpose: 'Seek interim custody of seized vehicle after Police Station Malkhana report and ownership verification.',
    locality: 'Sangrur & Sunam Magisterial Courts',
    version: 'tpl-v0.6-fixture',
    approvedAnnotations: [
      'Attach registered owner proof (Annexure C) and seizure reference (Annexure A).',
      'Check if special confiscation bars apply (e.g., Punjab Excise Sec. 78(2) or NDPS proceedings).',
    ],
    requiredFields: [
      {
        fieldId: 'courtHeading',
        label: 'Court Heading',
        placeholder: 'IN THE COURT OF ILLAQA MAGISTRATE, SANGRUR',
        defaultFixtureValue: 'IN THE COURT OF ILLAQA MAGISTRATE, SANGRUR (FICTIONAL)',
      },
      {
        fieldId: 'applicantName',
        label: 'Registered Owner (Fictional)',
        placeholder: 'Harpreet Singh (Synthetic Owner)',
        defaultFixtureValue: 'Harpreet Singh (Synthetic Owner)',
      },
      {
        fieldId: 'statuteProvision',
        label: 'Statutory Provision',
        placeholder: 'Sections 497 & 503 BNSS, 2023 (Secs. 451 & 457 CrPC)',
        defaultFixtureValue: 'Sections 497 & 503 BNSS, 2023 (Corresponding Secs. 451 & 457 CrPC)',
      },
      {
        fieldId: 'reliefPrayer',
        label: 'Superdari Prayer',
        placeholder: 'Release vehicle on Superdarinama with photographs & undertaking',
        defaultFixtureValue:
          'Call Malkhana report from PS Munshi and release fictional vehicle on Superdarinama subject to photographs and non-alienation undertaking.',
      },
    ],
    syntheticAttachments: [SYNTHETIC_ATTACHMENTS[0], SYNTHETIC_ATTACHMENTS[2]],
    sourceRefs: [{ label: 'India Code — BNSS 2023 Secs. 497 & 503', url: 'https://www.indiacode.nic.in/' }],
    defaultBodyTemplate:
      '1. That the fictional vehicle was taken into police possession per Annexure A.\n2. That the applicant is the registered owner per Annexure C and undertakes not to alter colour or transfer ownership pending trial.',
  },
  {
    id: 'tpl-inspection-copies',
    familyKey: 'inspection-copies',
    title: 'Record Inspection Slip (Muaina) & Certified Copy Application',
    titlePa: 'ਮੁਆਇਨਾ ਸਲਿੱਪ (Inspection) ਅਤੇ ਨਕਲ ਏਜੰਸੀ ਅਰਜ਼ੀ',
    titleHi: 'निरीक्षण पर्ची (मुआयना) एवं प्रमाणित नकल आवेदन',
    availability: 'private-mechanics-fixture',
    commissioningStatus: 'awaiting-legal-review',
    purpose: 'Inspect Ahlmad/Record Room file and apply for urgent certified copies of Zimni orders or depositions.',
    locality: 'Ahlmad Desk & Copying Agency (Sangrur / Sunam / P&H HC)',
    version: 'tpl-v0.6-fixture',
    approvedAnnotations: [
      'Specify exact date of order / document requested and whether Urgent or Ordinary fee is tendered.',
    ],
    requiredFields: [
      {
        fieldId: 'courtHeading',
        label: 'Office / Agency',
        placeholder: 'COPYING AGENCY / CRIMINAL AHLMAD, SANGRUR',
        defaultFixtureValue: 'COPYING AGENCY / CRIMINAL AHLMAD, SANGRUR (FICTIONAL)',
      },
      {
        fieldId: 'applicantName',
        label: 'Applicant Counsel (Fictional)',
        placeholder: 'Advocate Junior Learner (Synthetic)',
        defaultFixtureValue: 'Advocate Junior Learner (Synthetic)',
      },
      {
        fieldId: 'statuteProvision',
        label: 'Governing Rule',
        placeholder: 'P&H High Court Rules & Orders Vol. III, Ch. 24',
        defaultFixtureValue: 'P&H High Court Rules & Orders Vol. III, Ch. 24 (Inspection & Copies)',
      },
      {
        fieldId: 'reliefPrayer',
        label: 'Documents Requested',
        placeholder: 'Certified copy of latest Zimni order & FIR extract',
        defaultFixtureValue: 'Supply urgent certified copy of latest simulated Zimni order in SYN-FIR No. 000/2026.',
      },
    ],
    syntheticAttachments: [SYNTHETIC_ATTACHMENTS[1]],
    sourceRefs: [{ label: 'P&H High Court Rules & Orders', url: 'https://highcourtchd.gov.in/' }],
    defaultBodyTemplate:
      'Request inspection and certified copy of specified orders on behalf of party represented via Annexure B.',
  },
  {
    id: 'tpl-witnesses',
    familyKey: 'witnesses',
    title: 'Defence Witness List & Summoning Application (Sec. 94 / 266 BNSS)',
    titlePa: 'ਬਚਾਅ ਪੱਖ ਗਵਾਹ ਸੂਚੀ ਅਤੇ ਤਲਬੀ ਅਰਜ਼ੀ',
    titleHi: 'बचाव पक्ष गवाह सूची एवं समन आवेदन',
    availability: 'educational-content-pending',
    commissioningStatus: 'commissioned-pending-authoring',
    purpose: 'Summon defence witnesses or official police registers (DDR Register II / Malkhana XIX) with diet money.',
    locality: 'Trial Court (Sangrur / Sunam)',
    version: 'pending-commission',
    approvedAnnotations: ['Awaiting formal legal review of Punjab diet-money schedule and witness summoning checklist.'],
    requiredFields: [
      {
        fieldId: 'courtHeading',
        label: 'Court Heading',
        placeholder: 'IN THE TRIAL COURT (FICTIONAL)',
        defaultFixtureValue: 'IN THE TRIAL COURT, SANGRUR (FICTIONAL)',
      },
      {
        fieldId: 'applicantName',
        label: 'Applicant',
        placeholder: 'Fictional Accused',
        defaultFixtureValue: 'Harpreet Singh (Synthetic)',
      },
      {
        fieldId: 'statuteProvision',
        label: 'Provision',
        placeholder: 'Sec. 94 / 266 BNSS, 2023',
        defaultFixtureValue: 'Sec. 94 / 266 BNSS, 2023',
      },
      {
        fieldId: 'reliefPrayer',
        label: 'Prayer',
        placeholder: 'Summon listed witness / station register',
        defaultFixtureValue: 'Summon listed official custodian with Register II & XIX.',
      },
    ],
    syntheticAttachments: [SYNTHETIC_ATTACHMENTS[0]],
    sourceRefs: [{ label: 'India Code — BNSS 2023', url: 'https://www.indiacode.nic.in/' }],
    defaultBodyTemplate: '[Educational content pending — private mechanics placeholder referencing Annexure A.]',
  },
  {
    id: 'tpl-compounding',
    familyKey: 'compounding',
    title: 'Compounding Application (Sec. 359 BNSS / Sec. 320 CrPC)',
    titlePa: 'ਰਾਜ਼ੀਨਾਮਾ / ਸਮਝੌਤਾ ਅਰਜ਼ੀ (ਧਾਰਾ 359 BNSS)',
    titleHi: 'शमन / समझौता आवेदन (धारा 359 BNSS)',
    availability: 'educational-content-pending',
    commissioningStatus: 'commissioned-pending-authoring',
    purpose: 'Joint compromise/compounding petition for compoundable offences (separate from HC quashing for non-compoundable offences).',
    locality: 'Magisterial / Sessions Court',
    version: 'pending-commission',
    approvedAnnotations: ['Awaiting formal review separating Table I (without court leave) vs Table II (with court permission) under Sec. 359 BNSS.'],
    requiredFields: [
      {
        fieldId: 'courtHeading',
        label: 'Court Heading',
        placeholder: 'IN THE COURT OF JMIC (FICTIONAL)',
        defaultFixtureValue: 'IN THE COURT OF JMIC, SANGRUR (FICTIONAL)',
      },
      {
        fieldId: 'applicantName',
        label: 'Joint Applicants',
        placeholder: 'Fictional Complainant & Accused',
        defaultFixtureValue: 'Fictional Complainant & Synthetic Accused',
      },
      {
        fieldId: 'statuteProvision',
        label: 'Provision',
        placeholder: 'Section 359 BNSS, 2023 (Sec. 320 CrPC)',
        defaultFixtureValue: 'Section 359 BNSS, 2023',
      },
      {
        fieldId: 'reliefPrayer',
        label: 'Prayer',
        placeholder: 'Record voluntary compromise statements',
        defaultFixtureValue: 'Permit compounding of compoundable offence and record statements.',
      },
    ],
    syntheticAttachments: [SYNTHETIC_ATTACHMENTS[1]],
    sourceRefs: [{ label: 'India Code — BNSS 2023 Sec. 359', url: 'https://www.indiacode.nic.in/' }],
    defaultBodyTemplate: '[Educational content pending — requires statutory table review before publication.]',
  },
  {
    id: 'tpl-submissions',
    familyKey: 'submissions',
    title: 'Written Arguments / Brief Synopsis (Sec. 352 BNSS / 314 CrPC)',
    titlePa: 'ਲਿਖਤੀ ਬਹਿਸ / ਸੰਖੇਪ ਨੋਟ (Written Arguments)',
    titleHi: 'लिखित बहस / संक्षिप्त सार (Written Arguments)',
    availability: 'educational-content-pending',
    commissioningStatus: 'commissioned-pending-authoring',
    purpose: 'Structured final written submissions mapping exhibit numbers, witness contradictions, and statutory ingredients.',
    locality: 'Trial & Appellate Courts',
    version: 'pending-commission',
    approvedAnnotations: ['Awaiting legal review of exhibit cross-citation checklist.'],
    requiredFields: [
      {
        fieldId: 'courtHeading',
        label: 'Court Heading',
        placeholder: 'IN THE TRIAL COURT (FICTIONAL)',
        defaultFixtureValue: 'IN THE TRIAL COURT, SANGRUR (FICTIONAL)',
      },
      {
        fieldId: 'applicantName',
        label: 'Party Name',
        placeholder: 'Harpreet Singh (Synthetic)',
        defaultFixtureValue: 'Harpreet Singh (Synthetic)',
      },
      {
        fieldId: 'statuteProvision',
        label: 'Provision',
        placeholder: 'Section 352 BNSS, 2023 (Sec. 314 CrPC)',
        defaultFixtureValue: 'Section 352 BNSS, 2023',
      },
      {
        fieldId: 'reliefPrayer',
        label: 'Submission Summary',
        placeholder: 'Summary of disputed facts & legal points',
        defaultFixtureValue: 'Brief synopsis of prosecution gaps and evidentiary objections.',
      },
    ],
    syntheticAttachments: [SYNTHETIC_ATTACHMENTS[0]],
    sourceRefs: [{ label: 'India Code — BNSS 2023 Sec. 352', url: 'https://www.indiacode.nic.in/' }],
    defaultBodyTemplate: '[Educational content pending — written arguments blueprint commissioned for review.]',
  },
  {
    id: 'tpl-appeals',
    familyKey: 'appeals',
    title: 'Criminal Appeal / Revision Memorandum',
    titlePa: 'ਫੌਜਦਾਰੀ ਅਪੀਲ / ਨਿਗਰਾਨੀ (Revision) ਮੈਮੋਰੰਡਮ',
    titleHi: 'फौजदारी अपील / पुनरीक्षण (Revision) ज्ञापन',
    availability: 'educational-content-pending',
    commissioningStatus: 'commissioned-pending-authoring',
    purpose: 'Challenge final judgment or revisable order before Sessions Court or Punjab & Haryana High Court with certified copy & limitation check.',
    locality: 'Sessions Court Sangrur / P&H High Court, Chandigarh',
    version: 'pending-commission',
    approvedAnnotations: ['Awaiting formal review of High Court filing index, custody certificate, and suspension-of-sentence annexures.'],
    requiredFields: [
      {
        fieldId: 'courtHeading',
        label: 'Appellate / Revisional Forum',
        placeholder: 'SESSIONS COURT SANGRUR / P&H HIGH COURT',
        defaultFixtureValue: 'IN THE COURT OF SESSIONS JUDGE, SANGRUR (FICTIONAL)',
      },
      {
        fieldId: 'applicantName',
        label: 'Appellant / Petitioner',
        placeholder: 'Harpreet Singh (Synthetic)',
        defaultFixtureValue: 'Harpreet Singh (Synthetic)',
      },
      {
        fieldId: 'statuteProvision',
        label: 'Provision',
        placeholder: 'Secs. 415 / 438 BNSS, 2023 (Secs. 374 / 397 CrPC)',
        defaultFixtureValue: 'Sections 415 / 438 BNSS, 2023',
      },
      {
        fieldId: 'reliefPrayer',
        label: 'Appellate Prayer',
        placeholder: 'Set aside impugned order & suspend sentence',
        defaultFixtureValue: 'Call Trial Court record and set aside the impugned fictional order.',
      },
    ],
    syntheticAttachments: [SYNTHETIC_ATTACHMENTS[0], SYNTHETIC_ATTACHMENTS[1]],
    sourceRefs: [
      { label: 'India Code — BNSS 2023 Appeals & Revisions', url: 'https://www.indiacode.nic.in/' },
      { label: 'Punjab & Haryana High Court Filing Rules', url: 'https://highcourtchd.gov.in/' },
    ],
    defaultBodyTemplate: '[Educational content pending — appellate memorandum commissioned for legal review.]',
  },
];

export const CANONICAL_WORKFLOW_STEPS: CanonicalWorkflowStep[] = [
  {
    stepId: 'wf-01-prepare',
    order: 1,
    swimlane: 'advocate-chamber',
    swimlaneLabel: 'Advocate Chamber (Junior Advocate / Munshi)',
    swimlaneLabelPa: 'ਵਕੀਲ ਚੈਂਬਰ (ਜੂਨੀਅਰ ਵਕੀਲ / ਮੁਨਸ਼ੀ)',
    titleEn: 'Prepare Fictional Application & Assemble Index',
    titlePa: 'ਕਾਲਪਨਿਕ ਅਰਜ਼ੀ ਤਿਆਰ ਕਰਨਾ ਅਤੇ ਇੰਡੈਕਸ ਜੋੜਨਾ',
    titleHi: 'काल्पनिक आवेदन तैयार करना व इंडेक्स संलग्न करना',
    preparer: 'Junior Advocate (Learner)',
    submitter: 'Advocate / Registered Clerk (Munshi)',
    receivingOffice: 'Advocate Chamber Desk',
    receivingOfficial: 'Senior / Supervising Counsel (Self-Check)',
    locality: 'Sangrur District Courts (Fictional Matter)',
    incomingDocRevision: 'Blank Reviewed Template Fixture (tpl-v0.6-fixture)',
    outgoingDocRevision: 'Learner Draft rev-1 (Unfiled)',
    registerOrEndorsement: 'Chamber Diary & Index Pre-Check',
    scrutinyResult: 'pending',
    responsiblePerson: 'Junior Advocate',
    availableCorrectiveActions: [
      'Complete all required fields without leaving bracket placeholders',
      'Attach every synthetic annexure cited in the body text',
      'Save incomplete draft safely or submit to Filing Counter',
    ],
    outcome: 'in-progress',
    custodyHolder: 'Junior Advocate Chamber',
    possibleNextSteps: ['wf-02-submit'],
    sourceRef: 'P&H High Court Rules & Orders Vol. III (Criminal) — Pleadings & Annexures',
    sourceUrl: 'https://highcourtchd.gov.in/',
    verificationStatus: 'private-mechanics-fixture',
    linkedLessonHref: '/courses/module-2-bail-jurisprudence-punjab-practice/bail-drafting-and-surety-robkar-workflow',
    linkedLessonLabel: 'Module 02 — Bail Drafting & Surety Robkar Workflow',
    glossaryTerms: ['Challan', 'Vakalatnama', 'Peshi'],
    beginnerFour: {
      whoHasFile: 'Junior Advocate holds the unfiled application draft (rev-1) and synthetic attachments in chamber.',
      whatHappenedAndDisputed: 'Matter SYN-FIR 000/2026 requires a regular bail / relief application; index completeness is being checked before filing.',
      whatNextAndSource: 'Review required fields and annexures, then submit at the Filing Counter (P&H HC Rules Vol. III).',
      verificationClassification: 'Fictional training file (MATTER-PB-SYN-001); filing mechanics tested via private fixture awaiting legal review.',
    },
  },
  {
    stepId: 'wf-02-submit',
    order: 2,
    swimlane: 'filing-counter-ahlmad',
    swimlaneLabel: 'Filing Counter & Criminal Ahlmad',
    swimlaneLabelPa: 'ਫ਼ਾਈਲਿੰਗ ਕਾਊਂਟਰ ਅਤੇ ਕ੍ਰਿਮੀਨਲ ਅਹਿਲਮਦ',
    titleEn: 'Presentation at Filing Counter & Diary Entry',
    titlePa: 'ਫ਼ਾਈਲਿੰਗ ਕਾਊਂਟਰ ਉੱਤੇ ਪੇਸ਼ਕਾਰੀ ਅਤੇ ਡਾਇਰੀ ਦਰਜ ਕਰਨਾ',
    titleHi: 'फ़ाइलिंग काउंटर पर प्रस्तुति एवं डायरी प्रविष्टि',
    preparer: 'Junior Advocate',
    submitter: 'Junior Advocate / Clerk',
    receivingOffice: 'Filing Counter / Criminal Branch (Counter assignment pending local verification)',
    receivingOfficial: 'Filing Clerk / Criminal Ahlmad',
    locality: 'Sangrur District Courts',
    incomingDocRevision: 'Learner Draft rev-1',
    outgoingDocRevision: 'Diarised Filing Packet rev-1',
    registerOrEndorsement: 'Filing Diary / CIS Institution Stamp (Fictional ID)',
    scrutinyResult: 'pending',
    responsiblePerson: 'Filing Clerk / Ahlmad',
    availableCorrectiveActions: ['Confirm court fee / Vakalatnama stamp and forward for scrutiny'],
    outcome: 'in-progress',
    custodyHolder: 'Filing Counter / Criminal Ahlmad',
    possibleNextSteps: ['wf-03-scrutiny', 'wf-alt-referral'],
    sourceRef: 'Module 00 — Navigating Court Offices in Sangrur & Sunam',
    sourceUrl: 'https://sangrur.dcourts.gov.in/',
    verificationStatus: 'pending-local-verification',
    linkedLessonHref: '/courses/module-0-orientation-punjab-criminal-courts/navigating-court-offices-sangrur-sunam',
    linkedLessonLabel: 'Module 00 — Navigating Court Offices (Ahlmad, Reader & Naib Court)',
    glossaryTerms: ['Ahlmad', 'Naib Court'],
    beginnerFour: {
      whoHasFile: 'Filing Clerk / Criminal Ahlmad holds the submitted packet (rev-1) for diary entry and scrutiny routing.',
      whatHappenedAndDisputed: 'Application has been tendered; jurisdiction and index annexures have not yet cleared scrutiny.',
      whatNextAndSource: 'Packet moves to scrutiny check or is referred if jurisdiction belongs to Sessions Court (Sangrur Court directory — counter details pending local verification).',
      verificationClassification: 'Fictional diary stamp; exact Sangrur/Sunam window numbers explicitly marked Pending local verification.',
    },
  },
  {
    stepId: 'wf-03-scrutiny',
    order: 3,
    swimlane: 'scrutiny-reader',
    swimlaneLabel: 'Scrutiny Desk & Court Reader',
    swimlaneLabelPa: 'ਪੜਤਾਲ ਡੈਸਕ ਅਤੇ ਕੋਰਟ ਰੀਡਰ',
    titleEn: 'Scrutiny Check & Defect / Objection Endorsement',
    titlePa: 'ਦਸਤਾਵੇਜ਼ ਪੜਤਾਲ ਅਤੇ ਇਤਰਾਜ਼ (Objection) ਦਰਜ ਕਰਨਾ',
    titleHi: 'दस्तावेज़ जांच और आपत्ति (Objection) दर्ज करना',
    preparer: 'Filing Clerk / Scrutiny Assistant',
    submitter: 'Filing Counter',
    receivingOffice: 'Scrutiny / Reader Desk',
    receivingOfficial: 'Scrutiny Clerk / Court Reader',
    locality: 'Sangrur District Courts',
    incomingDocRevision: 'Diarised Packet rev-1',
    outgoingDocRevision: 'Objection Slip + Returned Copy rev-1',
    registerOrEndorsement: 'Scrutiny Objection Memo (Defect Slip)',
    scrutinyResult: 'objection',
    objectionNote:
      'Defect raised: Document Index and Paragraph 1 cite Synthetic Attachment A (Annexure A), but Attachment A is missing from the filed packet.',
    responsiblePerson: 'Junior Advocate (to cure defect)',
    availableCorrectiveActions: [
      'Attach missing Synthetic Attachment A (Annexure A)',
      'Verify placeholders and regenerate Document Index',
      'Resubmit cured revision rev-2 while keeping rev-1 defect history intact',
    ],
    outcome: 'objection-raised',
    custodyHolder: 'Returned to Junior Advocate under Objection Slip',
    possibleNextSteps: ['wf-04-correct', 'wf-alt-rejection'],
    sourceRef: 'P&H High Court Rules & Orders Vol. III — Scrutiny & Removal of Objections',
    sourceUrl: 'https://highcourtchd.gov.in/',
    verificationStatus: 'private-mechanics-fixture',
    linkedLessonHref: '/courses/module-2-bail-jurisprudence-punjab-practice/bail-drafting-and-surety-robkar-workflow',
    linkedLessonLabel: 'Module 02 — Bail Drafting & Surety Robkar Workflow',
    glossaryTerms: ['Reader', 'Ahlmad'],
    beginnerFour: {
      whoHasFile: 'Scrutiny Desk / Reader recorded an objection on rev-1 and returned it to the Junior Advocate for curing.',
      whatHappenedAndDisputed: 'Index cites Annexure A, but Synthetic Attachment A was omitted; filing cannot advance to hearing until cured.',
      whatNextAndSource: 'Open Drafting & Scrutiny Lab, attach Synthetic Attachment A, verify fields, and resubmit as rev-2 (P&H HC Rules Vol. III).',
      verificationClassification: 'Private mechanics fixture testing objection-tracking and revision history preservation.',
    },
  },
  {
    stepId: 'wf-04-correct',
    order: 4,
    swimlane: 'advocate-chamber',
    swimlaneLabel: 'Advocate Chamber (Junior Advocate / Munshi)',
    swimlaneLabelPa: 'ਵਕੀਲ ਚੈਂਬਰ (ਜੂਨੀਅਰ ਵਕੀਲ / ਮੁਨਸ਼ੀ)',
    titleEn: 'Cure Scrutiny Defect, Regenerate Index & Resubmit (rev-2)',
    titlePa: 'ਇਤਰਾਜ਼ ਦੂਰ ਕਰਨਾ, ਇੰਡੈਕਸ ਅਪਡੇਟ ਕਰਨਾ ਅਤੇ ਮੁੜ-ਪੇਸ਼ਕਾਰੀ (rev-2)',
    titleHi: 'आपत्ति दूर करना, इंडेक्स अपडेट करना व पुनः प्रस्तुति (rev-2)',
    preparer: 'Junior Advocate',
    submitter: 'Junior Advocate',
    receivingOffice: 'Filing Counter / Ahlmad',
    receivingOfficial: 'Scrutiny Clerk / Criminal Ahlmad',
    locality: 'Sangrur District Courts',
    incomingDocRevision: 'Objected Draft rev-1 + Objection Memo',
    outgoingDocRevision: 'Cured Resubmission rev-2 (with Synthetic Attachment A)',
    registerOrEndorsement: 'Re-filing / Objection-Cleared Endorsement',
    scrutinyResult: 'passed',
    responsiblePerson: 'Junior Advocate → Ahlmad',
    availableCorrectiveActions: ['Confirm zero validation errors and transmit rev-2 to Reader for cause list'],
    outcome: 'accepted-for-hearing',
    custodyHolder: 'Court Reader (Listed for Hearing)',
    possibleNextSteps: ['wf-05-courtroom'],
    sourceRef: 'BNSS 2023 & P&H High Court Rules Vol. III',
    sourceUrl: 'https://highcourtchd.gov.in/',
    verificationStatus: 'private-mechanics-fixture',
    linkedLessonHref: '/courses/module-2-bail-jurisprudence-punjab-practice/bail-drafting-and-surety-robkar-workflow',
    linkedLessonLabel: 'Module 02 — Bail Drafting & Surety Robkar Workflow',
    glossaryTerms: ['Ahlmad', 'Reader', 'Peshi'],
    beginnerFour: {
      whoHasFile: 'Junior Advocate cured the defect on rev-2 and resubmitted; Criminal Ahlmad verified Annexure A and forwarded to Reader.',
      whatHappenedAndDisputed: 'Original rev-1 objection remains logged in history, while rev-2 clears scrutiny with regenerated Document Index.',
      whatNextAndSource: 'Proceed to Virtual Courtroom to argue the motion and obtain a simulated Zimni order.',
      verificationClassification: 'Private mechanics fixture; learner-scoped branch revision preserved independently of shared template.',
    },
  },
  {
    stepId: 'wf-05-courtroom',
    order: 5,
    swimlane: 'presiding-court',
    swimlaneLabel: 'Presiding Courtroom (Judicial Magistrate / Sessions)',
    swimlaneLabelPa: 'ਅਦਾਲਤ (ਜੁਡੀਸ਼ੀਅਲ ਮੈਜਿਸਟ੍ਰੇਟ / ਸੈਸ਼ਨ ਜੱਜ)',
    titleEn: 'Courtroom Hearing, Server-Side Evaluation & Simulated Zimni Order',
    titlePa: 'ਅਦਾਲਤੀ ਸੁਣਵਾਈ ਅਤੇ ਕਾਲਪਨਿਕ ਜ਼ਿਮਨੀ ਆਰਡਰ',
    titleHi: 'न्यायालय सुनवाई एवं काल्पनिक ज़िमनी आदेश',
    preparer: 'Court Reader / Stenographer (Dictation)',
    submitter: 'Counsel & APP/PP Arguments',
    receivingOffice: 'Presiding Officer Bench',
    receivingOfficial: 'Illaqa Magistrate / Sessions Judge (Simulated)',
    locality: 'Sangrur District Courts (Virtual Simulation)',
    incomingDocRevision: 'Cured Filing rev-2 + Police Record Fixture',
    outgoingDocRevision: 'Simulated Zimni Order (ORD-SYN-06)',
    registerOrEndorsement: 'Zimni Order Sheet (Peshi Entry)',
    scrutinyResult: 'passed',
    responsiblePerson: 'Presiding Officer (Order) → Junior Advocate (Compliance)',
    availableCorrectiveActions: [
      'Complete courtroom submission event in Virtual Courtroom',
      'Review server-evaluated feedback (record use, reasoning, uncertainty)',
    ],
    outcome: 'order-recorded',
    custodyHolder: 'Court Reader / Ahlmad (Post-Order Compliance)',
    possibleNextSteps: ['wf-06-hearing-desk'],
    sourceRef: 'BNSS 2023 §§187, 480, 483, 497 & BSA 2023',
    sourceUrl: 'https://www.indiacode.nic.in/',
    verificationStatus: 'private-mechanics-fixture',
    linkedLessonHref: '/courses/module-6-criminal-trial-charge-to-arguments/discharge-and-framing-of-charge-bnss-trial',
    linkedLessonLabel: 'Module 06 — Criminal Trial Practice',
    glossaryTerms: ['Zimni', 'Peshi', 'Nazir'],
    beginnerFour: {
      whoHasFile: 'Presiding Courtroom bench hears arguments on rev-2; Court Reader records the simulated Zimni order.',
      whatHappenedAndDisputed: 'Legal submission evaluated via versioned server-side rubric; order distinguishes communication from actual compliance.',
      whatNextAndSource: 'Open Next-Hearing Preparation Desk to track compliance duties, apply for copy, and export preparation sheet.',
      verificationClassification: 'Simulated courtroom order generated from private server-side rubric (keys kept strictly server-side).',
    },
  },
  {
    stepId: 'wf-06-hearing-desk',
    order: 6,
    swimlane: 'advocate-chamber',
    swimlaneLabel: 'Advocate Chamber (Junior Advocate / Munshi)',
    swimlaneLabelPa: 'ਵਕੀਲ ਚੈਂਬਰ (ਜੂਨੀਅਰ ਵਕੀਲ / ਮੁਨਸ਼ੀ)',
    titleEn: 'Next-Hearing Preparation Desk & Educational Sheet Export',
    titlePa: 'ਅਗਲੀ ਤਾਰੀਖ਼ (Peshi) ਤਿਆਰੀ ਡੈਸਕ ਅਤੇ ਪ੍ਰਿੰਟ ਸ਼ੀਟ',
    titleHi: 'अगली पेशी तैयारी डेस्क एवं प्रिंट शीट',
    preparer: 'Junior Advocate',
    submitter: 'Advocate Chamber (Internal Prep)',
    receivingOffice: 'Advocate Chamber / Copying Agency / Ahlmad',
    receivingOfficial: 'Junior Advocate & Clerk',
    locality: 'Sangrur District Courts',
    incomingDocRevision: 'Simulated Order + rev-2 Document Index',
    outgoingDocRevision: 'Printable Educational Preparation Sheet',
    registerOrEndorsement: 'Chamber Peshi Diary & Compliance Tracker',
    scrutinyResult: 'passed',
    responsiblePerson: 'Junior Advocate',
    availableCorrectiveActions: [
      'Track separate order, communication, and compliance states',
      'Export printable educational preparation sheet in chosen display/reading mode',
    ],
    outcome: 'order-recorded',
    custodyHolder: 'Advocate Chamber (Ready for Next Hearing)',
    possibleNextSteps: [],
    sourceRef: 'P&H High Court Rules Vol. III Ch. 10 & Ch. 24',
    sourceUrl: 'https://highcourtchd.gov.in/',
    verificationStatus: 'private-mechanics-fixture',
    linkedLessonHref: '/courses/module-0-orientation-punjab-criminal-courts/navigating-court-offices-sangrur-sunam',
    linkedLessonLabel: 'Module 00 — Court Offices & Copying Agency',
    glossaryTerms: ['Peshi', 'Zimni', 'Nazir', 'Ahlmad'],
    beginnerFour: {
      whoHasFile: 'Junior Advocate holds the preparation sheet derived directly from the active branch and latest simulated order.',
      whatHappenedAndDisputed: 'Shows confirmed vs disputed issues, unresolved defects, index, and outstanding compliance tasks without auto-completing them.',
      whatNextAndSource: 'Verify local court date independently, complete surety/copy tasks, or print clean educational sheet (no private notes or answer keys).',
      verificationClassification: 'Educational preparation output for fictional matter MATTER-PB-SYN-001; zero client uploads accepted.',
    },
  },
  {
    stepId: 'wf-alt-referral',
    order: 7,
    swimlane: 'filing-counter-ahlmad',
    swimlaneLabel: 'Filing Counter & Criminal Ahlmad',
    swimlaneLabelPa: 'ਫ਼ਾਈਲਿੰਗ ਕਾਊਂਟਰ ਅਤੇ ਕ੍ਰਿਮੀਨਲ ਅਹਿਲਮਦ',
    titleEn: 'Alternative Path: Referral to Sessions / Competent Forum',
    titlePa: 'ਵਿਕਲਪਿਕ ਰਸਤਾ: ਸੈਸ਼ਨ ਅਦਾਲਤ / ਸਮਰੱਥ ਫੋਰਮ ਨੂੰ ਭੇਜਣਾ (Referral)',
    titleHi: 'वैकल्पिक मार्ग: सत्र न्यायालय / सक्षम फ़ोरम को प्रेषण (Referral)',
    preparer: 'Filing Clerk / Illaqa Magistrate',
    submitter: 'Illaqa Magistrate Office',
    receivingOffice: 'Sessions Court Filing Counter / Competent Forum',
    receivingOfficial: 'Sessions Superintendent / Criminal Ahlmad',
    locality: 'Sangrur District & Sessions Division',
    incomingDocRevision: 'Diarised Packet rev-1',
    outgoingDocRevision: 'Endorsed Transfer / Referral Memo',
    registerOrEndorsement: 'Referral Endorsement (Preserving Destination Forum)',
    scrutinyResult: 'referred',
    responsiblePerson: 'Junior Advocate (Follow-up at Receiving Forum)',
    availableCorrectiveActions: ['Track exact destination forum and present before Sessions Judge / Competent Bench'],
    outcome: 'referred-to-proper-forum',
    custodyHolder: 'Transferred to Court of Sessions Judge, Sangrur',
    possibleNextSteps: ['wf-01-prepare'],
    sourceRef: 'BNSS 2023 §§482–483 (Anticipatory / Sessions Bail Jurisdiction)',
    sourceUrl: 'https://www.indiacode.nic.in/',
    verificationStatus: 'private-mechanics-fixture',
    linkedLessonHref: '/courses/module-2-bail-jurisprudence-punjab-practice',
    linkedLessonLabel: 'Module 02 — Bail Jurisdiction (Magistrate vs Sessions vs High Court)',
    glossaryTerms: ['Ahlmad', 'Reader'],
    beginnerFour: {
      whoHasFile: 'File has been referred with explicit destination record to the Court of Sessions Judge, Sangrur.',
      whatHappenedAndDisputed: 'Relief falls outside Magisterial competence (e.g., anticipatory bail or Sessions-triable bar); destination is preserved.',
      whatNextAndSource: 'Confirm receipt at Sessions Filing Counter rather than re-filing blindly before JMIC (BNSS §§482–483).',
      verificationClassification: 'Private mechanics alternative-path demonstration; preserves referral destination.',
    },
    isAlternativeEnding: true,
  },
  {
    stepId: 'wf-alt-rejection',
    order: 8,
    swimlane: 'scrutiny-reader',
    swimlaneLabel: 'Scrutiny Desk & Court Reader',
    swimlaneLabelPa: 'ਪੜਤਾਲ ਡੈਸਕ ਅਤੇ ਕੋਰਟ ਰੀਡਰ',
    titleEn: 'Alternative Path: Rejection / Return Without Order',
    titlePa: 'ਵਿਕਲਪਿਕ ਰਸਤਾ: ਇਤਰਾਜ਼ ਨਾ ਦੂਰ ਕਰਨ ਕਰਕੇ ਵਾਪਸੀ / ਰੱਦ (Rejection)',
    titleHi: 'वैकल्पिक मार्ग: आपत्ति निराकरण के बिना वापसी / अस्वीकृति',
    preparer: 'Scrutiny Desk',
    submitter: 'Filing Counter',
    receivingOffice: 'Advocate Chamber (Returned Unregistered)',
    receivingOfficial: 'Junior Advocate',
    locality: 'Sangrur District Courts',
    incomingDocRevision: 'Uncured Defective Packet rev-1',
    outgoingDocRevision: 'Returned / Rejected Filing Memo (No Judicial Order)',
    registerOrEndorsement: 'Return Register Entry — Uncured Objection',
    scrutinyResult: 'rejected',
    objectionNote: 'Uncured defect returned without judicial listing. Does NOT advance to a judicial order.',
    responsiblePerson: 'Junior Advocate',
    availableCorrectiveActions: ['Cure underlying defect and initiate a fresh properly indexed submission'],
    outcome: 'rejected-returned',
    custodyHolder: 'Returned to Junior Advocate (No Order Issued)',
    possibleNextSteps: ['wf-01-prepare'],
    sourceRef: 'P&H High Court Rules & Orders Vol. III — Return of Defective Pleadings',
    sourceUrl: 'https://highcourtchd.gov.in/',
    verificationStatus: 'private-mechanics-fixture',
    linkedLessonHref: '/courses/module-0-orientation-punjab-criminal-courts',
    linkedLessonLabel: 'Module 00 — Court Office Procedures',
    glossaryTerms: ['Ahlmad', 'Reader'],
    beginnerFour: {
      whoHasFile: 'Returned to Junior Advocate from Scrutiny Desk; no bench order was issued.',
      whatHappenedAndDisputed: 'Defects remained uncured or filing was non-maintainable; workflow halts honestly without silently generating an order.',
      whatNextAndSource: 'Review the return memo, cure every missing annexure/field, and prepare a fresh draft.',
      verificationClassification: 'Private mechanics early-ending check confirming rejection never silently advances to an order.',
    },
    isAlternativeEnding: true,
  },
];

/**
 * Pure document index builder regenerating sequential numbering from selected revisions (P06.08).
 */
export function buildDocumentIndex(
  template: DraftingTemplateFamily,
  attachedIds: string[],
  bodyText: string,
  revisionNumber: number
): DocumentIndexEntry[] {
  const entries: DocumentIndexEntry[] = [
    {
      srNo: 1,
      annexureCode: 'Main Pleading',
      title: template.title,
      revisionLabel: `rev-${revisionNumber}`,
      status: 'attached',
      pageRangeLabel: 'pp. 1–3',
    },
  ];

  let nextPage = 4;
  let sr = 2;

  for (const att of template.syntheticAttachments) {
    const isAttached = attachedIds.includes(att.id);
    const isReferencedInBody = hasWholeWordCaseInsensitive(bodyText, att.code);
    if (isAttached || isReferencedInBody) {
      entries.push({
        srNo: sr++,
        annexureCode: att.code,
        title: att.label,
        revisionLabel: isAttached ? `rev-${revisionNumber}` : 'MISSING',
        status: isAttached ? 'attached' : 'missing-referenced',
        pageRangeLabel: isAttached ? `pp. ${nextPage}–${nextPage + 1}` : 'Missing',
      });
      if (isAttached) nextPage += 2;
    }
  }

  return entries;
}

/**
 * Strict drafting validator checking placeholders, required fields, annexures,
 * stale annexure numbering, and broken cross-references (P06.08, T06-01, T06-04).
 */
export function validateDraftSubmission(input: {
  template: DraftingTemplateFamily;
  fields: Record<string, string>;
  bodyText: string;
  attachedIds: string[];
}): DraftValidationIssue[] {
  const issues: DraftValidationIssue[] = [];

  for (const req of input.template.requiredFields) {
    const raw = (input.fields[req.fieldId] || '').trim();
    if (!raw) {
      issues.push({
        code: 'MISSING_REQUIRED_FIELD',
        fieldId: req.fieldId,
        message: `Required field "${req.label}" is empty.`,
        messagePa: `ਲਾਜ਼ਮੀ ਖੇਤਰ "${req.label}" ਖਾਲੀ ਹੈ।`,
      });
    } else if (/\[[^\]]*(placeholder|tbd|fill|insert|blank)[^\]]*\]/i.test(raw) || /\{\{[^}]+\}\}/.test(raw)) {
      issues.push({
        code: 'UNFILLED_PLACEHOLDER',
        fieldId: req.fieldId,
        message: `Unfilled placeholder detected in "${req.label}". Replace bracketed placeholder text before filing.`,
        messagePa: `"${req.label}" ਵਿੱਚ ਅਧੂਰਾ ਪਲੇਸਹੋਲਡਰ ਮੌਜੂਦ ਹੈ। ਦਾਖ਼ਲ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਇਸਨੂੰ ਪੂਰਾ ਕਰੋ।`,
      });
    }
  }

  const trimmedBody = input.bodyText.trim();
  if (!trimmedBody) {
    issues.push({
      code: 'MISSING_REQUIRED_FIELD',
      fieldId: 'draftBody',
      message: 'Application body text cannot be empty on submission.',
      messagePa: 'ਅਰਜ਼ੀ ਦਾ ਮੁੱਖ ਪਾਠ ਖਾਲੀ ਨਹੀਂ ਹੋ ਸਕਦਾ।',
    });
  } else if (
    /\[[^\]]*(placeholder|tbd|fill|insert|blank)[^\]]*\]/i.test(trimmedBody) ||
    /\{\{[^}]+\}\}/.test(trimmedBody)
  ) {
    issues.push({
      code: 'UNFILLED_PLACEHOLDER',
      fieldId: 'draftBody',
      message: 'Unfilled placeholder token detected in pleading body text.',
      messagePa: 'ਅਰਜ਼ੀ ਦੇ ਪਾਠ ਵਿੱਚ ਅਧੂਰਾ ਪਲੇਸਹੋਲਡਰ ਮੌਜੂਦ ਹੈ।',
    });
  }

  // Check every Annexure X reference in body text
  const mentionedAnnexures = Array.from(
    new Set(Array.from(trimmedBody.matchAll(/\bAnnexure\s+([A-Z0-9]+)\b/gi)).map((m) => `Annexure ${m[1].toUpperCase()}`))
  );

  const knownCodes = new Map(input.template.syntheticAttachments.map((a) => [a.code.toUpperCase(), a]));

  for (const mentioned of mentionedAnnexures) {
    const spec = knownCodes.get(mentioned.toUpperCase());
    if (!spec) {
      issues.push({
        code: 'BROKEN_CROSS_REFERENCE',
        fieldId: 'draftBody',
        message: `Broken cross-reference: "${mentioned}" is cited in the pleading body but does not exist in the synthetic document list.`,
        messagePa: `ਗ਼ਲਤ ਹਵਾਲਾ: ਪਾਠ ਵਿੱਚ "${mentioned}" ਦਾ ਜ਼ਿਕਰ ਹੈ ਪਰ ਇਹ ਨੱਥੀ ਸੂਚੀ ਵਿੱਚ ਮੌਜੂਦ ਨਹੀਂ ਹੈ।`,
      });
    } else if (!input.attachedIds.includes(spec.id)) {
      issues.push({
        code: 'MISSING_ANNEXURE',
        fieldId: `attachment-${spec.id}`,
        message: `Missing attachment: Index & pleading cite "${spec.code}" (${spec.label}), but it is not attached.`,
        messagePa: `ਗੁੰਮ ਨੱਥੀ: ਇੰਡੈਕਸ ਅਤੇ ਪਾਠ ਵਿੱਚ "${spec.code}" ਦਾ ਜ਼ਿਕਰ ਹੈ, ਪਰ ਇਹ ਨੱਥੀ ਨਹੀਂ ਕੀਤੀ ਗਈ।`,
      });
    }
  }

  // Check stale annexure numbering (e.g., Annexure C attached while Annexure B is skipped, or stale "Annexure P-" mismatch)
  if (/\bAnnexure\s+P-\d+/i.test(trimmedBody)) {
    issues.push({
      code: 'STALE_ANNEXURE_NUMBERING',
      fieldId: 'draftBody',
      message:
        'Stale annexure numbering detected ("Annexure P-..."). Align body citations with the regenerated Document Index (Annexure A / B / C).',
      messagePa: 'ਪੁਰਾਣੀ ਨੱਥੀ ਨੰਬਰਿੰਗ ("Annexure P-...") ਮਿਲੀ ਹੈ। ਇਸਨੂੰ ਨਵੇਂ ਇੰਡੈਕਸ (Annexure A / B / C) ਨਾਲ ਮਿਲਾਓ।',
    });
  }

  return issues;
}

/**
 * Explicit real-client-upload exclusion guard (P06.13, T06-05).
 */
export function rejectRealFileUpload(fileName?: string): {
  allowed: false;
  code: 'REAL_CLIENT_UPLOADS_PROHIBITED';
  message: string;
} {
  const safeHint = fileName ? ` ("${fileName.replace(/[^a-zA-Z0-9._-]/g, '').slice(0, 40)}")` : '';
  return {
    allowed: false,
    code: 'REAL_CLIENT_UPLOADS_PROHIBITED',
    message: `Real client case files and external uploads${safeHint} are strictly prohibited in Phase 06 (P06.13). Use only the built-in fictional synthetic training attachments (Annexure A, B, C). Never upload real FIRs, client identities, or privileged records.`,
  };
}

/**
 * Creates a fresh learner-scoped branch initialised for the T06-01 / Section 01 journey:
 * Template `tpl-applications-bail` pre-populated with Annexure A cited in the text,
 * while ONLY Annexure B is initially attached so the learner immediately experiences
 * the Scrutiny Objection → Cure by attaching Attachment A → Resubmit rev-2 → Order → Hearing Desk flow!
 */
export function createInitialBranchState(branchId = 'branch-main', branchLabel = 'Primary Bail & Filing Journey'): MatterBranchState {
  const tpl = DRAFTING_TEMPLATE_FAMILIES[0];
  const initialFields: Record<string, string> = {};
  for (const f of tpl.requiredFields) {
    initialFields[f.fieldId] = f.defaultFixtureValue;
  }
  const now = new Date().toISOString();
  return {
    matterId: CANONICAL_FICTIONAL_MATTER.matterId,
    matterRevision: CANONICAL_FICTIONAL_MATTER.matterRevision,
    branchId,
    branchLabel,
    branchVersion: 1,
    lastOperationId: 'init-0',
    currentStepId: 'wf-01-prepare',
    outcomeStatus: 'in-progress',
    custodyHolder: 'Junior Advocate Chamber',
    activeTemplateId: tpl.id,
    draftFields: initialFields,
    draftBody: tpl.defaultBodyTemplate,
    // Intentionally omits syn-att-a initially so the first scrutiny submission demonstrates T06-01 objection flow!
    attachedIds: ['syn-att-b'],
    submittedRevisions: [],
    activeObjection: null,
    referralDestination: null,
    rejectionReason: null,
    courtroomEvaluations: [],
    latestOrder: null,
    confirmedIssues: [
      'Fictional matter MATTER-PB-SYN-001 initialised under post-01 July 2024 BNSS 2023 framework.',
      'Counsel Vakalatnama fixture (Annexure B) selected.',
    ],
    disputedIssues: [
      'Whether fictional arrest & seizure memo compliance satisfies BNSS safeguards (to be argued in Virtual Courtroom).',
      'Whether surety conditions should be fixed at local Sangrur bond standards.',
    ],
    evidenceSummary: [
      'Synthetic Attachment A (FIR & Seizure Extract) — required for filing scrutiny.',
      'Synthetic CCTV & Electronic Record Fixture — inspect independently in Evidence Workbench (P06.14).',
    ],
    tasks: [
      {
        id: 'task-init-scrutiny',
        title: 'Submit fictional application and clear Filing Counter scrutiny',
        titlePa: 'ਕਾਲਪਨਿਕ ਅਰਜ਼ੀ ਦਾਖ਼ਲ ਕਰੋ ਅਤੇ ਪੜਤਾਲ ਇਤਰਾਜ਼ ਦੂਰ ਕਰੋ',
        ownerRole: 'Junior Advocate',
        status: 'pending',
        supportingDocRef: 'MATTER-PB-SYN-001 · Drafting Lab',
      },
    ],
    actionLog: [],
    updatedAt: now,
  };
}

export type BranchOperationResult =
  | { ok: true; state: MatterBranchState; deduplicated: boolean }
  | { ok: false; conflict: true; serverVersion: number; message: string };

/**
 * Idempotent, version-checked state transition reducer (Section 08: operationId + expectedVersion).
 * - Duplicate operationId returns existing state without duplicating orders or tasks.
 * - Stale expectedVersion returns a concurrency conflict for two-tab reconciliation (T06-04).
 */
export function applyBranchOperation(
  current: MatterBranchState,
  op: {
    operationId: string;
    expectedVersion: number;
    actorRole?: string;
    type:
      | 'save-draft'
      | 'submit-scrutiny'
      | 'record-referral'
      | 'record-rejection'
      | 'record-courtroom-order'
      | 'toggle-task';
    payload?: {
      templateId?: string;
      fields?: Record<string, string>;
      bodyText?: string;
      attachedIds?: string[];
      referralDestination?: string;
      rejectionReason?: string;
      evaluation?: MatterBranchState['courtroomEvaluations'][number];
      order?: SimulatedOrderRecord;
      newTasks?: HearingPreparationTask[];
      taskId?: string;
      taskStatus?: 'pending' | 'in-progress' | 'done';
    };
  }
): BranchOperationResult {
  // Idempotency guard: if operationId already applied, return current state unchanged
  if (
    current.lastOperationId === op.operationId ||
    current.actionLog.some((a) => a.operationId === op.operationId)
  ) {
    return { ok: true, state: current, deduplicated: true };
  }

  // Optimistic concurrency guard for simultaneous tabs (T06-04)
  if (op.expectedVersion !== current.branchVersion) {
    return {
      ok: false,
      conflict: true,
      serverVersion: current.branchVersion,
      message: `Stale tab detected (expected branch v${op.expectedVersion}, current is v${current.branchVersion}). Reload the latest confirmed state to avoid overwriting an earlier save.`,
    };
  }

  const now = new Date().toISOString();
  const nextSeq = current.actionLog.length + 1;
  const nextVersion = current.branchVersion + 1;
  const actorRole = op.actorRole || 'Junior Advocate';

  if (op.type === 'save-draft') {
    const templateId = op.payload?.templateId || current.activeTemplateId;
    const fields = op.payload?.fields || current.draftFields;
    const bodyText = op.payload?.bodyText ?? current.draftBody;
    const attachedIds = op.payload?.attachedIds || current.attachedIds;
    const nextState: MatterBranchState = {
      ...current,
      branchVersion: nextVersion,
      lastOperationId: op.operationId,
      activeTemplateId: templateId,
      draftFields: fields,
      draftBody: bodyText,
      attachedIds,
      updatedAt: now,
      actionLog: [
        ...current.actionLog,
        {
          sequence: nextSeq,
          operationId: op.operationId,
          timestamp: now,
          actorRole,
          stepId: current.currentStepId,
          actionType: 'save-draft',
          documentRevisionLabel: `draft-v${nextVersion}`,
          summary: 'Saved learner working draft copy (incomplete drafts permitted).',
          outcome: current.outcomeStatus,
        },
      ],
    };
    return { ok: true, state: nextState, deduplicated: false };
  }

  if (op.type === 'submit-scrutiny') {
    const templateId = op.payload?.templateId || current.activeTemplateId;
    const template =
      DRAFTING_TEMPLATE_FAMILIES.find((t) => t.id === templateId) || DRAFTING_TEMPLATE_FAMILIES[0];
    const fields = op.payload?.fields || current.draftFields;
    const bodyText = op.payload?.bodyText ?? current.draftBody;
    const attachedIds = op.payload?.attachedIds || current.attachedIds;

    const revNumber = current.submittedRevisions.length + 1;
    const revLabel = `rev-${revNumber}`;
    const issues = validateDraftSubmission({ template, fields, bodyText, attachedIds });
    const docIndex = buildDocumentIndex(template, attachedIds, bodyText, revNumber);

    if (issues.length > 0) {
      const objectionSummary = issues.map((i) => i.message).join(' ');
      const submitted: SubmittedDraftRevision = {
        revisionNumber: revNumber,
        revisionLabel: revLabel,
        templateId: template.id,
        submittedAt: now,
        fields: { ...fields },
        bodyText,
        attachedIds: [...attachedIds],
        documentIndex: docIndex,
        validationIssues: issues,
        scrutinyOutcome: 'objection-raised',
        objectionSummary,
      };
      const nextState: MatterBranchState = {
        ...current,
        branchVersion: nextVersion,
        lastOperationId: op.operationId,
        currentStepId: 'wf-03-scrutiny',
        outcomeStatus: 'objection-raised',
        custodyHolder: 'Returned to Junior Advocate under Scrutiny Objection Slip',
        activeTemplateId: template.id,
        draftFields: { ...fields },
        draftBody: bodyText,
        attachedIds: [...attachedIds],
        submittedRevisions: [...current.submittedRevisions, submitted],
        activeObjection: {
          id: `obj-${revNumber}`,
          raisedAt: now,
          raisedBy: 'Scrutiny Clerk / Court Reader (Simulated)',
          registerEntry: `OBJ-SYN-${String(revNumber).padStart(2, '0')}`,
          defects: issues,
        },
        referralDestination: null,
        rejectionReason: null,
        updatedAt: now,
        actionLog: [
          ...current.actionLog,
          {
            sequence: nextSeq,
            operationId: op.operationId,
            timestamp: now,
            actorRole: 'Scrutiny Clerk / Reader',
            stepId: 'wf-03-scrutiny',
            actionType: 'raise-objection',
            documentRevisionLabel: revLabel,
            summary: `Scrutiny objection raised on ${revLabel}: ${issues[0].message}`,
            outcome: 'objection-raised',
          },
        ],
      };
      return { ok: true, state: nextState, deduplicated: false };
    }

    // Valid submission — cures prior objection if one existed while preserving history!
    const submitted: SubmittedDraftRevision = {
      revisionNumber: revNumber,
      revisionLabel: revLabel,
      templateId: template.id,
      submittedAt: now,
      fields: { ...fields },
      bodyText,
      attachedIds: [...attachedIds],
      documentIndex: docIndex,
      validationIssues: [],
      scrutinyOutcome: 'accepted',
    };
    const resolvedObjection = current.activeObjection
      ? { ...current.activeObjection, resolvedInRevision: revNumber }
      : null;

    const updatedTasks: HearingPreparationTask[] = current.tasks.map((t) =>
      t.id === 'task-init-scrutiny' ? { ...t, status: 'done' as const } : t
    );
    if (!updatedTasks.some((t) => t.id === 'task-courtroom-argue')) {
      updatedTasks.push({
        id: 'task-courtroom-argue',
        title: 'Present cured application (rev-' + revNumber + ') in Virtual Courtroom to obtain simulated order',
        titlePa: 'ਵਰਚੁਅਲ ਕੋਰਟਰੂਮ ਵਿੱਚ ਸੁਧਾਰੀ ਅਰਜ਼ੀ ਉੱਤੇ ਬਹਿਸ ਕਰੋ',
        ownerRole: 'Junior Advocate',
        status: 'pending',
        supportingDocRef: `${CANONICAL_FICTIONAL_MATTER.matterId} · ${revLabel}`,
      });
    }

    const nextState: MatterBranchState = {
      ...current,
      branchVersion: nextVersion,
      lastOperationId: op.operationId,
      currentStepId: 'wf-04-correct',
      outcomeStatus: 'accepted-for-hearing',
      custodyHolder: 'Court Reader (Listed for Virtual Courtroom Hearing)',
      activeTemplateId: template.id,
      draftFields: { ...fields },
      draftBody: bodyText,
      attachedIds: [...attachedIds],
      submittedRevisions: [...current.submittedRevisions, submitted],
      activeObjection: resolvedObjection,
      referralDestination: null,
      rejectionReason: null,
      tasks: updatedTasks,
      updatedAt: now,
      actionLog: [
        ...current.actionLog,
        {
          sequence: nextSeq,
          operationId: op.operationId,
          timestamp: now,
          actorRole,
          stepId: 'wf-04-correct',
          actionType: current.activeObjection ? 'revise-resubmit' : 'submit-scrutiny',
          documentRevisionLabel: revLabel,
          summary: current.activeObjection
            ? `Cured objection and resubmitted ${revLabel}; index regenerated and accepted for hearing.`
            : `Submitted ${revLabel}; cleared Filing Counter scrutiny for hearing.`,
          outcome: 'accepted-for-hearing',
        },
      ],
    };
    return { ok: true, state: nextState, deduplicated: false };
  }

  if (op.type === 'record-referral') {
    const dest =
      op.payload?.referralDestination?.trim() ||
      'Court of Sessions Judge, Sangrur (Sessions Filing Counter)';
    const nextState: MatterBranchState = {
      ...current,
      branchVersion: nextVersion,
      lastOperationId: op.operationId,
      currentStepId: 'wf-alt-referral',
      outcomeStatus: 'referred-to-proper-forum',
      custodyHolder: `Referred to ${dest}`,
      referralDestination: dest,
      updatedAt: now,
      actionLog: [
        ...current.actionLog,
        {
          sequence: nextSeq,
          operationId: op.operationId,
          timestamp: now,
          actorRole: 'Filing Counter / Illaqa Magistrate',
          stepId: 'wf-alt-referral',
          actionType: 'record-referral',
          documentRevisionLabel: `rev-${Math.max(1, current.submittedRevisions.length)}`,
          summary: `File referred with preserved destination: ${dest}.`,
          outcome: 'referred-to-proper-forum',
        },
      ],
    };
    return { ok: true, state: nextState, deduplicated: false };
  }

  if (op.type === 'record-rejection') {
    const reason =
      op.payload?.rejectionReason?.trim() ||
      'Filing returned unregistered due to uncured scrutiny defect. No judicial order issued.';
    const nextState: MatterBranchState = {
      ...current,
      branchVersion: nextVersion,
      lastOperationId: op.operationId,
      currentStepId: 'wf-alt-rejection',
      outcomeStatus: 'rejected-returned',
      custodyHolder: 'Returned to Junior Advocate (Rejected — No Order Issued)',
      rejectionReason: reason,
      // Explicitly ensure rejection NEVER silently creates or advances to an order
      latestOrder: null,
      updatedAt: now,
      actionLog: [
        ...current.actionLog,
        {
          sequence: nextSeq,
          operationId: op.operationId,
          timestamp: now,
          actorRole: 'Scrutiny Desk',
          stepId: 'wf-alt-rejection',
          actionType: 'record-rejection',
          documentRevisionLabel: `rev-${Math.max(1, current.submittedRevisions.length)}`,
          summary: `Filing rejected/returned without advancing to a judicial order: ${reason}`,
          outcome: 'rejected-returned',
        },
      ],
    };
    return { ok: true, state: nextState, deduplicated: false };
  }

  if (op.type === 'record-courtroom-order' && op.payload?.evaluation && op.payload?.order) {
    const evaluation = op.payload.evaluation;
    const order = op.payload.order;
    const existingTaskIds = new Set(current.tasks.map((t) => t.id));
    const mergedTasks: HearingPreparationTask[] = [
      ...current.tasks.map((t) =>
        t.id === 'task-courtroom-argue' ? { ...t, status: 'done' as const } : t
      ),
      ...(op.payload.newTasks || []).filter((t) => !existingTaskIds.has(t.id)),
    ];

    const nextState: MatterBranchState = {
      ...current,
      branchVersion: nextVersion,
      lastOperationId: op.operationId,
      currentStepId: 'wf-06-hearing-desk',
      outcomeStatus: 'order-recorded',
      custodyHolder: 'Court Reader → Advocate Chamber (Next-Hearing Preparation Desk)',
      courtroomEvaluations: [...current.courtroomEvaluations, evaluation],
      latestOrder: order,
      tasks: mergedTasks,
      updatedAt: now,
      actionLog: [
        ...current.actionLog,
        {
          sequence: nextSeq,
          operationId: op.operationId,
          timestamp: now,
          actorRole: 'Presiding Bench (Simulated)',
          stepId: 'wf-05-courtroom',
          actionType: 'courtroom-decision',
          documentRevisionLabel: order.orderReference,
          summary: `Simulated order recorded (${order.orderReference}) for event "${evaluation.eventId}".`,
          outcome: 'order-recorded',
        },
      ],
    };
    return { ok: true, state: nextState, deduplicated: false };
  }

  if (op.type === 'toggle-task' && op.payload?.taskId && op.payload?.taskStatus) {
    const targetId = op.payload.taskId;
    const targetStatus = op.payload.taskStatus;
    const nextTasks = current.tasks.map((t) =>
      t.id === targetId ? { ...t, status: targetStatus } : t
    );
    const nextState: MatterBranchState = {
      ...current,
      branchVersion: nextVersion,
      lastOperationId: op.operationId,
      tasks: nextTasks,
      updatedAt: now,
      actionLog: [
        ...current.actionLog,
        {
          sequence: nextSeq,
          operationId: op.operationId,
          timestamp: now,
          actorRole,
          stepId: 'wf-06-hearing-desk',
          actionType: 'update-task',
          documentRevisionLabel: current.latestOrder?.orderReference || 'prep-desk',
          summary: `Updated task "${targetId}" status to "${targetStatus}".`,
          outcome: current.outcomeStatus,
        },
      ],
    };
    return { ok: true, state: nextState, deduplicated: false };
  }

  return { ok: true, state: current, deduplicated: false };
}

/**
 * Core Academy Phase 06 Hardening — Legal-Verification Storage & Export Gates
 * Enforces Mandatory Corrections #4 (block confidential client notes from unencrypted localStorage)
 * and #6 (evaluateBriefExportReadiness -> filingReady: false always).
 */
export interface PracticeBranchStorageDecision {
  allowed: boolean;
  storageMode: 'synthetic-local-allowed' | 'encrypted-allowed' | 'memory-only';
  reason: string;
  detectedConfidentialMarkers: string[];
}

const CONFIDENTIAL_CLIENT_PHRASES = [
  'confidential',
  'privileged',
  'real client',
  'client note',
  'client phone',
  'actual accused',
  'actual victim',
  'whatsapp',
  'aadhaar',
  'pan card',
] as const;

function hasLongDigitSequence(text: string, minDigits = 10): boolean {
  let run = 0;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch >= '0' && ch <= '9') {
      run += 1;
      if (run >= minDigits) return true;
    } else {
      run = 0;
    }
  }
  return false;
}

function scanBranchForConfidentialMarkers(branch: MatterBranchState): string[] {
  const found = new Set<string>();
  const texts: string[] = [
    branch.draftBody || '',
    ...Object.values(branch.draftFields || {}),
    ...branch.submittedRevisions.map((r) => r.bodyText || ''),
    ...branch.submittedRevisions.flatMap((r) => Object.values(r.fields || {})),
  ];

  for (const raw of texts) {
    const lower = raw.toLowerCase();
    for (const phrase of CONFIDENTIAL_CLIENT_PHRASES) {
      if (lower.includes(phrase)) {
        found.add(phrase);
      }
    }
    if (hasLongDigitSequence(raw, 10)) {
      found.add('10_plus_digit_identifier');
    }
  }

  return Array.from(found);
}

export function evaluatePracticeBranchStoragePolicy(
  branch: MatterBranchState,
  options?: {
    containsConfidentialClientData?: boolean;
    isEncrypted?: boolean;
  }
): PracticeBranchStorageDecision {
  const detectedConfidentialMarkers = scanBranchForConfidentialMarkers(branch);
  const containsConfidentialClientData =
    Boolean(options?.containsConfidentialClientData) ||
    detectedConfidentialMarkers.length > 0;
  const isEncrypted = Boolean(options?.isEncrypted);

  const guard = canPersistToUnencryptedLocalStorage({
    recordType: containsConfidentialClientData ? 'client_note' : 'ui_preference',
    containsConfidentialClientData,
    isEncrypted,
  });

  if (!guard.allowed) {
    return {
      allowed: false,
      storageMode: 'memory-only',
      reason: guard.reason,
      detectedConfidentialMarkers,
    };
  }

  return {
    allowed: true,
    storageMode: isEncrypted ? 'encrypted-allowed' : 'synthetic-local-allowed',
    reason: guard.reason,
    detectedConfidentialMarkers,
  };
}

export function evaluatePracticeLabExportReadiness(
  branch: MatterBranchState
): BriefExportReadiness {
  const candidates: BriefCandidateItem[] = [
    {
      id: `${branch.branchId}-active-draft`,
      title: `Practice Lab Draft (${branch.branchLabel})`,
      editorialStage: 'draft',
      verification: {
        officialSourceUrl: 'https://ecourts.gov.in/',
        documentVerified: false,
        caseIdentityVerified: false,
        relevantParagraphsVerified: false,
        subsequentTreatmentChecked: false,
        verifiedParagraphRefs: [],
        reviewerId: '',
        reviewedAt: '',
      },
    },
    ...branch.submittedRevisions.map((rev) => ({
      id: `${branch.branchId}-${rev.revisionLabel}`,
      title: `Submitted Revision ${rev.revisionLabel} (${rev.templateId})`,
      editorialStage: 'draft' as const,
      verification: {
        officialSourceUrl: 'https://ecourts.gov.in/',
        documentVerified: false,
        caseIdentityVerified: false,
        relevantParagraphsVerified: false,
        subsequentTreatmentChecked: false,
        verifiedParagraphRefs: [],
        reviewerId: '',
        reviewedAt: '',
      },
    })),
  ];

  return evaluateBriefExportReadiness(candidates);
}
