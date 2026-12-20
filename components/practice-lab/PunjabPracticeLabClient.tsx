'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Building2,
  CheckCircle2,
  ClipboardList,
  ExternalLink,
  FileCheck2,
  FileWarning,
  Gavel,
  GitBranch,
  History,
  Layers,
  MapPin,
  Printer,
  RefreshCw,
  RotateCcw,
  Scale,
  ShieldAlert,
  Upload,
} from 'lucide-react';
import { useAcademy } from '@/components/AcademyProvider';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { StatusIndicator } from '@/components/ui/StatusIndicator';
import {
  CANONICAL_FICTIONAL_MATTER,
  CANONICAL_WORKFLOW_STEPS,
  DRAFTING_TEMPLATE_FAMILIES,
  SYNTHETIC_ATTACHMENTS,
  buildDocumentIndex,
  evaluatePracticeLabExportReadiness,
  validateDraftSubmission,
  type DraftValidationIssue,
} from '@/lib/practice-lab/matter-workflow';
import {
  resolveLocalityProfilesWithOverrides,
  type LocalityId,
} from '@/lib/practice-lab/localities';
import type { PublicCourtroomEventSpec } from '@/lib/practice-lab/courtroom-rubrics.server';
import { usePracticeBranch } from '@/components/practice-lab/usePracticeBranch';

type PracticeTab = 'tracker' | 'drafting' | 'courtroom' | 'hearing-desk' | 'localities';

const SWIMLANE_ORDER = [
  { id: 'advocate-chamber', label: 'Advocate Chamber (Junior Advocate / Munshi)', labelPa: 'ਵਕੀਲ ਚੈਂਬਰ' },
  { id: 'filing-counter-ahlmad', label: 'Filing Counter & Criminal Ahlmad', labelPa: 'ਫ਼ਾਈਲਿੰਗ ਕਾਊਂਟਰ ਅਤੇ ਅਹਿਲਮਦ' },
  { id: 'scrutiny-reader', label: 'Scrutiny Desk & Court Reader', labelPa: 'ਪੜਤਾਲ ਡੈਸਕ ਅਤੇ ਰੀਡਰ' },
  { id: 'presiding-court', label: 'Presiding Courtroom (Bench)', labelPa: 'ਅਦਾਲਤ (ਬੈਂਚ)' },
] as const;

