/**
 * Phase 06 (P06.14–P06.15) — Dedicated Evidence Workbench (BSA 2023 & IEA 1872)
 * and Three Law Comparison Workbenches (IPC ↔ BNS, CrPC ↔ BNSS, IEA ↔ BSA)
 * with Independent 3-Axis Transitional Applicability Analysis.
 */

export const INDETERMINATE_REVIEW_MESSAGE = 'Indeterminate — Further Legal Review Required';

export type EvidenceRegime = 'BSA_2023' | 'IEA_1872';

export interface EvidenceWorkbenchItem {
  id: string;
  originalLabel: string; // Preserves original label; never invents court numbering convention
  category: 'electronic-cctv' | 'documentary-memo' | 'witness-statement' | 'forensic-report';
  titleEn: string;
  titlePa: string;
  isFictionalFixture: true;
  // Phase 14-ready independent evidence fields (Section 08)
  disputedProposition: string;
  makerOrCustodian: string;
  identificationStatus: 'unresolved' | 'contested' | 'supported-on-fixture';
  authenticityStatus: 'unresolved' | 'objected' | 'certificate-missing';
  proposedProofRoute: string;
  objection: string;
  responseNote: string;
  rulingStatus: 'pending-ruling' | 'marked-subject-to-proof' | 'objection-recorded';
  weightAssessment: string;
  unresolvedIssue: string;
  linkedTestimony: string;
  regimeProvisions: {
    BSA_2023: string;
    IEA_1872: string;
  };
  sourceRefs: Array<{ label: string; url: string }>;
  // Electronic evidence subfields (distinct device, export, source & interpretation)
  electronicDetails?: {
    recordingDevice: string;
    exportMethod: string;
    sourceIntegrityCheck: string;
    interpretationCaution: string;
    // E3.01–E3.04 design reference: 3 strictly separate questions
    threeSeparateQuestions: {
      sourceOfRecordingQuestion: string;
      whatImageShowsQuestion: string;
      whoCanBeIdentifiedQuestion: string;
    };
  };
}

