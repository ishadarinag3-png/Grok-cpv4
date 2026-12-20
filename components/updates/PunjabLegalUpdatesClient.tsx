'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Newspaper,
  Search,
  ShieldAlert,
  ShieldCheck,
  Lock,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  XCircle,
  Scale,
  BookOpen,
  GitBranch,
  Building2,
  ExternalLink,
  RotateCcw,
} from 'lucide-react';
import { useAcademy } from '@/components/AcademyProvider';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { PunjabPracticeBulletinPanel } from '@/components/updates/PunjabPracticeBulletinPanel';
import { TREATMENT_BADGE_LABELS } from '@/lib/judgment-search';
import {
  COURT_LABELS,
  LEGAL_UPDATES_DISCLAIMER,
  LEGAL_UPDATES_UI_COPY,
  LEGAL_UPDATE_COURTS,
  LEGAL_UPDATE_TOPICS,
  STAGE_LABELS,
  TOPIC_LABELS,
  formatLegalUpdateText,
  queryPunjabLegalUpdates,
  type LegalUpdateCourt,
  type LegalUpdateTopic,
} from '@/lib/punjab-legal-updates';
import {
  EDITORIAL_STAGES,
  type EditorialStage,
  type PrecedentTreatmentStatus,
} from '@/lib/legal-verification';
import type { LanguageMode } from '@/lib/legal-data';

const LANG_OPTIONS: Array<{ id: LanguageMode; label: string }> = [
  { id: 'en', label: 'EN' },
  { id: 'pa', label: 'ਪੰਜਾਬੀ' },
  { id: 'hi', label: 'हिन्दी' },
  { id: 'bilingual', label: 'EN+PA' },
];

function getStageBadgeStyles(stage: EditorialStage): string {
  if (stage === 'verified') {
    return 'border-emerald-700/40 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200';
  }
  if (stage === 'legal_review') {
    return 'border-amber-700/40 bg-amber-50 text-amber-900 dark:bg-amber-950/40 dark:text-amber-200';
  }
  return 'border-[var(--border-ornamental)] bg-[var(--bg-elevated)] text-[var(--ink-primary)]';
}

function getTreatmentBadgeStyles(status: PrecedentTreatmentStatus): string {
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
      return 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)]';
  }
}

interface GateTesterResult {
  status: number;
  ok: boolean;
  label: string;
  resultingStage?: string;
  errors?: string[];
}

