import {
  STATUTORY_CORRESPONDENCE_CATEGORIES,
  type OfflineStorageRecordType,
  type StatutoryCorrespondenceCategory,
  type BriefExportReadiness,
} from '@/lib/legal-verification';
import {
  buildNonFilingReadyExportText,
  evaluateClientStorageWrite,
  type ClientStorageDataKind,
} from '@/lib/storage-privacy-guard';
import { getGroupedNavigation, type LanguageCode } from '@/lib/navigation-groups';
import {
  CORRESPONDENCE_BADGE_LABELS,
  STATUTORY_MAPPINGS,
  type LocalizedField,
} from '@/lib/statutory-comparison';
import { BILINGUAL_LEGAL_LEXICON } from '@/lib/legal-digests-bilingual';
import { PUNJAB_PRACTICE_BULLETINS } from '@/lib/punjab-practice-bulletin';

/**
 * Phase 52 — Full Bilingual Punjabi (Gurmukhi) / Hindi (Devanagari) & Audio Accessibility Parity
 * Deterministic, fully local: Unicode script audit across existing academy modules and
 * local browser speechSynthesis narration scripts. Zero external TTS / paid AI / payments.
 */

export const BILINGUAL_AUDIO_PARITY_POLICY = Object.freeze({
  externalTtsEnabled: false as const,
  paidAiEnabled: false as const,
  paymentProcessingEnabled: false as const,
  goodLawAllowed: false as const,
  filingReady: false as const,
  unencryptedClientNotesAllowed: false as const,
  localBrowserSpeechSynthesisOnly: true as const,
});

export const SUPPORTED_NARRATION_LOCALES = ['en-IN', 'pa-IN', 'hi-IN', 'en-pa'] as const;
export type NarrationLocale = (typeof SUPPORTED_NARRATION_LOCALES)[number];
export type SpeechLang = 'en-IN' | 'pa-IN' | 'hi-IN';

export const MIN_SPEECH_RATE = 0.75;
export const MAX_SPEECH_RATE = 1.5;

export const SPEECH_SYNTHESIS_GUIDANCE =
  'Local-only: playback uses the browser window.speechSynthesis (Web Speech API) with voices installed on the device. No external TTS API, paid AI, or network audio request is made. If a pa-IN / hi-IN voice is unavailable, the browser falls back to its default voice or the text remains readable on screen.';

const GURMUKHI_RE = /\p{Script=Gurmukhi}/u;
const DEVANAGARI_RE = /\p{Script=Devanagari}/u;

export function hasGurmukhiScript(text: unknown): boolean {
  return typeof text === 'string' && GURMUKHI_RE.test(text);
}

export function hasDevanagariScript(text: unknown): boolean {
  return typeof text === 'string' && DEVANAGARI_RE.test(text);
}

export function clampSpeechRate(rate: unknown): number {
  const n = typeof rate === 'number' ? rate : typeof rate === 'string' && rate.trim() !== '' ? Number(rate) : NaN;
  if (!Number.isFinite(n)) return 1;
  return Math.min(MAX_SPEECH_RATE, Math.max(MIN_SPEECH_RATE, Math.round(n * 100) / 100));
}

// ---------------------------------------------------------------------------
// Script-parity auditor
// ---------------------------------------------------------------------------

export type ParityModuleId =
  | 'navigation-groups'
  | 'statutory-comparisons'
  | 'bilingual-legal-terms'
  | 'punjab-practice-bulletins';

export interface ScriptParityModuleResult {
  moduleId: ParityModuleId;
  label: string;
  source: string;
  totalFields: number;
  gurmukhiFields: number;
  devanagariFields: number;
  gurmukhiParityPercent: number;
  devanagariParityPercent: number;
  missingGurmukhi: string[];
  missingDevanagari: string[];
  notes: string;
}

export interface BilingualParityReport {
  phase: 52;
  generatedDeterministically: true;
  modules: ScriptParityModuleResult[];
  totalFields: number;
  overallGurmukhiParityPercent: number;
  overallDevanagariParityPercent: number;
  correspondenceBadges: Record<StatutoryCorrespondenceCategory, LocalizedField>;
  correspondenceCounts: Record<StatutoryCorrespondenceCategory, number>;
  policy: typeof BILINGUAL_AUDIO_PARITY_POLICY;
}

