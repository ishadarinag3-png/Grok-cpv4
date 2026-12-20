/**
 * Phase 06 (P06.16–P06.17) — Special Criminal Statutes Commissioning & Workspace Registry
 *
 * Registers ALL 18 distinct subjects required by P06.16, explicitly tracking
 * Prison Law (`prison-law`) and Temporary Release (`temporary-release`) as separate entries.
 *
 * P06.17 Commissioning Governance:
 * - Each subject tracks 10 independent review fields:
 *   formalTitle, ingredients, forum, procedure, bail, evidence, authorities,
 *   exceptions, territorialReach, transitions.
 * - A reviewed formal title NEVER auto-approves forum, bail, procedure, or evidence.
 * - Records requestedReviewer and assignmentStatus honestly without claiming anyone was contacted.
 * - Updating a linked source revision invalidates affected approvals (`invalidateSubjectApprovalsOnSourceChange`).
 */

export type SpecialStatuteReviewFieldKey =
  | 'formalTitle'
  | 'ingredients'
  | 'forum'
  | 'procedure'
  | 'bail'
  | 'evidence'
  | 'authorities'
  | 'exceptions'
  | 'territorialReach'
  | 'transitions';

export const SPECIAL_STATUTE_REVIEW_FIELD_LABELS: Record<SpecialStatuteReviewFieldKey, string> = {
  formalTitle: 'Formal Title & Citations',
  ingredients: 'Core Statutory Ingredients',
  forum: 'Designated Court / Special Forum',
  procedure: 'Special Investigation & Trial Procedure',
  bail: 'Bail Bars & Special Conditions',
  evidence: 'Presumptions & Evidentiary Rules',
  authorities: 'Binding Judicial Authorities',
  exceptions: 'Statutory Exceptions & Provisos',
  territorialReach: 'Territorial Reach (All-India / Punjab State)',
  transitions: 'BNS / BNSS / BSA 2023 Transitional Interaction',
};

export type FieldReviewStatus = 'fixture-verified' | 'pending-legal-review' | 'invalidated-source-changed';

export interface StatuteFieldReviewTask {
  field: SpecialStatuteReviewFieldKey;
  status: FieldReviewStatus;
  requestedReviewer: string;
  assignmentStatus: 'unassigned-not-contacted' | 'internal-queue-only';
  linkedSourceRevision: string;
  note: string;
}

export interface SpecialStatuteWorkspace {
  slug: string;
  subjectNumber: number;
  categoryGroup:
    | 'narcotics-corruption-economic'
    | 'vulnerable-persons-rights'
    | 'arms-commercial-cyber-traffic'
    | 'regulatory-excise'
    | 'prison-and-custody';
  shortName: string;
  formalActTitle: string;
  titlePa: string;
  territorialScope: 'All-India Central Act (Punjab Practice)' | 'Punjab State Act / Rules';
  officialBareActUrl: string;
  linkedModuleHref?: string;
  linkedModuleLabel?: string;
  linkedSourceRevision: string;
  doNotGeneralizeWarning: string;
  reviewTasks: Record<SpecialStatuteReviewFieldKey, StatuteFieldReviewTask>;
}

function buildPendingReviewTasks(
  sourceRev: string,
  opts?: { verifiedTitle?: boolean; verifiedForumNote?: string }
): Record<SpecialStatuteReviewFieldKey, StatuteFieldReviewTask> {
  const keys: SpecialStatuteReviewFieldKey[] = [
    'formalTitle',
    'ingredients',
    'forum',
    'procedure',
    'bail',
    'evidence',
    'authorities',
    'exceptions',
    'territorialReach',
    'transitions',
  ];

  const map = {} as Record<SpecialStatuteReviewFieldKey, StatuteFieldReviewTask>;
  for (const field of keys) {
    const isTitleVerified = field === 'formalTitle' && Boolean(opts?.verifiedTitle);
    map[field] = {
      field,
      status: isTitleVerified ? 'fixture-verified' : 'pending-legal-review',
      requestedReviewer: 'Qualified Criminal Law Specialist (Requested — Not Contacted)',
      assignmentStatus: 'unassigned-not-contacted',
      linkedSourceRevision: sourceRev,
      note: isTitleVerified
        ? 'Bare-act short title checked against India Code; substantive fields remain independently pending legal review.'
        : field === 'forum' && opts?.verifiedForumNote
          ? `${opts.verifiedForumNote} (Formal legal review still pending).`
          : 'Awaiting independent legal verification. General BNSS/BNS bail or procedure rules are NOT copied here.',
    };
  }
  return map;
}

