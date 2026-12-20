'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  BookOpenCheck,
  CheckCircle2,
  ExternalLink,
  FileText,
  HeartHandshake,
  Layers,
  Printer,
  Scale,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { useAcademy } from '@/components/AcademyProvider';
import { ReadAloudButton } from '@/components/accessibility/ReadAloudButton';
import type { NarrationSegment } from '@/lib/bilingual-audio-parity';
import {
  MATRIMONIAL_PROTECTIVE_JOURNEY_STAGES,
  PHASE17_ASSESSMENT_QUESTIONS,
  PHASE17_POLICY_LOCKS,
  PHASE17_RELIEF_TRACKS,
  PHASE17_STATUTORY_CROSSWALK,
  PHASE17_SYNTHETIC_RECORDS,
  type MatrimonialProtectiveJourneyStage,
  type Phase17AssessmentResult,
  type Phase17CompiledBrief,
  type Phase17TrackId,
} from '@/lib/phase17-matrimonial-protective-remedies';
import type { StatutoryCorrespondenceCategory } from '@/lib/legal-verification';

interface SelfTestRow {
  label: string;
  status: number;
  passed: boolean;
}

const API = '/api/phase17-matrimonial-protective-remedies';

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

const TRACK_LABELS: Record<Phase17TrackId, { en: string; pa: string; hi: string }> = {
  matrimonial_criminal: { en: 'Matrimonial criminal allegations', pa: 'ਵਿਆਹੁਤਾ ਫ਼ੌਜਦਾਰੀ ਦੋਸ਼', hi: 'वैवाहिक आपराधिक आरोप' },
  protective_relief: { en: 'Protective relief', pa: 'ਸੁਰੱਖਿਆ ਰਾਹਤ', hi: 'संरक्षण राहत' },
  maintenance: { en: 'Maintenance', pa: 'ਗੁਜ਼ਾਰਾ ਭੱਤਾ', hi: 'भरण-पोषण' },
  family_proceedings: { en: 'Family proceedings & settlement', pa: 'ਪਰਿਵਾਰਕ ਕਾਰਵਾਈਆਂ ਅਤੇ ਸਮਝੌਤਾ', hi: 'पारिवारिक कार्यवाहियां एवं समझौता' },
};

/**
 * Phase 17 — Matrimonial & Protective Remedies panel.
 * Takes no props; reads the academy language from AcademyProvider.
 * All interactive state (stage, checklist, answers, brief) is memory-only.
 */