export const EVIDENCE_WORKBENCH_FIXTURES: EvidenceWorkbenchItem[] = [
  {
    id: 'ev-cctv-syn-01',
    originalLabel: 'Unmarked Synthetic Pen-Drive Clip [SYN-CCTV-CLIP-01]',
    category: 'electronic-cctv',
    titleEn: 'Fictional Street CCTV Clip (Design Reference — Three Independent Proof Questions)',
    titlePa: 'ਕਾਲਪਨਿਕ CCTV ਕਲਿੱਪ (ਤਿੰਨ ਵੱਖਰੇ ਸਬੂਤ ਸਵਾਲ — ਸਰੋਤ, ਦ੍ਰਿਸ਼ ਅਤੇ ਪਛਾਣ)',
    isFictionalFixture: true,
    disputedProposition:
      'Whether the fictional clip reliably shows the alleged presence of the accused near the recovery spot at the stated hour.',
    makerOrCustodian: 'Shop DVR Custodian (Fictional — Not yet examined; no Schedule Certificate annexed)',
    identificationStatus: 'unresolved',
    authenticityStatus: 'certificate-missing',
    proposedProofRoute:
      'Primary DVR production OR secondary copy accompanied by valid Sec. 63 BSA (Part A + Part B Hash Certificate) / Sec. 65B(4) IEA certificate, followed by independent witness proof of content and identity.',
    objection:
      'Mode-of-proof & admissibility objection: Pen-drive copy tendered without statutory electronic certificate, hash value, or custodian testimony.',
    responseNote:
      'Prosecution seeks time to summon DVR custodian and tender statutory certificate.',
    rulingStatus: 'objection-recorded',
    weightAssessment:
      'Even if statutory admissibility is later cured, weight remains open pending timestamp accuracy, lighting/angle clarity, and independent identification.',
    unresolvedIssue:
      'All three questions—(1) Source/Custody, (2) Visual Content, and (3) Person Identification—remain independently unresolved.',
    linkedTestimony: 'Fictional PW-2 (Shopkeeper) & Investigating Officer (Cross-Examination Academy link)',
    regimeProvisions: {
      BSA_2023: 'Sec. 63 BSA, 2023 (Schedule Part A & Part B with Hash Value) & Sec. 57/61 BSA',
      IEA_1872: 'Sec. 65B IEA, 1872 (Sub-section (4) Certificate) for pre-01.07.2024 proceedings',
    },
    sourceRefs: [
      { label: 'India Code — Bharatiya Sakshya Adhiniyam, 2023 (Sec. 63)', url: 'https://www.indiacode.nic.in/' },
      { label: 'India Code — Indian Evidence Act, 1872 (Sec. 65B)', url: 'https://www.indiacode.nic.in/' },
    ],
    electronicDetails: {
      recordingDevice: 'Fictional Shop DVR Unit (Timestamp offset unverified)',
      exportMethod: 'Copied onto unsealed USB pen-drive without documented SHA-256 hash log',
      sourceIntegrityCheck: 'Missing statutory electronic record certificate and chain-of-custody seizure memo',
      interpretationCaution:
        'A blurry clip from an uncalibrated angle does not automatically prove what action occurred or who appears in frame.',
      threeSeparateQuestions: {
        sourceOfRecordingQuestion:
          'Q1 — Source & Custody: Has the original recording device, unaltered export/hash, and statutory certificate (Sec. 63 BSA / Sec. 65B IEA) been proved?',
        whatImageShowsQuestion:
          'Q2 — What the Image Shows: Independent of source, does the visual sequence clearly show the disputed physical act and accurate time?',
        whoCanBeIdentifiedQuestion:
          'Q3 — Who Can Be Identified: Independent of what the clip shows, is there reliable non-speculative identification linking the figure to the accused?',
      },
    },
  },
  {
    id: 'ev-memo-syn-02',
    originalLabel: 'Fictional Recovery Memo [SYN-MEMO-02]',
    category: 'documentary-memo',
    titleEn: 'Fictional Recovery & Disclosure Memo (Sec. 23 BSA / Sec. 27 IEA)',
    titlePa: 'ਕਾਲਪਨਿਕ ਬਰਾਮਦਗੀ ਅਤੇ ਖੁਲਾਸਾ ਮੈਮੋ (ਧਾਰਾ 23 BSA / 27 IEA)',
    isFictionalFixture: true,
    disputedProposition:
      'Whether only the limited discovery portion leading to a new fact is admissible, excluding any custodial confession to police.',
    makerOrCustodian: 'Investigating Officer (Fictional) & Two Witness Signatures (Independent witness disputed)',
    identificationStatus: 'contested',
    authenticityStatus: 'objected',
    proposedProofRoute:
      'Examine attesting recovery witness and IO; sever inadmissible confessional portions under Sec. 23(1)-(2) BSA / Secs. 25–27 IEA.',
    objection:
      'Confessional narrative included inside disclosure memo is barred; alleged recovery spot was already accessible/open.',
    responseNote: 'Prosecution relies only on discovery proviso.',
    rulingStatus: 'marked-subject-to-proof',
    weightAssessment: 'Subject to cross-examination on prior knowledge, independent witnesses, and Malkhana Register XIX deposit.',
    unresolvedIssue: 'Whether recovery was from exclusive conscious possession or an open accessible space.',
    linkedTestimony: 'Fictional PW-1 (Recovery Witness) & IO (Module 07 & Module 08 link)',
    regimeProvisions: {
      BSA_2023: 'Sec. 23 BSA, 2023 (Confession to Police Bar & Discovery Proviso)',
      IEA_1872: 'Secs. 25, 26 & 27 IEA, 1872',
    },
    sourceRefs: [{ label: 'India Code — BSA 2023 Sec. 23', url: 'https://www.indiacode.nic.in/' }],
  },
  {
    id: 'ev-stmt-syn-03',
    originalLabel: 'Fictional Police Statement [SYN-STMT-180-03]',
    category: 'witness-statement',
    titleEn: 'Fictional Prior Witness Statement (Sec. 180 BNSS / Sec. 161 CrPC Contradiction)',
    titlePa: 'ਕਾਲਪਨਿਕ ਪੁਰਾਣਾ ਗਵਾਹ ਬਿਆਨ (ਧਾਰਾ 148 BSA ਟਕਰਾਅ)',
    isFictionalFixture: true,
    disputedProposition:
      'Material contradiction on timing of raid (11:00 AM recorded in prior statement vs 6:00 PM deposed in court).',
    makerOrCustodian: 'Recorded by IO during fictional investigation (unsigned per Sec. 181 BNSS / 162 CrPC)',
    identificationStatus: 'supported-on-fixture',
    authenticityStatus: 'unresolved',
    proposedProofRoute:
      'Confront witness verbatim during cross-examination under Sec. 148 BSA / Sec. 145 IEA, then prove confronted portion through IO.',
    objection: 'APP objects that minor time gap is a memory lapse; defence insists on verbatim confrontation.',
    responseNote: 'Defence draws attention to exact portion A to A in accordance with Sec. 148 BSA.',
    rulingStatus: 'pending-ruling',
    weightAssessment: 'Contradiction affects witness reliability once formally proved through IO.',
    unresolvedIssue: 'Investigating Officer has not yet stepped into the box to prove the confronted portion.',
    linkedTestimony: 'Cross-Examination Academy (Module 08) & Virtual Courtroom Cross-Exam Event',
    regimeProvisions: {
      BSA_2023: 'Sec. 148 BSA, 2023 read with Proviso to Sec. 181 BNSS, 2023',
      IEA_1872: 'Sec. 145 IEA, 1872 read with Proviso to Sec. 162 CrPC, 1973',
    },
    sourceRefs: [{ label: 'India Code — BSA 2023 Sec. 148', url: 'https://www.indiacode.nic.in/' }],
  },
  {
    id: 'ev-fsl-syn-04',
    originalLabel: 'Fictional FSL Seal & Link Record [SYN-FSL-04]',
    category: 'forensic-report',
    titleEn: 'Fictional Chemical Examiner / FSL Report & Road Certificate 21 Link',
    titlePa: 'ਕਾਲਪਨਿਕ FSL ਰਿਪੋਰਟ ਅਤੇ ਰੋਡ ਸਰਟੀਫਿਕੇਟ 21 ਲਿੰਕ ਸਬੂਤ',
    isFictionalFixture: true,
    disputedProposition:
      'Whether sample seals remained intact between seizure, Malkhana Register XIX deposit, and FSL Mohali/Kharar receipt.',
    makerOrCustodian: 'MHC (Malkhana Moharrir) & Carrier Constable (Fictional)',
    identificationStatus: 'unresolved',
    authenticityStatus: 'objected',
    proposedProofRoute:
      'Report per se admissible under Sec. 329 BNSS / Sec. 293 CrPC, but link evidence requires MHC & carrier affidavits + Register XIX / RC 21.',
    objection: 'Unexplained delay in sample transit and missing Form M-29 / sample seal match.',
    responseNote: 'Prosecution relies on Sec. 329 BNSS report admissibility.',
    rulingStatus: 'objection-recorded',
    weightAssessment: 'Report admissibility does NOT cure broken chain-of-custody link evidence.',
    unresolvedIssue: 'Original Register No. XIX and Road Certificate No. 21 still to be summoned and inspected.',
    linkedTestimony: 'Punjab Police Rules Register XIX & Module 03/04 Link',
    regimeProvisions: {
      BSA_2023: 'Sec. 39 BSA, 2023 (Expert Opinion) + Sec. 329 BNSS, 2023',
      IEA_1872: 'Sec. 45 IEA, 1872 + Sec. 293 CrPC, 1973',
    },
    sourceRefs: [
      { label: 'India Code — BNSS 2023 Sec. 329', url: 'https://www.indiacode.nic.in/' },
      { label: 'Punjab Criminal Laws — Police Registers Reference', url: 'https://highcourtchd.gov.in/' },
    ],
  },
];

