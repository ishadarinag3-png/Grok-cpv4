'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  BookOpenCheck,
  CheckCircle2,
  ExternalLink,
  FileText,
  Printer,
  Scale,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { useAcademy } from '@/components/AcademyProvider';
import { ReadAloudButton } from '@/components/accessibility/ReadAloudButton';
import type { NarrationSegment } from '@/lib/bilingual-audio-parity';
import {
  PHASE16_ASSESSMENT_QUESTIONS,
  PHASE16_MEMORY_ONLY_CHECKLIST,
  PHASE16_POLICY_LOCKS,
  PHASE16_STATUTORY_CROSSWALK,
  PHASE16_TRACKS,
  VIGILANCE_NDPS_ARMS_JOURNEY_STAGES,
  type Phase16AssessmentResult,
  type Phase16CompiledBrief,
  type Phase16NdpsQuantityBand,
  type Phase16NdpsQuantityClassification,
  type Phase16TrackId,
  type VigilanceNdpsArmsJourneyStage,
} from '@/lib/phase16-vigilance-ndps-arms';
import type { StatutoryCorrespondenceCategory } from '@/lib/legal-verification';

/**
 * Phase 16 — Vigilance, NDPS & Arms Act panel.
 * Mount with no props: <Phase16VigilanceNdpsArmsPanel /> (anchor #phase16-vigilance-ndps-arms).
 * All practice state (track, stage, checklist, answers, brief) is memory-only; nothing is written
 * to localStorage or sessionStorage.
 */

interface SelfTestRow {
  label: string;
  status: number;
  passed: boolean;
}

const API = '/api/phase16-vigilance-ndps-arms';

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

const QUANTITY_BANDS: Array<{ id: Phase16NdpsQuantityBand; en: string; pa: string; hi: string }> = [
  { id: 'small', en: 'Small quantity', pa: 'ਥੋੜ੍ਹੀ ਮਾਤਰਾ', hi: 'अल्प मात्रा' },
  { id: 'intermediate', en: 'Intermediate quantity', pa: 'ਦਰਮਿਆਨੀ ਮਾਤਰਾ', hi: 'मध्यम मात्रा' },
  { id: 'commercial', en: 'Commercial quantity', pa: 'ਵਪਾਰਕ ਮਾਤਰਾ', hi: 'व्यावसायिक मात्रा' },
];

