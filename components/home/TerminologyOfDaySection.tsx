'use client';

import React, { useSyncExternalStore, useState } from 'react';
import Link from 'next/link';
import { Search, ArrowRight, Languages } from 'lucide-react';
import { PUNJAB_COURT_GLOSSARY } from '@/lib/legal-reference-data';
import { StatusIndicator } from '@/components/ui/StatusIndicator';

export function TerminologyOfDaySection() {
  const [glossaryFilter, setGlossaryFilter] = useState('');

  const day = useSyncExternalStore(subscribeDay, indiaDay, () => 0);
  const featuredTerm = PUNJAB_COURT_GLOSSARY[day % PUNJAB_COURT_GLOSSARY.length];

  const filteredGlossary = PUNJAB_COURT_GLOSSARY.filter((item) => {
    const q = glossaryFilter.trim().toLowerCase();
    if (!q) return true;
    return (
      item.romanPunjabi.toLowerCase().includes(q) ||
      item.gurmukhi.includes(glossaryFilter) ||
      item.devanagari.includes(glossaryFilter) ||
      item.englishLegal.toLowerCase().includes(q) ||
      item.officeContext.toLowerCase().includes(q)
    );
  });

  return (
    <section
      id="glossary"
      aria-labelledby="terminology-heading"
      className="py-16 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 space-y-10">
        {/* SECTION 10A: LEGAL TERMINOLOGY OF THE DAY (P02.16 Section 10) */}
        <div className="border border-[var(--border-ornamental)] bg-[var(--bg-canvas)] p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[var(--border-hairline)]">
            <div className="flex items-center gap-2">
              <Languages className="w-4 h-4 text-[var(--link-color)]" aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--link-color)]">
                Legal Terminology of the Day
              </p>
            </div>
            <StatusIndicator kind="verified" label="Approved academy term · Full glossary in Phase 05" />
          </div>

          <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 space-y-2">
              <p className="text-xs text-[var(--ink-muted)]">Formal English Legal Term</p>
              <h2
                id="terminology-heading"
                className="type-chapter-heading text-2xl sm:text-3xl"
              >
                {featuredTerm.englishLegal}
              </h2>
              <div className="pt-2 flex flex-wrap items-baseline gap-x-4 gap-y-1 text-base">
                <span lang="pa" className="type-punjabi-term text-lg">
                  {featuredTerm.gurmukhi}
                </span>
                <span className="font-mono-legal text-xs text-[var(--ink-secondary)]">
                  Roman Punjabi: {featuredTerm.romanPunjabi}
                </span>
                <span lang="hi" className="type-hindi-term text-base">
                  {featuredTerm.devanagari}
                </span>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-3">
              <div>
                <p className="text-xs font-semibold text-[var(--ink-primary)]">Practical Definition &amp; Chamber Usage</p>
                <p className="type-definition text-sm sm:text-base mt-1">
                  {featuredTerm.practicalUsage}
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-[var(--border-hairline)] text-xs">
                <div>
                  <span className="text-[var(--ink-muted)] block">Court / Office Context</span>
                  <span className="text-[var(--ink-primary)] font-medium">{featuredTerm.officeContext}</span>
                </div>
                <div>
                  <span className="text-[var(--ink-muted)] block">Academy directory</span>
                  <Link
                    href={featuredTerm.id==='term-challan'?'/courses/module-1-fir-investigation-remand-bnss':'/courses'}
                    className="inline-flex items-center gap-1 font-semibold text-[var(--link-color)] hover:underline"
                  >
                    <span>{featuredTerm.id==='term-challan'?'Module 01 — FIR, Investigation and Remand':'Browse courses'}</span>
                    <ArrowRight className="w-3 h-3" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 10B: FULL SEARCHABLE PUNJAB COURT GLOSSARY (Preserved from Phase 01) */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider uppercase text-[var(--link-color)] mb-1.5">
                Multilingual Terminology Reference · English · <span lang="pa" className="font-gurmukhi">ਪੰਜਾਬੀ</span> · <span lang="hi" className="font-devanagari">हिन्दी</span>
              </p>
              <h3 className="type-chapter-heading text-2xl sm:text-3xl">
                Punjab Criminal Court Vernacular &amp; Ministerial Glossary
              </h3>
            </div>

            <div className="relative w-full md:w-80">
              <Search
                className="w-4 h-4 text-[var(--ink-muted)] absolute left-3 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                type="search"
                suppressHydrationWarning
                aria-label="Filter Punjab court terminology glossary"
                value={glossaryFilter}
                onChange={(e) => setGlossaryFilter(e.target.value)}
                placeholder="Filter Roman Punjabi, ਗੁਰਮੁਖੀ or English..."
                className="w-full pl-9 pr-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] focus:border-[var(--accent-burgundy)] min-h-[40px]"
              />
            </div>
          </div>

          {filteredGlossary.length === 0 ? (
            <div className="p-8 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-center text-sm text-[var(--ink-muted)]">
              No terminology entries match &ldquo;{glossaryFilter}&rdquo;.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredGlossary.map((term) => (
                <article
                  key={term.id}
                  className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/55 p-5"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2.5 border-b border-[var(--border-hairline)]">
                    <h4 className="font-display text-lg font-semibold text-[var(--ink-primary)]">
                      {term.romanPunjabi}
                    </h4>
                    <span className="text-sm font-medium">
                      <span lang="pa" className="type-punjabi-term">{term.gurmukhi}</span>
                      <span className="text-[var(--ink-muted)] mx-1.5" aria-hidden="true">·</span>
                      <span lang="hi" className="type-hindi-term">{term.devanagari}</span>
                    </span>
                  </div>
                  <p className="font-mono-legal text-xs text-[var(--ink-primary)] mt-2.5">
                    {term.englishLegal}
                  </p>
                  <p className="text-xs text-[var(--ink-muted)] mt-1.5">
                    Office Context: {term.officeContext}
                  </p>
                  <p className="text-xs text-[var(--ink-secondary)] mt-2 leading-relaxed">
                    Chamber Usage: {term.practicalUsage}
                  </p>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function indiaDay(){return Math.floor((Date.now()+19800000)/86400000);}
function subscribeDay(check:()=>void){
  const timer=setInterval(check,60000);
  return ()=>clearInterval(timer);
}
