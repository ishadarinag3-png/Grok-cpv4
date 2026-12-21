'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Markdown from 'react-markdown';
import { CheckCircle2, BookmarkPlus, Check, RotateCcw, AlertTriangle } from 'lucide-react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '@/lib/firebase';
import { useAcademy } from '@/components/AcademyProvider';
import { ACADEMY_COURSE_CATALOG as ACADEMY_COURSES } from '@/lib/course-catalog';
import type { AcademyCourse, CourseCatalogEntry, PracticalLesson } from '@/lib/legal-data-types';
import { evaluateLessonAssessment, type AssessmentEvaluation } from '@/lib/learner-progress';
import { PROGRESS_MESSAGES } from '@/lib/progress-sync';
import {
  countUnansweredQuestions,
  findFirstUnansweredQuestionId,
  mapSelectedOptionIdsToCanonicalAnswers,
  prepareMcqAttempt,
  type McqMode,
} from '@/lib/mcq-engine';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { ReportErrorPanel } from '@/components/phase07/ReportErrorPanel';
import { hasAc01ForLesson, getAcademicStudyPhasesForLesson } from '@/lib/academic-phases/catalog-meta';
import { AcademicPhase01CompanionPanel } from '@/components/AcademicPhase01CompanionPanel';
import { AcademicPhasesCompanionPanel } from '@/components/AcademicPhasesCompanionPanel';

interface PersistenceNotice {
  kind: 'saving' | 'saved' | 'failed';
  primary: string;
  detail?: string;
}

