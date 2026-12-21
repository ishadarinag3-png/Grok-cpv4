'use client';

import React, { useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import {
  collection,
  query,
  where,
  limit,
  getDocs,
  addDoc,
  deleteDoc,
  doc,
  serverTimestamp,
  updateDoc,
} from 'firebase/firestore';
import {
  Trash2,
  Plus,
  BookOpen,
  CheckCircle2,
  Download,
  AlertTriangle,
  ExternalLink,
  Scale,
} from 'lucide-react';
import { db, handleFirestoreError, OperationType } from '@/lib/firebase';
import { useAcademy } from '@/components/AcademyProvider';
import { ACADEMY_COURSE_CATALOG as ACADEMY_COURSES } from '@/lib/course-catalog';
import {
  CONTENT_CLASSIFICATION_LABELS,
  SAMPLE_PRECEDENT_RECORDS,
  SAMPLE_STUDY_CHANGE_NOTICES,
  exportResearchCardsRestricted,
  filterApprovedStudyNotices,
  propagateCorrectionOrWithdrawal,
  type PrecedentRecord,
  type PrivateResearchCard,
  type StudyChangeNotice,
} from '@/lib/phase07/precedent-data';

interface NoteItem {
  id: string;
  title: string;
  content: string;
  category: 'note' | 'bookmark' | 'draft' | 'checklist';
  linkedSlug?: string;
}

export default function NotebookPage() {
  const { user, authReady, signIn, progressMap } = useAcademy();
  const [notes, setNotes] = useState<NoteItem[]>([]);
  const [researchCards, setResearchCards] = useState<PrivateResearchCard[]>([]);
  const [precedents, setPrecedents] = useState<PrecedentRecord[]>(SAMPLE_PRECEDENT_RECORDS);
  const [notices, setNotices] = useState<StudyChangeNotice[]>(() =>
    filterApprovedStudyNotices(SAMPLE_STUDY_CHANGE_NOTICES)
  );
  const [loadedUid, setLoadedUid] = useState<string | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<string>('all');

  // Research card comment editing & export preview
  const [editingCardId, setEditingCardId] = useState<string | null>(null);
  const [editingComment, setEditingComment] = useState('');
  const [exportFormat, setExportFormat] = useState<'markdown' | 'text'>('markdown');
  const [exportPreview, setExportPreview] = useState<string | null>(null);
  const [exportSummary, setExportSummary] = useState<string | null>(null);

  // New note form
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState<'note' | 'bookmark' | 'draft' | 'checklist'>('note');
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const uid = user?.uid ?? null;
  const loading = Boolean(authReady && uid && loadedUid !== uid);

  const fetchNotesList = useCallback(async (targetUid: string): Promise<NoteItem[]> => {
    const q = query(
      collection(db, 'users', targetUid, 'notes'),
      where('ownerId', '==', targetUid),
      limit(50)
    );
    const snap = await getDocs(q);
    const list: NoteItem[] = [];
    snap.forEach((docSnap) => {
      const d = docSnap.data();
      list.push({
        id: docSnap.id,
        title: String(d.title || ''),
        content: String(d.content || ''),
        category:
          d.category === 'bookmark' ||
          d.category === 'draft' ||
          d.category === 'checklist'
            ? d.category
            : 'note',
        linkedSlug: d.linkedSlug ? String(d.linkedSlug) : undefined,
      });
    });
    return list;
  }, []);

  const fetchResearchCardsList = useCallback(async (targetUid: string): Promise<PrivateResearchCard[]> => {
    const q = query(
      collection(db, 'users', targetUid, 'researchCards'),
      where('ownerId', '==', targetUid),
      limit(50)
    );
    const snap = await getDocs(q);
    const cards: PrivateResearchCard[] = [];
    snap.forEach((docSnap) => {
      const d = docSnap.data();
      cards.push({
        id: docSnap.id,
        ownerId: String(d.ownerId || targetUid),
        precedentId: String(d.precedentId || ''),
        precedentTitle: String(d.precedentTitle || ''),
        proposition: String(d.proposition || ''),
        passageLocator: String(d.passageLocator || ''),
        sourceVersion: String(d.sourceVersion || 'v1.0'),
        sourceRevisionStatus:
          d.sourceRevisionStatus === 'corrected' ||
          d.sourceRevisionStatus === 'superseded' ||
          d.sourceRevisionStatus === 'withdrawn'
            ? d.sourceRevisionStatus
            : 'active',
        accessDate: String(d.accessDate || ''),
        officialSourceUrl: d.officialSourceUrl ? String(d.officialSourceUrl) : undefined,
        contentClassification:
          d.contentClassification === 'quotation' ||
          d.contentClassification === 'paraphrase' ||
          d.contentClassification === 'commentary' ||
          d.contentClassification === 'local_practice'
            ? d.contentClassification
            : 'fictional_illustration',
        learnerComment: String(d.learnerComment || ''),
        redactedOrConfidential: Boolean(d.redactedOrConfidential),
      });
    });
    return cards;
  }, []);

  const loadNotes = useCallback(async () => {
    if (!uid) return;
    try {
      const [list, cards] = await Promise.all([
        fetchNotesList(uid),
        fetchResearchCardsList(uid),
      ]);
      setNotes(list);
      setResearchCards(cards);
      setLoadedUid(uid);
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, `users/${uid}/notes`);
    }
  }, [uid, fetchNotesList, fetchResearchCardsList]);

  useEffect(() => {
    if (!authReady || !uid) return;
    let cancelled = false;
    Promise.all([
      fetchNotesList(uid),
      fetchResearchCardsList(uid),
      getDocs(
        query(
          collection(db, 'precedents'),
          where('reviewState', 'in', ['approved', 'withdrawn']),
          limit(40)
        )
      ).catch(() => null),
      getDocs(
        query(
          collection(db, 'studyChangeNotices'),
          where('editorialStatus', '==', 'approved'),
          limit(30)
        )
      ).catch(() => null),
    ])
      .then(([list, cards, precSnap, noticeSnap]) => {
        if (cancelled) return;
        setNotes(list);
        setResearchCards(cards);

        if (precSnap && !precSnap.empty) {
          const merged = new Map<string, PrecedentRecord>(
            SAMPLE_PRECEDENT_RECORDS.map((p) => [p.precedentId, p])
          );
          precSnap.forEach((docSnap) => {
            const d = docSnap.data();
            merged.set(docSnap.id, {
              ...(SAMPLE_PRECEDENT_RECORDS[0]),
              precedentId: String(d.precedentId || docSnap.id),
              slug: String(d.slug || docSnap.id),
              title: String(d.title || ''),
              revisionLabel: String(d.revisionLabel || 'v1.0'),
              reviewState:
                d.reviewState === 'withdrawn' || d.reviewState === 'draft' || d.reviewState === 'in_review'
                  ? d.reviewState
                  : 'approved',
              withdrawalReason: d.withdrawalReason ? String(d.withdrawalReason) : undefined,
              redactedOrConfidential: Boolean(d.redactedOrConfidential),
            });
          });
          setPrecedents(Array.from(merged.values()));
        }

        if (noticeSnap && !noticeSnap.empty) {
          const mergedNotices = new Map<string, StudyChangeNotice>(
            filterApprovedStudyNotices(SAMPLE_STUDY_CHANGE_NOTICES).map((n) => [n.noticeId, n])
          );
          noticeSnap.forEach((docSnap) => {
            const d = docSnap.data();
            if (d.editorialStatus === 'approved') {
              mergedNotices.set(docSnap.id, {
                noticeId: String(d.noticeId || docSnap.id),
                targetType: 'precedent',
                targetId: String(d.targetId || ''),
                targetTitle: String(d.targetTitle || ''),
                changeType:
                  d.changeType === 'withdrawal' ||
                  d.changeType === 'textual_correction' ||
                  d.changeType === 'local_variation'
                    ? d.changeType
                    : 'pinpoint_repair',
                revisionFrom: String(d.revisionFrom || 'v1.0'),
                revisionTo: String(d.revisionTo || 'v1.1'),
                summary: String(d.summary || ''),
                affectedLessons: Array.isArray(d.affectedLessons) ? d.affectedLessons.map(String) : [],
                affectedTranslations: Array.isArray(d.affectedTranslations) ? d.affectedTranslations.map(String) : [],
                affectedDiagrams: Array.isArray(d.affectedDiagrams) ? d.affectedDiagrams.map(String) : [],
                editorialStatus: 'approved',
              });
            }
          });
          setNotices(Array.from(mergedNotices.values()));
        }

        setLoadedUid(uid);
      })
      .catch((error) => {
        if (!cancelled) {
          setLoadedUid(uid);
          handleFirestoreError(error, OperationType.LIST, `users/${uid}/notes`);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [authReady, uid, fetchNotesList, fetchResearchCardsList]);

  const handleCreateNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!uid) return;
    if (!title.trim() || !content.trim()) {
      setFormError('Enter both a title and note content.');
      return;
    }
    setSaving(true);
    setFormError(null);
    try {
      await addDoc(collection(db, 'users', uid, 'notes'), {
        ownerId: uid,
        title: title.trim().slice(0, 180),
        content: content.trim().slice(0, 8000),
        category,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setTitle('');
      setContent('');
      await loadNotes();
    } catch (error) {
      setFormError('Unable to save note. Verify you are signed in with a verified Google account.');
      try {
        handleFirestoreError(error, OperationType.CREATE, `users/${uid}/notes`);
      } catch {
        // Logged
      }
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteNote = async (noteId: string) => {
    if (!uid) return;
    try {
      await deleteDoc(doc(db, 'users', uid, 'notes', noteId));
      setNotes((prev) => prev.filter((n) => n.id !== noteId));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `users/${uid}/notes/${noteId}`);
    }
  };

  const handleUpdateCardComment = async (card: PrivateResearchCard) => {
    if (!uid) return;
    try {
      await updateDoc(doc(db, 'users', uid, 'researchCards', card.id), {
        learnerComment: editingComment.trim().slice(0, 4000),
        updatedAt: serverTimestamp(),
      });
      setResearchCards((prev) =>
        prev.map((c) => (c.id === card.id ? { ...c, learnerComment: editingComment.trim() } : c))
      );
      setEditingCardId(null);
      setEditingComment('');
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `users/${uid}/researchCards/${card.id}`);
    }
  };

  const handleDeleteCard = async (cardId: string) => {
    if (!uid) return;
    try {
      await deleteDoc(doc(db, 'users', uid, 'researchCards', cardId));
      setResearchCards((prev) => prev.filter((c) => c.id !== cardId));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `users/${uid}/researchCards/${cardId}`);
    }
  };

  const handleExportResearchCards = () => {
    const result = exportResearchCardsRestricted(researchCards, precedents, notices, exportFormat);
    setExportPreview(result.exportedText);
    setExportSummary(
      `Included ${result.includedCount} active card(s) · Blocked withdrawn: ${result.blockedWithdrawnIds.length} · Redacted suppressed: ${result.redactedCardIds.length}.`
    );
  };

  if (!authReady) {
    return (
      <div className="mx-auto max-w-[1100px] px-4 sm:px-6 py-16">
        <div className="h-48 border border-[var(--border-hairline)] bg-[var(--bg-surface)] animate-pulse" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="mx-auto max-w-[760px] px-4 sm:px-6 py-20 text-center">
        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-burgundy)] mb-2">
          Private Student Dashboard &amp; Chamber Notebook (M08)
        </p>
        <h1 className="font-display text-4xl font-semibold text-[var(--ink-primary)]">
          Sign In to Access Your Chamber Notebook
        </h1>
        <p className="text-sm sm:text-base text-[var(--ink-secondary)] mt-3 max-w-lg mx-auto">
          Your saved case digests, court-procedure checklists, drafting notes, and canonical multilingual MCQ progress are isolated strictly to your private account.
        </p>
        <button
          type="button"
          onClick={() => void signIn()}
          className="mt-6 px-6 py-3 text-sm font-medium bg-[var(--accent-burgundy)] text-white hover:bg-[var(--accent-burgundy-hover)]"
        >
          Sign In with Google
        </button>
      </div>
    );
  }

  const allLessons = ACADEMY_COURSES.flatMap((c) =>
    c.lessons.map((l) => ({ course: c, lesson: l }))
  );
  const completedLessons = allLessons.filter(
    ({ lesson }) => progressMap[lesson.id]?.completed
  ).length;

  const filteredNotes =
    categoryFilter === 'all'
      ? notes
      : notes.filter((n) => n.category === categoryFilter);

  return (
    <div className="mx-auto max-w-[1240px] px-4 sm:px-6 py-12">
      <div className="pb-8 border-b border-[var(--border-hairline)] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium tracking-wider uppercase text-[var(--accent-burgundy)] mb-2">
            Personal Chamber Workspace · Private Sync
          </p>
          <h1 className="font-display text-4xl font-semibold text-[var(--ink-primary)]">
            {user.displayName || 'Advocate'}’s Chamber Notebook
          </h1>
          <p className="text-sm text-[var(--ink-muted)] mt-1">
            {user.email} · Canonical Lesson Progress: {completedLessons} / {allLessons.length} Completed
          </p>
        </div>
      </div>

      {/* Canonical Progress Overview */}
      <section className="py-8 border-b border-[var(--border-hairline)]">
        <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)] mb-4">
          Canonical Curriculum Progress (Shared Across All Languages)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {allLessons.map(({ course, lesson }) => {
            const p = progressMap[lesson.id];
            return (
              <Link
                key={lesson.id}
                href={`/courses/${course.slug}/${lesson.slug}`}
                className="p-4 border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--accent-burgundy)] transition-colors"
              >
                <p className="text-xs text-[var(--ink-muted)]">
                  Module 0{course.moduleNumber}
                </p>
                <p className="text-sm font-semibold text-[var(--ink-primary)] mt-1 line-clamp-2">
                  {lesson.title}
                </p>
                <p className="text-xs mt-3 inline-flex items-center gap-1.5 text-[var(--accent-burgundy)]">
                  {p?.completed ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>
                        Completed · MCQ {p.mcqScore}/{p.mcqTotal}
                      </span>
                    </>
                  ) : (
                    <>
                      <BookOpen className="w-3.5 h-3.5 text-[var(--ink-muted)]" />
                      <span className="text-[var(--ink-muted)]">In Progress</span>
                    </>
                  )}
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Phase 07 Private Research Reference Cards & Restricted Citation Export (P07.13, P07.16-17, A07.01) */}
      <section className="py-8 border-b border-[var(--border-hairline)] space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-burgundy)] mb-1">
              Phase 07 · Pinpoint Citation Cards &amp; Propagation Alerts
            </p>
            <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
              Private Research Reference Cards ({researchCards.length})
            </h2>
            <p className="text-xs text-[var(--ink-secondary)] mt-1">
              Judicial holdings are strictly separated from your personal study comments. Withdrawn or confidential sources are automatically flagged and blocked from raw export.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label="Citation export format"
              value={exportFormat}
              onChange={(e) => setExportFormat(e.target.value as 'markdown' | 'text')}
              className="px-3 py-2 text-xs border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] min-h-[40px]"
            >
              <option value="markdown">Markdown (.md)</option>
              <option value="text">Plain Text (.txt)</option>
            </select>
            <button
              type="button"
              onClick={handleExportResearchCards}
              disabled={researchCards.length === 0}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-[var(--accent-navy)] text-white disabled:opacity-50 min-h-[40px]"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Export Restricted Citations</span>
            </button>
            <Link
              href="/precedents"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--accent-burgundy)] min-h-[40px]"
            >
              <Scale className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Browse Precedent Library</span>
            </Link>
          </div>
        </div>

        {exportPreview && (
          <div className="p-4 border border-[var(--accent-navy)] bg-[var(--bg-surface)] space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-[var(--accent-navy)]">{exportSummary}</span>
              <button
                type="button"
                onClick={() => setExportPreview(null)}
                className="text-[var(--ink-muted)] hover:text-[var(--ink-primary)] underline"
              >
                Close Export Preview
              </button>
            </div>
            <pre className="p-3 bg-[var(--bg-canvas)] border border-[var(--border-hairline)] text-xs whitespace-pre-wrap font-mono-legal max-h-72 overflow-y-auto">
              {exportPreview}
            </pre>
          </div>
        )}

        {researchCards.length === 0 ? (
          <div className="p-6 border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-sm text-[var(--ink-muted)]">
            No pinpoint research cards saved yet. Open the{' '}
            <Link href="/precedents" className="text-[var(--link-color)] underline">
              Precedent Library &amp; Citation Inspector
            </Link>{' '}
            to save structured propositions with passage locators and access dates.
          </div>
        ) : (
          <div className="space-y-4">
            {propagateCorrectionOrWithdrawal(researchCards, precedents, notices).map((state) => {
              const { card } = state;
              const isWithdrawn = state.effectiveStatus === 'withdrawn';
              const isCorrected = state.effectiveStatus === 'corrected';
              return (
                <article
                  key={card.id}
                  className="p-5 border border-[var(--border-hairline)] bg-[var(--bg-surface)] space-y-3"
                >
                  <div className="flex items-start justify-between gap-3 border-b border-[var(--border-hairline)] pb-2">
                    <div className="space-y-1">
                      <p className="text-[11px] font-mono-legal text-[var(--accent-burgundy)]">
                        {CONTENT_CLASSIFICATION_LABELS[card.contentClassification]} · Locator: {card.passageLocator} · Version {card.sourceVersion} · Accessed {card.accessDate}
                      </p>
                      <h3 className="font-display text-lg font-semibold text-[var(--ink-primary)]">
                        {card.precedentTitle}
                      </h3>
                    </div>
                    <button
                      type="button"
                      aria-label={`Delete research card ${card.precedentTitle}`}
                      onClick={() => void handleDeleteCard(card.id)}
                      className="p-1.5 text-[var(--ink-muted)] hover:text-[var(--accent-burgundy)]"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>

                  {(isWithdrawn || isCorrected || card.redactedOrConfidential) && (
                    <div
                      className={`p-3 border text-xs flex items-start gap-2 ${
                        isWithdrawn
                          ? 'border-[var(--accent-burgundy)] bg-[var(--accent-burgundy)]/10 text-[var(--accent-burgundy)]'
                          : 'border-[var(--accent-navy)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]'
                      }`}
                    >
                      <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>
                        <strong>
                          {isWithdrawn
                            ? 'WITHDRAWN SOURCE ALERT:'
                            : card.redactedOrConfidential
                              ? 'RESTRICTED / REDACTED SOURCE:'
                              : 'STUDY CORRECTION NOTICE:'}
                        </strong>{' '}
                        {state.statusNote}
                      </span>
                    </div>
                  )}

                  <div className="p-3.5 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)] mb-1">
                      Judicial Proposition (Verified Source Text)
                    </p>
                    <p className="text-[var(--ink-primary)]">{card.proposition}</p>
                  </div>

                  <div className="p-3.5 border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/60 text-xs space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                        Learner Comment (Strictly Separate from Court Holding)
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setEditingCardId(card.id);
                          setEditingComment(card.learnerComment);
                        }}
                        className="text-[var(--link-color)] hover:underline"
                      >
                        Edit Comment
                      </button>
                    </div>
                    {editingCardId === card.id ? (
                      <div className="space-y-2">
                        <textarea
                          rows={2}
                          maxLength={4000}
                          value={editingComment}
                          onChange={(e) => setEditingComment(e.target.value)}
                          className="w-full px-3 py-2 text-xs border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)]"
                        />
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => void handleUpdateCardComment(card)}
                            className="px-3 py-1.5 text-xs font-semibold bg-[var(--accent-navy)] text-white"
                          >
                            Save Comment
                          </button>
                          <button
                            type="button"
                            onClick={() => setEditingCardId(null)}
                            className="px-3 py-1.5 text-xs border border-[var(--border-hairline)] text-[var(--ink-secondary)]"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <p className="text-[var(--ink-secondary)]">
                        {card.learnerComment || 'No personal study note added yet.'}
                      </p>
                    )}
                  </div>

                  {card.officialSourceUrl && (
                    <a
                      href={card.officialSourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-[var(--link-color)] hover:underline"
                    >
                      <span>Verify Official Source URL</span>
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Private Notes & Bookmarks */}
      <section className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <form
          suppressHydrationWarning
          onSubmit={handleCreateNote}
          className="lg:col-span-4 border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 space-y-4"
        >
          <h2 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
            Add Private Chamber Note
          </h2>

          <div>
            <label htmlFor="note-title" className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
              Title
            </label>
            <input
              id="note-title"
              type="text"
              maxLength={180}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Sunam Court Surety Bond Checklist"
              className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
            />
          </div>

          <div>
            <label htmlFor="note-category" className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
              Folder Category
            </label>
            <select
              id="note-category"
              value={category}
              onChange={(e) =>
                setCategory(e.target.value as 'note' | 'bookmark' | 'draft' | 'checklist')
              }
              className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
            >
              <option value="note">Chamber Note</option>
              <option value="bookmark">Case / Statute Bookmark</option>
              <option value="draft">Pleading Draft</option>
              <option value="checklist">Court Procedure Checklist</option>
            </select>
          </div>

          <div>
            <label htmlFor="note-content" className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
              Details
            </label>
            <textarea
              id="note-content"
              rows={5}
              maxLength={8000}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Write hearing reminders, cross-examination questions, or section notes..."
              className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
            />
          </div>

          {formError && <p className="text-xs text-[var(--accent-burgundy)]">{formError}</p>}

          <button
            type="submit"
            disabled={saving}
            className="w-full py-2.5 px-4 text-sm font-medium bg-[var(--accent-burgundy)] text-white hover:bg-[var(--accent-burgundy-hover)] inline-flex items-center justify-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>{saving ? 'Saving...' : 'Save Private Note'}</span>
          </button>
        </form>

        <div className="lg:col-span-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
              Saved Briefs, Drafts &amp; Bookmarks ({filteredNotes.length})
            </h2>

            <div className="flex flex-wrap gap-1 p-1 border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
              {['all', 'note', 'bookmark', 'draft', 'checklist'].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-2.5 py-1 text-xs font-medium capitalize ${
                    categoryFilter === cat
                      ? 'bg-[var(--accent-navy)] text-white'
                      : 'text-[var(--ink-secondary)]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {loading ? (
            <div className="h-40 border border-[var(--border-hairline)] bg-[var(--bg-surface)] animate-pulse" />
          ) : filteredNotes.length === 0 ? (
            <div className="p-8 border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-center text-sm text-[var(--ink-muted)]">
              No saved entries in this folder yet. Save checklists from the Criminal Roadmap, drafts from the Drafting Lab, or create a note on the left.
            </div>
          ) : (
            <div className="space-y-4">
              {filteredNotes.map((note) => (
                <article
                  key={note.id}
                  className="p-5 border border-[var(--border-hairline)] bg-[var(--bg-surface)]"
                >
                  <div className="flex items-start justify-between gap-3 pb-2 border-b border-[var(--border-hairline)]">
                    <div>
                      <p className="text-xs uppercase tracking-wider text-[var(--accent-burgundy)]">
                        {note.category}
                      </p>
                      <h3 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
                        {note.title}
                      </h3>
                    </div>
                    <button
                      type="button"
                      aria-label={`Delete ${note.title}`}
                      onClick={() => void handleDeleteNote(note.id)}
                      className="p-1.5 text-[var(--ink-muted)] hover:text-[var(--accent-burgundy)]"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <pre className="mt-3 whitespace-pre-wrap font-sans text-sm text-[var(--ink-secondary)] leading-relaxed">
                    {note.content}
                  </pre>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
