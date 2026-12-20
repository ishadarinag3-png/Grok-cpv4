'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  BookOpen,
  CheckCircle2,
  FileSignature,
  FileSearch,
  Languages,
  Newspaper,
  Printer,
  Scale,
  Search,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import { useAcademy } from '@/components/AcademyProvider';
import { BilingualAudioParityPanel } from '@/components/digests/BilingualAudioParityPanel';
import {
  CADENCE_LABELS,
  DIGESTS_BILINGUAL_POLICY,
  DIGESTS_DISCLAIMER,
  DIGEST_CADENCES,
  LEXICON_CATEGORIES,
  LEXICON_CATEGORY_LABELS,
  RELATED_FIR_GLOSSARY_COUNT,
  buildPersonalisedLegalDigest,
  formatDigestBilingualText,
  searchBilingualLegalLexicon,
  type DigestCadence,
  type DigestLanguageMode,
  type LexiconCategory,
  type PersonalisedLegalDigest,
} from '@/lib/legal-digests-bilingual';
import {
  COURT_LABELS,
  LEGAL_UPDATE_COURTS,
  LEGAL_UPDATE_TOPICS,
  TOPIC_LABELS,
  type LegalUpdateCourt,
  type LegalUpdateTopic,
} from '@/lib/punjab-legal-updates';

const LANGUAGE_OPTIONS: ReadonlyArray<{ id: DigestLanguageMode; label: string }> = [
  { id: 'en', label: 'English' },
  { id: 'pa', label: 'ਪੰਜਾਬੀ' },
  { id: 'hi', label: 'हिन्दी' },
  { id: 'bilingual', label: 'EN + PA' },
];

