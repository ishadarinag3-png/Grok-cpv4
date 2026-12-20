'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  FolderKanban,
  Users,
  Layers,
  ShieldAlert,
  Lock,
  BookOpen,
  Search,
  FileSignature,
  CalendarDays,
  FileText,
  Plus,
  CheckCircle2,
  AlertTriangle,
  Sliders,
} from 'lucide-react';
import { useAcademy } from '@/components/AcademyProvider';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import {
  COMMERCIAL_SAFETY_POLICY,
  DEFAULT_COMMERCIAL_TIERS,
  SEEDED_CHAMBER_MEMBERS,
  SEEDED_CHAMBER_TASKS,
  SEEDED_RESEARCH_FOLDERS,
  compilePrintableResearchBrief,
  createChamberDelegationTask,
  createResearchFolder,
  formatChamberText,
  type ChamberDelegationTask,
  type ChamberTaskPriority,
  type CommercialTierConfig,
  type CommercialTierId,
  type PrintableResearchBrief,
  type ResearchFolder,
} from '@/lib/chamber-workspace';
import type { LanguageMode } from '@/lib/legal-data';

type ActiveTab = 'folders' | 'chamber' | 'tiers';

const LANG_OPTIONS: Array<{ id: LanguageMode; label: string }> = [
  { id: 'en', label: 'EN' },
  { id: 'pa', label: 'ਪੰਜਾਬੀ' },
  { id: 'hi', label: 'हिन्दी' },
  { id: 'bilingual', label: 'EN+PA' },
];

