/**
 * Criminal Law Practice Academy (CLPA) — Navigation, Directory & Homepage Infrastructure Catalogue
 * Covers P02.16 (Sections 3, 6, 7, 12), P02.17, P02.19, P02.20, P02.21, A02.02, and Phase 03 Curriculum Expansion.
 * Preserves all Phase 01–02 canonical IDs and maps active Phase 03 directories directly to Modules 00–10.
 */

export type FeatureAvailability =
  | 'available'
  | 'educational-content-pending'
  | 'integration-pending'
  | 'planned-phase';

export interface PracticalQuestionEntry {
  id: string;
  question: string;
  punjabiHint: string;
  officeContext: string;
  status: FeatureAvailability;
  href: string;
  linkedModuleLabel: string;
}

export interface PracticeDirectoryEntry {
  slug: string;
  title: string;
  punjabiTitle: string;
  scope: string;
  status: FeatureAvailability;
  href: string;
  existingCourseId?: string;
  linkedCourseSlug?: string;
  targetPhase: string;
}

export interface EvidenceTopicEntry {
  slug: string;
  title: string;
  statuteAxis: string;
  summary: string;
  status: FeatureAvailability;
  href: string;
  linkedCourseSlug?: string;
}

export interface PracticeToolEntry {
  slug: string;
  title: string;
  summary: string;
  status: FeatureAvailability;
  href: string;
  targetPhase: string;
}

export interface CommercialTierEntry {
  id: string;
  name: string;
  status: 'available' | 'proposed';
  availabilityLabel: string;
  summary: string;
  highlights: string[];
}

export interface DailyCourtPortalEntry {
  id: string;
  courtName: string;
  jurisdiction: string;
  portalUrl: string;
  directSearchUrl?: string;
  directSearchLabel?: string;
  sourceStatus: 'official-source-available' | 'integration-pending';
  feedStatus: 'integration-pending' | 'no-reviewed-judgments';
  lastSourceCheckLabel: string;
  scopeNote: string;
}

