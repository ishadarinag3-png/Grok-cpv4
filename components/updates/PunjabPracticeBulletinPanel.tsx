'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  BookOpen,
  FileText,
  Lock,
  Printer,
  ShieldAlert,
  ShieldCheck,
  ExternalLink,
  CheckCircle2,
} from 'lucide-react';
import type { LanguageMode } from '@/lib/legal-data';
import {
  BULLETIN_JURISDICTIONS,
  BULLETIN_JURISDICTION_LABELS,
  CORRESPONDENCE_BADGE_LABELS,
  compilePracticeBulletinBrief,
  formatBulletinText,
  queryPunjabPracticeBulletins,
  type BulletinJurisdiction,
  type CompiledPracticeBulletinBrief,
} from '@/lib/punjab-practice-bulletin';
import { EDITORIAL_STAGES, type EditorialStage } from '@/lib/legal-verification';

interface PunjabPracticeBulletinPanelProps {
  language: LanguageMode;
}

export function PunjabPracticeBulletinPanel({ language }: PunjabPracticeBulletinPanelProps) {
  const [jurisdiction, setJurisdiction] = useState<string>('all');
  const [editorialStage, setEditorialStage] = useState<string>('all');
  const [searchText, setSearchText] = useState<string>('');
  const [compiledBrief, setCompiledBrief] = useState<CompiledPracticeBulletinBrief | null>(null);
  const [transitionFeedback, setTransitionFeedback] = useState<{
    ok: boolean;
    status: number;
    message: string;
    errors?: string[];
  } | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  const queryResult = useMemo(
    () =>
      queryPunjabPracticeBulletins({
        jurisdiction,
        editorialStage,
        q: searchText,
      }),
    [jurisdiction, editorialStage, searchText]
  );

  function handleCompileBrief(bulletinId: string) {
    const res = compilePracticeBulletinBrief(bulletinId, language);
    if (res.ok && res.brief) {
      setCompiledBrief(res.brief);
    }
  }

  async function handleTestWorkflow(bulletinId: string, targetStage: EditorialStage, actorIsSoleOwner: boolean) {
    setBusyId(bulletinId);
    setTransitionFeedback(null);
    try {
      const response = await fetch('/api/punjab-practice-bulletin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'evaluate_transition',
          bulletinId,
          targetStage,
          actorIsSoleOwner,
          precedentTreatment: 'no_negative_treatment_found',
          evidenceCount: 0,
          verification: {
            officialSourceUrl: 'https://highcourtchd.gov.in/',
            documentVerified: targetStage === 'verified' && actorIsSoleOwner,
            caseIdentityVerified: targetStage === 'verified' && actorIsSoleOwner,
            relevantParagraphsVerified: targetStage === 'verified' && actorIsSoleOwner,
            subsequentTreatmentChecked: targetStage === 'verified' && actorIsSoleOwner,
            verifiedParagraphRefs: targetStage === 'verified' && actorIsSoleOwner ? ['para 8', 'para 14'] : [],
            reviewerId: actorIsSoleOwner ? 'owner-shergill' : 'non-owner-guest',
            reviewedAt: '2026-12-20T00:00:00.000Z',
          },
        }),
      });
      const payload = (await response.json()) as {
        ok?: boolean;
        resultingStage?: string;
        errors?: string[];
      };
      setTransitionFeedback({
        ok: Boolean(payload.ok),
        status: response.status,
        message: payload.ok
          ? `Transition permitted -> ${payload.resultingStage} (filingReady: false)`
          : `Transition blocked by Sole-Owner 3-Stage Gate (HTTP ${response.status})`,
        errors: payload.errors,
      });
    } catch {
      setTransitionFeedback({
        ok: false,
        status: 500,
        message: 'Could not reach /api/punjab-practice-bulletin.',
      });
    } finally {
      setBusyId(null);
    }
  }

  return (
    <section
      id="practice-bulletin"
      aria-labelledby="punjab-practice-bulletin-heading"
      className="rounded-xl border border-[var(--border-ornamental)] bg-[var(--bg-surface)] p-5 sm:p-6 shadow-sm space-y-5"
    >
      <div className="space-y-2">
        <div className="inline-flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--accent-burgundy)]">
          <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Phase 49 · Punjab Practice Bulletin &amp; Owner-Only Editorial Workflow</span>
        </div>
        <h2
          id="punjab-practice-bulletin-heading"
          className="font-serif text-xl sm:text-2xl font-bold text-[var(--ink-primary)]"
        >
          {language === 'pa'
            ? 'ਪੰਜਾਬ ਪ੍ਰੈਕਟਿਸ ਬੁਲੇਟਿਨ · 3-ਪੜਾਅ ਮਾਲਕ ਸੰਪਾਦਕੀ ਪ੍ਰਣਾਲੀ'
            : language === 'hi'
              ? 'पंजाब प्रैक्टिस बुलेटिन · 3-स्तरीय स्वामी संपादकीय कार्यप्रवाह'
              : 'Punjab Practice Bulletin · 3-Stage Sole-Owner Editorial Workflow'}
        </h2>
        <p className="text-xs sm:text-sm text-[var(--ink-secondary)] max-w-3xl">
          Periodic Sangrur, Sunam, P&amp;H High Court, and Supreme Court criminal-practice briefings governed by the
          3-stage Sole-Owner workflow (<code>Draft → Legal Review → Verified</code>), 4-part verification, and
          hard-locked <code>filingReady: false</code> export safety.
        </p>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <label className="flex flex-col gap-1 text-xs font-semibold text-[var(--ink-primary)]">
          <span>Jurisdiction</span>
          <select
            aria-label="Filter bulletin by jurisdiction"
            value={jurisdiction}
            onChange={(e) => setJurisdiction(e.target.value)}
            className="min-h-[42px] rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3 py-2 text-xs text-[var(--ink-primary)]"
          >
            <option value="all">All Jurisdictions</option>
            {BULLETIN_JURISDICTIONS.map((j) => (
              <option key={j} value={j}>
                {formatBulletinText(BULLETIN_JURISDICTION_LABELS[j as BulletinJurisdiction], language)}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1 text-xs font-semibold text-[var(--ink-primary)]">
          <span>Editorial Stage</span>
          <select
            aria-label="Filter bulletin by editorial stage"
            value={editorialStage}
            onChange={(e) => setEditorialStage(e.target.value)}
            className="min-h-[42px] rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3 py-2 text-xs text-[var(--ink-primary)]"
          >
            <option value="all">All Stages</option>
            {EDITORIAL_STAGES.map((stage) => (
              <option key={stage} value={stage}>
                {stage}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1 text-xs font-semibold text-[var(--ink-primary)]">
          <span>Search Bulletin (EN / ਪੰਜਾਬੀ / हिन्दी)</span>
          <input
            type="search"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder="e.g. BNSS 482, ਜ਼ਮਾਨਤ, BSA 63"
            className="min-h-[42px] rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3 py-2 text-xs text-[var(--ink-primary)]"
          />
        </label>
      </div>

      {/* Transition Feedback */}
      {transitionFeedback && (
        <div
          role="status"
          data-testid="bulletin-transition-feedback"
          className={`rounded-lg border p-3.5 text-xs space-y-1.5 ${
            transitionFeedback.ok
              ? 'border-emerald-700/40 bg-emerald-50 text-emerald-950 dark:bg-emerald-950/40 dark:text-emerald-100'
              : 'border-rose-700/40 bg-rose-50 text-rose-950 dark:bg-rose-950/40 dark:text-rose-100'
          }`}
        >
          <div className="font-semibold">{transitionFeedback.message}</div>
          {transitionFeedback.errors && transitionFeedback.errors.length > 0 && (
            <ul className="list-disc pl-5 space-y-0.5">
              {transitionFeedback.errors.map((err, i) => (
                <li key={i}>{err}</li>
              ))}
            </ul>
          )}
        </div>
      )}

      {/* Bulletin Cards */}
      <div className="space-y-4">
        {queryResult.items.length === 0 ? (
          <p className="text-xs text-[var(--ink-secondary)]">No synthetic practice bulletin issues match these filters.</p>
        ) : (
          queryResult.items.map((bulletin) => (
            <article
              key={bulletin.id}
              className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4 sm:p-5 space-y-4"
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wide border border-amber-700/40 bg-amber-100/90 text-amber-950 dark:bg-amber-950/60 dark:text-amber-200">
                  <ShieldAlert className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{formatBulletinText(bulletin.syntheticBanner, language)}</span>
                </span>
                <span className="px-2.5 py-1 rounded-md text-xs font-semibold border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)]">
                  {bulletin.issueNumber}
                </span>
                <span className="px-2.5 py-1 rounded-md text-xs font-semibold border border-[var(--border-ornamental)] bg-[var(--bg-surface)] text-[var(--accent-burgundy)]">
                  Stage: {bulletin.editorialStage}
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)]">
                  <Lock className="w-3 h-3 shrink-0" aria-hidden="true" />
                  <span>filingReady: false</span>
                </span>
              </div>

              <div className="space-y-1">
                <p className="text-xs font-semibold text-[var(--ink-secondary)]">
                  {formatBulletinText(BULLETIN_JURISDICTION_LABELS[bulletin.jurisdiction], language)} ·{' '}
                  {formatBulletinText(bulletin.periodLabel, language)}
                </p>
                <h3 className="font-serif text-lg font-bold text-[var(--ink-primary)]">
                  {formatBulletinText(bulletin.title, language)}
                </h3>
                <p className="text-xs sm:text-sm text-[var(--ink-secondary)]">
                  {formatBulletinText(bulletin.editorialOverview, language)}
                </p>
              </div>

              {/* Entries */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {bulletin.entries.map((entry) => (
                  <div
                    key={entry.id}
                    className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5 space-y-2"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[11px] font-bold uppercase tracking-wide text-[var(--accent-burgundy)]">
                        {entry.statutoryRef}
                      </span>
                      <span className="px-2 py-0.5 rounded text-[11px] font-semibold border border-[var(--border-ornamental)] bg-[var(--bg-elevated)] text-[var(--ink-primary)]">
                        {formatBulletinText(CORRESPONDENCE_BADGE_LABELS[entry.statutoryCorrespondence], language)}
                      </span>
                    </div>
                    <h4 className="text-sm font-bold text-[var(--ink-primary)]">
                      {formatBulletinText(entry.heading, language)}
                    </h4>
                    <p className="text-xs text-[var(--ink-secondary)]">
                      {formatBulletinText(entry.summary, language)}
                    </p>
                    <p className="text-xs text-[var(--ink-primary)]">
                      <strong>Punjab Note:</strong> {formatBulletinText(entry.punjabCourtNote, language)}
                    </p>
                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <Link
                        href={entry.linkedRoute}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--link-color)] underline"
                      >
                        <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{entry.linkedRouteLabel}</span>
                      </Link>
                      <a
                        href={entry.officialSourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] underline"
                      >
                        <span>Official Portal</span>
                        <ExternalLink className="w-3 h-3" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>

              {/* Actions */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => handleCompileBrief(bulletin.id)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold border border-[var(--accent-burgundy)] bg-[var(--accent-burgundy)] text-white hover:opacity-95 min-h-[40px]"
                >
                  <Printer className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Compile Study Brief (filingReady: false)</span>
                </button>
                <button
                  type="button"
                  disabled={busyId === bulletin.id}
                  onClick={() => handleTestWorkflow(bulletin.id, 'verified', false)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--border-ornamental)] min-h-[40px]"
                >
                  <ShieldCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Test Non-Owner Verify (422)</span>
                </button>
                <button
                  type="button"
                  disabled={busyId === bulletin.id}
                  onClick={() =>
                    handleTestWorkflow(
                      bulletin.id,
                      bulletin.editorialStage === 'draft' ? 'legal_review' : 'verified',
                      true
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold border border-[var(--border-ornamental)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:bg-[var(--bg-elevated)] min-h-[40px]"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>
                    {bulletin.editorialStage === 'draft'
                      ? 'Test Owner Draft → Legal Review'
                      : 'Test Owner 4-Part Verify'}
                  </span>
                </button>
              </div>
            </article>
          ))
        )}
      </div>

      {/* Compiled Study Brief Preview */}
      {compiledBrief && (
        <div
          data-testid="compiled-bulletin-brief"
          className="rounded-xl border border-[var(--border-ornamental)] bg-[var(--bg-elevated)] p-4 sm:p-5 space-y-3"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-serif text-base font-bold text-[var(--ink-primary)]">
              Compiled Study Bulletin Preview · {compiledBrief.issueNumber}
            </h3>
            <span className="px-2.5 py-1 rounded text-xs font-bold border border-amber-700/40 bg-amber-100/90 text-amber-950">
              filingReady: false · Advocate Verification Required
            </span>
          </div>
          <pre className="whitespace-pre-wrap break-words rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5 text-xs text-[var(--ink-primary)] overflow-x-auto">
            {compiledBrief.markdownPreview}
          </pre>
        </div>
      )}
    </section>
  );
}
