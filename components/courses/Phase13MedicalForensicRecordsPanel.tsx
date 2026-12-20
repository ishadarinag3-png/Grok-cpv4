'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ClipboardCheck,
  ExternalLink,
  FileText,
  FlaskConical,
  Printer,
  Scale,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { useAcademy } from '@/components/AcademyProvider';
import { ReadAloudButton } from '@/components/accessibility/ReadAloudButton';
import type { NarrationSegment } from '@/lib/bilingual-audio-parity';
import {
  MEDICAL_FORENSIC_JOURNEY_STAGES,
  PHASE13_ASSESSMENT_QUESTIONS,
  PHASE13_CHAIN_STEPS,
  PHASE13_LEGAL_REVIEW_REGISTER,
  PHASE13_POLICY_LOCKS,
  PHASE13_STATUTORY_CROSSWALK,
  PHASE13_SYNTHETIC_FILE_ID,
  type MedicalForensicJourneyStage,
  type Phase13AssessmentResult,
  type Phase13ChainReport,
  type Phase13ChainStep,
  type Phase13CompiledBrief,
} from '@/lib/phase13-medical-forensic-records';
import type { StatutoryCorrespondenceCategory } from '@/lib/legal-verification';

interface SelfTestRow {
  label: string;
  status: number;
  passed: boolean;
}

interface ChainRow {
  step: Phase13ChainStep;
  included: boolean;
  sealIntact: boolean;
  custodianRole: string;
}

const API = '/api/phase13-medical-forensic-records';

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

const STEP_LABELS: Record<Phase13ChainStep, string> = {
  collected_and_sealed: 'Collected & sealed at scene',
  deposited_malkhana: 'Deposited in Malkhana',
  dispatched_to_fsl: 'Dispatched to FSL',
  received_by_fsl: 'Received by FSL',
  examined_by_fsl: 'Examined by FSL',
  returned_after_examination: 'Returned after examination',
};