export function LessonDetailClient({
  course,
  lesson,
}: {
  course: AcademyCourse | CourseCatalogEntry;
  lesson: PracticalLesson;
}) {
  const {
    language,
    setLanguage,
    user,
    signIn,
    progressMap,
    temporaryProgressMap,
    progressSaveStatus,
    pendingProgressRetries,
    retryPendingProgressWrites,
    saveLessonProgress,
    recordVisit,
  } = useAcademy();

  const [checkedSteps, setCheckedSteps] = useState<Record<number, boolean>>({});
  const [mcqMode, setMcqMode] = useState<McqMode>('assessment');
  const [attemptNumber, setAttemptNumber] = useState<number>(1);
  const [selectedOptionIds, setSelectedOptionIds] = useState<Record<string, string>>({});
  const [mcqSubmitted, setMcqSubmitted] = useState(false);
  const [lastEvaluation, setLastEvaluation] = useState<AssessmentEvaluation | null>(null);
  const [persistenceNotice, setPersistenceNotice] = useState<PersistenceNotice | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [savedNote, setSavedNote] = useState(false);
  const isSubmittingRef = useRef(false);

  const persistedProgress = progressMap[lesson.id];
  const temporaryProgress = temporaryProgressMap[lesson.id];
  const existingProgress = persistedProgress ?? temporaryProgress;

  // Hydration-safe, attempt-scoped shuffled MCQs (frozen during active attempt; reshuffled on Retake)
  const preparedMcqs = useMemo(
    () =>
      prepareMcqAttempt(lesson.mcqs, {
        lessonId: lesson.id,
        attemptNumber,
        shuffleQuestions: attemptNumber > 1 && mcqMode === 'assessment',
      }),
    [lesson.mcqs, lesson.id, attemptNumber, mcqMode]
  );

  const unansweredCount = countUnansweredQuestions(preparedMcqs, selectedOptionIds);

  const moduleCode = String(course.moduleNumber).padStart(2, '0');
  const courseOverviewHref = `/courses/${course.slug}`;

  // Record genuine last-visited lesson for Continue Learning (primitive dependencies only)
  const lessonHref = `/courses/${course.slug}/${lesson.slug}`;
  useEffect(() => {
    recordVisit({
      title: lesson.title,
      href: lessonHref,
      directoryTitle: `Module ${moduleCode} — ${course.title}`,
      directoryHref: courseOverviewHref,
    });
  }, [lesson.title, lessonHref, moduleCode, course.title, courseOverviewHref, recordVisit]);

  // Compute Previous / Next chapter across canonical sequence
  const allLessons = ACADEMY_COURSES.flatMap((c) =>
    c.lessons.map((l) => ({
      courseNumber: c.moduleNumber,
      title: l.title,
      href: `/courses/${c.slug}/${l.slug}`,
      id: l.id,
    }))
  );
  const currentIdx = allLessons.findIndex((item) => item.id === lesson.id);
  const prevItem = currentIdx > 0 ? allLessons[currentIdx - 1] : null;
  const nextItem =
    currentIdx >= 0 && currentIdx < allLessons.length - 1 ? allLessons[currentIdx + 1] : null;

  const handleSelectOption = (questionId: string, optionId: string) => {
    if (isSubmittingRef.current) return;
    setSelectedOptionIds((prev) => ({ ...prev, [questionId]: optionId }));
    // Clear stale score / feedback immediately when answers are edited
    if (mcqSubmitted) {
      setMcqSubmitted(false);
      setLastEvaluation(null);
    }
    if (persistenceNotice) {
      setPersistenceNotice(null);
    }
  };

  const handleRetakeAssessment = () => {
    if (isSubmittingRef.current) return;
    setSelectedOptionIds({});
    setMcqSubmitted(false);
    setLastEvaluation(null);
    setPersistenceNotice(null);
    setAttemptNumber((prev) => prev + 1);
  };

  const handleJumpToUnanswered = () => {
    const firstId = findFirstUnansweredQuestionId(preparedMcqs, selectedOptionIds);
    if (!firstId || typeof document === 'undefined') return;
    const el = document.getElementById(`mcq-question-${firstId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      el.focus({ preventScroll: true });
    }
  };

  const handleSubmitMcq = async () => {
    if (isSubmittingRef.current) return;
    const canonicalAnswers = mapSelectedOptionIdsToCanonicalAnswers(preparedMcqs, selectedOptionIds);
    const result = evaluateLessonAssessment(
      preparedMcqs.map((q) => ({ id: q.id, correctIndex: q.correctOriginalIndex })),
      canonicalAnswers
    );
    if (!result.allAnswered || result.total === 0) return;

    isSubmittingRef.current = true;
    setIsSubmitting(true);
    setMcqSubmitted(true);
    setLastEvaluation(result);
    setPersistenceNotice({
      kind: 'saving',
      primary: PROGRESS_MESSAGES.SAVING,
    });

    try {
      const saveResult = await saveLessonProgress(
        lesson.id,
        course.slug,
        result.completed,
        result.score,
        result.total
      );

      if (saveResult.persisted) {
        const scoreSummary = saveResult.record.completed
          ? `Attempt: ${result.score}/${result.total} · Best: ${saveResult.record.bestScore}/${saveResult.record.mcqTotal} (Completed)`
          : `Attempt: ${result.score}/${result.total} — review explanations and retake to mark complete`;
        setPersistenceNotice({
          kind: 'saved',
          primary: saveResult.message,
          detail: scoreSummary,
        });
      } else {
        setPersistenceNotice({
          kind: 'failed',
          primary: PROGRESS_MESSAGES.SAVE_FAILED,
          detail: PROGRESS_MESSAGES.TEMPORARY_ONLY,
        });
      }
    } catch {
      setPersistenceNotice({
        kind: 'failed',
        primary: PROGRESS_MESSAGES.SAVE_FAILED,
        detail: PROGRESS_MESSAGES.TEMPORARY_ONLY,
      });
    } finally {
      isSubmittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  const handleRetrySave = async () => {
    if (isSubmittingRef.current) return;
    isSubmittingRef.current = true;
    setIsSubmitting(true);
    setPersistenceNotice({
      kind: 'saving',
      primary: PROGRESS_MESSAGES.SAVING,
    });
    try {
      const res = await retryPendingProgressWrites();
      if (res.failed === 0 && res.succeeded > 0) {
        setPersistenceNotice({
          kind: 'saved',
          primary:
            user && user.emailVerified
              ? PROGRESS_MESSAGES.SAVED_ACCOUNT
              : PROGRESS_MESSAGES.SAVED_DEVICE,
        });
      } else {
        setPersistenceNotice({
          kind: 'failed',
          primary: PROGRESS_MESSAGES.SAVE_FAILED,
          detail: PROGRESS_MESSAGES.TEMPORARY_ONLY,
        });
      }
    } catch {
      setPersistenceNotice({
        kind: 'failed',
        primary: PROGRESS_MESSAGES.SAVE_FAILED,
        detail: PROGRESS_MESSAGES.TEMPORARY_ONLY,
      });
    } finally {
      isSubmittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  const handleSaveNote = async () => {
    if (!user) {
      await signIn();
      return;
    }
    try {
      await addDoc(collection(db, 'users', user.uid, 'notes'), {
        ownerId: user.uid,
        title: `Lesson Notes: ${lesson.title}`.slice(0, 180),
        content: `Office: ${lesson.whichOffice}\nGoverning Statute: ${lesson.governingStatute}\nRequired Document: ${lesson.requiredDocument}\nNext Step: ${lesson.nextStep}\nRemedy: ${lesson.remedyProcedure}`.slice(
          0,
          8000
        ),
        category: 'note',
        linkedSlug: `${course.slug}/${lesson.slug}`.slice(0, 160),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setSavedNote(true);
      setTimeout(() => setSavedNote(false), 3000);
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `users/${user.uid}/notes`);
    }
  };

  return (
    <article className="mx-auto max-w-[1040px] px-4 sm:px-6 py-10">
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Curriculum Directory', href: '/courses' },
          { label: `Module ${moduleCode}`, href: courseOverviewHref },
          { label: lesson.title },
        ]}
        parentHref={courseOverviewHref}
        parentLabel={`Module ${moduleCode} Overview`}
        courseHref="/courses"
        courseLabel="Curriculum Directory"
        showRoadmapReturn
        previousChapter={
          prevItem
            ? {
                label: `Prev: Mod ${String(prevItem.courseNumber).padStart(2, '0')}`,
                href: prevItem.href,
              }
            : null
        }
        nextChapter={
          nextItem
            ? {
                label: `Next: Mod ${String(nextItem.courseNumber).padStart(2, '0')}`,
                href: nextItem.href,
              }
            : null
        }
      />

      <div className="flex flex-wrap items-center justify-end gap-2 mb-6">
        {(['en', 'pa', 'hi', 'bilingual'] as const).map((lang) => (
          <button
            key={lang}
            type="button"
            suppressHydrationWarning
            aria-pressed={language === lang}
            onClick={() => setLanguage(lang)}
            className={`px-2.5 py-1.5 text-xs font-medium transition-colors min-h-[36px] ${
              language === lang
                ? 'bg-[var(--accent-burgundy)] text-white'
                : 'border border-[var(--border-hairline)] text-[var(--ink-secondary)]'
            }`}
          >
            {lang === 'en'
              ? 'English'
              : lang === 'pa'
                ? 'ਪੰਜਾਬੀ'
                : lang === 'hi'
                  ? 'हिन्दी'
                  : 'Parallel EN + ਪੰਜਾਬੀ'}
          </button>
        ))}
      </div>

      {/* Lesson Header */}
      <header className="pb-6 border-b border-[var(--border-hairline)]">
        <p className="text-xs text-[var(--ink-muted)]">
          Module {moduleCode} · {course.subjectTag} · {course.jurisdictionFocus}
        </p>
        <h1 className="type-chapter-heading text-3xl sm:text-4xl mt-2 leading-tight">
          {language === 'pa'
            ? lesson.titlePa
            : language === 'hi'
              ? lesson.titleHi
              : lesson.title}
        </h1>
        {language === 'bilingual' && (
          <p className="text-lg text-[var(--accent-burgundy)] mt-1.5">{lesson.titlePa}</p>
        )}
        <p className="text-sm sm:text-base text-[var(--ink-secondary)] mt-3">
          {language === 'pa'
            ? lesson.summaryPa
            : language === 'hi'
              ? 'English summary · ' + lesson.summary
              : lesson.summary}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button
            type="button"
            suppressHydrationWarning
            onClick={() => void handleSaveNote()}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium bg-[var(--accent-navy)] text-white hover:opacity-95"
          >
            {savedNote ? <Check className="w-3.5 h-3.5" /> : <BookmarkPlus className="w-3.5 h-3.5" />}
            <span>{savedNote ? 'Saved to Notebook' : 'Save Operational Brief to Notebook'}</span>
          </button>

          {persistedProgress?.completed && (
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent-burgundy)]">
              <CheckCircle2 className="w-4 h-4" />
              <span>
                Completed (Best: {persistedProgress.bestScore}/{persistedProgress.mcqTotal} · Attempts:{' '}
                {persistedProgress.totalAttempts})
              </span>
            </span>
          )}

          {!persistedProgress?.completed && temporaryProgress && (
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--ink-secondary)]">
              <AlertTriangle className="w-4 h-4 text-[var(--accent-burgundy)]" />
              <span>{PROGRESS_MESSAGES.TEMPORARY_ONLY}</span>
            </span>
          )}
        </div>
      </header>

      {/* 7 Mandatory Operational Practice Pillars */}
      <section className="py-8 border-b border-[var(--border-hairline)]">
        <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)] mb-4">
          Practical Punjab Courtroom Operational Matrix
        </h2>
        <dl className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] divide-y divide-[var(--border-hairline)] text-sm">
          {[
            ['Who Performs the Function', lesson.whoPerforms],
            ['Which Office Handles the Matter', lesson.whichOffice],
            ['Required Document(s)', lesson.requiredDocument],
            ['Governing Statutory Provision', lesson.governingStatute],
            ['Next Procedural Action', lesson.nextStep],
            ['Common Objections Raised', lesson.commonObjections],
            ['Remedy / Alternative Procedure', lesson.remedyProcedure],
          ].map(([label, val]) => (
            <div key={label} className="p-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
              <dt className="font-medium text-[var(--ink-muted)]">{label}</dt>
              <dd className="sm:col-span-2 text-[var(--ink-primary)] leading-relaxed">{val}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Lesson Narrative (Supports Parallel Bilingual Reading Mode) */}
      <section className="py-8 border-b border-[var(--border-hairline)]">
        {language === 'bilingual' ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="p-6 border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)] mb-3">
                English Legal Commentary
              </p>
              <div className="legal-prose text-sm">
                <Markdown>{lesson.contentEn}</Markdown>
              </div>
            </div>
            <div className="p-6 border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-burgundy)] mb-3">
                ਪੰਜਾਬੀ ਅਮਲੀ ਵਿਆਖਿਆ (Punjabi Gurmukhi)
              </p>
              <div lang="pa" className="legal-prose font-gurmukhi text-sm">
                <Markdown>{lesson.contentPa}</Markdown>
              </div>
            </div>
          </div>
        ) : (
          <div className="p-6 sm:p-8 border border-[var(--border-hairline)] bg-[var(--bg-surface)] space-y-4">
            {language === 'hi' &&
              lesson.contentHi.trim().length < 1500 &&
              lesson.contentEn.trim().length > 5000 && (
                <div
                  role="note"
                  aria-label="Hindi summary stub notice"
                  className="p-4 border border-[var(--accent-burgundy)] bg-[var(--bg-canvas)] text-xs space-y-2"
                >
                  <p className="font-semibold text-[var(--accent-burgundy)]">
                    Hindi Summary Stub — Full Translation &amp; Legal Verification Pending
                  </p>
                  <p lang="hi" className="font-devanagari text-[var(--ink-secondary)] leading-relaxed">
                    यह हिन्दी पाठ वर्तमान में केवल एक संक्षिप्त सारांश प्रारूप है ({lesson.contentHi.trim().length} अक्षर)। पूर्ण और विस्तृत अध्ययन के लिए कृपया अंग्रेज़ी या पंजाबी (गुरमुखी) संस्करण देखें।
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setLanguage('en')}
                      className="px-3 py-1 border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] font-semibold hover:bg-[var(--bg-canvas)]"
                    >
                      Read Full English Lesson
                    </button>
                    <button
                      type="button"
                      onClick={() => setLanguage('pa')}
                      className="px-3 py-1 border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] font-semibold hover:bg-[var(--bg-canvas)]"
                    >
                      Read Full Punjabi (Gurmukhi) Lesson
                    </button>
                  </div>
                </div>
              )}
            <div
              lang={language === 'pa' ? 'pa' : language === 'hi' ? 'hi' : 'en'}
              className={
                language === 'pa'
                  ? 'legal-prose font-gurmukhi text-sm sm:text-base'
                  : language === 'hi'
                    ? 'legal-prose font-devanagari text-sm sm:text-base'
                    : 'legal-prose text-sm sm:text-base'
              }
            >
              <Markdown>
                {language === 'pa'
                  ? lesson.contentPa
                  : language === 'hi'
                    ? lesson.contentHi
                    : lesson.contentEn}
              </Markdown>
            </div>
          </div>
        )}
      </section>

      {/* Interactive Court-Procedure Checklist & Bare-Act Cross References */}
      <section className="py-8 border-b border-[var(--border-hairline)] grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="p-6 border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
          <h3 className="font-display text-xl font-semibold text-[var(--ink-primary)] mb-4">
            Practical Courtroom Checklist
          </h3>
          <ul className="space-y-3">
            {lesson.checklist.map((item, idx) => (
              <li key={idx}>
                <label className="flex items-start gap-3 text-sm text-[var(--ink-secondary)] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={Boolean(checkedSteps[idx])}
                    onChange={() =>
                      setCheckedSteps((prev) => ({ ...prev, [idx]: !prev[idx] }))
                    }
                    className="mt-1 accent-[var(--accent-burgundy)]"
                  />
                  <span className={checkedSteps[idx] ? 'line-through opacity-70' : ''}>
                    {item}
                  </span>
                </label>
              </li>
            ))}
          </ul>
        </div>

        <div className="p-6 border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
          <h3 className="font-display text-xl font-semibold text-[var(--ink-primary)] mb-4">
            Bare-Act Cross-References (Old vs New Law)
          </h3>
          <div className="divide-y divide-[var(--border-hairline)]">
            {lesson.bareActRefs.map((ref, idx) => (
              <div key={idx} className="py-3">
                <p className="font-mono-legal text-xs font-semibold text-[var(--accent-burgundy)]">
                  {ref.newLaw}
                </p>
                <p className="font-mono-legal text-xs text-[var(--ink-muted)] mt-0.5">
                  Corresponding Old Provision: {ref.oldLaw}
                </p>
                <p className="text-xs text-[var(--ink-secondary)] mt-1">{ref.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Self-Assessment MCQs */}
      <section className="py-8" aria-labelledby="chamber-mcq-heading">
        <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
          <div>
            <h2
              id="chamber-mcq-heading"
              className="font-display text-2xl font-semibold text-[var(--ink-primary)] mb-1"
            >
              Chamber Self-Assessment MCQ
            </h2>
            <p className="text-xs text-[var(--ink-muted)]">
              Scores are stored against the canonical lesson identifier ({lesson.id}) across all reading languages.
              Options are shuffled per attempt without altering correct answers.
              {existingProgress && (
                <>
                  {' '}
                  Best score: <strong>{existingProgress.bestScore}/{existingProgress.mcqTotal}</strong>
                  {existingProgress.completed ? ' · Completion earned & preserved' : ''}
                </>
              )}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Quiz mode">
            {(['assessment', 'practice'] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                aria-pressed={mcqMode === mode}
                onClick={() => {
                  setMcqMode(mode);
                  setMcqSubmitted(false);
                  setLastEvaluation(null);
                  setPersistenceNotice(null);
                }}
                className={`px-3 py-1.5 text-xs font-medium min-h-[36px] transition-colors ${
                  mcqMode === mode
                    ? 'bg-[var(--accent-navy)] text-white'
                    : 'border border-[var(--border-hairline)] text-[var(--ink-secondary)]'
                }`}
              >
                {mode === 'assessment' ? 'Assessment Mode' : 'Practice Mode'}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          {preparedMcqs.map((q, qIdx) => {
            const selectedId = selectedOptionIds[q.id];
            const showExplanation =
              mcqSubmitted || (mcqMode === 'practice' && Boolean(selectedId));
            return (
              <fieldset
                key={q.id}
                id={`mcq-question-${q.id}`}
                tabIndex={-1}
                className="p-6 border border-[var(--border-hairline)] bg-[var(--bg-surface)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-burgundy)]"
              >
                <legend className="text-sm font-semibold text-[var(--ink-primary)] mb-4">
                  {qIdx + 1}. {q.question}
                </legend>
                <div className="space-y-2.5">
                  {q.options.map((opt) => {
                    const isPicked = selectedId === opt.optionId;
                    const isCorrect = opt.optionId === q.correctOptionId;
                    return (
                      <label
                        key={opt.optionId}
                        className={`flex items-start gap-3 p-3 border text-sm cursor-pointer transition-colors ${
                          showExplanation && isCorrect
                            ? 'border-[var(--accent-navy)] bg-[var(--bg-subtle)]'
                            : isPicked
                              ? 'border-[var(--accent-burgundy)] bg-[var(--bg-canvas)]'
                              : 'border-[var(--border-hairline)]'
                        }`}
                      >
                        <input
                          type="radio"
                          name={`${q.id}-attempt-${attemptNumber}`}
                          value={opt.optionId}
                          checked={isPicked}
                          disabled={isSubmitting}
                          onChange={() => handleSelectOption(q.id, opt.optionId)}
                          className="mt-1 accent-[var(--accent-burgundy)]"
                        />
                        <span className="text-[var(--ink-primary)]">
                          <span className="font-mono-legal text-xs font-semibold mr-2 text-[var(--ink-muted)]">
                            {opt.displayLetter}.
                          </span>
                          {opt.text}
                        </span>
                      </label>
                    );
                  })}
                </div>

                {showExplanation && (
                  <div className="mt-4 p-4 bg-[var(--bg-canvas)] border border-[var(--border-hairline)] text-xs space-y-1">
                    <p className="font-semibold text-[var(--ink-primary)]">
                      {selectedId === q.correctOptionId ? 'Correct Answer' : 'Review Explanation'} ·{' '}
                      <span className="font-mono-legal text-[var(--accent-burgundy)]">
                        {q.statuteRef}
                      </span>
                    </p>
                    <p className="text-[var(--ink-secondary)] leading-relaxed">{q.explanation}</p>
                  </div>
                )}
              </fieldset>
            );
          })}
        </div>

        {/* Question-by-question review summary after submission */}
        {mcqSubmitted && lastEvaluation && (
          <div
            className="mt-6 p-4 border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs space-y-2"
            aria-label="Question-by-question review summary"
          >
            <p className="font-semibold text-[var(--ink-primary)]">
              Attempt #{attemptNumber} Review: {lastEvaluation.score}/{lastEvaluation.total} (
              {lastEvaluation.passed
                ? 'Passed'
                : `Pass mark: ${lastEvaluation.passingScore}/${lastEvaluation.total}`}
              )
            </p>
            <ul className="flex flex-wrap gap-2">
              {preparedMcqs.map((q, idx) => {
                const correct = selectedOptionIds[q.id] === q.correctOptionId;
                return (
                  <li key={q.id}>
                    <a
                      href={`#mcq-question-${q.id}`}
                      className={`inline-block px-2.5 py-1 border font-medium ${
                        correct
                          ? 'border-[var(--accent-navy)] text-[var(--ink-primary)]'
                          : 'border-[var(--accent-burgundy)] text-[var(--accent-burgundy)]'
                      }`}
                    >
                      Q{idx + 1}: {correct ? 'Correct' : 'Review'}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        )}

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button
            type="button"
            suppressHydrationWarning
            disabled={isSubmitting || !preparedMcqs.length || unansweredCount > 0}
            onClick={() => void handleSubmitMcq()}
            className="px-6 py-2.5 text-sm font-medium bg-[var(--accent-burgundy)] text-white hover:bg-[var(--accent-burgundy-hover)] disabled:opacity-50"
          >
            {isSubmitting
              ? PROGRESS_MESSAGES.SAVING
              : unansweredCount > 0
                ? `Answer all questions to submit (${unansweredCount} remaining)`
                : 'Submit Assessment & Save Progress'}
          </button>

          {unansweredCount > 0 && (
            <button
              type="button"
              onClick={handleJumpToUnanswered}
              className="px-4 py-2.5 text-xs font-medium border border-[var(--border-hairline)] text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)]"
            >
              Jump to unanswered question
            </button>
          )}

          {mcqSubmitted && (
            <button
              type="button"
              disabled={isSubmitting}
              onClick={handleRetakeAssessment}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium border border-[var(--accent-navy)] text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)]"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Retake Assessment</span>
            </button>
          )}

          {(persistenceNotice?.kind === 'failed' ||
            (progressSaveStatus === 'failed' && pendingProgressRetries > 0)) && (
            <button
              type="button"
              disabled={isSubmitting}
              onClick={() => void handleRetrySave()}
              className="px-4 py-2 text-xs font-medium border border-[var(--accent-burgundy)] text-[var(--accent-burgundy)] hover:bg-[var(--bg-subtle)]"
            >
              {PROGRESS_MESSAGES.RETRY_ACTION}
              {pendingProgressRetries > 0 ? ` (${pendingProgressRetries})` : ''}
            </button>
          )}
        </div>

        {/* Accessible persistence status & error feedback */}
        {persistenceNotice && (
          <div
            role={persistenceNotice.kind === 'failed' ? 'alert' : 'status'}
            aria-live={persistenceNotice.kind === 'failed' ? 'assertive' : 'polite'}
            className={`mt-4 p-3 border text-xs ${
              persistenceNotice.kind === 'failed'
                ? 'border-[var(--accent-burgundy)] bg-[var(--bg-subtle)] text-[var(--accent-burgundy)]'
                : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)]'
            }`}
          >
            <p className="font-semibold">{persistenceNotice.primary}</p>
            {persistenceNotice.detail && (
              <p className="mt-1 text-[var(--ink-secondary)]">{persistenceNotice.detail}</p>
            )}
          </div>
        )}

        {(!user || !user.emailVerified) && (
          <p className="mt-3 text-xs text-[var(--ink-muted)]">
            When browser storage is available, progress is saved on this device; sign in with a verified Google account to sync it to your Chamber account.
          </p>
        )}
      </section>

      {/* Academic Content Phase 01 (AC01) — Additive Deep Study Companion for linked parent lesson */}
      {hasAc01ForLesson(course.slug, lesson.slug) && (
        <AcademicPhase01CompanionPanel compactHeader />
      )}

      {/* Academic Content Phases AC02/AC03 (and later AC04–AC09) — Additive Deep Study Companions for linked Phase 12 / Phase 13 lessons */}
      {getAcademicStudyPhasesForLesson(course.slug, lesson.slug).length > 0 && (
        <AcademicPhasesCompanionPanel
          compactHeader
          onlyPhaseIds={getAcademicStudyPhasesForLesson(course.slug, lesson.slug).map((p) => p.academicPhase)}
        />
      )}

      {/* Report an Error or Punjab Local Variation (P07.14-P07.15) */}
      <section className="pt-4 border-t border-[var(--border-hairline)]">
        <ReportErrorPanel
          targetType="lesson"
          targetId={lesson.id}
          targetTitle={lesson.title}
          currentRevision="v2.0"
          defaultAffectedLabel={`Module ${moduleCode} · ${lesson.slug}`}
        />
      </section>
    </article>
  );
}
