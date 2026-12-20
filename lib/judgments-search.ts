import type { JudgmentDocumentClass, JudgmentRecord } from '@/lib/legal-data';
import type { CourtDeskTabKey } from '@/lib/phase08/daily-judgments-adapters';

export type JudgmentVerificationFilter = 'all' | 'verified' | 'sample';

export type JudgmentDocumentClassFilter = 'all' | JudgmentDocumentClass;

export type JudgmentSortOption =
  | 'date-desc'
  | 'publication-desc'
  | 'date-asc'
  | 'title-asc'
  | 'relevance';

export type JudgmentDatePresetId =
  | 'all'
  | 'pre-bns-cutoff'
  | 'post-bns-cutoff'
  | 'last-30-days'
  | 'last-90-days'
  | 'current-year';

export type JudgmentMatchField =
  | 'Case Title'
  | 'Citation'
  | 'Case Number'
  | 'Court'
  | 'Bench / Coram'
  | 'Statutes'
  | 'Headnote (EN)'
  | 'Headnote (PA)'
  | 'Headnote (HI)'
  | 'Full Summary';

export interface JudgmentSearchFilter {
  query: string;
  titleQuery: string;
  citationQuery: string;
  caseNumberQuery: string;
  benchQuery: string;
  statuteQuery: string;
  headnoteQuery: string;
  courtTab: CourtDeskTabKey;
  courtFilter: string;
  statuteFilter: string;
  docClassFilter: JudgmentDocumentClassFilter;
  verificationFilter: JudgmentVerificationFilter;
  dateFrom: string;
  dateTo: string;
  hasPdfOnly: boolean;
  sortBy: JudgmentSortOption;
}

export interface FilteredJudgmentResult {
  judgment: JudgmentRecord;
  matchedFields: JudgmentMatchField[];
  relevanceScore: number;
}

export interface JudgmentFilterEvaluation {
  items: FilteredJudgmentResult[];
  totalCount: number;
  dateRangeError: string | null;
}

export interface ActiveFilterDescriptor {
  key: keyof JudgmentSearchFilter | 'dateRange';
  label: string;
  value: string;
}

export const BNS_CUTOFF_ISO_DATE = '2024-07-01';
export const PRE_BNS_END_ISO_DATE = '2024-06-30';

export const DEFAULT_JUDGMENT_FILTER: JudgmentSearchFilter = {
  query: '',
  titleQuery: '',
  citationQuery: '',
  caseNumberQuery: '',
  benchQuery: '',
  statuteQuery: '',
  headnoteQuery: '',
  courtTab: 'all',
  courtFilter: 'All Courts',
  statuteFilter: 'All',
  docClassFilter: 'all',
  verificationFilter: 'all',
  dateFrom: '',
  dateTo: '',
  hasPdfOnly: false,
  sortBy: 'date-desc',
};

/**
 * Strictly validates an ISO calendar date string (YYYY-MM-DD),
 * rejecting impossible calendar dates such as 2024-02-30 or 2023-02-29.
 */
