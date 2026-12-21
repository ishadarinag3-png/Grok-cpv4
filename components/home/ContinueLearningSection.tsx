'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, BookOpenCheck, FolderOpen } from 'lucide-react';
import { useAcademy } from '@/components/AcademyProvider';
import { ACADEMY_COURSE_CATALOG as ACADEMY_COURSES } from '@/lib/course-catalog';
import { summarizeCanonicalProgress } from '@/lib/learner-progress';
import { EmptyState } from '@/components/ui/States';
import { StatusIndicator } from '@/components/ui/StatusIndicator';

export function ContinueLearningSection() {
  const { user, lastVisited, progressMap } = useAcademy();
  const { totalLessons, completedLessons: completedCount, progressPct: pct } =
    summarizeCanonicalProgress(ACADEMY_COURSES, progressMap);

  return (
    <section
      id="continue-learning"
      aria-labelledby="continue-learning-heading"
      className="py-12 border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)]/35"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-semibold tracking-wider uppercase text-[var(--link-color)] mb-1.5">
              Personalised Chamber Continuity
            </p>
            <h2
              id="continue-learning-heading"
              className="type-chapter-heading text-2xl sm:text-3xl"
            >
              Continue Learning
            </h2>
          </div>
          <p className="text-xs text-[var(--ink-muted)]">
            {user
              ? `Signed in as ${user.displayName || user.email}`
              : 'Local session tracking active · Sign in to sync progress across devices'}
          </p>
        </div>

        {!lastVisited && completedCount === 0 ? (
          <EmptyState
            statusKind="info"
            statusLabel="No recent lesson recorded yet"
            title="Your Chamber Reading History Starts Here"
            description="No lesson or directory visit has been recorded in this session yet. Open Module 00 (Navigating Sangrur & Sunam Criminal Court Offices) to begin building genuine study progress—no placeholder achievements are fabricated."
            actionHref="/courses/module-0-orientation-punjab-criminal-courts/navigating-court-offices-sangrur-sunam"
            actionLabel="Begin Module 00 Lesson"
          />
        ) : (
          <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-5 space-y-1.5">
              <div className="flex items-center gap-2">
                <BookOpenCheck className="w-4 h-4 text-[var(--link-color)]" aria-hidden="true" />
                <span className="text-xs font-medium text-[var(--ink-muted)]">Last Visited Lesson</span>
              </div>
              <p className="font-display text-lg font-semibold text-[var(--ink-primary)]">
                {lastVisited ? lastVisited.title : 'Module 00 — Navigating Court Offices'}
              </p>
              {lastVisited && (
                <p className="text-xs text-[var(--ink-muted)] flex items-center gap-1.5">
                  <FolderOpen className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Directory: {lastVisited.directoryTitle}</span>
                </p>
              )}
            </div>

            <div className="lg:col-span-4 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[var(--ink-secondary)] font-medium">Verified Module Progress</span>
                <span className="font-mono-legal font-semibold text-[var(--ink-primary)]">
                  {completedCount}/{totalLessons} ({pct}%)
                </span>
              </div>
              <div
                className="h-2 w-full bg-[var(--bg-subtle)] border border-[var(--border-hairline)] overflow-hidden"
                role="progressbar"
                aria-valuenow={pct}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Canonical lesson completion percentage"
              >
                <div
                  className="h-full bg-[var(--accent-burgundy)] transition-all duration-200"
                  style={{ width: `${pct}%` }}
                />
              </div>
              <StatusIndicator
                kind={completedCount > 0 ? 'success' : 'info'}
                label={completedCount > 0 ? `${completedCount} lesson(s) completed` : 'In progress'}
              />
            </div>

            <div className="lg:col-span-3 flex lg:justify-end">
              <Link
                href={
                  lastVisited?.href ||
                  '/courses/module-0-orientation-punjab-criminal-courts/navigating-court-offices-sangrur-sunam'
                }
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium bg-[var(--accent-burgundy)] text-white hover:bg-[var(--accent-burgundy-hover)] transition-colors min-h-[44px] whitespace-nowrap"
              >
                <span>Resume Learning</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
