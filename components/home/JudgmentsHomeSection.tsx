'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, ExternalLink, Scale } from 'lucide-react';
import { useAcademy } from '@/components/AcademyProvider';
import { SAMPLE_JUDGMENTS } from '@/lib/legal-reference-data';
import { DAILY_JUDGMENT_PORTALS } from '@/lib/navigation/catalogue';
import { StatusIndicator } from '@/components/ui/StatusIndicator';
import { EmptyState } from '@/components/ui/States';

export function JudgmentsHomeSection() {
  const { language } = useAcademy();

  return (
    <section
      id="judgments-overview"
      aria-labelledby="judgments-overview-heading"
      className="py-16 border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 space-y-14">
        {/* SECTION 8: LANDMARK JUDGMENTS (Truthful Empty State + Preview Template Transparency) */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider uppercase text-[var(--link-color)] mb-2">
                Landmark Criminal Precedents · Zero-Fabrication Verification
              </p>
              <h2
                id="judgments-overview-heading"
                className="type-chapter-heading text-2xl sm:text-3xl lg:text-4xl"
              >
                Landmark Judgments
              </h2>
            </div>
            <Link
              href="/judgments"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--link-color)] hover:underline whitespace-nowrap"
            >
              <span>Inspect Judgment Schema &amp; Sample Templates</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          <EmptyState
            statusKind="unverified"
            statusLabel="No verified landmark judgments published yet"
            title="Awaiting Sole-Owner Verified Landmark Rulings"
            description="In strict compliance with our Zero-Fabrication policy, no unverified case citations or invented judgment dates are presented as landmark authority. Once the Sole Owner verifies and publishes genuine Supreme Court and Punjab & Haryana High Court criminal rulings through the Owner Studio, they will appear here with neutral citations, court bench metadata, verification status, and official source links."
            actionHref="/judgments"
            actionLabel="View Schema Preview & Official Portals"
          />

          {/* Clearly Disclosed Sample Schema Previews (Preserved from Phase 01) */}
          <div className="mt-6">
            <p className="text-xs font-medium text-[var(--ink-muted)] mb-3">
              Schema Demonstration Previews (Explicitly Labelled Sample Records — Not Real Citations):
            </p>
            <div className="divide-y divide-[var(--border-hairline)] border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
              {SAMPLE_JUDGMENTS.map((j) => (
                <div
                  key={j.id}
                  className="p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                >
                  <div className="max-w-3xl space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--ink-muted)]">
                      <StatusIndicator kind="unverified" label="Sample preview record" />
                      <span>{j.courtName}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-legal">{j.decisionDate}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-legal">{j.citation}</span>
                    </div>
                    <h3 className="font-display text-lg font-semibold text-[var(--ink-primary)]">
                      {j.caseTitle}
                    </h3>
                    <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                      {language === 'pa'
                        ? j.headnotePa
                        : language === 'hi'
                          ? j.headnoteHi
                          : j.headnote}
                    </p>
                  </div>

                  <Link
                    href={`/judgments/${j.slug}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium border border-[var(--border-hairline)] text-[var(--ink-primary)] hover:border-[var(--accent-burgundy)] whitespace-nowrap shrink-0 self-start lg:self-center min-h-[40px]"
                  >
                    <Scale className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Inspect Template</span>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* SECTION 9: DAILY JUDGMENTS (Official Portals + Explicit Date Distinction — Zero Fake Live Feed) */}
        <div className="pt-10 border-t border-[var(--border-hairline)]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider uppercase text-[var(--link-color)] mb-2">
                Daily Judgments Portal · Verified Primary Sources
              </p>
              <h2 className="type-chapter-heading text-2xl sm:text-3xl">
                Daily Judgments — Official Court Repositories
              </h2>
              <p className="text-sm text-[var(--ink-secondary)] mt-2">
                Phase 08 Official Court Connectors default safely to manual link verification until enabled by the Sole Owner. Consult the verified official court portals or open direct order search tools below.
              </p>
            </div>
            <Link
              href="/daily-judgments"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold bg-[var(--accent-navy)] text-white hover:opacity-95 whitespace-nowrap self-start sm:self-end min-h-[40px]"
            >
              <span>Open Daily Judgments Entry Page</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {DAILY_JUDGMENT_PORTALS.map((portal) => (
              <article
                key={portal.id}
                className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <StatusIndicator kind="source-available" label="Official source available" />
                    <StatusIndicator
                      kind={portal.feedStatus === 'integration-pending' ? 'integration-pending' : 'pending'}
                      label={
                        portal.feedStatus === 'integration-pending'
                          ? 'Feed integration pending'
                          : 'No reviewed judgments yet'
                      }
                    />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-[var(--ink-primary)]">
                    {portal.courtName}
                  </h3>
                  <p className="text-xs text-[var(--ink-muted)]">{portal.jurisdiction}</p>
                  <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                    {portal.scopeNote}
                  </p>
                </div>

                <div className="pt-3 border-t border-[var(--border-hairline)] space-y-2">
                  <dl className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px]">
                    <div>
                      <dt className="text-[var(--ink-muted)]">Judgment Date</dt>
                      <dd className="font-mono-legal text-[var(--ink-primary)]">Per Official Order</dd>
                    </div>
                    <div>
                      <dt className="text-[var(--ink-muted)]">Upload Date</dt>
                      <dd className="font-mono-legal text-[var(--ink-primary)]">None Imported</dd>
                    </div>
                    <div>
                      <dt className="text-[var(--ink-muted)]">Last Source Check</dt>
                      <dd className="text-[var(--ink-secondary)]">Manual Only (Ph. 08)</dd>
                    </div>
                  </dl>
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <a
                      href={portal.portalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--link-color)] hover:underline"
                    >
                      <span>Visit Official Portal ({portal.portalUrl.replace('https://', '').replace(/\/$/, '')})</span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </a>
                    {portal.directSearchUrl && (
                      <a
                        href={portal.directSearchUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-burgundy)] hover:underline"
                      >
                        <span>{portal.directSearchLabel || 'Direct Search'}</span>
                        <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
