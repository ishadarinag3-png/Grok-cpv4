'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { Accessibility, FileText, Languages, Lock, Printer, ShieldAlert, Volume2 } from 'lucide-react';
import { ReadAloudButton } from '@/components/accessibility/ReadAloudButton';
import {
  BILINGUAL_AUDIO_PARITY_POLICY,
  buildAccessibleNarrationPayload,
  compileBilingualAudioStudySheet,
  evaluateBilingualParityReport,
  listNarrationItems,
  type NarrationLocale,
} from '@/lib/bilingual-audio-parity';
import { CORRESPONDENCE_BADGE_LABELS } from '@/lib/statutory-comparison';
import type { StatutoryCorrespondenceCategory } from '@/lib/legal-verification';
import type { DigestLanguageMode } from '@/lib/legal-digests-bilingual';

/**
 * Phase 52 — Bilingual Punjabi (Gurmukhi) / Hindi (Devanagari) & Audio Accessibility Parity panel.
 * Mounted inside the existing /legal-digests Bilingual Legal Assistance Hub (#bilingual-audio-parity).
 */

type UiLang = 'en' | 'pa' | 'hi' | 'bilingual';

function toUiLang(language: DigestLanguageMode): UiLang {
  if (language === 'pa' || language === 'hi') return language;
  if (language === 'bilingual' || language === 'en-pa') return 'bilingual';
  return 'en';
}

function localeForLang(lang: UiLang): NarrationLocale {
  if (lang === 'pa') return 'pa-IN';
  if (lang === 'hi') return 'hi-IN';
  if (lang === 'bilingual') return 'en-pa';
  return 'en-IN';
}

function t(lang: UiLang, field: { en: string; pa: string; hi: string }): string {
  if (lang === 'pa') return field.pa;
  if (lang === 'hi') return field.hi;
  if (lang === 'bilingual') return field.en + ' · ' + field.pa;
  return field.en;
}

const COPY = {
  heading: {
    en: 'Phase 52 · Bilingual Punjabi (Gurmukhi) / Hindi (Devanagari) & Audio Accessibility Parity',
    pa: 'ਪੜਾਅ 52 · ਦੋ-ਭਾਸ਼ੀ ਪੰਜਾਬੀ (ਗੁਰਮੁਖੀ) / ਹਿੰਦੀ (ਦੇਵਨਾਗਰੀ) ਅਤੇ ਆਡੀਓ ਪਹੁੰਚਯੋਗਤਾ ਸਮਾਨਤਾ',
    hi: 'चरण 52 · द्विभाषी पंजाबी (गुरमुखी) / हिन्दी (देवनागरी) एवं ऑडियो सुगम्यता समानता',
  },
  intro: {
    en: 'Live deterministic audit of Gurmukhi and Devanagari script coverage, plus a local-only read-aloud studio. No external TTS, no paid AI, no payments.',
    pa: 'ਗੁਰਮੁਖੀ ਅਤੇ ਦੇਵਨਾਗਰੀ ਲਿਪੀ ਕਵਰੇਜ ਦੀ ਲਾਈਵ ਨਿਰਧਾਰਤ ਜਾਂਚ, ਅਤੇ ਸਿਰਫ਼ ਸਥਾਨਕ ਪੜ੍ਹ-ਕੇ-ਸੁਣਾਉਣ ਵਾਲਾ ਸਟੂਡੀਓ। ਕੋਈ ਬਾਹਰੀ TTS, ਭੁਗਤਾਨ ਵਾਲੀ AI ਜਾਂ ਭੁਗਤਾਨ ਨਹੀਂ।',
    hi: 'गुरमुखी और देवनागरी लिपि कवरेज की लाइव नियतात्मक जाँच, तथा केवल स्थानीय वाचन स्टूडियो। कोई बाहरी TTS, सशुल्क AI या भुगतान नहीं।',
  },
  scorecard: {
    en: 'Live Phase 52 Gurmukhi (PA) & Devanagari (HI) Script-Parity Scorecard',
    pa: 'ਲਾਈਵ ਪੜਾਅ 52 ਗੁਰਮੁਖੀ (PA) ਅਤੇ ਦੇਵਨਾਗਰੀ (HI) ਲਿਪੀ-ਸਮਾਨਤਾ ਸਕੋਰਕਾਰਡ',
    hi: 'लाइव चरण 52 गुरमुखी (PA) एवं देवनागरी (HI) लिपि-समानता स्कोरकार्ड',
  },
  studio: {
    en: 'Interactive Bilingual Narration & Read-Aloud Studio',
    pa: 'ਇੰਟਰਐਕਟਿਵ ਦੋ-ਭਾਸ਼ੀ ਸੁਣਾਉਣੀ ਅਤੇ ਪੜ੍ਹ-ਕੇ-ਸੁਣਾਉਣ ਵਾਲਾ ਸਟੂਡੀਓ',
    hi: 'इंटरैक्टिव द्विभाषी वाचन एवं सस्वर-पठन स्टूडियो',
  },
  selectItem: {
    en: 'Select statutory mapping or legal term',
    pa: 'ਕਾਨੂੰਨੀ ਮੈਪਿੰਗ ਜਾਂ ਕਾਨੂੰਨੀ ਸ਼ਬਦ ਚੁਣੋ',
    hi: 'वैधानिक मैपिंग या विधिक शब्द चुनें',
  },
  narrationLocale: {
    en: 'Narration language',
    pa: 'ਸੁਣਾਉਣੀ ਦੀ ਭਾਸ਼ਾ',
    hi: 'वाचन की भाषा',
  },
  compile: {
    en: 'Compile printable study sheet',
    pa: 'ਛਾਪਣਯੋਗ ਅਧਿਐਨ ਸ਼ੀਟ ਤਿਆਰ ਕਰੋ',
    hi: 'मुद्रण-योग्य अध्ययन पत्र तैयार करें',
  },
  lockTest: {
    en: 'Test safety lock (external TTS / good_law → HTTP 422)',
    pa: 'ਸੁਰੱਖਿਆ ਲਾਕ ਦੀ ਜਾਂਚ (ਬਾਹਰੀ TTS / good_law → HTTP 422)',
    hi: 'सुरक्षा लॉक की जाँच (बाहरी TTS / good_law → HTTP 422)',
  },
  correspondence: {
    en: 'Statutory correspondence',
    pa: 'ਕਾਨੂੰਨੀ ਪ੍ਰਾਵਧਾਨ ਸਬੰਧ',
    hi: 'वैधानिक प्रावधान संबंध',
  },
};