export const SPECIAL_STATUTE_WORKSPACES: SpecialStatuteWorkspace[] = [
  {
    slug: 'ndps',
    subjectNumber: 1,
    categoryGroup: 'narcotics-corruption-economic',
    shortName: 'NDPS Act',
    formalActTitle: 'The Narcotic Drugs and Psychotropic Substances Act, 1985',
    titlePa: 'ਐਨ.ਡੀ.ਪੀ.ਐਸ. ਐਕਟ, 1985 (ਨਸ਼ਾ ਰੋਕੂ ਕਾਨੂੰਨ)',
    territorialScope: 'All-India Central Act (Punjab Practice)',
    officialBareActUrl: 'https://www.indiacode.nic.in/',
    linkedModuleHref: '/courses/module-3-ndps-special-statutes-punjab',
    linkedModuleLabel: 'Module 03 — NDPS & Special Statutes',
    linkedSourceRevision: 'src-ndps-2026.06',
    doNotGeneralizeWarning:
      'Section 37 NDPS twin bail rigours, Sec. 42/50 search safeguards, and Sec. 52A sampling rules differ sharply from ordinary BNSS bail.',
    reviewTasks: buildPendingReviewTasks('src-ndps-2026.06', {
      verifiedTitle: true,
      verifiedForumNote: 'Special Court (NDPS) notified at Sessions level',
    }),
  },
  {
    slug: 'corruption',
    subjectNumber: 2,
    categoryGroup: 'narcotics-corruption-economic',
    shortName: 'Prevention of Corruption',
    formalActTitle: 'The Prevention of Corruption Act, 1988 (as amended 2018)',
    titlePa: 'ਭ੍ਰਿਸ਼ਟਾਚਾਰ ਰੋਕਥਾਮ ਐਕਟ, 1988',
    territorialScope: 'All-India Central Act (Punjab Practice)',
    officialBareActUrl: 'https://www.indiacode.nic.in/',
    linkedSourceRevision: 'src-pca-1988-2026.06',
    doNotGeneralizeWarning:
      'Prior approval (Sec. 17A) and prosecution sanction (Sec. 19) rules are statute-specific and cannot be generalized from ordinary police challans.',
    reviewTasks: buildPendingReviewTasks('src-pca-1988-2026.06', { verifiedTitle: true }),
  },
  {
    slug: 'pocso',
    subjectNumber: 3,
    categoryGroup: 'vulnerable-persons-rights',
    shortName: 'POCSO Act',
    formalActTitle: 'The Protection of Children from Sexual Offences Act, 2012',
    titlePa: 'ਪੋਕਸੋ (POCSO) ਐਕਟ, 2012',
    territorialScope: 'All-India Central Act (Punjab Practice)',
    officialBareActUrl: 'https://www.indiacode.nic.in/',
    linkedSourceRevision: 'src-pocso-2026.06',
    doNotGeneralizeWarning:
      'Child-friendly recording, identity non-disclosure, Special Court forum, and statutory presumptions (Secs. 29–30) require separate verification.',
    reviewTasks: buildPendingReviewTasks('src-pocso-2026.06', { verifiedTitle: true }),
  },
  {
    slug: 'sc-st-atrocities',
    subjectNumber: 4,
    categoryGroup: 'vulnerable-persons-rights',
    shortName: 'SC/ST Atrocities Act',
    formalActTitle: 'The Scheduled Castes and the Scheduled Tribes (Prevention of Atrocities) Act, 1989',
    titlePa: 'SC/ST ਅੱਤਿਆਚਾਰ ਰੋਕਥਾਮ ਐਕਟ, 1989',
    territorialScope: 'All-India Central Act (Punjab Practice)',
    officialBareActUrl: 'https://www.indiacode.nic.in/',
    linkedSourceRevision: 'src-scst-2026.06',
    doNotGeneralizeWarning:
      'Anticipatory bail bar (Secs. 18/18A), mandatory victim notice (Sec. 15A), and statutory appeal route (Sec. 14A) override general BNSS defaults.',
    reviewTasks: buildPendingReviewTasks('src-scst-2026.06', { verifiedTitle: true }),
  },
  {
    slug: 'arms',
    subjectNumber: 5,
    categoryGroup: 'arms-commercial-cyber-traffic',
    shortName: 'Arms Act',
    formalActTitle: 'The Arms Act, 1959',
    titlePa: 'ਆਰਮਜ਼ ਐਕਟ, 1959',
    territorialScope: 'All-India Central Act (Punjab Practice)',
    officialBareActUrl: 'https://www.indiacode.nic.in/',
    linkedModuleHref: '/explore/punjab-criminal-laws',
    linkedModuleLabel: 'Punjab Criminal Laws — Arms Act Sec. 39 Checklist',
    linkedSourceRevision: 'src-arms-2026.06',
    doNotGeneralizeWarning:
      'Mandatory District Magistrate sanction under Sec. 39 and Armourer test-fire proof must be verified per sub-section of Sec. 25.',
    reviewTasks: buildPendingReviewTasks('src-arms-2026.06', { verifiedTitle: true }),
  },
  {
    slug: 'ni-act',
    subjectNumber: 6,
    categoryGroup: 'arms-commercial-cyber-traffic',
    shortName: 'Negotiable Instruments Act',
    formalActTitle: 'The Negotiable Instruments Act, 1881 (Chapter XVII — Secs. 138–148)',
    titlePa: 'ਨੈਗੋਸ਼ੀਏਬਲ ਇੰਸਟਰੂਮੈਂਟਸ ਐਕਟ, 1881 (ਧਾਰਾ 138)',
    territorialScope: 'All-India Central Act (Punjab Practice)',
    officialBareActUrl: 'https://www.indiacode.nic.in/',
    linkedModuleHref: '/courses/module-10-private-complaints-ni-act-po-remedies',
    linkedModuleLabel: 'Module 10 — Private Complaints & NI Act',
    linkedSourceRevision: 'src-ni-2026.06',
    doNotGeneralizeWarning:
      'Strict notice/limitation timelines (Secs. 138 & 142), interim compensation (Sec. 143A), and statutory presumptions (Sec. 139) differ from police FIR trials.',
    reviewTasks: buildPendingReviewTasks('src-ni-2026.06', { verifiedTitle: true }),
  },
  {
    slug: 'it-act',
    subjectNumber: 7,
    categoryGroup: 'arms-commercial-cyber-traffic',
    shortName: 'Information Technology Act',
    formalActTitle: 'The Information Technology Act, 2000',
    titlePa: 'ਸੂਚਨਾ ਤਕਨਾਲੋਜੀ (IT) ਐਕਟ, 2000',
    territorialScope: 'All-India Central Act (Punjab Practice)',
    officialBareActUrl: 'https://www.indiacode.nic.in/',
    linkedModuleHref: '/evidence-workbench',
    linkedModuleLabel: 'Evidence Workbench — Electronic Records',
    linkedSourceRevision: 'src-it-2026.06',
    doNotGeneralizeWarning:
      'Inspector-rank investigation threshold (Sec. 78) and interaction with BSA Sec. 63 electronic certificates require independent verification.',
    reviewTasks: buildPendingReviewTasks('src-it-2026.06', { verifiedTitle: true }),
  },
  {
    slug: 'juvenile-justice',
    subjectNumber: 8,
    categoryGroup: 'vulnerable-persons-rights',
    shortName: 'Juvenile Justice Act',
    formalActTitle: 'The Juvenile Justice (Care and Protection of Children) Act, 2015',
    titlePa: 'ਜੁਵੇਨਾਈਲ ਜਸਟਿਸ ਐਕਟ, 2015',
    territorialScope: 'All-India Central Act (Punjab Practice)',
    officialBareActUrl: 'https://www.indiacode.nic.in/',
    linkedSourceRevision: 'src-jj-2026.06',
    doNotGeneralizeWarning:
      'Juvenile Justice Board forum, age-determination hierarchy (Sec. 94), and Sec. 12 bail-as-rule override ordinary adult criminal court procedure.',
    reviewTasks: buildPendingReviewTasks('src-jj-2026.06', { verifiedTitle: true }),
  },
  {
    slug: 'domestic-violence',
    subjectNumber: 9,
    categoryGroup: 'vulnerable-persons-rights',
    shortName: 'Domestic Violence Act',
    formalActTitle: 'The Protection of Women from Domestic Violence Act, 2005',
    titlePa: 'ਘਰੇਲੂ ਹਿੰਸਾ ਤੋਂ ਮਹਿਲਾ ਸੁਰੱਖਿਆ ਐਕਟ, 2005',
    territorialScope: 'All-India Central Act (Punjab Practice)',
    officialBareActUrl: 'https://www.indiacode.nic.in/',
    linkedSourceRevision: 'src-dv-2026.06',
    doNotGeneralizeWarning:
      'Quasi-civil Magistrate remedies (Secs. 12–23) vs criminal breach of protection order (Sec. 31) require separate forum and appeal analysis (Sec. 29).',
    reviewTasks: buildPendingReviewTasks('src-dv-2026.06', { verifiedTitle: true }),
  },
  {
    slug: 'motor-vehicles',
    subjectNumber: 10,
    categoryGroup: 'arms-commercial-cyber-traffic',
    shortName: 'Motor Vehicles Act',
    formalActTitle: 'The Motor Vehicles Act, 1988 (Criminal & Challan Offences)',
    titlePa: 'ਮੋਟਰ ਵਹੀਕਲਜ਼ ਐਕਟ, 1988',
    territorialScope: 'All-India Central Act (Punjab Practice)',
    officialBareActUrl: 'https://www.indiacode.nic.in/',
    linkedSourceRevision: 'src-mv-2026.06',
    doNotGeneralizeWarning:
      'Summary traffic challans, compounding rules, and vehicle release interaction with BNSS rash-driving offences require independent verification.',
    reviewTasks: buildPendingReviewTasks('src-mv-2026.06', { verifiedTitle: true }),
  },
  {
    slug: 'pmla',
    subjectNumber: 11,
    categoryGroup: 'narcotics-corruption-economic',
    shortName: 'PMLA',
    formalActTitle: 'The Prevention of Money-Laundering Act, 2002',
    titlePa: 'ਮਨੀ ਲਾਂਡਰਿੰਗ ਰੋਕਥਾਮ ਐਕਟ (PMLA), 2002',
    territorialScope: 'All-India Central Act (Punjab Practice)',
    officialBareActUrl: 'https://www.indiacode.nic.in/',
    linkedSourceRevision: 'src-pmla-2026.06',
    doNotGeneralizeWarning:
      'Scheduled-offence predicate link, Special Court (Sec. 43), twin bail conditions (Sec. 45), and ED complaint procedure differ fundamentally from police FIRs.',
    reviewTasks: buildPendingReviewTasks('src-pmla-2026.06', { verifiedTitle: true }),
  },
  {
    slug: 'uapa',
    subjectNumber: 12,
    categoryGroup: 'narcotics-corruption-economic',
    shortName: 'UAPA',
    formalActTitle: 'The Unlawful Activities (Prevention) Act, 1967',
    titlePa: 'ਗੈਰ-ਕਾਨੂੰਨੀ ਗਤੀਵਿਧੀਆਂ (ਰੋਕਥਾਮ) ਐਕਟ (UAPA), 1967',
    territorialScope: 'All-India Central Act (Punjab Practice)',
    officialBareActUrl: 'https://www.indiacode.nic.in/',
    linkedSourceRevision: 'src-uapa-2026.06',
    doNotGeneralizeWarning:
      'Extended remand window & Sec. 43D(5) bail standard, NIA Act Special Court jurisdiction, and Sec. 45 sanction must never be conflated with general BNSS rules.',
    reviewTasks: buildPendingReviewTasks('src-uapa-2026.06', { verifiedTitle: true }),
  },
  {
    slug: 'electricity',
    subjectNumber: 13,
    categoryGroup: 'regulatory-excise',
    shortName: 'Electricity Act',
    formalActTitle: 'The Electricity Act, 2003 (Part XIV Offences & Special Courts)',
    titlePa: 'ਬਿਜਲੀ ਐਕਟ, 2003 (ਚੋਰੀ ਅਤੇ ਵਿਸ਼ੇਸ਼ ਅਦਾਲਤ)',
    territorialScope: 'All-India Central Act (Punjab Practice)',
    officialBareActUrl: 'https://www.indiacode.nic.in/',
    linkedSourceRevision: 'src-elec-2026.06',
    doNotGeneralizeWarning:
      'Theft of electricity (Sec. 135), compounding (Sec. 152), and Special Court cognizance (Secs. 151/153) have distinct statutory tracks.',
    reviewTasks: buildPendingReviewTasks('src-elec-2026.06', { verifiedTitle: true }),
  },
  {
    slug: 'essential-commodities',
    subjectNumber: 14,
    categoryGroup: 'regulatory-excise',
    shortName: 'Essential Commodities Act',
    formalActTitle: 'The Essential Commodities Act, 1955',
    titlePa: 'ਜ਼ਰੂਰੀ ਵਸਤਾਂ ਐਕਟ, 1955',
    territorialScope: 'All-India Central Act (Punjab Practice)',
    officialBareActUrl: 'https://www.indiacode.nic.in/',
    linkedSourceRevision: 'src-ec-2026.06',
    doNotGeneralizeWarning:
      'Control-order notifications, Collector confiscation jurisdiction (Secs. 6A–6E), and summary trial rules require separate legal verification.',
    reviewTasks: buildPendingReviewTasks('src-ec-2026.06', { verifiedTitle: true }),
  },
  {
    slug: 'drugs-cosmetics',
    subjectNumber: 15,
    categoryGroup: 'regulatory-excise',
    shortName: 'Drugs and Cosmetics Act',
    formalActTitle: 'The Drugs and Cosmetics Act, 1940',
    titlePa: 'ਡਰੱਗਜ਼ ਐਂਡ ਕਾਸਮੈਟਿਕਸ ਐਕਟ, 1940',
    territorialScope: 'All-India Central Act (Punjab Practice)',
    officialBareActUrl: 'https://www.indiacode.nic.in/',
    linkedSourceRevision: 'src-dc-2026.06',
    doNotGeneralizeWarning:
      'Drug Inspector complaint cognizance bar (Sec. 32), sample division protocol (Sec. 23), and Sessions Court trial rules differ from police FIR cases.',
    reviewTasks: buildPendingReviewTasks('src-dc-2026.06', { verifiedTitle: true }),
  },
  {
    slug: 'punjab-excise',
    subjectNumber: 16,
    categoryGroup: 'regulatory-excise',
    shortName: 'Punjab Excise Act',
    formalActTitle: 'The Punjab Excise Act, 1914 (as applicable to Punjab)',
    titlePa: 'ਪੰਜਾਬ ਆਬਕਾਰੀ ਐਕਟ, 1914',
    territorialScope: 'Punjab State Act / Rules',
    officialBareActUrl: 'https://www.indiacode.nic.in/',
    linkedModuleHref: '/explore/punjab-criminal-laws',
    linkedModuleLabel: 'Punjab Criminal Laws Directory — Excise Checklist',
    linkedSourceRevision: 'src-pb-excise-2026.06',
    doNotGeneralizeWarning:
      'Sec. 61 offences, Form M-29 Chemical Examiner seal integrity, and Sec. 78(2) vehicle confiscation/security conditions are Punjab-specific.',
    reviewTasks: buildPendingReviewTasks('src-pb-excise-2026.06', { verifiedTitle: true }),
  },
  {
    slug: 'prison-law',
    subjectNumber: 17,
    categoryGroup: 'prison-and-custody',
    shortName: 'Prison Law & Jail Manual',
    formalActTitle: 'Prisons Act, 1894 & Punjab Jail Manual (Custody, Remissions & Prisoner Rights)',
    titlePa: 'ਜੇਲ੍ਹ ਕਾਨੂੰਨ ਅਤੇ ਪੰਜਾਬ ਜੇਲ੍ਹ ਮੈਨੂਅਲ (ਕੈਦੀ ਅਧਿਕਾਰ ਅਤੇ ਰਿਮਿਸ਼ਨ)',
    territorialScope: 'Punjab State Act / Rules',
    officialBareActUrl: 'https://www.indiacode.nic.in/',
    linkedSourceRevision: 'src-prison-2026.06',
    doNotGeneralizeWarning:
      'Tracked separately from Temporary Release (Parole/Furlough): covers custody classification, medical rights, jail offences, and remission calculation.',
    reviewTasks: buildPendingReviewTasks('src-prison-2026.06', { verifiedTitle: true }),
  },
  {
    slug: 'temporary-release',
    subjectNumber: 18,
    categoryGroup: 'prison-and-custody',
    shortName: 'Temporary Release (Parole & Furlough)',
    formalActTitle: 'The Punjab Good Conduct Prisoners (Temporary Release) Act, 1962 (as amended)',
    titlePa: 'ਪੰਜਾਬ ਪੈਰੋਲ ਅਤੇ ਫਰਲੋ ਐਕਟ, 1962 (ਅਸਥਾਈ ਰਿਹਾਈ)',
    territorialScope: 'Punjab State Act / Rules',
    officialBareActUrl: 'https://www.indiacode.nic.in/',
    linkedSourceRevision: 'src-temp-release-2026.06',
    doNotGeneralizeWarning:
      'Tracked separately from general Prison Law: governs statutory parole/furlough eligibility, hardcore-prisoner exclusions, District Magistrate verification, and CRWP remedies before P&H High Court.',
    reviewTasks: buildPendingReviewTasks('src-temp-release-2026.06', { verifiedTitle: true }),
  },
];

