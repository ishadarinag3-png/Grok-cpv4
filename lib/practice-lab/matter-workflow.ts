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
    version: 'tpl-v0.6-draft-legal-verification-pending',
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
      "FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE\nDraft — Legal Verification Pending · Matter: MATTER-PB-SYN-001 (Fictional Training File)\n\nPART I — ENGLISH SPECIMEN\n\nIN THE COURT OF THE ILLAQA MAGISTRATE (JUDICIAL), SANGRUR (FICTIONAL TRAINING FORUM)\n(Forum note: where the Magistrate refuses bail, or the offence is exclusively triable by the Court of Session or punishable with death or imprisonment for life, regular bail is sought from the Court of the Sessions Judge, Sangrur, and thereafter from the High Court of Punjab and Haryana at Chandigarh, under Section 483 BNSS, 2023.)\n\nState of Punjab (Fictional Training File)\nversus\nHarpreet Singh (Fictional Training Accused) — Applicant / Accused\nSYN-FIR No. 000/2026, Police Station City Sangrur (Fictional), District Sangrur\nOffence: fictional training allegation described in Annexure A (Synthetic Attachment A)\n\nAPPLICATION ON BEHALF OF THE FICTIONAL ACCUSED FOR GRANT OF REGULAR BAIL\n(Section 480 of the Bharatiya Nagarik Suraksha Sanhita, 2023, corresponding Section 437, Code of Criminal Procedure, 1973; read with Section 483 BNSS, 2023, corresponding Section 439 CrPC, 1973, where the application lies before the Court of Session or the High Court. Bail in a bailable offence is governed by Section 478 BNSS, 2023, corresponding Section 436 CrPC.)\n\nRespectfully showeth:\n1. That the fictional applicant, Harpreet Singh, is arrayed as an accused in SYN-FIR No. 000/2026, as reflected in the fictional FIR and seizure-memo extract in Annexure A (Synthetic Attachment A — Fictional FIR & Seizure Memo Extract). All names, dates and allegations in this specimen are training facts only.\n2. That, as a fictional training fact, the applicant was taken into custody in connection with the above fictional FIR and is presently in judicial custody at the District Jail, Sangrur (fictional). The applicant has not been convicted of any offence in this training matter.\n3. That the fictional offence alleged in Annexure A is treated, for this exercise, as a non-bailable offence triable by a Magistrate and not punishable with death or imprisonment for life. The learner must confirm the exact BNS section, its punishment and the trial forum from the fictional record before choosing between Section 480 and Section 483 BNSS, 2023.\n4. That under Section 480(1) BNSS, 2023, when a person accused of a non-bailable offence is arrested or detained without warrant, or appears or is brought before a Court other than the High Court or Court of Session, he may be released on bail, subject to the restrictions in that sub-section, including the bar where there appear reasonable grounds for believing that he has been guilty of an offence punishable with death or imprisonment for life, except in the cases covered by the proviso.\n5. That the applicant undertakes to join and cooperate with the investigation wherever required, to attend the Court on every date fixed, not to tamper with evidence or influence any witness, and to furnish a local surety to the satisfaction of this Hon'ble Court.\n6. That, as a fictional training fact, no earlier bail application of the applicant in this fictional matter has been decided. If an earlier application has been rejected, the fresh application must disclose that fact, the date and the forum, and explain any change in circumstances.\n7. That if the challan (police report under Section 193 BNSS, 2023) has already been filed, the applicant submits that his custody is no longer required for investigation; if the investigation is still pending, the applicant undertakes to comply with every condition imposed by the Court. The actual status of the challan in the fictional file must be checked by the learner.\n8. That the applicant is a permanent resident of District Sangrur (fictional), has roots in the community, and there is no likelihood of his absconding or evading the process of law.\n9. That counsel for the applicant is duly authorised through Annexure B (Synthetic Attachment B — Fictional Vakalatnama).\n10. That the statutory conditions which the Court may impose while granting bail, and the applicant's readiness to comply with them, are governed by Section 480(3) BNSS, 2023, where applicable. The amount of bond must be fixed with due regard to the circumstances of the case and shall not be excessive under Section 484 BNSS, 2023 (corresponding Section 440 CrPC).\n\nPRAYER\nIt is therefore most respectfully prayed that this Hon'ble Court may be pleased to:\n(a) admit the fictional applicant to regular bail in SYN-FIR No. 000/2026 under Section 480 BNSS, 2023, on his furnishing bail bonds with surety to the satisfaction of this Hon'ble Court;\n(b) call for the case diary or status report from the investigating agency, if considered necessary; and\n(c) pass any other order deemed fit in this fictional training exercise.\n\nPlace: Sangrur (Fictional)\nDate: (Fictional training date)\nCounsel for the Fictional Applicant / Accused\n\nVERIFICATION AND AFFIDAVIT CHECKLIST\n(i) Verification clause at the foot of the application stating that the contents of paragraphs 1 to 10 are true to the fictional applicant's knowledge and training record, signed by the applicant or by counsel where the local practice permits.\n(ii) Supporting affidavit of the applicant or of a family member (pairokar), sworn and attested, where the local practice requires one — requirement and format: PENDING LOCAL VERIFICATION.\n(iii) Annexure B (Vakalatnama) signed by the applicant and accepted by counsel, with the welfare stamp / advocate welfare fund requirement checked — PENDING LOCAL VERIFICATION.\n(iv) Annexure A attached and indexed whenever it is cited in the body.\n(v) Certified copy of any earlier bail order, if one exists, to be listed in the index.\n\nCOMMON FILING / SCRUTINY OBJECTIONS AND COURT-OFFICE DESK NOTES\n1. \"Annexure A cited but not attached\" — the Scrutiny Reader returns the packet with a missing-attachment objection. Cure: attach Annexure A, regenerate the Document Index, and resubmit as the next revision.\n2. Forum mismatch — application under Section 480 BNSS filed before a Magistrate in a Sessions-triable matter, or vice versa. Cure: check the trial forum and re-address the caption.\n3. Earlier bail application or its fate not disclosed. Cure: add a disclosure paragraph.\n4. Vakalatnama missing, unsigned or without counsel's acceptance. Cure: complete Annexure B.\n5. Verification or affidavit missing. Cure: add the verification clause and, if required, the affidavit.\n6. Desk note: whether the Sangrur or Sunam filing counter requires a separate index page, a custody certificate, or a copy for the Public Prosecutor on a bail application is PENDING LOCAL VERIFICATION.\n7. Desk note: listing practice (same-day or next-day listing of bail applications) at the Sangrur courts is PENDING LOCAL VERIFICATION.\n\nFICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE\nDraft — Legal Verification Pending\n\n————————————————————————\n\nਭਾਗ II — ਪੰਜਾਬੀ ਨਮੂਨਾ\n\nਕਾਲਪਨਿਕ ਵਿੱਦਿਅਕ ਨਮੂਨਾ · ਦਾਖ਼ਲ ਕਰਨ ਲਈ ਤਿਆਰ: ਨਹੀਂ\nਖਰੜਾ — ਕਾਨੂੰਨੀ ਤਸਦੀਕ ਬਾਕੀ\n\nਇਲਾਕਾ ਮੈਜਿਸਟ੍ਰੇਟ (ਜੁਡੀਸ਼ੀਅਲ), ਸੰਗਰੂਰ ਦੀ ਅਦਾਲਤ ਵਿੱਚ (ਕਾਲਪਨਿਕ ਅਭਿਆਸ ਫੋਰਮ)\n(ਫੋਰਮ ਨੋਟ: ਜਿੱਥੇ ਮੈਜਿਸਟ੍ਰੇਟ ਜ਼ਮਾਨਤ ਤੋਂ ਇਨਕਾਰ ਕਰੇ, ਜਾਂ ਅਪਰਾਧ ਸਿਰਫ਼ ਸੈਸ਼ਨ ਅਦਾਲਤ ਵੱਲੋਂ ਸੁਣਨਯੋਗ ਹੋਵੇ ਜਾਂ ਮੌਤ ਜਾਂ ਉਮਰ ਕੈਦ ਨਾਲ ਸਜ਼ਾਯੋਗ ਹੋਵੇ, ਉੱਥੇ ਨਿਯਮਿਤ ਜ਼ਮਾਨਤ ਧਾਰਾ 483 BNSS, 2023 ਅਧੀਨ ਸੈਸ਼ਨ ਜੱਜ, ਸੰਗਰੂਰ ਦੀ ਅਦਾਲਤ ਅਤੇ ਉਸ ਤੋਂ ਬਾਅਦ ਪੰਜਾਬ ਅਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ, ਚੰਡੀਗੜ੍ਹ ਤੋਂ ਮੰਗੀ ਜਾਂਦੀ ਹੈ.)\n\nਪੰਜਾਬ ਰਾਜ (ਕਾਲਪਨਿਕ ਅਭਿਆਸ ਫ਼ਾਈਲ)\nਬਨਾਮ\nਹਰਪ੍ਰੀਤ ਸਿੰਘ (ਕਾਲਪਨਿਕ ਅਭਿਆਸ ਦੋਸ਼ੀ) — ਬਿਨੈਕਾਰ / ਦੋਸ਼ੀ\nSYN-FIR ਨੰਬਰ 000/2026, ਥਾਣਾ ਸਿਟੀ ਸੰਗਰੂਰ (ਕਾਲਪਨਿਕ), ਜ਼ਿਲ੍ਹਾ ਸੰਗਰੂਰ\n\nਕਾਲਪਨਿਕ ਦੋਸ਼ੀ ਵੱਲੋਂ ਨਿਯਮਿਤ ਜ਼ਮਾਨਤ ਲਈ ਅਰਜ਼ੀ\n(ਭਾਰਤੀਆ ਨਾਗਰਿਕ ਸੁਰੱਖਿਆ ਸੰਹਿਤਾ, 2023 ਦੀ ਧਾਰਾ 480; ਪੁਰਾਣੀ ਧਾਰਾ 437, ਫ਼ੌਜਦਾਰੀ ਜ਼ਾਬਤਾ ਸੰਹਿਤਾ, 1973; ਜਿੱਥੇ ਅਰਜ਼ੀ ਸੈਸ਼ਨ ਅਦਾਲਤ ਜਾਂ ਹਾਈ ਕੋਰਟ ਵਿੱਚ ਹੋਵੇ, ਧਾਰਾ 483 BNSS, 2023, ਪੁਰਾਣੀ ਧਾਰਾ 439 CrPC ਨਾਲ ਪੜ੍ਹੀ ਜਾਵੇ. ਜ਼ਮਾਨਤਯੋਗ ਅਪਰਾਧ ਵਿੱਚ ਜ਼ਮਾਨਤ ਧਾਰਾ 478 BNSS, 2023, ਪੁਰਾਣੀ ਧਾਰਾ 436 CrPC ਅਧੀਨ ਆਉਂਦੀ ਹੈ.)\n\nਸਤਿਕਾਰ ਸਹਿਤ ਬੇਨਤੀ ਹੈ:\n1. ਕਿ ਕਾਲਪਨਿਕ ਬਿਨੈਕਾਰ ਹਰਪ੍ਰੀਤ ਸਿੰਘ ਨੂੰ SYN-FIR ਨੰਬਰ 000/2026 ਵਿੱਚ ਦੋਸ਼ੀ ਵਜੋਂ ਦਰਸਾਇਆ ਗਿਆ ਹੈ, ਜਿਵੇਂ ਨੱਥੀ A (ਸਿੰਥੈਟਿਕ ਨੱਥੀ A — ਕਾਲਪਨਿਕ FIR ਅਤੇ ਜ਼ਬਤੀ ਮੈਮੋ ਨਕਲ) ਵਿੱਚ ਦਿਖਾਇਆ ਗਿਆ ਹੈ. ਇਸ ਨਮੂਨੇ ਦੇ ਸਾਰੇ ਨਾਮ, ਮਿਤੀਆਂ ਅਤੇ ਦੋਸ਼ ਸਿਰਫ਼ ਅਭਿਆਸ ਤੱਥ ਹਨ.\n2. ਕਿ ਕਾਲਪਨਿਕ ਅਭਿਆਸ ਤੱਥ ਵਜੋਂ, ਬਿਨੈਕਾਰ ਨੂੰ ਉਪਰੋਕਤ ਕਾਲਪਨਿਕ FIR ਸਬੰਧੀ ਹਿਰਾਸਤ ਵਿੱਚ ਲਿਆ ਗਿਆ ਸੀ ਅਤੇ ਉਹ ਇਸ ਵੇਲੇ ਜ਼ਿਲ੍ਹਾ ਜੇਲ੍ਹ, ਸੰਗਰੂਰ (ਕਾਲਪਨਿਕ) ਵਿੱਚ ਨਿਆਂਇਕ ਹਿਰਾਸਤ ਵਿੱਚ ਹੈ.\n3. ਕਿ ਇਸ ਅਭਿਆਸ ਲਈ ਨੱਥੀ A ਵਿੱਚ ਦੱਸਿਆ ਗਿਆ ਕਾਲਪਨਿਕ ਅਪਰਾਧ ਗ਼ੈਰ-ਜ਼ਮਾਨਤੀ ਮੰਨਿਆ ਗਿਆ ਹੈ, ਜੋ ਮੈਜਿਸਟ੍ਰੇਟ ਵੱਲੋਂ ਸੁਣਨਯੋਗ ਹੈ ਅਤੇ ਮੌਤ ਜਾਂ ਉਮਰ ਕੈਦ ਨਾਲ ਸਜ਼ਾਯੋਗ ਨਹੀਂ ਹੈ. ਧਾਰਾ 480 ਜਾਂ ਧਾਰਾ 483 BNSS, 2023 ਵਿੱਚੋਂ ਚੋਣ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਸਿਖਿਆਰਥੀ ਨੂੰ ਕਾਲਪਨਿਕ ਰਿਕਾਰਡ ਤੋਂ ਸਹੀ BNS ਧਾਰਾ, ਉਸਦੀ ਸਜ਼ਾ ਅਤੇ ਮੁਕੱਦਮੇ ਦਾ ਫੋਰਮ ਪੱਕਾ ਕਰਨਾ ਚਾਹੀਦਾ ਹੈ.\n4. ਕਿ ਧਾਰਾ 480(1) BNSS, 2023 ਅਨੁਸਾਰ, ਜਦੋਂ ਗ਼ੈਰ-ਜ਼ਮਾਨਤੀ ਅਪਰਾਧ ਦਾ ਦੋਸ਼ੀ ਬਿਨਾਂ ਵਾਰੰਟ ਗ੍ਰਿਫ਼ਤਾਰ ਜਾਂ ਹਿਰਾਸਤ ਵਿੱਚ ਹੋਵੇ, ਜਾਂ ਹਾਈ ਕੋਰਟ ਜਾਂ ਸੈਸ਼ਨ ਅਦਾਲਤ ਤੋਂ ਇਲਾਵਾ ਕਿਸੇ ਅਦਾਲਤ ਅੱਗੇ ਪੇਸ਼ ਹੋਵੇ, ਤਾਂ ਉਸਨੂੰ ਉਸ ਉਪ-ਧਾਰਾ ਦੀਆਂ ਪਾਬੰਦੀਆਂ ਦੇ ਅਧੀਨ ਜ਼ਮਾਨਤ ਉੱਤੇ ਰਿਹਾਅ ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ.\n5. ਕਿ ਬਿਨੈਕਾਰ ਵਚਨ ਦਿੰਦਾ ਹੈ ਕਿ ਉਹ ਲੋੜ ਪੈਣ ਉੱਤੇ ਜਾਂਚ ਵਿੱਚ ਸ਼ਾਮਲ ਹੋਵੇਗਾ ਅਤੇ ਸਹਿਯੋਗ ਕਰੇਗਾ, ਹਰ ਨਿਸ਼ਚਿਤ ਮਿਤੀ ਉੱਤੇ ਅਦਾਲਤ ਵਿੱਚ ਹਾਜ਼ਰ ਹੋਵੇਗਾ, ਸਬੂਤ ਨਾਲ ਛੇੜਛਾੜ ਜਾਂ ਕਿਸੇ ਗਵਾਹ ਨੂੰ ਪ੍ਰਭਾਵਿਤ ਨਹੀਂ ਕਰੇਗਾ, ਅਤੇ ਇਸ ਮਾਣਯੋਗ ਅਦਾਲਤ ਦੀ ਤਸੱਲੀ ਅਨੁਸਾਰ ਸਥਾਨਕ ਜ਼ਮਾਨਤੀ ਪੇਸ਼ ਕਰੇਗਾ.\n6. ਕਿ ਕਾਲਪਨਿਕ ਅਭਿਆਸ ਤੱਥ ਵਜੋਂ, ਇਸ ਕਾਲਪਨਿਕ ਮਾਮਲੇ ਵਿੱਚ ਬਿਨੈਕਾਰ ਦੀ ਕੋਈ ਪਹਿਲੀ ਜ਼ਮਾਨਤ ਅਰਜ਼ੀ ਤੈਅ ਨਹੀਂ ਹੋਈ. ਜੇ ਪਹਿਲੀ ਅਰਜ਼ੀ ਰੱਦ ਹੋਈ ਹੋਵੇ, ਤਾਂ ਨਵੀਂ ਅਰਜ਼ੀ ਵਿੱਚ ਇਹ ਤੱਥ, ਮਿਤੀ ਅਤੇ ਫੋਰਮ ਦੱਸਣਾ ਅਤੇ ਹਾਲਾਤ ਵਿੱਚ ਤਬਦੀਲੀ, ਜੇ ਕੋਈ ਹੋਵੇ, ਸਮਝਾਉਣਾ ਜ਼ਰੂਰੀ ਹੈ.\n7. ਕਿ ਜੇ ਚਲਾਨ (ਧਾਰਾ 193 BNSS, 2023 ਅਧੀਨ ਪੁਲਿਸ ਰਿਪੋਰਟ) ਪਹਿਲਾਂ ਹੀ ਦਾਖ਼ਲ ਹੋ ਚੁੱਕਾ ਹੈ, ਤਾਂ ਬਿਨੈਕਾਰ ਕਹਿੰਦਾ ਹੈ ਕਿ ਜਾਂਚ ਲਈ ਉਸਦੀ ਹਿਰਾਸਤ ਹੁਣ ਲੋੜੀਂਦੀ ਨਹੀਂ; ਜੇ ਜਾਂਚ ਅਜੇ ਚੱਲ ਰਹੀ ਹੈ, ਤਾਂ ਬਿਨੈਕਾਰ ਅਦਾਲਤ ਵੱਲੋਂ ਲਗਾਈ ਹਰ ਸ਼ਰਤ ਦੀ ਪਾਲਣਾ ਦਾ ਵਚਨ ਦਿੰਦਾ ਹੈ.\n8. ਕਿ ਬਿਨੈਕਾਰ ਜ਼ਿਲ੍ਹਾ ਸੰਗਰੂਰ (ਕਾਲਪਨਿਕ) ਦਾ ਪੱਕਾ ਵਸਨੀਕ ਹੈ ਅਤੇ ਉਸਦੇ ਭੱਜਣ ਜਾਂ ਕਾਨੂੰਨੀ ਪ੍ਰਕਿਰਿਆ ਤੋਂ ਬਚਣ ਦੀ ਕੋਈ ਸੰਭਾਵਨਾ ਨਹੀਂ ਹੈ.\n9. ਕਿ ਬਿਨੈਕਾਰ ਦੇ ਵਕੀਲ ਨੂੰ ਨੱਥੀ B (ਸਿੰਥੈਟਿਕ ਨੱਥੀ B — ਕਾਲਪਨਿਕ ਵਕਾਲਤਨਾਮਾ) ਰਾਹੀਂ ਅਧਿਕਾਰ ਦਿੱਤਾ ਗਿਆ ਹੈ.\n10. ਕਿ ਜ਼ਮਾਨਤ ਦਿੰਦੇ ਸਮੇਂ ਅਦਾਲਤ ਜੋ ਸ਼ਰਤਾਂ ਲਗਾ ਸਕਦੀ ਹੈ, ਉਹ ਲਾਗੂ ਹੋਣ ਉੱਤੇ ਧਾਰਾ 480(3) BNSS, 2023 ਅਧੀਨ ਆਉਂਦੀਆਂ ਹਨ. ਧਾਰਾ 484 BNSS, 2023 (ਪੁਰਾਣੀ ਧਾਰਾ 440 CrPC) ਅਨੁਸਾਰ ਬਾਂਡ ਦੀ ਰਕਮ ਮਾਮਲੇ ਦੇ ਹਾਲਾਤ ਨੂੰ ਧਿਆਨ ਵਿੱਚ ਰੱਖ ਕੇ ਤੈਅ ਕੀਤੀ ਜਾਵੇਗੀ ਅਤੇ ਬਹੁਤ ਜ਼ਿਆਦਾ ਨਹੀਂ ਹੋਵੇਗੀ.\n\nਪ੍ਰਾਰਥਨਾ\nਇਸ ਲਈ ਸਤਿਕਾਰ ਸਹਿਤ ਪ੍ਰਾਰਥਨਾ ਹੈ ਕਿ ਇਹ ਮਾਣਯੋਗ ਅਦਾਲਤ ਕਿਰਪਾ ਕਰਕੇ:\n(ੳ) ਧਾਰਾ 480 BNSS, 2023 ਅਧੀਨ ਕਾਲਪਨਿਕ ਬਿਨੈਕਾਰ ਨੂੰ SYN-FIR ਨੰਬਰ 000/2026 ਵਿੱਚ ਨਿਯਮਿਤ ਜ਼ਮਾਨਤ ਉੱਤੇ ਰਿਹਾਅ ਕਰੇ, ਇਸ ਮਾਣਯੋਗ ਅਦਾਲਤ ਦੀ ਤਸੱਲੀ ਅਨੁਸਾਰ ਜ਼ਮਾਨਤੀ ਸਮੇਤ ਜ਼ਮਾਨਤ ਬਾਂਡ ਭਰਨ ਉੱਤੇ;\n(ਅ) ਜੇ ਲੋੜ ਸਮਝੇ, ਤਾਂ ਜਾਂਚ ਏਜੰਸੀ ਤੋਂ ਕੇਸ ਡਾਇਰੀ ਜਾਂ ਸਥਿਤੀ ਰਿਪੋਰਟ ਮੰਗਵਾਏ; ਅਤੇ\n(ੲ) ਇਸ ਕਾਲਪਨਿਕ ਅਭਿਆਸ ਵਿੱਚ ਕੋਈ ਹੋਰ ਢੁਕਵਾਂ ਹੁਕਮ ਪਾਸ ਕਰੇ.\n\nਸਥਾਨ: ਸੰਗਰੂਰ (ਕਾਲਪਨਿਕ)\nਕਾਲਪਨਿਕ ਬਿਨੈਕਾਰ / ਦੋਸ਼ੀ ਦਾ ਵਕੀਲ\n\nਤਸਦੀਕ ਅਤੇ ਹਲਫ਼ਨਾਮਾ ਜਾਂਚ-ਸੂਚੀ\n(i) ਅਰਜ਼ੀ ਦੇ ਅੰਤ ਵਿੱਚ ਤਸਦੀਕ ਧਾਰਾ, ਜਿਸ ਵਿੱਚ ਕਿਹਾ ਜਾਵੇ ਕਿ ਪੈਰ੍ਹਾ 1 ਤੋਂ 10 ਦੇ ਤੱਥ ਕਾਲਪਨਿਕ ਬਿਨੈਕਾਰ ਦੀ ਜਾਣਕਾਰੀ ਅਤੇ ਅਭਿਆਸ ਰਿਕਾਰਡ ਅਨੁਸਾਰ ਸਹੀ ਹਨ.\n(ii) ਜਿੱਥੇ ਸਥਾਨਕ ਰਿਵਾਜ ਮੰਗ ਕਰੇ, ਬਿਨੈਕਾਰ ਜਾਂ ਪਰਿਵਾਰਕ ਮੈਂਬਰ (ਪੈਰੋਕਾਰ) ਦਾ ਸਹੁੰ-ਚੁੱਕ ਅਤੇ ਤਸਦੀਕਸ਼ੁਦਾ ਹਲਫ਼ਨਾਮਾ — ਲੋੜ ਅਤੇ ਰੂਪ: PENDING LOCAL VERIFICATION (ਸਥਾਨਕ ਤਸਦੀਕ ਬਾਕੀ).\n(iii) ਨੱਥੀ B (ਵਕਾਲਤਨਾਮਾ) ਬਿਨੈਕਾਰ ਵੱਲੋਂ ਦਸਤਖ਼ਤਸ਼ੁਦਾ ਅਤੇ ਵਕੀਲ ਵੱਲੋਂ ਪ੍ਰਵਾਨ.\n(iv) ਨੱਥੀ A ਜਦੋਂ ਵੀ ਪਾਠ ਵਿੱਚ ਇਸਦਾ ਹਵਾਲਾ ਹੋਵੇ, ਨਾਲ ਲਗਾਈ ਅਤੇ ਇੰਡੈਕਸ ਵਿੱਚ ਦਰਜ.\n(v) ਜੇ ਕੋਈ ਪਹਿਲਾ ਜ਼ਮਾਨਤ ਹੁਕਮ ਹੋਵੇ, ਉਸਦੀ ਪ੍ਰਮਾਣਿਤ ਨਕਲ ਇੰਡੈਕਸ ਵਿੱਚ ਦਰਜ.\n\nਆਮ ਫ਼ਾਈਲਿੰਗ / ਪੜਤਾਲ ਇਤਰਾਜ਼ ਅਤੇ ਅਦਾਲਤੀ ਦਫ਼ਤਰ ਦੇ ਡੈਸਕ ਨੋਟ\n1. \"ਨੱਥੀ A ਦਾ ਹਵਾਲਾ ਹੈ ਪਰ ਨਾਲ ਨਹੀਂ ਲਗਾਈ ਗਈ\" — ਪੜਤਾਲ ਰੀਡਰ ਗੁੰਮ ਨੱਥੀ ਦਾ ਇਤਰਾਜ਼ ਲਗਾ ਕੇ ਪੈਕਟ ਵਾਪਸ ਕਰਦਾ ਹੈ. ਹੱਲ: ਨੱਥੀ A ਲਗਾਓ, ਦਸਤਾਵੇਜ਼ ਇੰਡੈਕਸ ਦੁਬਾਰਾ ਬਣਾਓ ਅਤੇ ਅਗਲੇ ਸੋਧ ਵਜੋਂ ਮੁੜ ਦਾਖ਼ਲ ਕਰੋ.\n2. ਫੋਰਮ ਦਾ ਮੇਲ ਨਾ ਹੋਣਾ — ਸੈਸ਼ਨ ਵੱਲੋਂ ਸੁਣਨਯੋਗ ਮਾਮਲੇ ਵਿੱਚ ਮੈਜਿਸਟ੍ਰੇਟ ਅੱਗੇ ਧਾਰਾ 480 BNSS ਦੀ ਅਰਜ਼ੀ. ਹੱਲ: ਮੁਕੱਦਮੇ ਦਾ ਫੋਰਮ ਜਾਂਚੋ ਅਤੇ ਸਿਰਲੇਖ ਠੀਕ ਕਰੋ.\n3. ਪਹਿਲੀ ਜ਼ਮਾਨਤ ਅਰਜ਼ੀ ਜਾਂ ਉਸਦਾ ਨਤੀਜਾ ਨਾ ਦੱਸਣਾ. ਹੱਲ: ਖੁਲਾਸਾ ਪੈਰ੍ਹਾ ਜੋੜੋ.\n4. ਵਕਾਲਤਨਾਮਾ ਨਾ ਹੋਣਾ, ਦਸਤਖ਼ਤ ਨਾ ਹੋਣਾ ਜਾਂ ਵਕੀਲ ਦੀ ਪ੍ਰਵਾਨਗੀ ਨਾ ਹੋਣਾ. ਹੱਲ: ਨੱਥੀ B ਪੂਰੀ ਕਰੋ.\n5. ਤਸਦੀਕ ਜਾਂ ਹਲਫ਼ਨਾਮਾ ਨਾ ਹੋਣਾ. ਹੱਲ: ਤਸਦੀਕ ਧਾਰਾ ਅਤੇ, ਜੇ ਲੋੜ ਹੋਵੇ, ਹਲਫ਼ਨਾਮਾ ਜੋੜੋ.\n6. ਡੈਸਕ ਨੋਟ: ਕੀ ਸੰਗਰੂਰ ਜਾਂ ਸੁਨਾਮ ਦਾ ਫ਼ਾਈਲਿੰਗ ਕਾਊਂਟਰ ਜ਼ਮਾਨਤ ਅਰਜ਼ੀ ਨਾਲ ਵੱਖਰਾ ਇੰਡੈਕਸ ਪੰਨਾ, ਹਿਰਾਸਤ ਸਰਟੀਫਿਕੇਟ ਜਾਂ ਸਰਕਾਰੀ ਵਕੀਲ ਲਈ ਨਕਲ ਮੰਗਦਾ ਹੈ — PENDING LOCAL VERIFICATION.\n7. ਡੈਸਕ ਨੋਟ: ਸੰਗਰੂਰ ਦੀਆਂ ਅਦਾਲਤਾਂ ਵਿੱਚ ਜ਼ਮਾਨਤ ਅਰਜ਼ੀਆਂ ਦੀ ਸੂਚੀਬੱਧਤਾ ਦਾ ਰਿਵਾਜ PENDING LOCAL VERIFICATION ਹੈ.\n\nਕਾਲਪਨਿਕ ਵਿੱਦਿਅਕ ਨਮੂਨਾ · ਦਾਖ਼ਲ ਕਰਨ ਲਈ ਤਿਆਰ: ਨਹੀਂ\nਖਰੜਾ — ਕਾਨੂੰਨੀ ਤਸਦੀਕ ਬਾਕੀ",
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
    version: 'tpl-v0.6-draft-legal-verification-pending',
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
      "FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE\nDraft — Legal Verification Pending · Matter: MATTER-PB-SYN-001 (Fictional Training File)\n\nPART I — ENGLISH SPECIMEN\n\nIN THE COURT OF THE JUDICIAL MAGISTRATE FIRST CLASS, SANGRUR (FICTIONAL TRAINING FORUM)\n(A counterpart of this specimen may be addressed to the Sub-Divisional Judicial Magistrate, Sunam (District Sangrur), where the fictional matter is pending there.)\n\nState of Punjab (Fictional Training File)\nversus\nHarpreet Singh (Synthetic Accused) — Applicant / Accused\nSYN-FIR No. 000/2026, Police Station City Sangrur (Fictional)\nStage fixed for today: prosecution evidence (fictional training stage)\n\nAPPLICATION ON BEHALF OF THE FICTIONAL ACCUSED FOR EXEMPTION FROM PERSONAL APPEARANCE FOR TODAY ONLY\n(Section 355 of the Bharatiya Nagarik Suraksha Sanhita, 2023, corresponding Section 317, Code of Criminal Procedure, 1973. For continuing dispensation with personal attendance where the Magistrate has issued a summons, see Section 228 BNSS, 2023, corresponding Section 205 CrPC, 1973.)\n\nRespectfully showeth:\n1. That the above fictional matter, SYN-FIR No. 000/2026, is fixed today before this Hon'ble Court for recording prosecution evidence, as a fictional training stage.\n2. That the fictional accused is on bail and, as a fictional training fact, has been appearing regularly before this Hon'ble Court on earlier dates.\n3. That today the fictional accused is unable to appear in person because, as a fictional training fact, he has been advised bed rest for acute viral fever by a treating doctor. The supporting medical slip, if available, should be listed in the index; in this training file no separate medical attachment is registered, and the learner should not cite an attachment that does not exist in the synthetic document list.\n4. That the absence of the fictional accused is bona fide and is neither intentional nor deliberate, and the accused has no intention of delaying the trial.\n5. That under Section 355(1) BNSS, 2023, at any stage of an inquiry or trial, if the Judge or Magistrate is satisfied, for reasons to be recorded, that the personal attendance of the accused before the Court is not necessary in the interests of justice, or that the accused persistently disturbs the proceedings, the Judge or Magistrate may, if the accused is represented by an advocate, dispense with his attendance and proceed in his absence. The Explanation to Section 355 BNSS clarifies that personal attendance of the accused includes attendance through audio-video electronic means.\n6. That the fictional accused is represented by counsel, who is present in Court and ready to proceed with today's proceedings, including cross-examination of any prosecution witness present. Counsel undertakes, on instructions, that the accused shall not dispute his identity and shall not claim any prejudice if evidence is recorded in his absence.\n7. That this request is strictly for today's date of hearing only. The accused undertakes to appear in person on the next date of hearing, or whenever directed by this Hon'ble Court.\n8. That counsel has checked the previous fictional zimni order. As a fictional training fact, it does not contain a direction that the accused must appear in person on the next date, nor does it record a last opportunity. If such a direction exists, the application must disclose it and explain why exemption is still sought.\n9. That the stage of the case matters. Personal attendance is ordinarily required at first appearance and furnishing of bail bonds, at framing of charge, at the examination of the accused under Section 351 BNSS, 2023 (corresponding Section 313 CrPC), and at pronouncement of judgment unless excused. The learner should confirm that today's stage is one where exemption may properly be considered.\n10. That counsel's authority is represented by Annexure B (Synthetic Attachment B — Fictional Vakalatnama).\n11. That filing an exemption application is not the same as obtaining exemption. Counsel should inspect the zimni order at the end of the day to confirm whether the application was allowed.\n\nPRAYER\nIt is therefore most respectfully prayed that this Hon'ble Court may be pleased to:\n(a) exempt the personal appearance of the fictional accused for today only under Section 355 BNSS, 2023;\n(b) permit counsel to represent the accused and proceed with today's proceedings; and\n(c) pass any other order deemed fit in this fictional training exercise.\n\nPlace: Sangrur (Fictional)\nDate: (Fictional training date)\nCounsel for the Fictional Accused / Applicant\n\nVERIFICATION AND AFFIDAVIT CHECKLIST\n(i) Short verification that the reason for absence stated in paragraph 3 is true to the fictional accused's knowledge.\n(ii) Medical slip or other proof of the stated reason, where available, described accurately in the index. Do not attach or cite a document that is not part of the synthetic document list.\n(iii) Annexure B (Vakalatnama) on record, showing counsel's authority to give the undertakings in paragraph 6.\n(iv) Whether a separate affidavit is required for a one-day exemption at Sangrur or Sunam: PENDING LOCAL VERIFICATION.\n\nCOMMON FILING / SCRUTINY OBJECTIONS AND COURT-OFFICE DESK NOTES\n1. Reason for absence vague (\"unavoidable circumstances\") without any specific fact. Cure: state the specific fictional reason and its date.\n2. No undertaking that the accused will not dispute identity or claim prejudice. Cure: add the undertaking in paragraph 6.\n3. Previous zimni order directing personal appearance not disclosed. Cure: inspect the zimni and disclose any such direction.\n4. Application not stating that it is for today only, creating confusion with a continuing exemption under Section 228 BNSS. Cure: state the scope clearly.\n5. Vakalatnama (Annexure B) missing from the packet. Cure: attach Annexure B.\n6. Desk note: whether Sangrur or Sunam courts require a court-fee stamp, a separate application number, or presentation through the Reader rather than the filing counter for a one-day exemption is PENDING LOCAL VERIFICATION.\n7. Desk note: after the hearing, confirm from the zimni order whether exemption was allowed; if refused, check whether bail was cancelled or a warrant was ordered.\n\nFICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE\nDraft — Legal Verification Pending\n\n————————————————————————\n\nਭਾਗ II — ਪੰਜਾਬੀ ਨਮੂਨਾ\n\nਕਾਲਪਨਿਕ ਵਿੱਦਿਅਕ ਨਮੂਨਾ · ਦਾਖ਼ਲ ਕਰਨ ਲਈ ਤਿਆਰ: ਨਹੀਂ\nਖਰੜਾ — ਕਾਨੂੰਨੀ ਤਸਦੀਕ ਬਾਕੀ\n\nਨਿਆਂਇਕ ਮੈਜਿਸਟ੍ਰੇਟ ਪਹਿਲੀ ਸ਼੍ਰੇਣੀ, ਸੰਗਰੂਰ ਦੀ ਅਦਾਲਤ ਵਿੱਚ (ਕਾਲਪਨਿਕ ਅਭਿਆਸ ਫੋਰਮ)\n(ਜਿੱਥੇ ਕਾਲਪਨਿਕ ਮਾਮਲਾ ਸੁਨਾਮ ਵਿੱਚ ਲੰਬਿਤ ਹੋਵੇ, ਇਹ ਨਮੂਨਾ ਉਪ-ਮੰਡਲ ਨਿਆਂਇਕ ਮੈਜਿਸਟ੍ਰੇਟ, ਸੁਨਾਮ (ਜ਼ਿਲ੍ਹਾ ਸੰਗਰੂਰ) ਨੂੰ ਸੰਬੋਧਿਤ ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ.)\n\nਪੰਜਾਬ ਰਾਜ (ਕਾਲਪਨਿਕ ਅਭਿਆਸ ਫ਼ਾਈਲ)\nਬਨਾਮ\nਹਰਪ੍ਰੀਤ ਸਿੰਘ (ਸਿੰਥੈਟਿਕ ਦੋਸ਼ੀ) — ਬਿਨੈਕਾਰ / ਦੋਸ਼ੀ\nSYN-FIR ਨੰਬਰ 000/2026, ਥਾਣਾ ਸਿਟੀ ਸੰਗਰੂਰ (ਕਾਲਪਨਿਕ)\nਅੱਜ ਲਈ ਨਿਸ਼ਚਿਤ ਪੜਾਅ: ਮੁਦੱਈ ਧਿਰ ਦਾ ਸਬੂਤ (ਕਾਲਪਨਿਕ ਅਭਿਆਸ ਪੜਾਅ)\n\nਕਾਲਪਨਿਕ ਦੋਸ਼ੀ ਵੱਲੋਂ ਸਿਰਫ਼ ਅੱਜ ਲਈ ਨਿੱਜੀ ਹਾਜ਼ਰੀ ਤੋਂ ਛੋਟ ਦੀ ਅਰਜ਼ੀ\n(ਭਾਰਤੀਆ ਨਾਗਰਿਕ ਸੁਰੱਖਿਆ ਸੰਹਿਤਾ, 2023 ਦੀ ਧਾਰਾ 355; ਪੁਰਾਣੀ ਧਾਰਾ 317, ਫ਼ੌਜਦਾਰੀ ਜ਼ਾਬਤਾ ਸੰਹਿਤਾ, 1973. ਜਿੱਥੇ ਮੈਜਿਸਟ੍ਰੇਟ ਨੇ ਸੰਮਨ ਜਾਰੀ ਕੀਤਾ ਹੋਵੇ, ਨਿੱਜੀ ਹਾਜ਼ਰੀ ਤੋਂ ਲਗਾਤਾਰ ਛੋਟ ਲਈ ਧਾਰਾ 228 BNSS, 2023, ਪੁਰਾਣੀ ਧਾਰਾ 205 CrPC ਵੇਖੋ.)\n\nਸਤਿਕਾਰ ਸਹਿਤ ਬੇਨਤੀ ਹੈ:\n1. ਕਿ ਉਪਰੋਕਤ ਕਾਲਪਨਿਕ ਮਾਮਲਾ SYN-FIR ਨੰਬਰ 000/2026 ਅੱਜ ਇਸ ਮਾਣਯੋਗ ਅਦਾਲਤ ਵਿੱਚ ਮੁਦੱਈ ਧਿਰ ਦਾ ਸਬੂਤ ਦਰਜ ਕਰਨ ਲਈ ਨਿਸ਼ਚਿਤ ਹੈ.\n2. ਕਿ ਕਾਲਪਨਿਕ ਦੋਸ਼ੀ ਜ਼ਮਾਨਤ ਉੱਤੇ ਹੈ ਅਤੇ ਕਾਲਪਨਿਕ ਅਭਿਆਸ ਤੱਥ ਵਜੋਂ ਪਿਛਲੀਆਂ ਮਿਤੀਆਂ ਉੱਤੇ ਇਸ ਮਾਣਯੋਗ ਅਦਾਲਤ ਵਿੱਚ ਨਿਯਮਿਤ ਹਾਜ਼ਰ ਹੁੰਦਾ ਰਿਹਾ ਹੈ.\n3. ਕਿ ਅੱਜ ਕਾਲਪਨਿਕ ਦੋਸ਼ੀ ਨਿੱਜੀ ਤੌਰ ਉੱਤੇ ਹਾਜ਼ਰ ਨਹੀਂ ਹੋ ਸਕਦਾ, ਕਿਉਂਕਿ ਕਾਲਪਨਿਕ ਅਭਿਆਸ ਤੱਥ ਵਜੋਂ ਇਲਾਜ ਕਰਨ ਵਾਲੇ ਡਾਕਟਰ ਨੇ ਉਸਨੂੰ ਤੇਜ਼ ਵਾਇਰਲ ਬੁਖ਼ਾਰ ਕਾਰਨ ਬਿਸਤਰੇ ਉੱਤੇ ਆਰਾਮ ਕਰਨ ਦੀ ਸਲਾਹ ਦਿੱਤੀ ਹੈ. ਇਸ ਅਭਿਆਸ ਫ਼ਾਈਲ ਵਿੱਚ ਕੋਈ ਵੱਖਰੀ ਡਾਕਟਰੀ ਨੱਥੀ ਦਰਜ ਨਹੀਂ ਹੈ, ਇਸ ਲਈ ਸਿਖਿਆਰਥੀ ਨੂੰ ਅਜਿਹੀ ਨੱਥੀ ਦਾ ਹਵਾਲਾ ਨਹੀਂ ਦੇਣਾ ਚਾਹੀਦਾ ਜੋ ਸਿੰਥੈਟਿਕ ਦਸਤਾਵੇਜ਼ ਸੂਚੀ ਵਿੱਚ ਨਹੀਂ ਹੈ.\n4. ਕਿ ਕਾਲਪਨਿਕ ਦੋਸ਼ੀ ਦੀ ਗ਼ੈਰ-ਹਾਜ਼ਰੀ ਨੇਕ-ਨੀਤੀ ਵਾਲੀ ਹੈ, ਜਾਣਬੁੱਝ ਕੇ ਨਹੀਂ ਹੈ, ਅਤੇ ਦੋਸ਼ੀ ਦਾ ਮੁਕੱਦਮੇ ਵਿੱਚ ਦੇਰੀ ਕਰਨ ਦਾ ਕੋਈ ਇਰਾਦਾ ਨਹੀਂ ਹੈ.\n5. ਕਿ ਧਾਰਾ 355(1) BNSS, 2023 ਅਨੁਸਾਰ, ਜਾਂਚ ਜਾਂ ਮੁਕੱਦਮੇ ਦੇ ਕਿਸੇ ਵੀ ਪੜਾਅ ਉੱਤੇ, ਜੇ ਜੱਜ ਜਾਂ ਮੈਜਿਸਟ੍ਰੇਟ ਲਿਖਤੀ ਕਾਰਨਾਂ ਨਾਲ ਸੰਤੁਸ਼ਟ ਹੋਵੇ ਕਿ ਨਿਆਂ ਦੇ ਹਿੱਤ ਵਿੱਚ ਦੋਸ਼ੀ ਦੀ ਨਿੱਜੀ ਹਾਜ਼ਰੀ ਲੋੜੀਂਦੀ ਨਹੀਂ, ਤਾਂ ਜੇ ਦੋਸ਼ੀ ਦੀ ਪੈਰਵੀ ਵਕੀਲ ਕਰ ਰਿਹਾ ਹੋਵੇ, ਉਹ ਦੋਸ਼ੀ ਦੀ ਹਾਜ਼ਰੀ ਤੋਂ ਛੋਟ ਦੇ ਕੇ ਉਸਦੀ ਗ਼ੈਰ-ਹਾਜ਼ਰੀ ਵਿੱਚ ਕਾਰਵਾਈ ਅੱਗੇ ਚਲਾ ਸਕਦਾ ਹੈ. ਧਾਰਾ 355 ਦੀ ਵਿਆਖਿਆ ਅਨੁਸਾਰ ਨਿੱਜੀ ਹਾਜ਼ਰੀ ਵਿੱਚ ਆਡੀਓ-ਵੀਡੀਓ ਇਲੈਕਟ੍ਰਾਨਿਕ ਸਾਧਨਾਂ ਰਾਹੀਂ ਹਾਜ਼ਰੀ ਵੀ ਸ਼ਾਮਲ ਹੈ.\n6. ਕਿ ਕਾਲਪਨਿਕ ਦੋਸ਼ੀ ਦੀ ਪੈਰਵੀ ਵਕੀਲ ਕਰ ਰਿਹਾ ਹੈ, ਜੋ ਅਦਾਲਤ ਵਿੱਚ ਹਾਜ਼ਰ ਹੈ ਅਤੇ ਅੱਜ ਦੀ ਕਾਰਵਾਈ, ਜਿਸ ਵਿੱਚ ਹਾਜ਼ਰ ਕਿਸੇ ਮੁਦੱਈ ਗਵਾਹ ਦੀ ਜਿਰ੍ਹਾ ਵੀ ਸ਼ਾਮਲ ਹੈ, ਅੱਗੇ ਚਲਾਉਣ ਲਈ ਤਿਆਰ ਹੈ. ਵਕੀਲ ਹਦਾਇਤ ਅਨੁਸਾਰ ਵਚਨ ਦਿੰਦਾ ਹੈ ਕਿ ਦੋਸ਼ੀ ਆਪਣੀ ਪਛਾਣ ਉੱਤੇ ਇਤਰਾਜ਼ ਨਹੀਂ ਕਰੇਗਾ ਅਤੇ ਜੇ ਉਸਦੀ ਗ਼ੈਰ-ਹਾਜ਼ਰੀ ਵਿੱਚ ਸਬੂਤ ਦਰਜ ਹੋਵੇ ਤਾਂ ਕੋਈ ਪੱਖਪਾਤ ਦਾ ਦਾਅਵਾ ਨਹੀਂ ਕਰੇਗਾ.\n7. ਕਿ ਇਹ ਬੇਨਤੀ ਸਿਰਫ਼ ਅੱਜ ਦੀ ਪੇਸ਼ੀ ਲਈ ਹੈ. ਦੋਸ਼ੀ ਅਗਲੀ ਪੇਸ਼ੀ ਉੱਤੇ, ਜਾਂ ਜਦੋਂ ਵੀ ਇਹ ਮਾਣਯੋਗ ਅਦਾਲਤ ਨਿਰਦੇਸ਼ ਦੇਵੇ, ਨਿੱਜੀ ਤੌਰ ਉੱਤੇ ਹਾਜ਼ਰ ਹੋਣ ਦਾ ਵਚਨ ਦਿੰਦਾ ਹੈ.\n8. ਕਿ ਵਕੀਲ ਨੇ ਪਿਛਲਾ ਕਾਲਪਨਿਕ ਜ਼ਿਮਨੀ ਹੁਕਮ ਜਾਂਚਿਆ ਹੈ. ਕਾਲਪਨਿਕ ਅਭਿਆਸ ਤੱਥ ਵਜੋਂ, ਉਸ ਵਿੱਚ ਅਗਲੀ ਮਿਤੀ ਉੱਤੇ ਨਿੱਜੀ ਹਾਜ਼ਰੀ ਦਾ ਨਿਰਦੇਸ਼ ਜਾਂ ਆਖ਼ਰੀ ਮੌਕਾ ਦਰਜ ਨਹੀਂ ਹੈ. ਜੇ ਅਜਿਹਾ ਨਿਰਦੇਸ਼ ਹੋਵੇ, ਤਾਂ ਅਰਜ਼ੀ ਵਿੱਚ ਉਸਦਾ ਖੁਲਾਸਾ ਕਰਨਾ ਚਾਹੀਦਾ ਹੈ.\n9. ਕਿ ਮੁਕੱਦਮੇ ਦਾ ਪੜਾਅ ਮਹੱਤਵਪੂਰਨ ਹੈ. ਪਹਿਲੀ ਪੇਸ਼ੀ ਅਤੇ ਜ਼ਮਾਨਤ ਬਾਂਡ ਭਰਨ ਵੇਲੇ, ਦੋਸ਼ ਤੈਅ ਕਰਨ ਵੇਲੇ, ਧਾਰਾ 351 BNSS, 2023 (ਪੁਰਾਣੀ ਧਾਰਾ 313 CrPC) ਅਧੀਨ ਦੋਸ਼ੀ ਦੇ ਬਿਆਨ ਵੇਲੇ, ਅਤੇ ਫ਼ੈਸਲਾ ਸੁਣਾਉਣ ਵੇਲੇ ਆਮ ਤੌਰ ਉੱਤੇ ਨਿੱਜੀ ਹਾਜ਼ਰੀ ਲੋੜੀਂਦੀ ਹੁੰਦੀ ਹੈ.\n10. ਕਿ ਵਕੀਲ ਦਾ ਅਧਿਕਾਰ ਨੱਥੀ B (ਸਿੰਥੈਟਿਕ ਨੱਥੀ B — ਕਾਲਪਨਿਕ ਵਕਾਲਤਨਾਮਾ) ਰਾਹੀਂ ਦਰਸਾਇਆ ਗਿਆ ਹੈ.\n11. ਕਿ ਛੋਟ ਦੀ ਅਰਜ਼ੀ ਦਾਖ਼ਲ ਕਰਨਾ ਅਤੇ ਛੋਟ ਮਿਲਣਾ ਇੱਕੋ ਗੱਲ ਨਹੀਂ. ਵਕੀਲ ਨੂੰ ਦਿਨ ਦੇ ਅੰਤ ਵਿੱਚ ਜ਼ਿਮਨੀ ਹੁਕਮ ਵੇਖ ਕੇ ਪੱਕਾ ਕਰਨਾ ਚਾਹੀਦਾ ਹੈ ਕਿ ਅਰਜ਼ੀ ਮਨਜ਼ੂਰ ਹੋਈ ਹੈ ਜਾਂ ਨਹੀਂ.\n\nਪ੍ਰਾਰਥਨਾ\nਇਸ ਲਈ ਸਤਿਕਾਰ ਸਹਿਤ ਪ੍ਰਾਰਥਨਾ ਹੈ ਕਿ ਇਹ ਮਾਣਯੋਗ ਅਦਾਲਤ ਕਿਰਪਾ ਕਰਕੇ:\n(ੳ) ਧਾਰਾ 355 BNSS, 2023 ਅਧੀਨ ਕਾਲਪਨਿਕ ਦੋਸ਼ੀ ਨੂੰ ਸਿਰਫ਼ ਅੱਜ ਲਈ ਨਿੱਜੀ ਹਾਜ਼ਰੀ ਤੋਂ ਛੋਟ ਦੇਵੇ;\n(ਅ) ਵਕੀਲ ਨੂੰ ਦੋਸ਼ੀ ਦੀ ਪੈਰਵੀ ਕਰਨ ਅਤੇ ਅੱਜ ਦੀ ਕਾਰਵਾਈ ਅੱਗੇ ਚਲਾਉਣ ਦੀ ਇਜਾਜ਼ਤ ਦੇਵੇ; ਅਤੇ\n(ੲ) ਇਸ ਕਾਲਪਨਿਕ ਅਭਿਆਸ ਵਿੱਚ ਕੋਈ ਹੋਰ ਢੁਕਵਾਂ ਹੁਕਮ ਪਾਸ ਕਰੇ.\n\nਸਥਾਨ: ਸੰਗਰੂਰ (ਕਾਲਪਨਿਕ)\nਕਾਲਪਨਿਕ ਦੋਸ਼ੀ / ਬਿਨੈਕਾਰ ਦਾ ਵਕੀਲ\n\nਤਸਦੀਕ ਅਤੇ ਹਲਫ਼ਨਾਮਾ ਜਾਂਚ-ਸੂਚੀ\n(i) ਛੋਟੀ ਤਸਦੀਕ ਕਿ ਪੈਰ੍ਹਾ 3 ਵਿੱਚ ਦੱਸਿਆ ਗ਼ੈਰ-ਹਾਜ਼ਰੀ ਦਾ ਕਾਰਨ ਕਾਲਪਨਿਕ ਦੋਸ਼ੀ ਦੀ ਜਾਣਕਾਰੀ ਅਨੁਸਾਰ ਸਹੀ ਹੈ.\n(ii) ਜਿੱਥੇ ਉਪਲਬਧ ਹੋਵੇ, ਦੱਸੇ ਗਏ ਕਾਰਨ ਦੀ ਡਾਕਟਰੀ ਪਰਚੀ ਜਾਂ ਹੋਰ ਸਬੂਤ, ਇੰਡੈਕਸ ਵਿੱਚ ਸਹੀ ਢੰਗ ਨਾਲ ਦਰਜ.\n(iii) ਨੱਥੀ B (ਵਕਾਲਤਨਾਮਾ) ਰਿਕਾਰਡ ਉੱਤੇ, ਜੋ ਪੈਰ੍ਹਾ 6 ਦੇ ਵਚਨ ਦੇਣ ਦਾ ਵਕੀਲ ਦਾ ਅਧਿਕਾਰ ਦਰਸਾਉਂਦਾ ਹੈ.\n(iv) ਕੀ ਸੰਗਰੂਰ ਜਾਂ ਸੁਨਾਮ ਵਿੱਚ ਇੱਕ ਦਿਨ ਦੀ ਛੋਟ ਲਈ ਵੱਖਰਾ ਹਲਫ਼ਨਾਮਾ ਲੋੜੀਂਦਾ ਹੈ: PENDING LOCAL VERIFICATION (ਸਥਾਨਕ ਤਸਦੀਕ ਬਾਕੀ).\n\nਆਮ ਫ਼ਾਈਲਿੰਗ / ਪੜਤਾਲ ਇਤਰਾਜ਼ ਅਤੇ ਅਦਾਲਤੀ ਦਫ਼ਤਰ ਦੇ ਡੈਸਕ ਨੋਟ\n1. ਗ਼ੈਰ-ਹਾਜ਼ਰੀ ਦਾ ਕਾਰਨ ਅਸਪਸ਼ਟ ਹੋਣਾ, ਬਿਨਾਂ ਕਿਸੇ ਖ਼ਾਸ ਤੱਥ ਦੇ. ਹੱਲ: ਖ਼ਾਸ ਕਾਲਪਨਿਕ ਕਾਰਨ ਅਤੇ ਉਸਦੀ ਮਿਤੀ ਦੱਸੋ.\n2. ਪਛਾਣ ਉੱਤੇ ਇਤਰਾਜ਼ ਨਾ ਕਰਨ ਜਾਂ ਪੱਖਪਾਤ ਦਾ ਦਾਅਵਾ ਨਾ ਕਰਨ ਦਾ ਵਚਨ ਨਾ ਹੋਣਾ. ਹੱਲ: ਪੈਰ੍ਹਾ 6 ਵਾਲਾ ਵਚਨ ਜੋੜੋ.\n3. ਨਿੱਜੀ ਹਾਜ਼ਰੀ ਦਾ ਨਿਰਦੇਸ਼ ਦੇਣ ਵਾਲਾ ਪਿਛਲਾ ਜ਼ਿਮਨੀ ਹੁਕਮ ਨਾ ਦੱਸਣਾ. ਹੱਲ: ਜ਼ਿਮਨੀ ਜਾਂਚੋ ਅਤੇ ਖੁਲਾਸਾ ਕਰੋ.\n4. ਅਰਜ਼ੀ ਵਿੱਚ ਇਹ ਨਾ ਲਿਖਣਾ ਕਿ ਇਹ ਸਿਰਫ਼ ਅੱਜ ਲਈ ਹੈ. ਹੱਲ: ਦਾਇਰਾ ਸਾਫ਼ ਲਿਖੋ.\n5. ਪੈਕਟ ਵਿੱਚ ਵਕਾਲਤਨਾਮਾ (ਨੱਥੀ B) ਨਾ ਹੋਣਾ. ਹੱਲ: ਨੱਥੀ B ਨਾਲ ਲਗਾਓ.\n6. ਡੈਸਕ ਨੋਟ: ਕੀ ਸੰਗਰੂਰ ਜਾਂ ਸੁਨਾਮ ਦੀਆਂ ਅਦਾਲਤਾਂ ਇੱਕ ਦਿਨ ਦੀ ਛੋਟ ਲਈ ਅਦਾਲਤੀ ਫ਼ੀਸ ਟਿਕਟ, ਵੱਖਰਾ ਅਰਜ਼ੀ ਨੰਬਰ, ਜਾਂ ਫ਼ਾਈਲਿੰਗ ਕਾਊਂਟਰ ਦੀ ਥਾਂ ਰੀਡਰ ਰਾਹੀਂ ਪੇਸ਼ਕਾਰੀ ਮੰਗਦੀਆਂ ਹਨ — PENDING LOCAL VERIFICATION.\n7. ਡੈਸਕ ਨੋਟ: ਸੁਣਵਾਈ ਤੋਂ ਬਾਅਦ ਜ਼ਿਮਨੀ ਹੁਕਮ ਤੋਂ ਪੱਕਾ ਕਰੋ ਕਿ ਛੋਟ ਮਨਜ਼ੂਰ ਹੋਈ ਹੈ; ਜੇ ਇਨਕਾਰ ਹੋਇਆ ਹੋਵੇ, ਤਾਂ ਵੇਖੋ ਕਿ ਜ਼ਮਾਨਤ ਰੱਦ ਹੋਈ ਜਾਂ ਵਾਰੰਟ ਜਾਰੀ ਹੋਇਆ.\n\nਕਾਲਪਨਿਕ ਵਿੱਦਿਅਕ ਨਮੂਨਾ · ਦਾਖ਼ਲ ਕਰਨ ਲਈ ਤਿਆਰ: ਨਹੀਂ\nਖਰੜਾ — ਕਾਨੂੰਨੀ ਤਸਦੀਕ ਬਾਕੀ",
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
    version: 'tpl-v0.6-draft-legal-verification-pending',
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
      "FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE\nDraft — Legal Verification Pending · Matter: MATTER-PB-SYN-001 (Fictional Training File)\n\nPART I — ENGLISH SPECIMEN\n\nIN THE COURT OF THE ILLAQA MAGISTRATE (JUDICIAL), SANGRUR (FICTIONAL TRAINING FORUM)\n(Where the bail order was passed by the Court of Session, Sangrur, or by the High Court of Punjab and Haryana at Chandigarh, the bonds are ordinarily furnished before the trial or Illaqa Magistrate, or the Duty Magistrate, as directed in that order.)\n\nState of Punjab (Fictional Training File)\nversus\nHarpreet Singh (Synthetic Accused) — Executant\nSYN-FIR No. 000/2026, Police Station City Sangrur (Fictional)\n\nPERSONAL BOND (MUCHALKA) WITH UNDERTAKING BY THE FICTIONAL ACCUSED\n(Section 485 of the Bharatiya Nagarik Suraksha Sanhita, 2023, corresponding Section 441, Code of Criminal Procedure, 1973; read with Section 484 BNSS, 2023, corresponding Section 440 CrPC, on the amount of bond. Note: Section 484 BNSS corresponds to old Section 440 CrPC, not Section 441 CrPC. The statutory form is in the Second Schedule of the BNSS, 2023; the exact form number is PENDING LOCAL VERIFICATION.)\n\nKNOW ALL PERSONS BY THESE PRESENTS that:\n1. I, Harpreet Singh (Synthetic Accused), the fictional executant in SYN-FIR No. 000/2026, as described in the fictional FIR extract in Annexure A (Synthetic Attachment A), having been ordered by this Hon'ble Court to be released on bail, bind myself to attend the Court at every time and place to which the hearing may be adjourned, and to continue so to attend until otherwise directed by the Court.\n2. That under Section 2(1)(e) BNSS, 2023, \"bond\" means a personal bond or an undertaking for release without surety, whereas under Section 2(1)(d) \"bail bond\" means an undertaking for release with surety. This specimen is a personal bond. If the bail order instead requires a bail bond with surety, the surety's undertaking and papers must be added.\n3. That under Section 485(1) BNSS, 2023, before any person is released on bail or released on his own bond, a bond for such sum of money as the police officer or Court, as the case may be, thinks sufficient shall be executed by such person, and, when he is released on a bail bond, by one or more sufficient sureties, conditioned that such person shall attend at the time and place mentioned in the bond.\n4. That under Section 484(1) BNSS, 2023, the amount of every bond executed under Chapter XXXV shall be fixed with due regard to the circumstances of the case and shall not be excessive. Under Section 484(2), the High Court or the Court of Session may direct that the bond required by a police officer or Magistrate be reduced.\n5. That I undertake:\n   (a) to appear before this Hon'ble Court on every date fixed in the fictional matter until the conclusion of the trial, or until I am otherwise discharged;\n   (b) not to leave India without the prior permission of the Court;\n   (c) not to tamper with evidence or contact, threaten or influence any witness;\n   (d) to inform the Court of any change in my residential address; and\n   (e) to comply with every other condition imposed in the fictional bail order.\n6. That in case I make default in any of the above conditions, I bind myself to forfeit to the Government the sum fixed in the fictional bail order. The learner must copy the exact sum and conditions from the signed bail order and must not invent a figure.\n7. That where the Court or officer permits, Section 490 BNSS, 2023 (corresponding Section 445 CrPC) allows deposit of a sum of money or Government promissory notes in lieu of executing a bond or bail bond, except for a bond for good behaviour.\n8. That if I fail to appear and the bond is proved to be forfeited, the Court may proceed under Section 491 BNSS, 2023 (corresponding Section 446 CrPC) to call upon me to pay the penalty or to show cause why it should not be paid.\n9. That upon acceptance of the bond, the Court issues the release order (Robkar) under Section 487 BNSS, 2023 (corresponding Section 442 CrPC). A bail order alone does not release the accused; release follows acceptance of the bond and transmission of the Robkar to the jail.\n\nSigned by me, the fictional executant, at Sangrur (Fictional), on the fictional training date.\n\nFictional Executant (Accused)\nIdentified by: (fictional identifier, if required)\nAccepted by: Presiding Officer (to be recorded by the Court)\n\nVERIFICATION AND AFFIDAVIT CHECKLIST\n(i) Compare the bond with the signed bail order: bond amount, personal bond or bail bond with surety, number of sureties, and special conditions such as surrender of passport.\n(ii) Signature or thumb impression of the executant on the bond, and attestation as required by the Court.\n(iii) Identity proof of the executant, where required — PENDING LOCAL VERIFICATION.\n(iv) Copy of the bail order attached to the bond papers, where the local practice requires it — PENDING LOCAL VERIFICATION.\n(v) Annexure A (fictional FIR extract) used to confirm FIR number, police station and sections written on the bond.\n\nCOMMON FILING / SCRUTINY OBJECTIONS AND COURT-OFFICE DESK NOTES\n1. Bond amount or number of sureties on the bond does not match the bail order. Cure: copy the figures and conditions from the signed order.\n2. Personal bond tendered where the order requires a bail bond with surety, or vice versa. Cure: identify the instrument ordered, using Section 2(1)(d) and 2(1)(e) BNSS.\n3. FIR number, police station or sections written incorrectly. Cure: check against Annexure A and the order.\n4. Executant's signature missing or name spelt differently from the record. Cure: correct and re-execute.\n5. Special condition of the order, such as passport surrender, not complied with. Cure: comply or seek modification from the Court that passed the order.\n6. Desk note: if the accused is in judicial custody, how a personal bond is attested through the Jail Superintendent or produced before the Duty Magistrate at Sangrur is PENDING LOCAL VERIFICATION.\n7. Desk note: after acceptance, confirm that the Robkar has been issued and sent to the jail; handing papers to the Ahlmad is not acceptance until the Presiding Officer accepts them.\n\nFICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE\nDraft — Legal Verification Pending\n\n————————————————————————\n\nਭਾਗ II — ਪੰਜਾਬੀ ਨਮੂਨਾ\n\nਕਾਲਪਨਿਕ ਵਿੱਦਿਅਕ ਨਮੂਨਾ · ਦਾਖ਼ਲ ਕਰਨ ਲਈ ਤਿਆਰ: ਨਹੀਂ\nਖਰੜਾ — ਕਾਨੂੰਨੀ ਤਸਦੀਕ ਬਾਕੀ\n\nਇਲਾਕਾ ਮੈਜਿਸਟ੍ਰੇਟ (ਜੁਡੀਸ਼ੀਅਲ), ਸੰਗਰੂਰ ਦੀ ਅਦਾਲਤ ਵਿੱਚ (ਕਾਲਪਨਿਕ ਅਭਿਆਸ ਫੋਰਮ)\n(ਜਿੱਥੇ ਜ਼ਮਾਨਤ ਦਾ ਹੁਕਮ ਸੈਸ਼ਨ ਅਦਾਲਤ, ਸੰਗਰੂਰ ਜਾਂ ਪੰਜਾਬ ਅਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ, ਚੰਡੀਗੜ੍ਹ ਨੇ ਪਾਸ ਕੀਤਾ ਹੋਵੇ, ਉੱਥੇ ਬਾਂਡ ਆਮ ਤੌਰ ਉੱਤੇ ਉਸ ਹੁਕਮ ਦੇ ਨਿਰਦੇਸ਼ ਅਨੁਸਾਰ ਮੁਕੱਦਮਾ ਜਾਂ ਇਲਾਕਾ ਮੈਜਿਸਟ੍ਰੇਟ, ਜਾਂ ਡਿਊਟੀ ਮੈਜਿਸਟ੍ਰੇਟ ਅੱਗੇ ਭਰੇ ਜਾਂਦੇ ਹਨ.)\n\nਪੰਜਾਬ ਰਾਜ (ਕਾਲਪਨਿਕ ਅਭਿਆਸ ਫ਼ਾਈਲ)\nਬਨਾਮ\nਹਰਪ੍ਰੀਤ ਸਿੰਘ (ਸਿੰਥੈਟਿਕ ਦੋਸ਼ੀ) — ਮੁਚਲਕਾ ਭਰਨ ਵਾਲਾ\n\nਕਾਲਪਨਿਕ ਦੋਸ਼ੀ ਵੱਲੋਂ ਵਚਨ ਸਮੇਤ ਨਿੱਜੀ ਬਾਂਡ (ਮੁਚਲਕਾ)\n(ਭਾਰਤੀਆ ਨਾਗਰਿਕ ਸੁਰੱਖਿਆ ਸੰਹਿਤਾ, 2023 ਦੀ ਧਾਰਾ 485; ਪੁਰਾਣੀ ਧਾਰਾ 441, ਫ਼ੌਜਦਾਰੀ ਜ਼ਾਬਤਾ ਸੰਹਿਤਾ, 1973; ਬਾਂਡ ਦੀ ਰਕਮ ਬਾਰੇ ਧਾਰਾ 484 BNSS, 2023, ਪੁਰਾਣੀ ਧਾਰਾ 440 CrPC ਨਾਲ ਪੜ੍ਹੀ ਜਾਵੇ. ਨੋਟ: ਧਾਰਾ 484 BNSS ਪੁਰਾਣੀ ਧਾਰਾ 440 CrPC ਨਾਲ ਸੰਬੰਧਿਤ ਹੈ, ਧਾਰਾ 441 CrPC ਨਾਲ ਨਹੀਂ. ਕਾਨੂੰਨੀ ਫਾਰਮ BNSS, 2023 ਦੀ ਦੂਜੀ ਅਨੁਸੂਚੀ ਵਿੱਚ ਹੈ; ਸਹੀ ਫਾਰਮ ਨੰਬਰ PENDING LOCAL VERIFICATION ਹੈ.)\n\nਸਭ ਨੂੰ ਇਸ ਲਿਖਤ ਰਾਹੀਂ ਪਤਾ ਹੋਵੇ ਕਿ:\n1. ਮੈਂ, ਹਰਪ੍ਰੀਤ ਸਿੰਘ (ਸਿੰਥੈਟਿਕ ਦੋਸ਼ੀ), SYN-FIR ਨੰਬਰ 000/2026 ਵਿੱਚ ਕਾਲਪਨਿਕ ਮੁਚਲਕਾ ਭਰਨ ਵਾਲਾ, ਜਿਵੇਂ ਨੱਥੀ A (ਸਿੰਥੈਟਿਕ ਨੱਥੀ A) ਵਿੱਚ ਦੱਸਿਆ ਗਿਆ ਹੈ, ਇਸ ਮਾਣਯੋਗ ਅਦਾਲਤ ਵੱਲੋਂ ਜ਼ਮਾਨਤ ਉੱਤੇ ਰਿਹਾਅ ਕਰਨ ਦਾ ਹੁਕਮ ਹੋਣ ਉੱਤੇ, ਆਪਣੇ ਆਪ ਨੂੰ ਹਰ ਉਸ ਸਮੇਂ ਅਤੇ ਸਥਾਨ ਉੱਤੇ ਅਦਾਲਤ ਵਿੱਚ ਹਾਜ਼ਰ ਹੋਣ ਲਈ ਬੰਨ੍ਹਦਾ ਹਾਂ ਜਿੱਥੇ ਸੁਣਵਾਈ ਮੁਲਤਵੀ ਕੀਤੀ ਜਾਵੇ, ਅਤੇ ਅਦਾਲਤ ਦੇ ਹੋਰ ਨਿਰਦੇਸ਼ ਤੱਕ ਇਸੇ ਤਰ੍ਹਾਂ ਹਾਜ਼ਰ ਹੁੰਦਾ ਰਹਾਂਗਾ.\n2. ਕਿ ਧਾਰਾ 2(1)(e) BNSS, 2023 ਅਨੁਸਾਰ \"ਬਾਂਡ\" ਦਾ ਅਰਥ ਬਿਨਾਂ ਜ਼ਮਾਨਤੀ ਦੇ ਰਿਹਾਈ ਲਈ ਨਿੱਜੀ ਬਾਂਡ ਜਾਂ ਵਚਨ ਹੈ, ਜਦਕਿ ਧਾਰਾ 2(1)(d) ਅਨੁਸਾਰ \"ਜ਼ਮਾਨਤ ਬਾਂਡ\" ਦਾ ਅਰਥ ਜ਼ਮਾਨਤੀ ਸਮੇਤ ਰਿਹਾਈ ਦਾ ਵਚਨ ਹੈ. ਇਹ ਨਮੂਨਾ ਨਿੱਜੀ ਬਾਂਡ ਹੈ.\n3. ਕਿ ਧਾਰਾ 485(1) BNSS, 2023 ਅਨੁਸਾਰ, ਕਿਸੇ ਵਿਅਕਤੀ ਨੂੰ ਜ਼ਮਾਨਤ ਉੱਤੇ ਜਾਂ ਉਸਦੇ ਆਪਣੇ ਬਾਂਡ ਉੱਤੇ ਰਿਹਾਅ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ, ਉਸ ਵਿਅਕਤੀ ਵੱਲੋਂ, ਅਤੇ ਜਦੋਂ ਉਹ ਜ਼ਮਾਨਤ ਬਾਂਡ ਉੱਤੇ ਰਿਹਾਅ ਹੋਵੇ ਤਾਂ ਇੱਕ ਜਾਂ ਵੱਧ ਕਾਫ਼ੀ ਜ਼ਮਾਨਤੀਆਂ ਵੱਲੋਂ, ਅਜਿਹੀ ਰਕਮ ਦਾ ਬਾਂਡ ਭਰਿਆ ਜਾਵੇਗਾ ਜੋ ਅਦਾਲਤ ਕਾਫ਼ੀ ਸਮਝੇ, ਇਸ ਸ਼ਰਤ ਨਾਲ ਕਿ ਉਹ ਵਿਅਕਤੀ ਬਾਂਡ ਵਿੱਚ ਦੱਸੇ ਸਮੇਂ ਅਤੇ ਸਥਾਨ ਉੱਤੇ ਹਾਜ਼ਰ ਹੋਵੇਗਾ.\n4. ਕਿ ਧਾਰਾ 484(1) BNSS, 2023 ਅਨੁਸਾਰ, ਹਰ ਬਾਂਡ ਦੀ ਰਕਮ ਮਾਮਲੇ ਦੇ ਹਾਲਾਤ ਨੂੰ ਧਿਆਨ ਵਿੱਚ ਰੱਖ ਕੇ ਤੈਅ ਕੀਤੀ ਜਾਵੇਗੀ ਅਤੇ ਬਹੁਤ ਜ਼ਿਆਦਾ ਨਹੀਂ ਹੋਵੇਗੀ. ਧਾਰਾ 484(2) ਅਨੁਸਾਰ ਹਾਈ ਕੋਰਟ ਜਾਂ ਸੈਸ਼ਨ ਅਦਾਲਤ ਪੁਲਿਸ ਅਫ਼ਸਰ ਜਾਂ ਮੈਜਿਸਟ੍ਰੇਟ ਵੱਲੋਂ ਮੰਗੇ ਬਾਂਡ ਨੂੰ ਘਟਾਉਣ ਦਾ ਨਿਰਦੇਸ਼ ਦੇ ਸਕਦੀ ਹੈ.\n5. ਕਿ ਮੈਂ ਵਚਨ ਦਿੰਦਾ ਹਾਂ:\n   (ੳ) ਮੁਕੱਦਮੇ ਦੇ ਅੰਤ ਤੱਕ ਕਾਲਪਨਿਕ ਮਾਮਲੇ ਵਿੱਚ ਹਰ ਨਿਸ਼ਚਿਤ ਮਿਤੀ ਉੱਤੇ ਇਸ ਮਾਣਯੋਗ ਅਦਾਲਤ ਵਿੱਚ ਹਾਜ਼ਰ ਹੋਵਾਂਗਾ;\n   (ਅ) ਅਦਾਲਤ ਦੀ ਪਹਿਲਾਂ ਤੋਂ ਇਜਾਜ਼ਤ ਤੋਂ ਬਿਨਾਂ ਭਾਰਤ ਨਹੀਂ ਛੱਡਾਂਗਾ;\n   (ੲ) ਸਬੂਤ ਨਾਲ ਛੇੜਛਾੜ ਨਹੀਂ ਕਰਾਂਗਾ ਅਤੇ ਕਿਸੇ ਗਵਾਹ ਨਾਲ ਸੰਪਰਕ, ਧਮਕੀ ਜਾਂ ਪ੍ਰਭਾਵਿਤ ਨਹੀਂ ਕਰਾਂਗਾ;\n   (ਸ) ਆਪਣੇ ਰਿਹਾਇਸ਼ੀ ਪਤੇ ਵਿੱਚ ਕਿਸੇ ਤਬਦੀਲੀ ਬਾਰੇ ਅਦਾਲਤ ਨੂੰ ਦੱਸਾਂਗਾ; ਅਤੇ\n   (ਹ) ਕਾਲਪਨਿਕ ਜ਼ਮਾਨਤ ਹੁਕਮ ਵਿੱਚ ਲਗਾਈ ਹਰ ਹੋਰ ਸ਼ਰਤ ਦੀ ਪਾਲਣਾ ਕਰਾਂਗਾ.\n6. ਕਿ ਜੇ ਮੈਂ ਉਪਰੋਕਤ ਕਿਸੇ ਸ਼ਰਤ ਦੀ ਪਾਲਣਾ ਵਿੱਚ ਕੁਤਾਹੀ ਕਰਾਂ, ਤਾਂ ਮੈਂ ਕਾਲਪਨਿਕ ਜ਼ਮਾਨਤ ਹੁਕਮ ਵਿੱਚ ਤੈਅ ਰਕਮ ਸਰਕਾਰ ਨੂੰ ਜ਼ਬਤ ਹੋਣ ਲਈ ਆਪਣੇ ਆਪ ਨੂੰ ਬੰਨ੍ਹਦਾ ਹਾਂ. ਸਿਖਿਆਰਥੀ ਨੂੰ ਦਸਤਖ਼ਤਸ਼ੁਦਾ ਜ਼ਮਾਨਤ ਹੁਕਮ ਤੋਂ ਸਹੀ ਰਕਮ ਅਤੇ ਸ਼ਰਤਾਂ ਲਿਖਣੀਆਂ ਚਾਹੀਦੀਆਂ ਹਨ.\n7. ਕਿ ਜਿੱਥੇ ਅਦਾਲਤ ਜਾਂ ਅਫ਼ਸਰ ਇਜਾਜ਼ਤ ਦੇਵੇ, ਧਾਰਾ 490 BNSS, 2023 (ਪੁਰਾਣੀ ਧਾਰਾ 445 CrPC) ਬਾਂਡ ਜਾਂ ਜ਼ਮਾਨਤ ਬਾਂਡ ਭਰਨ ਦੀ ਥਾਂ ਰਕਮ ਜਾਂ ਸਰਕਾਰੀ ਪ੍ਰੋਨੋਟ ਜਮ੍ਹਾਂ ਕਰਨ ਦੀ ਇਜਾਜ਼ਤ ਦਿੰਦੀ ਹੈ, ਸਿਵਾਏ ਨੇਕ-ਚਲਨੀ ਦੇ ਬਾਂਡ ਦੇ.\n8. ਕਿ ਜੇ ਮੈਂ ਹਾਜ਼ਰ ਨਾ ਹੋਵਾਂ ਅਤੇ ਬਾਂਡ ਜ਼ਬਤ ਹੋਣਾ ਸਾਬਤ ਹੋ ਜਾਵੇ, ਤਾਂ ਅਦਾਲਤ ਧਾਰਾ 491 BNSS, 2023 (ਪੁਰਾਣੀ ਧਾਰਾ 446 CrPC) ਅਧੀਨ ਕਾਰਵਾਈ ਕਰ ਸਕਦੀ ਹੈ.\n9. ਕਿ ਬਾਂਡ ਪ੍ਰਵਾਨ ਹੋਣ ਉੱਤੇ ਅਦਾਲਤ ਧਾਰਾ 487 BNSS, 2023 (ਪੁਰਾਣੀ ਧਾਰਾ 442 CrPC) ਅਧੀਨ ਰਿਹਾਈ ਹੁਕਮ (ਰੋਬਕਾਰ) ਜਾਰੀ ਕਰਦੀ ਹੈ. ਸਿਰਫ਼ ਜ਼ਮਾਨਤ ਦਾ ਹੁਕਮ ਦੋਸ਼ੀ ਨੂੰ ਰਿਹਾਅ ਨਹੀਂ ਕਰਦਾ; ਰਿਹਾਈ ਬਾਂਡ ਪ੍ਰਵਾਨ ਹੋਣ ਅਤੇ ਰੋਬਕਾਰ ਜੇਲ੍ਹ ਭੇਜੇ ਜਾਣ ਤੋਂ ਬਾਅਦ ਹੁੰਦੀ ਹੈ.\n\nਸੰਗਰੂਰ (ਕਾਲਪਨਿਕ) ਵਿਖੇ, ਕਾਲਪਨਿਕ ਅਭਿਆਸ ਮਿਤੀ ਨੂੰ, ਮੇਰੇ, ਕਾਲਪਨਿਕ ਮੁਚਲਕਾ ਭਰਨ ਵਾਲੇ ਵੱਲੋਂ ਦਸਤਖ਼ਤ ਕੀਤੇ ਗਏ.\n\nਕਾਲਪਨਿਕ ਮੁਚਲਕਾ ਭਰਨ ਵਾਲਾ (ਦੋਸ਼ੀ)\nਪਛਾਣ ਕਰਨ ਵਾਲਾ: (ਜੇ ਲੋੜ ਹੋਵੇ, ਕਾਲਪਨਿਕ ਪਛਾਣਕਰਤਾ)\nਪ੍ਰਵਾਨ ਕੀਤਾ: ਪੀਠਾਸੀਨ ਅਫ਼ਸਰ (ਅਦਾਲਤ ਵੱਲੋਂ ਦਰਜ ਕੀਤਾ ਜਾਵੇਗਾ)\n\nਤਸਦੀਕ ਅਤੇ ਹਲਫ਼ਨਾਮਾ ਜਾਂਚ-ਸੂਚੀ\n(i) ਬਾਂਡ ਨੂੰ ਦਸਤਖ਼ਤਸ਼ੁਦਾ ਜ਼ਮਾਨਤ ਹੁਕਮ ਨਾਲ ਮਿਲਾਓ: ਬਾਂਡ ਦੀ ਰਕਮ, ਨਿੱਜੀ ਬਾਂਡ ਜਾਂ ਜ਼ਮਾਨਤੀ ਸਮੇਤ ਜ਼ਮਾਨਤ ਬਾਂਡ, ਜ਼ਮਾਨਤੀਆਂ ਦੀ ਗਿਣਤੀ, ਅਤੇ ਖ਼ਾਸ ਸ਼ਰਤਾਂ ਜਿਵੇਂ ਪਾਸਪੋਰਟ ਜਮ੍ਹਾਂ ਕਰਨਾ.\n(ii) ਬਾਂਡ ਉੱਤੇ ਭਰਨ ਵਾਲੇ ਦੇ ਦਸਤਖ਼ਤ ਜਾਂ ਅੰਗੂਠੇ ਦਾ ਨਿਸ਼ਾਨ, ਅਤੇ ਅਦਾਲਤ ਵੱਲੋਂ ਲੋੜੀਂਦੀ ਤਸਦੀਕ.\n(iii) ਜਿੱਥੇ ਲੋੜ ਹੋਵੇ, ਭਰਨ ਵਾਲੇ ਦਾ ਪਛਾਣ ਪੱਤਰ — PENDING LOCAL VERIFICATION.\n(iv) ਜਿੱਥੇ ਸਥਾਨਕ ਰਿਵਾਜ ਮੰਗ ਕਰੇ, ਬਾਂਡ ਕਾਗਜ਼ਾਂ ਨਾਲ ਜ਼ਮਾਨਤ ਹੁਕਮ ਦੀ ਨਕਲ — PENDING LOCAL VERIFICATION.\n(v) ਬਾਂਡ ਉੱਤੇ ਲਿਖੇ FIR ਨੰਬਰ, ਥਾਣੇ ਅਤੇ ਧਾਰਾਵਾਂ ਦੀ ਪੁਸ਼ਟੀ ਲਈ ਨੱਥੀ A.\n\nਆਮ ਫ਼ਾਈਲਿੰਗ / ਪੜਤਾਲ ਇਤਰਾਜ਼ ਅਤੇ ਅਦਾਲਤੀ ਦਫ਼ਤਰ ਦੇ ਡੈਸਕ ਨੋਟ\n1. ਬਾਂਡ ਉੱਤੇ ਰਕਮ ਜਾਂ ਜ਼ਮਾਨਤੀਆਂ ਦੀ ਗਿਣਤੀ ਜ਼ਮਾਨਤ ਹੁਕਮ ਨਾਲ ਨਾ ਮਿਲਣਾ. ਹੱਲ: ਦਸਤਖ਼ਤਸ਼ੁਦਾ ਹੁਕਮ ਤੋਂ ਅੰਕੜੇ ਅਤੇ ਸ਼ਰਤਾਂ ਲਿਖੋ.\n2. ਜਿੱਥੇ ਹੁਕਮ ਜ਼ਮਾਨਤੀ ਸਮੇਤ ਜ਼ਮਾਨਤ ਬਾਂਡ ਮੰਗਦਾ ਹੋਵੇ, ਉੱਥੇ ਨਿੱਜੀ ਬਾਂਡ ਪੇਸ਼ ਕਰਨਾ, ਜਾਂ ਇਸਦੇ ਉਲਟ. ਹੱਲ: ਧਾਰਾ 2(1)(d) ਅਤੇ 2(1)(e) BNSS ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਹੁਕਮ ਵਾਲਾ ਦਸਤਾਵੇਜ਼ ਪਛਾਣੋ.\n3. FIR ਨੰਬਰ, ਥਾਣਾ ਜਾਂ ਧਾਰਾਵਾਂ ਗ਼ਲਤ ਲਿਖੀਆਂ ਹੋਣਾ. ਹੱਲ: ਨੱਥੀ A ਅਤੇ ਹੁਕਮ ਨਾਲ ਮਿਲਾਓ.\n4. ਭਰਨ ਵਾਲੇ ਦੇ ਦਸਤਖ਼ਤ ਨਾ ਹੋਣਾ ਜਾਂ ਨਾਮ ਦੀ ਸਪੈਲਿੰਗ ਰਿਕਾਰਡ ਤੋਂ ਵੱਖਰੀ ਹੋਣਾ. ਹੱਲ: ਠੀਕ ਕਰਕੇ ਮੁੜ ਭਰੋ.\n5. ਹੁਕਮ ਦੀ ਖ਼ਾਸ ਸ਼ਰਤ, ਜਿਵੇਂ ਪਾਸਪੋਰਟ ਜਮ੍ਹਾਂ ਕਰਨਾ, ਪੂਰੀ ਨਾ ਹੋਣਾ. ਹੱਲ: ਪਾਲਣਾ ਕਰੋ ਜਾਂ ਹੁਕਮ ਪਾਸ ਕਰਨ ਵਾਲੀ ਅਦਾਲਤ ਤੋਂ ਸੋਧ ਮੰਗੋ.\n6. ਡੈਸਕ ਨੋਟ: ਜੇ ਦੋਸ਼ੀ ਨਿਆਂਇਕ ਹਿਰਾਸਤ ਵਿੱਚ ਹੋਵੇ, ਤਾਂ ਸੰਗਰੂਰ ਵਿੱਚ ਨਿੱਜੀ ਬਾਂਡ ਜੇਲ੍ਹ ਸੁਪਰਡੈਂਟ ਰਾਹੀਂ ਕਿਵੇਂ ਤਸਦੀਕ ਹੁੰਦਾ ਹੈ ਜਾਂ ਡਿਊਟੀ ਮੈਜਿਸਟ੍ਰੇਟ ਅੱਗੇ ਕਿਵੇਂ ਪੇਸ਼ ਹੁੰਦਾ ਹੈ — PENDING LOCAL VERIFICATION.\n7. ਡੈਸਕ ਨੋਟ: ਪ੍ਰਵਾਨਗੀ ਤੋਂ ਬਾਅਦ ਪੱਕਾ ਕਰੋ ਕਿ ਰੋਬਕਾਰ ਜਾਰੀ ਹੋ ਕੇ ਜੇਲ੍ਹ ਭੇਜਿਆ ਗਿਆ ਹੈ; ਅਹਿਲਮਦ ਨੂੰ ਕਾਗਜ਼ ਦੇਣਾ ਪ੍ਰਵਾਨਗੀ ਨਹੀਂ ਹੈ ਜਦੋਂ ਤੱਕ ਪੀਠਾਸੀਨ ਅਫ਼ਸਰ ਉਨ੍ਹਾਂ ਨੂੰ ਪ੍ਰਵਾਨ ਨਾ ਕਰੇ.\n\nਕਾਲਪਨਿਕ ਵਿੱਦਿਅਕ ਨਮੂਨਾ · ਦਾਖ਼ਲ ਕਰਨ ਲਈ ਤਿਆਰ: ਨਹੀਂ\nਖਰੜਾ — ਕਾਨੂੰਨੀ ਤਸਦੀਕ ਬਾਕੀ",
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
    version: 'tpl-v0.6-draft-legal-verification-pending',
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
      "FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE\nDraft — Legal Verification Pending · Matter: MATTER-PB-SYN-001 (Fictional Training File)\n\nPART I — ENGLISH SPECIMEN\n\nIN THE COURT OF THE ILLAQA MAGISTRATE (JUDICIAL), SANGRUR (FICTIONAL TRAINING FORUM)\n\nState of Punjab (Fictional Training File)\nversus\nHarpreet Singh (Synthetic Accused)\nSYN-FIR No. 000/2026, Police Station City Sangrur (Fictional)\n\nAFFIDAVIT OF THE FICTIONAL SURETY, WITH SURETY BOND AND DECLARATION, AND VERIFICATION SHEET OF SOLVENCY PAPERS\n(Sections 485 and 486 of the Bharatiya Nagarik Suraksha Sanhita, 2023, corresponding Sections 441 and 441A, Code of Criminal Procedure, 1973; read with Section 484 BNSS, 2023, corresponding Section 440 CrPC, on the amount of bond, and Section 488 BNSS, 2023, corresponding Section 443 CrPC, on insufficient sureties.)\n\nI, Gurmeet Kaur (Synthetic Surety), daughter of (fictional parentage), resident of Village Lehra (Fictional), District Sangrur, do hereby solemnly affirm and state as under:\n1. That I am the fictional deponent and I am competent to swear this affidavit. All particulars in this specimen are training facts only.\n2. That the fictional accused, Harpreet Singh, has been ordered to be released on bail in SYN-FIR No. 000/2026 on furnishing a bail bond with surety, and I voluntarily offer myself as surety for him.\n3. That under Section 485(1) BNSS, 2023, when a person is released on a bail bond, the bond shall be executed by him and by one or more sufficient sureties, conditioned that he shall attend at the time and place mentioned in the bond. I undertake that the fictional accused shall so attend, and that if he defaults, I shall be liable to forfeit the sum fixed in the bail order.\n4. That under Section 485(4) BNSS, 2023, for the purpose of determining whether the sureties are fit or sufficient, the Court may accept affidavits in proof of the facts contained therein relating to the sufficiency or fitness of the sureties, or, if it considers necessary, may either hold an inquiry itself or cause an inquiry to be made by a Magistrate subordinate to the Court. This affidavit is tendered under that provision.\n5. That I am solvent and sufficient for the bond amount fixed in the fictional bail order. In proof, I rely on Annexure C (Synthetic Attachment C — Fictional RC / Surety Valuation Fixture). The statute does not require any single kind of property; a certified Jamabandi or Fard, a vehicle RC, a bank FDR or salary proof may be offered as sufficiency evidence, subject to the terms of the bail order.\n6. DECLARATION UNDER SECTION 486 BNSS, 2023: I declare that the number of persons to whom I have stood surety, including the fictional accused, is (number to be filled from the surety's own statement), and the particulars of any such suretyship are (particulars). I am not a professional surety.\n7. That the solvency papers in Annexure C relate to property standing in my name, and, as a fictional training fact, are not subject to any earlier bail lien. The learner must check the actual papers for mortgage, lien or earlier suretyship endorsements.\n8. That I have been identified before the Court by (fictional identifier, such as a Lambardar or Municipal Councillor), whose identity document is produced. Whether an identifier is required at the Sangrur or Sunam Ahlmad desk is PENDING LOCAL VERIFICATION.\n9. That under Section 488 BNSS, 2023, if, through mistake, fraud or otherwise, insufficient sureties have been accepted, the Court may issue a warrant of arrest directing that the person released on bail be brought before it, and may order him to find sufficient sureties. I therefore state that the particulars given above are true.\n10. That upon acceptance of the surety bond, the Court issues the release order (Robkar) under Section 487 BNSS, 2023 (corresponding Section 442 CrPC) to the jail.\n\nPRAYER\nIt is therefore most respectfully prayed that this Hon'ble Court may be pleased to:\n(a) accept this fictional surety affidavit, declaration and surety bond, backed by the valuation fixture in Annexure C;\n(b) accept the fictional deponent as surety for the fictional accused; and\n(c) issue the release order (Robkar) for the fictional accused.\n\nPlace: Sangrur (Fictional)\nDate: (Fictional training date)\nFictional Deponent (Surety)\n\nVERIFICATION\nI, the fictional deponent above named, do hereby verify that the contents of paragraphs 1 to 10 are true to my knowledge in this fictional training exercise, and that nothing material has been concealed.\n\nDeponent\n\nVERIFICATION AND AFFIDAVIT CHECKLIST\n(i) Surety affidavit under Section 485(4) BNSS: full name, parentage, age, permanent and current address, occupation, relationship with the accused, and solvency facts.\n(ii) Declaration under Section 486 BNSS: number of persons for whom the surety has stood surety, with particulars. Omitting it is a statutory defect.\n(iii) Surety bond signed by the surety, with the bond amount matching the bail order.\n(iv) Solvency proof in Annexure C: check ownership, encumbrance and earlier lien endorsements.\n(v) Identity proof of the surety and, where required, of the identifier.\n(vi) Attestation of the affidavit before the Oath Commissioner or other authorised officer — local practice: PENDING LOCAL VERIFICATION.\n\nCOMMON FILING / SCRUTINY OBJECTIONS AND COURT-OFFICE DESK NOTES\n1. Section 486 BNSS declaration missing. Cure: prepare and attach the declaration.\n2. Solvency papers in a name that does not match the surety's identity proof, or showing a mortgage or earlier bail lien. Cure: obtain correct papers or offer another sufficient surety; never alter a record.\n3. Surety's photograph or identity proof missing or unclear. Cure: attach clear identity proof.\n4. Bond amount differing from the bail order. Cure: copy the amount from the signed order.\n5. Demand for a particular asset type not required by the order or the statute. Desk note: record the objection respectfully and seek a judicial decision; whether Sangrur or Sunam courts require a revenue valuation or lien endorsement on a Fard is PENDING LOCAL VERIFICATION.\n6. Desk note: handing surety papers to the Ahlmad or Reader is not acceptance; the Presiding Officer must accept them before the Robkar is issued.\n\nFICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE\nDraft — Legal Verification Pending\n\n————————————————————————\n\nਭਾਗ II — ਪੰਜਾਬੀ ਨਮੂਨਾ\n\nਕਾਲਪਨਿਕ ਵਿੱਦਿਅਕ ਨਮੂਨਾ · ਦਾਖ਼ਲ ਕਰਨ ਲਈ ਤਿਆਰ: ਨਹੀਂ\nਖਰੜਾ — ਕਾਨੂੰਨੀ ਤਸਦੀਕ ਬਾਕੀ\n\nਇਲਾਕਾ ਮੈਜਿਸਟ੍ਰੇਟ (ਜੁਡੀਸ਼ੀਅਲ), ਸੰਗਰੂਰ ਦੀ ਅਦਾਲਤ ਵਿੱਚ (ਕਾਲਪਨਿਕ ਅਭਿਆਸ ਫੋਰਮ)\n\nਪੰਜਾਬ ਰਾਜ (ਕਾਲਪਨਿਕ ਅਭਿਆਸ ਫ਼ਾਈਲ)\nਬਨਾਮ\nਹਰਪ੍ਰੀਤ ਸਿੰਘ (ਸਿੰਥੈਟਿਕ ਦੋਸ਼ੀ)\nSYN-FIR ਨੰਬਰ 000/2026, ਥਾਣਾ ਸਿਟੀ ਸੰਗਰੂਰ (ਕਾਲਪਨਿਕ)\n\nਕਾਲਪਨਿਕ ਜ਼ਮਾਨਤੀ ਦਾ ਹਲਫ਼ਨਾਮਾ, ਜ਼ਮਾਨਤ ਬਾਂਡ ਅਤੇ ਘੋਸ਼ਣਾ ਸਮੇਤ, ਅਤੇ ਸਮਰੱਥਾ ਕਾਗਜ਼ਾਂ ਦੀ ਤਸਦੀਕ ਸ਼ੀਟ\n(ਭਾਰਤੀਆ ਨਾਗਰਿਕ ਸੁਰੱਖਿਆ ਸੰਹਿਤਾ, 2023 ਦੀਆਂ ਧਾਰਾਵਾਂ 485 ਅਤੇ 486; ਪੁਰਾਣੀਆਂ ਧਾਰਾਵਾਂ 441 ਅਤੇ 441A, ਫ਼ੌਜਦਾਰੀ ਜ਼ਾਬਤਾ ਸੰਹਿਤਾ, 1973; ਬਾਂਡ ਦੀ ਰਕਮ ਬਾਰੇ ਧਾਰਾ 484 BNSS, 2023, ਪੁਰਾਣੀ ਧਾਰਾ 440 CrPC, ਅਤੇ ਨਾਕਾਫ਼ੀ ਜ਼ਮਾਨਤੀਆਂ ਬਾਰੇ ਧਾਰਾ 488 BNSS, 2023, ਪੁਰਾਣੀ ਧਾਰਾ 443 CrPC ਨਾਲ ਪੜ੍ਹੀਆਂ ਜਾਣ.)\n\nਮੈਂ, ਗੁਰਮੀਤ ਕੌਰ (ਸਿੰਥੈਟਿਕ ਜ਼ਮਾਨਤੀ), ਪੁੱਤਰੀ (ਕਾਲਪਨਿਕ ਪਿਤਾ ਦਾ ਨਾਮ), ਵਾਸੀ ਪਿੰਡ ਲਹਿਰਾ (ਕਾਲਪਨਿਕ), ਜ਼ਿਲ੍ਹਾ ਸੰਗਰੂਰ, ਇਸ ਰਾਹੀਂ ਸਹੁੰ ਨਾਲ ਬਿਆਨ ਕਰਦੀ ਹਾਂ:\n1. ਕਿ ਮੈਂ ਕਾਲਪਨਿਕ ਬਿਆਨਕਰਤਾ ਹਾਂ ਅਤੇ ਇਹ ਹਲਫ਼ਨਾਮਾ ਦੇਣ ਦੇ ਯੋਗ ਹਾਂ. ਇਸ ਨਮੂਨੇ ਦੇ ਸਾਰੇ ਵੇਰਵੇ ਸਿਰਫ਼ ਅਭਿਆਸ ਤੱਥ ਹਨ.\n2. ਕਿ ਕਾਲਪਨਿਕ ਦੋਸ਼ੀ ਹਰਪ੍ਰੀਤ ਸਿੰਘ ਨੂੰ SYN-FIR ਨੰਬਰ 000/2026 ਵਿੱਚ ਜ਼ਮਾਨਤੀ ਸਮੇਤ ਜ਼ਮਾਨਤ ਬਾਂਡ ਭਰਨ ਉੱਤੇ ਜ਼ਮਾਨਤ ਉੱਤੇ ਰਿਹਾਅ ਕਰਨ ਦਾ ਹੁਕਮ ਹੋਇਆ ਹੈ, ਅਤੇ ਮੈਂ ਆਪਣੀ ਮਰਜ਼ੀ ਨਾਲ ਉਸਦੀ ਜ਼ਮਾਨਤੀ ਬਣਨ ਦੀ ਪੇਸ਼ਕਸ਼ ਕਰਦੀ ਹਾਂ.\n3. ਕਿ ਧਾਰਾ 485(1) BNSS, 2023 ਅਨੁਸਾਰ, ਜਦੋਂ ਕੋਈ ਵਿਅਕਤੀ ਜ਼ਮਾਨਤ ਬਾਂਡ ਉੱਤੇ ਰਿਹਾਅ ਹੋਵੇ, ਤਾਂ ਬਾਂਡ ਉਸ ਵੱਲੋਂ ਅਤੇ ਇੱਕ ਜਾਂ ਵੱਧ ਕਾਫ਼ੀ ਜ਼ਮਾਨਤੀਆਂ ਵੱਲੋਂ ਭਰਿਆ ਜਾਵੇਗਾ, ਇਸ ਸ਼ਰਤ ਨਾਲ ਕਿ ਉਹ ਬਾਂਡ ਵਿੱਚ ਦੱਸੇ ਸਮੇਂ ਅਤੇ ਸਥਾਨ ਉੱਤੇ ਹਾਜ਼ਰ ਹੋਵੇਗਾ. ਮੈਂ ਵਚਨ ਦਿੰਦੀ ਹਾਂ ਕਿ ਕਾਲਪਨਿਕ ਦੋਸ਼ੀ ਇਸ ਤਰ੍ਹਾਂ ਹਾਜ਼ਰ ਹੋਵੇਗਾ, ਅਤੇ ਜੇ ਉਹ ਕੁਤਾਹੀ ਕਰੇ ਤਾਂ ਮੈਂ ਜ਼ਮਾਨਤ ਹੁਕਮ ਵਿੱਚ ਤੈਅ ਰਕਮ ਜ਼ਬਤ ਹੋਣ ਦੀ ਜ਼ਿੰਮੇਵਾਰ ਹੋਵਾਂਗੀ.\n4. ਕਿ ਧਾਰਾ 485(4) BNSS, 2023 ਅਨੁਸਾਰ, ਇਹ ਤੈਅ ਕਰਨ ਲਈ ਕਿ ਜ਼ਮਾਨਤੀ ਯੋਗ ਜਾਂ ਕਾਫ਼ੀ ਹਨ, ਅਦਾਲਤ ਜ਼ਮਾਨਤੀਆਂ ਦੀ ਕਾਫ਼ੀ ਹੋਣ ਜਾਂ ਯੋਗਤਾ ਬਾਰੇ ਤੱਥਾਂ ਦੇ ਸਬੂਤ ਵਜੋਂ ਹਲਫ਼ਨਾਮੇ ਪ੍ਰਵਾਨ ਕਰ ਸਕਦੀ ਹੈ, ਜਾਂ ਜੇ ਲੋੜ ਸਮਝੇ ਤਾਂ ਖ਼ੁਦ ਜਾਂਚ ਕਰ ਸਕਦੀ ਹੈ ਜਾਂ ਆਪਣੇ ਅਧੀਨ ਮੈਜਿਸਟ੍ਰੇਟ ਤੋਂ ਜਾਂਚ ਕਰਵਾ ਸਕਦੀ ਹੈ. ਇਹ ਹਲਫ਼ਨਾਮਾ ਉਸ ਉਪਬੰਧ ਅਧੀਨ ਪੇਸ਼ ਕੀਤਾ ਗਿਆ ਹੈ.\n5. ਕਿ ਮੈਂ ਕਾਲਪਨਿਕ ਜ਼ਮਾਨਤ ਹੁਕਮ ਵਿੱਚ ਤੈਅ ਬਾਂਡ ਰਕਮ ਲਈ ਸਮਰੱਥ ਅਤੇ ਕਾਫ਼ੀ ਹਾਂ. ਸਬੂਤ ਵਜੋਂ ਮੈਂ ਨੱਥੀ C (ਸਿੰਥੈਟਿਕ ਨੱਥੀ C — ਕਾਲਪਨਿਕ RC / ਜ਼ਮਾਨਤੀ ਮੁੱਲ-ਅੰਕਣ ਨਮੂਨਾ) ਉੱਤੇ ਨਿਰਭਰ ਕਰਦੀ ਹਾਂ. ਕਾਨੂੰਨ ਕਿਸੇ ਇੱਕ ਕਿਸਮ ਦੀ ਜਾਇਦਾਦ ਦੀ ਮੰਗ ਨਹੀਂ ਕਰਦਾ; ਪ੍ਰਮਾਣਿਤ ਜਮ੍ਹਾਂਬੰਦੀ ਜਾਂ ਫ਼ਰਦ, ਵਾਹਨ ਦੀ RC, ਬੈਂਕ FDR ਜਾਂ ਤਨਖ਼ਾਹ ਦਾ ਸਬੂਤ, ਜ਼ਮਾਨਤ ਹੁਕਮ ਦੀਆਂ ਸ਼ਰਤਾਂ ਦੇ ਅਧੀਨ, ਸਮਰੱਥਾ ਦੇ ਸਬੂਤ ਵਜੋਂ ਪੇਸ਼ ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ.\n6. ਧਾਰਾ 486 BNSS, 2023 ਅਧੀਨ ਘੋਸ਼ਣਾ: ਮੈਂ ਘੋਸ਼ਣਾ ਕਰਦੀ ਹਾਂ ਕਿ ਕਾਲਪਨਿਕ ਦੋਸ਼ੀ ਸਮੇਤ ਜਿਨ੍ਹਾਂ ਵਿਅਕਤੀਆਂ ਦੀ ਮੈਂ ਜ਼ਮਾਨਤੀ ਬਣੀ ਹਾਂ, ਉਨ੍ਹਾਂ ਦੀ ਗਿਣਤੀ (ਜ਼ਮਾਨਤੀ ਦੇ ਆਪਣੇ ਬਿਆਨ ਤੋਂ ਭਰੀ ਜਾਵੇ) ਹੈ, ਅਤੇ ਅਜਿਹੀ ਕਿਸੇ ਜ਼ਮਾਨਤ ਦੇ ਵੇਰਵੇ (ਵੇਰਵੇ) ਹਨ. ਮੈਂ ਪੇਸ਼ੇਵਰ ਜ਼ਮਾਨਤੀ ਨਹੀਂ ਹਾਂ.\n7. ਕਿ ਨੱਥੀ C ਵਿੱਚਲੇ ਸਮਰੱਥਾ ਕਾਗਜ਼ ਮੇਰੇ ਨਾਮ ਵਾਲੀ ਜਾਇਦਾਦ ਨਾਲ ਸੰਬੰਧਿਤ ਹਨ ਅਤੇ, ਕਾਲਪਨਿਕ ਅਭਿਆਸ ਤੱਥ ਵਜੋਂ, ਕਿਸੇ ਪਹਿਲੇ ਜ਼ਮਾਨਤ ਲੀਅਨ ਦੇ ਅਧੀਨ ਨਹੀਂ ਹਨ. ਸਿਖਿਆਰਥੀ ਨੂੰ ਅਸਲ ਕਾਗਜ਼ਾਂ ਵਿੱਚ ਗਿਰਵੀ, ਲੀਅਨ ਜਾਂ ਪਹਿਲੀ ਜ਼ਮਾਨਤ ਦੀ ਇੰਦਰਾਜ ਦੀ ਜਾਂਚ ਕਰਨੀ ਚਾਹੀਦੀ ਹੈ.\n8. ਕਿ ਮੇਰੀ ਪਛਾਣ ਅਦਾਲਤ ਅੱਗੇ (ਕਾਲਪਨਿਕ ਪਛਾਣਕਰਤਾ, ਜਿਵੇਂ ਲੰਬੜਦਾਰ ਜਾਂ ਨਗਰ ਕੌਂਸਲਰ) ਵੱਲੋਂ ਕੀਤੀ ਗਈ ਹੈ. ਕੀ ਸੰਗਰੂਰ ਜਾਂ ਸੁਨਾਮ ਦੇ ਅਹਿਲਮਦ ਡੈਸਕ ਉੱਤੇ ਪਛਾਣਕਰਤਾ ਲੋੜੀਂਦਾ ਹੈ — PENDING LOCAL VERIFICATION (ਸਥਾਨਕ ਤਸਦੀਕ ਬਾਕੀ).\n9. ਕਿ ਧਾਰਾ 488 BNSS, 2023 ਅਨੁਸਾਰ, ਜੇ ਗ਼ਲਤੀ, ਧੋਖੇ ਜਾਂ ਕਿਸੇ ਹੋਰ ਕਾਰਨ ਨਾਕਾਫ਼ੀ ਜ਼ਮਾਨਤੀ ਪ੍ਰਵਾਨ ਕੀਤੇ ਗਏ ਹੋਣ, ਤਾਂ ਅਦਾਲਤ ਜ਼ਮਾਨਤ ਉੱਤੇ ਰਿਹਾਅ ਵਿਅਕਤੀ ਨੂੰ ਆਪਣੇ ਸਾਹਮਣੇ ਲਿਆਉਣ ਲਈ ਗ੍ਰਿਫ਼ਤਾਰੀ ਵਾਰੰਟ ਜਾਰੀ ਕਰ ਸਕਦੀ ਹੈ ਅਤੇ ਉਸਨੂੰ ਕਾਫ਼ੀ ਜ਼ਮਾਨਤੀ ਦੇਣ ਦਾ ਹੁਕਮ ਦੇ ਸਕਦੀ ਹੈ. ਇਸ ਲਈ ਮੈਂ ਕਹਿੰਦੀ ਹਾਂ ਕਿ ਉੱਪਰ ਦਿੱਤੇ ਵੇਰਵੇ ਸਹੀ ਹਨ.\n10. ਕਿ ਜ਼ਮਾਨਤ ਬਾਂਡ ਪ੍ਰਵਾਨ ਹੋਣ ਉੱਤੇ ਅਦਾਲਤ ਧਾਰਾ 487 BNSS, 2023 (ਪੁਰਾਣੀ ਧਾਰਾ 442 CrPC) ਅਧੀਨ ਜੇਲ੍ਹ ਨੂੰ ਰਿਹਾਈ ਹੁਕਮ (ਰੋਬਕਾਰ) ਜਾਰੀ ਕਰਦੀ ਹੈ.\n\nਪ੍ਰਾਰਥਨਾ\nਇਸ ਲਈ ਸਤਿਕਾਰ ਸਹਿਤ ਪ੍ਰਾਰਥਨਾ ਹੈ ਕਿ ਇਹ ਮਾਣਯੋਗ ਅਦਾਲਤ ਕਿਰਪਾ ਕਰਕੇ:\n(ੳ) ਨੱਥੀ C ਦੇ ਮੁੱਲ-ਅੰਕਣ ਨਮੂਨੇ ਨਾਲ ਸਮਰਥਿਤ ਇਹ ਕਾਲਪਨਿਕ ਜ਼ਮਾਨਤੀ ਹਲਫ਼ਨਾਮਾ, ਘੋਸ਼ਣਾ ਅਤੇ ਜ਼ਮਾਨਤ ਬਾਂਡ ਪ੍ਰਵਾਨ ਕਰੇ;\n(ਅ) ਕਾਲਪਨਿਕ ਬਿਆਨਕਰਤਾ ਨੂੰ ਕਾਲਪਨਿਕ ਦੋਸ਼ੀ ਦੀ ਜ਼ਮਾਨਤੀ ਵਜੋਂ ਪ੍ਰਵਾਨ ਕਰੇ; ਅਤੇ\n(ੲ) ਕਾਲਪਨਿਕ ਦੋਸ਼ੀ ਲਈ ਰਿਹਾਈ ਹੁਕਮ (ਰੋਬਕਾਰ) ਜਾਰੀ ਕਰੇ.\n\nਸਥਾਨ: ਸੰਗਰੂਰ (ਕਾਲਪਨਿਕ)\nਕਾਲਪਨਿਕ ਬਿਆਨਕਰਤਾ (ਜ਼ਮਾਨਤੀ)\n\nਤਸਦੀਕ\nਮੈਂ, ਉੱਪਰ ਦੱਸੀ ਕਾਲਪਨਿਕ ਬਿਆਨਕਰਤਾ, ਇਸ ਰਾਹੀਂ ਤਸਦੀਕ ਕਰਦੀ ਹਾਂ ਕਿ ਪੈਰ੍ਹਾ 1 ਤੋਂ 10 ਦੇ ਤੱਥ ਇਸ ਕਾਲਪਨਿਕ ਅਭਿਆਸ ਵਿੱਚ ਮੇਰੀ ਜਾਣਕਾਰੀ ਅਨੁਸਾਰ ਸਹੀ ਹਨ, ਅਤੇ ਕੋਈ ਮਹੱਤਵਪੂਰਨ ਗੱਲ ਲੁਕਾਈ ਨਹੀਂ ਗਈ.\n\nਬਿਆਨਕਰਤਾ\n\nਤਸਦੀਕ ਅਤੇ ਹਲਫ਼ਨਾਮਾ ਜਾਂਚ-ਸੂਚੀ\n(i) ਧਾਰਾ 485(4) BNSS ਅਧੀਨ ਜ਼ਮਾਨਤੀ ਹਲਫ਼ਨਾਮਾ: ਪੂਰਾ ਨਾਮ, ਪਿਤਾ ਦਾ ਨਾਮ, ਉਮਰ, ਪੱਕਾ ਅਤੇ ਮੌਜੂਦਾ ਪਤਾ, ਕਿੱਤਾ, ਦੋਸ਼ੀ ਨਾਲ ਰਿਸ਼ਤਾ, ਅਤੇ ਸਮਰੱਥਾ ਦੇ ਤੱਥ.\n(ii) ਧਾਰਾ 486 BNSS ਅਧੀਨ ਘੋਸ਼ਣਾ: ਜ਼ਮਾਨਤੀ ਜਿਨ੍ਹਾਂ ਵਿਅਕਤੀਆਂ ਦੀ ਜ਼ਮਾਨਤੀ ਬਣੀ ਹੈ ਉਨ੍ਹਾਂ ਦੀ ਗਿਣਤੀ, ਵੇਰਵਿਆਂ ਸਮੇਤ. ਇਸਦਾ ਨਾ ਹੋਣਾ ਕਾਨੂੰਨੀ ਨੁਕਸ ਹੈ.\n(iii) ਜ਼ਮਾਨਤੀ ਵੱਲੋਂ ਦਸਤਖ਼ਤਸ਼ੁਦਾ ਜ਼ਮਾਨਤ ਬਾਂਡ, ਜਿਸਦੀ ਰਕਮ ਜ਼ਮਾਨਤ ਹੁਕਮ ਨਾਲ ਮਿਲਦੀ ਹੋਵੇ.\n(iv) ਨੱਥੀ C ਵਿੱਚ ਸਮਰੱਥਾ ਦਾ ਸਬੂਤ: ਮਾਲਕੀ, ਭਾਰ ਅਤੇ ਪਹਿਲੀਆਂ ਲੀਅਨ ਇੰਦਰਾਜਾਂ ਦੀ ਜਾਂਚ.\n(v) ਜ਼ਮਾਨਤੀ ਦਾ ਪਛਾਣ ਪੱਤਰ ਅਤੇ, ਜਿੱਥੇ ਲੋੜ ਹੋਵੇ, ਪਛਾਣਕਰਤਾ ਦਾ ਪਛਾਣ ਪੱਤਰ.\n(vi) ਸਹੁੰ ਕਮਿਸ਼ਨਰ ਜਾਂ ਹੋਰ ਅਧਿਕਾਰਤ ਅਫ਼ਸਰ ਅੱਗੇ ਹਲਫ਼ਨਾਮੇ ਦੀ ਤਸਦੀਕ — ਸਥਾਨਕ ਰਿਵਾਜ: PENDING LOCAL VERIFICATION.\n\nਆਮ ਫ਼ਾਈਲਿੰਗ / ਪੜਤਾਲ ਇਤਰਾਜ਼ ਅਤੇ ਅਦਾਲਤੀ ਦਫ਼ਤਰ ਦੇ ਡੈਸਕ ਨੋਟ\n1. ਧਾਰਾ 486 BNSS ਦੀ ਘੋਸ਼ਣਾ ਨਾ ਹੋਣਾ. ਹੱਲ: ਘੋਸ਼ਣਾ ਤਿਆਰ ਕਰਕੇ ਨਾਲ ਲਗਾਓ.\n2. ਸਮਰੱਥਾ ਕਾਗਜ਼ਾਂ ਉੱਤੇ ਨਾਮ ਜ਼ਮਾਨਤੀ ਦੇ ਪਛਾਣ ਪੱਤਰ ਨਾਲ ਨਾ ਮਿਲਣਾ, ਜਾਂ ਗਿਰਵੀ ਜਾਂ ਪਹਿਲਾ ਜ਼ਮਾਨਤ ਲੀਅਨ ਦਿਖਾਉਣਾ. ਹੱਲ: ਸਹੀ ਕਾਗਜ਼ ਲਓ ਜਾਂ ਹੋਰ ਕਾਫ਼ੀ ਜ਼ਮਾਨਤੀ ਪੇਸ਼ ਕਰੋ; ਕਿਸੇ ਰਿਕਾਰਡ ਵਿੱਚ ਕਦੇ ਬਦਲਾਅ ਨਾ ਕਰੋ.\n3. ਜ਼ਮਾਨਤੀ ਦੀ ਫ਼ੋਟੋ ਜਾਂ ਪਛਾਣ ਪੱਤਰ ਨਾ ਹੋਣਾ ਜਾਂ ਸਾਫ਼ ਨਾ ਹੋਣਾ. ਹੱਲ: ਸਾਫ਼ ਪਛਾਣ ਪੱਤਰ ਲਗਾਓ.\n4. ਬਾਂਡ ਦੀ ਰਕਮ ਜ਼ਮਾਨਤ ਹੁਕਮ ਤੋਂ ਵੱਖਰੀ ਹੋਣਾ. ਹੱਲ: ਦਸਤਖ਼ਤਸ਼ੁਦਾ ਹੁਕਮ ਤੋਂ ਰਕਮ ਲਿਖੋ.\n5. ਹੁਕਮ ਜਾਂ ਕਾਨੂੰਨ ਵੱਲੋਂ ਨਾ ਮੰਗੀ ਗਈ ਕਿਸੇ ਖ਼ਾਸ ਜਾਇਦਾਦ ਕਿਸਮ ਦੀ ਮੰਗ. ਡੈਸਕ ਨੋਟ: ਇਤਰਾਜ਼ ਸਤਿਕਾਰ ਨਾਲ ਦਰਜ ਕਰੋ ਅਤੇ ਨਿਆਂਇਕ ਫ਼ੈਸਲਾ ਮੰਗੋ; ਕੀ ਸੰਗਰੂਰ ਜਾਂ ਸੁਨਾਮ ਦੀਆਂ ਅਦਾਲਤਾਂ ਫ਼ਰਦ ਉੱਤੇ ਮਾਲ ਮੁੱਲ-ਅੰਕਣ ਜਾਂ ਲੀਅਨ ਇੰਦਰਾਜ ਮੰਗਦੀਆਂ ਹਨ — PENDING LOCAL VERIFICATION.\n6. ਡੈਸਕ ਨੋਟ: ਅਹਿਲਮਦ ਜਾਂ ਰੀਡਰ ਨੂੰ ਜ਼ਮਾਨਤੀ ਕਾਗਜ਼ ਦੇਣਾ ਪ੍ਰਵਾਨਗੀ ਨਹੀਂ ਹੈ; ਰੋਬਕਾਰ ਜਾਰੀ ਹੋਣ ਤੋਂ ਪਹਿਲਾਂ ਪੀਠਾਸੀਨ ਅਫ਼ਸਰ ਨੂੰ ਉਨ੍ਹਾਂ ਨੂੰ ਪ੍ਰਵਾਨ ਕਰਨਾ ਪੈਂਦਾ ਹੈ.\n\nਕਾਲਪਨਿਕ ਵਿੱਦਿਅਕ ਨਮੂਨਾ · ਦਾਖ਼ਲ ਕਰਨ ਲਈ ਤਿਆਰ: ਨਹੀਂ\nਖਰੜਾ — ਕਾਨੂੰਨੀ ਤਸਦੀਕ ਬਾਕੀ",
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
    version: 'tpl-v0.6-draft-legal-verification-pending',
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
      "FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE\nDraft — Legal Verification Pending · Matter: MATTER-PB-SYN-001 (Fictional Training File)\n\nPART I — ENGLISH SPECIMEN\n\nIN THE COURT OF THE ILLAQA MAGISTRATE (JUDICIAL), SANGRUR (FICTIONAL TRAINING FORUM)\n(Where the fictional property was seized by the police during investigation and reported to the Magistrate, the application relies on Section 503 BNSS, 2023; where the property has been produced before the Court during inquiry or trial, it relies on Section 497 BNSS, 2023.)\n\nHarpreet Singh (Synthetic Owner) — Applicant\nversus\nState of Punjab (Fictional Training File) — Respondent\nSYN-FIR No. 000/2026, Police Station City Sangrur (Fictional)\n\nAPPLICATION FOR RELEASE OF THE FICTIONAL SEIZED VEHICLE ON SUPERDARI (INTERIM CUSTODY) PENDING TRIAL\n(Sections 497 and 503 of the Bharatiya Nagarik Suraksha Sanhita, 2023, corresponding Sections 451 and 457, Code of Criminal Procedure, 1973. Final disposal of property at the conclusion of trial is governed by Section 498 BNSS, 2023, corresponding Section 452 CrPC.)\n\nRespectfully showeth:\n1. That the fictional vehicle described below was taken into police possession in connection with SYN-FIR No. 000/2026, as recorded in the fictional seizure memo extract in Annexure A (Synthetic Attachment A — Fictional FIR & Seizure Memo Extract).\n2. That the fictional vehicle is a training vehicle bearing registration number PB-00-XX-0000 (fictional), with engine and chassis numbers as recorded in the seizure memo. The learner must compare the identifiers in Annexure A with the ownership papers before filing.\n3. That the applicant is the registered owner of the fictional vehicle, as shown by the registration certificate in Annexure C (Synthetic Attachment C — Fictional RC / Surety Valuation Fixture). As a fictional training fact, the vehicle is not hypothecated to any lender and no other person has made a competing claim.\n4. That under Section 497(1) BNSS, 2023, when any property is produced before any Criminal Court or the Magistrate empowered to take cognizance during any investigation, inquiry or trial, the Court or Magistrate may make such order as it thinks fit for the proper custody of such property pending the conclusion of the inquiry or trial.\n5. That under Section 497(2) BNSS, 2023, the Court or Magistrate shall, within fourteen days from the production of the property, prepare a statement of such property containing its description in such form and manner as the State Government may, by rules, provide. Under Section 497(3), the Court or Magistrate shall cause to be taken the photograph and, if necessary, videograph on mobile phone or any electronic media, of such property. The applicant requests that this statement and these photographs be prepared before release.\n6. That under Section 503 BNSS, 2023, where seizure of property by a police officer is reported to a Magistrate under the provisions of the Sanhita, and such property is not produced before a Criminal Court during an inquiry or trial, the Magistrate may make such order as he thinks fit respecting the disposal of such property or the delivery of such property to the person entitled to its possession.\n7. That the fictional vehicle is lying in the open premises of the police station Malkhana, exposed to weather, and is losing value every day. Once the statutory statement and photographs are prepared, no useful purpose is served by keeping it detained.\n8. That the applicant undertakes to furnish a Superdarinama (superdari bond) for the value fixed by this Hon'ble Court, not to sell, transfer, mortgage or otherwise alienate the vehicle, not to change its colour or identity, and to produce it before the Court whenever directed.\n9. That the applicant requests the Court to call for a report from the Station House Officer, Police Station City Sangrur (fictional), on whether the vehicle is required for investigation or forensic examination and whether any competing claim exists.\n10. That before drafting, the learner must check whether a special statute, such as the NDPS Act or the Punjab Excise Act, creates a separate confiscation forum or bars interim release. As a fictional training fact, no such bar applies in this specimen.\n\nPRAYER\nIt is therefore most respectfully prayed that this Hon'ble Court may be pleased to:\n(a) call for the Malkhana report from Police Station City Sangrur (fictional);\n(b) direct preparation of the statement and photographs of the fictional vehicle under Section 497(2) and (3) BNSS, 2023; and\n(c) release the fictional vehicle to the applicant on Superdari, on furnishing a Superdarinama, subject to the undertakings in paragraph 8.\n\nPlace: Sangrur (Fictional)\nDate: (Fictional training date)\nCounsel for the Fictional Applicant\n\nVERIFICATION AND AFFIDAVIT CHECKLIST\n(i) Verification that paragraphs 1 to 10 are true to the fictional applicant's knowledge and the training record.\n(ii) Annexure C: registration certificate, checked for the registered owner's name and any hypothecation endorsement.\n(iii) Annexure A: seizure memo extract, checked for the vehicle identifiers.\n(iv) Identity proof of the applicant, and authority if the applicant claims through another person — PENDING LOCAL VERIFICATION.\n(v) Superdarinama to be executed after the order, for the value fixed by the Court.\n\nCOMMON FILING / SCRUTINY OBJECTIONS AND COURT-OFFICE DESK NOTES\n1. Ownership papers missing or in a different name. Cure: attach Annexure C or explain the applicant's entitlement.\n2. Vehicle identifiers in the application differing from the seizure memo. Cure: copy the identifiers from Annexure A.\n3. Hypothecation or competing claim not disclosed. Cure: disclose it; non-disclosure may lead to recall of the Superdari order.\n4. Annexure A or Annexure C cited but not attached. Cure: attach the cited attachment and regenerate the index.\n5. Desk note: whether Sangrur or Sunam courts require verification of the RC through a Vahan portal printout or a report from the District Transport Officer is PENDING LOCAL VERIFICATION.\n6. Desk note: after release, keep a certified copy of the Superdari order and the Superdarinama, and check the Malkhana release entry and photographs — local Malkhana register practice: PENDING LOCAL VERIFICATION.\n\nFICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE\nDraft — Legal Verification Pending\n\n————————————————————————\n\nਭਾਗ II — ਪੰਜਾਬੀ ਨਮੂਨਾ\n\nਕਾਲਪਨਿਕ ਵਿੱਦਿਅਕ ਨਮੂਨਾ · ਦਾਖ਼ਲ ਕਰਨ ਲਈ ਤਿਆਰ: ਨਹੀਂ\nਖਰੜਾ — ਕਾਨੂੰਨੀ ਤਸਦੀਕ ਬਾਕੀ\n\nਇਲਾਕਾ ਮੈਜਿਸਟ੍ਰੇਟ (ਜੁਡੀਸ਼ੀਅਲ), ਸੰਗਰੂਰ ਦੀ ਅਦਾਲਤ ਵਿੱਚ (ਕਾਲਪਨਿਕ ਅਭਿਆਸ ਫੋਰਮ)\n(ਜਿੱਥੇ ਕਾਲਪਨਿਕ ਜਾਇਦਾਦ ਜਾਂਚ ਦੌਰਾਨ ਪੁਲਿਸ ਨੇ ਜ਼ਬਤ ਕਰਕੇ ਮੈਜਿਸਟ੍ਰੇਟ ਨੂੰ ਰਿਪੋਰਟ ਕੀਤੀ ਹੋਵੇ, ਉੱਥੇ ਅਰਜ਼ੀ ਧਾਰਾ 503 BNSS, 2023 ਉੱਤੇ ਨਿਰਭਰ ਕਰਦੀ ਹੈ; ਜਿੱਥੇ ਜਾਇਦਾਦ ਜਾਂਚ ਜਾਂ ਮੁਕੱਦਮੇ ਦੌਰਾਨ ਅਦਾਲਤ ਅੱਗੇ ਪੇਸ਼ ਕੀਤੀ ਗਈ ਹੋਵੇ, ਉੱਥੇ ਇਹ ਧਾਰਾ 497 BNSS, 2023 ਉੱਤੇ ਨਿਰਭਰ ਕਰਦੀ ਹੈ.)\n\nਹਰਪ੍ਰੀਤ ਸਿੰਘ (ਸਿੰਥੈਟਿਕ ਮਾਲਕ) — ਬਿਨੈਕਾਰ\nਬਨਾਮ\nਪੰਜਾਬ ਰਾਜ (ਕਾਲਪਨਿਕ ਅਭਿਆਸ ਫ਼ਾਈਲ) — ਉੱਤਰਦਾਤਾ\nSYN-FIR ਨੰਬਰ 000/2026, ਥਾਣਾ ਸਿਟੀ ਸੰਗਰੂਰ (ਕਾਲਪਨਿਕ)\n\nਮੁਕੱਦਮੇ ਦੇ ਲੰਬਿਤ ਰਹਿਣ ਦੌਰਾਨ ਕਾਲਪਨਿਕ ਜ਼ਬਤ ਵਾਹਨ ਨੂੰ ਸੁਪਰਦਾਰੀ (ਅੰਤਰਿਮ ਸੰਭਾਲ) ਉੱਤੇ ਛੱਡਣ ਲਈ ਅਰਜ਼ੀ\n(ਭਾਰਤੀਆ ਨਾਗਰਿਕ ਸੁਰੱਖਿਆ ਸੰਹਿਤਾ, 2023 ਦੀਆਂ ਧਾਰਾਵਾਂ 497 ਅਤੇ 503; ਪੁਰਾਣੀਆਂ ਧਾਰਾਵਾਂ 451 ਅਤੇ 457, ਫ਼ੌਜਦਾਰੀ ਜ਼ਾਬਤਾ ਸੰਹਿਤਾ, 1973. ਮੁਕੱਦਮੇ ਦੇ ਅੰਤ ਉੱਤੇ ਜਾਇਦਾਦ ਦਾ ਅੰਤਿਮ ਨਿਪਟਾਰਾ ਧਾਰਾ 498 BNSS, 2023, ਪੁਰਾਣੀ ਧਾਰਾ 452 CrPC ਅਧੀਨ ਹੁੰਦਾ ਹੈ.)\n\nਸਤਿਕਾਰ ਸਹਿਤ ਬੇਨਤੀ ਹੈ:\n1. ਕਿ ਹੇਠਾਂ ਦੱਸਿਆ ਕਾਲਪਨਿਕ ਵਾਹਨ SYN-FIR ਨੰਬਰ 000/2026 ਸਬੰਧੀ ਪੁਲਿਸ ਕਬਜ਼ੇ ਵਿੱਚ ਲਿਆ ਗਿਆ ਸੀ, ਜਿਵੇਂ ਨੱਥੀ A (ਸਿੰਥੈਟਿਕ ਨੱਥੀ A — ਕਾਲਪਨਿਕ FIR ਅਤੇ ਜ਼ਬਤੀ ਮੈਮੋ ਨਕਲ) ਵਿੱਚ ਦਰਜ ਹੈ.\n2. ਕਿ ਕਾਲਪਨਿਕ ਵਾਹਨ ਦਾ ਰਜਿਸਟ੍ਰੇਸ਼ਨ ਨੰਬਰ PB-00-XX-0000 (ਕਾਲਪਨਿਕ) ਹੈ, ਅਤੇ ਇੰਜਣ ਤੇ ਚੈਸੀ ਨੰਬਰ ਜ਼ਬਤੀ ਮੈਮੋ ਵਿੱਚ ਦਰਜ ਹਨ. ਸਿਖਿਆਰਥੀ ਨੂੰ ਦਾਖ਼ਲ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਨੱਥੀ A ਦੇ ਪਛਾਣ ਨੰਬਰ ਮਾਲਕੀ ਕਾਗਜ਼ਾਂ ਨਾਲ ਮਿਲਾਉਣੇ ਚਾਹੀਦੇ ਹਨ.\n3. ਕਿ ਬਿਨੈਕਾਰ ਕਾਲਪਨਿਕ ਵਾਹਨ ਦਾ ਰਜਿਸਟਰਡ ਮਾਲਕ ਹੈ, ਜਿਵੇਂ ਨੱਥੀ C (ਸਿੰਥੈਟਿਕ ਨੱਥੀ C — ਕਾਲਪਨਿਕ RC / ਜ਼ਮਾਨਤੀ ਦਸਤਾਵੇਜ਼) ਵਿੱਚਲੇ ਰਜਿਸਟ੍ਰੇਸ਼ਨ ਸਰਟੀਫਿਕੇਟ ਤੋਂ ਦਿਖਾਇਆ ਗਿਆ ਹੈ. ਕਾਲਪਨਿਕ ਅਭਿਆਸ ਤੱਥ ਵਜੋਂ, ਵਾਹਨ ਕਿਸੇ ਕਰਜ਼ਦਾਤਾ ਕੋਲ ਗਿਰਵੀ ਨਹੀਂ ਹੈ ਅਤੇ ਕਿਸੇ ਹੋਰ ਵਿਅਕਤੀ ਨੇ ਵਿਰੋਧੀ ਦਾਅਵਾ ਨਹੀਂ ਕੀਤਾ.\n4. ਕਿ ਧਾਰਾ 497(1) BNSS, 2023 ਅਨੁਸਾਰ, ਜਦੋਂ ਕਿਸੇ ਜਾਂਚ, ਪੜਤਾਲ ਜਾਂ ਮੁਕੱਦਮੇ ਦੌਰਾਨ ਕੋਈ ਜਾਇਦਾਦ ਕਿਸੇ ਫ਼ੌਜਦਾਰੀ ਅਦਾਲਤ ਜਾਂ ਸੰਗਿਆਨ ਲੈਣ ਦੇ ਅਧਿਕਾਰ ਵਾਲੇ ਮੈਜਿਸਟ੍ਰੇਟ ਅੱਗੇ ਪੇਸ਼ ਕੀਤੀ ਜਾਵੇ, ਤਾਂ ਅਦਾਲਤ ਜਾਂ ਮੈਜਿਸਟ੍ਰੇਟ ਪੜਤਾਲ ਜਾਂ ਮੁਕੱਦਮੇ ਦੇ ਅੰਤ ਤੱਕ ਉਸ ਜਾਇਦਾਦ ਦੀ ਢੁਕਵੀਂ ਸੰਭਾਲ ਲਈ ਢੁਕਵਾਂ ਹੁਕਮ ਕਰ ਸਕਦਾ ਹੈ.\n5. ਕਿ ਧਾਰਾ 497(2) BNSS, 2023 ਅਨੁਸਾਰ, ਅਦਾਲਤ ਜਾਂ ਮੈਜਿਸਟ੍ਰੇਟ ਜਾਇਦਾਦ ਪੇਸ਼ ਹੋਣ ਤੋਂ ਚੌਦਾਂ ਦਿਨਾਂ ਦੇ ਅੰਦਰ ਉਸ ਜਾਇਦਾਦ ਦਾ ਵੇਰਵਾ ਰੱਖਣ ਵਾਲਾ ਬਿਆਨ ਤਿਆਰ ਕਰੇਗਾ. ਧਾਰਾ 497(3) ਅਨੁਸਾਰ ਅਦਾਲਤ ਜਾਂ ਮੈਜਿਸਟ੍ਰੇਟ ਉਸ ਜਾਇਦਾਦ ਦੀਆਂ ਫ਼ੋਟੋਆਂ ਅਤੇ, ਜੇ ਲੋੜ ਹੋਵੇ, ਮੋਬਾਈਲ ਫ਼ੋਨ ਜਾਂ ਕਿਸੇ ਇਲੈਕਟ੍ਰਾਨਿਕ ਮਾਧਿਅਮ ਉੱਤੇ ਵੀਡੀਓਗ੍ਰਾਫ਼ੀ ਕਰਵਾਏਗਾ. ਬਿਨੈਕਾਰ ਬੇਨਤੀ ਕਰਦਾ ਹੈ ਕਿ ਰਿਹਾਈ ਤੋਂ ਪਹਿਲਾਂ ਇਹ ਬਿਆਨ ਅਤੇ ਫ਼ੋਟੋਆਂ ਤਿਆਰ ਕੀਤੀਆਂ ਜਾਣ.\n6. ਕਿ ਧਾਰਾ 503 BNSS, 2023 ਅਨੁਸਾਰ, ਜਿੱਥੇ ਪੁਲਿਸ ਅਫ਼ਸਰ ਵੱਲੋਂ ਜਾਇਦਾਦ ਦੀ ਜ਼ਬਤੀ ਮੈਜਿਸਟ੍ਰੇਟ ਨੂੰ ਰਿਪੋਰਟ ਕੀਤੀ ਜਾਵੇ ਅਤੇ ਅਜਿਹੀ ਜਾਇਦਾਦ ਪੜਤਾਲ ਜਾਂ ਮੁਕੱਦਮੇ ਦੌਰਾਨ ਫ਼ੌਜਦਾਰੀ ਅਦਾਲਤ ਅੱਗੇ ਪੇਸ਼ ਨਾ ਕੀਤੀ ਗਈ ਹੋਵੇ, ਉੱਥੇ ਮੈਜਿਸਟ੍ਰੇਟ ਉਸ ਜਾਇਦਾਦ ਦੇ ਨਿਪਟਾਰੇ ਜਾਂ ਉਸਦੇ ਕਬਜ਼ੇ ਦੇ ਹੱਕਦਾਰ ਵਿਅਕਤੀ ਨੂੰ ਸੌਂਪਣ ਬਾਰੇ ਢੁਕਵਾਂ ਹੁਕਮ ਕਰ ਸਕਦਾ ਹੈ.\n7. ਕਿ ਕਾਲਪਨਿਕ ਵਾਹਨ ਥਾਣੇ ਦੇ ਮਾਲਖ਼ਾਨੇ ਦੇ ਖੁੱਲ੍ਹੇ ਵਿਹੜੇ ਵਿੱਚ ਮੌਸਮ ਦੇ ਅਸਰ ਹੇਠ ਖੜ੍ਹਾ ਹੈ ਅਤੇ ਹਰ ਰੋਜ਼ ਉਸਦਾ ਮੁੱਲ ਘਟ ਰਿਹਾ ਹੈ. ਕਾਨੂੰਨੀ ਬਿਆਨ ਅਤੇ ਫ਼ੋਟੋਆਂ ਤਿਆਰ ਹੋਣ ਤੋਂ ਬਾਅਦ ਇਸਨੂੰ ਰੋਕੀ ਰੱਖਣ ਦਾ ਕੋਈ ਲਾਭਦਾਇਕ ਮਕਸਦ ਨਹੀਂ ਰਹਿੰਦਾ.\n8. ਕਿ ਬਿਨੈਕਾਰ ਇਸ ਮਾਣਯੋਗ ਅਦਾਲਤ ਵੱਲੋਂ ਤੈਅ ਕੀਤੇ ਮੁੱਲ ਦਾ ਸੁਪਰਦਾਰੀਨਾਮਾ ਭਰਨ, ਵਾਹਨ ਨੂੰ ਨਾ ਵੇਚਣ, ਤਬਦੀਲ ਨਾ ਕਰਨ, ਗਿਰਵੀ ਨਾ ਰੱਖਣ, ਉਸਦਾ ਰੰਗ ਜਾਂ ਪਛਾਣ ਨਾ ਬਦਲਣ, ਅਤੇ ਜਦੋਂ ਵੀ ਅਦਾਲਤ ਨਿਰਦੇਸ਼ ਦੇਵੇ ਉਸਨੂੰ ਪੇਸ਼ ਕਰਨ ਦਾ ਵਚਨ ਦਿੰਦਾ ਹੈ.\n9. ਕਿ ਬਿਨੈਕਾਰ ਅਦਾਲਤ ਨੂੰ ਬੇਨਤੀ ਕਰਦਾ ਹੈ ਕਿ ਥਾਣਾ ਮੁਖੀ, ਥਾਣਾ ਸਿਟੀ ਸੰਗਰੂਰ (ਕਾਲਪਨਿਕ) ਤੋਂ ਇਸ ਬਾਰੇ ਰਿਪੋਰਟ ਮੰਗਵਾਈ ਜਾਵੇ ਕਿ ਕੀ ਵਾਹਨ ਜਾਂਚ ਜਾਂ ਫੋਰੈਂਸਿਕ ਪਰਖ ਲਈ ਲੋੜੀਂਦਾ ਹੈ ਅਤੇ ਕੀ ਕੋਈ ਵਿਰੋਧੀ ਦਾਅਵਾ ਹੈ.\n10. ਕਿ ਖਰੜਾ ਤਿਆਰ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਸਿਖਿਆਰਥੀ ਨੂੰ ਜਾਂਚ ਕਰਨੀ ਚਾਹੀਦੀ ਹੈ ਕਿ ਕੀ ਕੋਈ ਵਿਸ਼ੇਸ਼ ਕਾਨੂੰਨ, ਜਿਵੇਂ NDPS ਐਕਟ ਜਾਂ ਪੰਜਾਬ ਆਬਕਾਰੀ ਐਕਟ, ਵੱਖਰਾ ਜ਼ਬਤੀ ਫੋਰਮ ਬਣਾਉਂਦਾ ਹੈ ਜਾਂ ਅੰਤਰਿਮ ਰਿਹਾਈ ਉੱਤੇ ਰੋਕ ਲਗਾਉਂਦਾ ਹੈ. ਕਾਲਪਨਿਕ ਅਭਿਆਸ ਤੱਥ ਵਜੋਂ, ਇਸ ਨਮੂਨੇ ਵਿੱਚ ਅਜਿਹੀ ਕੋਈ ਰੋਕ ਲਾਗੂ ਨਹੀਂ ਹੈ.\n\nਪ੍ਰਾਰਥਨਾ\nਇਸ ਲਈ ਸਤਿਕਾਰ ਸਹਿਤ ਪ੍ਰਾਰਥਨਾ ਹੈ ਕਿ ਇਹ ਮਾਣਯੋਗ ਅਦਾਲਤ ਕਿਰਪਾ ਕਰਕੇ:\n(ੳ) ਥਾਣਾ ਸਿਟੀ ਸੰਗਰੂਰ (ਕਾਲਪਨਿਕ) ਤੋਂ ਮਾਲਖ਼ਾਨਾ ਰਿਪੋਰਟ ਮੰਗਵਾਏ;\n(ਅ) ਧਾਰਾ 497(2) ਅਤੇ (3) BNSS, 2023 ਅਧੀਨ ਕਾਲਪਨਿਕ ਵਾਹਨ ਦਾ ਬਿਆਨ ਅਤੇ ਫ਼ੋਟੋਆਂ ਤਿਆਰ ਕਰਨ ਦਾ ਨਿਰਦੇਸ਼ ਦੇਵੇ; ਅਤੇ\n(ੲ) ਪੈਰ੍ਹਾ 8 ਦੇ ਵਚਨਾਂ ਦੇ ਅਧੀਨ, ਸੁਪਰਦਾਰੀਨਾਮਾ ਭਰਨ ਉੱਤੇ ਕਾਲਪਨਿਕ ਵਾਹਨ ਬਿਨੈਕਾਰ ਨੂੰ ਸੁਪਰਦਾਰੀ ਉੱਤੇ ਛੱਡੇ.\n\nਸਥਾਨ: ਸੰਗਰੂਰ (ਕਾਲਪਨਿਕ)\nਕਾਲਪਨਿਕ ਬਿਨੈਕਾਰ ਦਾ ਵਕੀਲ\n\nਤਸਦੀਕ ਅਤੇ ਹਲਫ਼ਨਾਮਾ ਜਾਂਚ-ਸੂਚੀ\n(i) ਤਸਦੀਕ ਕਿ ਪੈਰ੍ਹਾ 1 ਤੋਂ 10 ਕਾਲਪਨਿਕ ਬਿਨੈਕਾਰ ਦੀ ਜਾਣਕਾਰੀ ਅਤੇ ਅਭਿਆਸ ਰਿਕਾਰਡ ਅਨੁਸਾਰ ਸਹੀ ਹਨ.\n(ii) ਨੱਥੀ C: ਰਜਿਸਟ੍ਰੇਸ਼ਨ ਸਰਟੀਫਿਕੇਟ, ਰਜਿਸਟਰਡ ਮਾਲਕ ਦੇ ਨਾਮ ਅਤੇ ਕਿਸੇ ਗਿਰਵੀ ਇੰਦਰਾਜ ਲਈ ਜਾਂਚਿਆ ਗਿਆ.\n(iii) ਨੱਥੀ A: ਜ਼ਬਤੀ ਮੈਮੋ ਨਕਲ, ਵਾਹਨ ਦੇ ਪਛਾਣ ਨੰਬਰਾਂ ਲਈ ਜਾਂਚੀ ਗਈ.\n(iv) ਬਿਨੈਕਾਰ ਦਾ ਪਛਾਣ ਪੱਤਰ, ਅਤੇ ਜੇ ਬਿਨੈਕਾਰ ਕਿਸੇ ਹੋਰ ਵਿਅਕਤੀ ਰਾਹੀਂ ਦਾਅਵਾ ਕਰੇ ਤਾਂ ਅਧਿਕਾਰ — PENDING LOCAL VERIFICATION (ਸਥਾਨਕ ਤਸਦੀਕ ਬਾਕੀ).\n(v) ਹੁਕਮ ਤੋਂ ਬਾਅਦ ਅਦਾਲਤ ਵੱਲੋਂ ਤੈਅ ਕੀਤੇ ਮੁੱਲ ਦਾ ਸੁਪਰਦਾਰੀਨਾਮਾ ਭਰਿਆ ਜਾਵੇਗਾ.\n\nਆਮ ਫ਼ਾਈਲਿੰਗ / ਪੜਤਾਲ ਇਤਰਾਜ਼ ਅਤੇ ਅਦਾਲਤੀ ਦਫ਼ਤਰ ਦੇ ਡੈਸਕ ਨੋਟ\n1. ਮਾਲਕੀ ਕਾਗਜ਼ ਨਾ ਹੋਣਾ ਜਾਂ ਕਿਸੇ ਹੋਰ ਨਾਮ ਵਿੱਚ ਹੋਣਾ. ਹੱਲ: ਨੱਥੀ C ਲਗਾਓ ਜਾਂ ਬਿਨੈਕਾਰ ਦਾ ਹੱਕ ਸਮਝਾਓ.\n2. ਅਰਜ਼ੀ ਵਿੱਚ ਵਾਹਨ ਦੇ ਪਛਾਣ ਨੰਬਰ ਜ਼ਬਤੀ ਮੈਮੋ ਤੋਂ ਵੱਖਰੇ ਹੋਣਾ. ਹੱਲ: ਨੱਥੀ A ਤੋਂ ਪਛਾਣ ਨੰਬਰ ਲਿਖੋ.\n3. ਗਿਰਵੀ ਜਾਂ ਵਿਰੋਧੀ ਦਾਅਵੇ ਦਾ ਖੁਲਾਸਾ ਨਾ ਕਰਨਾ. ਹੱਲ: ਖੁਲਾਸਾ ਕਰੋ; ਲੁਕਾਉਣ ਨਾਲ ਸੁਪਰਦਾਰੀ ਹੁਕਮ ਵਾਪਸ ਹੋ ਸਕਦਾ ਹੈ.\n4. ਨੱਥੀ A ਜਾਂ ਨੱਥੀ C ਦਾ ਹਵਾਲਾ ਹੋਣਾ ਪਰ ਨਾਲ ਨਾ ਲਗਾਈ ਜਾਣਾ. ਹੱਲ: ਹਵਾਲਾ ਦਿੱਤੀ ਨੱਥੀ ਲਗਾਓ ਅਤੇ ਇੰਡੈਕਸ ਦੁਬਾਰਾ ਬਣਾਓ.\n5. ਡੈਸਕ ਨੋਟ: ਕੀ ਸੰਗਰੂਰ ਜਾਂ ਸੁਨਾਮ ਦੀਆਂ ਅਦਾਲਤਾਂ RC ਦੀ ਤਸਦੀਕ ਵਾਹਨ ਪੋਰਟਲ ਪ੍ਰਿੰਟਆਊਟ ਜਾਂ ਜ਼ਿਲ੍ਹਾ ਟ੍ਰਾਂਸਪੋਰਟ ਅਫ਼ਸਰ ਦੀ ਰਿਪੋਰਟ ਰਾਹੀਂ ਮੰਗਦੀਆਂ ਹਨ — PENDING LOCAL VERIFICATION.\n6. ਡੈਸਕ ਨੋਟ: ਰਿਹਾਈ ਤੋਂ ਬਾਅਦ ਸੁਪਰਦਾਰੀ ਹੁਕਮ ਅਤੇ ਸੁਪਰਦਾਰੀਨਾਮੇ ਦੀ ਪ੍ਰਮਾਣਿਤ ਨਕਲ ਰੱਖੋ, ਅਤੇ ਮਾਲਖ਼ਾਨਾ ਰਿਹਾਈ ਇੰਦਰਾਜ ਤੇ ਫ਼ੋਟੋਆਂ ਜਾਂਚੋ — ਸਥਾਨਕ ਮਾਲਖ਼ਾਨਾ ਰਜਿਸਟਰ ਰਿਵਾਜ: PENDING LOCAL VERIFICATION.\n\nਕਾਲਪਨਿਕ ਵਿੱਦਿਅਕ ਨਮੂਨਾ · ਦਾਖ਼ਲ ਕਰਨ ਲਈ ਤਿਆਰ: ਨਹੀਂ\nਖਰੜਾ — ਕਾਨੂੰਨੀ ਤਸਦੀਕ ਬਾਕੀ",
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
    version: 'tpl-v0.6-draft-legal-verification-pending',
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
      "FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE\nDraft — Legal Verification Pending · Matter: MATTER-PB-SYN-001 (Fictional Training File)\n\nPART I — ENGLISH SPECIMEN\n\nTO THE COPYING AGENCY / CRIMINAL AHLMAD, DISTRICT COURTS, SANGRUR (FICTIONAL TRAINING OFFICE)\n(For a record kept at the Sub-Divisional Court, Sunam, the request is addressed to the Copying Agency or Ahlmad there. For records of the High Court of Punjab and Haryana at Chandigarh, the High Court's own copying branch and rules apply.)\n\nIn the matter of: State of Punjab (Fictional Training File) v. Harpreet Singh (Synthetic Accused)\nSYN-FIR No. 000/2026, Police Station City Sangrur (Fictional)\nCourt: Illaqa Magistrate (Judicial), Sangrur (Fictional)\nApplicant: Advocate Junior Learner (Synthetic), counsel for the fictional accused\n\nAPPLICATION FOR INSPECTION OF THE RECORD (MUAINA) AND FOR SUPPLY OF CERTIFIED COPIES\n(Section 404 of the Bharatiya Nagarik Suraksha Sanhita, 2023, corresponding Section 363, Code of Criminal Procedure, 1973, on copies of judgment; Sections 74 to 76 of the Bharatiya Sakshya Adhiniyam, 2023, corresponding Sections 74 to 76, Indian Evidence Act, 1872, on public documents and certified copies; and the Punjab and Haryana High Court Rules and Orders governing inspection and supply of copies in subordinate courts. The exact volume and chapter applicable to criminal copying and inspection is PENDING LOCAL VERIFICATION.)\n\nRespectfully showeth:\n1. That the applicant is counsel for the fictional accused in SYN-FIR No. 000/2026 and is authorised through Annexure B (Synthetic Attachment B — Fictional Vakalatnama).\n2. That the applicant seeks inspection (Muaina) of the judicial record of the fictional matter, in particular the latest simulated zimni order, so that the next step in the training exercise can be prepared accurately.\n3. That the applicant also seeks an urgent certified copy of the latest simulated zimni order in SYN-FIR No. 000/2026, and ordinary certified copies of the following, if they exist in the fictional record:\n   (a) the order framing charge or the notice of accusation;\n   (b) the depositions of prosecution witnesses recorded so far; and\n   (c) the seizure memo referred to in the fictional FIR extract.\n4. That under Section 404 BNSS, 2023, where the accused is sentenced to imprisonment, a copy of the judgment shall be given to him free of cost immediately after pronouncement, and on the application of the accused a certified copy of the judgment, or a translation where practicable, shall be given without delay. Other persons affected by a judgment or order may apply for a copy on payment of the prescribed fee, unless the Court directs otherwise for special reasons.\n5. That under Section 74 BSA, 2023, documents forming the acts or records of the acts of public officers, legislative, judicial and executive, are public documents. Under Section 75 BSA, 2023, all other documents are private. Under Section 76 BSA, 2023, every public officer having the custody of a public document, which any person has a right to inspect, shall give that person on demand a copy of it on payment of the legal fees, together with a certificate written at the foot of such copy.\n6. That the date of this application, the receipt or token number, the date on which the copy is notified as ready, and the date of delivery should be recorded, because the time taken to obtain a certified copy may matter when calculating limitation for an appeal or revision.\n7. That the applicant undertakes to inspect the record only in the manner permitted by the office, not to remove, mark or alter any paper, and to use the copies only for the purposes of the fictional matter.\n8. That, as a fictional training fact, the applicant is counsel for a party to the proceeding. A stranger or third party generally has to show sufficient cause; the local rule on third-party requests is PENDING LOCAL VERIFICATION.\n\nPRAYER\nIt is therefore most respectfully prayed that:\n(a) the applicant may be permitted to inspect the judicial record of SYN-FIR No. 000/2026, including the latest simulated zimni order; and\n(b) an urgent certified copy of the latest simulated zimni order, and ordinary certified copies of the documents listed in paragraph 3, may be supplied to the applicant.\n\nPlace: Sangrur (Fictional)\nDate: (Fictional training date)\nApplicant (Synthetic Counsel)\n\nVERIFICATION AND AFFIDAVIT CHECKLIST\n(i) Annexure B (Vakalatnama) or other proof that the applicant represents a party.\n(ii) Exact description and date of each order or deposition sought; vague requests such as \"whole file\" are often returned.\n(iii) Court name and case or FIR reference written correctly.\n(iv) Affidavit of sufficient cause, if the applicant is a third party — PENDING LOCAL VERIFICATION.\n(v) Record of application date, token number, ready date and delivery date kept by the applicant.\n\nCOMMON FILING / SCRUTINY OBJECTIONS AND COURT-OFFICE DESK NOTES\n1. Document sought not identified by date or description. Cure: specify each document.\n2. Vakalatnama (Annexure B) not produced to show authority. Cure: attach Annexure B.\n3. Urgent copy requested without stating the urgency, such as a pending bail or appeal deadline. Cure: state the reason for urgency.\n4. Applicant not a party and no cause shown. Cure: state the interest and attach an affidavit if required.\n5. Desk note: current per-page copying fees, urgent-copy charges, inspection charges, counter timings and any e-copying facility at Sangrur and Sunam are PENDING LOCAL VERIFICATION; check the official District Court notice board or website.\n6. Desk note: check each certified copy on receipt for the certificate, the copying agency stamps and the dates of application and delivery.\n\nFICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE\nDraft — Legal Verification Pending\n\n————————————————————————\n\nਭਾਗ II — ਪੰਜਾਬੀ ਨਮੂਨਾ\n\nਕਾਲਪਨਿਕ ਵਿੱਦਿਅਕ ਨਮੂਨਾ · ਦਾਖ਼ਲ ਕਰਨ ਲਈ ਤਿਆਰ: ਨਹੀਂ\nਖਰੜਾ — ਕਾਨੂੰਨੀ ਤਸਦੀਕ ਬਾਕੀ\n\nਕਾਪੀ ਏਜੰਸੀ / ਫ਼ੌਜਦਾਰੀ ਅਹਿਲਮਦ, ਜ਼ਿਲ੍ਹਾ ਅਦਾਲਤਾਂ, ਸੰਗਰੂਰ ਨੂੰ (ਕਾਲਪਨਿਕ ਅਭਿਆਸ ਦਫ਼ਤਰ)\n(ਸੁਨਾਮ ਦੀ ਉਪ-ਮੰਡਲ ਅਦਾਲਤ ਵਿੱਚ ਰੱਖੇ ਰਿਕਾਰਡ ਲਈ ਬੇਨਤੀ ਉੱਥੋਂ ਦੀ ਕਾਪੀ ਏਜੰਸੀ ਜਾਂ ਅਹਿਲਮਦ ਨੂੰ ਸੰਬੋਧਿਤ ਕੀਤੀ ਜਾਂਦੀ ਹੈ. ਪੰਜਾਬ ਅਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ, ਚੰਡੀਗੜ੍ਹ ਦੇ ਰਿਕਾਰਡਾਂ ਲਈ ਹਾਈ ਕੋਰਟ ਦੀ ਆਪਣੀ ਕਾਪੀ ਸ਼ਾਖਾ ਅਤੇ ਨਿਯਮ ਲਾਗੂ ਹੁੰਦੇ ਹਨ.)\n\nਮਾਮਲਾ: ਪੰਜਾਬ ਰਾਜ (ਕਾਲਪਨਿਕ ਅਭਿਆਸ ਫ਼ਾਈਲ) ਬਨਾਮ ਹਰਪ੍ਰੀਤ ਸਿੰਘ (ਸਿੰਥੈਟਿਕ ਦੋਸ਼ੀ)\nSYN-FIR ਨੰਬਰ 000/2026, ਥਾਣਾ ਸਿਟੀ ਸੰਗਰੂਰ (ਕਾਲਪਨਿਕ)\nਬਿਨੈਕਾਰ: ਵਕੀਲ ਜੂਨੀਅਰ ਸਿਖਿਆਰਥੀ (ਸਿੰਥੈਟਿਕ), ਕਾਲਪਨਿਕ ਦੋਸ਼ੀ ਦਾ ਵਕੀਲ\n\nਰਿਕਾਰਡ ਦੇ ਮੁਆਇਨੇ ਅਤੇ ਪ੍ਰਮਾਣਿਤ ਨਕਲਾਂ ਦੀ ਸਪਲਾਈ ਲਈ ਅਰਜ਼ੀ\n(ਭਾਰਤੀਆ ਨਾਗਰਿਕ ਸੁਰੱਖਿਆ ਸੰਹਿਤਾ, 2023 ਦੀ ਧਾਰਾ 404, ਪੁਰਾਣੀ ਧਾਰਾ 363, ਫ਼ੌਜਦਾਰੀ ਜ਼ਾਬਤਾ ਸੰਹਿਤਾ, 1973, ਫ਼ੈਸਲੇ ਦੀਆਂ ਨਕਲਾਂ ਬਾਰੇ; ਭਾਰਤੀਆ ਸਾਖਸ਼ਿਆ ਅਧਿਨਿਯਮ, 2023 ਦੀਆਂ ਧਾਰਾਵਾਂ 74 ਤੋਂ 76, ਪੁਰਾਣੀਆਂ ਧਾਰਾਵਾਂ 74 ਤੋਂ 76, ਭਾਰਤੀ ਸਬੂਤ ਐਕਟ, 1872, ਲੋਕ ਦਸਤਾਵੇਜ਼ਾਂ ਅਤੇ ਪ੍ਰਮਾਣਿਤ ਨਕਲਾਂ ਬਾਰੇ; ਅਤੇ ਅਧੀਨ ਅਦਾਲਤਾਂ ਵਿੱਚ ਮੁਆਇਨੇ ਅਤੇ ਨਕਲਾਂ ਦੀ ਸਪਲਾਈ ਬਾਰੇ ਪੰਜਾਬ ਅਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ ਦੇ ਨਿਯਮ ਅਤੇ ਆਦੇਸ਼. ਫ਼ੌਜਦਾਰੀ ਨਕਲਾਂ ਅਤੇ ਮੁਆਇਨੇ ਉੱਤੇ ਲਾਗੂ ਸਹੀ ਜਿਲਦ ਅਤੇ ਅਧਿਆਇ PENDING LOCAL VERIFICATION ਹੈ.)\n\nਸਤਿਕਾਰ ਸਹਿਤ ਬੇਨਤੀ ਹੈ:\n1. ਕਿ ਬਿਨੈਕਾਰ SYN-FIR ਨੰਬਰ 000/2026 ਵਿੱਚ ਕਾਲਪਨਿਕ ਦੋਸ਼ੀ ਦਾ ਵਕੀਲ ਹੈ ਅਤੇ ਨੱਥੀ B (ਸਿੰਥੈਟਿਕ ਨੱਥੀ B — ਕਾਲਪਨਿਕ ਵਕਾਲਤਨਾਮਾ) ਰਾਹੀਂ ਅਧਿਕਾਰਤ ਹੈ.\n2. ਕਿ ਬਿਨੈਕਾਰ ਕਾਲਪਨਿਕ ਮਾਮਲੇ ਦੇ ਨਿਆਂਇਕ ਰਿਕਾਰਡ ਦਾ, ਖ਼ਾਸ ਕਰਕੇ ਨਵੀਨਤਮ ਸਿਮੂਲੇਟਿਡ ਜ਼ਿਮਨੀ ਹੁਕਮ ਦਾ, ਮੁਆਇਨਾ ਕਰਨਾ ਚਾਹੁੰਦਾ ਹੈ, ਤਾਂ ਜੋ ਅਭਿਆਸ ਦਾ ਅਗਲਾ ਕਦਮ ਸਹੀ ਢੰਗ ਨਾਲ ਤਿਆਰ ਕੀਤਾ ਜਾ ਸਕੇ.\n3. ਕਿ ਬਿਨੈਕਾਰ SYN-FIR ਨੰਬਰ 000/2026 ਵਿੱਚ ਨਵੀਨਤਮ ਸਿਮੂਲੇਟਿਡ ਜ਼ਿਮਨੀ ਹੁਕਮ ਦੀ ਤੁਰੰਤ ਪ੍ਰਮਾਣਿਤ ਨਕਲ ਵੀ ਮੰਗਦਾ ਹੈ, ਅਤੇ, ਜੇ ਕਾਲਪਨਿਕ ਰਿਕਾਰਡ ਵਿੱਚ ਮੌਜੂਦ ਹੋਣ, ਹੇਠ ਲਿਖੀਆਂ ਆਮ ਪ੍ਰਮਾਣਿਤ ਨਕਲਾਂ ਮੰਗਦਾ ਹੈ:\n   (ੳ) ਦੋਸ਼ ਤੈਅ ਕਰਨ ਦਾ ਹੁਕਮ ਜਾਂ ਦੋਸ਼ ਦਾ ਨੋਟਿਸ;\n   (ਅ) ਹੁਣ ਤੱਕ ਦਰਜ ਮੁਦੱਈ ਧਿਰ ਦੇ ਗਵਾਹਾਂ ਦੇ ਬਿਆਨ; ਅਤੇ\n   (ੲ) ਕਾਲਪਨਿਕ FIR ਨਕਲ ਵਿੱਚ ਹਵਾਲਾ ਦਿੱਤਾ ਜ਼ਬਤੀ ਮੈਮੋ.\n4. ਕਿ ਧਾਰਾ 404 BNSS, 2023 ਅਨੁਸਾਰ, ਜਿੱਥੇ ਦੋਸ਼ੀ ਨੂੰ ਕੈਦ ਦੀ ਸਜ਼ਾ ਦਿੱਤੀ ਜਾਵੇ, ਉੱਥੇ ਫ਼ੈਸਲਾ ਸੁਣਾਉਣ ਤੋਂ ਤੁਰੰਤ ਬਾਅਦ ਉਸਨੂੰ ਫ਼ੈਸਲੇ ਦੀ ਨਕਲ ਮੁਫ਼ਤ ਦਿੱਤੀ ਜਾਵੇਗੀ, ਅਤੇ ਦੋਸ਼ੀ ਦੀ ਅਰਜ਼ੀ ਉੱਤੇ ਫ਼ੈਸਲੇ ਦੀ ਪ੍ਰਮਾਣਿਤ ਨਕਲ ਬਿਨਾਂ ਦੇਰੀ ਦਿੱਤੀ ਜਾਵੇਗੀ. ਫ਼ੈਸਲੇ ਜਾਂ ਹੁਕਮ ਤੋਂ ਪ੍ਰਭਾਵਿਤ ਹੋਰ ਵਿਅਕਤੀ ਨਿਰਧਾਰਤ ਫ਼ੀਸ ਦੇ ਕੇ ਨਕਲ ਲਈ ਅਰਜ਼ੀ ਦੇ ਸਕਦੇ ਹਨ, ਜਦੋਂ ਤੱਕ ਅਦਾਲਤ ਖ਼ਾਸ ਕਾਰਨਾਂ ਕਰਕੇ ਹੋਰ ਨਿਰਦੇਸ਼ ਨਾ ਦੇਵੇ.\n5. ਕਿ ਧਾਰਾ 74 BSA, 2023 ਅਨੁਸਾਰ, ਵਿਧਾਨਕ, ਨਿਆਂਇਕ ਅਤੇ ਕਾਰਜਕਾਰੀ ਲੋਕ ਅਫ਼ਸਰਾਂ ਦੇ ਕੰਮਾਂ ਜਾਂ ਉਨ੍ਹਾਂ ਦੇ ਕੰਮਾਂ ਦੇ ਰਿਕਾਰਡ ਬਣਾਉਣ ਵਾਲੇ ਦਸਤਾਵੇਜ਼ ਲੋਕ ਦਸਤਾਵੇਜ਼ ਹਨ. ਧਾਰਾ 76 BSA, 2023 ਅਨੁਸਾਰ, ਜਿਸ ਲੋਕ ਦਸਤਾਵੇਜ਼ ਦੀ ਸੰਭਾਲ ਕਿਸੇ ਲੋਕ ਅਫ਼ਸਰ ਕੋਲ ਹੋਵੇ ਅਤੇ ਜਿਸਦੇ ਮੁਆਇਨੇ ਦਾ ਕਿਸੇ ਵਿਅਕਤੀ ਨੂੰ ਹੱਕ ਹੋਵੇ, ਉਹ ਅਫ਼ਸਰ ਮੰਗਣ ਉੱਤੇ ਕਾਨੂੰਨੀ ਫ਼ੀਸ ਲੈ ਕੇ ਉਸ ਵਿਅਕਤੀ ਨੂੰ ਉਸਦੀ ਨਕਲ, ਉਸਦੇ ਹੇਠਾਂ ਲਿਖੇ ਪ੍ਰਮਾਣ-ਪੱਤਰ ਸਮੇਤ, ਦੇਵੇਗਾ.\n6. ਕਿ ਇਸ ਅਰਜ਼ੀ ਦੀ ਮਿਤੀ, ਰਸੀਦ ਜਾਂ ਟੋਕਨ ਨੰਬਰ, ਨਕਲ ਤਿਆਰ ਹੋਣ ਦੀ ਸੂਚਨਾ ਦੀ ਮਿਤੀ, ਅਤੇ ਸਪੁਰਦਗੀ ਦੀ ਮਿਤੀ ਦਰਜ ਕਰਨੀ ਚਾਹੀਦੀ ਹੈ, ਕਿਉਂਕਿ ਅਪੀਲ ਜਾਂ ਨਿਗਰਾਨੀ ਲਈ ਮਿਆਦ ਗਿਣਦੇ ਸਮੇਂ ਪ੍ਰਮਾਣਿਤ ਨਕਲ ਲੈਣ ਵਿੱਚ ਲੱਗਾ ਸਮਾਂ ਮਹੱਤਵਪੂਰਨ ਹੋ ਸਕਦਾ ਹੈ.\n7. ਕਿ ਬਿਨੈਕਾਰ ਵਚਨ ਦਿੰਦਾ ਹੈ ਕਿ ਉਹ ਰਿਕਾਰਡ ਦਾ ਮੁਆਇਨਾ ਸਿਰਫ਼ ਦਫ਼ਤਰ ਵੱਲੋਂ ਮਨਜ਼ੂਰ ਢੰਗ ਨਾਲ ਕਰੇਗਾ, ਕੋਈ ਕਾਗਜ਼ ਨਹੀਂ ਹਟਾਏਗਾ, ਨਿਸ਼ਾਨ ਨਹੀਂ ਲਗਾਏਗਾ ਜਾਂ ਬਦਲੇਗਾ ਨਹੀਂ, ਅਤੇ ਨਕਲਾਂ ਸਿਰਫ਼ ਕਾਲਪਨਿਕ ਮਾਮਲੇ ਦੇ ਮਕਸਦ ਲਈ ਵਰਤੇਗਾ.\n8. ਕਿ ਕਾਲਪਨਿਕ ਅਭਿਆਸ ਤੱਥ ਵਜੋਂ, ਬਿਨੈਕਾਰ ਕਾਰਵਾਈ ਦੀ ਇੱਕ ਧਿਰ ਦਾ ਵਕੀਲ ਹੈ. ਕਿਸੇ ਤੀਜੀ ਧਿਰ ਨੂੰ ਆਮ ਤੌਰ ਉੱਤੇ ਕਾਫ਼ੀ ਕਾਰਨ ਦੱਸਣਾ ਪੈਂਦਾ ਹੈ; ਤੀਜੀ ਧਿਰ ਦੀਆਂ ਬੇਨਤੀਆਂ ਬਾਰੇ ਸਥਾਨਕ ਨਿਯਮ PENDING LOCAL VERIFICATION (ਸਥਾਨਕ ਤਸਦੀਕ ਬਾਕੀ) ਹੈ.\n\nਪ੍ਰਾਰਥਨਾ\nਇਸ ਲਈ ਸਤਿਕਾਰ ਸਹਿਤ ਪ੍ਰਾਰਥਨਾ ਹੈ ਕਿ:\n(ੳ) ਬਿਨੈਕਾਰ ਨੂੰ SYN-FIR ਨੰਬਰ 000/2026 ਦੇ ਨਿਆਂਇਕ ਰਿਕਾਰਡ ਦਾ, ਨਵੀਨਤਮ ਸਿਮੂਲੇਟਿਡ ਜ਼ਿਮਨੀ ਹੁਕਮ ਸਮੇਤ, ਮੁਆਇਨਾ ਕਰਨ ਦੀ ਇਜਾਜ਼ਤ ਦਿੱਤੀ ਜਾਵੇ; ਅਤੇ\n(ਅ) ਬਿਨੈਕਾਰ ਨੂੰ ਨਵੀਨਤਮ ਸਿਮੂਲੇਟਿਡ ਜ਼ਿਮਨੀ ਹੁਕਮ ਦੀ ਤੁਰੰਤ ਪ੍ਰਮਾਣਿਤ ਨਕਲ, ਅਤੇ ਪੈਰ੍ਹਾ 3 ਵਿੱਚ ਦੱਸੇ ਦਸਤਾਵੇਜ਼ਾਂ ਦੀਆਂ ਆਮ ਪ੍ਰਮਾਣਿਤ ਨਕਲਾਂ ਦਿੱਤੀਆਂ ਜਾਣ.\n\nਸਥਾਨ: ਸੰਗਰੂਰ (ਕਾਲਪਨਿਕ)\nਬਿਨੈਕਾਰ (ਸਿੰਥੈਟਿਕ ਵਕੀਲ)\n\nਤਸਦੀਕ ਅਤੇ ਹਲਫ਼ਨਾਮਾ ਜਾਂਚ-ਸੂਚੀ\n(i) ਨੱਥੀ B (ਵਕਾਲਤਨਾਮਾ) ਜਾਂ ਹੋਰ ਸਬੂਤ ਕਿ ਬਿਨੈਕਾਰ ਕਿਸੇ ਧਿਰ ਦੀ ਪੈਰਵੀ ਕਰਦਾ ਹੈ.\n(ii) ਮੰਗੇ ਗਏ ਹਰ ਹੁਕਮ ਜਾਂ ਬਿਆਨ ਦਾ ਸਹੀ ਵੇਰਵਾ ਅਤੇ ਮਿਤੀ; \"ਪੂਰੀ ਫ਼ਾਈਲ\" ਵਰਗੀਆਂ ਅਸਪਸ਼ਟ ਬੇਨਤੀਆਂ ਅਕਸਰ ਵਾਪਸ ਕੀਤੀਆਂ ਜਾਂਦੀਆਂ ਹਨ.\n(iii) ਅਦਾਲਤ ਦਾ ਨਾਮ ਅਤੇ ਕੇਸ ਜਾਂ FIR ਹਵਾਲਾ ਸਹੀ ਲਿਖਿਆ ਹੋਣਾ.\n(iv) ਜੇ ਬਿਨੈਕਾਰ ਤੀਜੀ ਧਿਰ ਹੋਵੇ, ਕਾਫ਼ੀ ਕਾਰਨ ਦਾ ਹਲਫ਼ਨਾਮਾ — PENDING LOCAL VERIFICATION.\n(v) ਬਿਨੈਕਾਰ ਵੱਲੋਂ ਅਰਜ਼ੀ ਦੀ ਮਿਤੀ, ਟੋਕਨ ਨੰਬਰ, ਤਿਆਰ ਹੋਣ ਦੀ ਮਿਤੀ ਅਤੇ ਸਪੁਰਦਗੀ ਦੀ ਮਿਤੀ ਦਾ ਰਿਕਾਰਡ.\n\nਆਮ ਫ਼ਾਈਲਿੰਗ / ਪੜਤਾਲ ਇਤਰਾਜ਼ ਅਤੇ ਅਦਾਲਤੀ ਦਫ਼ਤਰ ਦੇ ਡੈਸਕ ਨੋਟ\n1. ਮੰਗਿਆ ਗਿਆ ਦਸਤਾਵੇਜ਼ ਮਿਤੀ ਜਾਂ ਵੇਰਵੇ ਨਾਲ ਨਾ ਦੱਸਿਆ ਜਾਣਾ. ਹੱਲ: ਹਰ ਦਸਤਾਵੇਜ਼ ਖ਼ਾਸ ਤੌਰ ਉੱਤੇ ਦੱਸੋ.\n2. ਅਧਿਕਾਰ ਦਿਖਾਉਣ ਲਈ ਵਕਾਲਤਨਾਮਾ (ਨੱਥੀ B) ਪੇਸ਼ ਨਾ ਕਰਨਾ. ਹੱਲ: ਨੱਥੀ B ਨਾਲ ਲਗਾਓ.\n3. ਤੁਰੰਤ ਨਕਲ ਦੀ ਮੰਗ, ਪਰ ਤੁਰੰਤ ਲੋੜ ਦਾ ਕਾਰਨ, ਜਿਵੇਂ ਲੰਬਿਤ ਜ਼ਮਾਨਤ ਜਾਂ ਅਪੀਲ ਦੀ ਆਖ਼ਰੀ ਮਿਤੀ, ਨਾ ਦੱਸਣਾ. ਹੱਲ: ਤੁਰੰਤ ਲੋੜ ਦਾ ਕਾਰਨ ਦੱਸੋ.\n4. ਬਿਨੈਕਾਰ ਧਿਰ ਨਾ ਹੋਣਾ ਅਤੇ ਕੋਈ ਕਾਰਨ ਨਾ ਦੱਸਣਾ. ਹੱਲ: ਹਿੱਤ ਦੱਸੋ ਅਤੇ ਜੇ ਲੋੜ ਹੋਵੇ ਹਲਫ਼ਨਾਮਾ ਲਗਾਓ.\n5. ਡੈਸਕ ਨੋਟ: ਸੰਗਰੂਰ ਅਤੇ ਸੁਨਾਮ ਵਿੱਚ ਮੌਜੂਦਾ ਪ੍ਰਤੀ ਪੰਨਾ ਨਕਲ ਫ਼ੀਸ, ਤੁਰੰਤ ਨਕਲ ਦੇ ਖ਼ਰਚੇ, ਮੁਆਇਨਾ ਖ਼ਰਚੇ, ਕਾਊਂਟਰ ਦਾ ਸਮਾਂ ਅਤੇ ਕੋਈ ਈ-ਕਾਪੀ ਸਹੂਲਤ — PENDING LOCAL VERIFICATION; ਜ਼ਿਲ੍ਹਾ ਅਦਾਲਤ ਦੇ ਸਰਕਾਰੀ ਨੋਟਿਸ ਬੋਰਡ ਜਾਂ ਵੈੱਬਸਾਈਟ ਤੋਂ ਜਾਂਚੋ.\n6. ਡੈਸਕ ਨੋਟ: ਹਰ ਪ੍ਰਮਾਣਿਤ ਨਕਲ ਮਿਲਣ ਉੱਤੇ ਪ੍ਰਮਾਣ-ਪੱਤਰ, ਕਾਪੀ ਏਜੰਸੀ ਦੀਆਂ ਮੋਹਰਾਂ ਅਤੇ ਅਰਜ਼ੀ ਤੇ ਸਪੁਰਦਗੀ ਦੀਆਂ ਮਿਤੀਆਂ ਜਾਂਚੋ.\n\nਕਾਲਪਨਿਕ ਵਿੱਦਿਅਕ ਨਮੂਨਾ · ਦਾਖ਼ਲ ਕਰਨ ਲਈ ਤਿਆਰ: ਨਹੀਂ\nਖਰੜਾ — ਕਾਨੂੰਨੀ ਤਸਦੀਕ ਬਾਕੀ",
  },
  {
    id: 'tpl-witnesses',
    familyKey: 'witnesses',
    title: 'Defence Witness List & Summoning Application (Sec. 94 / 266 BNSS)',
    titlePa: 'ਬਚਾਅ ਪੱਖ ਗਵਾਹ ਸੂਚੀ ਅਤੇ ਤਲਬੀ ਅਰਜ਼ੀ',
    titleHi: 'बचाव पक्ष गवाह सूची एवं समन आवेदन',
    availability: 'private-mechanics-fixture',
    commissioningStatus: 'awaiting-legal-review',
    purpose: 'Summon defence witnesses or official police registers (DDR Register II / Malkhana XIX) with diet money.',
    locality: 'Trial Court (Sangrur / Sunam)',
    version: 'tpl-v0.6-draft-legal-verification-pending',
    approvedAnnotations: ['Draft — Legal Verification Pending. Fictional educational specimen; filing-ready: false.', 'Witness expenses follow Sec. 266(3) BNSS (corresponding Sec. 243(3) CrPC); Punjab diet-money schedule and Sangrur / Sunam counter practice: PENDING LOCAL VERIFICATION.', 'Document production relies on Sec. 94 BNSS (corresponding Sec. 91 CrPC); Sessions-trial defence stage is Sec. 256 BNSS (corresponding Sec. 233 CrPC).'],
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
    defaultBodyTemplate:
      "FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE\nDraft — Legal Verification Pending · Matter: MATTER-PB-SYN-001 (Fictional Training File)\n\nPART I — ENGLISH SPECIMEN\n\nIN THE COURT OF THE ILLAQA MAGISTRATE (JUDICIAL), SANGRUR (FICTIONAL TRAINING FORUM)\nState of Punjab (Fictional Training File) v. Harpreet Singh (Synthetic Accused)\nSYN-FIR No. 000/2026 (Fictional Training Fixture — Not a Real Police Record)\n\nAPPLICATION ON BEHALF OF THE FICTIONAL ACCUSED FOR TAKING THE DEFENCE WITNESS LIST ON RECORD AND FOR ISSUE OF PROCESS TO SUMMON DEFENCE WITNESSES AND TO PRODUCE OFFICIAL REGISTERS\n(Section 266, read with Section 94, of the Bharatiya Nagarik Suraksha Sanhita, 2023; corresponding Sections 243 and 91, Code of Criminal Procedure, 1973; for a Sessions trial, see Section 256 BNSS, corresponding Section 233 CrPC)\n\nRespectfully showeth:\n1. That the fictional accused is being tried in the above fictional matter and has been called upon to enter upon his defence. Under Section 266(1) BNSS, 2023, the accused shall then be called upon to enter upon his defence and produce his evidence, and if the accused puts in any written statement, the Magistrate shall file it with the record.\n2. That the fictional accused submits the following defence witness list for the record of this training exercise:\n   (a) DW-1 — fictional official custodian of the station daily diary record (training label: Register II), to produce the relevant fictional entry;\n   (b) DW-2 — fictional Malkhana custodian (training label: Register XIX), to produce the fictional property-register entry connected with the seizure extract in Annexure A;\n   (c) DW-3 — fictional private witness of the defence, to depose on facts within his or her knowledge.\n3. That under Section 266(2) BNSS, 2023, if the accused, after entering upon his defence, applies to the Magistrate to issue any process for compelling the attendance of any witness for examination or cross-examination, or the production of any document or other thing, the Magistrate shall issue such process unless he considers that the application should be refused on the ground that it is made for the purpose of vexation or delay or for defeating the ends of justice, and such ground shall be recorded in writing. The fictional accused states that this application is made bona fide and not for any such purpose.\n4. That the proviso to Section 266(2) BNSS, 2023 provides that where the accused has cross-examined, or had the opportunity of cross-examining, any witness before entering on his defence, the attendance of such witness shall not be compelled under this section unless the Magistrate is satisfied that it is necessary for the ends of justice. None of the witnesses listed above is a prosecution witness already cross-examined in this fictional matter.\n5. That under Section 266(3) BNSS, 2023, the Magistrate may, before summoning any witness on an application under sub-section (2), require that the reasonable expenses incurred by the witness in attending for the purposes of the trial be deposited in Court. The fictional accused is ready to deposit such reasonable expenses as the Court may direct. The amount, mode of deposit and any local diet-money practice at the Sangrur or Sunam trial courts are PENDING LOCAL VERIFICATION; no figure is stated in this specimen.\n6. That for production of the fictional official registers, Section 94(1) BNSS, 2023 provides that whenever any Court considers that the production of any document or other thing is necessary or desirable for the purposes of any inquiry, trial or other proceeding, such Court may issue a summons to the person in whose possession or power such document or thing is believed to be, requiring him to attend and produce it, or to produce it, at the time and place stated in the summons. Under Section 94(2), a person required merely to produce a document or thing is deemed to have complied if he causes it to be produced instead of attending personally.\n7. That the corresponding provisions under the Code of Criminal Procedure, 1973 are: Section 243 (evidence for defence in a warrant-case), Section 233 (entering upon defence in a Sessions trial) and Section 91 (summons to produce document or other thing). In a Sessions trial, the corresponding BNSS provision is Section 256(3), under which, if the accused applies for process to compel attendance of any witness or production of any document or thing, the Judge shall issue such process unless, for reasons to be recorded, the application is refused on the ground of vexation, delay or defeating the ends of justice.\n8. That the local numbering and description of police registers, the format of the defence witness list, and the counter practice for receiving such applications at Sangrur and Sunam are PENDING LOCAL VERIFICATION.\n9. That counsel for the fictional accused relies on the fictional FIR and seizure extract in Annexure A (Synthetic Attachment A).\n\nPRAYER\nIt is therefore most respectfully prayed that this Hon'ble Court may be pleased to:\n(a) take the defence witness list of the fictional accused on record;\n(b) issue process to summon DW-1, DW-2 and DW-3, and to direct production of the fictional registers referred to above, under Section 266 read with Section 94 BNSS, 2023;\n(c) pass any other order deemed fit in this fictional training exercise.\n\nPlace: Sangrur (Fictional)\nDate: (Fictional training date)\nCounsel for the Fictional Accused\nVerification: The contents of this fictional specimen are training facts only.\n\nFICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE\n\n————————————————————————\n\nਭਾਗ II — ਪੰਜਾਬੀ ਨਮੂਨਾ\n\nਕਾਲਪਨਿਕ ਵਿੱਦਿਅਕ ਨਮੂਨਾ · ਦਾਖ਼ਲ ਕਰਨ ਲਈ ਤਿਆਰ: ਨਹੀਂ\nਖਰੜਾ — ਕਾਨੂੰਨੀ ਤਸਦੀਕ ਬਾਕੀ\n\nਇਲਾਕਾ ਮੈਜਿਸਟ੍ਰੇਟ (ਜੁਡੀਸ਼ੀਅਲ), ਸੰਗਰੂਰ ਦੀ ਅਦਾਲਤ ਵਿੱਚ (ਕਾਲਪਨਿਕ ਅਭਿਆਸ ਫੋਰਮ)\nਪੰਜਾਬ ਰਾਜ (ਕਾਲਪਨਿਕ ਅਭਿਆਸ ਫ਼ਾਈਲ) ਬਨਾਮ ਹਰਪ੍ਰੀਤ ਸਿੰਘ (ਸਿੰਥੈਟਿਕ ਦੋਸ਼ੀ)\nSYN-FIR ਨੰਬਰ 000/2026 (ਕਾਲਪਨਿਕ ਅਭਿਆਸ ਨਮੂਨਾ)\n\nਕਾਲਪਨਿਕ ਦੋਸ਼ੀ ਵੱਲੋਂ ਬਚਾਅ ਪੱਖ ਦੀ ਗਵਾਹ ਸੂਚੀ ਰਿਕਾਰਡ ਉੱਤੇ ਲੈਣ ਅਤੇ ਬਚਾਅ ਪੱਖ ਦੇ ਗਵਾਹਾਂ ਨੂੰ ਤਲਬ ਕਰਨ ਤੇ ਸਰਕਾਰੀ ਰਜਿਸਟਰ ਪੇਸ਼ ਕਰਵਾਉਣ ਲਈ ਪ੍ਰਕਿਰਿਆ ਜਾਰੀ ਕਰਨ ਦੀ ਅਰਜ਼ੀ\n(ਭਾਰਤੀਆ ਨਾਗਰਿਕ ਸੁਰੱਖਿਆ ਸੰਹਿਤਾ, 2023 ਦੀ ਧਾਰਾ 266, ਧਾਰਾ 94 ਨਾਲ ਪੜ੍ਹੀ ਜਾਵੇ; ਪੁਰਾਣੀਆਂ ਧਾਰਾਵਾਂ 243 ਅਤੇ 91, ਫ਼ੌਜਦਾਰੀ ਜ਼ਾਬਤਾ ਸੰਹਿਤਾ, 1973)\n\nਸਤਿਕਾਰ ਸਹਿਤ ਬੇਨਤੀ ਹੈ:\n1. ਕਿ ਕਾਲਪਨਿਕ ਦੋਸ਼ੀ ਨੂੰ ਆਪਣਾ ਬਚਾਅ ਸ਼ੁਰੂ ਕਰਨ ਅਤੇ ਆਪਣਾ ਸਬੂਤ ਪੇਸ਼ ਕਰਨ ਲਈ ਕਿਹਾ ਗਿਆ ਹੈ. ਧਾਰਾ 266(1) BNSS, 2023 ਅਨੁਸਾਰ, ਜੇ ਦੋਸ਼ੀ ਕੋਈ ਲਿਖਤੀ ਬਿਆਨ ਦਿੰਦਾ ਹੈ ਤਾਂ ਮੈਜਿਸਟ੍ਰੇਟ ਉਸਨੂੰ ਰਿਕਾਰਡ ਨਾਲ ਨੱਥੀ ਕਰੇਗਾ.\n2. ਕਿ ਕਾਲਪਨਿਕ ਦੋਸ਼ੀ ਇਸ ਅਭਿਆਸ ਲਈ ਹੇਠ ਲਿਖੀ ਬਚਾਅ ਪੱਖ ਗਵਾਹ ਸੂਚੀ ਪੇਸ਼ ਕਰਦਾ ਹੈ: DW-1 — ਥਾਣੇ ਦੇ ਰੋਜ਼ਨਾਮਚੇ ਦਾ ਕਾਲਪਨਿਕ ਸਰਕਾਰੀ ਰਖਵਾਲਾ (ਅਭਿਆਸ ਨਾਮ: ਰਜਿਸਟਰ II); DW-2 — ਕਾਲਪਨਿਕ ਮਾਲਖ਼ਾਨਾ ਰਖਵਾਲਾ (ਅਭਿਆਸ ਨਾਮ: ਰਜਿਸਟਰ XIX); DW-3 — ਬਚਾਅ ਪੱਖ ਦਾ ਕਾਲਪਨਿਕ ਨਿੱਜੀ ਗਵਾਹ.\n3. ਕਿ ਧਾਰਾ 266(2) BNSS, 2023 ਅਨੁਸਾਰ, ਜੇ ਦੋਸ਼ੀ ਬਚਾਅ ਸ਼ੁਰੂ ਕਰਨ ਤੋਂ ਬਾਅਦ ਕਿਸੇ ਗਵਾਹ ਦੀ ਹਾਜ਼ਰੀ ਲਈ ਜਾਂ ਕਿਸੇ ਦਸਤਾਵੇਜ਼ ਜਾਂ ਹੋਰ ਚੀਜ਼ ਨੂੰ ਪੇਸ਼ ਕਰਵਾਉਣ ਲਈ ਪ੍ਰਕਿਰਿਆ ਜਾਰੀ ਕਰਨ ਦੀ ਅਰਜ਼ੀ ਦਿੰਦਾ ਹੈ, ਤਾਂ ਮੈਜਿਸਟ੍ਰੇਟ ਅਜਿਹੀ ਪ੍ਰਕਿਰਿਆ ਜਾਰੀ ਕਰੇਗਾ, ਜਦੋਂ ਤੱਕ ਉਹ ਇਹ ਨਾ ਸਮਝੇ ਕਿ ਅਰਜ਼ੀ ਤੰਗ ਕਰਨ, ਦੇਰੀ ਕਰਨ ਜਾਂ ਨਿਆਂ ਦੇ ਉਦੇਸ਼ਾਂ ਨੂੰ ਹਰਾਉਣ ਲਈ ਦਿੱਤੀ ਗਈ ਹੈ; ਅਜਿਹਾ ਕਾਰਨ ਲਿਖਤੀ ਰੂਪ ਵਿੱਚ ਦਰਜ ਕੀਤਾ ਜਾਵੇਗਾ. ਇਹ ਕਾਲਪਨਿਕ ਅਰਜ਼ੀ ਨੇਕ-ਨੀਤੀ ਨਾਲ ਦਿੱਤੀ ਗਈ ਹੈ.\n4. ਕਿ ਧਾਰਾ 266(3) BNSS, 2023 ਅਨੁਸਾਰ ਮੈਜਿਸਟ੍ਰੇਟ ਗਵਾਹ ਨੂੰ ਤਲਬ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਗਵਾਹ ਦੇ ਮੁਕੱਦਮੇ ਵਿੱਚ ਹਾਜ਼ਰ ਹੋਣ ਦੇ ਵਾਜਬ ਖ਼ਰਚੇ ਅਦਾਲਤ ਵਿੱਚ ਜਮ੍ਹਾਂ ਕਰਵਾਉਣ ਦੀ ਮੰਗ ਕਰ ਸਕਦਾ ਹੈ. ਕਾਲਪਨਿਕ ਦੋਸ਼ੀ ਅਦਾਲਤ ਵੱਲੋਂ ਨਿਰਦੇਸ਼ਿਤ ਵਾਜਬ ਖ਼ਰਚਾ ਜਮ੍ਹਾਂ ਕਰਵਾਉਣ ਲਈ ਤਿਆਰ ਹੈ. ਸੰਗਰੂਰ ਜਾਂ ਸੁਨਾਮ ਦੀਆਂ ਅਦਾਲਤਾਂ ਵਿੱਚ ਰਕਮ, ਜਮ੍ਹਾਂ ਕਰਨ ਦਾ ਤਰੀਕਾ ਅਤੇ ਸਥਾਨਕ ਖ਼ੁਰਾਕ-ਖ਼ਰਚਾ ਰਿਵਾਜ PENDING LOCAL VERIFICATION (ਸਥਾਨਕ ਤਸਦੀਕ ਬਾਕੀ) ਹਨ.\n5. ਕਿ ਕਾਲਪਨਿਕ ਸਰਕਾਰੀ ਰਜਿਸਟਰ ਪੇਸ਼ ਕਰਵਾਉਣ ਲਈ ਧਾਰਾ 94(1) BNSS, 2023 ਅਦਾਲਤ ਨੂੰ ਉਸ ਵਿਅਕਤੀ ਨੂੰ ਸੰਮਨ ਜਾਰੀ ਕਰਨ ਦਾ ਅਧਿਕਾਰ ਦਿੰਦੀ ਹੈ ਜਿਸਦੇ ਕਬਜ਼ੇ ਜਾਂ ਅਧਿਕਾਰ ਵਿੱਚ ਉਹ ਦਸਤਾਵੇਜ਼ ਜਾਂ ਚੀਜ਼ ਹੋਣ ਦਾ ਵਿਸ਼ਵਾਸ ਹੋਵੇ.\n6. ਕਿ ਫ਼ੌਜਦਾਰੀ ਜ਼ਾਬਤਾ ਸੰਹਿਤਾ, 1973 ਦੀਆਂ ਸੰਬੰਧਿਤ ਧਾਰਾਵਾਂ ਹਨ: ਧਾਰਾ 243, ਧਾਰਾ 233 (ਸੈਸ਼ਨ ਮੁਕੱਦਮੇ ਵਿੱਚ ਬਚਾਅ ਸ਼ੁਰੂ ਕਰਨਾ; BNSS ਵਿੱਚ ਧਾਰਾ 256) ਅਤੇ ਧਾਰਾ 91.\n7. ਕਿ ਪੁਲਿਸ ਰਜਿਸਟਰਾਂ ਦੀ ਸਥਾਨਕ ਨੰਬਰਿੰਗ, ਗਵਾਹ ਸੂਚੀ ਦਾ ਰੂਪ ਅਤੇ ਸੰਗਰੂਰ ਤੇ ਸੁਨਾਮ ਵਿੱਚ ਕਾਊਂਟਰ ਦਾ ਰਿਵਾਜ PENDING LOCAL VERIFICATION ਹਨ.\n8. ਕਿ ਕਾਲਪਨਿਕ ਦੋਸ਼ੀ ਦਾ ਵਕੀਲ ਨੱਥੀ A (ਸਿੰਥੈਟਿਕ ਨੱਥੀ A) ਉੱਤੇ ਨਿਰਭਰ ਕਰਦਾ ਹੈ.\n\nਪ੍ਰਾਰਥਨਾ\nਇਸ ਲਈ ਸਤਿਕਾਰ ਸਹਿਤ ਪ੍ਰਾਰਥਨਾ ਹੈ ਕਿ ਇਹ ਮਾਣਯੋਗ ਅਦਾਲਤ ਕਿਰਪਾ ਕਰਕੇ:\n(ੳ) ਕਾਲਪਨਿਕ ਦੋਸ਼ੀ ਦੀ ਬਚਾਅ ਪੱਖ ਗਵਾਹ ਸੂਚੀ ਰਿਕਾਰਡ ਉੱਤੇ ਲਵੇ;\n(ਅ) ਧਾਰਾ 266 ਨਾਲ ਪੜ੍ਹੀ ਗਈ ਧਾਰਾ 94 BNSS, 2023 ਅਧੀਨ DW-1, DW-2 ਅਤੇ DW-3 ਨੂੰ ਤਲਬ ਕਰਨ ਅਤੇ ਉਪਰੋਕਤ ਕਾਲਪਨਿਕ ਰਜਿਸਟਰ ਪੇਸ਼ ਕਰਵਾਉਣ ਦੀ ਪ੍ਰਕਿਰਿਆ ਜਾਰੀ ਕਰੇ;\n(ੲ) ਇਸ ਕਾਲਪਨਿਕ ਅਭਿਆਸ ਵਿੱਚ ਕੋਈ ਹੋਰ ਢੁਕਵਾਂ ਹੁਕਮ ਪਾਸ ਕਰੇ.\n\nਸਥਾਨ: ਸੰਗਰੂਰ (ਕਾਲਪਨਿਕ)\nਕਾਲਪਨਿਕ ਦੋਸ਼ੀ ਦਾ ਵਕੀਲ\n\nਕਾਲਪਨਿਕ ਵਿੱਦਿਅਕ ਨਮੂਨਾ · ਦਾਖ਼ਲ ਕਰਨ ਲਈ ਤਿਆਰ: ਨਹੀਂ\n\n————————————————————————\n\nPART III — VERIFICATION / AFFIDAVIT CHECKLIST AND FILING NOTES (ENRICHMENT)\nDraft — Legal Verification Pending\n\nVERIFICATION AND AFFIDAVIT CHECKLIST — defence witness list and summons application\n(i) Verification at the foot of the application that the witness list and the reasons for summoning are true to the fictional accused and the training record.\n(ii) Complete particulars of each defence witness (name, parentage, address) so that process can be issued; incomplete addresses are a common cause of unserved summons.\n(iii) For official witnesses, the exact register or record to be produced, identified by its description and the relevant period.\n(iv) Annexure A attached whenever cited, to connect the Malkhana register request with the seizure extract.\n(v) Deposit of witness expenses, if directed under Section 266(3) BNSS, 2023; amount and mode: PENDING LOCAL VERIFICATION.\n\nCOMMON FILING / SCRUTINY OBJECTIONS AND COURT-OFFICE DESK NOTES\n1. Defence witness list filed without particulars or addresses. Cure: complete the list.\n2. Annexure A cited but not attached. Cure: attach Annexure A and regenerate the index.\n3. Application filed before the accused is called upon to enter upon his defence. Cure: check the stage from the zimni orders.\n4. Request to recall a prosecution witness already cross-examined, without showing why it is necessary for the ends of justice. Cure: address the proviso to Section 266(2) BNSS.\n5. Desk note: the form of the defence list, process-fee practice and the local register numbering at Sangrur and Sunam are PENDING LOCAL VERIFICATION.\n\nFICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE\nDraft — Legal Verification Pending\n\nਭਾਗ III — ਤਸਦੀਕ / ਹਲਫ਼ਨਾਮਾ ਜਾਂਚ-ਸੂਚੀ ਅਤੇ ਫ਼ਾਈਲਿੰਗ ਨੋਟ\n\nਤਸਦੀਕ ਅਤੇ ਹਲਫ਼ਨਾਮਾ ਜਾਂਚ-ਸੂਚੀ\n(i) ਅਰਜ਼ੀ ਦੇ ਅੰਤ ਵਿੱਚ ਤਸਦੀਕ ਕਿ ਗਵਾਹ ਸੂਚੀ ਅਤੇ ਤਲਬ ਕਰਨ ਦੇ ਕਾਰਨ ਕਾਲਪਨਿਕ ਦੋਸ਼ੀ ਅਤੇ ਅਭਿਆਸ ਰਿਕਾਰਡ ਅਨੁਸਾਰ ਸਹੀ ਹਨ.\n(ii) ਹਰ ਬਚਾਅ ਗਵਾਹ ਦੇ ਪੂਰੇ ਵੇਰਵੇ (ਨਾਮ, ਪਿਤਾ ਦਾ ਨਾਮ, ਪਤਾ), ਤਾਂ ਜੋ ਪ੍ਰਕਿਰਿਆ ਜਾਰੀ ਹੋ ਸਕੇ; ਅਧੂਰੇ ਪਤੇ ਸੰਮਨ ਦੀ ਤਾਮੀਲ ਨਾ ਹੋਣ ਦਾ ਆਮ ਕਾਰਨ ਹਨ.\n(iii) ਸਰਕਾਰੀ ਗਵਾਹਾਂ ਲਈ, ਪੇਸ਼ ਕੀਤਾ ਜਾਣ ਵਾਲਾ ਸਹੀ ਰਜਿਸਟਰ ਜਾਂ ਰਿਕਾਰਡ, ਉਸਦੇ ਵੇਰਵੇ ਅਤੇ ਸੰਬੰਧਿਤ ਸਮੇਂ ਨਾਲ.\n(iv) ਨੱਥੀ A ਜਦੋਂ ਵੀ ਹਵਾਲਾ ਦਿੱਤਾ ਜਾਵੇ ਨਾਲ ਲਗਾਈ ਜਾਵੇ.\n(v) ਜੇ ਧਾਰਾ 266(3) BNSS, 2023 ਅਧੀਨ ਨਿਰਦੇਸ਼ ਹੋਵੇ, ਗਵਾਹਾਂ ਦੇ ਖ਼ਰਚੇ ਜਮ੍ਹਾਂ ਕਰਨਾ; ਰਕਮ ਅਤੇ ਤਰੀਕਾ: PENDING LOCAL VERIFICATION (ਸਥਾਨਕ ਤਸਦੀਕ ਬਾਕੀ).\n\nਆਮ ਫ਼ਾਈਲਿੰਗ / ਪੜਤਾਲ ਇਤਰਾਜ਼ ਅਤੇ ਅਦਾਲਤੀ ਦਫ਼ਤਰ ਦੇ ਡੈਸਕ ਨੋਟ\n1. ਬਚਾਅ ਗਵਾਹ ਸੂਚੀ ਬਿਨਾਂ ਵੇਰਵਿਆਂ ਜਾਂ ਪਤਿਆਂ ਦੇ ਦਾਖ਼ਲ ਹੋਣਾ. ਹੱਲ: ਸੂਚੀ ਪੂਰੀ ਕਰੋ.\n2. ਨੱਥੀ A ਦਾ ਹਵਾਲਾ ਹੋਣਾ ਪਰ ਨਾਲ ਨਾ ਲਗਾਈ ਜਾਣਾ. ਹੱਲ: ਨੱਥੀ A ਲਗਾਓ ਅਤੇ ਇੰਡੈਕਸ ਦੁਬਾਰਾ ਬਣਾਓ.\n3. ਦੋਸ਼ੀ ਨੂੰ ਬਚਾਅ ਸ਼ੁਰੂ ਕਰਨ ਲਈ ਕਹੇ ਜਾਣ ਤੋਂ ਪਹਿਲਾਂ ਅਰਜ਼ੀ ਦਾਖ਼ਲ ਹੋਣਾ. ਹੱਲ: ਜ਼ਿਮਨੀ ਹੁਕਮਾਂ ਤੋਂ ਪੜਾਅ ਜਾਂਚੋ.\n4. ਪਹਿਲਾਂ ਹੀ ਜਿਰ੍ਹਾ ਕੀਤੇ ਮੁਦੱਈ ਗਵਾਹ ਨੂੰ ਮੁੜ ਤਲਬ ਕਰਨ ਦੀ ਬੇਨਤੀ, ਬਿਨਾਂ ਇਹ ਦੱਸੇ ਕਿ ਨਿਆਂ ਲਈ ਇਹ ਕਿਉਂ ਲੋੜੀਂਦਾ ਹੈ. ਹੱਲ: ਧਾਰਾ 266(2) BNSS ਦੀ ਸ਼ਰਤ ਬਾਰੇ ਦੱਸੋ.\n5. ਡੈਸਕ ਨੋਟ: ਸੰਗਰੂਰ ਅਤੇ ਸੁਨਾਮ ਵਿੱਚ ਬਚਾਅ ਸੂਚੀ ਦਾ ਰੂਪ, ਪ੍ਰਕਿਰਿਆ ਫ਼ੀਸ ਦਾ ਰਿਵਾਜ ਅਤੇ ਰਜਿਸਟਰਾਂ ਦੀ ਸਥਾਨਕ ਨੰਬਰਿੰਗ PENDING LOCAL VERIFICATION ਹਨ.\n\nਕਾਲਪਨਿਕ ਵਿੱਦਿਅਕ ਨਮੂਨਾ · ਦਾਖ਼ਲ ਕਰਨ ਲਈ ਤਿਆਰ: ਨਹੀਂ\nਖਰੜਾ — ਕਾਨੂੰਨੀ ਤਸਦੀਕ ਬਾਕੀ",
  },
  {
    id: 'tpl-compounding',
    familyKey: 'compounding',
    title: 'Compounding Application (Sec. 359 BNSS / Sec. 320 CrPC)',
    titlePa: 'ਰਾਜ਼ੀਨਾਮਾ / ਸਮਝੌਤਾ ਅਰਜ਼ੀ (ਧਾਰਾ 359 BNSS)',
    titleHi: 'शमन / समझौता आवेदन (धारा 359 BNSS)',
    availability: 'private-mechanics-fixture',
    commissioningStatus: 'awaiting-legal-review',
    purpose: 'Joint compromise/compounding petition for compoundable offences (separate from HC quashing for non-compoundable offences).',
    locality: 'Magisterial / Sessions Court',
    version: 'tpl-v0.6-draft-legal-verification-pending',
    approvedAnnotations: ['Draft — Legal Verification Pending. Fictional educational specimen; filing-ready: false.', 'Specimen separates Sec. 359(1) BNSS (first Table, without Court permission) from Sec. 359(2) BNSS (second Table, with Court permission); corresponding provision Sec. 320 CrPC.', 'Compromise-deed format and statement-recording practice at Sangrur / Sunam: PENDING LOCAL VERIFICATION.'],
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
    defaultBodyTemplate:
      "FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE\nDraft — Legal Verification Pending · Matter: MATTER-PB-SYN-001 (Fictional Training File)\n\nPART I — ENGLISH SPECIMEN\n\nIN THE COURT OF THE JUDICIAL MAGISTRATE FIRST CLASS, SANGRUR (FICTIONAL TRAINING FORUM)\nState of Punjab (Fictional Training File) v. Harpreet Singh (Synthetic Accused)\nSYN-FIR No. 000/2026 (Fictional Training Fixture — Not a Real Police Record)\n\nJOINT APPLICATION BY THE FICTIONAL COMPLAINANT AND THE FICTIONAL ACCUSED FOR COMPOUNDING OF A COMPOUNDABLE OFFENCE\n(Section 359 of the Bharatiya Nagarik Suraksha Sanhita, 2023; corresponding Section 320, Code of Criminal Procedure, 1973)\n\nRespectfully showeth:\n1. That the fictional complainant and the fictional accused jointly submit that they have, of their own free will and without any pressure, resolved their dispute in this fictional training matter, and seek permission to compound the offence only if it is one that Section 359 BNSS, 2023 permits to be compounded.\n2. That under Section 359(1) BNSS, 2023, the offences punishable under the sections of the Bharatiya Nyaya Sanhita, 2023 specified in the first two columns of the Table following that sub-section may be compounded by the persons mentioned in the third column of that Table. This first Table covers compounding without the permission of the Court. For example, voluntarily causing hurt under Section 115(2) BNS may be compounded by the person to whom the hurt is caused, and criminal intimidation under Section 351(2) or 351(3) BNS by the person intimidated.\n3. That under Section 359(2) BNSS, 2023, the offences specified in the Table following that sub-section may be compounded by the persons mentioned in its third column only with the permission of the Court before which any prosecution for such offence is pending. For example, voluntarily causing grievous hurt under Section 117(2) BNS, and cheating and dishonestly inducing delivery of property under Section 318(4) BNS, fall in this second Table.\n4. That the joint applicants must first identify the exact offence and BNS section charged in the fictional matter and check in which Table, if any, it appears, and who is the person competent to compound it. An offence not listed in either Table cannot be compounded, because Section 359(9) provides that no offence shall be compounded except as provided by this section. Where the offence is non-compoundable, a compromise may be relevant only before the High Court in an appropriate proceeding, which is outside the scope of this trial-court specimen.\n5. That under Section 359(3), when an offence is compoundable, its abetment, or an attempt to commit it (when such attempt is itself an offence), may be compounded in like manner.\n6. That under Section 359(5), when the accused has been committed for trial, or when he has been convicted and an appeal is pending, no composition shall be allowed without the leave of the Court to which he is committed or before which the appeal is to be heard. Under Section 359(7), no offence shall be compounded if the accused is, by reason of a previous conviction, liable to enhanced punishment or to a punishment of a different kind for such offence. The joint applicants state, as a fictional training fact, that neither situation arises here.\n7. That under Section 359(8), the composition of an offence under this section shall have the effect of an acquittal of the accused with whom the offence has been compounded.\n8. That the joint applicants request that the Court record their statements to satisfy itself that the compromise is voluntary. The format of the compromise deed, the manner of recording statements, and any counter practice at Sangrur or Sunam are PENDING LOCAL VERIFICATION.\n9. That counsel's authority is represented by Annexure B (Synthetic Attachment B — Fictional Vakalatnama).\n10. That the corresponding provision under the Code of Criminal Procedure, 1973 is Section 320.\n\nPRAYER\nIt is therefore most respectfully prayed that this Hon'ble Court may be pleased to:\n(a) take this joint compounding application on record;\n(b) where the offence falls under Section 359(2) BNSS, 2023, grant permission to compound it;\n(c) record the voluntary statements of the fictional complainant and the fictional accused;\n(d) compound the offence and acquit the fictional accused in terms of Section 359(8) BNSS, 2023.\n\nPlace: Sangrur (Fictional)\nDate: (Fictional training date)\nFictional Complainant                         Fictional Accused\nCounsel for the Joint Applicants\n\nFICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE\n\n————————————————————————\n\nਭਾਗ II — ਪੰਜਾਬੀ ਨਮੂਨਾ\n\nਕਾਲਪਨਿਕ ਵਿੱਦਿਅਕ ਨਮੂਨਾ · ਦਾਖ਼ਲ ਕਰਨ ਲਈ ਤਿਆਰ: ਨਹੀਂ\nਖਰੜਾ — ਕਾਨੂੰਨੀ ਤਸਦੀਕ ਬਾਕੀ\n\nਨਿਆਂਇਕ ਮੈਜਿਸਟ੍ਰੇਟ ਪਹਿਲੀ ਸ਼੍ਰੇਣੀ, ਸੰਗਰੂਰ ਦੀ ਅਦਾਲਤ ਵਿੱਚ (ਕਾਲਪਨਿਕ ਅਭਿਆਸ ਫੋਰਮ)\nਪੰਜਾਬ ਰਾਜ (ਕਾਲਪਨਿਕ ਅਭਿਆਸ ਫ਼ਾਈਲ) ਬਨਾਮ ਹਰਪ੍ਰੀਤ ਸਿੰਘ (ਸਿੰਥੈਟਿਕ ਦੋਸ਼ੀ)\n\nਕਾਲਪਨਿਕ ਸ਼ਿਕਾਇਤਕਰਤਾ ਅਤੇ ਕਾਲਪਨਿਕ ਦੋਸ਼ੀ ਵੱਲੋਂ ਸਮਝੌਤਾਯੋਗ ਅਪਰਾਧ ਦੇ ਰਾਜ਼ੀਨਾਮੇ (ਸਮਝੌਤੇ) ਲਈ ਸਾਂਝੀ ਅਰਜ਼ੀ\n(ਭਾਰਤੀਆ ਨਾਗਰਿਕ ਸੁਰੱਖਿਆ ਸੰਹਿਤਾ, 2023 ਦੀ ਧਾਰਾ 359; ਪੁਰਾਣੀ ਧਾਰਾ 320, ਫ਼ੌਜਦਾਰੀ ਜ਼ਾਬਤਾ ਸੰਹਿਤਾ, 1973)\n\nਸਤਿਕਾਰ ਸਹਿਤ ਬੇਨਤੀ ਹੈ:\n1. ਕਿ ਕਾਲਪਨਿਕ ਸ਼ਿਕਾਇਤਕਰਤਾ ਅਤੇ ਕਾਲਪਨਿਕ ਦੋਸ਼ੀ ਨੇ ਆਪਣੀ ਮਰਜ਼ੀ ਨਾਲ, ਬਿਨਾਂ ਕਿਸੇ ਦਬਾਅ ਦੇ, ਇਸ ਕਾਲਪਨਿਕ ਅਭਿਆਸ ਮਾਮਲੇ ਵਿੱਚ ਆਪਣਾ ਝਗੜਾ ਨਿਪਟਾ ਲਿਆ ਹੈ, ਅਤੇ ਸਿਰਫ਼ ਉਸ ਹਾਲਤ ਵਿੱਚ ਰਾਜ਼ੀਨਾਮੇ ਦੀ ਇਜਾਜ਼ਤ ਮੰਗਦੇ ਹਨ ਜੇ ਅਪਰਾਧ ਧਾਰਾ 359 BNSS, 2023 ਅਧੀਨ ਸਮਝੌਤਾਯੋਗ ਹੋਵੇ.\n2. ਕਿ ਧਾਰਾ 359(1) BNSS, 2023 ਅਨੁਸਾਰ, ਉਸ ਉਪ-ਧਾਰਾ ਤੋਂ ਬਾਅਦ ਦਿੱਤੀ ਸਾਰਣੀ ਦੇ ਪਹਿਲੇ ਦੋ ਖ਼ਾਨਿਆਂ ਵਿੱਚ ਦੱਸੇ ਅਪਰਾਧ, ਤੀਜੇ ਖ਼ਾਨੇ ਵਿੱਚ ਦੱਸੇ ਵਿਅਕਤੀਆਂ ਵੱਲੋਂ ਅਦਾਲਤ ਦੀ ਇਜਾਜ਼ਤ ਤੋਂ ਬਿਨਾਂ ਸਮਝੌਤਾ ਕੀਤੇ ਜਾ ਸਕਦੇ ਹਨ. ਉਦਾਹਰਨ ਵਜੋਂ, ਧਾਰਾ 115(2) BNS ਅਧੀਨ ਸਵੈ-ਇੱਛਤ ਸੱਟ ਦਾ ਰਾਜ਼ੀਨਾਮਾ ਉਹ ਵਿਅਕਤੀ ਕਰ ਸਕਦਾ ਹੈ ਜਿਸਨੂੰ ਸੱਟ ਲੱਗੀ ਹੈ.\n3. ਕਿ ਧਾਰਾ 359(2) BNSS, 2023 ਅਨੁਸਾਰ, ਉਸ ਉਪ-ਧਾਰਾ ਤੋਂ ਬਾਅਦ ਦਿੱਤੀ ਸਾਰਣੀ ਦੇ ਅਪਰਾਧ ਸਿਰਫ਼ ਉਸ ਅਦਾਲਤ ਦੀ ਇਜਾਜ਼ਤ ਨਾਲ ਸਮਝੌਤਾ ਕੀਤੇ ਜਾ ਸਕਦੇ ਹਨ ਜਿੱਥੇ ਮੁਕੱਦਮਾ ਲੰਬਿਤ ਹੈ. ਉਦਾਹਰਨ ਵਜੋਂ, ਧਾਰਾ 117(2) BNS ਅਧੀਨ ਸਵੈ-ਇੱਛਤ ਗੰਭੀਰ ਸੱਟ ਇਸ ਦੂਜੀ ਸਾਰਣੀ ਵਿੱਚ ਆਉਂਦੀ ਹੈ.\n4. ਕਿ ਸਾਂਝੇ ਬਿਨੈਕਾਰਾਂ ਨੂੰ ਪਹਿਲਾਂ ਇਹ ਪਤਾ ਕਰਨਾ ਚਾਹੀਦਾ ਹੈ ਕਿ ਲਗਾਇਆ ਗਿਆ ਅਪਰਾਧ ਕਿਸ ਸਾਰਣੀ ਵਿੱਚ ਹੈ ਅਤੇ ਰਾਜ਼ੀਨਾਮਾ ਕਰਨ ਦਾ ਹੱਕ ਕਿਸਨੂੰ ਹੈ. ਧਾਰਾ 359(9) ਅਨੁਸਾਰ ਕੋਈ ਵੀ ਅਪਰਾਧ ਇਸ ਧਾਰਾ ਵਿੱਚ ਦਿੱਤੇ ਤਰੀਕੇ ਤੋਂ ਬਿਨਾਂ ਸਮਝੌਤਾ ਨਹੀਂ ਕੀਤਾ ਜਾ ਸਕਦਾ.\n5. ਕਿ ਧਾਰਾ 359(5) ਅਨੁਸਾਰ, ਜੇ ਦੋਸ਼ੀ ਨੂੰ ਮੁਕੱਦਮੇ ਲਈ ਸੌਂਪਿਆ ਗਿਆ ਹੋਵੇ ਜਾਂ ਸਜ਼ਾ ਤੋਂ ਬਾਅਦ ਅਪੀਲ ਲੰਬਿਤ ਹੋਵੇ, ਤਾਂ ਸੰਬੰਧਿਤ ਅਦਾਲਤ ਦੀ ਇਜਾਜ਼ਤ ਤੋਂ ਬਿਨਾਂ ਸਮਝੌਤਾ ਨਹੀਂ ਹੋਵੇਗਾ. ਧਾਰਾ 359(7) ਅਨੁਸਾਰ ਪਿਛਲੀ ਸਜ਼ਾ ਕਾਰਨ ਵਧੀ ਹੋਈ ਸਜ਼ਾ ਦੇ ਯੋਗ ਦੋਸ਼ੀ ਨਾਲ ਸਮਝੌਤਾ ਨਹੀਂ ਹੋ ਸਕਦਾ.\n6. ਕਿ ਧਾਰਾ 359(8) ਅਨੁਸਾਰ, ਇਸ ਧਾਰਾ ਅਧੀਨ ਸਮਝੌਤੇ ਦਾ ਅਸਰ ਉਸ ਦੋਸ਼ੀ ਦੀ ਬਰੀਅਤ ਵਰਗਾ ਹੁੰਦਾ ਹੈ ਜਿਸ ਨਾਲ ਅਪਰਾਧ ਦਾ ਸਮਝੌਤਾ ਕੀਤਾ ਗਿਆ ਹੈ.\n7. ਕਿ ਸਾਂਝੇ ਬਿਨੈਕਾਰ ਬੇਨਤੀ ਕਰਦੇ ਹਨ ਕਿ ਅਦਾਲਤ ਉਨ੍ਹਾਂ ਦੇ ਬਿਆਨ ਦਰਜ ਕਰਕੇ ਇਹ ਤਸੱਲੀ ਕਰੇ ਕਿ ਸਮਝੌਤਾ ਸਵੈ-ਇੱਛਤ ਹੈ. ਰਾਜ਼ੀਨਾਮਾ ਲਿਖਤ ਦਾ ਰੂਪ ਅਤੇ ਸੰਗਰੂਰ ਜਾਂ ਸੁਨਾਮ ਵਿੱਚ ਬਿਆਨ ਦਰਜ ਕਰਨ ਦਾ ਤਰੀਕਾ PENDING LOCAL VERIFICATION (ਸਥਾਨਕ ਤਸਦੀਕ ਬਾਕੀ) ਹਨ.\n8. ਕਿ ਵਕੀਲ ਦਾ ਅਧਿਕਾਰ ਨੱਥੀ B (ਸਿੰਥੈਟਿਕ ਨੱਥੀ B — ਕਾਲਪਨਿਕ ਵਕਾਲਤਨਾਮਾ) ਰਾਹੀਂ ਦਰਸਾਇਆ ਗਿਆ ਹੈ.\n\nਪ੍ਰਾਰਥਨਾ\nਇਸ ਲਈ ਸਤਿਕਾਰ ਸਹਿਤ ਪ੍ਰਾਰਥਨਾ ਹੈ ਕਿ ਇਹ ਮਾਣਯੋਗ ਅਦਾਲਤ ਕਿਰਪਾ ਕਰਕੇ:\n(ੳ) ਇਹ ਸਾਂਝੀ ਰਾਜ਼ੀਨਾਮਾ ਅਰਜ਼ੀ ਰਿਕਾਰਡ ਉੱਤੇ ਲਵੇ;\n(ਅ) ਜਿੱਥੇ ਅਪਰਾਧ ਧਾਰਾ 359(2) BNSS, 2023 ਅਧੀਨ ਆਉਂਦਾ ਹੋਵੇ, ਸਮਝੌਤੇ ਦੀ ਇਜਾਜ਼ਤ ਦੇਵੇ;\n(ੲ) ਕਾਲਪਨਿਕ ਸ਼ਿਕਾਇਤਕਰਤਾ ਅਤੇ ਕਾਲਪਨਿਕ ਦੋਸ਼ੀ ਦੇ ਸਵੈ-ਇੱਛਤ ਬਿਆਨ ਦਰਜ ਕਰੇ;\n(ਸ) ਅਪਰਾਧ ਦਾ ਸਮਝੌਤਾ ਕਰਕੇ ਧਾਰਾ 359(8) BNSS, 2023 ਅਨੁਸਾਰ ਕਾਲਪਨਿਕ ਦੋਸ਼ੀ ਨੂੰ ਬਰੀ ਕਰੇ.\n\nਸਥਾਨ: ਸੰਗਰੂਰ (ਕਾਲਪਨਿਕ)\nਕਾਲਪਨਿਕ ਸ਼ਿਕਾਇਤਕਰਤਾ                                  ਕਾਲਪਨਿਕ ਦੋਸ਼ੀ\nਸਾਂਝੇ ਬਿਨੈਕਾਰਾਂ ਦਾ ਵਕੀਲ\n\nਕਾਲਪਨਿਕ ਵਿੱਦਿਅਕ ਨਮੂਨਾ · ਦਾਖ਼ਲ ਕਰਨ ਲਈ ਤਿਆਰ: ਨਹੀਂ\n\n————————————————————————\n\nPART III — VERIFICATION / AFFIDAVIT CHECKLIST AND FILING NOTES (ENRICHMENT)\nDraft — Legal Verification Pending\n\nVERIFICATION AND AFFIDAVIT CHECKLIST — joint compounding application\n(i) Signatures or thumb impressions of both the fictional complainant and the fictional accused on the joint application.\n(ii) Identification of the exact BNS section charged and the Table of Section 359 BNSS, 2023 in which it appears, and of the person competent to compound.\n(iii) Compromise deed, if one exists, listed in the index; format: PENDING LOCAL VERIFICATION.\n(iv) Annexure B (Vakalatnama) on record for counsel.\n(v) Statements of the parties recorded by the Court to confirm that the compromise is voluntary.\n\nCOMMON FILING / SCRUTINY OBJECTIONS AND COURT-OFFICE DESK NOTES\n1. Offence not compoundable, or compoundable only with permission, but application drafted as if no permission were needed. Cure: check the Tables under Section 359.\n2. Person signing as complainant not the person competent to compound under the Table. Cure: identify the competent person.\n3. Annexure B missing or unsigned. Cure: complete Annexure B.\n4. Matter committed to the Court of Session or appeal pending, without the leave of that Court. Cure: check Section 359(5) BNSS.\n5. Desk note: the manner of recording statements and any counter practice at Sangrur and Sunam are PENDING LOCAL VERIFICATION.\n\nFICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE\nDraft — Legal Verification Pending\n\nਭਾਗ III — ਤਸਦੀਕ / ਹਲਫ਼ਨਾਮਾ ਜਾਂਚ-ਸੂਚੀ ਅਤੇ ਫ਼ਾਈਲਿੰਗ ਨੋਟ\n\nਤਸਦੀਕ ਅਤੇ ਹਲਫ਼ਨਾਮਾ ਜਾਂਚ-ਸੂਚੀ\n(i) ਸਾਂਝੀ ਅਰਜ਼ੀ ਉੱਤੇ ਕਾਲਪਨਿਕ ਸ਼ਿਕਾਇਤਕਰਤਾ ਅਤੇ ਕਾਲਪਨਿਕ ਦੋਸ਼ੀ ਦੋਵਾਂ ਦੇ ਦਸਤਖ਼ਤ ਜਾਂ ਅੰਗੂਠੇ ਦੇ ਨਿਸ਼ਾਨ.\n(ii) ਲਗਾਈ ਗਈ ਸਹੀ BNS ਧਾਰਾ ਅਤੇ ਧਾਰਾ 359 BNSS, 2023 ਦੀ ਉਹ ਸਾਰਣੀ ਜਿਸ ਵਿੱਚ ਇਹ ਆਉਂਦੀ ਹੈ, ਅਤੇ ਰਾਜ਼ੀਨਾਮਾ ਕਰਨ ਦੇ ਹੱਕਦਾਰ ਵਿਅਕਤੀ ਦੀ ਪਛਾਣ.\n(iii) ਰਾਜ਼ੀਨਾਮਾ ਲਿਖਤ, ਜੇ ਹੋਵੇ, ਇੰਡੈਕਸ ਵਿੱਚ ਦਰਜ; ਰੂਪ: PENDING LOCAL VERIFICATION (ਸਥਾਨਕ ਤਸਦੀਕ ਬਾਕੀ).\n(iv) ਵਕੀਲ ਲਈ ਨੱਥੀ B (ਵਕਾਲਤਨਾਮਾ) ਰਿਕਾਰਡ ਉੱਤੇ.\n(v) ਇਹ ਪੱਕਾ ਕਰਨ ਲਈ ਕਿ ਸਮਝੌਤਾ ਸਵੈ-ਇੱਛਤ ਹੈ, ਅਦਾਲਤ ਵੱਲੋਂ ਧਿਰਾਂ ਦੇ ਦਰਜ ਕੀਤੇ ਬਿਆਨ.\n\nਆਮ ਫ਼ਾਈਲਿੰਗ / ਪੜਤਾਲ ਇਤਰਾਜ਼ ਅਤੇ ਅਦਾਲਤੀ ਦਫ਼ਤਰ ਦੇ ਡੈਸਕ ਨੋਟ\n1. ਅਪਰਾਧ ਸਮਝੌਤਾਯੋਗ ਨਾ ਹੋਣਾ, ਜਾਂ ਸਿਰਫ਼ ਇਜਾਜ਼ਤ ਨਾਲ ਸਮਝੌਤਾਯੋਗ ਹੋਣਾ, ਪਰ ਅਰਜ਼ੀ ਇਸ ਤਰ੍ਹਾਂ ਲਿਖੀ ਜਾਣਾ ਜਿਵੇਂ ਇਜਾਜ਼ਤ ਦੀ ਲੋੜ ਨਾ ਹੋਵੇ. ਹੱਲ: ਧਾਰਾ 359 ਦੀਆਂ ਸਾਰਣੀਆਂ ਜਾਂਚੋ.\n2. ਸ਼ਿਕਾਇਤਕਰਤਾ ਵਜੋਂ ਦਸਤਖ਼ਤ ਕਰਨ ਵਾਲਾ ਵਿਅਕਤੀ ਸਾਰਣੀ ਅਨੁਸਾਰ ਰਾਜ਼ੀਨਾਮੇ ਦਾ ਹੱਕਦਾਰ ਨਾ ਹੋਣਾ. ਹੱਲ: ਹੱਕਦਾਰ ਵਿਅਕਤੀ ਦੀ ਪਛਾਣ ਕਰੋ.\n3. ਨੱਥੀ B ਨਾ ਹੋਣਾ ਜਾਂ ਦਸਤਖ਼ਤ ਨਾ ਹੋਣਾ. ਹੱਲ: ਨੱਥੀ B ਪੂਰੀ ਕਰੋ.\n4. ਮਾਮਲਾ ਸੈਸ਼ਨ ਅਦਾਲਤ ਨੂੰ ਸੌਂਪਿਆ ਜਾਣਾ ਜਾਂ ਅਪੀਲ ਲੰਬਿਤ ਹੋਣਾ, ਉਸ ਅਦਾਲਤ ਦੀ ਇਜਾਜ਼ਤ ਤੋਂ ਬਿਨਾਂ. ਹੱਲ: ਧਾਰਾ 359(5) BNSS ਜਾਂਚੋ.\n5. ਡੈਸਕ ਨੋਟ: ਸੰਗਰੂਰ ਅਤੇ ਸੁਨਾਮ ਵਿੱਚ ਬਿਆਨ ਦਰਜ ਕਰਨ ਦਾ ਤਰੀਕਾ ਅਤੇ ਕਾਊਂਟਰ ਦਾ ਰਿਵਾਜ PENDING LOCAL VERIFICATION ਹਨ.\n\nਕਾਲਪਨਿਕ ਵਿੱਦਿਅਕ ਨਮੂਨਾ · ਦਾਖ਼ਲ ਕਰਨ ਲਈ ਤਿਆਰ: ਨਹੀਂ\nਖਰੜਾ — ਕਾਨੂੰਨੀ ਤਸਦੀਕ ਬਾਕੀ",
  },
  {
    id: 'tpl-submissions',
    familyKey: 'submissions',
    title: 'Written Arguments / Brief Synopsis (Sec. 352 BNSS / 314 CrPC)',
    titlePa: 'ਲਿਖਤੀ ਬਹਿਸ / ਸੰਖੇਪ ਨੋਟ (Written Arguments)',
    titleHi: 'लिखित बहस / संक्षिप्त सार (Written Arguments)',
    availability: 'private-mechanics-fixture',
    commissioningStatus: 'awaiting-legal-review',
    purpose: 'Structured final written submissions mapping exhibit numbers, witness contradictions, and statutory ingredients.',
    locality: 'Trial & Appellate Courts',
    version: 'tpl-v0.6-draft-legal-verification-pending',
    approvedAnnotations: ['Draft — Legal Verification Pending. Fictional educational specimen; filing-ready: false.', 'Memorandum structure follows Sec. 352(1)-(3) BNSS (corresponding Sec. 314 CrPC): distinct headings, simultaneous copy to opposite party, no adjournment for written arguments without recorded reasons.', 'Exhibit-numbering practice at Sangrur / Sunam: PENDING LOCAL VERIFICATION.'],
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
    defaultBodyTemplate:
      "FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE\nDraft — Legal Verification Pending · Matter: MATTER-PB-SYN-001 (Fictional Training File)\n\nPART I — ENGLISH SPECIMEN\n\nIN THE COURT OF THE ILLAQA MAGISTRATE (JUDICIAL), SANGRUR (FICTIONAL TRAINING FORUM)\nState of Punjab (Fictional Training File) v. Harpreet Singh (Synthetic Accused)\nSYN-FIR No. 000/2026 (Fictional Training Fixture — Not a Real Police Record)\n\nWRITTEN ARGUMENTS / MEMORANDUM OF ARGUMENTS ON BEHALF OF THE FICTIONAL ACCUSED\n(Section 352 of the Bharatiya Nagarik Suraksha Sanhita, 2023; corresponding Section 314, Code of Criminal Procedure, 1973)\n\nRespectfully showeth:\n1. Statutory basis. Under Section 352(1) BNSS, 2023, any party to a proceeding may, as soon as may be after the close of his evidence, address concise oral arguments, and may, before he concludes the oral arguments, if any, submit a memorandum to the Court setting forth concisely and under distinct headings the arguments in support of his case; every such memorandum shall form part of the record. Under Section 352(2), a copy of every such memorandum shall be simultaneously furnished to the opposite party. Under Section 352(3), no adjournment shall be granted for filing the written arguments unless the Court, for reasons to be recorded in writing, considers it necessary. The fictional accused files this memorandum before concluding oral arguments and states that a copy is being furnished to the prosecution.\n2. Brief facts (fictional). The fictional accused is alleged, in the fictional training file, to be connected with the seizure described in Annexure A (Synthetic Attachment A). All facts below are training facts only.\n3. Heading A — Statutory ingredients. The defence submits that the prosecution must prove each ingredient of the charged offence beyond reasonable doubt, and that the memorandum should list each ingredient against the evidence relied upon for it.\n4. Heading B — Documentary and exhibit mapping. The defence submits that the seizure extract in Annexure A should be read with the exhibit marks actually assigned at trial. The learner should replace the training references with the exhibit numbers from the fictional record before relying on them; exhibit numbering practice at Sangrur and Sunam is PENDING LOCAL VERIFICATION.\n5. Heading C — Witness testimony and contradictions. The defence submits that material contradictions, omissions and improvements in prosecution testimony, if any, should be set out witness by witness, with the page or question reference in the deposition.\n6. Heading D — Chain of custody and official records. The defence submits that the prosecution must account for the safe custody of any seized article, and that gaps in the fictional station and Malkhana records, if shown, go to the reliability of the seizure.\n7. Heading E — Defence evidence. Where defence witnesses have been examined, their evidence should be summarised and linked to the points in dispute.\n8. Heading F — Burden and benefit of doubt. The defence submits that where two views are reasonably possible, the view favourable to the accused should be preferred, and that the prosecution cannot rely on the weakness of the defence to fill gaps in its own case.\n9. No case citation is included in this specimen, so that no authority is relied upon without verification from an official source.\n\nPRAYER\nIt is therefore most respectfully prayed that this Hon'ble Court may be pleased to take this memorandum on record as part of the record under Section 352(1) BNSS, 2023, and to acquit the fictional accused.\n\nPlace: Sangrur (Fictional)\nDate: (Fictional training date)\nCounsel for the Fictional Accused\n\nFICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE\n\n————————————————————————\n\nਭਾਗ II — ਪੰਜਾਬੀ ਨਮੂਨਾ\n\nਕਾਲਪਨਿਕ ਵਿੱਦਿਅਕ ਨਮੂਨਾ · ਦਾਖ਼ਲ ਕਰਨ ਲਈ ਤਿਆਰ: ਨਹੀਂ\nਖਰੜਾ — ਕਾਨੂੰਨੀ ਤਸਦੀਕ ਬਾਕੀ\n\nਇਲਾਕਾ ਮੈਜਿਸਟ੍ਰੇਟ (ਜੁਡੀਸ਼ੀਅਲ), ਸੰਗਰੂਰ ਦੀ ਅਦਾਲਤ ਵਿੱਚ (ਕਾਲਪਨਿਕ ਅਭਿਆਸ ਫੋਰਮ)\nਪੰਜਾਬ ਰਾਜ (ਕਾਲਪਨਿਕ ਅਭਿਆਸ ਫ਼ਾਈਲ) ਬਨਾਮ ਹਰਪ੍ਰੀਤ ਸਿੰਘ (ਸਿੰਥੈਟਿਕ ਦੋਸ਼ੀ)\n\nਕਾਲਪਨਿਕ ਦੋਸ਼ੀ ਵੱਲੋਂ ਲਿਖਤੀ ਬਹਿਸ / ਦਲੀਲਾਂ ਦਾ ਯਾਦ-ਪੱਤਰ\n(ਭਾਰਤੀਆ ਨਾਗਰਿਕ ਸੁਰੱਖਿਆ ਸੰਹਿਤਾ, 2023 ਦੀ ਧਾਰਾ 352; ਪੁਰਾਣੀ ਧਾਰਾ 314, ਫ਼ੌਜਦਾਰੀ ਜ਼ਾਬਤਾ ਸੰਹਿਤਾ, 1973)\n\nਸਤਿਕਾਰ ਸਹਿਤ ਬੇਨਤੀ ਹੈ:\n1. ਕਾਨੂੰਨੀ ਆਧਾਰ: ਧਾਰਾ 352(1) BNSS, 2023 ਅਨੁਸਾਰ ਕਿਸੇ ਕਾਰਵਾਈ ਦਾ ਕੋਈ ਵੀ ਧਿਰ ਆਪਣੇ ਸਬੂਤ ਦੀ ਸਮਾਪਤੀ ਤੋਂ ਬਾਅਦ ਸੰਖੇਪ ਜ਼ਬਾਨੀ ਬਹਿਸ ਕਰ ਸਕਦੀ ਹੈ, ਅਤੇ ਜ਼ਬਾਨੀ ਬਹਿਸ ਖ਼ਤਮ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਅਦਾਲਤ ਨੂੰ ਇੱਕ ਯਾਦ-ਪੱਤਰ ਦੇ ਸਕਦੀ ਹੈ ਜਿਸ ਵਿੱਚ ਆਪਣੇ ਪੱਖ ਦੀਆਂ ਦਲੀਲਾਂ ਸੰਖੇਪ ਵਿੱਚ ਅਤੇ ਵੱਖ-ਵੱਖ ਸਿਰਲੇਖਾਂ ਹੇਠ ਦਰਜ ਹੋਣ; ਅਜਿਹਾ ਹਰ ਯਾਦ-ਪੱਤਰ ਰਿਕਾਰਡ ਦਾ ਹਿੱਸਾ ਬਣੇਗਾ. ਧਾਰਾ 352(2) ਅਨੁਸਾਰ ਇਸ ਦੀ ਇੱਕ ਨਕਲ ਉਸੇ ਸਮੇਂ ਵਿਰੋਧੀ ਧਿਰ ਨੂੰ ਦਿੱਤੀ ਜਾਵੇਗੀ. ਧਾਰਾ 352(3) ਅਨੁਸਾਰ ਲਿਖਤੀ ਬਹਿਸ ਦਾਖ਼ਲ ਕਰਨ ਲਈ ਕੋਈ ਮੁਹਲਤ ਨਹੀਂ ਦਿੱਤੀ ਜਾਵੇਗੀ, ਜਦੋਂ ਤੱਕ ਅਦਾਲਤ ਲਿਖਤੀ ਕਾਰਨ ਦਰਜ ਕਰਕੇ ਇਸਨੂੰ ਜ਼ਰੂਰੀ ਨਾ ਸਮਝੇ.\n2. ਸੰਖੇਪ ਤੱਥ (ਕਾਲਪਨਿਕ): ਕਾਲਪਨਿਕ ਅਭਿਆਸ ਫ਼ਾਈਲ ਵਿੱਚ ਕਾਲਪਨਿਕ ਦੋਸ਼ੀ ਨੂੰ ਨੱਥੀ A (ਸਿੰਥੈਟਿਕ ਨੱਥੀ A) ਵਿੱਚ ਦੱਸੀ ਜ਼ਬਤੀ ਨਾਲ ਜੋੜਿਆ ਗਿਆ ਹੈ.\n3. ਸਿਰਲੇਖ ੳ — ਕਾਨੂੰਨੀ ਤੱਤ: ਬਚਾਅ ਪੱਖ ਦੀ ਦਲੀਲ ਹੈ ਕਿ ਮੁਦੱਈ ਧਿਰ ਨੂੰ ਲਗਾਏ ਗਏ ਅਪਰਾਧ ਦਾ ਹਰ ਤੱਤ ਵਾਜਬ ਸ਼ੱਕ ਤੋਂ ਪਰ੍ਹੇ ਸਾਬਤ ਕਰਨਾ ਪੈਂਦਾ ਹੈ.\n4. ਸਿਰਲੇਖ ਅ — ਦਸਤਾਵੇਜ਼ ਅਤੇ ਪ੍ਰਦਰਸ਼ਨੀ ਨੰਬਰ: ਨੱਥੀ A ਦੇ ਜ਼ਬਤੀ ਅੰਸ਼ ਨੂੰ ਮੁਕੱਦਮੇ ਵਿੱਚ ਦਿੱਤੇ ਪ੍ਰਦਰਸ਼ਨੀ ਨੰਬਰਾਂ ਨਾਲ ਪੜ੍ਹਿਆ ਜਾਵੇ. ਸੰਗਰੂਰ ਅਤੇ ਸੁਨਾਮ ਵਿੱਚ ਪ੍ਰਦਰਸ਼ਨੀ ਨੰਬਰਿੰਗ ਦਾ ਰਿਵਾਜ PENDING LOCAL VERIFICATION (ਸਥਾਨਕ ਤਸਦੀਕ ਬਾਕੀ) ਹੈ.\n5. ਸਿਰਲੇਖ ੲ — ਗਵਾਹਾਂ ਦੀ ਗਵਾਹੀ ਅਤੇ ਵਿਰੋਧਤਾਵਾਂ: ਮੁਦੱਈ ਧਿਰ ਦੀ ਗਵਾਹੀ ਵਿੱਚ ਮਹੱਤਵਪੂਰਨ ਵਿਰੋਧਤਾਵਾਂ ਅਤੇ ਛੱਡੀਆਂ ਗੱਲਾਂ, ਜੇ ਕੋਈ ਹੋਣ, ਹਰ ਗਵਾਹ ਅਨੁਸਾਰ ਹਵਾਲੇ ਸਮੇਤ ਦਰਜ ਕੀਤੀਆਂ ਜਾਣ.\n6. ਸਿਰਲੇਖ ਸ — ਸੁਰੱਖਿਅਤ ਸੰਭਾਲ ਦੀ ਲੜੀ: ਜ਼ਬਤ ਕੀਤੀ ਚੀਜ਼ ਦੀ ਸੁਰੱਖਿਅਤ ਸੰਭਾਲ ਦਾ ਲੇਖਾ ਮੁਦੱਈ ਧਿਰ ਨੂੰ ਦੇਣਾ ਪੈਂਦਾ ਹੈ.\n7. ਸਿਰਲੇਖ ਹ — ਸਬੂਤ ਦਾ ਭਾਰ ਅਤੇ ਸ਼ੱਕ ਦਾ ਲਾਭ: ਜਿੱਥੇ ਦੋ ਵਿਚਾਰ ਵਾਜਬ ਤੌਰ ਉੱਤੇ ਸੰਭਵ ਹੋਣ, ਉੱਥੇ ਦੋਸ਼ੀ ਦੇ ਹੱਕ ਵਾਲਾ ਵਿਚਾਰ ਮੰਨਿਆ ਜਾਵੇ.\n8. ਇਸ ਨਮੂਨੇ ਵਿੱਚ ਕੋਈ ਫ਼ੈਸਲੇ ਦਾ ਹਵਾਲਾ ਸ਼ਾਮਲ ਨਹੀਂ ਕੀਤਾ ਗਿਆ, ਤਾਂ ਜੋ ਸਰਕਾਰੀ ਸਰੋਤ ਤੋਂ ਤਸਦੀਕ ਕੀਤੇ ਬਿਨਾਂ ਕਿਸੇ ਨਿਰਣੇ ਉੱਤੇ ਨਿਰਭਰ ਨਾ ਕੀਤਾ ਜਾਵੇ.\n\nਪ੍ਰਾਰਥਨਾ\nਇਸ ਲਈ ਸਤਿਕਾਰ ਸਹਿਤ ਪ੍ਰਾਰਥਨਾ ਹੈ ਕਿ ਇਹ ਮਾਣਯੋਗ ਅਦਾਲਤ ਕਿਰਪਾ ਕਰਕੇ ਇਸ ਯਾਦ-ਪੱਤਰ ਨੂੰ ਧਾਰਾ 352(1) BNSS, 2023 ਅਧੀਨ ਰਿਕਾਰਡ ਦੇ ਹਿੱਸੇ ਵਜੋਂ ਲਵੇ ਅਤੇ ਕਾਲਪਨਿਕ ਦੋਸ਼ੀ ਨੂੰ ਬਰੀ ਕਰੇ.\n\nਸਥਾਨ: ਸੰਗਰੂਰ (ਕਾਲਪਨਿਕ)\nਕਾਲਪਨਿਕ ਦੋਸ਼ੀ ਦਾ ਵਕੀਲ\n\nਕਾਲਪਨਿਕ ਵਿੱਦਿਅਕ ਨਮੂਨਾ · ਦਾਖ਼ਲ ਕਰਨ ਲਈ ਤਿਆਰ: ਨਹੀਂ\n\n————————————————————————\n\nPART III — VERIFICATION / AFFIDAVIT CHECKLIST AND FILING NOTES (ENRICHMENT)\nDraft — Legal Verification Pending\n\nVERIFICATION AND AFFIDAVIT CHECKLIST — written arguments / memorandum\n(i) Signature of counsel for the fictional accused on the memorandum.\n(ii) A copy furnished simultaneously to the opposite party under Section 352(2) BNSS, 2023, with proof or endorsement of supply.\n(iii) Distinct headings as required by Section 352(1) BNSS, each linked to the evidence on record.\n(iv) Exhibit numbers taken from the fictional record, not from training labels.\n(v) Annexure A attached whenever cited.\n\nCOMMON FILING / SCRUTINY OBJECTIONS AND COURT-OFFICE DESK NOTES\n1. Copy not supplied to the opposite party. Cure: supply the copy and record the supply.\n2. Memorandum filed after oral arguments have concluded, or adjournment sought for filing it. Cure: file before concluding oral arguments; note Section 352(3) BNSS on adjournments.\n3. Exhibit references not matching the record. Cure: check the exhibit marks.\n4. Annexure A cited but not attached. Cure: attach Annexure A.\n5. Desk note: filing-counter practice for written arguments at Sangrur and Sunam is PENDING LOCAL VERIFICATION.\n\nFICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE\nDraft — Legal Verification Pending\n\nਭਾਗ III — ਤਸਦੀਕ / ਹਲਫ਼ਨਾਮਾ ਜਾਂਚ-ਸੂਚੀ ਅਤੇ ਫ਼ਾਈਲਿੰਗ ਨੋਟ\n\nਤਸਦੀਕ ਅਤੇ ਹਲਫ਼ਨਾਮਾ ਜਾਂਚ-ਸੂਚੀ\n(i) ਯਾਦ-ਪੱਤਰ ਉੱਤੇ ਕਾਲਪਨਿਕ ਦੋਸ਼ੀ ਦੇ ਵਕੀਲ ਦੇ ਦਸਤਖ਼ਤ.\n(ii) ਧਾਰਾ 352(2) BNSS, 2023 ਅਧੀਨ ਵਿਰੋਧੀ ਧਿਰ ਨੂੰ ਉਸੇ ਸਮੇਂ ਦਿੱਤੀ ਗਈ ਨਕਲ, ਸਪਲਾਈ ਦੇ ਸਬੂਤ ਜਾਂ ਇੰਦਰਾਜ ਸਮੇਤ.\n(iii) ਧਾਰਾ 352(1) BNSS ਅਨੁਸਾਰ ਵੱਖਰੇ ਸਿਰਲੇਖ, ਹਰ ਇੱਕ ਰਿਕਾਰਡ ਦੇ ਸਬੂਤ ਨਾਲ ਜੁੜਿਆ ਹੋਇਆ.\n(iv) ਪ੍ਰਦਰਸ਼ਨੀ ਨੰਬਰ ਕਾਲਪਨਿਕ ਰਿਕਾਰਡ ਤੋਂ ਲਏ ਗਏ, ਅਭਿਆਸ ਨਾਵਾਂ ਤੋਂ ਨਹੀਂ.\n(v) ਨੱਥੀ A ਜਦੋਂ ਵੀ ਹਵਾਲਾ ਦਿੱਤਾ ਜਾਵੇ ਨਾਲ ਲਗਾਈ ਜਾਵੇ.\n\nਆਮ ਫ਼ਾਈਲਿੰਗ / ਪੜਤਾਲ ਇਤਰਾਜ਼ ਅਤੇ ਅਦਾਲਤੀ ਦਫ਼ਤਰ ਦੇ ਡੈਸਕ ਨੋਟ\n1. ਵਿਰੋਧੀ ਧਿਰ ਨੂੰ ਨਕਲ ਨਾ ਦਿੱਤੀ ਜਾਣਾ. ਹੱਲ: ਨਕਲ ਦਿਓ ਅਤੇ ਸਪਲਾਈ ਦਰਜ ਕਰੋ.\n2. ਜ਼ੁਬਾਨੀ ਬਹਿਸ ਖ਼ਤਮ ਹੋਣ ਤੋਂ ਬਾਅਦ ਯਾਦ-ਪੱਤਰ ਦਾਖ਼ਲ ਹੋਣਾ, ਜਾਂ ਇਸਨੂੰ ਦਾਖ਼ਲ ਕਰਨ ਲਈ ਮੁਲਤਵੀ ਮੰਗਣਾ. ਹੱਲ: ਜ਼ੁਬਾਨੀ ਬਹਿਸ ਖ਼ਤਮ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਦਾਖ਼ਲ ਕਰੋ; ਮੁਲਤਵੀ ਬਾਰੇ ਧਾਰਾ 352(3) BNSS ਵੇਖੋ.\n3. ਪ੍ਰਦਰਸ਼ਨੀ ਹਵਾਲੇ ਰਿਕਾਰਡ ਨਾਲ ਨਾ ਮਿਲਣਾ. ਹੱਲ: ਪ੍ਰਦਰਸ਼ਨੀ ਨਿਸ਼ਾਨ ਜਾਂਚੋ.\n4. ਨੱਥੀ A ਦਾ ਹਵਾਲਾ ਹੋਣਾ ਪਰ ਨਾਲ ਨਾ ਲਗਾਈ ਜਾਣਾ. ਹੱਲ: ਨੱਥੀ A ਲਗਾਓ.\n5. ਡੈਸਕ ਨੋਟ: ਸੰਗਰੂਰ ਅਤੇ ਸੁਨਾਮ ਵਿੱਚ ਲਿਖਤੀ ਬਹਿਸ ਲਈ ਫ਼ਾਈਲਿੰਗ ਕਾਊਂਟਰ ਦਾ ਰਿਵਾਜ PENDING LOCAL VERIFICATION ਹੈ.\n\nਕਾਲਪਨਿਕ ਵਿੱਦਿਅਕ ਨਮੂਨਾ · ਦਾਖ਼ਲ ਕਰਨ ਲਈ ਤਿਆਰ: ਨਹੀਂ\nਖਰੜਾ — ਕਾਨੂੰਨੀ ਤਸਦੀਕ ਬਾਕੀ",
  },
  {
    id: 'tpl-appeals',
    familyKey: 'appeals',
    title: 'Criminal Appeal / Revision Memorandum',
    titlePa: 'ਫੌਜਦਾਰੀ ਅਪੀਲ / ਨਿਗਰਾਨੀ (Revision) ਮੈਮੋਰੰਡਮ',
    titleHi: 'फौजदारी अपील / पुनरीक्षण (Revision) ज्ञापन',
    availability: 'private-mechanics-fixture',
    commissioningStatus: 'awaiting-legal-review',
    purpose: 'Challenge final judgment or revisable order before Sessions Court or Punjab & Haryana High Court with certified copy & limitation check.',
    locality: 'Sessions Court Sangrur / P&H High Court, Chandigarh',
    version: 'tpl-v0.6-draft-legal-verification-pending',
    approvedAnnotations: ['Draft — Legal Verification Pending. Fictional educational specimen; filing-ready: false.', 'Forum selection follows Sec. 415(2)-(3) BNSS; suspension of sentence Sec. 430 BNSS; revision Sec. 438 BNSS (corresponding Secs. 374, 389, 397 CrPC).', 'Limitation period, High Court filing index, custody certificate and suspension annexures: PENDING LOCAL VERIFICATION.'],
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
    defaultBodyTemplate:
      "FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE\nDraft — Legal Verification Pending · Matter: MATTER-PB-SYN-001 (Fictional Training File)\n\nPART I — ENGLISH SPECIMEN\n\nIN THE COURT OF THE SESSIONS JUDGE, SANGRUR (FICTIONAL TRAINING FORUM)\n(For a conviction by a Sessions Court, or where the sentence of imprisonment exceeds seven years, the appeal lies to the High Court of Punjab and Haryana at Chandigarh — see Section 415(2) BNSS, 2023.)\n\nHarpreet Singh (Synthetic Accused) — Appellant / Revisionist\nversus\nState of Punjab (Fictional Training File) — Respondent\nArising out of SYN-FIR No. 000/2026 (Fictional Training Fixture — Not a Real Police Record)\n\nMEMORANDUM OF CRIMINAL APPEAL AGAINST CONVICTION\n(Section 415 of the Bharatiya Nagarik Suraksha Sanhita, 2023; corresponding Section 374, Code of Criminal Procedure, 1973)\nwith a separate note on revision (Section 438 BNSS, 2023; corresponding Section 397 CrPC, 1973)\n\nRespectfully showeth:\n1. Forum. Under Section 415(3) BNSS, 2023, save as otherwise provided in sub-section (2), any person convicted on a trial held by a Magistrate of the first or second class may appeal to the Court of Session. Under Section 415(2), a person convicted on a trial held by a Sessions Judge or Additional Sessions Judge, or on a trial held by any other Court in which a sentence of imprisonment for more than seven years has been passed against him or against any other person convicted at the same trial, may appeal to the High Court. The fictional conviction in this training matter is assumed to be by a Magistrate, so the specimen is addressed to the Sessions Judge, Sangrur.\n2. Bars to be checked. Under Section 416 BNSS, 2023, where the accused pleaded guilty and was convicted on such plea, there is no appeal except as to the extent or legality of the sentence (where the conviction is by a Court of Session or a Magistrate). Section 417 BNSS, 2023 bars appeals in specified petty cases. The learner should check both before drafting.\n3. Certified copy and limitation. The certified copy of the impugned judgment is represented for this drill by Annexure A (Synthetic Attachment A), and counsel's authority by Annexure B (Synthetic Attachment B). The limitation period applicable to the appeal or revision, and the effect of the time taken to obtain the certified copy, must be checked against the Limitation Act, 1963 and the practice of the appellate forum; this is PENDING LOCAL VERIFICATION and no period is stated here.\n4. Grounds of appeal (fictional):\n   (a) That the impugned fictional judgment did not correctly appreciate the evidence on record.\n   (b) That material contradictions in the prosecution evidence were not considered.\n   (c) That the safe custody of the article described in Annexure A was not satisfactorily proved.\n   (d) That the benefit of reasonable doubt was not extended to the fictional appellant.\n   (e) That, without prejudice, the sentence is excessive.\n5. Suspension of sentence. Under Section 430(1) BNSS, 2023, pending any appeal by a convicted person, the Appellate Court may, for reasons to be recorded in writing, order that the execution of the sentence or order appealed against be suspended and, if he is in confinement, that he be released on bail or on his own bond or bail bond. A separate application for this relief is normally filed with the appeal; its annexures (such as a custody certificate) and the High Court filing index are PENDING LOCAL VERIFICATION. The corresponding CrPC provision is Section 389.\n6. Revision note. Where the challenge is to a revisable finding, sentence or order rather than an appeal against conviction, Section 438(1) BNSS, 2023 empowers the High Court or any Sessions Judge to call for and examine the record of any proceeding before any inferior Criminal Court within its or his local jurisdiction, to satisfy itself or himself as to the correctness, legality or propriety of any finding, sentence or order, and as to the regularity of the proceedings, and, when calling for such record, to direct suspension of execution and release on bond pending examination. Under Section 438(2), revisional powers shall not be exercised in relation to an interlocutory order. Under Section 438(3), if an application has been made by a person to either the High Court or the Sessions Judge, no further application by the same person shall be entertained by the other. The corresponding CrPC provision is Section 397.\n7. Local practice. The filing index, cause-list practice and paper-book requirements of the Sessions Court, Sangrur and of the Punjab and Haryana High Court are PENDING LOCAL VERIFICATION.\n\nPRAYER\nIt is therefore most respectfully prayed that this Hon'ble Court may be pleased to:\n(a) admit this fictional appeal and call for the trial court record;\n(b) set aside the impugned fictional judgment of conviction and sentence and acquit the fictional appellant;\n(c) pending the appeal, suspend the sentence under Section 430 BNSS, 2023; and\n(d) pass any other order deemed fit in this fictional training exercise.\n\nPlace: Sangrur (Fictional)\nDate: (Fictional training date)\nCounsel for the Fictional Appellant\n\nFICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE\n\n————————————————————————\n\nਭਾਗ II — ਪੰਜਾਬੀ ਨਮੂਨਾ\n\nਕਾਲਪਨਿਕ ਵਿੱਦਿਅਕ ਨਮੂਨਾ · ਦਾਖ਼ਲ ਕਰਨ ਲਈ ਤਿਆਰ: ਨਹੀਂ\nਖਰੜਾ — ਕਾਨੂੰਨੀ ਤਸਦੀਕ ਬਾਕੀ\n\nਸੈਸ਼ਨ ਜੱਜ, ਸੰਗਰੂਰ ਦੀ ਅਦਾਲਤ ਵਿੱਚ (ਕਾਲਪਨਿਕ ਅਭਿਆਸ ਫੋਰਮ)\n(ਸੈਸ਼ਨ ਅਦਾਲਤ ਵੱਲੋਂ ਦੋਸ਼-ਸਿੱਧੀ, ਜਾਂ ਸੱਤ ਸਾਲ ਤੋਂ ਵੱਧ ਕੈਦ ਦੀ ਸਜ਼ਾ ਵਾਲੇ ਮਾਮਲੇ ਵਿੱਚ, ਅਪੀਲ ਪੰਜਾਬ ਅਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ, ਚੰਡੀਗੜ੍ਹ ਵਿੱਚ ਹੁੰਦੀ ਹੈ — ਧਾਰਾ 415(2) BNSS, 2023 ਵੇਖੋ.)\n\nਹਰਪ੍ਰੀਤ ਸਿੰਘ (ਸਿੰਥੈਟਿਕ ਦੋਸ਼ੀ) — ਅਪੀਲਕਰਤਾ / ਨਿਗਰਾਨੀਕਰਤਾ\nਬਨਾਮ\nਪੰਜਾਬ ਰਾਜ (ਕਾਲਪਨਿਕ ਅਭਿਆਸ ਫ਼ਾਈਲ) — ਉੱਤਰਦਾਤਾ\n\nਦੋਸ਼-ਸਿੱਧੀ ਵਿਰੁੱਧ ਫ਼ੌਜਦਾਰੀ ਅਪੀਲ ਦਾ ਮੈਮੋਰੰਡਮ\n(ਭਾਰਤੀਆ ਨਾਗਰਿਕ ਸੁਰੱਖਿਆ ਸੰਹਿਤਾ, 2023 ਦੀ ਧਾਰਾ 415; ਪੁਰਾਣੀ ਧਾਰਾ 374, ਫ਼ੌਜਦਾਰੀ ਜ਼ਾਬਤਾ ਸੰਹਿਤਾ, 1973)\nਨਿਗਰਾਨੀ (ਰਿਵੀਜ਼ਨ) ਬਾਰੇ ਵੱਖਰੀ ਟਿੱਪਣੀ ਸਮੇਤ (ਧਾਰਾ 438 BNSS, 2023; ਪੁਰਾਣੀ ਧਾਰਾ 397 CrPC, 1973)\n\nਸਤਿਕਾਰ ਸਹਿਤ ਬੇਨਤੀ ਹੈ:\n1. ਫੋਰਮ: ਧਾਰਾ 415(3) BNSS, 2023 ਅਨੁਸਾਰ, ਉਪ-ਧਾਰਾ (2) ਵਿੱਚ ਦਿੱਤੇ ਹਾਲਾਤ ਨੂੰ ਛੱਡ ਕੇ, ਪਹਿਲੀ ਜਾਂ ਦੂਜੀ ਸ਼੍ਰੇਣੀ ਦੇ ਮੈਜਿਸਟ੍ਰੇਟ ਵੱਲੋਂ ਦੋਸ਼ੀ ਠਹਿਰਾਇਆ ਗਿਆ ਵਿਅਕਤੀ ਸੈਸ਼ਨ ਅਦਾਲਤ ਵਿੱਚ ਅਪੀਲ ਕਰ ਸਕਦਾ ਹੈ. ਧਾਰਾ 415(2) ਅਨੁਸਾਰ ਸੈਸ਼ਨ ਜੱਜ ਜਾਂ ਵਧੀਕ ਸੈਸ਼ਨ ਜੱਜ ਦੇ ਮੁਕੱਦਮੇ ਵਿੱਚ, ਜਾਂ ਸੱਤ ਸਾਲ ਤੋਂ ਵੱਧ ਕੈਦ ਦੀ ਸਜ਼ਾ ਵਾਲੇ ਮੁਕੱਦਮੇ ਵਿੱਚ, ਅਪੀਲ ਹਾਈ ਕੋਰਟ ਵਿੱਚ ਹੁੰਦੀ ਹੈ.\n2. ਰੋਕਾਂ ਦੀ ਜਾਂਚ: ਧਾਰਾ 416 BNSS, 2023 ਅਨੁਸਾਰ ਜਿੱਥੇ ਦੋਸ਼ੀ ਨੇ ਦੋਸ਼ ਮੰਨਿਆ ਹੋਵੇ, ਉੱਥੇ ਅਪੀਲ ਸਿਰਫ਼ ਸਜ਼ਾ ਦੀ ਮਾਤਰਾ ਜਾਂ ਕਾਨੂੰਨੀ ਹੋਣ ਬਾਰੇ ਹੋ ਸਕਦੀ ਹੈ. ਧਾਰਾ 417 BNSS, 2023 ਛੋਟੇ ਮਾਮਲਿਆਂ ਵਿੱਚ ਅਪੀਲ ਉੱਤੇ ਰੋਕ ਲਗਾਉਂਦੀ ਹੈ.\n3. ਤਸਦੀਕਸ਼ੁਦਾ ਨਕਲ ਅਤੇ ਮਿਆਦ: ਇਸ ਅਭਿਆਸ ਲਈ ਚੁਣੌਤੀ ਅਧੀਨ ਫ਼ੈਸਲੇ ਦੀ ਤਸਦੀਕਸ਼ੁਦਾ ਨਕਲ ਨੱਥੀ A (ਸਿੰਥੈਟਿਕ ਨੱਥੀ A) ਰਾਹੀਂ ਅਤੇ ਵਕੀਲ ਦਾ ਅਧਿਕਾਰ ਨੱਥੀ B (ਸਿੰਥੈਟਿਕ ਨੱਥੀ B) ਰਾਹੀਂ ਦਰਸਾਇਆ ਗਿਆ ਹੈ. ਅਪੀਲ ਜਾਂ ਨਿਗਰਾਨੀ ਦੀ ਮਿਆਦ PENDING LOCAL VERIFICATION (ਸਥਾਨਕ ਤਸਦੀਕ ਬਾਕੀ) ਹੈ.\n4. ਅਪੀਲ ਦੇ ਆਧਾਰ (ਕਾਲਪਨਿਕ): (ੳ) ਚੁਣੌਤੀ ਅਧੀਨ ਕਾਲਪਨਿਕ ਫ਼ੈਸਲੇ ਵਿੱਚ ਰਿਕਾਰਡ ਉੱਤੇ ਮੌਜੂਦ ਸਬੂਤ ਦੀ ਸਹੀ ਕਦਰ ਨਹੀਂ ਕੀਤੀ ਗਈ; (ਅ) ਮੁਦੱਈ ਧਿਰ ਦੀ ਗਵਾਹੀ ਵਿੱਚ ਮਹੱਤਵਪੂਰਨ ਵਿਰੋਧਤਾਵਾਂ ਉੱਤੇ ਵਿਚਾਰ ਨਹੀਂ ਕੀਤਾ ਗਿਆ; (ੲ) ਨੱਥੀ A ਵਿੱਚ ਦੱਸੀ ਚੀਜ਼ ਦੀ ਸੁਰੱਖਿਅਤ ਸੰਭਾਲ ਸਾਬਤ ਨਹੀਂ ਹੋਈ; (ਸ) ਕਾਲਪਨਿਕ ਅਪੀਲਕਰਤਾ ਨੂੰ ਵਾਜਬ ਸ਼ੱਕ ਦਾ ਲਾਭ ਨਹੀਂ ਦਿੱਤਾ ਗਿਆ; (ਹ) ਬਿਨਾਂ ਪੱਖਪਾਤ ਦੇ, ਸਜ਼ਾ ਬਹੁਤ ਜ਼ਿਆਦਾ ਹੈ.\n5. ਸਜ਼ਾ ਮੁਲਤਵੀ ਕਰਨਾ: ਧਾਰਾ 430(1) BNSS, 2023 ਅਨੁਸਾਰ, ਦੋਸ਼ੀ ਠਹਿਰਾਏ ਵਿਅਕਤੀ ਦੀ ਅਪੀਲ ਲੰਬਿਤ ਰਹਿਣ ਦੌਰਾਨ ਅਪੀਲੀ ਅਦਾਲਤ, ਲਿਖਤੀ ਕਾਰਨ ਦਰਜ ਕਰਕੇ, ਸਜ਼ਾ ਜਾਂ ਹੁਕਮ ਨੂੰ ਲਾਗੂ ਕਰਨਾ ਮੁਲਤਵੀ ਕਰ ਸਕਦੀ ਹੈ ਅਤੇ, ਜੇ ਉਹ ਹਿਰਾਸਤ ਵਿੱਚ ਹੋਵੇ, ਤਾਂ ਉਸਨੂੰ ਜ਼ਮਾਨਤ ਉੱਤੇ ਜਾਂ ਉਸਦੇ ਆਪਣੇ ਬਾਂਡ ਉੱਤੇ ਰਿਹਾਅ ਕਰ ਸਕਦੀ ਹੈ. ਇਸ ਲਈ ਆਮ ਤੌਰ ਉੱਤੇ ਵੱਖਰੀ ਅਰਜ਼ੀ ਦਿੱਤੀ ਜਾਂਦੀ ਹੈ; ਇਸ ਦੀਆਂ ਨੱਥੀਆਂ PENDING LOCAL VERIFICATION ਹਨ.\n6. ਨਿਗਰਾਨੀ ਟਿੱਪਣੀ: ਧਾਰਾ 438(1) BNSS, 2023 ਹਾਈ ਕੋਰਟ ਜਾਂ ਕਿਸੇ ਸੈਸ਼ਨ ਜੱਜ ਨੂੰ ਆਪਣੇ ਅਧਿਕਾਰ ਖੇਤਰ ਦੀ ਕਿਸੇ ਹੇਠਲੀ ਫ਼ੌਜਦਾਰੀ ਅਦਾਲਤ ਦਾ ਰਿਕਾਰਡ ਮੰਗਵਾ ਕੇ ਇਹ ਜਾਂਚਣ ਦਾ ਅਧਿਕਾਰ ਦਿੰਦੀ ਹੈ ਕਿ ਕੋਈ ਨਤੀਜਾ, ਸਜ਼ਾ ਜਾਂ ਹੁਕਮ ਸਹੀ, ਕਾਨੂੰਨੀ ਅਤੇ ਉਚਿਤ ਹੈ ਜਾਂ ਨਹੀਂ. ਧਾਰਾ 438(2) ਅਨੁਸਾਰ ਇਹ ਅਧਿਕਾਰ ਅੰਤਰਿਮ ਹੁਕਮ ਬਾਰੇ ਨਹੀਂ ਵਰਤਿਆ ਜਾਵੇਗਾ. ਧਾਰਾ 438(3) ਅਨੁਸਾਰ ਜੇ ਇੱਕ ਵਿਅਕਤੀ ਨੇ ਹਾਈ ਕੋਰਟ ਜਾਂ ਸੈਸ਼ਨ ਜੱਜ ਕੋਲ ਅਰਜ਼ੀ ਦਿੱਤੀ ਹੋਵੇ, ਤਾਂ ਉਸੇ ਵਿਅਕਤੀ ਦੀ ਹੋਰ ਅਰਜ਼ੀ ਦੂਜੀ ਅਦਾਲਤ ਵੱਲੋਂ ਨਹੀਂ ਸੁਣੀ ਜਾਵੇਗੀ.\n7. ਸਥਾਨਕ ਰਿਵਾਜ: ਸੰਗਰੂਰ ਦੀ ਸੈਸ਼ਨ ਅਦਾਲਤ ਅਤੇ ਪੰਜਾਬ ਅਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ ਦੀ ਫ਼ਾਈਲਿੰਗ ਸੂਚੀ ਅਤੇ ਕਾਗਜ਼-ਕਿਤਾਬ ਦੀਆਂ ਲੋੜਾਂ PENDING LOCAL VERIFICATION ਹਨ.\n\nਪ੍ਰਾਰਥਨਾ\nਇਸ ਲਈ ਸਤਿਕਾਰ ਸਹਿਤ ਪ੍ਰਾਰਥਨਾ ਹੈ ਕਿ ਇਹ ਮਾਣਯੋਗ ਅਦਾਲਤ ਕਿਰਪਾ ਕਰਕੇ:\n(ੳ) ਇਹ ਕਾਲਪਨਿਕ ਅਪੀਲ ਮਨਜ਼ੂਰ ਕਰੇ ਅਤੇ ਹੇਠਲੀ ਅਦਾਲਤ ਦਾ ਰਿਕਾਰਡ ਮੰਗਵਾਏ;\n(ਅ) ਦੋਸ਼-ਸਿੱਧੀ ਅਤੇ ਸਜ਼ਾ ਦਾ ਚੁਣੌਤੀ ਅਧੀਨ ਕਾਲਪਨਿਕ ਫ਼ੈਸਲਾ ਰੱਦ ਕਰਕੇ ਕਾਲਪਨਿਕ ਅਪੀਲਕਰਤਾ ਨੂੰ ਬਰੀ ਕਰੇ;\n(ੲ) ਅਪੀਲ ਲੰਬਿਤ ਰਹਿਣ ਦੌਰਾਨ ਧਾਰਾ 430 BNSS, 2023 ਅਧੀਨ ਸਜ਼ਾ ਮੁਲਤਵੀ ਕਰੇ; ਅਤੇ\n(ਸ) ਇਸ ਕਾਲਪਨਿਕ ਅਭਿਆਸ ਵਿੱਚ ਕੋਈ ਹੋਰ ਢੁਕਵਾਂ ਹੁਕਮ ਪਾਸ ਕਰੇ.\n\nਸਥਾਨ: ਸੰਗਰੂਰ (ਕਾਲਪਨਿਕ)\nਕਾਲਪਨਿਕ ਅਪੀਲਕਰਤਾ ਦਾ ਵਕੀਲ\n\nਕਾਲਪਨਿਕ ਵਿੱਦਿਅਕ ਨਮੂਨਾ · ਦਾਖ਼ਲ ਕਰਨ ਲਈ ਤਿਆਰ: ਨਹੀਂ\n\n————————————————————————\n\nPART III — VERIFICATION / AFFIDAVIT CHECKLIST AND FILING NOTES (ENRICHMENT)\nDraft — Legal Verification Pending\n\nVERIFICATION AND AFFIDAVIT CHECKLIST — criminal appeal / revision memorandum\n(i) Certified copy of the impugned judgment and the order on sentence, represented in this drill by Annexure A, with copying-agency dates checked for limitation.\n(ii) Annexure B (Vakalatnama) signed by the appellant and accepted by counsel.\n(iii) Separate application for suspension of sentence under Section 430 BNSS, 2023, where sought, with any custody certificate required by the forum.\n(iv) Statement of the provision invoked (appeal under Section 415 or revision under Section 438 BNSS, 2023) and of the correct forum.\n(v) Declaration that no earlier revision by the same person is pending or has been decided by the other revisional forum, where revision is chosen.\n\nCOMMON FILING / SCRUTINY OBJECTIONS AND COURT-OFFICE DESK NOTES\n1. Certified copy of the impugned judgment missing. Cure: obtain and attach the certified copy.\n2. Wrong forum, for example an appeal to the Sessions Court against a conviction by a Sessions Court. Cure: check Section 415(2) and (3) BNSS.\n3. Limitation not addressed. Cure: compute limitation and, if needed, seek condonation; the period is PENDING LOCAL VERIFICATION.\n4. Annexure A or Annexure B cited but not attached. Cure: attach the cited annexure.\n5. Desk note: filing index, paper-book and cause-list practice of the Sessions Court, Sangrur and of the High Court of Punjab and Haryana at Chandigarh are PENDING LOCAL VERIFICATION.\n\nFICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE\nDraft — Legal Verification Pending\n\nਭਾਗ III — ਤਸਦੀਕ / ਹਲਫ਼ਨਾਮਾ ਜਾਂਚ-ਸੂਚੀ ਅਤੇ ਫ਼ਾਈਲਿੰਗ ਨੋਟ\n\nਤਸਦੀਕ ਅਤੇ ਹਲਫ਼ਨਾਮਾ ਜਾਂਚ-ਸੂਚੀ\n(i) ਚੁਣੌਤੀ ਅਧੀਨ ਫ਼ੈਸਲੇ ਅਤੇ ਸਜ਼ਾ ਦੇ ਹੁਕਮ ਦੀ ਪ੍ਰਮਾਣਿਤ ਨਕਲ, ਜੋ ਇਸ ਅਭਿਆਸ ਵਿੱਚ ਨੱਥੀ A ਰਾਹੀਂ ਦਰਸਾਈ ਗਈ ਹੈ, ਮਿਆਦ ਲਈ ਕਾਪੀ ਏਜੰਸੀ ਦੀਆਂ ਮਿਤੀਆਂ ਜਾਂਚੀਆਂ ਗਈਆਂ.\n(ii) ਅਪੀਲਕਰਤਾ ਵੱਲੋਂ ਦਸਤਖ਼ਤਸ਼ੁਦਾ ਅਤੇ ਵਕੀਲ ਵੱਲੋਂ ਪ੍ਰਵਾਨ ਨੱਥੀ B (ਵਕਾਲਤਨਾਮਾ).\n(iii) ਜਿੱਥੇ ਮੰਗੀ ਜਾਵੇ, ਧਾਰਾ 430 BNSS, 2023 ਅਧੀਨ ਸਜ਼ਾ ਮੁਲਤਵੀ ਕਰਨ ਲਈ ਵੱਖਰੀ ਅਰਜ਼ੀ, ਫੋਰਮ ਵੱਲੋਂ ਲੋੜੀਂਦੇ ਹਿਰਾਸਤ ਸਰਟੀਫਿਕੇਟ ਸਮੇਤ.\n(iv) ਵਰਤੇ ਗਏ ਉਪਬੰਧ (ਧਾਰਾ 415 ਅਧੀਨ ਅਪੀਲ ਜਾਂ ਧਾਰਾ 438 BNSS, 2023 ਅਧੀਨ ਨਿਗਰਾਨੀ) ਅਤੇ ਸਹੀ ਫੋਰਮ ਦਾ ਵੇਰਵਾ.\n(v) ਜਿੱਥੇ ਨਿਗਰਾਨੀ ਚੁਣੀ ਜਾਵੇ, ਇਹ ਬਿਆਨ ਕਿ ਉਸੇ ਵਿਅਕਤੀ ਦੀ ਕੋਈ ਪਹਿਲੀ ਨਿਗਰਾਨੀ ਦੂਜੇ ਨਿਗਰਾਨੀ ਫੋਰਮ ਵਿੱਚ ਲੰਬਿਤ ਨਹੀਂ ਜਾਂ ਤੈਅ ਨਹੀਂ ਹੋਈ.\n\nਆਮ ਫ਼ਾਈਲਿੰਗ / ਪੜਤਾਲ ਇਤਰਾਜ਼ ਅਤੇ ਅਦਾਲਤੀ ਦਫ਼ਤਰ ਦੇ ਡੈਸਕ ਨੋਟ\n1. ਚੁਣੌਤੀ ਅਧੀਨ ਫ਼ੈਸਲੇ ਦੀ ਪ੍ਰਮਾਣਿਤ ਨਕਲ ਨਾ ਹੋਣਾ. ਹੱਲ: ਪ੍ਰਮਾਣਿਤ ਨਕਲ ਲਓ ਅਤੇ ਨਾਲ ਲਗਾਓ.\n2. ਗ਼ਲਤ ਫੋਰਮ, ਉਦਾਹਰਨ ਵਜੋਂ ਸੈਸ਼ਨ ਅਦਾਲਤ ਦੀ ਦੋਸ਼-ਸਿੱਧੀ ਵਿਰੁੱਧ ਸੈਸ਼ਨ ਅਦਾਲਤ ਵਿੱਚ ਅਪੀਲ. ਹੱਲ: ਧਾਰਾ 415(2) ਅਤੇ (3) BNSS ਜਾਂਚੋ.\n3. ਮਿਆਦ ਬਾਰੇ ਨਾ ਦੱਸਣਾ. ਹੱਲ: ਮਿਆਦ ਗਿਣੋ ਅਤੇ ਜੇ ਲੋੜ ਹੋਵੇ ਮੁਆਫ਼ੀ ਮੰਗੋ; ਮਿਆਦ ਦੀ ਅਵਧੀ PENDING LOCAL VERIFICATION ਹੈ.\n4. ਨੱਥੀ A ਜਾਂ ਨੱਥੀ B ਦਾ ਹਵਾਲਾ ਹੋਣਾ ਪਰ ਨਾਲ ਨਾ ਲਗਾਈ ਜਾਣਾ. ਹੱਲ: ਹਵਾਲਾ ਦਿੱਤੀ ਨੱਥੀ ਲਗਾਓ.\n5. ਡੈਸਕ ਨੋਟ: ਸੈਸ਼ਨ ਅਦਾਲਤ, ਸੰਗਰੂਰ ਅਤੇ ਪੰਜਾਬ ਅਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ, ਚੰਡੀਗੜ੍ਹ ਦੀ ਫ਼ਾਈਲਿੰਗ ਸੂਚੀ, ਕਾਗਜ਼-ਕਿਤਾਬ ਅਤੇ ਕਾਰਨ-ਸੂਚੀ ਦਾ ਰਿਵਾਜ PENDING LOCAL VERIFICATION ਹੈ.\n\nਕਾਲਪਨਿਕ ਵਿੱਦਿਅਕ ਨਮੂਨਾ · ਦਾਖ਼ਲ ਕਰਨ ਲਈ ਤਿਆਰ: ਨਹੀਂ\nਖਰੜਾ — ਕਾਨੂੰਨੀ ਤਸਦੀਕ ਬਾਕੀ",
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
