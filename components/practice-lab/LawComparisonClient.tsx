'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeftRight,
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  Scale,
  ShieldAlert,
  ArrowRight,
} from 'lucide-react';
import {
  LAW_COMPARISON_ENTRIES,
  INDETERMINATE_REVIEW_MESSAGE,
  analyzeTransitionalApplicability,
  type ComparisonWorkbenchAxis,
  type ComparisonRelationshipType,
  type TransitionalApplicabilityInput,
} from '@/lib/practice-lab/evidence-and-comparison';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { StatusIndicator } from '@/components/ui/StatusIndicator';
import { useAcademy } from '@/components/AcademyProvider';
import {
  STATUTORY_CORRESPONDENCE_CATEGORIES,
  type StatutoryCorrespondenceCategory,
} from '@/lib/legal-verification';
import {
  CORRESPONDENCE_BADGE_LABELS,
  getLocalizedMappingText,
  searchStatutoryMappings,
  type LookupDirection,
  type StatuteAxis,
} from '@/lib/statutory-comparison';

const WORKBENCH_TABS: Array<{
  id: ComparisonWorkbenchAxis;
  label: string;
  subtitle: string;
}> = [
  { id: 'ipc-bns', label: 'IPC 1860 ↔ BNS 2023', subtitle: 'Substantive Penal Law' },
  { id: 'crpc-bnss', label: 'CrPC 1973 ↔ BNSS 2023', subtitle: 'Criminal Procedure & Savings' },
  { id: 'iea-bsa', label: 'IEA 1872 ↔ BSA 2023', subtitle: 'Evidence & Electronic Proof' },
];

const RELATIONSHIP_LABELS: Record<ComparisonRelationshipType, string> = {
  retained: 'Retained',
  amended: 'Amended',
  added: 'Added (New)',
  repealed: 'Repealed / Omitted',
  split: 'Split (One-to-Many)',
  combined: 'Combined (Many-to-One)',
  'no-equivalent': 'No Equivalent (Verified)',
  unmapped: 'Unmapped (Awaiting Review)',
};

