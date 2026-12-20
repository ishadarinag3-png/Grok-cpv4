'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  BookOpenCheck,
  CheckCircle2,
  ExternalLink,
  FileText,
  Layers,
  Printer,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { useAcademy } from '@/components/AcademyProvider';
import {
  PHASE19_ASSESSMENT_QUESTIONS,
  PHASE19_POLICY_LOCKS,
  PHASE19_PRACTICE_TRACKS,
  PHASE19_STATUTORY_CROSSWALK,
  PHASE19_SYNTHETIC_RECORDS,
  PUNJAB_SPECIAL_CYBER_JOURNEY_STAGES,
  type Phase19AssessmentResult,
  type Phase19CompiledBrief,
  type Phase19TrackId,
  type PunjabSpecialCyberJourneyStage,
} from '@/lib/phase19-punjab-special-cyber-financial';
import type { StatutoryCorrespondenceCategory } from '@/lib/legal-verification';

interface SelfTestRow {
  label: string;
  status: number;
  passed: boolean;
}

const API = '/api/phase19-punjab-special-cyber-financial';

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

const TRACK_LABELS: Record<Phase19TrackId, { en: string; pa: string }> = {
  punjab_special_statutes: { en: 'Punjab special statutes', pa: 'ਪੰਜਾਬ ਵਿਸ਼ੇਸ਼ ਕਾਨੂੰਨ' },
  cyber_electronic_evidence: { en: 'Cyber FIR & Sec. 63 BSA', pa: 'ਸਾਇਬਰ ਐਫ.ਆਈ.ਆਰ. ਅਤੇ ਧਾਰਾ 63 ਬੀ.ਐਸ.ਏ.' },
  financial_bank_attachment: { en: 'Bank freeze & Sec. 107 BNSS', pa: 'ਬੈਂਕ ਫ੍ਰੀਜ਼ ਅਤੇ ਧਾਰਾ 107 ਬੀ.ਐਨ.ਐਸ.ਐਸ.' },
  jurisdiction_high_court: { en: 'Bail & P&H HC remedies', pa: 'ਜ਼ਮਾਨਤ ਅਤੇ ਹਾਈ ਕੋਰਟ ਉਪਚਾਰ' },
};

/**
 * Phase 19 — Punjab Special Statutes, Cyber & Financial Crime Files panel.
 * Bilingual English + Punjabi Gurmukhi ONLY. All interactive state is memory-only.
 */