export const PRACTICAL_QUESTIONS: PracticalQuestionEntry[] = [
  {
    id: 'q-criminal-complaint',
    question: 'Where is a criminal complaint submitted?',
    punjabiHint: 'ਇਸਤਗਾਸਾ (Private Complaint) ਕਿੱਥੇ ਦਾਖ਼ਲ ਹੁੰਦਾ ਹੈ?',
    officeContext: 'Filing Counter / Duty Magistrate / Illaqa Magistrate (Sangrur & Sunam)',
    status: 'available',
    href: '/courses/module-10-private-complaints-ni-act-po-remedies/private-complaints-223-bnss-ni-act-and-po-quashing',
    linkedModuleLabel: 'Module 10 — Private Complaints (Sec. 223 BNSS) & NI Act',
  },
  {
    id: 'q-after-fir',
    question: 'What follows registration of an FIR?',
    punjabiHint: 'ਐਫ਼.ਆਈ.ਆਰ. ਦਰਜ ਹੋਣ ਤੋਂ ਬਾਅਦ ਕੀ ਹੁੰਦਾ ਹੈ?',
    officeContext: 'Police Station Munshi → Illaqa Magistrate (Special Report) → Investigation',
    status: 'available',
    href: '/courses/module-1-fir-investigation-remand-bnss/opposing-police-remand-section-187-bnss',
    linkedModuleLabel: 'Module 01 — FIR, Investigation & Remand Practice',
  },
  {
    id: 'q-bail-application',
    question: 'Where does a bail application go?',
    punjabiHint: 'ਜ਼ਮਾਨਤ ਅਰਜ਼ੀ ਕਿੱਥੇ ਲੱਗਦੀ ਹੈ?',
    officeContext: 'Filing Counter → Sessions / Illaqa Magistrate → Reader & Ahlmad',
    status: 'available',
    href: '/courses/module-2-bail-jurisprudence-punjab-practice/bail-drafting-and-surety-robkar-workflow',
    linkedModuleLabel: 'Module 02 — Bail Practice (Sangrur & P&H HC)',
  },
  {
    id: 'q-after-challan',
    question: 'What happens after a challan is presented?',
    punjabiHint: 'ਚਲਾਨ ਪੇਸ਼ ਹੋਣ ਤੋਂ ਬਾਅਦ ਅਦਾਲਤ ਵਿੱਚ ਕੀ ਕਾਰਵਾਈ ਹੁੰਦੀ ਹੈ?',
    officeContext: 'Naib Court → Criminal Ahlmad → Supply of Copies (s. 230 BNSS / s. 207 CrPC)',
    status: 'available',
    href: '/courses/module-6-criminal-trial-charge-to-arguments/discharge-and-framing-of-charge-bnss-trial',
    linkedModuleLabel: 'Module 06 — Discharge & Framing of Charge',
  },
  {
    id: 'q-seized-property',
    question: 'How is seized property released?',
    punjabiHint: 'ਜ਼ਬਤ ਵਾਹਨ ਜਾਂ ਸਮਾਨ ਦੀ ਸੁਪਰਦਾਰੀ ਕਿਵੇਂ ਹੁੰਦੀ ਹੈ?',
    officeContext: 'Superdari Application → Police Station Malkhana Report → Surety Bond',
    status: 'available',
    href: '/courses/module-5-superdari-seized-property-practice/vehicle-seized-property-release-supurdari-bnss',
    linkedModuleLabel: 'Module 05 — Superdari Academy (Active Phase 03)',
  },
  {
    id: 'q-witness-examination',
    question: 'How are witnesses examined?',
    punjabiHint: 'ਗਵਾਹਾਂ ਦੀ ਗਵਾਹੀ ਅਤੇ ਜਿਰਾਹ ਕਿਵੇਂ ਹੁੰਦੀ ਹੈ?',
    officeContext: 'Courtroom Witness Box → Examination-in-Chief → Cross-Examination → Re-examination',
    status: 'available',
    href: '/courses/module-8-cross-examination-witness-impeachment/prior-statement-contradiction-148-bsa-and-impeachment',
    linkedModuleLabel: 'Module 08 — Cross-Examination Academy (Active Phase 03)',
  },
  {
    id: 'q-exhibits-identified',
    question: 'How are exhibits identified?',
    punjabiHint: 'ਦਸਤਾਵੇਜ਼ਾਂ ਉੱਤੇ Exhibit (Ex.P / Ex.D) ਕਿਵੇਂ ਲੱਗਦੇ ਹਨ?',
    officeContext: 'Trial Court Record → Proof of Execution → Objection Recording → Exhibit Marking',
    status: 'available',
    href: '/courses/module-7-criminal-evidence-bsa-courtroom-proof/documentary-proof-exhibits-marks-and-objections',
    linkedModuleLabel: 'Module 07 — Exhibits, Marks & Objections (Active Phase 03)',
  },
];

