'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, BookOpen, CheckCircle2 } from 'lucide-react';
import { useAcademy } from '@/components/AcademyProvider';
import { ACADEMY_COURSE_CATALOG as ACADEMY_COURSES } from '@/lib/course-catalog';
import { PRACTICE_DIRECTORIES } from '@/lib/navigation/catalogue';
import { StatusIndicator } from '@/components/ui/StatusIndicator';

import heroLadyJustice from '../../src/assets/images/hero_lady_justice_1797235430174.jpg';
import punjabCourtComplex from '../../src/assets/images/punjab_court_complex_1797235431344.jpg';
import advocateChamberDesk from '../../src/assets/images/advocate_chamber_desk_1797235433206.jpg';
import forensicEvidenceLab from '../../src/assets/images/forensic_evidence_lab_1797235433043.jpg';

const COURSE_IMAGES = [
  punjabCourtComplex,
  advocateChamberDesk,
  heroLadyJustice,
  forensicEvidenceLab,
  forensicEvidenceLab,
];

export function PracticeDirectoriesSection() {
  const { language, progressMap } = useAcademy();
  const [directoryFilter, setDirectoryFilter] = useState<'all' | 'available' | 'pending'>('all');

  const visibleDirectories = PRACTICE_DIRECTORIES.filter((dir) => {
    if (directoryFilter === 'all') return true;
    if (directoryFilter === 'available') return dir.status === 'available';
    return dir.status !== 'available';
  });

  return (
    <>
      {/* SECTION 6: 14 FREQUENTLY USED PRACTICE DIRECTORIES (P02.16 Section 6) */}
      <section
        id="practice-directories"
        aria-labelledby="practice-directories-heading"
        className="py-16 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]"
      >
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider uppercase text-[var(--link-color)] mb-2">
                Directory-First Practice Catalogue · 14 Core Chambers
              </p>
              <h2
                id="practice-directories-heading"
                className="type-chapter-heading text-2xl sm:text-3xl lg:text-4xl"
              >
                Frequently Used Practice Directories
              </h2>
              <p className="text-sm text-[var(--ink-secondary)] mt-2">
                All 14 core directories link directly to active curriculum chapters, Punjab practice workspaces, or transparent scope previews without creating duplicate records.
              </p>
            </div>

            <div
              className="inline-flex items-center border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-0.5 self-start lg:self-end"
              role="group"
              aria-label="Filter practice directories by availability"
            >
              {(
                [
                  { id: 'all', label: `All (${PRACTICE_DIRECTORIES.length})` },
                  {
                    id: 'available',
                    label: `Available (${PRACTICE_DIRECTORIES.filter((d) => d.status === 'available').length})`,
                  },
                  {
                    id: 'pending',
                    label: `Upcoming (${PRACTICE_DIRECTORIES.filter((d) => d.status !== 'available').length})`,
                  },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  suppressHydrationWarning
                  aria-pressed={directoryFilter === tab.id}
                  onClick={() => setDirectoryFilter(tab.id)}
                  className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap min-h-[36px] ${
                    directoryFilter === tab.id
                      ? 'bg-[var(--accent-burgundy)] text-white'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {visibleDirectories.map((dir) => {
              const isAvailable = dir.status === 'available';
              return (
                <Link
                  key={dir.slug}
                  href={dir.href}
                  className="group border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/55 p-5 flex flex-col justify-between gap-4 hover:border-[var(--accent-burgundy)] hover:bg-[var(--bg-surface)] transition-colors"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <StatusIndicator
                        kind={isAvailable ? 'available' : 'pending'}
                        label={isAvailable ? 'Available' : 'Content pending'}
                      />
                    </div>
                    <h3 className="font-display text-lg font-semibold text-[var(--ink-primary)] group-hover:text-[var(--link-color)] transition-colors leading-snug">
                      {dir.title}
                    </h3>
                    <p lang="pa" className="font-gurmukhi text-xs text-[var(--link-color)]">
                      {dir.punjabiTitle}
                    </p>
                    <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                      {dir.scope}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[var(--border-hairline)] flex items-center justify-between gap-2 text-[11px] text-[var(--ink-muted)]">
                    <span className="truncate">{dir.targetPhase}</span>
                    <ArrowRight
                      className="w-3.5 h-3.5 text-[var(--link-color)] shrink-0"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ACTIVE CANONICAL CURRICULUM MODULES 00–10 (Phase 03 Expansion) */}
      <section
        id="academy"
        aria-labelledby="active-modules-heading"
        className="py-16 border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]"
      >
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider uppercase text-[var(--link-color)] mb-2">
                Active Practice Curriculum · Modules 00–10 ({ACADEMY_COURSES.length} Canonical Modules)
              </p>
              <h2
                id="active-modules-heading"
                className="type-chapter-heading text-2xl sm:text-3xl lg:text-4xl"
              >
                Structured Criminal Practice Courses &amp; Interactive Assessments
              </h2>
              <p className="text-xs sm:text-sm text-[var(--ink-secondary)] mt-2">
                Every lesson details who acts, which Punjab court office handles the file, required papers, governing statutes (Old vs New Law), objections, and remedies.
              </p>
            </div>
            <Link
              href="/courses"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold bg-[var(--accent-burgundy)] text-white hover:bg-[var(--accent-burgundy-hover)] transition-colors whitespace-nowrap shrink-0 self-start lg:self-end"
            >
              <span>Browse Full Curriculum Directory</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ACADEMY_COURSES.map((course, idx) => {
              const firstLesson = course.lessons[0];
              const doneCount = course.lessons.filter((l) => progressMap[l.id]?.completed).length;
              const isDone = doneCount === course.lessons.length && course.lessons.length > 0;
              const imgAsset = COURSE_IMAGES[idx % COURSE_IMAGES.length];
              const moduleCode = String(course.moduleNumber).padStart(2, '0');

              return (
                <article
                  key={course.id}
                  className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] flex flex-col justify-between"
                >
                  <div>
                    <div className="relative h-40 w-full overflow-hidden border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)]">
                      <Image
                        src={imgAsset}
                        alt={course.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        referrerPolicy="no-referrer"
                        className="object-cover"
                      />
                    </div>

                    <div className="p-6">
                      <p className="text-xs text-[var(--ink-muted)] font-mono-legal">
                        Module {moduleCode} · {course.subjectTag}
                      </p>
                      <h3 className="font-display text-xl font-semibold text-[var(--ink-primary)] mt-1.5 leading-snug">
                        <Link
                          href={`/courses/${course.slug}`}
                          className="hover:text-[var(--link-color)] transition-colors"
                        >
                          {language === 'pa'
                            ? course.titlePa
                            : language === 'hi'
                              ? course.titleHi
                              : course.title}
                        </Link>
                      </h3>
                      {language === 'bilingual' && (
                        <p lang="pa" className="font-gurmukhi text-sm text-[var(--link-color)] mt-1">
                          {course.titlePa}
                        </p>
                      )}
                      <p className="text-sm text-[var(--ink-secondary)] mt-2.5 leading-relaxed">
                        {language === 'pa' ? course.summaryPa : course.summary}
                      </p>
                      <p className="text-xs text-[var(--ink-muted)] mt-3">
                        Jurisdiction Focus: {course.jurisdictionFocus}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 py-4 border-t border-[var(--border-hairline)] flex items-center justify-between gap-2 bg-[var(--bg-canvas)]/50">
                    <span className="text-xs text-[var(--ink-muted)] inline-flex items-center gap-1.5">
                      {isDone ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5 text-[var(--status-success-fg)]" aria-hidden="true" />
                          <span>Completed</span>
                        </>
                      ) : (
                        <>
                          <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>
                            {course.lessons.length}{' '}
                            {course.lessons.length === 1 ? 'Chapter' : 'Chapters'} + MCQ
                          </span>
                        </>
                      )}
                    </span>
                    <div className="flex items-center gap-3 text-xs font-semibold">
                      <Link
                        href={`/courses/${course.slug}`}
                        className="text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:underline whitespace-nowrap"
                      >
                        Overview
                      </Link>
                      {firstLesson && (
                        <Link
                          href={`/courses/${course.slug}/${firstLesson.slug}`}
                          className="text-[var(--link-color)] hover:underline whitespace-nowrap"
                        >
                          Open Lesson →
                        </Link>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