const LOCALE_OPTIONS: ReadonlyArray<{ id: NarrationLocale; label: string }> = [
  { id: 'en-IN', label: 'English (en-IN)' },
  { id: 'pa-IN', label: 'ਪੰਜਾਬੀ (pa-IN)' },
  { id: 'hi-IN', label: 'हिन्दी (hi-IN)' },
  { id: 'en-pa', label: 'EN + PA' },
];

const CORRESPONDENCE_ORDER: readonly StatutoryCorrespondenceCategory[] = [
  'equivalent',
  'partial_correspondence',
  'newly_introduced',
  'repealed',
];

export function BilingualAudioParityPanel({ language }: { language: DigestLanguageMode }) {
  const lang = toUiLang(language);
  const report = useMemo(() => evaluateBilingualParityReport(), []);
  const items = useMemo(() => listNarrationItems(), []);

  const [selectedId, setSelectedId] = useState<string>(items[0]?.id ?? '');
  const [localeChoice, setLocaleChoice] = useState<{ lang: UiLang; locale: NarrationLocale } | null>(null);
  const locale: NarrationLocale =
    localeChoice && localeChoice.lang === lang ? localeChoice.locale : localeForLang(lang);
  const setLocale = (next: NarrationLocale) => setLocaleChoice({ lang, locale: next });
  const [sheetText, setSheetText] = useState<string | null>(null);
  const [sheetMessage, setSheetMessage] = useState<string | null>(null);
  const [lockMessage, setLockMessage] = useState<string | null>(null);

  const narration = buildAccessibleNarrationPayload({ itemId: selectedId, locale });
  const selectedItem = items.find((i) => i.id === selectedId) ?? null;
  const displayLang: 'en' | 'pa' | 'hi' =
    locale === 'pa-IN' ? 'pa' : locale === 'hi-IN' ? 'hi' : 'en';

  const handleCompileSheet = async () => {
    setSheetMessage(null);
    try {
      const res = await fetch('/api/bilingual-audio-parity', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'compile_study_sheet', itemId: selectedId, locale }),
      });
      const data = await res.json();
      if (res.ok && data.ok && data.studySheet) {
        setSheetText(String(data.studySheet.text));
        setSheetMessage('Study sheet compiled (HTTP ' + res.status + ') · FILING-READY: FALSE · advocate verification mandatory.');
      } else {
        setSheetText(null);
        setSheetMessage('Study sheet rejected (HTTP ' + res.status + ').');
      }
    } catch {
      const local = compileBilingualAudioStudySheet({ itemId: selectedId, locale });
      setSheetText(local.ok ? local.text : null);
      setSheetMessage(local.ok ? 'Study sheet compiled locally · FILING-READY: FALSE.' : 'Study sheet unavailable.');
    }
  };

  const handleLockTest = async () => {
    setLockMessage(null);
    try {
      const res = await fetch('/api/bilingual-audio-parity', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'build_narration',
          itemId: selectedId,
          locale,
          externalTtsEnabled: true,
          precedentTreatment: 'good_law',
        }),
      });
      const data = await res.json();
      setLockMessage(
        'HTTP ' + res.status + ' · ' + (res.status === 422 ? 'BLOCKED as required' : 'UNEXPECTED') + ' · ' +
          (Array.isArray(data.errors) ? data.errors.join(' ') : '')
      );
    } catch {
      setLockMessage('Safety lock test could not reach the local API.');
    }
  };

  const badgeLang: 'en' | 'pa' | 'hi' = lang === 'bilingual' ? 'en' : lang;

  return (
    <section
      id="bilingual-audio-parity"
      aria-labelledby="bilingual-audio-parity-heading"
      className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 sm:p-6 space-y-6 scroll-mt-24 min-w-0"
    >
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
        <div className="space-y-1 min-w-0">
          <h2
            id="bilingual-audio-parity-heading"
            className="font-display text-xl font-bold text-[var(--ink-primary)] flex items-start gap-2"
          >
            <Accessibility className="w-5 h-5 mt-1 text-[var(--accent-burgundy)] shrink-0" aria-hidden="true" />
            <span className="break-words">{t(lang, COPY.heading)}</span>
          </h2>
          <p className="text-xs sm:text-sm text-[var(--ink-secondary)] break-words">{t(lang, COPY.intro)}</p>
        </div>
        <div className="flex flex-wrap gap-1.5 shrink-0">
          <span className="px-2.5 py-1 text-[11px] font-semibold border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--ink-primary)]">
            EXTERNAL TTS: DISABLED
          </span>
          <span className="px-2.5 py-1 text-[11px] font-semibold border border-[var(--accent-burgundy)] bg-[var(--accent-burgundy)] text-[#FBF7F0]">
            FILING-READY: FALSE
          </span>
        </div>
      </div>

      {/* 1. Script-parity scorecard */}
      <div className="space-y-3" data-testid="phase52-scorecard">
        <h3 className="font-display text-base font-bold text-[var(--ink-primary)] flex items-center gap-2">
          <Languages className="w-4 h-4 text-[var(--accent-burgundy)] shrink-0" aria-hidden="true" />
          <span>{t(lang, COPY.scorecard)}</span>
        </h3>
        <div className="grid grid-cols-2 gap-3">
          <div className="border border-[var(--border-ornamental)] bg-[var(--bg-canvas)] p-3">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-secondary)]">Gurmukhi (PA) overall</p>
            <p className="font-display text-2xl font-bold text-[var(--accent-burgundy)]" data-testid="phase52-overall-pa">
              {report.overallGurmukhiParityPercent}%
            </p>
          </div>
          <div className="border border-[var(--border-ornamental)] bg-[var(--bg-canvas)] p-3">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-secondary)]">Devanagari (HI) overall</p>
            <p className="font-display text-2xl font-bold text-[var(--accent-burgundy)]" data-testid="phase52-overall-hi">
              {report.overallDevanagariParityPercent}%
            </p>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs border border-[var(--border-hairline)]">
            <caption className="sr-only">Phase 52 script parity by academy module</caption>
            <thead className="bg-[var(--bg-subtle)] text-[var(--ink-primary)]">
              <tr>
                <th scope="col" className="text-left p-2 border-b border-[var(--border-hairline)]">Module</th>
                <th scope="col" className="text-right p-2 border-b border-[var(--border-hairline)]">Fields</th>
                <th scope="col" className="text-right p-2 border-b border-[var(--border-hairline)]">Gurmukhi</th>
                <th scope="col" className="text-right p-2 border-b border-[var(--border-hairline)]">Devanagari</th>
              </tr>
            </thead>
            <tbody>
              {report.modules.map((mod) => (
                <tr key={mod.moduleId} className="border-b border-[var(--border-hairline)]" data-testid={'phase52-module-' + mod.moduleId}>
                  <th scope="row" className="text-left p-2 font-medium text-[var(--ink-primary)]">
                    {mod.label}
                    <span className="block text-[10px] font-normal text-[var(--ink-secondary)] break-words">{mod.notes}</span>
                  </th>
                  <td className="text-right p-2">{mod.totalFields}</td>
                  <td className="text-right p-2">
                    {mod.gurmukhiParityPercent}% ({mod.gurmukhiFields}/{mod.totalFields})
                  </td>
                  <td className="text-right p-2">
                    {mod.devanagariParityPercent}% ({mod.devanagariFields}/{mod.totalFields})
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex flex-wrap gap-1.5" aria-label="Statutory correspondence badges">
          {CORRESPONDENCE_ORDER.map((cat) => (
            <span
              key={cat}
              className="text-[11px] font-semibold px-2 py-0.5 border border-[var(--border-ornamental)] bg-[var(--bg-subtle)] text-[var(--accent-burgundy)]"
              data-testid={'phase52-correspondence-' + cat}
            >
              {cat} · {lang === 'bilingual'
                ? CORRESPONDENCE_BADGE_LABELS[cat].en + ' / ' + CORRESPONDENCE_BADGE_LABELS[cat].pa
                : CORRESPONDENCE_BADGE_LABELS[cat][badgeLang]}{' '}
              ({report.correspondenceCounts[cat]})
            </span>
          ))}
        </div>
      </div>

      {/* 2. Narration studio */}
      <div className="space-y-4 border-t border-[var(--border-hairline)] pt-4" data-testid="phase52-studio">
        <h3 className="font-display text-base font-bold text-[var(--ink-primary)] flex items-center gap-2">
          <Volume2 className="w-4 h-4 text-[var(--accent-burgundy)] shrink-0" aria-hidden="true" />
          <span>{t(lang, COPY.studio)}</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="space-y-1 min-w-0">
            <label htmlFor="phase52-item-select" className="block text-xs font-semibold text-[var(--ink-primary)]">
              {t(lang, COPY.selectItem)}
            </label>
            <select
              id="phase52-item-select"
              value={selectedId}
              onChange={(e) => {
                setSelectedId(e.target.value);
                setSheetText(null);
              }}
              className="w-full max-w-full px-2 py-2 text-xs border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-burgundy)]"
            >
              <optgroup label="Statutory comparisons (Phase 41)">
                {items
                  .filter((i) => i.kind === 'statutory_mapping')
                  .map((i) => (
                    <option key={i.id} value={i.id}>
                      {i.title.en}
                    </option>
                  ))}
              </optgroup>
              <optgroup label="Bilingual legal terms (Phase 47–48)">
                {items
                  .filter((i) => i.kind === 'bilingual_legal_term')
                  .map((i) => (
                    <option key={i.id} value={i.id}>
                      {i.title.en}
                    </option>
                  ))}
              </optgroup>
            </select>
          </div>
          <div className="space-y-1">
            <span className="block text-xs font-semibold text-[var(--ink-primary)]">{t(lang, COPY.narrationLocale)}</span>
            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Narration language">
              {LOCALE_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setLocale(opt.id)}
                  aria-pressed={locale === opt.id}
                  data-testid={'phase52-locale-' + opt.id}
                  className={
                    'px-2.5 py-1.5 text-xs font-semibold border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-burgundy)] ' +
                    (locale === opt.id
                      ? 'bg-[var(--accent-burgundy)] text-[#FBF7F0] border-[var(--accent-burgundy)]'
                      : 'bg-[var(--bg-canvas)] text-[var(--ink-primary)] border-[var(--border-hairline)] hover:bg-[var(--bg-subtle)]')
                  }
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {selectedItem && (
          <div className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3 space-y-2 min-w-0" data-testid="phase52-narration-view">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-secondary)]">
                {t(lang, COPY.correspondence)}:
              </span>
              {selectedItem.correspondence.length === 0 && (
                <span className="text-[11px] text-[var(--ink-secondary)]">—</span>
              )}
              {selectedItem.correspondence.map((cat) => (
                <span
                  key={cat}
                  className="text-[11px] font-semibold px-2 py-0.5 border border-[var(--border-ornamental)] bg-[var(--bg-surface)] text-[var(--accent-burgundy)]"
                  data-testid="phase52-item-correspondence"
                >
                  {cat} · {CORRESPONDENCE_BADGE_LABELS[cat][badgeLang]}
                </span>
              ))}
              <span className="text-[11px] font-semibold px-2 py-0.5 border border-[var(--border-hairline)] text-[var(--ink-secondary)]">
                {selectedItem.editorialStage} · unverified draft
              </span>
            </div>
            <p className="text-sm font-semibold text-[var(--ink-primary)] break-words">
              {locale === 'en-pa'
                ? selectedItem.title.en + ' · ' + selectedItem.title.pa
                : selectedItem.title[displayLang]}
            </p>
            {locale === 'en-pa' && (
              <p lang="pa" className="text-xs sm:text-sm text-[var(--ink-secondary)] break-words">
                {selectedItem.title.pa}
              </p>
            )}
            <div className="space-y-1.5">
              {narration.segments.map((seg, idx) => (
                <p
                  key={seg.lang + idx}
                  lang={seg.lang.split('-')[0]}
                  className="text-xs sm:text-sm text-[var(--ink-primary)] break-words"
                  data-testid={'phase52-segment-' + seg.lang}
                >
                  <span className="font-semibold text-[var(--ink-secondary)]">[{seg.lang}] </span>
                  {seg.text}
                </p>
              ))}
            </div>
            <ReadAloudButton segments={narration.segments} label="selected narration" testId="phase52-read-aloud" />
            <p className="text-[11px] text-[var(--ink-secondary)] break-words">{narration.speechSynthesisGuidance}</p>
          </div>
        )}

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleCompileSheet}
            data-testid="phase52-compile-sheet"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold border border-[var(--accent-burgundy)] bg-[var(--accent-burgundy)] text-[#FBF7F0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-burgundy)] focus-visible:ring-offset-1"
          >
            <FileText className="w-3.5 h-3.5" aria-hidden="true" />
            {t(lang, COPY.compile)}
          </button>
          <button
            type="button"
            onClick={handleLockTest}
            data-testid="phase52-lock-test"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-burgundy)]"
          >
            <Lock className="w-3.5 h-3.5 text-[var(--accent-burgundy)]" aria-hidden="true" />
            {t(lang, COPY.lockTest)}
          </button>
          {sheetText && (
            <button
              type="button"
              onClick={() => window.print()}
              data-testid="phase52-print-sheet"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-burgundy)]"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              Print
            </button>
          )}
        </div>

        <p aria-live="polite" className="text-xs text-[var(--ink-secondary)] break-words" data-testid="phase52-lock-result">
          {lockMessage ?? ''}
        </p>
        {sheetMessage && (
          <p aria-live="polite" className="text-xs text-[var(--ink-secondary)] break-words" data-testid="phase52-sheet-message">
            {sheetMessage}
          </p>
        )}
        {sheetText && (
          <pre
            data-testid="phase52-study-sheet"
            className="p-4 text-xs font-mono bg-[var(--bg-canvas)] border border-[var(--border-hairline)] text-[var(--ink-primary)] whitespace-pre-wrap break-words overflow-x-auto"
          >
            {sheetText}
          </pre>
        )}
      </div>

      <div className="flex items-start gap-2 p-3 border-l-2 border-[var(--accent-burgundy)] bg-[var(--bg-subtle)] text-xs text-[var(--ink-primary)]">
        <ShieldAlert className="w-4 h-4 mt-0.5 text-[var(--accent-burgundy)] shrink-0" aria-hidden="true" />
        <p className="break-words">
          Hard locks: externalTtsEnabled: {String(BILINGUAL_AUDIO_PARITY_POLICY.externalTtsEnabled)} · paidAiEnabled:{' '}
          {String(BILINGUAL_AUDIO_PARITY_POLICY.paidAiEnabled)} · goodLawAllowed:{' '}
          {String(BILINGUAL_AUDIO_PARITY_POLICY.goodLawAllowed)} · filingReady: {String(BILINGUAL_AUDIO_PARITY_POLICY.filingReady)} ·
          confidential client notes in unencrypted localStorage: blocked. Script parity is a coverage measure, not legal
          verification; native-language legal review by the Sole Owner remains pending.{' '}
          <Link href="/law-comparison" className="underline text-[var(--accent-burgundy)]">
            Open statutory comparison
          </Link>
        </p>
      </div>
    </section>
  );
}
