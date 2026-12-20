/**
 * Phase 06 (P06.09–P06.10) — Versioned Server-Side Courtroom Simulation Rubrics & Evaluator.
 *
 * SECURITY BOUNDARY:
 * - This module MUST ONLY be imported by server-side route handlers (`app/api/practice/*`)
 *   and server-side tests. NEVER import this file into any `'use client'` component.
 * - Answer keys (`acceptedChoiceIds`, `alternativeAcceptedIds`) and unreleased branch notes
 *   are NEVER returned to the browser client, page payloads, downloads, or logs.
 */

export type CourtroomEventId =
  | 'remand'
  | 'appearance'
  | 'bail'
  | 'examination-in-chief'
  | 'cross-examination'
  | 'evidentiary-objections'
  | 'arguments'
  | 'compliance';

export interface PublicCourtroomEventSpec {
  eventId: CourtroomEventId;
  scenarioRevision: string;
  rubricRevision: string;
  titleEn: string;
  titlePa: string;
  activeRole: string;
  forum: string;
  issueSummary: string;
  availableRecord: string[];
  choices: Array<{
    choiceId: string;
    label: string;
    statuteCue: string;
  }>;
}

interface PrivateRubricSpec {
  publicSpec: PublicCourtroomEventSpec;
  // Private server-side keys — NEVER serialized to client
  primaryAcceptedChoiceIds: string[];
  reviewedAlternativeChoiceIds: string[];
  unreleasedBranchNote: string;
  feedbackByChoice: Record<
    string,
    {
      status: 'acceptable' | 'needs-refinement';
      recordUseFeedback: string;
      reasoningFeedback: string;
      remainingUncertainty: string;
      orderSummary: string;
      orderSummaryPa: string;
      tasks: Array<{
        id: string;
        title: string;
        titlePa: string;
        ownerRole: string;
        supportingDocRef: string;
      }>;
    }
  >;
}

