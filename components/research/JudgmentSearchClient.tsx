'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Search,
  Scale,
  ShieldAlert,
  Lock,
  BookOpen,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  RotateCcw,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Building2,
  Gavel,
} from 'lucide-react';
import { useAcademy } from '@/components/AcademyProvider';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { StatusIndicator } from '@/components/ui/StatusIndicator';
import {
  BENCH_FACET_LABELS,
  COURT_FACET_LABELS,
  TREATMENT_BADGE_LABELS,
  formatJudgmentLocalizedText,
  getLinkedJudgmentStatutoryMappings,
  getLocalizedJudgmentSearchStrings,
  searchJudgments,
  type BenchStrengthKey,
  type CourtFacetKey,
} from '@/lib/judgment-search';
import { PRECEDENT_TREATMENT_STATUSES, type PrecedentTreatmentStatus } from '@/lib/legal-verification';
import { STATUTORY_MAPPINGS } from '@/lib/statutory-comparison';
import type { LanguageMode } from '@/lib/legal-data';

const LANG_OPTIONS: Array<{ id: LanguageMode; label: string }> = [
  { id: 'en', label: 'EN' },
  { id: 'pa', label: 'ਪੰਜਾਬੀ' },
  { id: 'hi', label: 'हिन्दी' },
  { id: 'bilingual', label: 'EN+PA' },
];

const COURT_OPTIONS: Array<CourtFacetKey> = ['supreme_court', 'phhc', 'district_sessions'];
const BENCH_OPTIONS: Array<BenchStrengthKey> = [
  'single_bench',
  'division_bench',
  'full_constitution_bench',
  'unspecified',
];
const YEAR_OPTIONS = [2024, 2025];

function getTreatmentStyles(status: PrecedentTreatmentStatus): string {
  switch (status) {
    case 'positively_verified_with_evidence':
      return 'border-emerald-700/40 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200';
    case 'no_negative_treatment_found':
      return 'border-sky-700/40 bg-sky-50 text-sky-900 dark:bg-sky-950/40 dark:text-sky-200';
    case 'distinguished':
    case 'doubted':
      return 'border-amber-700/40 bg-amber-50 text-amber-900 dark:bg-amber-950/40 dark:text-amber-200';
    case 'overruled_in_part':
    case 'overruled':
      return 'border-rose-700/40 bg-rose-50 text-rose-900 dark:bg-rose-950/40 dark:text-rose-200';
    default:
      return 'border-[var(--border-ornamental)] bg-[var(--bg-elevated)] text-[var(--ink-primary)]';
  }
}

