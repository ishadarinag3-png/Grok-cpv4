'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  BookOpenCheck,
  Building2,
  Calculator,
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
  CUSTODY_BAIL_JOURNEY_STAGES,
  PHASE12_ASSESSMENT_QUESTIONS,
  PHASE12_COURT_OFFICE_DIRECTORY,
  PHASE12_POLICY_LOCKS,
  PHASE12_STATUTORY_CROSSWALK,
  type CustodyBailJourneyStage,
  type Phase12AssessmentResult,
  type Phase12CompiledBrief,
  type Phase12DefaultBailTimeline,
  type Phase12Locality,
} from '@/lib/phase12-custody-bail-court-offices';
import type { StatutoryCorrespondenceCategory } from '@/lib/legal-verification';

interface SelfTestRow {
  label: string;
  status: number;
  passed: boolean;
}

const API = '/api/phase12-custody-bail-offices';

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

const LOCALITY_LABELS: Record<Phase12Locality | 'all', { en: string; pa: string; hi: string }> = {
  all: { en: 'All localities', pa: 'ਸਾਰੇ ਸਥਾਨ', hi: 'सभी स्थान' },
  sangrur: { en: 'Sangrur District Courts', pa: 'ਸੰਗਰੂਰ ਜ਼ਿਲ੍ਹਾ ਅਦਾਲਤਾਂ', hi: 'संगरूर जिला न्यायालय' },
  sunam: { en: 'Sunam Sub-Division', pa: 'ਸੁਨਾਮ ਉਪ-ਮੰਡਲ', hi: 'सुनाम उप-मंडल' },
  phhc: { en: 'Punjab & Haryana High Court', pa: 'ਪੰਜਾਬ ਅਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ', hi: 'पंजाब एवं हरियाणा उच्च न्यायालय' },
};