// ---------------------------------------------------------------------------
// P06.15 — Three Law Comparison Workbenches & 3-Axis Applicability Analyzer
// ---------------------------------------------------------------------------

export type ComparisonWorkbenchAxis = 'ipc-bns' | 'crpc-bnss' | 'iea-bsa';

export type ComparisonRelationshipType =
  | 'retained'
  | 'amended'
  | 'added'
  | 'repealed'
  | 'split'
  | 'combined'
  | 'no-equivalent' // Reviewed finding of no equivalent
  | 'unmapped'; // Not yet mapped / awaiting review (kept strictly separate from no-equivalent!)

export interface LawComparisonEntry {
  id: string;
  workbench: ComparisonWorkbenchAxis;
  topic: string;
  topicPa: string;
  oldProvision: string | null;
  oldCodeVersion: string;
  newProvision: string | null;
  newCodeVersion: string;
  relationshipType: ComparisonRelationshipType;
  effectiveDate: string;
  applicableScope: string;
  reviewState: 'reviewed-fixture' | 'awaiting-legal-review' | 'conflicting-source-flagged';
  explanation: string;
  officialSourcePinpoint: string;
  officialSourceUrl: string;
}

export const LAW_COMPARISON_ENTRIES: LawComparisonEntry[] = [
  // IPC ↔ BNS
  {
    id: 'cmp-ipc-bns-01',
    workbench: 'ipc-bns',
    topic: 'Murder (Definition & Punishment)',
    topicPa: 'ਕਤਲ (ਪਰਿਭਾਸ਼ਾ ਅਤੇ ਸਜ਼ਾ)',
    oldProvision: 'Secs. 300 & 302 IPC, 1860',
    oldCodeVersion: 'Indian Penal Code, 1860 (as repealed w.e.f. 01.07.2024)',
    newProvision: 'Secs. 101 & 103(1)-(2) BNS, 2023',
    newCodeVersion: 'Bharatiya Nyaya Sanhita, 2023 (w.e.f. 01.07.2024)',
    relationshipType: 'amended',
    effectiveDate: '2024-07-01',
    applicableScope: 'Substantive offence depends on date of alleged act/conduct (Art. 20(1) Constitution).',
    reviewState: 'reviewed-fixture',
    explanation:
      'Retains core murder definition while Sec. 103(2) BNS introduces a distinct sub-section on mob/group murder on specified grounds.',
    officialSourcePinpoint: 'BNS 2023 §§101, 103; IPC 1860 §§300, 302 (India Code)',
    officialSourceUrl: 'https://www.indiacode.nic.in/',
  },
  {
    id: 'cmp-ipc-bns-02',
    workbench: 'ipc-bns',
    topic: 'Organised Crime & Petty Organised Crime',
    topicPa: 'ਸੰਗਠਿਤ ਅਪਰਾਧ (Organised Crime)',
    oldProvision: null,
    oldCodeVersion: 'Indian Penal Code, 1860 (No standalone general IPC equivalent)',
    newProvision: 'Secs. 111 & 112 BNS, 2023',
    newCodeVersion: 'Bharatiya Nyaya Sanhita, 2023 (w.e.f. 01.07.2024)',
    relationshipType: 'added',
    effectiveDate: '2024-07-01',
    applicableScope: 'Prospective substantive offence for post-01 July 2024 conduct only (cannot apply retrospectively).',
    reviewState: 'reviewed-fixture',
    explanation:
      'Newly introduced substantive provisions in BNS 2023 with no direct counterpart in IPC 1860.',
    officialSourcePinpoint: 'BNS 2023 §§111–112 (India Code)',
    officialSourceUrl: 'https://www.indiacode.nic.in/',
  },
  {
    id: 'cmp-ipc-bns-03',
    workbench: 'ipc-bns',
    topic: 'Sedition (Repealed IPC Section 124A vs Distinct BNS Sec. 152)',
    topicPa: 'ਧਾਰਾ 124A IPC (ਰੱਦ) ਬਨਾਮ ਧਾਰਾ 152 BNS',
    oldProvision: 'Sec. 124A IPC, 1860',
    oldCodeVersion: 'Indian Penal Code, 1860',
    newProvision: null,
    newCodeVersion: 'Bharatiya Nyaya Sanhita, 2023 (No verbatim equivalent; distinct Sec. 152 exists)',
    relationshipType: 'repealed',
    effectiveDate: '2024-07-01',
    applicableScope: 'Requires careful constitutional & statutory scrutiny—do not assume mechanical equivalence.',
    reviewState: 'awaiting-legal-review',
    explanation:
      'IPC Sec. 124A was omitted; BNS Sec. 152 frames acts endangering sovereignty/unity differently and requires separate legal review.',
    officialSourcePinpoint: 'IPC §124A; BNS §152 (India Code)',
    officialSourceUrl: 'https://www.indiacode.nic.in/',
  },
  {
    id: 'cmp-ipc-bns-04',
    workbench: 'ipc-bns',
    topic: 'Cheating & Dishonestly Inducing Delivery of Property (Combined/Restructured)',
    topicPa: 'ਧੋਖਾਧੜੀ (Secs. 415–420 IPC → Sec. 318 BNS)',
    oldProvision: 'Secs. 415, 417, 418, 420 IPC, 1860',
    oldCodeVersion: 'Indian Penal Code, 1860',
    newProvision: 'Sec. 318(1)–(4) BNS, 2023',
    newCodeVersion: 'Bharatiya Nyaya Sanhita, 2023 (w.e.f. 01.07.2024)',
    relationshipType: 'combined',
    effectiveDate: '2024-07-01',
    applicableScope: 'Multiple IPC sections consolidated into sub-sections of Sec. 318 BNS.',
    reviewState: 'reviewed-fixture',
    explanation:
      'Illustrates many-to-one consolidation: Secs. 415, 417, 418 and 420 IPC map into distinct sub-clauses of Sec. 318 BNS.',
    officialSourcePinpoint: 'BNS 2023 §318; IPC 1860 §§415–420 (India Code)',
    officialSourceUrl: 'https://www.indiacode.nic.in/',
  },
  {
    id: 'cmp-ipc-bns-05',
    workbench: 'ipc-bns',
    topic: 'Unnatural Offences (IPC Sec. 377 — Verified No Direct BNS Equivalent)',
    topicPa: 'ਧਾਰਾ 377 IPC (BNS ਵਿੱਚ ਸਿੱਧਾ ਸਮਾਨ ਪ੍ਰਾਵਧਾਨ ਨਹੀਂ)',
    oldProvision: 'Sec. 377 IPC, 1860',
    oldCodeVersion: 'Indian Penal Code, 1860',
    newProvision: null,
    newCodeVersion: 'Bharatiya Nyaya Sanhita, 2023',
    relationshipType: 'no-equivalent',
    effectiveDate: '2024-07-01',
    applicableScope: 'Reviewed finding of no direct equivalent in BNS 2023 (distinct from "unmapped").',
    reviewState: 'reviewed-fixture',
    explanation:
      'Demonstrates a verified no-equivalent finding (unlike an unmapped entry awaiting review).',
    officialSourcePinpoint: 'IPC 1860 §377; BNS 2023 Gazette Text (India Code)',
    officialSourceUrl: 'https://www.indiacode.nic.in/',
  },
  {
    id: 'cmp-ipc-bns-06',
    workbench: 'ipc-bns',
    topic: 'Specialized Local / Ancillary Penal Provisions (Unmapped — Awaiting Review)',
    topicPa: 'ਅਣ-ਮੈਪ ਕੀਤੀਆਂ ਧਾਰਾਵਾਂ (ਕਾਨੂੰਨੀ ਸਮੀਖਿਆ ਬਾਕੀ)',
    oldProvision: 'Ancillary IPC cross-references (pending audit)',
    oldCodeVersion: 'Indian Penal Code, 1860',
    newProvision: null,
    newCodeVersion: 'Bharatiya Nyaya Sanhita, 2023',
    relationshipType: 'unmapped',
    effectiveDate: '2024-07-01',
    applicableScope: 'Explicitly unmapped—must trigger Indeterminate review notice rather than claiming no equivalent.',
    reviewState: 'awaiting-legal-review',
    explanation:
      'Kept strictly distinct from "no-equivalent": this entry has not yet completed legal verification.',
    officialSourcePinpoint: 'Pending formal Gazette & commentary verification',
    officialSourceUrl: 'https://www.indiacode.nic.in/',
  },

  // CrPC ↔ BNSS
  {
    id: 'cmp-crpc-bnss-01',
    workbench: 'crpc-bnss',
    topic: 'Police Remand & Default Bail (Split / Restructured Custody Windows)',
    topicPa: 'ਪੁਲਿਸ ਰਿਮਾਂਡ ਅਤੇ ਡਿਫ਼ਾਲਟ ਜ਼ਮਾਨਤ (Sec. 167 CrPC → Sec. 187 BNSS)',
    oldProvision: 'Sec. 167 CrPC, 1973',
    oldCodeVersion: 'Code of Criminal Procedure, 1973',
    newProvision: 'Sec. 187(1)–(11) BNSS, 2023',
    newCodeVersion: 'Bharatiya Nagarik Suraksha Sanhita, 2023 (w.e.f. 01.07.2024)',
    relationshipType: 'amended',
    effectiveDate: '2024-07-01',
    applicableScope: 'Procedural applicability governed by Sec. 531 BNSS savings & judicial interpretation.',
    reviewState: 'reviewed-fixture',
    explanation:
      'Retains 60/90-day default bail limits while restructuring police custody windows within initial 40/60 days of detention.',
    officialSourcePinpoint: 'BNSS 2023 §§187, 531; CrPC 1973 §167 (India Code)',
    officialSourceUrl: 'https://www.indiacode.nic.in/',
  },
  {
    id: 'cmp-crpc-bnss-02',
    workbench: 'crpc-bnss',
    topic: 'Search & Seizure Audio-Video Recording (Added Mandatory Safeguard)',
    topicPa: 'ਤਲਾਸ਼ੀ ਅਤੇ ਜ਼ਬਤੀ ਦੀ ਆਡੀਓ-ਵੀਡੀਓ ਰਿਕਾਰਡਿੰਗ (Sec. 105 BNSS)',
    oldProvision: null,
    oldCodeVersion: 'Code of Criminal Procedure, 1973 (No mandatory general AV rule)',
    newProvision: 'Sec. 105 & Sec. 185 BNSS, 2023',
    newCodeVersion: 'Bharatiya Nagarik Suraksha Sanhita, 2023 (w.e.f. 01.07.2024)',
    relationshipType: 'added',
    effectiveDate: '2024-07-01',
    applicableScope: 'Applies to searches/seizures conducted under BNSS post-01 July 2024.',
    reviewState: 'reviewed-fixture',
    explanation:
      'Introduces mandatory audio-video recording of search and seizure proceedings including preparation of seizure list.',
    officialSourcePinpoint: 'BNSS 2023 §§105, 185 (India Code)',
    officialSourceUrl: 'https://www.indiacode.nic.in/',
  },
  {
    id: 'cmp-crpc-bnss-03',
    workbench: 'crpc-bnss',
    topic: 'Arrest Without Warrant & Notice of Appearance (Split One-to-Many Mapping)',
    topicPa: 'ਬਿਨਾਂ ਵਾਰੰਟ ਗ੍ਰਿਫ਼ਤਾਰੀ ਅਤੇ ਨੋਟਿਸ (Sec. 41/41A CrPC → Sec. 35 BNSS)',
    oldProvision: 'Secs. 41, 41A, 41B, 41C, 41D CrPC, 1973',
    oldCodeVersion: 'Code of Criminal Procedure, 1973',
    newProvision: 'Secs. 35, 36, 37, 38 BNSS, 2023',
    newCodeVersion: 'Bharatiya Nagarik Suraksha Sanhita, 2023 (w.e.f. 01.07.2024)',
    relationshipType: 'split',
    effectiveDate: '2024-07-01',
    applicableScope: 'One-to-many / restructured arrest safeguards including DSP prior permission for specified elderly/infirm cases.',
    reviewState: 'reviewed-fixture',
    explanation:
      'Maps arrest grounds and notice of appearance across consolidated and split sub-clauses of Secs. 35–38 BNSS.',
    officialSourcePinpoint: 'BNSS 2023 §§35–38; CrPC 1973 §§41–41D (India Code)',
    officialSourceUrl: 'https://www.indiacode.nic.in/',
  },
  {
    id: 'cmp-crpc-bnss-04',
    workbench: 'crpc-bnss',
    topic: 'Transitional Savings Clause (Pending Inquiries, Trials & Appeals)',
    topicPa: 'ਪੁਰਾਣੇ ਮੁਕੱਦਮਿਆਂ ਦੀ ਬਚਤ ਧਾਰਾ (Sec. 531 BNSS)',
    oldProvision: 'Sec. 484 CrPC, 1973',
    oldCodeVersion: 'Code of Criminal Procedure, 1973',
    newProvision: 'Sec. 531(2)(a) BNSS, 2023',
    newCodeVersion: 'Bharatiya Nagarik Suraksha Sanhita, 2023 (w.e.f. 01.07.2024)',
    relationshipType: 'retained',
    effectiveDate: '2024-07-01',
    applicableScope: 'Pending trials/investigations prior to 01.07.2024 continue under CrPC; post-cutoff appeals/applications require court-specific scrutiny.',
    reviewState: 'conflicting-source-flagged',
    explanation:
      'High Courts across India have taken nuanced views on appeals/revisions filed on or after 01.07.2024 arising out of pre-cutoff FIRs; verify current P&H High Court law.',
    officialSourcePinpoint: 'BNSS 2023 §531 (India Code) — High Court divergence noted',
    officialSourceUrl: 'https://highcourtchd.gov.in/',
  },

  // IEA ↔ BSA
  {
    id: 'cmp-iea-bsa-01',
    workbench: 'iea-bsa',
    topic: 'Admissibility of Electronic Records & Hash Certificate',
    topicPa: 'ਇਲੈਕਟ੍ਰਾਨਿਕ ਸਬੂਤ ਅਤੇ ਸਰਟੀਫਿਕੇਟ (Sec. 65B IEA → Sec. 63 BSA)',
    oldProvision: 'Sec. 65B IEA, 1872',
    oldCodeVersion: 'Indian Evidence Act, 1872',
    newProvision: 'Sec. 63 BSA, 2023 & Schedule (Part A & Part B)',
    newCodeVersion: 'Bharatiya Sakshya Adhiniyam, 2023 (w.e.f. 01.07.2024)',
    relationshipType: 'amended',
    effectiveDate: '2024-07-01',
    applicableScope: 'BSA adds explicit Schedule Part A (custodian) & Part B (expert/hash value) structure and expands primary electronic evidence under Sec. 57.',
    reviewState: 'reviewed-fixture',
    explanation:
      'Sec. 63 BSA expands electronic record coverage and prescribes a two-part certificate format with hash-value verification.',
    officialSourcePinpoint: 'BSA 2023 §§57, 61, 63 & Schedule; IEA 1872 §65B (India Code)',
    officialSourceUrl: 'https://www.indiacode.nic.in/',
  },
  {
    id: 'cmp-iea-bsa-02',
    workbench: 'iea-bsa',
    topic: 'Confession to Police & Discovery Proviso (Combined One-to-Many)',
    topicPa: 'ਪੁਲਿਸ ਅੱਗੇ ਇਕਬਾਲ ਅਤੇ ਬਰਾਮਦਗੀ (Secs. 25–27 IEA → Sec. 23 BSA)',
    oldProvision: 'Secs. 25, 26 & 27 IEA, 1872',
    oldCodeVersion: 'Indian Evidence Act, 1872',
    newProvision: 'Sec. 23(1)–(2) & Proviso, BSA, 2023',
    newCodeVersion: 'Bharatiya Sakshya Adhiniyam, 2023 (w.e.f. 01.07.2024)',
    relationshipType: 'combined',
    effectiveDate: '2024-07-01',
    applicableScope: 'Three separate IEA sections consolidated into Sec. 23 BSA.',
    reviewState: 'reviewed-fixture',
    explanation: 'Consolidates police confession bar (Secs. 25–26) and discovery proviso (Sec. 27) into Sec. 23 BSA.',
    officialSourcePinpoint: 'BSA 2023 §23; IEA 1872 §§25–27 (India Code)',
    officialSourceUrl: 'https://www.indiacode.nic.in/',
  },
  {
    id: 'cmp-iea-bsa-03',
    workbench: 'iea-bsa',
    topic: 'Cross-Examination on Previous Written Statements',
    topicPa: 'ਪੁਰਾਣੇ ਲਿਖਤੀ ਬਿਆਨ ਉੱਤੇ ਜਿਰਾਹ (Sec. 145 IEA → Sec. 148 BSA)',
    oldProvision: 'Sec. 145 IEA, 1872',
    oldCodeVersion: 'Indian Evidence Act, 1872',
    newProvision: 'Sec. 148 BSA, 2023',
    newCodeVersion: 'Bharatiya Sakshya Adhiniyam, 2023 (w.e.f. 01.07.2024)',
    relationshipType: 'retained',
    effectiveDate: '2024-07-01',
    applicableScope: 'Retains confrontation prerequisite before contradicting witness with prior writing.',
    reviewState: 'reviewed-fixture',
    explanation: 'Substantially retained wording renumbered from Sec. 145 IEA to Sec. 148 BSA.',
    officialSourcePinpoint: 'BSA 2023 §148; IEA 1872 §145 (India Code)',
    officialSourceUrl: 'https://www.indiacode.nic.in/',
  },
  {
    id: 'cmp-iea-bsa-04',
    workbench: 'iea-bsa',
    topic: 'Colonial Gazette / Privy Council References (Repealed — No Equivalent)',
    topicPa: 'ਪੁਰਾਣੇ ਬਸਤੀਵਾਦੀ ਹਵਾਲੇ (ਰੱਦ — ਕੋਈ ਸਮਾਨ ਨਹੀਂ)',
    oldProvision: 'Legacy colonial references in IEA, 1872',
    oldCodeVersion: 'Indian Evidence Act, 1872',
    newProvision: null,
    newCodeVersion: 'Bharatiya Sakshya Adhiniyam, 2023',
    relationshipType: 'no-equivalent',
    effectiveDate: '2024-07-01',
    applicableScope: 'Omitted in BSA 2023 modernisation.',
    reviewState: 'reviewed-fixture',
    explanation: 'Reviewed omission of archaic colonial terminology with no equivalent provision in BSA 2023.',
    officialSourcePinpoint: 'BSA 2023 Repeal & Modernisation Text (India Code)',
    officialSourceUrl: 'https://www.indiacode.nic.in/',
  },
];

