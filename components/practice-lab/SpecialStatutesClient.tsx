'use client';
import Markdown from 'react-markdown';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Search,
  ExternalLink,
  ArrowRight,
  ShieldAlert,
  RefreshCw,
  AlertTriangle,
  CheckCircle2,
  Clock,
} from 'lucide-react';
import {
  SPECIAL_STATUTE_WORKSPACES,
  SPECIAL_STATUTE_REVIEW_FIELD_LABELS,
  invalidateSubjectApprovalsOnSourceChange,
  summarizeSpecialStatuteReviewCounts,
  type SpecialStatuteReviewFieldKey,
  type SpecialStatuteWorkspace,
} from '@/lib/practice-lab/special-statutes';
import {
  getSpecialStatuteLesson,
  SPECIAL_STATUTE_LESSON_STATUS_PA,
} from '@/lib/practice-lab/special-statute-lessons';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { StatusIndicator } from '@/components/ui/StatusIndicator';

const CATEGORY_LABELS: Record<SpecialStatuteWorkspace['categoryGroup'] | 'all', string> = {
  all: 'All 18 Subjects',
  'narcotics-corruption-economic': 'Narcotics, Corruption, PMLA & UAPA',
  'vulnerable-persons-rights': 'POCSO, SC/ST, Juvenile & Domestic Violence',
  'arms-commercial-cyber-traffic': 'Arms, NI Act, IT & Motor Vehicles',
  'regulatory-excise': 'Electricity, Essential Commodities, Drugs & Punjab Excise',
  'prison-and-custody': 'Prison Law & Temporary Release (Separate)',
};

