'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  CalendarDays,
  Lock,
  Plus,
  CheckSquare,
  Square,
  Clock,
  Scale,
  ArrowRight,
  AlertTriangle,
  History,
  ListTodo,
  Building2,
} from 'lucide-react';
import { useAcademy } from '@/components/AcademyProvider';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { StatusIndicator } from '@/components/ui/StatusIndicator';
import {
  DIARY_COURT_FORUMS,
  PRACTICE_TASK_DISCLAIMER,
  SEEDED_DIARY_MATTERS,
  addPracticeTask,
  assertDiaryStorageSafety,
  createSyntheticDiaryMatter,
  formatLocalizedField,
  getLinkedStatutoryMapping,
  getLocalizedDiaryStrings,
  groupMattersForCauseList,
  recordMatterAdjournment,
  togglePracticeTask,
  type DiaryCourtForumId,
  type DiaryMatterStatus,
  type PracticeTaskCategory,
  type SyntheticDiaryMatter,
} from '@/lib/advocate-diary';
import { STATUTORY_MAPPINGS, getLocalizedMappingText } from '@/lib/statutory-comparison';
import type { LanguageMode } from '@/lib/legal-data';

const REFERENCE_TODAY = '2026-12-20';

type CauseBucketFilter = 'all' | 'overdue' | 'today' | 'upcoming';

const LANG_OPTIONS: Array<{ id: LanguageMode; label: string }> = [
  { id: 'en', label: 'EN' },
  { id: 'pa', label: 'ਪੰਜਾਬੀ' },
  { id: 'hi', label: 'हिन्दी' },
  { id: 'bilingual', label: 'EN+PA' },
];