export interface TransitionalApplicabilityInput {
  allegedConductDate: string; // YYYY-MM-DD or ''
  commencementOrFirDate: string; // YYYY-MM-DD or ''
  pendingBeforeCutoff: 'yes' | 'no' | 'unknown';
  proceduralStage: 'investigation' | 'trial' | 'post-cutoff-appeal-revision' | 'unknown';
  evidenceEventDate: string; // YYYY-MM-DD or ''
  selectedComparisonId?: string;
  hasConflictingSource?: boolean;
}

export interface AxisAnalysisResult {
  axis: 'substantive' | 'procedural' | 'evidence';
  status: 'determined-educational-guidance' | 'indeterminate';
  applicableRegimeLabel: string;
  explanation: string;
  missingInputs: string[];
}

export interface ThreeAxisApplicabilityReport {
  cutoffDate: '2024-07-01';
  substantive: AxisAnalysisResult;
  procedural: AxisAnalysisResult;
  evidence: AxisAnalysisResult;
  disclaimer: string;
}

const CUTOFF_DATE = '2024-07-01';
const ISO_DATE_RE = /^(\d{4})-(\d{2})-(\d{2})$/;

/**
 * Validates that a string is a real Gregorian calendar date in strict YYYY-MM-DD form.
 * Rejects structurally matching nonsense dates like 2024-99-99, 2023-02-29, or 2024-04-31.
 */
