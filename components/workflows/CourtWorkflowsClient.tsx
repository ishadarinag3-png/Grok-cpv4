'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowUpRight,
  BellRing,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  ClipboardCheck,
  FileSignature,
  GitBranch,
  Languages,
  Layers,
  Printer,
  Scale,
  ShieldCheck,
} from 'lucide-react';
import {
  COURT_WORKFLOWS_ALERTS_POLICY,
  COURT_WORKFLOWS_DISCLAIMER,
  DEFAULT_CITATION_ALERT_RULES,
  PUNJAB_COURT_WORKFLOWS,
  compileCourtWorkflowChecklist,
  evaluateCitationAlertRule,
  formatWorkflowText,
  type AlertCadence,
  type AlertTargetType,
  type CitationAlertEvaluationSuccess,
  type CompiledWorkflowSuccess,
  type CourtWorkflowId,
  type WorkflowLanguageMode,
} from '@/lib/court-workflows-alerts';
import type { LegalUpdateCourt } from '@/lib/punjab-legal-updates';

const LANGUAGE_OPTIONS: ReadonlyArray<{ id: WorkflowLanguageMode; label: string }> = [
  { id: 'en', label: 'English' },
  { id: 'pa', label: 'ਪੰਜਾਬੀ' },
  { id: 'hi', label: 'हिन्दी' },
  { id: 'en-pa', label: 'EN + PA' },
];

