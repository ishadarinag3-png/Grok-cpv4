'use client';
import {readPages} from '@/lib/read-pages';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  collection,
  doc,
  getDoc,

  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import {
  Activity,
  AlertTriangle,
  ArrowUpDown,
  Bell,
  Calendar,
  ExternalLink,
  FileText,
  RotateCcw,
  Scale,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { db, handleFirestoreError, OperationType } from '@/lib/firebase';
import { useAcademy } from '@/components/AcademyProvider';
import { OFFICIAL_AUTHORITATIVE_SOURCES, SAMPLE_JUDGMENTS } from '@/lib/legal-reference-data';
import type { JudgmentDocumentClass, JudgmentRecord } from '@/lib/legal-data-types';
import { J01_ARCHIVE_JUDGMENTS, isDraftVerificationPending } from '@/lib/judgments-archive';
import {
  BNS_CUTOFF_ISO_DATE,
  DEFAULT_JUDGMENT_FILTER,
  PRE_BNS_END_ISO_DATE,
  countAdvancedFilters,
  filterAndSortJudgments,
  getActiveFilterDescriptors,
  isStrictIsoDate,
  resolveDatePresetRange,
  serializeJudgmentFilterToSearchParams,
  type ActiveFilterDescriptor,
  type JudgmentDatePresetId,
  type JudgmentDocumentClassFilter,
  type JudgmentSearchFilter,
  type JudgmentSortOption,
  type JudgmentVerificationFilter,
} from '@/lib/judgments-search';
import {
  DOCUMENT_CLASS_LABELS,
  OFFICIAL_COURT_ADAPTERS,
  READER_ALERT_TOPIC_OPTIONS,
  filterConfiguredCourtTabs,
  type CourtDeskTabKey,
  type ReaderAlertSubscription,
} from '@/lib/phase08/daily-judgments-adapters';
import { PrecedentInspectorPanel } from '@/components/PrecedentInspectorPanel';
import { PublicCourtStatusDesk } from '@/components/PublicCourtStatusDesk';

const BASE_COURT_FILTERS = [
  'All Courts',
  'Supreme Court of India',
  'Punjab and Haryana High Court, Chandigarh',
  'Sessions Court Sangrur',
];

const DATE_PRESETS: Array<{ id: JudgmentDatePresetId; label: string }> = [
  { id: 'all', label: 'All Dates' },
  { id: 'pre-bns-cutoff', label: 'Pre-01 Jul 2024 (IPC/CrPC/IEA)' },
  { id: 'post-bns-cutoff', label: 'Post-01 Jul 2024 (BNS/BNSS/BSA)' },
  { id: 'last-30-days', label: 'Last 30 Days' },
  { id: 'last-90-days', label: 'Last 90 Days' },
  { id: 'current-year', label: 'This Year' },
];

const SORT_LABELS: Record<JudgmentSortOption, string> = {
  'date-desc': 'Newest Decision First',
  'publication-desc': 'Latest Published / Updated First',
  'date-asc': 'Oldest Decision First',
  relevance: 'Best Match / Relevance',
  'title-asc': 'Case Title (A–Z)',
};

const CONFIGURED_COURT_TABS = filterConfiguredCourtTabs(OFFICIAL_COURT_ADAPTERS);

interface JudgmentsPortalClientProps {
  initialFilter?: Partial<JudgmentSearchFilter>;
}

function resolveInitialDatePreset(
  filter: JudgmentSearchFilter
): JudgmentDatePresetId | 'custom' {
  if (filter.dateFrom === BNS_CUTOFF_ISO_DATE && !filter.dateTo) {
    return 'post-bns-cutoff';
  }
  if (!filter.dateFrom && filter.dateTo === PRE_BNS_END_ISO_DATE) {
    return 'pre-bns-cutoff';
  }
  if (filter.dateFrom || filter.dateTo) {
    return 'custom';
  }
  return 'all';
}

async function fetchPublishedJudgmentsArchive(): Promise<JudgmentRecord[]> {
  const q = query(
    collection(db, 'judgments'),
    where('status', '==', 'published'),
    limit(100)
  );
  const snap = await readPages(q,100);
  const liveItems: JudgmentRecord[] = [];
  snap.forEach((docSnap) => {
    const d = docSnap.data();
    liveItems.push({
      id: docSnap.id,
      slug: String(d.slug || docSnap.id),
      caseTitle: String(d.caseTitle || ''),
      citation: String(d.citation || ''),
      courtName: String(d.courtName || ''),
      bench: String(d.bench || ''),
      decisionDate: String(d.decisionDate || ''),
      statutes: Array.isArray(d.statutes) ? d.statutes.map(String) : [],
      headnote: String(d.headnote || ''),
      headnotePa: String(d.headnotePa || ''),
      headnoteHi: String(d.headnoteHi || ''),
      fullSummary: String(d.fullSummary || ''),
      pdfUrl: d.pdfUrl ? String(d.pdfUrl) : undefined,
      officialSourceUrl: String(d.officialSourceUrl || 'https://www.sci.gov.in/'),
      documentClass: d.documentClass
        ? (String(d.documentClass) as JudgmentDocumentClass)
        : undefined,
      caseNumbers: Array.isArray(d.caseNumbers) ? d.caseNumbers.map(String) : undefined,
      orderSeries: d.orderSeries ? String(d.orderSeries) : undefined,
      sourcePostingDate: d.sourcePostingDate ? String(d.sourcePostingDate) : undefined,
      academyPublicationDate: d.academyPublicationDate
        ? String(d.academyPublicationDate)
        : undefined,
      gazettePublicationDate: d.gazettePublicationDate
        ? String(d.gazettePublicationDate)
        : undefined,
      commencementDate: d.commencementDate ? String(d.commencementDate) : undefined,
      effectiveDate: d.effectiveDate ? String(d.effectiveDate) : undefined,
      contentHash: d.contentHash ? String(d.contentHash) : undefined,
      revisionNumber: typeof d.revisionNumber === 'number' ? d.revisionNumber : undefined,
      affectedLessonSlugs: Array.isArray(d.affectedLessonSlugs)
        ? d.affectedLessonSlugs.map(String)
        : undefined,
      withdrawalReason: d.withdrawalReason ? String(d.withdrawalReason) : undefined,
      status: 'published',
      isSample: Boolean(d.isSample),
    });
  });

  const liveSlugs = new Set(liveItems.map((i) => i.slug));
  return [
    ...liveItems.sort((a, b) => b.decisionDate.localeCompare(a.decisionDate)),
    ...J01_ARCHIVE_JUDGMENTS.filter((s) => !liveSlugs.has(s.slug)),
  ];
}

async function fetchReaderSubscription(
  uid: string
): Promise<{ exists: boolean; subscription: ReaderAlertSubscription } | null> {
  const snap = await getDoc(doc(db, 'readerAlertSubscriptions', uid));
  if (!snap.exists()) return null;
  const d = snap.data();
  const rawTabs = Array.isArray(d.courtTabs) ? d.courtTabs.map(String) : [];
  const validTabs = rawTabs.filter(
    (t): t is Exclude<CourtDeskTabKey, 'all'> =>
      t === 'sci' || t === 'phhc' || t === 'sangrur' || t === 'statutes'
  );
  return {
    exists: true,
    subscription: {
      ownerId: uid,
      optedIn: Boolean(d.optedIn),
      courtTabs: validTabs,
      topics: Array.isArray(d.topics) ? d.topics.map(String).slice(0, 10) : [],
      includeStatutes: Boolean(d.includeStatutes),
      frequency:
        d.frequency === 'immediate_owner_verified'
          ? 'immediate_owner_verified'
          : 'daily_digest',
    },
  };
}

export function JudgmentsPortalClient(props: JudgmentsPortalClientProps = {}) {
  const {user}=useAcademy();
  return <ReaderPortal key={user?.uid ?? 'guest'} {...props}/>;
}
function ReaderPortal({ initialFilter }: JudgmentsPortalClientProps = {}) {
  const { language, isOwner, user, signIn } = useAcademy();
  const [judgments, setJudgments] = useState<JudgmentRecord[]>(J01_ARCHIVE_JUDGMENTS);
  const [loading, setLoading] = useState(true);
  const [archiveIncomplete,setArchiveIncomplete]=useState(false);
  const [filter, setFilter] = useState<JudgmentSearchFilter>(() => ({
    ...DEFAULT_JUDGMENT_FILTER,
    ...initialFilter,
  }));
  const [showAdvanced, setShowAdvanced] = useState<boolean>(
    () => countAdvancedFilters({ ...DEFAULT_JUDGMENT_FILTER, ...initialFilter }) > 0
  );
  const [showConnectorDesk, setShowConnectorDesk] = useState(false);
  const [activeDatePreset, setActiveDatePreset] = useState<JudgmentDatePresetId | 'custom'>(() =>
    resolveInitialDatePreset({ ...DEFAULT_JUDGMENT_FILTER, ...initialFilter })
  );

  // Opt-In Reader Alerts State (P08.26)
  const [hasExistingSubscription, setHasExistingSubscription] = useState(false);
  const [alertOptedIn, setAlertOptedIn] = useState(false);
  const [alertTabs, setAlertTabs] = useState<Array<Exclude<CourtDeskTabKey, 'all'>>>([
    'sci',
    'phhc',
  ]);
  const [alertTopics, setAlertTopics] = useState<string[]>(['bail-anticipatory']);
  const [alertIncludeStatutes, setAlertIncludeStatutes] = useState(true);
  const [alertFrequency, setAlertFrequency] = useState<
    'daily_digest' | 'immediate_owner_verified'
  >('daily_digest');
  const [alertSaving, setAlertSaving] = useState(false);
  const [alertFeedback, setAlertFeedback] = useState<string | null>(null);

  // Keep URL query string cleanly synchronized for shareable/bookmarkable searches
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = serializeJudgmentFilterToSearchParams(filter);
    const nextSearch = params.toString();
    const currentSearch = window.location.search.replace(/^\?/, '');
    if (nextSearch === currentSearch) return;
    const nextUrl = `${window.location.pathname}${nextSearch ? `?${nextSearch}` : ''}${window.location.hash}`;
    window.history.replaceState(null, '', nextUrl);
  }, [filter]);

  // Single bounded Firestore read for published judgments on mount
  useEffect(() => {
    let cancelled = false;
    void fetchPublishedJudgmentsArchive()
      .then((combined) => {
        if (!cancelled) {
          setJudgments(combined);
        }
      })
      .catch((error) => {
        if(!cancelled) setArchiveIncomplete(true);
        try {
          handleFirestoreError(error, OperationType.LIST, 'judgments');
        } catch {
          // Non-fatal fallback for unauthenticated preview if rules check fails
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const [preferencesReady,setPreferencesReady]=useState(false);
  // Load signed-in reader's opt-in alert preferences if present
  useEffect(() => {
    if (!user) return;
    let cancelled = false;
    void fetchReaderSubscription(user.uid)
      .then((loaded) => {
        if (cancelled) return;
        setPreferencesReady(true);
        if(!loaded) return;
        setHasExistingSubscription(true);
        setAlertOptedIn(loaded.subscription.optedIn);
        setAlertTabs(loaded.subscription.courtTabs);
        setAlertTopics(loaded.subscription.topics);
        setAlertIncludeStatutes(loaded.subscription.includeStatutes);
        setAlertFrequency(loaded.subscription.frequency);
      })
      .catch(() => {
        if(!cancelled) setAlertFeedback('Preferences unavailable. Reload before saving.');
      });

    return () => {
      cancelled = true;
    };
  }, [user]);

  const courtOptions = useMemo(() => {
    const set = new Set<string>(BASE_COURT_FILTERS);
    for (const j of judgments) {
      if (j.courtName.trim()) {
        set.add(j.courtName.trim());
      }
    }
    return Array.from(set);
  }, [judgments]);

  const allStatutes = useMemo(
    () =>
      Array.from(new Set(judgments.flatMap((j) => j.statutes))).sort((a, b) =>
        a.localeCompare(b)
      ),
    [judgments]
  );

  const evaluation = useMemo(
    () => filterAndSortJudgments(judgments, filter),
    [judgments, filter]
  );

  const activeFilters = useMemo(() => getActiveFilterDescriptors(filter), [filter]);
  const advancedFilterCount = useMemo(() => countAdvancedFilters(filter), [filter]);

  const updateFilter = <K extends keyof JudgmentSearchFilter>(
    key: K,
    value: JudgmentSearchFilter[K]
  ) => {
    setFilter((prev) => ({ ...prev, [key]: value }));
  };

  const applyDatePreset = (preset: JudgmentDatePresetId) => {
    const range = resolveDatePresetRange(preset);
    setActiveDatePreset(preset);
    setFilter((prev) => ({
      ...prev,
      dateFrom: range.dateFrom,
      dateTo: range.dateTo,
    }));
  };

  const handleDateInputChange = (field: 'dateFrom' | 'dateTo', value: string) => {
    setActiveDatePreset(
      value || (field === 'dateFrom' ? filter.dateTo : filter.dateFrom) ? 'custom' : 'all'
    );
    updateFilter(field, value);
  };

  const swapInvertedDates = () => {
    setFilter((prev) => ({
      ...prev,
      dateFrom: prev.dateTo,
      dateTo: prev.dateFrom,
    }));
    setActiveDatePreset('custom');
  };

  const clearSingleFilter = (descriptorKey: ActiveFilterDescriptor['key']) => {
    if (descriptorKey === 'dateRange') {
      setActiveDatePreset('all');
      setFilter((prev) => ({ ...prev, dateFrom: '', dateTo: '' }));
      return;
    }
    setFilter((prev) => ({
      ...prev,
      [descriptorKey]: DEFAULT_JUDGMENT_FILTER[descriptorKey],
    }));
  };

  const resetAllFilters = () => {
    setFilter(DEFAULT_JUDGMENT_FILTER);
    setActiveDatePreset('all');
  };

  const toggleAlertTab = (tab: Exclude<CourtDeskTabKey, 'all'>) => {
    setAlertTabs((prev) =>
      prev.includes(tab) ? prev.filter((t) => t !== tab) : [...prev, tab].slice(0, 4)
    );
  };

  const toggleAlertTopic = (topicId: string) => {
    setAlertTopics((prev) =>
      prev.includes(topicId)
        ? prev.filter((t) => t !== topicId)
        : [...prev, topicId].slice(0, 10)
    );
  };

  const handleSaveReaderAlerts = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      await signIn();
      return;
    }

    if(!preferencesReady) return;
    setAlertSaving(true);
    setAlertFeedback(null);
    const ref = doc(db, 'readerAlertSubscriptions', user.uid);
    try {
      if (hasExistingSubscription) {
        await updateDoc(ref, {
          optedIn: alertOptedIn,
          courtTabs: alertTabs,
          topics: alertTopics,
          includeStatutes: alertIncludeStatutes,
          frequency: alertFrequency,
          updatedAt: serverTimestamp(),
        });
      } else {
        await setDoc(ref, {
          ownerId: user.uid,
          optedIn: alertOptedIn,
          courtTabs: alertTabs,
          topics: alertTopics,
          includeStatutes: alertIncludeStatutes,
          frequency: alertFrequency,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        setHasExistingSubscription(true);
      }
      setAlertFeedback(
        alertOptedIn
          ? 'Opt-in alert preferences saved. Delivery is pending activation.'
          : 'Alert subscription paused (opted out).'
      );
    } catch (error) {
      setAlertFeedback('Could not save reader alert preferences. Verify your signed-in account.');
      try {
        handleFirestoreError(
          error,
          hasExistingSubscription ? OperationType.UPDATE : OperationType.CREATE,
          `readerAlertSubscriptions/${user.uid}`
        );
      } catch {
        // Logged
      }
    } finally {
      setAlertSaving(false);
    }
  };

  const canSwapDates =
    Boolean(evaluation.dateRangeError) &&
    isStrictIsoDate(filter.dateFrom) &&
    isStrictIsoDate(filter.dateTo) &&
    filter.dateFrom > filter.dateTo;

  return (
    <div className="mx-auto max-w-[1240px] px-4 sm:px-6 py-10">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--ink-muted)] border-b border-[var(--border-hairline)] pb-3">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2">
          <Link href="/" className="hover:text-[var(--link-color)]">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link href="/daily-judgments" className="hover:text-[var(--link-color)]">
            Daily Judgments Entry Portal
          </Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page" className="font-medium text-[var(--ink-primary)]">
            Judgments Archive
          </span>
        </nav>
        <Link
          href="/daily-judgments"
          className="font-semibold text-[var(--link-color)] hover:underline"
        >
          Up to Official Court Portals ↑
        </Link>
      </div>

      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[var(--border-hairline)]">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-wider uppercase text-[var(--link-color)] mb-2">
            Daily Judgments Portal · Verified Criminal Precedents &amp; Court Desks
          </p>
          <h1 className="type-chapter-heading text-3xl sm:text-4xl lg:text-5xl">
            Indian Criminal Law Judgments &amp; Multilingual Headnotes
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[var(--ink-secondary)]">
            Filter verified rulings by configured court desk, document class, case number, statutory
            section (BNS, BNSS, BSA, NDPS, NI Act), case title, neutral citation, bench,
            multilingual headnote, and decision date range. Preview records remain explicitly marked
            until replaced by the Sole Owner.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 self-start">
          <button
            type="button"
            aria-expanded={showConnectorDesk}
            onClick={() => setShowConnectorDesk((prev) => !prev)}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--accent-burgundy)] whitespace-nowrap"
          >
            <Activity className="w-4 h-4 text-[var(--accent-burgundy)]" aria-hidden="true" />
            <span>
              {showConnectorDesk
                ? 'Hide Official Connector Status'
                : 'Connector Health & Direct Search'}
            </span>
          </button>

          {isOwner && (
            <Link
              href="/admin"
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium bg-[var(--accent-burgundy)] text-white hover:bg-[var(--accent-burgundy-hover)] whitespace-nowrap shrink-0"
            >
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <span>Publish Judgment in Owner Studio</span>
            </Link>
          )}
        </div>
      </div>

      {/* Phase 08 Configured Court Desk Tabs */}
      <nav
        aria-label="Configured Official Court Desk Tabs"
        className="mt-6 flex flex-wrap items-center gap-2"
      >
        {CONFIGURED_COURT_TABS.map((tab) => {
          const isActive = filter.courtTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => updateFilter('courtTab', tab.id)}
              className={`px-3.5 py-2 text-xs font-semibold border transition-colors min-h-[40px] ${
                isActive
                  ? 'border-[var(--accent-navy)] bg-[var(--accent-navy)] text-white'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--accent-burgundy)]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </nav>

      {/* Collapsible Official Connector Status Desk */}
      {showConnectorDesk && (
        <section
          aria-label="Official Court Connector Health and Direct Search Desk"
          className="mt-6 p-5 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] space-y-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-lg font-semibold text-[var(--ink-primary)]">
                Official Court Connectors &amp; Direct Primary Portals
              </h2>
              <p className="text-xs text-[var(--ink-muted)]">
                All connectors default safely to manual link verification until enabled by the Sole
                Owner.
              </p>
            </div>
            <Link
              href="/daily-judgments"
              className="text-xs font-semibold text-[var(--link-color)] hover:underline"
            >
              Full Daily Portal →
            </Link>
          </div>
          <PublicCourtStatusDesk activeTab={filter.courtTab} compact />
        </section>
      )}

      {/* Primary + Advanced Multi-Field Search & Date Range Panel */}
      <section
        aria-label="Daily Judgments Archive Search and Filters"
        className="my-6 border border-[var(--border-hairline)] bg-[var(--bg-surface)]"
      >
        <div className="p-5 space-y-4">
          {/* Primary Search & Facet Row */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            <div className="relative md:col-span-5">
              <Search
                className="w-4 h-4 text-[var(--ink-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="text"
                aria-label="Keyword search across all judgment fields"
                value={filter.query}
                onChange={(e) => updateFilter('query', e.target.value)}
                placeholder='Search title, citation, case number, bench, or EN/PA/HI headnote (use "exact phrase")...'
                className="w-full pl-10 pr-9 py-2.5 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] focus:outline-none focus:border-[var(--accent-burgundy)] min-h-[42px]"
              />
              {filter.query && (
                <button
                  type="button"
                  aria-label="Clear keyword search"
                  onClick={() => updateFilter('query', '')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="md:col-span-3">
              <select
                aria-label="Filter by court"
                value={filter.courtFilter}
                onChange={(e) => updateFilter('courtFilter', e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] min-h-[42px]"
              >
                {courtOptions.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2">
              <select
                aria-label="Filter by statutory section"
                value={filter.statuteFilter}
                onChange={(e) => updateFilter('statuteFilter', e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] min-h-[42px]"
              >
                <option value="All">All Statutory Sections</option>
                {allStatutes.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2">
              <select
                aria-label="Filter by verification status"
                value={filter.verificationFilter}
                onChange={(e) =>
                  updateFilter(
                    'verificationFilter',
                    e.target.value as JudgmentVerificationFilter
                  )
                }
                className="w-full px-3.5 py-2.5 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] min-h-[42px]"
              >
                <option value="all">All Records</option>
                <option value="verified">Owner Verified Only</option>
                <option value="sample">Sample Previews Only</option>
              </select>
            </div>
          </div>

          {/* Secondary Toolbar: Advanced Search Toggle, Sort Selector & Reset */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1 border-t border-[var(--border-hairline)]">
            <div className="flex flex-wrap items-center gap-2 pt-2">
              <button
                type="button"
                aria-expanded={showAdvanced}
                aria-controls="judgments-advanced-filters"
                onClick={() => setShowAdvanced((prev) => !prev)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold border transition-colors min-h-[40px] ${
                  showAdvanced || advancedFilterCount > 0
                    ? 'border-[var(--accent-burgundy)] bg-[var(--accent-burgundy)] text-white'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] hover:border-[var(--accent-burgundy)]'
                }`}
              >
                <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  {showAdvanced
                    ? 'Hide Multi-Field & Date Filters'
                    : 'Multi-Field Search & Date Range'}
                  {advancedFilterCount > 0 ? ` (${advancedFilterCount})` : ''}
                </span>
              </button>

              {activeFilters.length > 0 && (
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:border-[var(--accent-navy)] transition-colors min-h-[40px]"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Reset All ({activeFilters.length})</span>
                </button>
              )}
            </div>

            <div className="flex items-center gap-2 pt-2">
              <ArrowUpDown
                className="w-3.5 h-3.5 text-[var(--ink-muted)] shrink-0"
                aria-hidden="true"
              />
              <label
                htmlFor="judgments-sort"
                className="text-xs text-[var(--ink-muted)] whitespace-nowrap"
              >
                Sort by
              </label>
              <select
                id="judgments-sort"
                aria-label="Sort judgments"
                value={filter.sortBy}
                onChange={(e) => updateFilter('sortBy', e.target.value as JudgmentSortOption)}
                className="px-3 py-2 text-xs border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] min-h-[40px]"
              >
                {Object.entries(SORT_LABELS).map(([key, label]) => (
                  <option key={key} value={key}>
                    {label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Collapsible Advanced Multi-Field Search & Decision Date Range Drawer */}
        {showAdvanced && (
          <div
            id="judgments-advanced-filters"
            className="border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-5 space-y-6"
          >
            {/* Part 1: Multi-Field Legal Criteria */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-burgundy)]">
                  Multi-Field Legal Search
                </h2>
                <p className="text-xs text-[var(--ink-muted)]">
                  All populated fields combine with AND logic; wrap phrases in quotes for exact
                  matches.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <div>
                  <label
                    htmlFor="filter-case-title"
                    className="block text-xs font-medium text-[var(--ink-secondary)] mb-1.5"
                  >
                    Case Title / Parties
                  </label>
                  <input
                    id="filter-case-title"
                    type="text"
                    value={filter.titleQuery}
                    onChange={(e) => updateFilter('titleQuery', e.target.value)}
                    placeholder="e.g., State of Punjab, Grounds of Arrest..."
                    className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] focus:outline-none focus:border-[var(--accent-burgundy)] min-h-[40px]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="filter-citation"
                    className="block text-xs font-medium text-[var(--ink-secondary)] mb-1.5"
                  >
                    Neutral / Reporter Citation
                  </label>
                  <input
                    id="filter-citation"
                    type="text"
                    value={filter.citationQuery}
                    onChange={(e) => updateFilter('citationQuery', e.target.value)}
                    placeholder="e.g., 2024 INSC, 2025:PHHC, SCC..."
                    className="w-full px-3 py-2 text-sm font-mono-legal border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] focus:outline-none focus:border-[var(--accent-burgundy)] min-h-[40px]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="filter-case-number"
                    className="block text-xs font-medium text-[var(--ink-secondary)] mb-1.5"
                  >
                    Case Number / Appeal No.
                  </label>
                  <input
                    id="filter-case-number"
                    type="text"
                    value={filter.caseNumberQuery}
                    onChange={(e) => updateFilter('caseNumberQuery', e.target.value)}
                    placeholder="e.g., CRM-M, CRA-S, Crl. Appeal..."
                    className="w-full px-3 py-2 text-sm font-mono-legal border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] focus:outline-none focus:border-[var(--accent-burgundy)] min-h-[40px]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="filter-bench"
                    className="block text-xs font-medium text-[var(--ink-secondary)] mb-1.5"
                  >
                    Bench / Coram
                  </label>
                  <input
                    id="filter-bench"
                    type="text"
                    value={filter.benchQuery}
                    onChange={(e) => updateFilter('benchQuery', e.target.value)}
                    placeholder="e.g., Hon'ble Justice, Division Bench..."
                    className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] focus:outline-none focus:border-[var(--accent-burgundy)] min-h-[40px]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="filter-statute-query"
                    className="block text-xs font-medium text-[var(--ink-secondary)] mb-1.5"
                  >
                    Statute / Section Free-Text
                  </label>
                  <input
                    id="filter-statute-query"
                    type="text"
                    value={filter.statuteQuery}
                    onChange={(e) => updateFilter('statuteQuery', e.target.value)}
                    placeholder="e.g., 52A NDPS, 531 BNSS, Article 22(1)..."
                    className="w-full px-3 py-2 text-sm font-mono-legal border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] focus:outline-none focus:border-[var(--accent-burgundy)] min-h-[40px]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="filter-doc-class"
                    className="block text-xs font-medium text-[var(--ink-secondary)] mb-1.5"
                  >
                    Document Class
                  </label>
                  <select
                    id="filter-doc-class"
                    value={filter.docClassFilter}
                    onChange={(e) =>
                      updateFilter(
                        'docClassFilter',
                        e.target.value as JudgmentDocumentClassFilter
                      )
                    }
                    className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] min-h-[40px]"
                  >
                    <option value="all">All Document Classes</option>
                    {Object.entries(DOCUMENT_CLASS_LABELS).map(([key, label]) => (
                      <option key={key} value={key}>
                        {label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2 lg:col-span-3">
                  <label
                    htmlFor="filter-headnote"
                    className="block text-xs font-medium text-[var(--ink-secondary)] mb-1.5"
                  >
                    Headnote / Ratio &amp; Full Summary (English, ਪੰਜਾਬੀ Gurmukhi, हिन्दी)
                  </label>
                  <input
                    id="filter-headnote"
                    type="text"
                    value={filter.headnoteQuery}
                    onChange={(e) => updateFilter('headnoteQuery', e.target.value)}
                    placeholder="e.g., representative sampling, ਧਾਰਾ 531, लंबित, chain of custody..."
                    className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] focus:outline-none focus:border-[var(--accent-burgundy)] min-h-[40px]"
                  />
                </div>
              </div>
            </div>

            {/* Part 2: Decision Date Range & Statutory Era Presets */}
            <div className="pt-5 border-t border-[var(--border-hairline)] space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[var(--accent-burgundy)]" aria-hidden="true" />
                  <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-burgundy)]">
                    Decision Date Range &amp; Statutory Era
                  </h2>
                </div>
                <span className="text-xs text-[var(--ink-muted)]">
                  01 July 2024 marks the BNS / BNSS / BSA commencement boundary
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 items-end">
                <div className="lg:col-span-3">
                  <label
                    htmlFor="filter-date-from"
                    className="block text-xs font-medium text-[var(--ink-secondary)] mb-1.5"
                  >
                    Decision Date From
                  </label>
                  <input
                    id="filter-date-from"
                    type="date"
                    value={filter.dateFrom}
                    onChange={(e) => handleDateInputChange('dateFrom', e.target.value)}
                    className="w-full px-3 py-2 text-sm font-mono-legal border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] focus:outline-none focus:border-[var(--accent-burgundy)] min-h-[40px]"
                  />
                </div>

                <div className="lg:col-span-3">
                  <label
                    htmlFor="filter-date-to"
                    className="block text-xs font-medium text-[var(--ink-secondary)] mb-1.5"
                  >
                    Decision Date To
                  </label>
                  <input
                    id="filter-date-to"
                    type="date"
                    value={filter.dateTo}
                    onChange={(e) => handleDateInputChange('dateTo', e.target.value)}
                    className="w-full px-3 py-2 text-sm font-mono-legal border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] focus:outline-none focus:border-[var(--accent-burgundy)] min-h-[40px]"
                  />
                </div>

                <div className="sm:col-span-2 lg:col-span-6 flex items-center justify-start lg:justify-end">
                  <label className="inline-flex items-center gap-2.5 text-xs font-medium text-[var(--ink-primary)] cursor-pointer py-2 min-h-[40px]">
                    <input
                      type="checkbox"
                      checked={filter.hasPdfOnly}
                      onChange={(e) => updateFilter('hasPdfOnly', e.target.checked)}
                      className="w-4 h-4 accent-[var(--accent-burgundy)]"
                    />
                    <span>Show only judgments with an attached official PDF link</span>
                  </label>
                </div>
              </div>

              {/* Quick Date & Era Presets */}
              <div
                role="group"
                aria-label="Quick decision date range presets"
                className="flex flex-wrap items-center gap-2"
              >
                {DATE_PRESETS.map((preset) => {
                  const isActive = activeDatePreset === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => applyDatePreset(preset.id)}
                      className={`px-3 py-1.5 text-xs font-medium border transition-colors min-h-[36px] ${
                        isActive
                          ? 'border-[var(--accent-navy)] bg-[var(--accent-navy)] text-white'
                          : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:border-[var(--accent-navy)]'
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>

              {/* Inline Date Range Validation Alert */}
              {evaluation.dateRangeError && (
                <div
                  role="alert"
                  className="p-3.5 border border-[var(--accent-burgundy)] bg-[var(--bg-surface)] flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--accent-burgundy)]"
                >
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{evaluation.dateRangeError}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {canSwapDates && (
                      <button
                        type="button"
                        onClick={swapInvertedDates}
                        className="px-3 py-1.5 text-xs font-semibold bg-[var(--accent-burgundy)] text-white hover:bg-[var(--accent-burgundy-hover)]"
                      >
                        Swap Start &amp; End Dates
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => clearSingleFilter('dateRange')}
                      className="px-3 py-1.5 text-xs font-medium border border-[var(--accent-burgundy)] text-[var(--accent-burgundy)] hover:bg-[var(--bg-canvas)]"
                    >
                      Clear Dates
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </section>

      {/* Phase 05 Precedent & Neutral Citation Inspector */}
      <PrecedentInspectorPanel />

      {/* Main List + Official Links & Opt-In Alerts Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-5">
          {/* Results Summary & Removable Active Filter Controls */}
          <div className="flex flex-col gap-3 pb-3 border-b border-[var(--border-hairline)]">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--ink-muted)]">
              <p aria-live="polite">
                Showing{' '}
                <span className="font-semibold text-[var(--ink-primary)]">
                  {evaluation.items.length}
                </span>{' '}
                of{' '}
                <span className="font-semibold text-[var(--ink-primary)]">
                  {evaluation.totalCount}
                </span>{' '}
                records
                <span aria-hidden="true"> · </span>
                <span>{SORT_LABELS[filter.sortBy]}</span>
              </p>
              {activeFilters.length > 0 && (
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="text-xs font-semibold text-[var(--link-color)] hover:underline"
                >
                  Clear all filters
                </button>
              )}
            </div>

            {activeFilters.length > 0 && (
              <div
                aria-label="Active search filters"
                className="flex flex-wrap items-center gap-2"
              >
                {activeFilters.map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => clearSingleFilter(item.key)}
                    aria-label={`Remove ${item.label} filter: ${item.value}`}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--accent-burgundy)] hover:text-[var(--accent-burgundy)] transition-colors"
                  >
                    <span className="text-[var(--ink-muted)]">{item.label}:</span>
                    <span className="font-medium max-w-[200px] truncate">{item.value}</span>
                    <X className="w-3 h-3 shrink-0" aria-hidden="true" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {archiveIncomplete && <p role="alert" className="p-3 border border-[var(--accent-burgundy)] text-sm">Complete live archive unavailable. Sample previews only; do not interpret this as an empty court archive.</p>}
          {loading ? (
            <div className="space-y-4">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="h-44 border border-[var(--border-hairline)] bg-[var(--bg-surface)] animate-pulse"
                />
              ))}
            </div>
          ) : evaluation.dateRangeError ? (
            <div className="p-8 border border-[var(--accent-burgundy)] bg-[var(--bg-surface)] text-center space-y-3">
              <p className="font-display text-xl text-[var(--ink-primary)]">
                Invalid Decision Date Range
              </p>
              <p className="text-sm text-[var(--ink-secondary)] max-w-md mx-auto">
                {evaluation.dateRangeError}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                {canSwapDates && (
                  <button
                    type="button"
                    onClick={swapInvertedDates}
                    className="px-4 py-2 text-xs font-semibold bg-[var(--accent-burgundy)] text-white hover:bg-[var(--accent-burgundy-hover)]"
                  >
                    Swap Start &amp; End Dates
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => clearSingleFilter('dateRange')}
                  className="px-4 py-2 text-xs font-medium bg-[var(--accent-navy)] text-white"
                >
                  Clear Date Range
                </button>
              </div>
            </div>
          ) : evaluation.items.length === 0 ? (
            <div className="p-10 border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-center space-y-2">
              <p className="font-display text-xl text-[var(--ink-primary)]">
                No Judgments Match Your Filter
              </p>
              <p className="text-sm text-[var(--ink-muted)] mt-2 max-w-lg mx-auto">
                An empty Academy list means no reviewed entries match your active criteria yet —
                never that the selected court issued zero orders. Adjust your search fields or check
                official court portals directly.
              </p>
              <button
                type="button"
                onClick={resetAllFilters}
                className="mt-4 px-4 py-2 text-xs font-medium bg-[var(--accent-navy)] text-white"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            evaluation.items.map(({ judgment: j, matchedFields }) => (
              <article
                key={j.id}
                className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6"
              >
                <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--ink-muted)]">
                  {j.documentClass && (
                    <span className="px-2 py-0.5 text-[11px] font-mono-legal border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
                      {DOCUMENT_CLASS_LABELS[j.documentClass]}
                    </span>
                  )}
                  <span>
                    {j.courtName} · Decided {j.decisionDate} · {j.citation}
                    {j.isSample ? ' · Sample Preview Record' : isDraftVerificationPending(j) ? ' · Draft — Legal Verification Pending' : ' · Owner Verified'}
                    {j.pdfUrl ? ' · PDF Attached' : ''}
                  </span>
                </div>
                <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)] mt-1.5 leading-snug">
                  <Link
                    href={`/judgments/${j.slug}`}
                    className="hover:text-[var(--accent-burgundy)] transition-colors"
                  >
                    {j.caseTitle}
                  </Link>
                </h2>
                <p className="text-xs text-[var(--ink-muted)] mt-1">
                  Bench / Authority: {j.bench}
                  {j.caseNumbers && j.caseNumbers.length > 0
                    ? ` · Case Nos: ${j.caseNumbers.join(', ')}`
                    : ''}
                  {j.academyPublicationDate
                    ? ` · Academy Published: ${j.academyPublicationDate}`
                    : ''}
                </p>
                <p className="text-sm text-[var(--ink-secondary)] mt-3 leading-relaxed">
                  {language === 'pa' && j.headnotePa
                    ? j.headnotePa
                    : language === 'hi' && j.headnoteHi
                      ? j.headnoteHi
                      : j.headnote}
                </p>
                {language === 'bilingual' && j.headnotePa && (
                  <p className="text-sm text-[var(--ink-secondary)] mt-2 pt-2 border-t border-dashed border-[var(--border-hairline)] leading-relaxed font-gurmukhi">
                    {j.headnotePa}
                  </p>
                )}

                {matchedFields.length > 0 && (
                  <p className="mt-3 text-xs text-[var(--link-color)]">
                    Matched in: {matchedFields.join(' · ')}
                  </p>
                )}

                <div className="mt-4 pt-4 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-3">
                  <p className="text-xs font-mono-legal text-[var(--ink-muted)]">
                    {j.statutes.join(' · ')}
                  </p>
                  <div className="flex items-center gap-4">
                    {j.pdfUrl && (
                      <a
                        href={j.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-[var(--ink-secondary)] hover:text-[var(--accent-burgundy)] whitespace-nowrap"
                      >
                        <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>PDF</span>
                      </a>
                    )}
                    <Link
                      href={`/judgments/${j.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-burgundy)] hover:underline whitespace-nowrap"
                    >
                      <Scale className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Open Full Digest &amp; Sources →</span>
                    </Link>
                  </div>
                </div>
              </article>
            ))
          )}
        </div>

        {/* Right Sidebar: Official Links (M12) + Opt-In Reader Alerts (P08.26) */}
        <aside className="lg:col-span-4 space-y-6">
          <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 space-y-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-burgundy)] mb-1">
                Official Court Portals (M12)
              </p>
              <h3 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
                Direct Primary Verification
              </h3>
              <p className="text-xs text-[var(--ink-muted)] mt-1">
                Always cross-check daily orders, neutral citations, and cause lists on official
                Indian court repositories.
              </p>
            </div>

            <ul className="divide-y divide-[var(--border-hairline)]">
              {OFFICIAL_AUTHORITATIVE_SOURCES.map((src) => (
                <li key={src.url} className="py-3">
                  <a
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--ink-primary)] hover:text-[var(--accent-burgundy)]"
                  >
                    <span>{src.name}</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </a>
                  <p className="text-xs text-[var(--ink-muted)] mt-0.5">{src.scope}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* Opt-In Reader Alerts (P08.26) */}
          <form
            onSubmit={(e) => void handleSaveReaderAlerts(e)}
            aria-label="Opt-In Reader Alerts Configuration"
            className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 space-y-4"
          >
            <div className="flex items-start gap-2.5">
              <Bell
                className="w-4 h-4 text-[var(--accent-burgundy)] shrink-0 mt-1"
                aria-hidden="true"
              />
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-burgundy)]">
                  Phase 08 · Explicit Consent
                </p>
                <h3 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
                  Opt-In Reader Alerts
                </h3>
                <p className="text-xs text-[var(--ink-muted)] mt-1">
                  Disabled by default. Alerts fire only for Sole-Owner verified releases matching
                  your chosen courts or statutory topics.
                </p>
              </div>
            </div>

            <label className="flex items-center gap-2.5 text-xs font-semibold text-[var(--ink-primary)] cursor-pointer p-2.5 border border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
              <input
                type="checkbox"
                checked={alertOptedIn}
                onChange={(e) => setAlertOptedIn(e.target.checked)}
                className="w-4 h-4 accent-[var(--accent-burgundy)]"
              />
              <span>Opt in to Owner-verified judgment &amp; statute alerts</span>
            </label>

            <div className="space-y-2">
              <p className="text-xs font-medium text-[var(--ink-secondary)]">Court Desks</p>
              <div className="grid grid-cols-2 gap-2">
                {CONFIGURED_COURT_TABS.filter(
                  (t): t is { id: Exclude<CourtDeskTabKey, 'all'>; label: string; shortLabel: string } =>
                    t.id !== 'all'
                ).map((tab) => (
                  <label
                    key={tab.id}
                    className="flex items-center gap-2 text-xs text-[var(--ink-primary)] cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={alertTabs.includes(tab.id)}
                      onChange={() => toggleAlertTab(tab.id)}
                      className="w-3.5 h-3.5 accent-[var(--accent-burgundy)]"
                    />
                    <span>{tab.shortLabel}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-medium text-[var(--ink-secondary)]">Topics</p>
              <div className="space-y-1.5">
                {READER_ALERT_TOPIC_OPTIONS.map((topic) => (
                  <label
                    key={topic.id}
                    className="flex items-center gap-2 text-xs text-[var(--ink-primary)] cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={alertTopics.includes(topic.id)}
                      onChange={() => toggleAlertTopic(topic.id)}
                      className="w-3.5 h-3.5 accent-[var(--accent-burgundy)]"
                    />
                    <span>{topic.label}</span>
                  </label>
                ))}
              </div>
            </div>

            <label className="flex items-center gap-2 text-xs text-[var(--ink-secondary)] cursor-pointer">
              <input
                type="checkbox"
                checked={alertIncludeStatutes}
                onChange={(e) => setAlertIncludeStatutes(e.target.checked)}
                className="w-3.5 h-3.5 accent-[var(--accent-burgundy)]"
              />
              <span>Include commencement &amp; statutory amendment notices</span>
            </label>

            <div>
              <label
                htmlFor="alert-frequency"
                className="block text-xs font-medium text-[var(--ink-secondary)] mb-1"
              >
                Delivery Cadence
              </label>
              <select
                id="alert-frequency"
                value={alertFrequency}
                onChange={(e) =>
                  setAlertFrequency(
                    e.target.value as 'daily_digest' | 'immediate_owner_verified'
                  )
                }
                className="w-full px-3 py-2 text-xs border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
              >
                <option value="daily_digest">Daily Summary Digest</option>
                <option value="immediate_owner_verified">Immediate on Owner Verification</option>
              </select>
            </div>

            {alertFeedback && (
              <p className="text-xs text-[var(--accent-navy)] bg-[var(--bg-canvas)] border border-[var(--border-hairline)] p-2.5">
                {alertFeedback}
              </p>
            )}

            <button
              type="submit"
              disabled={alertSaving || (!!user && !preferencesReady)}
              className="w-full px-4 py-2.5 text-xs font-semibold bg-[var(--accent-navy)] text-white hover:opacity-95 min-h-[40px]"
            >
              {!user
                ? 'Sign In to Save Alert Preferences'
                : alertSaving
                  ? 'Saving Preferences...'
                  : 'Save Opt-In Alert Preferences'}
            </button>
          </form>
        </aside>
      </div>
    </div>
  );
}
