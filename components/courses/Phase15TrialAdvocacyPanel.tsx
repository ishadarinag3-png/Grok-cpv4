'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  BookOpenCheck,
  CheckCircle2,
  ExternalLink,
  FileText,
  Gavel,
  Printer,
  Scale,
  ShieldAlert,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { useAcademy } from '@/components/AcademyProvider';
import { ReadAloudButton } from '@/components/accessibility/ReadAloudButton';
import type { NarrationSegment } from '@/lib/bilingual-audio-parity';
import {
  PHASE15_ASSESSMENT_QUESTIONS,
  PHASE15_POLICY_LOCKS,
  PHASE15_STATUTORY_CROSSWALK,
  PHASE15_SYNTHETIC_TRIAL_RECORD,
  TRIAL_ADVOCACY_JOURNEY_STAGES,
  type Phase15AssessmentResult,
  type Phase15CompiledBrief,
  type Phase15ConfrontationType,
  type Phase15CrossExaminationPlan,
  type TrialAdvocacyJourneyStage,
} from '@/lib/phase15-trial-advocacy';
import type { StatutoryCorrespondenceCategory } from '@/lib/legal-verification';

interface SelfTestRow {
  label: string;
  status: number;
  passed: boolean;
}

const API = '/api/phase15-trial-advocacy';

const CORRESPONDENCE_LABELS: Record<StatutoryCorrespondenceCategory, { badge: string; tone: string }> = {
  equivalent: {
    badge: 'equivalent',
    tone: 'border-[var(--status-success-fg)]/40 bg-[var(--status-success-bg)] text-[var(--status-success-fg)]',
  },
  partial_correspondence: {
    badge: 'partial_correspondence',
    tone: 'border-[var(--status-warning-fg)]/40 bg-[var(--status-warning-bg)] text-[var(--status-warning-fg)]',
  },
  newly_introduced: {
    badge: 'newly_introduced',
    tone: 'border-[var(--accent-burgundy)]/40 bg-[var(--accent-burgundy)]/10 text-[var(--accent-burgundy)]',
  },
  repealed: {
    badge: 'repealed',
    tone: 'border-[var(--status-danger-fg)]/40 bg-[var(--status-danger-bg)] text-[var(--status-danger-fg)]',
  },
};

/**
 * Phase 15 — Trial Advocacy panel. Takes no props (same as Phase 11 / Phase 12 panels);
 * language comes from AcademyProvider. All practice state is memory-only (React state).
 */
