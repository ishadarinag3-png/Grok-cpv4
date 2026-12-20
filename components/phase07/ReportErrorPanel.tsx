'use client';

import React, { useState } from 'react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { Flag, CheckCircle2, AlertTriangle } from 'lucide-react';
import { db, handleFirestoreError, OperationType } from '@/lib/firebase';
import { useAcademy } from '@/components/AcademyProvider';

export type CorrectionTargetType =
  | 'judgment'
  | 'lesson'
  | 'roadmap'
  | 'statute'
  | 'precedent'
  | 'source';

export type CorrectionReportKind =
  | 'factual_error'
  | 'citation_mismatch'
  | 'pinpoint_error'
  | 'translation_issue'
  | 'local_variation'
  | 'withdrawal_request'
  | 'outdated_statute';

const REPORT_KIND_OPTIONS: Array<{ value: CorrectionReportKind; label: string }> = [
  { value: 'factual_error', label: 'Factual / Statutory Text Error' },
  { value: 'citation_mismatch', label: 'Neutral or Reporter Citation Mismatch' },
  { value: 'pinpoint_error', label: 'Pinpoint Paragraph Number Error' },
  { value: 'local_variation', label: 'Punjab Local Practice Variation (e.g., Sangrur / Sunam)' },
  { value: 'translation_issue', label: 'Punjabi (pa) / Hindi (hi) Translation Discrepancy' },
  { value: 'outdated_statute', label: 'Outdated / Superseded Statute or Amendment' },
  { value: 'withdrawal_request', label: 'Request Withdrawal / Unverified Source Flag' },
];

export interface ReportErrorPanelProps {
  targetType: CorrectionTargetType;
  targetId: string;
  targetTitle: string;
  currentRevision?: string;
  defaultAffectedLabel?: string;
  buttonLabel?: string;
  defaultOpen?: boolean;
}