export function PunjabLegalUpdatesClient() {
  const { language, setLanguage } = useAcademy();
  const [searchQuery, setSearchQuery] = useState('');
  const [courtFilter, setCourtFilter] = useState<string>('all');
  const [topicFilter, setTopicFilter] = useState<string>('all');
  const [stageFilter, setStageFilter] = useState<string>('all');
  const [expandedAuditIds, setExpandedAuditIds] = useState<Record<string, boolean>>({
    'update-demo-phhc-bail-01': true,
  });

  // Interactive 3-Stage Sole-Owner Editorial Gate Tester state
  const [gateFromStage, setGateFromStage] = useState<EditorialStage>('legal_review');
  const [gateToStage, setGateToStage] = useState<EditorialStage>('verified');
  const [gateIsSoleOwner, setGateIsSoleOwner] = useState<boolean>(true);
  const [gateTreatment, setGateTreatment] = useState<string>('positively_verified_with_evidence');
  const [gateDocVerified, setGateDocVerified] = useState<boolean>(true);
  const [gateCaseIdVerified, setGateCaseIdVerified] = useState<boolean>(true);
  const [gateParasVerified, setGateParasVerified] = useState<boolean>(true);
  const [gateTreatmentChecked, setGateTreatmentChecked] = useState<boolean>(true);
  const [gateResult, setGateResult] = useState<GateTesterResult | null>(null);
  const [gateBusy, setGateBusy] = useState<boolean>(false);

  const queryResult = useMemo(
    () =>
      queryPunjabLegalUpdates({
        q: searchQuery,
        court: courtFilter,
        topic: topicFilter,
        editorialStage: stageFilter,
      }),
    [searchQuery, courtFilter, topicFilter, stageFilter]
  );

  const toggleAudit = (id: string) => {
    setExpandedAuditIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const resetFilters = () => {
    setSearchQuery('');
    setCourtFilter('all');
    setTopicFilter('all');
    setStageFilter('all');
  };

  const runGateCheck = async (
    label: string,
    payload: {
      updateId: string;
      fromStage: EditorialStage;
      toStage: EditorialStage;
      actorIsSoleOwner: boolean;
      precedentTreatment: string;
      evidenceCount?: number;
      verification: {
        officialSourceUrl: string;
        documentVerified: boolean;
        caseIdentityVerified: boolean;
        relevantParagraphsVerified: boolean;
        subsequentTreatmentChecked: boolean;
        verifiedParagraphRefs: string[];
        reviewerId: string;
        reviewedAt: string;
      };
    }
  ) => {
    setGateBusy(true);
    try {
      const res = await fetch('/api/punjab-legal-updates', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const json = (await res.json()) as {
        ok: boolean;
        resultingStage?: string;
        errors?: string[];
      };
      setGateResult({
        status: res.status,
        ok: json.ok,
        label,
        resultingStage: json.resultingStage,
        errors: json.errors,
      });
    } catch {
      setGateResult({
        status: 0,
        ok: false,
        label,
        errors: ['Network error reaching /api/punjab-legal-updates.'],
      });
    } finally {
      setGateBusy(false);
    }
  };

  const runCustomGateSubmit = () =>
    runGateCheck('Custom Editorial Gate Test', {
      updateId: 'update-demo-phhc-bail-01',
      fromStage: gateFromStage,
      toStage: gateToStage,
      actorIsSoleOwner: gateIsSoleOwner,
      precedentTreatment: gateTreatment,
      evidenceCount: gateTreatment === 'positively_verified_with_evidence' ? 1 : 0,
      verification: {
        officialSourceUrl: 'https://highcourtchd.gov.in/',
        documentVerified: gateDocVerified,
        caseIdentityVerified: gateCaseIdVerified,
        relevantParagraphsVerified: gateParasVerified,
        subsequentTreatmentChecked: gateTreatmentChecked,
        verifiedParagraphRefs: gateParasVerified ? ['Para 14', 'Para 18'] : [],
        reviewerId: gateIsSoleOwner ? 'sole-owner-advocate' : 'external-contributor',
        reviewedAt: '2026-12-20T01:15:00.000Z',
      },
    });

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6 min-w-0">
      <Breadcrumbs
        parentHref="/"
        parentLabel="Home"
        items={[
          { label: 'Home', href: '/' },
          { label: 'Punjab Legal Updates (Phase 46)' },
        ]}
      />

      {/* Header & Language Switcher */}
      <header className="rounded-xl border border-[var(--border-ornamental)] bg-[var(--bg-surface)] p-5 sm:p-6 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div className="space-y-2 min-w-0">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--accent-burgundy)]">
              <Newspaper className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Phase 46 · Official-Source Criminal Law Desk</span>
            </div>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[var(--ink-primary)] break-words">
              {formatLegalUpdateText(LEGAL_UPDATES_UI_COPY.title, language)}
            </h1>
            <p className="text-sm text-[var(--ink-secondary)] max-w-3xl">
              {formatLegalUpdateText(LEGAL_UPDATES_UI_COPY.subtitle, language)}
            </p>
          </div>

          <div
            className="flex flex-wrap items-center gap-1.5 shrink-0"
            role="group"
            aria-label="Language mode switcher"
          >
            {LANG_OPTIONS.map((opt) => {
              const active = language === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setLanguage(opt.id)}
                  aria-pressed={active}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold min-h-[38px] border transition-colors ${
                    active
                      ? 'bg-[var(--accent-burgundy)] text-white border-[var(--accent-burgundy)]'
                      : 'bg-[var(--bg-elevated)] text-[var(--ink-primary)] border-[var(--border-hairline)] hover:border-[var(--border-ornamental)]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean-Room Synthetic Editorial Disclaimer */}
        <div className="rounded-lg border border-amber-700/35 bg-amber-50/90 dark:bg-amber-950/35 p-3.5 text-xs sm:text-sm text-amber-950 dark:text-amber-100 flex items-start gap-2.5">
          <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-amber-800 dark:text-amber-300" aria-hidden="true" />
          <p className="leading-relaxed">
            {formatLegalUpdateText(LEGAL_UPDATES_DISCLAIMER, language)}
          </p>
        </div>

        {/* Storage Privacy Policy Notice */}
        <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-3 text-xs text-[var(--ink-secondary)] flex items-start gap-2">
          <Lock className="w-4 h-4 shrink-0 mt-0.5 text-[var(--accent-burgundy)]" aria-hidden="true" />
          <span>{formatLegalUpdateText(LEGAL_UPDATES_UI_COPY.storagePolicyBanner, language)}</span>
        </div>
      </header>

      {/* Multi-Facet Search & Filter Controls */}
      <section
        aria-label="Filter legal updates"
        className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 sm:p-5 space-y-4"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
          <label className="block space-y-1 min-w-0">
            <span className="text-xs font-semibold text-[var(--ink-muted)] uppercase tracking-wide">
              Search Updates
            </span>
            <div className="relative">
              <Search
                className="w-4 h-4 text-[var(--ink-muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={formatLegalUpdateText(LEGAL_UPDATES_UI_COPY.searchPlaceholder, language)}
                aria-label="Search legal updates"
                className="w-full pl-9 pr-3 py-2 min-h-[42px] rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-burgundy)]"
              />
            </div>
          </label>

          <label className="block space-y-1 min-w-0">
            <span className="text-xs font-semibold text-[var(--ink-muted)] uppercase tracking-wide">
              Court
            </span>
            <select
              value={courtFilter}
              onChange={(e) => setCourtFilter(e.target.value)}
              aria-label="Filter by court"
              className="w-full px-3 py-2 min-h-[42px] rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-sm text-[var(--ink-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-burgundy)]"
            >
              <option value="all">
                {formatLegalUpdateText(LEGAL_UPDATES_UI_COPY.allCourts, language)} ({queryResult.facets.byCourt.phhc + queryResult.facets.byCourt['supreme-court'] + queryResult.facets.byCourt['sangrur-sunam-district']})
              </option>
              {LEGAL_UPDATE_COURTS.map((court) => (
                <option key={court} value={court}>
                  {formatLegalUpdateText(COURT_LABELS[court], language)} ({queryResult.facets.byCourt[court] ?? 0})
                </option>
              ))}
            </select>
          </label>

          <label className="block space-y-1 min-w-0">
            <span className="text-xs font-semibold text-[var(--ink-muted)] uppercase tracking-wide">
              Criminal-Practice Topic
            </span>
            <select
              value={topicFilter}
              onChange={(e) => setTopicFilter(e.target.value)}
              aria-label="Filter by topic"
              className="w-full px-3 py-2 min-h-[42px] rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-sm text-[var(--ink-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-burgundy)]"
            >
              <option value="all">
                {formatLegalUpdateText(LEGAL_UPDATES_UI_COPY.allTopics, language)}
              </option>
              {LEGAL_UPDATE_TOPICS.map((topic) => (
                <option key={topic} value={topic}>
                  {formatLegalUpdateText(TOPIC_LABELS[topic], language)} ({queryResult.facets.byTopic[topic] ?? 0})
                </option>
              ))}
            </select>
          </label>

          <label className="block space-y-1 min-w-0">
            <span className="text-xs font-semibold text-[var(--ink-muted)] uppercase tracking-wide">
              Editorial Stage
            </span>
            <select
              value={stageFilter}
              onChange={(e) => setStageFilter(e.target.value)}
              aria-label="Filter by editorial stage"
              className="w-full px-3 py-2 min-h-[42px] rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-sm text-[var(--ink-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-burgundy)]"
            >
              <option value="all">
                {formatLegalUpdateText(LEGAL_UPDATES_UI_COPY.allStages, language)}
              </option>
              {EDITORIAL_STAGES.map((stage) => (
                <option key={stage} value={stage}>
                  {formatLegalUpdateText(STAGE_LABELS[stage], language)} ({queryResult.facets.byStage[stage] ?? 0})
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs text-[var(--ink-muted)]">
          <span>
            Showing <strong className="text-[var(--ink-primary)]">{queryResult.totalCount}</strong>{' '}
            synthetic editorial demo item(s)
          </span>
          {(searchQuery || courtFilter !== 'all' || topicFilter !== 'all' || stageFilter !== 'all') && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--ink-primary)] font-semibold hover:border-[var(--border-ornamental)]"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset filters</span>
            </button>
          )}
        </div>
      </section>

      {/* Legal Updates Feed */}
      <section aria-label="Punjab legal updates feed" className="space-y-4">
        {queryResult.items.length === 0 ? (
          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-8 text-center text-sm text-[var(--ink-secondary)]">
            No synthetic editorial demo updates match the current filters. Try clearing one or more filters.
          </div>
        ) : (
          queryResult.items.map((item) => {
            const auditOpen = Boolean(expandedAuditIds[item.id]);
            const v = item.verification;
            const pillars = [
              { key: 'doc', label: '1. Official Document Verified', ok: Boolean(v.documentVerified) },
              { key: 'id', label: '2. Case Identity Verified', ok: Boolean(v.caseIdentityVerified) },
              {
                key: 'para',
                label: '3. Relevant Paragraphs Verified',
                ok: Boolean(v.relevantParagraphsVerified && (v.verifiedParagraphRefs?.length ?? 0) > 0),
              },
              {
                key: 'treat',
                label: '4. Subsequent Treatment Checked',
                ok: Boolean(v.subsequentTreatmentChecked),
              },
            ];

            return (
              <article
                key={item.id}
                className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 shadow-sm space-y-4 min-w-0"
              >
                {/* Top Synthetic Banner + Badges */}
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wide border border-amber-700/40 bg-amber-100/90 text-amber-950 dark:bg-amber-950/60 dark:text-amber-200">
                    <ShieldAlert className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{formatLegalUpdateText(item.syntheticBanner, language)}</span>
                  </span>
                  <span
                    className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-semibold border ${getStageBadgeStyles(
                      item.editorialStage
                    )}`}
                  >
                    {formatLegalUpdateText(STAGE_LABELS[item.editorialStage], language)}
                  </span>
                  <span
                    className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-semibold border ${getTreatmentBadgeStyles(
                      item.precedentTreatment
                    )}`}
                  >
                    {TREATMENT_BADGE_LABELS[item.precedentTreatment]?.en ?? item.precedentTreatment}
                  </span>
                </div>

                {/* Court & Headline */}
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--ink-muted)]">
                    <span className="inline-flex items-center gap-1 font-semibold text-[var(--ink-secondary)]">
                      <Building2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      {formatLegalUpdateText(COURT_LABELS[item.court as LegalUpdateCourt], language)}
                    </span>
                    <span>·</span>
                    <span>Prepared: {item.draftPreparedDate}</span>
                    <span>·</span>
                    <a
                      href={item.officialPortalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[var(--link-color)] underline underline-offset-2"
                    >
                      <span>Official Portal</span>
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                  </div>
                  <h2 className="font-serif text-lg sm:text-xl font-bold text-[var(--ink-primary)] break-words">
                    {formatLegalUpdateText(item.headline, language)}
                  </h2>
                </div>

                <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                  {formatLegalUpdateText(item.practiceSummary, language)}
                </p>

                <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-3 text-xs sm:text-sm text-[var(--ink-primary)]">
                  <span className="font-semibold text-[var(--accent-burgundy)]">Punjab Practice Note: </span>
                  {formatLegalUpdateText(item.punjabPracticeNote, language)}
                </div>

                {/* Topic Tags */}
                <div className="flex flex-wrap items-center gap-1.5">
                  {item.topics.map((t: LegalUpdateTopic) => (
                    <span
                      key={t}
                      className="px-2.5 py-0.5 rounded-full text-xs border border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)]"
                    >
                      {formatLegalUpdateText(TOPIC_LABELS[t], language)}
                    </span>
                  ))}
                </div>

                {/* Cross-Links to Phase 41, 42, 43 */}
                <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-[var(--border-hairline)]">
                  {item.linkedStatutoryMappingIds.map((mapId) => (
                    <Link
                      key={mapId}
                      href={`/law-comparison?mapping=${encodeURIComponent(mapId)}`}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-[var(--border-ornamental)] bg-[var(--bg-elevated)] text-[var(--link-color)] hover:bg-[var(--bg-surface)] min-h-[36px]"
                    >
                      <BookOpen className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>Phase 41: {mapId}</span>
                    </Link>
                  ))}
                  {item.linkedCaseIds.map((caseId) => (
                    <React.Fragment key={caseId}>
                      <Link
                        href={`/judgment-search?q=${encodeURIComponent(caseId)}`}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--ink-primary)] hover:border-[var(--border-ornamental)] min-h-[36px]"
                      >
                        <Scale className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>Phase 42 Search</span>
                      </Link>
                      <Link
                        href={`/precedent-intelligence?caseId=${encodeURIComponent(caseId)}`}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--ink-primary)] hover:border-[var(--border-ornamental)] min-h-[36px]"
                      >
                        <GitBranch className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>Phase 43 Chain</span>
                      </Link>
                    </React.Fragment>
                  ))}
                </div>

                {/* Expandable 4-Part Verification Audit */}
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => toggleAudit(item.id)}
                    aria-expanded={auditOpen}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--link-color)] min-h-[36px]"
                  >
                    <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{formatLegalUpdateText(LEGAL_UPDATES_UI_COPY.verificationAuditHeading, language)}</span>
                    {auditOpen ? (
                      <ChevronUp className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="w-4 h-4" aria-hidden="true" />
                    )}
                  </button>

                  {auditOpen && (
                    <div className="mt-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-3.5 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                      {pillars.map((pillar) => (
                        <div
                          key={pillar.key}
                          className="flex items-center gap-2 text-[var(--ink-primary)]"
                        >
                          {pillar.ok ? (
                            <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
                          ) : (
                            <XCircle className="w-4 h-4 shrink-0 text-amber-700 dark:text-amber-400" aria-hidden="true" />
                          )}
                          <span>
                            {pillar.label}: <strong>{pillar.ok ? 'Checked' : 'Pending Sole-Owner Review'}</strong>
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            );
          })
        )}
      </section>

      {/* Interactive 3-Stage Sole-Owner Editorial Gate Tester */}
      <section
        aria-label="Interactive editorial verification gate tester"
        className="rounded-xl border border-[var(--border-ornamental)] bg-[var(--bg-surface)] p-5 sm:p-6 shadow-sm space-y-4"
      >
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--accent-burgundy)]">
            <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Live Server-Side Enforcement · POST /api/punjab-legal-updates</span>
          </div>
          <h2 className="font-serif text-xl font-bold text-[var(--ink-primary)]">
            {formatLegalUpdateText(LEGAL_UPDATES_UI_COPY.gateTesterHeading, language)}
          </h2>
          <p className="text-xs sm:text-sm text-[var(--ink-secondary)]">
            Test real server-side enforcement of <code>lib/legal-verification.ts</code>: official URLs alone,
            forbidden <code>good_law</code> status, <code>draft → verified</code> stage skipping, and non-owner
            transitions are rejected with HTTP 422.
          </p>
        </div>

        {/* One-Click Preset Tests */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            disabled={gateBusy}
            onClick={() =>
              runGateCheck('URL-Only Verification (Expected 422)', {
                updateId: 'update-demo-phhc-bail-01',
                fromStage: 'legal_review',
                toStage: 'verified',
                actorIsSoleOwner: true,
                precedentTreatment: 'no_negative_treatment_found',
                verification: {
                  officialSourceUrl: 'https://highcourtchd.gov.in/',
                  documentVerified: false,
                  caseIdentityVerified: false,
                  relevantParagraphsVerified: false,
                  subsequentTreatmentChecked: false,
                  verifiedParagraphRefs: [],
                  reviewerId: 'sole-owner',
                  reviewedAt: '2026-12-20T01:15:00.000Z',
                },
              })
            }
            className="px-3 py-2 rounded-lg text-xs font-semibold border border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--ink-primary)] hover:border-[var(--border-ornamental)] min-h-[40px]"
          >
            Test URL-Only (422)
          </button>

          <button
            type="button"
            disabled={gateBusy}
            onClick={() =>
              runGateCheck('Forbidden good_law Status (Expected 422)', {
                updateId: 'update-demo-phhc-bail-01',
                fromStage: 'legal_review',
                toStage: 'verified',
                actorIsSoleOwner: true,
                precedentTreatment: 'good_law',
                verification: {
                  officialSourceUrl: 'https://highcourtchd.gov.in/',
                  documentVerified: true,
                  caseIdentityVerified: true,
                  relevantParagraphsVerified: true,
                  subsequentTreatmentChecked: true,
                  verifiedParagraphRefs: ['Para 14'],
                  reviewerId: 'sole-owner',
                  reviewedAt: '2026-12-20T01:15:00.000Z',
                },
              })
            }
            className="px-3 py-2 rounded-lg text-xs font-semibold border border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--ink-primary)] hover:border-[var(--border-ornamental)] min-h-[40px]"
          >
            Test Forbidden good_law (422)
          </button>

          <button
            type="button"
            disabled={gateBusy}
            onClick={() =>
              runGateCheck('Stage Skip draft → verified (Expected 422)', {
                updateId: 'update-demo-phhc-bail-01',
                fromStage: 'draft',
                toStage: 'verified',
                actorIsSoleOwner: true,
                precedentTreatment: 'no_negative_treatment_found',
                verification: {
                  officialSourceUrl: 'https://highcourtchd.gov.in/',
                  documentVerified: true,
                  caseIdentityVerified: true,
                  relevantParagraphsVerified: true,
                  subsequentTreatmentChecked: true,
                  verifiedParagraphRefs: ['Para 14'],
                  reviewerId: 'sole-owner',
                  reviewedAt: '2026-12-20T01:15:00.000Z',
                },
              })
            }
            className="px-3 py-2 rounded-lg text-xs font-semibold border border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--ink-primary)] hover:border-[var(--border-ornamental)] min-h-[40px]"
          >
            Test Stage Skip (422)
          </button>

          <button
            type="button"
            disabled={gateBusy}
            onClick={() =>
              runGateCheck('Complete Sole-Owner 4-Part Verification (Expected 200)', {
                updateId: 'update-demo-phhc-bail-01',
                fromStage: 'legal_review',
                toStage: 'verified',
                actorIsSoleOwner: true,
                precedentTreatment: 'positively_verified_with_evidence',
                evidenceCount: 1,
                verification: {
                  officialSourceUrl: 'https://highcourtchd.gov.in/',
                  documentVerified: true,
                  caseIdentityVerified: true,
                  relevantParagraphsVerified: true,
                  subsequentTreatmentChecked: true,
                  verifiedParagraphRefs: ['Para 14', 'Para 18'],
                  reviewerId: 'sole-owner-advocate',
                  reviewedAt: '2026-12-20T01:15:00.000Z',
                },
              })
            }
            className="px-3 py-2 rounded-lg text-xs font-semibold border border-[var(--accent-burgundy)] bg-[var(--accent-burgundy)] text-white hover:opacity-95 min-h-[40px]"
          >
            Test Valid Sole-Owner 4-Part (200)
          </button>
        </div>

        {/* Custom Controls */}
        <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4 space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <label className="space-y-1">
              <span className="font-semibold text-[var(--ink-muted)]">From Stage</span>
              <select
                value={gateFromStage}
                onChange={(e) => setGateFromStage(e.target.value as EditorialStage)}
                className="w-full px-2.5 py-2 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)]"
              >
                {EDITORIAL_STAGES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </label>
            <label className="space-y-1">
              <span className="font-semibold text-[var(--ink-muted)]">To Stage</span>
              <select
                value={gateToStage}
                onChange={(e) => setGateToStage(e.target.value as EditorialStage)}
                className="w-full px-2.5 py-2 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)]"
              >
                {EDITORIAL_STAGES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </label>
            <label className="space-y-1">
              <span className="font-semibold text-[var(--ink-muted)]">Treatment Status</span>
              <select
                value={gateTreatment}
                onChange={(e) => setGateTreatment(e.target.value)}
                className="w-full px-2.5 py-2 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)]"
              >
                <option value="positively_verified_with_evidence">positively_verified_with_evidence</option>
                <option value="no_negative_treatment_found">no_negative_treatment_found</option>
                <option value="distinguished">distinguished</option>
                <option value="unverified">unverified</option>
                <option value="good_law">good_law (forbidden)</option>
              </select>
            </label>
          </div>

          <div className="flex flex-wrap gap-4 text-xs text-[var(--ink-primary)]">
            <label className="inline-flex items-center gap-1.5">
              <input
                type="checkbox"
                checked={gateIsSoleOwner}
                onChange={(e) => setGateIsSoleOwner(e.target.checked)}
              />
              <span>Actor is Sole Owner</span>
            </label>
            <label className="inline-flex items-center gap-1.5">
              <input
                type="checkbox"
                checked={gateDocVerified}
                onChange={(e) => setGateDocVerified(e.target.checked)}
              />
              <span>1. Document Verified</span>
            </label>
            <label className="inline-flex items-center gap-1.5">
              <input
                type="checkbox"
                checked={gateCaseIdVerified}
                onChange={(e) => setGateCaseIdVerified(e.target.checked)}
              />
              <span>2. Case Identity</span>
            </label>
            <label className="inline-flex items-center gap-1.5">
              <input
                type="checkbox"
                checked={gateParasVerified}
                onChange={(e) => setGateParasVerified(e.target.checked)}
              />
              <span>3. Paragraphs Verified</span>
            </label>
            <label className="inline-flex items-center gap-1.5">
              <input
                type="checkbox"
                checked={gateTreatmentChecked}
                onChange={(e) => setGateTreatmentChecked(e.target.checked)}
              />
              <span>4. Subsequent Treatment</span>
            </label>
          </div>

          <button
            type="button"
            disabled={gateBusy}
            onClick={runCustomGateSubmit}
            className="px-4 py-2 rounded-lg text-xs font-semibold border border-[var(--accent-burgundy)] bg-[var(--accent-burgundy)] text-white hover:opacity-95 min-h-[40px]"
          >
            {gateBusy ? 'Validating…' : 'Submit Custom Gate Check'}
          </button>
        </div>

        {/* Live Gate Result */}
        {gateResult && (
          <div
            role="status"
            data-testid="editorial-gate-result"
            className={`rounded-lg border p-4 text-xs sm:text-sm space-y-2 ${
              gateResult.ok
                ? 'border-emerald-700/40 bg-emerald-50 text-emerald-950 dark:bg-emerald-950/40 dark:text-emerald-100'
                : 'border-rose-700/40 bg-rose-50 text-rose-950 dark:bg-rose-950/40 dark:text-rose-100'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 font-semibold">
              <span>{gateResult.label}</span>
              <span>HTTP {gateResult.status} · {gateResult.ok ? 'ALLOWED' : 'BLOCKED'}</span>
            </div>
            {gateResult.resultingStage && (
              <p>
                Resulting Editorial Stage: <strong>{gateResult.resultingStage}</strong>
              </p>
            )}
            {gateResult.errors && gateResult.errors.length > 0 && (
              <ul className="list-disc pl-5 space-y-1">
                {gateResult.errors.map((err, idx) => (
                  <li key={idx}>{err}</li>
                ))}
              </ul>
            )}
          </div>
        )}
      </section>

      {/* Phase 49: Punjab Practice Bulletin & Sole-Owner Editorial Workflow */}
      <PunjabPracticeBulletinPanel language={language} />
    </div>
  );
}
