/**
 * Phase 06 (P06.05–P06.06) — Locality Profiles & Visit Planner
 * Separate profiles for:
 *  1. Sangrur District Courts (`locality-sangrur`)
 *  2. Sunam Court Complex (`locality-sunam`) — never inferred from Sangrur
 *  3. Punjab and Haryana High Court, Chandigarh (`locality-phhc`)
 *
 * Governance rules:
 * - Every fact records issuingBody, officialUrl/dated evidence, scope, lastSuccessfulCheck,
 *   reviewer, status, and optional withdrawalReason.
 * - Unverifiable counters stay explicitly "Pending local verification".
 * - Owner can withdraw a single fact without disabling the rest of the locality.
 * - Official calendars/cause lists are kept visibly separate from fictional practice dates.
 */

export type LocalityId = 'locality-sangrur' | 'locality-sunam' | 'locality-phhc';

export type LocalityFactCategory =
  | 'calendar'
  | 'cause-list'
  | 'entrance-accessibility'
  | 'office-counter'
  | 'notices-forms';

export type LocalityFactStatus =
  | 'verified-official-link'
  | 'pending-local-verification'
  | 'withdrawn';

export interface LocalityFactItem {
  factId: string;
  localityId: LocalityId;
  category: LocalityFactCategory;
  title: string;
  titlePa: string;
  detail: string;
  issuingBody: string;
  officialUrl?: string;
  scope: string;
  lastSuccessfulCheck: string | null;
  reviewer: string;
  status: LocalityFactStatus;
  withdrawalReason?: string;
}

export interface LocalityFactOverride {
  factId: string;
  localityId: LocalityId;
  status: LocalityFactStatus;
  withdrawalReason?: string;
  updatedByEmail?: string;
  updatedAtLabel?: string;
}

export interface LocalityProfile {
  id: LocalityId;
  name: string;
  namePa: string;
  nameHi: string;
  jurisdictionSummary: string;
  officialPortalUrl: string;
  officialPortalLabel: string;
  visitPlannerChecklist: string[];
  facts: LocalityFactItem[];
}