export function isValidIsoCalendarDate(value: string): boolean {
  const match = ISO_DATE_RE.exec(value);
  if (!match) return false;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (month < 1 || month > 12 || day < 1 || day > 31) return false;
  const dt = new Date(Date.UTC(year, month - 1, day));
  return (
    dt.getUTCFullYear() === year &&
    dt.getUTCMonth() === month - 1 &&
    dt.getUTCDate() === day
  );
}

/**
 * Independent 3-axis transitional applicability analyzer (P06.15, T06-06).
 * - Substantive law, Procedure, and Evidence are ALWAYS evaluated independently.
 * - A section match alone NEVER determines applicability.
 * - Whenever dates, pendency, savings, review state, or conflicting sources make an axis uncertain,
 *   returns the exact required text: "Indeterminate — Further Legal Review Required" with missing inputs,
 *   while preserving supported results on the remaining unaffected axes.
 */
export function analyzeTransitionalApplicability(
  input: TransitionalApplicabilityInput
): ThreeAxisApplicabilityReport {
  const selectedEntry = input.selectedComparisonId
    ? LAW_COMPARISON_ENTRIES.find((e) => e.id === input.selectedComparisonId)
    : undefined;

  const entryNeedsReview =
    selectedEntry &&
    (selectedEntry.reviewState === 'awaiting-legal-review' ||
      selectedEntry.reviewState === 'conflicting-source-flagged' ||
      selectedEntry.relationshipType === 'unmapped');

  // 1. SUBSTANTIVE LAW AXIS (Article 20(1) — date of alleged conduct)
  let substantive: AxisAnalysisResult;
  if (!isValidIsoCalendarDate(input.allegedConductDate)) {
    substantive = {
      axis: 'substantive',
      status: 'indeterminate',
      applicableRegimeLabel: INDETERMINATE_REVIEW_MESSAGE,
      explanation:
        'Substantive penal liability depends on a valid calendar date of alleged conduct (Article 20(1) Constitution of India). A section match or malformed date cannot decide whether IPC or BNS applies.',
      missingInputs: ['Valid calendar date of alleged conduct / offence (YYYY-MM-DD)'],
    };
  } else if (
    input.hasConflictingSource ||
    (selectedEntry?.workbench === 'ipc-bns' && entryNeedsReview)
  ) {
    substantive = {
      axis: 'substantive',
      status: 'indeterminate',
      applicableRegimeLabel: INDETERMINATE_REVIEW_MESSAGE,
      explanation:
        'Selected substantive mapping is unmapped, awaiting legal review, or has conflicting source authorities.',
      missingInputs: [
        'Verified statutory review for selected substantive mapping / resolution of conflicting sources',
      ],
    };
  } else if (input.allegedConductDate < CUTOFF_DATE) {
    substantive = {
      axis: 'substantive',
      status: 'determined-educational-guidance',
      applicableRegimeLabel: 'Indian Penal Code, 1860 (Pre-01 July 2024 Substantive Conduct)',
      explanation: `Alleged conduct date (${input.allegedConductDate}) precedes 01 July 2024; substantive offence definitions and maximum punishments are governed by the law in force on the date of conduct (IPC 1860), subject to any special statute or continuing-offence exceptions.`,
      missingInputs: [],
    };
  } else {
    substantive = {
      axis: 'substantive',
      status: 'determined-educational-guidance',
      applicableRegimeLabel: 'Bharatiya Nyaya Sanhita, 2023 (Post-01 July 2024 Conduct)',
      explanation: `Alleged conduct date (${input.allegedConductDate}) is on or after 01 July 2024; BNS 2023 substantive provisions apply prospectively unless a special statute governs.`,
      missingInputs: [],
    };
  }

  // 2. PROCEDURAL AXIS (Sec. 531 BNSS savings, commencement date & pendency)
  let procedural: AxisAnalysisResult;
  const procMissing: string[] = [];
  if (!isValidIsoCalendarDate(input.commencementOrFirDate)) {
    procMissing.push('Valid FIR / complaint commencement calendar date (YYYY-MM-DD)');
  }
  if (input.pendingBeforeCutoff === 'unknown') {
    procMissing.push('Whether inquiry, trial, or investigation was pending immediately before 01 July 2024');
  }
  if (input.proceduralStage === 'unknown') {
    procMissing.push('Current procedural stage (investigation / trial / post-cutoff appeal or revision)');
  }

  if (procMissing.length > 0) {
    procedural = {
      axis: 'procedural',
      status: 'indeterminate',
      applicableRegimeLabel: INDETERMINATE_REVIEW_MESSAGE,
      explanation:
        'Procedural forum and transition under Section 531 BNSS cannot be determined without commencement date, pre-cutoff pendency, and procedural stage.',
      missingInputs: procMissing,
    };
  } else if (
    input.hasConflictingSource ||
    input.proceduralStage === 'post-cutoff-appeal-revision' ||
    (selectedEntry?.workbench === 'crpc-bnss' && entryNeedsReview)
  ) {
    procedural = {
      axis: 'procedural',
      status: 'indeterminate',
      applicableRegimeLabel: INDETERMINATE_REVIEW_MESSAGE,
      explanation:
        'Post-01 July 2024 appeals/revisions arising out of pre-cutoff matters or conflicting High Court authorities require verified P&H High Court review under Sec. 531 BNSS.',
      missingInputs: [
        'Verified jurisdictional ruling of Punjab & Haryana High Court on Sec. 531 BNSS savings for this procedural stage',
      ],
    };
  } else if (input.pendingBeforeCutoff === 'yes' && input.commencementOrFirDate < CUTOFF_DATE) {
    procedural = {
      axis: 'procedural',
      status: 'determined-educational-guidance',
      applicableRegimeLabel: 'Code of Criminal Procedure, 1973 (Saved Pending Proceeding — Sec. 531(2)(a) BNSS)',
      explanation: `Proceeding commenced (${input.commencementOrFirDate}) and was pending prior to 01 July 2024; Section 531(2)(a) BNSS preserves CrPC 1973 for the pending ${input.proceduralStage}.`,
      missingInputs: [],
    };
  } else if (input.commencementOrFirDate >= CUTOFF_DATE && input.pendingBeforeCutoff === 'no') {
    procedural = {
      axis: 'procedural',
      status: 'determined-educational-guidance',
      applicableRegimeLabel: 'Bharatiya Nagarik Suraksha Sanhita, 2023 (Post-01 July 2024 Commencement)',
      explanation: `Proceeding commenced on or after 01 July 2024 (${input.commencementOrFirDate}) and was not pending prior to cutoff; BNSS 2023 governs procedure.`,
      missingInputs: [],
    };
  } else {
    procedural = {
      axis: 'procedural',
      status: 'indeterminate',
      applicableRegimeLabel: INDETERMINATE_REVIEW_MESSAGE,
      explanation:
        'Commencement date and pre-cutoff pendency status conflict (e.g., pre-cutoff date marked not pending, or post-cutoff date marked pending).',
      missingInputs: ['Reconcile commencement date with actual pendency before 01 July 2024'],
    };
  }

  // 3. EVIDENCE AXIS (Sec. 170 BSA savings & evidence event date)
  let evidence: AxisAnalysisResult;
  if (!isValidIsoCalendarDate(input.evidenceEventDate)) {
    evidence = {
      axis: 'evidence',
      status: 'indeterminate',
      applicableRegimeLabel: INDETERMINATE_REVIEW_MESSAGE,
      explanation:
        'Evidentiary applicability (BSA 2023 vs IEA 1872 under Sec. 170 BSA savings) requires a valid calendar date for the relevant trial/evidence event and cannot be inferred from a malformed date or substantive offence alone.',
      missingInputs: ['Valid evidence / trial recording calendar date (YYYY-MM-DD)'],
    };
  } else if (
    input.hasConflictingSource ||
    (selectedEntry?.workbench === 'iea-bsa' && entryNeedsReview)
  ) {
    evidence = {
      axis: 'evidence',
      status: 'indeterminate',
      applicableRegimeLabel: INDETERMINATE_REVIEW_MESSAGE,
      explanation:
        'Conflicting source or pending review prevents a definitive evidence-regime conclusion for this item.',
      missingInputs: ['Resolved statutory/judicial verification for selected evidence provision'],
    };
  } else if (input.evidenceEventDate < CUTOFF_DATE || input.pendingBeforeCutoff === 'yes') {
    evidence = {
      axis: 'evidence',
      status: 'determined-educational-guidance',
      applicableRegimeLabel: 'Indian Evidence Act, 1872 (Sec. 170(2) BSA Savings for Pre-Cutoff Trial/Event)',
      explanation: `Evidence event (${input.evidenceEventDate}) or saved pending trial invokes Sec. 170(2) BSA transitional savings under IEA 1872; always verify if trial commenced post-01.07.2024.`,
      missingInputs: [],
    };
  } else {
    evidence = {
      axis: 'evidence',
      status: 'determined-educational-guidance',
      applicableRegimeLabel: 'Bharatiya Sakshya Adhiniyam, 2023 (Post-01 July 2024 Trial/Evidence)',
      explanation: `Trial/evidence event (${input.evidenceEventDate}) falls on or after 01 July 2024 with no pre-cutoff pending trial; BSA 2023 (including Sec. 63 electronic schedule) governs.`,
      missingInputs: [],
    };
  }

  return {
    cutoffDate: CUTOFF_DATE,
    substantive,
    procedural,
    evidence,
    disclaimer:
      'Educational transitional guidance only. Substantive, procedural, and evidentiary regimes are assessed independently and must be verified against official Gazette texts and binding Punjab & Haryana High Court / Supreme Court rulings.',
  };
}
