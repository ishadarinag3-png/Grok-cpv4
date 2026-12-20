'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  FileSearch,
  ShieldAlert,
  Lock,
  Scale,
  BookOpen,
  FileSignature,
  AlertTriangle,
  CheckCircle2,
  Languages,
  ClipboardCheck,
  ChevronDown,
  ChevronUp,
  RotateCcw,
} from 'lucide-react';
import { useAcademy } from '@/components/AcademyProvider';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import {
  ANALYSIS_DISCLAIMER,
  CATEGORY_LABELS,
  CONTRADICTION_CATEGORIES,
  FICTIONAL_CASE_DOSSIERS,
  PUNJABI_CRIMINAL_GLOSSARY,
  SEVERITY_LABELS,
  analyzeCaseContradictions,
  formatAnalysisText,
  type ContradictionBriefExport,
  type ContradictionCategory,
  type ContradictionSeverity,
} from '@/lib/fir-evidence-analysis';
import type { LanguageMode } from '@/lib/legal-data';

const LANG_OPTIONS: Array<{ id: LanguageMode; label: string }> = [
  { id: 'en', label: 'EN' },
  { id: 'pa', label: 'ਪੰਜਾਬੀ' },
  { id: 'hi', label: 'हिन्दी' },
  { id: 'bilingual', label: 'EN+PA' },
];

function getSeverityBadgeClass(severity: ContradictionSeverity): string {
  if (severity === 'high') {
    return 'border-red-700/40 bg-red-50 text-red-900 dark:bg-red-950/50 dark:text-red-200';
  }
  if (severity === 'medium') {
    return 'border-amber-700/40 bg-amber-50 text-amber-900 dark:bg-amber-950/50 dark:text-amber-200';
  }
  return 'border-sky-700/40 bg-sky-50 text-sky-900 dark:bg-sky-950/50 dark:text-sky-200';
}

