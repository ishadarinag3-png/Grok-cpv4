import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  BNS_CUTOFF_ISO_DATE,
  DEFAULT_JUDGMENT_FILTER,
  PRE_BNS_END_ISO_DATE,
  countAdvancedFilters,
  filterAndSortJudgments,
  formatDateToIso,
  getActiveFilterDescriptors,
  isStrictIsoDate,
  normalizeJudgmentDecisionDate,
  parseJudgmentFilterFromSearchParams,
  resolveDatePresetRange,
  serializeJudgmentFilterToSearchParams,
  tokenizeSearchTerms,
  validateDateRangeFilter,
  type JudgmentSearchFilter,
} from '../../lib/judgments-search';
import { SAMPLE_JUDGMENTS, type JudgmentRecord } from '../../lib/legal-data';

const FIXTURE_JUDGMENTS: JudgmentRecord[] = [
  ...SAMPLE_JUDGMENTS,
  {
    id: 'fixture-pre-bns-verified',
    slug: 'sample-pre-bns-crpc-438-punjab',
    caseTitle: '[Sample Fixture] Anticipatory Bail Guidelines Under Section 438 CrPC',
    citation: '[Sample Citation - Replace via Admin] PRE-BNS-01',
    courtName: 'Punjab and Haryana High Court, Chandigarh',
    bench: 'Division Bench (Sample Preview)',
    decisionDate: '15-05-2024',
    statutes: ['Section 438 CrPC', 'Article 21 Constitution'],
    headnote:
      'Pre-01 July 2024 transitional illustration on anticipatory bail conditions and custodial interrogation necessity.',
    headnotePa:
      '01 ਜੁਲਾਈ 2024 ਤੋਂ ਪਹਿਲਾਂ ਅਗਾਊਂ ਜ਼ਮਾਨਤ ਦੀਆਂ ਸ਼ਰਤਾਂ ਅਤੇ ਹਿਰਾਸਤੀ ਪੁੱਛਗਿੱਛ ਬਾਰੇ ਨਮੂਨਾ ਸਾਰ।',
    headnoteHi:
      '01 जुलाई 2024 से पूर्व अग्रिम जमानत की शर्तों और हिरासती पूछताछ का नमूना सारांश।',
    fullSummary:
      'Fixture judgment record verifying Indian DD-MM-YYYY date normalization, pre-BNS statutory era filtering, and PDF attachment filtering.',
    pdfUrl: 'https://highcourtchd.gov.in/sample-preview.pdf',
    officialSourceUrl: 'https://highcourtchd.gov.in/',
    status: 'published',
    isSample: false,
  },
];

function withFilter(overrides: Partial<JudgmentSearchFilter>): JudgmentSearchFilter {
  return { ...DEFAULT_JUDGMENT_FILTER, ...overrides };
}