export function isStrictIsoDate(value: string): boolean {
  const trimmed = value.trim();
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(trimmed);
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
 * Normalizes a judgment's decisionDate to canonical YYYY-MM-DD for accurate
 * range filtering and chronological sorting. Supports ISO YYYY-MM-DD and
 * Indian DD-MM-YYYY / DD/MM/YYYY formats; returns null when unparseable.
 */
export function normalizeJudgmentDecisionDate(rawDate: string): string | null {
  const trimmed = rawDate.trim();
  if (!trimmed) return null;

  if (isStrictIsoDate(trimmed)) {
    return trimmed;
  }

  const dmyMatch = /^(\d{2})[-/](\d{2})[-/](\d{4})$/.exec(trimmed);
  if (dmyMatch) {
    const candidate = `${dmyMatch[3]}-${dmyMatch[2]}-${dmyMatch[1]}`;
    return isStrictIsoDate(candidate) ? candidate : null;
  }

  return null;
}

/**
 * Formats a UTC Date object into YYYY-MM-DD.
 */
export function formatDateToIso(date: Date): string {
  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, '0');
  const day = String(date.getUTCDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Returns { dateFrom, dateTo } for quick Indian criminal law date presets.
 */
export function resolveDatePresetRange(
  preset: JudgmentDatePresetId,
  referenceDate: Date = new Date()
): { dateFrom: string; dateTo: string } {
  const refUtc = new Date(
    Date.UTC(referenceDate.getFullYear(), referenceDate.getMonth(), referenceDate.getDate())
  );

  switch (preset) {
    case 'pre-bns-cutoff':
      return { dateFrom: '', dateTo: PRE_BNS_END_ISO_DATE };
    case 'post-bns-cutoff':
      return { dateFrom: BNS_CUTOFF_ISO_DATE, dateTo: '' };
    case 'last-30-days': {
      const start = new Date(refUtc.getTime() - 30 * 24 * 60 * 60 * 1000);
      return { dateFrom: formatDateToIso(start), dateTo: formatDateToIso(refUtc) };
    }
    case 'last-90-days': {
      const start = new Date(refUtc.getTime() - 90 * 24 * 60 * 60 * 1000);
      return { dateFrom: formatDateToIso(start), dateTo: formatDateToIso(refUtc) };
    }
    case 'current-year': {
      const year = refUtc.getUTCFullYear();
      return { dateFrom: `${year}-01-01`, dateTo: `${year}-12-31` };
    }
    case 'all':
    default:
      return { dateFrom: '', dateTo: '' };
  }
}

/**
 * Tokenizes a search query into lowercase terms while preserving quoted phrases.
 * Example: `"Section 531" BNSS bail` -> ['section 531', 'bnss', 'bail']
 */
export function tokenizeSearchTerms(input: string): string[] {
  const trimmed = input.trim().toLowerCase();
  if (!trimmed) return [];

  const tokens: string[] = [];
  const regex = /"([^"]+)"|(\S+)/g;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(trimmed)) !== null) {
    const phrase = (match[1] || match[2] || '').trim();
    if (phrase.length > 0) {
      tokens.push(phrase);
    }
  }

  return tokens;
}

function matchesAllTokens(haystack: string, tokens: string[]): boolean {
  if (tokens.length === 0) return true;
  const lower = haystack.toLowerCase();
  return tokens.every((token) => lower.includes(token));
}

export function validateDateRangeFilter(dateFrom: string, dateTo: string): string | null {
  const from = dateFrom.trim();
  const to = dateTo.trim();

  if (from && !isStrictIsoDate(from)) {
    return 'Start date must be a valid calendar date (YYYY-MM-DD).';
  }
  if (to && !isStrictIsoDate(to)) {
    return 'End date must be a valid calendar date (YYYY-MM-DD).';
  }
  if (from && to && from > to) {
    return 'Start date cannot be later than end date. Adjust the decision date range to filter records.';
  }
  return null;
}

/**
 * Evaluates multi-field search criteria, date range filtering, verification status,
 * PDF availability, and sorting across an archive of JudgmentRecord items.
 */
