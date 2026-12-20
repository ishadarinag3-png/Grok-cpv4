'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Gavel,
  Scale,
  Lock,
  AlertTriangle,
  CheckCircle2,
  ShieldAlert,
  XCircle,
  ArrowRight,
  RotateCcw,
  Building2,
  BookOpen,
} from 'lucide-react';
import { useAcademy } from '@/components/AcademyProvider';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { StatusIndicator } from '@/components/ui/StatusIndicator';
import {
  COURTROOM_SIMULATOR_DISCLAIMER,
  SIMULATOR_FORUMS,
  SIMULATOR_SCENARIOS,
  assertSimulatorStorageSafety,
  evaluateSimulatorDebrief,
  evaluateSimulatorDecision,
  formatSimulatorText,
  getLinkedSimulatorStatutoryMapping,
  getLocalizedSimulatorStrings,
  type ChoiceRating,
} from '@/lib/courtroom-simulator';
import { getLocalizedMappingText } from '@/lib/statutory-comparison';
import type { LanguageMode } from '@/lib/legal-data';

const LANG_OPTIONS: Array<{ id: LanguageMode; label: string }> = [
  { id: 'en', label: 'EN' },
  { id: 'pa', label: 'ਪੰਜਾਬੀ' },
  { id: 'hi', label: 'हिन्दी' },
  { id: 'bilingual', label: 'EN+PA' },
];

function getRatingStyles(rating: ChoiceRating): {
  border: string;
  bg: string;
  badge: string;
  Icon: typeof CheckCircle2;
} {
  if (rating === 'strong') {
    return {
      border: 'border-emerald-700/40',
      bg: 'bg-emerald-50/70 dark:bg-emerald-950/30',
      badge: 'text-emerald-900 dark:text-emerald-200',
      Icon: CheckCircle2,
    };
  }
  if (rating === 'risky') {
    return {
      border: 'border-amber-700/40',
      bg: 'bg-amber-50/70 dark:bg-amber-950/30',
      badge: 'text-amber-900 dark:text-amber-200',
      Icon: ShieldAlert,
    };
  }
  return {
    border: 'border-rose-700/40',
    bg: 'bg-rose-50/70 dark:bg-rose-950/30',
    badge: 'text-rose-900 dark:text-rose-200',
    Icon: XCircle,
  };
}