export function Phase19PunjabSpecialCyberFinancialPanel() {
  const { language } = useAcademy();
  const pick = (en: string, pa: string) => (language === 'pa' ? pa : en);

  const [activeStageId, setActiveStageId] = useState<string>(PUNJAB_SPECIAL_CYBER_JOURNEY_STAGES[0].id);
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const [activeTrackId, setActiveTrackId] = useState<Phase19TrackId>('punjab_special_statutes');

  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [assessmentResult, setAssessmentResult] = useState<Phase19AssessmentResult | null>(null);
  const [assessmentBusy, setAssessmentBusy] = useState(false);

  const [selectedBriefStages, setSelectedBriefStages] = useState<string[]>([
    'p19-stage-1-punjab-excise-gambling-arms',
    'p19-stage-3-electronic-records-63-bsa',
    'p19-stage-5-financial-attachment-107-bnss',
  ]);
  const [studyNote, setStudyNote] = useState('');
  const [briefBusy, setBriefBusy] = useState(false);
  const [briefError, setBriefError] = useState<string | null>(null);
  const [compiledBrief, setCompiledBrief] = useState<Phase19CompiledBrief | null>(null);

  const [selfTestRows, setSelfTestRows] = useState<SelfTestRow[] | null>(null);
  const [selfTestBusy, setSelfTestBusy] = useState(false);

  const activeStage: PunjabSpecialCyberJourneyStage = useMemo(
    () => PUNJAB_SPECIAL_CYBER_JOURNEY_STAGES.find((s) => s.id === activeStageId) ?? PUNJAB_SPECIAL_CYBER_JOURNEY_STAGES[0],
    [activeStageId]
  );

  const activeTrack = useMemo(
    () => PHASE19_PRACTICE_TRACKS.find((t) => t.id === activeTrackId) ?? PHASE19_PRACTICE_TRACKS[0],
    [activeTrackId]
  );

  const toggleCheck = (key: string) => {
    setCheckedItems((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleBriefStage = (stageId: string) => {
    setSelectedBriefStages((prev) =>
      prev.includes(stageId) ? prev.filter((id) => id !== stageId) : [...prev, stageId]
    );
  };

  const submitAssessment = async () => {
    setAssessmentBusy(true);
    try {
      const res = await fetch(API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'evaluate_assessment', answers }),
      });
      const data = await res.json();
      if (data?.ok && data.result) setAssessmentResult(data.result);
    } finally {
      setAssessmentBusy(false);
    }
  };

  const submitBrief = async () => {
    setBriefBusy(true);
    setBriefError(null);
    try {
      const briefLang = language === 'pa' ? 'pa' : language === 'en' ? 'en' : 'bilingual';
      const res = await fetch(API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'compile_study_brief',
          stageIds: selectedBriefStages,
          studyNote,
          language: briefLang,
          filingReady: false,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data?.ok) {
        setBriefError(data?.error ?? 'Failed to compile study brief.');
        setCompiledBrief(null);
      } else {
        setCompiledBrief(data.brief);
      }
    } catch {
      setBriefError('Unable to reach Phase 19 API.');
    } finally {
      setBriefBusy(false);
    }
  };

  const runGovernanceSelfTest = async () => {
    setSelfTestBusy(true);
    try {
      const tests: Array<{ label: string; payload: Record<string, unknown> }> = [
        {
          label: 'Reject good_law classification',
          payload: { action: 'validate_stage_verification', stageId: 'p19-stage-1-punjab-excise-gambling-arms', treatmentStatus: 'good_law' },
        },
        {
          label: 'Reject filingReady=true study brief',
          payload: { action: 'compile_study_brief', stageIds: ['p19-stage-1-punjab-excise-gambling-arms'], filingReady: true },
        },
        {
          label: 'Reject official-URL-only approval',
          payload: { action: 'validate_stage_verification', stageId: 'p19-stage-3-electronic-records-63-bsa', officialUrlOnlyApproval: true },
        },
        {
          label: 'Reject confidential / PII study note',
          payload: {
            action: 'compile_study_brief',
            stageIds: ['p19-stage-2-cyber-fir-it-act'],
            studyNote: 'Confidential client note phone 9876543210',
          },
        },
        {
          label: 'Reject unencrypted client-note storage',
          payload: { action: 'validate_stage_verification', stageId: 'p19-stage-5-financial-attachment-107-bnss', persistClientNoteUnencrypted: true },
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
  const stageChecklist = language === 'pa' ? activeStage.checklistPa : activeStage.checklistEn;

  return (
    <section
      id="phase19-punjab-special-cyber-financial"
      aria-labelledby="phase19-heading"
      className="mt-10 pt-8 border-t-2 border-[var(--border-ornamental)] space-y-6"
    >
      {/* Header & Mandatory Policy Banner */}
      <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-burgundy)]">
              Phase 19 Subject Module · Punjab Special Statutes, Cyber &amp; Financial Crime Files
            </p>
            <h2 id="phase19-heading" className="font-display text-2xl sm:text-3xl font-semibold text-[var(--ink-primary)]">
              {pick(
                'Punjab Special Statutes, Cyber & Financial Crime Files',
                'ਪੰਜਾਬ ਵਿਸ਼ੇਸ਼ ਕਾਨੂੰਨ, ਸਾਇਬਰ ਅਤੇ ਵਿੱਤੀ ਅਪਰਾਧ ਫਾਈਲਾਂ'
              )}
            </h2>
            {language === 'bilingual' && (
              <p lang="pa" className="font-gurmukhi text-base text-[var(--link-color)]">
                ਪੰਜਾਬ ਆਬਕਾਰੀ, ਅਸਲਾ, ਸਾਇਬਰ ਧੋਖਾਧੜੀ, ਧਾਰਾ 63 ਬੀ.ਐਸ.ਏ. ਅਤੇ ਧਾਰਾ 106/107 ਬੀ.ਐਨ.ਐਸ.ਐਸ. ਫਾਈਲਾਂ
              </p>
            )}
            <p className="text-sm text-[var(--ink-secondary)] max-w-3xl leading-relaxed">
              Bilingual training module (English &amp; Punjabi Gurmukhi) across 7 stages: Punjab Excise,
              Gambling &amp; Arms files, cyber fraud FIRs &amp; IT Act, Sec. 63 BSA certificates &amp; Sec. 94 BNSS
              telecom/bank records, Sec. 106 BNSS bank-freeze remedies, newly introduced Sec. 107 BNSS
              attachment, Punjab travel-agent/regulatory files, and bail/jurisdiction before P&amp;H High Court.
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
            {PHASE19_POLICY_LOCKS.advocateVerificationBanner}
          </span>
          <div className="flex items-center gap-3 shrink-0">
            <a href="#phase18-motor-accidents-mact" className="text-[var(--link-color)] hover:underline font-medium">
              Phase 18 Module
            </a>
            <Link href="/explore/punjab-criminal-laws" className="text-[var(--link-color)] hover:underline font-medium">
              Punjab Statutes Hub
            </Link>
          </div>
        </div>
        <p className="text-xs text-[var(--ink-secondary)] flex items-start gap-1.5">
          <ShieldAlert className="w-3.5 h-3.5 mt-0.5 text-[var(--accent-burgundy)] shrink-0" aria-hidden="true" />
          <span>{PHASE19_POLICY_LOCKS.evidenceIntegrityNote}</span>
        </p>
      </div>

      {/* Synthetic Records */}
      <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-3" data-testid="phase19-synthetic-records">
        <h3 className="font-display text-lg font-semibold text-[var(--ink-primary)]">
          Synthetic Training Records (Fictional · Punjab &amp; Cyber PS)
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
          {PHASE19_SYNTHETIC_RECORDS.map((rec) => (
            <div key={rec.recordId} className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5 space-y-1.5 text-xs">
              <span className="font-mono-legal text-[11px] text-[var(--accent-burgundy)]">{rec.badge}</span>
              <p className="text-sm font-semibold text-[var(--ink-primary)]">{pick(rec.titleEn, rec.titlePa)}</p>
              <p className="text-[var(--ink-muted)]">{rec.localityEn} · {rec.forumEn}</p>
              <p className="text-[var(--ink-secondary)] leading-relaxed">{rec.descriptionEn}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 7-Stage Timeline Selector */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5" role="tablist" aria-label="Phase 19 Punjab Special Statutes Cyber and Financial 7 Stages">
        {PUNJAB_SPECIAL_CYBER_JOURNEY_STAGES.map((stage) => {
          const isSelected = stage.id === activeStage.id;
          return (
            <button
              key={stage.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveStageId(stage.id)}
              className={`text-left p-3.5 border transition-colors ${
                isSelected
                  ? 'border-[var(--accent-burgundy)] bg-[var(--bg-surface)] ring-1 ring-[var(--accent-burgundy)]'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:bg-[var(--bg-surface)]'
              }`}
            >
              <div className="flex items-center justify-between gap-2 text-[11px] font-mono-legal text-[var(--ink-muted)]">
                <span>STAGE {stage.stageNumber}</span>
                <span>{stage.correspondenceCategory}</span>
              </div>
              <p className="mt-1 text-sm font-semibold text-[var(--ink-primary)] leading-snug">
                {pick(stage.titleEn, stage.titlePa)}
              </p>
              <p className="mt-1 text-[11px] text-[var(--ink-secondary)]">
                {pick(TRACK_LABELS[stage.track].en, TRACK_LABELS[stage.track].pa)}
              </p>
            </button>
          );
        })}
      </div>

      {/* Active Stage Detail */}
      <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6 space-y-5">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
          <div className="space-y-1">
            <p className="text-xs font-mono-legal text-[var(--accent-burgundy)]">
              STAGE {activeStage.stageNumber} OF {PUNJAB_SPECIAL_CYBER_JOURNEY_STAGES.length} · {activeStage.editorialStage.toUpperCase()} · PRECEDENT: {activeStage.precedentTreatmentStatus.toUpperCase()}
            </p>
            <h3 className="font-display text-xl sm:text-2xl font-semibold text-[var(--ink-primary)]">
              {pick(activeStage.titleEn, activeStage.titlePa)}
            </h3>
            {language === 'bilingual' && (
              <p lang="pa" className="font-gurmukhi text-sm text-[var(--link-color)]">
                {activeStage.titlePa}
              </p>
            )}
          </div>
          <span className={`inline-flex items-center px-2.5 py-1 text-xs font-mono-legal border shrink-0 ${corrBadge.tone}`}>
            {corrBadge.badge}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5 space-y-1">
            <p className="font-mono-legal text-[11px] text-[var(--ink-muted)]">NEW LAW / CURRENT PROVISION</p>
            <p className="font-semibold text-[var(--ink-primary)]">{activeStage.newLawProvision}</p>
          </div>
          <div className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5 space-y-1">
            <p className="font-mono-legal text-[11px] text-[var(--ink-muted)]">OLD LAW / CORRESPONDING PROVISION</p>
            <p className="font-semibold text-[var(--ink-primary)]">{activeStage.oldLawProvision}</p>
          </div>
        </div>

        <div className="space-y-3 text-sm text-[var(--ink-secondary)] leading-relaxed">
          <p>{pick(activeStage.summaryEn, activeStage.summaryPa)}</p>
          {language === 'bilingual' && (
            <p lang="pa" className="font-gurmukhi text-[var(--ink-primary)] bg-[var(--bg-canvas)] p-3 border border-[var(--border-hairline)]">
              {activeStage.summaryPa}
            </p>
          )}
          <div className="border-l-2 border-[var(--border-ornamental)] pl-3.5 text-xs space-y-1">
            <p className="font-semibold text-[var(--ink-primary)]">Practical Courtroom Record Note</p>
            <p>{pick(activeStage.practicalRecordEn, activeStage.practicalRecordPa)}</p>
          </div>
        </div>

        {/* Memory-Only Interactive Checklist */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 space-y-2.5">
            <h4 className="text-sm font-semibold text-[var(--ink-primary)] flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[var(--accent-burgundy)]" aria-hidden="true" />
              Stage Checklist (Memory-Only)
            </h4>
            <ul className="space-y-2 text-xs text-[var(--ink-secondary)]">
              {stageChecklist.map((item, idx) => {
                const key = `${activeStage.id}-${idx}`;
                return (
                  <li key={key} className="flex items-start gap-2">
                    <input
                      id={key}
                      type="checkbox"
                      checked={Boolean(checkedItems[key])}
                      onChange={() => toggleCheck(key)}
                      className="mt-0.5 accent-[var(--accent-burgundy)]"
                    />
                    <label htmlFor={key} className="cursor-pointer leading-relaxed">
                      {item}
                    </label>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 space-y-3">
            <h4 className="text-sm font-semibold text-[var(--ink-primary)] flex items-center gap-1.5">
              <FileText className="w-4 h-4 text-[var(--accent-burgundy)]" aria-hidden="true" />
              {pick(activeStage.syntheticFileExcerpt.documentTitleEn, activeStage.syntheticFileExcerpt.documentTitlePa)}
            </h4>
            <p className="font-mono-legal text-[11px] text-[var(--accent-burgundy)]">
              {activeStage.syntheticFileExcerpt.syntheticMarker}
            </p>
            <p className="text-xs text-[var(--ink-muted)]">
              {activeStage.syntheticFileExcerpt.policeStation} · {activeStage.syntheticFileExcerpt.courtForum}
            </p>
            <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
              {pick(activeStage.syntheticFileExcerpt.excerptEn, activeStage.syntheticFileExcerpt.excerptPa)}
            </p>
            <div className="pt-2 border-t border-[var(--border-hairline)] text-[11px] text-[var(--ink-muted)] flex items-center justify-between gap-2">
              <span>{activeStage.officialSourceLocator.actTitle} · {activeStage.officialSourceLocator.sectionLocator}</span>
              <a
                href={activeStage.officialSourceLocator.officialSourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[var(--link-color)] hover:underline shrink-0"
              >
                Official Portal <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Practice Tracks */}
      <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-display text-lg font-semibold text-[var(--ink-primary)] flex items-center gap-2">
            <Layers className="w-4 h-4 text-[var(--accent-burgundy)]" aria-hidden="true" />
            Special Statute, Cyber &amp; Financial Practice Tracks
          </h3>
          <div className="flex flex-wrap gap-1.5">
            {PHASE19_PRACTICE_TRACKS.map((track) => (
              <button
                key={track.id}
                type="button"
                onClick={() => setActiveTrackId(track.id)}
                className={`px-2.5 py-1 text-xs border transition-colors ${
                  track.id === activeTrack.id
                    ? 'border-[var(--accent-burgundy)] bg-[var(--accent-burgundy)] text-white'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] hover:bg-[var(--bg-surface)]'
                }`}
              >
                {pick(track.nameEn, track.namePa)}
              </button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
          <div className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3">
            <p className="font-mono-legal text-[11px] text-[var(--ink-muted)]">FORUM</p>
            <p className="mt-1 text-[var(--ink-primary)]">{activeTrack.forumEn}</p>
          </div>
          <div className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3">
            <p className="font-mono-legal text-[11px] text-[var(--ink-muted)]">LEGAL FOCUS</p>
            <p className="mt-1 text-[var(--ink-primary)]">{activeTrack.legalFocusEn}</p>
          </div>
          <div className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3">
            <p className="font-mono-legal text-[11px] text-[var(--ink-muted)]">PRIMARY RECORDS</p>
            <p className="mt-1 text-[var(--ink-primary)]">{activeTrack.primaryRecordsEn}</p>
          </div>
          <div className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3 md:col-span-2">
            <p className="font-mono-legal text-[11px] text-[var(--ink-muted)]">REMEDY</p>
            <p className="mt-1 text-[var(--ink-primary)]">{activeTrack.remedyEn}</p>
          </div>
          <div className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3">
            <p className="font-mono-legal text-[11px] text-[var(--ink-muted)]">APPEAL / REVISION ROUTE</p>
            <p className="mt-1 text-[var(--ink-primary)]">{activeTrack.appealRouteEn}</p>
          </div>
        </div>
      </div>

      {/* Statutory Crosswalk */}
      <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-3">
        <h3 className="font-display text-lg font-semibold text-[var(--ink-primary)]">
          Statutory Crosswalk (BNSS / BSA / BNS / IT Act · 4 Correspondence Categories)
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          {PHASE19_STATUTORY_CROSSWALK.map((row) => (
            <div key={row.id} className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5 space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <p className="font-semibold text-[var(--ink-primary)]">{row.topic}</p>
                <span className={`px-2 py-0.5 font-mono-legal text-[10px] border ${CORRESPONDENCE_LABELS[row.correspondenceCategory].tone}`}>
                  {row.correspondenceCategory}
                </span>
              </div>
              <p className="text-[var(--ink-secondary)]"><strong>New:</strong> {row.newLawProvision}</p>
              <p className="text-[var(--ink-muted)]"><strong>Old:</strong> {row.oldLawProvision}</p>
              <p className="text-[var(--ink-secondary)] leading-relaxed">{pick(row.practicalDifferenceEn, row.practicalDifferencePa)}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 5-Question Assessment & Study Brief Compiler */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-4">
          <h3 className="font-display text-lg font-semibold text-[var(--ink-primary)] flex items-center gap-2">
            <BookOpenCheck className="w-4 h-4 text-[var(--accent-burgundy)]" aria-hidden="true" />
            Phase 19 Bilingual Assessment (5 Questions)
          </h3>
          <div className="space-y-4">
            {PHASE19_ASSESSMENT_QUESTIONS.map((q, idx) => (
              <fieldset key={q.id} className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5 space-y-2 text-xs">
                <legend className="font-semibold text-[var(--ink-primary)] px-1">
                  Q{idx + 1}. {pick(q.promptEn, q.promptPa)}
                </legend>
                {q.options.map((opt) => (
                  <label key={opt.id} className="flex items-start gap-2 cursor-pointer text-[var(--ink-secondary)]">
                    <input
                      type="radio"
                      name={q.id}
                      value={opt.id}
                      checked={answers[q.id] === opt.id}
                      onChange={() => setAnswers((prev) => ({ ...prev, [q.id]: opt.id }))}
                      className="mt-0.5 accent-[var(--accent-burgundy)]"
                    />
                    <span>{opt.id.toUpperCase()}. {pick(opt.labelEn, opt.labelPa)}</span>
                  </label>
                ))}
              </fieldset>
            ))}
          </div>
          <button
            type="button"
            disabled={assessmentBusy}
            onClick={submitAssessment}
            className="px-4 py-2 text-xs font-semibold bg-[var(--accent-burgundy)] text-white hover:opacity-90 disabled:opacity-50"
          >
            {assessmentBusy ? 'Grading...' : 'Grade Assessment'}
          </button>
          {assessmentResult && (
            <div className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5 text-xs space-y-1">
              <p className="font-semibold text-[var(--ink-primary)]">
                Score: {assessmentResult.score}/{assessmentResult.total} ({assessmentResult.percentage}% · {assessmentResult.masteryBand})
              </p>
              <p className="text-[var(--ink-muted)]">filingReady: {String(assessmentResult.filingReady)} · advocate verification required</p>
            </div>
          )}
        </div>

        <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-4">
          <h3 className="font-display text-lg font-semibold text-[var(--ink-primary)] flex items-center gap-2">
            <Printer className="w-4 h-4 text-[var(--accent-burgundy)]" aria-hidden="true" />
            Study Brief Compiler &amp; Policy Lock Self-Test
          </h3>
          <div className="space-y-2 text-xs">
            <p className="text-[var(--ink-secondary)]">Select stages to include in a non-filing educational study brief:</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {PUNJAB_SPECIAL_CYBER_JOURNEY_STAGES.map((s) => (
                <label key={s.id} className="flex items-center gap-2 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 py-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedBriefStages.includes(s.id)}
                    onChange={() => toggleBriefStage(s.id)}
                    className="accent-[var(--accent-burgundy)]"
                  />
                  <span className="truncate">S{s.stageNumber}. {s.titleEn}</span>
                </label>
              ))}
            </div>
            <textarea
              value={studyNote}
              onChange={(e) => setStudyNote(e.target.value)}
              rows={2}
              placeholder="Optional educational study note (no real client names, FIR numbers, or phone numbers)..."
              className="w-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-2.5 text-xs text-[var(--ink-primary)]"
            />
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                disabled={briefBusy}
                onClick={submitBrief}
                className="px-3.5 py-2 text-xs font-semibold bg-[var(--accent-burgundy)] text-white hover:opacity-90 disabled:opacity-50"
              >
                {briefBusy ? 'Compiling...' : 'Compile Study Brief'}
              </button>
              <button
                type="button"
                disabled={selfTestBusy}
                onClick={runGovernanceSelfTest}
                className="px-3.5 py-2 text-xs font-semibold border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] hover:bg-[var(--bg-surface)]"
              >
                <ShieldAlert className="w-3.5 h-3.5 inline mr-1" aria-hidden="true" />
                {selfTestBusy ? 'Testing...' : 'Run Hard-Lock Self-Test'}
              </button>
            </div>
            {briefError && <p className="text-[var(--status-danger-fg)]">{briefError}</p>}
            {compiledBrief && (
              <div className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3 space-y-1">
                <p className="font-mono-legal text-[11px] text-[var(--accent-burgundy)]">
                  COMPILED BRIEF · FILING-READY: {String(compiledBrief.filingReady).toUpperCase()} · {compiledBrief.stagesIncluded.length} STAGES
                </p>
                <p className="text-[var(--ink-secondary)]">Synthetic Records: {compiledBrief.syntheticRecordIds.join(', ')}</p>
              </div>
            )}
            {selfTestRows && (
              <ul className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3 space-y-1 font-mono-legal text-[11px]">
                {selfTestRows.map((row) => (
                  <li key={row.label} className={row.passed ? 'text-[var(--status-success-fg)]' : 'text-[var(--status-danger-fg)]'}>
                    [{row.passed ? 'PASS' : 'FAIL'} · HTTP {row.status}] {row.label}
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