describe('Daily Judgments Multi-Field Search & Date Range Filter Engine', () => {
  it('tokenizes multi-word queries and preserves quoted exact phrases', () => {
    assert.deepEqual(tokenizeSearchTerms(''), []);
    assert.deepEqual(tokenizeSearchTerms('   '), []);
    assert.deepEqual(tokenizeSearchTerms('"Section 531" BNSS   bail'), [
      'section 531',
      'bnss',
      'bail',
    ]);
    assert.deepEqual(tokenizeSearchTerms('"Grounds of Arrest" "Article 22(1)"'), [
      'grounds of arrest',
      'article 22(1)',
    ]);
  });

  it('strictly validates ISO calendar dates and normalizes Indian DD-MM-YYYY / DD/MM/YYYY formats', () => {
    assert.equal(isStrictIsoDate('2024-02-29'), true, '2024 is a leap year');
    assert.equal(isStrictIsoDate('2023-02-29'), false, '2023 is not a leap year');
    assert.equal(isStrictIsoDate('2024-04-31'), false, 'April has 30 days');
    assert.equal(isStrictIsoDate('15-05-2024'), false, 'Non-ISO format should fail strict ISO check');

    assert.equal(normalizeJudgmentDecisionDate('2024-07-15'), '2024-07-15');
    assert.equal(normalizeJudgmentDecisionDate('15-05-2024'), '2024-05-15');
    assert.equal(normalizeJudgmentDecisionDate('01/07/2024'), '2024-07-01');
    assert.equal(normalizeJudgmentDecisionDate('31-02-2024'), null);
    assert.equal(normalizeJudgmentDecisionDate(''), null);
  });

  it('resolves Indian criminal law statutory era and relative date presets accurately', () => {
    const ref = new Date(2025, 2, 15); // 2025-03-15 local
    assert.deepEqual(resolveDatePresetRange('pre-bns-cutoff', ref), {
      dateFrom: '',
      dateTo: PRE_BNS_END_ISO_DATE,
    });
    assert.deepEqual(resolveDatePresetRange('post-bns-cutoff', ref), {
      dateFrom: BNS_CUTOFF_ISO_DATE,
      dateTo: '',
    });
    assert.deepEqual(resolveDatePresetRange('current-year', ref), {
      dateFrom: '2025-01-01',
      dateTo: '2025-12-31',
    });
    const last30 = resolveDatePresetRange('last-30-days', ref);
    assert.equal(last30.dateFrom, '2025-02-13');
    assert.equal(last30.dateTo, '2025-03-15');
    assert.equal(formatDateToIso(new Date(Date.UTC(2024, 6, 1))), '2024-07-01');
  });

  it('filters by multi-field legal criteria (title, citation, bench, statute free-text, and EN/PA/HI headnotes)', () => {
    const titleMatch = filterAndSortJudgments(
      FIXTURE_JUDGMENTS,
      withFilter({ titleQuery: '"Grounds of Arrest" BNSS' })
    );
    assert.equal(titleMatch.dateRangeError, null);
    assert.equal(titleMatch.items.length, 1);
    assert.equal(titleMatch.items[0].judgment.id, 'sample-j-03');
    assert.ok(titleMatch.items[0].matchedFields.includes('Case Title'));

    const citationAndBench = filterAndSortJudgments(
      FIXTURE_JUDGMENTS,
      withFilter({ citationQuery: 'PRE-BNS-01', benchQuery: 'Division Bench' })
    );
    assert.equal(citationAndBench.items.length, 1);
    assert.equal(citationAndBench.items[0].judgment.id, 'fixture-pre-bns-verified');
    assert.ok(citationAndBench.items[0].matchedFields.includes('Citation'));
    assert.ok(citationAndBench.items[0].matchedFields.includes('Bench / Coram'));

    const statuteFreeText = filterAndSortJudgments(
      FIXTURE_JUDGMENTS,
      withFilter({ statuteQuery: '52A NDPS' })
    );
    assert.equal(statuteFreeText.items.length, 1);
    assert.equal(statuteFreeText.items[0].judgment.id, 'sample-j-02');
    assert.ok(statuteFreeText.items[0].matchedFields.includes('Statutes'));

    // Punjabi Gurmukhi headnote search
    const punjabiSearch = filterAndSortJudgments(
      FIXTURE_JUDGMENTS,
      withFilter({ headnoteQuery: 'ਅਗਾਊਂ ਜ਼ਮਾਨਤ' })
    );
    assert.equal(punjabiSearch.items.length, 1);
    assert.equal(punjabiSearch.items[0].judgment.id, 'fixture-pre-bns-verified');
    assert.ok(punjabiSearch.items[0].matchedFields.includes('Headnote (PA)'));

    // Hindi Devanagari headnote search
    const hindiSearch = filterAndSortJudgments(
      FIXTURE_JUDGMENTS,
      withFilter({ headnoteQuery: 'अग्रिम जमानत' })
    );
    assert.equal(hindiSearch.items.length, 1);
    assert.equal(hindiSearch.items[0].judgment.id, 'fixture-pre-bns-verified');
    assert.ok(hindiSearch.items[0].matchedFields.includes('Headnote (HI)'));
  });

  it('evaluates inclusive decision date bounds and statutory era presets across ISO and DD-MM-YYYY records', () => {
    const preBns = filterAndSortJudgments(
      FIXTURE_JUDGMENTS,
      withFilter({ dateTo: PRE_BNS_END_ISO_DATE })
    );
    assert.equal(preBns.items.length, 1);
    assert.equal(preBns.items[0].judgment.id, 'fixture-pre-bns-verified');

    const postBns = filterAndSortJudgments(
      FIXTURE_JUDGMENTS,
      withFilter({ dateFrom: BNS_CUTOFF_ISO_DATE })
    );
    assert.equal(postBns.items.length, 3);
    assert.ok(postBns.items.every((item) => item.judgment.id !== 'fixture-pre-bns-verified'));

    const exactBoundary = filterAndSortJudgments(
      FIXTURE_JUDGMENTS,
      withFilter({ dateFrom: '2024-07-15', dateTo: '2024-08-01' })
    );
    assert.deepEqual(
      exactBoundary.items.map((i) => i.judgment.id),
      ['sample-j-02', 'sample-j-01']
    );
  });

  it('rejects inverted or invalid calendar date ranges with a descriptive error', () => {
    assert.ok(validateDateRangeFilter('2024-09-01', '2024-07-01'));
    assert.ok(validateDateRangeFilter('2023-02-29', '2024-07-01'));
    assert.equal(validateDateRangeFilter('2024-07-01', '2024-09-01'), null);

    const invertedEval = filterAndSortJudgments(
      FIXTURE_JUDGMENTS,
      withFilter({ dateFrom: '2024-10-01', dateTo: '2024-07-01' })
    );
    assert.equal(invertedEval.items.length, 0);
    assert.equal(invertedEval.totalCount, FIXTURE_JUDGMENTS.length);
    assert.ok(invertedEval.dateRangeError?.includes('Start date cannot be later than end date'));
  });

  it('supports verification status, PDF-only filtering, and deterministic sort modes', () => {
    const verifiedOnly = filterAndSortJudgments(
      FIXTURE_JUDGMENTS,
      withFilter({ verificationFilter: 'verified' })
    );
    assert.equal(verifiedOnly.items.length, 1);
    assert.equal(verifiedOnly.items[0].judgment.id, 'fixture-pre-bns-verified');

    const pdfOnly = filterAndSortJudgments(
      FIXTURE_JUDGMENTS,
      withFilter({ hasPdfOnly: true })
    );
    assert.equal(pdfOnly.items.length, 1);
    assert.equal(pdfOnly.items[0].judgment.id, 'fixture-pre-bns-verified');

    const oldestFirst = filterAndSortJudgments(
      FIXTURE_JUDGMENTS,
      withFilter({ sortBy: 'date-asc' })
    );
    assert.equal(oldestFirst.items[0].judgment.id, 'fixture-pre-bns-verified');
    assert.equal(oldestFirst.items[oldestFirst.items.length - 1].judgment.id, 'sample-j-03');

    const titleAsc = filterAndSortJudgments(
      FIXTURE_JUDGMENTS,
      withFilter({ sortBy: 'title-asc' })
    );
    for (let i = 1; i < titleAsc.items.length; i += 1) {
      assert.ok(
        titleAsc.items[i - 1].judgment.caseTitle.localeCompare(
          titleAsc.items[i].judgment.caseTitle
        ) <= 0
      );
    }

    const relevanceSorted = filterAndSortJudgments(
      FIXTURE_JUDGMENTS,
      withFilter({ query: 'BNSS', sortBy: 'relevance' })
    );
    assert.ok(relevanceSorted.items.length >= 2);
    assert.ok(relevanceSorted.items[0].relevanceScore >= relevanceSorted.items[1].relevanceScore);
  });

  it('tracks active filter descriptors, advanced filter count, and URL query parameter round-trips', () => {
    const complexFilter = withFilter({
      query: 'arrest',
      titleQuery: 'BNSS',
      citationQuery: 'Sample',
      benchQuery: 'Supreme Court',
      statuteQuery: 'Article 22(1)',
      headnoteQuery: 'grounds',
      courtFilter: 'Supreme Court of India',
      statuteFilter: 'Section 47 BNSS',
      verificationFilter: 'sample',
      dateFrom: '2024-07-01',
      dateTo: '2024-12-31',
      hasPdfOnly: true,
      sortBy: 'relevance',
    });

    assert.equal(countAdvancedFilters(complexFilter), 7);
    const descriptors = getActiveFilterDescriptors(complexFilter);
    assert.equal(descriptors.length, 11);
    assert.ok(descriptors.some((d) => d.key === 'dateRange' && d.value === '2024-07-01 to 2024-12-31'));

    const params = serializeJudgmentFilterToSearchParams(complexFilter);
    const restored = { ...DEFAULT_JUDGMENT_FILTER, ...parseJudgmentFilterFromSearchParams(params) };
    assert.deepEqual(restored, complexFilter);

    // Invalid date parameters in URL are ignored gracefully
    const badParams = new URLSearchParams('from=2023-02-29&to=not-a-date&sort=invalid');
    const parsedBad = parseJudgmentFilterFromSearchParams(badParams);
    assert.equal(parsedBad.dateFrom, undefined);
    assert.equal(parsedBad.dateTo, undefined);
    assert.equal(parsedBad.sortBy, undefined);
  });
});
