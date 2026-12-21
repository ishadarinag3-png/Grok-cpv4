'use client';

import React, { useState } from 'react';
import { STATUTE_TRANSITION_TABLE } from '@/lib/legal-reference-data';
import { StatusIndicator } from '@/components/ui/StatusIndicator';

export function StatuteTransitionSection() {
  const [transitionCategory, setTransitionCategory] = useState<string>('All');

  const filteredTransitions =
    transitionCategory === 'All'
      ? STATUTE_TRANSITION_TABLE
      : STATUTE_TRANSITION_TABLE.filter((r) => r.category === transitionCategory);

  return (
    <section
      id="transitions"
      aria-labelledby="transitions-heading"
      className="py-16 border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider uppercase text-[var(--link-color)] mb-2">
              Transitional Criminal Law Matrix · 01 July 2024 Commencement
            </p>
            <h2
              id="transitions-heading"
              className="type-chapter-heading text-2xl sm:text-3xl lg:text-4xl"
            >
              Old Law vs New Law Correspondence &amp; Applicability Guide
            </h2>
            <p className="mt-2 text-sm text-[var(--ink-secondary)]">
              Never assume BNS, BNSS, and BSA automatically govern every pending matter. Verify offence date (substantive) and pending status under Section 531 BNSS (procedural).
            </p>
          </div>

          <div
            className="flex flex-wrap gap-1 p-1 border border-[var(--border-hairline)] bg-[var(--bg-surface)]"
            role="group"
            aria-label="Filter statutory comparison table by legal category"
          >
            {['All', 'Substantive (IPC/BNS)', 'Procedural (CrPC/BNSS)', 'Evidentiary (IEA/BSA)'].map(
              (cat) => (
                <button
                  key={cat}
                  type="button"
                  suppressHydrationWarning
                  aria-pressed={transitionCategory === cat}
                  onClick={() => setTransitionCategory(cat)}
                  className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 min-h-[36px] ${
                    transitionCategory === cat
                      ? 'bg-[var(--accent-navy)] text-white'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {cat}
                </button>
              )
            )}
          </div>
        </div>

        <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] overflow-x-auto focus-visible:outline" role="region" aria-label="Scrollable reference table" tabIndex={0}>
          <table className="w-full text-left border-collapse min-w-[740px]">
            <thead>
              <tr className="border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)]/55 text-xs font-semibold uppercase tracking-wider text-[var(--ink-primary)]">
                <th className="py-3.5 px-4">Legal Subject</th>
                <th className="py-3.5 px-4">Old Law (Pre-01.07.2024)</th>
                <th className="py-3.5 px-4">New Law (From 01.07.2024)</th>
                <th className="py-3.5 px-4">Practical Applicability Note</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-hairline)] text-sm">
              {filteredTransitions.map((row) => (
                <tr key={`${row.oldSection}-${row.newSection}`}>
                  <td className="py-3.5 px-4 font-medium text-[var(--ink-primary)]">
                    {row.topic}
                    <span className="block text-xs font-normal text-[var(--ink-muted)] mt-0.5">
                      {row.category}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 whitespace-nowrap space-y-1">
                    <span className="block font-mono-legal text-xs text-[var(--ink-secondary)]">
                      {row.oldSection} · {row.oldCode}
                    </span>
                    <StatusIndicator kind="superseded" label="Pre-01 Jul 2024" />
                  </td>
                  <td className="py-3.5 px-4 font-mono-legal text-xs font-semibold text-[var(--link-color)] whitespace-nowrap">
                    {row.newSection} · {row.newCode}
                  </td>
                  <td className="py-3.5 px-4 text-xs text-[var(--ink-secondary)] leading-relaxed">
                    {row.applicabilityNote}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