export function Phase17MatrimonialProtectiveRemediesPanel() {
  const { language } = useAcademy();
  const pick = (en: string, pa: string, hi: string) =>
    language === 'pa' ? pa : language === 'hi' ? hi : en;

  const [activeStageId, setActiveStageId] = useState<string>(MATRIMONIAL_PROTECTIVE_JOURNEY_STAGES[0].id);
  // Memory-only checklist state (never persisted to unencrypted browser storage)
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const [activeTrackId, setActiveTrackId] = useState<Phase17TrackId>('matrimonial_criminal');

  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [assessmentResult, setAssessmentResult] = useState<Phase17AssessmentResult | null>(null);
  const [assessmentBusy, setAssessmentBusy] = useState(false);

  const [selectedBriefStages, setSelectedBriefStages] = useState<string[]>([
    'p17-stage-3-dv-protection-relief',
    'p17-stage-4-maintenance',
    'p17-stage-7-evidence',
  ]);
  const [studyNote, setStudyNote] = useState('');
  const [briefBusy, setBriefBusy] = useState(false);
  const [briefError, setBriefError] = useState<string | null>(null);
  const [compiledBrief, setCompiledBrief] = useState<Phase17CompiledBrief | null>(null);

  const [selfTestRows, setSelfTestRows] = useState<SelfTestRow[] | null>(null);
  const [selfTestBusy, setSelfTestBusy] = useState(false);

  const activeStage: MatrimonialProtectiveJourneyStage = useMemo(
    () => MATRIMONIAL_PROTECTIVE_JOURNEY_STAGES.find((s) => s.id === activeStageId) ?? MATRIMONIAL_PROTECTIVE_JOURNEY_STAGES[0],
    [activeStageId]
  );
  const activeTrack = PHASE17_RELIEF_TRACKS.find((t) => t.id === activeTrackId) ?? PHASE17_RELIEF_TRACKS[0];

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

  const handleGradeAssessment = async () => {
    setAssessmentBusy(true);
    try {
      const { data } = await postJson({ action: 'evaluate_assessment', answers });
      if (data.ok && data.result) setAssessmentResult(data.result as Phase17AssessmentResult);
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
      setCompiledBrief(data.brief as Phase17CompiledBrief);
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
          payload: { action: 'validate_stage_verification', stageId: 'p17-stage-6-anticipatory-bail-quashing', treatmentStatus: 'good_law' },
        },
        {
          label: 'Reject filingReady=true study brief',
          payload: { action: 'compile_study_brief', stageIds: ['p17-stage-1-cruelty'], filingReady: true },
        },
        {
          label: 'Reject official-URL-only approval',
          payload: {
            action: 'validate_stage_verification',
            stageId: 'p17-stage-6-anticipatory-bail-quashing',
            officialUrlOnlyApproval: true,
            officialSourceUrl: 'https://www.indiacode.nic.in/',
          },
        },
        {
          label: 'Reject confidential / PII study note',
          payload: {
            action: 'compile_study_brief',
            stageIds: ['p17-stage-1-cruelty'],
            studyNote: 'Confidential client note phone 9876543210',
          },
        },
        {
          label: 'Reject unencrypted client-note storage',
          payload: { action: 'validate_stage_verification', stageId: 'p17-stage-6-anticipatory-bail-quashing', persistClientNoteUnencrypted: true },
        },
        {
          label: 'Reject external paid AI activation',
          payload: { action: 'validate_stage_verification', stageId: 'p17-stage-6-anticipatory-bail-quashing', enableExternalPaidAi: true },
        },
        {
          label: 'Reject live payments activation',
          payload: { action: 'evaluate_assessment', answers: {}, enableLivePayments: true },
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
      id="phase17-matrimonial-protective-remedies"
      aria-labelledby="phase17-heading"
      className="mt-10 pt-8 border-t-2 border-[var(--border-ornamental)] space-y-6"
    >
      {/* Header & Mandatory Policy Banner */}
      <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-burgundy)]">
              Phase 17 Subject Module · Matrimonial &amp; Protective Remedies (Sunam · Sangrur · P&amp;H HC)
            </p>
            <h2 id="phase17-heading" className="font-display text-2xl sm:text-3xl font-semibold text-[var(--ink-primary)]">
              {pick(
                'Matrimonial & Protective Remedies — Bilingual Training Journey',
                'ਵਿਆਹੁਤਾ ਅਤੇ ਸੁਰੱਖਿਆ ਉਪਾਅ — ਦੋਭਾਸ਼ੀ ਸਿਖਲਾਈ ਯਾਤਰਾ',
                'वैवाहिक एवं संरक्षण उपचार — द्विभाषी प्रशिक्षण यात्रा'
              )}
            </h2>
            {language === 'bilingual' && (
              <p lang="pa" className="font-gurmukhi text-base text-[var(--link-color)]">
                ਵਿਆਹੁਤਾ ਅਤੇ ਸੁਰੱਖਿਆ ਉਪਾਅ — ਪੰਜਾਬ ਫ਼ੌਜਦਾਰੀ ਅਤੇ ਪਰਿਵਾਰਕ ਅਦਾਲਤੀ ਅਭਿਆਸ
              </p>
            )}
            <p className="text-sm text-[var(--ink-secondary)] max-w-3xl leading-relaxed">
              Work through synthetic Punjab training records (Sunam Court Complex, Sangrur District Courts,
              Punjab &amp; Haryana High Court) across 7 stages: cruelty by husband or relatives, dowry-related
              demands and stridhan, domestic violence protection, residence and monetary relief, maintenance
              and overlapping orders, mediation and settlement limits, anticipatory bail and quashing, and
              evidence in matrimonial cases.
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
            {PHASE17_POLICY_LOCKS.advocateVerificationBanner}
          </span>
          <div className="flex items-center gap-3 shrink-0">
            <a href="#phase12-custody-bail-offices" className="text-[var(--link-color)] hover:underline font-medium">
              Phase 12 Journey
            </a>
            <Link href="/court-workflows" className="text-[var(--link-color)] hover:underline font-medium">
              Phase 62 Workflows
            </Link>
          </div>
        </div>
        <p className="text-xs text-[var(--ink-secondary)] flex items-start gap-1.5" data-testid="phase17-respectful-note">
          <HeartHandshake className="w-3.5 h-3.5 mt-0.5 text-[var(--accent-burgundy)] shrink-0" aria-hidden="true" />
          <span>{PHASE17_POLICY_LOCKS.respectfulPracticeNote}</span>
        </p>
      </div>

      {/* Synthetic Records */}
      <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-3" data-testid="phase17-synthetic-records">
        <h3 className="font-display text-lg font-semibold text-[var(--ink-primary)]">
          Synthetic Training Records (Fictional · Punjab)
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {PHASE17_SYNTHETIC_RECORDS.map((rec) => (
            <div key={rec.recordId} className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5 space-y-1.5 text-xs">
              <span className="font-mono-legal text-[11px] text-[var(--accent-burgundy)]">{rec.badge}</span>
              <p className="text-sm font-semibold text-[var(--ink-primary)]">{pick(rec.titleEn, rec.titlePa, rec.titleHi)}</p>
              <p className="text-[var(--ink-muted)]">{rec.localityEn} · {rec.forumEn}</p>
              <p className="text-[var(--ink-secondary)] leading-relaxed">{rec.descriptionEn}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 7-Stage Timeline Selector */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5" role="tablist" aria-label="Matrimonial and Protective Remedies 7 Stages">
        {MATRIMONIAL_PROTECTIVE_JOURNEY_STAGES.map((stage) => {
          const isSelected = stage.id === activeStage.id;
          return (
            <button
              key={stage.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              data-testid={'phase17-stage-tab-' + stage.stageNumber}
              onClick={() => setActiveStageId(stage.id)}
              className={'text-left p-3.5 border transition-colors min-h-[68px] ' + (
                isSelected
                  ? 'border-[var(--accent-burgundy)] bg-[var(--accent-burgundy)] text-white'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--accent-burgundy)]/60'
              )}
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
      <article className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6 space-y-5" data-testid="phase17-active-stage">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 border-b border-[var(--border-hairline)] pb-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono-legal">
              <span className="px-2 py-0.5 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
                Stage 0{activeStage.stageNumber} / 07
              </span>
              <span className="px-2 py-0.5 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)]">
                {activeStage.newLawProvision} ↔ {activeStage.oldLawProvision}
              </span>
              <span className={'px-2 py-0.5 border text-[11px] font-semibold ' + corrBadge.tone} data-testid="phase17-stage-category">
                {corrBadge.badge}
              </span>
              <span className="px-2 py-0.5 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-muted)]">
                Track: {pick(TRACK_LABELS[activeStage.track].en, TRACK_LABELS[activeStage.track].pa, TRACK_LABELS[activeStage.track].hi)}
              </span>
            </div>
            <h3 className="font-display text-xl sm:text-2xl font-semibold text-[var(--ink-primary)]">
              {pick(activeStage.titleEn, activeStage.titlePa, activeStage.titleHi)}
            </h3>
            {language === 'bilingual' && (
              <p lang="pa" className="font-gurmukhi text-sm text-[var(--link-color)]">{activeStage.titlePa}</p>
            )}
          </div>
          <ReadAloudButton segments={narrationSegments} label="Listen to Stage (Local)" testId="phase17-read-aloud" />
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
                Practical Matrimonial &amp; Protective-Relief Records
              </h4>
              <p className="text-sm text-[var(--ink-primary)] leading-relaxed">
                {pick(activeStage.practicalRecordEn, activeStage.practicalRecordPa, activeStage.practicalRecordHi)}
              </p>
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

            <div className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 space-y-2" data-testid="phase17-proof-questions">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-burgundy)]">
                Separate Proof Questions
              </h4>
              <ul className="list-disc pl-4 space-y-1 text-xs text-[var(--ink-secondary)]">
                {activeStage.proofQuestionsEn.map((q) => (
                  <li key={q}>{q}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-4">
            <div className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 space-y-2">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-burgundy)]">
                Advocate Inspection Checklist (memory-only)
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
              <p className="font-mono-legal text-[11px] text-[var(--ink-muted)]">
                Review status: {activeStage.statutoryReviewStatus}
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

      {/* Parallel Tracks */}
      <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-3" data-testid="phase17-tracks">
        <h3 className="font-display text-lg font-semibold text-[var(--ink-primary)] flex items-center gap-2">
          <Layers className="w-4 h-4 text-[var(--accent-burgundy)]" aria-hidden="true" />
          Parallel Tracks — Legal Test, Party, Forum, Material, Relief, Burden &amp; Remedy
        </h3>
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Select parallel track">
          {PHASE17_RELIEF_TRACKS.map((t) => (
            <button
              key={t.id}
              type="button"
              aria-pressed={activeTrackId === t.id}
              data-testid={'phase17-track-' + t.id}
              onClick={() => setActiveTrackId(t.id)}
              className={'px-3 py-1.5 text-xs border min-h-[36px] ' + (
                activeTrackId === t.id
                  ? 'border-[var(--accent-burgundy)] bg-[var(--accent-burgundy)] text-white'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]'
              )}
            >
              {pick(t.nameEn, t.namePa, t.nameHi)}
            </button>
          ))}
        </div>
        <dl className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs" data-testid="phase17-track-detail">
          {[
            ['Legal test', activeTrack.legalTestEn],
            ['Party', activeTrack.partyEn],
            ['Forum', activeTrack.forumEn],
            ['Supporting material', activeTrack.supportingMaterialEn],
            ['Relief', activeTrack.reliefEn],
            ['Burden / presumption', activeTrack.burdenOrPresumptionEn],
            ['Remedy', activeTrack.remedyEn],
          ].map(([k, v]) => (
            <div key={k} className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3">
              <dt className="font-semibold text-[var(--ink-primary)]">{k}</dt>
              <dd className="text-[var(--ink-secondary)] leading-relaxed">{v}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* 4-Way Statutory Correspondence Crosswalk */}
      <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-display text-lg font-semibold text-[var(--ink-primary)]">
            Phase 17 Statutory Correspondence Crosswalk (All 4 Mandatory Categories)
          </h3>
          <span className="text-xs font-mono-legal text-[var(--ink-muted)]">
            equivalent · partial_correspondence · newly_introduced · repealed
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse" data-testid="phase17-crosswalk">
            <thead>
              <tr className="border-b border-[var(--border-hairline)] text-[var(--ink-muted)]">
                <th className="py-2 pr-3 font-semibold">Topic</th>
                <th className="py-2 pr-3 font-semibold">New law / special statute</th>
                <th className="py-2 pr-3 font-semibold">Earlier law</th>
                <th className="py-2 pr-3 font-semibold">Category</th>
                <th className="py-2 font-semibold">Practical Distinction &amp; Review Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-hairline)]">
              {PHASE17_STATUTORY_CROSSWALK.map((row) => {
                const badge = CORRESPONDENCE_LABELS[row.correspondenceCategory];
                return (
                  <tr key={row.id}>
                    <td className="py-2.5 pr-3 font-medium text-[var(--ink-primary)]">{row.topic}</td>
                    <td className="py-2.5 pr-3 font-mono-legal text-[var(--ink-secondary)]">{row.newLawProvision}</td>
                    <td className="py-2.5 pr-3 font-mono-legal text-[var(--ink-secondary)]">{row.oldLawProvision}</td>
                    <td className="py-2.5 pr-3">
                      <span className={'inline-block px-2 py-0.5 border text-[11px] font-mono-legal ' + badge.tone}>
                        {badge.badge}
                      </span>
                    </td>
                    <td className="py-2.5 text-[var(--ink-secondary)] leading-relaxed">
                      {pick(row.practicalDifferenceEn, row.practicalDifferencePa, row.practicalDifferenceHi)}
                      <span className="block font-mono-legal text-[11px] text-[var(--ink-muted)]">{row.statutoryReviewStatus}</span>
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
              Phase 17 Matrimonial &amp; Protective Remedies Assessment (5 Questions)
            </h3>
            <span className="text-xs font-mono-legal text-[var(--ink-muted)]">Deterministic</span>
          </div>
          <div className="space-y-4">
            {PHASE17_ASSESSMENT_QUESTIONS.map((q, idx) => {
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
                          name={'phase17-' + q.id}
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
              {assessmentBusy ? 'Grading...' : 'Grade Phase 17 Assessment'}
            </button>
            {assessmentResult && (
              <span data-testid="phase17-assessment-score" className="inline-flex items-center gap-1.5 text-xs font-mono-legal text-[var(--ink-primary)]">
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
              Select stages to bundle into a printable educational checklist. Confidential client notes or
              phone/Aadhaar/email PII are blocked by HTTP 422 privacy validation. Nothing is stored in browser
              storage.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {MATRIMONIAL_PROTECTIVE_JOURNEY_STAGES.map((s) => (
                <label key={s.id} className="flex items-center gap-2 text-xs text-[var(--ink-primary)] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedBriefStages.includes(s.id)}
                    onChange={() =>
                      setSelectedBriefStages((prev) => (prev.includes(s.id) ? prev.filter((id) => id !== s.id) : [...prev, s.id]))
                    }
                    className="accent-[var(--accent-burgundy)]"
                  />
                  <span>Stage 0{s.stageNumber}: {s.titleEn}</span>
                </label>
              ))}
            </div>
            <div>
              <label htmlFor="phase17-study-note" className="block text-xs font-medium text-[var(--ink-primary)] mb-1">
                Non-sensitive study note (zero real client details or PII)
              </label>
              <textarea
                id="phase17-study-note"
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
              <div data-testid="phase17-compiled-brief" className="border-2 border-dashed border-[var(--accent-burgundy)] bg-[var(--bg-canvas)] p-4 space-y-2 text-xs">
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
                <p className="text-[var(--ink-secondary)]">{compiledBrief.advocateVerificationBanner}</p>
                <p className="text-[var(--ink-secondary)]">{compiledBrief.respectfulPracticeNote}</p>
                <p className="font-mono-legal text-[var(--ink-muted)]">
                  Generated {compiledBrief.generatedAt} · Language: {compiledBrief.language} · filingReady: {String(compiledBrief.filingReady)}
                </p>
                <p className="font-mono-legal text-[var(--ink-muted)]">
                  Synthetic records: {compiledBrief.syntheticRecordIds.join(', ')}
                </p>
                <ul className="space-y-1.5">
                  {compiledBrief.stagesIncluded.map((s) => (
                    <li key={s.id}>
                      <strong className="text-[var(--ink-primary)]">
                        Stage 0{s.stageNumber}: {s.titleEn} ({s.newLawProvision} ↔ {s.oldLawProvision} · {s.correspondenceCategory})
                      </strong>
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
                {selfTestBusy ? 'Running...' : 'Run 7 HTTP 422 Checks'}
              </button>
            </div>
            {selfTestRows && (
              <ul data-testid="phase17-selftest-results" className="space-y-1.5 text-xs">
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
