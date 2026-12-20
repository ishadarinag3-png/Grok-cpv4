'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  Scale,
  Search,
} from 'lucide-react';
import {
  PUNJAB_CRIMINAL_LAWS,
  PUNJAB_POLICE_REGISTERS,
  type PunjabLawCategory,
} from '@/lib/punjab-criminal-laws';
import { useAcademy } from '@/components/AcademyProvider';

const CATEGORY_OPTIONS: Array<{ id: 'all' | PunjabLawCategory; label: string }> = [
  { id: 'all', label: 'All Punjab Laws & Rules (6)' },
  { id: 'state-excise-local', label: 'Punjab Excise & Local Acts' },
  { id: 'police-rules-registers', label: 'Punjab Police Rules (1934)' },
  { id: 'high-court-rules', label: 'P&H High Court Rules (Vol. III)' },
  { id: 'special-central-punjab-practice', label: 'Arms Act & Special Practice' },
];

export function PunjabCriminalLawsClient() {
  const { language, setLanguage } = useAcademy();
  const [category, setCategory] = useState<'all' | PunjabLawCategory>('all');
  const [queryText, setQueryText] = useState('');

  const filteredLaws = useMemo(() => {
    const q = queryText.trim().toLowerCase();
    return PUNJAB_CRIMINAL_LAWS.filter((entry) => {
      if (category !== 'all' && entry.category !== category) return false;
      if (!q) return true;
      return (
        entry.actName.toLowerCase().includes(q) ||
        entry.title.toLowerCase().includes(q) ||
        entry.titlePa.includes(queryText.trim()) ||
        entry.titleHi.includes(queryText.trim()) ||
        entry.summaryEn.toLowerCase().includes(q) ||
        entry.keyProvisions.some((p) => p.toLowerCase().includes(q)) ||
        entry.responsibleForum.toLowerCase().includes(q)
      );
    });
  }, [category, queryText]);

  return (
    <div className="space-y-8">
      {/* Language Switcher + Search/Filter Bar */}
      <div className="flex flex-col gap-4 border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--link-color)]">
            Phase 05 · Verified Punjab Local Rules, Police Registers &amp; District Court Practice
          </p>
          <div className="flex flex-wrap items-center gap-1.5">
            {(['en', 'pa', 'hi', 'bilingual'] as const).map((lang) => (
              <button
                key={lang}
                type="button"
                suppressHydrationWarning
                aria-pressed={language === lang}
                onClick={() => setLanguage(lang)}
                className={`px-2.5 py-1.5 text-xs font-medium min-h-[34px] ${
                  language === lang
                    ? 'bg-[var(--accent-burgundy)] text-white'
                    : 'border border-[var(--border-hairline)] text-[var(--ink-secondary)]'
                }`}
              >
                {lang === 'en'
                  ? 'English'
                  : lang === 'pa'
                    ? 'ਪੰਜਾਬੀ'
                    : lang === 'hi'
                      ? 'हिन्दी'
                      : 'Parallel EN + ਪੰਜਾਬੀ'}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-3">
          <div className="relative flex-1">
            <Search
              className="w-4 h-4 text-[var(--ink-muted)] absolute left-3.5 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="search"
              suppressHydrationWarning
              value={queryText}
              onChange={(e) => setQueryText(e.target.value)}
              aria-label="Search Punjab criminal laws and local rules"
              placeholder="Search Excise Sec. 61, Register XIX, Road Certificate 21, Arms Sec. 39, High Court Rules..."
              className="w-full pl-10 pr-4 py-2.5 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
            />
          </div>

          <div
            className="flex flex-wrap gap-1 p-1 border border-[var(--border-hairline)] bg-[var(--bg-canvas)]"
            role="group"
            aria-label="Filter Punjab laws by category"
          >
            {CATEGORY_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                suppressHydrationWarning
                aria-pressed={category === opt.id}
                onClick={() => setCategory(opt.id)}
                className={`px-2.5 py-1.5 text-xs font-medium whitespace-nowrap ${
                  category === opt.id
                    ? 'bg-[var(--accent-navy)] text-white'
                    : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Statutory Reference Cards */}
      <div className="space-y-5">
        {filteredLaws.length === 0 ? (
          <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-8 text-center">
            <p className="font-display text-xl text-[var(--ink-primary)]">
              No Punjab Statutory Reference Matches Your Filter
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory('all');
                setQueryText('');
              }}
              className="mt-4 px-4 py-2 text-xs font-medium bg-[var(--accent-navy)] text-white"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          filteredLaws.map((item) => (
            <article
              key={item.id}
              className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-3 border-b border-[var(--border-hairline)]">
                <div className="space-y-1">
                  <p className="text-xs font-mono-legal text-[var(--link-color)]">
                    {item.actName}
                  </p>
                  <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)] leading-snug">
                    {language === 'pa'
                      ? item.titlePa
                      : language === 'hi'
                        ? item.titleHi
                        : item.title}
                  </h2>
                  {language === 'bilingual' && (
                    <p lang="pa" className="font-gurmukhi text-sm text-[var(--link-color)]">
                      {item.titlePa}
                    </p>
                  )}
                </div>
                <a
                  href={item.officialSourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-[var(--border-hairline)] text-[var(--ink-primary)] hover:border-[var(--accent-burgundy)] whitespace-nowrap shrink-0 self-start"
                >
                  <span>Verify Bare Act</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>

              <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                {language === 'pa'
                  ? item.summaryPa
                  : language === 'hi'
                    ? item.summaryHi
                    : item.summaryEn}
              </p>

              {language === 'bilingual' && (
                <p lang="pa" className="font-gurmukhi text-sm text-[var(--ink-muted)] leading-relaxed">
                  {item.summaryPa}
                </p>
              )}

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 pt-1">
                <div className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-primary)]">
                    Key Statutory Provisions &amp; Rules
                  </p>
                  <ul className="space-y-1.5 text-xs text-[var(--ink-secondary)]">
                    {item.keyProvisions.map((prov) => (
                      <li key={prov} className="font-mono-legal leading-relaxed">
                        • {prov}
                      </li>
                    ))}
                  </ul>
                  <p className="text-xs text-[var(--ink-muted)] pt-2 border-t border-[var(--border-hairline)]">
                    <strong className="text-[var(--ink-primary)]">Punjab Forum / Office:</strong>{' '}
                    {item.responsibleForum}
                  </p>
                </div>

                <div className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-primary)]">
                    Sangrur &amp; Sunam Courtroom Verification Checklist
                  </p>
                  <ul className="space-y-1.5 text-xs text-[var(--ink-secondary)]">
                    {item.practicalChecklist.map((step) => (
                      <li key={step} className="flex items-start gap-2">
                        <CheckCircle2
                          className="w-3.5 h-3.5 text-[var(--accent-burgundy)] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="text-xs text-[var(--ink-secondary)] bg-[var(--bg-canvas)]/70 px-4 py-3 border-l-2 border-[var(--accent-burgundy)]">
                <strong className="text-[var(--ink-primary)]">Frequent Defence / Trial Objections:</strong>{' '}
                {item.commonTrialObjections}
              </div>
            </article>
          ))
        )}
      </div>

      {/* Punjab Police Station Registers Quick-Reference Matrix */}
      <section
        className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 space-y-4"
        aria-label="Punjab Police Rules Registers Quick Reference"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--link-color)]">
              Punjab Police Rules, 1934 · Trial Summoning Reference
            </p>
            <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)] mt-1">
              Essential Police Station Registers for Criminal Cross-Examination
            </h2>
          </div>
          <Scale className="w-5 h-5 text-[var(--accent-burgundy)]" aria-hidden="true" />
        </div>

        <div className="overflow-x-auto focus-visible:outline" role="region" aria-label="Scrollable reference table" tabIndex={0}>
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-[var(--border-hairline)] text-[var(--ink-muted)]">
                <th className="py-2.5 pr-4 font-semibold">Register</th>
                <th className="py-2.5 pr-4 font-semibold">Punjab Vernacular</th>
                <th className="py-2.5 pr-4 font-semibold">Rule</th>
                <th className="py-2.5 pr-4 font-semibold">Evidentiary Role</th>
                <th className="py-2.5 font-semibold">Cross-Examination Strategy</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-hairline)] text-[var(--ink-secondary)]">
              {PUNJAB_POLICE_REGISTERS.map((reg) => (
                <tr key={reg.registerNo} className="align-top">
                  <td className="py-3 pr-4 font-mono-legal font-semibold text-[var(--ink-primary)] whitespace-nowrap">
                    {reg.registerNo}
                  </td>
                  <td lang="pa" className="py-3 pr-4 font-gurmukhi text-[var(--ink-primary)]">
                    {reg.punjabiName}
                  </td>
                  <td className="py-3 pr-4 font-mono-legal whitespace-nowrap">
                    {reg.governingRule}
                  </td>
                  <td className="py-3 pr-4 leading-relaxed">{reg.purposeInTrial}</td>
                  <td className="py-3 leading-relaxed">{reg.crossExamUse}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="pt-3 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-3 text-xs">
          <span className="text-[var(--ink-muted)]">
            Cross-reference with Modules 03 (NDPS), 05 (Superdari), and 08 (IO Cross-Examination).
          </span>
          <Link
            href="/courses/module-8-cross-examination-witness-impeachment"
            className="inline-flex items-center gap-1.5 font-semibold text-[var(--link-color)] hover:underline"
          >
            <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Open Module 08: Cross-Examination</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
