'use client';

import React, { useCallback, useEffect, useState } from 'react';
import {
  collection,
  doc,
  getDocs,
  limit,
  query,
  serverTimestamp,
} from 'firebase/firestore';
import type { User } from 'firebase/auth';
import { BookPlus, CheckCircle2, Edit3, Trash2 } from 'lucide-react';
import { db, handleFirestoreError, OperationType } from '@/lib/firebase';
import { ACADEMY_COURSE_CATALOG as ACADEMY_COURSES } from '@/lib/course-catalog';
import {
  sanitizeFirestoreId,
  validateLessonInput,
  type FirestoreLessonRow,
} from '@/lib/governance';
import { commitAtomicAdminWrite, ensureParentCourseDoc } from '@/lib/admin-firestore';

interface CourseOption {
  id: string;
  label: string;
}

interface LessonAuthoringPanelProps {
  user: User;
  customCourses: Array<{ id: string; moduleNumber: number; title: string }>;
  onFeedback: (msg: string | null) => void;
  onAuditRecorded: () => Promise<void>;
}

export function LessonAuthoringPanel({
  user,
  customCourses,
  onFeedback,
  onAuditRecorded,
}: LessonAuthoringPanelProps) {
  const courseOptions: CourseOption[] = [
    ...ACADEMY_COURSES.map((c) => ({
      id: c.id,
      label: `Mod ${String(c.moduleNumber).padStart(2, '0')}: ${c.title} (Canonical)`,
    })),
    ...customCourses
      .filter((cc) => !ACADEMY_COURSES.some((ac) => ac.id === cc.id))
      .map((cc) => ({
        id: cc.id,
        label: `Mod ${String(cc.moduleNumber).padStart(2, '0')}: ${cc.title} (Supplemental)`,
      })),
  ];

  const [selectedCourseId, setSelectedCourseId] = useState<string>(
    courseOptions[0]?.id || 'course-m00'
  );
  const [lessons, setLessons] = useState<FirestoreLessonRow[]>([]);
  const [loadingList, setLoadingList] = useState(false);
  const [saving, setSaving] = useState(false);
  const [editingLessonId, setEditingLessonId] = useState<string | null>(null);

  // Form fields (verbatim synchronized with isValidLesson in firestore.rules)
  const [title, setTitle] = useState('');
  const [titlePa, setTitlePa] = useState('');
  const [titleHi, setTitleHi] = useState('');
  const [summary, setSummary] = useState('');
  const [contentEn, setContentEn] = useState('');
  const [contentPa, setContentPa] = useState('');
  const [contentHi, setContentHi] = useState('');
  const [whoPerforms, setWhoPerforms] = useState('');
  const [whichOffice, setWhichOffice] = useState('');
  const [requiredDocument, setRequiredDocument] = useState('');
  const [governingStatute, setGoverningStatute] = useState('');
  const [nextStep, setNextStep] = useState('');
  const [commonObjections, setCommonObjections] = useState('');
  const [remedyProcedure, setRemedyProcedure] = useState('');
  const [status, setStatus] = useState<'draft' | 'published'>('published');

  const resetForm = useCallback(() => {
    setEditingLessonId(null);
    setTitle('');
    setTitlePa('');
    setTitleHi('');
    setSummary('');
    setContentEn('');
    setContentPa('');
    setContentHi('');
    setWhoPerforms('');
    setWhichOffice('');
    setRequiredDocument('');
    setGoverningStatute('');
    setNextStep('');
    setCommonObjections('');
    setRemedyProcedure('');
    setStatus('published');
  }, []);

  const fetchLessonsForCourse = useCallback(async (courseId: string): Promise<FirestoreLessonRow[]> => {
    try {
      const snap = await getDocs(
        query(collection(db, 'courses', courseId, 'lessons'), limit(40))
      );
      const rows: FirestoreLessonRow[] = [];
      snap.forEach((d) => {
        const data = d.data();
        rows.push({
          id: d.id,
          courseId: String(data.courseId || courseId),
          slug: String(data.slug || d.id),
          title: String(data.title || ''),
          titlePa: data.titlePa ? String(data.titlePa) : undefined,
          titleHi: data.titleHi ? String(data.titleHi) : undefined,
          summary: String(data.summary || ''),
          contentEn: String(data.contentEn || ''),
          contentPa: data.contentPa ? String(data.contentPa) : undefined,
          contentHi: data.contentHi ? String(data.contentHi) : undefined,
          whoPerforms: data.whoPerforms ? String(data.whoPerforms) : undefined,
          whichOffice: data.whichOffice ? String(data.whichOffice) : undefined,
          requiredDocument: data.requiredDocument ? String(data.requiredDocument) : undefined,
          governingStatute: data.governingStatute ? String(data.governingStatute) : undefined,
          nextStep: data.nextStep ? String(data.nextStep) : undefined,
          commonObjections: data.commonObjections ? String(data.commonObjections) : undefined,
          remedyProcedure: data.remedyProcedure ? String(data.remedyProcedure) : undefined,
          status: data.status === 'draft' ? 'draft' : 'published',
        });
      });
      return rows;
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.LIST, `courses/${courseId}/lessons`);
      } catch {
        // Logged
      }
      return [];
    }
  }, []);

  const loadLessonsForCourse = useCallback(
    async (courseId: string) => {
      setLoadingList(true);
      const rows = await fetchLessonsForCourse(courseId);
      setLessons(rows);
      setLoadingList(false);
    },
    [fetchLessonsForCourse]
  );

  useEffect(() => {
    let cancelled = false;
    void fetchLessonsForCourse(selectedCourseId).then((rows) => {
      if (!cancelled) {
        setLessons(rows);
        setLoadingList(false);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [selectedCourseId, fetchLessonsForCourse]);

  const handleLoadForEdit = (row: FirestoreLessonRow) => {
    setEditingLessonId(row.id);
    setTitle(row.title);
    setTitlePa(row.titlePa || '');
    setTitleHi(row.titleHi || '');
    setSummary(row.summary);
    setContentEn(row.contentEn);
    setContentPa(row.contentPa || '');
    setContentHi(row.contentHi || '');
    setWhoPerforms(row.whoPerforms || '');
    setWhichOffice(row.whichOffice || '');
    setRequiredDocument(row.requiredDocument || '');
    setGoverningStatute(row.governingStatute || '');
    setNextStep(row.nextStep || '');
    setCommonObjections(row.commonObjections || '');
    setRemedyProcedure(row.remedyProcedure || '');
    setStatus(row.status);
    onFeedback(`Loaded Firestore lesson "${row.title}" for editing.`);
  };

  const handleSaveLesson = async (e: React.FormEvent) => {
    e.preventDefault();
    onFeedback(null);

    const validated = validateLessonInput({
      courseId: selectedCourseId,
      title,
      titlePa,
      titleHi,
      summary,
      contentEn,
      contentPa,
      contentHi,
      whoPerforms,
      whichOffice,
      requiredDocument,
      governingStatute,
      nextStep,
      commonObjections,
      remedyProcedure,
      status,
    });

    if (!validated.ok) {
      onFeedback(validated.error);
      return;
    }

    setSaving(true);
    const lessonId =
      editingLessonId ||
      sanitizeFirestoreId(`les-${validated.slug.slice(0, 60)}`, 'les');
    const path = `courses/${selectedCourseId}/lessons/${lessonId}`;

    try {
      await ensureParentCourseDoc(selectedCourseId, user);

      if (editingLessonId) {
        const updatePayload: Record<string, unknown> = {
          slug: validated.fields.slug,
          title: validated.fields.title,
          summary: validated.fields.summary,
          contentEn: validated.fields.contentEn,
          status: validated.fields.status,
          titlePa: titlePa.trim().slice(0, 240),
          titleHi: titleHi.trim().slice(0, 240),
          contentPa: contentPa.trim().slice(0, 20000),
          contentHi: contentHi.trim().slice(0, 20000),
          whoPerforms: whoPerforms.trim().slice(0, 400),
          whichOffice: whichOffice.trim().slice(0, 400),
          requiredDocument: requiredDocument.trim().slice(0, 400),
          governingStatute: governingStatute.trim().slice(0, 400),
          nextStep: nextStep.trim().slice(0, 400),
          commonObjections: commonObjections.trim().slice(0, 1000),
          remedyProcedure: remedyProcedure.trim().slice(0, 1000),
          updatedAt: serverTimestamp(),
        };
        await commitAtomicAdminWrite(
          user,
          {
            action: 'update',
            entityType: 'lesson',
            entityId: lessonId,
            summary: `Updated lesson "${validated.fields.title}" under ${selectedCourseId} (${status}).`,
          },
          (batch) => {
            batch.update(doc(db, 'courses', selectedCourseId, 'lessons', lessonId), updatePayload);
          }
        );
        onFeedback(`Updated supplemental lesson "${validated.fields.title}" cleanly.`);
      } else {
        await commitAtomicAdminWrite(
          user,
          {
            action: status === 'published' ? 'publish' : 'create',
            entityType: 'lesson',
            entityId: lessonId,
            summary: `${status === 'published' ? 'Published' : 'Drafted'} lesson "${validated.fields.title}" under ${selectedCourseId}.`,
          },
          (batch) => {
            batch.set(doc(db, 'courses', selectedCourseId, 'lessons', lessonId), {
              ...validated.fields,
              authorUid: user.uid,
              createdAt: serverTimestamp(),
              updatedAt: serverTimestamp(),
            });
          }
        );
        onFeedback(`Saved supplemental lesson "${validated.fields.title}" under ${selectedCourseId}.`);
      }

      resetForm();
      await loadLessonsForCourse(selectedCourseId);
      await onAuditRecorded();
    } catch (error) {
      onFeedback('Could not save lesson. Verify Sole-Owner authentication and field lengths.');
      try {
        handleFirestoreError(
          error,
          editingLessonId ? OperationType.UPDATE : OperationType.CREATE,
          path
        );
      } catch {
        // Logged
      }
    } finally {
      setSaving(false);
    }
  };

  const handleToggleStatus = async (row: FirestoreLessonRow) => {
    const nextStatus = row.status === 'published' ? 'draft' : 'published';
    const path = `courses/${selectedCourseId}/lessons/${row.id}`;
    try {
      await commitAtomicAdminWrite(
        user,
        {
          action: nextStatus === 'published' ? 'publish' : 'update',
          entityType: 'lesson',
          entityId: row.id,
          summary: `Changed lesson "${row.title}" status to ${nextStatus} under ${selectedCourseId}.`,
        },
        (batch) => {
          batch.update(doc(db, 'courses', selectedCourseId, 'lessons', row.id), {
            status: nextStatus,
            updatedAt: serverTimestamp(),
          });
        }
      );
      setLessons((prev) =>
        prev.map((l) => (l.id === row.id ? { ...l, status: nextStatus } : l))
      );
      await onAuditRecorded();
      onFeedback(`Lesson "${row.title}" is now ${nextStatus}.`);
    } catch (error) {
      onFeedback('Could not update lesson status and audit log.');
      try {
        handleFirestoreError(error, OperationType.UPDATE, path);
      } catch {
        // Logged
      }
    }
  };

  const handleDeleteLesson = async (row: FirestoreLessonRow) => {
    const path = `courses/${selectedCourseId}/lessons/${row.id}`;
    try {
      await commitAtomicAdminWrite(
        user,
        {
          action: 'delete',
          entityType: 'lesson',
          entityId: row.id,
          summary: `Deleted Firestore lesson "${row.title}" from ${selectedCourseId}.`,
        },
        (batch) => {
          batch.delete(doc(db, 'courses', selectedCourseId, 'lessons', row.id));
        }
      );
      setLessons((prev) => prev.filter((l) => l.id !== row.id));
      if (editingLessonId === row.id) resetForm();
      await onAuditRecorded();
      onFeedback(`Removed Firestore lesson "${row.title}".`);
    } catch (error) {
      onFeedback('Could not delete lesson and record audit trail.');
      try {
        handleFirestoreError(error, OperationType.DELETE, path);
      } catch {
        // Logged
      }
    }
  };

  return (
    <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <form
        suppressHydrationWarning
        onSubmit={handleSaveLesson}
        className="lg:col-span-7 border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 space-y-4"
      >
        <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-[var(--border-hairline)]">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
              {editingLessonId
                ? 'Edit Firestore Supplemental Lesson'
                : 'Author Trilingual Practice Lesson (Phase 04)'}
            </h2>
            <p className="text-xs text-[var(--ink-muted)] mt-1">
              Saves under /courses/&#123;courseId&#125;/lessons with Master Gate course sync and immutable audit logging.
            </p>
          </div>
          {editingLessonId && (
            <button
              type="button"
              onClick={resetForm}
              className="px-3 py-1.5 text-xs border border-[var(--border-hairline)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
            >
              Cancel Edit
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
              Parent Curriculum Module *
            </label>
            <select
              suppressHydrationWarning
              disabled={Boolean(editingLessonId)}
              value={selectedCourseId}
              onChange={(e) => {
                setSelectedCourseId(e.target.value);
                resetForm();
              }}
              className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
            >
              {courseOptions.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
              Lesson Title (English) *
            </label>
            <input
              type="text"
              required
              maxLength={220}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Narcotics Chemical Examiner Report & FSL Delay Objections"
              className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
              Punjabi Gurmukhi Title (ਪੰਜਾਬੀ)
            </label>
            <input
              type="text"
              maxLength={240}
              value={titlePa}
              onChange={(e) => setTitlePa(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
              Hindi Devanagari Title (हिन्दी)
            </label>
            <input
              type="text"
              maxLength={240}
              value={titleHi}
              onChange={(e) => setTitleHi(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
              Concise Operational Summary *
            </label>
            <textarea
              rows={2}
              required
              maxLength={2000}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
              Full Practical Lesson Content (English) *
            </label>
            <textarea
              rows={4}
              required
              maxLength={20000}
              value={contentEn}
              onChange={(e) => setContentEn(e.target.value)}
              placeholder="Explain exact courtroom steps, filing sequence, and statutory safeguards without fabricating case citations."
              className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
              Punjabi Gurmukhi Content (Optional)
            </label>
            <textarea
              rows={3}
              maxLength={20000}
              value={contentPa}
              onChange={(e) => setContentPa(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
              Hindi Devanagari Content (Optional)
            </label>
            <textarea
              rows={3}
              maxLength={20000}
              value={contentHi}
              onChange={(e) => setContentHi(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
            />
          </div>

          {/* 7-Pillar Operational Matrix Fields */}
          <div className="sm:col-span-2 pt-2 border-t border-[var(--border-hairline)]">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--link-color)]">
              7-Pillar Punjab Courtroom Operational Matrix
            </p>
          </div>

          <div>
            <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
              1. Who Performs
            </label>
            <input
              type="text"
              maxLength={400}
              value={whoPerforms}
              onChange={(e) => setWhoPerforms(e.target.value)}
              placeholder="Defence Counsel / Ahlmad / MHC"
              className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
              2. Which Office / Court
            </label>
            <input
              type="text"
              maxLength={400}
              value={whichOffice}
              onChange={(e) => setWhichOffice(e.target.value)}
              placeholder="Special Court (NDPS), Sangrur / JMIC Sunam"
              className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
              3. Required Document(s)
            </label>
            <input
              type="text"
              maxLength={400}
              value={requiredDocument}
              onChange={(e) => setRequiredDocument(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
              4. Governing Statute (Old &amp; New)
            </label>
            <input
              type="text"
              maxLength={400}
              value={governingStatute}
              onChange={(e) => setGoverningStatute(e.target.value)}
              placeholder="e.g., Sec. 187 BNSS / Sec. 167 CrPC"
              className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
              5. Next Procedural Step
            </label>
            <input
              type="text"
              maxLength={400}
              value={nextStep}
              onChange={(e) => setNextStep(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
              6. Common Objections
            </label>
            <textarea
              rows={2}
              maxLength={1000}
              value={commonObjections}
              onChange={(e) => setCommonObjections(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
              7. Practical Remedy / Procedure
            </label>
            <textarea
              rows={2}
              maxLength={1000}
              value={remedyProcedure}
              onChange={(e) => setRemedyProcedure(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
              Publication Status
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as 'draft' | 'published')}
              className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
            >
              <option value="published">Published (Visible on Module Overview)</option>
              <option value="draft">Draft (Owner-Only Preview)</option>
            </select>
          </div>
        </div>

        <button
          type="submit"
          suppressHydrationWarning
          disabled={saving}
          className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-[var(--accent-burgundy)] text-white hover:bg-[var(--accent-burgundy-hover)]"
        >
          <BookPlus className="w-4 h-4" aria-hidden="true" />
          <span>
            {saving
              ? 'Saving Lesson...'
              : editingLessonId
                ? 'Update Firestore Lesson'
                : 'Save Lesson to Firestore'}
          </span>
        </button>
      </form>

      <div className="lg:col-span-5 border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 space-y-4">
        <div>
          <h2 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
            Firestore Lessons in {selectedCourseId} ({lessons.length})
          </h2>
          <p className="text-xs text-[var(--ink-muted)] mt-1">
            Published supplemental lessons appear automatically inside the module overview page.
          </p>
        </div>

        {loadingList ? (
          <div className="h-24 bg-[var(--bg-canvas)] animate-pulse border border-[var(--border-hairline)]" />
        ) : lessons.length === 0 ? (
          <p className="text-xs text-[var(--ink-muted)]">
            No Owner-authored Firestore lessons under {selectedCourseId} yet. Use the form on the left to add a supplemental chapter or courtroom briefing.
          </p>
        ) : (
          <ul className="divide-y divide-[var(--border-hairline)]">
            {lessons.map((row) => (
              <li key={row.id} className="py-3.5 space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-[11px] font-mono-legal text-[var(--accent-burgundy)]">
                      {row.status.toUpperCase()} · {row.id}
                    </p>
                    <p className="text-sm font-semibold text-[var(--ink-primary)]">
                      {row.title}
                    </p>
                    {row.governingStatute && (
                      <p className="text-xs text-[var(--ink-muted)] mt-0.5">
                        {row.governingStatute}
                      </p>
                    )}
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      aria-label={`Edit ${row.title}`}
                      onClick={() => handleLoadForEdit(row)}
                      className="p-1.5 text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      aria-label={`Delete ${row.title}`}
                      onClick={() => void handleDeleteLesson(row)}
                      className="p-1.5 text-[var(--ink-muted)] hover:text-[var(--accent-burgundy)]"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => void handleToggleStatus(row)}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-medium border border-[var(--border-hairline)] text-[var(--ink-secondary)] hover:border-[var(--accent-navy)] hover:text-[var(--ink-primary)]"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>
                      {row.status === 'published' ? 'Move to Draft' : 'Publish Live'}
                    </span>
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
