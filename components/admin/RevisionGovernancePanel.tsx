'use client';

import React, { useMemo, useState } from 'react';
import {
  doc,
  serverTimestamp,
} from 'firebase/firestore';
import type { User } from 'firebase/auth';
import {
  CheckCircle2,
  ExternalLink,
  FileCheck2,
  RotateCcw,
  Trash2,
  XCircle,
} from 'lucide-react';
import { db, handleFirestoreError, OperationType } from '@/lib/firebase';
import {
  ALLOWED_REVISION_TRANSITIONS,
  REVISION_STATUSES,
  REVISION_TARGET_TYPES,
  sanitizeFirestoreId,
  validateRevisionDraft,
  type ContentRevisionRow,
  type RevisionStatus,
  type RevisionTargetType,
} from '@/lib/governance';
import { commitAtomicAdminWrite } from '@/lib/admin-firestore';

interface RevisionGovernancePanelProps {
  user: User;
  revisions: ContentRevisionRow[];
  onRefresh: () => Promise<void>;
  onFeedback: (msg: string | null) => void;
}

export function RevisionGovernancePanel({
  user,
  revisions,
  onRefresh,
  onFeedback,
}: RevisionGovernancePanelProps) {
  const [targetType, setTargetType] = useState<RevisionTargetType>('lesson');
  const [targetId, setTargetId] = useState('m05-l01');
  const [versionLabel, setVersionLabel] = useState('v1.1');
  const [title, setTitle] = useState('');
  const [changeSummary, setChangeSummary] = useState('');
  const [authoritativeSourceUrl, setAuthoritativeSourceUrl] = useState(
    'https://www.indiacode.nic.in/'
  );
  const [reviewNotes, setReviewNotes] = useState('');
  const [initialStatus, setInitialStatus] = useState<'draft' | 'in_review'>('in_review');
  const [saving, setSaving] = useState(false);

  const [statusFilter, setStatusFilter] = useState<'all' | RevisionStatus>('all');
  const [decisionNoteById, setDecisionNoteById] = useState<Record<string, string>>({});

  const filteredRevisions = useMemo(() => {
    if (statusFilter === 'all') return revisions;
    return revisions.filter((r) => r.status === statusFilter);
  }, [revisions, statusFilter]);

  const handleCreateRevision = async (e: React.FormEvent) => {
    e.preventDefault();
    onFeedback(null);

    const validated = validateRevisionDraft({
      targetType,
      targetId,
      versionLabel,
      title,
      changeSummary,
      authoritativeSourceUrl,
      reviewNotes,
      status: initialStatus,
    });

    if (!validated.ok) {
      onFeedback(validated.error);
      return;
    }

    const revisionId = sanitizeFirestoreId(
      `rev-${Date.now()}-${validated.sanitized.targetId.slice(0, 32)}`,
      'rev'
    );
    setSaving(true);
    try {
      await commitAtomicAdminWrite(
        user,
        {
          action: 'create',
          entityType: 'contentRevision',
          entityId: revisionId,
          summary: `Created ${initialStatus} revision ${validated.sanitized.versionLabel} for ${targetType}/${validated.sanitized.targetId}: ${validated.sanitized.title}`,
          sourceUrl: validated.sanitized.authoritativeSourceUrl,
        },
        (batch) => {
          batch.set(doc(db, 'contentRevisions', revisionId), {
            ...validated.sanitized,
            authorUid: user.uid,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        }
      );

      setTitle('');
      setChangeSummary('');
      setReviewNotes('');
      onFeedback(`Logged editorial revision ${validated.sanitized.versionLabel} (${initialStatus}).`);
      await onRefresh();
    } catch (error) {
      onFeedback('Could not create content revision. Verify Sole-Owner permissions.');
      try {
        handleFirestoreError(error, OperationType.CREATE, `contentRevisions/${revisionId}`);
      } catch {
        // Logged
      }
    } finally {
      setSaving(false);
    }
  };

  const handleTransitionStatus = async (
    rev: ContentRevisionRow,
    nextStatus: RevisionStatus
  ) => {
    const allowed = ALLOWED_REVISION_TRANSITIONS[rev.status] || [];
    if (!allowed.includes(nextStatus)) {
      onFeedback(`Transition from ${rev.status} to ${nextStatus} is not permitted.`);
      return;
    }

    const note = (decisionNoteById[rev.id] ?? rev.reviewNotes ?? '').trim().slice(0, 2000);
    const updatePayload: Record<string, unknown> = {
      status: nextStatus,
      reviewerUid: user.uid,
      updatedAt: serverTimestamp(),
    };
    if (note) {
      updatePayload.reviewNotes = note;
    }

    const auditAction =
      nextStatus === 'approved'
        ? 'approve'
        : nextStatus === 'rejected'
          ? 'reject'
          : nextStatus === 'superseded'
            ? 'archive'
            : 'update';

    try {
      await commitAtomicAdminWrite(
        user,
        {
          action: auditAction,
          entityType: 'contentRevision',
          entityId: rev.id,
          summary: `Revision ${rev.versionLabel} (${rev.targetType}/${rev.targetId}) transitioned ${rev.status} -> ${nextStatus}.`,
          sourceUrl: rev.authoritativeSourceUrl,
        },
        (batch) => {
          batch.update(doc(db, 'contentRevisions', rev.id), updatePayload);
        }
      );

      onFeedback(`Revision ${rev.versionLabel} marked ${nextStatus.replace('_', ' ')}.`);
      await onRefresh();
    } catch (error) {
      onFeedback('Failed to update revision status and audit log.');
      try {
        handleFirestoreError(error, OperationType.UPDATE, `contentRevisions/${rev.id}`);
      } catch {
        // Logged
      }
    }
  };

  const handleDeleteDraft = async (rev: ContentRevisionRow) => {
    if (rev.status !== 'draft') {
      onFeedback('Only unreviewed draft revisions may be deleted. Approved/rejected records stay locked.');
      return;
    }
    try {
      await commitAtomicAdminWrite(
        user,
        {
          action: 'delete',
          entityType: 'contentRevision',
          entityId: rev.id,
          summary: `Deleted draft revision ${rev.versionLabel} for ${rev.targetType}/${rev.targetId}.`,
        },
        (batch) => {
          batch.delete(doc(db, 'contentRevisions', rev.id));
        }
      );
      onFeedback(`Deleted draft revision ${rev.versionLabel}.`);
      await onRefresh();
    } catch (error) {
      onFeedback('Failed to delete draft revision and record audit event.');
      try {
        handleFirestoreError(error, OperationType.DELETE, `contentRevisions/${rev.id}`);
      } catch {
        // Logged
      }
    }
  };

  return (
    <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <form
        suppressHydrationWarning
        onSubmit={handleCreateRevision}
        className="lg:col-span-5 border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 space-y-4"
      >
        <div>
          <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
            Log Editorial Revision Proposal
          </h2>
          <p className="text-xs text-[var(--ink-muted)] mt-1">
            Track source-backed statutory updates, Gazette amendments, and curriculum revisions through formal approval states.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
              Target Domain *
            </label>
            <select
              value={targetType}
              onChange={(e) => setTargetType(e.target.value as RevisionTargetType)}
              className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
            >
              {REVISION_TARGET_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
              Target Record ID *
            </label>
            <input
              type="text"
              required
              maxLength={128}
              value={targetId}
              onChange={(e) => setTargetId(e.target.value)}
              placeholder="e.g., m05-l01 or stage-07"
              className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
              Version Label *
            </label>
            <input
              type="text"
              required
              maxLength={32}
              value={versionLabel}
              onChange={(e) => setVersionLabel(e.target.value)}
              placeholder="v1.1"
              className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
              Initial Workflow Stage
            </label>
            <select
              value={initialStatus}
              onChange={(e) => setInitialStatus(e.target.value as 'draft' | 'in_review')}
              className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
            >
              <option value="in_review">In Review (Ready for Approval)</option>
              <option value="draft">Draft (Working Proposal)</option>
            </select>
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
              Revision Title *
            </label>
            <input
              type="text"
              required
              maxLength={220}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Update Section 497 BNSS vehicle bond wording per Punjab notification"
              className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
              Legal Change Summary *
            </label>
            <textarea
              rows={3}
              required
              maxLength={3000}
              value={changeSummary}
              onChange={(e) => setChangeSummary(e.target.value)}
              placeholder="Describe exact statutory, procedural, or translational changes verified against primary sources."
              className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
              Authoritative Source URL (India Code / High Court / Gazette)
            </label>
            <input
              type="url"
              maxLength={600}
              value={authoritativeSourceUrl}
              onChange={(e) => setAuthoritativeSourceUrl(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
              Editorial / Reviewer Notes (Optional)
            </label>
            <textarea
              rows={2}
              maxLength={2000}
              value={reviewNotes}
              onChange={(e) => setReviewNotes(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
            />
          </div>
        </div>

        <button
          type="submit"
          suppressHydrationWarning
          disabled={saving}
          className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-[var(--accent-navy)] text-white"
        >
          <FileCheck2 className="w-4 h-4" aria-hidden="true" />
          <span>{saving ? 'Logging Revision...' : 'Create Revision Record'}</span>
        </button>
      </form>

      <div className="lg:col-span-7 border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
              Revision Approval Queue ({filteredRevisions.length})
            </h2>
            <p className="text-xs text-[var(--ink-muted)] mt-0.5">
              Enforces Draft → In Review → Approved / Rejected → Superseded governance rules.
            </p>
          </div>
          <select
            aria-label="Filter revisions by status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as 'all' | RevisionStatus)}
            className="px-3 py-1.5 text-xs border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
          >
            <option value="all">All Statuses ({revisions.length})</option>
            {REVISION_STATUSES.map((s) => (
              <option key={s} value={s}>
                {s.replace('_', ' ').toUpperCase()}
              </option>
            ))}
          </select>
        </div>

        {filteredRevisions.length === 0 ? (
          <p className="text-xs text-[var(--ink-muted)] py-4">
            No revision records match this filter. Log your first source-verified revision on the left.
          </p>
        ) : (
          <div className="divide-y divide-[var(--border-hairline)]">
            {filteredRevisions.map((rev) => {
              const allowedNext = ALLOWED_REVISION_TRANSITIONS[rev.status] || [];
              return (
                <article key={rev.id} className="py-4 space-y-2.5">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <p className="text-[11px] font-mono-legal text-[var(--accent-burgundy)]">
                        {rev.status.replace('_', ' ').toUpperCase()} · {rev.versionLabel} ·{' '}
                        {rev.targetType}/{rev.targetId}
                      </p>
                      <h3 className="text-sm font-semibold text-[var(--ink-primary)] mt-0.5">
                        {rev.title}
                      </h3>
                    </div>
                    <span className="text-[11px] font-mono-legal text-[var(--ink-muted)]">
                      {rev.updatedAtLabel}
                    </span>
                  </div>

                  <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                    {rev.changeSummary}
                  </p>

                  {rev.authoritativeSourceUrl && (
                    <a
                      href={rev.authoritativeSourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-[var(--link-color)] hover:underline break-all"
                    >
                      <span>Verified Source: {rev.authoritativeSourceUrl}</span>
                      <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                    </a>
                  )}

                  {rev.reviewNotes && (
                    <p className="text-xs text-[var(--ink-muted)] bg-[var(--bg-canvas)] px-3 py-2 border border-[var(--border-hairline)]">
                      <strong className="text-[var(--ink-primary)]">Reviewer Note:</strong>{' '}
                      {rev.reviewNotes}
                    </p>
                  )}

                  {allowedNext.length > 0 && (
                    <div className="pt-1 space-y-2">
                      <input
                        type="text"
                        maxLength={400}
                        value={decisionNoteById[rev.id] ?? ''}
                        onChange={(e) =>
                          setDecisionNoteById((prev) => ({
                            ...prev,
                            [rev.id]: e.target.value,
                          }))
                        }
                        placeholder="Optional decision / verification note before status change..."
                        className="w-full px-3 py-1.5 text-xs border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
                      />
                      <div className="flex flex-wrap items-center gap-2">
                        {allowedNext.includes('in_review') && (
                          <button
                            type="button"
                            onClick={() => void handleTransitionStatus(rev, 'in_review')}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[var(--accent-navy)] text-white"
                          >
                            <FileCheck2 className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Submit for Review</span>
                          </button>
                        )}
                        {allowedNext.includes('approved') && (
                          <button
                            type="button"
                            onClick={() => void handleTransitionStatus(rev, 'approved')}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[var(--accent-burgundy)] text-white"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Approve Revision</span>
                          </button>
                        )}
                        {allowedNext.includes('rejected') && (
                          <button
                            type="button"
                            onClick={() => void handleTransitionStatus(rev, 'rejected')}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-[var(--border-hairline)] text-[var(--ink-primary)] hover:border-[var(--accent-burgundy)]"
                          >
                            <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Reject</span>
                          </button>
                        )}
                        {allowedNext.includes('draft') && (
                          <button
                            type="button"
                            onClick={() => void handleTransitionStatus(rev, 'draft')}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-[var(--border-hairline)] text-[var(--ink-secondary)]"
                          >
                            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Return to Draft</span>
                          </button>
                        )}
                        {allowedNext.includes('superseded') && (
                          <button
                            type="button"
                            onClick={() => void handleTransitionStatus(rev, 'superseded')}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-[var(--border-hairline)] text-[var(--ink-secondary)]"
                          >
                            <span>Mark Superseded</span>
                          </button>
                        )}
                        {rev.status === 'draft' && (
                          <button
                            type="button"
                            onClick={() => void handleDeleteDraft(rev)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs text-[var(--ink-muted)] hover:text-[var(--accent-burgundy)]"
                          >
                            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Delete Draft</span>
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