export function Phase13MedicalForensicRecordsPanel() {
  const { language } = useAcademy();
  const pick = (en: string, pa: string, hi: string) =>
    language === 'pa' ? pa : language === 'hi' ? hi : en;

  const [activeStageId, setActiveStageId] = useState<string>(MEDICAL_FORENSIC_JOURNEY_STAGES[0].id);
  // Memory-only checklist & practice state (nothing is persisted in the browser)
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});

  const [exhibitId, setExhibitId] = useState('SYNTH-P13-EX-01');
  const [chainRows, setChainRows] = useState<ChainRow[]>(
    PHASE13_CHAIN_STEPS.map((step) => ({
      step,
      included: step !== 'deposited_malkhana',
      sealIntact: step !== 'received_by_fsl',
      custodianRole: 'Synthetic custodian',
    }))
  );
  const [chainReport, setChainReport] = useState<Phase13ChainReport | null>(null);
  const [chainError, setChainError] = useState<string | null>(null);

  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [assessmentResult, setAssessmentResult] = useState<Phase13AssessmentResult | null>(null);
  const [assessmentBusy, setAssessmentBusy] = useState(false);

  const [selectedBriefStages, setSelectedBriefStages] = useState<string[]>([
    'p13-stage-2-post-mortem-report',
    'p13-stage-3-fsl-chain-of-custody',
    'p13-stage-6-medical-vs-other-evidence',
  ]);
  const [studyNote, setStudyNote] = useState('');
  const [briefBusy, setBriefBusy] = useState(false);
  const [briefError, setBriefError] = useState<string | null>(null);
  const [compiledBrief, setCompiledBrief] = useState<Phase13CompiledBrief | null>(null);

  const [selfTestRows, setSelfTestRows] = useState<SelfTestRow[] | null>(null);
  const [selfTestBusy, setSelfTestBusy] = useState(false);

  const activeStage: MedicalForensicJourneyStage = useMemo(
    () => MEDICAL_FORENSIC_JOURNEY_STAGES.find((s) => s.id === activeStageId) ?? MEDICAL_FORENSIC_JOURNEY_STAGES[0],
    [activeStageId]
  );

  const narrationSegments: NarrationSegment[] = useMemo(() => {
    const segs: NarrationSegment[] = [
      { lang: 'en-IN', text: `Stage ${activeStage.stageNumber}: ${activeStage.titleEn}. ${activeStage.summaryEn}` },
    ];
    if (language === 'pa' || language === 'bilingual') {
      segs.push({ lang: 'pa-IN', text: `${activeStage.titlePa}. ${activeStage.summaryPa}` });
    } else if (language === 'hi') {
      segs.push({ lang: 'hi-IN', text: `${activeStage.titleHi}. ${activeStage.summaryHi}` });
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

  const handleInspectChain = async () => {
    setChainError(null);
    try {
      const { res, data } = await postJson({
        action: 'inspect_chain_of_custody',
        exhibitId,
        entries: chainRows
          .filter((r) => r.included)
          .map((r) => ({ step: r.step, custodianRole: r.custodianRole, sealIntact: r.sealIntact })),
      });
      if (!res.ok || !data.ok) {
        setChainError(`HTTP ${res.status}: ${String(data.error || 'Unable to inspect chain of custody.')}`);
        setChainReport(null);
        return;
      }
      setChainReport(data.report as Phase13ChainReport);
    } catch {
      setChainError('Network error while inspecting chain of custody.');
    }
  };

  const handleGradeAssessment = async () => {
    setAssessmentBusy(true);
    try {
      const { data } = await postJson({ action: 'evaluate_assessment', answers });
      if (data.ok && data.result) setAssessmentResult(data.result as Phase13AssessmentResult);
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
        setBriefError(`HTTP ${res.status}: ${String(data.error || 'Unable to compile study brief.')}`);
        setCompiledBrief(null);
        return;
      }
      setCompiledBrief(data.brief as Phase13CompiledBrief);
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
          payload: { action: 'validate_stage_verification', stageId: 'p13-stage-3-fsl-chain-of-custody', treatmentStatus: 'good_law' },
        },
        {
          label: 'Reject filingReady=true study brief',
          payload: { action: 'compile_study_brief', stageIds: ['p13-stage-1-mlr-injury-examination'], filingReady: true },
        },
        {
          label: 'Reject official-URL-only approval',
          payload: {
            action: 'validate_stage_verification',
            stageId: 'p13-stage-3-fsl-chain-of-custody',
            officialUrlOnlyApproval: true,
            officialSourceUrl: 'https://www.indiacode.nic.in/',
          },
        },
        {
          label: 'Reject confidential / PII study note',
          payload: {
            action: 'compile_study_brief',
            stageIds: ['p13-stage-1-mlr-injury-examination'],
            studyNote: 'Confidential client note phone 9876543210',
          },
        },
        {
          label: 'Reject unencrypted client-note storage',
          payload: { action: 'validate_stage_verification', stageId: 'p13-stage-3-fsl-chain-of-custody', persistClientNoteUnencrypted: true },
        },
        {
          label: 'Reject external paid AI activation',
          payload: { action: 'validate_stage_verification', stageId: 'p13-stage-3-fsl-chain-of-custody', enableExternalPaidAi: true },
        },
        {
          label: 'Reject non-synthetic (real) exhibit ID',
          payload: {
            action: 'inspect_chain_of_custody',
            exhibitId: 'CLIENT-EX-9',
            entries: [{ step: 'collected_and_sealed', custodianRole: 'IO', sealIntact: true }],
          },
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

  return (
    <section
      id="phase13-medical-forensic-records"
      aria-labelledby="phase13-heading"
      className="mt-10 pt-8 border-t-2 border-[var(--border-ornamental)] space-y-6"
    >
      {/* Header & Mandatory Policy Banner */}
      <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-burgundy)]">
              Phase 13 Subject Module · Medical &amp; Forensic Records (Sunam · Sangrur)
            </p>
            <h2 id="phase13-heading" className="font-display text-2xl sm:text-3xl font-semibold text-[var(--ink-primary)]">
              {pick(
                'Medical & Forensic Records — Bilingual File Journey',
                'ਡਾਕਟਰੀ ਅਤੇ ਫੋਰੈਂਸਿਕ ਰਿਕਾਰਡ — ਦੋਭਾਸ਼ੀ ਫ਼ਾਈਲ ਯਾਤਰਾ',
                'चिकित्सकीय एवं फोरेंसिक रिकॉर्ड — द्विभाषी फाइल यात्रा'
              )}
            </h2>
            {language === 'bilingual' && (
              <p lang="pa" className="font-gurmukhi text-base text-[var(--link-color)]">
                ਡਾਕਟਰੀ ਅਤੇ ਫੋਰੈਂਸਿਕ ਰਿਕਾਰਡ — ਪੰਜਾਬ ਫ਼ੌਜਦਾਰੀ ਅਦਾਲਤੀ ਅਭਿਆਸ
              </p>
            )}
            <p className="text-sm text-[var(--ink-secondary)] max-w-3xl leading-relaxed">
              Trace a synthetic Punjab medical/forensic file ({PHASE13_SYNTHETIC_FILE_ID}; PS Sunam City → SDJM
              Sunam → Sessions Judge Sangrur) across 6 stages: MLR and injury examination, post-mortem report,
              FSL exhibits and chain of custody, sample collection and sealing, expert opinion and examination
              of the medical/forensic witness, and contradictions between medical and other evidence.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono-legal border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
              <ShieldCheck className="w-3.5 h-3.5 text-[var(--accent-burgundy)]" aria-hidden="true" />
              FILING-READY: FALSE
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono-legal border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)]">
              SYNTHETIC · {PHASE13_SYNTHETIC_FILE_ID}
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono-legal border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)]">
              DRAFT · SOLE-OWNER LEGAL REVIEW PENDING
            </span>
          </div>
        </div>

        <div
          role="note"
          className="border-l-4 border-[var(--accent-burgundy)] bg-[var(--bg-canvas)] p-3.5 text-xs text-[var(--ink-secondary)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
        >
          <span>
            <strong className="text-[var(--ink-primary)]">Synthetic Training Record Only:</strong>{' '}
            {PHASE13_POLICY_LOCKS.advocateVerificationBanner}
          </span>
          <div className="flex items-center gap-3 shrink-0">
            <a href="#phase12-custody-bail-offices" className="text-[var(--link-color)] hover:underline font-medium">
              Phase 12 Journey
            </a>
            <Link href="/fir-evidence-analysis" className="text-[var(--link-color)] hover:underline font-medium">
              FIR &amp; Evidence Analysis
            </Link>
          </div>
        </div>
      </div>

      {/* 6-Stage Timeline Selector */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5" role="tablist" aria-label="Medical and Forensic Records 6 Stages">
        {MEDICAL_FORENSIC_JOURNEY_STAGES.map((stage) => {
          const isSelected = stage.id === activeStage.id;
          return (
            <button
              key={stage.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              data-testid={`phase13-stage-tab-${stage.stageNumber}`}
              onClick={() => setActiveStageId(stage.id)}
              className={`text-left p-3.5 border transition-colors min-h-[68px] ${
                isSelected
                  ? 'border-[var(--accent-burgundy)] bg-[var(--accent-burgundy)] text-white'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--accent-burgundy)]/60'
              }`}
            >
              <div className="flex items-center justify-between gap-2 text-[11px] font-mono-legal opacity-90">
                <span>Stage 0{stage.stageNumber}</span>
                <span>{stage.correspondenceCategory}</span>
              </div>
              <p className="text-sm font-semibold mt-1 leading-snug">{pick(stage.titleEn, stage.titlePa, stage.titleHi)}</p>
            </button>
          );
        })}
      </div>

      {/* Active Stage Workspace */}
      <article className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6 space-y-5" data-testid="phase13-active-stage">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 border-b border-[var(--border-hairline)] pb-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono-legal">
              <span className="px-2 py-0.5 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
                Stage 0{activeStage.stageNumber} / 06
              </span>
              <span className={`px-2 py-0.5 border text-[11px] font-semibold ${corrBadge.tone}`} data-testid="phase13-stage-category">
                {corrBadge.badge}
              </span>
              <span className="px-2 py-0.5 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)]">
                Legal review: pending
              </span>
            </div>
            <h3 className="font-display text-xl sm:text-2xl font-semibold text-[var(--ink-primary)]">
              {pick(activeStage.titleEn, activeStage.titlePa, activeStage.titleHi)}
            </h3>
            {language === 'bilingual' && (
              <p lang="pa" className="font-gurmukhi text-sm text-[var(--link-color)]">{activeStage.titlePa}</p>
            )}
          </div>
          <ReadAloudButton segments={narrationSegments} label="Listen to Stage (Local)" testId="phase13-read-aloud" />
        </div>

        <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
          {pick(activeStage.summaryEn, activeStage.summaryPa, activeStage.summaryHi)}
        </p>
        {language === 'bilingual' && (
          <p lang="pa" className="font-gurmukhi text-sm text-[var(--ink-secondary)] leading-relaxed">{activeStage.summaryPa}</p>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="space-y-4">
            <div className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 space-y-2">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-burgundy)] flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                Practical Medical &amp; Forensic Records
              </h4>
              <p className="text-sm text-[var(--ink-primary)] leading-relaxed">
                {pick(activeStage.practicalRecordEn, activeStage.practicalRecordPa, activeStage.practicalRecordHi)}
              </p>
              <p className="text-xs text-[var(--ink-muted)] pt-1">
                <strong>New law:</strong> {activeStage.newLawProvision}
              </p>
              <p className="text-xs text-[var(--ink-muted)]">
                <strong>Old law:</strong> {activeStage.oldLawProvision}
              </p>
              <p className="text-xs text-[var(--ink-muted)]">
                Statutory correspondence note: {activeStage.correspondenceNoteEn}
              </p>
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
              {language === 'bilingual' && (
                <p lang="pa" className="font-gurmukhi text-xs text-[var(--ink-secondary)] leading-relaxed">
                  {activeStage.syntheticFileExcerpt.excerptPa}
                </p>
              )}
            </div>
          </div>

          <div className="space-y-4">
            <div className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 space-y-2">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-burgundy)]">
                Advocate Inspection Checklist (memory-only)
              </h4>
              <ul className="space-y-1.5">
                {stageChecklist.map((item, idx) => {
                  const key = `${activeStage.id}-${idx}`;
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
              <p className="text-[11px] text-[var(--ink-muted)]">Checklist ticks are kept in memory only and reset on reload.</p>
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

      {/* Chain-of-Custody Inspector */}
      <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-display text-lg font-semibold text-[var(--ink-primary)] flex items-center gap-2">
            <FlaskConical className="w-4 h-4 text-[var(--accent-burgundy)]" aria-hidden="true" />
            {pick(
              'Synthetic FSL Exhibit Chain-of-Custody Inspector',
              'ਕਾਲਪਨਿਕ FSL ਨਮੂਨਾ ਹਿਰਾਸਤ-ਲੜੀ ਜਾਂਚਕ',
              'काल्पनिक FSL प्रदर्श अभिरक्षा-श्रृंखला निरीक्षक'
            )}
          </h3>
          <span className="text-xs font-mono-legal text-[var(--ink-muted)]">Synthetic exhibit IDs only (SYNTH-P13-…) · study aid</span>
        </div>
        <div className="max-w-sm">
          <label htmlFor="phase13-exhibit-id" className="block text-xs font-medium text-[var(--ink-primary)] mb-1">
            Synthetic exhibit ID
          </label>
          <input
            id="phase13-exhibit-id"
            type="text"
            value={exhibitId}
            onChange={(e) => setExhibitId(e.target.value)}
            className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
          />
        </div>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
          {chainRows.map((row, idx) => (
            <li key={row.step} className="flex flex-wrap items-center gap-3 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2">
              <label className="flex items-center gap-2 text-[var(--ink-primary)] cursor-pointer">
                <input
                  type="checkbox"
                  checked={row.included}
                  onChange={() =>
                    setChainRows((prev) => prev.map((r, i) => (i === idx ? { ...r, included: !r.included } : r)))
                  }
                  className="accent-[var(--accent-burgundy)]"
                />
                <span>{idx + 1}. {STEP_LABELS[row.step]}</span>
              </label>
              <label className="flex items-center gap-2 text-[var(--ink-secondary)] cursor-pointer ml-auto">
                <input
                  type="checkbox"
                  checked={row.sealIntact}
                  disabled={!row.included}
                  onChange={() =>
                    setChainRows((prev) => prev.map((r, i) => (i === idx ? { ...r, sealIntact: !r.sealIntact } : r)))
                  }
                  className="accent-[var(--accent-burgundy)]"
                />
                <span>Seal intact</span>
              </label>
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={handleInspectChain}
          className="px-4 py-2 text-xs font-semibold bg-[var(--accent-burgundy)] text-white hover:opacity-95 min-h-[40px]"
        >
          Inspect Chain of Custody
        </button>
        {chainError && (
          <p role="alert" data-testid="phase13-chain-error" className="text-xs text-[var(--status-danger-fg)]">{chainError}</p>
        )}
        {chainReport && (
          <div data-testid="phase13-chain-result" className="space-y-2 text-xs">
            <p className="font-mono-legal font-semibold text-[var(--ink-primary)]">
              {chainReport.exhibitId} · {chainReport.chainStatus} · {chainReport.entriesChecked} entries checked
            </p>
            {chainReport.findings.length > 0 && (
              <ul className="space-y-1">
                {chainReport.findings.map((f, i) => (
                  <li key={`${f.code}-${f.step}-${i}`} className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-1.5 text-[var(--ink-secondary)]">
                    <span className="font-mono-legal font-semibold text-[var(--accent-burgundy)]">{f.code}</span> — {f.messageEn}
                  </li>
                ))}
              </ul>
            )}
            <p className="border-l-4 border-[var(--accent-burgundy)] bg-[var(--bg-canvas)] p-3 text-[var(--ink-secondary)]">
              <strong className="text-[var(--ink-primary)]">FILING-READY: FALSE.</strong> {chainReport.studyNoteEn}
            </p>
          </div>
        )}
      </div>

      {/* 4-Way Statutory Correspondence Crosswalk */}
      <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-4">
        <h3 className="font-display text-lg font-semibold text-[var(--ink-primary)] flex items-center gap-2">
          <Scale className="w-4 h-4 text-[var(--accent-burgundy)]" aria-hidden="true" />
          {pick(
            '4-Way Statutory Correspondence Crosswalk (Medical & Forensic)',
            '4-ਤਰਫ਼ਾ ਕਾਨੂੰਨੀ ਪੱਤਰ-ਵਿਹਾਰ ਤੁਲਨਾ (ਡਾਕਟਰੀ ਅਤੇ ਫੋਰੈਂਸਿਕ)',
            '4-तरफ़ा कानूनी पत्राचार तुलना (चिकित्सकीय एवं फोरेंसिक)'
          )}
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-xs border-collapse" data-testid="phase13-crosswalk">
            <thead>
              <tr className="text-left border-b border-[var(--border-hairline)] text-[var(--ink-primary)]">
                <th scope="col" className="p-2">Topic</th>
                <th scope="col" className="p-2">New law (BNSS / BSA 2023)</th>
                <th scope="col" className="p-2">Old law (CrPC / IEA)</th>
                <th scope="col" className="p-2">Correspondence</th>
                <th scope="col" className="p-2">Practical note</th>
              </tr>
            </thead>
            <tbody>
              {PHASE13_STATUTORY_CROSSWALK.map((row) => {
                const tone = CORRESPONDENCE_LABELS[row.correspondenceCategory];
                return (
                  <tr key={row.id} className="border-b border-[var(--border-hairline)] align-top">
                    <td className="p-2 font-semibold text-[var(--ink-primary)]">{row.topic}</td>
                    <td className="p-2 text-[var(--ink-secondary)]">{row.newLawProvision}</td>
                    <td className="p-2 text-[var(--ink-secondary)]">{row.oldLawProvision}</td>
                    <td className="p-2">
                      <span className={`inline-block px-2 py-0.5 border text-[11px] font-semibold ${tone.tone}`}>{tone.badge}</span>
                    </td>
                    <td className="p-2 text-[var(--ink-secondary)]">
                      {pick(row.practicalDifferenceEn, row.practicalDifferencePa, row.practicalDifferenceHi)}
                      {language === 'bilingual' && (
                        <span lang="pa" className="block font-gurmukhi mt-1">{row.practicalDifferencePa}</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <details className="text-xs text-[var(--ink-secondary)]">
          <summary className="cursor-pointer font-semibold text-[var(--ink-primary)]">
            Legal-review register ({PHASE13_LEGAL_REVIEW_REGISTER.length} items pending Sole-Owner legal review)
          </summary>
          <ul className="mt-2 space-y-1.5">
            {PHASE13_LEGAL_REVIEW_REGISTER.map((item) => (
              <li key={item.id} className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-1.5">
                <strong className="text-[var(--ink-primary)]">{item.reference}</strong> — {item.reason}
              </li>
            ))}
          </ul>
        </details>
      </div>

      {/* Assessment */}
      <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-4">
        <h3 className="font-display text-lg font-semibold text-[var(--ink-primary)] flex items-center gap-2">
          <ClipboardCheck className="w-4 h-4 text-[var(--accent-burgundy)]" aria-hidden="true" />
          {pick(
            'Medical & Forensic Records — 5-Question Study Assessment',
            'ਡਾਕਟਰੀ ਅਤੇ ਫੋਰੈਂਸਿਕ ਰਿਕਾਰਡ — 5-ਸਵਾਲ ਅਧਿਐਨ ਮੁਲਾਂਕਣ',
            'चिकित्सकीय एवं फोरेंसिक रिकॉर्ड — 5-प्रश्न अध्ययन मूल्यांकन'
          )}
        </h3>
        <ol className="space-y-4">
          {PHASE13_ASSESSMENT_QUESTIONS.map((q, qi) => {
            const fb = assessmentResult?.feedback.find((f) => f.questionId === q.id);
            return (
              <li key={q.id} className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 space-y-2">
                <p className="text-sm font-semibold text-[var(--ink-primary)]">
                  {qi + 1}. {pick(q.promptEn, q.promptPa, q.promptHi)}
                </p>
                {language === 'bilingual' && (
                  <p lang="pa" className="font-gurmukhi text-sm text-[var(--link-color)]">{q.promptPa}</p>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {q.options.map((o) => (
                    <label key={o.id} className="flex items-start gap-2 text-xs text-[var(--ink-secondary)] cursor-pointer">
                      <input
                        type="radio"
                        name={`phase13-${q.id}`}
                        value={o.id}
                        checked={answers[q.id] === o.id}
                        onChange={() => setAnswers((prev) => ({ ...prev, [q.id]: o.id }))}
                        className="mt-0.5 accent-[var(--accent-burgundy)]"
                      />
                      <span>{pick(o.labelEn, o.labelPa, o.labelHi)}</span>
                    </label>
                  ))}
                </div>
                {fb && (
                  <p className={`text-xs ${fb.isCorrect ? 'text-[var(--status-success-fg)]' : 'text-[var(--status-danger-fg)]'}`}>
                    {fb.isCorrect ? 'Correct.' : `Review — correct option: ${fb.correctOptionId}.`}{' '}
                    <span className="text-[var(--ink-secondary)]">{pick(fb.rationaleEn, fb.rationalePa, fb.rationaleHi)}</span>
                  </p>
                )}
              </li>
            );
          })}
        </ol>
        <button
          type="button"
          disabled={assessmentBusy}
          onClick={handleGradeAssessment}
          className="px-4 py-2 text-xs font-semibold bg-[var(--accent-burgundy)] text-white hover:opacity-95 min-h-[40px]"
        >
          {assessmentBusy ? 'Grading...' : 'Grade Assessment'}
        </button>
        {assessmentResult && (
          <p data-testid="phase13-assessment-score" className="text-sm font-semibold text-[var(--ink-primary)]">
            Score: {assessmentResult.score} / {assessmentResult.total} ({assessmentResult.percentage}%) ·{' '}
            {assessmentResult.masteryBand} · FILING-READY: FALSE
          </p>
        )}
      </div>

      {/* Study Brief + Self Test */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-3">
          <h3 className="font-display text-base font-semibold text-[var(--ink-primary)] flex items-center gap-1.5">
            <Printer className="w-4 h-4 text-[var(--accent-burgundy)]" aria-hidden="true" />
            Study Brief Compiler (never filing-ready)
          </h3>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
            {MEDICAL_FORENSIC_JOURNEY_STAGES.map((s) => (
              <li key={s.id}>
                <label className="flex items-start gap-2 text-xs text-[var(--ink-secondary)] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedBriefStages.includes(s.id)}
                    onChange={() =>
                      setSelectedBriefStages((prev) =>
                        prev.includes(s.id) ? prev.filter((x) => x !== s.id) : [...prev, s.id]
                      )
                    }
                    className="mt-0.5 accent-[var(--accent-burgundy)]"
                  />
                  <span>Stage 0{s.stageNumber}: {pick(s.titleEn, s.titlePa, s.titleHi)}</span>
                </label>
              </li>
            ))}
          </ul>
          <label htmlFor="phase13-study-note" className="block text-xs font-medium text-[var(--ink-primary)]">
            Study note (no confidential client details)
          </label>
          <textarea
            id="phase13-study-note"
            value={studyNote}
            onChange={(e) => setStudyNote(e.target.value)}
            rows={2}
            className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
          />
          <button
            type="button"
            disabled={briefBusy}
            onClick={handleCompileBrief}
            className="px-4 py-2 text-xs font-semibold bg-[var(--accent-burgundy)] text-white hover:opacity-95 min-h-[40px]"
          >
            {briefBusy ? 'Compiling...' : 'Compile Study Brief'}
          </button>
          {briefError && (
            <p role="alert" data-testid="phase13-brief-error" className="text-xs text-[var(--status-danger-fg)]">{briefError}</p>
          )}
          {compiledBrief && (
            <div data-testid="phase13-brief" className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 space-y-2 text-xs">
              <p className="font-mono-legal font-semibold text-[var(--accent-burgundy)]">
                FILING-READY: FALSE · {compiledBrief.syntheticFileId} · SOLE-OWNER LEGAL REVIEW PENDING
              </p>
              <p className="text-[var(--ink-secondary)]">{compiledBrief.advocateVerificationBanner}</p>
              <ul className="list-disc pl-5 text-[var(--ink-primary)]">
                {compiledBrief.stagesIncluded.map((s) => (
                  <li key={s.id}>
                    Stage 0{s.stageNumber}: {s.titleEn} <span lang="pa" className="font-gurmukhi">/ {s.titlePa}</span>{' '}
                    <span lang="hi">/ {s.titleHi}</span> — {s.correspondenceCategory}
                  </li>
                ))}
              </ul>
              {compiledBrief.studyNote && (
                <p className="text-[var(--ink-secondary)]">
                  <strong>Study note:</strong> {compiledBrief.studyNote}
                </p>
              )}
              <button
                type="button"
                onClick={() => window.print()}
                className="px-3 py-1.5 text-xs font-semibold border border-[var(--accent-burgundy)] text-[var(--accent-burgundy)] min-h-[36px]"
              >
                Print Study Brief
              </button>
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
              {selfTestBusy ? 'Running...' : 'Run 7 HTTP 422 Checks'}
            </button>
          </div>
          {selfTestRows && (
            <ul data-testid="phase13-selftest-results" className="space-y-1.5 text-xs">
              {selfTestRows.map((row) => (
                <li key={row.label} className="flex items-center justify-between gap-2 px-2.5 py-1.5 border border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
                  <span className="text-[var(--ink-primary)]">{row.label}</span>
                  <span className={`font-mono-legal font-semibold ${row.passed ? 'text-[var(--status-success-fg)]' : 'text-[var(--status-danger-fg)]'}`}>
                    HTTP {row.status} {row.passed ? 'BLOCKED' : 'UNEXPECTED'}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