export function JudgmentSearchClient() {
  const { language, setLanguage } = useAcademy();
  const copy = useMemo(() => getLocalizedJudgmentSearchStrings(language), [language]);

  // Memory-only search/filter state — confidential client research notes are NEVER persisted to unencrypted localStorage
  const [query, setQuery] = useState('');
  const [court, setCourt] = useState<CourtFacetKey | 'all'>('all');
  const [bench, setBench] = useState<BenchStrengthKey | 'all'>('all');
  const [yearFrom, setYearFrom] = useState<string>('');
  const [yearTo, setYearTo] = useState<string>('');
  const [statute, setStatute] = useState<string>('all');
  const [treatment, setTreatment] = useState<PrecedentTreatmentStatus | 'all'>('all');
  const [expandedVerificationIds, setExpandedVerificationIds] = useState<Record<string, boolean>>({});

  const searchResult = useMemo(
    () =>
      searchJudgments({
        q: query,
        court,
        bench,
        yearFrom: yearFrom ? Number(yearFrom) : undefined,
        yearTo: yearTo ? Number(yearTo) : undefined,
        statute: statute === 'all' ? undefined : statute,
        treatment: treatment === 'all' ? undefined : treatment,
      }),
    [query, court, bench, yearFrom, yearTo, statute, treatment]
  );

  const toggleVerification = (id: string) => {
    setExpandedVerificationIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const resetFilters = () => {
    setQuery('');
    setCourt('all');
    setBench('all');
    setYearFrom('');
    setYearTo('');
    setStatute('all');
    setTreatment('all');
  };

  const totalCorpusCount =
    searchResult.facets.courts.supreme_court +
    searchResult.facets.courts.phhc +
    searchResult.facets.courts.district_sessions;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6 min-w-0">
      <Breadcrumbs
        parentHref="/"
        parentLabel="Home"
        items={[
          { label: 'Home', href: '/' },
          { label: 'Judgment & Citation Search' },
        ]}
      />

      <header className="bg-[var(--bg-surface)] border border-[var(--border-ornamental)] p-5 sm:p-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
          <div className="space-y-1.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider px-2.5 py-1 bg-[var(--bg-elevated)] border border-[var(--border-ornamental)] text-[var(--accent-burgundy)]">
                <Scale className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                Phase 42 · Legal Research
              </span>
              <StatusIndicator kind="unverified" label="4-Part Verification Gate" />
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[var(--ink-primary)] break-words">
              {copy.pageTitle}
            </h1>
            <p className="text-sm text-[var(--ink-muted)] break-words">{copy.subtitle}</p>
          </div>

          <div
            className="flex flex-wrap items-center gap-1.5 shrink-0"
            role="group"
            aria-label="Language switcher"
          >
            {LANG_OPTIONS.map((opt) => {
              const active = language === opt.id;
              const btnClass = active
                ? 'px-3 py-1.5 text-xs font-semibold border transition-colors min-h-[36px] bg-[var(--accent-burgundy)] text-white border-[var(--accent-burgundy)]'
                : 'px-3 py-1.5 text-xs font-semibold border transition-colors min-h-[36px] bg-[var(--bg-elevated)] text-[var(--ink-primary)] border-[var(--border-hairline)] hover:border-[var(--accent-burgundy)]';
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setLanguage(opt.id)}
                  aria-pressed={active}
                  className={btnClass}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 text-xs">
          <div className="flex items-start gap-2.5 p-3 bg-[var(--bg-elevated)] border border-[var(--border-hairline)] text-[var(--ink-primary)]">
            <ShieldAlert className="w-4 h-4 text-[var(--accent-burgundy)] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-0.5 min-w-0">
              <p className="font-semibold">{copy.disclaimerHeading}</p>
              <p className="text-[var(--ink-muted)] leading-relaxed break-words">{copy.disclaimerBody}</p>
            </div>
          </div>

          <div className="flex items-start gap-2.5 p-3 bg-[var(--bg-elevated)] border border-[var(--border-hairline)] text-[var(--ink-primary)]">
            <Lock className="w-4 h-4 text-[var(--accent-burgundy)] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-0.5 min-w-0">
              <p className="font-semibold">{copy.storageNoticeLabel}</p>
              <p className="text-[var(--ink-muted)] leading-relaxed break-words">
                {searchResult.storagePolicy.clientNoteGuardReason}
              </p>
            </div>
          </div>
        </div>
      </header>

      <section
        aria-label="Judgment search and facet filters"
        className="bg-[var(--bg-surface)] border border-[var(--border-hairline)] p-4 sm:p-5 space-y-4"
      >
        <div className="relative">
          <Search
            className="w-4 h-4 text-[var(--ink-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={copy.searchPlaceholder}
            aria-label="Search judgments and citations"
            className="w-full pl-10 pr-4 py-2.5 text-sm bg-[var(--bg-elevated)] text-[var(--ink-primary)] border border-[var(--border-hairline)] focus:outline-none focus:border-[var(--accent-burgundy)]"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          <label className="space-y-1 text-xs font-medium text-[var(--ink-primary)] block min-w-0">
            <span>{copy.courtLabel}</span>
            <select
              value={court}
              onChange={(e) => setCourt(e.target.value as CourtFacetKey | 'all')}
              className="w-full px-3 py-2 text-sm bg-[var(--bg-elevated)] text-[var(--ink-primary)] border border-[var(--border-hairline)]"
            >
              <option value="all">All Courts ({totalCorpusCount})</option>
              {COURT_OPTIONS.map((c) => (
                <option key={c} value={c}>
                  {formatJudgmentLocalizedText(COURT_FACET_LABELS[c], language)} ({searchResult.facets.courts[c] ?? 0})
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-1 text-xs font-medium text-[var(--ink-primary)] block min-w-0">
            <span>{copy.benchLabel}</span>
            <select
              value={bench}
              onChange={(e) => setBench(e.target.value as BenchStrengthKey | 'all')}
              className="w-full px-3 py-2 text-sm bg-[var(--bg-elevated)] text-[var(--ink-primary)] border border-[var(--border-hairline)]"
            >
              <option value="all">All Benches</option>
              {BENCH_OPTIONS.map((b) => (
                <option key={b} value={b}>
                  {formatJudgmentLocalizedText(BENCH_FACET_LABELS[b], language)} ({searchResult.facets.benches[b] ?? 0})
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-1 text-xs font-medium text-[var(--ink-primary)] block min-w-0">
            <span>{copy.treatmentLabel}</span>
            <select
              value={treatment}
              onChange={(e) => setTreatment(e.target.value as PrecedentTreatmentStatus | 'all')}
              className="w-full px-3 py-2 text-sm bg-[var(--bg-elevated)] text-[var(--ink-primary)] border border-[var(--border-hairline)]"
            >
              <option value="all">All Evidence-Gated Statuses</option>
              {PRECEDENT_TREATMENT_STATUSES.map((st) => (
                <option key={st} value={st}>
                  {formatJudgmentLocalizedText(TREATMENT_BADGE_LABELS[st], language)} ({searchResult.facets.treatments[st] ?? 0})
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-1 text-xs font-medium text-[var(--ink-primary)] block min-w-0">
            <span>{copy.statuteLabel}</span>
            <select
              value={statute}
              onChange={(e) => setStatute(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-[var(--bg-elevated)] text-[var(--ink-primary)] border border-[var(--border-hairline)]"
            >
              <option value="all">All Statutes &amp; Phase 41 Mappings</option>
              {STATUTORY_MAPPINGS.map((m) => {
                const legacyText = m.legacyProvisions.length > 0 ? m.legacyProvisions.map((p) => p.label).join(', ') : 'Newly Introduced';
                const newText = m.newProvisions.length > 0 ? m.newProvisions.map((p) => p.label).join(', ') : 'Repealed';
                return (
                  <option key={m.id} value={m.id}>
                    {legacyText} ↔ {newText} ({searchResult.facets.statuteMappings[m.id] ?? 0})
                  </option>
                );
              })}
            </select>
          </label>

          <label className="space-y-1 text-xs font-medium text-[var(--ink-primary)] block min-w-0">
            <span>{copy.yearFromLabel}</span>
            <select
              value={yearFrom}
              onChange={(e) => setYearFrom(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-[var(--bg-elevated)] text-[var(--ink-primary)] border border-[var(--border-hairline)]"
            >
              <option value="">Any Year</option>
              {YEAR_OPTIONS.map((y) => (
                <option key={y} value={String(y)}>
                  {y} ({searchResult.facets.years[String(y)] ?? 0})
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-1 text-xs font-medium text-[var(--ink-primary)] block min-w-0">
            <span>{copy.yearToLabel}</span>
            <select
              value={yearTo}
              onChange={(e) => setYearTo(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-[var(--bg-elevated)] text-[var(--ink-primary)] border border-[var(--border-hairline)]"
            >
              <option value="">Any Year</option>
              {YEAR_OPTIONS.map((y) => (
                <option key={y} value={String(y)}>
                  {y} ({searchResult.facets.years[String(y)] ?? 0})
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1 border-t border-[var(--border-hairline)]">
          <p className="text-xs font-medium text-[var(--ink-muted)]">
            {copy.resultsSummary}:{' '}
            <strong className="text-[var(--ink-primary)]">{searchResult.totalCount}</strong>
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-[var(--bg-elevated)] text-[var(--ink-primary)] border border-[var(--border-hairline)] hover:border-[var(--accent-burgundy)] transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            {copy.resetFiltersLabel}
          </button>
        </div>

        {!searchResult.ok && searchResult.error && (
          <div
            role="alert"
            className="p-3 text-xs font-medium border border-rose-700/40 bg-rose-50 text-rose-900 dark:bg-rose-950/40 dark:text-rose-200"
          >
            {searchResult.error}
          </div>
        )}
      </section>

      <section aria-label="Judgment search results" className="space-y-4">
        {searchResult.results.length === 0 ? (
          <div className="bg-[var(--bg-surface)] border border-[var(--border-hairline)] p-8 text-center space-y-2">
            <h2 className="font-display text-lg font-semibold text-[var(--ink-primary)]">
              {copy.noResultsTitle}
            </h2>
            <p className="text-sm text-[var(--ink-muted)]">{copy.noResultsBody}</p>
          </div>
        ) : (
          searchResult.results.map((record) => {
            const isExpanded = Boolean(expandedVerificationIds[record.id]);
            const linkedMappings = getLinkedJudgmentStatutoryMappings(record);
            const v = record.fourPartVerification;
            const treatmentClass =
              'inline-flex items-center px-2 py-0.5 text-[11px] font-semibold border ' +
              getTreatmentStyles(record.precedentTreatment);

            return (
              <article
                key={record.id}
                className="bg-[var(--bg-surface)] border border-[var(--border-hairline)] p-4 sm:p-5 space-y-3.5 min-w-0"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide border border-[var(--border-ornamental)] bg-[var(--bg-elevated)] text-[var(--ink-primary)]">
                    Stage: {record.editorialStage}
                  </span>
                  <span className={treatmentClass}>
                    {formatJudgmentLocalizedText(TREATMENT_BADGE_LABELS[record.precedentTreatment], language)}
                  </span>
                  {record.syntheticDemoRecord && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide border border-amber-700/50 bg-amber-100 text-amber-950 dark:bg-amber-950/60 dark:text-amber-200">
                      <AlertTriangle className="w-3 h-3 shrink-0" aria-hidden="true" />
                      SYNTHETIC DEMO — NOT A REAL JUDGMENT
                    </span>
                  )}
                  {record.redactedOrConfidential && (
                    <span className="inline-flex items-center px-2 py-0.5 text-[11px] font-semibold border border-rose-700/40 bg-rose-50 text-rose-900 dark:bg-rose-950/40 dark:text-rose-200">
                      Redacted / Statutory Confidentiality
                    </span>
                  )}
                </div>

                <div className="space-y-1 min-w-0">
                  <h2 className="font-display text-lg sm:text-xl font-bold text-[var(--ink-primary)] break-words">
                    {record.caseTitle}
                  </h2>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[var(--ink-muted)]">
                    <span className="inline-flex items-center gap-1">
                      <Building2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      {record.courtName}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Gavel className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      {record.benchLabel}
                    </span>
                    <span>Decision Date: {record.decisionDate}</span>
                    <span className="font-mono break-all">{record.citation}</span>
                  </div>
                </div>

                <p className="text-sm text-[var(--ink-primary)] leading-relaxed break-words">
                  {formatJudgmentLocalizedText(record.headnote, language)}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {record.statutes.map((s) => (
                    <span
                      key={s}
                      className="px-2 py-0.5 text-xs bg-[var(--bg-elevated)] border border-[var(--border-hairline)] text-[var(--ink-primary)]"
                    >
                      {s}
                    </span>
                  ))}
                </div>

                {linkedMappings.length > 0 && (
                  <div className="pt-2 border-t border-[var(--border-hairline)] space-y-1.5">
                    <p className="text-xs font-semibold text-[var(--ink-primary)] flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5 text-[var(--accent-burgundy)]" aria-hidden="true" />
                      {copy.statutoryCrossLinksLabel}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {linkedMappings.map((m) => {
                        const legacyText = m.legacyProvisions.length > 0 ? m.legacyProvisions.map((p) => p.label).join(', ') : 'Newly Introduced';
                        const newText = m.newProvisions.length > 0 ? m.newProvisions.map((p) => p.label).join(', ') : 'Repealed';
                        return (
                          <Link
                            key={m.id}
                            href="/law-comparison"
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium bg-[var(--bg-elevated)] border border-[var(--border-ornamental)] text-[var(--link-color)] hover:border-[var(--accent-burgundy)]"
                          >
                            <span>{legacyText} ↔ {newText}</span>
                            <span className="text-[10px] uppercase opacity-75">({m.correspondence})</span>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                )}

                {record.precedentRelationships.length > 0 && (
                  <div className="p-3 bg-[var(--bg-elevated)] border border-[var(--border-ornamental)] space-y-2 text-xs">
                    <p className="font-semibold text-[var(--ink-primary)]">
                      {copy.precedentEvidenceLabel} ({record.precedentRelationships.length})
                    </p>
                    {record.precedentRelationships.map((rel) => (
                      <div
                        key={rel.verificationRecordId}
                        className="p-2.5 bg-[var(--bg-surface)] border border-[var(--border-hairline)] space-y-1 break-words"
                      >
                        <div className="flex flex-wrap gap-x-3 gap-y-1 font-medium text-[var(--ink-primary)]">
                          <span>Type: {rel.relationshipType}</span>
                          <span>Citing: {rel.citingCaseId}</span>
                          <span>Target: {rel.targetCaseId}</span>
                        </div>
                        <p className="text-[var(--ink-muted)]">Excerpt: {rel.paragraphOrExcerptRef}</p>
                        <p className="text-[var(--ink-muted)]">
                          Source: {rel.sourceReference} · Verification ID: {rel.verificationRecordId} · Reviewer:{' '}
                          {rel.reviewerId} ({rel.reviewedAt})
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[var(--border-hairline)]">
                  <button
                    type="button"
                    onClick={() => toggleVerification(record.id)}
                    aria-expanded={isExpanded}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-[var(--bg-elevated)] text-[var(--ink-primary)] border border-[var(--border-hairline)] hover:border-[var(--accent-burgundy)]"
                  >
                    {isExpanded ? (
                      <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                    {copy.verificationBreakdownLabel}
                  </button>

                  <div className="flex flex-wrap items-center gap-3">
                    <Link
                      href={'/precedent-intelligence?caseId=' + encodeURIComponent(record.id)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-burgundy)] hover:underline"
                    >
                      Precedent Chain (Phase 43)
                    </Link>
                    <a
                      href={record.officialSourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-[var(--link-color)] hover:underline break-all"
                    >
                      Official Portal Reference
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                {isExpanded && (
                  <div className="p-3.5 bg-[var(--bg-elevated)] border border-[var(--border-hairline)] space-y-2 text-xs">
                    <p className="text-[var(--ink-muted)]">{record.treatmentScopeNote}</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {[
                        { label: '1. Document Verified', done: v.documentVerified },
                        { label: '2. Case Identity Verified', done: v.caseIdentityVerified },
                        { label: '3. Relevant Paragraphs Verified', done: v.relevantParagraphsVerified },
                        { label: '4. Subsequent Treatment Checked', done: v.subsequentTreatmentChecked },
                      ].map((pillar) => (
                        <div
                          key={pillar.label}
                          className="flex items-center gap-2 p-2 bg-[var(--bg-surface)] border border-[var(--border-hairline)]"
                        >
                          {pillar.done ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" aria-hidden="true" />
                          ) : (
                            <XCircle className="w-4 h-4 text-amber-700 shrink-0" aria-hidden="true" />
                          )}
                          <span className="text-[var(--ink-primary)] font-medium">
                            {pillar.label}: {pillar.done ? 'Complete' : 'Pending Sole-Owner Review'}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </article>
            );
          })
        )}
      </section>
    </div>
  );
}