const FIELD_ORDER: SpecialStatuteReviewFieldKey[] = [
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

export function SpecialStatutesClient() {
  const [workspaces, setWorkspaces] = useState<SpecialStatuteWorkspace[]>(
    SPECIAL_STATUTE_WORKSPACES
  );
  const [categoryFilter, setCategoryFilter] = useState<
    SpecialStatuteWorkspace['categoryGroup'] | 'all'
  >('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSlug, setSelectedSlug] = useState<string>(SPECIAL_STATUTE_WORKSPACES[0].slug);

  const filteredWorkspaces = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return workspaces.filter((ws) => {
      if (categoryFilter !== 'all' && ws.categoryGroup !== categoryFilter) return false;
      if (!q) return true;
      return (
        ws.shortName.toLowerCase().includes(q) ||
        ws.formalActTitle.toLowerCase().includes(q) ||
        ws.titlePa.includes(searchQuery) ||
        ws.slug.includes(q)
      );
    });
  }, [workspaces, categoryFilter, searchQuery]);

  const selectedWorkspace = useMemo(
    () =>
      workspaces.find((ws) => ws.slug === selectedSlug) ||
      filteredWorkspaces[0] ||
      workspaces[0],
    [workspaces, selectedSlug, filteredWorkspaces]
  );

  const selectedLesson = useMemo(
    () => getSpecialStatuteLesson(selectedWorkspace.slug),
    [selectedWorkspace.slug]
  );

  const handleSimulateSourceBump = () => {
    const nextRev = `${selectedWorkspace.linkedSourceRevision}-amendment-test`;
    setWorkspaces((prev) =>
      prev.map((ws) =>
        ws.slug === selectedWorkspace.slug
          ? invalidateSubjectApprovalsOnSourceChange(ws, nextRev)
          : ws
      )
    );
  };

  const handleResetSourceDemo = () => {
    setWorkspaces(SPECIAL_STATUTE_WORKSPACES);
  };

  return (
    <div className="mx-auto max-w-[1240px] px-4 sm:px-6 py-8 sm:py-10 space-y-6">
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Punjab Practice Lab', href: '/practice-lab' },
          { label: 'Special Criminal Statutes (18 Subjects)' },
        ]}
        parentHref="/practice-lab"
        parentLabel="Punjab Practice Lab"
        showRoadmapReturn
      />

      <header className="border-b border-[var(--border-hairline)] pb-6 space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <StatusIndicator kind="available" label="18 Distinct Subject Workspaces · Phase 06 (P06.16–P06.17)" />
          <StatusIndicator kind="pending" label="Commissioning Queue · Unassigned (Not Contacted)" />
        </div>
        <h1 className="type-chapter-heading text-3xl sm:text-4xl">
          Special Criminal Statutes &amp; Commissioning Workspaces
        </h1>
        <p lang="pa" className="type-punjabi-term text-base">
          ਵਿਸ਼ੇਸ਼ ਫੌਜਦਾਰੀ ਕਾਨੂੰਨ — 18 ਵੱਖਰੇ ਵਿਸ਼ੇ ਅਤੇ ਸੁਤੰਤਰ ਕਾਨੂੰਨੀ ਸਮੀਖਿਆ ਕਾਰਜ
        </p>
        <p className="text-sm text-[var(--ink-secondary)] max-w-3xl leading-relaxed">
          Covers all 18 special-statute subjects (explicitly tracking <strong>#17 Prison Law &amp; Jail Manual</strong> and <strong>#18 Temporary Release / Parole &amp; Furlough</strong> separately). Every subject tracks 10 independent verification fields—a checked formal title never auto-approves forum, bail, procedure, or evidence, and ordinary BNSS rules are never copied as substitutes.
        </p>
      </header>

      {/* Filters */}
      <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search
            className="w-4 h-4 text-[var(--ink-muted)] absolute left-3 top-1/2 -translate-y-1/2"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Filter special criminal statutes"
            placeholder="Filter by statute name (NDPS, POCSO, PMLA, Parole, Excise...)"
            className="w-full pl-9 pr-3 py-2 text-xs border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] min-h-[40px]"
          />
        </div>

        <div className="flex items-center gap-2 text-xs">
          <label htmlFor="statute-cat" className="text-[var(--ink-muted)] font-medium">
            Group:
          </label>
          <select
            id="statute-cat"
            value={categoryFilter}
            onChange={(e) =>
              setCategoryFilter(
                e.target.value as SpecialStatuteWorkspace['categoryGroup'] | 'all'
              )
            }
            className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2 text-xs text-[var(--ink-primary)] min-h-[40px]"
          >
            {(
              Object.keys(CATEGORY_LABELS) as Array<
                SpecialStatuteWorkspace['categoryGroup'] | 'all'
              >
            ).map((key) => (
              <option key={key} value={key}>
                {CATEGORY_LABELS[key]}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: 18 Subject Roster */}
        <aside className="lg:col-span-4 space-y-2 max-h-[760px] overflow-y-auto pr-1" aria-label="18 Special Criminal Statute Subjects">
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)] px-1">
            Showing {filteredWorkspaces.length} of {workspaces.length} Subjects
          </p>
          {filteredWorkspaces.map((ws) => {
            const active = ws.slug === selectedWorkspace.slug;
            const counts = summarizeSpecialStatuteReviewCounts(ws);
            return (
              <button
                key={ws.slug}
                type="button"
                onClick={() => setSelectedSlug(ws.slug)}
                aria-current={active ? 'true' : undefined}
                className={`w-full text-left border p-3.5 space-y-1 transition-colors ${
                  active
                    ? 'border-[var(--accent-burgundy)] bg-[var(--bg-surface)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--border-ornamental)]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-[11px] font-mono-legal">
                  <span className="text-[var(--link-color)]">
                    #{String(ws.subjectNumber).padStart(2, '0')} · {ws.territorialScope === 'Punjab State Act / Rules' ? 'Punjab State' : 'Central Act'}
                  </span>
                  {counts.invalidated > 0 ? (
                    <span className="text-[var(--link-color)] font-semibold">
                      {counts.invalidated}/{counts.total} re-review
                    </span>
                  ) : counts.pending > 0 ? (
                    <span className="text-[var(--ink-muted)]">
                      {counts.pending}/{counts.total} pending
                    </span>
                  ) : (
                    <span className="text-emerald-700 dark:text-emerald-400 font-medium">
                      {counts.verified}/{counts.total} checked
                    </span>
                  )}
                </div>
                <p className="font-display text-base font-semibold text-[var(--ink-primary)]">
                  {ws.shortName}
                </p>
                <p lang="pa" className="font-gurmukhi text-xs text-[var(--ink-secondary)]">
                  {ws.titlePa}
                </p>
              </button>
            );
          })}
        </aside>

        {/* Right: Active Statute Commissioning Panel */}
        <section className="lg:col-span-8 space-y-5" aria-label="Selected special statute commissioning checklist">
          <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
              <div className="space-y-1">
                <p className="font-mono-legal text-xs text-[var(--link-color)]">
                  Subject #{String(selectedWorkspace.subjectNumber).padStart(2, '0')} of 18 ·{' '}
                  {selectedWorkspace.territorialScope} · Source Rev:{' '}
                  {selectedWorkspace.linkedSourceRevision}
                </p>
                <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
                  {selectedWorkspace.formalActTitle}
                </h2>
                <p lang="pa" className="font-gurmukhi text-sm text-[var(--ink-secondary)]">
                  {selectedWorkspace.titlePa}
                </p>
              </div>
              <a
                href={selectedWorkspace.officialBareActUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--link-color)] hover:border-[var(--accent-burgundy)] shrink-0"
              >
                <span>India Code Bare Act</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>

            {/* Do-Not-Generalize Warning */}
            <div className="border-l-2 border-[var(--accent-burgundy)] bg-[var(--bg-canvas)] p-4 flex items-start gap-2.5 text-xs">
              <ShieldAlert className="w-4 h-4 text-[var(--link-color)] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="space-y-1">
                <p className="font-semibold text-[var(--ink-primary)]">
                  Statute-Specific Safeguard — Do Not Generalize Ordinary BNSS Rules
                </p>
                <p className="text-[var(--ink-secondary)] leading-relaxed">
                  {selectedWorkspace.doNotGeneralizeWarning}
                </p>
              </div>
            </div>

            {selectedWorkspace.linkedModuleHref && (
              <div className="flex items-center justify-between gap-3 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 py-3 text-xs">
                <span className="text-[var(--ink-secondary)]">
                  Existing linked Academy reference: <strong>{selectedWorkspace.linkedModuleLabel}</strong>
                </span>
                <Link
                  href={selectedWorkspace.linkedModuleHref}
                  className="inline-flex items-center gap-1 font-semibold text-[var(--link-color)] hover:underline shrink-0"
                >
                  <span>Open Reference</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            )}

            {/* Draft Lesson Body (Register S-04) */}
            <div
              className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 sm:p-5 space-y-4"
              aria-label="Draft lesson body for selected special statute"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-3">
                <h3 className="font-display text-lg font-semibold text-[var(--ink-primary)]">
                  Practitioner Lesson Body — Ten Commissioning Fields
                </h3>
                <span className="inline-flex items-center gap-1 border border-[var(--accent-burgundy)] px-2 py-1 text-[11px] font-semibold text-[var(--link-color)]">
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Draft — Legal Verification Pending</span>
                  <span lang="pa" className="font-gurmukhi font-normal">
                    · {selectedLesson?.statusLabelPa ?? SPECIAL_STATUTE_LESSON_STATUS_PA}
                  </span>
                </span>
              </div>
              {selectedLesson ? (
                <>
                  <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                    Educational draft only. Reading this lesson does not approve any of the ten review
                    tasks below; every substantive field remains pending independent legal review.
                  </p>
                  <div className="space-y-3">
                    {selectedLesson.sections.map((sec) => (
                      <article
                        key={sec.field}
                        className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5 space-y-1.5"
                      >
                        <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--link-color)]">
                          {SPECIAL_STATUTE_REVIEW_FIELD_LABELS[sec.field]}
                        </h4>
                        <p className="text-sm text-[var(--ink-primary)] leading-relaxed">{sec.en}</p>
                        <p lang="pa" className="font-gurmukhi text-sm text-[var(--ink-secondary)] leading-relaxed">
                          {sec.pa}
                        </p>
                      </article>
                    ))}
                  </div>
                  {selectedLesson.supplements && selectedLesson.supplements.length > 0 && (
                    <div className="space-y-3" aria-label="Additional draft study sections">
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-primary)]">
                        Additional Draft Study Sections · ਵਾਧੂ ਖਰੜਾ ਅਧਿਐਨ ਭਾਗ
                      </h4>
                      {selectedLesson.supplements.map((sup) => (
                        <article
                          key={sup.id}
                          id={sup.id}
                          className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5 space-y-2"
                        >
                          <h5 className="text-sm font-semibold text-[var(--link-color)]">
                            {sup.titleEn}
                            <span lang="pa" className="font-gurmukhi font-normal block text-[var(--ink-secondary)]">
                              {sup.titlePa}
                            </span>
                          </h5>
                          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                            <div className="legal-prose text-sm">
                              <Markdown>{sup.en}</Markdown>
                            </div>
                            <div lang="pa" className="legal-prose font-gurmukhi text-sm">
                              <Markdown>{sup.pa}</Markdown>
                            </div>
                          </div>
                        </article>
                      ))}
                    </div>
                  )}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {(
                      [
                        ['Defence Checkpoints', selectedLesson.defenceCheckpoints],
                        ['Prosecution Compliance Checkpoints', selectedLesson.prosecutionCheckpoints],
                      ] as const
                    ).map(([heading, items]) => (
                      <div
                        key={heading}
                        className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5 space-y-2"
                      >
                        <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-primary)]">
                          {heading}
                        </h4>
                        <ul className="space-y-2 list-disc pl-4 text-xs text-[var(--ink-secondary)]">
                          {items.map((item) => (
                            <li key={item.en} className="space-y-0.5">
                              <p className="leading-relaxed">{item.en}</p>
                              <p lang="pa" className="font-gurmukhi leading-relaxed">
                                {item.pa}
                              </p>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <p className="text-xs text-[var(--ink-muted)]">Draft lesson body not yet added for this subject.</p>
              )}
            </div>

            {/* Source-Change Invalidation Verifier (P06.17 / T06-07) */}
            <div className="border border-[var(--border-ornamental)] bg-[var(--bg-canvas)] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
              <div className="space-y-0.5">
                <p className="font-semibold text-[var(--ink-primary)]">
                  Source-Change Approval Invalidation Check (P06.17)
                </p>
                <p className="text-[var(--ink-secondary)]">
                  Simulate an amended statutory source revision to verify that previously verified fields automatically lose approval and require re-review.
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleSimulateSourceBump}
                  className="inline-flex items-center gap-1.5 px-3 py-2 bg-[var(--accent-burgundy)] text-white font-semibold hover:bg-[var(--accent-burgundy-hover)] min-h-[38px]"
                >
                  <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Simulate Source Update</span>
                </button>
                <button
                  type="button"
                  onClick={handleResetSourceDemo}
                  className="px-3 py-2 border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] min-h-[38px]"
                >
                  Reset
                </button>
              </div>
            </div>

            {/* 10 Independent Commissioning Review Tasks */}
            <div className="space-y-2.5">
              <h3 className="font-display text-lg font-semibold text-[var(--ink-primary)]">
                Ten Independent Commissioning Verification Tasks (P06.17)
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {FIELD_ORDER.map((fieldKey) => {
                  const task = selectedWorkspace.reviewTasks[fieldKey];
                  return (
                    <div
                      key={fieldKey}
                      className={`border p-3.5 space-y-1.5 text-xs ${
                        task.status === 'invalidated-source-changed'
                          ? 'border-[var(--accent-burgundy)] bg-[var(--bg-canvas)]'
                          : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p className="font-semibold text-[var(--ink-primary)]">
                          {SPECIAL_STATUTE_REVIEW_FIELD_LABELS[fieldKey]}
                        </p>
                        {task.status === 'fixture-verified' ? (
                          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-700 dark:text-emerald-400 shrink-0">
                            <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Title Checked</span>
                          </span>
                        ) : task.status === 'invalidated-source-changed' ? (
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--link-color)] shrink-0">
                            <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Invalidated</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[11px] text-[var(--ink-muted)] shrink-0">
                            <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Pending Legal Review</span>
                          </span>
                        )}
                      </div>

                      <p className="text-[var(--ink-secondary)] leading-relaxed">{task.note}</p>

                      <div className="pt-1.5 border-t border-[var(--border-hairline)] text-[11px] text-[var(--ink-muted)] space-y-0.5">
                        <p>Reviewer slot: {task.requestedReviewer}</p>
                        <p>
                          Assignment: <strong>Unassigned (Not Contacted)</strong> · Source:{' '}
                          <span className="font-mono-legal">{task.linkedSourceRevision}</span>
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