interface AuditedField {
  path: string;
  pa: string;
  hi: string;
}

function isLocalizedRecord(value: unknown): value is { en: unknown; pa: unknown; hi: unknown } {
  return (
    typeof value === 'object' &&
    value !== null &&
    !Array.isArray(value) &&
    'en' in value &&
    'pa' in value &&
    'hi' in value
  );
}

function collectLocalizedFields(value: unknown, path: string, out: AuditedField[]): void {
  if (Array.isArray(value)) {
    value.forEach((item, idx) => collectLocalizedFields(item, path + '[' + idx + ']', out));
    return;
  }
  if (typeof value !== 'object' || value === null) return;
  if (isLocalizedRecord(value)) {
    out.push({
      path,
      pa: typeof value.pa === 'string' ? value.pa : '',
      hi: typeof value.hi === 'string' ? value.hi : '',
    });
  }
  for (const [key, child] of Object.entries(value as Record<string, unknown>)) {
    if (isLocalizedRecord(value) && (key === 'en' || key === 'pa' || key === 'hi')) continue;
    collectLocalizedFields(child, path + '.' + key, out);
  }
}

function pct(part: number, total: number): number {
  if (total === 0) return 0;
  return Math.round((part / total) * 1000) / 10;
}

function summarizeModule(
  moduleId: ParityModuleId,
  label: string,
  source: string,
  fields: AuditedField[],
  notes: string
): ScriptParityModuleResult {
  const missingGurmukhi = fields.filter((f) => !hasGurmukhiScript(f.pa)).map((f) => f.path);
  const missingDevanagari = fields.filter((f) => !hasDevanagariScript(f.hi)).map((f) => f.path);
  return {
    moduleId,
    label,
    source,
    totalFields: fields.length,
    gurmukhiFields: fields.length - missingGurmukhi.length,
    devanagariFields: fields.length - missingDevanagari.length,
    gurmukhiParityPercent: pct(fields.length - missingGurmukhi.length, fields.length),
    devanagariParityPercent: pct(fields.length - missingDevanagari.length, fields.length),
    missingGurmukhi: missingGurmukhi.slice(0, 12),
    missingDevanagari: missingDevanagari.slice(0, 12),
    notes,
  };
}

function auditNavigation(): ScriptParityModuleResult {
  const fields: AuditedField[] = [];
  const pa = getGroupedNavigation('pa' as LanguageCode);
  const hi = getGroupedNavigation('hi' as LanguageCode);
  let englishOnlyItemLabels = 0;
  pa.forEach((group, gi) => {
    const hiGroup = hi[gi];
    fields.push({ path: 'group[' + group.id + '].title', pa: group.title, hi: hiGroup?.title ?? '' });
    fields.push({
      path: 'group[' + group.id + '].description',
      pa: group.description,
      hi: hiGroup?.description ?? '',
    });
    group.items.forEach((item, ii) => {
      const hiItem = hiGroup?.items[ii];
      fields.push({ path: 'item[' + item.href + '].label', pa: item.label, hi: hiItem?.label ?? '' });
      fields.push({
        path: 'item[' + item.href + '].mobileLabel',
        pa: item.mobileLabel,
        hi: hiItem?.mobileLabel ?? '',
      });
      if (!hasGurmukhiScript(item.label) && !hasGurmukhiScript(item.mobileLabel)) englishOnlyItemLabels += 1;
    });
  });
  return summarizeModule(
    'navigation-groups',
    'Grouped Navigation (DesktopSidebar & MobileNavigation)',
    'lib/navigation-groups.ts · getGroupedNavigation',
    fields,
    englishOnlyItemLabels + ' navigation item label(s) remain English-only in PA/HI modes (group headings are localized).'
  );
}

