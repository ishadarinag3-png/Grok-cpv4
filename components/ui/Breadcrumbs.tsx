'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { navigateAcademyBack } from '@/lib/navigation/back';
import {
  ArrowLeft,
  CornerLeftUp,
  ChevronRight,
  ChevronLeft,
  Map,
  BookOpen,
} from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface ChapterLink {
  label: string;
  href: string;
}

export function Breadcrumbs({
  items,
  parentHref,
  parentLabel,
  courseHref,
  courseLabel,
  showRoadmapReturn = false,
  previousChapter,
  nextChapter,
}: {
  items: BreadcrumbItem[];
  parentHref: string;
  parentLabel: string;
  courseHref?: string;
  courseLabel?: string;
  showRoadmapReturn?: boolean;
  previousChapter?: ChapterLink | null;
  nextChapter?: ChapterLink | null;
}) {
  const router = useRouter();

  const handleHistoryBack = () => {
    navigateAcademyBack(router, parentHref, window);
  };

  return (
    <div className="mb-6 pb-4 border-b border-[var(--border-hairline)] space-y-3">
      {/* Hierarchical Breadcrumb Trail (works reliably from direct shared links) */}
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <React.Fragment key={`${item.label}-${idx}`}>
              {idx > 0 && (
                <ChevronRight
                  className="w-3.5 h-3.5 text-[var(--ink-muted)] shrink-0"
                  aria-hidden="true"
                />
              )}
              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className="text-[var(--ink-muted)] hover:text-[var(--link-color)] transition-colors"
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={isLast ? 'page' : undefined}
                  className="font-medium text-[var(--ink-primary)]"
                >
                  {item.label}
                </span>
              )}
            </React.Fragment>
          );
        })}
      </nav>

      {/* Distinct History Back vs Hierarchical Up + Context Links (P02.20) */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleHistoryBack}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--accent-burgundy)] transition-colors min-h-[36px]"
          >
            <ArrowLeft className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Back</span>
          </button>

          <Link
            href={parentHref}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--link-color)] hover:border-[var(--accent-burgundy)] transition-colors min-h-[36px]"
          >
            <CornerLeftUp className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{`Up to ${parentLabel}`}</span>
          </Link>

          {courseHref && courseLabel && (
            <Link
              href={courseHref}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition-colors min-h-[36px]"
            >
              <BookOpen className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{courseLabel}</span>
            </Link>
          )}

          {showRoadmapReturn && (
            <Link
              href="/#roadmap"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition-colors min-h-[36px]"
            >
              <Map className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Return to Roadmap (00–17)</span>
            </Link>
          )}
        </div>

        {(previousChapter || nextChapter) && (
          <div className="flex flex-wrap items-center gap-2">
            {previousChapter && (
              <Link
                href={previousChapter.href}
                className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--accent-navy)] transition-colors min-h-[36px]"
              >
                <ChevronLeft className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span className="truncate max-w-[160px]">{previousChapter.label}</span>
              </Link>
            )}
            {nextChapter && (
              <Link
                href={nextChapter.href}
                className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--accent-navy)] transition-colors min-h-[36px]"
              >
                <span className="truncate max-w-[160px]">{nextChapter.label}</span>
                <ChevronRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </Link>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
