'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  BookOpenCheck,
  CheckCircle2,
  ExternalLink,
  FileText,
  Fingerprint,
  Link2,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { useAcademy } from '@/components/AcademyProvider';
import { ReadAloudButton } from '@/components/accessibility/ReadAloudButton';
import type { NarrationSegment } from '@/lib/bilingual-audio-parity';
import {
  EXHIBITS_EVIDENCE_JOURNEY_STAGES,
  PHASE14_ASSESSMENT_QUESTIONS,
  PHASE14_EXHIBIT_REGISTER,
  PHASE14_POLICY_LOCKS,
  PHASE14_STATUTORY_CROSSWALK,
  PHASE14_SYNTHETIC_RECORD_ID,
  type ExhibitsEvidenceJourneyStage,
  type Phase14AssessmentResult,
  type Phase14ChainAnalysis,
  type Phase14CompiledBrief,
  type Phase14HashCheckResult,
} from '@/lib/phase14-exhibits-electronic-evidence';
import type { StatutoryCorrespondenceCategory } from '@/lib/legal-verification';

interface SelfTestRow {
  label: string;
  status: number;
  passed: boolean;
}

const API = '/api/phase14-exhibits-electronic-evidence';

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
 * Phase 14 — Exhibits & Electronic Evidence panel. Takes no props.
 * All interactive state is memory-only (React state); nothing is written to localStorage.
 */