export function LegalDigestsBilingualClient() {
  const { language: globalLanguage } = useAcademy();
  const [viewLanguage, setViewLanguage] = useState<DigestLanguageMode>(globalLanguage);

  // Phase 47–48 Personalised Digest state (non-sensitive UI preferences only; zero client notes)
  const [selectedCourts, setSelectedCourts] = useState<LegalUpdateCourt[]>([
    'phhc',
    'sangrur-sunam-district',
  ]);
  const [selectedTopics, setSelectedTopics] = useState<LegalUpdateTopic[]>([
    'bail',
    'bns-bnss-bsa-transition',
    'electronic-evidence',
  ]);
  const [cadence, setCadence] = useState<DigestCadence>('weekly');
  const [compiledDigest, setCompiledDigest] = useState<PersonalisedLegalDigest>(() => {
    const initial = buildPersonalisedLegalDigest({
      courts: ['phhc', 'sangrur-sunam-district'],
      topics: ['bail', 'bns-bnss-bsa-transition', 'electronic-evidence'],
      cadence: 'weekly',
      language: globalLanguage,
    });
    return initial.digest!;
  });
  const [compiling, setCompiling] = useState<boolean>(false);
  const [digestFeedback, setDigestFeedback] = useState<{ kind: 'ok' | 'err'; message: string } | null>(
    null
  );
  const [showPrintable, setShowPrintable] = useState<boolean>(false);

  // Bilingual Punjabi-English Legal Assistance Hub state (deterministic offline-safe lexicon)
  const [lexiconQuery, setLexiconQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<LexiconCategory | 'all'>('all');

  const lexiconResults = useMemo(
    () => searchBilingualLegalLexicon(lexiconQuery, selectedCategory),
    [lexiconQuery, selectedCategory]
  );

  const toggleCourt = (court: LegalUpdateCourt) => {
    setSelectedCourts((prev) =>
      prev.includes(court) ? (prev.length > 1 ? prev.filter((c) => c !== court) : prev) : [...prev, court]
    );
  };

  const toggleTopic = (topic: LegalUpdateTopic) => {
    setSelectedTopics((prev) =>
      prev.includes(topic) ? (prev.length > 1 ? prev.filter((t) => t !== topic) : prev) : [...prev, topic]
    );
  };

  const handleCompileDigest = async () => {
    setCompiling(true);
    setDigestFeedback(null);
    try {
      const res = await fetch('/api/legal-digests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'compile_digest',
          courts: selectedCourts,
          topics: selectedTopics,
          cadence,
          language: viewLanguage,
          recordType: 'ui_preference',
          containsConfidentialClientData: false,
          isEncrypted: false,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok || !data.digest) {
        setDigestFeedback({
          kind: 'err',
          message: data.error || 'Could not compile personalised digest.',
        });
      } else {
        setCompiledDigest(data.digest as PersonalisedLegalDigest);
        setDigestFeedback({
          kind: 'ok',
          message: `Compiled ${data.digest.items.length} synthetic practice update(s) · filingReady: false (Advocate verification mandatory).`,
        });
      }
    } catch {
      const fallback = buildPersonalisedLegalDigest({
        courts: selectedCourts,
        topics: selectedTopics,
        cadence,
        language: viewLanguage,
      });
      if (fallback.ok && fallback.digest) {
        setCompiledDigest(fallback.digest);
        setDigestFeedback({
          kind: 'ok',
          message: `Compiled locally (${fallback.digest.items.length} synthetic update(s)) · filingReady: false.`,
        });
      }
    } finally {
      setCompiling(false);
    }
  };

  const handleLanguageChange = (nextLang: DigestLanguageMode) => {
    setViewLanguage(nextLang);
    const rebuilt = buildPersonalisedLegalDigest({
      courts: selectedCourts,
      topics: selectedTopics,
      cadence,
      language: nextLang,
    });
    if (rebuilt.ok && rebuilt.digest) {
      setCompiledDigest(rebuilt.digest);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8 min-w-0">
      {/* Header & Hard-Locked Safety Badges */}
      <header className="border-b border-[var(--border-ornamental)] pb-6 space-y-4">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider">
          <span className="px-2.5 py-1 border border-[var(--border-ornamental)] bg-[var(--bg-subtle)] text-[var(--accent-burgundy)]">
            Phase 47 &amp; 48
          </span>
          <span className="px-2.5 py-1 border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)]">
            DRAFT · SYNTHETIC DEMO
          </span>
          <span className="px-2.5 py-1 border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)]">
            PAID AI: DISABLED (OFFLINE LEXICON)
          </span>
          <span className="px-2.5 py-1 border border-[var(--accent-burgundy)] bg-[var(--accent-burgundy)] text-[#FBF7F0]">
            FILING-READY: FALSE
          </span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div className="space-y-2 min-w-0">
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[var(--ink-primary)] tracking-tight">
              {viewLanguage === 'pa'
                ? 'ਨਿੱਜੀ ਕਾਨੂੰਨੀ ਡਾਇਜੈਸਟ ਅਤੇ ਪੰਜਾਬੀ-ਅੰਗਰੇਜ਼ੀ ਅਦਾਲਤੀ ਸਹਾਇਤਾ ਕੇਂਦਰ'
                : viewLanguage === 'hi'
                  ? 'व्यक्तिगत विधिक डाइजेस्ट एवं पंजाबी-अंग्रेजी न्यायालयीन सहायता केंद्र'
                  : 'Personalised Legal Digests & Bilingual Punjabi-English Hub'}
            </h1>
            <p className="text-sm sm:text-base text-[var(--ink-secondary)] max-w-3xl">
              {formatDigestBilingualText(DIGESTS_DISCLAIMER, viewLanguage)}
            </p>
          </div>

          {/* Language Switcher */}
          <div
            role="group"
            aria-label="Digest and bilingual lexicon language mode"
            className="inline-flex flex-wrap gap-1.5 shrink-0"
          >
            {LANGUAGE_OPTIONS.map((opt) => {
              const active = viewLanguage === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleLanguageChange(opt.id)}
                  aria-pressed={active}
                  className={`px-3 py-1.5 text-xs font-semibold border transition-colors ${
                    active
                      ? 'bg-[var(--accent-burgundy)] text-[#FBF7F0] border-[var(--accent-burgundy)]'
                      : 'bg-[var(--bg-surface)] text-[var(--ink-primary)] border-[var(--border-hairline)] hover:bg-[var(--bg-subtle)]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Phase 52 jump link */}
        <p className="text-xs">
          <a
            href="#bilingual-audio-parity"
            data-testid="phase52-jump-link"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 font-semibold border border-[var(--accent-burgundy)] bg-[var(--bg-subtle)] text-[var(--accent-burgundy)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-burgundy)]"
          >
            ↓ Phase 52 · Bilingual Punjabi/Hindi &amp; Audio Accessibility Parity (#bilingual-audio-parity)
          </a>
        </p>

        {/* Cross-Academy Navigation Strip */}
        <nav
          aria-label="Related Academy Practice Modules"
          className="flex flex-wrap gap-2 pt-2 text-xs font-medium"
        >
          <Link
            href="/legal-updates"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)]"
          >
            <Newspaper className="w-3.5 h-3.5 text-[var(--accent-burgundy)]" aria-hidden="true" />
            Punjab Legal Updates (Phase 46)
          </Link>
          <Link
            href="/law-comparison"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)]"
          >
            <BookOpen className="w-3.5 h-3.5 text-[var(--accent-burgundy)]" aria-hidden="true" />
            BNS/BNSS/BSA Comparison (Phase 41)
          </Link>
          <Link
            href="/drafting-studio"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)]"
          >
            <FileSignature className="w-3.5 h-3.5 text-[var(--accent-burgundy)]" aria-hidden="true" />
            Drafting Studio (Phase 56)
          </Link>
          <Link
            href="/fir-evidence-analysis"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)]"
          >
            <FileSearch className="w-3.5 h-3.5 text-[var(--accent-burgundy)]" aria-hidden="true" />
            FIR &amp; Evidence Analysis ({RELATED_FIR_GLOSSARY_COUNT} Glossary Terms)
          </Link>
        </nav>
      </header>

      {/* SECTION 1: Personalised Legal Digest Compiler (Phase 47–48) */}
      <section
        aria-labelledby="personalised-digest-heading"
        className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 sm:p-6 space-y-6"
      >
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
          <div className="space-y-1 min-w-0">
            <h2
              id="personalised-digest-heading"
              className="font-display text-xl font-bold text-[var(--ink-primary)] flex items-center gap-2"
            >
              <Sparkles className="w-5 h-5 text-[var(--accent-burgundy)] shrink-0" aria-hidden="true" />
              <span>Personalised Criminal Practice Digest (Phase 47–48)</span>
            </h2>
            <p className="text-xs sm:text-sm text-[var(--ink-secondary)]">
              Configure non-sensitive court, topic, and cadence preferences. Confidential client notes are strictly blocked from unencrypted localStorage.
            </p>
          </div>
          <span className="text-xs font-semibold px-2.5 py-1 border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--ink-primary)] self-start sm:self-auto shrink-0">
            paidAiEnabled: {String(DIGESTS_BILINGUAL_POLICY.paidAiEnabled)}
          </span>
        </div>

        {/* Preference Controls */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Courts */}
          <div className="space-y-2.5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
              1. Courts ({selectedCourts.length})
            </h3>
            <div className="flex flex-wrap gap-2">
              {LEGAL_UPDATE_COURTS.map((court) => {
                const active = selectedCourts.includes(court);
                return (
                  <button
                    key={court}
                    type="button"
                    onClick={() => toggleCourt(court)}
                    aria-pressed={active}
                    className={`px-3 py-1.5 text-xs font-medium border text-left transition-colors ${
                      active
                        ? 'bg-[var(--accent-burgundy)] text-[#FBF7F0] border-[var(--accent-burgundy)]'
                        : 'bg-[var(--bg-canvas)] text-[var(--ink-primary)] border-[var(--border-hairline)] hover:bg-[var(--bg-subtle)]'
                    }`}
                  >
                    {formatDigestBilingualText(COURT_LABELS[court], viewLanguage)}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Topics */}
          <div className="space-y-2.5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
              2. Criminal Practice Topics ({selectedTopics.length})
            </h3>
            <div className="flex flex-wrap gap-2">
              {LEGAL_UPDATE_TOPICS.map((topic) => {
                const active = selectedTopics.includes(topic);
                return (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => toggleTopic(topic)}
                    aria-pressed={active}
                    className={`px-3 py-1.5 text-xs font-medium border text-left transition-colors ${
                      active
                        ? 'bg-[var(--accent-burgundy)] text-[#FBF7F0] border-[var(--accent-burgundy)]'
                        : 'bg-[var(--bg-canvas)] text-[var(--ink-primary)] border-[var(--border-hairline)] hover:bg-[var(--bg-subtle)]'
                    }`}
                  >
                    {formatDigestBilingualText(TOPIC_LABELS[topic], viewLanguage)}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Cadence & Action */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
              3. Digest Cadence
            </h3>
            <div className="flex flex-wrap gap-2">
              {DIGEST_CADENCES.map((cad) => {
                const active = cadence === cad;
                return (
                  <button
                    key={cad}
                    type="button"
                    onClick={() => setCadence(cad)}
                    aria-pressed={active}
                    className={`px-3 py-1.5 text-xs font-semibold border transition-colors ${
                      active
                        ? 'bg-[var(--accent-burgundy)] text-[#FBF7F0] border-[var(--accent-burgundy)]'
                        : 'bg-[var(--bg-canvas)] text-[var(--ink-primary)] border-[var(--border-hairline)] hover:bg-[var(--bg-subtle)]'
                    }`}
                  >
                    {formatDigestBilingualText(CADENCE_LABELS[cad], viewLanguage)}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              <button
                type="button"
                onClick={handleCompileDigest}
                disabled={compiling}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold bg-[var(--accent-burgundy)] text-[#FBF7F0] hover:opacity-95 disabled:opacity-60 transition-opacity"
              >
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                {compiling ? 'Compiling Digest...' : 'Compile Personalised Digest'}
              </button>
              <button
                type="button"
                onClick={() => setShowPrintable((v) => !v)}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-semibold border border-[var(--border-ornamental)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)]"
              >
                <Printer className="w-4 h-4" aria-hidden="true" />
                {showPrintable ? 'Hide Printable Preview' : 'Printable Digest Preview'}
              </button>
            </div>
          </div>
        </div>

        {digestFeedback && (
          <div
            role="status"
            className={`p-3 text-xs sm:text-sm border ${
              digestFeedback.kind === 'ok'
                ? 'border-[var(--border-ornamental)] bg-[var(--bg-subtle)] text-[var(--ink-primary)]'
                : 'border-[var(--accent-burgundy)] bg-[var(--bg-subtle)] text-[var(--accent-burgundy)]'
            }`}
          >
            {digestFeedback.message}
          </div>
        )}

        {/* Compiled Digest Output */}
        <div className="border-t border-[var(--border-hairline)] pt-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="min-w-0">
              <h3 className="font-display text-lg font-bold text-[var(--ink-primary)] break-words">
                {compiledDigest.title}
              </h3>
              <p className="text-xs sm:text-sm text-[var(--ink-secondary)] break-words">
                {compiledDigest.summary}
              </p>
            </div>
            <span className="px-2.5 py-1 text-xs font-bold border border-[var(--accent-burgundy)] text-[var(--accent-burgundy)] bg-[var(--bg-canvas)] shrink-0">
              filingReady: {String(compiledDigest.exportReadiness.filingReady)}
            </span>
          </div>

          {/* Matched Synthetic Updates */}
          {compiledDigest.items.length === 0 ? (
            <p className="text-sm text-[var(--ink-secondary)] italic">
              No synthetic updates match the current court/topic combination. Select additional courts or topics above.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {compiledDigest.items.map((item) => (
                <article
                  key={item.id}
                  className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 space-y-2.5 min-w-0"
                >
                  <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide">
                    <span className="px-2 py-0.5 border border-[var(--border-ornamental)] bg-[var(--bg-subtle)] text-[var(--accent-burgundy)]">
                      {compiledDigest.syntheticDemoBadge}
                    </span>
                    <span className="px-2 py-0.5 border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)]">
                      {item.editorialStage}
                    </span>
                    <span className="px-2 py-0.5 border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-muted)]">
                      {item.draftPreparedDate}
                    </span>
                  </div>
                  <h4 className="font-display text-base font-bold text-[var(--ink-primary)] break-words">
                    {formatDigestBilingualText(item.headline, viewLanguage)}
                  </h4>
                  <p className="text-xs sm:text-sm text-[var(--ink-secondary)] break-words">
                    {formatDigestBilingualText(item.practiceSummary, viewLanguage)}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {item.linkedStatutoryMappingIds.map((mapId) => (
                      <Link
                        key={mapId}
                        href="/law-comparison"
                        className="text-[11px] font-medium px-2 py-0.5 border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--accent-burgundy)] hover:underline"
                      >
                        Statute: {mapId}
                      </Link>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Mandatory Advocate Verification Gate */}
          <div className="border border-[var(--border-ornamental)] bg-[var(--bg-subtle)] p-4 space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--accent-burgundy)]">
              <ShieldAlert className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Mandatory Advocate Verification Gate (filingReady: false)</span>
            </div>
            <p className="text-xs sm:text-sm text-[var(--ink-primary)]">
              {compiledDigest.exportReadiness.disclaimer}
            </p>
            <ul className="list-disc pl-5 space-y-1 text-xs text-[var(--ink-secondary)]">
              {compiledDigest.exportReadiness.mandatoryChecklist.map((step, i) => (
                <li key={i}>{step}</li>
              ))}
            </ul>
          </div>

          {showPrintable && (
            <pre className="p-4 text-xs font-mono bg-[var(--bg-canvas)] border border-[var(--border-hairline)] text-[var(--ink-primary)] whitespace-pre-wrap break-words overflow-x-auto">
              {compiledDigest.printableDigestText}
            </pre>
          )}
        </div>
      </section>

      {/* SECTION 2: Bilingual Punjabi-English Legal Assistance Hub */}
      <section
        aria-labelledby="bilingual-lexicon-heading"
        className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 sm:p-6 space-y-5"
      >
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
          <div className="space-y-1 min-w-0">
            <h2
              id="bilingual-lexicon-heading"
              className="font-display text-xl font-bold text-[var(--ink-primary)] flex items-center gap-2"
            >
              <Languages className="w-5 h-5 text-[var(--accent-burgundy)] shrink-0" aria-hidden="true" />
              <span>Bilingual Punjabi-English-Hindi Courtroom Lexicon &amp; Phrasebook</span>
            </h2>
            <p className="text-xs sm:text-sm text-[var(--ink-secondary)]">
              Deterministic offline-safe Punjab criminal-practice terminology &amp; courtroom submissions for Sangrur, Sunam, and P&amp;H High Court (zero paid AI).
            </p>
          </div>
          <span className="text-xs font-semibold px-2.5 py-1 border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--ink-primary)] self-start sm:self-auto shrink-0">
            {lexiconResults.length} term(s) matched
          </span>
        </div>

        {/* Search & Category Filters */}
        <div className="space-y-3">
          <label htmlFor="bilingual-lexicon-search" className="sr-only">
            Search Punjabi Gurmukhi, Romanized Punjabi, English, or Hindi legal terms
          </label>
          <div className="relative">
            <Search
              className="w-4 h-4 text-[var(--ink-muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="bilingual-lexicon-search"
              type="search"
              value={lexiconQuery}
              onChange={(e) => setLexiconQuery(e.target.value)}
              placeholder="Search e.g. ਅਗਾਊਂ ਜ਼ਮਾਨਤ, Jirah, Rapat, Challan, BSA 63, Quashing, Remand..."
              className="w-full pl-9 pr-3 py-2.5 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:outline-none focus:border-[var(--accent-burgundy)]"
            />
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Lexicon category filter">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              aria-pressed={selectedCategory === 'all'}
              className={`px-3 py-1.5 text-xs font-semibold border transition-colors ${
                selectedCategory === 'all'
                  ? 'bg-[var(--accent-burgundy)] text-[#FBF7F0] border-[var(--accent-burgundy)]'
                  : 'bg-[var(--bg-canvas)] text-[var(--ink-primary)] border-[var(--border-hairline)] hover:bg-[var(--bg-subtle)]'
              }`}
            >
              All Categories
            </button>
            {LEXICON_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  aria-pressed={active}
                  className={`px-3 py-1.5 text-xs font-semibold border transition-colors ${
                    active
                      ? 'bg-[var(--accent-burgundy)] text-[#FBF7F0] border-[var(--accent-burgundy)]'
                      : 'bg-[var(--bg-canvas)] text-[var(--ink-primary)] border-[var(--border-hairline)] hover:bg-[var(--bg-subtle)]'
                  }`}
                >
                  {formatDigestBilingualText(LEXICON_CATEGORY_LABELS[cat], viewLanguage)}
                </button>
              );
            })}
          </div>
        </div>

        {/* Lexicon Results Grid */}
        {lexiconResults.length === 0 ? (
          <p className="text-sm text-[var(--ink-secondary)] italic">
            No courtroom terms matched &ldquo;{lexiconQuery}&rdquo;. Try searching &ldquo;Zamanat&rdquo;, &ldquo;Rapat&rdquo;, &ldquo;BSA 63&rdquo;, or &ldquo;Jirah&rdquo;.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {lexiconResults.map((entry) => (
              <article
                key={entry.id}
                className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 space-y-3 min-w-0"
              >
                <div className="flex flex-wrap items-center justify-between gap-1.5">
                  <span className="text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--ink-secondary)]">
                    {formatDigestBilingualText(LEXICON_CATEGORY_LABELS[entry.category], viewLanguage)}
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 border border-[var(--border-ornamental)] text-[var(--accent-burgundy)] bg-[var(--bg-surface)]">
                    {entry.editorialStage} · {entry.verificationStatus}
                  </span>
                </div>

                <div className="space-y-1">
                  <h3 className="font-display text-base font-bold text-[var(--ink-primary)] break-words">
                    {formatDigestBilingualText(entry.term, viewLanguage)}
                  </h3>
                  <div className="text-xs text-[var(--ink-secondary)] space-y-0.5 break-words">
                    <p>
                      <span className="font-semibold text-[var(--ink-primary)]">ਪੰਜਾਬੀ (Gurmukhi):</span>{' '}
                      {entry.punjabiGurmukhi}
                    </p>
                    <p>
                      <span className="font-semibold text-[var(--ink-primary)]">Transliteration:</span>{' '}
                      {entry.transliteration}
                    </p>
                    <p>
                      <span className="font-semibold text-[var(--ink-primary)]">हिन्दी:</span>{' '}
                      {entry.hindiDevanagari}
                    </p>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-[var(--ink-secondary)] break-words">
                  {formatDigestBilingualText(entry.meaning, viewLanguage)}
                </p>

                <div className="p-2.5 border-l-2 border-[var(--accent-burgundy)] bg-[var(--bg-subtle)] text-xs text-[var(--ink-primary)] break-words">
                  <span className="font-semibold">Courtroom Usage (Sangrur / Sunam / P&amp;H HC): </span>
                  {formatDigestBilingualText(entry.courtroomUsageNote, viewLanguage)}
                </div>

                {entry.linkedStatutoryMappings.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {entry.linkedStatutoryMappings.map((mapping) => (
                      <Link
                        key={mapping.id}
                        href="/law-comparison"
                        className="inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--accent-burgundy)] hover:underline"
                      >
                        <Scale className="w-3 h-3 shrink-0" aria-hidden="true" />
                        <span>
                          {mapping.legacyProvisions.map((p) => p.label).join(', ') || 'New'} ↔{' '}
                          {mapping.newProvisions.map((p) => p.label).join(', ') || 'Repealed'}
                        </span>
                      </Link>
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>
        )}
      </section>

      {/* SECTION 3: Phase 52 Bilingual Punjabi/Hindi & Audio Accessibility Parity */}
      <BilingualAudioParityPanel language={viewLanguage} />
    </div>
  );
}