export const PRACTICE_DIRECTORIES: PracticeDirectoryEntry[] = [
  {
    slug: 'bail-academy',
    title: 'Bail Academy',
    punjabiTitle: 'ਜ਼ਮਾਨਤ ਅਕੈਡਮੀ',
    scope: 'Regular, anticipatory, and statutory default bail across Magistrate, Sessions, and P&H High Court.',
    status: 'available',
    href: '/courses/module-2-bail-jurisprudence-punjab-practice',
    existingCourseId: 'course-m02',
    linkedCourseSlug: 'module-2-bail-jurisprudence-punjab-practice',
    targetPhase: 'Active — Module 02',
  },
  {
    slug: 'superdari-academy',
    title: 'Superdari Academy',
    punjabiTitle: 'ਸੁਪਰਦਾਰੀ ਅਕੈਡਮੀ',
    scope: 'Release of seized vehicles, case property, Malkhana verification, and surety bonds (Sec. 497 & 503 BNSS).',
    status: 'available',
    href: '/courses/module-5-superdari-seized-property-practice',
    existingCourseId: 'course-m05',
    linkedCourseSlug: 'module-5-superdari-seized-property-practice',
    targetPhase: 'Active — Module 05 (Phase 03)',
  },
  {
    slug: 'criminal-trial-academy',
    title: 'Criminal Trial Academy',
    punjabiTitle: 'ਫੌਜਦਾਰੀ ਮੁਕੱਦਮਾ ਅਕੈਡਮੀ',
    scope: 'Framing of charge, discharge applications, prosecution evidence, Section 351 BNSS / 313 CrPC statement, defence & final arguments.',
    status: 'available',
    href: '/courses/module-6-criminal-trial-charge-to-arguments',
    existingCourseId: 'course-m06',
    linkedCourseSlug: 'module-6-criminal-trial-charge-to-arguments',
    targetPhase: 'Active — Module 06 (Phase 03)',
  },
  {
    slug: 'criminal-evidence-academy',
    title: 'Criminal Evidence Academy',
    punjabiTitle: 'ਫੌਜਦਾਰੀ ਸਬੂਤ ਅਕੈਡਮੀ',
    scope: 'Bharatiya Sakshya Adhiniyam (BSA 2023) & Indian Evidence Act (IEA 1872) courtroom proof, Sec. 23 discovery & Exhibits.',
    status: 'available',
    href: '/courses/module-7-criminal-evidence-bsa-courtroom-proof',
    existingCourseId: 'course-m07',
    linkedCourseSlug: 'module-7-criminal-evidence-bsa-courtroom-proof',
    targetPhase: 'Active — Module 07 (Phase 03)',
  },
  {
    slug: 'cross-examination-academy',
    title: 'Cross-Examination Academy',
    punjabiTitle: 'ਜਿਰਾਹ ਅਕੈਡਮੀ',
    scope: 'Contradicting prior statements (s. 148 BSA / s. 145 IEA), IO & Medical Officer examination, and witness credit testing.',
    status: 'available',
    href: '/courses/module-8-cross-examination-witness-impeachment',
    existingCourseId: 'course-m08',
    linkedCourseSlug: 'module-8-cross-examination-witness-impeachment',
    targetPhase: 'Active — Module 08 (Phase 03) · Simulator in Phase 06',
  },
  {
    slug: 'police-investigation',
    title: 'Police Investigation',
    punjabiTitle: 'ਪੁਲਿਸ ਤਫ਼ਤੀਸ਼ ਪ੍ਰਕਿਰਿਆ',
    scope: 'DDR/Rapat Roznamcha, Zero FIR, arrest safeguards, police remand, and challan scrutiny.',
    status: 'available',
    href: '/courses/module-1-fir-investigation-remand-bnss',
    existingCourseId: 'course-m01',
    linkedCourseSlug: 'module-1-fir-investigation-remand-bnss',
    targetPhase: 'Active — Module 01',
  },
  {
    slug: 'court-ministerial-procedures',
    title: 'Court Ministerial Procedures',
    punjabiTitle: 'ਅਦਾਲਤੀ ਦਫ਼ਤਰੀ ਕਾਰਵਾਈ',
    scope: 'Reader, Criminal Ahlmad, Naib Court, Malkhana, Copying Agency, and Record Room workflows.',
    status: 'available',
    href: '/courses/module-0-orientation-punjab-criminal-courts',
    existingCourseId: 'course-m00',
    linkedCourseSlug: 'module-0-orientation-punjab-criminal-courts',
    targetPhase: 'Active — Module 00',
  },
  {
    slug: 'criminal-statutes',
    title: 'Criminal Statutes',
    punjabiTitle: 'ਫੌਜਦਾਰੀ ਕਾਨੂੰਨ ਸੰਹਿਤਾਵਾਂ',
    scope: 'BNS 2023, BNSS 2023, BSA 2023 and pre-01 July 2024 IPC, CrPC, IEA transitional savings (s. 531 BNSS).',
    status: 'available',
    href: '/#transitions',
    targetPhase: 'Active Transitional Matrix · Full Bare-Act Library in Phase 05',
  },
  {
    slug: 'special-criminal-laws',
    title: 'Special Criminal Laws',
    punjabiTitle: 'ਵਿਸ਼ੇਸ਼ ਫੌਜਦਾਰੀ ਕਾਨੂੰਨ',
    scope: 'NDPS Act (Section 52A sampling & commercial quantity), NI Act s. 138, Arms Act, POCSO & Excise.',
    status: 'available',
    href: '/courses/module-3-ndps-special-statutes-punjab',
    existingCourseId: 'course-m03',
    linkedCourseSlug: 'module-3-ndps-special-statutes-punjab',
    targetPhase: 'Active — Modules 03 & 10 · Expanded in Phase 05',
  },
  {
    slug: 'punjab-criminal-laws',
    title: 'Punjab Criminal Laws',
    punjabiTitle: 'ਪੰਜਾਬ ਫੌਜਦਾਰੀ ਕਾਨੂੰਨ ਅਤੇ ਨਿਯਮ',
    scope: 'Punjab Excise Act 1914, Punjab Police Rules 1934 (Registers I, II, XIX & RC 21), P&H High Court Rules & Orders Vol. III, Arms Act & local practice.',
    status: 'available',
    href: '/explore/punjab-criminal-laws',
    targetPhase: 'Active — Phase 05 (Punjab Local Rules & Special Laws)',
  },
  {
    slug: 'medico-legal-forensic-practice',
    title: 'Medico-Legal and Forensic Practice',
    punjabiTitle: 'ਮੈਡੀਕੋ-ਲੀਗਲ ਅਤੇ ਫੋਰੈਂਸਿਕ ਅਭਿਆਸ',
    scope: 'MLR reading, Post-Mortem Reports (PMR), FSL/CFSL seal integrity, and electronic evidence certificates.',
    status: 'available',
    href: '/courses/module-4-evidence-forensics-cross-examination',
    existingCourseId: 'course-m04',
    linkedCourseSlug: 'module-4-evidence-forensics-cross-examination',
    targetPhase: 'Active — Module 04 · Expanded in Phase 06',
  },
  {
    slug: 'judicial-precedents',
    title: 'Judicial Precedents',
    punjabiTitle: 'ਨਿਆਂਇਕ ਫ਼ੈਸਲੇ ਅਤੇ ਨਜ਼ੀਰਾਂ',
    scope: 'Supreme Court of India and Punjab & Haryana High Court criminal jurisprudence, Appeals & CRM-M Quashing.',
    status: 'available',
    href: '/courses/module-9-criminal-appeals-revisions-hc-quashing',
    existingCourseId: 'course-m09',
    linkedCourseSlug: 'module-9-criminal-appeals-revisions-hc-quashing',
    targetPhase: 'Active — Module 09 & Daily Judgments Portal',
  },
  {
    slug: 'legal-drafting',
    title: 'Legal Drafting',
    punjabiTitle: 'ਕਾਨੂੰਨੀ ਡਰਾਫ਼ਟਿੰਗ ਪ੍ਰਯੋਗਸ਼ਾਲਾ',
    scope: 'Regular bail applications, Supurdari applications, Section 175(3) BNSS complaints, and pleadings.',
    status: 'available',
    href: '/#drafting-lab',
    targetPhase: 'Active Drafting Lab · Expanded Templates in Phase 07',
  },
  {
    slug: 'advocate-toolkit',
    title: 'Advocate Toolkit',
    punjabiTitle: 'ਵਕੀਲ ਟੂਲਕਿੱਟ',
    scope: 'Chamber notebook, statutory cross-check matrix, bilingual glossary, and editable courtroom diagrams.',
    status: 'available',
    href: '/notebook',
    targetPhase: 'Active Notebook & Diagrams · Expanded in Phase 07',
  },
];