export function CourtroomSimulatorClient() {
  const { language, setLanguage } = useAcademy();
  const copy = useMemo(() => getLocalizedSimulatorStrings(language), [language]);
  const storagePolicy = useMemo(() => assertSimulatorStorageSafety(), []);

  // Memory-only simulation state — NEVER persisted to unencrypted localStorage
  const [selectedScenarioId, setSelectedScenarioId] = useState<string>(SIMULATOR_SCENARIOS[0].id);
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);
  const [selectedChoices, setSelectedChoices] = useState<Record<string, string>>({});
  const [showDebrief, setShowDebrief] = useState<boolean>(false);

  const scenario = useMemo(
    () => SIMULATOR_SCENARIOS.find((s) => s.id === selectedScenarioId) ?? SIMULATOR_SCENARIOS[0],
    [selectedScenarioId]
  );

  const forum = useMemo(
    () => SIMULATOR_FORUMS.find((f) => f.id === scenario.forumId) ?? SIMULATOR_FORUMS[0],
    [scenario.forumId]
  );

  const currentStep = scenario.steps[currentStepIndex] ?? scenario.steps[0];
  const activeChoiceId = selectedChoices[currentStep.id];

  const activeDecision = useMemo(() => {
    if (!activeChoiceId) return null;
    return evaluateSimulatorDecision({
      scenarioId: scenario.id,
      stepId: currentStep.id,
      choiceId: activeChoiceId,
    });
  }, [activeChoiceId, currentStep.id, scenario.id]);

  const linkedMapping = useMemo(
    () => getLinkedSimulatorStatutoryMapping(currentStep.linkedStatutoryId),
    [currentStep.linkedStatutoryId]
  );

  const debriefResult = useMemo(() => {
    if (!showDebrief) return null;
    const selections = scenario.steps
      .map((st) => ({ stepId: st.id, choiceId: selectedChoices[st.id] || '' }))
      .filter((s) => s.choiceId.length > 0);
    if (selections.length !== scenario.steps.length) return null;
    return evaluateSimulatorDebrief({
      scenarioId: scenario.id,
      selections,
    });
  }, [scenario, selectedChoices, showDebrief]);

  function handleSelectScenario(id: string) {
    setSelectedScenarioId(id);
    setCurrentStepIndex(0);
    setSelectedChoices({});
    setShowDebrief(false);
  }

  function handleChooseOption(choiceId: string) {
    setSelectedChoices((prev) => ({
      ...prev,
      [currentStep.id]: choiceId,
    }));
  }

  function handleNextOrDebrief() {
    if (currentStepIndex < scenario.steps.length - 1) {
      setCurrentStepIndex((idx) => idx + 1);
    } else {
      setShowDebrief(true);
    }
  }

  function handleResetScenario() {
    setCurrentStepIndex(0);
    setSelectedChoices({});
    setShowDebrief(false);
  }

  function getRatingLabel(rating: ChoiceRating) {
    if (rating === 'strong') return copy.ratingStrong;
    if (rating === 'risky') return copy.ratingRisky;
    return copy.ratingImproper;
  }

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-6 sm:py-8 space-y-6">
      <Breadcrumbs
        parentHref="/"
        parentLabel="Home"
        items={[
          { label: 'Home', href: '/' },
          { label: 'Virtual Courtroom Simulator' },
        ]}
      />

      <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6 shadow-sm space-y-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-2 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3 py-1 text-xs font-medium text-[var(--text-secondary)]">
                <Gavel className="h-3.5 w-3.5 text-[var(--accent-burgundy)] shrink-0" />
                Phase 60 · Punjab Criminal Practice
              </span>
              <StatusIndicator kind="pending" label="Draft / Unverified" />
            </div>
            <h1 className="font-serif text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--text-primary)] break-words">
              {copy.title}
            </h1>
            <p className="text-sm text-[var(--text-secondary)] max-w-3xl leading-relaxed">
              {copy.subtitle}
            </p>
          </div>

          <div
            role="group"
            aria-label="Simulator language mode"
            className="flex flex-wrap items-center gap-1.5 shrink-0"
          >
            {LANG_OPTIONS.map((opt) => {
              const active = language === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setLanguage(opt.id)}
                  className={[
                    'rounded-lg px-3 py-1.5 text-xs font-medium border transition-colors',
                    active
                      ? 'border-[var(--accent-burgundy)] bg-[var(--accent-burgundy)] text-white'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
                  ].join(' ')}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap gap-2 pt-2 border-t border-[var(--border-hairline)]">
          <span className="inline-flex items-center gap-1.5 rounded-md border border-amber-700/30 bg-amber-50/70 dark:bg-amber-950/30 px-2.5 py-1 text-xs text-amber-950 dark:text-amber-200">
            <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
            {copy.fictionalBadge}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2.5 py-1 text-xs text-[var(--text-secondary)]">
            <Lock className="h-3.5 w-3.5 shrink-0" />
            {copy.privacyBadge}
            {storagePolicy.memoryOnlyEnforced ? ' ✓' : ''}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-md border border-rose-700/30 bg-rose-50/70 dark:bg-rose-950/30 px-2.5 py-1 text-xs text-rose-950 dark:text-rose-200">
            <Scale className="h-3.5 w-3.5 shrink-0" />
            {copy.notLegalAdviceBadge}
          </span>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="font-serif text-lg font-semibold text-[var(--text-primary)]">
          {copy.scenarioPickerHeading}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {SIMULATOR_SCENARIOS.map((sc) => {
            const isSelected = sc.id === scenario.id;
            const scForum = SIMULATOR_FORUMS.find((f) => f.id === sc.forumId);
            return (
              <button
                key={sc.id}
                type="button"
                onClick={() => handleSelectScenario(sc.id)}
                className={[
                  'text-left rounded-xl border p-4 transition-all space-y-2',
                  isSelected
                    ? 'border-[var(--accent-burgundy)] bg-[var(--bg-surface)] ring-1 ring-[var(--accent-burgundy)] shadow-sm'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)] hover:bg-[var(--bg-surface)]',
                ].join(' ')}
              >
                <div className="flex items-center justify-between gap-2 text-xs text-[var(--text-secondary)]">
                  <span className="inline-flex items-center gap-1 truncate">
                    <Building2 className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate">{scForum?.locality}</span>
                  </span>
                  <span className="shrink-0 font-medium">{sc.steps.length} steps</span>
                </div>
                <p className="font-serif text-base font-semibold text-[var(--text-primary)] leading-snug">
                  {formatSimulatorText(sc.title, language)}
                </p>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  {formatSimulatorText(sc.subtitle, language)}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6 space-y-5 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
          <div className="space-y-1 min-w-0">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-burgundy)]">
              {formatSimulatorText(forum.name, language)}
            </p>
            <h2 className="font-serif text-xl font-semibold text-[var(--text-primary)] break-words">
              {formatSimulatorText(scenario.title, language)}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleResetScenario}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3 py-2 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent-burgundy)] shrink-0"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            {copy.resetLabel}
          </button>
        </div>

        <p className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4 text-sm text-[var(--text-secondary)] leading-relaxed">
          {formatSimulatorText(scenario.caseFactSummary, language)}
        </p>

        {!showDebrief ? (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-[var(--text-secondary)]">
              <span>
                {copy.stepProgress} {currentStep.stepNumber} / {scenario.steps.length}:{' '}
                <strong className="text-[var(--text-primary)]">
                  {formatSimulatorText(currentStep.stageTitle, language)}
                </strong>
              </span>
              <span className="rounded-full border border-[var(--border-hairline)] px-2.5 py-0.5 bg-[var(--bg-elevated)]">
                {currentStep.speakerRole}
              </span>
            </div>

            <div className="rounded-xl border-l-4 border-[var(--accent-burgundy)] bg-[var(--bg-elevated)] p-4 sm:p-5 space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wide text-[var(--accent-burgundy)]">
                {currentStep.speakerRole}
              </p>
              <p className="font-serif text-base sm:text-lg text-[var(--text-primary)] leading-relaxed">
                {formatSimulatorText(currentStep.prompt, language)}
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                {copy.choicesHeading}
              </h3>
              <div className="space-y-2.5">
                {currentStep.choices.map((choice, idx) => {
                  const chosen = activeChoiceId === choice.id;
                  return (
                    <button
                      key={choice.id}
                      type="button"
                      data-choice-id={choice.id}
                      onClick={() => handleChooseOption(choice.id)}
                      className={[
                        'w-full text-left rounded-xl border p-4 transition-all text-sm leading-relaxed',
                        chosen
                          ? 'border-[var(--accent-burgundy)] bg-[var(--bg-elevated)] ring-1 ring-[var(--accent-burgundy)] font-medium text-[var(--text-primary)]'
                          : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--accent-burgundy)] hover:text-[var(--text-primary)]',
                      ].join(' ')}
                    >
                      <span className="font-semibold text-[var(--accent-burgundy)] mr-2">
                        Option {String.fromCharCode(65 + idx)}.
                      </span>
                      {formatSimulatorText(choice.label, language)}
                    </button>
                  );
                })}
              </div>
            </div>

            {activeDecision && activeDecision.ok && (() => {
              const style = getRatingStyles(activeDecision.rating);
              const RatingIcon = style.Icon;
              return (
                <div
                  data-testid="simulator-feedback"
                  className={['rounded-xl border p-4 sm:p-5 space-y-3', style.border, style.bg].join(' ')}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className={['inline-flex items-center gap-2 text-sm font-semibold', style.badge].join(' ')}>
                      <RatingIcon className="h-4 w-4 shrink-0" />
                      {copy.feedbackHeading}: {getRatingLabel(activeDecision.rating)}
                    </span>
                    <span className="text-xs font-semibold text-[var(--text-primary)]">
                      {activeDecision.pointsAwarded} / {activeDecision.maxStepPoints} pts
                    </span>
                  </div>
                  <p className="text-sm text-[var(--text-primary)] leading-relaxed">
                    {formatSimulatorText(activeDecision.feedback, language)}
                  </p>
                  <p className="text-xs text-[var(--text-secondary)] border-t border-[var(--border-hairline)] pt-2">
                    <strong>{copy.principleLabel}:</strong>{' '}
                    {formatSimulatorText(activeDecision.proceduralPrinciple, language)}
                  </p>

                  {linkedMapping && (
                    <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5 space-y-1.5">
                      <p className="text-xs font-semibold text-[var(--accent-burgundy)] flex items-center gap-1.5">
                        <BookOpen className="h-3.5 w-3.5 shrink-0" />
                        {copy.statutoryLinkHeading}
                      </p>
                      <p className="text-sm font-medium text-[var(--text-primary)]">
                        {getLocalizedMappingText(linkedMapping, language).title}
                      </p>
                      <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                        {getLocalizedMappingText(linkedMapping, language).substantiveChange}
                      </p>
                      <Link
                        href="/law-comparison"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-burgundy)] hover:underline pt-1"
                      >
                        {copy.openComparisonLabel}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  )}

                  <div className="pt-2">
                    <button
                      type="button"
                      data-testid="simulator-next-btn"
                      onClick={handleNextOrDebrief}
                      className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent-burgundy)] px-4 py-2.5 text-xs font-semibold text-white hover:opacity-95"
                    >
                      {currentStepIndex < scenario.steps.length - 1
                        ? copy.nextStepLabel
                        : copy.viewDebriefLabel}
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              );
            })()}
          </div>
        ) : (
          debriefResult &&
          debriefResult.ok && (
            <div data-testid="simulator-debrief" className="space-y-4">
              <div className="rounded-xl border border-[var(--accent-burgundy)]/40 bg-[var(--bg-elevated)] p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-serif text-xl font-semibold text-[var(--text-primary)]">
                    {copy.debriefHeading}
                  </h3>
                  <span className="rounded-full bg-[var(--accent-burgundy)] px-3.5 py-1 text-sm font-semibold text-white">
                    {copy.scoreLabel}: {debriefResult.totalScore} / {debriefResult.maxScore} (
                    {debriefResult.percentage}%)
                  </span>
                </div>

                <div className="divide-y divide-[var(--border-hairline)]">
                  {debriefResult.stepResults.map((res, idx) => {
                    const stepMeta = scenario.steps.find((s) => s.id === res.stepId);
                    return (
                      <div
                        key={res.stepId}
                        className="py-2.5 flex flex-wrap items-center justify-between gap-2 text-sm"
                      >
                        <span className="text-[var(--text-primary)] font-medium">
                          {idx + 1}. {stepMeta ? formatSimulatorText(stepMeta.stageTitle, language) : res.stepId}
                        </span>
                        <span className="text-xs font-semibold text-[var(--text-secondary)]">
                          {getRatingLabel(res.rating)} · {res.pointsAwarded}/{res.maxStepPoints} pts
                        </span>
                      </div>
                    );
                  })}
                </div>

                <p className="rounded-lg border border-amber-700/30 bg-amber-50/70 dark:bg-amber-950/30 p-3 text-xs text-amber-950 dark:text-amber-200 leading-relaxed">
                  {debriefResult.disclaimer}
                </p>

                <div className="flex flex-wrap gap-3 pt-1">
                  <button
                    type="button"
                    onClick={handleResetScenario}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent-burgundy)] px-4 py-2 text-xs font-semibold text-white"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    {copy.resetLabel}
                  </button>
                  <Link
                    href="/law-comparison"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-burgundy)]"
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    {copy.openComparisonLabel}
                  </Link>
                </div>
              </div>
            </div>
          )
        )}
      </section>

      <footer className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4 text-xs text-[var(--text-secondary)] leading-relaxed">
        {COURTROOM_SIMULATOR_DISCLAIMER}
      </footer>
    </div>
  );
}
