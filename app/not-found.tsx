import Link from 'next/link';
import { ArrowLeft, BookOpen, Scale } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div className="mx-auto max-w-[820px] px-4 sm:px-6 py-16 sm:py-24">
      <div className="border border-[var(--border-ornamental)] bg-[var(--bg-surface)] p-8 sm:p-10 space-y-5">
        <div className="flex items-center gap-2 text-xs font-mono-legal uppercase tracking-wider text-[var(--link-color)]">
          <Scale className="w-4 h-4" aria-hidden="true" />
          <span>HTTP 404 · Record Not Found</span>
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[var(--ink-primary)]">
          Requested Legal Reference Not Found
        </h1>
        <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
          The requested module, lesson, or practice page does not exist at this URL. Return to the Criminal Law Practice Academy directory or open the Punjab Practice Lab to continue your study.
        </p>
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-[var(--accent-burgundy)] text-white hover:bg-[var(--accent-burgundy-hover)]"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Return Home</span>
          </Link>
          <Link
            href="/courses"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] hover:border-[var(--accent-burgundy)]"
          >
            <BookOpen className="w-4 h-4" aria-hidden="true" />
            <span>Open Curriculum Directory</span>
          </Link>
          <Link
            href="/practice-lab"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] hover:border-[var(--accent-burgundy)]"
          >
            <span>Punjab Practice Lab</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
