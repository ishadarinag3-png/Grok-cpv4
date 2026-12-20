'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { collection, getDocs, limit, query } from 'firebase/firestore';
import { Activity, AlertTriangle, CheckCircle2, ExternalLink, Search } from 'lucide-react';
import { db } from '@/lib/firebase';
import {
  OFFICIAL_COURT_ADAPTERS,
  derivePublicAdapterStatus,
  type CourtDeskTabKey,
  type PublicCourtStatusRecord,
} from '@/lib/phase08/daily-judgments-adapters';

const DEFAULT_PUBLIC_STATUSES: PublicCourtStatusRecord[] = OFFICIAL_COURT_ADAPTERS.map((adapter) =>
  derivePublicAdapterStatus(adapter, { reviewedPublishedCount: 0, pendingReviewCount: 0 })
);

async function fetchPublicCourtStatuses(): Promise<PublicCourtStatusRecord[] | null> {
  const snap = await getDocs(query(collection(db, 'publicCourtStatuses'), limit(20)));
  if (snap.empty) return null;

  const byId = new Map<string, PublicCourtStatusRecord>(
    DEFAULT_PUBLIC_STATUSES.map((s) => [s.adapterId, s])
  );
  snap.forEach((docSnap) => {
    const d = docSnap.data();
    const fallback = byId.get(docSnap.id) || DEFAULT_PUBLIC_STATUSES[0];
    byId.set(docSnap.id, {
      adapterId: String(d.adapterId || docSnap.id),
      tabKey:
        d.tabKey === 'sci' || d.tabKey === 'phhc' || d.tabKey === 'sangrur' || d.tabKey === 'statutes'
          ? d.tabKey
          : fallback.tabKey,
      courtName: String(d.courtName || fallback.courtName),
      jurisdiction: String(d.jurisdiction || fallback.jurisdiction),
      portalUrl: String(d.portalUrl || fallback.portalUrl),
      directSearchUrl: String(d.directSearchUrl || fallback.directSearchUrl),
      directSearchLabel: String(d.directSearchLabel || fallback.directSearchLabel),
      mode:
        d.mode === 'official_feed' || d.mode === 'manual_manifest'
          ? d.mode
          : 'link_manual',
      enabled: Boolean(d.enabled),
      healthStatus:
        d.healthStatus === 'degraded' ||
        d.healthStatus === 'offline' ||
        d.healthStatus === 'circuit_open'
          ? d.healthStatus
          : 'healthy',
      lastAttemptAt: String(d.lastAttemptAt || fallback.lastAttemptAt),
      lastSuccessAt: String(d.lastSuccessAt || fallback.lastSuccessAt),
      reviewedPublishedCount:
        typeof d.reviewedPublishedCount === 'number' ? d.reviewedPublishedCount : 0,
      pendingReviewCount:
        typeof d.pendingReviewCount === 'number' ? d.pendingReviewCount : 0,
      neverAssumeEmptyNotice: String(
        d.neverAssumeEmptyNotice || fallback.neverAssumeEmptyNotice
      ),
    });
  });

  return Array.from(byId.values());
}

export function PublicCourtStatusDesk({
  activeTab = 'all',
  compact = false,
}: {
  activeTab?: CourtDeskTabKey;
  compact?: boolean;
}) {
  const [statuses, setStatuses] = useState<PublicCourtStatusRecord[]>(DEFAULT_PUBLIC_STATUSES);

  useEffect(() => {
    let cancelled = false;
    void fetchPublicCourtStatuses()
      .then((next) => {
        if (!cancelled && next) {
          setStatuses(next);
        }
      })
      .catch(() => {
        // Fallback to static verified adapter baseline silently
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const visible =
    activeTab === 'all' ? statuses : statuses.filter((s) => s.tabKey === activeTab);

  return (
    <div className="space-y-4">
      <div className={`grid grid-cols-1 ${compact ? 'md:grid-cols-2' : 'md:grid-cols-2 lg:grid-cols-3'} gap-4`}>
        {visible.map((item) => {
          const isDegraded = item.healthStatus !== 'healthy';
          return (
            <article
              key={item.adapterId}
              className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 flex flex-col justify-between gap-3"
            >
              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                  <span
                    className={`inline-flex items-center gap-1 font-semibold px-2 py-0.5 border ${
                      isDegraded
                        ? 'border-[var(--accent-burgundy)] text-[var(--accent-burgundy)]'
                        : 'border-[var(--status-success-fg)] text-[var(--status-success-fg)]'
                    }`}
                  >
                    {isDegraded ? (
                      <AlertTriangle className="w-3 h-3" aria-hidden="true" />
                    ) : (
                      <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
                    )}
                    <span>
                      {item.healthStatus === 'healthy'
                        ? 'Connector Healthy'
                        : item.healthStatus === 'circuit_open'
                          ? 'Circuit Open (Paused)'
                          : `Health: ${item.healthStatus}`}
                    </span>
                  </span>

                  <span className="inline-flex items-center gap-1 font-mono-legal text-[var(--ink-muted)]">
                    <Activity className="w-3 h-3" aria-hidden="true" />
                    <span>
                      {item.mode === 'link_manual'
                        ? 'Manual Link Desk'
                        : item.mode === 'manual_manifest'
                          ? 'Manifest Staging'
                          : 'Official Feed'}
                    </span>
                  </span>
                </div>

                <h3 className="font-display text-base font-semibold text-[var(--ink-primary)]">
                  {item.courtName}
                </h3>
                <p className="text-xs text-[var(--ink-muted)]">{item.jurisdiction}</p>

                <dl className="grid grid-cols-2 gap-2 pt-1 text-[11px] border-t border-[var(--border-hairline)]">
                  <div>
                    <dt className="text-[var(--ink-muted)]">Reviewed Published</dt>
                    <dd className="font-mono-legal text-[var(--ink-primary)]">
                      {item.reviewedPublishedCount}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[var(--ink-muted)]">Last Check</dt>
                    <dd className="text-[var(--ink-secondary)] truncate">{item.lastAttemptAt}</dd>
                  </div>
                </dl>

                {item.reviewedPublishedCount === 0 && (
                  <p className="text-[11px] text-[var(--ink-secondary)] bg-[var(--bg-canvas)] p-2 border border-[var(--border-hairline)] leading-relaxed">
                    {item.neverAssumeEmptyNotice}
                  </p>
                )}
              </div>

              <div className="pt-2 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-2">
                <a
                  href={item.directSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-[var(--accent-burgundy)] text-white hover:bg-[var(--accent-burgundy-hover)]"
                >
                  <Search className="w-3 h-3 shrink-0" aria-hidden="true" />
                  <span>{item.directSearchLabel}</span>
                  <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                </a>
                <Link
                  href={`/judgments?tab=${item.tabKey}`}
                  className="text-xs font-semibold text-[var(--link-color)] hover:underline"
                >
                  Filter Archive →
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
