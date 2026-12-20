'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { CheckSquare, ExternalLink, Scale, SearchCheck, Square } from 'lucide-react';
import {
  inspectIndianCitationFormat,
  PRECEDENT_INSPECTION_CHECKLIST,
  type CitationInspectionResult,
} from '@/lib/punjab-criminal-laws';
import { useAcademy } from '@/components/AcademyProvider';

export function PrecedentInspectorPanel() {
  const { language } = useAcademy();
  const [citationInput, setCitationInput] = useState('');
  const [result, setResult] = useState<CitationInspectionResult | null>(null);
  const [checkedSteps, setCheckedSteps] = useState<Record<string, boolean>>({});

  const canCheck = result !== null && result.detectedFormat !== 'UNRECOGNIZED';

  const handleCitationChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCitationInput(e.target.value);
    setResult(null);
    setCheckedSteps({});
  };

  const handleInspect = (e: React.FormEvent) => {
    e.preventDefault();
    setCheckedSteps({});
    if (!citationInput.trim()) {
      setResult(null);
      return;
    }
    setResult(inspectIndianCitationFormat(citationInput));
  };

  const toggleStep = (id: string) => {
    if (!canCheck) return;
    setCheckedSteps((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const completedCount = PRECEDENT_INSPECTION_CHECKLIST.filter((s) => checkedSteps[s.id]).length;

  return (
    <section
      className="my-8 border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 space-y-6"
      aria-label="Precedent and Neutral Citation Inspector"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-4 border-b border-[var(--border-hairline)]">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-burgundy)] mb-1">
            Phase 05 · Precedent &amp; Citation Inspection Workbench (M10)
          </p>
          <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
            Neutral Citation Format Validator &amp; Courtroom Verification Checklist
          </h2>
          <p className="text-xs text-[var(--ink-secondary)] mt-1 leading-relaxed">
            Inspect Indian Neutral Citation structure (<span className="font-mono-legal">YYYY:INSC:NNNN</span> or <span className="font-mono-legal">YYYY:PHHC:NNNNNN</span>) and complete the 6-point advocate verification protocol before handing up any precedent in court. Format recognition is not legal verification. Manual checks do not establish binding authority or subsequent treatment.
          </p>
        </div>
        <span className="text-xs font-mono-legal text-[var(--ink-muted)] shrink-0">
          Checklist: {completedCount}/{PRECEDENT_INSPECTION_CHECKLIST.length} checked
        </span>
        <Link className="text-sm underline text-[var(--link-color)]" href="/precedents">Precedent Library &amp; Source Registry</Link>
      </div>

      {/* Neutral Citation Structural Parser */}
      <div className="space-y-3">
        <form onSubmit={handleInspect} className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            suppressHydrationWarning
            maxLength={180}
            value={citationInput}
            onChange={handleCitationChange}
            aria-label="Enter Indian Neutral Citation or Law Reporter citation to inspect"
            placeholder="e.g., 2024:INSC:0001 or 2025:PHHC:000123 or 2024 (2) RCR (Criminal) 100"
            className="flex-1 px-3.5 py-2.5 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
          />
          <button
            type="submit"
            suppressHydrationWarning
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-semibold bg-[var(--accent-navy)] text-white hover:opacity-95 whitespace-nowrap"
          >
            <SearchCheck className="w-4 h-4" aria-hidden="true" />
            <span>Inspect Citation Format</span>
          </button>
        </form>

        {result && (
          <div role="status" className="p-4 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-mono-legal font-semibold text-[var(--accent-burgundy)]">
                {result.formatLabel}
                {result.year ? ` · Year ${result.year}` : ''}
              </p>
              <a
                href={result.officialVerifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--link-color)] hover:underline"
              >
                <span>Verify Live on {result.officialPortalName}</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
            <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
              {result.guidanceNote}
            </p>
          </div>
        )}
      </div>

      {/* 6-Point Courtroom Precedent Inspection Checklist */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <Scale className="w-4 h-4 text-[var(--accent-burgundy)]" aria-hidden="true" />
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-primary)]">
            6-Point Courtroom Precedent Readiness Protocol
          </h3>
        </div>

        {!canCheck && (
          <p className="text-xs text-[var(--ink-secondary)]">Inspect a recognized citation format before recording manual checks.</p>
        )}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {PRECEDENT_INSPECTION_CHECKLIST.map((step) => {
            const done = Boolean(checkedSteps[step.id]);
            return (
              <button
                key={step.id}
                type="button"
                aria-pressed={done}
                disabled={!canCheck}
                onClick={() => toggleStep(step.id)}
                className={`text-left p-3.5 border transition-colors flex items-start gap-3 disabled:opacity-60 disabled:cursor-not-allowed ${
                  done
                    ? 'border-[var(--accent-navy)] bg-[var(--bg-canvas)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)]/50 hover:border-[var(--accent-burgundy)]'
                }`}
              >
                {done ? (
                  <CheckSquare
                    className="w-4 h-4 text-[var(--accent-navy)] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                ) : (
                  <Square
                    className="w-4 h-4 text-[var(--ink-muted)] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                )}
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-[var(--ink-primary)]">
                    {step.stepNumber}. {language === 'pa' ? step.titlePa : step.title}
                  </p>
                  {language === 'bilingual' && (
                    <p lang="pa" className="font-gurmukhi text-[11px] text-[var(--link-color)]">
                      {step.titlePa}
                    </p>
                  )}
                  <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                    {step.checkQuestion}
                  </p>
                  <p className="text-[11px] font-mono-legal text-[var(--ink-muted)]">
                    Basis: {step.statutoryBasis}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
