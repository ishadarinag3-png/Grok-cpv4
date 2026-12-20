'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowUpRight,
  BarChart3,
  BookOpen,
  CheckCircle2,
  GraduationCap,
  HelpCircle,
  Languages,
  Printer,
  Scale,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  DEFAULT_STUDY_TRACK_SCORES,
  PRACTICE_TUTOR_DISCLAIMER,
  PRACTICE_TUTOR_DRILLS,
  PRACTICE_TUTOR_POLICY,
  TUTOR_DEMO_BADGE,
  computeGuidedStudyAnalytics,
  evaluateTutorResponse,
  formatTutorText,
  type GuidedStudyAnalyticsSuccess,
  type TutorDrillId,
  type TutorEvaluationSuccess,
  type TutorLanguageMode,
} from '@/lib/practice-tutor-analytics';
import { AdvancedLegalTutorPanel } from '@/components/tutor/AdvancedLegalTutorPanel';

const LANGUAGE_OPTIONS: ReadonlyArray<{ id: TutorLanguageMode; label: string }> = [
  { id: 'en', label: 'English' },
  { id: 'pa', label: 'ਪੰਜਾਬੀ' },
  { id: 'hi', label: 'हिन्दी' },
  { id: 'en-pa', label: 'EN + PA' },
];

