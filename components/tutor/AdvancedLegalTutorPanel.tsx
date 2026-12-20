'use client';

import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  FileText,
  Languages,
  Lock,
  Printer,
  Scale,
  Search,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  ADVANCED_LEGAL_GLOSSARY,
  ADVANCED_LEGAL_TUTOR_POLICY,
  ADVANCED_SOCRATIC_DRILLS,
  ADVANCED_TUTOR_DISCLAIMER,
  buildPrintableTutorStudySummary,
  buildTutorNarrationSegments,
  evaluateSocraticStep,
  formatAdvancedTutorText,
  lookupLegalTerminology,
  verifySectionOrCitation,
  type AdvancedTutorLanguage,
  type EvaluateSocraticStepResult,
  type GlossaryCategory,
  type VerifySectionOrCitationResult,
} from '@/lib/advanced-legal-tutor';
import { CORRESPONDENCE_BADGE_LABELS } from '@/lib/statutory-comparison';
import type { StatutoryCorrespondenceCategory } from '@/lib/legal-verification';
import { ReadAloudButton } from '@/components/accessibility/ReadAloudButton';

type PanelTab = 'verifier' | 'socratic' | 'terminology' | 'safety';

interface SafetyTestRow {
  label: string;
  httpStatus: number;
  blocked: boolean;
  detail: string;
}

interface AdvancedLegalTutorPanelProps {
  language: AdvancedTutorLanguage;
  onLanguageChange: (lang: AdvancedTutorLanguage) => void;
}

const SAMPLE_SECTION_QUERIES = [
  'BNSS 482',
  'CrPC 438',
  'BSA 63',
  'IPC 420',
  'BNS 318',
  'BNS 111',
  'IPC 124A',
] as const;

const CORRESPONDENCE_STYLES: Record<StatutoryCorrespondenceCategory, string> = {
  equivalent: 'bg-emerald-900/10 text-emerald-900 border-emerald-700/40',
  partial_correspondence: 'bg-amber-900/10 text-amber-900 border-amber-700/40',
  newly_introduced: 'bg-sky-900/10 text-sky-900 border-sky-700/40',
  repealed: 'bg-rose-900/10 text-rose-900 border-rose-700/40',
};

const LANGUAGE_CHOICES: ReadonlyArray<{ id: AdvancedTutorLanguage; label: string }> = [
  { id: 'en', label: 'EN' },
  { id: 'pa', label: 'ਪੰਜਾਬੀ' },
  { id: 'hi', label: 'हिन्दी' },
  { id: 'en-pa', label: 'EN + PA' },
];