export const CANONICAL_LOCALITY_PROFILES: LocalityProfile[] = [
  {
    id: 'locality-sangrur',
    name: 'Sangrur District Courts',
    namePa: 'ਜ਼ਿਲ੍ਹਾ ਅਦਾਲਤਾਂ, ਸੰਗਰੂਰ',
    nameHi: 'जिला न्यायालय, संगरूर',
    jurisdictionSummary:
      'Sessions Division & District Headquarter Criminal Courts (Sessions Judge, Additional Sessions Judges, CJM, JMIC Courts).',
    officialPortalUrl: 'https://sangrur.dcourts.gov.in/',
    officialPortalLabel: 'District Courts Sangrur Official Portal',
    visitPlannerChecklist: [
      'Check official Sangrur eCourts cause list the evening before Peshi (never rely on fictional practice dates).',
      'Carry advocate enrolment card, signed Vakalatnama, and court-fee stamps before approaching filing desk.',
      'Verify exact room/counter assignment on-site at the Judicial Complex notice board (unverified counters marked pending).',
    ],
    facts: [
      {
        factId: 'sgr-calendar',
        localityId: 'locality-sangrur',
        category: 'calendar',
        title: 'Official Judicial Calendar & Holidays',
        titlePa: 'ਅਧਿਕਾਰਤ ਅਦਾਲਤੀ ਕੈਲੰਡਰ ਅਤੇ ਛੁੱਟੀਆਂ',
        detail:
          'Consult the Punjab & Haryana High Court Subordinate Courts Calendar and Sangrur District Courts notices before scheduling filings or calculating limitation.',
        issuingBody: 'Punjab and Haryana High Court / District & Sessions Judge, Sangrur',
        officialUrl: 'https://sangrur.dcourts.gov.in/',
        scope: 'All Sessions & Magisterial courts in Sangrur Division',
        lastSuccessfulCheck: '2026-12-15',
        reviewer: 'Official URL Verification (Local counter audit pending)',
        status: 'verified-official-link',
      },
      {
        factId: 'sgr-causelist',
        localityId: 'locality-sangrur',
        category: 'cause-list',
        title: 'Daily Criminal Cause List & CNR Case Status',
        titlePa: 'ਰੋਜ਼ਾਨਾ ਫੌਜਦਾਰੀ ਕਾਜ਼-ਲਿਸਟ ਅਤੇ CNR ਸਥਿਤੀ',
        detail:
          'Published on official Sangrur District Courts portal and eCourts Services. Always cross-verify court hall number and next date from the official Zimni order.',
        issuingBody: 'eCourts India / District Courts Sangrur',
        officialUrl: 'https://ecourts.gov.in/',
        scope: 'District Headquarter Courts, Sangrur',
        lastSuccessfulCheck: '2026-12-15',
        reviewer: 'Official URL Verification',
        status: 'verified-official-link',
      },
      {
        factId: 'sgr-entrance',
        localityId: 'locality-sangrur',
        category: 'entrance-accessibility',
        title: 'Public Entrances, Security Desk & Accessibility',
        titlePa: 'ਜਨਤਕ ਪ੍ਰਵੇਸ਼, ਸੁਰੱਖਿਆ ਅਤੇ ਪਹੁੰਚਯੋਗਤਾ',
        detail:
          'Pending local verification: Exact public gate hours, ramp/lift availability, and litigant waiting-shed signage require dated on-site verification by an authorised local reviewer.',
        issuingBody: 'District Court Administration, Sangrur',
        officialUrl: 'https://sangrur.dcourts.gov.in/',
        scope: 'Judicial Complex Sangrur physical access',
        lastSuccessfulCheck: null,
        reviewer: 'Unverified — Pending local verification',
        status: 'pending-local-verification',
      },
      {
        factId: 'sgr-filing-counter',
        localityId: 'locality-sangrur',
        category: 'office-counter',
        title: 'Criminal Filing Counter, Copying Agency & Nazarath Window Numbers',
        titlePa: 'ਫੌਜਦਾਰੀ ਫ਼ਾਈਲਿੰਗ ਕਾਊਂਟਰ, ਨਕਲ ਏਜੰਸੀ ਅਤੇ ਨਾਜ਼ਰ ਦਫ਼ਤਰ',
        detail:
          'Pending local verification: Exact window/room numbers and daily cut-off hours for Urgent Copying Agency and Filing Counter are NOT inferred from directory titles and remain pending on-site verification.',
        issuingBody: 'Office of District & Sessions Judge, Sangrur',
        officialUrl: 'https://sangrur.dcourts.gov.in/',
        scope: 'Sangrur District Headquarter counters only',
        lastSuccessfulCheck: null,
        reviewer: 'Unverified — Pending local verification',
        status: 'pending-local-verification',
      },
      {
        factId: 'sgr-notices-forms',
        localityId: 'locality-sangrur',
        category: 'notices-forms',
        title: 'Official District Notices, Duty Magistrate Roster & Forms',
        titlePa: 'ਅਧਿਕਾਰਤ ਨੋਟਿਸ, ਡਿਊਟੀ ਮੈਜਿਸਟ੍ਰੇਟ ਰੋਸਟਰ ਅਤੇ ਫਾਰਮ',
        detail:
          'Monthly Duty Magistrate rosters, court posting notifications, and official public notices are published on the Sangrur District Courts portal.',
        issuingBody: 'District Courts Sangrur',
        officialUrl: 'https://sangrur.dcourts.gov.in/',
        scope: 'Sangrur Sessions Division notices',
        lastSuccessfulCheck: '2026-12-15',
        reviewer: 'Official URL Verification',
        status: 'verified-official-link',
      },
    ],
  },
  {
    id: 'locality-sunam',
    name: 'Sunam Court Complex (Sub-Divisional Courts)',
    namePa: 'ਸੁਨਾਮ ਅਦਾਲਤ ਕੰਪਲੈਕਸ (ਸਬ-ਡਿਵੀਜ਼ਨਲ ਅਦਾਲਤਾਂ)',
    nameHi: 'सुनाम न्यायालय परिसर (उप-मंडल न्यायालय)',
    jurisdictionSummary:
      'Sub-Divisional Judicial Magistrate (SDJM) & JMIC criminal courts within Sangrur Sessions Division. Local counter practices are tracked independently and NEVER inferred from Sangrur headquarters.',
    officialPortalUrl: 'https://sangrur.dcourts.gov.in/',
    officialPortalLabel: 'Sangrur Division Portal (Sunam Sub-Division Listing)',
    visitPlannerChecklist: [
      'Confirm whether the matter is triable by SDJM/JMIC Sunam or requires Sessions filing at Sangrur District Headquarters.',
      'Do NOT assume Sangrur headquarters window timings apply identically at Sunam Court Complex—verify locally on site.',
      'Check official eCourts cause list selecting Sunam Court Complex specifically.',
    ],
    facts: [
      {
        factId: 'snm-calendar',
        localityId: 'locality-sunam',
        category: 'calendar',
        title: 'Sub-Divisional Court Calendar Reference',
        titlePa: 'ਸਬ-ਡਿਵੀਜ਼ਨਲ ਅਦਾਲਤ ਕੈਲੰਡਰ ਹਵਾਲਾ',
        detail:
          'Follows the Punjab & Haryana High Court Subordinate Courts Calendar; confirm local Sunam holiday notifications separately on the official division portal.',
        issuingBody: 'Punjab & Haryana High Court / Sangrur Sessions Division',
        officialUrl: 'https://sangrur.dcourts.gov.in/',
        scope: 'Sunam Sub-Division courts',
        lastSuccessfulCheck: '2026-12-15',
        reviewer: 'Official URL Verification',
        status: 'verified-official-link',
      },
      {
        factId: 'snm-causelist',
        localityId: 'locality-sunam',
        category: 'cause-list',
        title: 'Sunam Court Complex Cause List (eCourts)',
        titlePa: 'ਸੁਨਾਮ ਅਦਾਲਤ ਕੰਪਲੈਕਸ ਕਾਜ਼-ਲਿਸਟ',
        detail:
          'Select District "Sangrur" and Court Complex "Sunam" on eCourts India Services to verify daily criminal boards.',
        issuingBody: 'eCourts India Services',
        officialUrl: 'https://ecourts.gov.in/',
        scope: 'SDJM & JMIC Courts, Sunam',
        lastSuccessfulCheck: '2026-12-15',
        reviewer: 'Official URL Verification',
        status: 'verified-official-link',
      },
      {
        factId: 'snm-entrance',
        localityId: 'locality-sunam',
        category: 'entrance-accessibility',
        title: 'Sunam Complex Entrances, Bar Room & Accessibility',
        titlePa: 'ਸੁਨਾਮ ਕੰਪਲੈਕਸ ਪ੍ਰਵੇਸ਼ ਅਤੇ ਪਹੁੰਚਯੋਗਤਾ',
        detail:
          'Pending local verification: Physical entrance layout, accessibility facilities, and litigant help-desk location at Sunam require independent on-site confirmation.',
        issuingBody: 'Sunam Sub-Divisional Court Administration',
        scope: 'Sunam Court Complex only (not inferred from Sangrur)',
        lastSuccessfulCheck: null,
        reviewer: 'Unverified — Pending local verification',
        status: 'pending-local-verification',
      },
      {
        factId: 'snm-counters',
        localityId: 'locality-sunam',
        category: 'office-counter',
        title: 'Sunam Filing Window, Ahlmad & Copying Counter Assignment',
        titlePa: 'ਸੁਨਾਮ ਫ਼ਾਈਲਿੰਗ ਵਿੰਡੋ, ਅਹਿਲਮਦ ਅਤੇ ਨਕਲ ਕਾਊਂਟਰ',
        detail:
          'Pending local verification: Specific Sunam filing counter numbers, Ahlmad room locations, and copying agency cut-off timings are intentionally unpopulated until locally verified.',
        issuingBody: 'Sunam Sub-Divisional Judicial Complex',
        scope: 'Sunam Sub-Division counters only',
        lastSuccessfulCheck: null,
        reviewer: 'Unverified — Pending local verification',
        status: 'pending-local-verification',
      },
      {
        factId: 'snm-notices',
        localityId: 'locality-sunam',
        category: 'notices-forms',
        title: 'Sunam Duty Magistrate & Sub-Division Notices',
        titlePa: 'ਸੁਨਾਮ ਡਿਊਟੀ ਮੈਜਿਸਟ੍ਰੇਟ ਅਤੇ ਨੋਟਿਸ',
        detail:
          'Check Sangrur Division notices specifically tagged for Sunam Sub-Division regarding Duty Magistrate postings and remand hours.',
        issuingBody: 'District & Sessions Judge, Sangrur (Sunam Sub-Division)',
        officialUrl: 'https://sangrur.dcourts.gov.in/',
        scope: 'Sunam Sub-Division notices',
        lastSuccessfulCheck: '2026-12-15',
        reviewer: 'Official URL Verification',
        status: 'verified-official-link',
      },
    ],
  },
  {
    id: 'locality-phhc',
    name: 'Punjab and Haryana High Court, Chandigarh',
    namePa: 'ਪੰਜਾਬ ਅਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ, ਚੰਡੀਗੜ੍ਹ',
    nameHi: 'पंजाब एवं हरियाणा उच्च न्यायालय, चंडीगढ़',
    jurisdictionSummary:
      'High Court criminal jurisdiction: CRM-M (Bail / Sec. 528 BNSS Quashing), CRA-S / CRA-D Appeals, CRR Revisions, and Criminal Writ Petitions (CRWP).',
    officialPortalUrl: 'https://highcourtchd.gov.in/',
    officialPortalLabel: 'Punjab & Haryana High Court Official Portal',
    visitPlannerChecklist: [
      'Check official High Court Cause List, Display Board, and Registry Objection status directly on highcourtchd.gov.in.',
      'Ensure High Court formatting rules (index, synopsis, memo of parties, certified/true copies, court fee, e-filing compliance) are verified against latest Registry circulars.',
      'Verify gate entry passes and security procedures prior to courtroom visits in Sector 1, Chandigarh.',
    ],
    facts: [
      {
        factId: 'phhc-calendar',
        localityId: 'locality-phhc',
        category: 'calendar',
        title: 'Official High Court Calendar & Vacation Bench Notices',
        titlePa: 'ਅਧਿਕਾਰਤ ਹਾਈ ਕੋਰਟ ਕੈਲੰਡਰ ਅਤੇ ਵੈਕੇਸ਼ਨ ਬੈਂਚ ਨੋਟਿਸ',
        detail:
          'Published officially on highcourtchd.gov.in, including annual gazetted holidays and urgent vacation filing schedules.',
        issuingBody: 'Registrar General, Punjab and Haryana High Court',
        officialUrl: 'https://highcourtchd.gov.in/',
        scope: 'High Court of Punjab & Haryana, Chandigarh',
        lastSuccessfulCheck: '2026-12-15',
        reviewer: 'Official URL Verification',
        status: 'verified-official-link',
      },
      {
        factId: 'phhc-causelist',
        localityId: 'locality-phhc',
        category: 'cause-list',
        title: 'Official High Court Cause Lists, Judgments & Neutral Citations',
        titlePa: 'ਅਧਿਕਾਰਤ ਹਾਈ ਕੋਰਟ ਕਾਜ਼-ਲਿਸਟ ਅਤੇ ਨਿਊਟਰਲ ਸਾਈਟੇਸ਼ਨ',
        detail:
          'Daily urgent/ordinary criminal cause lists, case status, and official PHHC neutral-citation PDFs are hosted on the official portal.',
        issuingBody: 'Punjab and Haryana High Court Registry',
        officialUrl: 'https://highcourtchd.gov.in/',
        scope: 'All High Court Criminal Benches',
        lastSuccessfulCheck: '2026-12-15',
        reviewer: 'Official URL Verification',
        status: 'verified-official-link',
      },
      {
        factId: 'phhc-entrance',
        localityId: 'locality-phhc',
        category: 'entrance-accessibility',
        title: 'Public Entry Pass, Gate Access & Accessibility Services',
        titlePa: 'ਪ੍ਰਵੇਸ਼ ਪਾਸ, ਗੇਟ ਪਹੁੰਚ ਅਤੇ ਪਹੁੰਚਯੋਗਤਾ',
        detail:
          'Pending local verification: Exact litigant entry-pass counter timings, accessibility shuttle details, and visitor gate protocols must be confirmed from current High Court security circulars.',
        issuingBody: 'Punjab and Haryana High Court Administration',
        officialUrl: 'https://highcourtchd.gov.in/',
        scope: 'High Court Complex, Sector 1, Chandigarh',
        lastSuccessfulCheck: null,
        reviewer: 'Unverified — Pending local verification',
        status: 'pending-local-verification',
      },
      {
        factId: 'phhc-registry',
        localityId: 'locality-phhc',
        category: 'office-counter',
        title: 'DRR Filing Counters, Objection Removal & Copying Branch Windows',
        titlePa: 'DRR ਫ਼ਾਈਲਿੰਗ, ਇਤਰਾਜ਼ ਨਿਵਾਰਨ ਅਤੇ ਨਕਲ ਬ੍ਰਾਂਚ ਕਾਊਂਟਰ',
        detail:
          'Pending local verification: Exact physical counter numbers and daily urgent-filing cut-off windows vary by Registry circular and remain pending verified Registry confirmation.',
        issuingBody: 'High Court Filing & DRR Branch',
        officialUrl: 'https://highcourtchd.gov.in/',
        scope: 'High Court Registry Counters',
        lastSuccessfulCheck: null,
        reviewer: 'Unverified — Pending local verification',
        status: 'pending-local-verification',
      },
      {
        factId: 'phhc-notices',
        localityId: 'locality-phhc',
        category: 'notices-forms',
        title: 'High Court Rules & Orders (Vol. III & V), Practice Directions & e-Filing Forms',
        titlePa: 'ਹਾਈ ਕੋਰਟ ਰੂਲਜ਼, ਪ੍ਰੈਕਟਿਸ ਡਾਇਰੈਕਸ਼ਨ ਅਤੇ ਈ-ਫ਼ਾਈਲਿੰਗ ਫਾਰਮ',
        detail:
          'Official Rules & Orders, criminal filing checklists, and e-Filing practice notices are published by the High Court Registry.',
        issuingBody: 'Punjab and Haryana High Court',
        officialUrl: 'https://highcourtchd.gov.in/',
        scope: 'High Court & Subordinate Criminal Courts in Punjab',
        lastSuccessfulCheck: '2026-12-15',
        reviewer: 'Official URL Verification',
        status: 'verified-official-link',
      },
    ],
  },
];

/**
 * Pure helper applying Sole-Owner single-fact withdrawals without affecting other localities (P06.05, T06-03).
 * When `excludeWithdrawnForPrint` is true (e.g., fresh printouts), withdrawn facts are omitted completely.
 */
export function resolveLocalityProfilesWithOverrides(
  overrides: Record<string, LocalityFactOverride>,
  options?: { excludeWithdrawn?: boolean }
): LocalityProfile[] {
  return CANONICAL_LOCALITY_PROFILES.map((profile) => {
    const resolvedFacts = profile.facts
      .map((fact) => {
        const ov = overrides[fact.factId];
        if (!ov) return fact;
        return {
          ...fact,
          status: ov.status,
          withdrawalReason: ov.withdrawalReason || fact.withdrawalReason,
          reviewer: ov.updatedByEmail ? `Owner Override (${ov.updatedByEmail})` : fact.reviewer,
        };
      })
      .filter((fact) => (options?.excludeWithdrawn ? fact.status !== 'withdrawn' : true));

    return {
      ...profile,
      facts: resolvedFacts,
    };
  });
}
