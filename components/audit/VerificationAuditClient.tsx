'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  ClipboardCheck,
  Filter,
  Languages,
  Lock,
  Printer,
  Scale,
  ShieldAlert,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import {
  AUDIT_MODULE_KEYS,
  AUDIT_MODULE_LABELS,
  VERIFICATION_AUDIT_DISCLAIMER,
  VERIFICATION_AUDIT_POLICY,
  formatAuditText,
  listEditorialReviewQueue,
  runLegalVerificationAudit,
  type AuditLanguageMode,
  type AuditModuleKey,
  type CompiledAuditReportSuccess,
  type EditorialQueueItem,
  type EditorialReviewDecisionResult,
} from '@/lib/verification-audit-queue';
import { PRECEDENT_TREATMENT_STATUSES } from '@/lib/legal-verification';

const LANGUAGE_OPTIONS: ReadonlyArray<{ id: AuditLanguageMode; label: string }> = [
  { id: 'en', label: 'English' },
  { id: 'pa', label: 'ਪੰਜਾਬੀ' },
  { id: 'hi', label: 'हिन्दी' },
  { id: 'en-pa', label: 'EN + PA' },
];

export function VerificationAuditClient() {
  const [language, setLanguage] = useState<AuditLanguageMode>('en');
  const [moduleFilter, setModuleFilter] = useState<AuditModuleKey | 'all'>('all');

  const auditReport = useMemo(() => runLegalVerificationAudit(), []);
  const fullQueue = useMemo(() => listEditorialReviewQueue(), []);
  const filteredQueue = useMemo(
    () =>
      moduleFilter === 'all'
        ? fullQueue
        : fullQueue.filter((item) => item.moduleKey === moduleFilter),
    [fullQueue, moduleFilter]
  );

  const [selectedItemId, setSelectedItemId] = useState<string>(
    fullQueue[0]?.id ?? 'map-ipc438-bnss482'
  );
  const selectedItem: EditorialQueueItem = useMemo(
    () => fullQueue.find((item) => item.id === selectedItemId) ?? fullQueue[0],
    [fullQueue, selectedItemId]
  );

  const [targetStatus, setTargetStatus] = useState<string>(
    'positively_verified_with_evidence'
  );
  const [documentVerified, setDocumentVerified] = useState<boolean>(true);
  const [caseIdentityVerified, setCaseIdentityVerified] = useState<boolean>(true);
  const [relevantParagraphsVerified, setRelevantParagraphsVerified] =
    useState<boolean>(true);
  const [subsequentTreatmentChecked, setSubsequentTreatmentChecked] =
    useState<boolean>(true);
  const [reviewerId, setReviewerId] = useState<string>('owner-sole-advocate');
  const [sourceReference, setSourceReference] = useState<string>(
    'Gazette of India / India Code / P&H High Court Official Record'
  );
  const [officialSourceUrl, setOfficialSourceUrl] = useState<string>(
    selectedItem?.officialSourceUrl || 'https://indiacode.nic.in/'
  );

  const [submitting, setSubmitting] = useState<boolean>(false);
  const [reviewResponse, setReviewResponse] = useState<{
    httpStatus: number;
    body: EditorialReviewDecisionResult;
  } | null>(null);
  const [compiledReport, setCompiledReport] =
    useState<CompiledAuditReportSuccess | null>(null);
  const [compileError, setCompileError] = useState<string>('');

  function selectQueueItem(item: EditorialQueueItem) {
    setSelectedItemId(item.id);
    setOfficialSourceUrl(item.officialSourceUrl);
    setDocumentVerified(item.fourPartChecklist.documentVerified);
    setCaseIdentityVerified(item.fourPartChecklist.caseIdentityVerified);
    setRelevantParagraphsVerified(item.fourPartChecklist.relevantParagraphsVerified);
    setSubsequentTreatmentChecked(item.fourPartChecklist.subsequentTreatmentChecked);
    setReviewResponse(null);
  }

  async function submitReview(
    overrides?: Partial<{
      targetStatus: string;
      documentVerified: boolean;
      caseIdentityVerified: boolean;
      relevantParagraphsVerified: boolean;
      subsequentTreatmentChecked: boolean;
      officialUrlOnly: boolean;
    }>
  ) {
    setSubmitting(true);
    setReviewResponse(null);
    try {
      const res = await fetch('/api/verification-audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'evaluate_review',
          recordId: selectedItem.id,
          moduleKey: selectedItem.moduleKey,
          targetStatus: overrides?.targetStatus ?? targetStatus,
          officialSourceUrl,
          documentVerified: overrides?.documentVerified ?? documentVerified,
          caseIdentityVerified:
            overrides?.caseIdentityVerified ?? caseIdentityVerified,
          relevantParagraphsVerified:
            overrides?.relevantParagraphsVerified ?? relevantParagraphsVerified,
          subsequentTreatmentChecked:
            overrides?.subsequentTreatmentChecked ?? subsequentTreatmentChecked,
          reviewerId,
          sourceReference,
          officialUrlOnly: overrides?.officialUrlOnly ?? false,
        }),
      });
      const data = (await res.json()) as EditorialReviewDecisionResult;
      setReviewResponse({ httpStatus: res.status, body: data });
    } catch {
      setReviewResponse({
        httpStatus: 500,
        body: {
          ok: false,
          status: 422,
          error: 'Network error while evaluating editorial review decision.',
          violatedRules: ['Network error'],
        },
      });
    } finally {
      setSubmitting(false);
    }
  }

  async function handleCompilePrintableSummary() {
    setCompileError('');
    try {
      const res = await fetch('/api/verification-audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'compile_audit_report',
          moduleFilter,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setCompileError(data.error || 'Failed to compile audit summary.');
        return;
      }
      setCompiledReport(data as CompiledAuditReportSuccess);
    } catch {
      setCompileError('Network error while compiling compliance audit summary.');
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
      {/* Header & Language Switcher */}
      <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-burgundy)] text-white px-3 py-1">
                <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                Phase 53 &amp; 54 · Sole-Owner Governance
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-1 text-[var(--ink-primary)]">
                FILING-READY: FALSE
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-1 text-[var(--ink-primary)]">
                <Lock className="w-3 h-3" aria-hidden="true" />
                Owner-Only Admin · Payments &amp; Paid AI Disabled
              </span>
            </div>

            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[var(--ink-primary)] tracking-tight">
              {formatAuditText(
                {
                  en: 'Legal-Verification Audit Dashboard & Sole-Owner Editorial Review Queue',
                  pa: 'ਕਾਨੂੰਨੀ-ਤਸਦੀਕ ਆਡਿਟ ਡੈਸ਼ਬੋਰਡ ਅਤੇ ਸੋਲ-ਓਨਰ ਐਡੀਟੋਰੀਅਲ ਸਮੀਖਿਆ ਕਤਾਰ',
                  hi: 'विधिक-सत्यापन ऑडिट डैशबोर्ड एवं सोल-ओनर एडिटोरियल समीक्षा कतार',
                },
                language
              )}
            </h1>

            <p className="text-sm text-[var(--ink-secondary)] leading-relaxed max-w-3xl">
              {formatAuditText(VERIFICATION_AUDIT_DISCLAIMER, language)}
            </p>
          </div>

          <div
            role="group"
            aria-label="Audit dashboard language"
            className="flex flex-wrap items-center gap-1.5 shrink-0"
          >
            <Languages className="w-4 h-4 text-[var(--ink-muted)] mr-1" aria-hidden="true" />
            {LANGUAGE_OPTIONS.map((opt) => {
              const active = language === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setLanguage(opt.id)}
                  aria-pressed={active}
                  className={
                    'px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors min-h-[36px] ' +
                    (active
                      ? 'bg-[var(--accent-burgundy)] text-white border-[var(--accent-burgundy)]'
                      : 'bg-[var(--bg-canvas)] text-[var(--ink-primary)] border-[var(--border-subtle)] hover:border-[var(--accent-burgundy)]')
                  }
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Cross-links to key CLPAV4 workspaces */}
        <div className="mt-4 pt-4 border-t border-[var(--border-hairline)] flex flex-wrap gap-2 text-xs">
          {[
            { href: '/practice-hub', label: 'Unified Practice Hub' },
            { href: '/chamber-workspace', label: 'Chamber & Tiers' },
            { href: '/precedent-intelligence', label: 'Precedent Intelligence' },
            { href: '/law-comparison', label: 'BNS / BNSS / BSA Comparison' },
          ].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-1.5 font-medium text-[var(--ink-primary)] hover:border-[var(--accent-burgundy)] hover:text-[var(--accent-burgundy)] transition-colors"
            >
              {link.label}
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>

      {/* Top KPI Summary */}
      <section
        aria-label="Compliance summary metrics"
        className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4"
      >
        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-[var(--ink-muted)]">
            7-Rule Compliance
          </p>
          <p className="mt-1 text-2xl font-serif font-bold text-[var(--ink-primary)]">
            {auditReport.rulesPassedCount} / {auditReport.totalRulesChecked} PASS
          </p>
          <p className="mt-1 text-xs text-[var(--ink-secondary)]">
            Zero good_law · 4-part gate active
          </p>
        </div>

        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-[var(--ink-muted)]">
            Live Records Audited
          </p>
          <p className="mt-1 text-2xl font-serif font-bold text-[var(--ink-primary)]">
            {auditReport.totalRecordsAudited}
          </p>
          <p className="mt-1 text-xs text-[var(--ink-secondary)]">
            Across {auditReport.moduleBreakdown.length} live modules
          </p>
        </div>

        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-[var(--ink-muted)]">
            Editorial Queue
          </p>
          <p className="mt-1 text-2xl font-serif font-bold text-[var(--ink-primary)]">
            {fullQueue.length}
          </p>
          <p className="mt-1 text-xs text-[var(--ink-secondary)]">
            Draft / unverified awaiting Sole Owner
          </p>
        </div>

        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-[var(--ink-muted)]">
            BCI Rule 36 &amp; Locks
          </p>
          <p className="mt-1 text-2xl font-serif font-bold text-[var(--ink-primary)]">
            {VERIFICATION_AUDIT_POLICY.paymentProcessingEnabled === false &&
            VERIFICATION_AUDIT_POLICY.paidAiEnabled === false &&
            VERIFICATION_AUDIT_POLICY.paidClientReferralsAllowed === false
              ? 'LOCKED'
              : 'CHECK'}
          </p>
          <p className="mt-1 text-xs text-[var(--ink-secondary)]">
            No payments · No paid AI · No referrals
          </p>
        </div>
      </section>

      {/* Phase 53: 7 Mandatory Legal-Architecture Corrections Scorecard */}
      <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h2 className="font-serif text-xl font-bold text-[var(--ink-primary)] flex items-center gap-2">
              <Scale className="w-5 h-5 text-[var(--accent-burgundy)]" aria-hidden="true" />
              Phase 53 · 7-Correction Legal-Verification Scorecard
            </h2>
            <p className="text-xs sm:text-sm text-[var(--ink-secondary)] mt-0.5">
              Live audit executed across Phases 41–64 data structures, verification engines, and policy constants.
            </p>
          </div>
          <button
            type="button"
            onClick={handleCompilePrintableSummary}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--accent-burgundy)] text-white px-4 py-2.5 text-xs sm:text-sm font-semibold hover:opacity-95 transition-opacity min-h-[40px]"
          >
            <Printer className="w-4 h-4" aria-hidden="true" />
            Compile Printable Audit Summary
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {auditReport.rules.map((rule) => (
            <div
              key={rule.ruleId}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 space-y-1.5"
            >
              <div className="flex items-start justify-between gap-2">
                <span className="text-sm font-semibold text-[var(--ink-primary)]">
                  #{rule.ruleNumber}. {formatAuditText(rule.title, language)}
                </span>
                <span
                  className={
                    'inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold shrink-0 ' +
                    (rule.passed
                      ? 'bg-emerald-900/10 text-emerald-900 border border-emerald-900/20'
                      : 'bg-red-900/10 text-red-900 border border-red-900/20')
                  }
                >
                  {rule.passed ? (
                    <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  {rule.passed ? 'PASS' : 'FAIL'}
                </span>
              </div>
              <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                {rule.detail}
              </p>
              <p className="text-[11px] font-medium text-[var(--ink-muted)]">
                Checks run: {rule.checkedCount} · Violations: {rule.violationCount}
              </p>
            </div>
          ))}
        </div>

        {compileError && (
          <div
            role="alert"
            className="rounded-xl border border-red-900/30 bg-red-950/5 p-3 text-xs text-red-900"
          >
            {compileError}
          </div>
        )}

        {compiledReport && (
          <div className="rounded-xl border-2 border-[var(--accent-burgundy)] bg-[var(--bg-canvas)] p-4 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-bold text-[var(--ink-primary)]">
                {compiledReport.printableHeadline}
              </p>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--accent-burgundy)] px-3 py-1.5 text-xs font-semibold text-[var(--accent-burgundy)] hover:bg-[var(--accent-burgundy)] hover:text-white transition-colors"
              >
                <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                Print Summary
              </button>
            </div>
            <p className="text-xs text-[var(--ink-secondary)]">
              Filter: <strong>{compiledReport.moduleFilter}</strong> · Queued items in scope:{' '}
              <strong>{compiledReport.queuedCountForFilter}</strong> ·{' '}
              <strong>FILING-READY: FALSE</strong> (requiresAdvocateVerification: true)
            </p>
            <p className="text-xs text-[var(--ink-muted)]">
              {compiledReport.report.exportReadiness.disclaimer}
            </p>
          </div>
        )}

        {/* Module Breakdown */}
        <div className="pt-2">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)] mb-2">
            Audited Module Breakdown
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {auditReport.moduleBreakdown.map((mod) => (
              <Link
                key={mod.moduleKey}
                href={mod.route}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 hover:border-[var(--accent-burgundy)] transition-colors block"
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="text-xs font-semibold text-[var(--ink-primary)] truncate">
                    {mod.label}
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[var(--ink-muted)] shrink-0" aria-hidden="true" />
                </div>
                <p className="mt-1 text-xs text-[var(--ink-secondary)]">
                  {mod.totalRecords} total · {mod.draftCount} draft · {mod.verifiedCount} verified
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Phase 54: Sole-Owner Editorial Review Queue & 4-Part Verification Evaluator */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: Module-filterable Queue */}
        <div className="lg:col-span-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 space-y-4">
          <div className="space-y-2">
            <h2 className="font-serif text-xl font-bold text-[var(--ink-primary)] flex items-center gap-2">
              <ClipboardCheck className="w-5 h-5 text-[var(--accent-burgundy)]" aria-hidden="true" />
              Phase 54 · Sole-Owner Editorial Review Queue
            </h2>
            <p className="text-xs text-[var(--ink-secondary)]">
              Filter draft/unverified synthetic records by module and select any record to run the server-enforced 4-part verification gate.
            </p>
          </div>

          <div
            className="flex flex-wrap items-center gap-1.5"
            role="group"
            aria-label="Filter editorial queue by module"
          >
            <Filter className="w-3.5 h-3.5 text-[var(--ink-muted)] mr-0.5" aria-hidden="true" />
            <button
              type="button"
              onClick={() => setModuleFilter('all')}
              aria-pressed={moduleFilter === 'all'}
              className={
                'px-2.5 py-1 rounded-lg text-xs font-semibold border transition-colors ' +
                (moduleFilter === 'all'
                  ? 'bg-[var(--accent-burgundy)] text-white border-[var(--accent-burgundy)]'
                  : 'bg-[var(--bg-canvas)] text-[var(--ink-primary)] border-[var(--border-subtle)]')
              }
            >
              All ({fullQueue.length})
            </button>
            {AUDIT_MODULE_KEYS.map((key) => {
              const count = fullQueue.filter((q) => q.moduleKey === key).length;
              const active = moduleFilter === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setModuleFilter(key)}
                  aria-pressed={active}
                  className={
                    'px-2.5 py-1 rounded-lg text-xs font-semibold border transition-colors ' +
                    (active
                      ? 'bg-[var(--accent-burgundy)] text-white border-[var(--accent-burgundy)]'
                      : 'bg-[var(--bg-canvas)] text-[var(--ink-primary)] border-[var(--border-subtle)]')
                  }
                >
                  {formatAuditText(AUDIT_MODULE_LABELS[key], language)} ({count})
                </button>
              );
            })}
          </div>

          <div className="space-y-2 max-h-[460px] overflow-y-auto pr-1">
            {filteredQueue.map((item) => {
              const isSelected = item.id === selectedItem?.id;
              return (
                <button
                  key={item.moduleKey + '-' + item.id}
                  type="button"
                  onClick={() => selectQueueItem(item)}
                  className={
                    'w-full text-left rounded-xl border p-3 transition-colors ' +
                    (isSelected
                      ? 'border-[var(--accent-burgundy)] bg-[var(--bg-canvas)] ring-1 ring-[var(--accent-burgundy)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)] hover:border-[var(--accent-burgundy)]')
                  }
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-xs font-bold text-[var(--ink-primary)] leading-snug">
                      {item.title}
                    </span>
                    <span className="text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--ink-secondary)] shrink-0">
                      {item.editorialStage}
                    </span>
                  </div>
                  <div className="mt-1 flex flex-wrap items-center gap-2 text-[11px] text-[var(--ink-muted)]">
                    <span>{item.moduleLabel}</span>
                    <span>·</span>
                    <span>Status: {item.currentTreatment}</span>
                    <span>·</span>
                    <span>ID: {item.id}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Interactive 4-Part Verification Checklist Evaluator */}
        <div className="lg:col-span-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 space-y-4">
          <div className="space-y-1">
            <h2 className="font-serif text-xl font-bold text-[var(--ink-primary)] flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-[var(--accent-burgundy)]" aria-hidden="true" />
              4-Part Verification Gate (Server HTTP 422 Enforced)
            </h2>
            <p className="text-xs text-[var(--ink-secondary)]">
              Selected record: <strong>{selectedItem?.id}</strong> ({selectedItem?.moduleLabel})
            </p>
          </div>

          <div className="space-y-3 text-xs">
            <div>
              <label
                htmlFor="audit-target-status"
                className="block font-semibold text-[var(--ink-primary)] mb-1"
              >
                Target Precedent / Verification Status
              </label>
              <select
                id="audit-target-status"
                value={targetStatus}
                onChange={(e) => setTargetStatus(e.target.value)}
                className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-[var(--ink-primary)]"
              >
                {PRECEDENT_TREATMENT_STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
                <option value="good_law">
                  good_law (FORBIDDEN — tests HTTP 422 rejection)
                </option>
              </select>
            </div>

            <fieldset className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 space-y-2">
              <legend className="px-1 font-semibold text-[var(--ink-primary)]">
                Mandatory 4-Part Verification Checklist
              </legend>
              {[
                {
                  id: 'chk-doc',
                  label: '1. documentVerified — Official court / gazette text inspected',
                  checked: documentVerified,
                  onChange: setDocumentVerified,
                },
                {
                  id: 'chk-id',
                  label: '2. caseIdentityVerified — Citation, bench, date & section matched',
                  checked: caseIdentityVerified,
                  onChange: setCaseIdentityVerified,
                },
                {
                  id: 'chk-para',
                  label: '3. relevantParagraphsVerified — Exact paragraphs / clauses confirmed',
                  checked: relevantParagraphsVerified,
                  onChange: setRelevantParagraphsVerified,
                },
                {
                  id: 'chk-treat',
                  label: '4. subsequentTreatmentChecked — Overruling / amendments checked',
                  checked: subsequentTreatmentChecked,
                  onChange: setSubsequentTreatmentChecked,
                },
              ].map((item) => (
                <label
                  key={item.id}
                  htmlFor={item.id}
                  className="flex items-start gap-2 cursor-pointer text-[var(--ink-primary)]"
                >
                  <input
                    id={item.id}
                    type="checkbox"
                    checked={item.checked}
                    onChange={(e) => item.onChange(e.target.checked)}
                    className="mt-0.5 accent-[var(--accent-burgundy)]"
                  />
                  <span>{item.label}</span>
                </label>
              ))}
            </fieldset>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="audit-reviewer-id"
                  className="block font-semibold text-[var(--ink-primary)] mb-1"
                >
                  Sole-Owner Reviewer ID
                </label>
                <input
                  id="audit-reviewer-id"
                  type="text"
                  value={reviewerId}
                  onChange={(e) => setReviewerId(e.target.value)}
                  className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-[var(--ink-primary)]"
                />
              </div>
              <div>
                <label
                  htmlFor="audit-source-url"
                  className="block font-semibold text-[var(--ink-primary)] mb-1"
                >
                  Official Source URL
                </label>
                <input
                  id="audit-source-url"
                  type="url"
                  value={officialSourceUrl}
                  onChange={(e) => setOfficialSourceUrl(e.target.value)}
                  className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-[var(--ink-primary)]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="audit-source-ref"
                className="block font-semibold text-[var(--ink-primary)] mb-1"
              >
                Source Reference &amp; Paragraph Excerpt
              </label>
              <input
                id="audit-source-ref"
                type="text"
                value={sourceReference}
                onChange={(e) => setSourceReference(e.target.value)}
                className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-[var(--ink-primary)]"
              />
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              <button
                type="button"
                disabled={submitting}
                onClick={() => submitReview()}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[var(--accent-burgundy)] text-white px-4 py-2.5 text-xs font-semibold hover:opacity-95 disabled:opacity-50 min-h-[40px]"
              >
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                {submitting ? 'Evaluating…' : 'Evaluate Editorial Decision'}
              </button>

              <button
                type="button"
                disabled={submitting}
                onClick={() => submitReview({ targetStatus: 'good_law' })}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[var(--accent-burgundy)] bg-[var(--bg-canvas)] text-[var(--accent-burgundy)] px-3.5 py-2.5 text-xs font-semibold hover:bg-[var(--accent-burgundy)] hover:text-white transition-colors min-h-[40px]"
              >
                <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                Test HTTP 422 (good_law)
              </button>

              <button
                type="button"
                disabled={submitting}
                onClick={() =>
                  submitReview({
                    targetStatus: 'positively_verified_with_evidence',
                    relevantParagraphsVerified: false,
                  })
                }
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] px-3.5 py-2.5 text-xs font-semibold hover:border-[var(--accent-burgundy)] transition-colors min-h-[40px]"
              >
                Test HTTP 422 (Partial 3/4)
              </button>
            </div>
          </div>

          {reviewResponse && (
            <div
              role="status"
              aria-live="polite"
              className={
                'rounded-xl border p-4 text-xs space-y-1.5 ' +
                (reviewResponse.body.ok
                  ? 'border-emerald-900/30 bg-emerald-950/5 text-[var(--ink-primary)]'
                  : 'border-red-900/30 bg-red-950/5 text-[var(--ink-primary)]')
              }
            >
              <div className="flex items-center justify-between gap-2 font-bold">
                <span>
                  {reviewResponse.body.ok
                    ? 'STAGING APPROVAL VALIDATED (HTTP 200 · FILING-READY: FALSE)'
                    : 'GUARDRAIL REJECTED (HTTP ' + reviewResponse.httpStatus + ')'}
                </span>
              </div>
              {reviewResponse.body.ok ? (
                <>
                  <p>{reviewResponse.body.summaryNote}</p>
                  <p className="text-[var(--ink-secondary)]">
                    Status: <strong>{reviewResponse.body.approvedStatus}</strong> · Stage:{' '}
                    <strong>{reviewResponse.body.recommendedEditorialStage}</strong> · 4-Part Verified:{' '}
                    <strong>{String(reviewResponse.body.fourPartVerified)}</strong> · Official Domain:{' '}
                    <strong>{String(reviewResponse.body.officialDomainMatched)}</strong> ·{' '}
                    <strong>FILING-READY: FALSE</strong>
                  </p>
                </>
              ) : (
                <ul className="list-disc pl-4 space-y-1 text-red-900">
                  {reviewResponse.body.violatedRules.map((msg, idx) => (
                    <li key={idx}>{msg}</li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