export function PunjabPracticeLabClient({ initialTab }: { initialTab?: PracticeTab }) {
  const { language, setLanguage, theme } = useAcademy();
  const {
    activeBranch,
    allBranches,
    saveNotice,
    localityOverrides,
    runOperation,
    reloadFromStorage,
    switchBranch,
    createNewBranch,
    resetActiveBranchOnly,
  } = usePracticeBranch();

  const exportReadiness = useMemo(
    () => evaluatePracticeLabExportReadiness(activeBranch),
    [activeBranch]
  );

  const [activeTab, setActiveTab] = useState<PracticeTab>(initialTab || 'tracker');
  const [trackerView, setTrackerView] = useState<'swimlanes' | 'list' | 'checklist'>('swimlanes');
  const [selectedStepId, setSelectedStepId] = useState<string>(activeBranch.currentStepId);
  const [replaySeq, setReplaySeq] = useState<number | null>(null);
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);

  // Local working form mirrors activeBranch draft fields so edits stay responsive and save on click/submit
  const [workingTemplateId, setWorkingTemplateId] = useState(activeBranch.activeTemplateId);
  const [workingFields, setWorkingFields] = useState<Record<string, string>>(activeBranch.draftFields);
  const [workingBody, setWorkingBody] = useState(activeBranch.draftBody);
  const [workingAttachments, setWorkingAttachments] = useState<string[]>(activeBranch.attachedIds);
  const [liveValidationIssues, setLiveValidationIssues] = useState<DraftValidationIssue[]>([]);
  const [uploadRejectionMsg, setUploadRejectionMsg] = useState<string | null>(null);

  // Courtroom state (loaded strictly from public GET /api/practice/evaluate — zero client answer keys!)
  const [courtroomEvents, setCourtroomEvents] = useState<PublicCourtroomEventSpec[]>([]);
  const [selectedEventId, setSelectedEventId] = useState<string>('bail');
  const [selectedChoiceId, setSelectedChoiceId] = useState<string>('');
  const [evaluating, setEvaluating] = useState(false);
  const [courtroomError, setCourtroomError] = useState<string | null>(null);

  // Locality state
  const [activeLocalityId, setActiveLocalityId] = useState<LocalityId>('locality-sangrur');
  const [hideWithdrawnInView, setHideWithdrawnInView] = useState(false);

  // Sync local form controls whenever learner switches branch or resets branch
  useEffect(() => {
    let cancelled = false;
    void Promise.resolve().then(() => {
      if (cancelled) return;
      setWorkingTemplateId(activeBranch.activeTemplateId);
      setWorkingFields(activeBranch.draftFields);
      setWorkingBody(activeBranch.draftBody);
      setWorkingAttachments(activeBranch.attachedIds);
      setSelectedStepId(activeBranch.currentStepId);
    });
    return () => {
      cancelled = true;
    };
  }, [
    activeBranch.branchId,
    activeBranch.branchVersion,
    activeBranch.activeTemplateId,
    activeBranch.draftFields,
    activeBranch.draftBody,
    activeBranch.attachedIds,
    activeBranch.currentStepId,
  ]);

  // Fetch public courtroom events from server endpoint
  useEffect(() => {
    let cancelled = false;
    void fetch('/api/practice/evaluate', { cache: 'no-store' })
      .then((r) => r.json())
      .then((data: { events?: PublicCourtroomEventSpec[] }) => {
        if (!cancelled && Array.isArray(data.events)) {
          setCourtroomEvents(data.events);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setCourtroomError('Could not load server courtroom scenarios. Retry shortly.');
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const currentTemplate = useMemo(
    () =>
      DRAFTING_TEMPLATE_FAMILIES.find((t) => t.id === workingTemplateId) ||
      DRAFTING_TEMPLATE_FAMILIES[0],
    [workingTemplateId]
  );

  const liveDocIndex = useMemo(
    () =>
      buildDocumentIndex(
        currentTemplate,
        workingAttachments,
        workingBody,
        activeBranch.submittedRevisions.length + 1
      ),
    [currentTemplate, workingAttachments, workingBody, activeBranch.submittedRevisions.length]
  );

  const activeStep = useMemo(
    () =>
      CANONICAL_WORKFLOW_STEPS.find((s) => s.stepId === selectedStepId) ||
      CANONICAL_WORKFLOW_STEPS[0],
    [selectedStepId]
  );

  const localityProfiles = useMemo(
    () =>
      resolveLocalityProfilesWithOverrides(localityOverrides, {
        excludeWithdrawn: hideWithdrawnInView,
      }),
    [localityOverrides, hideWithdrawnInView]
  );

  const selectedLocality = useMemo(
    () => localityProfiles.find((l) => l.id === activeLocalityId) || localityProfiles[0],
    [localityProfiles, activeLocalityId]
  );

  const selectedCourtroomEvent = useMemo(
    () => courtroomEvents.find((e) => e.eventId === selectedEventId) || courtroomEvents[0],
    [courtroomEvents, selectedEventId]
  );

  const handleSelectTemplate = (tplId: string) => {
    const tpl = DRAFTING_TEMPLATE_FAMILIES.find((t) => t.id === tplId);
    if (!tpl) return;
    setWorkingTemplateId(tpl.id);
    const defaults: Record<string, string> = {};
    for (const f of tpl.requiredFields) {
      defaults[f.fieldId] = f.defaultFixtureValue;
    }
    setWorkingFields(defaults);
    setWorkingBody(tpl.defaultBodyTemplate);
    // For primary bail template, keep syn-att-a unchecked if no revisions yet so learner can run T06-01
    setWorkingAttachments(
      tpl.id === 'tpl-applications-bail' && activeBranch.submittedRevisions.length === 0
        ? ['syn-att-b']
        : tpl.syntheticAttachments.filter((a) => a.requiredByDefault).map((a) => a.id)
    );
    setLiveValidationIssues([]);
  };

  const handleSaveDraft = () => {
    const issues = validateDraftSubmission({
      template: currentTemplate,
      fields: workingFields,
      bodyText: workingBody,
      attachedIds: workingAttachments,
    });
    setLiveValidationIssues(issues);
    runOperation({
      operationId: `save-${Date.now()}`,
      type: 'save-draft',
      payload: {
        templateId: workingTemplateId,
        fields: workingFields,
        bodyText: workingBody,
        attachedIds: workingAttachments,
      },
    });
  };

  const handleSubmitForScrutiny = () => {
    const issues = validateDraftSubmission({
      template: currentTemplate,
      fields: workingFields,
      bodyText: workingBody,
      attachedIds: workingAttachments,
    });
    setLiveValidationIssues(issues);

    // Focus first defective field cleanly for keyboard & screen-reader users (P06.08)
    if (issues.length > 0 && typeof document !== 'undefined') {
      const target = document.getElementById(`field-${issues[0].fieldId}`);
      if (target) {
        target.focus();
      }
    }

    runOperation({
      operationId: `submit-${Date.now()}`,
      type: 'submit-scrutiny',
      payload: {
        templateId: workingTemplateId,
        fields: workingFields,
        bodyText: workingBody,
        attachedIds: workingAttachments,
      },
    });
  };

  const handleTestRealFileRejection = async (fileName: string) => {
    setUploadRejectionMsg(null);
    try {
      const res = await fetch('/api/practice/upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fileName }),
      });
      const data = (await res.json()) as { message?: string };
      setUploadRejectionMsg(
        data.message ||
          'Real client uploads are strictly prohibited in Phase 06 (HTTP 403).'
      );
    } catch {
      setUploadRejectionMsg(
        'Real client uploads are strictly excluded (P06.13). Use only built-in synthetic training attachments.'
      );
    }
  };

  const handleEvaluateCourtroomChoice = async () => {
    if (!selectedCourtroomEvent || !selectedChoiceId) return;
    setEvaluating(true);
    setCourtroomError(null);
    try {
      const opId = `court-${selectedCourtroomEvent.eventId}-${Date.now()}`;
      const res = await fetch('/api/practice/evaluate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          eventId: selectedCourtroomEvent.eventId,
          scenarioRevision: selectedCourtroomEvent.scenarioRevision,
          rubricRevision: selectedCourtroomEvent.rubricRevision,
          choiceId: selectedChoiceId,
          operationId: opId,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setCourtroomError(data.error || 'Server evaluation could not be completed.');
        return;
      }

      runOperation({
        operationId: opId,
        type: 'record-courtroom-order',
        payload: {
          evaluation: {
            eventId: data.eventId,
            scenarioRevision: data.scenarioRevision,
            rubricRevision: data.rubricRevision,
            selectedChoiceId: data.selectedChoiceId,
            evaluatedAt: new Date().toISOString(),
            recordUseFeedback: data.recordUseFeedback,
            reasoningFeedback: data.reasoningFeedback,
            remainingUncertainty: data.remainingUncertainty,
            status: data.status,
          },
          order: {
            orderId: `ord-${Date.now()}`,
            orderReference: data.orderReference,
            eventId: data.eventId,
            scenarioRevision: data.scenarioRevision,
            rubricRevision: data.rubricRevision,
            issuedAt: new Date().toISOString(),
            presidingForum: data.presidingForum,
            orderSummary: data.orderSummary,
            orderSummaryPa: data.orderSummaryPa,
            communicationStatus: 'recorded-in-zimni',
            complianceStatus: 'pending',
            nextHearingDate: null, // Never fabricated
          },
          newTasks: data.tasks,
        },
      });
    } catch {
      setCourtroomError('Network error while contacting server evaluation rubric.');
    } finally {
      setEvaluating(false);
    }
  };

  const replayedActions =
    replaySeq === null
      ? activeBranch.actionLog
      : activeBranch.actionLog.filter((a) => a.sequence <= replaySeq);

  const generatedDateLabel = new Date().toISOString().slice(0, 10);

  return (
    <div className="mx-auto max-w-[1240px] px-4 sm:px-6 py-8 space-y-6">
      <div className="print:hidden">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Where Does This File Go Next?', href: '/#where-next' },
            { label: 'Punjab Practice Lab (Phase 06)' },
          ]}
          parentHref="/#where-next"
          parentLabel="Where Does This File Go Next?"
          showRoadmapReturn
        />
      </div>

      {/* Shared Fictional Matter Header Ribbon (P06.01) */}
      <header className="border border-[var(--border-ornamental)] bg-[var(--bg-surface)] p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <StatusIndicator kind="info" label="Private mechanics test · Fictional training file" />
            <span className="font-mono-legal text-xs text-[var(--ink-muted)]">
              {CANONICAL_FICTIONAL_MATTER.matterId} · {CANONICAL_FICTIONAL_MATTER.matterRevision}
            </span>
            <span className="font-mono-legal text-xs text-[var(--link-color)]">
              Branch v{activeBranch.branchVersion}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 print:hidden">
            {(['en', 'pa', 'hi', 'bilingual'] as const).map((lang) => (
              <button
                key={lang}
                type="button"
                suppressHydrationWarning
                aria-pressed={language === lang}
                onClick={() => setLanguage(lang)}
                className={`px-2.5 py-1.5 text-xs font-medium min-h-[34px] ${
                  language === lang
                    ? 'bg-[var(--accent-burgundy)] text-white'
                    : 'border border-[var(--border-hairline)] text-[var(--ink-secondary)]'
                }`}
              >
                {lang === 'en' ? 'EN' : lang === 'pa' ? 'ਪੰਜਾਬੀ' : lang === 'hi' ? 'हिन्दी' : 'EN+ਪੰਜਾਬੀ'}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-1.5">
          <h1 className="type-chapter-heading text-2xl sm:text-3xl">
            {language === 'pa'
              ? CANONICAL_FICTIONAL_MATTER.titlePa
              : language === 'hi'
                ? CANONICAL_FICTIONAL_MATTER.titleHi
                : CANONICAL_FICTIONAL_MATTER.titleEn}
          </h1>
          {language === 'bilingual' && (
            <p lang="pa" className="font-gurmukhi text-sm text-[var(--link-color)]">
              {CANONICAL_FICTIONAL_MATTER.titlePa}
            </p>
          )}
          <p className="text-xs text-[var(--ink-secondary)]">
            <strong>Fictional Ref:</strong> {CANONICAL_FICTIONAL_MATTER.fictionalFirRef} ·{' '}
            <strong>Current Holder:</strong> {activeBranch.custodyHolder} ·{' '}
            <strong>Outcome:</strong>{' '}
            <span className="font-mono-legal uppercase">{activeBranch.outcomeStatus}</span>
          </p>
        </div>

        {/* Branch Selector, Scoped Reset & Save Notice */}
        <div className="pt-3 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-3 text-xs print:hidden">
          <div className="flex flex-wrap items-center gap-2">
            <GitBranch className="w-4 h-4 text-[var(--link-color)]" aria-hidden="true" />
            <label htmlFor="branch-select" className="font-medium text-[var(--ink-primary)]">
              Learner Branch:
            </label>
            <select
              id="branch-select"
              value={activeBranch.branchId}
              onChange={(e) => switchBranch(e.target.value)}
              className="px-2.5 py-1.5 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
            >
              {allBranches.map((b) => (
                <option key={b.branchId} value={b.branchId}>
                  {b.branchLabel} (v{b.branchVersion} · {b.outcomeStatus})
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => createNewBranch(`Alternative Branch #${allBranches.length + 1}`)}
              className="px-2.5 py-1.5 border border-[var(--border-hairline)] text-[var(--ink-primary)] hover:border-[var(--accent-burgundy)]"
            >
              + New Branch
            </button>
            <button
              type="button"
              onClick={() => setConfirmResetOpen(true)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 border border-[var(--border-hairline)] text-[var(--ink-secondary)] hover:border-[var(--accent-burgundy)]"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset This Branch</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/evidence-workbench"
              className="inline-flex items-center gap-1 text-[var(--link-color)] font-semibold hover:underline"
            >
              <span>Evidence Workbench</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
            <span aria-hidden="true">·</span>
            <Link
              href="/law-comparison"
              className="inline-flex items-center gap-1 text-[var(--link-color)] font-semibold hover:underline"
            >
              <span>IPC/CrPC/IEA Comparison</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
            <span aria-hidden="true">·</span>
            <Link
              href="/special-statutes"
              className="inline-flex items-center gap-1 text-[var(--link-color)] font-semibold hover:underline"
            >
              <span>18 Special Statutes</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Save & Two-Tab Conflict Banner */}
        {saveNotice.kind !== 'idle' && (
          <div
            role="status"
            className={`p-3 border text-xs flex flex-wrap items-center justify-between gap-2 print:hidden ${
              saveNotice.kind === 'conflict' || saveNotice.kind === 'error'
                ? 'border-[var(--accent-burgundy)] bg-[var(--accent-burgundy)]/10 text-[var(--ink-primary)]'
                : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)]'
            }`}
          >
            <span>{saveNotice.message}</span>
            {saveNotice.kind === 'conflict' && (
              <button
                type="button"
                onClick={reloadFromStorage}
                className="inline-flex items-center gap-1 px-3 py-1 bg-[var(--accent-burgundy)] text-white font-semibold"
              >
                <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Reload Latest State</span>
              </button>
            )}
          </div>
        )}

        {/* Scoped Reset Confirmation Box */}
        {confirmResetOpen && (
          <div className="p-4 border border-[var(--accent-burgundy)] bg-[var(--bg-canvas)] space-y-2 text-xs print:hidden">
            <p className="font-semibold text-[var(--ink-primary)]">
              Confirm Scoped Branch Reset ({activeBranch.branchLabel})?
            </p>
            <p className="text-[var(--ink-secondary)]">
              This resets ONLY the selected branch back to Step 1. Other learner branches, earned achievements, and canonical lesson progress remain completely intact.
            </p>
            <div className="flex items-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  resetActiveBranchOnly();
                  setConfirmResetOpen(false);
                }}
                className="px-3 py-1.5 bg-[var(--accent-burgundy)] text-white font-semibold"
              >
                Confirm Scoped Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmResetOpen(false)}
                className="px-3 py-1.5 border border-[var(--border-hairline)] text-[var(--ink-primary)]"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Primary Workspace Tabs */}
      <nav
        aria-label="Punjab Practice Lab Workspaces"
        className="flex flex-wrap gap-1.5 border-b border-[var(--border-hairline)] pb-3 print:hidden"
      >
        {(
          [
            { id: 'tracker', label: '1. File Movement Tracker', icon: Layers },
            { id: 'drafting', label: '2. Drafting & Scrutiny Lab', icon: FileCheck2 },
            { id: 'courtroom', label: '3. Virtual Courtroom', icon: Gavel },
            { id: 'hearing-desk', label: '4. Next-Hearing Prep Desk', icon: ClipboardList },
            { id: 'localities', label: '5. Locality & Visit Planner', icon: MapPin },
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              suppressHydrationWarning
              aria-pressed={active}
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold min-h-[42px] transition-colors ${
                active
                  ? 'bg-[var(--accent-burgundy)] text-white'
                  : 'border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
              }`}
            >
              <Icon className="w-4 h-4" aria-hidden="true" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </nav>

      {/* ================================================================= */}
      {/* TAB 1: JUDICIAL FILE MOVEMENT TRACKER (P06.01–P06.04)             */}
      {/* ================================================================= */}
      {activeTab === 'tracker' && (
        <section className="space-y-6" aria-label="Judicial File Movement Tracker">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
                Judicial File Movement Tracker &amp; Court-Office Simulator
              </h2>
              <p className="text-xs text-[var(--ink-secondary)] mt-1">
                One canonical workflow across swimlanes, keyboard-accessible ordered list, printable checklist, linked lessons, and exercises.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-1.5 print:hidden">
              {(
                [
                  { id: 'swimlanes', label: 'Swimlane Diagram' },
                  { id: 'list', label: 'Accessible Ordered List' },
                  { id: 'checklist', label: 'Printable Checklist' },
                ] as const
              ).map((mode) => (
                <button
                  key={mode.id}
                  type="button"
                  aria-pressed={trackerView === mode.id}
                  onClick={() => setTrackerView(mode.id)}
                  className={`px-3 py-1.5 text-xs font-medium ${
                    trackerView === mode.id
                      ? 'bg-[var(--accent-navy)] text-white'
                      : 'border border-[var(--border-hairline)] text-[var(--ink-secondary)]'
                  }`}
                >
                  {mode.label}
                </button>
              ))}
            </div>
          </div>

          {/* 4 Beginner Questions Card for Selected Step (Section 01) */}
          <div className="border border-[var(--border-ornamental)] bg-[var(--bg-surface)] p-5 space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--border-hairline)] pb-3">
              <div>
                <p className="font-mono-legal text-xs text-[var(--link-color)]">
                  Step {activeStep.order} ({activeStep.stepId}) · {activeStep.swimlaneLabel}
                </p>
                <h3 className="font-display text-xl font-semibold text-[var(--ink-primary)] mt-0.5">
                  {language === 'pa'
                    ? activeStep.titlePa
                    : language === 'hi'
                      ? activeStep.titleHi
                      : activeStep.titleEn}
                </h3>
                {language === 'bilingual' && (
                  <p lang="pa" className="font-gurmukhi text-xs text-[var(--link-color)] mt-0.5">
                    {activeStep.titlePa}
                  </p>
                )}
              </div>
              <StatusIndicator
                kind={
                  activeStep.verificationStatus === 'pending-local-verification'
                    ? 'pending'
                    : 'info'
                }
                label={activeStep.verificationStatus.replace(/-/g, ' ')}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div className="p-3.5 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] space-y-1">
                <p className="font-semibold text-[var(--ink-primary)]">
                  1. Who has the file &amp; what document are they handling?
                </p>
                <p className="text-[var(--ink-secondary)] leading-relaxed">
                  {activeStep.beginnerFour.whoHasFile}
                </p>
                <p className="font-mono-legal text-[11px] text-[var(--ink-muted)] pt-1">
                  In: {activeStep.incomingDocRevision} → Out: {activeStep.outgoingDocRevision}
                </p>
              </div>
              <div className="p-3.5 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] space-y-1">
                <p className="font-semibold text-[var(--ink-primary)]">
                  2. What happened, what remains disputed &amp; what needs correction?
                </p>
                <p className="text-[var(--ink-secondary)] leading-relaxed">
                  {activeStep.beginnerFour.whatHappenedAndDisputed}
                </p>
                {activeStep.objectionNote && (
                  <p className="text-[11px] text-[var(--accent-burgundy)] pt-1">
                    Objection: {activeStep.objectionNote}
                  </p>
                )}
              </div>
              <div className="p-3.5 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] space-y-1">
                <p className="font-semibold text-[var(--ink-primary)]">
                  3. What can I do next, and which source supports that option?
                </p>
                <p className="text-[var(--ink-secondary)] leading-relaxed">
                  {activeStep.beginnerFour.whatNextAndSource}
                </p>
                <a
                  href={activeStep.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--link-color)] hover:underline pt-1"
                >
                  <span>Source: {activeStep.sourceRef}</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              </div>
              <div className="p-3.5 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] space-y-1">
                <p className="font-semibold text-[var(--ink-primary)]">
                  4. Which details are fictional, locally verified or awaiting review?
                </p>
                <p className="text-[var(--ink-secondary)] leading-relaxed">
                  {activeStep.beginnerFour.verificationClassification}
                </p>
                <p className="text-[11px] text-[var(--ink-muted)] pt-1">
                  Register / Endorsement: {activeStep.registerOrEndorsement}
                </p>
              </div>
            </div>

            {/* P06.03 Full Office Metadata & Quick Jump Actions */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-2 border-t border-[var(--border-hairline)] text-xs">
              <div>
                <span className="text-[var(--ink-muted)] block">Preparer / Submitter</span>
                <span className="font-medium text-[var(--ink-primary)]">
                  {activeStep.preparer} / {activeStep.submitter}
                </span>
              </div>
              <div>
                <span className="text-[var(--ink-muted)] block">Receiving Office &amp; Official</span>
                <span className="font-medium text-[var(--ink-primary)]">
                  {activeStep.receivingOffice} ({activeStep.receivingOfficial})
                </span>
              </div>
              <div>
                <span className="text-[var(--ink-muted)] block">Scrutiny &amp; Custody</span>
                <span className="font-medium text-[var(--ink-primary)]">
                  {activeStep.scrutinyResult.toUpperCase()} · {activeStep.custodyHolder}
                </span>
              </div>
              <div>
                <span className="text-[var(--ink-muted)] block">Linked Lesson &amp; Glossary</span>
                <Link
                  href={activeStep.linkedLessonHref}
                  className="inline-flex items-center gap-1 font-semibold text-[var(--link-color)] hover:underline"
                >
                  <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{activeStep.linkedLessonLabel}</span>
                </Link>
              </div>
            </div>

            {/* Interactive Journey & Alternative Ending Controls (Referral / Rejection) */}
            <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-[var(--border-hairline)] print:hidden">
              <button
                type="button"
                onClick={() => setActiveTab('drafting')}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-[var(--accent-burgundy)] text-white hover:bg-[var(--accent-burgundy-hover)]"
              >
                <span>Open Drafting &amp; Scrutiny Lab</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => {
                  runOperation({
                    operationId: `ref-${Date.now()}`,
                    type: 'record-referral',
                    payload: {
                      referralDestination: 'Court of Sessions Judge, Sangrur (Sessions Filing Counter)',
                    },
                  });
                  setSelectedStepId('wf-alt-referral');
                }}
                className="px-3 py-2 text-xs font-medium border border-[var(--border-hairline)] text-[var(--ink-primary)] hover:border-[var(--accent-navy)]"
              >
                Simulate Referral to Sessions Court
              </button>
              <button
                type="button"
                onClick={() => {
                  runOperation({
                    operationId: `rej-${Date.now()}`,
                    type: 'record-rejection',
                    payload: {
                      rejectionReason: 'Uncured scrutiny objection — returned without judicial order.',
                    },
                  });
                  setSelectedStepId('wf-alt-rejection');
                }}
                className="px-3 py-2 text-xs font-medium border border-[var(--border-hairline)] text-[var(--ink-primary)] hover:border-[var(--accent-burgundy)]"
              >
                Simulate Rejection (No Silent Order)
              </button>
            </div>
          </div>

          {/* Swimlanes View OR Keyboard-Accessible Ordered List OR Printable Checklist */}
          {trackerView === 'swimlanes' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4" role="region" aria-label="Workflow Swimlane Diagram">
              {SWIMLANE_ORDER.map((lane) => {
                const laneSteps = CANONICAL_WORKFLOW_STEPS.filter((s) => s.swimlane === lane.id);
                return (
                  <div
                    key={lane.id}
                    className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] flex flex-col"
                  >
                    <div className="px-3.5 py-2.5 border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
                      <p className="text-xs font-semibold text-[var(--ink-primary)]">{lane.label}</p>
                      <p lang="pa" className="font-gurmukhi text-[11px] text-[var(--link-color)]">
                        {lane.labelPa}
                      </p>
                    </div>
                    <div className="p-3 space-y-2.5 flex-1">
                      {laneSteps.map((st) => {
                        const isCurrent = activeBranch.currentStepId === st.stepId;
                        const isSelected = selectedStepId === st.stepId;
                        return (
                          <button
                            key={st.stepId}
                            type="button"
                            onClick={() => setSelectedStepId(st.stepId)}
                            className={`w-full text-left p-3 border text-xs transition-colors space-y-1 ${
                              isSelected
                                ? 'border-[var(--accent-burgundy)] bg-[var(--bg-canvas)]'
                                : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--accent-navy)]'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-1">
                              <span className="font-mono-legal text-[11px] text-[var(--link-color)]">
                                {st.isAlternativeEnding ? 'Alt Path' : `Step ${st.order}`}
                              </span>
                              {isCurrent && (
                                <span className="text-[10px] font-semibold px-1.5 py-0.5 bg-[var(--accent-burgundy)] text-white">
                                  CURRENT
                                </span>
                              )}
                            </div>
                            <p className="font-semibold text-[var(--ink-primary)] leading-snug">
                              {language === 'pa' ? st.titlePa : st.titleEn}
                            </p>
                            <p className="text-[11px] text-[var(--ink-muted)]">
                              Scrutiny: {st.scrutinyResult} · {st.verificationStatus}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {trackerView === 'list' && (
            <ol className="space-y-3" aria-label="Accessible Ordered Workflow Steps">
              {CANONICAL_WORKFLOW_STEPS.map((st) => (
                <li
                  key={st.stepId}
                  className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="space-y-1 text-xs">
                    <p className="font-mono-legal text-[var(--link-color)]">
                      {st.order}. {st.stepId} · {st.swimlaneLabel} · Holder: {st.custodyHolder}
                    </p>
                    <p className="font-display text-base font-semibold text-[var(--ink-primary)]">
                      {language === 'pa' ? st.titlePa : st.titleEn}
                    </p>
                    <p className="text-[var(--ink-secondary)]">
                      Register: {st.registerOrEndorsement} · Scrutiny: {st.scrutinyResult} · Review: {st.verificationStatus}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedStepId(st.stepId)}
                    className="px-3 py-1.5 text-xs font-semibold border border-[var(--border-hairline)] text-[var(--ink-primary)] hover:border-[var(--accent-burgundy)] shrink-0"
                  >
                    Inspect Step
                  </button>
                </li>
              ))}
            </ol>
          )}

          {trackerView === 'checklist' && (
            <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-4">
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
                  Printable Canonical Workflow Checklist ({CANONICAL_FICTIONAL_MATTER.matterRevision})
                </h3>
                <button
                  type="button"
                  onClick={() => typeof window !== 'undefined' && window.print()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-[var(--accent-navy)] text-white print:hidden"
                >
                  <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Print Workflow Checklist</span>
                </button>
              </div>
              <p className="text-[11px] font-mono-legal border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2 text-[var(--ink-secondary)]">
                Export Gate: filingReady={String(exportReadiness.filingReady)} · {exportReadiness.disclaimer}
              </p>
              <ul className="divide-y divide-[var(--border-hairline)] text-xs">
                {CANONICAL_WORKFLOW_STEPS.filter((s) => !s.isAlternativeEnding).map((st) => (
                  <li key={st.stepId} className="py-3 space-y-1">
                    <p className="font-semibold text-[var(--ink-primary)]">
                      [ ] Step {st.order}: {st.titleEn} ({st.receivingOfficial})
                    </p>
                    <p className="text-[var(--ink-secondary)]">
                      Action: {st.availableCorrectiveActions.join(' · ')}
                    </p>
                    <p className="text-[11px] font-mono-legal text-[var(--ink-muted)]">
                      Source: {st.sourceRef} · Status: {st.verificationStatus}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Branch Action History & Replay Control (P06.10) */}
          <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <History className="w-4 h-4 text-[var(--link-color)]" aria-hidden="true" />
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-primary)]">
                  Branch Action History &amp; Replay ({activeBranch.actionLog.length} recorded actions)
                </h3>
              </div>
              {activeBranch.actionLog.length > 0 && (
                <div className="flex items-center gap-2 text-xs">
                  <label htmlFor="replay-seq">Replay up to sequence:</label>
                  <select
                    id="replay-seq"
                    value={replaySeq === null ? 'latest' : String(replaySeq)}
                    onChange={(e) =>
                      setReplaySeq(e.target.value === 'latest' ? null : Number(e.target.value))
                    }
                    className="px-2 py-1 border border-[var(--border-hairline)] bg-[var(--bg-canvas)]"
                  >
                    <option value="latest">Latest (All {activeBranch.actionLog.length})</option>
                    {activeBranch.actionLog.map((a) => (
                      <option key={a.sequence} value={a.sequence}>
                        #{a.sequence} — {a.actionType} ({a.documentRevisionLabel})
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>
            {replayedActions.length === 0 ? (
              <p className="text-xs text-[var(--ink-muted)]">
                No actions recorded on this branch yet. Open Tab 2 (Drafting &amp; Scrutiny Lab) and submit the fictional application to trigger your first scrutiny objection.
              </p>
            ) : (
              <ol className="divide-y divide-[var(--border-hairline)] text-xs">
                {replayedActions.map((act) => (
                  <li key={act.sequence} className="py-2.5 flex flex-wrap justify-between gap-2">
                    <div>
                      <span className="font-mono-legal text-[var(--link-color)] mr-2">
                        #{act.sequence} [{act.documentRevisionLabel}]
                      </span>
                      <span className="font-medium text-[var(--ink-primary)]">{act.summary}</span>
                      <span className="text-[var(--ink-muted)] ml-2">({act.actorRole})</span>
                    </div>
                    <span className="font-mono-legal text-[11px] text-[var(--ink-muted)]">
                      {act.outcome}
                    </span>
                  </li>
                ))}
              </ol>
            )}
          </div>
        </section>
      )}

      {/* ================================================================= */}
      {/* TAB 2: DRAFTING & SCRUTINY LAB (P06.07–P06.08, P06.13)            */}
      {/* ================================================================= */}
      {activeTab === 'drafting' && (
        <section className="space-y-6" aria-label="Drafting and Scrutiny Lab">
          {/* All 10 Template Families Registry (P06.07) */}
          <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-3">
            <h2 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
              Registered Criminal Pleading Template Families (All 10 P06.07 Families)
            </h2>
            <p className="text-xs text-[var(--ink-secondary)]">
              Edits apply strictly to your learner copy. Templates without reviewed originals display &ldquo;Educational content pending&rdquo; with open commissioning tasks.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
              {DRAFTING_TEMPLATE_FAMILIES.map((tpl) => {
                const selected = tpl.id === workingTemplateId;
                const isPending = tpl.availability === 'educational-content-pending';
                return (
                  <button
                    key={tpl.id}
                    type="button"
                    onClick={() => handleSelectTemplate(tpl.id)}
                    className={`text-left p-3 border text-xs space-y-1 transition-colors ${
                      selected
                        ? 'border-[var(--accent-burgundy)] bg-[var(--bg-canvas)]'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--accent-navy)]'
                    }`}
                  >
                    <span className="font-mono-legal text-[10px] uppercase text-[var(--link-color)] block">
                      {tpl.familyKey}
                    </span>
                    <span className="font-semibold text-[var(--ink-primary)] block leading-snug">
                      {language === 'pa' ? tpl.titlePa : tpl.title}
                    </span>
                    <span
                      className={`text-[10px] block ${
                        isPending ? 'text-[var(--accent-burgundy)]' : 'text-[var(--ink-muted)]'
                      }`}
                    >
                      {isPending ? 'Educational content pending' : `Fixture ${tpl.version}`}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Learner Copy Editor + Scrutiny Panel */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--border-hairline)]">
                <div>
                  <h3 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
                    {language === 'pa' ? currentTemplate.titlePa : currentTemplate.title}
                  </h3>
                  <p className="text-xs text-[var(--ink-muted)]">
                    Locality: {currentTemplate.locality} · Version: {currentTemplate.version}
                  </p>
                </div>
                <StatusIndicator
                  kind={
                    currentTemplate.availability === 'educational-content-pending'
                      ? 'pending'
                      : 'info'
                  }
                  label={
                    currentTemplate.availability === 'educational-content-pending'
                      ? 'Educational content pending'
                      : 'Private mechanics fixture'
                  }
                />
              </div>

              {currentTemplate.requiredFields.map((req) => (
                <div key={req.fieldId} className="space-y-1">
                  <label
                    htmlFor={`field-${req.fieldId}`}
                    className="block text-xs font-semibold text-[var(--ink-primary)]"
                  >
                    {req.label}
                  </label>
                  <input
                    id={`field-${req.fieldId}`}
                    type="text"
                    value={workingFields[req.fieldId] || ''}
                    onChange={(e) =>
                      setWorkingFields((prev) => ({ ...prev, [req.fieldId]: e.target.value }))
                    }
                    placeholder={req.placeholder}
                    className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
                  />
                </div>
              ))}

              <div className="space-y-1">
                <label
                  htmlFor="field-draftBody"
                  className="block text-xs font-semibold text-[var(--ink-primary)]"
                >
                  Pleading Paragraphs (References to Annexure A / B / C are validated automatically)
                </label>
                <textarea
                  id="field-draftBody"
                  rows={6}
                  value={workingBody}
                  onChange={(e) => setWorkingBody(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
                />
              </div>

              {/* Synthetic Attachments Selection (P06.08) */}
              <div className="space-y-2 pt-2 border-t border-[var(--border-hairline)]">
                <p className="text-xs font-semibold text-[var(--ink-primary)]">
                  Synthetic Training Attachments (Built-in Fictional Fixtures Only)
                </p>
                {SYNTHETIC_ATTACHMENTS.map((att) => {
                  const checked = workingAttachments.includes(att.id);
                  return (
                    <label
                      key={att.id}
                      className="flex items-start gap-2.5 p-2.5 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs cursor-pointer"
                    >
                      <input
                        id={`field-attachment-${att.id}`}
                        type="checkbox"
                        checked={checked}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setWorkingAttachments((prev) => Array.from(new Set([...prev, att.id])));
                          } else {
                            setWorkingAttachments((prev) => prev.filter((id) => id !== att.id));
                          }
                        }}
                        className="mt-0.5"
                      />
                      <span>
                        <strong className="text-[var(--ink-primary)]">{att.code}:</strong>{' '}
                        {language === 'pa' ? att.labelPa : att.label}
                        <span className="block text-[11px] text-[var(--ink-muted)]">
                          {att.description}
                        </span>
                      </span>
                    </label>
                  );
                })}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleSaveDraft}
                  className="px-4 py-2.5 text-xs font-semibold border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] hover:border-[var(--accent-navy)]"
                >
                  Save Incomplete Draft
                </button>
                <button
                  type="button"
                  onClick={handleSubmitForScrutiny}
                  className="px-5 py-2.5 text-xs font-semibold bg-[var(--accent-burgundy)] text-white hover:bg-[var(--accent-burgundy-hover)]"
                >
                  {activeBranch.activeObjection && !activeBranch.activeObjection.resolvedInRevision
                    ? 'Resubmit Cured Application (rev-2)'
                    : 'Submit to Filing Counter for Scrutiny'}
                </button>
              </div>

              {/* Real Client Uploads Strictly Excluded (P06.13) */}
              <div className="p-3.5 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] space-y-2 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-[var(--ink-primary)] inline-flex items-center gap-1.5">
                    <ShieldAlert className="w-4 h-4 text-[var(--accent-burgundy)]" aria-hidden="true" />
                    Real Client Uploads Prohibited (P06.13)
                  </span>
                  <button
                    type="button"
                    onClick={() => void handleTestRealFileRejection('harmless-test-substitute.pdf')}
                    className="inline-flex items-center gap-1 px-2.5 py-1 border border-[var(--border-hairline)] text-[11px] text-[var(--ink-secondary)] hover:border-[var(--accent-burgundy)]"
                  >
                    <Upload className="w-3 h-3" aria-hidden="true" />
                    <span>Verify Server Upload Block</span>
                  </button>
                </div>
                <p className="text-[11px] text-[var(--ink-muted)]">
                  Do not upload real FIRs, client documents, or privileged records. Both UI and server API reject external uploads.
                </p>
                {uploadRejectionMsg && (
                  <p role="alert" className="text-[11px] font-medium text-[var(--accent-burgundy)]">
                    {uploadRejectionMsg}
                  </p>
                )}
              </div>
            </div>

            {/* Right Column: Scrutiny Objection, Validation Feedback, Index & Revision Diff */}
            <div className="lg:col-span-5 space-y-4">
              {/* Active Validation / Scrutiny Objection Card */}
              {(liveValidationIssues.length > 0 || activeBranch.activeObjection) && (
                <div
                  role="alert"
                  className="border border-[var(--accent-burgundy)] bg-[var(--bg-surface)] p-4 space-y-2.5 text-xs"
                >
                  <div className="flex items-center gap-2">
                    <FileWarning className="w-4 h-4 text-[var(--accent-burgundy)]" aria-hidden="true" />
                    <h3 className="font-semibold text-[var(--ink-primary)]">
                      {activeBranch.activeObjection?.resolvedInRevision
                        ? `Scrutiny Objection Resolved in rev-${activeBranch.activeObjection.resolvedInRevision} (Original Defect Preserved)`
                        : 'Filing Counter Scrutiny Objection Raised'}
                    </h3>
                  </div>

                  {liveValidationIssues.length > 0 && (
                    <ul className="space-y-1.5 text-[var(--ink-secondary)]">
                      {liveValidationIssues.map((iss, idx) => (
                        <li key={`${iss.code}-${idx}`} className="flex items-start gap-1.5">
                          <AlertTriangle className="w-3.5 h-3.5 text-[var(--accent-burgundy)] shrink-0 mt-0.5" aria-hidden="true" />
                          <span>
                            <strong>[{iss.code}]</strong>{' '}
                            {language === 'pa' ? iss.messagePa : iss.message}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {activeBranch.activeObjection?.resolvedInRevision && (
                    <div className="pt-2 border-t border-[var(--border-hairline)] flex items-center justify-between gap-2">
                      <span className="text-[var(--ink-primary)] inline-flex items-center gap-1 font-medium">
                        <CheckCircle2 className="w-4 h-4 text-[var(--accent-navy)]" aria-hidden="true" />
                        Cured &amp; Accepted for Hearing
                      </span>
                      <button
                        type="button"
                        onClick={() => setActiveTab('courtroom')}
                        className="px-3 py-1 bg-[var(--accent-navy)] text-white font-semibold"
                      >
                        Proceed to Virtual Courtroom →
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* Regenerated Document Index (P06.08) */}
              <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 space-y-2.5 text-xs">
                <h3 className="font-semibold uppercase tracking-wider text-[var(--ink-primary)]">
                  Regenerated Document Index
                </h3>
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[var(--border-hairline)] text-[var(--ink-muted)]">
                      <th className="py-1.5 pr-2">Sr.</th>
                      <th className="py-1.5 pr-2">Document</th>
                      <th className="py-1.5 pr-2">Rev</th>
                      <th className="py-1.5">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border-hairline)]">
                    {liveDocIndex.map((row) => (
                      <tr key={row.srNo}>
                        <td className="py-1.5 pr-2 font-mono-legal">{row.srNo}</td>
                        <td className="py-1.5 pr-2 text-[var(--ink-primary)]">{row.annexureCode}</td>
                        <td className="py-1.5 pr-2 font-mono-legal">{row.revisionLabel}</td>
                        <td
                          className={`py-1.5 font-medium ${
                            row.status === 'missing-referenced'
                              ? 'text-[var(--accent-burgundy)]'
                              : 'text-[var(--ink-secondary)]'
                          }`}
                        >
                          {row.status === 'missing-referenced' ? 'MISSING' : row.pageRangeLabel}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Submitted Revision History & Diff (T06-01: rev-1 keeps defect, rev-2 resolves it) */}
              <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 space-y-2.5 text-xs">
                <h3 className="font-semibold uppercase tracking-wider text-[var(--ink-primary)]">
                  Distinguishable Submission Revisions ({activeBranch.submittedRevisions.length})
                </h3>
                {activeBranch.submittedRevisions.length === 0 ? (
                  <p className="text-[var(--ink-muted)]">
                    No filing submitted yet. Tip: Click &ldquo;Submit to Filing Counter for Scrutiny&rdquo; with Annexure A unchecked first to observe how rev-1 records the scrutiny objection, then attach Annexure A and resubmit rev-2.
                  </p>
                ) : (
                  <ul className="divide-y divide-[var(--border-hairline)]">
                    {activeBranch.submittedRevisions.map((rev) => (
                      <li key={rev.revisionNumber} className="py-2.5 space-y-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono-legal font-semibold text-[var(--ink-primary)]">
                            {rev.revisionLabel}
                          </span>
                          <span
                            className={`font-semibold ${
                              rev.scrutinyOutcome === 'accepted'
                                ? 'text-[var(--accent-navy)]'
                                : 'text-[var(--accent-burgundy)]'
                            }`}
                          >
                            {rev.scrutinyOutcome === 'accepted'
                              ? 'Accepted for Hearing'
                              : `Objection Raised (${rev.validationIssues.length})`}
                          </span>
                        </div>
                        <p className="text-[11px] text-[var(--ink-muted)]">
                          Attachments: {rev.attachedIds.length > 0 ? rev.attachedIds.join(', ') : 'None'}
                        </p>
                        {rev.objectionSummary && (
                          <p className="text-[11px] text-[var(--accent-burgundy)]">
                            Preserved Defect: {rev.objectionSummary}
                          </p>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ================================================================= */}
      {/* TAB 3: VIRTUAL COURTROOM (P06.09–P06.10 — SERVER EVALUATED)       */}
      {/* ================================================================= */}
      {activeTab === 'courtroom' && (
        <section className="space-y-6" aria-label="Virtual Courtroom">
          <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-4">
            <div>
              <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
                Virtual Courtroom — 8 Criminal Litigation Events (Server-Evaluated Rubrics)
              </h2>
              <p className="text-xs text-[var(--ink-secondary)] mt-1">
                Every submission is evaluated on the server against a pinned scenario and rubric revision. Answer keys and unreleased branches are never sent to the browser.
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {courtroomEvents.map((ev) => (
                <button
                  key={ev.eventId}
                  type="button"
                  aria-pressed={selectedEventId === ev.eventId}
                  onClick={() => {
                    setSelectedEventId(ev.eventId);
                    setSelectedChoiceId('');
                  }}
                  className={`px-3 py-1.5 text-xs font-medium capitalize ${
                    selectedEventId === ev.eventId
                      ? 'bg-[var(--accent-navy)] text-white'
                      : 'border border-[var(--border-hairline)] text-[var(--ink-secondary)]'
                  }`}
                >
                  {ev.eventId.replace(/-/g, ' ')}
                </button>
              ))}
            </div>

            {courtroomError && (
              <p role="alert" className="text-xs text-[var(--accent-burgundy)] font-medium">
                {courtroomError}
              </p>
            )}

            {selectedCourtroomEvent && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 pt-2">
                <div className="lg:col-span-7 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 space-y-4">
                  <div className="space-y-1">
                    <p className="font-mono-legal text-[11px] text-[var(--link-color)]">
                      Role: {selectedCourtroomEvent.activeRole} · {selectedCourtroomEvent.forum} ·{' '}
                      {selectedCourtroomEvent.scenarioRevision} / {selectedCourtroomEvent.rubricRevision}
                    </p>
                    <h3 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
                      {language === 'pa'
                        ? selectedCourtroomEvent.titlePa
                        : selectedCourtroomEvent.titleEn}
                    </h3>
                    <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                      {selectedCourtroomEvent.issueSummary}
                    </p>
                  </div>

                  <div className="text-xs space-y-1">
                    <p className="font-semibold text-[var(--ink-primary)]">Available Fictional Record:</p>
                    <ul className="list-disc pl-4 text-[var(--ink-secondary)] space-y-0.5">
                      {selectedCourtroomEvent.availableRecord.map((rec) => (
                        <li key={rec}>{rec}</li>
                      ))}
                    </ul>
                  </div>

                  <fieldset className="space-y-2">
                    <legend className="text-xs font-semibold text-[var(--ink-primary)] mb-1">
                      Select Your Courtroom Submission / Action:
                    </legend>
                    {selectedCourtroomEvent.choices.map((ch) => (
                      <label
                        key={ch.choiceId}
                        className={`block p-3 border text-xs cursor-pointer transition-colors ${
                          selectedChoiceId === ch.choiceId
                            ? 'border-[var(--accent-burgundy)] bg-[var(--bg-surface)]'
                            : 'border-[var(--border-hairline)] bg-[var(--bg-surface)]/50'
                        }`}
                      >
                        <div className="flex items-start gap-2">
                          <input
                            type="radio"
                            name="courtroom-choice"
                            value={ch.choiceId}
                            checked={selectedChoiceId === ch.choiceId}
                            onChange={() => setSelectedChoiceId(ch.choiceId)}
                            className="mt-0.5"
                          />
                          <div>
                            <span className="font-medium text-[var(--ink-primary)] block">
                              {ch.label}
                            </span>
                            <span className="font-mono-legal text-[11px] text-[var(--ink-muted)]">
                              {ch.statuteCue}
                            </span>
                          </div>
                        </div>
                      </label>
                    ))}
                  </fieldset>

                  <button
                    type="button"
                    disabled={!selectedChoiceId || evaluating}
                    onClick={() => void handleEvaluateCourtroomChoice()}
                    className="px-5 py-2.5 text-xs font-semibold bg-[var(--accent-burgundy)] text-white disabled:opacity-50"
                  >
                    {evaluating
                      ? 'Evaluating on Server...'
                      : 'Submit Courtroom Action & Record Simulated Order'}
                  </button>
                </div>

                {/* Authorised Server Feedback & Latest Order */}
                <div className="lg:col-span-5 space-y-4">
                  <div className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 space-y-3 text-xs">
                    <h3 className="font-semibold uppercase tracking-wider text-[var(--ink-primary)]">
                      Authorised Server Feedback ({activeBranch.courtroomEvaluations.length} evaluated)
                    </h3>
                    {activeBranch.courtroomEvaluations.length === 0 ? (
                      <p className="text-[var(--ink-muted)]">
                        Choose an action and submit to receive structured feedback on record use, reasoning, and remaining uncertainty, plus a simulated Zimni order.
                      </p>
                    ) : (
                      (() => {
                        const latestEval =
                          activeBranch.courtroomEvaluations[
                            activeBranch.courtroomEvaluations.length - 1
                          ];
                        return (
                          <div className="space-y-2.5">
                            <StatusIndicator
                              kind={latestEval.status === 'acceptable' ? 'available' : 'pending'}
                              label={
                                latestEval.status === 'acceptable'
                                  ? 'Acceptable Courtroom Submission'
                                  : 'Needs Procedural Refinement'
                              }
                            />
                            <p className="text-[var(--ink-secondary)]">
                              <strong className="text-[var(--ink-primary)]">Record Use:</strong>{' '}
                              {latestEval.recordUseFeedback}
                            </p>
                            <p className="text-[var(--ink-secondary)]">
                              <strong className="text-[var(--ink-primary)]">Legal Reasoning:</strong>{' '}
                              {latestEval.reasoningFeedback}
                            </p>
                            <p className="text-[var(--ink-secondary)]">
                              <strong className="text-[var(--ink-primary)]">
                                Remaining Uncertainty:
                              </strong>{' '}
                              {latestEval.remainingUncertainty}
                            </p>
                            <button
                              type="button"
                              onClick={() => setActiveTab('hearing-desk')}
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[var(--accent-navy)] text-white font-semibold"
                            >
                              <span>Open Next-Hearing Preparation Desk</span>
                              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        );
                      })()
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* ================================================================= */}
      {/* TAB 4: NEXT-HEARING PREPARATION DESK & PRINTABLE SHEET (P06.11–13)*/}
      {/* ================================================================= */}
      {activeTab === 'hearing-desk' && (
        <section className="space-y-6" aria-label="Next-Hearing Preparation Desk">
          <div className="border border-[var(--border-ornamental)] bg-[var(--bg-surface)] p-6 space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-[var(--border-hairline)]">
              <div>
                <p className="font-mono-legal text-xs text-[var(--link-color)]">
                  Educational Preparation Sheet · {CANONICAL_FICTIONAL_MATTER.matterId} ·{' '}
                  {CANONICAL_FICTIONAL_MATTER.matterRevision} · Generated {generatedDateLabel} ·
                  Theme: {theme}
                </p>
                <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)] mt-1">
                  Next-Hearing Preparation Desk (Derived Live From Active Branch)
                </h2>
              </div>
              <button
                type="button"
                onClick={() => typeof window !== 'undefined' && window.print()}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold bg-[var(--accent-navy)] text-white print:hidden"
              >
                <Printer className="w-4 h-4" aria-hidden="true" />
                <span>Print / Export Educational Sheet</span>
              </button>
            </div>
            <div className="border border-[var(--accent-burgundy)] bg-[var(--bg-canvas)] p-3 text-xs space-y-1">
              <p className="font-mono-legal font-semibold text-[var(--accent-burgundy)]">
                Legal-Verification Export Gate: filingReady={String(exportReadiness.filingReady)} · requiresAdvocateVerification={String(exportReadiness.requiresAdvocateVerification)}
              </p>
              <p className="text-[var(--ink-secondary)]">{exportReadiness.disclaimer}</p>
            </div>

            {/* Latest Order, Communication, Compliance & Next Date (Never Fabricated!) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 space-y-2">
                <h3 className="font-semibold uppercase tracking-wider text-[var(--ink-primary)]">
                  Latest Simulated Order &amp; Separate Compliance Status
                </h3>
                {activeBranch.latestOrder ? (
                  <>
                    <p className="font-mono-legal text-[var(--link-color)]">
                      Order Ref: {activeBranch.latestOrder.orderReference} ·{' '}
                      {activeBranch.latestOrder.presidingForum}
                    </p>
                    <p className="text-[var(--ink-secondary)] leading-relaxed">
                      {language === 'pa'
                        ? activeBranch.latestOrder.orderSummaryPa
                        : activeBranch.latestOrder.orderSummary}
                    </p>
                    <div className="grid grid-cols-3 gap-2 pt-2 border-t border-[var(--border-hairline)] text-[11px]">
                      <div>
                        <span className="text-[var(--ink-muted)] block">1. Order</span>
                        <span className="font-semibold text-[var(--ink-primary)]">Dictated</span>
                      </div>
                      <div>
                        <span className="text-[var(--ink-muted)] block">2. Communication</span>
                        <span className="font-semibold text-[var(--ink-primary)]">
                          {activeBranch.latestOrder.communicationStatus}
                        </span>
                      </div>
                      <div>
                        <span className="text-[var(--ink-muted)] block">3. Actual Compliance</span>
                        <span className="font-semibold text-[var(--accent-burgundy)]">
                          {activeBranch.latestOrder.complianceStatus}
                        </span>
                      </div>
                    </div>
                  </>
                ) : (
                  <p className="text-[var(--ink-muted)]">
                    No simulated order exists on this branch yet. (Rejection or unargued filings never fabricate an order.)
                  </p>
                )}
              </div>

              <div className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 space-y-2">
                <h3 className="font-semibold uppercase tracking-wider text-[var(--ink-primary)]">
                  Next Hearing Event &amp; Date Status
                </h3>
                <p className="text-[var(--ink-primary)] font-medium">
                  Next Hearing Date:{' '}
                  {activeBranch.latestOrder?.nextHearingDate
                    ? activeBranch.latestOrder.nextHearingDate
                    : 'Not supplied — verify independently from official Zimni / eCourts cause list (never fabricated).'}
                </p>
                <p className="text-[var(--ink-secondary)]">
                  <strong>Unresolved Defects:</strong>{' '}
                  {activeBranch.activeObjection && !activeBranch.activeObjection.resolvedInRevision
                    ? `${activeBranch.activeObjection.defects.length} open scrutiny defect(s) remaining.`
                    : activeBranch.rejectionReason
                      ? `Filing returned rejected: ${activeBranch.rejectionReason}`
                      : activeBranch.referralDestination
                        ? `Referred to ${activeBranch.referralDestination} — verify receipt.`
                        : 'Zero open filing scrutiny defects.'}
                </p>
              </div>
            </div>

            {/* Confirmed vs Disputed Issues & Evidence Summary */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              <div className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 space-y-1.5">
                <h3 className="font-semibold text-[var(--ink-primary)]">Confirmed Issues</h3>
                <ul className="list-disc pl-4 space-y-1 text-[var(--ink-secondary)]">
                  {activeBranch.confirmedIssues.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
              <div className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 space-y-1.5">
                <h3 className="font-semibold text-[var(--ink-primary)]">Disputed Issues</h3>
                <ul className="list-disc pl-4 space-y-1 text-[var(--ink-secondary)]">
                  {activeBranch.disputedIssues.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
              <div className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 space-y-1.5">
                <h3 className="font-semibold text-[var(--ink-primary)]">Evidence &amp; Index</h3>
                <ul className="list-disc pl-4 space-y-1 text-[var(--ink-secondary)]">
                  {activeBranch.evidenceSummary.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Outstanding Tasks (Never Auto-Completed) */}
            <div className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 space-y-3 text-xs">
              <h3 className="font-semibold uppercase tracking-wider text-[var(--ink-primary)]">
                Next-Hearing Action Tasks (Manual Learner Verification Only)
              </h3>
              <ul className="divide-y divide-[var(--border-hairline)]">
                {activeBranch.tasks.map((task) => (
                  <li
                    key={task.id}
                    className="py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <div>
                      <p className="font-medium text-[var(--ink-primary)]">
                        {language === 'pa' ? task.titlePa : task.title}
                      </p>
                      <p className="text-[11px] text-[var(--ink-muted)]">
                        Owner: {task.ownerRole} · Supporting Doc: {task.supportingDocRef}
                      </p>
                    </div>
                    <select
                      aria-label={`Status for ${task.title}`}
                      value={task.status}
                      onChange={(e) =>
                        runOperation({
                          operationId: `task-${task.id}-${Date.now()}`,
                          type: 'toggle-task',
                          payload: {
                            taskId: task.id,
                            taskStatus: e.target.value as 'pending' | 'in-progress' | 'done',
                          },
                        })
                      }
                      className="px-2.5 py-1 border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs print:border-0"
                    >
                      <option value="pending">Pending</option>
                      <option value="in-progress">In Progress</option>
                      <option value="done">Verified Done</option>
                    </select>
                  </li>
                ))}
              </ul>
            </div>

            {/* Mandatory Educational & Non-Affiliation Notices for Printouts (P06.12–P06.13) */}
            <footer className="p-4 border-t-2 border-[var(--border-ornamental)] bg-[var(--bg-canvas)] text-[11px] text-[var(--ink-muted)] space-y-1">
              <p>
                <strong className="text-[var(--ink-primary)]">Educational Use Notice:</strong>{' '}
                {CANONICAL_FICTIONAL_MATTER.disclaimers.educationalUse}
              </p>
              <p>
                <strong className="text-[var(--ink-primary)]">Independent Local Verification:</strong>{' '}
                {CANONICAL_FICTIONAL_MATTER.disclaimers.localVerification}
              </p>
              <p>
                <strong className="text-[var(--ink-primary)]">No Advocate–Client Relationship:</strong>{' '}
                {CANONICAL_FICTIONAL_MATTER.disclaimers.noAdvocateClient}
              </p>
              <p>
                <strong className="text-[var(--ink-primary)]">Non-Affiliation &amp; Print Hygiene:</strong>{' '}
                {CANONICAL_FICTIONAL_MATTER.disclaimers.nonAffiliation} Private notes, hidden feedback, and server answer keys are omitted from this export. Previously downloaded copies cannot be recalled after source withdrawal.
              </p>
            </footer>
          </div>
        </section>
      )}

      {/* ================================================================= */}
      {/* TAB 5: LOCALITY PROFILES & VISIT PLANNER (P06.05–P06.06)          */}
      {/* ================================================================= */}
      {activeTab === 'localities' && (
        <section className="space-y-6" aria-label="Punjab Locality Profiles and Visit Planner">
          <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
                  Punjab Court Locality Profiles &amp; Visit Planner
                </h2>
                <p className="text-xs text-[var(--ink-secondary)] mt-1">
                  Separate verified profiles for Sangrur District Courts, Sunam Court Complex, and Punjab &amp; Haryana High Court. Sunam practices are NEVER inferred from Sangrur; unverified counters stay &ldquo;Pending local verification&rdquo;.
                </p>
              </div>
              <label className="inline-flex items-center gap-2 text-xs text-[var(--ink-secondary)] print:hidden">
                <input
                  type="checkbox"
                  checked={hideWithdrawnInView}
                  onChange={(e) => setHideWithdrawnInView(e.target.checked)}
                />
                <span>Hide Owner-Withdrawn Facts (Print View Behaviour)</span>
              </label>
            </div>

            <div className="flex flex-wrap gap-2 print:hidden">
              {localityProfiles.map((loc) => (
                <button
                  key={loc.id}
                  type="button"
                  aria-pressed={activeLocalityId === loc.id}
                  onClick={() => setActiveLocalityId(loc.id)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold ${
                    activeLocalityId === loc.id
                      ? 'bg-[var(--accent-navy)] text-white'
                      : 'border border-[var(--border-hairline)] text-[var(--ink-secondary)]'
                  }`}
                >
                  <Building2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{language === 'pa' ? loc.namePa : loc.name}</span>
                </button>
              ))}
            </div>

            {/* Official vs Fictional Date Separation Notice */}
            <div className="p-3.5 border-l-2 border-[var(--accent-burgundy)] bg-[var(--bg-canvas)] text-xs text-[var(--ink-secondary)]">
              <strong className="text-[var(--ink-primary)]">
                Official Court Calendars vs Fictional Practice Dates:
              </strong>{' '}
              Always verify real hearing dates and holidays on the official portals below. Practice matter{' '}
              <span className="font-mono-legal">{CANONICAL_FICTIONAL_MATTER.matterId}</span> uses synthetic training dates only.
            </div>

            {/* Selected Locality Card */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[var(--border-hairline)]">
                <div>
                  <h3 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
                    {language === 'pa'
                      ? selectedLocality.namePa
                      : language === 'hi'
                        ? selectedLocality.nameHi
                        : selectedLocality.name}
                  </h3>
                  <p className="text-xs text-[var(--ink-secondary)] mt-0.5">
                    {selectedLocality.jurisdictionSummary}
                  </p>
                </div>
                <a
                  href={selectedLocality.officialPortalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold border border-[var(--border-hairline)] text-[var(--link-color)] hover:border-[var(--accent-burgundy)]"
                >
                  <span>{selectedLocality.officialPortalLabel}</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {selectedLocality.facts.map((fact) => (
                  <article
                    key={fact.factId}
                    className={`border p-4 space-y-2 text-xs ${
                      fact.status === 'withdrawn'
                        ? 'border-[var(--accent-burgundy)] bg-[var(--accent-burgundy)]/5 print:hidden'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)]'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono-legal text-[11px] uppercase text-[var(--link-color)]">
                        {fact.category} · {fact.factId}
                      </span>
                      <StatusIndicator
                        kind={
                          fact.status === 'verified-official-link'
                            ? 'available'
                            : fact.status === 'withdrawn'
                              ? 'pending'
                              : 'pending'
                        }
                        label={
                          fact.status === 'verified-official-link'
                            ? 'Official Link Verified'
                            : fact.status === 'withdrawn'
                              ? 'Withdrawn by Owner'
                              : 'Pending local verification'
                        }
                      />
                    </div>
                    <h4 className="font-semibold text-sm text-[var(--ink-primary)]">
                      {language === 'pa' ? fact.titlePa : fact.title}
                    </h4>
                    <p className="text-[var(--ink-secondary)] leading-relaxed">{fact.detail}</p>
                    {fact.status === 'withdrawn' && fact.withdrawalReason && (
                      <p className="text-[var(--accent-burgundy)] font-medium">
                        Withdrawal Reason: {fact.withdrawalReason}
                      </p>
                    )}
                    <div className="pt-2 border-t border-[var(--border-hairline)] text-[11px] text-[var(--ink-muted)] space-y-0.5">
                      <p>Issuing Body: {fact.issuingBody}</p>
                      <p>
                        Scope: {fact.scope} · Last Checked:{' '}
                        {fact.lastSuccessfulCheck || 'Not yet verified on site'}
                      </p>
                      <p>Reviewer: {fact.reviewer}</p>
                    </div>
                  </article>
                ))}
              </div>

              <div className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 space-y-2 text-xs">
                <h4 className="font-semibold text-[var(--ink-primary)] inline-flex items-center gap-1.5">
                  <Scale className="w-4 h-4 text-[var(--link-color)]" aria-hidden="true" />
                  <span>Court Visit Planner Checklist ({selectedLocality.name})</span>
                </h4>
                <ul className="list-disc pl-4 space-y-1 text-[var(--ink-secondary)]">
                  {selectedLocality.visitPlannerChecklist.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