export function filterAndSortJudgments(
  judgments: JudgmentRecord[],
  filter: JudgmentSearchFilter
): JudgmentFilterEvaluation {
  const dateRangeError = validateDateRangeFilter(filter.dateFrom, filter.dateTo);
  if (dateRangeError) {
    return {
      items: [],
      totalCount: judgments.length,
      dateRangeError,
    };
  }

  const globalTokens = tokenizeSearchTerms(filter.query);
  const titleTokens = tokenizeSearchTerms(filter.titleQuery);
  const citationTokens = tokenizeSearchTerms(filter.citationQuery);
  const caseNumberTokens = tokenizeSearchTerms(filter.caseNumberQuery);
  const benchTokens = tokenizeSearchTerms(filter.benchQuery);
  const statuteTokens = tokenizeSearchTerms(filter.statuteQuery);
  const headnoteTokens = tokenizeSearchTerms(filter.headnoteQuery);

  const dateFrom = filter.dateFrom.trim();
  const dateTo = filter.dateTo.trim();
  const hasDateBounds = Boolean(dateFrom || dateTo);

  const results: FilteredJudgmentResult[] = [];

  for (const j of judgments) {
    // 1. Court desk tab filter (Phase 08)
    if (filter.courtTab !== 'all') {
      const courtLower = j.courtName.toLowerCase();
      const docClass = j.documentClass || 'judgment';
      if (filter.courtTab === 'sci' && !courtLower.includes('supreme court')) {
        continue;
      }
      if (
        filter.courtTab === 'phhc' &&
        !courtLower.includes('punjab and haryana') &&
        !courtLower.includes('p&h')
      ) {
        continue;
      }
      if (
        filter.courtTab === 'sangrur' &&
        !courtLower.includes('sangrur') &&
        !courtLower.includes('sunam')
      ) {
        continue;
      }
      if (
        filter.courtTab === 'statutes' &&
        docClass !== 'statutory_amendment' &&
        docClass !== 'commencement_notification' &&
        docClass !== 'circular' &&
        !courtLower.includes('india code') &&
        !courtLower.includes('egazette') &&
        !courtLower.includes('ministry of home')
      ) {
        continue;
      }
    }

    // 2. Document class filter (Phase 08)
    if (filter.docClassFilter !== 'all') {
      const effectiveClass = j.documentClass || 'judgment';
      if (effectiveClass !== filter.docClassFilter) {
        continue;
      }
    }

    // 3. Court dropdown filter
    if (
      filter.courtFilter !== 'All Courts' &&
      !j.courtName.toLowerCase().includes(filter.courtFilter.toLowerCase())
    ) {
      continue;
    }

    // 4. Quick statute dropdown filter
    if (filter.statuteFilter !== 'All' && !j.statutes.includes(filter.statuteFilter)) {
      continue;
    }

    // 5. Verification status filter
    if (filter.verificationFilter === 'verified' && j.isSample) {
      continue;
    }
    if (filter.verificationFilter === 'sample' && !j.isSample) {
      continue;
    }

    // 6. Attached PDF filter
    if (filter.hasPdfOnly && (!j.pdfUrl || !j.pdfUrl.trim())) {
      continue;
    }

    // 7. Decision date range filter
    if (hasDateBounds) {
      const normalizedDate = normalizeJudgmentDecisionDate(j.decisionDate);
      if (!normalizedDate) {
        continue;
      }
      if (dateFrom && normalizedDate < dateFrom) {
        continue;
      }
      if (dateTo && normalizedDate > dateTo) {
        continue;
      }
    }

    // 8. Dedicated multi-field checks
    const matchedFieldsSet = new Set<JudgmentMatchField>();
    let relevanceScore = j.isSample ? 0 : 15;

    if (titleTokens.length > 0) {
      if (!matchesAllTokens(j.caseTitle, titleTokens)) continue;
      matchedFieldsSet.add('Case Title');
      relevanceScore += 30;
    }

    if (citationTokens.length > 0) {
      if (!matchesAllTokens(j.citation, citationTokens)) continue;
      matchedFieldsSet.add('Citation');
      relevanceScore += 35;
    }

    const caseNumbersJoined = [
      ...(j.caseNumbers || []),
      j.orderSeries || '',
      j.citation,
    ].join(' ');
    if (caseNumberTokens.length > 0) {
      if (!matchesAllTokens(caseNumbersJoined, caseNumberTokens)) continue;
      matchedFieldsSet.add('Case Number');
      relevanceScore += 34;
    }

    if (benchTokens.length > 0) {
      if (!matchesAllTokens(j.bench, benchTokens)) continue;
      matchedFieldsSet.add('Bench / Coram');
      relevanceScore += 20;
    }

    const statutesJoined = j.statutes.join(' ');
    if (statuteTokens.length > 0) {
      if (!matchesAllTokens(statutesJoined, statuteTokens)) continue;
      matchedFieldsSet.add('Statutes');
      relevanceScore += 28;
    }

    if (headnoteTokens.length > 0) {
      const combinedHeadnote = [j.headnote, j.headnotePa, j.headnoteHi, j.fullSummary].join(' ');
      if (!matchesAllTokens(combinedHeadnote, headnoteTokens)) continue;
      if (headnoteTokens.some((t) => j.headnote.toLowerCase().includes(t))) {
        matchedFieldsSet.add('Headnote (EN)');
      }
      if (headnoteTokens.some((t) => j.headnotePa.toLowerCase().includes(t))) {
        matchedFieldsSet.add('Headnote (PA)');
      }
      if (headnoteTokens.some((t) => j.headnoteHi.toLowerCase().includes(t))) {
        matchedFieldsSet.add('Headnote (HI)');
      }
      if (headnoteTokens.some((t) => j.fullSummary.toLowerCase().includes(t))) {
        matchedFieldsSet.add('Full Summary');
      }
      relevanceScore += 22;
    }

    // 9. Global keyword search (every token must appear in at least one searchable field)
    if (globalTokens.length > 0) {
      const fieldPairs: Array<{ field: JudgmentMatchField; value: string; weight: number }> = [
        { field: 'Case Title', value: j.caseTitle.toLowerCase(), weight: 24 },
        { field: 'Citation', value: j.citation.toLowerCase(), weight: 28 },
        { field: 'Case Number', value: caseNumbersJoined.toLowerCase(), weight: 26 },
        { field: 'Court', value: j.courtName.toLowerCase(), weight: 14 },
        { field: 'Bench / Coram', value: j.bench.toLowerCase(), weight: 14 },
        { field: 'Statutes', value: statutesJoined.toLowerCase(), weight: 22 },
        { field: 'Headnote (EN)', value: j.headnote.toLowerCase(), weight: 16 },
        { field: 'Headnote (PA)', value: j.headnotePa.toLowerCase(), weight: 16 },
        { field: 'Headnote (HI)', value: j.headnoteHi.toLowerCase(), weight: 16 },
        { field: 'Full Summary', value: j.fullSummary.toLowerCase(), weight: 10 },
      ];

      let allGlobalTokensMatched = true;
      for (const token of globalTokens) {
        let tokenMatched = false;
        for (const pair of fieldPairs) {
          if (pair.value.includes(token)) {
            tokenMatched = true;
            matchedFieldsSet.add(pair.field);
            relevanceScore += pair.weight;
          }
        }
        if (!tokenMatched) {
          allGlobalTokensMatched = false;
          break;
        }
      }

      if (!allGlobalTokensMatched) {
        continue;
      }
    }

    results.push({
      judgment: j,
      matchedFields: Array.from(matchedFieldsSet),
      relevanceScore,
    });
  }

  // 10. Sort results deterministically
  results.sort((a, b) => {
    const dateA = normalizeJudgmentDecisionDate(a.judgment.decisionDate) ?? a.judgment.decisionDate;
    const dateB = normalizeJudgmentDecisionDate(b.judgment.decisionDate) ?? b.judgment.decisionDate;
    const pubA =
      normalizeJudgmentDecisionDate(
        a.judgment.academyPublicationDate || a.judgment.sourcePostingDate || a.judgment.decisionDate
      ) ?? dateA;
    const pubB =
      normalizeJudgmentDecisionDate(
        b.judgment.academyPublicationDate || b.judgment.sourcePostingDate || b.judgment.decisionDate
      ) ?? dateB;

    switch (filter.sortBy) {
      case 'publication-desc':
        return (
          Number(a.judgment.isSample) - Number(b.judgment.isSample) ||
          pubB.localeCompare(pubA) ||
          dateB.localeCompare(dateA) ||
          a.judgment.caseTitle.localeCompare(b.judgment.caseTitle)
        );
      case 'date-asc':
        return dateA.localeCompare(dateB) || a.judgment.caseTitle.localeCompare(b.judgment.caseTitle);
      case 'title-asc':
        return a.judgment.caseTitle.localeCompare(b.judgment.caseTitle);
      case 'relevance':
        return (
          b.relevanceScore - a.relevanceScore ||
          dateB.localeCompare(dateA) ||
          a.judgment.caseTitle.localeCompare(b.judgment.caseTitle)
        );
      case 'date-desc':
      default:
        return (
          Number(a.judgment.isSample) - Number(b.judgment.isSample) ||
          dateB.localeCompare(dateA) ||
          a.judgment.caseTitle.localeCompare(b.judgment.caseTitle)
        );
    }
  });

  return {
    items: results,
    totalCount: judgments.length,
    dateRangeError: null,
  };
}