export function AdvocateDiaryClient() {
  const { language, setLanguage } = useAcademy();
  const copy = useMemo(() => getLocalizedDiaryStrings(language), [language]);
  const storagePolicy = useMemo(() => assertDiaryStorageSafety(), []);

  // Memory-only synthetic practice state — NEVER written to unencrypted localStorage
  const [matters, setMatters] = useState<SyntheticDiaryMatter[]>(SEEDED_DIARY_MATTERS);
  const [selectedMatterId, setSelectedMatterId] = useState<string>(SEEDED_DIARY_MATTERS[0]?.id || '');

  // Filters
  const [forumFilter, setForumFilter] = useState<DiaryCourtForumId | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<DiaryMatterStatus | 'all'>('all');
  const [bucketFilter, setBucketFilter] = useState<CauseBucketFilter>('all');

  // Add Fictional Practice Matter form state
  const [showAddMatter, setShowAddMatter] = useState(false);
  const [newRef, setNewRef] = useState('SYN-CNR-PBSG01-000555-2026');
  const [newTitle, setNewTitle] = useState('');
  const [newForum, setNewForum] = useState<DiaryCourtForumId>('sangrur-sessions');
  const [newStage, setNewStage] = useState('Bail Arguments (Synthetic)');
  const [newDate, setNewDate] = useState('2026-12-28');
  const [newStatuteId, setNewStatuteId] = useState(STATUTORY_MAPPINGS[0]?.id || 'map-crpc-438-bnss-482');
  const [newNote, setNewNote] = useState('');
  const [matterError, setMatterError] = useState<string | null>(null);
  const [matterNotice, setMatterNotice] = useState<string | null>(null);

  // Adjournment form state
  const [adjNextDate, setAdjNextDate] = useState('2027-01-15');
  const [adjStage, setAdjStage] = useState('Final Arguments on Bail (Synthetic)');
  const [adjDirection, setAdjDirection] = useState('');
  const [adjError, setAdjError] = useState<string | null>(null);

  // Practice Task form state
  const [taskTitle, setTaskTitle] = useState('');
  const [taskDueDate, setTaskDueDate] = useState('2026-12-27');
  const [taskCategory, setTaskCategory] = useState<PracticeTaskCategory>('limitation_reminder');
  const [taskError, setTaskError] = useState<string | null>(null);

  const buckets = useMemo(
    () => groupMattersForCauseList(matters, REFERENCE_TODAY),
    [matters]
  );

  const openTaskCount = useMemo(
    () => matters.reduce((acc, m) => acc + m.tasks.filter((t) => !t.completed).length, 0),
    [matters]
  );

  const filteredMatters = useMemo(() => {
    const base =
      bucketFilter === 'overdue'
        ? buckets.overdue
        : bucketFilter === 'today'
          ? buckets.today
          : bucketFilter === 'upcoming'
            ? buckets.upcoming
            : [...matters].sort((a, b) => a.nextHearingDate.localeCompare(b.nextHearingDate));

    return base.filter((m) => {
      if (forumFilter !== 'all' && m.forumId !== forumFilter) return false;
      if (statusFilter !== 'all' && m.status !== statusFilter) return false;
      return true;
    });
  }, [matters, buckets, bucketFilter, forumFilter, statusFilter]);

  const selectedMatter = useMemo(
    () =>
      filteredMatters.find((m) => m.id === selectedMatterId) ||
      matters.find((m) => m.id === selectedMatterId) ||
      filteredMatters[0] ||
      matters[0],
    [filteredMatters, matters, selectedMatterId]
  );

  const selectedMapping = useMemo(
    () => (selectedMatter ? getLinkedStatutoryMapping(selectedMatter.linkedStatutoryId) : undefined),
    [selectedMatter]
  );

  const selectedMappingText = useMemo(
    () => (selectedMapping ? getLocalizedMappingText(selectedMapping, language) : null),
    [selectedMapping, language]
  );

  const getForumLabel = (forumId: DiaryCourtForumId) => {
    const found = DIARY_COURT_FORUMS.find((f) => f.id === forumId);
    return found ? formatLocalizedField(found.shortLabel, language) : forumId;
  };

  const handleAddMatter = (e: React.FormEvent) => {
    e.preventDefault();
    setMatterError(null);
    setMatterNotice(null);

    const res = createSyntheticDiaryMatter({
      caseRefPlaceholder: newRef,
      caseTitle: newTitle,
      forumId: newForum,
      stage: newStage,
      nextHearingDate: newDate,
      linkedStatutoryId: newStatuteId,
      practiceNote: newNote,
      syntheticPracticeRecord: true,
      containsConfidentialClientData: false,
      persistToUnencryptedLocalStorage: false,
    });

    if (!res.ok) {
      setMatterError(res.errors.join(' '));
      return;
    }

    setMatters((prev) => [res.matter, ...prev]);
    setSelectedMatterId(res.matter.id);
    setNewTitle('');
    setNewNote('');
    setShowAddMatter(false);
    setMatterNotice(`Added synthetic practice matter "${res.matter.caseTitle}" in memory-only session.`);
  };

  const handleRecordAdjournment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMatter) return;
    setAdjError(null);

    const res = recordMatterAdjournment(selectedMatter, {
      previousDate: selectedMatter.nextHearingDate,
      nextDate: adjNextDate,
      courtDirection: adjDirection,
      updatedStage: adjStage,
    });

    if (!res.ok) {
      setAdjError(res.errors.join(' '));
      return;
    }

    setMatters((prev) => prev.map((m) => (m.id === selectedMatter.id ? res.matter : m)));
    setAdjDirection('');
  };

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMatter) return;
    setTaskError(null);

    const res = addPracticeTask(selectedMatter, {
      title: taskTitle,
      dueDate: taskDueDate,
      category: taskCategory,
    });

    if (!res.ok) {
      setTaskError(res.errors.join(' '));
      return;
    }

    setMatters((prev) => prev.map((m) => (m.id === selectedMatter.id ? res.matter : m)));
    setTaskTitle('');
  };

  const handleToggleTask = (matterId: string, taskId: string) => {
    setMatters((prev) =>
      prev.map((m) => (m.id === matterId ? togglePracticeTask(m, taskId) : m))
    );
  };

  return (
    <main className="min-h-screen bg-[var(--bg-paper)] text-[var(--ink-primary)] pb-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
        <Breadcrumbs
          parentHref="/"
          parentLabel="Home"
          items={[
            { label: 'Home', href: '/' },
            { label: 'Digital Advocate Diary' },
          ]}
        />

        {/* Header */}
        <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 sm:p-6 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--accent-burgundy)]">
                  <CalendarDays className="w-3.5 h-3.5" aria-hidden="true" />
                  Phase 57 · Punjab Practice
                </span>
                <StatusIndicator kind="available" label="Memory-Only Practice" />
              </div>
              <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[var(--ink-primary)]">
                {copy.title}
              </h1>
              <p className="text-sm sm:text-base text-[var(--ink-secondary)] max-w-3xl">
                {copy.subtitle}
              </p>
            </div>

            {/* Language Switcher */}
            <div
              role="group"
              aria-label="Diary language mode"
              className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] self-start"
            >
              {LANG_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setLanguage(opt.id)}
                  aria-pressed={language === opt.id}
                  className={`px-2.5 py-1.5 rounded-md text-xs font-semibold transition-colors min-h-[36px] ${
                    language === opt.id
                      ? 'bg-[var(--accent-navy)] text-white'
                      : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-card)]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Memory-Only Privacy & Synthetic Data Banner */}
          <div
            role="note"
            aria-label="Synthetic practice and memory-only privacy notice"
            className="rounded-lg border border-amber-700/30 bg-amber-50/80 dark:bg-amber-950/30 p-3.5 flex items-start gap-3 text-xs sm:text-sm text-[var(--ink-primary)]"
          >
            <Lock className="w-4 h-4 mt-0.5 shrink-0 text-[var(--accent-burgundy)]" aria-hidden="true" />
            <div className="space-y-1">
              <p className="font-semibold text-[var(--accent-burgundy)]">
                {copy.syntheticBadge}
              </p>
              <p className="text-[var(--ink-secondary)]">{copy.privacyBanner}</p>
              <p className="text-[11px] text-[var(--ink-muted)]">
                Enforcement active: unencryptedClientNotesAllowed={String(storagePolicy.unencryptedClientNotesAllowed)} ·
                caseFileNotesAllowed={String(storagePolicy.caseFileNotesAllowed)} ·
                memoryOnlyPracticeSession={String(storagePolicy.memoryOnlyPracticeSession)}.
              </p>
            </div>
          </div>
        </section>

        {/* Cause-List Summary Buckets */}
        <section aria-label="Cause list summary" className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <button
            type="button"
            onClick={() => setBucketFilter(bucketFilter === 'overdue' ? 'all' : 'overdue')}
            className={`text-left rounded-xl border p-4 transition-colors ${
              bucketFilter === 'overdue'
                ? 'border-[var(--accent-burgundy)] bg-[var(--bg-card)] ring-1 ring-[var(--accent-burgundy)]'
                : 'border-[var(--border-subtle)] bg-[var(--bg-card)] hover:border-[var(--accent-navy)]'
            }`}
          >
            <div className="flex items-center justify-between text-xs text-[var(--ink-muted)]">
              <span>{copy.overdueLabel}</span>
              <AlertTriangle className="w-4 h-4 text-[var(--accent-burgundy)]" aria-hidden="true" />
            </div>
            <p className="mt-1 font-serif text-2xl font-bold">{buckets.overdue.length}</p>
          </button>

          <button
            type="button"
            onClick={() => setBucketFilter(bucketFilter === 'today' ? 'all' : 'today')}
            className={`text-left rounded-xl border p-4 transition-colors ${
              bucketFilter === 'today'
                ? 'border-[var(--accent-navy)] bg-[var(--bg-card)] ring-1 ring-[var(--accent-navy)]'
                : 'border-[var(--border-subtle)] bg-[var(--bg-card)] hover:border-[var(--accent-navy)]'
            }`}
          >
            <div className="flex items-center justify-between text-xs text-[var(--ink-muted)]">
              <span>{copy.todayLabel}</span>
              <Clock className="w-4 h-4 text-[var(--accent-navy)]" aria-hidden="true" />
            </div>
            <p className="mt-1 font-serif text-2xl font-bold">{buckets.today.length}</p>
          </button>

          <button
            type="button"
            onClick={() => setBucketFilter(bucketFilter === 'upcoming' ? 'all' : 'upcoming')}
            className={`text-left rounded-xl border p-4 transition-colors ${
              bucketFilter === 'upcoming'
                ? 'border-[var(--accent-navy)] bg-[var(--bg-card)] ring-1 ring-[var(--accent-navy)]'
                : 'border-[var(--border-subtle)] bg-[var(--bg-card)] hover:border-[var(--accent-navy)]'
            }`}
          >
            <div className="flex items-center justify-between text-xs text-[var(--ink-muted)]">
              <span>{copy.upcomingLabel}</span>
              <CalendarDays className="w-4 h-4 text-[var(--accent-navy)]" aria-hidden="true" />
            </div>
            <p className="mt-1 font-serif text-2xl font-bold">{buckets.upcoming.length}</p>
          </button>

          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4">
            <div className="flex items-center justify-between text-xs text-[var(--ink-muted)]">
              <span>Open Practice Tasks</span>
              <ListTodo className="w-4 h-4 text-[var(--accent-navy)]" aria-hidden="true" />
            </div>
            <p className="mt-1 font-serif text-2xl font-bold">{openTaskCount}</p>
          </div>
        </section>

        {/* Filter Bar + Add Matter Button */}
        <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <label className="text-xs font-medium text-[var(--ink-secondary)] flex items-center gap-1.5">
              <Building2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Court Forum:</span>
              <select
                aria-label="Filter by court forum"
                value={forumFilter}
                onChange={(e) => setForumFilter(e.target.value as DiaryCourtForumId | 'all')}
                className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-paper)] px-2.5 py-1.5 text-xs text-[var(--ink-primary)] min-h-[36px]"
              >
                <option value="all">{copy.allForumsLabel}</option>
                {DIARY_COURT_FORUMS.map((f) => (
                  <option key={f.id} value={f.id}>
                    {formatLocalizedField(f.shortLabel, language)}
                  </option>
                ))}
              </select>
            </label>

            <label className="text-xs font-medium text-[var(--ink-secondary)] flex items-center gap-1.5">
              <span>Status:</span>
              <select
                aria-label="Filter by matter status"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as DiaryMatterStatus | 'all')}
                className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-paper)] px-2.5 py-1.5 text-xs text-[var(--ink-primary)] min-h-[36px]"
              >
                <option value="all">All Statuses</option>
                <option value="active">Active</option>
                <option value="adjourned">Adjourned</option>
              </select>
            </label>

            {bucketFilter !== 'all' && (
              <button
                type="button"
                onClick={() => setBucketFilter('all')}
                className="text-xs underline text-[var(--link-color)] px-2 py-1"
              >
                Clear date filter ({bucketFilter})
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => setShowAddMatter((v) => !v)}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[var(--accent-navy)] text-white px-4 py-2 text-xs sm:text-sm font-semibold hover:opacity-95 min-h-[40px]"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            {copy.addMatterHeading}
          </button>
        </section>

        {matterNotice && (
          <div className="rounded-lg border border-emerald-700/30 bg-emerald-50/80 dark:bg-emerald-950/30 px-4 py-2.5 text-xs sm:text-sm text-[var(--ink-primary)]">
            {matterNotice}
          </div>
        )}

        {/* Collapsible Add Fictional Practice Matter Form */}
        {showAddMatter && (
          <section className="rounded-xl border border-[var(--accent-navy)]/30 bg-[var(--bg-card)] p-5 space-y-4">
            <h2 className="font-serif text-lg font-bold">{copy.addMatterHeading}</h2>
            <p className="text-xs text-[var(--ink-muted)]">
              Use fictional aliases only (e.g., Synthetic Applicant E). Real client PII is never stored.
            </p>
            {matterError && (
              <p role="alert" className="text-xs font-medium text-[var(--accent-burgundy)]">
                {matterError}
              </p>
            )}
            <form onSubmit={handleAddMatter} className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <label className="space-y-1 text-xs font-medium">
                <span>Synthetic CNR / File Reference Placeholder</span>
                <input
                  type="text"
                  required
                  value={newRef}
                  onChange={(e) => setNewRef(e.target.value)}
                  className="w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-paper)] px-3 py-2 text-sm"
                />
              </label>

              <label className="space-y-1 text-xs font-medium">
                <span>Fictional Case Title</span>
                <input
                  type="text"
                  required
                  placeholder="State of Punjab v. Synthetic Accused E (Practice)"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-paper)] px-3 py-2 text-sm"
                />
              </label>

              <label className="space-y-1 text-xs font-medium">
                <span>Punjab Court Forum</span>
                <select
                  value={newForum}
                  onChange={(e) => setNewForum(e.target.value as DiaryCourtForumId)}
                  className="w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-paper)] px-3 py-2 text-sm"
                >
                  {DIARY_COURT_FORUMS.map((f) => (
                    <option key={f.id} value={f.id}>
                      {formatLocalizedField(f.shortLabel, language)}
                    </option>
                  ))}
                </select>
              </label>

              <label className="space-y-1 text-xs font-medium">
                <span>Next Hearing Date (YYYY-MM-DD)</span>
                <input
                  type="date"
                  required
                  value={newDate}
                  onChange={(e) => setNewDate(e.target.value)}
                  className="w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-paper)] px-3 py-2 text-sm"
                />
              </label>

              <label className="space-y-1 text-xs font-medium">
                <span>Procedural Stage</span>
                <input
                  type="text"
                  required
                  value={newStage}
                  onChange={(e) => setNewStage(e.target.value)}
                  className="w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-paper)] px-3 py-2 text-sm"
                />
              </label>

              <label className="space-y-1 text-xs font-medium">
                <span>Linked Phase 41 Statutory Provision</span>
                <select
                  value={newStatuteId}
                  onChange={(e) => setNewStatuteId(e.target.value)}
                  className="w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-paper)] px-3 py-2 text-sm"
                >
                  {STATUTORY_MAPPINGS.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.legacyProvisions.map((p) => p.label).join(', ') || 'New'} ↔{' '}
                      {m.newProvisions.map((p) => p.label).join(', ') || 'Repealed'}
                    </option>
                  ))}
                </select>
              </label>

              <label className="space-y-1 text-xs font-medium md:col-span-2">
                <span>Synthetic Practice Note (Memory-Only)</span>
                <textarea
                  rows={2}
                  value={newNote}
                  onChange={(e) => setNewNote(e.target.value)}
                  placeholder="Educational/practice note only (never enter real client PII)."
                  className="w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-paper)] px-3 py-2 text-sm"
                />
              </label>

              <div className="md:col-span-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddMatter(false)}
                  className="rounded-md border border-[var(--border-subtle)] px-3 py-2 text-xs font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-md bg-[var(--accent-navy)] text-white px-4 py-2 text-xs font-semibold"
                >
                  Save Synthetic Matter (Memory-Only)
                </button>
              </div>
            </form>
          </section>
        )}

        {/* Main 2-Column Cause List + Active Matter Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Cause-List Matter List */}
          <section aria-label={copy.causeListHeading} className="lg:col-span-5 space-y-3">
            <h2 className="font-serif text-lg font-bold text-[var(--ink-primary)]">
              {copy.causeListHeading} ({filteredMatters.length})
            </h2>

            {filteredMatters.length === 0 ? (
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 text-sm text-[var(--ink-muted)]">
                No synthetic practice matters match the current filters.
              </div>
            ) : (
              <div className="space-y-2.5">
                {filteredMatters.map((matter) => {
                  const isSelected = selectedMatter?.id === matter.id;
                  const isOverdue = matter.nextHearingDate < REFERENCE_TODAY;
                  const isToday = matter.nextHearingDate === REFERENCE_TODAY;
                  return (
                    <button
                      key={matter.id}
                      type="button"
                      onClick={() => setSelectedMatterId(matter.id)}
                      className={`w-full text-left rounded-xl border p-4 transition-all space-y-1.5 ${
                        isSelected
                          ? 'border-[var(--accent-navy)] bg-[var(--bg-card)] ring-1 ring-[var(--accent-navy)] shadow-sm'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-card)] hover:border-[var(--accent-navy)]/60'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-[11px]">
                        <span className="font-mono text-[var(--ink-muted)] truncate">
                          {matter.caseRefPlaceholder}
                        </span>
                        <span
                          className={`shrink-0 px-2 py-0.5 rounded-full font-semibold ${
                            isOverdue
                              ? 'bg-red-100 text-red-900 dark:bg-red-950/60 dark:text-red-200'
                              : isToday
                                ? 'bg-amber-100 text-amber-900 dark:bg-amber-950/60 dark:text-amber-200'
                                : 'bg-[var(--bg-surface)] text-[var(--ink-secondary)]'
                          }`}
                        >
                          {matter.nextHearingDate}
                        </span>
                      </div>
                      <p className="font-serif font-semibold text-sm text-[var(--ink-primary)]">
                        {matter.caseTitle}
                      </p>
                      <p className="text-xs text-[var(--ink-secondary)]">{getForumLabel(matter.forumId)}</p>
                      <p className="text-xs text-[var(--ink-muted)]">{matter.stage}</p>
                    </button>
                  );
                })}
              </div>
            )}
          </section>

          {/* Right: Selected Matter Details, Adjournment Log & Practice Tasks */}
          {selectedMatter && (
            <section className="lg:col-span-7 space-y-5">
              {/* Matter Detail & Linked Statutory Provision */}
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <span className="inline-block text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded bg-[var(--bg-surface)] text-[var(--accent-burgundy)] border border-[var(--border-subtle)]">
                      {copy.syntheticBadge}
                    </span>
                    <h2 className="mt-1.5 font-serif text-xl font-bold text-[var(--ink-primary)]">
                      {selectedMatter.caseTitle}
                    </h2>
                    <p className="text-xs text-[var(--ink-muted)] font-mono mt-0.5">
                      {selectedMatter.caseRefPlaceholder} · {getForumLabel(selectedMatter.forumId)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">Next Date</p>
                    <p className="font-serif text-lg font-bold text-[var(--accent-navy)]">
                      {selectedMatter.nextHearingDate}
                    </p>
                  </div>
                </div>

                <div className="rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-3.5 text-xs sm:text-sm space-y-1">
                  <p className="font-semibold text-[var(--ink-primary)]">Stage: {selectedMatter.stage}</p>
                  <p className="text-[var(--ink-secondary)]">{selectedMatter.practiceNote}</p>
                </div>

                {/* Linked Phase 41 Statutory Correspondence */}
                {selectedMapping && selectedMappingText && (
                  <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-paper)] p-3.5 space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-navy)]">
                        <Scale className="w-3.5 h-3.5" aria-hidden="true" />
                        Linked Phase 41 Statutory Correspondence
                      </span>
                      <Link
                        href="/law-comparison"
                        className="inline-flex items-center gap-1 text-xs font-medium text-[var(--link-color)] hover:underline"
                      >
                        Compare <ArrowRight className="w-3 h-3" aria-hidden="true" />
                      </Link>
                    </div>
                    <p className="text-xs font-semibold text-[var(--ink-primary)]">
                      {selectedMappingText.title} ({selectedMappingText.correspondenceLabel})
                    </p>
                    <p className="text-xs text-[var(--ink-secondary)]">
                      {selectedMappingText.substantiveChange}
                    </p>
                  </div>
                )}
              </div>

              {/* Record Adjournment & Chronological Log */}
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 space-y-4">
                <div className="flex items-center gap-2">
                  <History className="w-4 h-4 text-[var(--accent-navy)]" aria-hidden="true" />
                  <h3 className="font-serif text-lg font-bold">{copy.adjournmentHeading}</h3>
                </div>

                {adjError && (
                  <p role="alert" className="text-xs font-medium text-[var(--accent-burgundy)]">
                    {adjError}
                  </p>
                )}

                <form onSubmit={handleRecordAdjournment} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label className="space-y-1 text-xs font-medium">
                    <span>Next Hearing Date</span>
                    <input
                      type="date"
                      required
                      aria-label="Adjournment next hearing date"
                      value={adjNextDate}
                      onChange={(e) => setAdjNextDate(e.target.value)}
                      className="w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-paper)] px-3 py-2 text-sm"
                    />
                  </label>

                  <label className="space-y-1 text-xs font-medium">
                    <span>Updated Stage</span>
                    <input
                      type="text"
                      required
                      aria-label="Updated procedural stage"
                      value={adjStage}
                      onChange={(e) => setAdjStage(e.target.value)}
                      className="w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-paper)] px-3 py-2 text-sm"
                    />
                  </label>

                  <label className="space-y-1 text-xs font-medium sm:col-span-2">
                    <span>Court Direction / Adjournment Note (Synthetic)</span>
                    <input
                      type="text"
                      required
                      placeholder="e.g., Synthetic adjournment for arguments on BNSS s. 482 bail."
                      value={adjDirection}
                      onChange={(e) => setAdjDirection(e.target.value)}
                      className="w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-paper)] px-3 py-2 text-sm"
                    />
                  </label>

                  <div className="sm:col-span-2 flex justify-end">
                    <button
                      type="submit"
                      className="rounded-md bg-[var(--accent-navy)] text-white px-4 py-2 text-xs font-semibold min-h-[38px]"
                    >
                      Log Adjournment &amp; Update Next Date
                    </button>
                  </div>
                </form>

                {/* Adjournment History */}
                <div className="space-y-2 pt-2 border-t border-[var(--border-subtle)]">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                    Chronological Adjournment Log ({selectedMatter.adjournments.length})
                  </p>
                  {selectedMatter.adjournments.length === 0 ? (
                    <p className="text-xs text-[var(--ink-muted)]">No adjournments recorded yet for this synthetic matter.</p>
                  ) : (
                    <ul className="space-y-2">
                      {selectedMatter.adjournments.map((adj) => (
                        <li
                          key={adj.id}
                          className="rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-3 text-xs space-y-1"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2 font-semibold">
                            <span>
                              {adj.previousDate} → {adj.nextDate}
                            </span>
                            <span className="text-[var(--ink-muted)]">{adj.updatedStage}</span>
                          </div>
                          <p className="text-[var(--ink-secondary)]">{adj.courtDirection}</p>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>

              {/* Practice Tasks & Limitation Reminders */}
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 space-y-4">
                <div className="flex items-center gap-2">
                  <ListTodo className="w-4 h-4 text-[var(--accent-navy)]" aria-hidden="true" />
                  <h3 className="font-serif text-lg font-bold">{copy.tasksHeading}</h3>
                </div>
                <p className="text-xs text-[var(--ink-muted)]">{PRACTICE_TASK_DISCLAIMER}</p>

                {taskError && (
                  <p role="alert" className="text-xs font-medium text-[var(--accent-burgundy)]">
                    {taskError}
                  </p>
                )}

                <form onSubmit={handleAddTask} className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
                  <input
                    type="text"
                    required
                    aria-label="Practice task or limitation reminder title"
                    placeholder="Add synthetic task or limitation reminder..."
                    value={taskTitle}
                    onChange={(e) => setTaskTitle(e.target.value)}
                    className="sm:col-span-6 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-paper)] px-3 py-2 text-sm"
                  />
                  <input
                    type="date"
                    required
                    aria-label="Task due date"
                    value={taskDueDate}
                    onChange={(e) => setTaskDueDate(e.target.value)}
                    className="sm:col-span-3 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-paper)] px-2.5 py-2 text-sm"
                  />
                  <select
                    aria-label="Task category"
                    value={taskCategory}
                    onChange={(e) => setTaskCategory(e.target.value as PracticeTaskCategory)}
                    className="sm:col-span-3 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-paper)] px-2.5 py-2 text-xs"
                  >
                    <option value="limitation_reminder">Limitation Reminder</option>
                    <option value="filing_prep">Filing Prep</option>
                    <option value="evidence_review">Evidence Review</option>
                    <option value="court_appearance">Court Appearance</option>
                  </select>
                  <div className="sm:col-span-12 flex justify-end">
                    <button
                      type="submit"
                      className="rounded-md bg-[var(--accent-navy)] text-white px-4 py-2 text-xs font-semibold min-h-[38px]"
                    >
                      Add Practice Task
                    </button>
                  </div>
                </form>

                <ul className="space-y-2">
                  {selectedMatter.tasks.map((task) => (
                    <li
                      key={task.id}
                      className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 flex items-start gap-3"
                    >
                      <button
                        type="button"
                        onClick={() => handleToggleTask(selectedMatter.id, task.id)}
                        aria-label={`Toggle task: ${task.title}`}
                        aria-pressed={task.completed}
                        className="mt-0.5 text-[var(--accent-navy)] shrink-0"
                      >
                        {task.completed ? (
                          <CheckSquare className="w-4 h-4" aria-hidden="true" />
                        ) : (
                          <Square className="w-4 h-4" aria-hidden="true" />
                        )}
                      </button>
                      <div className="min-w-0 flex-1 space-y-0.5">
                        <p
                          className={`text-xs sm:text-sm font-medium ${
                            task.completed ? 'line-through text-[var(--ink-muted)]' : 'text-[var(--ink-primary)]'
                          }`}
                        >
                          {task.title}
                        </p>
                        <p className="text-[11px] text-[var(--ink-muted)]">
                          Due: {task.dueDate} · Category: {task.category.replace('_', ' ')}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          )}
        </div>
      </div>
    </main>
  );
}