const SERVER_RUBRICS: Record<CourtroomEventId, PrivateRubricSpec> = {
  remand: {
    publicSpec: {
      eventId: 'remand',
      scenarioRevision: 'scen-remand-v1.0',
      rubricRevision: 'rubric-remand-v1.0',
      titleEn: 'First Production & Police Remand Opposition (Sec. 187 BNSS)',
      titlePa: 'ਪਹਿਲੀ ਪੇਸ਼ੀ ਅਤੇ ਪੁਲਿਸ ਰਿਮਾਂਡ ਵਿਰੋਧ (ਧਾਰਾ 187 BNSS)',
      activeRole: 'Defence Counsel (Junior Advocate)',
      forum: 'Illaqa Magistrate / Duty Magistrate (Simulated)',
      issueSummary:
        'Investigating Officer seeks 5 days police custody in fictional SYN-FIR 000/2026 without recording grounds of arrest or producing medico-legal inspection memo.',
      availableRecord: [
        'Fictional Remand Application by IO',
        'Synthetic Attachment A (FIR & Seizure Memo Extract)',
        'Case Diary (Zimni) inspection request',
      ],
      choices: [
        {
          choiceId: 'remand-oppose-safeguards',
          label: 'Oppose police custody citing Sec. 187 BNSS, arrest grounds & medical examination record; seek judicial custody',
          statuteCue: 'Sec. 187 & Sec. 47 BNSS, 2023',
        },
        {
          choiceId: 'remand-seek-copy-and-brief-custody',
          label: 'Request Court to inspect Case Diary, record injury check, and restrict remand to minimum justified duration',
          statuteCue: 'Sec. 187 & Sec. 192 BNSS (Reviewed Alternative)',
        },
        {
          choiceId: 'remand-concede-blanket',
          label: 'Concede 5 days police remand without inspecting arrest memo or medical examination record',
          statuteCue: 'Unverified Concession',
        },
      ],
    },
    primaryAcceptedChoiceIds: ['remand-oppose-safeguards'],
    reviewedAlternativeChoiceIds: ['remand-seek-copy-and-brief-custody'],
    unreleasedBranchNote: 'INTERNAL-KEY-ONLY: Phase 14 remand medico-legal escalation branch.',
    feedbackByChoice: {
      'remand-oppose-safeguards': {
        status: 'acceptable',
        recordUseFeedback: 'Correctly pointed to the absence of written arrest grounds and medical examination memo on the fictional record.',
        reasoningFeedback: 'Grounded opposition in Section 187 BNSS safeguards against mechanical police custody.',
        remainingUncertainty: 'Final remand duration depends on Magistrate’s inspection of the sealed police case diary.',
        orderSummary:
          'Simulated Order (ORD-SYN-REM-01): Police remand request declined on present record; fictional accused remanded to judicial custody with direction for medical examination and supply of remand papers.',
        orderSummaryPa:
          'ਕਾਲਪਨਿਕ ਆਰਡਰ: ਪੁਲਿਸ ਰਿਮਾਂਡ ਦੀ ਬੇਨਤੀ ਰੱਦ ਕੀਤੀ ਗਈ; ਕਾਲਪਨਿਕ ਦੋਸ਼ੀ ਨੂੰ ਨਿਆਂਇਕ ਹਿਰਾਸਤ ਵਿੱਚ ਭੇਜਿਆ ਗਿਆ ਅਤੇ ਮੈਡੀਕਲ ਜਾਂਚ ਦੇ ਹੁਕਮ ਦਿੱਤੇ ਗਏ।',
        tasks: [
          {
            id: 'task-remand-copy',
            title: 'Apply for certified copy of simulated Remand Zimni Order at Copying Agency',
            titlePa: 'ਨਕਲ ਏਜੰਸੀ ਤੋਂ ਰਿਮਾਂਡ ਜ਼ਿਮਨੀ ਆਰਡਰ ਦੀ ਤਸਦੀਕਸ਼ੁਦਾ ਨਕਲ ਅਪਲਾਈ ਕਰੋ',
            ownerRole: 'Junior Advocate / Clerk',
            supportingDocRef: 'ORD-SYN-REM-01',
          },
        ],
      },
      'remand-seek-copy-and-brief-custody': {
        status: 'acceptable',
        recordUseFeedback: 'Reviewed alternative accepted: pressed judicial scrutiny of Case Diary and mandatory injury check before any custody order.',
        reasoningFeedback: 'Balances practical courtroom persuasion with statutory safeguards under Sec. 187 & 192 BNSS.',
        remainingUncertainty: 'Ensure written objection to interrogation excesses is formally recorded in the Zimni.',
        orderSummary:
          'Simulated Order (ORD-SYN-REM-02): Case Diary perused; medical examination directed prior to limited custody review; defence counsel granted meeting access per rules.',
        orderSummaryPa:
          'ਕਾਲਪਨਿਕ ਆਰਡਰ: ਕੇਸ ਡਾਇਰੀ ਵੇਖੀ ਗਈ; ਮੈਡੀਕਲ ਜਾਂਚ ਅਤੇ ਵਕੀਲ ਮੁਲਾਕਾਤ ਦੇ ਹੁਕਮ ਦਰਜ ਕੀਤੇ ਗਏ।',
        tasks: [
          {
            id: 'task-remand-medical',
            title: 'Verify medical examination memo compliance before next production',
            titlePa: 'ਅਗਲੀ ਪੇਸ਼ੀ ਤੋਂ ਪਹਿਲਾਂ ਮੈਡੀਕਲ ਜਾਂਚ ਰਿਪੋਰਟ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ',
            ownerRole: 'Junior Advocate',
            supportingDocRef: 'ORD-SYN-REM-02',
          },
        ],
      },
      'remand-concede-blanket': {
        status: 'needs-refinement',
        recordUseFeedback: 'Overlooked missing arrest grounds and medical check visible in the fictional record.',
        reasoningFeedback: 'Defence counsel should never concede mechanical police custody without insisting on statutory safeguards.',
        remainingUncertainty: 'Re-attempt with statutory objection to protect custody rights.',
        orderSummary:
          'Simulated Order (ORD-SYN-REM-03): No objection recorded by counsel; police custody granted on IO request (refinement recommended).',
        orderSummaryPa: 'ਕਾਲਪਨਿਕ ਆਰਡਰ: ਵਕੀਲ ਵੱਲੋਂ ਕੋਈ ਇਤਰਾਜ਼ ਨਾ ਹੋਣ ਕਾਰਨ ਪੁਲਿਸ ਰਿਮਾਂਡ ਮਨਜ਼ੂਰ।',
        tasks: [
          {
            id: 'task-remand-review',
            title: 'Review Module 01 Sec. 187 BNSS safeguards and move medical inspection application',
            titlePa: 'ਮੋਡੀਊਲ 01 ਧਾਰਾ 187 BNSS ਪੜ੍ਹੋ ਅਤੇ ਮੈਡੀਕਲ ਜਾਂਚ ਦੀ ਅਰਜ਼ੀ ਤਿਆਰ ਕਰੋ',
            ownerRole: 'Junior Advocate',
            supportingDocRef: 'ORD-SYN-REM-03',
          },
        ],
      },
    },
  },
  appearance: {
    publicSpec: {
      eventId: 'appearance',
      scenarioRevision: 'scen-appear-v1.0',
      rubricRevision: 'rubric-appear-v1.0',
      titleEn: 'First Appearance, Supply of Copies & Exemption Motion',
      titlePa: 'ਅਦਾਲਤੀ ਹਾਜ਼ਰੀ, ਨਕਲਾਂ ਦੀ ਸਪਲਾਈ ਅਤੇ ਹਾਜ਼ਰੀ ਛੋਟ',
      activeRole: 'Defence Counsel (Junior Advocate)',
      forum: 'Trial Court (JMIC — Simulated)',
      issueSummary:
        'Challan has been presented; Naib Court hands over incomplete copy set missing electronic hash certificate and recovery site plan.',
      availableRecord: ['Fictional Challan Index', 'Synthetic Attachment A', 'Vakalatnama (Annexure B)'],
      choices: [
        {
          choiceId: 'appear-endorse-deficiency',
          label: 'Accept supplied papers under written endorsement noting specific missing documents under Sec. 230 BNSS',
          statuteCue: 'Sec. 230 BNSS / Sec. 207 CrPC',
        },
        {
          choiceId: 'appear-sign-blank',
          label: 'Sign "copies received complete" without verifying annexures against challan index',
          statuteCue: 'Risky Practice',
        },
      ],
    },
    primaryAcceptedChoiceIds: ['appear-endorse-deficiency'],
    reviewedAlternativeChoiceIds: [],
    unreleasedBranchNote: 'INTERNAL-KEY-ONLY: Supply of digital clone copy protocol.',
    feedbackByChoice: {
      'appear-endorse-deficiency': {
        status: 'acceptable',
        recordUseFeedback: 'Compared received papers against the challan index before signing receipt.',
        reasoningFeedback: 'Preserves statutory right to complete prosecution papers under Sec. 230 BNSS before charge arguments.',
        remainingUncertainty: 'Confirm Ahlmad records the deficiency in the Zimni order so the matter does not jump straight to charge.',
        orderSummary:
          'Simulated Order (ORD-SYN-APP-01): Partial challan copies supplied; Naib Court directed to supply deficient site plan & certificate copies prior to consideration on charge.',
        orderSummaryPa:
          'ਕਾਲਪਨਿਕ ਆਰਡਰ: ਅਧੂਰੀਆਂ ਨਕਲਾਂ ਦਿੱਤੀਆਂ ਗਈਆਂ; ਨਾਇਬ ਕੋਰਟ ਨੂੰ ਬਾਕੀ ਦਸਤਾਵੇਜ਼ ਚਾਰਜ ਤੋਂ ਪਹਿਲਾਂ ਦੇਣ ਦੇ ਹੁਕਮ।',
        tasks: [
          {
            id: 'task-app-verify-copies',
            title: 'Verify receipt of deficient site plan & certificate from Naib Court on next Peshi',
            titlePa: 'ਅਗਲੀ ਪੇਸ਼ੀ ਉੱਤੇ ਨਾਇਬ ਕੋਰਟ ਤੋਂ ਬਾਕੀ ਦਸਤਾਵੇਜ਼ਾਂ ਦੀ ਨਕਲ ਪ੍ਰਾਪਤ ਕਰੋ',
            ownerRole: 'Junior Advocate',
            supportingDocRef: 'ORD-SYN-APP-01',
          },
        ],
      },
      'appear-sign-blank': {
        status: 'needs-refinement',
        recordUseFeedback: 'Signed complete receipt despite missing annexures in the fictional challan packet.',
        reasoningFeedback: 'Once "copies received complete" is endorsed, raising a missing-document objection later becomes harder.',
        remainingUncertainty: 'Move a formal inspection & copy deficiency application before charge.',
        orderSummary:
          'Simulated Order (ORD-SYN-APP-02): Copies recorded as supplied complete; matter adjourned for arguments on charge.',
        orderSummaryPa: 'ਕਾਲਪਨਿਕ ਆਰਡਰ: ਨਕਲਾਂ ਪੂਰੀਆਂ ਦਰਜ ਕੀਤੀਆਂ ਗਈਆਂ; ਮਾਮਲਾ ਚਾਰਜ ਬਹਿਸ ਲਈ ਮੁਲਤਵੀ।',
        tasks: [
          {
            id: 'task-app-inspect',
            title: 'File Muaina inspection slip with Ahlmad to trace missing challan annexures',
            titlePa: 'ਗੁੰਮ ਦਸਤਾਵੇਜ਼ ਵੇਖਣ ਲਈ ਅਹਿਲਮਦ ਕੋਲ ਮੁਆਇਨਾ ਸਲਿੱਪ ਦਾਖ਼ਲ ਕਰੋ',
            ownerRole: 'Junior Advocate',
            supportingDocRef: 'ORD-SYN-APP-02',
          },
        ],
      },
    },
  },
  bail: {
    publicSpec: {
      eventId: 'bail',
      scenarioRevision: 'scen-bail-v1.0',
      rubricRevision: 'rubric-bail-v1.0',
      titleEn: 'Regular Bail Hearing on Cured Application (rev-2)',
      titlePa: 'ਸੁਧਾਰੀ ਅਰਜ਼ੀ (rev-2) ਉੱਤੇ ਰੈਗੂਲਰ ਜ਼ਮਾਨਤ ਸੁਣਵਾਈ',
      activeRole: 'Defence Counsel (Junior Advocate)',
      forum: 'Illaqa Magistrate / Sessions Court, Sangrur (Simulated)',
      issueSummary:
        'Following removal of the Annexure A scrutiny objection, present regular bail submissions in fictional SYN-FIR 000/2026 while APP opposes citing pending verification.',
      availableRecord: [
        'Cured Bail Application (rev-2) with Synthetic Attachment A & B',
        'Fictional Custody Note (investigation substantially complete)',
        'Local Surety Readiness Sheet',
      ],
      choices: [
        {
          choiceId: 'bail-structured-submissions',
          label: 'Argue completed recovery, absence of flight risk, local Sangrur surety readiness, and bail-as-rule principles under BNSS',
          statuteCue: 'Sec. 480 / 483 BNSS, 2023',
        },
        {
          choiceId: 'bail-interim-notice',
          label: 'Press for short-date police report with interim protection / expeditious disposal on record',
          statuteCue: 'Sec. 480 BNSS (Reviewed Alternative)',
        },
        {
          choiceId: 'bail-uncited-case',
          label: 'Cite an unverified oral case name without checking the official court PDF or facts',
          statuteCue: 'Violates Citation Accuracy Protocol',
        },
      ],
    },
    primaryAcceptedChoiceIds: ['bail-structured-submissions'],
    reviewedAlternativeChoiceIds: ['bail-interim-notice'],
    unreleasedBranchNote: 'INTERNAL-KEY-ONLY: Sessions escalation & HC CRM-M fallback.',
    feedbackByChoice: {
      'bail-structured-submissions': {
        status: 'acceptable',
        recordUseFeedback: 'Relied squarely on cured rev-2 annexures (Attachment A & B) without inventing case citations.',
        reasoningFeedback: 'Addressed the core judicial factors: custody status, recovery completion, non-tampering, and local surety.',
        remainingUncertainty: 'Release requires separate compliance step: furnishing bail/surety bonds before Ahlmad and securing release Robkar.',
        orderSummary:
          'Simulated Order (ORD-SYN-BAIL-01): Regular bail allowed on cured application rev-2 subject to furnishing personal & local surety bond before Trial Court. Communication of order and bond compliance remain separate steps.',
        orderSummaryPa:
          'ਕਾਲਪਨਿਕ ਆਰਡਰ (ORD-SYN-BAIL-01): ਸੁਧਾਰੀ ਅਰਜ਼ੀ rev-2 ਉੱਤੇ ਰੈਗੂਲਰ ਜ਼ਮਾਨਤ ਮਨਜ਼ੂਰ। ਨਿੱਜੀ ਅਤੇ ਸਥਾਨਕ ਜ਼ਮਾਨਤੀ ਬਾਂਡ ਦਾਖ਼ਲ ਕਰਕੇ ਰੋਬਕਾਰ ਜਾਰੀ ਕਰਵਾਉਣਾ ਵੱਖਰੀ ਕਾਰਵਾਈ ਹੈ।',
        tasks: [
          {
            id: 'task-bail-bond',
            title: 'Furnish Personal Bond & Local Surety Affidavit (with Jamabandi/RC verification) before Criminal Ahlmad',
            titlePa: 'ਕ੍ਰਿਮੀਨਲ ਅਹਿਲਮਦ ਕੋਲ ਨਿੱਜੀ ਬਾਂਡ ਅਤੇ ਜ਼ਮਾਨਤੀ ਹਲਫ਼ਨਾਮਾ (ਜਮ੍ਹਾਂਬੰਦੀ/RC ਸਮੇਤ) ਦਾਖ਼ਲ ਕਰੋ',
            ownerRole: 'Junior Advocate & Surety',
            supportingDocRef: 'ORD-SYN-BAIL-01',
          },
          {
            id: 'task-bail-robkar',
            title: 'Verify issuance and dispatch of Release Robkar to Jail Superintendent (do not assume automatic release)',
            titlePa: 'ਜੇਲ੍ਹ ਸੁਪਰਡੈਂਟ ਨੂੰ ਰਿਹਾਈ ਰੋਬਕਾਰ ਜਾਰੀ ਹੋਣ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ',
            ownerRole: 'Advocate Clerk (Munshi)',
            supportingDocRef: 'ORD-SYN-BAIL-01',
          },
        ],
      },
      'bail-interim-notice': {
        status: 'acceptable',
        recordUseFeedback: 'Reviewed alternative accepted: anchored submission in rev-2 record while pressing for time-bound police reply.',
        reasoningFeedback: 'Practical courtroom step when APP seeks time to verify antecedents.',
        remainingUncertainty: 'Next hearing date must be verified from the official cause list / Zimni copy.',
        orderSummary:
          'Simulated Order (ORD-SYN-BAIL-02): Notice issued to State for police report on cured application rev-2; matter retained for disposal on next date to be notified in Zimni.',
        orderSummaryPa:
          'ਕਾਲਪਨਿਕ ਆਰਡਰ (ORD-SYN-BAIL-02): ਰਾਜ ਸਰਕਾਰ ਨੂੰ ਪੁਲਿਸ ਰਿਪੋਰਟ ਲਈ ਨੋਟਿਸ ਜਾਰੀ। ਅਗਲੀ ਤਾਰੀਖ਼ ਜ਼ਿਮਨੀ ਰਾਹੀਂ ਪੁਸ਼ਟੀ ਕਰੋ।',
        tasks: [
          {
            id: 'task-bail-track-reply',
            title: 'Obtain copy of State reply / police report before next hearing and prepare rejoinder points',
            titlePa: 'ਅਗਲੀ ਸੁਣਵਾਈ ਤੋਂ ਪਹਿਲਾਂ ਪੁਲਿਸ ਰਿਪੋਰਟ ਦੀ ਨਕਲ ਪ੍ਰਾਪਤ ਕਰੋ',
            ownerRole: 'Junior Advocate',
            supportingDocRef: 'ORD-SYN-BAIL-02',
          },
        ],
      },
      'bail-uncited-case': {
        status: 'needs-refinement',
        recordUseFeedback: 'Failed to ground arguments in rev-2 record; relied on unverified oral citation.',
        reasoningFeedback: 'Never cite unverified or fabricated precedents before a court; always carry official court PDFs.',
        remainingUncertainty: 'Re-submit using factual record and verified statutory provisions.',
        orderSummary:
          'Simulated Order (ORD-SYN-BAIL-03): Court declined to act on unverified citation; counsel directed to place verified statutory basis on record.',
        orderSummaryPa: 'ਕਾਲਪਨਿਕ ਆਰਡਰ: ਅਣ-ਤਸਦੀਕਸ਼ੁਦਾ ਹਵਾਲੇ ਕਾਰਨ ਮਾਮਲਾ ਸਪਸ਼ਟੀਕਰਨ ਲਈ ਮੁਲਤਵੀ।',
        tasks: [
          {
            id: 'task-bail-verify-citation',
            title: 'Verify any relied precedent on sci.gov.in / highcourtchd.gov.in before re-arguing',
            titlePa: 'ਮੁੜ-ਬਹਿਸ ਤੋਂ ਪਹਿਲਾਂ ਅਧਿਕਾਰਤ ਪੋਰਟਲ ਉੱਤੇ ਫ਼ੈਸਲੇ ਦੀ ਤਸਦੀਕ ਕਰੋ',
            ownerRole: 'Junior Advocate',
            supportingDocRef: 'ORD-SYN-BAIL-03',
          },
        ],
      },
    },
  },
  'examination-in-chief': {
    publicSpec: {
      eventId: 'examination-in-chief',
      scenarioRevision: 'scen-chief-v1.0',
      rubricRevision: 'rubric-chief-v1.0',
      titleEn: 'Examination-in-Chief & Exhibit Tendering Protocol',
      titlePa: 'ਮੁੱਖ ਗਵਾਹੀ (Examination-in-Chief) ਅਤੇ ਦਸਤਾਵੇਜ਼ ਪ੍ਰਮਾਣ',
      activeRole: 'Examining Counsel',
      forum: 'Trial Court Witness Box (Simulated)',
      issueSummary:
        'Witness enters the box to prove a fictional recovery memo. Counsel must lay chronological foundation without improper leading questions.',
      availableRecord: ['Fictional Recovery Memo (Unmarked)', 'Witness Statement Fixture'],
      choices: [
        {
          choiceId: 'chief-non-leading-foundation',
          label: 'Ask open chronological questions establishing presence, preparation of memo, and signature identification before tendering Exhibit',
          statuteCue: 'Secs. 142–146 BSA, 2023 (Secs. 137–142 IEA)',
        },
        {
          choiceId: 'chief-leading-fact',
          label: 'Put a leading question suggesting the disputed recovery fact directly during Examination-in-Chief',
          statuteCue: 'Prohibited on Disputed Facts (Sec. 146 BSA)',
        },
      ],
    },
    primaryAcceptedChoiceIds: ['chief-non-leading-foundation'],
    reviewedAlternativeChoiceIds: [],
    unreleasedBranchNote: 'INTERNAL-KEY-ONLY: Hostile witness permission drill.',
    feedbackByChoice: {
      'chief-non-leading-foundation': {
        status: 'acceptable',
        recordUseFeedback: 'Established witness competence and signature execution prior to formal tendering.',
        reasoningFeedback: 'Complies with Section 146 BSA prohibition against leading questions on disputed matters in chief.',
        remainingUncertainty: 'Marking as Exhibit still remains subject to opposite counsel’s mode-of-proof objection.',
        orderSummary:
          'Simulated Order (ORD-SYN-CHIEF-01): Examination-in-chief recorded; document tendered with witness signature identification; deferred for cross-examination.',
        orderSummaryPa: 'ਕਾਲਪਨਿਕ ਆਰਡਰ: ਮੁੱਖ ਗਵਾਹੀ ਦਰਜ; ਦਸਤਾਵੇਜ਼ ਪੇਸ਼ ਕੀਤਾ ਗਿਆ; ਜਿਰਾਹ ਲਈ ਮੁਲਤਵੀ।',
        tasks: [
          {
            id: 'task-chief-check-deposition',
            title: 'Verify signed deposition sheet and exhibit endorsement with Reader before leaving courtroom',
            titlePa: 'ਅਦਾਲਤ ਛੱਡਣ ਤੋਂ ਪਹਿਲਾਂ ਰੀਡਰ ਕੋਲ ਗਵਾਹੀ ਅਤੇ Exhibit ਦਰਜ ਹੋਣ ਦੀ ਜਾਂਚ ਕਰੋ',
            ownerRole: 'Junior Advocate',
            supportingDocRef: 'ORD-SYN-CHIEF-01',
          },
        ],
      },
      'chief-leading-fact': {
        status: 'needs-refinement',
        recordUseFeedback: 'Suggested a disputed core fact instead of eliciting the witness’s own account.',
        reasoningFeedback: 'Leading questions on disputed facts in Examination-in-Chief are barred unless permitted by Court under Sec. 146 BSA.',
        remainingUncertainty: 'Reframe as open who/when/what questions.',
        orderSummary:
          'Simulated Order (ORD-SYN-CHIEF-02): Defence objection to leading question sustained; counsel directed to reframe.',
        orderSummaryPa: 'ਕਾਲਪਨਿਕ ਆਰਡਰ: Leading ਸਵਾਲ ਉੱਤੇ ਇਤਰਾਜ਼ ਮਨਜ਼ੂਰ; ਸਵਾਲ ਦੁਬਾਰਾ ਪੁੱਛਣ ਦੇ ਹੁਕਮ।',
        tasks: [
          {
            id: 'task-chief-reframe',
            title: 'Prepare non-leading chronological question sheet under BSA Secs. 142–146',
            titlePa: 'ਧਾਰਾ 142–146 BSA ਅਧੀਨ ਗੈਰ-Leading ਸਵਾਲ ਸੂਚੀ ਤਿਆਰ ਕਰੋ',
            ownerRole: 'Junior Advocate',
            supportingDocRef: 'ORD-SYN-CHIEF-02',
          },
        ],
      },
    },
  },
  'cross-examination': {
    publicSpec: {
      eventId: 'cross-examination',
      scenarioRevision: 'scen-cross-v1.0',
      rubricRevision: 'rubric-cross-v1.0',
      titleEn: 'Cross-Examination & Prior Statement Contradiction (Sec. 148 BSA)',
      titlePa: 'ਜਿਰਾਹ (Cross-Examination) ਅਤੇ ਪੁਰਾਣੇ ਬਿਆਨ ਨਾਲ ਟਕਰਾਅ',
      activeRole: 'Defence Counsel (Cross-Examiner)',
      forum: 'Trial Court Witness Box (Simulated)',
      issueSummary:
        'Prosecution witness testifies in court that the raid took place at 6:00 PM, whereas their earlier Sec. 180 BNSS / 161 CrPC statement records 11:00 AM.',
      availableRecord: ['Courtroom Deposition Draft', 'Fictional Sec. 180 BNSS / 161 CrPC Statement Fixture'],
      choices: [
        {
          choiceId: 'cross-confront-148-bsa',
          label: 'Draw witness attention to the exact portion of the prior statement, read it aloud, seek explanation, and reserve proof through IO',
          statuteCue: 'Sec. 148 BSA / Sec. 145 IEA & Proviso to Sec. 181 BNSS',
        },
        {
          choiceId: 'cross-argue-without-confronting',
          label: 'Skip confronting the witness now and plan to point out the contradiction only in final arguments',
          statuteCue: 'Procedural Fatal Error',
        },
      ],
    },
    primaryAcceptedChoiceIds: ['cross-confront-148-bsa'],
    reviewedAlternativeChoiceIds: [],
    unreleasedBranchNote: 'INTERNAL-KEY-ONLY: IO proof of confronted portion A to A.',
    feedbackByChoice: {
      'cross-confront-148-bsa': {
        status: 'acceptable',
        recordUseFeedback: 'Followed exact statutory confrontation sequence using the prior statement portion.',
        reasoningFeedback: 'Under Sec. 148 BSA / Sec. 145 IEA, an unconfronted prior contradiction cannot be used to impeach credit.',
        remainingUncertainty: 'Remember to formally prove the confronted portion when the Investigating Officer enters the box.',
        orderSummary:
          'Simulated Order (ORD-SYN-CROSS-01): Prior statement portion confronted to witness and noted on record; IO examination scheduled for formal proof.',
        orderSummaryPa: 'ਕਾਲਪਨਿਕ ਆਰਡਰ: ਪੁਰਾਣੇ ਬਿਆਨ ਦਾ ਹਿੱਸਾ ਗਵਾਹ ਸਾਹਮਣੇ ਰੱਖ ਕੇ ਦਰਜ ਕੀਤਾ ਗਿਆ; IO ਦੀ ਗਵਾਹੀ ਬਾਕੀ।',
        tasks: [
          {
            id: 'task-cross-io-proof',
            title: 'Flag confronted portion for formal proof during Investigating Officer cross-examination',
            titlePa: 'IO ਦੀ ਜਿਰਾਹ ਦੌਰਾਨ ਟਕਰਾਅ ਵਾਲੇ ਹਿੱਸੇ ਨੂੰ ਸਾਬਤ ਕਰਨ ਲਈ ਨਿਸ਼ਾਨ ਲਗਾਓ',
            ownerRole: 'Junior Advocate',
            supportingDocRef: 'ORD-SYN-CROSS-01',
          },
        ],
      },
      'cross-argue-without-confronting': {
        status: 'needs-refinement',
        recordUseFeedback: 'Failed to confront the witness with the inconsistent portion while in the witness box.',
        reasoningFeedback: 'Without confrontation under Sec. 148 BSA / Sec. 145 IEA, the Trial Court cannot legally rely on the contradiction.',
        remainingUncertainty: 'Move recall application if necessary, or practise confrontation steps in Module 08.',
        orderSummary:
          'Simulated Order (ORD-SYN-CROSS-02): Cross-examination closed without confronting prior statement portion.',
        orderSummaryPa: 'ਕਾਲਪਨਿਕ ਆਰਡਰ: ਪੁਰਾਣੇ ਬਿਆਨ ਨਾਲ ਟਕਰਾਅ ਦਰਜ ਕੀਤੇ ਬਿਨਾਂ ਜਿਰਾਹ ਸਮਾਪਤ।',
        tasks: [
          {
            id: 'task-cross-review-m08',
            title: 'Review Module 08 Section 148 BSA confrontation checklist before next witness',
            titlePa: 'ਅਗਲੇ ਗਵਾਹ ਤੋਂ ਪਹਿਲਾਂ ਮੋਡੀਊਲ 08 ਧਾਰਾ 148 BSA ਚੈੱਕਲਿਸਟ ਪੜ੍ਹੋ',
            ownerRole: 'Junior Advocate',
            supportingDocRef: 'ORD-SYN-CROSS-02',
          },
        ],
      },
    },
  },
  'evidentiary-objections': {
    publicSpec: {
      eventId: 'evidentiary-objections',
      scenarioRevision: 'scen-evobj-v1.0',
      rubricRevision: 'rubric-evobj-v1.0',
      titleEn: 'Evidentiary Objection: Electronic CCTV Clip Without Sec. 63 BSA Certificate',
      titlePa: 'ਸਬੂਤ ਇਤਰਾਜ਼: ਧਾਰਾ 63 BSA ਸਰਟੀਫਿਕੇਟ ਤੋਂ ਬਿਨਾਂ CCTV ਕਲਿੱਪ',
      activeRole: 'Defence Counsel',
      forum: 'Trial Court (Simulated)',
      issueSummary:
        'Prosecution tenders a pen-drive copy of CCTV footage without a Sec. 63 BSA / Sec. 65B IEA Schedule certificate or hash-value proof, asking it to be exhibited.',
      availableRecord: ['Fictional Pen-Drive CCTV Clip', 'Absence of Schedule Certificate'],
      choices: [
        {
          choiceId: 'evobj-timely-mode-objection',
          label: 'Raise immediate objection to admissibility & mode of proof under Sec. 63 BSA, keeping source, visual content & identification distinct',
          statuteCue: 'Sec. 63 BSA, 2023 (Sec. 65B IEA)',
        },
        {
          choiceId: 'evobj-stay-silent',
          label: 'Allow the clip to be exhibited without objection and wait for appellate stage',
          statuteCue: 'Waiver Risk on Mode of Proof',
        },
      ],
    },
    primaryAcceptedChoiceIds: ['evobj-timely-mode-objection'],
    reviewedAlternativeChoiceIds: [],
    unreleasedBranchNote: 'INTERNAL-KEY-ONLY: Separate ruling on identification vs source.',
    feedbackByChoice: {
      'evobj-timely-mode-objection': {
        status: 'acceptable',
        recordUseFeedback: 'Raised objection at the exact moment of tendering so it enters the deposition record.',
        reasoningFeedback: 'Preserves Sec. 63 BSA admissibility bar and keeps source integrity, image content, and person identification as three separate questions.',
        remainingUncertainty: 'Inspect the item further in the dedicated Evidence Workbench (P06.14).',
        orderSummary:
          'Simulated Order (ORD-SYN-OBJ-01): Defence objection to mode of proof and absence of Sec. 63 BSA certificate recorded; clip kept only for identification subject to proof, not admitted as substantive exhibit.',
        orderSummaryPa:
          'ਕਾਲਪਨਿਕ ਆਰਡਰ: ਧਾਰਾ 63 BSA ਸਰਟੀਫਿਕੇਟ ਦੀ ਗੈਰ-ਮੌਜੂਦਗੀ ਦਾ ਇਤਰਾਜ਼ ਦਰਜ; ਕਲਿੱਪ ਪੱਕੇ Exhibit ਵਜੋਂ ਸਵੀਕਾਰ ਨਹੀਂ ਕੀਤੀ ਗਈ।',
        tasks: [
          {
            id: 'task-evobj-workbench',
            title: 'Record source, visual content, and identification disputes separately in Evidence Workbench',
            titlePa: 'ਸਬੂਤ ਵਰਕਬੈਂਚ ਵਿੱਚ ਸਰੋਤ, ਦ੍ਰਿਸ਼ ਅਤੇ ਪਛਾਣ ਦੇ ਸਵਾਲ ਵੱਖਰੇ ਦਰਜ ਕਰੋ',
            ownerRole: 'Junior Advocate',
            supportingDocRef: 'ORD-SYN-OBJ-01',
          },
        ],
      },
      'evobj-stay-silent': {
        status: 'needs-refinement',
        recordUseFeedback: 'Missed the window to record a timely mode-of-proof objection on the deposition sheet.',
        reasoningFeedback: 'Unobjected mode-of-proof defects are difficult to revive later; always request the Court to record your objection verbatim.',
        remainingUncertainty: 'Still contest weight, visual clarity, and identification in final arguments.',
        orderSummary:
          'Simulated Order (ORD-SYN-OBJ-02): Clip marked without recorded mode-of-proof objection (refinement recommended).',
        orderSummaryPa: 'ਕਾਲਪਨਿਕ ਆਰਡਰ: ਬਿਨਾਂ ਦਰਜ ਇਤਰਾਜ਼ ਦੇ ਕਲਿੱਪ ਮਾਰਕ ਕੀਤੀ ਗਈ।',
        tasks: [
          {
            id: 'task-evobj-weight',
            title: 'Prepare written objection on evidentiary weight and identity proof under BSA 2023',
            titlePa: 'ਸਬੂਤ ਦੀ ਭਰੋਸੇਯੋਗਤਾ ਅਤੇ ਪਛਾਣ ਉੱਤੇ ਲਿਖਤੀ ਦਲੀਲਾਂ ਤਿਆਰ ਕਰੋ',
            ownerRole: 'Junior Advocate',
            supportingDocRef: 'ORD-SYN-OBJ-02',
          },
        ],
      },
    },
  },
  arguments: {
    publicSpec: {
      eventId: 'arguments',
      scenarioRevision: 'scen-arg-v1.0',
      rubricRevision: 'rubric-arg-v1.0',
      titleEn: 'Final Arguments: Separating Substantive, Procedural & Evidentiary Gaps',
      titlePa: 'ਅੰਤਿਮ ਬਹਿਸ: ਕਾਨੂੰਨੀ, ਪ੍ਰਕਿਰਿਆ ਅਤੇ ਸਬੂਤ ਦੀਆਂ ਖਾਮੀਆਂ',
      activeRole: 'Defence Counsel',
      forum: 'Trial Court Final Arguments (Simulated)',
      issueSummary:
        'Present concise final submissions highlighting broken Malkhana link evidence (Register XIX / RC 21) and unproved electronic clip.',
      availableRecord: ['Trial Deposition Extracts', 'Malkhana Register XIX Note', 'Recorded Sec. 63 BSA Objection'],
      choices: [
        {
          choiceId: 'arg-structured-record',
          label: 'Structure submissions under (1) Statutory Ingredients, (2) Chain-of-Custody Gaps (Register XIX/RC 21), and (3) Recorded Evidentiary Objections',
          statuteCue: 'Sec. 352 BNSS & Punjab Police Rules 27.1',
        },
        {
          choiceId: 'arg-emotional-only',
          label: 'Deliver general oral assertions without tying points to exhibits, witnesses, or statutory provisions',
          statuteCue: 'Unstructured Advocacy',
        },
      ],
    },
    primaryAcceptedChoiceIds: ['arg-structured-record'],
    reviewedAlternativeChoiceIds: [],
    unreleasedBranchNote: 'INTERNAL-KEY-ONLY: Written synopsis tender under Sec. 352 BNSS.',
    feedbackByChoice: {
      'arg-structured-record': {
        status: 'acceptable',
        recordUseFeedback: 'Anchored every legal point directly in the fictional exhibits, register gaps, and recorded objections.',
        reasoningFeedback: 'Clearly separated statutory ingredients from evidentiary admissibility and weight.',
        remainingUncertainty: 'Tender concise written arguments under Sec. 352 BNSS with copy to APP.',
        orderSummary:
          'Simulated Order (ORD-SYN-ARG-01): Arguments heard in part; counsel permitted to file concise written synopsis under Sec. 352 BNSS with copy to prosecution.',
        orderSummaryPa: 'ਕਾਲਪਨਿਕ ਆਰਡਰ: ਬਹਿਸ ਸੁਣੀ ਗਈ; ਧਾਰਾ 352 BNSS ਅਧੀਨ ਲਿਖਤੀ ਸੰਖੇਪ ਦਾਖ਼ਲ ਕਰਨ ਦੀ ਆਗਿਆ।',
        tasks: [
          {
            id: 'task-arg-synopsis',
            title: 'Serve copy of brief written synopsis on APP and file with Reader',
            titlePa: 'APP ਨੂੰ ਲਿਖਤੀ ਬਹਿਸ ਦੀ ਨਕਲ ਦੇ ਕੇ ਰੀਡਰ ਕੋਲ ਦਾਖ਼ਲ ਕਰੋ',
            ownerRole: 'Junior Advocate',
            supportingDocRef: 'ORD-SYN-ARG-01',
          },
        ],
      },
      'arg-emotional-only': {
        status: 'needs-refinement',
        recordUseFeedback: 'Did not tie oral submissions to record exhibits or witness admissions.',
        reasoningFeedback: 'Criminal trial benches decide on proved record and statutory ingredients, not unsupported assertions.',
        remainingUncertainty: 'Reorganise points using the Document Index and Evidence Workbench notes.',
        orderSummary:
          'Simulated Order (ORD-SYN-ARG-02): Counsel sought time to prepare record-referenced written submissions.',
        orderSummaryPa: 'ਕਾਲਪਨਿਕ ਆਰਡਰ: ਰਿਕਾਰਡ ਅਧਾਰਤ ਬਹਿਸ ਤਿਆਰ ਕਰਨ ਲਈ ਸਮਾਂ ਦਿੱਤਾ ਗਿਆ।',
        tasks: [
          {
            id: 'task-arg-index',
            title: 'Map every argument point to an exhibit or witness page before resumed hearing',
            titlePa: 'ਹਰ ਦਲੀਲ ਨੂੰ ਗਵਾਹੀ ਅਤੇ ਦਸਤਾਵੇਜ਼ ਨੰਬਰ ਨਾਲ ਜੋੜੋ',
            ownerRole: 'Junior Advocate',
            supportingDocRef: 'ORD-SYN-ARG-02',
          },
        ],
      },
    },
  },
  compliance: {
    publicSpec: {
      eventId: 'compliance',
      scenarioRevision: 'scen-comp-v1.0',
      rubricRevision: 'rubric-comp-v1.0',
      titleEn: 'Post-Order Compliance: Order vs Communication vs Actual Execution',
      titlePa: 'ਆਰਡਰ ਤੋਂ ਬਾਅਦ ਪਾਲਣਾ: ਆਰਡਰ, ਸੂਚਨਾ ਅਤੇ ਅਸਲ ਕਾਰਵਾਈ',
      activeRole: 'Junior Advocate & Clerk',
      forum: 'Ahlmad Desk & Copying Agency (Simulated)',
      issueSummary:
        'A bail / Superdari order has been dictated in open court. Determine the exact post-order compliance sequence without assuming automatic execution.',
      availableRecord: ['Dictated Simulated Zimni Order', 'Surety / RC Documents (Annexure C)'],
      choices: [
        {
          choiceId: 'comp-three-stage-verify',
          label: 'Track (1) Order signing/certified copy, (2) Bond/Superdarinama verification before Ahlmad, and (3) Actual Robkar/Release communication separately',
          statuteCue: 'P&H High Court Rules Vol. III Ch. 10',
        },
        {
          choiceId: 'comp-assume-done',
          label: 'Mark compliance complete immediately upon oral dictation without verifying bond acceptance or Robkar dispatch',
          statuteCue: 'Common Junior Advocate Mistake',
        },
      ],
    },
    primaryAcceptedChoiceIds: ['comp-three-stage-verify'],
    reviewedAlternativeChoiceIds: [],
    unreleasedBranchNote: 'INTERNAL-KEY-ONLY: Jail e-Robkar verification protocol.',
    feedbackByChoice: {
      'comp-three-stage-verify': {
        status: 'acceptable',
        recordUseFeedback: 'Correctly separated judicial order dictation from official communication and actual compliance.',
        reasoningFeedback: 'Prevents avoidable detention or vehicle hold-ups caused by unverified bonds or unissued Robkars.',
        remainingUncertainty: 'Always confirm signed Robkar receipt at the jail / Malkhana desk.',
        orderSummary:
          'Simulated Order (ORD-SYN-COMP-01): Post-order compliance checklist verified — certified copy applied, bond verification scheduled before Ahlmad, Robkar issuance tracked separately.',
        orderSummaryPa:
          'ਕਾਲਪਨਿਕ ਆਰਡਰ: ਪਾਲਣਾ ਪ੍ਰਕਿਰਿਆ ਤਸਦੀਕ — ਨਕਲ ਅਪਲਾਈ, ਬਾਂਡ ਤਸਦੀਕ ਅਤੇ ਰੋਬਕਾਰ ਜਾਰੀ ਹੋਣ ਦੀ ਵੱਖਰੀ ਨਿਗਰਾਨੀ।',
        tasks: [
          {
            id: 'task-comp-verify-robkar',
            title: 'Confirm Ahlmad endorsement on bond & collect Robkar dispatch reference',
            titlePa: 'ਬਾਂਡ ਉੱਤੇ ਅਹਿਲਮਦ ਦੀ ਤਸਦੀਕ ਅਤੇ ਰੋਬਕਾਰ ਰਵਾਨਗੀ ਨੰਬਰ ਨੋਟ ਕਰੋ',
            ownerRole: 'Junior Advocate / Munshi',
            supportingDocRef: 'ORD-SYN-COMP-01',
          },
        ],
      },
      'comp-assume-done': {
        status: 'needs-refinement',
        recordUseFeedback: 'Collapsed order dictation and physical release into one step.',
        reasoningFeedback: 'An oral or signed order does not automatically release a person or vehicle until bonds are verified and Robkar is communicated.',
        remainingUncertainty: 'Update task status only after physical verification.',
        orderSummary:
          'Simulated Order (ORD-SYN-COMP-02): Compliance remains pending — bonds not yet verified and Robkar not yet dispatched.',
        orderSummaryPa: 'ਕਾਲਪਨਿਕ ਆਰਡਰ: ਪਾਲਣਾ ਬਾਕੀ — ਬਾਂਡ ਤਸਦੀਕ ਅਤੇ ਰੋਬਕਾਰ ਰਵਾਨਗੀ ਅਜੇ ਨਹੀਂ ਹੋਈ।',
        tasks: [
          {
            id: 'task-comp-cure',
            title: 'Present surety papers before Ahlmad and verify Robkar dispatch',
            titlePa: 'ਅਹਿਲਮਦ ਕੋਲ ਜ਼ਮਾਨਤੀ ਕਾਗ਼ਜ਼ ਪੇਸ਼ ਕਰੋ ਅਤੇ ਰੋਬਕਾਰ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ',
            ownerRole: 'Junior Advocate',
            supportingDocRef: 'ORD-SYN-COMP-02',
          },
        ],
      },
    },
  },
};