export function LawComparisonClient() {
  const { language, setLanguage } = useAcademy();
  const [activeWorkbench, setActiveWorkbench] = useState<ComparisonWorkbenchAxis>('ipc-bns');
  const [engineQuery, setEngineQuery] = useState('');
  const [engineAxis, setEngineAxis] = useState<StatuteAxis | 'all'>('all');
  const [engineDirection, setEngineDirection] = useState<LookupDirection>('both');
  const [engineCorrespondence, setEngineCorrespondence] = useState<
    StatutoryCorrespondenceCategory | 'all'
  >('all');

  const engineResults = useMemo(
    () =>
      searchStatutoryMappings({
        query: engineQuery,
        axis: engineAxis,
        direction: engineDirection,
        correspondence: engineCorrespondence,
      }),
    [engineQuery, engineAxis, engineDirection, engineCorrespondence]
  );
  const [relationshipFilter, setRelationshipFilter] = useState<
    ComparisonRelationshipType | 'all'
  >('all');

  // Independent 3-axis transitional analyzer form state
  const [analyzerInput, setAnalyzerInput] = useState<TransitionalApplicabilityInput>({
    allegedConductDate: '2024-05-15',
    commencementOrFirDate: '2024-06-10',
    pendingBeforeCutoff: 'yes',
    proceduralStage: 'post-cutoff-appeal-revision',
    evidenceEventDate: '2024-08-20',
    selectedComparisonId: '',
    hasConflictingSource: false,
  });

  const filteredEntries = useMemo(() => {
    return LAW_COMPARISON_ENTRIES.filter((entry) => {
      if (entry.workbench !== activeWorkbench) return false;
      if (relationshipFilter !== 'all' && entry.relationshipType !== relationshipFilter) {
        return false;
      }
      return true;
    });
  }, [activeWorkbench, relationshipFilter]);

  const report = useMemo(
    () => analyzeTransitionalApplicability(analyzerInput),
    [analyzerInput]
  );

  const applyPreset = (preset: 'pre-cutoff' | 'post-cutoff' | 'mixed-appeal' | 'missing-dates') => {
    if (preset === 'pre-cutoff') {
      setAnalyzerInput({
        allegedConductDate: '2024-03-12',
        commencementOrFirDate: '2024-03-14',
        pendingBeforeCutoff: 'yes',
        proceduralStage: 'trial',
        evidenceEventDate: '2024-06-01',
        selectedComparisonId: '',
        hasConflictingSource: false,
      });
    } else if (preset === 'post-cutoff') {
      setAnalyzerInput({
        allegedConductDate: '2024-09-10',
        commencementOrFirDate: '2024-09-11',
        pendingBeforeCutoff: 'no',
        proceduralStage: 'investigation',
        evidenceEventDate: '2024-10-02',
        selectedComparisonId: '',
        hasConflictingSource: false,
      });
    } else if (preset === 'mixed-appeal') {
      setAnalyzerInput({
        allegedConductDate: '2024-05-15',
        commencementOrFirDate: '2024-06-10',
        pendingBeforeCutoff: 'yes',
        proceduralStage: 'post-cutoff-appeal-revision',
        evidenceEventDate: '2024-08-20',
        selectedComparisonId: '',
        hasConflictingSource: false,
      });
    } else {
      setAnalyzerInput({
        allegedConductDate: '2024-09-10',
        commencementOrFirDate: '',
        pendingBeforeCutoff: 'unknown',
        proceduralStage: 'unknown',
        evidenceEventDate: '',
        selectedComparisonId: 'cmp-ipc-bns-06',
        hasConflictingSource: false,
      });
    }
  };

  return (
    <div className="mx-auto max-w-[1200px] px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Punjab Practice Lab', href: '/practice-lab' },
          { label: 'Law Comparison & Transitional Applicability' },
        ]}
        parentHref="/practice-lab"
        parentLabel="Punjab Practice Lab"
        showRoadmapReturn
      />

      <header className="border-b border-[var(--border-hairline)] pb-6 space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <StatusIndicator kind="available" label="Private mechanics test · Phase 06 (P06.15)" />
          <StatusIndicator kind="pending" label={'01 July 2024 Transitional Savings · Verify P&H HC Rulings'} />
        </div>
        <h1 className="type-chapter-heading text-3xl sm:text-4xl">
          IPC/BNS, CrPC/BNSS &amp; IEA/BSA Comparison Workbench
        </h1>
        <p lang="pa" className="type-punjabi-term text-base">
          ਪੁਰਾਣੇ ਅਤੇ ਨਵੇਂ ਫੌਜਦਾਰੀ ਕਾਨੂੰਨਾਂ ਦੀ ਤੁਲਨਾ — ਵੱਖਰਾ ਸਾਰ-ਕਾਨੂੰਨ, ਪ੍ਰਕਿਰਿਆ ਅਤੇ ਸਬੂਤ ਵਿਸ਼ਲੇਸ਼ਣ
        </p>
        <p className="text-sm text-[var(--ink-secondary)] max-w-3xl leading-relaxed">
          Compare versioned statutory sources across three separate workbenches, distinguish verified <strong>No Equivalent</strong> mappings from <strong>Unmapped</strong> items awaiting review, and test independent substantive, procedural, and evidentiary applicability without relying on section matches alone.
        </p>
      </header>

      {/* Phase 41 — Bidirectional Statutory Comparison Engine (4-Way Correspondence & 1:Many / Many:1) */}
      <section
        aria-labelledby="phase41-engine-heading"
        className="border border-[var(--border-ornamental)] bg-[var(--bg-surface)] p-5 sm:p-6 space-y-5"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[var(--border-hairline)] pb-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <StatusIndicator kind="available" label="Phase 41 · Bidirectional Statutory Engine" />
              <StatusIndicator kind="pending" label="All entries Draft / Unverified until 4-part Sole-Owner verification" />
            </div>
            <h2
              id="phase41-engine-heading"
              className="font-display text-2xl font-semibold text-[var(--ink-primary)]"
            >
              Bidirectional Criminal Statute Lookup (BNS ↔ IPC · BNSS ↔ CrPC · BSA ↔ IEA)
            </h2>
            <p className="text-xs text-[var(--ink-secondary)] max-w-3xl">
              Search either legacy or new section numbers (e.g. <code>420</code>, <code>318</code>, <code>438</code>, <code>482</code>, <code>65B</code>, <code>63</code>). Supports one-to-many splits, many-to-one consolidations, substantive change explanations, official sources, and 4-way correspondence tags.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Comparison language mode">
            {(['en', 'pa', 'hi', 'bilingual'] as const).map((lang) => (
              <button
                key={lang}
                type="button"
                aria-pressed={language === lang}
                onClick={() => setLanguage(lang)}
                className={`px-2.5 py-1.5 text-xs font-medium border transition-colors ${
                  language === lang
                    ? 'bg-[var(--accent-burgundy)] text-white border-[var(--accent-burgundy)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {lang === 'en' ? 'English' : lang === 'pa' ? 'ਪੰਜਾਬੀ' : lang === 'hi' ? 'हिन्दी' : 'EN + ਪੰਜਾਬੀ'}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div>
            <label htmlFor="phase41-query" className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
              Section or Topic Search
            </label>
            <input
              id="phase41-query"
              type="search"
              value={engineQuery}
              onChange={(e) => setEngineQuery(e.target.value)}
              placeholder="e.g. 420 IPC, 318 BNS, 438, 63 BSA"
              className="w-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2 text-xs text-[var(--ink-primary)] min-h-[38px]"
            />
          </div>

          <div>
            <label htmlFor="phase41-axis" className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
              Statute Pair
            </label>
            <select
              id="phase41-axis"
              value={engineAxis}
              onChange={(e) => setEngineAxis(e.target.value as StatuteAxis | 'all')}
              className="w-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2 text-xs text-[var(--ink-primary)] min-h-[38px]"
            >
              <option value="all">All Pairs (IPC/BNS · CrPC/BNSS · IEA/BSA)</option>
              <option value="ipc-bns">IPC 1860 ↔ BNS 2023</option>
              <option value="crpc-bnss">CrPC 1973 ↔ BNSS 2023</option>
              <option value="iea-bsa">IEA 1872 ↔ BSA 2023</option>
            </select>
          </div>

          <div>
            <label htmlFor="phase41-direction" className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
              Lookup Direction
            </label>
            <select
              id="phase41-direction"
              value={engineDirection}
              onChange={(e) => setEngineDirection(e.target.value as LookupDirection)}
              className="w-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2 text-xs text-[var(--ink-primary)] min-h-[38px]"
            >
              <option value="both">Bidirectional (Old ↔ New)</option>
              <option value="legacy-to-new">Legacy → New (IPC/CrPC/IEA → BNS/BNSS/BSA)</option>
              <option value="new-to-legacy">New → Legacy (BNS/BNSS/BSA → IPC/CrPC/IEA)</option>
            </select>
          </div>

          <div>
            <label htmlFor="phase41-correspondence" className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
              4-Way Correspondence
            </label>
            <select
              id="phase41-correspondence"
              value={engineCorrespondence}
              onChange={(e) =>
                setEngineCorrespondence(e.target.value as StatutoryCorrespondenceCategory | 'all')
              }
              className="w-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2 text-xs text-[var(--ink-primary)] min-h-[38px]"
            >
              <option value="all">All 4 Categories</option>
              {STATUTORY_CORRESPONDENCE_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {CORRESPONDENCE_BADGE_LABELS[cat].en}
                </option>
              ))}
            </select>
          </div>
        </div>

        <p className="text-xs text-[var(--ink-muted)]" role="status">
          Showing {engineResults.length} statutory mapping{engineResults.length === 1 ? '' : 's'} · Commencement: 01 July 2024
        </p>

        <div className="space-y-4">
          {engineResults.map((item) => {
            const loc = getLocalizedMappingText(item, language);
            return (
              <article
                key={item.id}
                className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 sm:p-5 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2 py-0.5 text-[11px] font-mono-legal font-semibold uppercase bg-[var(--accent-navy)] text-white">
                      {loc.correspondenceLabel}
                    </span>
                    <span className="px-2 py-0.5 text-[11px] font-mono-legal border border-[var(--border-hairline)] text-[var(--ink-secondary)]">
                      {item.cardinality}
                    </span>
                  </div>
                  <StatusIndicator
                    kind={item.verificationStatus === 'verified' ? 'verified' : 'pending'}
                    label={item.verificationStatus === 'verified' ? 'Verified (4-Part)' : loc.unverifiedBadge}
                  />
                </div>

                <div>
                  <h3 className="font-display text-lg font-semibold text-[var(--ink-primary)]">
                    {loc.title}
                  </h3>
                  {loc.secondaryTitle && (
                    <p lang="pa" className="type-punjabi-term text-sm text-[var(--accent-burgundy)] mt-0.5">
                      {loc.secondaryTitle}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
                    <p className="font-semibold uppercase tracking-wider text-[10px] text-[var(--ink-muted)] mb-1">
                      Legacy Provision(s) — Pre-01.07.2024
                    </p>
                    {item.legacyProvisions.length === 0 ? (
                      <p className="italic text-[var(--ink-muted)]">None (Newly introduced provision)</p>
                    ) : (
                      <ul className="space-y-0.5 font-mono-legal text-[var(--ink-primary)]">
                        {item.legacyProvisions.map((p) => (
                          <li key={`${p.statute}-${p.section}`}>{p.label}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                  <div className="p-3 border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
                    <p className="font-semibold uppercase tracking-wider text-[10px] text-[var(--ink-muted)] mb-1">
                      New Provision(s) — w.e.f. {item.commencementDate}
                    </p>
                    {item.newProvisions.length === 0 ? (
                      <p className="italic text-[var(--ink-muted)]">None (Repealed / omitted)</p>
                    ) : (
                      <ul className="space-y-0.5 font-mono-legal text-[var(--link-color)] font-semibold">
                        {item.newProvisions.map((p) => (
                          <li key={`${p.statute}-${p.section}`}>{p.label}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>

                <div className="text-xs text-[var(--ink-secondary)] space-y-1.5 leading-relaxed">
                  <p>
                    <strong className="text-[var(--ink-primary)]">Substantive Change:</strong> {loc.substantiveChange}
                  </p>
                  {loc.secondarySubstantiveChange && (
                    <p lang="pa" className="type-punjabi-term text-xs">
                      {loc.secondarySubstantiveChange}
                    </p>
                  )}
                  <p>
                    <strong className="text-[var(--ink-primary)]">Commencement &amp; Transitional Savings:</strong>{' '}
                    {loc.transitionalProvision}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-[var(--border-hairline)] text-[11px]">
                  <span className="font-semibold text-[var(--ink-muted)]">Official Sources:</span>
                  {item.sourceReferences.map((src) => (
                    <a
                      key={src.citation}
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[var(--link-color)] hover:underline"
                    >
                      <span>{src.citation}</span>
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Part 1: Three Separate Comparison Workbenches */}
      <section aria-labelledby="comparison-tables-heading" className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <h2 id="comparison-tables-heading" className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
              1. Three Separate Statutory Comparison Tables
            </h2>
            <p className="text-xs text-[var(--ink-secondary)] mt-0.5">
              One-to-many splits, consolidations, additions, repeals, verified no-equivalent findings, and unmapped items.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <label htmlFor="rel-filter" className="text-[var(--ink-muted)] font-medium">
              Relationship:
            </label>
            <select
              id="rel-filter"
              value={relationshipFilter}
              onChange={(e) =>
                setRelationshipFilter(e.target.value as ComparisonRelationshipType | 'all')
              }
              className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-2 text-xs text-[var(--ink-primary)] min-h-[38px]"
            >
              <option value="all">All Relationship Types</option>
              {(Object.keys(RELATIONSHIP_LABELS) as ComparisonRelationshipType[]).map((key) => (
                <option key={key} value={key}>
                  {RELATIONSHIP_LABELS[key]}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Workbench Tabs */}
        <div
          role="tablist"
          aria-label="Statutory comparison workbenches"
          className="grid grid-cols-1 sm:grid-cols-3 border border-[var(--border-hairline)] bg-[var(--bg-surface)]"
        >
          {WORKBENCH_TABS.map((tab) => {
            const active = activeWorkbench === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => {
                  setActiveWorkbench(tab.id);
                  setRelationshipFilter('all');
                }}
                className={`p-4 text-left border-b sm:border-b-0 sm:border-r last:border-0 border-[var(--border-hairline)] transition-colors ${
                  active
                    ? 'bg-[var(--accent-burgundy)] text-white'
                    : 'text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)]/50'
                }`}
              >
                <p className="font-display text-base font-semibold flex items-center gap-2">
                  <ArrowLeftRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{tab.label}</span>
                </p>
                <p
                  className={`text-xs mt-0.5 ${
                    active ? 'text-white/85' : 'text-[var(--ink-muted)]'
                  }`}
                >
                  {tab.subtitle}
                </p>
              </button>
            );
          })}
        </div>

        {/* Comparison Cards (Mobile-first, zero horizontal overflow) */}
        {filteredEntries.length === 0 ? (
          <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 text-center text-xs text-[var(--ink-secondary)]">
            No comparison entries match the selected relationship filter in this workbench. Reset the filter to view all entries.
          </div>
        ) : (
          <div className="space-y-3">
            {filteredEntries.map((entry) => (
              <article
                key={entry.id}
                className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-3"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="font-display text-lg font-semibold text-[var(--ink-primary)]">
                      {entry.topic}
                    </h3>
                    <p lang="pa" className="font-gurmukhi text-xs text-[var(--link-color)]">
                      {entry.topicPa}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-1 text-[11px] font-mono-legal border border-[var(--border-ornamental)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
                      {RELATIONSHIP_LABELS[entry.relationshipType]}
                    </span>
                    <StatusIndicator
                      kind={entry.reviewState === 'reviewed-fixture' ? 'available' : 'pending'}
                      label={
                        entry.reviewState === 'reviewed-fixture'
                          ? 'Reviewed fixture'
                          : entry.reviewState === 'conflicting-source-flagged'
                            ? 'Conflicting sources flagged'
                            : 'Awaiting legal review'
                      }
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                  <div className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3 space-y-1">
                    <p className="text-[11px] uppercase tracking-wider font-semibold text-[var(--ink-muted)]">
                      Prior Code ({entry.oldCodeVersion})
                    </p>
                    <p className="font-mono-legal text-sm text-[var(--ink-primary)]">
                      {entry.oldProvision || 'None (No prior equivalent provision)'}
                    </p>
                  </div>
                  <div className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3 space-y-1">
                    <p className="text-[11px] uppercase tracking-wider font-semibold text-[var(--ink-muted)]">
                      New Code ({entry.newCodeVersion})
                    </p>
                    <p className="font-mono-legal text-sm text-[var(--ink-primary)]">
                      {entry.newProvision ||
                        (entry.relationshipType === 'unmapped'
                          ? 'Unmapped — Awaiting Legal Review'
                          : 'No Direct Equivalent in New Code')}
                    </p>
                  </div>
                </div>

                <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                  {entry.explanation}
                </p>

                <div className="pt-2 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-3 text-[11px] text-[var(--ink-muted)]">
                  <span>
                    Effective date: <strong className="text-[var(--ink-primary)]">{entry.effectiveDate}</strong> ·{' '}
                    {entry.applicableScope}
                  </span>
                  <a
                    href={entry.officialSourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[var(--link-color)] hover:underline font-medium"
                  >
                    <span>{entry.officialSourcePinpoint}</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Part 2: Independent 3-Axis Transitional Applicability Analyzer */}
      <section
        aria-labelledby="transitional-analyzer-heading"
        className="border border-[var(--border-ornamental)] bg-[var(--bg-surface)] p-5 sm:p-6 space-y-6"
      >
        <div className="border-b border-[var(--border-hairline)] pb-4 space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--link-color)] flex items-center gap-1.5">
            <Scale className="w-4 h-4" aria-hidden="true" />
            <span>Independent 3-Axis Transitional Applicability Analysis (Cutoff: 01 July 2024)</span>
          </p>
          <h2 id="transitional-analyzer-heading" className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
            2. Substantive, Procedural &amp; Evidence Transition Evaluator
          </h2>
          <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
            A section match never decides applicability on its own. Each axis is evaluated independently; uncertain, missing, unmapped, or conflicting inputs return{' '}
            <strong>&ldquo;{INDETERMINATE_REVIEW_MESSAGE}&rdquo;</strong> with exact missing inputs while preserving supported results on unaffected axes.
          </p>

          <div className="flex flex-wrap gap-2 pt-2">
            <span className="text-[11px] font-semibold text-[var(--ink-muted)] self-center">
              Load sample scenario:
            </span>
            <button
              type="button"
              onClick={() => applyPreset('pre-cutoff')}
              className="px-2.5 py-1.5 text-xs border border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--accent-burgundy)]"
            >
              Pre-01 Jul 2024 Saved Trial
            </button>
            <button
              type="button"
              onClick={() => applyPreset('post-cutoff')}
              className="px-2.5 py-1.5 text-xs border border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--accent-burgundy)]"
            >
              Post-01 Jul 2024 New FIR
            </button>
            <button
              type="button"
              onClick={() => applyPreset('mixed-appeal')}
              className="px-2.5 py-1.5 text-xs border border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--accent-burgundy)]"
            >
              Pre-Cutoff FIR + Post-Cutoff Appeal (Mixed)
            </button>
            <button
              type="button"
              onClick={() => applyPreset('missing-dates')}
              className="px-2.5 py-1.5 text-xs border border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--accent-burgundy)]"
            >
              Missing Dates + Unmapped Entry
            </button>
          </div>
        </div>

        {/* Inputs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
          <div className="space-y-1">
            <label htmlFor="conduct-date" className="block font-semibold text-[var(--ink-primary)]">
              Date of Alleged Conduct (Substantive)
            </label>
            <input
              id="conduct-date"
              type="date"
              value={analyzerInput.allegedConductDate}
              onChange={(e) =>
                setAnalyzerInput((prev) => ({ ...prev, allegedConductDate: e.target.value }))
              }
              className="w-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2 text-xs text-[var(--ink-primary)] min-h-[40px]"
            />
          </div>

          <div className="space-y-1">
            <label htmlFor="fir-date" className="block font-semibold text-[var(--ink-primary)]">
              FIR / Complaint Commencement Date
            </label>
            <input
              id="fir-date"
              type="date"
              value={analyzerInput.commencementOrFirDate}
              onChange={(e) =>
                setAnalyzerInput((prev) => ({ ...prev, commencementOrFirDate: e.target.value }))
              }
              className="w-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2 text-xs text-[var(--ink-primary)] min-h-[40px]"
            />
          </div>

          <div className="space-y-1">
            <label htmlFor="evidence-date" className="block font-semibold text-[var(--ink-primary)]">
              Evidence / Trial Recording Date
            </label>
            <input
              id="evidence-date"
              type="date"
              value={analyzerInput.evidenceEventDate}
              onChange={(e) =>
                setAnalyzerInput((prev) => ({ ...prev, evidenceEventDate: e.target.value }))
              }
              className="w-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2 text-xs text-[var(--ink-primary)] min-h-[40px]"
            />
          </div>

          <div className="space-y-1">
            <label htmlFor="pending-cutoff" className="block font-semibold text-[var(--ink-primary)]">
              Pending Immediately Before 01 Jul 2024?
            </label>
            <select
              id="pending-cutoff"
              value={analyzerInput.pendingBeforeCutoff}
              onChange={(e) =>
                setAnalyzerInput((prev) => ({
                  ...prev,
                  pendingBeforeCutoff: e.target.value as 'yes' | 'no' | 'unknown',
                }))
              }
              className="w-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2 text-xs text-[var(--ink-primary)] min-h-[40px]"
            >
              <option value="yes">Yes — Pending prior to 01 July 2024</option>
              <option value="no">No — Commenced on or after 01 July 2024</option>
              <option value="unknown">Unknown / Unverified</option>
            </select>
          </div>

          <div className="space-y-1">
            <label htmlFor="proc-stage" className="block font-semibold text-[var(--ink-primary)]">
              Procedural Stage
            </label>
            <select
              id="proc-stage"
              value={analyzerInput.proceduralStage}
              onChange={(e) =>
                setAnalyzerInput((prev) => ({
                  ...prev,
                  proceduralStage: e.target.value as TransitionalApplicabilityInput['proceduralStage'],
                }))
              }
              className="w-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2 text-xs text-[var(--ink-primary)] min-h-[40px]"
            >
              <option value="investigation">Investigation / Remand</option>
              <option value="trial">Trial / Inquiry</option>
              <option value="post-cutoff-appeal-revision">Post-Cutoff Appeal / Revision (Divergent HC Law)</option>
              <option value="unknown">Unknown Stage</option>
            </select>
          </div>

          <div className="space-y-1">
            <label htmlFor="linked-entry" className="block font-semibold text-[var(--ink-primary)]">
              Optional Linked Comparison Entry
            </label>
            <select
              id="linked-entry"
              value={analyzerInput.selectedComparisonId || ''}
              onChange={(e) =>
                setAnalyzerInput((prev) => ({
                  ...prev,
                  selectedComparisonId: e.target.value || undefined,
                }))
              }
              className="w-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2 text-xs text-[var(--ink-primary)] min-h-[40px]"
            >
              <option value="">None (Evaluate Dates &amp; Savings Only)</option>
              {LAW_COMPARISON_ENTRIES.map((e) => (
                <option key={e.id} value={e.id}>
                  [{e.workbench.toUpperCase()}] {e.topic}
                </option>
              ))}
            </select>
          </div>
        </div>

        <label className="inline-flex items-center gap-2 text-xs text-[var(--ink-primary)] cursor-pointer">
          <input
            type="checkbox"
            checked={Boolean(analyzerInput.hasConflictingSource)}
            onChange={(e) =>
              setAnalyzerInput((prev) => ({ ...prev, hasConflictingSource: e.target.checked }))
            }
          />
          <span>Simulate conflicting High Court / statutory source authority across axes</span>
        </label>

        {/* Three Independent Axis Output Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {(
            [
              { title: 'Substantive Law Axis (IPC / BNS)', result: report.substantive },
              { title: 'Procedural Axis (CrPC / BNSS)', result: report.procedural },
              { title: 'Evidence Axis (IEA / BSA)', result: report.evidence },
            ] as const
          ).map(({ title, result }) => {
            const isIndeterminate = result.status === 'indeterminate';
            return (
              <div
                key={result.axis}
                className={`border p-4 space-y-2.5 ${
                  isIndeterminate
                    ? 'border-[var(--accent-burgundy)] bg-[var(--bg-canvas)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)]'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                    {title}
                  </p>
                  {isIndeterminate ? (
                    <AlertTriangle
                      className="w-4 h-4 text-[var(--link-color)] shrink-0"
                      aria-hidden="true"
                    />
                  ) : (
                    <CheckCircle2
                      className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0"
                      aria-hidden="true"
                    />
                  )}
                </div>

                <p
                  className={`font-display text-base font-semibold leading-snug ${
                    isIndeterminate ? 'text-[var(--link-color)]' : 'text-[var(--ink-primary)]'
                  }`}
                >
                  {result.applicableRegimeLabel}
                </p>

                <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                  {result.explanation}
                </p>

                {result.missingInputs.length > 0 && (
                  <div className="pt-2 border-t border-[var(--border-hairline)] space-y-1">
                    <p className="text-[11px] font-semibold text-[var(--ink-primary)]">
                      Missing / Required Review Inputs:
                    </p>
                    <ul className="list-disc pl-4 space-y-0.5 text-[11px] text-[var(--ink-secondary)]">
                      {result.missingInputs.map((mi) => (
                        <li key={mi}>{mi}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="border-t border-[var(--border-hairline)] pt-3 flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--ink-muted)]">
          <span className="flex items-center gap-1.5">
            <ShieldAlert className="w-4 h-4 text-[var(--link-color)] shrink-0" aria-hidden="true" />
            <span>{report.disclaimer}</span>
          </span>
          <Link
            href="/special-statutes"
            className="inline-flex items-center gap-1 text-[var(--link-color)] font-semibold hover:underline shrink-0"
          >
            <span>Open 18 Special-Statute Workspaces</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