/**
 * Pure governance helper (T06-07): When a linked source revision changes,
 * any previously verified/approved field bound to the older source revision is
 * automatically invalidated (`invalidated-source-changed`) so stale legal approvals never persist.
 */
export function invalidateSubjectApprovalsOnSourceChange(
  subject: SpecialStatuteWorkspace,
  newSourceRevision: string
): SpecialStatuteWorkspace {
  if (newSourceRevision === subject.linkedSourceRevision) {
    return subject;
  }
  const updatedTasks = {} as Record<SpecialStatuteReviewFieldKey, StatuteFieldReviewTask>;
  for (const [key, task] of Object.entries(subject.reviewTasks) as Array<
    [SpecialStatuteReviewFieldKey, StatuteFieldReviewTask]
  >) {
    updatedTasks[key] =
      task.status === 'fixture-verified'
        ? {
            ...task,
            status: 'invalidated-source-changed',
            linkedSourceRevision: newSourceRevision,
            note: `Approval invalidated automatically because linked source changed from ${task.linkedSourceRevision} to ${newSourceRevision}. Re-review required.`,
          }
        : {
            ...task,
            linkedSourceRevision: newSourceRevision,
          };
  }
  return {
    ...subject,
    linkedSourceRevision: newSourceRevision,
    reviewTasks: updatedTasks,
  };
}

export interface SpecialStatuteReviewCounts {
  total: number;
  verified: number;
  pending: number;
  invalidated: number;
}

/**
 * Computes actual per-subject review task status counts dynamically (Finding #13)
 * so roster badges always reflect real task states instead of hardcoded text.
 */
export function summarizeSpecialStatuteReviewCounts(
  subject: SpecialStatuteWorkspace
): SpecialStatuteReviewCounts {
  const tasks = Object.values(subject.reviewTasks);
  let verified = 0;
  let pending = 0;
  let invalidated = 0;
  for (const task of tasks) {
    if (task.status === 'fixture-verified') verified += 1;
    else if (task.status === 'invalidated-source-changed') invalidated += 1;
    else pending += 1;
  }
  return {
    total: tasks.length,
    verified,
    pending,
    invalidated,
  };
}