/**
 * Returns a list of human-readable active filter descriptors for removable filter controls.
 */
export function getActiveFilterDescriptors(
  filter: JudgmentSearchFilter
): ActiveFilterDescriptor[] {
  const active: ActiveFilterDescriptor[] = [];

  if (filter.courtTab !== 'all') {
    active.push({ key: 'courtTab', label: 'Court Desk', value: filter.courtTab.toUpperCase() });
  }
  if (filter.query.trim()) {
    active.push({ key: 'query', label: 'Keyword', value: filter.query.trim() });
  }
  if (filter.titleQuery.trim()) {
    active.push({ key: 'titleQuery', label: 'Case Title', value: filter.titleQuery.trim() });
  }
  if (filter.citationQuery.trim()) {
    active.push({ key: 'citationQuery', label: 'Citation', value: filter.citationQuery.trim() });
  }
  if (filter.caseNumberQuery.trim()) {
    active.push({ key: 'caseNumberQuery', label: 'Case Number', value: filter.caseNumberQuery.trim() });
  }
  if (filter.benchQuery.trim()) {
    active.push({ key: 'benchQuery', label: 'Bench / Coram', value: filter.benchQuery.trim() });
  }
  if (filter.statuteQuery.trim()) {
    active.push({ key: 'statuteQuery', label: 'Section Query', value: filter.statuteQuery.trim() });
  }
  if (filter.headnoteQuery.trim()) {
    active.push({ key: 'headnoteQuery', label: 'Headnote / Ratio', value: filter.headnoteQuery.trim() });
  }
  if (filter.courtFilter !== 'All Courts') {
    active.push({ key: 'courtFilter', label: 'Court', value: filter.courtFilter });
  }
  if (filter.statuteFilter !== 'All') {
    active.push({ key: 'statuteFilter', label: 'Statute Tag', value: filter.statuteFilter });
  }
  if (filter.docClassFilter !== 'all') {
    active.push({ key: 'docClassFilter', label: 'Doc Class', value: filter.docClassFilter });
  }
  if (filter.verificationFilter !== 'all') {
    active.push({
      key: 'verificationFilter',
      label: 'Verification',
      value: filter.verificationFilter === 'verified' ? 'Owner Verified Only' : 'Sample Previews Only',
    });
  }
  if (filter.dateFrom.trim() || filter.dateTo.trim()) {
    const fromLabel = filter.dateFrom.trim() || 'Any';
    const toLabel = filter.dateTo.trim() || 'Present';
    active.push({
      key: 'dateRange',
      label: 'Decision Date',
      value: `${fromLabel} to ${toLabel}`,
    });
  }
  if (filter.hasPdfOnly) {
    active.push({ key: 'hasPdfOnly', label: 'PDF', value: 'Attached PDF Only' });
  }

  return active;
}