export function ReportErrorPanel({
  targetType,
  targetId,
  targetTitle,
  currentRevision = 'v1.0',
  defaultAffectedLabel = '',
  buttonLabel = 'Report an Error or Local Variation',
  defaultOpen = false,
}: ReportErrorPanelProps) {
  const { user, signIn } = useAcademy();
  const [open, setOpen] = useState(defaultOpen);
  const [reportKind, setReportKind] = useState<CorrectionReportKind>('factual_error');
  const [revisionObserved, setRevisionObserved] = useState(currentRevision);
  const [issueSummary, setIssueSummary] = useState('');
  const [suggestedChange, setSuggestedChange] = useState('');
  const [beforeText, setBeforeText] = useState('');
  const [afterText, setAfterText] = useState('');
  const [affectedNoteOrLesson, setAffectedNoteOrLesson] = useState(defaultAffectedLabel);
  const [sourceUrl, setSourceUrl] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      await signIn();
      return;
    }
    if (issueSummary.trim().length < 10) {
      setErrorMsg('Please describe the discrepancy or local variation in at least 10 characters.');
      return;
    }
    if (sourceUrl.trim()) {
      try {
        const parsed = new URL(sourceUrl.trim());
        if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
          setErrorMsg('Authoritative source URL must start with https:// or http://.');
          return;
        }
      } catch {
        setErrorMsg('Please enter a valid URL starting with https:// or leave the URL field blank.');
        return;
      }
    }

    setSubmitting(true);
    setErrorMsg(null);
    try {
      const payload: Record<string, unknown> = {
        targetType,
        targetId: targetId.slice(0, 128),
        reportKind,
        issueSummary: issueSummary.trim().slice(0, 2000),
        reporterUid: user.uid,
        status: 'open',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      if (revisionObserved.trim()) {
        payload.revisionObserved = revisionObserved.trim().slice(0, 64);
      }
      if (suggestedChange.trim()) {
        payload.suggestedChange = suggestedChange.trim().slice(0, 2000);
      }
      if (beforeText.trim()) {
        payload.beforeText = beforeText.trim().slice(0, 2000);
      }
      if (afterText.trim()) {
        payload.afterText = afterText.trim().slice(0, 2000);
      }
      if (affectedNoteOrLesson.trim()) {
        payload.affectedNoteOrLesson = affectedNoteOrLesson.trim().slice(0, 400);
      }
      if (sourceUrl.trim()) {
        payload.authoritativeSourceUrl = sourceUrl.trim().slice(0, 600);
      }

      await addDoc(collection(db, 'corrections'), payload);
      setSubmitted(true);
      setIssueSummary('');
      setSuggestedChange('');
      setBeforeText('');
      setAfterText('');
      setSourceUrl('');
    } catch (error) {
      setErrorMsg('Could not submit report. Verify your Google account email is verified.');
      try {
        handleFirestoreError(error, OperationType.CREATE, 'corrections');
      } catch {
        // Logged via handleFirestoreError
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-4">
      {!defaultOpen && (
        <button
          type="button"
          suppressHydrationWarning
          aria-expanded={open}
          onClick={() => setOpen((prev) => !prev)}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium border border-[var(--border-hairline)] text-[var(--ink-secondary)] hover:border-[var(--accent-burgundy)] hover:text-[var(--accent-burgundy)] min-h-[40px]"
        >
          <Flag className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{buttonLabel}</span>
        </button>
      )}

      {open && (
        <section
          aria-label={`Correction report for ${targetTitle}`}
          className="p-5 sm:p-6 border border-[var(--border-hairline)] bg-[var(--bg-surface)] space-y-4"
        >
          <div className="border-b border-[var(--border-hairline)] pb-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-burgundy)]">
              Editorial Verification &amp; Local Variation Queue (P07.14–P07.15)
            </p>
            <h3 className="font-display text-xl font-semibold text-[var(--ink-primary)] mt-1">
              Report an Error or Local Variation — {targetTitle}
            </h3>
            <p className="text-xs text-[var(--ink-muted)] mt-1">
              Reports enter Owner editorial review before any change propagates to lessons, translations, diagrams, or study change notices.
            </p>
          </div>

          {submitted ? (
            <div className="p-4 border border-[var(--accent-navy)] bg-[var(--bg-canvas)] flex items-start gap-2.5 text-sm text-[var(--ink-primary)]">
              <CheckCircle2 className="w-4 h-4 text-[var(--accent-navy)] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-semibold">Report queued for Owner editorial verification.</p>
                <p className="text-xs text-[var(--ink-muted)] mt-1">
                  Once verified and approved, the update will appear in the &ldquo;What changed for my study?&rdquo; panel.
                </p>
              </div>
            </div>
          ) : (
            <form suppressHydrationWarning onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor={`report-kind-${targetId}`}
                    className="block text-xs font-medium text-[var(--ink-secondary)] mb-1"
                  >
                    Discrepancy Category
                  </label>
                  <select
                    id={`report-kind-${targetId}`}
                    value={reportKind}
                    onChange={(e) => setReportKind(e.target.value as CorrectionReportKind)}
                    className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] min-h-[40px]"
                  >
                    {REPORT_KIND_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor={`report-rev-${targetId}`}
                    className="block text-xs font-medium text-[var(--ink-secondary)] mb-1"
                  >
                    Revision Observed
                  </label>
                  <input
                    id={`report-rev-${targetId}`}
                    type="text"
                    maxLength={64}
                    value={revisionObserved}
                    onChange={(e) => setRevisionObserved(e.target.value)}
                    placeholder="e.g., v1.1"
                    className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] min-h-[40px]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor={`report-summary-${targetId}`}
                  className="block text-xs font-medium text-[var(--ink-secondary)] mb-1"
                >
                  Exact Discrepancy or Local Court Variation *
                </label>
                <textarea
                  id={`report-summary-${targetId}`}
                  rows={3}
                  maxLength={2000}
                  value={issueSummary}
                  onChange={(e) => setIssueSummary(e.target.value)}
                  placeholder="Describe the pinpoint mismatch, local Sangrur/Sunam counter variation, statutory amendment, or translation issue..."
                  className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor={`report-before-${targetId}`}
                    className="block text-xs font-medium text-[var(--ink-secondary)] mb-1"
                  >
                    Current Text / Locator (&ldquo;Before&rdquo;, optional)
                  </label>
                  <textarea
                    id={`report-before-${targetId}`}
                    rows={2}
                    maxLength={2000}
                    value={beforeText}
                    onChange={(e) => setBeforeText(e.target.value)}
                    placeholder="Quote existing passage or paragraph number..."
                    className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
                  />
                </div>
                <div>
                  <label
                    htmlFor={`report-after-${targetId}`}
                    className="block text-xs font-medium text-[var(--ink-secondary)] mb-1"
                  >
                    Suggested Correction (&ldquo;After&rdquo;, optional)
                  </label>
                  <textarea
                    id={`report-after-${targetId}`}
                    rows={2}
                    maxLength={2000}
                    value={afterText}
                    onChange={(e) => setAfterText(e.target.value)}
                    placeholder="State verified text, corrected paragraph number, or local practice note..."
                    className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor={`report-affected-${targetId}`}
                    className="block text-xs font-medium text-[var(--ink-secondary)] mb-1"
                  >
                    Affected Lesson / Translation / Diagram (Optional)
                  </label>
                  <input
                    id={`report-affected-${targetId}`}
                    type="text"
                    maxLength={400}
                    value={affectedNoteOrLesson}
                    onChange={(e) => setAffectedNoteOrLesson(e.target.value)}
                    placeholder="e.g., Module 02 Surety Workflow · Punjabi glossary"
                    className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] min-h-[40px]"
                  />
                </div>
                <div>
                  <label
                    htmlFor={`report-url-${targetId}`}
                    className="block text-xs font-medium text-[var(--ink-secondary)] mb-1"
                  >
                    Official Primary Source URL (India Code / SCI / P&amp;H HC)
                  </label>
                  <input
                    id={`report-url-${targetId}`}
                    type="url"
                    maxLength={600}
                    value={sourceUrl}
                    onChange={(e) => setSourceUrl(e.target.value)}
                    placeholder="https://www.sci.gov.in/... or https://highcourtchd.gov.in/..."
                    className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] min-h-[40px]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor={`report-suggestion-${targetId}`}
                  className="block text-xs font-medium text-[var(--ink-secondary)] mb-1"
                >
                  Additional Verification Evidence (Optional)
                </label>
                <input
                  id={`report-suggestion-${targetId}`}
                  type="text"
                  maxLength={2000}
                  value={suggestedChange}
                  onChange={(e) => setSuggestedChange(e.target.value)}
                  placeholder="Case number, Gazette notification number, or Punjab Police Rule reference..."
                  className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] min-h-[40px]"
                />
              </div>

              {errorMsg && (
                <p className="text-xs text-[var(--accent-burgundy)] flex items-center gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{errorMsg}</span>
                </p>
              )}

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-4 py-2 text-xs font-semibold bg-[var(--accent-burgundy)] text-white hover:bg-[var(--accent-burgundy-hover)] min-h-[40px]"
                >
                  {submitting ? 'Submitting...' : user ? 'Submit Report for Owner Review' : 'Sign In with Google to Submit'}
                </button>
                {!defaultOpen && (
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="px-3 py-2 text-xs font-medium border border-[var(--border-hairline)] text-[var(--ink-secondary)] min-h-[40px]"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          )}
        </section>
      )}
    </div>
  );
}