export function evaluateBilingualParityReport(): BilingualParityReport {
  const statutory: AuditedField[] = [];
  collectLocalizedFields(STATUTORY_MAPPINGS, 'STATUTORY_MAPPINGS', statutory);

  const terms: AuditedField[] = [];
  collectLocalizedFields(BILINGUAL_LEGAL_LEXICON, 'BILINGUAL_LEGAL_LEXICON', terms);
  BILINGUAL_LEGAL_LEXICON.forEach((entry, idx) => {
    terms.push({
      path: 'BILINGUAL_LEGAL_LEXICON[' + idx + '].punjabiGurmukhi|hindiDevanagari',
      pa: entry.punjabiGurmukhi,
      hi: entry.hindiDevanagari,
    });
  });

  const bulletins: AuditedField[] = [];
  collectLocalizedFields(PUNJAB_PRACTICE_BULLETINS, 'PUNJAB_PRACTICE_BULLETINS', bulletins);

  const modules: ScriptParityModuleResult[] = [
    auditNavigation(),
    summarizeModule(
      'statutory-comparisons',
      'Statutory Comparisons (IPC/CrPC/IEA ↔ BNS/BNSS/BSA)',
      'lib/statutory-comparison.ts · STATUTORY_MAPPINGS',
      statutory,
      'Phase 41 statutory mapping localized fields.'
    ),
    summarizeModule(
      'bilingual-legal-terms',
      'Bilingual Legal Terms (Punjabi-English-Hindi Lexicon)',
      'lib/legal-digests-bilingual.ts · BILINGUAL_LEGAL_LEXICON',
      terms,
      'Phase 47–48 courtroom lexicon localized fields plus explicit Gurmukhi/Devanagari term columns.'
    ),
    summarizeModule(
      'punjab-practice-bulletins',
      'Punjab Practice Bulletins',
      'lib/punjab-practice-bulletin.ts · PUNJAB_PRACTICE_BULLETINS',
      bulletins,
      'Phase 49 practice bulletin localized fields.'
    ),
  ];

  const totalFields = modules.reduce((sum, m) => sum + m.totalFields, 0);
  const gurmukhiFields = modules.reduce((sum, m) => sum + m.gurmukhiFields, 0);
  const devanagariFields = modules.reduce((sum, m) => sum + m.devanagariFields, 0);

  const correspondenceCounts = Object.fromEntries(
    STATUTORY_CORRESPONDENCE_CATEGORIES.map((c) => [c, 0])
  ) as Record<StatutoryCorrespondenceCategory, number>;
  for (const mapping of STATUTORY_MAPPINGS) {
    correspondenceCounts[mapping.correspondence] += 1;
  }
  for (const bulletin of PUNJAB_PRACTICE_BULLETINS) {
    for (const entry of bulletin.entries) {
      correspondenceCounts[entry.statutoryCorrespondence] += 1;
    }
  }

  return {
    phase: 52,
    generatedDeterministically: true,
    modules,
    totalFields,
    overallGurmukhiParityPercent: pct(gurmukhiFields, totalFields),
    overallDevanagariParityPercent: pct(devanagariFields, totalFields),
    correspondenceBadges: CORRESPONDENCE_BADGE_LABELS,
    correspondenceCounts,
    policy: BILINGUAL_AUDIO_PARITY_POLICY,
  };
}

// ---------------------------------------------------------------------------
// Narration items & local narration payload
// ---------------------------------------------------------------------------

export type NarrationItemKind = 'statutory_mapping' | 'bilingual_legal_term';

export interface NarrationItem {
  id: string;
  kind: NarrationItemKind;
  title: LocalizedField;
  body: LocalizedField;
  correspondence: StatutoryCorrespondenceCategory[];
  correspondenceBadge: LocalizedField | null;
  editorialStage: string;
}

function mappingLabel(mappingId: string): string {
  const mapping = STATUTORY_MAPPINGS.find((m) => m.id === mappingId);
  if (!mapping) return mappingId;
  const legacy = mapping.legacyProvisions.map((p) => p.label).join(', ') || 'New';
  const next = mapping.newProvisions.map((p) => p.label).join(', ') || 'Repealed';
  return legacy + ' ↔ ' + next;
}