export const EVIDENCE_SPOTLIGHT_TOPICS: EvidenceTopicEntry[] = [
  {
    slug: 'bharatiya-sakshya-adhiniyam',
    title: 'Bharatiya Sakshya Adhiniyam, 2023',
    statuteAxis: 'BSA 2023 (Effective 01 Jul 2024)',
    summary: 'Structural map of modern evidentiary provisions, Sec. 23 discovery memos, and Sec. 63 electronic proof.',
    status: 'available',
    href: '/courses/module-7-criminal-evidence-bsa-courtroom-proof',
    linkedCourseSlug: 'module-7-criminal-evidence-bsa-courtroom-proof',
  },
  {
    slug: 'indian-evidence-act',
    title: 'Indian Evidence Act, 1872',
    statuteAxis: 'IEA 1872 (Pending Pre-01 Jul 2024 Trials)',
    summary: 'Transitional correspondence for trials governed under prior evidentiary rules (Sections 25–27, 65B, 145 IEA).',
    status: 'available',
    href: '/courses/module-7-criminal-evidence-bsa-courtroom-proof/relevancy-confessions-and-section-23-bsa-discovery',
    linkedCourseSlug: 'module-7-criminal-evidence-bsa-courtroom-proof',
  },
  {
    slug: 'relevancy-and-admissibility',
    title: 'Relevancy and Admissibility',
    statuteAxis: 'BSA ss. 3–50 / IEA ss. 5–55',
    summary: 'Distinguishing relevant facts from legally admissible proof and police confession bars in criminal trials.',
    status: 'available',
    href: '/courses/module-7-criminal-evidence-bsa-courtroom-proof/relevancy-confessions-and-section-23-bsa-discovery',
    linkedCourseSlug: 'module-7-criminal-evidence-bsa-courtroom-proof',
  },
  {
    slug: 'documentary-evidence',
    title: 'Documentary Evidence',
    statuteAxis: 'BSA ss. 56–93 / IEA ss. 61–90A',
    summary: 'Primary vs secondary proof, certified court copies, and laying statutory foundation for photocopies.',
    status: 'available',
    href: '/courses/module-7-criminal-evidence-bsa-courtroom-proof/documentary-proof-exhibits-marks-and-objections',
    linkedCourseSlug: 'module-7-criminal-evidence-bsa-courtroom-proof',
  },
  {
    slug: 'electronic-evidence',
    title: 'Electronic Evidence',
    statuteAxis: 'BSA s. 63 / IEA s. 65B',
    summary: 'Hash-value verification, Part A/B Schedule certificates, CCTV, CDRs, and mobile extractions.',
    status: 'available',
    href: '/courses/module-4-evidence-forensics-cross-examination/electronic-evidence-section-63-bsa-and-cross-exam',
    linkedCourseSlug: 'module-4-evidence-forensics-cross-examination',
  },
  {
    slug: 'examination-in-chief',
    title: 'Examination-in-Chief',
    statuteAxis: 'BSA ss. 142–143 / IEA ss. 137–138',
    summary: 'Laying chronological foundation without leading questions and formally tendering exhibits.',
    status: 'available',
    href: '/courses/module-7-criminal-evidence-bsa-courtroom-proof/documentary-proof-exhibits-marks-and-objections',
    linkedCourseSlug: 'module-7-criminal-evidence-bsa-courtroom-proof',
  },
  {
    slug: 'cross-examination',
    title: 'Cross-Examination',
    statuteAxis: 'BSA ss. 145–150 / IEA ss. 140–146',
    summary: 'Testing veracity, confronting Section 180 BNSS / 161 CrPC statements, and cross-examining IOs & Doctors.',
    status: 'available',
    href: '/courses/module-8-cross-examination-witness-impeachment',
    linkedCourseSlug: 'module-8-cross-examination-witness-impeachment',
  },
  {
    slug: 'exhibits-and-objections',
    title: 'Exhibits and Objections',
    statuteAxis: 'Trial Practice · Mode-of-Proof Objections',
    summary: 'Recording timely admissibility objections, Mark vs Exhibit distinction, and appellate preservation.',
    status: 'available',
    href: '/courses/module-7-criminal-evidence-bsa-courtroom-proof/documentary-proof-exhibits-marks-and-objections',
    linkedCourseSlug: 'module-7-criminal-evidence-bsa-courtroom-proof',
  },
];