/**
 * Counts how many advanced-panel-specific filters (multi-field inputs, date bounds, PDF) are active.
 */
export function countAdvancedFilters(filter: JudgmentSearchFilter): number {
  let count = 0;
  if (filter.titleQuery.trim()) count += 1;
  if (filter.citationQuery.trim()) count += 1;
  if (filter.caseNumberQuery.trim()) count += 1;
  if (filter.benchQuery.trim()) count += 1;
  if (filter.statuteQuery.trim()) count += 1;
  if (filter.headnoteQuery.trim()) count += 1;
  if (filter.docClassFilter !== 'all') count += 1;
  if (filter.dateFrom.trim() || filter.dateTo.trim()) count += 1;
  if (filter.hasPdfOnly) count += 1;
  return count;
}

/**
 * Parses URL search parameters into a partial JudgmentSearchFilter for deep-linked archive queries.
 */
export function parseJudgmentFilterFromSearchParams(
  params: URLSearchParams
): Partial<JudgmentSearchFilter> {
  const next: Partial<JudgmentSearchFilter> = {};

  const str = (key: string) => (params.get(key) || '').trim();

  if (str('q')) next.query = str('q');
  if (str('title')) next.titleQuery = str('title');
  if (str('citation')) next.citationQuery = str('citation');
  if (str('case')) next.caseNumberQuery = str('case');
  if (str('bench')) next.benchQuery = str('bench');
  if (str('section')) next.statuteQuery = str('section');
  if (str('headnote')) next.headnoteQuery = str('headnote');
  if (str('court')) next.courtFilter = str('court');
  if (str('statute')) next.statuteFilter = str('statute');

  const tab = str('tab');
  if (tab === 'all' || tab === 'sci' || tab === 'phhc' || tab === 'sangrur' || tab === 'statutes') {
    next.courtTab = tab;
  }

  const docClass = str('class');
  if (
    docClass === 'judgment' ||
    docClass === 'daily_order' ||
    docClass === 'circular' ||
    docClass === 'statutory_amendment' ||
    docClass === 'commencement_notification'
  ) {
    next.docClassFilter = docClass;
  }

  const verification = str('verification');
  if (verification === 'verified' || verification === 'sample' || verification === 'all') {
    next.verificationFilter = verification;
  }

  const from = str('from');
  if (from && isStrictIsoDate(from)) {
    next.dateFrom = from;
  }

  const to = str('to');
  if (to && isStrictIsoDate(to)) {
    next.dateTo = to;
  }

  if (str('pdf') === '1' || str('pdf') === 'true') {
    next.hasPdfOnly = true;
  }

  const sort = str('sort');
  if (
    sort === 'date-desc' ||
    sort === 'publication-desc' ||
    sort === 'date-asc' ||
    sort === 'title-asc' ||
    sort === 'relevance'
  ) {
    next.sortBy = sort;
  }

  return next;
}