export function listNarrationItems(): NarrationItem[] {
  const statutory: NarrationItem[] = STATUTORY_MAPPINGS.map((mapping) => ({
    id: 'stat:' + mapping.id,
    kind: 'statutory_mapping' as const,
    title: {
      en: mappingLabel(mapping.id) + ' — ' + mapping.title.en,
      pa: mappingLabel(mapping.id) + ' — ' + mapping.title.pa,
      hi: mappingLabel(mapping.id) + ' — ' + mapping.title.hi,
    },
    body: mapping.substantiveChange,
    correspondence: [mapping.correspondence],
    correspondenceBadge: CORRESPONDENCE_BADGE_LABELS[mapping.correspondence],
    editorialStage: mapping.editorialStage,
  }));

  const terms: NarrationItem[] = BILINGUAL_LEGAL_LEXICON.map((entry) => {
    const linked = entry.linkedStatutoryMappingIds
      .map((id) => STATUTORY_MAPPINGS.find((m) => m.id === id))
      .filter((m): m is (typeof STATUTORY_MAPPINGS)[number] => Boolean(m));
    const correspondence = Array.from(new Set(linked.map((m) => m.correspondence)));
    return {
      id: 'term:' + entry.id,
      kind: 'bilingual_legal_term' as const,
      title: {
        en: entry.term.en,
        pa: entry.punjabiGurmukhi || entry.term.pa,
        hi: entry.hindiDevanagari || entry.term.hi,
      },
      body: {
        en: entry.meaning.en + ' ' + entry.courtroomUsageNote.en,
        pa: entry.meaning.pa + ' ' + entry.courtroomUsageNote.pa,
        hi: entry.meaning.hi + ' ' + entry.courtroomUsageNote.hi,
      },
      correspondence,
      correspondenceBadge: correspondence.length > 0 ? CORRESPONDENCE_BADGE_LABELS[correspondence[0]] : null,
      editorialStage: entry.editorialStage,
    };
  });

  return [...statutory, ...terms];
}

export interface NarrationSegment {
  lang: SpeechLang;
  text: string;
}

export interface AccessibleNarrationPayload {
  ok: boolean;
  errors: string[];
  itemId: string;
  itemKind: NarrationItemKind | null;
  locale: NarrationLocale;
  title: string;
  script: string;
  segments: NarrationSegment[];
  speechRate: number;
  correspondence: StatutoryCorrespondenceCategory[];
  correspondenceBadge: LocalizedField | null;
  engine: 'browser-speechSynthesis';
  localOnly: true;
  speechSynthesisGuidance: string;
  externalTtsEnabled: false;
  paidAiEnabled: false;
  paymentProcessingEnabled: false;
  goodLawAllowed: false;
  filingReady: false;
}

function normalizeLocale(locale: unknown): NarrationLocale {
  if (typeof locale === 'string' && (SUPPORTED_NARRATION_LOCALES as readonly string[]).includes(locale)) {
    return locale as NarrationLocale;
  }
  if (locale === 'en' || locale === 'bilingual') return locale === 'en' ? 'en-IN' : 'en-pa';
  if (locale === 'pa') return 'pa-IN';
  if (locale === 'hi') return 'hi-IN';
  return 'en-IN';
}

const NARRATION_DISCLAIMER: LocalizedField = {
  en: 'Educational study narration only. Not legal advice and not ready for court filing.',
  pa: 'ਸਿਰਫ਼ ਵਿਦਿਅਕ ਅਧਿਐਨ ਸੁਣਾਉਣੀ। ਇਹ ਕਾਨੂੰਨੀ ਸਲਾਹ ਨਹੀਂ ਅਤੇ ਅਦਾਲਤ ਵਿੱਚ ਦਾਇਰ ਕਰਨ ਲਈ ਤਿਆਰ ਨਹੀਂ।',
  hi: 'केवल शैक्षिक अध्ययन वाचन। यह कानूनी सलाह नहीं है और न्यायालय में दाखिल करने के लिए तैयार नहीं है।',
};

