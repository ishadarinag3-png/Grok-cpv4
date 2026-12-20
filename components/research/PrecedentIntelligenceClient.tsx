'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  GitBranch,
  Scale,
  ShieldAlert,
  Lock,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Building2,
  Gavel,
  ShieldCheck,
  Search,
} from 'lucide-react';
import { useAcademy } from '@/components/AcademyProvider';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { TREATMENT_BADGE_LABELS } from '@/lib/judgment-search';
import {
  PRECEDENT_INTELLIGENCE_DISCLAIMER,
  PRECEDENT_INTELLIGENCE_UI_COPY,
  PRECEDENT_RELATIONSHIP_TYPES,
  RELATIONSHIP_TYPE_LABELS,
  formatPrecedentLocalizedText,
  queryPrecedentIntelligence,
  type EvidenceBackedPrecedentLink,
  type PrecedentRelationshipType,
} from '@/lib/precedent-intelligence';
import type { PrecedentTreatmentStatus } from '@/lib/legal-verification';
import type { LanguageMode } from '@/lib/legal-data';

const LANG_OPTIONS: Array<{ id: LanguageMode; label: string }> = [
  { id: 'en', label: 'EN' },
  { id: 'pa', label: 'ਪੰਜਾਬੀ' },
  { id: 'hi', label: 'हिन्दी' },
  { id: 'bilingual', label: 'EN+PA' },
];

function getStatusBadgeStyles(status: PrecedentTreatmentStatus): string {
  switch (status) {
    case 'positively_verified_with_evidence':
      return 'border-emerald-700/40 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200';
    case 'no_negative_treatment_found':
      return 'border-sky-700/40 bg-sky-50 text-sky-900 dark:bg-sky-950/40 dark:text-sky-200';
    case 'distinguished':
    case 'doubted':
      return 'border-amber-700/40 bg-amber-50 text-amber-900 dark:bg-amber-950/40 dark:text-amber-200';
    case 'overruled_in_part':
    case 'overruled':
      return 'border-rose-700/40 bg-rose-50 text-rose-900 dark:bg-rose-950/40 dark:text-rose-200';
    default:
      return 'border-[var(--border-ornamental)] bg-[var(--bg-elevated)] text-[var(--ink-primary)]';
  }
}

interface ValidatorResult {
  status: number;
  ok: boolean;
  label: string;
  errors?: string[];
  derivedStatusPreview?: string;
}

