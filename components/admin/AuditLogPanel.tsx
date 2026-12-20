'use client';

import React, { useMemo, useState } from 'react';
import { ExternalLink, Lock, ShieldCheck } from 'lucide-react';
import {
  AUDIT_ACTIONS,
  AUDIT_ENTITY_TYPES,
  type AuditAction,
  type AuditEntityType,
  type AuditEventRow,
} from '@/lib/governance';
import { SOLE_OWNER_EMAIL } from '@/lib/firebase';

interface AuditLogPanelProps {
  events: AuditEventRow[];
  adminGrantCount: number;
}

export function AuditLogPanel({ events, adminGrantCount }: AuditLogPanelProps) {
  const [entityFilter, setEntityFilter] = useState<'all' | AuditEntityType>('all');
  const [actionFilter, setActionFilter] = useState<'all' | AuditAction>('all');

  const filteredEvents = useMemo(() => {
    return events.filter((e) => {
      if (entityFilter !== 'all' && e.entityType !== entityFilter) return false;
      if (actionFilter !== 'all' && e.action !== actionFilter) return false;
      return true;
    });
  }, [events, entityFilter, actionFilter]);

  return (
    <div className="mt-8 space-y-6">
      {/* Governance Posture Banner */}
      <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <Lock className="w-5 h-5 text-[var(--accent-burgundy)] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h2 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
              Immutable Owner Administration Audit Trail (Phase 04 · M09)
            </h2>
            <p className="text-xs text-[var(--ink-secondary)] mt-1">
              Every judgment publication, roadmap override, lesson edit, locality withdrawal, correction resolution, and revision approval commits atomically with its <span className="font-mono-legal">/auditEvents</span> record via Firestore <span className="font-mono-legal">writeBatch</span>. Security rules enforce append-only integrity (<span className="font-mono-legal">update: false, delete: false</span>).
            </p>
          </div>
        </div>
        <div className="shrink-0 text-xs font-mono-legal text-[var(--ink-muted)] border-l border-[var(--border-hairline)] pl-4 space-y-1">
          <p className="inline-flex items-center gap-1.5 text-[var(--ink-primary)]">
            <ShieldCheck className="w-3.5 h-3.5 text-[var(--accent-burgundy)]" aria-hidden="true" />
            <span>Sole Owner: {SOLE_OWNER_EMAIL}</span>
          </p>
          <p>Delegated Admin Grants (/admins): {adminGrantCount}</p>
        </div>
      </div>

      {/* Filters & Audit Table */}
      <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="font-display text-lg font-semibold text-[var(--ink-primary)]">
            Recorded Governance Events ({filteredEvents.length})
          </h3>
          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label="Filter audit events by entity"
              value={entityFilter}
              onChange={(e) => setEntityFilter(e.target.value as 'all' | AuditEntityType)}
              className="px-3 py-1.5 text-xs border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
            >
              <option value="all">All Entities</option>
              {AUDIT_ENTITY_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
            <select
              aria-label="Filter audit events by action"
              value={actionFilter}
              onChange={(e) => setActionFilter(e.target.value as 'all' | AuditAction)}
              className="px-3 py-1.5 text-xs border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
            >
              <option value="all">All Actions</option>
              {AUDIT_ACTIONS.map((a) => (
                <option key={a} value={a}>
                  {a.toUpperCase()}
                </option>
              ))}
            </select>
          </div>
        </div>

        {filteredEvents.length === 0 ? (
          <p className="text-xs text-[var(--ink-muted)] py-4">
            No audit events recorded yet matching this filter. Any administrative write across Judgments, Roadmap, Curriculum, Lessons, Revisions, or Corrections will appear here automatically.
          </p>
        ) : (
          <div className="divide-y divide-[var(--border-hairline)]">
            {filteredEvents.map((ev) => (
              <div
                key={ev.id}
                className="py-3.5 flex flex-col sm:flex-row sm:items-start justify-between gap-3"
              >
                <div className="space-y-1 min-w-0">
                  <p className="text-[11px] font-mono-legal text-[var(--accent-burgundy)]">
                    {ev.action.toUpperCase()} · {ev.entityType} / {ev.entityId}
                  </p>
                  <p className="text-sm text-[var(--ink-primary)]">{ev.summary}</p>
                  <p className="text-[11px] text-[var(--ink-muted)]">
                    Actor: {ev.actorEmail}
                  </p>
                  {ev.sourceUrl && (
                    <a
                      href={ev.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] text-[var(--link-color)] hover:underline break-all"
                    >
                      <span>{ev.sourceUrl}</span>
                      <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                    </a>
                  )}
                </div>
                <span className="text-[11px] font-mono-legal text-[var(--ink-muted)] shrink-0">
                  {ev.createdAtLabel}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
