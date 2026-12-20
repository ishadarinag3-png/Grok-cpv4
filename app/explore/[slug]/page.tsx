import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, BookOpen } from 'lucide-react';
import { getExploreTopicBySlug } from '@/lib/navigation/catalogue';
import { ACADEMY_COURSES } from '@/lib/legal-data';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { StatusIndicator } from '@/components/ui/StatusIndicator';
import { EmptyState } from '@/components/ui/States';
import { PunjabCriminalLawsClient } from '@/components/PunjabCriminalLawsClient';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const topic = getExploreTopicBySlug(slug);
  if (!topic) {
    return {
      title: 'Directory Section Not Found',
      robots: { index: false, follow: false },
    };
  }
  return {
    title: `${topic.title} — ${topic.category}`,
    description: topic.summary,
    robots: { index: false, follow: false },
  };
}

export default async function ExploreTopicPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const topic = getExploreTopicBySlug(slug);
  if (!topic) {
    notFound();
  }

  const linkedCourse = topic.linkedCourseSlug
    ? ACADEMY_COURSES.find((c) => c.slug === topic.linkedCourseSlug)
    : undefined;
  const isPunjabLawsDirectory = slug === 'punjab-criminal-laws';

  return (
    <div
      className={`mx-auto ${isPunjabLawsDirectory ? 'max-w-[1140px]' : 'max-w-[980px]'} px-4 sm:px-6 py-10`}
    >
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: topic.parentLabel, href: topic.parentHref },
          { label: topic.title },
        ]}
        parentHref={topic.parentHref}
        parentLabel={topic.parentLabel}
        showRoadmapReturn
      />

      <header className="pb-6 border-b border-[var(--border-hairline)] space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <StatusIndicator
            kind={topic.status === 'available' ? 'available' : 'pending'}
            label={topic.status === 'available' ? 'Available' : 'Educational content pending'}
          />
          <span className="text-xs text-[var(--ink-muted)]">{topic.category}</span>
        </div>

        <h1 className="type-chapter-heading text-3xl sm:text-4xl">{topic.title}</h1>
        {topic.punjabiTitle && (
          <p lang="pa" className="type-punjabi-term text-lg">
            {topic.punjabiTitle}
          </p>
        )}
        <p className="type-explanation text-sm sm:text-base">{topic.summary}</p>
      </header>

      <section className="py-8 space-y-6">
        {isPunjabLawsDirectory ? (
          <PunjabCriminalLawsClient />
        ) : topic.status === 'available' && linkedCourse ? (
          <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-[var(--border-hairline)]">
              <div>
                <p className="font-mono-legal text-xs text-[var(--link-color)]">
                  Module {String(linkedCourse.moduleNumber).padStart(2, '0')} ·{' '}
                  {linkedCourse.jurisdictionFocus}
                </p>
                <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)] mt-1">
                  {linkedCourse.title}
                </h2>
              </div>
              <Link
                href={`/courses/${linkedCourse.slug}`}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-[var(--accent-burgundy)] text-white hover:bg-[var(--accent-burgundy-hover)] whitespace-nowrap shrink-0"
              >
                <span>Open Full Module Overview</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>

            <ul className="divide-y divide-[var(--border-hairline)]">
              {linkedCourse.lessons.map((lesson, idx) => (
                <li
                  key={lesson.id}
                  className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <p className="text-xs font-mono-legal text-[var(--ink-muted)]">
                      Chapter {String(idx + 1).padStart(2, '0')} · {lesson.governingStatute}
                    </p>
                    <p className="font-display text-lg font-semibold text-[var(--ink-primary)]">
                      {lesson.title}
                    </p>
                    <p className="text-xs text-[var(--ink-secondary)]">{lesson.summary}</p>
                  </div>
                  <Link
                    href={`/courses/${linkedCourse.slug}/${lesson.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--link-color)] hover:underline whitespace-nowrap shrink-0"
                  >
                    <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Study Chapter</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : topic.status === 'available' ? (
          <div className="border border-[var(--border-ornamental)] bg-[var(--bg-surface)] p-6 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <StatusIndicator kind="available" label={topic.targetPhase} />
              <StatusIndicator kind="pending" label="Private mechanics test · Awaiting legal review" />
            </div>
            <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
              Open {topic.title} Workspace
            </h2>
            <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
              {topic.summary} All scenarios use fictional training records with server-side rubric evaluation where applicable.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href={topic.relatedHref || '/practice-lab'}
                className="inline-flex items-center gap-2 px-5 py-3 bg-[var(--accent-burgundy)] text-white text-xs font-semibold hover:bg-[var(--accent-burgundy-hover)] min-h-[44px]"
              >
                <span>{topic.relatedLabel || `Launch ${topic.title}`}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/practice-lab"
                className="inline-flex items-center gap-1.5 px-4 py-3 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-burgundy)] min-h-[44px]"
              >
                <span>Open Full Punjab Practice Lab</span>
              </Link>
            </div>
          </div>
        ) : (
          <EmptyState
            statusKind="pending"
            statusLabel={topic.targetPhase}
            title="Substantive Legal Content Scheduled for Upcoming Phase"
            description="In accordance with Criminal Law Practice Academy governance rules, we do not populate unverified procedural guidance or fabricated statutory commentary just to fill a directory. This section’s navigation structure and hierarchical parent paths are verified and ready for reviewed curriculum authoring."
            actionHref={topic.relatedHref || '/courses'}
            actionLabel={topic.relatedLabel || 'Study Active Modules (00–10)'}
          />
        )}

        <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="text-xs text-[var(--ink-secondary)]">
            <p className="font-semibold text-[var(--ink-primary)]">
              Want to inspect official bare acts or daily court portals now?
            </p>
            <p className="mt-0.5">
              Visit our verified Daily Judgments Entry Portal or browse the complete 11-module curriculum.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/judgments"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-burgundy)] hover:underline whitespace-nowrap"
            >
              <span>Search Judgments Archive</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
            <Link
              href="/daily-judgments"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--link-color)] hover:underline whitespace-nowrap"
            >
              <span>Open Daily Judgments Portal</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
