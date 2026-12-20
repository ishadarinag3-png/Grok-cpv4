'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  BookOpenCheck,
  CheckCircle2,
  ClipboardCheck,
  ExternalLink,
  FileText,
  Scale,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { useAcademy } from '@/components/AcademyProvider';
import { ReadAloudButton } from '@/components/accessibility/ReadAloudButton';
import type { NarrationSegment } from '@/lib/bilingual-audio-parity';
import {
  COMPLAINT_TO_POLICE_REPORT_STAGES,
  PHASE11_ASSESSMENT_QUESTIONS,
  PHASE11_POLICY_LOCKS,
  PHASE11_STATUTORY_CROSSWALK,
  type ComplaintJourneyStage,
  type Phase11AssessmentResult,
} from '@/lib/phase11-complaint-to-police-report';
import type { StatutoryCorrespondenceCategory } from '@/lib/legal-verification';

interface CompiledBriefView {
  generatedAt: string;
  language: string;
  filingReady: false;
  requiresAdvocateVerification: true;
  advocateVerificationBanner: string;
  stagesIncluded: Array<{
    id: string;
    stageNumber: number;
    titleEn: string;
    titlePa: string;
    bnssProvision: string;
    crpcProvision: string;
    correspondenceCategory: StatutoryCorrespondenceCategory;
    checklistEn: string[];
  }>;
  studyNote: string;
}

interface SelfTestRow {
  label: string;
  status: number;
  passed: boolean;
}

const CORRESPONDENCE_LABELS: Record<
  StatutoryCorrespondenceCategory,
  { badge: string; tone: string }
