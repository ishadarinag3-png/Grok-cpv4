'use client';

import React, { useEffect, useState } from 'react';
import Markdown from 'react-markdown';
import { CheckCircle2, BookmarkPlus, Check } from 'lucide-react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '@/lib/firebase';
import { useAcademy } from '@/components/AcademyProvider';
import {
  ACADEMY_COURSES,
  type AcademyCourse,
  type PracticalLesson,
} from '@/lib/legal-data';
import { evaluateLessonAssessment } from '@/lib/learner-progress';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { ReportErrorPanel } from '@/components/phase07/ReportErrorPanel';
import { getAc01ChaptersForLesson } from '@/lib/academic-phases/ac01-phase01';
import { AcademicPhase01CompanionPanel } from '@/components/AcademicPhase01CompanionPanel';
import { getAcademicStudyPhasesForLesson } from '@/lib/academic-phases/registry';
import { AcademicPhasesCompanionPanel } from '@/components/AcademicPhasesCompanionPanel';

export function LessonDetailClient({
  course,
  lesson,
}: {
  course: AcademyCourse;
  lesson: PracticalLesson;
}) {
  const {
    language,
    setLanguage,
    user,
    signIn,
    progressMap,
    progressSaveStatus,
    pendingProgressRetries,
    retryPendingProgressWrites,
    saveLessonProgress,
    recordVisit,
  } = useAcademy();
  const [checkedSteps, setCheckedSteps] = useState<Record<number, boolean>>({});
  const [mcqAnswers, setMcqAnswers] = useState<Record<string, number>>({});
  const [saveState,setSaveState]=useState("");
  const [mcqSubmitted, setMcqSubmitted] = useState(false);
  const [savedNote, setSavedNote] = useState(false);

  const existingProgress = progressMap[lesson.id];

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

  const handleSubmitMcq = async () => {
    const result = evaluateLessonAssessment(lesson.mcqs, mcqAnswers);
    if (!result.allAnswered || result.total === 0) return;
    setMcqSubmitted(true);
    setSaveState("Saving…");
    try {
      await saveLessonProgress(lesson.id, course.slug, result.completed, result.score, result.total);
      setSaveState(
        result.completed
          ? `Progress saved (${result.score}/${result.total} — Completed)`
          : `Assessment recorded (${result.score}/${result.total}) — review explanations and retake to mark complete`
      );
    } catch { setSaveState("Save failed. Submit again to retry."); }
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
          {language === 'pa' ? lesson.summaryPa : language === 'hi' ? 'English summary · '+lesson.summary : lesson.summary}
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

          {existingProgress?.completed && (
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent-burgundy)]">
              <CheckCircle2 className="w-4 h-4" />
              <span>
                Completed (Canonical Progress: {existingProgress.mcqScore}/{existingProgress.mcqTotal})
              </span>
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
              <div className="legal-prose text-sm">
                <Markdown>{lesson.contentPa}</Markdown>
              </div>
            </div>
          </div>
        ) : (
          <div className="p-6 sm:p-8 border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
            <div className="legal-prose text-sm sm:text-base">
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
      <section className="py-8">
        <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)] mb-2">
          Chamber Self-Assessment MCQ
        </h2>
        <p className="text-xs text-[var(--ink-muted)] mb-6">
          Scores are stored against the canonical lesson identifier ({lesson.id}) across all reading languages.
        </p>

        <div className="space-y-6">
          {lesson.mcqs.map((q, qIdx) => {
            const selected = mcqAnswers[q.id];
            return (
              <div
                key={q.id}
                className="p-6 border border-[var(--border-hairline)] bg-[var(--bg-surface)]"
              >
                <p className="text-sm font-semibold text-[var(--ink-primary)] mb-4">
                  {qIdx + 1}. {q.question}
                </p>
                <div className="space-y-2.5">
                  {q.options.map((opt, optIdx) => {
                    const isPicked = selected === optIdx;
                    const isCorrect = optIdx === q.correctIndex;
                    return (
                      <label
                        key={optIdx}
                        className={`flex items-start gap-3 p-3 border text-sm cursor-pointer transition-colors ${
                          mcqSubmitted && isCorrect
                            ? 'border-[var(--accent-navy)] bg-[var(--bg-subtle)]'
                            : isPicked
                              ? 'border-[var(--accent-burgundy)] bg-[var(--bg-canvas)]'
                              : 'border-[var(--border-hairline)]'
                        }`}
                      >
                        <input
                          type="radio"
                          name={q.id}
                          checked={isPicked}
                          onChange={() =>
                            setMcqAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                          }
                          className="mt-1 accent-[var(--accent-burgundy)]"
                        />
                        <span className="text-[var(--ink-primary)]">{opt}</span>
                      </label>
                    );
                  })}
                </div>

                {mcqSubmitted && (
                  <div className="mt-4 p-4 bg-[var(--bg-canvas)] border border-[var(--border-hairline)] text-xs space-y-1">
                    <p className="font-semibold text-[var(--ink-primary)]">
                      {selected === q.correctIndex ? 'Correct Answer' : 'Review Explanation'} ·{' '}
                      <span className="font-mono-legal text-[var(--accent-burgundy)]">
                        {q.statuteRef}
                      </span>
                    </p>
                    <p className="text-[var(--ink-secondary)] leading-relaxed">{q.explanation}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-4">
          <button
            type="button"
            suppressHydrationWarning
            disabled={saveState==="Saving…" || !lesson.mcqs.length || lesson.mcqs.some(q => mcqAnswers[q.id] == null)} onClick={() => void handleSubmitMcq()}
            className="px-6 py-2.5 text-sm font-medium bg-[var(--accent-burgundy)] text-white hover:bg-[var(--accent-burgundy-hover)]"
          >
            {lesson.mcqs.some(q => mcqAnswers[q.id] == null) ? "Answer all questions to submit" : "Submit Assessment & Save Progress"}
          </button>
          <span role="status">{saveState}</span>
          {progressSaveStatus === 'failed' && pendingProgressRetries > 0 && (
            <button
              type="button"
              onClick={async () => {
                setSaveState('Retrying sync…');
                const res = await retryPendingProgressWrites();
                setSaveState(
                  res.failed === 0 && res.succeeded > 0
                    ? 'Pending progress synced'
                    : 'Sync still failing. Check connection and retry.'
                );
              }}
              className="px-3 py-1.5 text-xs font-medium border border-[var(--accent-burgundy)] text-[var(--accent-burgundy)] hover:bg-[var(--bg-subtle)]"
            >
              Retry failed sync ({pendingProgressRetries})
            </button>
          )}
          {(!user || !user.emailVerified) && (
            <span className="text-xs text-[var(--ink-muted)]">
              Progress is saved locally in this browser; sign in with a verified Google account to sync it permanently to your Chamber account.
            </span>
          )}
        </div>
      </section>

      {/* Academic Content Phase 01 (AC01) — Additive Deep Study Companion for linked parent lesson */}
      {getAc01ChaptersForLesson(course.slug, lesson.slug).length > 0 && (
        <AcademicPhase01CompanionPanel compactHeader />
      )}

      {/* Academic Content Phases AC02/AC03 (and later AC04–AC09) — Additive Deep Study Companions for linked Phase 12 / Phase 13 lessons */}
      {getAcademicStudyPhasesForLesson(course.slug, lesson.slug).length > 0 && (
        <AcademicPhasesCompanionPanel
          compactHeader
          onlyPhaseIds={getAcademicStudyPhasesForLesson(course.slug, lesson.slug).map(
            (phase) => phase.academicPhase
          )}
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