export function buildAccessibleNarrationPayload(input: {
  itemId: string;
  locale?: unknown;
  rate?: unknown;
}): AccessibleNarrationPayload {
  const locale = normalizeLocale(input.locale);
  const speechRate = clampSpeechRate(input.rate);
  const item = listNarrationItems().find((i) => i.id === input.itemId);
  const base = {
    itemId: String(input.itemId ?? ''),
    locale,
    speechRate,
    engine: 'browser-speechSynthesis' as const,
    localOnly: true as const,
    speechSynthesisGuidance: SPEECH_SYNTHESIS_GUIDANCE,
    externalTtsEnabled: false as const,
    paidAiEnabled: false as const,
    paymentProcessingEnabled: false as const,
    goodLawAllowed: false as const,
    filingReady: false as const,
  };
  if (!item) {
    return {
      ...base,
      ok: false,
      errors: ['Unknown narration item "' + String(input.itemId ?? '') + '".'],
      itemKind: null,
      title: '',
      script: '',
      segments: [],
      correspondence: [],
      correspondenceBadge: null,
    };
  }

  const badgeText = item.correspondence
    .map((c) => c)
    .join(', ');
  const enText = item.title.en + '. ' + item.body.en + (badgeText ? ' Statutory correspondence: ' + badgeText + '.' : '') + ' ' + NARRATION_DISCLAIMER.en;
  const paText = item.title.pa + '। ' + item.body.pa + ' ' + NARRATION_DISCLAIMER.pa;
  const hiText = item.title.hi + '। ' + item.body.hi + ' ' + NARRATION_DISCLAIMER.hi;

  let segments: NarrationSegment[];
  let title: string;
  if (locale === 'pa-IN') {
    segments = [{ lang: 'pa-IN', text: paText }];
    title = item.title.pa;
  } else if (locale === 'hi-IN') {
    segments = [{ lang: 'hi-IN', text: hiText }];
    title = item.title.hi;
  } else if (locale === 'en-pa') {
    segments = [
      { lang: 'en-IN', text: enText },
      { lang: 'pa-IN', text: paText },
    ];
    title = item.title.en + ' · ' + item.title.pa;
  } else {
    segments = [{ lang: 'en-IN', text: enText }];
    title = item.title.en;
  }

  return {
    ...base,
    ok: true,
    errors: [],
    itemKind: item.kind,
    title,
    script: segments.map((s) => s.text).join(' '),
    segments,
    correspondence: item.correspondence,
    correspondenceBadge: item.correspondenceBadge,
  };
}

// ---------------------------------------------------------------------------
// Safety validation (reuses legal-verification & storage-privacy-guard)
// ---------------------------------------------------------------------------

export interface BilingualAudioValidationResult {
  ok: boolean;
  errors: string[];
  storageDecision: { allowed: boolean; reason: string } | null;
  filingReady: false;
}

const STORAGE_KINDS: readonly ClientStorageDataKind[] = [
  'ui_preference',
  'bookmark_metadata',
  'client_note',
  'case_file_note',
];

function findGoodLaw(value: unknown, depth = 0): boolean {
  if (depth > 4 || value === null || value === undefined) return false;
  if (typeof value === 'string') return value.trim().toLowerCase() === 'good_law';
  if (Array.isArray(value)) return value.some((v) => findGoodLaw(v, depth + 1));
  if (typeof value === 'object') {
    return Object.entries(value as Record<string, unknown>).some(
      ([k, v]) => k === 'good_law' || k === 'goodLaw' ? v !== false : findGoodLaw(v, depth + 1)
    );
  }
  return false;
}

export function validateBilingualAudioRequest(raw: unknown): BilingualAudioValidationResult {
  const errors: string[] = [];
  let storageDecision: { allowed: boolean; reason: string } | null = null;
  if (typeof raw !== 'object' || raw === null || Array.isArray(raw)) {
    return { ok: false, errors: ['Request body must be a JSON object.'], storageDecision, filingReady: false };
  }
  const body = raw as Record<string, unknown>;

  if (body.externalTtsEnabled === true) errors.push('externalTtsEnabled: true is forbidden. Narration is local browser speechSynthesis only.');
  if (body.paidAiEnabled === true) errors.push('paidAiEnabled: true is forbidden. Paid AI providers are hard-disabled.');
  if (body.paymentProcessingEnabled === true) errors.push('paymentProcessingEnabled: true is forbidden. Live payments are disabled.');
  if (body.filingReady === true) errors.push('filingReady: true is forbidden. Generated study material requires independent advocate verification.');
  if (findGoodLaw(body)) errors.push('good_law classification is forbidden; absent negative treatment never establishes good law.');

  if (body.action === 'validate_storage') {
    const rawKind = typeof body.dataKind === 'string' ? body.dataKind : typeof body.recordType === 'string' ? body.recordType : 'ui_preference';
    let dataKind: ClientStorageDataKind;
    if ((STORAGE_KINDS as readonly string[]).includes(rawKind)) {
      dataKind = rawKind as ClientStorageDataKind;
    } else if ((['public_bookmark', 'folder_id'] as OfflineStorageRecordType[]).includes(rawKind as OfflineStorageRecordType)) {
      dataKind = 'bookmark_metadata';
    } else {
      dataKind = 'client_note';
      errors.push('Unknown storage record type "' + rawKind + '" is treated as sensitive and blocked.');
    }
    storageDecision = evaluateClientStorageWrite({
      key: typeof body.key === 'string' ? body.key : 'clpa-bilingual-audio-pref',
      value: typeof body.value === 'string' ? body.value : '',
      dataKind,
      isEncrypted: body.isEncrypted === true,
    });
    if (!storageDecision.allowed) errors.push(storageDecision.reason);
    if (body.containsConfidentialClientData === true && body.isEncrypted !== true) {
      errors.push('Confidential client data must never be persisted to unencrypted localStorage.');
    }
  }

  return { ok: errors.length === 0, errors: Array.from(new Set(errors)), storageDecision, filingReady: false };
}