export const PRACTICE_TOOLS: PracticeToolEntry[] = [
  {
    slug: 'virtual-courtroom',
    title: 'Virtual Courtroom',
    summary: 'Structured remand, appearance, bail, examination, evidentiary objection, arguments & compliance simulations with server-side rubrics.',
    status: 'available',
    href: '/practice-lab?tab=courtroom',
    targetPhase: 'Active — Phase 06 (Private Mechanics Test)',
  },
  {
    slug: 'drafting-laboratory',
    title: 'Drafting Laboratory',
    summary: 'Interactive criminal pleading blueprints across 10 template families with scrutiny objection validation and document indexing.',
    status: 'available',
    href: '/practice-lab?tab=drafting',
    targetPhase: 'Active — Phase 06 (Private Mechanics Test)',
  },
  {
    slug: 'case-file-simulator',
    title: 'Case-File Simulator',
    summary: 'Judicial File Movement Tracker tracing one versioned fictional Punjab matter across chamber, filing counter, Ahlmad, Reader & court.',
    status: 'available',
    href: '/practice-lab?tab=tracker',
    targetPhase: 'Active — Phase 06 (Private Mechanics Test)',
  },
  {
    slug: 'evidence-workbench',
    title: 'Evidence Workbench',
    summary: 'Dedicated BSA 2023 & IEA 1872 workbench covering witness proof, exhibits, objections, and three-question electronic evidence review.',
    status: 'available',
    href: '/evidence-workbench',
    targetPhase: 'Active — Phase 06 (Private Mechanics Test)',
  },
  {
    slug: 'cross-examination-simulator',
    title: 'Cross-Examination Simulator',
    summary: 'Turn-by-turn examination-in-chief, cross-examination, and Sec. 148 BSA / 145 IEA confrontation drills inside the Virtual Courtroom.',
    status: 'available',
    href: '/practice-lab?tab=courtroom',
    targetPhase: 'Active — Phase 06 (Private Mechanics Test)',
  },
  {
    slug: 'statutory-comparison',
    title: 'Statutory Comparison',
    summary: 'Three separate IPC/BNS, CrPC/BNSS & IEA/BSA workbenches with independent 3-axis transitional applicability analysis.',
    status: 'available',
    href: '/law-comparison',
    targetPhase: 'Active — Phase 06 (Private Mechanics Test)',
  },
  {
    slug: 'legal-research',
    title: 'Legal Research Chamber',
    summary: 'Evidence-grounded AI tutor, statutory search, and document inspection workbench.',
    status: 'available',
    href: '/#ai-chamber',
    targetPhase: 'Available Now (Free-Tier AI)',
  },
  {
    slug: 'practical-assessments',
    title: 'Practical Assessments',
    summary: 'Module-linked self-assessment MCQs across Modules 00–10 with statutory explanations and canonical progress tracking.',
    status: 'available',
    href: '/courses',
    targetPhase: 'Available Now (Modules 00–10)',
  },
];

