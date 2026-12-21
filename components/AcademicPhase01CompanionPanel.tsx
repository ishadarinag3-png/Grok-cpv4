'use client';

import React, { useState } from 'react';
import {
  BookOpen,
  ChevronDown,
  ChevronUp,
  AlertTriangle,
  Layers,
  CheckCircle2,
  Clock,
  FileText,
} from 'lucide-react';
import {
  AC01_META_LIGHT,
  AC01_STATS_LIGHT,
  AC01_TRACKER_LIGHT,
  AC01_CHAPTERS_META,
} from '@/lib/academic-phases/catalog-meta';
import type { Ac01Chapter } from '@/lib/academic-phases/ac01-phase01';

export function AcademicPhase01CompanionPanel({
  compactHeader = false,
}: {
  compactHeader?: boolean;
}) {
  const stats = AC01_STATS_LIGHT;
  const [panelOpen, setPanelOpen] = useState(false);
  const [chapters, setChapters] = useState<Ac01Chapter[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [selectedChapterId, setSelectedChapterId] = useState<string>(
    AC01_CHAPTERS_META[0]?.proposedChapterId ?? 'AC01.C01'
  );
  const [edition, setEdition] = useState<'pa' | 'en'>('pa');
  const [showTracker, setShowTracker] = useState(false);
  const [showMetadata, setShowMetadata] = useState(false);
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    S01: true,
  });

  const loadChapters = () => {
    if (chapters !== null || loading) return;
    setLoading(true);
    setLoadError(null);
    fetch('/api/academic-phases/AC01')
      .then((res) => {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .then((data: { chapters?: Ac01Chapter[] }) => {
        setChapters(Array.isArray(data.chapters) ? data.chapters : []);
        setLoading(false);
      })
      .catch(() => {
        setLoadError('Could not load AC01 study companion chapters right now. Please try again.');
        setLoading(false);
      });
  };

  const handleTogglePanel = () => {
    const next = !panelOpen;
    setPanelOpen(next);
    if (next && chapters === null) {
      loadChapters();
    }
  };

  const activeChapterMeta =
    AC01_CHAPTERS_META.find((c) => c.proposedChapterId === selectedChapterId) ??
    AC01_CHAPTERS_META[0];
  const activeChapterFull =
    chapters?.find((c) => c.proposedChapterId === selectedChapterId) ?? chapters?.[0];

  const hasEnglish = activeChapterMeta.sectionsEnCount > 0;
  const effectiveEdition: 'pa' | 'en' =
    edition === 'en' && hasEnglish ? 'en' : 'pa';
  const activeSections = activeChapterFull
    ? effectiveEdition === 'en'
      ? activeChapterFull.sectionsEn
      : activeChapterFull.sectionsPa
    : [];

  const toggleSection = (code: string) => {
    setOpenSections((prev) => ({ ...prev, [code]: !prev[code] }));
  };

  const expandAll = () => {
    const next: Record<string, boolean> = {};
    for (const s of activeSections) next[s.code] = true;
    setOpenSections(next);
  };

  const collapseAll = () => {
    setOpenSections({});
  };

  return (
    <section
      id="academic-phase-01-companion"
      aria-label="Academic Content Phase 01 Deep Study Companion"
      className="pt-8 border-t border-[var(--border-hairline)] space-y-5"
    >
      <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono-legal text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 border border-[var(--accent-burgundy)] text-[var(--accent-burgundy)] bg-[var(--bg-canvas)]">
                {AC01_META_LIGHT.academicPhase} · Deep Study Companion
              </span>
              <span className="text-[11px] font-medium px-2 py-0.5 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)]">
                {AC01_META_LIGHT.statusBadge}
              </span>
              <span className="font-mono-legal text-[11px] text-[var(--ink-muted)]">
                {AC01_META_LIGHT.sourcePages} pp · {stats.loadedChapterCount}/
                {stats.trackerCount} chapters loaded ·{' '}
                {stats.totalWords.toLocaleString()} words
              </span>
            </div>

            <h2
              className={
                compactHeader
                  ? 'font-display text-xl font-semibold text-[var(--ink-primary)]'
                  : 'font-display text-2xl font-semibold text-[var(--ink-primary)]'
              }
            >
              {AC01_META_LIGHT.titleEn}
            </h2>
            <p lang="pa" className="font-gurmukhi text-sm text-[var(--link-color)]">
              {AC01_META_LIGHT.titlePa}
            </p>
            <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
              Additive 25-section (S01–S25) Punjab criminal practice study
              companion covering Foundations of Criminal Law (AC01.C01), Punjab
              Court Ministerial Administration Flagship Lesson (AC01.C03), and
              First Day in District Court &amp; Reading the Criminal Case File
              (AC01.C04), anchored to{' '}
              <span className="font-mono-legal text-[var(--ink-primary)]">
                Module 00 · navigating-court-offices-sangrur-sunam
              </span>
              .
            </p>
          </div>

          <button
            type="button"
            onClick={handleTogglePanel}
            aria-expanded={panelOpen}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold bg-[var(--accent-burgundy)] text-white hover:bg-[var(--accent-burgundy-hover)] transition-colors shrink-0"
          >
            <BookOpen className="w-4 h-4" aria-hidden="true" />
            <span>
              {panelOpen ? 'Hide AC01 Companion' : 'Open AC01 Companion (S01–S25)'}
            </span>
            {panelOpen ? (
              <ChevronUp className="w-4 h-4" aria-hidden="true" />
            ) : (
              <ChevronDown className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>

        <div className="flex items-start gap-2.5 p-3 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs text-[var(--ink-secondary)]">
          <AlertTriangle
            className="w-4 h-4 text-[var(--accent-burgundy)] shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <p className="leading-relaxed">
            <strong className="text-[var(--ink-primary)]">
              Verification Notice ({AC01_META_LIGHT.researchAsOf}):
            </strong>{' '}
            {AC01_META_LIGHT.verificationBanner}
          </p>
        </div>

        {panelOpen && (
          <div className="pt-3 border-t border-[var(--border-hairline)] space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                {AC01_CHAPTERS_META.map((ch) => {
                  const isActive =
                    ch.proposedChapterId === activeChapterMeta.proposedChapterId;
                  const btnClass = isActive
                    ? 'px-3 py-2 text-left border text-xs transition-colors border-[var(--accent-burgundy)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] font-semibold'
                    : 'px-3 py-2 text-left border text-xs transition-colors border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:bg-[var(--bg-canvas)]';
                  return (
                    <button
                      key={ch.proposedChapterId}
                      type="button"
                      onClick={() => {
                        setSelectedChapterId(ch.proposedChapterId);
                        setEdition('pa');
                        setOpenSections({ S01: true });
                      }}
                      className={btnClass}
                    >
                      <span className="font-mono-legal text-[11px] text-[var(--accent-burgundy)] mr-1.5">
                        {ch.proposedChapterId}
                      </span>
                      <span>
                        {ch.isFlagship
                          ? 'Ministerial Admin (Flagship)'
                          : ch.proposedChapterId === 'AC01.C01'
                            ? 'Foundations of Criminal Law'
                            : 'First Day & Case File'}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowTracker((v) => !v)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                >
                  <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>
                    {showTracker
                      ? 'Hide 10-Chapter Tracker'
                      : 'Master Tracker (AC01.C01–C10)'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowMetadata((v) => !v)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                >
                  <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>
                    {showMetadata ? 'Hide Metadata & Source Gaps' : 'Metadata & Source Gaps'}
                  </span>
                </button>
              </div>
            </div>

            {showTracker && (
              <div className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 space-y-3">
                <p className="font-mono-legal text-xs font-semibold uppercase tracking-wider text-[var(--ink-primary)]">
                  AC01 Master Chapter Tracker (AC01.C01–AC01.C10)
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {AC01_TRACKER_LIGHT.map((item) => (
                    <div
                      key={item.chapterId}
                      className="p-3 border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs space-y-1"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono-legal font-semibold text-[var(--accent-burgundy)]">
                          {item.chapterId}
                          {item.isFlagship ? ' · Flagship' : ''}
                        </span>
                        {item.loadedInCompanion ? (
                          <span className="inline-flex items-center gap-1 text-[11px] text-[var(--status-success-fg)] font-medium">
                            <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
                            Loaded
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[11px] text-[var(--ink-muted)]">
                            <Clock className="w-3 h-3" aria-hidden="true" />
                            {item.status}
                          </span>
                        )}
                      </div>
                      <p className="font-medium text-[var(--ink-primary)]">{item.titleEn}</p>
                      <p lang="pa" className="font-gurmukhi text-[11px] text-[var(--ink-secondary)]">
                        {item.titlePa}
                      </p>
                      <p className="text-[11px] text-[var(--ink-muted)]">
                        Pa: {item.punjabiStatus} · En: {item.englishStatus}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 space-y-3">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-1">
                  <p className="font-mono-legal text-xs text-[var(--accent-burgundy)]">
                    {activeChapterMeta.proposedChapterId} · {activeChapterMeta.status} · Tags:{' '}
                    {activeChapterMeta.relatedSubjectTags.join(', ')}
                  </p>
                  <h3 className="font-display text-lg font-semibold text-[var(--ink-primary)]">
                    {activeChapterMeta.titleEn}
                  </h3>
                  <p lang="pa" className="font-gurmukhi text-sm text-[var(--ink-secondary)]">
                    {activeChapterMeta.titlePa}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setEdition('pa')}
                    className={
                      effectiveEdition === 'pa'
                        ? 'px-3 py-1.5 text-xs border font-medium border-[var(--accent-burgundy)] bg-[var(--accent-burgundy)] text-white'
                        : 'px-3 py-1.5 text-xs border font-medium border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)]'
                    }
                  >
                    Punjabi (Gurmukhi · S01–S25)
                  </button>
                  <button
                    type="button"
                    disabled={!hasEnglish}
                    onClick={() => {
                      if (hasEnglish) setEdition('en');
                    }}
                    className={
                      effectiveEdition === 'en'
                        ? 'px-3 py-1.5 text-xs border font-medium border-[var(--accent-burgundy)] bg-[var(--accent-burgundy)] text-white'
                        : hasEnglish
                          ? 'px-3 py-1.5 text-xs border font-medium border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)]'
                          : 'px-3 py-1.5 text-xs border font-medium border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-muted)] opacity-60 cursor-not-allowed'
                    }
                  >
                    {hasEnglish
                      ? 'English (S01–S' + String(activeChapterMeta.sectionsEnCount).padStart(2, '0') + ')'
                      : 'English Edition Pending'}
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={expandAll}
                  disabled={!activeChapterFull}
                  className="px-3 py-1.5 text-xs border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:bg-[var(--bg-canvas)] disabled:opacity-50"
                >
                  Expand all S01–S25
                </button>
                <button
                  type="button"
                  onClick={collapseAll}
                  className="px-3 py-1.5 text-xs border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:bg-[var(--bg-canvas)]"
                >
                  Collapse all
                </button>
              </div>

              {showMetadata && (
                <div className="border-t border-[var(--border-hairline)] pt-3 text-xs space-y-2 text-[var(--ink-secondary)]">
                  <p>
                    <strong className="text-[var(--ink-primary)]">Verification Tag:</strong>{' '}
                    {activeChapterMeta.verificationTag}
                  </p>
                  <p>
                    <strong className="text-[var(--ink-primary)]">English Coverage:</strong>{' '}
                    {activeChapterMeta.englishCoverageNote}
                  </p>
                  {activeChapterMeta.sourceGaps.length > 0 && (
                    <ul className="list-disc pl-5 space-y-1">
                      {activeChapterMeta.sourceGaps.map((g) => (
                        <li key={g}>{g}</li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </div>

            {loading && (
              <p className="text-xs text-[var(--ink-muted)] py-3" role="status">
                Loading AC01 study companion chapters…
              </p>
            )}

            {loadError && (
              <div className="p-3 border border-[var(--accent-burgundy)] bg-[var(--bg-canvas)] text-xs text-[var(--ink-primary)] flex items-center justify-between gap-3" role="alert">
                <span>{loadError}</span>
                <button
                  type="button"
                  onClick={loadChapters}
                  className="px-2.5 py-1 border border-[var(--border-hairline)] bg-[var(--bg-surface)] font-semibold"
                >
                  Retry
                </button>
              </div>
            )}

            {activeChapterFull && (
              <div className="space-y-2">
                {activeSections.map((sec) => {
                  const isOpen = Boolean(openSections[sec.code]);
                  return (
                    <div
                      key={sec.code}
                      className="border border-[var(--border-hairline)] bg-[var(--bg-surface)]"
                    >
                      <button
                        type="button"
                        onClick={() => toggleSection(sec.code)}
                        aria-expanded={isOpen}
                        className="w-full flex items-center justify-between gap-3 px-4 py-3 text-left hover:bg-[var(--bg-canvas)]"
                      >
                        <div className="flex items-start gap-3">
                          <span className="font-mono-legal text-[11px] font-semibold text-[var(--accent-burgundy)] mt-0.5">
                            {sec.code}
                          </span>
                          <span
                            lang={effectiveEdition === 'pa' ? 'pa' : 'en'}
                            className={
                              effectiveEdition === 'pa'
                                ? 'font-gurmukhi text-sm font-medium text-[var(--ink-primary)]'
                                : 'text-sm font-medium text-[var(--ink-primary)]'
                            }
                          >
                            {sec.title}
                          </span>
                        </div>
                        {isOpen ? (
                          <ChevronUp className="w-4 h-4 text-[var(--ink-muted)] shrink-0" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-[var(--ink-muted)] shrink-0" aria-hidden="true" />
                        )}
                      </button>

                      {isOpen && (
                        <div
                          lang={effectiveEdition === 'pa' ? 'pa' : 'en'}
                          className={
                            effectiveEdition === 'pa'
                              ? 'px-5 py-4 border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)]/45 font-gurmukhi text-sm text-[var(--ink-primary)] leading-relaxed whitespace-pre-line break-words'
                              : 'px-5 py-4 border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)]/45 text-sm text-[var(--ink-primary)] leading-relaxed whitespace-pre-line break-words'
                          }
                        >
                          {sec.content}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
