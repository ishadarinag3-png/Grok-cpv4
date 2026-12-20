'use client';

import React from 'react';
import { Sun, Moon, BookOpenText, Globe, Type, Columns3 } from 'lucide-react';
import {
  useAcademy,
  type ReadingFontSizeMode,
  type ReadingWidthMode,
} from '@/components/AcademyProvider';
import type { LanguageMode, ThemeMode } from '@/lib/legal-data';

export function ThemeSelector({ compact = false }: { compact?: boolean }) {
  const { theme, setTheme } = useAcademy();

  const modes: Array<{ id: ThemeMode; label: string; shortLabel: string; icon: typeof Sun }> = [
    { id: 'classical', label: 'Classical Light', shortLabel: 'Light', icon: Sun },
    { id: 'imperial', label: 'Imperial Dark', shortLabel: 'Dark', icon: Moon },
    { id: 'reading', label: 'Focused Reading', shortLabel: 'Reading', icon: BookOpenText },
  ];

  return (
    <div
      className="inline-flex items-center border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-0.5"
      role="group"
      aria-label="Display mode selector"
    >
      {modes.map((m) => {
        const Icon = m.icon;
        const active = theme === m.id;
        return (
          <button
            key={m.id}
            type="button"
            suppressHydrationWarning
            aria-pressed={active}
            onClick={() => setTheme(m.id)}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 min-h-[34px] ${
              active
                ? 'bg-[var(--accent-burgundy)] text-white'
                : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
            }`}
          >
            <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{compact ? m.shortLabel : m.label}</span>
          </button>
        );
      })}
    </div>
  );
}

export function LanguageSelector({ compact = false }: { compact?: boolean }) {
  const { language, setLanguage } = useAcademy();

  const options: Array<{ id: LanguageMode; label: string; shortLabel: string }> = [
    { id: 'en', label: 'English', shortLabel: 'EN' },
    { id: 'pa', label: 'ਪੰਜਾਬੀ', shortLabel: 'ਪੰਜਾਬੀ' },
    { id: 'hi', label: 'हिन्दी', shortLabel: 'हिन्दी' },
    { id: 'bilingual', label: 'EN + ਪੰਜਾਬੀ', shortLabel: 'EN+ਪੰ' },
  ];

  return (
    <div
      className="inline-flex items-center border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-0.5"
      role="group"
      aria-label="Reading language selector"
    >
      <span className="sr-only">Reading language</span>
      {!compact && (
        <Globe className="w-3.5 h-3.5 text-[var(--ink-muted)] mx-1.5 shrink-0" aria-hidden="true" />
      )}
      {options.map((opt) => {
        const active = language === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            suppressHydrationWarning
            aria-pressed={active}
            lang={opt.id === 'pa' ? 'pa' : opt.id === 'hi' ? 'hi' : 'en'}
            onClick={() => setLanguage(opt.id)}
            className={`px-2 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 min-h-[34px] ${
              active
                ? 'bg-[var(--accent-navy)] text-white'
                : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
            }`}
          >
            {compact ? opt.shortLabel : opt.label}
          </button>
        );
      })}
    </div>
  );
}

export function ReadingToolbar({ showJurisdiction = true }: { showJurisdiction?: boolean }) {
  const {
    theme,
    readingWidth,
    setReadingWidth,
    readingFontSize,
    setReadingFontSize,
  } = useAcademy();

  return (
    <div className="border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)]/55">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs">
        {showJurisdiction ? (
          <p className="text-[var(--ink-secondary)]">
            Jurisdiction: India · Punjab · Sangrur District Courts · Sunam Court Complex · P&amp;H High Court
          </p>
        ) : (
          <p className="text-[var(--ink-secondary)] font-medium">
            Reading Controls · Preferences persist across reloads
          </p>
        )}

        <div className="flex flex-wrap items-center gap-2.5">
          <LanguageSelector />
          <ThemeSelector />
        </div>
      </div>

      {/* Focused Reading Ergonomic Controls (P02.05 Mode 3) */}
      {theme === 'reading' && (
        <div className="border-t border-[var(--border-hairline)] bg-[var(--bg-surface)]">
          <div className="mx-auto max-w-[1240px] px-4 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-3 text-xs">
            <span className="font-medium text-[var(--ink-primary)]">
              Focused Reading Mode active — reduced ornamentals &amp; adjustable measure
            </span>

            <div className="flex flex-wrap items-center gap-4">
              <div className="inline-flex items-center gap-1" role="group" aria-label="Reading column width">
                <Columns3 className="w-3.5 h-3.5 text-[var(--ink-muted)] mr-1" aria-hidden="true" />
                {(
                  [
                    { id: 'narrow', label: 'Narrow' },
                    { id: 'standard', label: 'Standard' },
                    { id: 'wide', label: 'Wide' },
                  ] as Array<{ id: ReadingWidthMode; label: string }>
                ).map((w) => (
                  <button
                    key={w.id}
                    type="button"
                    suppressHydrationWarning
                    aria-pressed={readingWidth === w.id}
                    onClick={() => setReadingWidth(w.id)}
                    className={`px-2 py-1 text-xs border transition-colors ${
                      readingWidth === w.id
                        ? 'bg-[var(--accent-burgundy)] text-white border-[var(--accent-burgundy)]'
                        : 'border-[var(--border-hairline)] text-[var(--ink-secondary)]'
                    }`}
                  >
                    {w.label}
                  </button>
                ))}
              </div>

              <div className="inline-flex items-center gap-1" role="group" aria-label="Reading font size">
                <Type className="w-3.5 h-3.5 text-[var(--ink-muted)] mr-1" aria-hidden="true" />
                {(
                  [
                    { id: 'normal', label: 'A' },
                    { id: 'large', label: 'A+' },
                    { id: 'xlarge', label: 'A++' },
                  ] as Array<{ id: ReadingFontSizeMode; label: string }>
                ).map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    suppressHydrationWarning
                    aria-pressed={readingFontSize === s.id}
                    onClick={() => setReadingFontSize(s.id)}
                    className={`px-2 py-1 text-xs border transition-colors ${
                      readingFontSize === s.id
                        ? 'bg-[var(--accent-navy)] text-white border-[var(--accent-navy)]'
                        : 'border-[var(--border-hairline)] text-[var(--ink-secondary)]'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
