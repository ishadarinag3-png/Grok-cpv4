'use client';

import React from 'react';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { ThemeSelector, LanguageSelector } from '@/components/ui/ReadingToolbar';
import {
  useAcademy,
  type ReadingFontSizeMode,
  type ReadingWidthMode,
} from '@/components/AcademyProvider';
import { StatusIndicator } from '@/components/ui/StatusIndicator';

export default function SettingsPage() {
  const {
    theme,
    language,
    readingWidth,
    setReadingWidth,
    readingFontSize,
    setReadingFontSize,
    scalesMotionEnabled,
    prefersReducedMotion,
    toggleScalesMotion,
    sidebarCollapsed,
    setSidebarCollapsed,
  } = useAcademy();

  return (
    <div className="mx-auto max-w-[920px] px-4 sm:px-6 py-10 space-y-8">
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Display, Language & Accessibility Settings' },
        ]}
        parentHref="/"
        parentLabel="Academy Home"
      />

      <header className="pb-6 border-b border-[var(--border-hairline)] space-y-2">
        <h1 className="type-chapter-heading text-3xl sm:text-4xl">
          Display, Language &amp; Reading Preferences
        </h1>
        <p className="text-sm text-[var(--ink-secondary)]">
          All preferences persist automatically across browser reloads without resetting your study progress, reading location, or filters.
        </p>
      </header>

      <div className="space-y-6">
        {/* Display Modes (P02.05) */}
        <section className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-xl font-semibold">Display Mode</h2>
            <StatusIndicator kind="info" label={`Active: ${theme}`} />
          </div>
          <p className="text-xs text-[var(--ink-secondary)]">
            Choose Classical Light (Marble Ivory &amp; Biscuit), Imperial Dark (Imperial Navy &amp; Roman Charcoal), or Focused Reading (minimal distractions).
          </p>
          <ThemeSelector />
        </section>

        {/* Language Selection */}
        <section className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-xl font-semibold">Interface &amp; Reading Language</h2>
            <StatusIndicator kind="info" label={`Active: ${language.toUpperCase()}`} />
          </div>
          <p className="text-xs text-[var(--ink-secondary)]">
            Supports UTF-8 English, Punjabi (<span lang="pa" className="font-gurmukhi">ਗੁਰਮੁਖੀ</span>), Hindi (<span lang="hi" className="font-devanagari">देवनागरी</span>), and Parallel Bilingual reading.
          </p>
          <LanguageSelector />
        </section>

        {/* Reading Width & Font Size */}
        <section className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 space-y-4">
          <h2 className="font-display text-xl font-semibold">Focused Reading Ergonomics</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <p className="text-xs font-semibold text-[var(--ink-primary)]">Reading Measure (Column Width)</p>
              <div className="flex flex-wrap gap-2" role="group" aria-label="Reading column width">
                {(['narrow', 'standard', 'wide'] as ReadingWidthMode[]).map((w) => (
                  <button
                    key={w}
                    type="button"
                    aria-pressed={readingWidth === w}
                    onClick={() => setReadingWidth(w)}
                    className={`px-3 py-2 text-xs font-medium border capitalize min-h-[40px] ${
                      readingWidth === w
                        ? 'bg-[var(--accent-burgundy)] text-white border-[var(--accent-burgundy)]'
                        : 'border-[var(--border-hairline)] text-[var(--ink-primary)]'
                    }`}
                  >
                    {w}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-semibold text-[var(--ink-primary)]">Legal Prose Font Size</p>
              <div className="flex flex-wrap gap-2" role="group" aria-label="Reading font size">
                {(
                  [
                    { id: 'normal', label: 'Normal (16px)' },
                    { id: 'large', label: 'Large (18px)' },
                    { id: 'xlarge', label: 'Extra Large (20px)' },
                  ] as Array<{ id: ReadingFontSizeMode; label: string }>
                ).map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    aria-pressed={readingFontSize === s.id}
                    onClick={() => setReadingFontSize(s.id)}
                    className={`px-3 py-2 text-xs font-medium border min-h-[40px] ${
                      readingFontSize === s.id
                        ? 'bg-[var(--accent-navy)] text-white border-[var(--accent-navy)]'
                        : 'border-[var(--border-hairline)] text-[var(--ink-primary)]'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Animation & Navigation Accessibility (P02.11, P02.19) */}
        <section className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 space-y-4">
          <h2 className="font-display text-xl font-semibold">Motion &amp; Navigation Accessibility</h2>

          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[var(--border-hairline)]">
            <div>
              <p className="text-sm font-medium text-[var(--ink-primary)]">
                Scales of Justice (<span lang="pa" className="font-gurmukhi">ਤੱਕੜੀ</span>) Motion
              </p>
              <p className="text-xs text-[var(--ink-muted)] mt-0.5">
                {prefersReducedMotion
                  ? 'System reduced-motion setting is active; animation is automatically disabled.'
                  : 'Controls the gentle bronze scales balancing motion on the Lady Justice emblem.'}
              </p>
            </div>
            <button
              type="button"
              disabled={prefersReducedMotion}
              aria-pressed={scalesMotionEnabled && !prefersReducedMotion}
              onClick={toggleScalesMotion}
              className="px-4 py-2 text-xs font-medium border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] hover:border-[var(--accent-burgundy)] disabled:opacity-60 min-h-[40px]"
            >
              {scalesMotionEnabled && !prefersReducedMotion ? 'Pause Scales Motion' : 'Resume Scales Motion'}
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-[var(--ink-primary)]">Desktop Sidebar Layout</p>
              <p className="text-xs text-[var(--ink-muted)] mt-0.5">
                Persists collapsed or expanded sidebar state on desktop screens.
              </p>
            </div>
            <button
              type="button"
              aria-pressed={sidebarCollapsed}
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              className="px-4 py-2 text-xs font-medium border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] hover:border-[var(--accent-burgundy)] min-h-[40px]"
            >
              {sidebarCollapsed ? 'Expand Desktop Sidebar' : 'Collapse Desktop Sidebar'}
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
