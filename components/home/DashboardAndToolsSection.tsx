'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Landmark } from 'lucide-react';
import { useAcademy } from '@/components/AcademyProvider';
import { ACADEMY_COURSE_CATALOG as ACADEMY_COURSES } from '@/lib/course-catalog';
import { summarizeCanonicalProgress } from '@/lib/learner-progress';
import {
  PRACTICE_TOOLS,
  COMMERCIAL_TIERS_PROPOSED,
} from '@/lib/navigation/catalogue';
import { StatusIndicator } from '@/components/ui/StatusIndicator';
import juliusCaesarForum from '../../src/assets/images/julius_caesar_forum_1797246786439.jpg';

export function DashboardAndToolsSection() {
  const { user, progressMap } = useAcademy();
  const [caesarImgErr, setCaesarImgErr] = useState(false);

  const { totalLessons, completedLessons, remainingLessons, progressPct } =
    summarizeCanonicalProgress(ACADEMY_COURSES, progressMap);

  // Truthful metrics: zero fabricated stats; upcoming metrics marked transparently
  const dashboardCards = [
    { label: 'Completed Lessons', value: `${completedLessons}`, note: 'Verified canonical count' },
    { label: 'Remaining Lessons', value: `${remainingLessons}`, note: `Out of ${totalLessons} active lessons` },
    { label: 'Study Progress', value: `${progressPct}%`, note: 'Real completion ratio' },
    { label: 'Daily Study Time', value: '—', note: 'Time tracking pending' },
    { label: 'Weekly Study Time', value: '—', note: 'Time tracking pending' },
    { label: 'Learning Streak', value: '—', note: 'Streak ledger pending' },
    { label: 'Saved Judgments', value: user ? 'Sync in Notebook' : 'Sign in', note: 'View in /notebook' },
    { label: 'Bookmarks & Notes', value: user ? 'Open Notebook' : 'Sign in', note: 'Private user workspace' },
  ];

  return (
    <>
      {/* SECTION 11: LEARNING DASHBOARD PREVIEW (P02.16 Section 11 — Zero Fabricated Stats) */}
      <section
        id="learning-dashboard"
        aria-labelledby="dashboard-preview-heading"
        className="py-16 border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]"
      >
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider uppercase text-[var(--link-color)] mb-2">
                Student Chamber Metrics · Real Data Only
              </p>
              <h2
                id="dashboard-preview-heading"
                className="type-chapter-heading text-2xl sm:text-3xl lg:text-4xl"
              >
                Learning Dashboard Preview
              </h2>
              <p className="text-sm text-[var(--ink-secondary)] mt-2">
                Reflects genuine lesson completions from your account/session. Study timers and streaks are explicitly marked as upcoming rather than populated with synthetic numbers.
              </p>
            </div>
            <Link
              href="/notebook"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--link-color)] hover:underline whitespace-nowrap"
            >
              <span>Open My Chamber Notebook</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {dashboardCards.map((card) => (
              <div
                key={card.label}
                className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5"
              >
                <p className="text-xs text-[var(--ink-muted)]">{card.label}</p>
                <p className="font-mono-legal text-2xl font-semibold text-[var(--ink-primary)] mt-1.5">
                  {card.value}
                </p>
                <p className="text-[11px] text-[var(--ink-muted)] mt-1.5">{card.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 12: PROFESSIONAL PRACTICE TOOLS (P02.16 Section 12) */}
      <section
        id="practice-tools"
        aria-labelledby="practice-tools-heading"
        className="py-16 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]"
      >
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <div className="max-w-2xl mb-8">
            <p className="text-xs font-semibold tracking-wider uppercase text-[var(--link-color)] mb-2">
              Litigation Chamber Utilities · Honest Availability
            </p>
            <h2
              id="practice-tools-heading"
              className="type-chapter-heading text-2xl sm:text-3xl lg:text-4xl"
            >
              Professional Practice Tools
            </h2>
            <p className="text-sm text-[var(--ink-secondary)] mt-2">
              Every tool displays its real implementation state. Active workbenches open directly; future-phase simulators route to transparent capability briefings.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PRACTICE_TOOLS.map((tool) => {
              const isAvailable = tool.status === 'available';
              return (
                <Link
                  key={tool.slug}
                  href={tool.href}
                  className="group border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/55 p-5 flex flex-col justify-between gap-4 hover:border-[var(--accent-burgundy)] hover:bg-[var(--bg-surface)] transition-colors"
                >
                  <div className="space-y-2">
                    <StatusIndicator
                      kind={isAvailable ? 'available' : 'pending'}
                      label={tool.targetPhase}
                    />
                    <h3 className="font-display text-lg font-semibold text-[var(--ink-primary)] group-hover:text-[var(--link-color)] transition-colors">
                      {tool.title}
                    </h3>
                    <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                      {tool.summary}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--link-color)]">
                    <span>{isAvailable ? 'Open Tool' : 'View Planned Scope'}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECONDARY CULTURAL & HISTORICAL ILLUSTRATION: JULIUS CAESAR IN THE ROMAN FORUM (P02.12 & P02.13) */}
      <section
        aria-labelledby="classical-heritage-heading"
        className="py-16 border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]"
      >
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <figure className="lg:col-span-7 border border-[var(--border-ornamental)] bg-[var(--bg-surface)] overflow-hidden">
              <div className="relative aspect-[16/9] w-full bg-[var(--bg-subtle)]">
                {!caesarImgErr ? (
                  <Image
                    src={juliusCaesarForum}
                    alt="Imagined historical oil painting depicting Julius Caesar in Roman attire addressing citizens and scribes holding open bound wooden wax tablets on the marble steps of a Roman forum."
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    referrerPolicy="no-referrer"
                    onError={() => setCaesarImgErr(true)}
                    className="object-cover"
                  />
                ) : (
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                    <Landmark className="w-8 h-8 text-[var(--link-color)] mb-2" aria-hidden="true" />
                    <p className="font-display text-base">Roman Civic Discourse — Imagined Historical Illustration</p>
                  </div>
                )}
              </div>
              <figcaption className="px-4 py-3 border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs text-[var(--ink-muted)] leading-relaxed">
                <strong className="text-[var(--ink-primary)]">
                  Imagined Historical Illustration (CLPA-ART-002):
                </strong>{' '}
                AI-generated classical painting depicting public civic address and bound wax tablets in a Roman forum. Presented strictly as a secondary cultural visual—not documentary evidence, not an authenticated historical record, and not implying that modern Indian criminal procedure derives from the depicted scene.
              </figcaption>
            </figure>

            <div className="lg:col-span-5 space-y-4">
              <StatusIndicator kind="info" label="Secondary cultural illustration" />
              <h2
                id="classical-heritage-heading"
                className="type-chapter-heading text-2xl sm:text-3xl"
              >
                Public Discourse, Written Records &amp; Disciplined Advocacy
              </h2>
              <p className="type-explanation text-sm sm:text-base">
                Across legal traditions—from classical civic debate recorded on bound wax tablets to modern Indian criminal trials governed by the Constitution of India, BNS, BNSS, and BSA—procedural fairness depends on accurate written records, open reasoning, and disciplined advocacy.
              </p>
              <p className="type-reading-note">
                Provenance Note: All artwork licences, generation methods, and imagined-historical disclosures are tracked transparently in the{' '}
                <Link href="/design-system#media-registry" className="font-semibold text-[var(--link-color)] underline">
                  Academy Media Asset Registry
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PROPOSED EDUCATIONAL ACCESS MODELS (P02.17 — Zero Payment Activation) */}
      <section
        id="access-models"
        aria-labelledby="access-models-heading"
        className="py-16 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]"
      >
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider uppercase text-[var(--link-color)] mb-2">
                Educational Access Architecture · Non-Commercial Phase 02 Preview
              </p>
              <h2
                id="access-models-heading"
                className="type-chapter-heading text-2xl sm:text-3xl"
              >
                Free Learning &amp; Proposed Future Plans
              </h2>
              <p className="text-sm text-[var(--ink-secondary)] mt-2">
                All currently published content is free to read. No payment gateways, subscriptions, or paid walls are active in this phase.
              </p>
            </div>
            <StatusIndicator kind="proposed" label="Payments disabled · Separate approval required" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {COMMERCIAL_TIERS_PROPOSED.map((tier) => (
              <div
                key={tier.id}
                className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/55 p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <StatusIndicator
                    kind={tier.status === 'available' ? 'available' : 'proposed'}
                    label={tier.availabilityLabel}
                  />
                  <h3 className="font-display text-lg font-semibold text-[var(--ink-primary)]">
                    {tier.name}
                  </h3>
                  <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                    {tier.summary}
                  </p>
                </div>
                <ul className="pt-3 border-t border-[var(--border-hairline)] space-y-1.5 text-xs text-[var(--ink-muted)] list-disc pl-4">
                  {tier.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