export function PracticeTutorClient() {
  const [language, setLanguage] = useState<TutorLanguageMode>('en');
  const [selectedDrillId, setSelectedDrillId] = useState<TutorDrillId>(
    'anticipatory-bail-viva'
  );
  const [selectedIssuesByDrill, setSelectedIssuesByDrill] = useState<
    Record<string, string[]>
  >({
    'anticipatory-bail-viva': ['ab-issue-custodial-necessity'],
  });
  const [revealedHintsByDrill, setRevealedHintsByDrill] = useState<
    Record<string, number>
  >({
    'anticipatory-bail-viva': 1,
  });
  const [advocateNote, setAdvocateNote] = useState<string>('');
  const [trackScores, setTrackScores] = useState<Record<TutorDrillId, number>>({
    ...DEFAULT_STUDY_TRACK_SCORES,
  });

  const [serverEvaluation, setServerEvaluation] =
    useState<TutorEvaluationSuccess | null>(null);
  const [serverAnalytics, setServerAnalytics] =
    useState<GuidedStudyAnalyticsSuccess | null>(null);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [statusMessage, setStatusMessage] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string>('');

  const activeDrill = useMemo(
    () =>
      PRACTICE_TUTOR_DRILLS.find((d) => d.id === selectedDrillId) ??
      PRACTICE_TUTOR_DRILLS[0],
    [selectedDrillId]
  );

  const activeSelectedIds = useMemo(
    () => selectedIssuesByDrill[activeDrill.id] ?? [],
    [selectedIssuesByDrill, activeDrill.id]
  );

  const revealedHintCount = revealedHintsByDrill[activeDrill.id] ?? 0;

  const localAnalytics = useMemo(() => {
    const res = computeGuidedStudyAnalytics(trackScores);
    return res.ok ? res : null;
  }, [trackScores]);

  const displayedAnalytics = serverAnalytics ?? localAnalytics;

  const displayedEvaluation =
    serverEvaluation && serverEvaluation.drillId === activeDrill.id
      ? serverEvaluation
      : null;

  function toggleIssue(issueId: string) {
    setSelectedIssuesByDrill((prev) => {
      const current = prev[activeDrill.id] ?? [];
      const exists = current.includes(issueId);
      const next = exists
        ? current.filter((id) => id !== issueId)
        : [...current, issueId];
      return { ...prev, [activeDrill.id]: next };
    });
  }

  function revealNextHint() {
    setRevealedHintsByDrill((prev) => {
      const current = prev[activeDrill.id] ?? 0;
      const next = Math.min(activeDrill.socraticHints.length, current + 1);
      return { ...prev, [activeDrill.id]: next };
    });
  }

  async function handleSubmitEvaluation() {
    setSubmitting(true);
    setErrorMessage('');
    setStatusMessage('');

    try {
      const evalRes = await fetch('/api/practice-tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'evaluate_drill',
          drillId: activeDrill.id,
          selectedIssueIds: activeSelectedIds,
          advocateNote,
          language,
        }),
      });
      const evalJson = await evalRes.json();

      if (!evalRes.ok || !evalJson.ok) {
        setErrorMessage(
          Array.isArray(evalJson.errors)
            ? evalJson.errors.join(' ')
            : 'Unable to evaluate drill.'
        );
        return;
      }

      const evaluation = evalJson.evaluation as TutorEvaluationSuccess;
      setServerEvaluation(evaluation);

      const updatedScores: Record<TutorDrillId, number> = {
        ...trackScores,
        [activeDrill.id]: evaluation.scorePercent,
      };
      setTrackScores(updatedScores);

      const analyticsRes = await fetch('/api/practice-tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'compute_analytics',
          completedTrackScores: updatedScores,
        }),
      });
      const analyticsJson = await analyticsRes.json();
      if (analyticsRes.ok && analyticsJson.ok) {
        setServerAnalytics(analyticsJson.analytics as GuidedStudyAnalyticsSuccess);
      }

      setStatusMessage(
        `Server-verified deterministic rubric score: ${evaluation.scorePercent}% · FILING-READY: FALSE · Study analytics refreshed.`
      );
    } catch {
      // Deterministic local fallback if offline
      const localEval = evaluateTutorResponse(
        activeDrill.id,
        activeSelectedIds,
        advocateNote,
        { language }
      );
      if (localEval.ok) {
        setServerEvaluation(localEval);
        setTrackScores((prev) => ({
          ...prev,
          [activeDrill.id]: localEval.scorePercent,
        }));
        setStatusMessage(
          `Local deterministic rubric score: ${localEval.scorePercent}% · FILING-READY: FALSE.`
        );
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
      {/* Header Banner */}
      <header className="bg-[var(--bg-surface)] border-2 border-[var(--border-ornamental)] p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold uppercase tracking-wider bg-[var(--accent-burgundy)] text-white">
              <GraduationCap className="w-3.5 h-3.5" aria-hidden="true" />
              Phase 63 &amp; 52
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold border border-[var(--accent-burgundy)] text-[var(--accent-burgundy)] bg-[var(--bg-paper)]">
              <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
              FILING-READY: FALSE
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium border border-[var(--border-hairline)] text-[var(--ink-primary)] bg-[var(--bg-paper)]">
              PAID AI: DISABLED · ZERO EXTERNAL AI
            </span>
          </div>

          {/* Language Switcher */}
          <div
            role="group"
            aria-label="Tutor language mode"
            className="flex flex-wrap items-center gap-1.5"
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
                  className={`px-2.5 py-1.5 text-xs font-semibold border transition-colors min-h-[36px] ${
                    active
                      ? 'bg-[var(--accent-burgundy)] text-white border-[var(--accent-burgundy)]'
                      : 'bg-[var(--bg-paper)] text-[var(--ink-primary)] border-[var(--border-hairline)] hover:border-[var(--accent-burgundy)]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-burgundy)]">
            {TUTOR_DEMO_BADGE}
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[var(--ink-primary)] leading-tight">
            Deterministic Local Legal Practice Tutor &amp; Guided Study Analytics
          </h1>
          <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
            {formatTutorText(PRACTICE_TUTOR_DISCLAIMER, language)}
          </p>
        </div>

        {/* Policy Hard-Lock Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-[var(--border-hairline)] text-xs">
          <div className="bg-[var(--bg-paper)] border border-[var(--border-hairline)] px-3 py-2">
            <span className="block text-[var(--ink-muted)]">External Paid AI</span>
            <strong className="text-[var(--ink-primary)]">
              {PRACTICE_TUTOR_POLICY.paidAiEnabled ? 'Enabled' : 'Hard-Disabled (Local Only)'}
            </strong>
          </div>
          <div className="bg-[var(--bg-paper)] border border-[var(--border-hairline)] px-3 py-2">
            <span className="block text-[var(--ink-muted)]">Export Filing Status</span>
            <strong className="text-[var(--ink-primary)]">
              {PRACTICE_TUTOR_POLICY.filingReadyAllowed ? 'Allowed' : 'Always filingReady: false'}
            </strong>
          </div>
          <div className="bg-[var(--bg-paper)] border border-[var(--border-hairline)] px-3 py-2">
            <span className="block text-[var(--ink-muted)]">Client Notes Storage</span>
            <strong className="text-[var(--ink-primary)]">Blocked (Memory-Only Demo)</strong>
          </div>
          <div className="bg-[var(--bg-paper)] border border-[var(--border-hairline)] px-3 py-2">
            <span className="block text-[var(--ink-muted)]">Assumed good_law</span>
            <strong className="text-[var(--ink-primary)]">Forbidden (4-Part Verified)</strong>
          </div>
        </div>
        {/* Phase 63 Jump Link */}
        <div className="pt-2 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs text-[var(--ink-muted)]">
            Phase 63 C4 Punjabi-English Legal Intelligence: Citation Verifier, Socratic Tutor &amp; EN/PA/HI Lexicon
          </span>
          <a
            href="#phase63-tutor-verifier"
            data-testid="jump-to-phase63-verifier"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-[var(--accent-burgundy)] text-white hover:opacity-95"
          >
            Jump to Phase 63 Verifier &amp; Socratic Tutor
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </header>

      {/* Main 2-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Phase 63 Practice Tutor */}
        <section
          aria-labelledby="tutor-drills-heading"
          className="lg:col-span-7 space-y-5 min-w-0"
        >
          {/* Drill Selector */}
          <div className="bg-[var(--bg-surface)] border border-[var(--border-hairline)] p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2
                id="tutor-drills-heading"
                className="font-display text-lg font-semibold text-[var(--ink-primary)] flex items-center gap-2"
              >
                <Scale className="w-5 h-5 text-[var(--accent-burgundy)] shrink-0" aria-hidden="true" />
                5 Punjab Criminal-Practice Viva &amp; Issue-Spotting Drills
              </h2>
              <span className="text-xs font-medium text-[var(--ink-muted)]">
                Sangrur · Sunam · P&amp;H HC
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {PRACTICE_TUTOR_DRILLS.map((drill) => {
                const isSelected = drill.id === activeDrill.id;
                const score = trackScores[drill.id] ?? 0;
                return (
                  <button
                    key={drill.id}
                    type="button"
                    onClick={() => {
                      setSelectedDrillId(drill.id);
                      setErrorMessage('');
                      setStatusMessage('');
                    }}
                    aria-pressed={isSelected}
                    className={`text-left p-3 border transition-colors min-w-0 ${
                      isSelected
                        ? 'bg-[var(--accent-burgundy)] text-white border-[var(--accent-burgundy)]'
                        : 'bg-[var(--bg-paper)] text-[var(--ink-primary)] border-[var(--border-hairline)] hover:border-[var(--accent-burgundy)]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-wide opacity-90">
                      <span className="truncate">{formatTutorText(drill.trackTitle, language)}</span>
                      <span className="shrink-0">{score}%</span>
                    </div>
                    <div className="text-sm font-semibold mt-1 leading-snug break-words">
                      {formatTutorText(drill.title, language)}
                    </div>
                    <div className="text-[11px] mt-1 opacity-85 truncate">
                      {drill.statuteFocus}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Drill Workspace */}
          <div className="bg-[var(--bg-surface)] border border-[var(--border-ornamental)] p-5 space-y-5">
            <div className="space-y-2 border-b border-[var(--border-hairline)] pb-4">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="px-2 py-0.5 font-semibold bg-[var(--bg-paper)] border border-[var(--border-hairline)] text-[var(--ink-primary)]">
                  {activeDrill.difficulty}
                </span>
                <span className="px-2 py-0.5 font-medium bg-[var(--bg-paper)] border border-[var(--border-hairline)] text-[var(--ink-muted)]">
                  {formatTutorText(activeDrill.forum, language)}
                </span>
                <span className="px-2 py-0.5 font-medium bg-[var(--bg-paper)] border border-[var(--border-hairline)] text-[var(--ink-muted)]">
                  {activeDrill.statuteFocus}
                </span>
              </div>
              <h3 className="font-display text-xl font-bold text-[var(--ink-primary)]">
                {formatTutorText(activeDrill.title, language)}
              </h3>
              <p className="text-sm text-[var(--ink-primary)] bg-[var(--bg-paper)] border-l-4 border-[var(--accent-burgundy)] p-3 leading-relaxed">
                {formatTutorText(activeDrill.factPattern, language)}
              </p>
              <p className="text-sm font-semibold text-[var(--accent-burgundy)] pt-1">
                {formatTutorText(activeDrill.vivaQuestion, language)}
              </p>
            </div>

            {/* Issue-Spotting Checkboxes */}
            <fieldset className="space-y-2.5">
              <legend className="text-sm font-semibold text-[var(--ink-primary)] mb-1">
                Select the legally sound issues to argue (avoid legal-error distractors):
              </legend>
              {activeDrill.issues.map((issue) => {
                const checked = activeSelectedIds.includes(issue.id);
                return (
                  <label
                    key={issue.id}
                    className={`flex items-start gap-3 p-3 border cursor-pointer transition-colors ${
                      checked
                        ? 'bg-[var(--bg-paper)] border-[var(--accent-burgundy)]'
                        : 'bg-[var(--bg-surface)] border-[var(--border-hairline)] hover:border-[var(--accent-burgundy)]'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleIssue(issue.id)}
                      className="mt-1 h-4 w-4 accent-[var(--accent-burgundy)] shrink-0"
                    />
                    <span className="text-sm text-[var(--ink-primary)] leading-snug break-words">
                      {formatTutorText(issue.label, language)}
                    </span>
                  </label>
                );
              })}
            </fieldset>

            {/* Progressive Socratic Hints */}
            <div className="bg-[var(--bg-paper)] border border-[var(--border-hairline)] p-4 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="text-sm font-semibold text-[var(--ink-primary)] flex items-center gap-1.5">
                  <HelpCircle className="w-4 h-4 text-[var(--accent-burgundy)]" aria-hidden="true" />
                  Progressive Socratic Hints ({revealedHintCount}/{activeDrill.socraticHints.length})
                </h4>
                <button
                  type="button"
                  onClick={revealNextHint}
                  disabled={revealedHintCount >= activeDrill.socraticHints.length}
                  className="px-3 py-1.5 text-xs font-semibold border border-[var(--accent-burgundy)] text-[var(--accent-burgundy)] bg-[var(--bg-surface)] hover:bg-[var(--accent-burgundy)] hover:text-white disabled:opacity-50 transition-colors min-h-[36px]"
                >
                  {revealedHintCount >= activeDrill.socraticHints.length
                    ? 'All Hints Revealed'
                    : 'Reveal Next Hint'}
                </button>
              </div>
              {revealedHintCount === 0 ? (
                <p className="text-xs text-[var(--ink-muted)]">
                  Try spotting the issues first, or reveal a Socratic hint step-by-step.
                </p>
              ) : (
                <ol className="space-y-1.5 list-decimal list-inside text-xs text-[var(--ink-primary)]">
                  {activeDrill.socraticHints.slice(0, revealedHintCount).map((hint, idx) => (
                    <li key={idx} className="leading-relaxed">
                      {formatTutorText(hint, language)}
                    </li>
                  ))}
                </ol>
              )}
            </div>

            {/* Optional Synthetic Rehearsal Note (Memory-Only) */}
            <div className="space-y-1.5">
              <label
                htmlFor="tutor-advocate-note"
                className="block text-xs font-semibold text-[var(--ink-primary)]"
              >
                Optional Synthetic Viva Outline Note (Memory-Only — Never enter real client names or confidential facts)
              </label>
              <textarea
                id="tutor-advocate-note"
                rows={2}
                value={advocateNote}
                onChange={(e) => setAdvocateNote(e.target.value)}
                placeholder="Draft your 2-line synthetic oral opening for Sangrur / Sunam / P&H HC practice..."
                className="w-full px-3 py-2 text-sm bg-[var(--bg-paper)] border border-[var(--border-hairline)] text-[var(--ink-primary)] focus:outline-none focus:border-[var(--accent-burgundy)]"
              />
            </div>

            {/* Submit & Print Actions */}
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleSubmitEvaluation}
                disabled={submitting}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold bg-[var(--accent-burgundy)] text-white hover:opacity-95 disabled:opacity-60 min-h-[44px]"
              >
                <Sparkles className="w-4 h-4" aria-hidden="true" />
                {submitting ? 'Evaluating Rubric…' : 'Evaluate Viva Response (Local Rubric)'}
              </button>

              {displayedEvaluation && (
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 px-3.5 py-2.5 text-xs font-semibold border border-[var(--border-hairline)] bg-[var(--bg-paper)] text-[var(--ink-primary)] hover:border-[var(--accent-burgundy)] min-h-[44px]"
                >
                  <Printer className="w-4 h-4" aria-hidden="true" />
                  Print Practice Feedback (Not Filing-Ready)
                </button>
              )}
            </div>

            {statusMessage && (
              <p
                role="status"
                className="text-xs font-semibold text-[var(--accent-burgundy)] bg-[var(--bg-paper)] border border-[var(--accent-burgundy)] px-3 py-2"
              >
                {statusMessage}
              </p>
            )}
            {errorMessage && (
              <p
                role="alert"
                className="text-xs font-semibold text-red-800 bg-red-50 border border-red-300 px-3 py-2"
              >
                {errorMessage}
              </p>
            )}
          </div>

          {/* Rubric Evaluation Feedback Report */}
          {displayedEvaluation && (
            <div
              aria-labelledby="rubric-feedback-heading"
              className="bg-[var(--bg-surface)] border-2 border-[var(--accent-burgundy)] p-5 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-3">
                <div>
                  <h3
                    id="rubric-feedback-heading"
                    className="font-display text-lg font-bold text-[var(--ink-primary)]"
                  >
                    Deterministic Rubric Feedback · Score: {displayedEvaluation.scorePercent}%
                  </h3>
                  <p className="text-xs text-[var(--ink-muted)]">
                    {displayedEvaluation.feedbackReport.summary}
                  </p>
                </div>
                <span className="px-2.5 py-1 text-xs font-bold bg-[var(--accent-burgundy)] text-white">
                  FILING-READY: FALSE
                </span>
              </div>

              {/* Matched / Missed / Distractors */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="bg-[var(--bg-paper)] border border-[var(--border-hairline)] p-3 space-y-1.5">
                  <h4 className="font-semibold text-[var(--ink-primary)] flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                    Matched Core Issues ({displayedEvaluation.matchedCoreIssues.length})
                  </h4>
                  {displayedEvaluation.matchedCoreIssues.length === 0 ? (
                    <p className="text-[var(--ink-muted)]">None selected yet.</p>
                  ) : (
                    <ul className="space-y-1.5">
                      {displayedEvaluation.matchedCoreIssues.map((item) => (
                        <li key={item.id} className="text-[var(--ink-primary)]">
                          <strong>•</strong> {formatTutorText(item.label, language)}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="bg-[var(--bg-paper)] border border-[var(--border-hairline)] p-3 space-y-1.5">
                  <h4 className="font-semibold text-[var(--ink-primary)] flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4 text-amber-700" aria-hidden="true" />
                    Missed Core Issues ({displayedEvaluation.missedCoreIssues.length})
                  </h4>
                  {displayedEvaluation.missedCoreIssues.length === 0 ? (
                    <p className="text-emerald-800 font-medium">All core issues spotted!</p>
                  ) : (
                    <ul className="space-y-1.5">
                      {displayedEvaluation.missedCoreIssues.map((item) => (
                        <li key={item.id} className="text-[var(--ink-primary)]">
                          <strong>•</strong> {formatTutorText(item.label, language)}
                          <span className="block text-[var(--ink-muted)] mt-0.5">
                            {formatTutorText(item.rationale, language)}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>

              {displayedEvaluation.falsePositiveIssues.length > 0 && (
                <div className="bg-amber-50 border border-amber-300 p-3 text-xs space-y-1">
                  <strong className="text-amber-900">
                    Legal-Error Distractors Flagged ({displayedEvaluation.falsePositiveIssues.length}):
                  </strong>
                  {displayedEvaluation.falsePositiveIssues.map((item) => (
                    <p key={item.id} className="text-amber-900">
                      • {formatTutorText(item.rationale, language)}
                    </p>
                  ))}
                </div>
              )}

              {/* Linked Phase 41 Statutory Mappings & Phase 47-48 Bilingual Lexicon */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="bg-[var(--bg-paper)] border border-[var(--border-hairline)] p-3 space-y-2">
                  <h4 className="font-semibold text-[var(--ink-primary)] flex items-center gap-1.5">
                    <BookOpen className="w-4 h-4 text-[var(--accent-burgundy)]" aria-hidden="true" />
                    Linked Phase 41 Statutory Comparisons
                  </h4>
                  {displayedEvaluation.linkedStatutoryMappings.map((m) => (
                    <div key={m.id} className="border-t border-[var(--border-hairline)] pt-1.5 first:border-t-0 first:pt-0">
                      <div className="font-semibold text-[var(--ink-primary)]">
                        {m.legacyProvisions.map((p) => p.label).join(', ')} → {m.newProvisions.map((p) => p.label).join(', ')}
                      </div>
                      <div className="text-[var(--ink-muted)]">
                        Type: {m.correspondence}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="bg-[var(--bg-paper)] border border-[var(--border-hairline)] p-3 space-y-2">
                  <h4 className="font-semibold text-[var(--ink-primary)] flex items-center gap-1.5">
                    <Languages className="w-4 h-4 text-[var(--accent-burgundy)]" aria-hidden="true" />
                    Linked Punjabi-English Courtroom Terms
                  </h4>
                  {displayedEvaluation.linkedBilingualTerms.map((term) => (
                    <div key={term.id} className="border-t border-[var(--border-hairline)] pt-1.5 first:border-t-0 first:pt-0">
                      <div className="font-semibold text-[var(--ink-primary)]">
                        {term.punjabiGurmukhi} ({term.transliteration})
                      </div>
                      <div className="text-[var(--ink-muted)]">{term.term.en}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Mandatory Advocate Verification Checklist */}
              <div className="bg-[var(--bg-paper)] border border-[var(--border-hairline)] p-3 text-xs space-y-1">
                <p className="font-semibold text-[var(--ink-primary)]">
                  Mandatory Advocate Verification Checklist (filingReady: false):
                </p>
                <ul className="list-disc list-inside space-y-1 text-[var(--ink-muted)]">
                  {displayedEvaluation.feedbackReport.mandatoryChecklist.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </section>

        {/* Right: Phase 52 Guided Study Analytics & Readiness Tracker */}
        <aside
          aria-labelledby="study-analytics-heading"
          className="lg:col-span-5 space-y-5 min-w-0"
        >
          {displayedAnalytics && (
            <div className="bg-[var(--bg-surface)] border-2 border-[var(--border-ornamental)] p-5 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h2
                  id="study-analytics-heading"
                  className="font-display text-lg font-bold text-[var(--ink-primary)] flex items-center gap-2"
                >
                  <BarChart3 className="w-5 h-5 text-[var(--accent-burgundy)] shrink-0" aria-hidden="true" />
                  Phase 52 · Guided Study Analytics
                </h2>
                <span className="px-2.5 py-1 text-xs font-bold bg-[var(--accent-burgundy)] text-white">
                  {displayedAnalytics.overallReadinessPercent}% Ready
                </span>
              </div>

              <p className="text-xs text-[var(--ink-muted)] leading-relaxed">
                Non-sensitive practice readiness across all 5 Punjab criminal-practice tracks.
                Confidential client notes are blocked by storage safety policy.
              </p>

              {/* Weakest Track Callout */}
              <div className="bg-[var(--bg-paper)] border-l-4 border-[var(--accent-burgundy)] p-3 space-y-1">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--accent-burgundy)]">
                  Priority Focus Area (Weakest Track)
                </span>
                <p className="text-sm font-semibold text-[var(--ink-primary)]">
                  {formatTutorText(displayedAnalytics.weakestTrack.trackTitle, language)} (
                  {displayedAnalytics.weakestTrack.scorePercent}%)
                </p>
                <p className="text-xs text-[var(--ink-muted)]">
                  {displayedAnalytics.weakestTrack.statuteFocus}
                </p>
              </div>

              {/* 5 Track Progress Bars */}
              <div className="space-y-3">
                {displayedAnalytics.tracks.map((track) => (
                  <div key={track.drillId} className="space-y-1">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <button
                        type="button"
                        onClick={() => setSelectedDrillId(track.drillId)}
                        className="font-semibold text-[var(--ink-primary)] hover:text-[var(--accent-burgundy)] text-left truncate"
                      >
                        {formatTutorText(track.trackTitle, language)}
                      </button>
                      <span className="font-bold text-[var(--ink-primary)] shrink-0">
                        {track.scorePercent}%
                      </span>
                    </div>
                    <div
                      className="w-full h-2.5 bg-[var(--bg-paper)] border border-[var(--border-hairline)] overflow-hidden"
                      role="progressbar"
                      aria-valuenow={track.scorePercent}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-label={track.trackTitle.en}
                    >
                      <div
                        className="h-full bg-[var(--accent-burgundy)] transition-all duration-300"
                        style={{ width: `${track.scorePercent}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Recommended Next Academy Modules */}
              <div className="pt-3 border-t border-[var(--border-hairline)] space-y-2.5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--ink-primary)]">
                  Recommended Next Academy Modules
                </h3>
                <div className="space-y-2">
                  {displayedAnalytics.recommendedNextModules.map((mod) => (
                    <Link
                      key={mod.href}
                      href={mod.href}
                      className="flex items-start justify-between gap-2 p-3 bg-[var(--bg-paper)] border border-[var(--border-hairline)] hover:border-[var(--accent-burgundy)] transition-colors"
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-[var(--ink-primary)] break-words">
                          {formatTutorText(mod.title, language)}
                        </div>
                        <div className="text-[11px] text-[var(--ink-muted)] mt-0.5 break-words">
                          {formatTutorText(mod.reason, language)}
                        </div>
                      </div>
                      <ArrowUpRight
                        className="w-4 h-4 text-[var(--accent-burgundy)] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  ))}
                </div>
              </div>

              {/* Quick Cross-Links */}
              <div className="pt-2 border-t border-[var(--border-hairline)] flex flex-wrap gap-2 text-xs">
                <Link
                  href="/legal-digests"
                  className="px-2.5 py-1.5 bg-[var(--bg-paper)] border border-[var(--border-hairline)] text-[var(--ink-primary)] hover:border-[var(--accent-burgundy)] font-medium"
                >
                  Digests &amp; Bilingual Lexicon
                </Link>
                <Link
                  href="/court-workflows"
                  className="px-2.5 py-1.5 bg-[var(--bg-paper)] border border-[var(--border-hairline)] text-[var(--ink-primary)] hover:border-[var(--accent-burgundy)] font-medium"
                >
                  Punjab Court Workflows
                </Link>
                <Link
                  href="/practice-hub"
                  className="px-2.5 py-1.5 bg-[var(--bg-paper)] border border-[var(--border-hairline)] text-[var(--ink-primary)] hover:border-[var(--accent-burgundy)] font-medium"
                >
                  Unified Practice Hub
                </Link>
              </div>
            </div>
          )}
        </aside>
      </div>

      {/* Phase 63 — Advanced AI Legal Tutor & Verification (C4) */}
      <AdvancedLegalTutorPanel language={language} onLanguageChange={setLanguage} />
    </div>
  );
}