export function Phase14ExhibitsElectronicEvidencePanel() {
  const { language } = useAcademy();
  const pick = (en: string, pa: string, hi: string) =>
    language === 'pa' ? pa : language === 'hi' ? hi : en;

  const [activeStageId, setActiveStageId] = useState<string>(EXHIBITS_EVIDENCE_JOURNEY_STAGES[0].id);
  // Memory-only checklist state (zero unencrypted client localStorage)
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});

  const [algorithm, setAlgorithm] = useState<'SHA-256' | 'SHA-1' | 'SHA-512'>('SHA-256');
  const [recordedHash, setRecordedHash] = useState('');
  const [currentHash, setCurrentHash] = useState('');
  const [hashResult, setHashResult] = useState<Phase14HashCheckResult | null>(null);
  const [hashError, setHashError] = useState<string | null>(null);

  const [selectedExhibitId, setSelectedExhibitId] = useState<string>(PHASE14_EXHIBIT_REGISTER[0].id);
  const [chain, setChain] = useState<Phase14ChainAnalysis | null>(null);
  const [chainError, setChainError] = useState<string | null>(null);

  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [assessmentResult, setAssessmentResult] = useState<Phase14AssessmentResult | null>(null);
  const [assessmentBusy, setAssessmentBusy] = useState(false);

  const [selectedBriefStages, setSelectedBriefStages] = useState<string[]>([
    'p14-stage-4-hash-integrity',
    'p14-stage-5-electronic-record-certificate',
    'p14-stage-6-chain-of-custody-gaps',
  ]);
  const [selectedBriefExhibits, setSelectedBriefExhibits] = useState<string[]>(['SYNTH-P14-EX-02']);
  const [studyNote, setStudyNote] = useState('');
  const [briefBusy, setBriefBusy] = useState(false);
  const [briefError, setBriefError] = useState<string | null>(null);
  const [compiledBrief, setCompiledBrief] = useState<Phase14CompiledBrief | null>(null);

  const [selfTestRows, setSelfTestRows] = useState<SelfTestRow[] | null>(null);
  const [selfTestBusy, setSelfTestBusy] = useState(false);

  const activeStage: ExhibitsEvidenceJourneyStage = useMemo(
    () => EXHIBITS_EVIDENCE_JOURNEY_STAGES.find((s) => s.id === activeStageId) ?? EXHIBITS_EVIDENCE_JOURNEY_STAGES[0],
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

  const handleCheckHash = async () => {
    setHashError(null);
    try {
      const { res, data } = await postJson({ action: 'check_hash_integrity', algorithm, recordedHash, currentHash });
      if (!res.ok || !data.ok) {
        setHashError(String(data.error || 'Unable to check hash values.'));
        setHashResult(null);
        return;
      }
      setHashResult(data.result as Phase14HashCheckResult);
    } catch {
      setHashError('Network error while checking hash values.');
    }
  };

  const handleAnalyzeChain = async () => {
    setChainError(null);
    try {
      const { res, data } = await postJson({ action: 'analyze_chain_of_custody', exhibitId: selectedExhibitId });
      if (!res.ok || !data.ok) {
        setChainError(String(data.error || 'Unable to analyse chain of custody.'));
        setChain(null);
        return;
      }
      setChain(data.analysis as Phase14ChainAnalysis);
    } catch {
      setChainError('Network error while analysing chain of custody.');
    }
  };

  const handleGradeAssessment = async () => {
    setAssessmentBusy(true);
    try {
      const { data } = await postJson({ action: 'evaluate_assessment', answers });
      if (data.ok && data.result) setAssessmentResult(data.result as Phase14AssessmentResult);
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
        exhibitIds: selectedBriefExhibits,
        studyNote,
        language,
      });
      if (!res.ok || !data.ok) {
        setBriefError(String(data.error || 'Unable to compile study brief.'));
        setCompiledBrief(null);
        return;
      }
      setCompiledBrief(data.brief as Phase14CompiledBrief);
    } catch {
      setBriefError('Network error while compiling study brief.');
    } finally {
      setBriefBusy(false);
    }
  };

  const handleRunSelfTest = async () => {
    setSelfTestBusy(true);
    try {
      const sid = 'p14-stage-5-electronic-record-certificate';
      const tests: Array<{ label: string; payload: Record<string, unknown> }> = [
        { label: 'Reject "good_law" classification', payload: { action: 'validate_stage_verification', stageId: sid, treatmentStatus: 'good_law' } },
        { label: 'Reject filingReady=true study brief', payload: { action: 'compile_study_brief', stageIds: ['p14-stage-1-seizure-sealing'], filingReady: true } },
        {
          label: 'Reject official-URL-only approval',
          payload: { action: 'validate_stage_verification', stageId: sid, officialUrlOnlyApproval: true, officialSourceUrl: 'https://www.indiacode.nic.in/' },
        },
        {
          label: 'Reject confidential / PII study note',
          payload: { action: 'compile_study_brief', stageIds: ['p14-stage-1-seizure-sealing'], studyNote: 'Confidential client note phone 9876543210' },
        },
        { label: 'Reject unencrypted client-note storage', payload: { action: 'validate_stage_verification', stageId: sid, persistClientNoteUnencrypted: true } },
        { label: 'Reject external paid AI activation', payload: { action: 'validate_stage_verification', stageId: sid, enableExternalPaidAi: true } },
        { label: 'Reject live payments activation', payload: { action: 'evaluate_assessment', answers: {}, enableLivePayments: true } },
      ];
      const results: SelfTestRow[] = [];
      for (const t of tests) {
        try {
          const res = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(t.payload) });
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
  const inputCls = 'w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]';

  return (
    <section
      id="phase14-exhibits-electronic-evidence"
      aria-labelledby="phase14-heading"
      className="mt-10 pt-8 border-t-2 border-[var(--border-ornamental)] space-y-6"
    >
      <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-burgundy)]">
              Phase 14 Subject Module · Exhibits &amp; Electronic Evidence (Sunam · Sangrur)
            </p>
            <h2 id="phase14-heading" className="font-display text-2xl sm:text-3xl font-semibold text-[var(--ink-primary)]">
              {pick(
                'Exhibits & Electronic Evidence — Bilingual File Journey',
                'ਪ੍ਰਦਰਸ਼ਨੀਆਂ ਅਤੇ ਇਲੈਕਟ੍ਰਾਨਿਕ ਸਬੂਤ — ਦੋਭਾਸ਼ੀ ਫ਼ਾਈਲ ਯਾਤਰਾ',
                'प्रदर्श एवं इलेक्ट्रॉनिक साक्ष्य — द्विभाषी फाइल यात्रा'
              )}
            </h2>
            {language === 'bilingual' && (
              <p lang="pa" className="font-gurmukhi text-base text-[var(--link-color)]">
                ਪ੍ਰਦਰਸ਼ਨੀਆਂ ਅਤੇ ਇਲੈਕਟ੍ਰਾਨਿਕ ਸਬੂਤ — ਪੰਜਾਬ ਫ਼ੌਜਦਾਰੀ ਅਦਾਲਤੀ ਅਭਿਆਸ
              </p>
            )}
            <p className="text-sm text-[var(--ink-secondary)] max-w-3xl leading-relaxed">
              Follow a synthetic Punjab exhibit file (PS Sunam City → SDJM Sunam → Sessions Judge Sangrur) across 7
              stages: seizure and sealing, exhibit marking and the malkhana register, electronic records (devices,
              CDRs, messages, CCTV), hash values and integrity, the electronic-record certificate, chain-of-custody
              gaps, and proving exhibits at trial. Complements the Phase 06 Evidence Workbench.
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
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono-legal border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)]">
              {PHASE14_SYNTHETIC_RECORD_ID} · FICTIONAL
            </span>
          </div>
        </div>

        <div
          role="note"
          className="border-l-4 border-[var(--accent-burgundy)] bg-[var(--bg-canvas)] p-3.5 text-xs text-[var(--ink-secondary)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
        >
          <span>
            <strong className="text-[var(--ink-primary)]">Synthetic Training Record Only:</strong>{' '}
            {PHASE14_POLICY_LOCKS.advocateVerificationBanner}
          </span>
          <div className="flex items-center gap-3 shrink-0">
            <a href="#phase12-custody-bail-offices" className="text-[var(--link-color)] hover:underline font-medium">
              Phase 12 Journey
            </a>
            <Link href="/evidence-workbench" className="text-[var(--link-color)] hover:underline font-medium">
              Phase 06 Evidence Workbench
            </Link>
          </div>
        </div>
      </div>

      {/* 7-Stage Timeline Selector */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5" role="tablist" aria-label="Exhibits and Electronic Evidence 7 Stages">
        {EXHIBITS_EVIDENCE_JOURNEY_STAGES.map((stage) => {
          const isSelected = stage.id === activeStage.id;
          return (
            <button
              key={stage.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              data-testid={'phase14-stage-tab-' + stage.stageNumber}
              onClick={() => setActiveStageId(stage.id)}
              className={'text-left p-3.5 border transition-colors min-h-[68px] ' + (
                isSelected
                  ? 'border-[var(--accent-burgundy)] bg-[var(--accent-burgundy)] text-white'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--accent-burgundy)]/60'
              )}
            >
              <div className="flex items-center justify-between gap-2 text-[11px] font-mono-legal opacity-90">
                <span>Stage 0{stage.stageNumber}</span>
                {stage.legalReviewRequired && <span>Legal review</span>}
              </div>
              <p className="text-sm font-semibold mt-1 leading-snug">{pick(stage.titleEn, stage.titlePa, stage.titleHi)}</p>
            </button>
          );
        })}
      </div>

      {/* Active Stage Workspace */}
      <article className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6 space-y-5" data-testid="phase14-active-stage">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 border-b border-[var(--border-hairline)] pb-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono-legal">
              <span className="px-2 py-0.5 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
                Stage 0{activeStage.stageNumber} / 07
              </span>
              <span className="px-2 py-0.5 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)]">
                {activeStage.currentProvision} ↔ {activeStage.formerProvision}
              </span>
              <span className={'px-2 py-0.5 border text-[11px] font-semibold ' + corrBadge.tone} data-testid="phase14-stage-category">
                {corrBadge.badge}
              </span>
              {activeStage.legalReviewRequired && (
                <span className="px-2 py-0.5 border border-[var(--status-warning-fg)]/40 bg-[var(--status-warning-bg)] text-[var(--status-warning-fg)] text-[11px]">
                  MARKED FOR LEGAL REVIEW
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
          <ReadAloudButton segments={narrationSegments} label="Listen to Stage (Local)" testId="phase14-read-aloud" />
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
                Practical Exhibit &amp; Electronic-Evidence Records
              </h4>
              <p className="text-sm text-[var(--ink-primary)] leading-relaxed">
                {pick(activeStage.practicalRecordEn, activeStage.practicalRecordPa, activeStage.practicalRecordHi)}
              </p>
              <p className="text-xs text-[var(--ink-muted)] pt-1">Statutory correspondence note: {activeStage.correspondenceNoteEn}</p>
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
                  <ExternalLink className="w-3.5 h-3.5 text-[var(--accent-burgundy)]" aria-hidden="true" />
                  Official Source Locator ({activeStage.officialSourceLocator.officialDomain})
                </span>
                <span className="font-mono-legal text-[11px] text-[var(--ink-muted)]">Treatment: {activeStage.precedentTreatmentStatus}</span>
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

      {/* Hash Integrity Checker + Chain of Custody */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-4">
          <h3 className="font-display text-lg font-semibold text-[var(--ink-primary)] flex items-center gap-2">
            <Fingerprint className="w-4 h-4 text-[var(--accent-burgundy)]" aria-hidden="true" />
            {pick('Hash Integrity Checker (study aid)', 'ਹੈਸ਼ ਅਖੰਡਤਾ ਜਾਂਚਕ (ਅਧਿਐਨ ਸਹਾਇਕ)', 'हैश अखंडता जांचक (अध्ययन सहायक)')}
          </h3>
          <p className="text-xs text-[var(--ink-secondary)]">
            Paste hash values from a synthetic study exercise only. Comparison is a plain string match; no file is uploaded and no external service is called.
          </p>
          <div className="grid grid-cols-1 gap-3">
            <div>
              <label htmlFor="phase14-algorithm" className="block text-xs font-medium text-[var(--ink-primary)] mb-1">Algorithm</label>
              <select id="phase14-algorithm" value={algorithm} onChange={(e) => setAlgorithm(e.target.value as 'SHA-256' | 'SHA-1' | 'SHA-512')} className={inputCls}>
                <option value="SHA-256">SHA-256 (64 hex)</option>
                <option value="SHA-1">SHA-1 (40 hex)</option>
                <option value="SHA-512">SHA-512 (128 hex)</option>
              </select>
            </div>
            <div>
              <label htmlFor="phase14-recorded-hash" className="block text-xs font-medium text-[var(--ink-primary)] mb-1">Hash recorded at seizure / copying</label>
              <input id="phase14-recorded-hash" value={recordedHash} onChange={(e) => setRecordedHash(e.target.value)} className={inputCls + ' font-mono-legal'} spellCheck={false} />
            </div>
            <div>
              <label htmlFor="phase14-current-hash" className="block text-xs font-medium text-[var(--ink-primary)] mb-1">Hash computed later (laboratory / trial)</label>
              <input id="phase14-current-hash" value={currentHash} onChange={(e) => setCurrentHash(e.target.value)} className={inputCls + ' font-mono-legal'} spellCheck={false} />
            </div>
          </div>
          <button type="button" onClick={handleCheckHash} className="px-4 py-2 text-xs font-semibold bg-[var(--accent-burgundy)] text-white hover:opacity-95 min-h-[40px]">
            Compare Hash Values
          </button>
          {hashError && <p role="alert" className="text-xs text-[var(--status-danger-fg)]">{hashError}</p>}
          {hashResult && (
            <div data-testid="phase14-hash-result" className="border-l-4 border-[var(--accent-burgundy)] bg-[var(--bg-canvas)] p-3 text-xs text-[var(--ink-secondary)]">
              <strong className={hashResult.status === 'match' ? 'text-[var(--status-success-fg)]' : 'text-[var(--status-danger-fg)]'}>
                {hashResult.status.toUpperCase()}
              </strong>{' '}
              ({hashResult.algorithm}) — {hashResult.studyNoteEn} <strong className="text-[var(--ink-primary)]">FILING-READY: FALSE.</strong>
            </div>
          )}
        </div>

        <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-4">
          <h3 className="font-display text-lg font-semibold text-[var(--ink-primary)] flex items-center gap-2">
            <Link2 className="w-4 h-4 text-[var(--accent-burgundy)]" aria-hidden="true" />
            {pick('Synthetic Exhibit Register & Chain-of-Custody Gaps', 'ਕਾਲਪਨਿਕ ਪ੍ਰਦਰਸ਼ਨੀ ਰਜਿਸਟਰ ਅਤੇ ਹਿਰਾਸਤ ਲੜੀ ਦੀਆਂ ਕਮੀਆਂ', 'काल्पनिक प्रदर्श रजिस्टर एवं अभिरक्षा श्रृंखला की कमियां')}
          </h3>
          <div>
            <label htmlFor="phase14-exhibit" className="block text-xs font-medium text-[var(--ink-primary)] mb-1">Synthetic exhibit</label>
            <select id="phase14-exhibit" value={selectedExhibitId} onChange={(e) => setSelectedExhibitId(e.target.value)} className={inputCls}>
              {PHASE14_EXHIBIT_REGISTER.map((e) => (
                <option key={e.id} value={e.id}>
                  {e.exhibitMark} · {e.id} · {e.kind} — {pick(e.descriptionEn, e.descriptionPa, e.descriptionHi)}
                </option>
              ))}
            </select>
          </div>
          <button type="button" onClick={handleAnalyzeChain} className="px-4 py-2 text-xs font-semibold bg-[var(--accent-burgundy)] text-white hover:opacity-95 min-h-[40px]">
            Analyse Chain of Custody
          </button>
          {chainError && <p role="alert" className="text-xs text-[var(--status-danger-fg)]">{chainError}</p>}
          {chain && (
            <div data-testid="phase14-chain-result" className="space-y-2 text-xs">
              <p className="font-mono-legal text-[var(--ink-primary)]">
                {chain.exhibitMark} · {chain.integrityStatus === 'gaps_found' ? chain.gaps.length + ' gap(s) found' : 'No gaps detected'}
              </p>
              <ol className="space-y-1">
                {chain.events.map((ev, i) => (
                  <li key={i} className="px-2.5 py-1.5 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)]">
                    <span className="font-mono-legal">{ev.date}</span> — {ev.eventEn} · {ev.custodianEn ?? 'custodian not recorded'}
                    {ev.sealImpression ? ' · seal ' + ev.sealImpression : ''}
                  </li>
                ))}
              </ol>
              {chain.gaps.length > 0 && (
                <ul className="space-y-1">
                  {chain.gaps.map((g, i) => (
                    <li key={i} className="px-2.5 py-1.5 border border-[var(--status-warning-fg)]/40 bg-[var(--status-warning-bg)] text-[var(--status-warning-fg)]">
                      <strong>{g.code}</strong> ({g.date}): {pick(g.descriptionEn, g.descriptionPa, g.descriptionHi)}
                    </li>
                  ))}
                </ul>
              )}
              <p className="text-[var(--ink-muted)]">Synthetic study analysis only. FILING-READY: FALSE.</p>
            </div>
          )}
        </div>
      </div>

      {/* 4-Way Statutory Correspondence Crosswalk */}
      <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-display text-lg font-semibold text-[var(--ink-primary)]">
            Phase 14 Statutory Correspondence Crosswalk (All 4 Mandatory Categories)
          </h3>
          <span className="text-xs font-mono-legal text-[var(--ink-muted)]">equivalent · partial_correspondence · newly_introduced · repealed</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-[var(--border-hairline)] text-[var(--ink-muted)]">
                <th className="py-2 pr-3 font-semibold">Topic</th>
                <th className="py-2 pr-3 font-semibold">Current (BSA / BNSS 2023)</th>
                <th className="py-2 pr-3 font-semibold">Former (IEA / CrPC)</th>
                <th className="py-2 pr-3 font-semibold">Category</th>
                <th className="py-2 font-semibold">Practical Distinction</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-hairline)]">
              {PHASE14_STATUTORY_CROSSWALK.map((row) => {
                const badge = CORRESPONDENCE_LABELS[row.correspondenceCategory];
                return (
                  <tr key={row.id}>
                    <td className="py-2.5 pr-3 font-medium text-[var(--ink-primary)]">{row.topic}</td>
                    <td className="py-2.5 pr-3 font-mono-legal text-[var(--ink-secondary)]">{row.currentProvision}</td>
                    <td className="py-2.5 pr-3 font-mono-legal text-[var(--ink-secondary)]">{row.formerProvision}</td>
                    <td className="py-2.5 pr-3">
                      <span className={'inline-block px-2 py-0.5 border text-[11px] font-mono-legal ' + badge.tone}>{badge.badge}</span>
                      {row.legalReviewRequired && <span className="block mt-1 text-[10px] text-[var(--ink-muted)]">legal review pending</span>}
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
              Phase 14 Exhibits &amp; Electronic Evidence Assessment (5 Questions)
            </h3>
            <span className="text-xs font-mono-legal text-[var(--ink-muted)]">Deterministic</span>
          </div>
          <div className="space-y-4">
            {PHASE14_ASSESSMENT_QUESTIONS.map((q, idx) => {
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
                          name={'phase14-' + q.id}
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
                    <p className={'text-xs pt-1.5 border-t border-[var(--border-hairline)] ' + (fb.isCorrect ? 'text-[var(--status-success-fg)]' : 'text-[var(--status-danger-fg)]')}>
                      {fb.isCorrect ? 'Correct' : 'Review (' + fb.statutoryRef + ')'}: {pick(fb.rationaleEn, fb.rationalePa, fb.rationaleHi)}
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
              {assessmentBusy ? 'Grading...' : 'Grade Phase 14 Assessment'}
            </button>
            {assessmentResult && (
              <span data-testid="phase14-assessment-score" className="inline-flex items-center gap-1.5 text-xs font-mono-legal text-[var(--ink-primary)]">
                <CheckCircle2 className="w-4 h-4 text-[var(--status-success-fg)]" aria-hidden="true" />
                Score: {assessmentResult.score}/{assessmentResult.total} ({assessmentResult.percentage}% · {assessmentResult.masteryBand})
              </span>
            )}
          </div>
        </div>

        <div className="space-y-5">
          <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-3.5">
            <h3 className="font-display text-lg font-semibold text-[var(--ink-primary)]">Compile Non-Filing-Ready Study Brief</h3>
            <p className="text-xs text-[var(--ink-secondary)]">
              Select stages and synthetic exhibits to bundle into a printable educational checklist. Confidential client
              notes or phone/Aadhaar/email PII are blocked by HTTP 422 privacy validation. Nothing is stored in browser storage.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {EXHIBITS_EVIDENCE_JOURNEY_STAGES.map((s) => (
                <label key={s.id} className="flex items-center gap-2 text-xs text-[var(--ink-primary)] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedBriefStages.includes(s.id)}
                    onChange={() => setSelectedBriefStages((prev) => (prev.includes(s.id) ? prev.filter((id) => id !== s.id) : [...prev, s.id]))}
                    className="accent-[var(--accent-burgundy)]"
                  />
                  <span>Stage 0{s.stageNumber}: {s.titleEn}</span>
                </label>
              ))}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 border-t border-[var(--border-hairline)] pt-2">
              {PHASE14_EXHIBIT_REGISTER.map((e) => (
                <label key={e.id} className="flex items-center gap-2 text-xs text-[var(--ink-primary)] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedBriefExhibits.includes(e.id)}
                    onChange={() => setSelectedBriefExhibits((prev) => (prev.includes(e.id) ? prev.filter((id) => id !== e.id) : [...prev, e.id]))}
                    className="accent-[var(--accent-burgundy)]"
                  />
                  <span>{e.exhibitMark} · {e.id}</span>
                </label>
              ))}
            </div>
            <div>
              <label htmlFor="phase14-study-note" className="block text-xs font-medium text-[var(--ink-primary)] mb-1">Study note (no client details)</label>
              <textarea id="phase14-study-note" rows={2} value={studyNote} onChange={(e) => setStudyNote(e.target.value)} className={inputCls} />
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                disabled={briefBusy}
                onClick={handleCompileBrief}
                className="px-4 py-2 text-xs font-semibold bg-[var(--accent-burgundy)] text-white hover:opacity-95 disabled:opacity-50 min-h-[40px]"
              >
                {briefBusy ? 'Compiling...' : 'Compile Study Brief'}
              </button>
              {compiledBrief && (
                <button type="button" onClick={() => window.print()} className="px-4 py-2 text-xs font-semibold border border-[var(--accent-burgundy)] text-[var(--accent-burgundy)] min-h-[40px]">
                  Print Study Brief
                </button>
              )}
            </div>
            {briefError && <p role="alert" className="text-xs text-[var(--status-danger-fg)]">{briefError}</p>}
            {compiledBrief && (
              <div data-testid="phase14-compiled-brief" className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 space-y-2 text-xs">
                <p className="font-mono-legal font-semibold text-[var(--accent-burgundy)]">FILING-READY: FALSE · {compiledBrief.syntheticRecordId}</p>
                <p className="text-[var(--ink-secondary)]">{compiledBrief.advocateVerificationBanner}</p>
                <ul className="list-disc pl-4 text-[var(--ink-secondary)]">
                  {compiledBrief.stagesIncluded.map((s) => (
                    <li key={s.id}>
                      Stage 0{s.stageNumber}: {pick(s.titleEn, s.titlePa, s.titleHi)} ({s.correspondenceCategory})
                    </li>
                  ))}
                  {compiledBrief.exhibitsIncluded.map((e) => (
                    <li key={e.id}>{e.exhibitMark} · {e.id}: {e.descriptionEn}</li>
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
                className="px-3 py-1.5 text-xs font-semibold border border-[var(--accent-burgundy)] text-[var(--accent-burgundy)] hover:bg-[var(--accent-burgundy)] hover:text-white"
              >
                {selfTestBusy ? 'Running...' : 'Run 7 HTTP 422 Checks'}
              </button>
            </div>
            {selfTestRows && (
              <ul data-testid="phase14-selftest-results" className="space-y-1.5 text-xs">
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