> = {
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

export function Phase11ComplaintJourneyPanel() {
  const { language } = useAcademy();
  const [activeStageId, setActiveStageId] = useState<string>(
    COMPLAINT_TO_POLICE_REPORT_STAGES[0].id
  );
  // Memory-only checklist state (zero unencrypted client localStorage)
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [assessmentResult, setAssessmentResult] = useState<Phase11AssessmentResult | null>(null);
  const [assessmentBusy, setAssessmentBusy] = useState(false);

  const [selectedBriefStages, setSelectedBriefStages] = useState<string[]>([
    'p11-stage-1-zero-fir',
    'p11-stage-4-av-search-forensic',
    'p11-stage-6-challan-supply',
  ]);
  const [studyNote, setStudyNote] = useState('');
  const [briefBusy, setBriefBusy] = useState(false);
  const [briefError, setBriefError] = useState<string | null>(null);
  const [compiledBrief, setCompiledBrief] = useState<CompiledBriefView | null>(null);

  const [selfTestRows, setSelfTestRows] = useState<SelfTestRow[] | null>(null);
  const [selfTestBusy, setSelfTestBusy] = useState(false);

  const activeStage: ComplaintJourneyStage = useMemo(() => {
    return (
      COMPLAINT_TO_POLICE_REPORT_STAGES.find((s) => s.id === activeStageId) ??
      COMPLAINT_TO_POLICE_REPORT_STAGES[0]
    );
  }, [activeStageId]);

  const narrationSegments: NarrationSegment[] = useMemo(() => {
    const segs: NarrationSegment[] = [
      {
        lang: 'en-IN',
        text: `Stage ${activeStage.stageNumber}: ${activeStage.titleEn}. ${activeStage.summaryEn}`,
      },
    ];
    if (language === 'pa' || language === 'bilingual') {
      segs.push({
        lang: 'pa-IN',
        text: `${activeStage.titlePa}. ${activeStage.summaryPa}`,
      });
    } else if (language === 'hi') {
      segs.push({
        lang: 'hi-IN',
        text: `${activeStage.titleHi}. ${activeStage.summaryHi}`,
      });
    }
    return segs;
  }, [activeStage, language]);

  const stageTitle =
    language === 'pa'
      ? activeStage.titlePa
      : language === 'hi'
        ? activeStage.titleHi
        : activeStage.titleEn;

  const stageSummary =
    language === 'pa'
      ? activeStage.summaryPa
      : language === 'hi'
        ? activeStage.summaryHi
        : activeStage.summaryEn;

  const stageRecord =
    language === 'pa'
      ? activeStage.practicalRecordPa
      : language === 'hi'
        ? activeStage.practicalRecordHi
        : activeStage.practicalRecordEn;

  const stageChecklist =
    language === 'pa'
      ? activeStage.checklistPa
      : language === 'hi'
        ? activeStage.checklistHi
        : activeStage.checklistEn;

  const toggleChecklistItem = (key: string) => {
    setCheckedItems((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleBriefStage = (stageId: string) => {
    setSelectedBriefStages((prev) =>
      prev.includes(stageId) ? prev.filter((id) => id !== stageId) : [...prev, stageId]
    );
  };

  const handleGradeAssessment = async () => {
    setAssessmentBusy(true);
    try {
      const res = await fetch('/api/phase11-complaint-journey', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'evaluate_assessment', answers }),
      });
      const data = await res.json();
      if (data.ok && data.result) {
        setAssessmentResult(data.result as Phase11AssessmentResult);
      }
    } finally {
      setAssessmentBusy(false);
    }
  };

  const handleCompileBrief = async () => {
    setBriefBusy(true);
    setBriefError(null);
    try {
      const res = await fetch('/api/phase11-complaint-journey', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'compile_study_brief',
          stageIds: selectedBriefStages,
          studyNote,
          language,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setBriefError(String(data.error || 'Unable to compile study brief.'));
        setCompiledBrief(null);
      } else {
        setCompiledBrief(data.brief as CompiledBriefView);
      }
    } finally {
      setBriefBusy(false);
    }
  };

  const handleRunSelfTest = async () => {
    setSelfTestBusy(true);
    try {
      const tests: Array<{ label: string; payload: Record<string, unknown> }> = [
        {
          label: 'Reject good_law classification',
          payload: {
            action: 'validate_stage_verification',
            stageId: 'p11-stage-1-zero-fir',
            treatmentStatus: 'good_law',
          },
        },
        {
          label: 'Reject filingReady: true',
          payload: {
            action: 'validate_stage_verification',
            stageId: 'p11-stage-1-zero-fir',
            filingReady: true,
          },
        },
        {
          label: 'Reject official-URL-only approval',
          payload: {
            action: 'validate_stage_verification',
            stageId: 'p11-stage-1-zero-fir',
            officialUrlOnlyApproval: true,
            officialSourceUrl: 'https://www.indiacode.nic.in/handle/123456789/20099',
          },
        },
        {
          label: 'Reject confidential / PII study note',
          payload: {
            action: 'compile_study_brief',
            stageIds: ['p11-stage-1-zero-fir'],
            studyNote: 'Confidential client note phone 9876543210',
          },
        },
        {
          label: 'Reject external paid AI activation',
          payload: {
            action: 'validate_stage_verification',
            stageId: 'p11-stage-1-zero-fir',
            enableExternalPaidAi: true,
          },
        },
      ];

      const results: SelfTestRow[] = [];
      for (const t of tests) {
        const res = await fetch('/api/phase11-complaint-journey', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(t.payload),
        });
        results.push({ label: t.label, status: res.status, passed: res.status === 422 });
      }
      setSelfTestRows(results);
    } finally {
      setSelfTestBusy(false);
    }
  };

  const corrBadge = CORRESPONDENCE_LABELS[activeStage.correspondenceCategory];

  return (
    <section
      id="phase11-complaint-to-police-report"
      aria-labelledby="phase11-heading"
      className="mt-10 pt-8 border-t-2 border-[var(--border-ornamental)] space-y-6"
    >
      {/* Header & Mandatory Policy Banner */}
      <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-burgundy)]">
              Phase 11 Subject Module · Punjab District Courts (Sunam &amp; Sangrur)
            </p>
            <h2
              id="phase11-heading"
              className="font-display text-2xl sm:text-3xl font-semibold text-[var(--ink-primary)]"
            >
              {language === 'pa'
                ? 'ਸ਼ਿਕਾਇਤ ਤੋਂ ਪੁਲਿਸ ਰਿਪੋਰਟ (ਚਲਾਨ) — ਦੋਭਾਸ਼ੀ ਫ਼ਾਈਲ ਯਾਤਰਾ'
                : language === 'hi'
                  ? 'शिकायत से पुलिस रिपोर्ट (चालान) — द्विभाषी फाइल यात्रा'
                  : 'Complaint to Police Report (Challan) — Bilingual File Journey'}
            </h2>
            {language === 'bilingual' && (
              <p lang="pa" className="font-gurmukhi text-base text-[var(--link-color)]">
                ਸ਼ਿਕਾਇਤ ਤੋਂ ਪੁਲਿਸ ਰਿਪੋਰਟ (ਚਲਾਨ) — ਪੰਜਾਬ ਫ਼ੌਜਦਾਰੀ ਅਦਾਲਤੀ ਅਭਿਆਸ
              </p>
            )}
            <p className="text-sm text-[var(--ink-secondary)] max-w-3xl leading-relaxed">
              Trace a synthetic Punjab criminal file (PS Sunam City → SDJM Sunam) across all 6
              pre-trial stages from Roznamcha / Zero FIR to Final Report (Challan) &amp; 14-day
              electronic supply u/s 230 BNSS, with official bare-act locators, 4-way statutory
              correspondence, and interactive advocate assessment.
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
            {PHASE11_POLICY_LOCKS.advocateVerificationBanner}
          </span>
          <div className="flex items-center gap-3 shrink-0">
            <Link href="/law-comparison" className="text-[var(--link-color)] hover:underline font-medium">
              Phase 41 Law Comparison
            </Link>
            <Link href="/court-workflows" className="text-[var(--link-color)] hover:underline font-medium">
              Phase 62 Workflows
            </Link>
          </div>
        </div>
      </div>

      {/* 6-Stage Timeline Selector */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5" role="tablist" aria-label="Complaint to Police Report 6 Stages">
        {COMPLAINT_TO_POLICE_REPORT_STAGES.map((stage) => {
          const isSelected = stage.id === activeStage.id;
          const label =
            language === 'pa'
              ? stage.titlePa
              : language === 'hi'
                ? stage.titleHi
                : stage.titleEn;
          return (
            <button
              key={stage.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveStageId(stage.id)}
              className={`text-left p-3.5 border transition-colors min-h-[68px] ${
                isSelected
                  ? 'border-[var(--accent-burgundy)] bg-[var(--accent-burgundy)] text-white'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--accent-burgundy)]/60'
              }`}
            >
              <div className="flex items-center justify-between gap-2 text-[11px] font-mono-legal opacity-90">
                <span>Stage 0{stage.stageNumber}</span>
                <span>{stage.bnssProvision}</span>
              </div>
              <p className="text-sm font-semibold mt-1 leading-snug">{label}</p>
            </button>
          );
        })}
      </div>

      {/* Active Stage Workspace */}
      <article className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6 space-y-5">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 border-b border-[var(--border-hairline)] pb-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono-legal">
              <span className="px-2 py-0.5 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
                Stage 0{activeStage.stageNumber} / 06
              </span>
              <span className="px-2 py-0.5 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)]">
                {activeStage.bnssProvision} ↔ {activeStage.crpcProvision}
              </span>
              <span className={`px-2 py-0.5 border text-[11px] font-semibold ${corrBadge.tone}`}>
                {corrBadge.badge}
              </span>
            </div>
            <h3 className="font-display text-xl sm:text-2xl font-semibold text-[var(--ink-primary)]">
              {stageTitle}
            </h3>
            {language === 'bilingual' && (
              <p lang="pa" className="font-gurmukhi text-sm text-[var(--link-color)]">
                {activeStage.titlePa}
              </p>
            )}
          </div>

          <ReadAloudButton
            segments={narrationSegments}
            label="Listen to Stage (Local)"
            testId="phase11-read-aloud"
          />
        </div>

        <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">{stageSummary}</p>
        {language === 'bilingual' && (
          <p lang="pa" className="font-gurmukhi text-sm text-[var(--ink-secondary)] leading-relaxed">
            {activeStage.summaryPa}
          </p>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Practical Court/Police Record & Synthetic Excerpt */}
          <div className="space-y-4">
            <div className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 space-y-2">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-burgundy)] flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                Practical Police &amp; Court Records
              </h4>
              <p className="text-sm text-[var(--ink-primary)] leading-relaxed">{stageRecord}</p>
              <p className="text-xs text-[var(--ink-muted)] pt-1">
                Statutory correspondence note: {activeStage.correspondenceNoteEn}
              </p>
            </div>

            <div className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono-legal text-[var(--accent-burgundy)]">
                <span>{activeStage.syntheticFileExcerpt.syntheticMarker}</span>
                <span>{activeStage.syntheticFileExcerpt.courtForum}</span>
              </div>
              <h4 className="text-sm font-semibold text-[var(--ink-primary)]">
                {language === 'pa'
                  ? activeStage.syntheticFileExcerpt.documentTitlePa
                  : language === 'hi'
                    ? activeStage.syntheticFileExcerpt.documentTitleHi
                    : activeStage.syntheticFileExcerpt.documentTitleEn}
              </h4>
              <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                {language === 'pa'
                  ? activeStage.syntheticFileExcerpt.excerptPa
                  : language === 'hi'
                    ? activeStage.syntheticFileExcerpt.excerptHi
                    : activeStage.syntheticFileExcerpt.excerptEn}
              </p>
            </div>
          </div>

          {/* Interactive Advocate Inspection Checklist & Official Source Locator */}
          <div className="space-y-4">
            <div className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 space-y-2.5">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-burgundy)] flex items-center gap-1.5">
                <ClipboardCheck className="w-3.5 h-3.5" aria-hidden="true" />
                Advocate Inspection Checklist (Session Memory Only)
              </h4>
              <ul className="space-y-2">
                {stageChecklist.map((item, idx) => {
                  const key = `${activeStage.id}-chk-${idx}`;
                  const isChecked = Boolean(checkedItems[key]);
                  return (
                    <li key={key}>
                      <label className="flex items-start gap-2.5 text-xs text-[var(--ink-primary)] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => toggleChecklistItem(key)}
                          className="mt-0.5 accent-[var(--accent-burgundy)]"
                        />
                        <span className={isChecked ? 'line-through text-[var(--ink-muted)]' : ''}>
                          {item}
                        </span>
                      </label>
                    </li>
                  );
                })}
              </ul>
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
                {activeStage.officialSourceLocator.actTitle} —{' '}
                {activeStage.officialSourceLocator.sectionLocator}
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
              <p className="text-[11px] text-[var(--ink-muted)]">
                {activeStage.officialSourceLocator.note}
              </p>
            </div>
          </div>
        </div>
      </article>

      {/* 4-Way Statutory Correspondence Crosswalk */}
      <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-display text-lg font-semibold text-[var(--ink-primary)]">
            Phase 11 Statutory Correspondence Crosswalk (All 4 Mandatory Categories)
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
                <th className="py-2 pr-3 font-semibold">BNSS / BNS 2023</th>
                <th className="py-2 pr-3 font-semibold">CrPC / IPC</th>
                <th className="py-2 pr-3 font-semibold">Category</th>
                <th className="py-2 font-semibold">Practical Distinction</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-hairline)]">
              {PHASE11_STATUTORY_CROSSWALK.map((row) => {
                const badge = CORRESPONDENCE_LABELS[row.correspondenceCategory];
                const diff =
                  language === 'pa'
                    ? row.practicalDifferencePa
                    : language === 'hi'
                      ? row.practicalDifferenceHi
                      : row.practicalDifferenceEn;
                return (
                  <tr key={row.id}>
                    <td className="py-2.5 pr-3 font-medium text-[var(--ink-primary)]">
                      {row.topic}
                    </td>
                    <td className="py-2.5 pr-3 font-mono-legal text-[var(--ink-secondary)]">
                      {row.bnssOrBnsProvision}
                    </td>
                    <td className="py-2.5 pr-3 font-mono-legal text-[var(--ink-secondary)]">
                      {row.crpcOrIpcProvision}
                    </td>
                    <td className="py-2.5 pr-3">
                      <span className={`inline-block px-2 py-0.5 border text-[11px] font-mono-legal ${badge.tone}`}>
                        {badge.badge}
                      </span>
                    </td>
                    <td className="py-2.5 text-[var(--ink-secondary)] leading-relaxed">{diff}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Interactive 5-Question File-Inspection Assessment & Study Brief Compiler */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Assessment */}
        <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-lg font-semibold text-[var(--ink-primary)] flex items-center gap-2">
              <BookOpenCheck className="w-4 h-4 text-[var(--accent-burgundy)]" aria-hidden="true" />
              Phase 11 File-Inspection Assessment (5 Questions)
            </h3>
            <span className="text-xs font-mono-legal text-[var(--ink-muted)]">Deterministic</span>
          </div>

          <div className="space-y-4">
            {PHASE11_ASSESSMENT_QUESTIONS.map((q, idx) => {
              const prompt =
                language === 'pa' ? q.promptPa : language === 'hi' ? q.promptHi : q.promptEn;
              const fb = assessmentResult?.feedback.find((f) => f.questionId === q.id);
              return (
                <fieldset
                  key={q.id}
                  className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5 space-y-2"
                >
                  <legend className="text-xs font-semibold text-[var(--ink-primary)] px-1">
                    Q{idx + 1}. {prompt}
                  </legend>
                  <div className="space-y-1.5">
                    {q.options.map((opt) => {
                      const optLabel =
                        language === 'pa'
                          ? opt.labelPa
                          : language === 'hi'
                            ? opt.labelHi
                            : opt.labelEn;
                      return (
                        <label
                          key={opt.id}
                          className="flex items-start gap-2 text-xs text-[var(--ink-secondary)] cursor-pointer"
                        >
                          <input
                            type="radio"
                            name={q.id}
                            value={opt.id}
                            checked={answers[q.id] === opt.id}
                            onChange={() =>
                              setAnswers((prev) => ({ ...prev, [q.id]: opt.id }))
                            }
                            className="mt-0.5 accent-[var(--accent-burgundy)]"
                          />
                          <span>
                            <strong className="uppercase">{opt.id}.</strong> {optLabel}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                  {fb && (
                    <p
                      className={`text-xs pt-1.5 border-t border-[var(--border-hairline)] ${
                        fb.isCorrect
                          ? 'text-[var(--status-success-fg)]'
                          : 'text-[var(--status-danger-fg)]'
                      }`}
                    >
                      {fb.isCorrect ? 'Correct' : `Review (${fb.statutoryRef})`}:{' '}
                      {language === 'pa'
                        ? fb.rationalePa
                        : language === 'hi'
                          ? fb.rationaleHi
                          : fb.rationaleEn}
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
              {assessmentBusy ? 'Grading...' : 'Grade Phase 11 Assessment'}
            </button>
            {assessmentResult && (
              <span
                data-testid="phase11-assessment-score"
                className="inline-flex items-center gap-1.5 text-xs font-mono-legal text-[var(--ink-primary)]"
              >
                <CheckCircle2 className="w-4 h-4 text-[var(--status-success-fg)]" aria-hidden="true" />
                Score: {assessmentResult.score}/{assessmentResult.total} (
                {assessmentResult.percentage}% · {assessmentResult.masteryBand})
              </span>
            )}
          </div>
        </div>

        {/* Printable Study Brief Compiler & Live HTTP 422 Self-Test */}
        <div className="space-y-5">
          <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-3.5">
            <h3 className="font-display text-lg font-semibold text-[var(--ink-primary)]">
              Compile Non-Filing-Ready Study Brief
            </h3>
            <p className="text-xs text-[var(--ink-secondary)]">
              Select stages to bundle into a printable educational checklist. Confidential client
              notes or phone/Aadhaar/email PII are blocked by HTTP 422 privacy validation.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {COMPLAINT_TO_POLICE_REPORT_STAGES.map((s) => (
                <label
                  key={s.id}
                  className="flex items-center gap-2 text-xs text-[var(--ink-primary)] cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={selectedBriefStages.includes(s.id)}
                    onChange={() => toggleBriefStage(s.id)}
                    className="accent-[var(--accent-burgundy)]"
                  />
                  <span>
                    Stage 0{s.stageNumber}: {s.bnssProvision}
                  </span>
                </label>
              ))}
            </div>
            <div>
              <label
                htmlFor="phase11-study-note"
                className="block text-xs font-medium text-[var(--ink-primary)] mb-1"
              >
                Non-sensitive study note (zero real client details or PII)
              </label>
              <textarea
                id="phase11-study-note"
                rows={2}
                value={studyNote}
                onChange={(e) => setStudyNote(e.target.value)}
                placeholder="Example: Compare BNSS s. 173(3) 14-day enquiry with s. 175(3) Magistrate direction..."
                className="w-full p-2.5 text-xs border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
              />
            </div>

            <button
              type="button"
              disabled={briefBusy}
              onClick={handleCompileBrief}
              className="px-4 py-2 text-xs font-semibold bg-[var(--accent-burgundy)] text-white hover:opacity-95 disabled:opacity-50 min-h-[40px]"
            >
              {briefBusy ? 'Compiling...' : 'Compile Study Brief (filingReady: false)'}
            </button>

            {briefError && (
              <div
                role="alert"
                className="p-3 border border-[var(--status-danger-fg)]/40 bg-[var(--status-danger-bg)] text-xs text-[var(--status-danger-fg)] flex items-start gap-2"
              >
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{briefError}</span>
              </div>
            )}

            {compiledBrief && (
              <div
                data-testid="phase11-compiled-brief"
                className="p-3.5 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] space-y-2 text-xs"
              >
                <p className="font-mono-legal font-semibold text-[var(--accent-burgundy)]">
                  {compiledBrief.advocateVerificationBanner}
                </p>
                <p className="text-[var(--ink-secondary)]">
                  Stages bundled: {compiledBrief.stagesIncluded.map((s) => `0${s.stageNumber}`).join(', ')} ·
                  filingReady: {String(compiledBrief.filingReady)}
                </p>
                {compiledBrief.studyNote && (
                  <p className="text-[var(--ink-primary)]">Note: {compiledBrief.studyNote}</p>
                )}
              </div>
            )}
          </div>

          {/* Live HTTP 422 Security & Legal-Integrity Self-Test */}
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
                {selfTestBusy ? 'Running...' : 'Run 5 HTTP 422 Checks'}
              </button>
            </div>

            {selfTestRows && (
              <ul data-testid="phase11-selftest-results" className="space-y-1.5 text-xs">
                {selfTestRows.map((row) => (
                  <li
                    key={row.label}
                    className="flex items-center justify-between gap-2 px-2.5 py-1.5 border border-[var(--border-hairline)] bg-[var(--bg-canvas)]"
                  >
                    <span className="text-[var(--ink-primary)]">{row.label}</span>
                    <span
                      className={`font-mono-legal font-semibold ${
                        row.passed
                          ? 'text-[var(--status-success-fg)]'
                          : 'text-[var(--status-danger-fg)]'
                      }`}
                    >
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