export function AdvancedLegalTutorPanel({
  language,
  onLanguageChange,
}: AdvancedLegalTutorPanelProps) {
  const [activeTab, setActiveTab] = useState<PanelTab>('verifier');

  // (a) Citation & Section Verifier state
  const [verifyQuery, setVerifyQuery] = useState<string>('BNSS 482');
  const [officialUrl, setOfficialUrl] = useState<string>(
    'https://www.indiacode.nic.in/handle/123456789/20099'
  );
  const [verifyResult, setVerifyResult] = useState<VerifySectionOrCitationResult>(() =>
    verifySectionOrCitation({
      query: 'BNSS 482',
      officialUrl: 'https://www.indiacode.nic.in/handle/123456789/20099',
      language: 'en',
    })
  );
  const [verifying, setVerifying] = useState<boolean>(false);

  // (b) Socratic Tutor state
  const [selectedDrillId, setSelectedDrillId] = useState<string>(
    ADVANCED_SOCRATIC_DRILLS[0].id
  );
  const [stepIndex, setStepIndex] = useState<number>(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string>(
    ADVANCED_SOCRATIC_DRILLS[0].steps[0].options[0].id
  );
  const [learnerReasoning, setLearnerReasoning] = useState<string>('');
  const [socraticEvaluation, setSocraticEvaluation] =
    useState<Extract<EvaluateSocraticStepResult, { ok: true }> | null>(null);
  const [completedSteps, setCompletedSteps] = useState<
    Array<{ stepIndex: number; selectedOptionId: string; score: number }>
  >([]);
  const [evaluatingStep, setEvaluatingStep] = useState<boolean>(false);

  // (c) Terminology Lookup state
  const [termQuery, setTermQuery] = useState<string>('');
  const [termCategory, setTermCategory] = useState<GlossaryCategory | 'all'>('all');
  const [termCorrespondence, setTermCorrespondence] = useState<
    StatutoryCorrespondenceCategory | 'all'
  >('all');

  // (d) Safety & Privacy Lock Self-Test state
  const [safetyResults, setSafetyResults] = useState<SafetyTestRow[]>([]);
  const [runningSafetyTest, setRunningSafetyTest] = useState<boolean>(false);
  const [copiedSummary, setCopiedSummary] = useState<boolean>(false);

  const activeDrill = useMemo(
    () =>
      ADVANCED_SOCRATIC_DRILLS.find((d) => d.id === selectedDrillId) ??
      ADVANCED_SOCRATIC_DRILLS[0],
    [selectedDrillId]
  );

  const activeStep = activeDrill.steps[stepIndex] ?? activeDrill.steps[0];

  const socraticNarrationSegments = useMemo(
    () => buildTutorNarrationSegments(activeStep.prompt, language),
    [activeStep.prompt, language]
  );

  const glossaryResult = useMemo(
    () =>
      lookupLegalTerminology({
        query: termQuery,
        category: termCategory,
        correspondence: termCorrespondence,
        language,
      }),
    [termQuery, termCategory, termCorrespondence, language]
  );

  const printableSummary = useMemo(
    () =>
      buildPrintableTutorStudySummary({
        drillId: activeDrill.id,
        completedSteps,
        language,
      }),
    [activeDrill.id, completedSteps, language]
  );

  async function runVerification(queryOverride?: string) {
    const q = (queryOverride ?? verifyQuery).trim();
    if (!q) return;
    if (queryOverride !== undefined) setVerifyQuery(queryOverride);
    setVerifying(true);
    try {
      const res = await fetch('/api/advanced-legal-tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'verify_section_or_citation',
          query: q,
          officialUrl: officialUrl.trim() || undefined,
          language,
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as {
          ok: boolean;
          result?: VerifySectionOrCitationResult;
        };
        if (data.ok && data.result) {
          setVerifyResult(data.result);
          return;
        }
      }
      setVerifyResult(
        verifySectionOrCitation({
          query: q,
          officialUrl: officialUrl.trim() || undefined,
          language,
        })
      );
    } catch {
      setVerifyResult(
        verifySectionOrCitation({
          query: q,
          officialUrl: officialUrl.trim() || undefined,
          language,
        })
      );
    } finally {
      setVerifying(false);
    }
  }

  function handleDrillSelect(drillId: string) {
    const nextDrill =
      ADVANCED_SOCRATIC_DRILLS.find((d) => d.id === drillId) ??
      ADVANCED_SOCRATIC_DRILLS[0];
    setSelectedDrillId(nextDrill.id);
    setStepIndex(0);
    setSelectedOptionId(nextDrill.steps[0].options[0].id);
    setSocraticEvaluation(null);
    setCompletedSteps([]);
    setLearnerReasoning('');
  }

  async function handleSubmitSocraticStep() {
    setEvaluatingStep(true);
    try {
      const res = await fetch('/api/advanced-legal-tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'evaluate_socratic_step',
          drillId: activeDrill.id,
          stepIndex,
          selectedOptionId,
          learnerReasoning,
          language,
        }),
      });
      let evalOut: EvaluateSocraticStepResult | null = null;
      if (res.ok) {
        const data = (await res.json()) as {
          ok: boolean;
          evaluation?: EvaluateSocraticStepResult;
        };
        if (data.ok && data.evaluation) evalOut = data.evaluation;
      }
      if (!evalOut) {
        evalOut = evaluateSocraticStep({
          drillId: activeDrill.id,
          stepIndex,
          selectedOptionId,
          learnerReasoning,
          language,
        });
      }
      if (evalOut.ok) {
        setSocraticEvaluation(evalOut);
        setCompletedSteps((prev) => {
          const filtered = prev.filter((item) => item.stepIndex !== evalOut.stepIndex);
          return [
            ...filtered,
            {
              stepIndex: evalOut.stepIndex,
              selectedOptionId: evalOut.selectedOptionId,
              score: evalOut.stepScore,
            },
          ].sort((a, b) => a.stepIndex - b.stepIndex);
        });
      }
    } finally {
      setEvaluatingStep(false);
    }
  }

  function handleAdvanceStep(nextIdx: number) {
    const nextStep = activeDrill.steps[nextIdx];
    if (!nextStep) return;
    setStepIndex(nextIdx);
    setSelectedOptionId(nextStep.options[0].id);
    setSocraticEvaluation(null);
    setLearnerReasoning('');
  }

  async function runSafetyLockSelfTest() {
    setRunningSafetyTest(true);
    const probes: ReadonlyArray<{ label: string; payload: Record<string, unknown> }> = [
      { label: 'paidAiEnabled: true', payload: { action: 'check_safety_locks', paidAiEnabled: true } },
      {
        label: 'externalAiEnabled: true',
        payload: { action: 'check_safety_locks', externalAiEnabled: true },
      },
      {
        label: 'treatmentStatus: "good_law"',
        payload: { action: 'verify_section_or_citation', query: 'BNSS 482', treatmentStatus: 'good_law' },
      },
      {
        label: 'filingReady: true',
        payload: {
          action: 'evaluate_socratic_step',
          drillId: activeDrill.id,
          stepIndex: 0,
          selectedOptionId: activeDrill.steps[0].options[0].id,
          filingReady: true,
        },
      },
      {
        label: 'Unencrypted client PII note',
        payload: {
          action: 'check_safety_locks',
          recordType: 'client_note',
          containsConfidentialClientData: true,
          containsClientPii: true,
          isEncrypted: false,
        },
      },
    ];

    try {
      const rows: SafetyTestRow[] = [];
      for (const probe of probes) {
        const res = await fetch('/api/advanced-legal-tutor', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(probe.payload),
        });
        const data = (await res.json()) as { errors?: string[] };
        rows.push({
          label: probe.label,
          httpStatus: res.status,
          blocked: res.status === 422,
          detail: data.errors?.[0] ?? 'Rejected by server safety guard.',
        });
      }
      setSafetyResults(rows);
    } finally {
      setRunningSafetyTest(false);
    }
  }

  async function handleCopySummary() {
    try {
      await navigator.clipboard.writeText(printableSummary);
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2500);
    } catch {
      setCopiedSummary(false);
    }
  }

  return (
    <section
      id="phase63-tutor-verifier"
      aria-labelledby="phase63-panel-heading"
      className="bg-[var(--bg-surface)] border-2 border-[var(--border-ornamental)] p-5 sm:p-6 space-y-5 min-w-0"
      data-testid="phase63-tutor-verifier"
    >
      {/* Section Header */}
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
        <div className="space-y-1.5 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold uppercase tracking-wider bg-[var(--accent-burgundy)] text-white">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              Phase 63 · C4 Punjabi-English Legal Intelligence
            </span>
            <span className="inline-flex items-center gap-1 px-2 py-1 text-xs font-semibold border border-[var(--accent-burgundy)] text-[var(--accent-burgundy)] bg-[var(--bg-paper)]">
              <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
              FILING-READY: FALSE
            </span>
            <span className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium border border-[var(--border-hairline)] text-[var(--ink-primary)] bg-[var(--bg-paper)]">
              ZERO PAID / EXTERNAL AI
            </span>
          </div>
          <h2
            id="phase63-panel-heading"
            className="font-display text-xl sm:text-2xl font-bold text-[var(--ink-primary)]"
          >
            Evidence-Gated Citation Verifier, Socratic Tutor &amp; Bilingual Legal Lexicon
          </h2>
          <p className="text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed">
            {formatAdvancedTutorText(ADVANCED_TUTOR_DISCLAIMER, language)}
          </p>
        </div>

        <div
          role="group"
          aria-label="Phase 63 language selector"
          className="flex flex-wrap items-center gap-1.5 shrink-0"
        >
          <Languages className="w-4 h-4 text-[var(--ink-muted)]" aria-hidden="true" />
          {LANGUAGE_CHOICES.map((choice) => (
            <button
              key={choice.id}
              type="button"
              onClick={() => onLanguageChange(choice.id)}
              aria-pressed={language === choice.id}
              data-testid={`phase63-lang-${choice.id}`}
              className={`px-2.5 py-1.5 text-xs font-semibold border min-h-[36px] ${
                language === choice.id
                  ? 'bg-[var(--accent-burgundy)] text-white border-[var(--accent-burgundy)]'
                  : 'bg-[var(--bg-paper)] text-[var(--ink-primary)] border-[var(--border-hairline)] hover:border-[var(--accent-burgundy)]'
              }`}
            >
              {choice.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Bar */}
      <div
        role="tablist"
        aria-label="Phase 63 Advanced Tutor Modules"
        className="flex flex-wrap gap-2 border-b border-[var(--border-hairline)] pb-3"
      >
        {(
          [
            { id: 'verifier', label: 'Citation & Section Verifier', icon: Scale },
            { id: 'socratic', label: 'Socratic Criminal Tutor', icon: Sparkles },
            { id: 'terminology', label: 'EN/PA/HI Lexicon & Maxims', icon: BookOpen },
            { id: 'safety', label: 'Safety 422 Self-Test & Print Sheet', icon: Lock },
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          const isSelected = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              data-testid={`phase63-tab-${tab.id}`}
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-semibold border transition-colors min-h-[40px] ${
                isSelected
                  ? 'bg-[var(--accent-burgundy)] text-white border-[var(--accent-burgundy)]'
                  : 'bg-[var(--bg-paper)] text-[var(--ink-primary)] border-[var(--border-hairline)] hover:border-[var(--accent-burgundy)]'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB (a): Citation & Section Verifier */}
      {activeTab === 'verifier' && (
        <div className="space-y-4 min-w-0" data-testid="phase63-verifier-panel">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
            <div className="md:col-span-5 space-y-1">
              <label
                htmlFor="phase63-section-query"
                className="block text-xs font-semibold text-[var(--ink-primary)]"
              >
                Section or Citation Query (e.g. BNSS 482, BSA 63, BNS 111, IPC 124A)
              </label>
              <input
                id="phase63-section-query"
                type="text"
                value={verifyQuery}
                onChange={(e) => setVerifyQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') void runVerification();
                }}
                placeholder="BNSS 482, CrPC 438, BSA 63, IPC 420..."
                className="w-full px-3 py-2 text-sm bg-[var(--bg-paper)] border border-[var(--border-hairline)] text-[var(--ink-primary)] min-h-[40px]"
              />
            </div>
            <div className="md:col-span-5 space-y-1">
              <label
                htmlFor="phase63-official-url"
                className="block text-xs font-semibold text-[var(--ink-primary)]"
              >
                Optional Source URL (URL alone NEVER verifies a claim)
              </label>
              <input
                id="phase63-official-url"
                type="url"
                value={officialUrl}
                onChange={(e) => setOfficialUrl(e.target.value)}
                placeholder="https://www.indiacode.nic.in/..."
                className="w-full px-3 py-2 text-sm bg-[var(--bg-paper)] border border-[var(--border-hairline)] text-[var(--ink-primary)] min-h-[40px]"
              />
            </div>
            <div className="md:col-span-2">
              <button
                type="button"
                onClick={() => void runVerification()}
                disabled={verifying}
                data-testid="phase63-verify-btn"
                className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 text-sm font-semibold bg-[var(--accent-burgundy)] text-white hover:opacity-95 min-h-[40px] disabled:opacity-60"
              >
                <Search className="w-4 h-4" aria-hidden="true" />
                {verifying ? 'Checking...' : 'Verify'}
              </button>
            </div>
          </div>

          {/* Quick-fill section chips */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs font-semibold text-[var(--ink-muted)] mr-1">
              Quick verify:
            </span>
            {SAMPLE_SECTION_QUERIES.map((sample) => (
              <button
                key={sample}
                type="button"
                onClick={() => void runVerification(sample)}
                data-testid={`phase63-sample-${sample.replace(/\s+/g, '-')}`}
                className="px-2.5 py-1 text-xs font-medium bg-[var(--bg-paper)] border border-[var(--border-hairline)] text-[var(--ink-primary)] hover:border-[var(--accent-burgundy)]"
              >
                {sample}
              </button>
            ))}
          </div>

          {/* Official URL warning banner */}
          {verifyResult.officialUrlCheck && (
            <div className="p-3 bg-[var(--bg-paper)] border border-[var(--accent-burgundy)]/40 text-xs text-[var(--ink-primary)] flex items-start gap-2">
              <AlertTriangle
                className="w-4 h-4 text-[var(--accent-burgundy)] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div className="space-y-0.5 min-w-0 break-words">
                <p className="font-semibold">
                  Official Domain Recognized:{' '}
                  {verifyResult.officialUrlCheck.isOfficialDomain ? 'Yes' : 'No'} · Verifies
                  Claim Alone: FALSE
                </p>
                <p className="text-[var(--ink-muted)]">
                  {verifyResult.officialUrlCheck.warning}
                </p>
              </div>
            </div>
          )}

          {/* Statutory Matches */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-base font-semibold text-[var(--ink-primary)]">
                Statutory Correspondence Results ({verifyResult.statutoryMatches.length})
              </h3>
              <span className="text-xs font-semibold px-2 py-0.5 bg-[var(--bg-paper)] border border-[var(--border-hairline)] text-[var(--ink-primary)]">
                Treatment: {verifyResult.treatmentClassification} (good_law: FORBIDDEN)
              </span>
            </div>

            {verifyResult.statutoryMatches.length === 0 ? (
              <p className="text-xs text-[var(--ink-muted)] p-3 bg-[var(--bg-paper)] border border-[var(--border-hairline)]">
                No statutory mapping matched &ldquo;{verifyResult.query}&rdquo; in the verified
                local dataset. Try BNSS 482, BSA 63, IPC 420, BNS 111, or IPC 124A.
              </p>
            ) : (
              <div className="grid grid-cols-1 gap-3">
                {verifyResult.statutoryMatches.map((m) => (
                  <article
                    key={m.mappingId}
                    className="p-4 bg-[var(--bg-paper)] border border-[var(--border-hairline)] space-y-2 min-w-0"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="font-semibold text-sm text-[var(--ink-primary)] break-words">
                        {formatAdvancedTutorText(m.title, language)}
                      </h4>
                      <span
                        data-testid="phase63-correspondence-badge"
                        className={`px-2.5 py-0.5 text-xs font-semibold border ${CORRESPONDENCE_STYLES[m.correspondence]}`}
                      >
                        {formatAdvancedTutorText(m.correspondenceBadge, language)}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-3 text-xs text-[var(--ink-primary)]">
                      <span>
                        <strong>Legacy:</strong>{' '}
                        {m.legacyProvisions.length > 0 ? m.legacyProvisions.join(', ') : 'None'}
                      </span>
                      <span>
                        <strong>New Code:</strong>{' '}
                        {m.newProvisions.length > 0 ? m.newProvisions.join(', ') : 'Repealed / Omitted'}
                      </span>
                    </div>
                    <p className="text-xs text-[var(--ink-muted)] leading-relaxed break-words">
                      <strong>Substantive Note:</strong>{' '}
                      {formatAdvancedTutorText(m.substantiveChange, language)}
                    </p>
                    <p className="text-xs text-[var(--ink-muted)] leading-relaxed break-words">
                      <strong>Transitional Rule:</strong>{' '}
                      {formatAdvancedTutorText(m.transitionalProvision, language)}
                    </p>
                  </article>
                ))}
              </div>
            )}
          </div>

          {/* 4-Part Verification Checklist */}
          <div className="space-y-2">
            <h3 className="font-display text-base font-semibold text-[var(--ink-primary)]">
              Mandatory 4-Part Verification Checklist
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {verifyResult.fourPartChecklist.map((item) => (
                <div
                  key={item.pillar}
                  className="p-3 bg-[var(--bg-paper)] border border-[var(--border-hairline)] space-y-1 min-w-0"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[var(--ink-primary)]">
                      {formatAdvancedTutorText(item.title, language)}
                    </span>
                    <span
                      className={`text-[11px] font-semibold px-1.5 py-0.5 border shrink-0 ${
                        item.passed
                          ? 'bg-emerald-900/10 text-emerald-900 border-emerald-700/30'
                          : 'bg-amber-900/10 text-amber-900 border-amber-700/30'
                      }`}
                    >
                      {item.passed ? 'RECORDED' : 'ADVOCATE CHECK'}
                    </span>
                  </div>
                  <p className="text-xs text-[var(--ink-muted)] break-words">{item.note}</p>
                </div>
              ))}
            </div>
            <p className="text-xs text-[var(--accent-burgundy)] font-medium">
              {formatAdvancedTutorText(verifyResult.advocateWarning, language)}
            </p>
          </div>
        </div>
      )}

      {/* TAB (b): Deterministic Socratic Criminal-Law Tutor */}
      {activeTab === 'socratic' && (
        <div className="space-y-4 min-w-0" data-testid="phase63-socratic-panel">
          {/* Drill Selector */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
            {ADVANCED_SOCRATIC_DRILLS.map((drill) => {
              const active = drill.id === activeDrill.id;
              return (
                <button
                  key={drill.id}
                  type="button"
                  onClick={() => handleDrillSelect(drill.id)}
                  data-testid={`phase63-drill-${drill.id}`}
                  className={`text-left p-3 border transition-colors min-w-0 ${
                    active
                      ? 'bg-[var(--accent-burgundy)] text-white border-[var(--accent-burgundy)]'
                      : 'bg-[var(--bg-paper)] text-[var(--ink-primary)] border-[var(--border-hairline)] hover:border-[var(--accent-burgundy)]'
                  }`}
                >
                  <div className="text-[11px] uppercase tracking-wide opacity-80">
                    {drill.courtForum.split('(')[0].trim()}
                  </div>
                  <div className="text-xs sm:text-sm font-semibold mt-0.5 break-words">
                    {formatAdvancedTutorText(drill.title, language)}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Scenario Card */}
          <div className="p-4 bg-[var(--bg-paper)] border border-[var(--border-hairline)] space-y-3 min-w-0">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold text-[var(--accent-burgundy)]">
                {activeDrill.demoNotice}
              </span>
              <span className="text-xs font-semibold text-[var(--ink-muted)]">
                Step {stepIndex + 1} of {activeDrill.steps.length}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[var(--ink-primary)] leading-relaxed break-words">
              {formatAdvancedTutorText(activeDrill.factPattern, language)}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {activeDrill.primaryStatutes.map((st) => (
                <span
                  key={st}
                  className="px-2 py-0.5 text-[11px] font-medium bg-[var(--bg-surface)] border border-[var(--border-hairline)] text-[var(--ink-primary)]"
                >
                  {st}
                </span>
              ))}
            </div>
          </div>

          {/* Current Socratic Prompt + ReadAloudButton */}
          <div className="p-4 bg-[var(--bg-paper)] border border-[var(--accent-burgundy)]/40 space-y-3 min-w-0">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="space-y-1 min-w-0 flex-1">
                <h3 className="font-display text-base font-semibold text-[var(--ink-primary)] break-words">
                  {formatAdvancedTutorText(activeStep.prompt, language)}
                </h3>
                <p className="text-xs text-[var(--ink-muted)] italic break-words">
                  Socratic Probe: {formatAdvancedTutorText(activeStep.socraticProbe, language)}
                </p>
              </div>
            </div>

            <ReadAloudButton
              segments={socraticNarrationSegments}
              label="Socratic prompt"
              testId="phase63-socratic-read-aloud"
            />

            {/* Options */}
            <div className="space-y-2 pt-1" role="radiogroup" aria-label="Socratic response options">
              {activeStep.options.map((opt) => {
                const checked = selectedOptionId === opt.id;
                return (
                  <label
                    key={opt.id}
                    className={`flex items-start gap-2.5 p-3 border cursor-pointer text-xs sm:text-sm min-w-0 ${
                      checked
                        ? 'bg-[var(--bg-surface)] border-[var(--accent-burgundy)] text-[var(--ink-primary)]'
                        : 'bg-[var(--bg-surface)]/60 border-[var(--border-hairline)] text-[var(--ink-primary)]'
                    }`}
                  >
                    <input
                      type="radio"
                      name={`socratic-step-${activeStep.stepIndex}`}
                      value={opt.id}
                      checked={checked}
                      onChange={() => setSelectedOptionId(opt.id)}
                      className="mt-1 shrink-0"
                    />
                    <span className="break-words">
                      {formatAdvancedTutorText(opt.label, language)}
                    </span>
                  </label>
                );
              })}
            </div>

            {/* Optional learner reasoning */}
            <div className="space-y-1">
              <label
                htmlFor="phase63-learner-reasoning"
                className="block text-xs font-semibold text-[var(--ink-primary)]"
              >
                Optional Legal Reasoning Note (Synthetic Practice Only — Do NOT enter real client PII)
              </label>
              <textarea
                id="phase63-learner-reasoning"
                rows={2}
                value={learnerReasoning}
                onChange={(e) => setLearnerReasoning(e.target.value)}
                placeholder="Summarize your statutory basis and courtroom submission..."
                className="w-full px-3 py-2 text-xs sm:text-sm bg-[var(--bg-surface)] border border-[var(--border-hairline)] text-[var(--ink-primary)]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => void handleSubmitSocraticStep()}
                disabled={evaluatingStep}
                data-testid="phase63-submit-socratic"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold bg-[var(--accent-burgundy)] text-white min-h-[40px] disabled:opacity-60"
              >
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                {evaluatingStep ? 'Evaluating...' : 'Submit Socratic Response'}
              </button>
              {socraticEvaluation && socraticEvaluation.nextStepIndex !== null && (
                <button
                  type="button"
                  onClick={() => handleAdvanceStep(socraticEvaluation.nextStepIndex!)}
                  data-testid="phase63-next-socratic-step"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold bg-[var(--bg-surface)] border border-[var(--accent-burgundy)] text-[var(--accent-burgundy)] min-h-[40px]"
                >
                  Next Socratic Step ({socraticEvaluation.nextStepIndex + 1}/
                  {activeDrill.steps.length})
                </button>
              )}
            </div>

            {/* Deterministic Rubric Feedback */}
            {socraticEvaluation && (
              <div
                data-testid="phase63-socratic-feedback"
                className="p-3.5 bg-[var(--bg-surface)] border-l-4 border-[var(--accent-burgundy)] space-y-2 text-xs sm:text-sm"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <strong className="text-[var(--ink-primary)]">
                    Rubric Score: {socraticEvaluation.stepScore}% ·{' '}
                    {socraticEvaluation.isRecommendedChoice
                      ? 'Recommended Advocacy Track'
                      : 'Needs Statutory Refinement'}
                  </strong>
                  <span className="text-[11px] font-semibold text-[var(--accent-burgundy)]">
                    FILING-READY: FALSE
                  </span>
                </div>
                <p className="text-[var(--ink-primary)] leading-relaxed break-words">
                  {formatAdvancedTutorText(socraticEvaluation.rubricFeedback, language)}
                </p>
                <div className="flex flex-wrap gap-2 pt-1 text-xs">
                  {socraticEvaluation.statutoryCrossLinks.map((sec) => (
                    <button
                      key={sec}
                      type="button"
                      onClick={() => {
                        setActiveTab('verifier');
                        void runVerification(sec);
                      }}
                      className="px-2 py-1 bg-[var(--bg-paper)] border border-[var(--border-hairline)] text-[var(--accent-burgundy)] font-medium hover:border-[var(--accent-burgundy)]"
                    >
                      Verify {sec}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB (c): EN/PA/HI Legal Terminology & Latin Maxims Lookup */}
      {activeTab === 'terminology' && (
        <div className="space-y-4 min-w-0" data-testid="phase63-terminology-panel">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            <div className="md:col-span-6">
              <label
                htmlFor="phase63-term-search"
                className="block text-xs font-semibold text-[var(--ink-primary)] mb-1"
              >
                Search EN / ਪੰਜਾਬੀ / हिन्दी Legal Terms &amp; Latin Maxims
              </label>
              <input
                id="phase63-term-search"
                type="text"
                value={termQuery}
                onChange={(e) => setTermQuery(e.target.value)}
                placeholder="Search bail, BSA 63, Mens Rea, Audi alteram, ਜ਼ਮਾਨਤ..."
                className="w-full px-3 py-2 text-sm bg-[var(--bg-paper)] border border-[var(--border-hairline)] text-[var(--ink-primary)] min-h-[40px]"
              />
            </div>
            <div className="md:col-span-3">
              <label
                htmlFor="phase63-term-category"
                className="block text-xs font-semibold text-[var(--ink-primary)] mb-1"
              >
                Category
              </label>
              <select
                id="phase63-term-category"
                value={termCategory}
                onChange={(e) => setTermCategory(e.target.value as GlossaryCategory | 'all')}
                className="w-full px-3 py-2 text-sm bg-[var(--bg-paper)] border border-[var(--border-hairline)] text-[var(--ink-primary)] min-h-[40px]"
              >
                <option value="all">All Categories ({ADVANCED_LEGAL_GLOSSARY.length})</option>
                <option value="criminal_procedure">Criminal Procedure</option>
                <option value="evidence">Evidence</option>
                <option value="substantive_offence">Substantive Offence</option>
                <option value="latin_maxim">Latin Maxims</option>
              </select>
            </div>
            <div className="md:col-span-3">
              <label
                htmlFor="phase63-term-corr"
                className="block text-xs font-semibold text-[var(--ink-primary)] mb-1"
              >
                Correspondence
              </label>
              <select
                id="phase63-term-corr"
                value={termCorrespondence}
                onChange={(e) =>
                  setTermCorrespondence(
                    e.target.value as StatutoryCorrespondenceCategory | 'all'
                  )
                }
                className="w-full px-3 py-2 text-sm bg-[var(--bg-paper)] border border-[var(--border-hairline)] text-[var(--ink-primary)] min-h-[40px]"
              >
                <option value="all">All 4 Statuses</option>
                <option value="equivalent">Equivalent</option>
                <option value="partial_correspondence">Partial Correspondence</option>
                <option value="newly_introduced">Newly Introduced</option>
                <option value="repealed">Repealed</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {glossaryResult.entries.map((entry) => (
              <article
                key={entry.id}
                className="p-4 bg-[var(--bg-paper)] border border-[var(--border-hairline)] space-y-2 min-w-0"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="min-w-0">
                    <h3 className="font-display text-sm sm:text-base font-bold text-[var(--ink-primary)] break-words">
                      {formatAdvancedTutorText(entry.term, language)}
                    </h3>
                    <p className="text-[11px] text-[var(--ink-muted)]">
                      Pronunciation: {entry.transliteration}
                    </p>
                  </div>
                  <span
                    className={`px-2 py-0.5 text-[11px] font-semibold border shrink-0 ${CORRESPONDENCE_STYLES[entry.statutoryCrossRef.correspondence]}`}
                  >
                    {formatAdvancedTutorText(
                      CORRESPONDENCE_BADGE_LABELS[entry.statutoryCrossRef.correspondence],
                      language
                    )}
                  </span>
                </div>
                <p className="text-xs text-[var(--ink-primary)] leading-relaxed break-words">
                  {formatAdvancedTutorText(entry.definition, language)}
                </p>
                <div className="text-[11px] text-[var(--ink-muted)] flex flex-wrap gap-2">
                  <span>
                    <strong>Legacy:</strong> {entry.statutoryCrossRef.legacyRef}
                  </span>
                  <span>
                    <strong>New:</strong> {entry.statutoryCrossRef.newRef}
                  </span>
                </div>
                <p className="text-xs text-[var(--ink-muted)] border-t border-[var(--border-hairline)] pt-2 break-words">
                  <strong>Courtroom Usage:</strong>{' '}
                  {formatAdvancedTutorText(entry.courtroomUsage, language)}
                </p>
                <ReadAloudButton
                  segments={buildTutorNarrationSegments(entry.term, language)}
                  label={`Read ${entry.term.en}`}
                  testId={`phase63-term-audio-${entry.id}`}
                />
              </article>
            ))}
          </div>
        </div>
      )}

      {/* TAB (d): Safety & Privacy Lock Self-Test + Printable Study Sheet */}
      {activeTab === 'safety' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 min-w-0" data-testid="phase63-safety-panel">
          <div className="lg:col-span-6 space-y-3 min-w-0">
            <h3 className="font-display text-base font-semibold text-[var(--ink-primary)] flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-[var(--accent-burgundy)]" aria-hidden="true" />
              Live HTTP 422 Safety &amp; Privacy Lock Self-Test
            </h3>
            <p className="text-xs text-[var(--ink-muted)]">
              Fires 5 forbidden override payloads directly to{' '}
              <code>POST /api/advanced-legal-tutor</code> to verify live server-side HTTP 422
              rejection.
            </p>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="p-2.5 bg-[var(--bg-paper)] border border-[var(--border-hairline)]">
                paidAiEnabled: <strong>{String(ADVANCED_LEGAL_TUTOR_POLICY.paidAiEnabled)}</strong>
              </div>
              <div className="p-2.5 bg-[var(--bg-paper)] border border-[var(--border-hairline)]">
                externalAiEnabled:{' '}
                <strong>{String(ADVANCED_LEGAL_TUTOR_POLICY.externalAiEnabled)}</strong>
              </div>
              <div className="p-2.5 bg-[var(--bg-paper)] border border-[var(--border-hairline)]">
                goodLawAllowed:{' '}
                <strong>{String(ADVANCED_LEGAL_TUTOR_POLICY.goodLawAllowed)}</strong>
              </div>
              <div className="p-2.5 bg-[var(--bg-paper)] border border-[var(--border-hairline)]">
                filingReady: <strong>{String(ADVANCED_LEGAL_TUTOR_POLICY.filingReady)}</strong>
              </div>
            </div>

            <button
              type="button"
              onClick={() => void runSafetyLockSelfTest()}
              disabled={runningSafetyTest}
              data-testid="phase63-run-422-test"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold bg-[var(--accent-burgundy)] text-white min-h-[40px] disabled:opacity-60"
            >
              <Lock className="w-4 h-4" aria-hidden="true" />
              {runningSafetyTest ? 'Running HTTP 422 Probes...' : 'Run Live HTTP 422 Self-Test'}
            </button>

            {safetyResults.length > 0 && (
              <div className="space-y-2" data-testid="phase63-422-results">
                {safetyResults.map((row) => (
                  <div
                    key={row.label}
                    className="p-2.5 bg-[var(--bg-paper)] border border-[var(--border-hairline)] text-xs space-y-0.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <strong className="text-[var(--ink-primary)]">{row.label}</strong>
                      <span
                        className={`px-2 py-0.5 font-semibold border ${
                          row.blocked
                            ? 'bg-emerald-900/10 text-emerald-900 border-emerald-700/40'
                            : 'bg-rose-900/10 text-rose-900 border-rose-700/40'
                        }`}
                      >
                        HTTP {row.httpStatus} {row.blocked ? 'BLOCKED' : 'UNEXPECTED'}
                      </span>
                    </div>
                    <p className="text-[var(--ink-muted)] break-words">{row.detail}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-6 space-y-3 min-w-0">
            <h3 className="font-display text-base font-semibold text-[var(--ink-primary)] flex items-center gap-2">
              <FileText className="w-4 h-4 text-[var(--accent-burgundy)]" aria-hidden="true" />
              Printable Study Sheet (FILING-READY: FALSE)
            </h3>
            <pre className="p-3 bg-[var(--bg-paper)] border border-[var(--border-hairline)] text-[11px] text-[var(--ink-primary)] whitespace-pre-wrap break-words max-h-64 overflow-y-auto">
              {printableSummary}
            </pre>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold bg-[var(--bg-paper)] border border-[var(--accent-burgundy)] text-[var(--accent-burgundy)] min-h-[38px]"
              >
                <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                Print Study Sheet
              </button>
              <button
                type="button"
                onClick={() => void handleCopySummary()}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold bg-[var(--bg-paper)] border border-[var(--border-hairline)] text-[var(--ink-primary)] min-h-[38px]"
              >
                {copiedSummary ? 'Copied Summary' : 'Copy Summary Text'}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
