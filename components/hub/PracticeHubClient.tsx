'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Compass,
  FileSearch,
  FileSignature,
  Gavel,
  GitBranch,
  Languages,
  Layers,
  Newspaper,
  Printer,
  Scale,
  Search,
  ShieldAlert,
} from 'lucide-react';
import { useAcademy } from '@/components/AcademyProvider';
import {
  DOMAIN_LABELS,
  PRACTICE_HUB_DISCLAIMER,
  PRACTICE_HUB_DOMAINS,
  PRACTICE_HUB_POLICY,
  compileTopicHubStudyPack,
  formatHubLocalizedText,
  getCriminalPracticeTopicHub,
  listCriminalPracticeTopicHubs,
  searchCrossAcademy,
  type HubLanguageMode,
  type PracticeHubDomain,
  type TopicHubSlug,
  type TopicHubStudyPack,
} from '@/lib/practice-hub-search';

const LANGUAGE_OPTIONS: ReadonlyArray<{ id: HubLanguageMode; label: string }> = [
  { id: 'en', label: 'English' },
  { id: 'pa', label: 'ਪੰਜਾਬੀ' },
  { id: 'hi', label: 'हिन्दी' },
  { id: 'bilingual', label: 'EN + PA' },
];

const QUICK_SEARCH_CHIPS: ReadonlyArray<{ label: string; query: string }> = [
  { label: 'BNSS 482 / Bail', query: '482' },
  { label: 'ਜ਼ਮਾਨਤ (Gurmukhi)', query: 'ਜ਼ਮਾਨਤ' },
  { label: 'BSA 63 / 65B', query: '63' },
  { label: 'BNSS 173 / FIR', query: '173' },
  { label: 'NDPS Recovery', query: 'NDPS' },
  { label: 'ਜਿਰਾਹ / Cross-Exam', query: 'ਜਿਰਾਹ' },
];

function getDomainIcon(domain: PracticeHubDomain) {
  switch (domain) {
    case 'statutory_mapping':
      return BookOpen;
    case 'judgment':
      return Scale;
    case 'precedent':
      return GitBranch;
    case 'punjab_update':
      return Newspaper;
    case 'bilingual_term':
      return Languages;
    case 'drafting_template':
      return FileSignature;
    case 'fir_checklist':
      return FileSearch;
    case 'courtroom_scenario':
      return Gavel;
  }
}

