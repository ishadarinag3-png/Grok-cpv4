'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Scale,
  ShieldAlert,
  ExternalLink,
  ArrowRight,
  FileSearch,
  Video,
  CheckCircle2,
  AlertTriangle,
  HelpCircle,
  BookOpen,
} from 'lucide-react';
import {
  EVIDENCE_WORKBENCH_FIXTURES,
  type EvidenceRegime,
  type EvidenceWorkbenchItem,
} from '@/lib/practice-lab/evidence-and-comparison';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { StatusIndicator } from '@/components/ui/StatusIndicator';

type QuestionAssessment = 'unresolved' | 'disputed' | 'supported-on-fixture';

interface CctvIndependentState {
  sourceOfRecording: QuestionAssessment;
  whatImageShows: QuestionAssessment;
  whoCanBeIdentified: QuestionAssessment;
}

const ASSESSMENT_LABELS: Record<QuestionAssessment, string> = {
  unresolved: 'Unresolved (Awaiting Proof)',
  disputed: 'Disputed / Objected on Record',
  'supported-on-fixture': 'Supported on Fictional Fixture Only',
};

export function EvidenceWorkbenchClient() {
  const [regime, setRegime] = useState<EvidenceRegime>('BSA_2023');
  const [selectedId, setSelectedId] = useState<string>(EVIDENCE_WORKBENCH_FIXTURES[0].id);

  // E3.01–E3.04 / T06-06: Three strictly independent states for CCTV proof questions
  const [cctvAssessment, setCctvAssessment] = useState<CctvIndependentState>({
    sourceOfRecording: 'unresolved',
    whatImageShows: 'unresolved',
    whoCanBeIdentified: 'unresolved',
  });

  const selectedItem: EvidenceWorkbenchItem = useMemo(
    () =>
      EVIDENCE_WORKBENCH_FIXTURES.find((item) => item.id === selectedId) ||
      EVIDENCE_WORKBENCH_FIXTURES[0],
    [selectedId]
  );

  const unresolvedCctvCount = useMemo(() => {
    return Object.values(cctvAssessment).filter((v) => v !== 'supported-on-fixture').length;
  }, [cctvAssessment]);

  return (
    <div className="mx-auto max-w-[1200px] px-4 sm:px-6 py-8 sm:py-10 space-y-6">
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Punjab Practice Lab', href: '/practice-lab' },
          { label: 'Evidence Workbench (BSA & IEA)' },
        ]}
        parentHref="/practice-lab"
        parentLabel="Punjab Practice Lab"
        showRoadmapReturn
      />

      <header className="border-b border-[var(--border-hairline)] pb-6 space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <StatusIndicator kind="available" label="Private mechanics test · Phase 06" />
          <StatusIndicator kind="pending" label="Fictional evidence fixtures · Awaiting legal review" />
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <h1 className="type-chapter-heading text-3xl sm:text-4xl">
              Criminal Evidence Workbench (BSA 2023 &amp; IEA 1872)
            </h1>
            <p lang="pa" className="type-punjabi-term text-base">
              ਫੌਜਦਾਰੀ ਸਬੂਤ ਵਰਕਬੈਂਚ — ਗਵਾਹੀ, ਦਸਤਾਵੇਜ਼, ਇਤਰਾਜ਼ ਅਤੇ ਇਲੈਕਟ੍ਰਾਨਿਕ ਸਬੂਤ
            </p>
            <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
              Examine witness testimony, documentary proof, exhibits, objections, and electronic records on fictional training fixtures. Original item labels are preserved verbatim—no court exhibit numbering convention is fabricated.
            </p>
          </div>

          <div
            role="group"
            aria-label="Select applicable evidence statute regime"
            className="flex border border-[var(--border-hairline)] bg-[var(--bg-surface)] shrink-0"
          >
            <button
              type="button"
              onClick={() => setRegime('BSA_2023')}
              aria-pressed={regime === 'BSA_2023'}
              className={`px-4 py-2.5 text-xs font-semibold min-h-[44px] transition-colors ${
                regime === 'BSA_2023'
                  ? 'bg-[var(--accent-burgundy)] text-white'
                  : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
              }`}
            >
              BSA, 2023 (Post-01 Jul 2024)
            </button>
            <button
              type="button"
              onClick={() => setRegime('IEA_1872')}
              aria-pressed={regime === 'IEA_1872'}
              className={`px-4 py-2.5 text-xs font-semibold min-h-[44px] border-l border-[var(--border-hairline)] transition-colors ${
                regime === 'IEA_1872'
                  ? 'bg-[var(--accent-navy)] text-white'
                  : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
              }`}
            >
              IEA, 1872 (Saved Pre-Cutoff)
            </button>
          </div>
        </div>
      </header>

      {/* Non-duplication cross-links */}
      <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2 text-[var(--ink-secondary)]">
          <BookOpen className="w-4 h-4 text-[var(--link-color)] shrink-0" aria-hidden="true" />
          <span>
            Canonical evidence fixtures are referenced directly across Practice Lab modules without duplicating files.
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <Link
            href="/courses/module-7-criminal-evidence-bsa-courtroom-proof"
            className="inline-flex items-center gap-1 font-semibold text-[var(--link-color)] hover:underline"
          >
            <span>Module 07 · Evidence Academy</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
          <Link
            href="/courses/module-8-cross-examination-witness-impeachment"
            className="inline-flex items-center gap-1 font-semibold text-[var(--link-color)] hover:underline"
          >
            <span>Module 08 · Cross-Examination</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
          <Link
            href="/practice-lab?tab=courtroom"
            className="inline-flex items-center gap-1 font-semibold text-[var(--link-color)] hover:underline"
          >
            <span>Virtual Courtroom Objections</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
          <Link
            href="/law-comparison"
            className="inline-flex items-center gap-1 font-semibold text-[var(--link-color)] hover:underline"
          >
            <span>IEA ↔ BSA Comparison</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Main Split Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Fixture selector */}
        <aside className="lg:col-span-4 space-y-2" aria-label="Fictional evidence fixtures">
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)] px-1">
            Fictional Evidence Items ({EVIDENCE_WORKBENCH_FIXTURES.length})
          </p>
          {EVIDENCE_WORKBENCH_FIXTURES.map((item) => {
            const isSelected = item.id === selectedItem.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                aria-current={isSelected ? 'true' : undefined}
                className={`w-full text-left border p-4 space-y-1.5 transition-colors ${
                  isSelected
                    ? 'border-[var(--accent-burgundy)] bg-[var(--bg-surface)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--border-ornamental)]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-legal text-[11px] text-[var(--link-color)]">
                    {item.originalLabel}
                  </span>
                  {item.category === 'electronic-cctv' ? (
                    <Video className="w-3.5 h-3.5 text-[var(--link-color)] shrink-0" aria-hidden="true" />
                  ) : (
                    <FileSearch className="w-3.5 h-3.5 text-[var(--ink-muted)] shrink-0" aria-hidden="true" />
                  )}
                </div>
                <p className="font-display text-base font-semibold text-[var(--ink-primary)] leading-snug">
                  {item.titleEn}
                </p>
                <p lang="pa" className="font-gurmukhi text-xs text-[var(--ink-secondary)]">
                  {item.titlePa}
                </p>
                <p className="text-[11px] text-[var(--ink-muted)] pt-1">
                  Ruling: {item.rulingStatus.replace(/-/g, ' ')} · Authenticity:{' '}
                  {item.authenticityStatus.replace(/-/g, ' ')}
                </p>
              </button>
            );
          })}
        </aside>

        {/* Right: Structured Evidence Detail & 3-Question Electronic Inspector */}
        <section className="lg:col-span-8 space-y-6" aria-label="Selected evidence item analysis">
          <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6 space-y-5">
            <div className="border-b border-[var(--border-hairline)] pb-4 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono-legal text-xs text-[var(--link-color)]">
                  Original Label Preserved: {selectedItem.originalLabel}
                </span>
                <StatusIndicator kind="pending" label="Fictional Training Fixture" />
              </div>
              <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
                {selectedItem.titleEn}
              </h2>
              <p lang="pa" className="font-gurmukhi text-sm text-[var(--ink-secondary)]">
                {selectedItem.titlePa}
              </p>
            </div>

            {/* Active Statutory Regime Highlight */}
            <div className="border-l-2 border-[var(--accent-burgundy)] bg-[var(--bg-canvas)] p-4 space-y-1">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--link-color)]">
                Governing Provision Under Selected Regime ({regime === 'BSA_2023' ? 'BSA, 2023' : 'IEA, 1872'})
              </p>
              <p className="text-sm font-medium text-[var(--ink-primary)]">
                {selectedItem.regimeProvisions[regime]}
              </p>
              <p className="text-xs text-[var(--ink-muted)]">
                Counterpart regime:{' '}
                {regime === 'BSA_2023'
                  ? selectedItem.regimeProvisions.IEA_1872
                  : selectedItem.regimeProvisions.BSA_2023}
              </p>
            </div>

            {/* Structured Phase-14-Ready Evidence Grid */}
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5 space-y-1">
                <dt className="font-semibold uppercase tracking-wider text-[11px] text-[var(--ink-muted)]">
                  Disputed Proposition
                </dt>
                <dd className="text-[var(--ink-primary)] leading-relaxed">
                  {selectedItem.disputedProposition}
                </dd>
              </div>

              <div className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5 space-y-1">
                <dt className="font-semibold uppercase tracking-wider text-[11px] text-[var(--ink-muted)]">
                  Maker / Custodian
                </dt>
                <dd className="text-[var(--ink-primary)] leading-relaxed">
                  {selectedItem.makerOrCustodian}
                </dd>
              </div>

              <div className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5 space-y-1">
                <dt className="font-semibold uppercase tracking-wider text-[11px] text-[var(--ink-muted)]">
                  Identification &amp; Authenticity Status
                </dt>
                <dd className="text-[var(--ink-primary)] leading-relaxed">
                  Identification: <strong>{selectedItem.identificationStatus}</strong>
                  <br />
                  Authenticity: <strong>{selectedItem.authenticityStatus}</strong>
                </dd>
              </div>

              <div className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5 space-y-1">
                <dt className="font-semibold uppercase tracking-wider text-[11px] text-[var(--ink-muted)]">
                  Proposed Proof Route
                </dt>
                <dd className="text-[var(--ink-primary)] leading-relaxed">
                  {selectedItem.proposedProofRoute}
                </dd>
              </div>

              <div className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5 space-y-1">
                <dt className="font-semibold uppercase tracking-wider text-[11px] text-[var(--ink-muted)]">
                  Recorded Objection
                </dt>
                <dd className="text-[var(--ink-primary)] leading-relaxed">
                  {selectedItem.objection}
                </dd>
              </div>

              <div className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5 space-y-1">
                <dt className="font-semibold uppercase tracking-wider text-[11px] text-[var(--ink-muted)]">
                  Opposing Response &amp; Ruling Status
                </dt>
                <dd className="text-[var(--ink-primary)] leading-relaxed">
                  {selectedItem.responseNote}
                  <br />
                  <span className="text-[var(--link-color)] font-medium">
                    Ruling status: {selectedItem.rulingStatus}
                  </span>
                </dd>
              </div>

              <div className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5 space-y-1">
                <dt className="font-semibold uppercase tracking-wider text-[11px] text-[var(--ink-muted)]">
                  Weight vs Admissibility Assessment
                </dt>
                <dd className="text-[var(--ink-primary)] leading-relaxed">
                  {selectedItem.weightAssessment}
                </dd>
              </div>

              <div className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5 space-y-1">
                <dt className="font-semibold uppercase tracking-wider text-[11px] text-[var(--ink-muted)]">
                  Unresolved Issue &amp; Linked Testimony
                </dt>
                <dd className="text-[var(--ink-primary)] leading-relaxed">
                  {selectedItem.unresolvedIssue}
                  <br />
                  <span className="text-[var(--ink-muted)]">Linked: {selectedItem.linkedTestimony}</span>
                </dd>
              </div>
            </dl>

            {/* Official Source Links */}
            <div className="pt-3 border-t border-[var(--border-hairline)] flex flex-wrap items-center gap-4 text-xs">
              <span className="font-semibold text-[var(--ink-muted)]">Official Statutory Sources:</span>
              {selectedItem.sourceRefs.map((ref) => (
                <a
                  key={ref.label}
                  href={ref.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[var(--link-color)] hover:underline font-medium"
                >
                  <span>{ref.label}</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Electronic Evidence & Three Strictly Separate CCTV Questions (E3.01–E3.04 / T06-06) */}
          {selectedItem.electronicDetails && (
            <div className="border border-[var(--border-ornamental)] bg-[var(--bg-surface)] p-5 sm:p-6 space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
                <div className="space-y-1">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[var(--link-color)] flex items-center gap-1.5">
                    <ShieldAlert className="w-4 h-4" aria-hidden="true" />
                    <span>Electronic Evidence Safeguards · Three Independent Questions</span>
                  </p>
                  <h3 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
                    CCTV Proof Separation Workbench (Device, Content &amp; Identification)
                  </h3>
                  <p className="text-xs text-[var(--ink-secondary)]">
                    Proving the source/certificate of a CCTV clip NEVER automatically proves what the image shows or who appears in it. Evaluate each question independently below.
                  </p>
                </div>
                <span className="text-xs font-mono-legal px-2.5 py-1 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
                  {unresolvedCctvCount} of 3 questions still unresolved/disputed
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3">
                  <p className="font-semibold text-[var(--ink-muted)] uppercase text-[11px]">
                    Recording Device
                  </p>
                  <p className="text-[var(--ink-primary)] mt-1">
                    {selectedItem.electronicDetails.recordingDevice}
                  </p>
                </div>
                <div className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3">
                  <p className="font-semibold text-[var(--ink-muted)] uppercase text-[11px]">
                    Export Method &amp; Hash Custody
                  </p>
                  <p className="text-[var(--ink-primary)] mt-1">
                    {selectedItem.electronicDetails.exportMethod}
                  </p>
                </div>
                <div className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3">
                  <p className="font-semibold text-[var(--ink-muted)] uppercase text-[11px]">
                    Source Integrity Check
                  </p>
                  <p className="text-[var(--ink-primary)] mt-1">
                    {selectedItem.electronicDetails.sourceIntegrityCheck}
                  </p>
                </div>
                <div className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3">
                  <p className="font-semibold text-[var(--ink-muted)] uppercase text-[11px]">
                    Interpretation Caution
                  </p>
                  <p className="text-[var(--ink-primary)] mt-1">
                    {selectedItem.electronicDetails.interpretationCaution}
                  </p>
                </div>
              </div>

              {/* Three strictly independent controls */}
              <div className="space-y-3">
                {(
                  [
                    {
                      key: 'sourceOfRecording' as const,
                      label: 'Question 1 — Source, Device & Certificate',
                      prompt:
                        selectedItem.electronicDetails.threeSeparateQuestions
                          .sourceOfRecordingQuestion,
                    },
                    {
                      key: 'whatImageShows' as const,
                      label: 'Question 2 — What the Visual Image Actually Shows',
                      prompt:
                        selectedItem.electronicDetails.threeSeparateQuestions
                          .whatImageShowsQuestion,
                    },
                    {
                      key: 'whoCanBeIdentified' as const,
                      label: 'Question 3 — Who Can Be Reliably Identified',
                      prompt:
                        selectedItem.electronicDetails.threeSeparateQuestions
                          .whoCanBeIdentifiedQuestion,
                    },
                  ] as const
                ).map((q) => {
                  const val = cctvAssessment[q.key];
                  return (
                    <div
                      key={q.key}
                      className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 space-y-2.5"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <p className="text-xs font-semibold text-[var(--ink-primary)] flex items-center gap-1.5">
                            {val === 'supported-on-fixture' ? (
                              <CheckCircle2
                                className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400"
                                aria-hidden="true"
                              />
                            ) : val === 'disputed' ? (
                              <AlertTriangle
                                className="w-3.5 h-3.5 text-[var(--link-color)]"
                                aria-hidden="true"
                              />
                            ) : (
                              <HelpCircle
                                className="w-3.5 h-3.5 text-[var(--ink-muted)]"
                                aria-hidden="true"
                              />
                            )}
                            <span>{q.label}</span>
                          </p>
                          <p className="text-xs text-[var(--ink-secondary)] mt-1">{q.prompt}</p>
                        </div>
                        <span className="text-[11px] font-mono-legal text-[var(--ink-muted)]">
                          State: {ASSESSMENT_LABELS[val]}
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {(['unresolved', 'disputed', 'supported-on-fixture'] as const).map(
                          (option) => (
                            <button
                              key={option}
                              type="button"
                              onClick={() =>
                                setCctvAssessment((prev) => ({
                                  ...prev,
                                  [q.key]: option,
                                }))
                              }
                              aria-pressed={val === option}
                              className={`px-3 py-1.5 text-xs border transition-colors min-h-[36px] ${
                                val === option
                                  ? 'border-[var(--accent-burgundy)] bg-[var(--accent-burgundy)] text-white font-semibold'
                                  : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                              }`}
                            >
                              {ASSESSMENT_LABELS[option]}
                            </button>
                          )
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="text-xs text-[var(--ink-secondary)] border-t border-[var(--border-hairline)] pt-3 flex items-center gap-2">
                <Scale className="w-4 h-4 text-[var(--link-color)] shrink-0" aria-hidden="true" />
                <span>
                  Verification check: Marking Question 1 (Source/Certificate) supported never alters Question 2 (Visual Content) or Question 3 (Person Identification).
                </span>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