export function PrecedentIntelligenceClient() {
  const { language, setLanguage } = useAcademy();
  const baseLang: 'en' | 'pa' | 'hi' = language === 'bilingual' ? 'en' : language;
  const copy = PRECEDENT_INTELLIGENCE_UI_COPY[baseLang];

  const searchParams = useSearchParams();
  const urlCaseId = searchParams.get('caseId');

  // Memory-only state: confidential client research notes are NEVER persisted to unencrypted localStorage
  const [userSelectedCaseId, setUserSelectedCaseId] = useState<string | null>(null);
  const selectedCaseId = userSelectedCaseId ?? urlCaseId ?? 'prec-sample-bail-checklist';
  const setSelectedCaseId = (id: string) => setUserSelectedCaseId(id);
  const [relationshipFilter, setRelationshipFilter] = useState<PrecedentRelationshipType | 'all'>('all');
  const [expandedLinks, setExpandedLinks] = useState<Record<string, boolean>>({ 'rel-demo-01': true });
  const [validatorBusy, setValidatorBusy] = useState(false);
  const [validatorResult, setValidatorResult] = useState<ValidatorResult | null>(null);

  const allData = useMemo(
    () =>
      queryPrecedentIntelligence({
        relationshipType: relationshipFilter === 'all' ? undefined : relationshipFilter,
      }),
    [relationshipFilter]
  );

  const selectedChain = useMemo(() => {
    return allData.chains.find((c) => c.caseId === selectedCaseId) ?? allData.chains[0];
  }, [allData.chains, selectedCaseId]);

  const caseTitleMap = useMemo(() => {
    const map = new Map<string, string>();
    for (const c of allData.cases) {
      map.set(c.id, c.caseTitle);
    }
    return map;
  }, [allData.cases]);

  function toggleLink(id: string) {
    setExpandedLinks((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  async function runServerGatePreset(
    preset: 'good_law' | 'url_only' | 'missing_evidence' | 'complete_four_part'
  ) {
    setValidatorBusy(true);
    setValidatorResult(null);

    const payloads: Record<typeof preset, { label: string; body: Record<string, unknown> }> = {
      good_law: {
        label: 'Reject "good_law" status',
        body: {
          citingCaseId: 'sample-j-01',
          targetCaseId: 'sample-j-02',
          relationshipType: 'good_law',
          sourceReference: 'https://highcourtchd.gov.in/sample.pdf',
          paragraphOrExcerptRef: 'Para 4',
          verificationRecordId: 'ver-demo-good-law',
          reviewerId: 'sole-owner',
          reviewedAt: '2026-12-20T00:00:00.000Z',
        },
      },
      url_only: {
        label: 'Reject Official-URL-Only Verification',
        body: {
          citingCaseId: 'sample-j-01',
          targetCaseId: 'sample-j-02',
          relationshipType: 'distinguished',
          sourceReference: 'https://highcourtchd.gov.in/sample.pdf',
          paragraphOrExcerptRef: 'Para 14',
          verificationRecordId: 'ver-demo-url-only',
          reviewerId: 'sole-owner',
          reviewedAt: '2026-12-20T00:00:00.000Z',
          fourPartVerification: {
            officialSourceUrl: 'https://highcourtchd.gov.in/sample.pdf',
            documentVerified: false,
            caseIdentityVerified: false,
            relevantParagraphsVerified: false,
            subsequentTreatmentChecked: false,
            verifiedParagraphRefs: [],
            reviewerId: 'sole-owner',
            reviewedAt: '2026-12-20T00:00:00.000Z',
          },
        },
      },
      missing_evidence: {
        label: 'Reject Evidence-Free Link',
        body: {
          citingCaseId: 'sample-j-01',
          targetCaseId: 'sample-j-02',
          relationshipType: 'doubted',
          sourceReference: '',
          paragraphOrExcerptRef: '',
          verificationRecordId: '',
          reviewerId: 'sole-owner',
          reviewedAt: '2026-12-20T00:00:00.000Z',
        },
      },
      complete_four_part: {
        label: 'Validate Complete 4-Part Evidence',
        body: {
          citingCaseId: 'sample-j-01',
          targetCaseId: 'sample-j-02',
          relationshipType: 'positively_verified_with_evidence',
          sourceReference: 'https://highcourtchd.gov.in/verified-sample.pdf',
          paragraphOrExcerptRef: 'Para 14 — Explicitly affirms transitional savings principle',
          verificationRecordId: 'ver-demo-complete-01',
          reviewerId: 'sole-owner-01',
          reviewedAt: '2026-12-20T00:00:00.000Z',
          fourPartVerification: {
            officialSourceUrl: 'https://highcourtchd.gov.in/verified-sample.pdf',
            documentVerified: true,
            caseIdentityVerified: true,
            relevantParagraphsVerified: true,
            subsequentTreatmentChecked: true,
            verifiedParagraphRefs: ['Para 14'],
            reviewerId: 'sole-owner-01',
            reviewedAt: '2026-12-20T00:00:00.000Z',
          },
        },
      },
    };

    const chosen = payloads[preset];
    try {
      const res = await fetch('/api/precedent-intelligence', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(chosen.body),
      });
      const json = (await res.json()) as {
        ok: boolean;
        errors?: string[];
        derivedStatusPreview?: string;
      };
      setValidatorResult({
        status: res.status,
        ok: json.ok,
        label: chosen.label,
        errors: json.errors,
        derivedStatusPreview: json.derivedStatusPreview,
      });
    } catch {
      setValidatorResult({
        status: 0,
        ok: false,
        label: chosen.label,
        errors: ['Network error while calling /api/precedent-intelligence.'],
      });
    } finally {
      setValidatorBusy(false);
    }
  }

  function renderLinkCard(link: EvidenceBackedPrecedentLink, direction: 'citing' | 'citedBy') {
    const isExpanded = Boolean(expandedLinks[link.id]);
    const counterpartId = direction === 'citing' ? link.targetCaseId : link.citingCaseId;
    const counterpartTitle = caseTitleMap.get(counterpartId) ?? counterpartId;
    const v = link.fourPartVerification;

    return (
      <article
        key={link.id}
        className="bg-[var(--bg-surface)] border border-[var(--border-hairline)] p-4 space-y-3 min-w-0"
      >
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={
              'inline-flex items-center px-2 py-0.5 text-[11px] font-semibold border ' +
              getStatusBadgeStyles(link.relationshipType)
            }
          >
            {formatPrecedentLocalizedText(RELATIONSHIP_TYPE_LABELS[link.relationshipType], language)}
          </span>
          <span className="inline-flex items-center px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide border border-[var(--border-ornamental)] bg-[var(--bg-elevated)] text-[var(--ink-primary)]">
            Stage: {link.editorialStage}
          </span>
          {link.syntheticDemoRelationship && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide border border-amber-700/50 bg-amber-100 text-amber-950 dark:bg-amber-950/60 dark:text-amber-200">
              <AlertTriangle className="w-3 h-3 shrink-0" aria-hidden="true" />
              SYNTHETIC DEMO — NOT A REAL JUDGMENT
            </span>
          )}
        </div>

        <div className="space-y-1 min-w-0">
          <button
            type="button"
            onClick={() => setSelectedCaseId(counterpartId)}
            className="text-left font-display text-base font-bold text-[var(--link-color)] hover:underline break-words"
          >
            {direction === 'citing' ? 'Cites → ' : 'Cited By ← '}
            {counterpartTitle}
          </button>
          <p className="text-sm text-[var(--ink-primary)] leading-relaxed break-words">
            {formatPrecedentLocalizedText(link.summaryNote, language)}
          </p>
          <p className="text-xs font-medium text-[var(--ink-muted)] break-words">
            <strong>Paragraph / Excerpt Evidence:</strong> {link.paragraphOrExcerptRef}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[var(--border-hairline)]">
          <button
            type="button"
            onClick={() => toggleLink(link.id)}
            aria-expanded={isExpanded}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-[var(--bg-elevated)] text-[var(--ink-primary)] border border-[var(--border-hairline)] hover:border-[var(--accent-burgundy)]"
          >
            {isExpanded ? (
              <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            {isExpanded ? copy.hideEvidence : copy.expandEvidence}
          </button>
          <span className="text-[11px] font-mono text-[var(--ink-muted)] break-all">
            ID: {link.verificationRecordId}
          </span>
        </div>

        {isExpanded && (
          <div className="p-3.5 bg-[var(--bg-elevated)] border border-[var(--border-hairline)] space-y-2.5 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[var(--ink-primary)]">
              <p className="break-all">
                <strong>Source Reference:</strong> {link.sourceReference}
              </p>
              <p className="break-all">
                <strong>Verification Record ID:</strong> {link.verificationRecordId}
              </p>
              <p className="break-all">
                <strong>Reviewer:</strong> {link.reviewerId}
              </p>
              <p className="break-all">
                <strong>Reviewed At:</strong> {link.reviewedAt}
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
              {[
                { label: '1. Document Verified', done: v.documentVerified },
                { label: '2. Case Identity Verified', done: v.caseIdentityVerified },
                { label: '3. Relevant Paragraphs Verified', done: v.relevantParagraphsVerified },
                { label: '4. Subsequent Treatment Checked', done: v.subsequentTreatmentChecked },
              ].map((pillar) => (
                <div
                  key={pillar.label}
                  className="flex items-center gap-2 p-2 bg-[var(--bg-surface)] border border-[var(--border-hairline)]"
                >
                  {pillar.done ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" aria-hidden="true" />
                  ) : (
                    <XCircle className="w-4 h-4 text-amber-700 shrink-0" aria-hidden="true" />
                  )}
                  <span className="text-[var(--ink-primary)] font-medium">
                    {pillar.label}: {pillar.done ? 'Complete' : 'Pending Sole-Owner Review'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </article>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Judgment Search', href: '/judgment-search' },
            { label: 'Precedent Intelligence' },
          ]}
          parentHref="/judgment-search"
          parentLabel="Judgment Search"
        />
        <Link
          href="/judgment-search"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--accent-burgundy)]"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          {copy.backToSearch}
        </Link>
      </div>

      {/* Header */}
      <header className="bg-[var(--bg-surface)] border border-[var(--border-hairline)] p-5 sm:p-7 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5 max-w-3xl min-w-0">
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-burgundy)] flex items-center gap-1.5">
              <GitBranch className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              {copy.eyebrow}
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[var(--ink-primary)]">
              {copy.heading}
            </h1>
            <p className="text-sm text-[var(--ink-muted)] leading-relaxed">{copy.subheading}</p>
          </div>

          <div
            className="flex flex-wrap items-center gap-1.5 bg-[var(--bg-elevated)] p-1 border border-[var(--border-hairline)]"
            role="group"
            aria-label="Language mode selector"
          >
            {LANG_OPTIONS.map((opt) => {
              const active = language === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setLanguage(opt.id)}
                  aria-pressed={active}
                  className={
                    active
                      ? 'px-2.5 py-1 text-xs font-semibold bg-[#5C1A1B] text-[#FDFBF7] border border-[#5C1A1B]'
                      : 'px-2.5 py-1 text-xs font-medium text-[var(--ink-primary)] hover:bg-[var(--bg-surface)] border border-transparent'
                  }
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Legal verification & privacy guard banners */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
          <div className="p-3 bg-[var(--bg-elevated)] border border-[var(--border-ornamental)] flex items-start gap-2.5 text-xs text-[var(--ink-primary)]">
            <ShieldAlert className="w-4 h-4 text-[var(--accent-burgundy)] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="leading-relaxed">
              {formatPrecedentLocalizedText(PRECEDENT_INTELLIGENCE_DISCLAIMER, language)}
            </p>
          </div>
          <div className="p-3 bg-[var(--bg-elevated)] border border-[var(--border-hairline)] flex items-start gap-2.5 text-xs text-[var(--ink-primary)]">
            <Lock className="w-4 h-4 text-[var(--accent-burgundy)] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="leading-relaxed">
              <strong>Memory-Only Privacy Guard:</strong> {allData.storagePolicy.clientNoteGuardReason}
            </p>
          </div>
        </div>
      </header>

      {/* Case Selector & Relationship Filter */}
      <section className="bg-[var(--bg-surface)] border border-[var(--border-hairline)] p-4 sm:p-5 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <label className="space-y-1.5 block min-w-0">
            <span className="text-xs font-semibold uppercase tracking-wide text-[var(--ink-muted)]">
              {copy.caseSelectorLabel}
            </span>
            <select
              aria-label={copy.caseSelectorLabel}
              value={selectedChain?.caseId ?? ''}
              onChange={(e) => setSelectedCaseId(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-[var(--bg-elevated)] border border-[var(--border-hairline)] text-[var(--ink-primary)] focus:outline-none focus:border-[var(--accent-burgundy)]"
            >
              {allData.cases.map((c) => (
                <option key={c.id} value={c.id}>
                  [{c.derivedStatus}] {c.caseTitle.slice(0, 72)} ({c.citingCount} cites / {c.citedByCount} cited-by)
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-1.5 block min-w-0">
            <span className="text-xs font-semibold uppercase tracking-wide text-[var(--ink-muted)]">
              {copy.relationshipFilterLabel}
            </span>
            <select
              aria-label={copy.relationshipFilterLabel}
              value={relationshipFilter}
              onChange={(e) =>
                setRelationshipFilter(e.target.value as PrecedentRelationshipType | 'all')
              }
              className="w-full px-3 py-2 text-sm bg-[var(--bg-elevated)] border border-[var(--border-hairline)] text-[var(--ink-primary)] focus:outline-none focus:border-[var(--accent-burgundy)]"
            >
              <option value="all">{copy.allRelationships}</option>
              {PRECEDENT_RELATIONSHIP_TYPES.map((rt) => (
                <option key={rt} value={rt}>
                  {formatPrecedentLocalizedText(RELATIONSHIP_TYPE_LABELS[rt], language)}
                </option>
              ))}
            </select>
          </label>
        </div>

        {/* Quick case chain pills */}
        <div className="flex flex-wrap gap-2 pt-1">
          {allData.cases
            .filter((c) => c.citingCount > 0 || c.citedByCount > 0)
            .map((c) => {
              const active = selectedChain?.caseId === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setSelectedCaseId(c.id)}
                  className={
                    active
                      ? 'px-2.5 py-1 text-xs font-semibold bg-[#5C1A1B] text-[#FDFBF7] border border-[#5C1A1B]'
                      : 'px-2.5 py-1 text-xs font-medium bg-[var(--bg-elevated)] text-[var(--ink-primary)] border border-[var(--border-hairline)] hover:border-[var(--accent-burgundy)]'
                  }
                >
                  {c.id} · {c.derivedStatus}
                </button>
              );
            })}
        </div>
      </section>

      {/* Selected Case Summary & Derived Evidence Status */}
      {selectedChain && (
        <section className="bg-[var(--bg-surface)] border border-[var(--border-hairline)] p-5 space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide border border-[var(--border-ornamental)] bg-[var(--bg-elevated)] text-[var(--ink-primary)]">Stage: {selectedChain.editorialStage}</span>
            <span
              className={
                'inline-flex items-center px-2.5 py-0.5 text-xs font-semibold border ' +
                getStatusBadgeStyles(selectedChain.derivedStatus)
              }
            >
              Derived Status:{' '}
              {formatPrecedentLocalizedText(
                TREATMENT_BADGE_LABELS[selectedChain.derivedStatus],
                language
              )}
            </span>
            {selectedChain.syntheticDemoRecord && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide border border-amber-700/50 bg-amber-100 text-amber-950 dark:bg-amber-950/60 dark:text-amber-200">
                <AlertTriangle className="w-3 h-3 shrink-0" aria-hidden="true" />
                SYNTHETIC DEMO — NOT A REAL JUDGMENT
              </span>
            )}
          </div>

          <div className="space-y-1 min-w-0">
            <h2 className="font-display text-xl font-bold text-[var(--ink-primary)] break-words">
              {selectedChain.caseTitle}
            </h2>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[var(--ink-muted)]">
              <span className="inline-flex items-center gap-1">
                <Building2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                {selectedChain.courtName}
              </span>
              <span className="inline-flex items-center gap-1">
                <Gavel className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                {selectedChain.benchLabel}
              </span>
              <span>Date: {selectedChain.decisionDate}</span>
              <span className="font-mono break-all">{selectedChain.citation}</span>
            </div>
          </div>

          <div className="p-3 bg-[var(--bg-elevated)] border border-[var(--border-hairline)] text-xs text-[var(--ink-primary)] space-y-1">
            <p className="font-semibold flex items-center gap-1.5">
              <Scale className="w-3.5 h-3.5 text-[var(--accent-burgundy)] shrink-0" aria-hidden="true" />
              Evidence Derivation Rationale
            </p>
            <p className="text-[var(--ink-muted)]">{selectedChain.rationale}</p>
          </div>

          {/* Citing ↔ Cited Split */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 pt-2">
            <div className="space-y-3 min-w-0">
              <h3 className="font-display text-base font-bold text-[var(--ink-primary)] flex items-center gap-2 border-b border-[var(--border-hairline)] pb-2">
                <ArrowLeft className="w-4 h-4 text-[var(--accent-burgundy)] shrink-0" aria-hidden="true" />
                {copy.citedByHeading} ({selectedChain.citedByLinks.length})
              </h3>
              {selectedChain.citedByLinks.length === 0 ? (
                <p className="text-xs text-[var(--ink-muted)] p-4 bg-[var(--bg-elevated)] border border-[var(--border-hairline)]">
                  {copy.noLinksInChain}
                </p>
              ) : (
                selectedChain.citedByLinks.map((l) => renderLinkCard(l, 'citedBy'))
              )}
            </div>

            <div className="space-y-3 min-w-0">
              <h3 className="font-display text-base font-bold text-[var(--ink-primary)] flex items-center gap-2 border-b border-[var(--border-hairline)] pb-2">
                <ArrowRight className="w-4 h-4 text-[var(--accent-burgundy)] shrink-0" aria-hidden="true" />
                {copy.citingHeading} ({selectedChain.citingLinks.length})
              </h3>
              {selectedChain.citingLinks.length === 0 ? (
                <p className="text-xs text-[var(--ink-muted)] p-4 bg-[var(--bg-elevated)] border border-[var(--border-hairline)]">
                  {copy.noLinksInChain}
                </p>
              ) : (
                selectedChain.citingLinks.map((l) => renderLinkCard(l, 'citing'))
              )}
            </div>
          </div>
        </section>
      )}

      {/* Interactive Live Server Gate Tester */}
      <section className="bg-[var(--bg-surface)] border border-[var(--border-hairline)] p-5 space-y-4">
        <div className="space-y-1">
          <h2 className="font-display text-lg font-bold text-[var(--ink-primary)] flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[var(--accent-burgundy)] shrink-0" aria-hidden="true" />
            {copy.validatorTitle}
          </h2>
          <p className="text-xs text-[var(--ink-muted)]">{copy.validatorSubtitle}</p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            disabled={validatorBusy}
            onClick={() => runServerGatePreset('good_law')}
            className="px-3 py-1.5 text-xs font-semibold bg-[var(--bg-elevated)] text-[var(--ink-primary)] border border-rose-700/40 hover:bg-rose-50 dark:hover:bg-rose-950/30 disabled:opacity-60"
          >
            Test: Reject &quot;good_law&quot; (422)
          </button>
          <button
            type="button"
            disabled={validatorBusy}
            onClick={() => runServerGatePreset('url_only')}
            className="px-3 py-1.5 text-xs font-semibold bg-[var(--bg-elevated)] text-[var(--ink-primary)] border border-amber-700/40 hover:bg-amber-50 dark:hover:bg-amber-950/30 disabled:opacity-60"
          >
            Test: Reject URL-Only (422)
          </button>
          <button
            type="button"
            disabled={validatorBusy}
            onClick={() => runServerGatePreset('missing_evidence')}
            className="px-3 py-1.5 text-xs font-semibold bg-[var(--bg-elevated)] text-[var(--ink-primary)] border border-amber-700/40 hover:bg-amber-50 dark:hover:bg-amber-950/30 disabled:opacity-60"
          >
            Test: Reject Missing Evidence (422)
          </button>
          <button
            type="button"
            disabled={validatorBusy}
            onClick={() => runServerGatePreset('complete_four_part')}
            className="px-3 py-1.5 text-xs font-semibold bg-[#5C1A1B] text-[#FDFBF7] border border-[#5C1A1B] hover:opacity-95 disabled:opacity-60"
          >
            Test: Validate Complete 4-Part Evidence (200)
          </button>
        </div>

        {validatorResult && (
          <div
            role="status"
            className={
              validatorResult.ok
                ? 'p-3.5 text-xs border border-emerald-700/40 bg-emerald-50 text-emerald-950 dark:bg-emerald-950/40 dark:text-emerald-100 space-y-1'
                : 'p-3.5 text-xs border border-rose-700/40 bg-rose-50 text-rose-950 dark:bg-rose-950/40 dark:text-rose-100 space-y-1'
            }
          >
            <p className="font-bold">
              HTTP {validatorResult.status} · {validatorResult.label}
            </p>
            {validatorResult.derivedStatusPreview && (
              <p>Derived Status Preview: {validatorResult.derivedStatusPreview}</p>
            )}
            {validatorResult.errors && validatorResult.errors.length > 0 && (
              <ul className="list-disc pl-4 space-y-0.5">
                {validatorResult.errors.map((err) => (
                  <li key={err}>{err}</li>
                ))}
              </ul>
            )}
          </div>
        )}

        <div className="pt-2 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-2 text-xs">
          <Link
            href="/judgment-search"
            className="inline-flex items-center gap-1.5 font-semibold text-[var(--link-color)] hover:underline"
          >
            <Search className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            Cross-link: Search Judgments &amp; Citations (Phase 42)
          </Link>
          <Link
            href="/law-comparison"
            className="inline-flex items-center gap-1.5 font-semibold text-[var(--link-color)] hover:underline"
          >
            <Scale className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            Cross-link: BNS/IPC · BNSS/CrPC · BSA/IEA Comparison (Phase 41)
          </Link>
        </div>
      </section>
    </div>
  );
}