export function PracticeHubClient() {
  const { language: globalLanguage } = useAcademy();
  const [viewLanguage, setViewLanguage] = useState<HubLanguageMode>(globalLanguage);
  const [query, setQuery] = useState<string>('');
  const [activeDomain, setActiveDomain] = useState<PracticeHubDomain | 'all'>('all');
  const [activeHubSlug, setActiveHubSlug] = useState<TopicHubSlug | 'all'>('all');
  const [selectedTopicSlug, setSelectedTopicSlug] = useState<TopicHubSlug>('anticipatory-regular-bail');
  const [studyPack, setStudyPack] = useState<TopicHubStudyPack | null>(null);
  const [packError, setPackError] = useState<string | null>(null);

  const hubs = useMemo(() => listCriminalPracticeTopicHubs(), []);

  const searchResult = useMemo(
    () =>
      searchCrossAcademy({
        query,
        domain: activeDomain,
        hub: activeHubSlug,
        language: viewLanguage,
      }),
    [query, activeDomain, activeHubSlug, viewLanguage]
  );

  const selectedHubDetail = useMemo(
    () => getCriminalPracticeTopicHub(selectedTopicSlug),
    [selectedTopicSlug]
  );

  const handleCompileStudyPack = (slug: TopicHubSlug) => {
    setPackError(null);
    const compiled = compileTopicHubStudyPack({
      hubSlug: slug,
      language: viewLanguage,
      recordType: 'ui_preference',
      containsConfidentialClientData: false,
      isEncrypted: false,
    });
    if (!compiled.ok || !compiled.studyPack) {
      setPackError(compiled.error ?? 'Unable to compile study pack.');
      setStudyPack(null);
      return;
    }
    setStudyPack(compiled.studyPack);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
      {/* Header Banner */}
      <header className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div className="space-y-2 min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[var(--accent-burgundy)] text-white">
                <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                Phase 50 &amp; 51 · Unified Search &amp; Topic Hubs
              </span>
              <span className="px-2.5 py-1 border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--ink-primary)]">
                {searchResult.totalIndexed} Indexed Records · 8 Domains
              </span>
              <span className="px-2.5 py-1 border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--ink-secondary)]">
                FILING-READY: FALSE · PAID AI: OFF
              </span>
            </div>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[var(--ink-primary)] tracking-tight break-words">
              {viewLanguage === 'pa'
                ? 'ਯੂਨੀਫਾਈਡ ਅਕੈਡਮੀ ਖੋਜ ਅਤੇ ਪੰਜਾਬ ਫੌਜਦਾਰੀ ਅਭਿਆਸ ਟਾਪਿਕ ਹੱਬ'
                : viewLanguage === 'hi'
                  ? 'एकीकृत अकादमी खोज एवं पंजाब आपराधिक अभ्यास टॉपिक हब'
                  : 'Unified Cross-Academy Search & Criminal-Practice Topic Hubs'}
            </h1>
            <p className="text-sm text-[var(--ink-secondary)] max-w-3xl leading-relaxed">
              {viewLanguage === 'pa'
                ? 'ਸੰਗਰੂਰ ਸੈਸ਼ਨ, ਸੁਨਾਮ ਅਦਾਲਤ ਅਤੇ ਪੰਜਾਬ ਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ ਅਭਿਆਸ ਲਈ ਸਾਰੀਆਂ ਧਾਰਾਵਾਂ, ਫੈਸਲਿਆਂ, ਨਜ਼ੀਰਾਂ, ਅਪਡੇਟਸ, ਸ਼ਬਦਾਵਲੀ, ਡਰਾਫਟਿੰਗ ਅਤੇ ਕੋਰਟਰੂਮ ਅਭਿਆਸ ਨੂੰ ਇੱਕੋ ਥਾਂ ਖੋਜੋ।'
                : viewLanguage === 'hi'
                  ? 'संगरूर सत्र, सुनाम न्यायालय एवं पंजाब व हरियाणा उच्च न्यायालय अभ्यास हेतु सभी धाराओं, निर्णयों, पूर्वनिर्णयों, अपडेट, शब्दावली, ड्राफ्टिंग और न्यायालय अभ्यास को एक साथ खोजें।'
                  : 'Search across CLPAV4 statutory mappings, synthetic judgments, precedent chains, Punjab legal updates, Punjabi-English courtroom lexicon, drafting templates, FIR dossiers, and courtroom simulator drills — or open a structured Punjab criminal-practice topic hub.'}
            </p>
          </div>

          {/* Language Switcher */}
          <div
            role="group"
            aria-label="Practice Hub language switcher"
            className="inline-flex flex-wrap items-center gap-1 border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-1 shrink-0"
          >
            {LANGUAGE_OPTIONS.map((opt) => {
              const active = viewLanguage === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setViewLanguage(opt.id)}
                  aria-pressed={active}
                  className={
                    'px-3 py-1.5 text-xs font-semibold transition-colors min-h-[36px] ' +
                    (active
                      ? 'bg-[var(--accent-burgundy)] text-white'
                      : 'text-[var(--ink-primary)] hover:bg-[var(--bg-surface)]')
                  }
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Legal Verification & Ethics Guardrail Notice */}
        <div className="flex items-start gap-3 p-3.5 border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-xs text-[var(--ink-secondary)]">
          <ShieldAlert className="w-4 h-4 text-[var(--accent-burgundy)] shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-1 min-w-0">
            <p className="font-semibold text-[var(--ink-primary)]">
              Legal Verification &amp; Storage Policy Locked: good_law Forbidden · filingReady: false · paidAiEnabled: {String(PRACTICE_HUB_POLICY.paidAiEnabled)} · unencryptedClientNotesAllowed: {String(PRACTICE_HUB_POLICY.unencryptedClientNotesAllowed)}
            </p>
            <p className="leading-relaxed break-words">
              {formatHubLocalizedText(PRACTICE_HUB_DISCLAIMER, viewLanguage)}
            </p>
          </div>
        </div>
      </header>

      {/* Section 1: Unified Cross-Academy Search */}
      <section
        aria-labelledby="unified-search-heading"
        className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6 space-y-5"
      >
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div className="space-y-1">
            <h2
              id="unified-search-heading"
              className="font-serif text-xl font-bold text-[var(--ink-primary)] flex items-center gap-2"
            >
              <Search className="w-5 h-5 text-[var(--accent-burgundy)]" aria-hidden="true" />
              Cross-Academy Search (English · ਪੰਜਾਬੀ · Section Numbers)
            </h2>
            <p className="text-xs text-[var(--ink-secondary)]">
              Showing <strong className="text-[var(--ink-primary)]">{searchResult.totalMatched}</strong> of{' '}
              {searchResult.totalIndexed} academy records
              {activeHubSlug !== 'all' ? ' · filtered to active topic hub' : ''}.
            </p>
          </div>
          {(query || activeDomain !== 'all' || activeHubSlug !== 'all') && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setActiveDomain('all');
                setActiveHubSlug('all');
              }}
              className="self-start sm:self-auto px-3 py-1.5 text-xs font-semibold border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--ink-primary)] hover:border-[var(--accent-burgundy)]"
            >
              Clear Filters
            </button>
          )}
        </div>

        {/* Search Input */}
        <div className="space-y-3">
          <label htmlFor="cross-academy-search-input" className="sr-only">
            Search across all CLPAV4 modules
          </label>
          <div className="relative">
            <Search
              className="w-4 h-4 text-[var(--ink-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="cross-academy-search-input"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search e.g. 482, ਜ਼ਮਾਨਤ, BSA 63, 173, NDPS, Sangrur, challan, ਜਿਰਾਹ..."
              className="w-full pl-10 pr-4 py-3 text-sm bg-[var(--bg-subtle)] border border-[var(--border-hairline)] text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:outline-none focus:border-[var(--accent-burgundy)]"
            />
          </div>

          {/* Quick Search Chips */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
              Quick queries:
            </span>
            {QUICK_SEARCH_CHIPS.map((chip) => (
              <button
                key={chip.query}
                type="button"
                onClick={() => setQuery(chip.query)}
                className="px-2.5 py-1 text-xs font-medium border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--ink-primary)] hover:border-[var(--accent-burgundy)] transition-colors"
              >
                {chip.label}
              </button>
            ))}
          </div>
        </div>

        {/* Domain Facet Pills */}
        <div
          role="group"
          aria-label="Filter search results by academy domain"
          className="flex flex-wrap gap-2"
        >
          <button
            type="button"
            onClick={() => setActiveDomain('all')}
            aria-pressed={activeDomain === 'all'}
            className={
              'px-3 py-1.5 text-xs font-semibold border transition-colors min-h-[36px] ' +
              (activeDomain === 'all'
                ? 'bg-[var(--accent-burgundy)] text-white border-[var(--accent-burgundy)]'
                : 'bg-[var(--bg-subtle)] text-[var(--ink-primary)] border-[var(--border-hairline)] hover:border-[var(--accent-burgundy)]')
            }
          >
            All ({searchResult.facetCounts.all})
          </button>
          {PRACTICE_HUB_DOMAINS.map((domain) => {
            const active = activeDomain === domain;
            const count = searchResult.facetCounts[domain];
            return (
              <button
                key={domain}
                type="button"
                onClick={() => setActiveDomain(domain)}
                aria-pressed={active}
                className={
                  'px-3 py-1.5 text-xs font-semibold border transition-colors min-h-[36px] ' +
                  (active
                    ? 'bg-[var(--accent-burgundy)] text-white border-[var(--accent-burgundy)]'
                    : 'bg-[var(--bg-subtle)] text-[var(--ink-primary)] border-[var(--border-hairline)] hover:border-[var(--accent-burgundy)]')
                }
              >
                {formatHubLocalizedText(
                  DOMAIN_LABELS[domain],
                  viewLanguage === 'bilingual' ? 'en' : viewLanguage
                )}{' '}
                ({count})
              </button>
            );
          })}
        </div>

        {/* Search Results Grid */}
        {searchResult.items.length === 0 ? (
          <div className="p-6 border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-center space-y-2">
            <p className="text-sm font-semibold text-[var(--ink-primary)]">
              No academy records matched &ldquo;{query}&rdquo; under the current facet filter.
            </p>
            <p className="text-xs text-[var(--ink-secondary)]">
              Try clearing the domain or topic hub filter, or search by section number (482, 173, 63, 23) or Gurmukhi term (ਜ਼ਮਾਨਤ, ਜਿਰਾਹ).
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {searchResult.items.slice(0, 16).map((item) => {
              const Icon = getDomainIcon(item.domain);
              return (
                <article
                  key={item.id}
                  className="border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-4 flex flex-col justify-between gap-3 min-w-0"
                >
                  <div className="space-y-2 min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-semibold">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-[var(--bg-surface)] border border-[var(--border-hairline)] text-[var(--ink-primary)]">
                        <Icon className="w-3 h-3 text-[var(--accent-burgundy)]" aria-hidden="true" />
                        {DOMAIN_LABELS[item.domain].en}
                      </span>
                      <span className="px-2 py-0.5 bg-[var(--bg-surface)] border border-[var(--border-hairline)] text-[var(--ink-secondary)]">
                        {item.statusBadge}
                      </span>
                      <span className="px-2 py-0.5 bg-[var(--bg-surface)] border border-[var(--border-hairline)] text-[var(--ink-secondary)]">
                        Status: {item.verificationStatus}
                      </span>
                      {item.correspondenceType && (
                        <span className="px-2 py-0.5 bg-[var(--accent-burgundy)] text-white">
                          {item.correspondenceType}
                        </span>
                      )}
                    </div>

                    <h3 className="font-serif text-base font-bold text-[var(--ink-primary)] leading-snug break-words">
                      {formatHubLocalizedText(item.title, viewLanguage)}
                    </h3>
                    <p className="text-xs font-medium text-[var(--ink-secondary)] break-words">
                      {formatHubLocalizedText(item.subtitle, viewLanguage)}
                    </p>
                    <p className="text-xs text-[var(--ink-secondary)] leading-relaxed break-words line-clamp-3">
                      {formatHubLocalizedText(item.summary, viewLanguage)}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[var(--border-hairline)]">
                    <div className="flex flex-wrap gap-1 min-w-0">
                      {item.statuteRefs.slice(0, 2).map((ref) => (
                        <span
                          key={ref}
                          className="text-[11px] px-1.5 py-0.5 bg-[var(--bg-surface)] border border-[var(--border-hairline)] text-[var(--ink-muted)] truncate max-w-[180px]"
                        >
                          {ref}
                        </span>
                      ))}
                    </div>
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-burgundy)] hover:underline shrink-0"
                    >
                      Open Module
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}
        {searchResult.items.length > 16 && (
          <p className="text-xs text-[var(--ink-muted)]">
            Showing first 16 of {searchResult.items.length} matching records. Narrow with a query or domain pill above.
          </p>
        )}
      </section>

      {/* Section 2: 5 Punjab Criminal-Practice Topic Hubs */}
      <section
        aria-labelledby="topic-hubs-heading"
        className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6 space-y-5"
      >
        <div className="space-y-1">
          <h2
            id="topic-hubs-heading"
            className="font-serif text-xl font-bold text-[var(--ink-primary)] flex items-center gap-2"
          >
            <Compass className="w-5 h-5 text-[var(--accent-burgundy)]" aria-hidden="true" />
            5 Punjab Criminal-Practice Topic Hubs (Sangrur · Sunam · P&amp;H High Court)
          </h2>
          <p className="text-xs text-[var(--ink-secondary)]">
            Select a topic hub to inspect cross-linked statutes, synthetic judgments, precedent chains, Punjab updates, Punjabi-English terminology, drafting templates, and courtroom drills.
          </p>
        </div>

        {/* 5 Topic Hub Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {hubs.map((hub) => {
            const isSelected = selectedTopicSlug === hub.slug;
            return (
              <div
                key={hub.slug}
                className={
                  'border p-4 flex flex-col justify-between gap-3 transition-colors min-w-0 ' +
                  (isSelected
                    ? 'border-[var(--accent-burgundy)] bg-[var(--bg-subtle)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--accent-burgundy)]')
                }
              >
                <div className="space-y-2 min-w-0">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-semibold">
                    <span className="px-2 py-0.5 bg-[var(--bg-subtle)] border border-[var(--border-hairline)] text-[var(--ink-primary)]">
                      {hub.totalResources} Linked Resources
                    </span>
                    <span className="text-[var(--ink-muted)]">DRAFT · DEMO</span>
                  </div>
                  <h3 className="font-serif text-base font-bold text-[var(--ink-primary)] leading-snug break-words">
                    {formatHubLocalizedText(hub.title, viewLanguage)}
                  </h3>
                  <p className="text-xs text-[var(--ink-secondary)] leading-relaxed break-words">
                    {formatHubLocalizedText(hub.subtitle, viewLanguage)}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[var(--border-hairline)]">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedTopicSlug(hub.slug);
                      setStudyPack(null);
                    }}
                    aria-pressed={isSelected}
                    className={
                      'px-3 py-1.5 text-xs font-semibold transition-colors min-h-[36px] ' +
                      (isSelected
                        ? 'bg-[var(--accent-burgundy)] text-white'
                        : 'border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--ink-primary)] hover:border-[var(--accent-burgundy)]')
                    }
                  >
                    {isSelected ? 'Viewing Hub' : 'Open Topic Hub'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveHubSlug(hub.slug);
                      setActiveDomain('all');
                    }}
                    className="px-2.5 py-1.5 text-xs font-medium border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] min-h-[36px]"
                  >
                    Filter Search
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Active Topic Hub Detail Panel */}
        {selectedHubDetail && (
          <div className="border border-[var(--accent-burgundy)] bg-[var(--bg-subtle)] p-5 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
              <div className="space-y-1.5 min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-burgundy)]">
                  Active Topic Hub · {formatHubLocalizedText(selectedHubDetail.punjabCourtFocus, viewLanguage)}
                </p>
                <h3 className="font-serif text-xl font-bold text-[var(--ink-primary)] break-words">
                  {formatHubLocalizedText(selectedHubDetail.title, viewLanguage)}
                </h3>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {selectedHubDetail.keyStatutes.map((st) => (
                    <span
                      key={st}
                      className="text-[11px] font-semibold px-2 py-0.5 bg-[var(--bg-surface)] border border-[var(--border-hairline)] text-[var(--ink-primary)]"
                    >
                      {st}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => handleCompileStudyPack(selectedHubDetail.slug)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-[var(--accent-burgundy)] text-white hover:opacity-95 min-h-[40px]"
                >
                  <Printer className="w-4 h-4" aria-hidden="true" />
                  Compile Study Pack (Not Filing-Ready)
                </button>
                <Link
                  href={selectedHubDetail.primaryModuleHref}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--accent-burgundy)] min-h-[40px]"
                >
                  Launch Primary Module
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Practice Verification Checklist */}
            <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--ink-primary)] flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[var(--accent-burgundy)]" aria-hidden="true" />
                Punjab Advocate Verification Checklist (Practice Guidance — Not Legal Advice)
              </h4>
              <ul className="space-y-1.5 text-xs text-[var(--ink-secondary)] list-disc pl-5">
                {selectedHubDetail.practiceChecklist.map((step, idx) => (
                  <li key={idx} className="leading-relaxed break-words">
                    {formatHubLocalizedText(step, viewLanguage)}
                  </li>
                ))}
              </ul>
            </div>

            {/* Cross-Module Deep Links inside Selected Hub */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--ink-primary)]">
                Linked Cross-Academy Resources ({selectedHubDetail.allItems.length})
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {selectedHubDetail.allItems.map((item) => {
                  const Icon = getDomainIcon(item.domain);
                  return (
                    <Link
                      key={item.id}
                      href={item.href}
                      className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5 hover:border-[var(--accent-burgundy)] transition-colors flex items-start justify-between gap-3 min-w-0"
                    >
                      <div className="space-y-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-semibold">
                          <span className="inline-flex items-center gap-1 text-[var(--accent-burgundy)]">
                            <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                            {DOMAIN_LABELS[item.domain].en}
                          </span>
                          <span className="text-[var(--ink-muted)]">· {item.statusBadge}</span>
                        </div>
                        <p className="text-sm font-semibold text-[var(--ink-primary)] break-words">
                          {formatHubLocalizedText(item.title, viewLanguage)}
                        </p>
                        <p className="text-xs text-[var(--ink-secondary)] break-words line-clamp-2">
                          {formatHubLocalizedText(item.subtitle, viewLanguage)}
                        </p>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-[var(--ink-muted)] shrink-0 mt-1" aria-hidden="true" />
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Printable Topic Study-Pack Preview */}
            {packError && (
              <div
                role="alert"
                className="p-3 border border-[var(--accent-burgundy)] bg-[var(--bg-surface)] text-xs text-[var(--accent-burgundy)] font-semibold"
              >
                {packError}
              </div>
            )}

            {studyPack && (
              <div className="border-2 border-[var(--accent-burgundy)] bg-[var(--bg-surface)] p-4 sm:p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-3">
                  <div className="space-y-0.5">
                    <span className="inline-block px-2 py-0.5 text-[11px] font-bold bg-[var(--accent-burgundy)] text-white">
                      {studyPack.syntheticDemoBadge} · FILING-READY:{' '}
                      {String(studyPack.exportReadiness.filingReady).toUpperCase()}
                    </span>
                    <h4 className="font-serif text-lg font-bold text-[var(--ink-primary)]">
                      Printable Study Pack: {formatHubLocalizedText(studyPack.hub.title, viewLanguage)}
                    </h4>
                  </div>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--ink-primary)] hover:border-[var(--accent-burgundy)]"
                  >
                    <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                    Print Study Pack
                  </button>
                </div>
                <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                  {studyPack.exportReadiness.disclaimer}
                </p>
                <div className="text-xs text-[var(--ink-secondary)] space-y-1">
                  <p className="font-semibold text-[var(--ink-primary)]">
                    Mandatory Advocate Verification Steps ({studyPack.exportReadiness.excludedUnverifiedIds.length}{' '}
                    draft/unverified items excluded from filing export):
                  </p>
                  <ul className="list-disc pl-5 space-y-1">
                    {studyPack.exportReadiness.mandatoryChecklist.map((chk, idx) => (
                      <li key={idx}>{chk}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