export function CourtWorkflowsClient() {
  const [language, setLanguage] = useState<WorkflowLanguageMode>('en');
  const [selectedWorkflowId, setSelectedWorkflowId] = useState<CourtWorkflowId>(
    'anticipatory-bail-bnss-482'
  );
  const [checkedByWorkflow, setCheckedByWorkflow] = useState<Record<string, string[]>>({
    'anticipatory-bail-bnss-482': ['ab-step-1'],
  });

  // Compiled outline state (updated via live POST /api/court-workflows or local compile)
  const [serverCompiled, setServerCompiled] = useState<CompiledWorkflowSuccess | null>(null);
  const [compileStatusMsg, setCompileStatusMsg] = useState<string>('');
  const [compiling, setCompiling] = useState(false);

  // Phase 44 — Citation & Statutory Alert Evaluator state
  const [alertTargetType, setAlertTargetType] = useState<AlertTargetType>('statute');
  const [alertQuery, setAlertQuery] = useState<string>('BNSS 482');
  const [alertCadence, setAlertCadence] = useState<AlertCadence>('daily');
  const [alertCourtFilter, setAlertCourtFilter] = useState<LegalUpdateCourt | 'all'>('all');
  const [alertResult, setAlertResult] = useState<CitationAlertEvaluationSuccess | null>(() => {
    const initial = evaluateCitationAlertRule(DEFAULT_CITATION_ALERT_RULES[0]);
    return initial.ok ? initial : null;
  });
  const [alertError, setAlertError] = useState<string>('');
  const [evaluatingAlert, setEvaluatingAlert] = useState(false);

  const activeWorkflow = useMemo(
    () =>
      PUNJAB_COURT_WORKFLOWS.find((w) => w.id === selectedWorkflowId) ??
      PUNJAB_COURT_WORKFLOWS[0],
    [selectedWorkflowId]
  );

  const activeCheckedIds = useMemo(
    () => checkedByWorkflow[activeWorkflow.id] ?? [],
    [checkedByWorkflow, activeWorkflow.id]
  );

  const liveLocalCompiled = useMemo(() => {
    const res = compileCourtWorkflowChecklist(activeWorkflow.id, activeCheckedIds, {
      language,
    });
    return res.ok ? res : null;
  }, [activeWorkflow.id, activeCheckedIds, language]);

  const displayedCompiled =
    serverCompiled && serverCompiled.workflow.id === activeWorkflow.id
      ? serverCompiled
      : liveLocalCompiled;

  function toggleStep(stepId: string) {
    setServerCompiled(null);
    setCompileStatusMsg('');
    setCheckedByWorkflow((prev) => {
      const current = prev[activeWorkflow.id] ?? [];
      const next = current.includes(stepId)
        ? current.filter((id) => id !== stepId)
        : [...current, stepId];
      return { ...prev, [activeWorkflow.id]: next };
    });
  }

  async function handleCompileWorkflow() {
    setCompiling(true);
    setCompileStatusMsg('');
    try {
      const res = await fetch('/api/court-workflows', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'compile_workflow',
          workflowId: activeWorkflow.id,
          checkedStepIds: activeCheckedIds,
          language,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setCompileStatusMsg(
          Array.isArray(data.errors) ? data.errors.join(' ') : 'Compilation rejected.'
        );
      } else {
        setServerCompiled(data.compiled as CompiledWorkflowSuccess);
        setCompileStatusMsg(
          'Server-verified non-filing-ready outline compiled (FILING-READY: FALSE).'
        );
      }
    } catch {
      setCompileStatusMsg('Network error while compiling workflow checklist.');
    } finally {
      setCompiling(false);
    }
  }

  async function handleEvaluateAlert(override?: {
    id?: string;
    targetType?: AlertTargetType;
    watchQuery?: string;
    cadence?: AlertCadence;
    courtFilter?: LegalUpdateCourt | 'all';
  }) {
    const targetType = override?.targetType ?? alertTargetType;
    const watchQuery = override?.watchQuery ?? alertQuery;
    const cadence = override?.cadence ?? alertCadence;
    const courtFilter = override?.courtFilter ?? alertCourtFilter;

    if (override?.targetType) setAlertTargetType(override.targetType);
    if (override?.watchQuery) setAlertQuery(override.watchQuery);
    if (override?.cadence) setAlertCadence(override.cadence);
    if (override?.courtFilter) setAlertCourtFilter(override.courtFilter);

    setEvaluatingAlert(true);
    setAlertError('');
    try {
      const res = await fetch('/api/court-workflows', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'evaluate_alert',
          rule: {
            id: override?.id ?? 'ui-custom-watch',
            targetType,
            watchQuery,
            cadence,
            courtFilter,
          },
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setAlertError(
          Array.isArray(data.errors) ? data.errors.join(' ') : 'Watch rule rejected.'
        );
      } else {
        setAlertResult(data.evaluation as CitationAlertEvaluationSuccess);
      }
    } catch {
      setAlertError('Network error while evaluating citation alert rule.');
    } finally {
      setEvaluatingAlert(false);
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
      {/* Header */}
      <header className="border-b-2 border-[var(--border-ornamental)] pb-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold uppercase tracking-wider bg-[var(--accent-burgundy)] text-white">
              <ClipboardCheck className="w-3.5 h-3.5" aria-hidden="true" />
              Phase 44 &amp; 62
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold uppercase tracking-wider border border-[var(--border-ornamental)] bg-[var(--bg-subtle)] text-[var(--ink-primary)]">
              {COURT_WORKFLOWS_ALERTS_POLICY.demoDataBadge}
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold uppercase tracking-wider border border-[var(--accent-burgundy)] text-[var(--accent-burgundy)] bg-[var(--bg-surface)]">
              FILING-READY: FALSE
            </span>
          </div>

          <div
            role="group"
            aria-label="Language mode selector"
            className="inline-flex flex-wrap items-center gap-1 border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1"
          >
            <Languages className="w-4 h-4 text-[var(--ink-muted)] mx-1.5" aria-hidden="true" />
            {LANGUAGE_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setLanguage(opt.id)}
                aria-pressed={language === opt.id}
                className={`px-2.5 py-1 text-xs font-semibold transition-colors min-h-[32px] ${
                  language === opt.id
                    ? 'bg-[var(--accent-burgundy)] text-white'
                    : 'text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[var(--ink-primary)]">
            {language === 'pa'
              ? 'ਸਾਈਟੇਸ਼ਨ ਅਲਰਟ ਅਤੇ ਪੰਜਾਬ ਅਦਾਲਤੀ ਪ੍ਰਕਿਰਿਆ ਚੈੱਕਲਿਸਟਾਂ'
              : language === 'hi'
                ? 'साइटेशन अलर्ट एवं पंजाब न्यायालय प्रक्रिया चेकलिस्ट'
                : language === 'en-pa'
                  ? 'Citation Alerts & Punjab Court Workflows — ਸਾਈਟੇਸ਼ਨ ਅਲਰਟ ਅਤੇ ਅਦਾਲਤੀ ਪ੍ਰਕਿਰਿਆਵਾਂ'
                  : 'Case Citation Alerts & Punjab Court Procedure Workflows'}
          </h1>
          <p className="text-sm text-[var(--ink-secondary)] max-w-4xl leading-relaxed">
            {formatWorkflowText(COURT_WORKFLOWS_DISCLAIMER, language)}
          </p>
        </div>

        {/* Cross-links */}
        <nav aria-label="Related practice tools" className="flex flex-wrap gap-2 pt-1">
          {[
            { href: '/drafting-studio', label: 'Drafting Studio (Phase 56)', icon: FileSignature },
            { href: '/precedent-intelligence', label: 'Precedent Intelligence (Phase 43)', icon: GitBranch },
            { href: '/advocate-diary', label: 'Advocate Diary (Phase 57)', icon: CalendarDays },
            { href: '/practice-hub', label: 'Unified Search & Hubs (Phase 50–51)', icon: Layers },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--accent-burgundy)] hover:text-[var(--accent-burgundy)] transition-colors"
              >
                <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{item.label}</span>
                <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
              </Link>
            );
          })}
        </nav>
      </header>

      {/* Guardrail Strip */}
      <section
        aria-label="Legal verification and safety locks"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"
      >
        {[
          {
            label: 'Good-Law Lock',
            value: 'Prohibited (Evidence-Only)',
          },
          {
            label: 'Export Gate',
            value: 'FILING-READY: FALSE',
          },
          {
            label: 'Offline Storage',
            value: 'Non-Sensitive Watch Prefs Only',
          },
          {
            label: 'Commercial / Paid AI',
            value: 'Hard-Disabled (Local Deterministic)',
          },
        ].map((card) => (
          <div
            key={card.label}
            className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3"
          >
            <div className="text-[11px] uppercase tracking-wider font-semibold text-[var(--ink-muted)]">
              {card.label}
            </div>
            <div className="text-sm font-semibold text-[var(--ink-primary)] mt-0.5 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[var(--accent-burgundy)] shrink-0" aria-hidden="true" />
              <span>{card.value}</span>
            </div>
          </div>
        ))}
      </section>

      {/* PHASE 62 — PUNJAB COURT PROCEDURE WORKFLOW CHECKLISTS */}
      <section
        aria-labelledby="phase62-workflows-heading"
        className="border border-[var(--border-ornamental)] bg-[var(--bg-surface)] p-4 sm:p-6 space-y-5"
      >
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-burgundy)]">
              Phase 62 · Sangrur · Sunam · Punjab &amp; Haryana High Court
            </span>
            <h2
              id="phase62-workflows-heading"
              className="font-display text-xl font-bold text-[var(--ink-primary)] mt-1"
            >
              Punjab Criminal Procedure Workflow Checklists (5 Forums)
            </h2>
          </div>
          {displayedCompiled && (
            <div className="text-right">
              <div className="text-xs font-semibold text-[var(--ink-muted)] uppercase tracking-wider">
                Checklist Progress
              </div>
              <div className="text-lg font-bold text-[var(--accent-burgundy)]">
                {displayedCompiled.progress.completedCount} / {displayedCompiled.progress.totalSteps}{' '}
                ({displayedCompiled.progress.percentComplete}%)
              </div>
            </div>
          )}
        </div>

        {/* Workflow Selector */}
        <div
          role="tablist"
          aria-label="Punjab court procedural workflows"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-2.5"
        >
          {PUNJAB_COURT_WORKFLOWS.map((wf) => {
            const active = wf.id === activeWorkflow.id;
            return (
              <button
                key={wf.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setSelectedWorkflowId(wf.id);
                  setServerCompiled(null);
                  setCompileStatusMsg('');
                }}
                className={`text-left p-3 border transition-colors min-h-[44px] ${
                  active
                    ? 'border-[var(--accent-burgundy)] bg-[var(--accent-burgundy)] text-white'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--ink-primary)] hover:border-[var(--accent-burgundy)]'
                }`}
              >
                <div className="text-xs font-bold leading-snug">
                  {formatWorkflowText(wf.title, language)}
                </div>
                <div
                  className={`text-[11px] mt-1 ${
                    active ? 'text-white/90' : 'text-[var(--ink-muted)]'
                  }`}
                >
                  {wf.statuteAnchor}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Workflow Detail */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7 space-y-3">
            <div className="border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-3.5 space-y-1">
              <div className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-burgundy)]">
                {formatWorkflowText(activeWorkflow.courtVenue, language)}
              </div>
              <h3 className="font-display text-lg font-bold text-[var(--ink-primary)]">
                {formatWorkflowText(activeWorkflow.title, language)}
              </h3>
              <p className="text-sm text-[var(--ink-secondary)]">
                {formatWorkflowText(activeWorkflow.summary, language)}
              </p>
            </div>

            <div className="space-y-2.5">
              {activeWorkflow.steps.map((step) => {
                const checked = activeCheckedIds.includes(step.id);
                return (
                  <label
                    key={step.id}
                    className={`flex items-start gap-3 p-3.5 border cursor-pointer transition-colors ${
                      checked
                        ? 'border-[var(--accent-burgundy)] bg-[var(--bg-subtle)]'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--border-ornamental)]'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleStep(step.id)}
                      className="mt-1 h-4 w-4 accent-[var(--accent-burgundy)] shrink-0"
                    />
                    <div className="space-y-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-burgundy)]">
                          {formatWorkflowText(step.stage, language)}
                        </span>
                        {step.mandatory && (
                          <span className="text-[10px] font-semibold uppercase px-1.5 py-0.5 border border-[var(--border-ornamental)] text-[var(--ink-primary)]">
                            Mandatory
                          </span>
                        )}
                      </div>
                      <div className="text-sm font-semibold text-[var(--ink-primary)]">
                        {formatWorkflowText(step.title, language)}
                      </div>
                      <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                        {formatWorkflowText(step.detail, language)}
                      </p>
                      <div className="text-xs text-[var(--ink-muted)]">
                        <strong>Required Doc:</strong>{' '}
                        {formatWorkflowText(step.requiredDocument, language)}
                      </div>
                    </div>
                  </label>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={handleCompileWorkflow}
                disabled={compiling}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold bg-[var(--accent-burgundy)] text-white hover:opacity-95 disabled:opacity-60 min-h-[44px]"
              >
                <ClipboardCheck className="w-4 h-4" aria-hidden="true" />
                <span>
                  {compiling
                    ? 'Compiling Outline...'
                    : 'Compile Document-Pack Outline (FILING-READY: FALSE)'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold border border-[var(--border-ornamental)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)] min-h-[44px]"
              >
                <Printer className="w-4 h-4" aria-hidden="true" />
                <span>Print Checklist Outline</span>
              </button>
            </div>

            {compileStatusMsg && (
              <p
                role="status"
                className="text-xs font-semibold text-[var(--accent-burgundy)] bg-[var(--bg-subtle)] border border-[var(--border-ornamental)] px-3 py-2"
              >
                {compileStatusMsg}
              </p>
            )}
          </div>

          {/* Compiled Document-Pack Preview */}
          <div className="lg:col-span-5">
            {displayedCompiled && (
              <div className="border-2 border-[var(--border-ornamental)] bg-[var(--bg-subtle)] p-4 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-[var(--accent-burgundy)]">
                    Document-Pack Outline Preview
                  </span>
                  <span className="text-[11px] font-bold uppercase px-2 py-0.5 bg-[var(--accent-burgundy)] text-white">
                    FILING-READY: {String(displayedCompiled.documentPack.filingReady).toUpperCase()}
                  </span>
                </div>

                <div className="space-y-1">
                  <div className="text-sm font-bold text-[var(--ink-primary)]">
                    {displayedCompiled.documentPack.outlineTitle}
                  </div>
                  <div className="text-xs text-[var(--ink-secondary)]">
                    {displayedCompiled.documentPack.courtVenue} ·{' '}
                    {displayedCompiled.documentPack.statuteAnchor}
                  </div>
                </div>

                {displayedCompiled.documentPack.sections.map((sec) => (
                  <div key={sec.heading} className="space-y-1.5">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--ink-primary)]">
                      {sec.heading}
                    </h4>
                    <ul className="space-y-1 text-xs text-[var(--ink-secondary)] list-disc pl-4">
                      {sec.items.map((item, idx) => (
                        <li key={idx} className="leading-relaxed">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}

                <div className="border-t border-[var(--border-hairline)] pt-3 space-y-1.5">
                  <div className="text-xs font-bold uppercase tracking-wider text-[var(--accent-burgundy)] flex items-center gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Mandatory Advocate Verification Gate</span>
                  </div>
                  <ul className="space-y-1 text-xs text-[var(--ink-secondary)]">
                    {displayedCompiled.documentPack.mandatoryAdvocateChecklist.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[var(--accent-burgundy)] mt-0.5 shrink-0" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* PHASE 44 — CASE CITATION & STATUTORY ALERTS */}
      <section
        aria-labelledby="phase44-alerts-heading"
        className="border border-[var(--border-ornamental)] bg-[var(--bg-surface)] p-4 sm:p-6 space-y-5"
      >
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-burgundy)]">
              Phase 44 · Non-Sensitive Watch Rules · Evidence-Backed Matches
            </span>
            <h2
              id="phase44-alerts-heading"
              className="font-display text-xl font-bold text-[var(--ink-primary)] mt-1 flex items-center gap-2"
            >
              <BellRing className="w-5 h-5 text-[var(--accent-burgundy)]" aria-hidden="true" />
              <span>Case Citation &amp; Statutory Watch Alerts</span>
            </h2>
          </div>
          <span className="text-xs font-semibold px-2.5 py-1 border border-[var(--border-ornamental)] bg-[var(--bg-subtle)] text-[var(--ink-primary)]">
            {COURT_WORKFLOWS_ALERTS_POLICY.demoDataBadge}
          </span>
        </div>

        {/* Preset Watch Chips */}
        <div className="space-y-2">
          <div className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
            Default Non-Sensitive Watch Presets
          </div>
          <div className="flex flex-wrap gap-2">
            {DEFAULT_CITATION_ALERT_RULES.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() =>
                  handleEvaluateAlert({
                    id: preset.id,
                    targetType: preset.targetType,
                    watchQuery: preset.watchQuery,
                    cadence: preset.cadence,
                    courtFilter: preset.courtFilter,
                  })
                }
                className="px-3 py-1.5 text-xs font-semibold border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--ink-primary)] hover:border-[var(--accent-burgundy)] hover:text-[var(--accent-burgundy)] transition-colors min-h-[36px]"
              >
                {formatWorkflowText(preset.label, language)}
              </button>
            ))}
          </div>
        </div>

        {/* Custom Watch Rule Form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleEvaluateAlert();
          }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-end border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-4"
        >
          <div className="lg:col-span-3 space-y-1">
            <label
              htmlFor="alert-target-type"
              className="block text-xs font-semibold text-[var(--ink-primary)]"
            >
              Watch Target
            </label>
            <select
              id="alert-target-type"
              value={alertTargetType}
              onChange={(e) => setAlertTargetType(e.target.value as AlertTargetType)}
              className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] min-h-[42px]"
            >
              <option value="statute">Statutory Section (BNSS/BNS/BSA)</option>
              <option value="precedent">Precedent Case / Link ID</option>
              <option value="court_update">Punjab Court Update Topic</option>
            </select>
          </div>

          <div className="lg:col-span-4 space-y-1">
            <label
              htmlFor="alert-watch-query"
              className="block text-xs font-semibold text-[var(--ink-primary)]"
            >
              Watch Query (No Client Data)
            </label>
            <input
              id="alert-watch-query"
              type="text"
              value={alertQuery}
              onChange={(e) => setAlertQuery(e.target.value)}
              placeholder="e.g. BNSS 482, BSA 63, ndps, prec-sample-bail-checklist"
              className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] min-h-[42px]"
            />
          </div>

          <div className="lg:col-span-2 space-y-1">
            <label
              htmlFor="alert-court-filter"
              className="block text-xs font-semibold text-[var(--ink-primary)]"
            >
              Court Scope
            </label>
            <select
              id="alert-court-filter"
              value={alertCourtFilter}
              onChange={(e) =>
                setAlertCourtFilter(e.target.value as LegalUpdateCourt | 'all')
              }
              className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] min-h-[42px]"
            >
              <option value="all">All Courts</option>
              <option value="phhc">P&amp;H High Court</option>
              <option value="supreme-court">Supreme Court</option>
              <option value="sangrur-sunam-district">Sangrur / Sunam</option>
            </select>
          </div>

          <div className="lg:col-span-3">
            <button
              type="submit"
              disabled={evaluatingAlert}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-semibold bg-[var(--accent-burgundy)] text-white hover:opacity-95 disabled:opacity-60 min-h-[42px]"
            >
              <BellRing className="w-4 h-4" aria-hidden="true" />
              <span>{evaluatingAlert ? 'Evaluating...' : 'Evaluate Watch Rule'}</span>
            </button>
          </div>
        </form>

        {alertError && (
          <div
            role="alert"
            className="text-xs font-semibold text-[var(--accent-burgundy)] border border-[var(--accent-burgundy)] bg-[var(--bg-subtle)] p-3"
          >
            {alertError}
          </div>
        )}

        {/* Evaluation Output */}
        {alertResult && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--ink-secondary)]">
              <div>
                <strong>Active Watch:</strong> &ldquo;{alertResult.rule.watchQuery}&rdquo; ({alertResult.rule.targetType}) ·{' '}
                <strong>{alertResult.totalMatches}</strong> live matches across Phase 41 / 43 / 46
              </div>
              <span className="font-semibold text-[var(--accent-burgundy)]">
                {alertResult.demoLabel} · Non-Sensitive Prefs Only
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Statutory Matches */}
              <div className="border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-3.5 space-y-2.5">
                <div className="text-xs font-bold uppercase tracking-wider text-[var(--ink-primary)] flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 text-[var(--accent-burgundy)]" aria-hidden="true" />
                  <span>Statutory Mappings ({alertResult.statutoryMatches.length})</span>
                </div>
                {alertResult.statutoryMatches.length === 0 ? (
                  <p className="text-xs text-[var(--ink-muted)]">
                    No statutory mapping matches for this query.
                  </p>
                ) : (
                  alertResult.statutoryMatches.map((m) => (
                    <div
                      key={m.id}
                      className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-2.5 space-y-1"
                    >
                      <div className="text-xs font-bold text-[var(--ink-primary)]">
                        {formatWorkflowText(m.title, language)}
                      </div>
                      <div className="text-[11px] font-semibold uppercase text-[var(--accent-burgundy)]">
                        Correspondence: {m.correspondence}
                      </div>
                      <div className="text-[11px] text-[var(--ink-muted)]">
                        Stage: {m.editorialStage}
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Precedent Matches */}
              <div className="border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-3.5 space-y-2.5">
                <div className="text-xs font-bold uppercase tracking-wider text-[var(--ink-primary)] flex items-center gap-1.5">
                  <GitBranch className="w-4 h-4 text-[var(--accent-burgundy)]" aria-hidden="true" />
                  <span>Precedent Links ({alertResult.precedentMatches.length})</span>
                </div>
                {alertResult.precedentMatches.length === 0 ? (
                  <p className="text-xs text-[var(--ink-muted)]">
                    No evidence-backed precedent links for this query.
                  </p>
                ) : (
                  alertResult.precedentMatches.map((link) => (
                    <div
                      key={link.verificationRecordId}
                      className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-2.5 space-y-1"
                    >
                      <div className="text-xs font-bold text-[var(--ink-primary)] break-all">
                        {link.citingCaseId} → {link.targetCaseId}
                      </div>
                      <div className="text-[11px] font-semibold uppercase text-[var(--accent-burgundy)]">
                        Treatment: {link.relationshipType}
                      </div>
                      <div className="text-[11px] text-[var(--ink-secondary)]">
                        Ref: {link.paragraphOrExcerptRef}
                      </div>
                      <div className="text-[10px] text-[var(--ink-muted)]">
                        Verification ID: {link.verificationRecordId} · Reviewer: {link.reviewerId}
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Punjab Court Update Matches */}
              <div className="border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-3.5 space-y-2.5">
                <div className="text-xs font-bold uppercase tracking-wider text-[var(--ink-primary)] flex items-center gap-1.5">
                  <Scale className="w-4 h-4 text-[var(--accent-burgundy)]" aria-hidden="true" />
                  <span>Punjab Court Updates ({alertResult.courtUpdateMatches.length})</span>
                </div>
                {alertResult.courtUpdateMatches.length === 0 ? (
                  <p className="text-xs text-[var(--ink-muted)]">
                    No Punjab court updates for this query.
                  </p>
                ) : (
                  alertResult.courtUpdateMatches.map((upd) => (
                    <div
                      key={upd.id}
                      className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-2.5 space-y-1"
                    >
                      <div className="text-xs font-bold text-[var(--ink-primary)]">
                        {formatWorkflowText(upd.headline, language)}
                      </div>
                      <div className="text-[11px] font-semibold uppercase text-[var(--accent-burgundy)]">
                        Treatment: {upd.precedentTreatment} · Stage: {upd.editorialStage}
                      </div>
                      <div className="text-[11px] text-[var(--ink-muted)]">
                        Court: {upd.court} · Date: {upd.draftPreparedDate}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