export function Phase15TrialAdvocacyPanel() {
  const { language } = useAcademy();
  const pick = (en: string, pa: string, hi: string) =>
    language === 'pa' ? pa : language === 'hi' ? hi : en;

  const [activeStageId, setActiveStageId] = useState<string>(TRIAL_ADVOCACY_JOURNEY_STAGES[0].id);
  // Memory-only checklist state (zero unencrypted client localStorage)
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});

  const witnesses = PHASE15_SYNTHETIC_TRIAL_RECORD.prosecutionWitnesses;
  const [witnessId, setWitnessId] = useState<string>(witnesses[0].id);
  const [confrontationType, setConfrontationType] = useState<Phase15ConfrontationType>('omission');
  const [courtAssertion, setCourtAssertion] = useState('The witness says in court that the accused carried an iron rod.');
  const [priorStatementRef, setPriorStatementRef] = useState(
    'Synthetic statement u/s 180 BNSS (Ex. DA) — iron rod not mentioned'
  );
  const [plan, setPlan] = useState<Phase15CrossExaminationPlan | null>(null);
  const [planError, setPlanError] = useState<string | null>(null);

  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [assessmentResult, setAssessmentResult] = useState<Phase15AssessmentResult | null>(null);
  const [assessmentBusy, setAssessmentBusy] = useState(false);

  const [selectedBriefStages, setSelectedBriefStages] = useState<string[]>([
    'p15-stage-1-charge-discharge',
    'p15-stage-4-cross-examination',
    'p15-stage-6-accused-statement',
  ]);
  const [studyNote, setStudyNote] = useState('');
  const [briefBusy, setBriefBusy] = useState(false);
  const [briefError, setBriefError] = useState<string | null>(null);
  const [compiledBrief, setCompiledBrief] = useState<Phase15CompiledBrief | null>(null);

  const [selfTestRows, setSelfTestRows] = useState<SelfTestRow[] | null>(null);
  const [selfTestBusy, setSelfTestBusy] = useState(false);

  const activeStage: TrialAdvocacyJourneyStage = useMemo(
    () => TRIAL_ADVOCACY_JOURNEY_STAGES.find((s) => s.id === activeStageId) ?? TRIAL_ADVOCACY_JOURNEY_STAGES[0],
    [activeStageId]
  );

  const narrationSegments: NarrationSegment[] = useMemo(() => {
    const segs: NarrationSegment[] = [
      { lang: 'en-IN', text: 'Stage ' + activeStage.stageNumber + ': ' + activeStage.titleEn + '. ' + activeStage.summaryEn },
    ];
    if (language === 'pa' || language === 'bilingual') {
      segs.push({ lang: 'pa-IN', text: activeStage.titlePa + '. ' + activeStage.summaryPa });
    } else if (language === 'hi') {
      segs.push({ lang: 'hi-IN', text: activeStage.titleHi + '. ' + activeStage.summaryHi });
    }
    return segs;
  }, [activeStage, language]);

  const postJson = async (payload: Record<string, unknown>) => {
    const res = await fetch(API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await res.json().catch(() => ({}));
    return { res, data };
  };

  const handleBuildPlan = async () => {
    setPlanError(null);
    try {
      const { res, data } = await postJson({
        action: 'build_cross_examination_plan',
        witnessId,
        confrontationType,
        courtAssertion,
        priorStatementRef,
      });
      if (!res.ok || !data.ok) {
        setPlanError(String(data.error || 'Unable to build cross-examination plan.'));
        setPlan(null);
        return;
      }
      setPlan(data.plan as Phase15CrossExaminationPlan);
    } catch {
      setPlanError('Network error while building cross-examination plan.');
    }
  };

  const handleGradeAssessment = async () => {
    setAssessmentBusy(true);
    try {
      const { data } = await postJson({ action: 'evaluate_assessment', answers });
      if (data.ok && data.result) setAssessmentResult(data.result as Phase15AssessmentResult);
    } finally {
      setAssessmentBusy(false);
    }
  };

  const handleCompileBrief = async () => {
    setBriefBusy(true);
    setBriefError(null);
    try {
      const { res, data } = await postJson({
        action: 'compile_study_brief',
        stageIds: selectedBriefStages,
        studyNote,
        language,
      });
      if (!res.ok || !data.ok) {
        setBriefError(String(data.error || 'Unable to compile study brief.'));
        setCompiledBrief(null);
        return;
      }
      setCompiledBrief(data.brief as Phase15CompiledBrief);
    } catch {
      setBriefError('Network error while compiling study brief.');
    } finally {
      setBriefBusy(false);
    }
  };

  const handleRunSelfTest = async () => {
    setSelfTestBusy(true);
    try {
      const tests: Array<{ label: string; payload: Record<string, unknown> }> = [
        {
          label: 'Reject "good_law" classification',
          payload: { action: 'validate_stage_verification', stageId: 'p15-stage-4-cross-examination', treatmentStatus: 'good_law' },
        },
        {
          label: 'Reject filingReady=true study brief',
          payload: { action: 'compile_study_brief', stageIds: ['p15-stage-1-charge-discharge'], filingReady: true },
        },
        {
          label: 'Reject official-URL-only approval',
          payload: {
            action: 'validate_stage_verification',
            stageId: 'p15-stage-4-cross-examination',
            officialUrlOnlyApproval: true,
            officialSourceUrl: 'https://www.indiacode.nic.in/',
          },
        },
        {
          label: 'Reject confidential / PII study note',
          payload: {
            action: 'compile_study_brief',
            stageIds: ['p15-stage-1-charge-discharge'],
            studyNote: 'Confidential client note phone 9876543210',
          },
        },
        {
          label: 'Reject unencrypted client-note storage',
          payload: { action: 'validate_stage_verification', stageId: 'p15-stage-4-cross-examination', persistClientNoteUnencrypted: true },
        },
        {
          label: 'Reject external paid AI activation',
          payload: { action: 'validate_stage_verification', stageId: 'p15-stage-4-cross-examination', enableExternalPaidAi: true },
        },
        {
          label: 'Reject live payments activation',
          payload: { action: 'evaluate_assessment', answers: {}, enableLivePayments: true },
        },
        {
          label: 'Reject real client-data processing',
          payload: { action: 'evaluate_assessment', answers: {}, enableRealClientData: true },
        },
      ];
      const results: SelfTestRow[] = [];
      for (const t of tests) {
        try {
          const res = await fetch(API, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(t.payload),
          });
          results.push({ label: t.label, status: res.status, passed: res.status === 422 });
        } catch {
          results.push({ label: t.label, status: 0, passed: false });
        }
      }
      setSelfTestRows(results);
    } finally {
      setSelfTestBusy(false);
    }
  };

  const corrBadge = CORRESPONDENCE_LABELS[activeStage.correspondenceCategory];
  const stageChecklist =
    language === 'pa' ? activeStage.checklistPa : language === 'hi' ? activeStage.checklistHi : activeStage.checklistEn;
  const stageLabel = (n: number) => String(n).padStart(2, '0');

  return (
    <section
      id="phase15-trial-advocacy"
      aria-labelledby="phase15-heading"
      className="mt-10 pt-8 border-t-2 border-[var(--border-ornamental)] space-y-6"
    >
      {/* Header & Mandatory Policy Banner */}
      <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-burgundy)]">
              Phase 15 Subject Module · Trial Advocacy (Court of Session, Sangrur · Sunam)
            </p>
            <h2 id="phase15-heading" className="font-display text-2xl sm:text-3xl font-semibold text-[var(--ink-primary)]">
              {pick(
                'Trial Advocacy — Bilingual Criminal Trial Journey',
                'ਮੁਕੱਦਮੇ ਦੀ ਵਕਾਲਤ — ਦੋਭਾਸ਼ੀ ਫ਼ੌਜਦਾਰੀ ਮੁਕੱਦਮਾ ਯਾਤਰਾ',
                'विचारण पैरवी — द्विभाषी आपराधिक विचारण यात्रा'
              )}
            </h2>
            {language === 'bilingual' && (
              <p lang="pa" className="font-gurmukhi text-base text-[var(--link-color)]">
                ਮੁਕੱਦਮੇ ਦੀ ਵਕਾਲਤ — ਦੋਸ਼ ਆਇਦ ਕਰਨ ਤੋਂ ਸਜ਼ਾ ਬਾਰੇ ਸੁਣਵਾਈ ਤੱਕ
              </p>
            )}
            <p className="text-sm text-[var(--ink-secondary)] max-w-3xl leading-relaxed">
              Follow a synthetic Sessions trial (Court of Session, Sangrur, committed from Sunam) across 9
              stages: framing of charge and discharge, opening the prosecution case, examination-in-chief,
              cross-examination planning and contradictions, re-examination, the accused&apos;s statement,
              defence evidence, final arguments, and judgment and the sentencing hearing.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono-legal border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
              <ShieldCheck className="w-3.5 h-3.5 text-[var(--accent-burgundy)]" aria-hidden="true" />
              FILING-READY: FALSE
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono-legal border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)]">
              DRAFT · 4-PART VERIFICATION PENDING
            </span>
          </div>
        </div>

        <div
          role="note"
          className="border-l-4 border-[var(--accent-burgundy)] bg-[var(--bg-canvas)] p-3.5 text-xs text-[var(--ink-secondary)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
        >
          <span>
            <strong className="text-[var(--ink-primary)]">Synthetic Training Record Only:</strong>{' '}
            {PHASE15_POLICY_LOCKS.advocateVerificationBanner}
          </span>
          <div className="flex items-center gap-3 shrink-0">
            <a href="#phase12-custody-bail-offices" className="text-[var(--link-color)] hover:underline font-medium">
              Phase 12 Journey
            </a>
            <Link href="/courtroom-simulator" className="text-[var(--link-color)] hover:underline font-medium">
              Courtroom Simulator
            </Link>
          </div>
        </div>
      </div>

      {/* Synthetic Trial Record Card */}
      <div
        className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-3"
        data-testid="phase15-synthetic-record"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono-legal">
          <span className="px-2 py-0.5 border border-[var(--accent-burgundy)]/40 bg-[var(--accent-burgundy)]/10 text-[var(--accent-burgundy)] font-semibold">
            {PHASE15_SYNTHETIC_TRIAL_RECORD.badge}
          </span>
          <span className="text-[var(--ink-muted)]">{PHASE15_SYNTHETIC_TRIAL_RECORD.id}</span>
        </div>
        <h3 className="font-display text-lg font-semibold text-[var(--ink-primary)] flex items-center gap-2">
          <Gavel className="w-4 h-4 text-[var(--accent-burgundy)]" aria-hidden="true" />
          {PHASE15_SYNTHETIC_TRIAL_RECORD.caseTitleEn}
        </h3>
        <p className="text-xs text-[var(--ink-muted)]">
          {PHASE15_SYNTHETIC_TRIAL_RECORD.courtForum} · {PHASE15_SYNTHETIC_TRIAL_RECORD.policeStation}
        </p>
        <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
          {pick(
            PHASE15_SYNTHETIC_TRIAL_RECORD.summaryEn,
            PHASE15_SYNTHETIC_TRIAL_RECORD.summaryPa,
            PHASE15_SYNTHETIC_TRIAL_RECORD.summaryHi
          )}
        </p>
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
          {witnesses.map((w) => (
            <li key={w.id} className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3 text-xs space-y-1">
              <p className="font-mono-legal text-[var(--accent-burgundy)] flex items-center gap-1">
                <Users className="w-3 h-3" aria-hidden="true" /> {w.id}
              </p>
              <p className="font-semibold text-[var(--ink-primary)]">{w.labelEn}</p>
              <p className="text-[var(--ink-secondary)]">{pick(w.roleEn, w.rolePa, w.roleHi)}</p>
              <p className="text-[var(--ink-muted)]">{w.crossExaminationThemeEn}</p>
            </li>
          ))}
        </ul>
      </div>

      {/* 9-Stage Timeline Selector */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5" role="tablist" aria-label="Trial Advocacy 9 Stages">
        {TRIAL_ADVOCACY_JOURNEY_STAGES.map((stage) => {
          const isSelected = stage.id === activeStage.id;
          return (
            <button
              key={stage.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              data-testid={'phase15-stage-tab-' + stage.stageNumber}
              onClick={() => setActiveStageId(stage.id)}
              className={'text-left p-3.5 border transition-colors min-h-[68px] ' + (
                isSelected
                  ? 'border-[var(--accent-burgundy)] bg-[var(--accent-burgundy)] text-white'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--accent-burgundy)]/60'
              )}
            >
              <div className="flex items-center justify-between gap-2 text-[11px] font-mono-legal opacity-90">
                <span>Stage {stageLabel(stage.stageNumber)}</span>
                <span>{stage.legalReviewRequired ? 'LEGAL REVIEW PENDING' : 'DRAFT'}</span>
              </div>
              <p className="text-sm font-semibold mt-1 leading-snug">{pick(stage.titleEn, stage.titlePa, stage.titleHi)}</p>
            </button>
          );
        })}
      </div>

      {/* Active Stage Workspace */}
      <article className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6 space-y-5" data-testid="phase15-active-stage">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 border-b border-[var(--border-hairline)] pb-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono-legal">
              <span className="px-2 py-0.5 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
                Stage {stageLabel(activeStage.stageNumber)} / 09
              </span>
              <span className="px-2 py-0.5 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)]">
                {activeStage.newLawProvision} ↔ {activeStage.oldLawProvision}
              </span>
              <span className={'px-2 py-0.5 border text-[11px] font-semibold ' + corrBadge.tone} data-testid="phase15-stage-category">
                {corrBadge.badge}
              </span>
            </div>
            <h3 className="font-display text-xl sm:text-2xl font-semibold text-[var(--ink-primary)]">
              {pick(activeStage.titleEn, activeStage.titlePa, activeStage.titleHi)}
            </h3>
            {language === 'bilingual' && (
              <p lang="pa" className="font-gurmukhi text-sm text-[var(--link-color)]">{activeStage.titlePa}</p>
            )}
          </div>
          <ReadAloudButton segments={narrationSegments} label="Listen to Stage (Local)" testId="phase15-read-aloud" />
        </div>

        <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
          {pick(activeStage.summaryEn, activeStage.summaryPa, activeStage.summaryHi)}
        </p>
        {language === 'bilingual' && (
          <p lang="pa" className="font-gurmukhi text-sm text-[var(--ink-secondary)] leading-relaxed">{activeStage.summaryPa}</p>
        )}

        {activeStage.legalReviewRequired && (
          <p role="note" className="border-l-4 border-[var(--status-warning-fg)] bg-[var(--bg-canvas)] p-3 text-xs text-[var(--ink-secondary)]" data-testid="phase15-legal-review-note">
            <strong className="text-[var(--ink-primary)]">Marked for legal review:</strong> {activeStage.legalReviewNote}
          </p>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="space-y-4">
            <div className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 space-y-2">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-burgundy)] flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                Practical Trial Records
              </h4>
              <p className="text-sm text-[var(--ink-primary)] leading-relaxed">
                {pick(activeStage.practicalRecordEn, activeStage.practicalRecordPa, activeStage.practicalRecordHi)}
              </p>
              <p className="text-xs text-[var(--ink-muted)] pt-1">
                Statutory correspondence note: {activeStage.correspondenceNoteEn}
              </p>
              <ul className="list-disc pl-4 text-xs text-[var(--ink-secondary)] space-y-1">
                {activeStage.advocacyFocusEn.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>

            <div className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono-legal text-[var(--accent-burgundy)]">
                <span>{activeStage.syntheticFileExcerpt.syntheticMarker}</span>
                <span>{activeStage.syntheticFileExcerpt.courtForum}</span>
              </div>
              <h4 className="text-sm font-semibold text-[var(--ink-primary)]">
                {pick(
                  activeStage.syntheticFileExcerpt.documentTitleEn,
                  activeStage.syntheticFileExcerpt.documentTitlePa,
                  activeStage.syntheticFileExcerpt.documentTitleHi
                )}
              </h4>
              <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                {pick(
                  activeStage.syntheticFileExcerpt.excerptEn,
                  activeStage.syntheticFileExcerpt.excerptPa,
                  activeStage.syntheticFileExcerpt.excerptHi
                )}
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 space-y-2">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-burgundy)]">
                Advocate Trial Checklist (memory-only)
              </h4>
              <ul className="space-y-1.5">
                {stageChecklist.map((item, idx) => {
                  const key = activeStage.id + '-' + idx;
                  return (
                    <li key={key}>
                      <label className="flex items-start gap-2 text-xs text-[var(--ink-secondary)] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={Boolean(checkedItems[key])}
                          onChange={() => setCheckedItems((prev) => ({ ...prev, [key]: !prev[key] }))}
                          className="mt-0.5 accent-[var(--accent-burgundy)]"
                        />
                        <span className={checkedItems[key] ? 'line-through opacity-70' : ''}>{item}</span>
                      </label>
                    </li>
                  );
                })}
              </ul>
              <p className="text-[11px] text-[var(--ink-muted)]">Checklist ticks stay in memory only and are cleared on reload.</p>
            </div>

            <div className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 space-y-1.5 text-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-[var(--ink-primary)] flex items-center gap-1.5">
                  <Scale className="w-3.5 h-3.5 text-[var(--accent-burgundy)]" aria-hidden="true" />
                  Official Source Locator ({activeStage.officialSourceLocator.officialDomain})
                </span>
                <span className="font-mono-legal text-[11px] text-[var(--ink-muted)]">
                  Treatment: {activeStage.precedentTreatmentStatus}
                </span>
              </div>
              <p className="text-[var(--ink-secondary)]">
                {activeStage.officialSourceLocator.actTitle} — {activeStage.officialSourceLocator.sectionLocator}
              </p>
              <a
                href={activeStage.officialSourceLocator.officialSourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[var(--link-color)] hover:underline font-medium"
              >
                <span>Open Official Bare Act Locator</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
              <p className="text-[11px] text-[var(--ink-muted)]">{activeStage.officialSourceLocator.note}</p>
            </div>
          </div>
        </div>
      </article>

      {/* Cross-Examination Contradiction Planner */}
      <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-display text-lg font-semibold text-[var(--ink-primary)] flex items-center gap-2">
            <Scale className="w-4 h-4 text-[var(--accent-burgundy)]" aria-hidden="true" />
            {pick(
              'Cross-Examination Contradiction Planner (BSA s. 148 / IEA s. 145)',
              'ਜਿਰ੍ਹਾ ਵਿਰੋਧਾਭਾਸ ਯੋਜਨਾਕਾਰ (BSA ਧਾਰਾ 148 / IEA ਧਾਰਾ 145)',
              'प्रतिपरीक्षा विरोधाभास योजनाकार (BSA धारा 148 / IEA धारा 145)'
            )}
          </h3>
          <span className="text-xs font-mono-legal text-[var(--ink-muted)]">Lock → Confront → Prove · study aid · memory-only</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label htmlFor="phase15-witness" className="block text-xs font-medium text-[var(--ink-primary)] mb-1">
              Synthetic witness
            </label>
            <select
              id="phase15-witness"
              value={witnessId}
              onChange={(e) => setWitnessId(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
            >
              {witnesses.map((w) => (
                <option key={w.id} value={w.id}>{w.labelEn}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="phase15-confrontation-type" className="block text-xs font-medium text-[var(--ink-primary)] mb-1">
              Confrontation type
            </label>
            <select
              id="phase15-confrontation-type"
              value={confrontationType}
              onChange={(e) => setConfrontationType(e.target.value === 'contradiction' ? 'contradiction' : 'omission')}
              className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
            >
              <option value="omission">Omission (fact absent from prior statement)</option>
              <option value="contradiction">Contradiction (prior statement differs)</option>
            </select>
          </div>
          <div>
            <label htmlFor="phase15-court-assertion" className="block text-xs font-medium text-[var(--ink-primary)] mb-1">
              Assertion in court (synthetic, no client details)
            </label>
            <textarea
              id="phase15-court-assertion"
              rows={2}
              value={courtAssertion}
              onChange={(e) => setCourtAssertion(e.target.value)}
              className="w-full px-3 py-2 text-xs border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
            />
          </div>
          <div>
            <label htmlFor="phase15-prior-statement" className="block text-xs font-medium text-[var(--ink-primary)] mb-1">
              Prior statement reference (synthetic)
            </label>
            <textarea
              id="phase15-prior-statement"
              rows={2}
              value={priorStatementRef}
              onChange={(e) => setPriorStatementRef(e.target.value)}
              className="w-full px-3 py-2 text-xs border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
            />
          </div>
        </div>
        <button
          type="button"
          onClick={handleBuildPlan}
          className="px-4 py-2 text-xs font-semibold bg-[var(--accent-burgundy)] text-white hover:opacity-95 min-h-[40px]"
        >
          Build 3-Step Confrontation Plan
        </button>
        {planError && (
          <p role="alert" className="text-xs text-[var(--status-danger-fg)]">{planError}</p>
        )}
        {plan && (
          <div data-testid="phase15-cross-plan" className="space-y-2 text-xs">
            <p className="font-mono-legal text-[var(--ink-muted)]">
              {plan.witnessLabelEn} · {plan.confrontationType} · {plan.statutoryBasis}
            </p>
            <ol className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {plan.steps.map((s) => (
                <li key={s.stepNumber} className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3 space-y-1">
                  <p className="font-semibold text-[var(--ink-primary)]">Step {s.stepNumber}: {s.labelEn}</p>
                  <p className="text-[var(--ink-secondary)]">{pick(s.instructionEn, s.instructionPa, s.instructionHi)}</p>
                </li>
              ))}
            </ol>
            <div className="border-l-4 border-[var(--accent-burgundy)] bg-[var(--bg-canvas)] p-3 text-[var(--ink-secondary)]">
              <strong className="text-[var(--ink-primary)]">FILING-READY: FALSE.</strong> {plan.studyNoteEn}
            </div>
          </div>
        )}
      </div>

      {/* 4-Way Statutory Correspondence Crosswalk */}
      <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-display text-lg font-semibold text-[var(--ink-primary)]">
            Phase 15 Statutory Correspondence Crosswalk (All 4 Mandatory Categories)
          </h3>
          <span className="text-xs font-mono-legal text-[var(--ink-muted)]">
            equivalent · partial_correspondence · newly_introduced · repealed
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-[var(--border-hairline)] text-[var(--ink-muted)]">
                <th className="py-2 pr-3 font-semibold">Topic</th>
                <th className="py-2 pr-3 font-semibold">BNSS / BSA 2023</th>
                <th className="py-2 pr-3 font-semibold">CrPC / IEA / IPC</th>
                <th className="py-2 pr-3 font-semibold">Category</th>
                <th className="py-2 font-semibold">Practical Distinction</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-hairline)]">
              {PHASE15_STATUTORY_CROSSWALK.map((row) => {
                const badge = CORRESPONDENCE_LABELS[row.correspondenceCategory];
                return (
                  <tr key={row.id}>
                    <td className="py-2.5 pr-3 font-medium text-[var(--ink-primary)]">
                      {row.topic}
                      {row.legalReviewRequired && (
                        <span className="block text-[10px] font-mono-legal text-[var(--status-warning-fg)]">LEGAL REVIEW PENDING</span>
                      )}
                    </td>
                    <td className="py-2.5 pr-3 font-mono-legal text-[var(--ink-secondary)]">{row.newLawProvision}</td>
                    <td className="py-2.5 pr-3 font-mono-legal text-[var(--ink-secondary)]">{row.oldLawProvision}</td>
                    <td className="py-2.5 pr-3">
                      <span className={'inline-block px-2 py-0.5 border text-[11px] font-mono-legal ' + badge.tone}>
                        {badge.badge}
                      </span>
                    </td>
                    <td className="py-2.5 text-[var(--ink-secondary)] leading-relaxed">
                      {pick(row.practicalDifferenceEn, row.practicalDifferencePa, row.practicalDifferenceHi)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Assessment & Study Brief */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-lg font-semibold text-[var(--ink-primary)] flex items-center gap-2">
              <BookOpenCheck className="w-4 h-4 text-[var(--accent-burgundy)]" aria-hidden="true" />
              Phase 15 Trial Advocacy Assessment (5 Questions)
            </h3>
            <span className="text-xs font-mono-legal text-[var(--ink-muted)]">Deterministic</span>
          </div>
          <div className="space-y-4">
            {PHASE15_ASSESSMENT_QUESTIONS.map((q, idx) => {
              const fb = assessmentResult?.feedback.find((f) => f.questionId === q.id);
              return (
                <fieldset key={q.id} className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5 space-y-2">
                  <legend className="text-xs font-semibold text-[var(--ink-primary)] px-1">
                    Q{idx + 1}. {pick(q.promptEn, q.promptPa, q.promptHi)}
                  </legend>
                  <div className="space-y-1.5">
                    {q.options.map((opt) => (
                      <label key={opt.id} className="flex items-start gap-2 text-xs text-[var(--ink-secondary)] cursor-pointer">
                        <input
                          type="radio"
                          name={'phase15-' + q.id}
                          value={opt.id}
                          checked={answers[q.id] === opt.id}
                          onChange={() => setAnswers((prev) => ({ ...prev, [q.id]: opt.id }))}
                          className="mt-0.5 accent-[var(--accent-burgundy)]"
                        />
                        <span>
                          <strong className="uppercase">{opt.id}.</strong> {pick(opt.labelEn, opt.labelPa, opt.labelHi)}
                        </span>
                      </label>
                    ))}
                  </div>
                  {fb && (
                    <p
                      className={'text-xs pt-1.5 border-t border-[var(--border-hairline)] ' + (
                        fb.isCorrect ? 'text-[var(--status-success-fg)]' : 'text-[var(--status-danger-fg)]'
                      )}
                    >
                      {fb.isCorrect ? 'Correct' : 'Review (' + fb.statutoryRef + ')'}:{' '}
                      {pick(fb.rationaleEn, fb.rationalePa, fb.rationaleHi)}
                    </p>
                  )}
                </fieldset>
              );
            })}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              disabled={assessmentBusy}
              onClick={handleGradeAssessment}
              className="px-4 py-2 text-xs font-semibold bg-[var(--accent-burgundy)] text-white hover:opacity-95 disabled:opacity-50 min-h-[40px]"
            >
              {assessmentBusy ? 'Grading...' : 'Grade Phase 15 Assessment'}
            </button>
            {assessmentResult && (
              <span data-testid="phase15-assessment-score" className="inline-flex items-center gap-1.5 text-xs font-mono-legal text-[var(--ink-primary)]">
                <CheckCircle2 className="w-4 h-4 text-[var(--status-success-fg)]" aria-hidden="true" />
                Score: {assessmentResult.score}/{assessmentResult.total} ({assessmentResult.percentage}% · {assessmentResult.masteryBand})
              </span>
            )}
          </div>
        </div>

        <div className="space-y-5">
          <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-3.5">
            <h3 className="font-display text-lg font-semibold text-[var(--ink-primary)]">
              Compile Non-Filing-Ready Study Brief
            </h3>
            <p className="text-xs text-[var(--ink-secondary)]">
              Select trial stages to bundle into a printable educational checklist. Confidential client notes
              or phone/Aadhaar/email PII are blocked by HTTP 422 privacy validation. Nothing is stored in
              browser storage.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {TRIAL_ADVOCACY_JOURNEY_STAGES.map((s) => (
                <label key={s.id} className="flex items-center gap-2 text-xs text-[var(--ink-primary)] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedBriefStages.includes(s.id)}
                    onChange={() =>
                      setSelectedBriefStages((prev) => (prev.includes(s.id) ? prev.filter((id) => id !== s.id) : [...prev, s.id]))
                    }
                    className="accent-[var(--accent-burgundy)]"
                  />
                  <span>Stage {stageLabel(s.stageNumber)}: {pick(s.titleEn, s.titlePa, s.titleHi)}</span>
                </label>
              ))}
            </div>
            <div>
              <label htmlFor="phase15-study-note" className="block text-xs font-medium text-[var(--ink-primary)] mb-1">
                Non-sensitive study note (zero real client details or PII)
              </label>
              <textarea
                id="phase15-study-note"
                rows={2}
                value={studyNote}
                onChange={(e) => setStudyNote(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
              />
            </div>
            <button
              type="button"
              disabled={briefBusy}
              onClick={handleCompileBrief}
              className="px-4 py-2 text-xs font-semibold bg-[var(--accent-burgundy)] text-white hover:opacity-95 disabled:opacity-50 min-h-[40px]"
            >
              {briefBusy ? 'Compiling...' : 'Compile Study Brief'}
            </button>
            {briefError && (
              <p role="alert" className="text-xs text-[var(--status-danger-fg)]">{briefError}</p>
            )}
            {compiledBrief && (
              <div data-testid="phase15-compiled-brief" className="border-2 border-dashed border-[var(--accent-burgundy)] bg-[var(--bg-canvas)] p-4 space-y-2 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono-legal font-bold text-[var(--accent-burgundy)]">
                    FILING-READY: FALSE · NOT FILING-READY
                  </span>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-1 px-2.5 py-1 border border-[var(--border-hairline)] text-[var(--ink-primary)] print:hidden"
                  >
                    <Printer className="w-3 h-3" aria-hidden="true" /> Print
                  </button>
                </div>
                <p className="font-mono-legal text-[var(--accent-burgundy)]">
                  {compiledBrief.syntheticBadge} · {compiledBrief.syntheticRecordId}
                </p>
                <p className="text-[var(--ink-secondary)]">{compiledBrief.advocateVerificationBanner}</p>
                <p className="font-mono-legal text-[var(--ink-muted)]">
                  Generated {compiledBrief.generatedAt} · Language: {compiledBrief.language} · filingReady: {String(compiledBrief.filingReady)}
                </p>
                <ul className="space-y-1.5">
                  {compiledBrief.stagesIncluded.map((s) => (
                    <li key={s.id}>
                      <strong className="text-[var(--ink-primary)]">
                        Stage {stageLabel(s.stageNumber)}: {s.titleEn} ({s.newLawProvision} ↔ {s.oldLawProvision} · {s.correspondenceCategory})
                      </strong>
                      {s.legalReviewRequired && (
                        <span className="block text-[10px] font-mono-legal text-[var(--status-warning-fg)]">LEGAL REVIEW PENDING</span>
                      )}
                      <span lang="pa" className="block font-gurmukhi text-[var(--link-color)]">{s.titlePa}</span>
                      <span lang="hi" className="block text-[var(--ink-secondary)]">{s.titleHi}</span>
                      <ul className="list-disc pl-4 text-[var(--ink-secondary)]">
                        {s.checklistEn.map((c) => (
                          <li key={c}>{c}</li>
                        ))}
                      </ul>
                    </li>
                  ))}
                </ul>
                {compiledBrief.studyNote && (
                  <p className="text-[var(--ink-secondary)]">
                    <strong>Study note:</strong> {compiledBrief.studyNote}
                  </p>
                )}
              </div>
            )}
          </div>

          <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-display text-base font-semibold text-[var(--ink-primary)] flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4 text-[var(--accent-burgundy)]" aria-hidden="true" />
                Live HTTP 422 Legal &amp; Privacy Lock Self-Test
              </h3>
              <button
                type="button"
                disabled={selfTestBusy}
                onClick={handleRunSelfTest}
                className="px-3 py-1.5 text-xs font-semibold border border-[var(--accent-burgundy)] text-[var(--accent-burgundy)] hover:bg-[var(--accent-burgundy)] hover:text-white transition-colors min-h-[36px]"
              >
                {selfTestBusy ? 'Running...' : 'Run 8 HTTP 422 Checks'}
              </button>
            </div>
            {selfTestRows && (
              <ul data-testid="phase15-selftest-results" className="space-y-1.5 text-xs">
                {selfTestRows.map((row) => (
                  <li key={row.label} className="flex items-center justify-between gap-2 px-2.5 py-1.5 border border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
                    <span className="text-[var(--ink-primary)]">{row.label}</span>
                    <span className={'font-mono-legal font-semibold ' + (row.passed ? 'text-[var(--status-success-fg)]' : 'text-[var(--status-danger-fg)]')}>
                      HTTP {row.status} {row.passed ? 'BLOCKED' : 'UNEXPECTED'}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