export function FirEvidenceAnalysisClient() {
  const { language: academyLanguage } = useAcademy();
  const [localLanguage, setLocalLanguage] = useState<LanguageMode | null>(null);
  const lang: LanguageMode = localLanguage ?? academyLanguage;

  const [selectedDossierId, setSelectedDossierId] = useState<string>(FICTIONAL_CASE_DOSSIERS[0].id);
  const [selectedCategory, setSelectedCategory] = useState<ContradictionCategory | 'all'>('all');
  const [selectedSeverity, setSelectedSeverity] = useState<ContradictionSeverity | 'all'>('all');
  const [customNote, setCustomNote] = useState<string>('');
  const [showGlossary, setShowGlossary] = useState<boolean>(false);
  const [briefPreview, setBriefPreview] = useState<ContradictionBriefExport | null>(null);
  const [exportLoading, setExportLoading] = useState<boolean>(false);
  const [exportError, setExportError] = useState<string | null>(null);

  const dossier = useMemo(
    () => FICTIONAL_CASE_DOSSIERS.find((d) => d.id === selectedDossierId) ?? FICTIONAL_CASE_DOSSIERS[0],
    [selectedDossierId]
  );

  const analysis = useMemo(
    () =>
      analyzeCaseContradictions(dossier, {
        category: selectedCategory,
        severity: selectedSeverity,
        customNote,
      }),
    [dossier, selectedCategory, selectedSeverity, customNote]
  );

  const handleGenerateBriefPreview = async () => {
    setExportLoading(true);
    setExportError(null);
    try {
      const res = await fetch('/api/fir-evidence-analysis', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          dossierId: dossier.id,
          category: selectedCategory,
          severity: selectedSeverity,
          customNote,
          includeBriefExport: true,
          language: lang,
        }),
      });
      const payload = (await res.json()) as {
        ok?: boolean;
        briefExport?: ContradictionBriefExport;
        errors?: string[];
      };
      if (!res.ok || !payload.ok || !payload.briefExport) {
        setExportError(payload.errors?.join(' ') || 'Unable to generate brief export preview.');
        return;
      }
      setBriefPreview(payload.briefExport);
    } catch {
      setExportError('Network error while generating non-filing-ready brief preview.');
    } finally {
      setExportLoading(false);
    }
  };

  return (
    <div className="min-w-0 max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
      <Breadcrumbs
        parentHref="/evidence-workbench"
        parentLabel="Evidence Workbench"
        items={[
          { label: 'Home', href: '/' },
          { label: 'Evidence Workbench', href: '/evidence-workbench' },
          { label: 'FIR & Evidence Analysis (Phase 58–59)' },
        ]}
      />

      <section className="rounded-2xl border border-[var(--border-ornamental)] bg-[var(--bg-surface)] p-5 sm:p-6 shadow-sm space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
          <div className="min-w-0 space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-700/40 bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-950 dark:bg-amber-950/50 dark:text-amber-200">
                <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
                {formatAnalysisText(dossier.syntheticBadge, lang)}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-ornamental)] bg-[var(--bg-elevated)] px-2.5 py-1 text-xs font-medium text-[var(--ink-secondary)]">
                <Lock className="w-3.5 h-3.5 shrink-0" />
                Memory-Only · No Unencrypted localStorage
              </span>
              <span className="inline-flex items-center rounded-full border border-[var(--border-ornamental)] bg-[var(--bg-elevated)] px-2.5 py-1 text-xs font-medium text-[var(--ink-secondary)]">
                Stage: {dossier.editorialStage} · {dossier.verificationStatus}
              </span>
            </div>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[var(--ink-primary)] tracking-tight break-words">
              FIR, Charge-Sheet &amp; Evidence Contradiction Analysis
            </h1>
            <p className="text-sm text-[var(--ink-secondary)] leading-relaxed break-words">
              {formatAnalysisText(ANALYSIS_DISCLAIMER, lang)}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 shrink-0" role="group" aria-label="Language mode">
            {LANG_OPTIONS.map((opt) => {
              const active = lang === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setLocalLanguage(opt.id)}
                  className={[
                    'px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer',
                    active
                      ? 'bg-[var(--ink-primary)] text-[var(--bg-canvas)] border-[var(--ink-primary)]'
                      : 'bg-[var(--bg-elevated)] text-[var(--ink-primary)] border-[var(--border-ornamental)] hover:border-[var(--ink-primary)]',
                  ].join(' ')}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[var(--border-hairline)]">
          <Link
            href="/evidence-workbench"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-ornamental)] bg-[var(--bg-elevated)] px-3 py-1.5 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--ink-primary)] transition-colors"
          >
            <Scale className="w-3.5 h-3.5 shrink-0" />
            Evidence Workbench (BSA &amp; IEA)
          </Link>
          <Link
            href="/law-comparison"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-ornamental)] bg-[var(--bg-elevated)] px-3 py-1.5 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--ink-primary)] transition-colors"
          >
            <BookOpen className="w-3.5 h-3.5 shrink-0" />
            BNS/BNSS/BSA Comparison (Phase 41)
          </Link>
          <Link
            href="/drafting-studio"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-ornamental)] bg-[var(--bg-elevated)] px-3 py-1.5 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--ink-primary)] transition-colors"
          >
            <FileSignature className="w-3.5 h-3.5 shrink-0" />
            Drafting Studio (Phase 56)
          </Link>
          <button
            type="button"
            onClick={() => setShowGlossary((prev) => !prev)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--ink-primary)] bg-[var(--ink-primary)] px-3 py-1.5 text-xs font-semibold text-[var(--bg-canvas)] hover:opacity-90 transition-opacity cursor-pointer"
          >
            <Languages className="w-3.5 h-3.5 shrink-0" />
            {showGlossary ? 'Hide Punjabi-English Glossary' : 'Punjabi-English Criminal Glossary'}
            {showGlossary ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        </div>
      </section>

      {showGlossary && (
        <section
          aria-label="Punjabi-English Criminal Practice Glossary"
          className="rounded-2xl border border-[var(--border-ornamental)] bg-[var(--bg-surface)] p-5 space-y-4"
        >
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-serif text-lg font-bold text-[var(--ink-primary)]">
              Punjabi-English Criminal Practice Glossary (ਰਪਟ · ਚਾਲਾਨ · ਮੌਕਾ ਨਕਸ਼ਾ · ਬਰਾਮਦਗੀ ਮੀਮੋ)
            </h2>
            <span className="text-xs font-medium text-[var(--ink-secondary)]">
              {PUNJABI_CRIMINAL_GLOSSARY.length} Core Terms
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {PUNJABI_CRIMINAL_GLOSSARY.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-3.5 space-y-1.5 min-w-0"
              >
                <div className="font-semibold text-sm text-[var(--ink-primary)] break-words">
                  {formatAnalysisText(item.term, lang)}
                </div>
                <p className="text-xs text-[var(--ink-secondary)] leading-relaxed break-words">
                  {formatAnalysisText(item.meaning, lang)}
                </p>
                <p className="text-xs font-medium text-[var(--ink-primary)] pt-1 border-t border-[var(--border-hairline)] break-words">
                  Practice Cue: {formatAnalysisText(item.practiceTip, lang)}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="space-y-3" aria-label="Select fictional training dossier">
        <h2 className="font-serif text-lg font-bold text-[var(--ink-primary)]">
          1. Select Fictional Punjab Training Dossier
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {FICTIONAL_CASE_DOSSIERS.map((d) => {
            const active = d.id === dossier.id;
            return (
              <button
                key={d.id}
                type="button"
                onClick={() => {
                  setSelectedDossierId(d.id);
                  setBriefPreview(null);
                  setExportError(null);
                }}
                className={[
                  'text-left rounded-xl border p-4 transition-all cursor-pointer min-w-0',
                  active
                    ? 'border-[var(--ink-primary)] bg-[var(--bg-surface)] ring-2 ring-[var(--ink-primary)]/20'
                    : 'border-[var(--border-ornamental)] bg-[var(--bg-elevated)] hover:border-[var(--ink-primary)]',
                ].join(' ')}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                    {d.firSummary.syntheticFirNumber}
                  </span>
                  <span className="text-[11px] font-semibold rounded-full px-2 py-0.5 bg-[var(--bg-canvas)] border border-[var(--border-hairline)] text-[var(--ink-secondary)]">
                    {d.baselineDiscrepancies.length} Baseline Flags
                  </span>
                </div>
                <div className="font-serif font-bold text-base text-[var(--ink-primary)] break-words">
                  {formatAnalysisText(d.title, lang)}
                </div>
                <div className="text-xs text-[var(--ink-secondary)] mt-1 break-words">
                  {formatAnalysisText(d.courtForum, lang)}
                </div>
                <div className="text-xs text-[var(--ink-muted)] mt-1.5 break-words">
                  {formatAnalysisText(d.practiceFocus, lang)}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      <section className="space-y-3" aria-label="Side-by-side case dossier excerpts">
        <h2 className="font-serif text-lg font-bold text-[var(--ink-primary)]">
          2. Side-by-Side Case File Excerpts (FIR · Challan · Witness · Recovery &amp; Electronic Log)
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="rounded-xl border border-[var(--border-ornamental)] bg-[var(--bg-surface)] p-4 space-y-2.5 min-w-0">
            <div className="flex items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-2">
              <h3 className="font-serif font-bold text-base text-[var(--ink-primary)]">
                FIR Excerpt ({dossier.firSummary.syntheticFirNumber})
              </h3>
              <span className="text-xs font-semibold text-red-800 dark:text-red-300">
                Delay: {dossier.firSummary.delayHours}h
              </span>
            </div>
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              <div>
                <dt className="text-[var(--ink-muted)]">Police Station</dt>
                <dd className="font-semibold text-[var(--ink-primary)] break-words">
                  {formatAnalysisText(dossier.firSummary.policeStation, lang)}
                </dd>
              </div>
              <div>
                <dt className="text-[var(--ink-muted)]">Lodging Time</dt>
                <dd className="font-semibold text-[var(--ink-primary)]">{dossier.firSummary.lodgingTime}</dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-[var(--ink-muted)]">Alleged Occurrence</dt>
                <dd className="font-semibold text-[var(--ink-primary)] break-words">
                  {dossier.firSummary.allegedOccurrenceWindow}
                </dd>
              </div>
            </dl>
            <p className="text-xs text-[var(--ink-secondary)] leading-relaxed break-words">
              {formatAnalysisText(dossier.firSummary.informantVersion, lang)}
            </p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {dossier.firSummary.sectionsInvoked.map((sec) => (
                <span
                  key={sec}
                  className="text-[11px] font-medium px-2 py-0.5 rounded bg-[var(--bg-elevated)] border border-[var(--border-hairline)] text-[var(--ink-primary)]"
                >
                  {sec}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-[var(--border-ornamental)] bg-[var(--bg-surface)] p-4 space-y-2.5 min-w-0">
            <div className="flex items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-2">
              <h3 className="font-serif font-bold text-base text-[var(--ink-primary)]">
                Police Charge-Sheet / Challan ({dossier.chargeSheetSummary.syntheticChallanNumber})
              </h3>
              <span className="text-xs font-medium text-[var(--ink-secondary)]">
                Filed: {dossier.chargeSheetSummary.filingDate}
              </span>
            </div>
            <p className="text-xs text-[var(--ink-secondary)] leading-relaxed break-words">
              {formatAnalysisText(dossier.chargeSheetSummary.timelineNotes, lang)}
            </p>
            <div className="space-y-1.5">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                Challan Witness List
              </div>
              <ul className="space-y-1 text-xs">
                {dossier.chargeSheetSummary.witnessList.map((w) => (
                  <li
                    key={w.code}
                    className="flex flex-wrap items-center justify-between gap-1 rounded-lg bg-[var(--bg-elevated)] px-2.5 py-1.5 border border-[var(--border-hairline)]"
                  >
                    <span className="font-semibold text-[var(--ink-primary)]">
                      {w.code}: {formatAnalysisText(w.role, lang)}
                    </span>
                    <span className="text-[11px] text-[var(--ink-secondary)]">{w.status}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-xl border border-[var(--border-ornamental)] bg-[var(--bg-surface)] p-4 space-y-3 min-w-0">
            <h3 className="font-serif font-bold text-base text-[var(--ink-primary)] border-b border-[var(--border-hairline)] pb-2">
              Witness Statements (BNSS s. 180 / CrPC s. 161 Excerpts)
            </h3>
            {dossier.witnessStatements.map((ws) => (
              <div
                key={ws.id}
                className="rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-hairline)] p-3 space-y-1.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-1 text-xs">
                  <span className="font-bold text-[var(--ink-primary)]">{ws.witnessCode}</span>
                  <span className="text-[var(--ink-muted)]">
                    {ws.provisionRef} · {ws.recordedDate}
                  </span>
                </div>
                <p className="text-xs text-[var(--ink-secondary)] leading-relaxed break-words">
                  {formatAnalysisText(ws.statementExcerpt, lang)}
                </p>
                <p className="text-xs font-medium text-amber-900 dark:text-amber-300 break-words">
                  Comparison Note: {formatAnalysisText(ws.firComparisonNote, lang)}
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-[var(--border-ornamental)] bg-[var(--bg-surface)] p-4 space-y-3 min-w-0">
            <h3 className="font-serif font-bold text-base text-[var(--ink-primary)] border-b border-[var(--border-hairline)] pb-2">
              Recovery Memo &amp; Electronic Evidence Log (BSA ss. 23 &amp; 62–63)
            </h3>
            {dossier.recoveryAndElectronicLog.map((item) => (
              <div
                key={item.id}
                className="rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-hairline)] p-3 space-y-1.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-1 text-xs">
                  <span className="font-bold text-[var(--ink-primary)]">{item.exhibitCode}</span>
                  <span className="text-[var(--ink-muted)]">{item.recordedTimeAndPlace}</span>
                </div>
                <div className="text-xs font-semibold text-[var(--ink-primary)] break-words">
                  {formatAnalysisText(item.title, lang)}
                </div>
                <p className="text-xs text-[var(--ink-secondary)] break-words">
                  Seal / Hash: {formatAnalysisText(item.hashOrSealStatus, lang)}
                </p>
                <p className="text-xs font-medium text-red-900 dark:text-red-300 break-words">
                  Certificate Check: {formatAnalysisText(item.certificateStatus, lang)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-[var(--border-ornamental)] bg-[var(--bg-surface)] p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-center gap-2">
            <FileSearch className="w-5 h-5 text-[var(--ink-primary)] shrink-0" />
            <h2 className="font-serif text-lg font-bold text-[var(--ink-primary)]">
              3. Deterministic Contradiction &amp; Gap Matrix ({analysis.contradictions.length} of{' '}
              {analysis.totalFindingsBeforeFilter})
            </h2>
          </div>
          {(selectedCategory !== 'all' || selectedSeverity !== 'all' || customNote.trim()) && (
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all');
                setSelectedSeverity('all');
                setCustomNote('');
              }}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--ink-primary)] hover:underline cursor-pointer self-start sm:self-auto"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Filters
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <span className="text-xs font-semibold text-[var(--ink-secondary)] block">
              Filter by Discrepancy Category
            </span>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setSelectedCategory('all')}
                className={[
                  'px-2.5 py-1 rounded-lg text-xs font-semibold border cursor-pointer',
                  selectedCategory === 'all'
                    ? 'bg-[var(--ink-primary)] text-[var(--bg-canvas)] border-[var(--ink-primary)]'
                    : 'bg-[var(--bg-elevated)] text-[var(--ink-primary)] border-[var(--border-ornamental)]',
                ].join(' ')}
              >
                All ({analysis.totalFindingsBeforeFilter})
              </button>
              {CONTRADICTION_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={[
                    'px-2.5 py-1 rounded-lg text-xs font-semibold border cursor-pointer',
                    selectedCategory === cat
                      ? 'bg-[var(--ink-primary)] text-[var(--bg-canvas)] border-[var(--ink-primary)]'
                      : 'bg-[var(--bg-elevated)] text-[var(--ink-primary)] border-[var(--border-ornamental)]',
                  ].join(' ')}
                >
                  {formatAnalysisText(CATEGORY_LABELS[cat], lang)} ({analysis.categoryCounts[cat]})
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <span className="text-xs font-semibold text-[var(--ink-secondary)] block">
              Filter by Severity
            </span>
            <div className="flex flex-wrap gap-1.5">
              {(['all', 'high', 'medium', 'check'] as const).map((sev) => (
                <button
                  key={sev}
                  type="button"
                  onClick={() => setSelectedSeverity(sev)}
                  className={[
                    'px-2.5 py-1 rounded-lg text-xs font-semibold border cursor-pointer',
                    selectedSeverity === sev
                      ? 'bg-[var(--ink-primary)] text-[var(--bg-canvas)] border-[var(--ink-primary)]'
                      : 'bg-[var(--bg-elevated)] text-[var(--ink-primary)] border-[var(--border-ornamental)]',
                  ].join(' ')}
                >
                  {sev === 'all'
                    ? 'All Severities'
                    : formatAnalysisText(SEVERITY_LABELS[sev], lang) + ' (' + analysis.severityCounts[sev] + ')'}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-1.5 pt-2 border-t border-[var(--border-hairline)]">
          <label
            htmlFor="custom-practice-note"
            className="text-xs font-semibold text-[var(--ink-primary)] block"
          >
            Add Synthetic Practice Observation (Memory-Only — Never Stored in localStorage)
          </label>
          <input
            id="custom-practice-note"
            type="text"
            value={customNote}
            onChange={(e) => setCustomNote(e.target.value)}
            placeholder="e.g., Check CCTV hash value under BSA 63 and 4-day FIR delay in DDR..."
            className="w-full rounded-lg border border-[var(--border-ornamental)] bg-[var(--bg-canvas)] px-3 py-2 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--ink-primary)]/30"
          />
        </div>

        <div className="space-y-3">
          {analysis.contradictions.length === 0 ? (
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6 text-center text-sm text-[var(--ink-secondary)]">
              No discrepancies match the selected category and severity filter.
            </div>
          ) : (
            analysis.contradictions.map((item) => (
              <article
                key={item.id}
                className="rounded-xl border border-[var(--border-ornamental)] bg-[var(--bg-elevated)] p-4 space-y-2.5 min-w-0"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={[
                      'inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-bold',
                      getSeverityBadgeClass(item.severity),
                    ].join(' ')}
                  >
                    <AlertTriangle className="w-3 h-3 shrink-0" />
                    {formatAnalysisText(SEVERITY_LABELS[item.severity], lang)}
                  </span>
                  <span className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--ink-primary)]">
                    {formatAnalysisText(CATEGORY_LABELS[item.category], lang)}
                  </span>
                  {item.isCustomNoteFinding && (
                    <span className="rounded-full border border-emerald-700/40 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200">
                      Session Practice Note
                    </span>
                  )}
                </div>

                <h3 className="font-serif text-base font-bold text-[var(--ink-primary)] break-words">
                  {formatAnalysisText(item.title, lang)}
                </h3>
                <p className="text-sm text-[var(--ink-secondary)] leading-relaxed break-words">
                  {formatAnalysisText(item.summary, lang)}
                </p>

                <div className="flex flex-wrap items-center gap-1.5 text-xs">
                  <span className="font-semibold text-[var(--ink-muted)]">Source Refs:</span>
                  {item.sourceExcerptRefs.map((ref) => (
                    <span
                      key={ref}
                      className="rounded bg-[var(--bg-surface)] border border-[var(--border-hairline)] px-2 py-0.5 text-[var(--ink-primary)]"
                    >
                      {ref}
                    </span>
                  ))}
                </div>

                <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3 space-y-1">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--ink-muted)]">
                    Cross-Examination Preparation Prompts
                  </div>
                  <ul className="list-disc pl-4 space-y-1 text-xs text-[var(--ink-primary)]">
                    {(lang === 'pa'
                      ? item.crossExaminationPrompts.pa
                      : lang === 'hi'
                      ? item.crossExaminationPrompts.hi
                      : item.crossExaminationPrompts.en
                    ).map((prompt) => (
                      <li key={prompt} className="break-words">
                        {prompt}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  {item.linkedStatutoryMappingIds.map((mapId) => {
                    const mapping = analysis.linkedMappings.find((m) => m.id === mapId);
                    if (!mapping) return null;
                    return (
                      <Link
                        key={mapId}
                        href="/law-comparison"
                        className="inline-flex items-center gap-1 rounded-md border border-[var(--border-ornamental)] bg-[var(--bg-surface)] px-2.5 py-1 text-[11px] font-semibold text-[var(--ink-primary)] hover:border-[var(--ink-primary)]"
                      >
                        <BookOpen className="w-3 h-3 shrink-0" />
                        {mapping.newProvisions.map((p) => p.label).join(', ')} ↔{' '}
                        {mapping.legacyProvisions.map((p) => p.label).join(', ')}
                      </Link>
                    );
                  })}
                </div>
              </article>
            ))
          )}
        </div>
      </section>

      <section className="rounded-2xl border border-[var(--border-ornamental)] bg-[var(--bg-surface)] p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="space-y-1">
            <h2 className="font-serif text-lg font-bold text-[var(--ink-primary)]">
              4. Non-Filing-Ready Contradiction Checklist Preview
            </h2>
            <p className="text-xs text-[var(--ink-secondary)]">
              Server-validated through <code className="font-mono">evaluateBriefExportReadiness</code> — always
              enforces <code className="font-mono">filingReady: false</code> with mandatory advocate verification.
            </p>
          </div>
          <button
            type="button"
            disabled={exportLoading}
            onClick={handleGenerateBriefPreview}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--ink-primary)] bg-[var(--ink-primary)] px-4 py-2.5 text-xs font-bold text-[var(--bg-canvas)] hover:opacity-90 disabled:opacity-60 transition-opacity cursor-pointer shrink-0"
          >
            <ClipboardCheck className="w-4 h-4 shrink-0" />
            {exportLoading ? 'Compiling Checklist...' : 'Generate Brief Export Preview (Non-Filing)'}
          </button>
        </div>

        {exportError && (
          <div
            role="alert"
            className="rounded-lg border border-red-700/40 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-900"
          >
            {exportError}
          </div>
        )}

        {briefPreview && (
          <div className="rounded-xl border border-amber-700/40 bg-[var(--bg-elevated)] p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-950 dark:bg-amber-950/60 dark:text-amber-200">
                <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
                filingReady: {String(briefPreview.readiness.filingReady)} · Advocate Verification Mandatory
              </span>
              <span className="text-xs text-[var(--ink-muted)]">
                Excluded Draft Items: {briefPreview.readiness.excludedUnverifiedIds.length}
              </span>
            </div>

            <p className="text-xs font-semibold text-amber-950 dark:text-amber-200 break-words">
              {briefPreview.readiness.disclaimer}
            </p>

            <div className="space-y-1">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--ink-muted)]">
                Mandatory Advocate Checklist
              </div>
              <ul className="space-y-1 text-xs text-[var(--ink-primary)]">
                {briefPreview.readiness.mandatoryChecklist.map((step) => (
                  <li key={step} className="flex items-start gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[var(--ink-secondary)]" />
                    <span className="break-words">{step}</span>
                  </li>
                ))}
              </ul>
            </div>

            <pre className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3 text-xs text-[var(--ink-primary)] whitespace-pre-wrap break-words overflow-x-auto max-h-72">
              {briefPreview.summaryText}
            </pre>
          </div>
        )}
      </section>
    </div>
  );
}