export function Phase12CustodyBailOfficesPanel() {
  const { language } = useAcademy();
  const pick = (en: string, pa: string, hi: string) =>
    language === 'pa' ? pa : language === 'hi' ? hi : en;

  const [activeStageId, setActiveStageId] = useState<string>(CUSTODY_BAIL_JOURNEY_STAGES[0].id);
  // Memory-only checklist state (zero unencrypted client localStorage)
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const [localityFilter, setLocalityFilter] = useState<Phase12Locality | 'all'>('all');
  const [activeOfficeId, setActiveOfficeId] = useState<string>(PHASE12_COURT_OFFICE_DIRECTORY[0].id);

  const [firstRemandDate, setFirstRemandDate] = useState('2026-10-01');
  const [statutoryLimitDays, setStatutoryLimitDays] = useState<60 | 90>(60);
  const [asOfDate, setAsOfDate] = useState('2026-11-30');
  const [timeline, setTimeline] = useState<Phase12DefaultBailTimeline | null>(null);
  const [timelineError, setTimelineError] = useState<string | null>(null);

  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [assessmentResult, setAssessmentResult] = useState<Phase12AssessmentResult | null>(null);
  const [assessmentBusy, setAssessmentBusy] = useState(false);

  const [selectedBriefStages, setSelectedBriefStages] = useState<string[]>([
    'p12-stage-2-remand-custody',
    'p12-stage-3-default-bail',
    'p12-stage-6-court-offices-robkar',
  ]);
  const [selectedBriefOffices, setSelectedBriefOffices] = useState<string[]>([
    'p12-office-ahlmad',
    'p12-office-surety-bond-desk',
  ]);
  const [studyNote, setStudyNote] = useState('');
  const [briefBusy, setBriefBusy] = useState(false);
  const [briefError, setBriefError] = useState<string | null>(null);
  const [compiledBrief, setCompiledBrief] = useState<Phase12CompiledBrief | null>(null);

  const [selfTestRows, setSelfTestRows] = useState<SelfTestRow[] | null>(null);
  const [selfTestBusy, setSelfTestBusy] = useState(false);

  const activeStage: CustodyBailJourneyStage = useMemo(
    () => CUSTODY_BAIL_JOURNEY_STAGES.find((s) => s.id === activeStageId) ?? CUSTODY_BAIL_JOURNEY_STAGES[0],
    [activeStageId]
  );

  const visibleOffices = useMemo(
    () =>
      localityFilter === 'all'
        ? PHASE12_COURT_OFFICE_DIRECTORY
        : PHASE12_COURT_OFFICE_DIRECTORY.filter((o) => o.localities.includes(localityFilter)),
    [localityFilter]
  );
  const activeOffice =
    visibleOffices.find((o) => o.id === activeOfficeId) ?? visibleOffices[0] ?? PHASE12_COURT_OFFICE_DIRECTORY[0];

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

  const handleComputeTimeline = async () => {
    setTimelineError(null);
    try {
      const { res, data } = await postJson({
        action: 'compute_default_bail_timeline',
        firstRemandDate,
        statutoryLimitDays,
        asOfDate,
      });
      if (!res.ok || !data.ok) {
        setTimelineError(String(data.error || 'Unable to compute timeline.'));
        setTimeline(null);
        return;
      }
      setTimeline(data.timeline as Phase12DefaultBailTimeline);
    } catch {
      setTimelineError('Network error while computing timeline.');
    }
  };

  const handleGradeAssessment = async () => {
    setAssessmentBusy(true);
    try {
      const { data } = await postJson({ action: 'evaluate_assessment', answers });
      if (data.ok && data.result) setAssessmentResult(data.result as Phase12AssessmentResult);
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
        officeIds: selectedBriefOffices,
        studyNote,
        language,
      });
      if (!res.ok || !data.ok) {
        setBriefError(String(data.error || 'Unable to compile study brief.'));
        setCompiledBrief(null);
        return;
      }
      setCompiledBrief(data.brief as Phase12CompiledBrief);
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
          payload: { action: 'validate_stage_verification', stageId: 'p12-stage-3-default-bail', treatmentStatus: 'good_law' },
        },
        {
          label: 'Reject filingReady=true study brief',
          payload: { action: 'compile_study_brief', stageIds: ['p12-stage-1-arrest-production'], filingReady: true },
        },
        {
          label: 'Reject official-URL-only approval',
          payload: {
            action: 'validate_stage_verification',
            stageId: 'p12-stage-3-default-bail',
            officialUrlOnlyApproval: true,
            officialSourceUrl: 'https://www.indiacode.nic.in/handle/123456789/20099',
          },
        },
        {
          label: 'Reject confidential / PII study note',
          payload: {
            action: 'compile_study_brief',
            stageIds: ['p12-stage-1-arrest-production'],
            studyNote: 'Confidential client note phone 9876543210',
          },
        },
        {
          label: 'Reject unencrypted client-note storage',
          payload: { action: 'validate_stage_verification', stageId: 'p12-stage-3-default-bail', persistClientNoteUnencrypted: true },
        },
        {
          label: 'Reject external paid AI activation',
          payload: { action: 'validate_stage_verification', stageId: 'p12-stage-3-default-bail', enableExternalPaidAi: true },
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
      id="phase12-custody-bail-offices"
      aria-labelledby="phase12-heading"
      className="mt-10 pt-8 border-t-2 border-[var(--border-ornamental)] space-y-6"
    >
      {/* Header & Mandatory Policy Banner */}
      <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-burgundy)]">
              Phase 12 Subject Module · Custody, Bail &amp; Court Offices (Sunam · Sangrur · P&amp;H HC)
            </p>
            <h2 id="phase12-heading" className="font-display text-2xl sm:text-3xl font-semibold text-[var(--ink-primary)]">
              {pick(
                'Custody, Bail & Court Offices — Bilingual File Journey',
                'ਹਿਰਾਸਤ, ਜ਼ਮਾਨਤ ਅਤੇ ਅਦਾਲਤੀ ਦਫ਼ਤਰ — ਦੋਭਾਸ਼ੀ ਫ਼ਾਈਲ ਯਾਤਰਾ',
                'हिरासत, जमानत एवं न्यायालय कार्यालय — द्विभाषी फाइल यात्रा'
              )}
            </h2>
            {language === 'bilingual' && (
              <p lang="pa" className="font-gurmukhi text-base text-[var(--link-color)]">
                ਹਿਰਾਸਤ, ਜ਼ਮਾਨਤ ਅਤੇ ਅਦਾਲਤੀ ਦਫ਼ਤਰ — ਪੰਜਾਬ ਫ਼ੌਜਦਾਰੀ ਅਦਾਲਤੀ ਅਭਿਆਸ
              </p>
            )}
            <p className="text-sm text-[var(--ink-secondary)] max-w-3xl leading-relaxed">
              Trace a synthetic Punjab custody file (SDJM Sunam → Sessions Judge Sangrur → Punjab &amp;
              Haryana High Court) across 6 stages: arrest safeguards and 24-hour production, police vs
              judicial custody remand, 60/90-day default bail u/s 187 BNSS, regular bail, anticipatory
              and Sessions/High Court bail, and surety bonds with the Ahlmad, Nazir, Malkhana, Copying
              Agency and Surety &amp; Bail Bond desk.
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
            {PHASE12_POLICY_LOCKS.advocateVerificationBanner}
          </span>
          <div className="flex items-center gap-3 shrink-0">
            <a href="#phase11-complaint-to-police-report" className="text-[var(--link-color)] hover:underline font-medium">
              Phase 11 Journey
            </a>
            <Link href="/court-workflows" className="text-[var(--link-color)] hover:underline font-medium">
              Phase 62 Workflows
            </Link>
          </div>
        </div>
      </div>

      {/* 6-Stage Timeline Selector */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5" role="tablist" aria-label="Custody, Bail and Court Offices 6 Stages">
        {CUSTODY_BAIL_JOURNEY_STAGES.map((stage) => {
          const isSelected = stage.id === activeStage.id;
          return (
            <button
              key={stage.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              data-testid={`phase12-stage-tab-${stage.stageNumber}`}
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
              <p className="text-sm font-semibold mt-1 leading-snug">{pick(stage.titleEn, stage.titlePa, stage.titleHi)}</p>
            </button>
          );
        })}
      </div>

      {/* Active Stage Workspace */}
      <article className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6 space-y-5" data-testid="phase12-active-stage">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 border-b border-[var(--border-hairline)] pb-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono-legal">
              <span className="px-2 py-0.5 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
                Stage 0{activeStage.stageNumber} / 06
              </span>
              <span className="px-2 py-0.5 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)]">
                {activeStage.bnssProvision} ↔ {activeStage.crpcProvision}
              </span>
              <span className={`px-2 py-0.5 border text-[11px] font-semibold ${corrBadge.tone}`} data-testid="phase12-stage-category">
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
          <ReadAloudButton segments={narrationSegments} label="Listen to Stage (Local)" testId="phase12-read-aloud" />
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
                Practical Custody, Bail &amp; Court-Office Records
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

      {/* Default Bail Timeline Calculator */}
      <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-display text-lg font-semibold text-[var(--ink-primary)] flex items-center gap-2">
            <Calculator className="w-4 h-4 text-[var(--accent-burgundy)]" aria-hidden="true" />
            {pick(
              'Default Bail Timeline Calculator (BNSS s. 187(3) / CrPC s. 167(2))',
              'ਡਿਫਾਲਟ ਜ਼ਮਾਨਤ ਸਮਾਂ-ਰੇਖਾ ਕੈਲਕੁਲੇਟਰ (BNSS ਧਾਰਾ 187(3) / CrPC ਧਾਰਾ 167(2))',
              'डिफॉल्ट जमानत समय-रेखा कैलकुलेटर (BNSS धारा 187(3) / CrPC धारा 167(2))'
            )}
          </h3>
          <span className="text-xs font-mono-legal text-[var(--ink-muted)]">Day 1 = first remand date · study aid</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label htmlFor="phase12-first-remand" className="block text-xs font-medium text-[var(--ink-primary)] mb-1">
              First remand date
            </label>
            <input
              id="phase12-first-remand"
              type="date"
              value={firstRemandDate}
              onChange={(e) => setFirstRemandDate(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
            />
          </div>
          <div>
            <label htmlFor="phase12-limit" className="block text-xs font-medium text-[var(--ink-primary)] mb-1">
              Statutory limit
            </label>
            <select
              id="phase12-limit"
              value={statutoryLimitDays}
              onChange={(e) => setStatutoryLimitDays(Number(e.target.value) === 90 ? 90 : 60)}
              className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
            >
              <option value={60}>60 days (other offences)</option>
              <option value={90}>90 days (death / life / ≥ 10 years)</option>
            </select>
          </div>
          <div>
            <label htmlFor="phase12-as-of" className="block text-xs font-medium text-[var(--ink-primary)] mb-1">
              As-of date
            </label>
            <input
              id="phase12-as-of"
              type="date"
              value={asOfDate}
              onChange={(e) => setAsOfDate(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
            />
          </div>
        </div>
        <button
          type="button"
          onClick={handleComputeTimeline}
          className="px-4 py-2 text-xs font-semibold bg-[var(--accent-burgundy)] text-white hover:opacity-95 min-h-[40px]"
        >
          Compute Default Bail Timeline
        </button>
        {timelineError && (
          <p role="alert" className="text-xs text-[var(--status-danger-fg)]">{timelineError}</p>
        )}
        {timeline && (
          <dl data-testid="phase12-timeline-result" className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
            {[
              ['Last day of statutory period', timeline.statutoryPeriodLastDay],
              ['Default bail available from', timeline.defaultBailAvailableFrom],
              ['Custody day count (as of)', String(timeline.custodyDayCountAsOf)],
              ['Period expired?', timeline.statutoryPeriodExpired ? 'Yes — check challan filing' : `No — ${timeline.daysRemaining} day(s) remaining`],
              ['Police custody window', `First ${timeline.policeCustodyWindowDays} days`],
              ['Police custody aggregate cap', `${timeline.policeCustodyAggregateCapDays} days`],
            ].map(([k, v]) => (
              <div key={k} className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3">
                <dt className="text-[var(--ink-muted)]">{k}</dt>
                <dd className="font-mono-legal font-semibold text-[var(--ink-primary)] mt-1">{v}</dd>
              </div>
            ))}
            <div className="col-span-2 md:col-span-4 border-l-4 border-[var(--accent-burgundy)] bg-[var(--bg-canvas)] p-3 text-[var(--ink-secondary)]">
              <strong className="text-[var(--ink-primary)]">FILING-READY: FALSE.</strong> {timeline.studyNoteEn}
            </div>
          </dl>
        )}
      </div>

      {/* Court Office Directory */}
      <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-display text-lg font-semibold text-[var(--ink-primary)] flex items-center gap-2">
            <Building2 className="w-4 h-4 text-[var(--accent-burgundy)]" aria-hidden="true" />
            {pick(
              'Punjab Court-Office Directory — Custody & Bail Touchpoints',
              'ਪੰਜਾਬ ਅਦਾਲਤੀ ਦਫ਼ਤਰ ਡਾਇਰੈਕਟਰੀ — ਹਿਰਾਸਤ ਅਤੇ ਜ਼ਮਾਨਤ',
              'पंजाब न्यायालय कार्यालय निर्देशिका — हिरासत एवं जमानत'
            )}
          </h3>
          <span className="text-xs font-mono-legal text-[var(--ink-muted)]">Counter details: pending local verification</span>
        </div>
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter court offices by locality">
          {(['all', 'sangrur', 'sunam', 'phhc'] as const).map((loc) => (
            <button
              key={loc}
              type="button"
              aria-pressed={localityFilter === loc}
              data-testid={`phase12-locality-${loc}`}
              onClick={() => setLocalityFilter(loc)}
              className={`px-3 py-1.5 text-xs font-semibold border min-h-[36px] ${
                localityFilter === loc
                  ? 'border-[var(--accent-burgundy)] bg-[var(--accent-burgundy)] text-white'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]'
              }`}
            >
              {pick(LOCALITY_LABELS[loc].en, LOCALITY_LABELS[loc].pa, LOCALITY_LABELS[loc].hi)}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <ul className="space-y-1.5" data-testid="phase12-office-list">
            {visibleOffices.map((office) => (
              <li key={office.id}>
                <button
                  type="button"
                  aria-pressed={office.id === activeOffice.id}
                  onClick={() => setActiveOfficeId(office.id)}
                  className={`w-full text-left px-3 py-2.5 border text-sm min-h-[44px] ${
                    office.id === activeOffice.id
                      ? 'border-[var(--accent-burgundy)] bg-[var(--accent-burgundy)]/10 text-[var(--ink-primary)]'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)]'
                  }`}
                >
                  <span className="font-semibold">{pick(office.nameEn, office.namePa, office.nameHi)}</span>
                  <span className="block text-[11px] font-mono-legal text-[var(--ink-muted)] mt-0.5">
                    {office.localities.map((l) => LOCALITY_LABELS[l].en).join(' · ')}
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <div className="lg:col-span-2 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 space-y-3" data-testid="phase12-office-detail">
            <h4 className="font-display text-base font-semibold text-[var(--ink-primary)]">
              {pick(activeOffice.nameEn, activeOffice.namePa, activeOffice.nameHi)}
            </h4>
            {language === 'bilingual' && (
              <p lang="pa" className="font-gurmukhi text-sm text-[var(--link-color)]">{activeOffice.namePa}</p>
            )}
            <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
              {pick(activeOffice.roleEn, activeOffice.rolePa, activeOffice.roleHi)}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <p className="font-semibold text-[var(--accent-burgundy)] uppercase tracking-wider text-[11px]">Bail workflow touchpoints</p>
                <ul className="list-disc pl-4 mt-1 space-y-1 text-[var(--ink-secondary)]">
                  {activeOffice.bailWorkflowTouchpointsEn.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="font-semibold text-[var(--accent-burgundy)] uppercase tracking-wider text-[11px]">Documents handled</p>
                <ul className="list-disc pl-4 mt-1 space-y-1 text-[var(--ink-secondary)]">
                  {activeOffice.documentsHandledEn.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            </div>
            <p className="text-xs text-[var(--ink-secondary)]">
              <strong className="text-[var(--ink-primary)]">Advocate tip:</strong> {activeOffice.advocateTipEn}
            </p>
            <p className="text-[11px] text-[var(--ink-muted)] border-t border-[var(--border-hairline)] pt-2">{activeOffice.localityNote}</p>
          </div>
        </div>
      </div>

      {/* 4-Way Statutory Correspondence Crosswalk */}
      <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-display text-lg font-semibold text-[var(--ink-primary)]">
            Phase 12 Statutory Correspondence Crosswalk (All 4 Mandatory Categories)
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
                <th className="py-2 pr-3 font-semibold">BNSS 2023</th>
                <th className="py-2 pr-3 font-semibold">CrPC 1973</th>
                <th className="py-2 pr-3 font-semibold">Category</th>
                <th className="py-2 font-semibold">Practical Distinction</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-hairline)]">
              {PHASE12_STATUTORY_CROSSWALK.map((row) => {
                const badge = CORRESPONDENCE_LABELS[row.correspondenceCategory];
                return (
                  <tr key={row.id}>
                    <td className="py-2.5 pr-3 font-medium text-[var(--ink-primary)]">{row.topic}</td>
                    <td className="py-2.5 pr-3 font-mono-legal text-[var(--ink-secondary)]">{row.bnssOrBnsProvision}</td>
                    <td className="py-2.5 pr-3 font-mono-legal text-[var(--ink-secondary)]">{row.crpcOrIpcProvision}</td>
                    <td className="py-2.5 pr-3">
                      <span className={`inline-block px-2 py-0.5 border text-[11px] font-mono-legal ${badge.tone}`}>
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
              Phase 12 Custody &amp; Bail Assessment (5 Questions)
            </h3>
            <span className="text-xs font-mono-legal text-[var(--ink-muted)]">Deterministic</span>
          </div>
          <div className="space-y-4">
            {PHASE12_ASSESSMENT_QUESTIONS.map((q, idx) => {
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
                          name={`phase12-${q.id}`}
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
                      className={`text-xs pt-1.5 border-t border-[var(--border-hairline)] ${
                        fb.isCorrect ? 'text-[var(--status-success-fg)]' : 'text-[var(--status-danger-fg)]'
                      }`}
                    >
                      {fb.isCorrect ? 'Correct' : `Review (${fb.statutoryRef})`}:{' '}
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
              {assessmentBusy ? 'Grading...' : 'Grade Phase 12 Assessment'}
            </button>
            {assessmentResult && (
              <span data-testid="phase12-assessment-score" className="inline-flex items-center gap-1.5 text-xs font-mono-legal text-[var(--ink-primary)]">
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
              Select stages and court offices to bundle into a printable educational checklist. Confidential
              client notes or phone/Aadhaar/email PII are blocked by HTTP 422 privacy validation. Nothing is
              stored in browser storage.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {CUSTODY_BAIL_JOURNEY_STAGES.map((s) => (
                <label key={s.id} className="flex items-center gap-2 text-xs text-[var(--ink-primary)] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedBriefStages.includes(s.id)}
                    onChange={() =>
                      setSelectedBriefStages((prev) => (prev.includes(s.id) ? prev.filter((id) => id !== s.id) : [...prev, s.id]))
                    }
                    className="accent-[var(--accent-burgundy)]"
                  />
                  <span>Stage 0{s.stageNumber}: {s.bnssProvision}</span>
                </label>
              ))}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 border-t border-[var(--border-hairline)] pt-2">
              {PHASE12_COURT_OFFICE_DIRECTORY.map((o) => (
                <label key={o.id} className="flex items-center gap-2 text-xs text-[var(--ink-primary)] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedBriefOffices.includes(o.id)}
                    onChange={() =>
                      setSelectedBriefOffices((prev) => (prev.includes(o.id) ? prev.filter((id) => id !== o.id) : [...prev, o.id]))
                    }
                    className="accent-[var(--accent-burgundy)]"
                  />
                  <span>Office: {o.nameEn}</span>
                </label>
              ))}
            </div>
            <div>
              <label htmlFor="phase12-study-note" className="block text-xs font-medium text-[var(--ink-primary)] mb-1">
                Non-sensitive study note (zero real client details or PII)
              </label>
              <textarea
                id="phase12-study-note"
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
              <div data-testid="phase12-compiled-brief" className="border-2 border-dashed border-[var(--accent-burgundy)] bg-[var(--bg-canvas)] p-4 space-y-2 text-xs">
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
                <p className="font-mono-legal text-[var(--ink-muted)]">
                  Generated {compiledBrief.generatedAt} · Language: {compiledBrief.language} · filingReady: {String(compiledBrief.filingReady)}
                </p>
                <ul className="space-y-1.5">
                  {compiledBrief.stagesIncluded.map((s) => (
                    <li key={s.id}>
                      <strong className="text-[var(--ink-primary)]">
                        Stage 0{s.stageNumber}: {s.titleEn} ({s.bnssProvision} ↔ {s.crpcProvision} · {s.correspondenceCategory})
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
                {compiledBrief.officesIncluded.length > 0 && (
                  <ul className="space-y-1 border-t border-[var(--border-hairline)] pt-2">
                    {compiledBrief.officesIncluded.map((o) => (
                      <li key={o.id}>
                        <strong className="text-[var(--ink-primary)]">{o.nameEn}</strong> — {o.roleEn}
                        <span className="block text-[var(--ink-muted)]">{o.localityNote}</span>
                      </li>
                    ))}
                  </ul>
                )}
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
              <ul data-testid="phase12-selftest-results" className="space-y-1.5 text-xs">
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