export const COMMERCIAL_TIERS_PROPOSED: CommercialTierEntry[] = [
  {
    id: 'tier-free',
    name: 'Free Educational Access',
    status: 'available',
    availabilityLabel: 'Available Now',
    summary: 'Open public reading access to published orientation & trial modules (00–10), transitional tables, glossary, and official court links.',
    highlights: [
      'Complete Modules 00–10 & Criminal Case Roadmap (00–17)',
      'BNS/BNSS/BSA Transitional Matrix & Punjab Glossary',
      'Official Supreme Court & P&H High Court portal links',
    ],
  },
  {
    id: 'tier-packs',
    name: 'Individual Learning Packs',
    status: 'proposed',
    availabilityLabel: 'Proposed — Not Yet Active',
    summary: 'Planned topic-specific practice packs (Bail, NDPS, Evidence, Cross-Examination) pending curriculum completion and Owner approval.',
    highlights: [
      'No payments or subscriptions enabled in Phase 03',
      'Commercial pricing subject to separate Owner authorisation',
    ],
  },
  {
    id: 'tier-premium',
    name: 'Premium Educational Access',
    status: 'proposed',
    availabilityLabel: 'Proposed — Not Yet Active',
    summary: 'Planned full chamber membership for future courtroom simulations and advanced drafting workshops.',
    highlights: [
      'Not purchasable during current development phase',
      'Zero compulsory paid walls on core learning foundation',
    ],
  },
  {
    id: 'tier-institutional',
    name: 'Institutional Learning Plans',
    status: 'proposed',
    availabilityLabel: 'Proposed — Not Yet Active',
    summary: 'Planned access model for law colleges, Bar libraries, and judicial coaching cohorts.',
    highlights: [
      'Pending Phase 09+ institutional governance approval',
      'No Razorpay or payment gateway connected',
    ],
  },
];