/**
 * Serializes non-default JudgmentSearchFilter values into URLSearchParams.
 */
export function serializeJudgmentFilterToSearchParams(
  filter: JudgmentSearchFilter
): URLSearchParams {
  const params = new URLSearchParams();
  if (filter.courtTab !== 'all') params.set('tab', filter.courtTab);
  if (filter.query.trim()) params.set('q', filter.query.trim());
  if (filter.titleQuery.trim()) params.set('title', filter.titleQuery.trim());
  if (filter.citationQuery.trim()) params.set('citation', filter.citationQuery.trim());
  if (filter.caseNumberQuery.trim()) params.set('case', filter.caseNumberQuery.trim());
  if (filter.benchQuery.trim()) params.set('bench', filter.benchQuery.trim());
  if (filter.statuteQuery.trim()) params.set('section', filter.statuteQuery.trim());
  if (filter.headnoteQuery.trim()) params.set('headnote', filter.headnoteQuery.trim());
  if (filter.courtFilter !== 'All Courts') params.set('court', filter.courtFilter);
  if (filter.statuteFilter !== 'All') params.set('statute', filter.statuteFilter);
  if (filter.docClassFilter !== 'all') params.set('class', filter.docClassFilter);
  if (filter.verificationFilter !== 'all') params.set('verification', filter.verificationFilter);
  if (filter.dateFrom.trim()) params.set('from', filter.dateFrom.trim());
  if (filter.dateTo.trim()) params.set('to', filter.dateTo.trim());
  if (filter.hasPdfOnly) params.set('pdf', '1');
  if (filter.sortBy !== 'date-desc') params.set('sort', filter.sortBy);
  return params;
}