// ---------------------------------------------------------------------------
// Printable study sheet
// ---------------------------------------------------------------------------

export interface BilingualAudioStudySheet {
  ok: boolean;
  errors: string[];
  itemId: string;
  locale: NarrationLocale;
  text: string;
  filingReady: false;
  readiness: BriefExportReadiness;
  externalTtsEnabled: false;
  paidAiEnabled: false;
}

export function compileBilingualAudioStudySheet(input: {
  itemId: string;
  locale?: unknown;
}): BilingualAudioStudySheet {
  const locale = normalizeLocale(input.locale);
  const item = listNarrationItems().find((i) => i.id === input.itemId);
  const emptyReadiness = buildNonFilingReadyExportText({ itemId: 'none', title: 'none', body: '' }).readiness;
  if (!item) {
    return {
      ok: false,
      errors: ['Unknown narration item "' + String(input.itemId ?? '') + '".'],
      itemId: String(input.itemId ?? ''),
      locale,
      text: '',
      filingReady: false,
      readiness: emptyReadiness,
      externalTtsEnabled: false,
      paidAiEnabled: false,
    };
  }
  const narration = buildAccessibleNarrationPayload({ itemId: item.id, locale });
  const correspondenceLines = item.correspondence.length
    ? item.correspondence.map((c) => {
        const badge = CORRESPONDENCE_BADGE_LABELS[c];
        return '  - ' + c + ': ' + badge.en + ' | ' + badge.pa + ' | ' + badge.hi;
      })
    : ['  - (no linked statutory correspondence)'];

  const body = [
    'PHASE 52 · BILINGUAL & AUDIO ACCESSIBILITY STUDY SHEET · DRAFT · SYNTHETIC DEMO',
    'FILING-READY: FALSE',
    'Item: ' + item.id + ' (' + item.kind + ') · Editorial stage: ' + item.editorialStage,
    'Narration locale: ' + locale + ' · Engine: local browser speechSynthesis · External TTS: disabled',
    '',
    'EN: ' + item.title.en,
    'PA (Gurmukhi): ' + item.title.pa,
    'HI (Devanagari): ' + item.title.hi,
    '',
    'EN: ' + item.body.en,
    'PA: ' + item.body.pa,
    'HI: ' + item.body.hi,
    '',
    'STATUTORY CORRESPONDENCE (equivalent / partial_correspondence / newly_introduced / repealed):',
    ...correspondenceLines,
    '',
    'READ-ALOUD SCRIPT (' + locale + '):',
    ...narration.segments.map((s) => '  [' + s.lang + '] ' + s.text),
  ].join('\n');

  const compiled = buildNonFilingReadyExportText({
    itemId: item.id,
    title: 'Phase 52 Bilingual Audio Study Sheet — ' + item.title.en,
    body,
    editorialStage: 'draft',
  });

  return {
    ok: true,
    errors: [],
    itemId: item.id,
    locale,
    text: 'FILING-READY: FALSE\n' + compiled.text,
    filingReady: false,
    readiness: compiled.readiness,
    externalTtsEnabled: false,
    paidAiEnabled: false,
  };
}