export const DAILY_JUDGMENT_PORTALS: DailyCourtPortalEntry[] = [
  {
    id: 'portal-sci',
    courtName: 'Supreme Court of India',
    jurisdiction: 'National Appellate & Constitutional Criminal Jurisdiction',
    portalUrl: 'https://www.sci.gov.in/',
    directSearchUrl: 'https://www.sci.gov.in/judgements-judgement-date/',
    directSearchLabel: 'Search SCI Daily Judgments by Date',
    sourceStatus: 'official-source-available',
    feedStatus: 'integration-pending',
    lastSourceCheckLabel: 'Verified manual link · Automation off by default (Phase 08)',
    scopeNote: 'Official judgments, daily orders, neutral citations, and constitution bench pronouncements.',
  },
  {
    id: 'portal-phhc',
    courtName: 'Punjab and Haryana High Court, Chandigarh',
    jurisdiction: 'Punjab, Haryana & U.T. Chandigarh High Court',
    portalUrl: 'https://highcourtchd.gov.in/',
    directSearchUrl: 'https://highcourtchd.gov.in/?trs=judgements',
    directSearchLabel: 'Search P&H High Court Orders & Judgments',
    sourceStatus: 'official-source-available',
    feedStatus: 'integration-pending',
    lastSourceCheckLabel: 'Verified manual link · Automation off by default (Phase 08)',
    scopeNote: 'Official criminal bail orders, Section 528 BNSS / 482 CrPC quashing judgments, NDPS rulings, and cause lists.',
  },
  {
    id: 'portal-ecourts',
    courtName: 'eCourts India Services Portal',
    jurisdiction: 'District & Taluka Criminal Courts Across India',
    portalUrl: 'https://ecourts.gov.in/',
    directSearchUrl: 'https://ecourts.gov.in/ecourts_home/',
    directSearchLabel: 'Search eCourts CNR & Daily Orders',
    sourceStatus: 'official-source-available',
    feedStatus: 'integration-pending',
    lastSourceCheckLabel: 'Verified manual link · Automation off by default (Phase 08)',
    scopeNote: 'CNR status lookup, daily zimni orders, and district court cause lists.',
  },
  {
    id: 'portal-sangrur',
    courtName: 'District Courts, Sangrur (incl. Sunam Sub-Division)',
    jurisdiction: 'Sangrur District & Sessions Division, Punjab',
    portalUrl: 'https://sangrur.dcourts.gov.in/',
    directSearchUrl: 'https://sangrur.dcourts.gov.in/court-orders/',
    directSearchLabel: 'Open Sangrur / Sunam Court Orders Desk',
    sourceStatus: 'official-source-available',
    feedStatus: 'no-reviewed-judgments',
    lastSourceCheckLabel: 'Verified official district reference link (Phase 08)',
    scopeNote: 'Official district court notices, court complex roster, and judicial officer postings for Sangrur & Sunam.',
  },
];

export interface ExploreTopicLookup {
  slug: string;
  title: string;
  punjabiTitle?: string;
  category: string;
  parentHref: string;
  parentLabel: string;
  status: FeatureAvailability;
  summary: string;
  targetPhase: string;
  relatedHref?: string;
  relatedLabel?: string;
  linkedCourseSlug?: string;
}

export function getExploreTopicBySlug(slug: string): ExploreTopicLookup | null {
  const dir = PRACTICE_DIRECTORIES.find((d) => d.slug === slug);
  if (dir) {
    return {
      slug: dir.slug,
      title: dir.title,
      punjabiTitle: dir.punjabiTitle,
      category: 'Practice Directory',
      parentHref: '/#practice-directories',
      parentLabel: 'Frequently Used Practice Directories',
      status: dir.status,
      summary: dir.scope,
      targetPhase: dir.targetPhase,
      relatedHref: dir.linkedCourseSlug ? dir.href : '/courses',
      relatedLabel: dir.linkedCourseSlug
        ? 'Open Canonical Curriculum Module'
        : 'Browse Canonical Modules (00–10)',
      linkedCourseSlug: dir.linkedCourseSlug,
    };
  }

  const ev = EVIDENCE_SPOTLIGHT_TOPICS.find((t) => t.slug === slug);
  if (ev) {
    return {
      slug: ev.slug,
      title: ev.title,
      category: `Criminal Evidence Academy · ${ev.statuteAxis}`,
      parentHref: '/#evidence-spotlight',
      parentLabel: 'Criminal Evidence Academy Spotlight',
      status: ev.status,
      summary: ev.summary,
      targetPhase: 'Active — Criminal Evidence Curriculum (Modules 04, 07 & 08)',
      relatedHref: ev.href,
      relatedLabel: 'Open Active Evidence Chapter',
      linkedCourseSlug: ev.linkedCourseSlug,
    };
  }

  const tool = PRACTICE_TOOLS.find((t) => t.slug === slug);
  if (tool) {
    return {
      slug: tool.slug,
      title: tool.title,
      category: 'Professional Practice Tool',
      parentHref: '/#practice-tools',
      parentLabel: 'Professional Practice Tools',
      status: tool.status,
      summary: tool.summary,
      targetPhase: tool.targetPhase,
      relatedHref: tool.href,
      relatedLabel: `Open ${tool.title}`,
    };
  }

  return null;
}