export function ChamberWorkspaceClient() {
  const { language: academyLanguage } = useAcademy();
  const [localLanguage, setLocalLanguage] = useState<LanguageMode | null>(null);
  const lang: LanguageMode = localLanguage ?? academyLanguage;

  const [activeTab, setActiveTab] = useState<ActiveTab>('folders');

  // Phase 45 — Research Folders & Printable Brief Builder state
  const [folders, setFolders] = useState<ResearchFolder[]>(SEEDED_RESEARCH_FOLDERS);
  const [selectedFolderId, setSelectedFolderId] = useState<string>(SEEDED_RESEARCH_FOLDERS[0].id);
  const [newFolderName, setNewFolderName] = useState<string>('');
  const [newFolderCourt, setNewFolderCourt] = useState<string>('Sangrur Sessions Court (Demo)');
  const [folderFeedback, setFolderFeedback] = useState<{ kind: 'ok' | 'err'; message: string } | null>(null);
  const [practiceNote, setPracticeNote] = useState<string>('');
  const [compiledBrief, setCompiledBrief] = useState<PrintableResearchBrief | null>(null);
  const [briefLoading, setBriefLoading] = useState<boolean>(false);

  // Phase 61 — Synthetic Chamber Management state
  const [tasks, setTasks] = useState<ChamberDelegationTask[]>(SEEDED_CHAMBER_TASKS);
  const [newTaskTitle, setNewTaskTitle] = useState<string>('');
  const [newTaskMemberId, setNewTaskMemberId] = useState<string>(SEEDED_CHAMBER_MEMBERS[1].id);
  const [newTaskVenue, setNewTaskVenue] = useState<string>('Sessions Court, Sangrur (Synthetic)');
  const [newTaskPriority, setNewTaskPriority] = useState<ChamberTaskPriority>('medium');
  const [taskFeedback, setTaskFeedback] = useState<{ kind: 'ok' | 'err'; message: string } | null>(null);

  // Phase 64 — Owner-Configurable 5-Tier Entitlements state
  const [tiers, setTiers] = useState<CommercialTierConfig[]>(DEFAULT_COMMERCIAL_TIERS);
  const [selectedTierId, setSelectedTierId] = useState<CommercialTierId>('advocate');
  const [editPrice, setEditPrice] = useState<string>('299');
  const [editTemplates, setEditTemplates] = useState<string>('30');
  const [editMockCredits, setEditMockCredits] = useState<string>('200');
  const [tierValidationMsg, setTierValidationMsg] = useState<{ kind: 'ok' | 'err'; message: string } | null>(null);
  const [tierValidating, setTierValidating] = useState<boolean>(false);

  const selectedFolder = useMemo(
    () => folders.find((f) => f.id === selectedFolderId) ?? folders[0],
    [folders, selectedFolderId]
  );

  const selectedTier = useMemo(
    () => tiers.find((t) => t.id === selectedTierId) ?? tiers[0],
    [tiers, selectedTierId]
  );

  function handleSelectTier(tier: CommercialTierConfig) {
    setSelectedTierId(tier.id);
    setEditPrice(String(tier.monthlyPriceInr));
    setEditTemplates(String(tier.draftingTemplatesQuota));
    setEditMockCredits(String(tier.mockAiCreditsPerMonth));
    setTierValidationMsg(null);
  }

  function handleCreateFolder(e: React.FormEvent) {
    e.preventDefault();
    const res = createResearchFolder({
      nameEn: newFolderName,
      courtFocusEn: newFolderCourt,
      containsConfidentialClientData: false,
    });
    if (!res.ok) {
      setFolderFeedback({ kind: 'err', message: res.error });
      return;
    }
    setFolders((prev) => [res.folder, ...prev]);
    setSelectedFolderId(res.folder.id);
    setNewFolderName('');
    setCompiledBrief(null);
    setFolderFeedback({
      kind: 'ok',
      message: `Created non-sensitive research folder "${res.folder.name.en}" (session memory only; confidential client notes blocked from unencrypted localStorage).`,
    });
  }

  async function handleCompileBrief() {
    setBriefLoading(true);
    setFolderFeedback(null);
    try {
      const isSeeded = SEEDED_RESEARCH_FOLDERS.some((f) => f.id === selectedFolder.id);
      if (isSeeded) {
        const res = await fetch('/api/chamber-workspace', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            action: 'compile_brief',
            folderId: selectedFolder.id,
            language: lang,
            customPracticeNote: practiceNote,
          }),
        });
        const data = await res.json();
        if (res.ok && data.ok && data.brief) {
          setCompiledBrief(data.brief as PrintableResearchBrief);
          return;
        }
      }
      // Fallback for newly created custom folders in session memory
      const localBrief = compilePrintableResearchBrief(selectedFolder, {
        language: lang,
        customPracticeNote: practiceNote,
      });
      setCompiledBrief(localBrief);
    } catch {
      const localBrief = compilePrintableResearchBrief(selectedFolder, {
        language: lang,
        customPracticeNote: practiceNote,
      });
      setCompiledBrief(localBrief);
    } finally {
      setBriefLoading(false);
    }
  }

  function handleCreateTask(e: React.FormEvent) {
    e.preventDefault();
    const res = createChamberDelegationTask({
      titleEn: newTaskTitle,
      assignedMemberId: newTaskMemberId,
      courtVenueEn: newTaskVenue,
      linkedFolderId: selectedFolder.id,
      priority: newTaskPriority,
      containsRealClientPii: false,
    });
    if (!res.ok) {
      setTaskFeedback({ kind: 'err', message: res.error });
      return;
    }
    setTasks((prev) => [res.task, ...prev]);
    setNewTaskTitle('');
    setTaskFeedback({
      kind: 'ok',
      message: `Delegated synthetic chamber task "${res.task.title.en}" (no real client PII).`,
    });
  }

  function handleCycleTaskStatus(taskId: string) {
    setTasks((prev) =>
      prev.map((task) => {
        if (task.id !== taskId) return task;
        const nextStatus =
          task.status === 'pending'
            ? 'in_review'
            : task.status === 'in_review'
              ? 'completed'
              : 'pending';
        return { ...task, status: nextStatus };
      })
    );
  }

  async function handleValidateTier(attemptUnsafePayment = false) {
    setTierValidating(true);
    setTierValidationMsg(null);
    try {
      const res = await fetch('/api/chamber-workspace', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'validate_tier_config',
          config: {
            id: selectedTier.id,
            monthlyPriceInr: Number(editPrice),
            draftingTemplatesQuota: Number(editTemplates),
            courseBundlesIncluded: selectedTier.courseBundlesIncluded,
            mockAiCreditsPerMonth: Number(editMockCredits),
            institutionalAdminSeats: selectedTier.institutionalAdminSeats,
            paymentProcessingEnabled: attemptUnsafePayment,
            paidAiEnabled: false,
            realClientDataProcessingEnabled: false,
            paidClientReferralsAllowed: false,
            advocateAdvertisingAllowed: false,
          },
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        const msg = Array.isArray(data.errors) ? data.errors.join(' ') : data.error || 'Rejected by server guardrail.';
        setTierValidationMsg({ kind: 'err', message: `HTTP ${res.status} Guardrail Enforced: ${msg}` });
        return;
      }
      const updatedTier = data.tier as CommercialTierConfig;
      setTiers((prev) => prev.map((t) => (t.id === updatedTier.id ? updatedTier : t)));
      setTierValidationMsg({
        kind: 'ok',
        message: `Validated ${updatedTier.name.en} demo preview at ₹${updatedTier.monthlyPriceInr}/mo (Payments OFF · Paid AI OFF · BCI Rule 36 Locked).`,
      });
    } catch {
      setTierValidationMsg({ kind: 'err', message: 'Unable to reach server policy validator.' });
    } finally {
      setTierValidating(false);
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
      <Breadcrumbs
        parentHref="/"
        parentLabel="Academy Home"
        items={[
          { label: 'Home', href: '/' },
          { label: 'Chamber, Folders & Tiers (Phase 45/61/64)' },
        ]}
      />

      {/* Header & Language Switcher */}
      <section className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-900 text-amber-50">
                <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                {COMMERCIAL_SAFETY_POLICY.demoBadge}
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)]">
                Phase 45 · Phase 61 · Phase 64
              </span>
            </div>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[var(--ink-primary)] tracking-tight">
              {formatChamberText(
                {
                  en: 'Research Folders, Chamber Workspace & Owner-Configurable Tiers',
                  pa: 'ਖੋਜ ਫੋਲਡਰ, ਚੈਂਬਰ ਵਰਕਸਪੇਸ ਅਤੇ ਮਾਲਕ-ਸੰਰਚਨਾਯੋਗ ਟੀਅਰ',
                  hi: 'शोध फ़ोल्डर, चैंबर कार्यक्षेत्र एवं स्वामी-कॉन्फ़िगर करने योग्य टियर',
                },
                lang
              )}
            </h1>
            <p className="text-sm text-[var(--ink-secondary)] max-w-3xl">
              {formatChamberText(COMMERCIAL_SAFETY_POLICY.demoModeBanner, lang)}
            </p>
          </div>

          <div className="flex items-center gap-1.5 shrink-0" role="group" aria-label="Language switcher">
            {LANG_OPTIONS.map((opt) => {
              const active = lang === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setLocalLanguage(opt.id)}
                  className={`px-2.5 py-1.5 rounded-md text-xs font-semibold border transition-colors ${
                    active
                      ? 'bg-[var(--ink-primary)] text-[var(--bg-canvas)] border-[var(--ink-primary)]'
                      : 'bg-[var(--bg-canvas)] text-[var(--ink-primary)] border-[var(--border-hairline)] hover:bg-[var(--bg-elevated)]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Mandatory Guardrails Strip */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div className="rounded-lg border border-amber-800/30 bg-amber-50/80 dark:bg-amber-950/30 p-3 flex items-start gap-2.5 text-[var(--ink-primary)]">
            <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-amber-800 dark:text-amber-300" aria-hidden="true" />
            <span>{formatChamberText(COMMERCIAL_SAFETY_POLICY.bciRule36Notice, lang)}</span>
          </div>
          <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3 flex items-start gap-2.5 text-[var(--ink-primary)]">
            <Lock className="w-4 h-4 shrink-0 mt-0.5 text-[var(--accent-primary)]" aria-hidden="true" />
            <span>{formatChamberText(COMMERCIAL_SAFETY_POLICY.privacyNotice, lang)}</span>
          </div>
        </div>

        {/* Cross-Links to Connected CLPAV4 Modules */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <Link
            href="/law-comparison"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] hover:bg-[var(--bg-elevated)]"
          >
            <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
            Phase 41 Statutory Comparison
          </Link>
          <Link
            href="/judgment-search"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] hover:bg-[var(--bg-elevated)]"
          >
            <Search className="w-3.5 h-3.5" aria-hidden="true" />
            Phase 42 Judgment Search
          </Link>
          <Link
            href="/drafting-studio"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] hover:bg-[var(--bg-elevated)]"
          >
            <FileSignature className="w-3.5 h-3.5" aria-hidden="true" />
            Phase 56 Drafting Studio
          </Link>
          <Link
            href="/advocate-diary"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] hover:bg-[var(--bg-elevated)]"
          >
            <CalendarDays className="w-3.5 h-3.5" aria-hidden="true" />
            Phase 57 Advocate Diary
          </Link>
        </div>
      </section>

      {/* Primary Workspace Tabs */}
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Chamber workspace sections">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'folders'}
          onClick={() => setActiveTab('folders')}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold border transition-colors ${
            activeTab === 'folders'
              ? 'bg-[var(--ink-primary)] text-[var(--bg-canvas)] border-[var(--ink-primary)]'
              : 'bg-[var(--bg-surface)] text-[var(--ink-primary)] border-[var(--border-hairline)] hover:bg-[var(--bg-elevated)]'
          }`}
        >
          <FolderKanban className="w-4 h-4" aria-hidden="true" />
          Research Folders &amp; Briefs (Phase 45)
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'chamber'}
          onClick={() => setActiveTab('chamber')}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold border transition-colors ${
            activeTab === 'chamber'
              ? 'bg-[var(--ink-primary)] text-[var(--bg-canvas)] border-[var(--ink-primary)]'
              : 'bg-[var(--bg-surface)] text-[var(--ink-primary)] border-[var(--border-hairline)] hover:bg-[var(--bg-elevated)]'
          }`}
        >
          <Users className="w-4 h-4" aria-hidden="true" />
          Chamber Delegation (Phase 61)
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'tiers'}
          onClick={() => setActiveTab('tiers')}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold border transition-colors ${
            activeTab === 'tiers'
              ? 'bg-[var(--ink-primary)] text-[var(--bg-canvas)] border-[var(--ink-primary)]'
              : 'bg-[var(--bg-surface)] text-[var(--ink-primary)] border-[var(--border-hairline)] hover:bg-[var(--bg-elevated)]'
          }`}
        >
          <Layers className="w-4 h-4" aria-hidden="true" />
          5-Tier Entitlements (Phase 64)
        </button>
      </div>

      {/* TAB 1: PHASE 45 RESEARCH FOLDERS & PRINTABLE BRIEF BUILDER */}
      {activeTab === 'folders' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 space-y-3">
              <h2 className="font-serif text-lg font-bold text-[var(--ink-primary)]">
                Public Research Folders
              </h2>
              <div className="space-y-2">
                {folders.map((folder) => {
                  const isSelected = folder.id === selectedFolder.id;
                  return (
                    <button
                      key={folder.id}
                      type="button"
                      onClick={() => {
                        setSelectedFolderId(folder.id);
                        setCompiledBrief(null);
                      }}
                      className={`w-full text-left rounded-lg border p-3 transition-colors ${
                        isSelected
                          ? 'border-[var(--ink-primary)] bg-[var(--bg-elevated)]'
                          : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:bg-[var(--bg-elevated)]'
                      }`}
                    >
                      <div className="font-semibold text-sm text-[var(--ink-primary)]">
                        {formatChamberText(folder.name, lang)}
                      </div>
                      <div className="text-xs text-[var(--ink-muted)] mt-1">
                        {formatChamberText(folder.courtFocus, lang)} · {folder.bookmarks.length} bookmarks
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <form
              onSubmit={handleCreateFolder}
              className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 space-y-3"
            >
              <h3 className="font-serif text-base font-bold text-[var(--ink-primary)] flex items-center gap-2">
                <Plus className="w-4 h-4" aria-hidden="true" />
                Create Non-Sensitive Folder
              </h3>
              <div className="space-y-2">
                <label className="block text-xs font-medium text-[var(--ink-secondary)]">
                  Folder Title (Public Research Topic Only)
                  <input
                    type="text"
                    value={newFolderName}
                    onChange={(e) => setNewFolderName(e.target.value)}
                    placeholder="e.g., BNSS Remand Safeguards — Sunam"
                    className="mt-1 w-full rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2 text-sm text-[var(--ink-primary)]"
                    required
                  />
                </label>
                <label className="block text-xs font-medium text-[var(--ink-secondary)]">
                  Court Focus
                  <input
                    type="text"
                    value={newFolderCourt}
                    onChange={(e) => setNewFolderCourt(e.target.value)}
                    className="mt-1 w-full rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2 text-sm text-[var(--ink-primary)]"
                  />
                </label>
              </div>
              <button
                type="submit"
                className="w-full px-3 py-2 rounded-md text-xs font-semibold bg-[var(--ink-primary)] text-[var(--bg-canvas)] hover:opacity-90"
              >
                Add Non-Sensitive Folder
              </button>
              {folderFeedback && (
                <p
                  className={`text-xs rounded-md p-2.5 border ${
                    folderFeedback.kind === 'ok'
                      ? 'border-emerald-700/30 bg-emerald-50 text-emerald-900'
                      : 'border-red-700/30 bg-red-50 text-red-900'
                  }`}
                >
                  {folderFeedback.message}
                </p>
              )}
            </form>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-4">
              <div>
                <h2 className="font-serif text-xl font-bold text-[var(--ink-primary)]">
                  {formatChamberText(selectedFolder.name, lang)}
                </h2>
                <p className="text-sm text-[var(--ink-secondary)] mt-1">
                  {formatChamberText(selectedFolder.description, lang)}
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                  Linked Statutory &amp; Judgment Bookmarks
                </h3>
                {selectedFolder.bookmarks.length === 0 ? (
                  <p className="text-xs text-[var(--ink-muted)] italic">
                    No public bookmarks in this custom folder yet. Use Phase 41 or Phase 42 links above to explore references.
                  </p>
                ) : (
                  <ul className="space-y-2">
                    {selectedFolder.bookmarks.map((bm) => (
                      <li
                        key={bm.id}
                        className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
                      >
                        <div>
                          <div className="text-sm font-semibold text-[var(--ink-primary)]">
                            {formatChamberText(bm.title, lang)}
                          </div>
                          <div className="text-xs text-[var(--ink-muted)]">
                            {bm.citationOrRef} · Stage: {bm.editorialStage.toUpperCase()}
                          </div>
                        </div>
                        <Link
                          href={bm.href}
                          className="text-xs font-semibold underline text-[var(--accent-primary)] shrink-0"
                        >
                          Open Source
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="space-y-2 pt-2 border-t border-[var(--border-hairline)]">
                <label className="block text-xs font-semibold text-[var(--ink-secondary)]">
                  Session-Only Practice Note (Never Persisted to Unencrypted localStorage)
                  <textarea
                    rows={2}
                    value={practiceNote}
                    onChange={(e) => setPracticeNote(e.target.value)}
                    placeholder="Optional fictional practice reminder for printable brief preview..."
                    className="mt-1 w-full rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2 text-sm text-[var(--ink-primary)]"
                  />
                </label>
                <button
                  type="button"
                  onClick={handleCompileBrief}
                  disabled={briefLoading}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md text-xs font-semibold bg-[var(--ink-primary)] text-[var(--bg-canvas)] hover:opacity-90 disabled:opacity-60"
                >
                  <FileText className="w-4 h-4" aria-hidden="true" />
                  {briefLoading ? 'Compiling...' : 'Compile Printable Brief (Non-Filing-Ready)'}
                </button>
              </div>

              {compiledBrief && (
                <div className="rounded-lg border border-amber-800/40 bg-[var(--bg-canvas)] p-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-bold bg-red-900 text-red-50">
                      <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                      FILING-READY: FALSE
                    </span>
                    <span className="text-xs text-[var(--ink-muted)]">
                      Excluded Draft/Unverified: {compiledBrief.readiness.excludedUnverifiedIds.length}
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-amber-900 dark:text-amber-200">
                    {formatChamberText(compiledBrief.mandatoryBanner, lang)}
                  </p>
                  <pre className="text-xs whitespace-pre-wrap font-mono rounded border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3 text-[var(--ink-primary)] overflow-x-auto">
                    {compiledBrief.printableText}
                  </pre>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: PHASE 61 SYNTHETIC CHAMBER MANAGEMENT */}
      {activeTab === 'chamber' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {SEEDED_CHAMBER_MEMBERS.map((member) => (
              <div
                key={member.id}
                className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                    {member.permissionLevel.replace('_', ' ')}
                  </span>
                  <span className="text-[11px] px-2 py-0.5 rounded bg-[var(--bg-canvas)] border border-[var(--border-hairline)] text-[var(--ink-muted)]">
                    Synthetic
                  </span>
                </div>
                <h2 className="font-serif text-base font-bold text-[var(--ink-primary)]">
                  {formatChamberText(member.roleTitle, lang)}
                </h2>
                <p className="text-xs text-[var(--ink-secondary)]">
                  {formatChamberText(member.courtDesk, lang)}
                </p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-3">
              <h2 className="font-serif text-lg font-bold text-[var(--ink-primary)]">
                Synthetic Matter Delegation Queue (Zero Real Client PII)
              </h2>
              <div className="space-y-2.5">
                {tasks.map((task) => {
                  const member = SEEDED_CHAMBER_MEMBERS.find((m) => m.id === task.assignedMemberId);
                  return (
                    <div
                      key={task.id}
                      className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
                    >
                      <div className="space-y-1">
                        <div className="text-sm font-semibold text-[var(--ink-primary)]">
                          {formatChamberText(task.title, lang)}
                        </div>
                        <div className="text-xs text-[var(--ink-muted)]">
                          {member ? formatChamberText(member.roleTitle, lang) : task.assignedMemberId} ·{' '}
                          {formatChamberText(task.courtVenue, lang)} · {task.dueLabel}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCycleTaskStatus(task.id)}
                        className="px-3 py-1.5 rounded-md text-xs font-semibold border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:bg-[var(--bg-elevated)] shrink-0"
                      >
                        Status: {task.status.replace('_', ' ')}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            <form
              onSubmit={handleCreateTask}
              className="lg:col-span-5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-3"
            >
              <h3 className="font-serif text-base font-bold text-[var(--ink-primary)]">
                Assign Synthetic Chamber Task
              </h3>
              <label className="block text-xs font-medium text-[var(--ink-secondary)]">
                Task Description (Fictional Practice Only)
                <input
                  type="text"
                  value={newTaskTitle}
                  onChange={(e) => setNewTaskTitle(e.target.value)}
                  placeholder="e.g., Check BNSS 187 remand timeline for mock drill"
                  className="mt-1 w-full rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2 text-sm text-[var(--ink-primary)]"
                  required
                />
              </label>
              <label className="block text-xs font-medium text-[var(--ink-secondary)]">
                Assign To Role
                <select
                  value={newTaskMemberId}
                  onChange={(e) => setNewTaskMemberId(e.target.value)}
                  className="mt-1 w-full rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2 text-sm text-[var(--ink-primary)]"
                >
                  {SEEDED_CHAMBER_MEMBERS.map((m) => (
                    <option key={m.id} value={m.id}>
                      {formatChamberText(m.roleTitle, lang)}
                    </option>
                  ))}
                </select>
              </label>
              <div className="grid grid-cols-2 gap-2">
                <label className="block text-xs font-medium text-[var(--ink-secondary)]">
                  Court Venue
                  <input
                    type="text"
                    value={newTaskVenue}
                    onChange={(e) => setNewTaskVenue(e.target.value)}
                    className="mt-1 w-full rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 py-2 text-xs text-[var(--ink-primary)]"
                  />
                </label>
                <label className="block text-xs font-medium text-[var(--ink-secondary)]">
                  Priority
                  <select
                    value={newTaskPriority}
                    onChange={(e) => setNewTaskPriority(e.target.value as ChamberTaskPriority)}
                    className="mt-1 w-full rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 py-2 text-xs text-[var(--ink-primary)]"
                  >
                    <option value="high">High</option>
                    <option value="medium">Medium</option>
                    <option value="normal">Normal</option>
                  </select>
                </label>
              </div>
              <button
                type="submit"
                className="w-full px-3 py-2 rounded-md text-xs font-semibold bg-[var(--ink-primary)] text-[var(--bg-canvas)] hover:opacity-90"
              >
                Add Synthetic Task
              </button>
              {taskFeedback && (
                <p
                  className={`text-xs rounded-md p-2.5 border ${
                    taskFeedback.kind === 'ok'
                      ? 'border-emerald-700/30 bg-emerald-50 text-emerald-900'
                      : 'border-red-700/30 bg-red-50 text-red-900'
                  }`}
                >
                  {taskFeedback.message}
                </p>
              )}
            </form>
          </div>
        </div>
      )}

      {/* TAB 3: PHASE 64 OWNER-CONFIGURABLE 5-TIER ENTITLEMENTS */}
      {activeTab === 'tiers' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {tiers.map((tier) => {
              const isSelected = tier.id === selectedTier.id;
              return (
                <div
                  key={tier.id}
                  className={`rounded-xl border p-4 flex flex-col justify-between space-y-3 transition-colors ${
                    isSelected
                      ? 'border-[var(--ink-primary)] bg-[var(--bg-elevated)]'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-surface)]'
                  }`}
                >
                  <div className="space-y-2">
                    <span className="inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-amber-900 text-amber-50">
                      DEMO — NO PAYMENTS
                    </span>
                    <h2 className="font-serif text-lg font-bold text-[var(--ink-primary)]">
                      {formatChamberText(tier.name, lang)}
                    </h2>
                    <div className="text-xl font-bold text-[var(--ink-primary)]">
                      ₹{tier.monthlyPriceInr}
                      <span className="text-xs font-normal text-[var(--ink-muted)]"> / mo (preview)</span>
                    </div>
                    <p className="text-xs text-[var(--ink-secondary)]">
                      {formatChamberText(tier.tagline, lang)}
                    </p>
                    <ul className="text-xs text-[var(--ink-secondary)] space-y-1 pt-2 border-t border-[var(--border-hairline)]">
                      <li>Templates quota: {tier.draftingTemplatesQuota}</li>
                      <li>Course bundles: {tier.courseBundlesIncluded}</li>
                      <li>Mock AI credits: {tier.mockAiCreditsPerMonth}</li>
                      <li>Admin seats: {tier.institutionalAdminSeats}</li>
                    </ul>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleSelectTier(tier)}
                    className={`w-full px-3 py-1.5 rounded-md text-xs font-semibold border ${
                      isSelected
                        ? 'bg-[var(--ink-primary)] text-[var(--bg-canvas)] border-[var(--ink-primary)]'
                        : 'bg-[var(--bg-canvas)] text-[var(--ink-primary)] border-[var(--border-hairline)] hover:bg-[var(--bg-surface)]'
                    }`}
                  >
                    {isSelected ? 'Configuring Preview' : 'Configure Demo Tier'}
                  </button>
                </div>
              );
            })}
          </div>

          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-serif text-lg font-bold text-[var(--ink-primary)] flex items-center gap-2">
                <Sliders className="w-4 h-4" aria-hidden="true" />
                Owner-Configurable Entitlement Preview — {formatChamberText(selectedTier.name, lang)}
              </h3>
              <span className="text-xs font-semibold text-emerald-900 dark:text-emerald-200 inline-flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                Payments OFF · Paid AI OFF · BCI Rule 36 Locked
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <label className="block text-xs font-medium text-[var(--ink-secondary)]">
                Owner Demo Price (INR / month)
                <input
                  type="number"
                  min={0}
                  max={100000}
                  value={editPrice}
                  onChange={(e) => setEditPrice(e.target.value)}
                  className="mt-1 w-full rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2 text-sm text-[var(--ink-primary)]"
                />
              </label>
              <label className="block text-xs font-medium text-[var(--ink-secondary)]">
                Drafting Templates Quota
                <input
                  type="number"
                  min={0}
                  max={1000}
                  value={editTemplates}
                  onChange={(e) => setEditTemplates(e.target.value)}
                  className="mt-1 w-full rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2 text-sm text-[var(--ink-primary)]"
                />
              </label>
              <label className="block text-xs font-medium text-[var(--ink-secondary)]">
                Mock AI Practice Credits / Month
                <input
                  type="number"
                  min={0}
                  max={50000}
                  value={editMockCredits}
                  onChange={(e) => setEditMockCredits(e.target.value)}
                  className="mt-1 w-full rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2 text-sm text-[var(--ink-primary)]"
                />
              </label>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                disabled={tierValidating}
                onClick={() => handleValidateTier(false)}
                className="px-4 py-2 rounded-md text-xs font-semibold bg-[var(--ink-primary)] text-[var(--bg-canvas)] hover:opacity-90 disabled:opacity-60"
              >
                Validate Owner Demo Preview
              </button>
              <button
                type="button"
                disabled={tierValidating}
                onClick={() => handleValidateTier(true)}
                className="px-4 py-2 rounded-md text-xs font-semibold border border-red-800/50 bg-red-50 text-red-900 hover:bg-red-100 disabled:opacity-60"
              >
                Test Safety Lock (Attempt Enable Payments)
              </button>
            </div>

            {tierValidationMsg && (
              <p
                className={`text-xs rounded-md p-3 border ${
                  tierValidationMsg.kind === 'ok'
                    ? 'border-emerald-700/30 bg-emerald-50 text-emerald-900'
                    : 'border-red-700/30 bg-red-50 text-red-900'
                }`}
              >
                {tierValidationMsg.message}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