/**
 * Returns ONLY public scenario descriptors (zero answer keys or unreleased branches).
 */
export function listPublicCourtroomEvents(): PublicCourtroomEventSpec[] {
  return Object.values(SERVER_RUBRICS).map((entry) => entry.publicSpec);
}

/**
 * Server-side evaluation bound to exact scenarioRevision & rubricRevision.
 * Never returns answer keys or unreleased branches.
 */
export function evaluateCourtroomSubmission(input: {
  eventId: CourtroomEventId;
  scenarioRevision: string;
  rubricRevision: string;
  choiceId: string;
}):
  | {
      ok: true;
      eventId: CourtroomEventId;
      scenarioRevision: string;
      rubricRevision: string;
      selectedChoiceId: string;
      status: 'acceptable' | 'needs-refinement';
      recordUseFeedback: string;
      reasoningFeedback: string;
      remainingUncertainty: string;
      orderReference: string;
      presidingForum: string;
      orderSummary: string;
      orderSummaryPa: string;
      nextHearingDate: null;
      tasks: Array<{
        id: string;
        title: string;
        titlePa: string;
        ownerRole: string;
        status: 'pending';
        supportingDocRef: string;
      }>;
    }
  | { ok: false; error: string } {
  const spec = SERVER_RUBRICS[input.eventId];
  if (!spec) {
    return { ok: false, error: 'Unknown courtroom simulation event.' };
  }
  if (
    spec.publicSpec.scenarioRevision !== input.scenarioRevision ||
    spec.publicSpec.rubricRevision !== input.rubricRevision
  ) {
    return {
      ok: false,
      error: 'Scenario or rubric revision mismatch. Reload the latest reviewed scenario before submitting.',
    };
  }
  const outcome = spec.feedbackByChoice[input.choiceId];
  if (!outcome) {
    return { ok: false, error: 'Invalid courtroom choice for this scenario revision.' };
  }

  // Verify against private keys internally without exposing keys
  const isAccepted =
    spec.primaryAcceptedChoiceIds.includes(input.choiceId) ||
    spec.reviewedAlternativeChoiceIds.includes(input.choiceId);

  return {
    ok: true,
    eventId: input.eventId,
    scenarioRevision: spec.publicSpec.scenarioRevision,
    rubricRevision: spec.publicSpec.rubricRevision,
    selectedChoiceId: input.choiceId,
    status: isAccepted ? 'acceptable' : 'needs-refinement',
    recordUseFeedback: outcome.recordUseFeedback,
    reasoningFeedback: outcome.reasoningFeedback,
    remainingUncertainty: outcome.remainingUncertainty,
    orderReference: `ORD-SYN-${input.eventId.toUpperCase().slice(0, 6)}-06`,
    presidingForum: spec.publicSpec.forum,
    orderSummary: outcome.orderSummary,
    orderSummaryPa: outcome.orderSummaryPa,
    // Never fabricate a hearing date (P06.11)
    nextHearingDate: null,
    tasks: outcome.tasks.map((t) => ({
      ...t,
      status: 'pending' as const,
    })),
  };
}
