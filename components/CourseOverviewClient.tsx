'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { collection, getDocs, limit, query, where } from 'firebase/firestore';
import { ArrowRight, BookOpen, CheckCircle2, ClipboardCheck } from 'lucide-react';
import { db } from '@/lib/firebase';
import { ACADEMY_COURSE_CATALOG as ACADEMY_COURSES } from '@/lib/course-catalog';
import type { AcademyCourse, CourseCatalogEntry } from '@/lib/legal-data-types';
import type { FirestoreLessonRow } from '@/lib/governance';
import { useAcademy } from '@/components/AcademyProvider';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { StatusIndicator } from '@/components/ui/StatusIndicator';

export function CourseOverviewClient({ course }: { course: AcademyCourse | CourseCatalogEntry }) {
  const { language, setLanguage, progressMap } = useAcademy();
  const [liveLessons, setLiveLessons] = useState<FirestoreLessonRow[]>([]);
  const [expandedLessonId, setExpandedLessonId] = useState<string | null>(null);
  const moduleCode = String(course.moduleNumber).padStart(2, '0');

  useEffect(() => {
    let cancelled = false;
    const q = query(
      collection(db, 'courses', course.id, 'lessons'),
      where('status', '==', 'published'),
      limit(20)
    );
    getDocs(q)
      .then((snap) => {
        if (cancelled || snap.empty) return;
        const rows: FirestoreLessonRow[] = [];
        snap.forEach((docSnap) => {
          const d = docSnap.data();
          rows.push({
            id: docSnap.id,
            courseId: String(d.courseId || course.id),
            slug: String(d.slug || docSnap.id),
            title: String(d.title || ''),
            titlePa: d.titlePa ? String(d.titlePa) : undefined,
            titleHi: d.titleHi ? String(d.titleHi) : undefined,
            summary: String(d.summary || ''),
            contentEn: String(d.contentEn || ''),
            contentPa: d.contentPa ? String(d.contentPa) : undefined,
            contentHi: d.contentHi ? String(d.contentHi) : undefined,
            whoPerforms: d.whoPerforms ? String(d.whoPerforms) : undefined,
            whichOffice: d.whichOffice ? String(d.whichOffice) : undefined,
            requiredDocument: d.requiredDocument ? String(d.requiredDocument) : undefined,
            governingStatute: d.governingStatute ? String(d.governingStatute) : undefined,
            nextStep: d.nextStep ? String(d.nextStep) : undefined,
            commonObjections: d.commonObjections ? String(d.commonObjections) : undefined,
            remedyProcedure: d.remedyProcedure ? String(d.remedyProcedure) : undefined,
            status: 'published',
          });
        });
        setLiveLessons(rows);
      })
      .catch(() => {
        // Parent Firestore course doc is optional when no supplemental lessons have been authored yet
      });
    return () => {
      cancelled = true;
    };
  }, [course.id]);

  const courseIdx = ACADEMY_COURSES.findIndex((c) => c.id === course.id);
  const prevCourse = courseIdx > 0 ? ACADEMY_COURSES[courseIdx - 1] : null;
  const nextCourse =
    courseIdx >= 0 && courseIdx < ACADEMY_COURSES.length - 1
      ? ACADEMY_COURSES[courseIdx + 1]
      : null;

  const totalMcqs = course.lessons.reduce((sum, l) => sum + ('mcqCount' in l ? l.mcqCount : l.mcqs.length), 0);
  const completedCount = course.lessons.filter((l) => progressMap[l.id]?.completed).length;

  return (
    <div className="mx-auto max-w-[1040px] px-4 sm:px-6 py-10">
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Curriculum Directory', href: '/courses' },
          { label: `Module ${moduleCode}` },
        ]}
        parentHref="/courses"
        parentLabel="Curriculum Directory"
        courseHref="/#practice-directories"
        courseLabel="Practice Directories"
        showRoadmapReturn
        previousChapter={
          prevCourse
            ? {
                label: `Prev: Module ${String(prevCourse.moduleNumber).padStart(2, '0')}`,
                href: `/courses/${prevCourse.slug}`,
              }
            : null
        }
        nextChapter={
          nextCourse
            ? {
                label: `Next: Module ${String(nextCourse.moduleNumber).padStart(2, '0')}`,
                href: `/courses/${nextCourse.slug}`,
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

      {/* Module Header */}
      <header className="pb-8 border-b border-[var(--border-hairline)] space-y-4">
        <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--ink-muted)]">
          <StatusIndicator kind="available" label="Active canonical module" />
          <span className="font-mono-legal">
            Module {moduleCode} · {course.subjectTag}
          </span>
          <span aria-hidden="true">·</span>
          <span>{course.jurisdictionFocus}</span>
        </div>

        <h1 className="type-chapter-heading text-3xl sm:text-4xl text-balance leading-tight">
          {language === 'pa'
            ? course.titlePa
            : language === 'hi'
              ? course.titleHi
              : course.title}
        </h1>

        {language === 'bilingual' && (
          <p lang="pa" className="font-gurmukhi text-lg text-[var(--link-color)]">
            {course.titlePa}
          </p>
        )}

        <p className="text-sm sm:text-base text-[var(--ink-secondary)] max-w-3xl leading-relaxed">
          {language === 'pa' ? course.summaryPa : course.summary}
        </p>

        <div className="pt-2 flex flex-wrap items-center gap-6 text-xs text-[var(--ink-muted)] tabular-nums">
          <span>
            Chapters: <strong className="text-[var(--ink-primary)]">{course.lessons.length}</strong>
          </span>
          <span>
            Self-Assessment MCQs:{' '}
            <strong className="text-[var(--ink-primary)]">{totalMcqs}</strong>
          </span>
          <span>
            Your Progress:{' '}
            <strong className="text-[var(--ink-primary)]">
              {completedCount}/{course.lessons.length} completed
            </strong>
          </span>
        </div>
      </header>

      {/* Chapters List */}
      <section className="py-8 space-y-6" aria-label="Module Chapters">
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
            Canonical Chapters &amp; Courtroom Operational Sheets
          </h2>
        </div>

        <div className="divide-y divide-[var(--border-hairline)] border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
          {course.lessons.map((lesson, idx) => {
            const progress = progressMap[lesson.id];
            return (
              <div
                key={lesson.id}
                className="p-6 flex flex-col lg:flex-row lg:items-start justify-between gap-6"
              >
                <div className="space-y-2.5 max-w-3xl">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--ink-muted)] font-mono-legal">
                    <span>
                      Chapter {String(idx + 1).padStart(2, '0')} · {lesson.id}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{lesson.governingStatute}</span>
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-[var(--ink-primary)] leading-snug">
                    <Link
                      href={`/courses/${course.slug}/${lesson.slug}`}
                      className="hover:text-[var(--link-color)] transition-colors"
                    >
                      {language === 'pa'
                        ? lesson.titlePa
                        : language === 'hi'
                          ? lesson.titleHi
                          : lesson.title}
                    </Link>
                  </h3>

                  {language === 'bilingual' && (
                    <p lang="pa" className="font-gurmukhi text-sm text-[var(--link-color)]">
                      {lesson.titlePa}
                    </p>
                  )}

                  <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                    {language === 'pa' ? lesson.summaryPa : lesson.summary}
                  </p>

                  <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[var(--ink-muted)]">
                    <p>
                      <strong className="text-[var(--ink-primary)]">Office:</strong>{' '}
                      {lesson.whichOffice}
                    </p>
                    <p>
                      <strong className="text-[var(--ink-primary)]">Required Papers:</strong>{' '}
                      {lesson.requiredDocument}
                    </p>
                  </div>

                  <div className="pt-1 flex flex-wrap items-center gap-4 text-xs text-[var(--ink-muted)]">
                    <span className="inline-flex items-center gap-1.5">
                      <ClipboardCheck className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{('checklistCount' in lesson ? lesson.checklistCount : lesson.checklist.length)} Checklist Steps</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>
                        {('mcqCount' in lesson ? lesson.mcqCount : lesson.mcqs.length)} {('mcqCount' in lesson ? lesson.mcqCount : lesson.mcqs.length) === 1 ? 'MCQ' : 'MCQs'} with
                        Statutory Explanation
                      </span>
                    </span>
                    {progress?.completed && (
                      <span className="inline-flex items-center gap-1.5 font-medium text-[var(--status-success-fg)]">
                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>
                          Completed ({progress.mcqScore}/{progress.mcqTotal})
                        </span>
                      </span>
                    )}
                  </div>
                </div>

                <div className="shrink-0 flex items-center">
                  <Link
                    href={`/courses/${course.slug}/${lesson.slug}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold bg-[var(--accent-burgundy)] text-white hover:bg-[var(--accent-burgundy-hover)] transition-colors whitespace-nowrap min-h-[42px]"
                  >
                    <span>{progress?.completed ? 'Review Chapter' : 'Open Chapter'}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Owner-Published Supplemental Firestore Briefings (Phase 04) */}
      {liveLessons.length > 0 && (
        <section
          className="py-8 border-t border-[var(--border-hairline)] space-y-5"
          aria-label="Owner-Published Supplemental Briefings"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--link-color)]">
              Owner-Published Supplemental Briefings · Firestore Live
            </p>
            <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)] mt-1">
              Additional Chambers Practice Notes ({liveLessons.length})
            </h2>
          </div>

          <div className="divide-y divide-[var(--border-hairline)] border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
            {liveLessons.map((item) => {
              const isOpen = expandedLessonId === item.id;
              const displayTitle =
                language === 'pa' && item.titlePa
                  ? item.titlePa
                  : language === 'hi' && item.titleHi
                    ? item.titleHi
                    : item.title;
              const displayBody =
                language === 'pa' && item.contentPa
                  ? item.contentPa
                  : language === 'hi' && item.contentHi
                    ? item.contentHi
                    : item.contentEn;

              return (
                <article key={item.id} className="p-6 space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div className="space-y-1.5">
                      <p className="text-xs font-mono-legal text-[var(--ink-muted)]">
                        Supplemental Briefing · {item.governingStatute || item.id}
                      </p>
                      <h3 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
                        {displayTitle}
                      </h3>
                      {language === 'bilingual' && item.titlePa && (
                        <p lang="pa" className="font-gurmukhi text-sm text-[var(--link-color)]">
                          {item.titlePa}
                        </p>
                      )}
                      <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                        {item.summary}
                      </p>
                    </div>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setExpandedLessonId(isOpen ? null : item.id)}
                      className="shrink-0 px-4 py-2 text-xs font-semibold border border-[var(--border-hairline)] text-[var(--ink-primary)] hover:border-[var(--accent-burgundy)] min-h-[38px]"
                    >
                      {isOpen ? 'Hide Briefing' : 'Read Briefing'}
                    </button>
                  </div>

                  {isOpen && (
                    <div className="pt-4 border-t border-[var(--border-hairline)] space-y-4">
                      <p className="text-sm text-[var(--ink-primary)] leading-relaxed whitespace-pre-line">
                        {displayBody}
                      </p>
                      {language === 'bilingual' && item.contentPa && (
                        <p
                          lang="pa"
                          className="font-gurmukhi text-sm text-[var(--ink-secondary)] leading-relaxed whitespace-pre-line pt-3 border-t border-[var(--border-hairline)]"
                        >
                          {item.contentPa}
                        </p>
                      )}
                      {(item.whoPerforms ||
                        item.whichOffice ||
                        item.requiredDocument ||
                        item.nextStep ||
                        item.commonObjections ||
                        item.remedyProcedure) && (
                        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs bg-[var(--bg-canvas)] p-4 border border-[var(--border-hairline)]">
                          {item.whoPerforms && (
                            <div>
                              <dt className="font-semibold text-[var(--ink-primary)]">Who Performs</dt>
                              <dd className="text-[var(--ink-secondary)] mt-0.5">{item.whoPerforms}</dd>
                            </div>
                          )}
                          {item.whichOffice && (
                            <div>
                              <dt className="font-semibold text-[var(--ink-primary)]">Office / Court</dt>
                              <dd className="text-[var(--ink-secondary)] mt-0.5">{item.whichOffice}</dd>
                            </div>
                          )}
                          {item.requiredDocument && (
                            <div>
                              <dt className="font-semibold text-[var(--ink-primary)]">Required Papers</dt>
                              <dd className="text-[var(--ink-secondary)] mt-0.5">{item.requiredDocument}</dd>
                            </div>
                          )}
                          {item.nextStep && (
                            <div>
                              <dt className="font-semibold text-[var(--ink-primary)]">Next Step</dt>
                              <dd className="text-[var(--ink-secondary)] mt-0.5">{item.nextStep}</dd>
                            </div>
                          )}
                          {item.commonObjections && (
                            <div className="sm:col-span-2">
                              <dt className="font-semibold text-[var(--ink-primary)]">Common Objections</dt>
                              <dd className="text-[var(--ink-secondary)] mt-0.5">{item.commonObjections}</dd>
                            </div>
                          )}
                          {item.remedyProcedure && (
                            <div className="sm:col-span-2">
                              <dt className="font-semibold text-[var(--ink-primary)]">Practical Remedy</dt>
                              <dd className="text-[var(--ink-secondary)] mt-0.5">{item.remedyProcedure}</dd>
                            </div>
                          )}
                        </dl>
                      )}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