export function Phase16VigilanceNdpsArmsPanel() {
  const { language } = useAcademy();
  const pick = (en: string, pa: string, hi: string) =>
    language === 'pa' ? pa : language === 'hi' ? hi : en;

  const [activeTrackId, setActiveTrackId] = useState<Phase16TrackId>('vigilance');
  const [activeStageId, setActiveStageId] = useState<string>(VIGILANCE_NDPS_ARMS_JOURNEY_STAGES[0].id);
  // Memory-only checklist state (zero unencrypted client localStorage)
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const [moduleChecklist, setModuleChecklist] = useState<Record<string, boolean>>({});

  const [quantityBand, setQuantityBand] = useState<Phase16NdpsQuantityBand>('commercial');
  const [classification, setClassification] = useState<Phase16NdpsQuantityClassification | null>(null);
  const [classificationError, setClassificationError] = useState<string | null>(null);

  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [assessmentResult, setAssessmentResult] = useState<Phase16AssessmentResult | null>(null);
  const [assessmentBusy, setAssessmentBusy] = useState(false);

  const [selectedBriefTracks, setSelectedBriefTracks] = useState<Phase16TrackId[]>(['vigilance']);
  const [studyNote, setStudyNote] = useState('');
  const [briefBusy, setBriefBusy] = useState(false);
  const [briefError, setBriefError] = useState<string | null>(null);
  const [compiledBrief, setCompiledBrief] = useState<Phase16CompiledBrief | null>(null);

  const [selfTestRows, setSelfTestRows] = useState<SelfTestRow[] | null>(null);
  const [selfTestBusy, setSelfTestBusy] = useState(false);

  const activeTrack = PHASE16_TRACKS.find((t) => t.id === activeTrackId) ?? PHASE16_TRACKS[0];
  const trackStages = useMemo(
    () => VIGILANCE_NDPS_ARMS_JOURNEY_STAGES.filter((s) => s.trackId === activeTrackId),
    [activeTrackId]
  );
  const activeStage: VigilanceNdpsArmsJourneyStage =
    trackStages.find((s) => s.id === activeStageId) ?? trackStages[0];

  const selectTrack = (id: Phase16TrackId) => {
    setActiveTrackId(id);
    const first = VIGILANCE_NDPS_ARMS_JOURNEY_STAGES.find((s) => s.trackId === id);
    if (first) setActiveStageId(first.id);
  };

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

  const handleClassify = async () => {
    setClassificationError(null);
    try {
      const { res, data } = await postJson({ action: 'classify_ndps_quantity', quantityBand });
      if (!res.ok || !data.ok) {
        setClassificationError(String(data.error || 'Unable to classify quantity band.'));
        setClassification(null);
        return;
      }
      setClassification(data.classification as Phase16NdpsQuantityClassification);
    } catch {
      setClassificationError('Network error while classifying quantity band.');
    }
  };

  const handleGradeAssessment = async () => {
    setAssessmentBusy(true);
    try {
      const { data } = await postJson({ action: 'evaluate_assessment', answers });
      if (data.ok && data.result) setAssessmentResult(data.result as Phase16AssessmentResult);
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
        trackIds: selectedBriefTracks,
        studyNote,
        language,
      });
      if (!res.ok || !data.ok) {
        setBriefError(String(data.error || 'Unable to compile study brief.'));
        setCompiledBrief(null);
        return;
      }
      setCompiledBrief(data.brief as Phase16CompiledBrief);
    } catch {
      setBriefError('Network error while compiling study brief.');
    } finally {
      setBriefBusy(false);
    }
  };

  const handleRunSelfTest = async () => {
    setSelfTestBusy(true);
    try {
      const sid = 'p16-stage-2-vigilance-demand-acceptance';
      const tests: Array<{ label: string; payload: Record<string, unknown> }> = [
        { label: 'Reject "good_law" classification', payload: { action: 'validate_stage_verification', stageId: sid, treatmentStatus: 'good_law' } },
        { label: 'Reject filingReady=true study brief', payload: { action: 'compile_study_brief', trackIds: ['ndps'], filingReady: true } },
        {
          label: 'Reject official-URL-only approval',
          payload: { action: 'validate_stage_verification', stageId: sid, officialUrlOnlyApproval: true, officialSourceUrl: 'https://www.indiacode.nic.in/' },
        },
        {
          label: 'Reject confidential / PII study note',
          payload: { action: 'compile_study_brief', trackIds: ['ndps'], studyNote: 'Confidential client note phone 9876543210' },
        },
        { label: 'Reject unencrypted client-note storage', payload: { action: 'validate_stage_verification', stageId: sid, persistClientNoteUnencrypted: true } },
        {
          label: 'Reject confidential checklist saved to localStorage',
          payload: { action: 'persist_checklist', storage: 'localStorage', confidential: true, content: 'Client trap strategy' },
        },
        { label: 'Reject external paid AI activation', payload: { action: 'validate_stage_verification', stageId: sid, enableExternalPaidAi: true } },
        { label: 'Reject live payments activation', payload: { action: 'evaluate_assessment', answers: {}, enableLivePayments: true } },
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
      id="phase16-vigilance-ndps-arms"
      aria-labelledby="phase16-heading"
      className="mt-10 pt-8 border-t-2 border-[var(--border-ornamental)] space-y-6"
    >
      <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-burgundy)]">
              Phase 16 Subject Module · Vigilance, NDPS &amp; Arms Act (Sunam · Sangrur)
            </p>
            <h2 id="phase16-heading" className="font-display text-2xl sm:text-3xl font-semibold text-[var(--ink-primary)]">
              {pick(
                'Vigilance, NDPS & Arms Act — Three-Track Bilingual File Journey',
                'ਵਿਜੀਲੈਂਸ, NDPS ਅਤੇ ਆਰਮਜ਼ ਐਕਟ — ਤਿੰਨ-ਟਰੈਕ ਦੋਭਾਸ਼ੀ ਫ਼ਾਈਲ ਯਾਤਰਾ',
                'सतर्कता, NDPS एवं आर्म्स एक्ट — तीन-ट्रैक द्विभाषी फाइल यात्रा'
              )}
            </h2>
            {language === 'bilingual' && (
              <p lang="pa" className="font-gurmukhi text-base text-[var(--link-color)]">
                ਵਿਜੀਲੈਂਸ, NDPS ਅਤੇ ਆਰਮਜ਼ ਐਕਟ — ਪੰਜਾਬ ਵਿਸ਼ੇਸ਼ ਕਾਨੂੰਨ ਅਭਿਆਸ
              </p>
            )}
            <p className="text-sm text-[var(--ink-secondary)] max-w-3xl leading-relaxed">
              Walk three linked synthetic Punjab case files across 9 stages: vigilance trap planning,
              demand and acceptance, sanction and presumption; NDPS search and seizure safeguards,
              sampling and chain of custody, conscious possession, quantity bands and bail restrictions;
              and Arms Act licensing, recovery and forensic examination, and District Magistrate sanction.
              Complements the statute workspaces on the Special Statutes page.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono-legal border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
              <ShieldCheck className="w-3.5 h-3.5 text-[var(--accent-burgundy)]" aria-hidden="true" />
              FILING-READY: FALSE
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono-legal border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)]">
              SYNTHETIC · DRAFT · 4-PART VERIFICATION PENDING
            </span>
          </div>
        </div>

        <div
          role="note"
          className="border-l-4 border-[var(--accent-burgundy)] bg-[var(--bg-canvas)] p-3.5 text-xs text-[var(--ink-secondary)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
        >
          <span>
            <strong className="text-[var(--ink-primary)]">Synthetic Training Records Only (SYNTH-P16-*):</strong>{' '}
            {PHASE16_POLICY_LOCKS.advocateVerificationBanner}
          </span>
          <div className="flex items-center gap-3 shrink-0">
            <a href="#phase12-custody-bail-offices" className="text-[var(--link-color)] hover:underline font-medium">
              Phase 12 Journey
            </a>
            <Link href="/special-statutes" className="text-[var(--link-color)] hover:underline font-medium">
              Special Statutes (Phase 06)
            </Link>
          </div>
        </div>
      </div>

      {/* Track selector */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5" role="tablist" aria-label="Phase 16 tracks">
        {PHASE16_TRACKS.map((track) => {
          const isSelected = track.id === activeTrackId;
          return (
            <button
              key={track.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              data-testid={`phase16-track-tab-${track.id}`}
              onClick={() => selectTrack(track.id)}
              className={`text-left p-3.5 border transition-colors min-h-[68px] ${
                isSelected
                  ? 'border-[var(--accent-burgundy)] bg-[var(--accent-burgundy)] text-white'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--accent-burgundy)]/60'
              }`}
            >
              <div className="text-[11px] font-mono-legal opacity-90">{track.syntheticBadge}</div>
              <p className="text-sm font-semibold mt-1 leading-snug">{pick(track.titleEn, track.titlePa, track.titleHi)}</p>
              <p className="text-[11px] mt-1 opacity-80">{track.settingEn}</p>
            </button>
          );
        })}
      </div>

      {/* Stage selector within track */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5" role="tablist" aria-label={`${activeTrack.titleEn} stages`}>
        {trackStages.map((stage) => {
          const isSelected = stage.id === activeStage.id;
          return (
            <button
              key={stage.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              data-testid={`phase16-stage-tab-${stage.stageNumber}`}
              onClick={() => setActiveStageId(stage.id)}
              className={`text-left p-3 border transition-colors min-h-[60px] ${
                isSelected
                  ? 'border-[var(--accent-burgundy)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] ring-1 ring-[var(--accent-burgundy)]'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--accent-burgundy)]/60'
              }`}
            >
              <div className="text-[11px] font-mono-legal text-[var(--ink-muted)]">Stage 0{stage.stageNumber} / 09</div>
              <p className="text-sm font-semibold mt-1 leading-snug">{pick(stage.titleEn, stage.titlePa, stage.titleHi)}</p>
            </button>
          );
        })}
      </div>

      <article className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6 space-y-5" data-testid="phase16-active-stage">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 border-b border-[var(--border-hairline)] pb-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono-legal">
              <span className="px-2 py-0.5 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
                Stage 0{activeStage.stageNumber} / 09 · {activeTrack.titleEn}
              </span>
              <span className="px-2 py-0.5 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)]">
                {activeStage.specialStatuteProvision}
              </span>
              <span className={`px-2 py-0.5 border text-[11px] font-semibold ${corrBadge.tone}`} data-testid="phase16-stage-category">
                {corrBadge.badge}
              </span>
              {activeStage.legalReviewRequired && (
                <span className="px-2 py-0.5 border border-[var(--border-hairline)] text-[11px] text-[var(--ink-muted)]">
                  LEGAL REVIEW REQUIRED
                </span>
              )}
            </div>
            <h3 className="font-display text-xl sm:text-2xl font-semibold text-[var(--ink-primary)]">
              {pick(activeStage.titleEn, activeStage.titlePa, activeStage.titleHi)}
            </h3>
            {language === 'bilingual' && (
              <p lang="pa" className="font-gurmukhi text-sm text-[var(--link-color)]">{activeStage.titlePa}</p>
            )}
          </div>
          <ReadAloudButton segments={narrationSegments} label="Listen to Stage (Local)" testId="phase16-read-aloud" />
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
                Practical Special-Statute Records
              </h4>
              <p className="text-sm text-[var(--ink-primary)] leading-relaxed">
                {pick(activeStage.practicalRecordEn, activeStage.practicalRecordPa, activeStage.practicalRecordHi)}
              </p>
              <p className="text-xs text-[var(--ink-muted)] pt-1">Comparator: {activeStage.comparatorProvision}</p>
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
              <p className="text-[11px] text-[var(--ink-muted)]">{activeStage.syntheticFileExcerpt.policeStation}</p>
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* NDPS quantity classifier */}
        <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-4">
          <h3 className="font-display text-lg font-semibold text-[var(--ink-primary)]">
            NDPS Quantity Band (described in words)
          </h3>
          <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="NDPS quantity band">
            {QUANTITY_BANDS.map((b) => (
              <button
                key={b.id}
                type="button"
                role="radio"
                aria-checked={quantityBand === b.id}
                onClick={() => setQuantityBand(b.id)}
                className={`px-3 py-2 text-xs border min-h-[36px] ${
                  quantityBand === b.id
                    ? 'border-[var(--accent-burgundy)] bg-[var(--accent-burgundy)] text-white'
                    : 'border-[var(--border-hairline)] text-[var(--ink-primary)]'
                }`}
              >
                {pick(b.en, b.pa, b.hi)}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={handleClassify}
            className="px-4 py-2 text-xs font-semibold bg-[var(--accent-burgundy)] text-white hover:opacity-95 min-h-[40px]"
          >
            Classify Quantity Band
          </button>
          {classificationError && <p role="alert" className="text-xs text-[var(--status-danger-fg)]">{classificationError}</p>}
          {classification && (
            <div data-testid="phase16-quantity-result" className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3 text-xs space-y-1.5">
              <p className="font-semibold text-[var(--ink-primary)]">{pick(classification.labelEn, classification.labelPa, classification.labelHi)}</p>
              <p className="text-[var(--ink-secondary)]">{pick(classification.descriptionEn, classification.descriptionPa, classification.descriptionHi)}</p>
              <p className="font-mono-legal text-[var(--ink-muted)]">
                s. 37 additional bail restrictions: {classification.section37RigoursApply ? 'APPLY' : 'do not apply on quantity ground'} · FILING-READY: FALSE
              </p>
              <p className="text-[11px] text-[var(--ink-muted)]">{classification.thresholdSource}</p>
            </div>
          )}
        </div>

        {/* Module memory-only checklist */}
        <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-3">
          <h3 className="font-display text-lg font-semibold text-[var(--ink-primary)]">
            Phase 16 File-Inspection Checklist (memory-only)
          </h3>
          <p className="text-xs text-[var(--ink-muted)]">
            Ticks are kept in memory only and are cleared on reload; nothing is saved to browser storage.
          </p>
          <ul className="space-y-1.5" data-testid="phase16-module-checklist">
            {PHASE16_MEMORY_ONLY_CHECKLIST.map((item) => (
              <li key={item.id}>
                <label className="flex items-start gap-2 text-xs text-[var(--ink-secondary)] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={Boolean(moduleChecklist[item.id])}
                    onChange={() => setModuleChecklist((prev) => ({ ...prev, [item.id]: !prev[item.id] }))}
                    className="mt-0.5 accent-[var(--accent-burgundy)]"
                  />
                  <span className={moduleChecklist[item.id] ? 'line-through opacity-70' : ''}>
                    {pick(item.labelEn, item.labelPa, item.labelHi)}
                    {language === 'bilingual' && (
                      <span lang="pa" className="block font-gurmukhi text-[var(--link-color)]">{item.labelPa}</span>
                    )}
                  </span>
                </label>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Crosswalk */}
      <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-display text-lg font-semibold text-[var(--ink-primary)]">
            Phase 16 Statutory Correspondence Crosswalk (All 4 Mandatory Categories)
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
                <th className="py-2 pr-3 font-semibold">Special Statute</th>
                <th className="py-2 pr-3 font-semibold">Predecessor / Comparator</th>
                <th className="py-2 pr-3 font-semibold">Category</th>
                <th className="py-2 font-semibold">Practical Distinction</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-hairline)]">
              {PHASE16_STATUTORY_CROSSWALK.map((row) => {
                const badge = CORRESPONDENCE_LABELS[row.correspondenceCategory];
                return (
                  <tr key={row.id}>
                    <td className="py-2.5 pr-3 font-medium text-[var(--ink-primary)]">{row.topic}</td>
                    <td className="py-2.5 pr-3 font-mono-legal text-[var(--ink-secondary)]">{row.specialStatuteProvision}</td>
                    <td className="py-2.5 pr-3 font-mono-legal text-[var(--ink-secondary)]">{row.predecessorOrComparatorProvision}</td>
                    <td className="py-2.5 pr-3">
                      <span className={`inline-block px-2 py-0.5 border text-[11px] font-mono-legal ${badge.tone}`}>{badge.badge}</span>
                      {row.legalReviewRequired && <span className="block text-[10px] text-[var(--ink-muted)] mt-1">legal review</span>}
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
          <h3 className="font-display text-lg font-semibold text-[var(--ink-primary)] flex items-center gap-2">
            <BookOpenCheck className="w-4 h-4 text-[var(--accent-burgundy)]" aria-hidden="true" />
            Phase 16 Assessment ({PHASE16_ASSESSMENT_QUESTIONS.length} Questions)
          </h3>
          <ol className="space-y-4">
            {PHASE16_ASSESSMENT_QUESTIONS.map((q, qi) => (
              <li key={q.id} className="space-y-1.5">
                <p className="text-sm font-medium text-[var(--ink-primary)]">
                  {qi + 1}. {pick(q.promptEn, q.promptPa, q.promptHi)}
                </p>
                {language === 'bilingual' && <p lang="pa" className="font-gurmukhi text-xs text-[var(--link-color)]">{q.promptPa}</p>}
                <div className="space-y-1">
                  {q.options.map((o) => (
                    <label key={o.id} className="flex items-start gap-2 text-xs text-[var(--ink-secondary)] cursor-pointer">
                      <input
                        type="radio"
                        name={`phase16-${q.id}`}
                        checked={answers[q.id] === o.id}
                        onChange={() => setAnswers((prev) => ({ ...prev, [q.id]: o.id }))}
                        className="mt-0.5 accent-[var(--accent-burgundy)]"
                      />
                      <span>{pick(o.labelEn, o.labelPa, o.labelHi)}</span>
                    </label>
                  ))}
                </div>
                {assessmentResult &&
                  (() => {
                    const fb = assessmentResult.feedback.find((f) => f.questionId === q.id);
                    if (!fb) return null;
                    return (
                      <p className={`text-xs ${fb.isCorrect ? 'text-[var(--status-success-fg)]' : 'text-[var(--status-danger-fg)]'}`}>
                        {fb.isCorrect ? 'Correct.' : `Review: correct option (${fb.correctOptionId}).`} {fb.rationaleEn}{' '}
                        <span className="text-[var(--ink-muted)]">[{fb.statutoryRef}]</span>
                      </p>
                    );
                  })()}
              </li>
            ))}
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
            <p data-testid="phase16-assessment-score" className="inline-flex items-center gap-1.5 text-xs font-mono-legal text-[var(--ink-primary)]">
              <CheckCircle2 className="w-3.5 h-3.5 text-[var(--accent-burgundy)]" aria-hidden="true" />
              Score {assessmentResult.score}/{assessmentResult.total} ({assessmentResult.percentage}%) · {assessmentResult.masteryBand}
            </p>
          )}
        </div>

        <div className="space-y-6">
          <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-4">
            <h3 className="font-display text-lg font-semibold text-[var(--ink-primary)]">Study Brief Compiler (Never Filing-Ready)</h3>
            <div className="flex flex-wrap gap-3">
              {PHASE16_TRACKS.map((t) => (
                <label key={t.id} className="flex items-center gap-1.5 text-xs text-[var(--ink-secondary)] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedBriefTracks.includes(t.id)}
                    onChange={() =>
                      setSelectedBriefTracks((prev) => (prev.includes(t.id) ? prev.filter((x) => x !== t.id) : [...prev, t.id]))
                    }
                    className="accent-[var(--accent-burgundy)]"
                  />
                  {pick(t.titleEn, t.titlePa, t.titleHi)}
                </label>
              ))}
            </div>
            <div>
              <label htmlFor="phase16-study-note" className="block text-xs font-medium text-[var(--ink-primary)] mb-1">
                Study note (no confidential client details)
              </label>
              <textarea
                id="phase16-study-note"
                value={studyNote}
                onChange={(e) => setStudyNote(e.target.value)}
                rows={2}
                className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
              />
            </div>
            <button
              type="button"
              disabled={briefBusy}
              onClick={handleCompileBrief}
              className="px-4 py-2 text-xs font-semibold bg-[var(--accent-burgundy)] text-white hover:opacity-95 min-h-[40px]"
            >
              {briefBusy ? 'Compiling...' : 'Compile Study Brief'}
            </button>
            {briefError && <p role="alert" className="text-xs text-[var(--status-danger-fg)]">{briefError}</p>}
            {compiledBrief && (
              <div data-testid="phase16-compiled-brief" className="border-2 border-dashed border-[var(--accent-burgundy)] bg-[var(--bg-canvas)] p-4 space-y-2 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono-legal font-bold text-[var(--accent-burgundy)]">FILING-READY: FALSE · NOT FILING-READY</span>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-1 px-2.5 py-1 border border-[var(--border-hairline)] text-[var(--ink-primary)] print:hidden"
                  >
                    <Printer className="w-3 h-3" aria-hidden="true" /> Print
                  </button>
                </div>
                <p className="font-mono-legal text-[var(--accent-burgundy)]">{compiledBrief.syntheticBadge}</p>
                <p className="text-[var(--ink-secondary)]">{compiledBrief.advocateVerificationBanner}</p>
                <p className="font-mono-legal text-[var(--ink-muted)]">
                  Generated {compiledBrief.generatedAt} · Language: {compiledBrief.language} · filingReady: {String(compiledBrief.filingReady)}
                </p>
                <ul className="space-y-1.5">
                  {compiledBrief.stagesIncluded.map((s) => (
                    <li key={s.id}>
                      <strong className="text-[var(--ink-primary)]">
                        Stage 0{s.stageNumber} [{s.trackId}]: {s.titleEn} ({s.specialStatuteProvision} · {s.correspondenceCategory})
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
                {selfTestBusy ? 'Running...' : 'Run 8 HTTP 422 Checks'}
              </button>
            </div>
            {selfTestRows && (
              <ul data-testid="phase16-selftest-results" className="space-y-1.5 text-xs">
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
      </div>
    </section>
  );
}
