'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  FileSignature,
  ShieldAlert,
  Copy,
  Check,
  Printer,
  Scale,
  Lock,
  ArrowRight,
} from 'lucide-react';
import { useAcademy } from '@/components/AcademyProvider';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { StatusIndicator } from '@/components/ui/StatusIndicator';
import {
  COURT_FORUM_PROFILES,
  DRAFTING_TEMPLATES_PHASE56,
  assertDraftStorageSafety,
  compilePracticeDraft,
  getLocalizedDraftingTemplate,
  type CourtForumId,
  type DraftingTemplateId,
} from '@/lib/drafting-studio';
import { getLocalizedMappingText } from '@/lib/statutory-comparison';

export function DraftingStudioClient() {
  const { language, setLanguage } = useAcademy();
  const [templateId, setTemplateId] = useState<DraftingTemplateId>('anticipatory-bail');
  const [forumId, setForumId] = useState<CourtForumId>('sangrur-sessions');
  const [petitionerAlias, setPetitionerAlias] = useState('Applicant A (Synthetic Practice Alias)');
  const [respondentAlias, setRespondentAlias] = useState('State of Punjab (Practice Placeholder)');
  const [firReference, setFirReference] = useState('FIR No. [SYN-01/2026]');
  const [policeStation, setPoliceStation] = useState('PS Sunam City (Synthetic)');
  const [briefFacts, setBriefFacts] = useState(
    'Fictional practice matter: applicant is named in a disputed commercial-turned-criminal complaint and seeks structured practice drafting review.'
  );
  const [reliefGrounds, setReliefGrounds] = useState(
    '1. Applicant has deep roots in Sangrur district and is ready to join investigation.\n2. No custodial recovery is warranted on the face of the synthetic allegations.'
  );
  const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({});
  const [copied, setCopied] = useState(false);

  const selectedTemplate = useMemo(
    () =>
      DRAFTING_TEMPLATES_PHASE56.find((t) => t.id === templateId) ||
      DRAFTING_TEMPLATES_PHASE56[0],
    [templateId]
  );

  const localizedTpl = useMemo(
    () => getLocalizedDraftingTemplate(selectedTemplate, language),
    [selectedTemplate, language]
  );

  const storageSafety = useMemo(() => assertDraftStorageSafety(), []);

  const compiled = useMemo(
    () =>
      compilePracticeDraft({
        templateId,
        forumId,
        language,
        petitionerAlias,
        respondentAlias,
        firReference,
        policeStation,
        briefFacts,
        reliefGrounds,
      }),
    [
      templateId,
      forumId,
      language,
      petitionerAlias,
      respondentAlias,
      firReference,
      policeStation,
      briefFacts,
      reliefGrounds,
    ]
  );

  const handleCopy = async () => {
    if (!compiled.ok || typeof navigator === 'undefined' || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(compiled.previewText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable in restricted browser context
    }
  };

  return (
    <div className="mx-auto max-w-[1240px] px-4 sm:px-6 py-8 space-y-8">
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Punjab Practice Lab', href: '/practice-lab' },
          { label: 'Intelligent Legal Drafting Studio' },
        ]}
        parentHref="/practice-lab"
        parentLabel="Punjab Practice Lab"
        showRoadmapReturn
      />

      <header className="border-b border-[var(--border-hairline)] pb-6 space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <StatusIndicator kind="available" label="Phase 56 · Intelligent Legal Drafting Studio" />
          <StatusIndicator kind="pending" label="Educational Practice Templates · NOT Filing-Ready" />
        </div>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <h1 className="type-chapter-heading text-3xl sm:text-4xl">
              Intelligent Legal Drafting Studio
            </h1>
            <p lang="pa" className="type-punjabi-term text-base">
              ਕਾਨੂੰਨੀ ਡਰਾਫਟਿੰਗ ਸਟੂਡੀਓ — ਪੰਜਾਬ ਫੌਜਦਾਰੀ ਅਭਿਆਸ (ਸੰਗਰੂਰ, ਸੁਨਾਮ ਅਤੇ ਪੰਜਾਬ-ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ)
            </p>
            <p className="text-sm text-[var(--ink-secondary)] max-w-3xl leading-relaxed">
              Structured criminal-practice drafting workspace linked live to the Phase 41 BNS/IPC &amp; BNSS/CrPC comparison engine. Every generated draft is strictly gated through <code>evaluateBriefExportReadiness</code> (<code>filingReady: false</code>) and held in memory only—never persisted to unencrypted browser storage.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Drafting language mode">
            {(['en', 'pa', 'hi', 'bilingual'] as const).map((lang) => (
              <button
                key={lang}
                type="button"
                aria-pressed={language === lang}
                onClick={() => setLanguage(lang)}
                className={`px-2.5 py-1.5 text-xs font-medium border transition-colors ${
                  language === lang
                    ? 'bg-[var(--accent-burgundy)] text-white border-[var(--accent-burgundy)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {lang === 'en' ? 'English' : lang === 'pa' ? 'ਪੰਜਾਬੀ' : lang === 'hi' ? 'हिन्दी' : 'EN + ਪੰਜਾਬੀ'}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Mandatory Non-Filing-Ready & Memory-Only Privacy Banner */}
      <div
        role="alert"
        className="border border-[var(--accent-burgundy)] bg-[var(--bg-surface)] p-4 flex flex-col sm:flex-row sm:items-start gap-3 text-xs"
      >
        <ShieldAlert className="w-5 h-5 text-[var(--accent-burgundy)] shrink-0 mt-0.5" aria-hidden="true" />
        <div className="space-y-1">
          <p className="font-semibold text-[var(--ink-primary)]">
            DRAFT RESEARCH &amp; PRACTICE COMPILATION — NOT READY FOR COURT FILING (filingReady: false)
          </p>
          <p className="text-[var(--ink-secondary)] leading-relaxed">
            Use synthetic/anonymized placeholders only—never enter real client PII or confidential case files.{' '}
            <span className="inline-flex items-center gap-1 font-medium text-[var(--ink-primary)]">
              <Lock className="w-3.5 h-3.5" aria-hidden="true" />
              Storage Mode: {storageSafety.storageMode} ({storageSafety.reason})
            </span>
          </p>
        </div>
      </div>

      {/* Template Selector */}
      <section aria-labelledby="drafting-template-picker" className="space-y-3">
        <h2 id="drafting-template-picker" className="font-display text-xl font-semibold text-[var(--ink-primary)]">
          1. Select Criminal Practice Template
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {DRAFTING_TEMPLATES_PHASE56.map((tpl) => {
            const active = tpl.id === templateId;
            const loc = getLocalizedDraftingTemplate(tpl, language);
            return (
              <button
                key={tpl.id}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setTemplateId(tpl.id);
                  setForumId(tpl.defaultForumId);
                  setCheckedItems({});
                }}
                className={`text-left p-4 border transition-colors space-y-2 ${
                  active
                    ? 'border-[var(--accent-burgundy)] bg-[var(--bg-surface)] ring-1 ring-[var(--accent-burgundy)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:bg-[var(--bg-surface)]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <FileSignature className="w-4 h-4 text-[var(--accent-burgundy)]" aria-hidden="true" />
                  <span className="text-[10px] font-mono-legal uppercase px-1.5 py-0.5 border border-[var(--border-hairline)] text-[var(--ink-muted)]">
                    DRAFT · UNVERIFIED
                  </span>
                </div>
                <p className="font-display text-base font-semibold text-[var(--ink-primary)]">
                  {loc.title}
                </p>
                {loc.secondaryTitle && (
                  <p lang="pa" className="type-punjabi-term text-xs text-[var(--accent-burgundy)]">
                    {loc.secondaryTitle}
                  </p>
                )}
                <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">{loc.subtitle}</p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Main Editor + Live Compiled Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Structured Synthetic Fields & Checklist */}
        <section className="lg:col-span-6 space-y-5 border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5">
          <h2 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
            2. Structured Practice Fields (Synthetic Placeholders Only)
          </h2>

          <div className="space-y-3 text-xs">
            <div>
              <label htmlFor="draft-forum" className="block font-medium text-[var(--ink-muted)] mb-1">
                Target Punjab Court Forum
              </label>
              <select
                id="draft-forum"
                value={forumId}
                onChange={(e) => setForumId(e.target.value as CourtForumId)}
                className="w-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2 text-xs text-[var(--ink-primary)] min-h-[38px]"
              >
                {COURT_FORUM_PROFILES.map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.heading.en}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="draft-petitioner" className="block font-medium text-[var(--ink-muted)] mb-1">
                  Petitioner / Applicant Alias
                </label>
                <input
                  id="draft-petitioner"
                  type="text"
                  value={petitionerAlias}
                  onChange={(e) => setPetitionerAlias(e.target.value)}
                  className="w-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2 text-xs text-[var(--ink-primary)]"
                />
              </div>
              <div>
                <label htmlFor="draft-respondent" className="block font-medium text-[var(--ink-muted)] mb-1">
                  Respondent Placeholder
                </label>
                <input
                  id="draft-respondent"
                  type="text"
                  value={respondentAlias}
                  onChange={(e) => setRespondentAlias(e.target.value)}
                  className="w-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2 text-xs text-[var(--ink-primary)]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="draft-fir" className="block font-medium text-[var(--ink-muted)] mb-1">
                  Synthetic FIR / Case Ref
                </label>
                <input
                  id="draft-fir"
                  type="text"
                  value={firReference}
                  onChange={(e) => setFirReference(e.target.value)}
                  className="w-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2 text-xs text-[var(--ink-primary)]"
                />
              </div>
              <div>
                <label htmlFor="draft-ps" className="block font-medium text-[var(--ink-muted)] mb-1">
                  Synthetic Police Station
                </label>
                <input
                  id="draft-ps"
                  type="text"
                  value={policeStation}
                  onChange={(e) => setPoliceStation(e.target.value)}
                  className="w-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2 text-xs text-[var(--ink-primary)]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="draft-facts" className="block font-medium text-[var(--ink-muted)] mb-1">
                Brief Synthetic Facts
              </label>
              <textarea
                id="draft-facts"
                rows={3}
                value={briefFacts}
                onChange={(e) => setBriefFacts(e.target.value)}
                className="w-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2 text-xs text-[var(--ink-primary)]"
              />
            </div>

            <div>
              <label htmlFor="draft-grounds" className="block font-medium text-[var(--ink-muted)] mb-1">
                Draft Grounds &amp; Relief Points
              </label>
              <textarea
                id="draft-grounds"
                rows={4}
                value={reliefGrounds}
                onChange={(e) => setReliefGrounds(e.target.value)}
                className="w-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2 text-xs text-[var(--ink-primary)]"
              />
            </div>
          </div>

          {/* Advocate Verification Checklist */}
          <div className="pt-4 border-t border-[var(--border-hairline)] space-y-2.5">
            <h3 className="font-display text-base font-semibold text-[var(--ink-primary)]">
              Advocate Verification Checklist (Mandatory Before Any Filing)
            </h3>
            <ul className="space-y-2 text-xs text-[var(--ink-secondary)]">
              {localizedTpl.checklist.map((item, idx) => (
                <li key={idx}>
                  <label className="flex items-start gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={Boolean(checkedItems[idx])}
                      onChange={() =>
                        setCheckedItems((prev) => ({ ...prev, [idx]: !prev[idx] }))
                      }
                      className="mt-0.5 accent-[var(--accent-burgundy)]"
                    />
                    <span className={checkedItems[idx] ? 'line-through opacity-70' : ''}>
                      {item}
                    </span>
                  </label>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Right: Compiled Preview & Linked Statutory Cross-Checks */}
        <section className="lg:col-span-6 space-y-5">
          <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
                3. Compiled Practice Draft Preview
              </h2>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={!compiled.ok}
                  onClick={() => void handleCopy()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)]"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied Draft' : 'Copy Practice Draft'}</span>
                </button>
                <button
                  type="button"
                  disabled={!compiled.ok}
                  onClick={() => typeof window !== 'undefined' && window.print()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[var(--accent-navy)] text-white hover:opacity-95"
                >
                  <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Print Preview</span>
                </button>
              </div>
            </div>

            {!compiled.ok ? (
              <div className="p-4 border border-[var(--accent-burgundy)] bg-[var(--bg-canvas)] text-xs text-[var(--accent-burgundy)] space-y-1">
                <p className="font-semibold">Draft Blocked by Verification / Privacy Guard:</p>
                <ul className="list-disc pl-4 space-y-0.5">
                  {compiled.errors.map((err, i) => (
                    <li key={i}>{err}</li>
                  ))}
                </ul>
              </div>
            ) : (
              <pre className="p-4 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[11px] font-mono-legal text-[var(--ink-primary)] whitespace-pre-wrap leading-relaxed overflow-x-auto max-h-[420px]">
                {compiled.previewText}
              </pre>
            )}
          </div>

          {/* Live Linked Phase 41 Statutory Mappings */}
          {compiled.ok && (
            <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-lg font-semibold text-[var(--ink-primary)] flex items-center gap-2">
                  <Scale className="w-4 h-4 text-[var(--accent-burgundy)]" aria-hidden="true" />
                  <span>Linked Phase 41 Statutory Cross-Checks</span>
                </h3>
                <Link
                  href="/law-comparison"
                  className="inline-flex items-center gap-1 text-xs font-medium text-[var(--link-color)] hover:underline"
                >
                  <span>Full Engine</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
              <div className="space-y-2.5">
                {compiled.linkedMappings.map((m) => {
                  const loc = getLocalizedMappingText(m, language);
                  return (
                    <div
                      key={m.id}
                      className="p-3 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs space-y-1"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono-legal text-[10px] font-semibold uppercase px-1.5 py-0.5 bg-[var(--accent-navy)] text-white">
                          {loc.correspondenceLabel}
                        </span>
                        <span className="font-mono-legal text-[10px] text-[var(--ink-muted)]">
                          {m.verificationStatus.toUpperCase()} · w.e.f. {m.commencementDate}
                        </span>
                      </div>
                      <p className="font-semibold text-[var(--ink-primary)]">{loc.title}</p>
                      <p className="text-[var(--ink-secondary)] leading-relaxed">
                        {loc.substantiveChange}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
