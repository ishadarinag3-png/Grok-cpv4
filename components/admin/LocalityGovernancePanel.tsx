'use client';

import React, { useEffect, useMemo, useState } from 'react';
import {
  collection,
  doc,
  getDocs,
  limit,
  query,
  serverTimestamp,
} from 'firebase/firestore';
import { AlertTriangle, CheckCircle2, MapPin, RotateCcw, ShieldAlert } from 'lucide-react';
import { db } from '@/lib/firebase';
import { commitAtomicAdminWrite } from '@/lib/admin-firestore';
import {
  CANONICAL_LOCALITY_PROFILES,
  resolveLocalityProfilesWithOverrides,
  type LocalityFactOverride,
  type LocalityId,
} from '@/lib/practice-lab/localities';

interface LocalityGovernancePanelProps {
  actorUid: string;
  actorEmail: string;
  onAuditRecorded?: () => Promise<void> | void;
}

export function LocalityGovernancePanel({
  actorUid,
  actorEmail,
  onAuditRecorded,
}: LocalityGovernancePanelProps) {
  const [selectedLocality, setSelectedLocality] = useState<LocalityId>('locality-sangrur');
  const [overrides, setOverrides] = useState<Record<string, LocalityFactOverride>>({});
  const [reasons, setReasons] = useState<Record<string, string>>({});
  const [busyFactId, setBusyFactId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);

  useEffect(() => {
    let cancelled = false;
    void getDocs(query(collection(db, 'localityFacts'), limit(100)))
      .then((snap) => {
        if (cancelled) return;
        const map: Record<string, LocalityFactOverride> = {};
        snap.forEach((docSnap) => {
          const d = docSnap.data();
          if (typeof d.factId === 'string' && typeof d.status === 'string') {
            map[d.factId] = {
              factId: d.factId,
              localityId: d.localityId as LocalityId,
              status: d.status as LocalityFactOverride['status'],
              withdrawalReason:
                typeof d.withdrawalReason === 'string' ? d.withdrawalReason : undefined,
              updatedByEmail:
                typeof d.updatedByEmail === 'string' ? d.updatedByEmail : undefined,
              updatedAtLabel: typeof d.updatedAt === 'string' ? d.updatedAt : undefined,
            };
          }
        });
        setOverrides(map);
      })
      .catch(() => {
        if (!cancelled) {
          setFeedback({
            kind: 'err',
            text: 'Could not read existing /localityFacts overrides. Verify admin authentication.',
          });
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const resolvedProfiles = useMemo(
    () => resolveLocalityProfilesWithOverrides(overrides, { excludeWithdrawn: false }),
    [overrides]
  );

  const activeProfile = useMemo(
    () => resolvedProfiles.find((p) => p.id === selectedLocality) || resolvedProfiles[0],
    [resolvedProfiles, selectedLocality]
  );

  const handleToggleFact = async (
    factId: string,
    localityId: LocalityId,
    nextStatus: 'withdrawn' | 'pending-local-verification',
    factLabel: string
  ) => {
    const reasonText = (reasons[factId] || '').trim();
    if (nextStatus === 'withdrawn' && reasonText.length < 5) {
      setFeedback({
        kind: 'err',
        text: 'Please enter a brief withdrawal reason (at least 5 characters) before withdrawing this fact.',
      });
      return;
    }

    setBusyFactId(factId);
    setFeedback(null);
    try {
      const payload: Record<string, unknown> = {
        factId,
        localityId,
        status: nextStatus,
        updatedByEmail: actorEmail.toLowerCase(),
        updatedAt: serverTimestamp(),
      };
      if (nextStatus === 'withdrawn') {
        payload.withdrawalReason = reasonText.slice(0, 400);
      } else {
        payload.withdrawalReason = '';
      }

      await commitAtomicAdminWrite(
        { uid: actorUid, email: actorEmail },
        {
          action: nextStatus === 'withdrawn' ? 'withdraw' : 'update',
          entityType: 'localityFact',
          entityId: factId,
          summary:
            nextStatus === 'withdrawn'
              ? `Withdrew single locality fact "${factLabel}" (${localityId}): ${reasonText}`
              : `Restored locality fact "${factLabel}" (${localityId}) to pending-local-verification`,
        },
        (batch) => {
          batch.set(doc(db, 'localityFacts', factId), payload);
        }
      );

      setOverrides((prev) => ({
        ...prev,
        [factId]: {
          factId,
          localityId,
          status: nextStatus,
          withdrawalReason: nextStatus === 'withdrawn' ? reasonText : undefined,
          updatedByEmail: actorEmail.toLowerCase(),
          updatedAtLabel: new Date().toISOString().slice(0, 10),
        },
      }));

      setFeedback({
        kind: 'ok',
        text:
          nextStatus === 'withdrawn'
            ? `Fact "${factLabel}" withdrawn. Other facts and localities remain unaffected.`
            : `Fact "${factLabel}" restored to pending-local-verification.`,
      });
      if (onAuditRecorded) {
        await onAuditRecorded();
      }
    } catch {
      setFeedback({
        kind: 'err',
        text: 'Firestore rejected the update. Ensure Firestore rules are deployed and you are signed in as Sole Owner.',
      });
    } finally {
      setBusyFactId(null);
    }
  };

  return (
    <section className="space-y-5" aria-labelledby="locality-gov-heading">
      <div className="border border-[var(--border-ornamental)] bg-[var(--bg-surface)] p-5 space-y-2">
        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--link-color)] flex items-center gap-1.5">
          <MapPin className="w-4 h-4" aria-hidden="true" />
          <span>Phase 06 Locality Fact Governance (P06.05–P06.06)</span>
        </p>
        <h2 id="locality-gov-heading" className="font-display text-xl font-semibold text-[var(--ink-primary)]">
          Single-Fact Owner Withdrawal &amp; Restoration (Sangrur, Sunam &amp; P&amp;H High Court)
        </h2>
        <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
          Withdraw any single outdated counter, entrance, notice, or office detail without disabling the rest of the court locality. Withdrawn facts are immediately flagged in the Visit Planner and omitted from newly printed visitor sheets, and every action is logged in the immutable audit trail.
        </p>
      </div>

      {feedback && (
        <div
          role="status"
          className={`border p-3.5 text-xs flex items-center gap-2 ${
            feedback.kind === 'ok'
              ? 'border-emerald-700/40 bg-emerald-50/70 dark:bg-emerald-950/30 text-emerald-900 dark:text-emerald-200'
              : 'border-[var(--accent-burgundy)] bg-[var(--bg-surface)] text-[var(--ink-primary)]'
          }`}
        >
          {feedback.kind === 'ok' ? (
            <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
          ) : (
            <ShieldAlert className="w-4 h-4 text-[var(--link-color)] shrink-0" aria-hidden="true" />
          )}
          <span>{feedback.text}</span>
        </div>
      )}

      {/* Locality Switcher */}
      <div className="grid grid-cols-1 sm:grid-cols-3 border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
        {CANONICAL_LOCALITY_PROFILES.map((loc) => {
          const active = loc.id === selectedLocality;
          return (
            <button
              key={loc.id}
              type="button"
              onClick={() => setSelectedLocality(loc.id)}
              aria-pressed={active}
              className={`p-3.5 text-left text-xs border-b sm:border-b-0 sm:border-r last:border-0 border-[var(--border-hairline)] transition-colors ${
                active
                  ? 'bg-[var(--accent-burgundy)] text-white font-semibold'
                  : 'text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)]/50'
              }`}
            >
              <p className="font-display text-sm">{loc.name}</p>
              <p lang="pa" className={`font-gurmukhi text-[11px] mt-0.5 ${active ? 'text-white/85' : 'text-[var(--ink-muted)]'}`}>
                {loc.namePa}
              </p>
            </button>
          );
        })}
      </div>

      {/* Facts Table for Active Locality */}
      <div className="space-y-3">
        {activeProfile.facts.map((fact) => {
          const isWithdrawn = fact.status === 'withdrawn';
          return (
            <div
              key={fact.factId}
              className={`border p-4 space-y-3 text-xs ${
                isWithdrawn
                  ? 'border-[var(--accent-burgundy)] bg-[var(--bg-canvas)]'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-surface)]'
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <p className="font-mono-legal text-[11px] text-[var(--ink-muted)]">
                    {fact.factId} · {fact.category} · Scope: {fact.scope}
                  </p>
                  <h3 className="font-display text-base font-semibold text-[var(--ink-primary)]">
                    {fact.title}
                  </h3>
                  <p className="text-[var(--ink-secondary)] mt-1">{fact.detail}</p>
                </div>
                <span
                  className={`px-2 py-1 text-[11px] font-mono-legal border ${
                    isWithdrawn
                      ? 'border-[var(--accent-burgundy)] text-[var(--link-color)] font-semibold'
                      : 'border-[var(--border-hairline)] text-[var(--ink-muted)]'
                  }`}
                >
                  {fact.status}
                </span>
              </div>

              {isWithdrawn && fact.withdrawalReason && (
                <p className="text-xs text-[var(--link-color)] flex items-center gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Withdrawal reason: {fact.withdrawalReason}</span>
                </p>
              )}

              <div className="flex flex-col sm:flex-row sm:items-center gap-2 pt-2 border-t border-[var(--border-hairline)]">
                {!isWithdrawn ? (
                  <>
                    <input
                      type="text"
                      value={reasons[fact.factId] || ''}
                      onChange={(e) =>
                        setReasons((prev) => ({ ...prev, [fact.factId]: e.target.value }))
                      }
                      aria-label={`Withdrawal reason for ${fact.title}`}
                      placeholder="Reason for withdrawing this single fact (e.g., Counter shifted per latest notice)..."
                      className="flex-1 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2 text-xs text-[var(--ink-primary)] min-h-[38px]"
                    />
                    <button
                      type="button"
                      disabled={busyFactId === fact.factId}
                      onClick={() =>
                        void handleToggleFact(
                          fact.factId,
                          activeProfile.id,
                          'withdrawn',
                          fact.title
                        )
                      }
                      className="px-3.5 py-2 bg-[var(--accent-burgundy)] text-white font-semibold hover:bg-[var(--accent-burgundy-hover)] min-h-[38px] shrink-0 disabled:opacity-60"
                    >
                      {busyFactId === fact.factId ? 'Saving...' : 'Withdraw This Fact Only'}
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    disabled={busyFactId === fact.factId}
                    onClick={() =>
                      void handleToggleFact(
                        fact.factId,
                        activeProfile.id,
                        'pending-local-verification',
                        fact.title
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] font-semibold hover:border-[var(--accent-burgundy)] min-h-[38px]"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>
                      {busyFactId === fact.factId
                        ? 'Restoring...'
                        : 'Restore to Pending Local Verification'}
                    </span>
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
