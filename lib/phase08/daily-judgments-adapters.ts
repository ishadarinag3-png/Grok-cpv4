import { ACADEMY_COURSE_CATALOG as ACADEMY_COURSES } from '@/lib/course-catalog';
import type { JudgmentDocumentClass } from '@/lib/legal-data-types';
import { sanitizeFirestoreId } from '@/lib/governance';

export type AdapterExecutionMode = 'link_manual' | 'official_feed' | 'manual_manifest';
export type AdapterHealthStatus = 'healthy' | 'degraded' | 'offline' | 'circuit_open';
export type AdapterCircuitState = 'closed' | 'half_open' | 'open';
export type CourtDeskTabKey = 'all' | 'sci' | 'phhc' | 'sangrur' | 'statutes';
export type IntakeReviewStatus =
  | 'staged_pending_review'
  | 'revision_queued'
  | 'duplicate_skipped'
  | 'approved_published'
  | 'rejected'
  | 'withdrawn';

export interface OfficialCourtAdapter {
  adapterId: string;
  tabKey: Exclude<CourtDeskTabKey, 'all'>;
  courtCode: string;
  courtName: string;
  shortLabel: string;
  jurisdiction: string;
  baseUrl: string;
  directSearchUrl: string;
  directSearchLabel: string;
  documentClasses: JudgmentDocumentClass[];
  mode: AdapterExecutionMode;
  enabled: boolean;
  allowAutomation: boolean;
  healthStatus: AdapterHealthStatus;
  circuitState: AdapterCircuitState;
  lastAttemptAt: string;
  lastSuccessAt: string;
  consecutiveFailures: number;
  maxRetries: number;
  lookbackDays: number;
  scopeNote: string;
  neverAssumeEmptyNotice: string;
}

export interface PublicCourtStatusRecord {
  adapterId: string;
  tabKey: Exclude<CourtDeskTabKey, 'all'>;
  courtName: string;
  jurisdiction: string;
  portalUrl: string;
  directSearchUrl: string;
  directSearchLabel: string;
  mode: AdapterExecutionMode;
  enabled: boolean;
  healthStatus: AdapterHealthStatus;
  lastAttemptAt: string;
  lastSuccessAt: string;
  reviewedPublishedCount: number;
  pendingReviewCount: number;
  neverAssumeEmptyNotice: string;
}

export interface NormalizedIntakePayload {
  intakeId: string;
  adapterId: string;
  tabKey: Exclude<CourtDeskTabKey, 'all'>;
  courtCode: string;
  courtName: string;
  documentClass: JudgmentDocumentClass;
  slug: string;
  caseTitle: string;
  citation: string;
  caseNumbers: string[];
  orderSeries?: string;
  bench: string;
  decisionDate: string;
  sourcePostingDate?: string;
  academyPublicationDate?: string;
  gazettePublicationDate?: string;
  commencementDate?: string;
  effectiveDate?: string;
  statutes: string[];
  headnote: string;
  headnotePa?: string;
  headnoteHi?: string;
  fullSummary: string;
  officialSourceUrl: string;
  pdfUrl?: string;
  contentHash: string;
  canonicalKey: string;
  revisionNumber: number;
  isSample: boolean;
  affectedLessonSlugs: string[];
  intakeStatus: IntakeReviewStatus;
  supersededIntakeId?: string;
  rejectionReason?: string;
  withdrawalReason?: string;
}

export interface AdapterExecutionLock {
  adapterId: string;
  holderId: string;
  acquiredAtMs: number;
  expiresAtMs: number;
}

export interface ReaderAlertSubscription {
  ownerId: string;
  optedIn: boolean;
  courtTabs: Array<Exclude<CourtDeskTabKey, 'all'>>;
  topics: string[];
  includeStatutes: boolean;
  frequency: 'daily_digest' | 'immediate_owner_verified';
}

export const APPROVED_OFFICIAL_DESTINATION_HOSTS: readonly string[] = [
  'sci.gov.in',
  'highcourtchd.gov.in',
  'ecourts.gov.in',
  'dcourts.gov.in',
  'indiacode.nic.in',
  'egazette.gov.in',
  'mha.gov.in',
  'punjab.gov.in',
  'legislative.gov.in',
];

export const OFFICIAL_COURT_DESK_TABS: ReadonlyArray<{
  id: CourtDeskTabKey;
  label: string;
  shortLabel: string;
}> = [
  { id: 'all', label: 'All Configured Courts', shortLabel: 'All Courts' },
  { id: 'sci', label: 'Supreme Court (SCI)', shortLabel: 'SCI' },
  { id: 'phhc', label: 'Punjab & Haryana HC', shortLabel: 'P&H HC' },
  { id: 'sangrur', label: 'Sangrur / Sunam Courts', shortLabel: 'Sangrur & Sunam' },
  { id: 'statutes', label: 'Statutes & Gazette', shortLabel: 'Statutes & Gazette' },
];

export const DOCUMENT_CLASS_LABELS: Record<JudgmentDocumentClass, string> = {
  judgment: 'Judgment',
  daily_order: 'Daily Order / Zimni',
  circular: 'Practice Circular',
  statutory_amendment: 'Statutory Amendment',
  commencement_notification: 'Commencement Notification',
};

export const READER_ALERT_TOPIC_OPTIONS: ReadonlyArray<{ id: string; label: string }> = [
  { id: 'bail-anticipatory', label: 'Regular & Anticipatory Bail (BNSS)' },
  { id: 'ndps-52a', label: 'NDPS Act & Sec. 52A Sampling' },
  { id: 'bnss-531-transition', label: 'Sec. 531 BNSS Transitional Law' },
  { id: 'ni-act-138', label: 'Negotiable Instruments Act s. 138' },
  { id: 'superdari-property', label: 'Superdari & Seized Property' },
  { id: 'sangrur-sunam-practice', label: 'Sangrur / Sunam Court Notices' },
];

export const OFFICIAL_COURT_ADAPTERS: readonly OfficialCourtAdapter[] = [
  {
    adapterId: 'sci-daily-judgments',
    tabKey: 'sci',
    courtCode: 'SCI',
    courtName: 'Supreme Court of India',
    shortLabel: 'Supreme Court (SCI)',
    jurisdiction: 'National Constitutional & Criminal Appellate Jurisdiction',
    baseUrl: 'https://www.sci.gov.in/',
    directSearchUrl: 'https://www.sci.gov.in/judgements-judgement-date/',
    directSearchLabel: 'Search SCI Daily Judgments by Date',
    documentClasses: ['judgment', 'daily_order', 'circular'],
    mode: 'link_manual',
    enabled: false,
    allowAutomation: false,
    healthStatus: 'healthy',
    circuitState: 'closed',
    lastAttemptAt: '',
    lastSuccessAt: '',
    consecutiveFailures: 0,
    maxRetries: 3,
    lookbackDays: 2,
    scopeNote:
      'Primary official repository for Supreme Court criminal judgments, neutral citations (INSC), and daily orders.',
    neverAssumeEmptyNotice:
      'Empty Academy intake list means no reviewed SCI entries are staged or published yet — never that the Supreme Court issued zero orders.',
  },
  {
    adapterId: 'phhc-orders-judgments',
    tabKey: 'phhc',
    courtCode: 'PHHC',
    courtName: 'Punjab and Haryana High Court, Chandigarh',
    shortLabel: 'Punjab & Haryana HC',
    jurisdiction: 'Punjab, Haryana & U.T. Chandigarh High Court',
    baseUrl: 'https://highcourtchd.gov.in/',
    directSearchUrl: 'https://highcourtchd.gov.in/?trs=judgements',
    directSearchLabel: 'Search P&H HC Judgments & Orders',
    documentClasses: ['judgment', 'daily_order', 'circular'],
    mode: 'link_manual',
    enabled: false,
    allowAutomation: false,
    healthStatus: 'healthy',
    circuitState: 'closed',
    lastAttemptAt: '',
    lastSuccessAt: '',
    consecutiveFailures: 0,
    maxRetries: 3,
    lookbackDays: 2,
    scopeNote:
      'Official CRM-M bail/quashing orders, CRA-S criminal appeals, NDPS compliance rulings, and High Court Rules circulars.',
    neverAssumeEmptyNotice:
      'Empty Academy intake list means no reviewed P&H High Court orders are staged yet — never that the High Court issued zero orders.',
  },
  {
    adapterId: 'ecourts-sangrur-sunam',
    tabKey: 'sangrur',
    courtCode: 'SANGRUR_ECOURTS',
    courtName: 'District Courts, Sangrur & Sunam (eCourts)',
    shortLabel: 'Sangrur / Sunam Courts',
    jurisdiction: 'Sangrur Sessions Division & Sunam Sub-Division, Punjab',
    baseUrl: 'https://sangrur.dcourts.gov.in/',
    directSearchUrl: 'https://ecourts.gov.in/ecourts_home/',
    directSearchLabel: 'Search eCourts CNR & Daily Orders',
    documentClasses: ['daily_order', 'circular'],
    mode: 'link_manual',
    enabled: false,
    allowAutomation: false,
    healthStatus: 'healthy',
    circuitState: 'closed',
    lastAttemptAt: '',
    lastSuccessAt: '',
    consecutiveFailures: 0,
    maxRetries: 3,
    lookbackDays: 2,
    scopeNote:
      'District court notices, judicial officer postings, and official eCourts order search links for Sangrur & Sunam.',
    neverAssumeEmptyNotice:
      'Empty Academy intake list means no verified local court circulars are staged yet — consult official eCourts or Sangrur portals directly.',
  },
  {
    adapterId: 'indiacode-central-acts',
    tabKey: 'statutes',
    courtCode: 'INDIA_CODE',
    courtName: 'India Code — Central Criminal Statutes',
    shortLabel: 'India Code Statutes',
    jurisdiction: 'Union Legislation & Consolidated Criminal Codes',
    baseUrl: 'https://www.indiacode.nic.in/',
    directSearchUrl: 'https://www.indiacode.nic.in/',
    directSearchLabel: 'Search Official Consolidated Acts',
    documentClasses: ['statutory_amendment', 'commencement_notification'],
    mode: 'link_manual',
    enabled: false,
    allowAutomation: false,
    healthStatus: 'healthy',
    circuitState: 'closed',
    lastAttemptAt: '',
    lastSuccessAt: '',
    consecutiveFailures: 0,
    maxRetries: 3,
    lookbackDays: 7,
    scopeNote:
      'Consolidated authentic text of BNS 2023, BNSS 2023, BSA 2023, NDPS Act, NI Act, and state/central amendments.',
    neverAssumeEmptyNotice:
      'Empty statutory update list means no reviewed amendment bulletins are staged yet — check India Code directly for consolidated text.',
  },
  {
    adapterId: 'egazette-india-notifications',
    tabKey: 'statutes',
    courtCode: 'EGAZETTE',
    courtName: 'eGazette of India — Commencement & Notifications',
    shortLabel: 'eGazette Notifications',
    jurisdiction: 'Gazette of India Extraordinary & Commencement Dates',
    baseUrl: 'https://egazette.gov.in/',
    directSearchUrl: 'https://egazette.gov.in/',
    directSearchLabel: 'Search Official eGazette Notifications',
    documentClasses: ['commencement_notification', 'statutory_amendment'],
    mode: 'link_manual',
    enabled: false,
    allowAutomation: false,
    healthStatus: 'healthy',
    circuitState: 'closed',
    lastAttemptAt: '',
    lastSuccessAt: '',
    consecutiveFailures: 0,
    maxRetries: 3,
    lookbackDays: 7,
    scopeNote:
      'Tracks Gazette publication dates separately from statutory commencement and effective dates.',
    neverAssumeEmptyNotice:
      'Empty Gazette intake list means no reviewed notifications are staged yet — consult eGazette of India directly.',
  },
  {
    adapterId: 'mha-bns-bnss-circulars',
    tabKey: 'statutes',
    courtCode: 'MHA_INDIA',
    courtName: 'Ministry of Home Affairs — Criminal Law Notices',
    shortLabel: 'MHA Circulars',
    jurisdiction: 'Union Ministry Criminal Procedure Notifications',
    baseUrl: 'https://www.mha.gov.in/',
    directSearchUrl: 'https://www.mha.gov.in/',
    directSearchLabel: 'Browse MHA Criminal Code Notifications',
    documentClasses: ['circular', 'commencement_notification'],
    mode: 'link_manual',
    enabled: false,
    allowAutomation: false,
    healthStatus: 'healthy',
    circuitState: 'closed',
    lastAttemptAt: '',
    lastSuccessAt: '',
    consecutiveFailures: 0,
    maxRetries: 3,
    lookbackDays: 7,
    scopeNote:
      'Official implementation circulars, statutory notifications, and transitional practice advisories.',
    neverAssumeEmptyNotice:
      'Empty circular list means no reviewed MHA notifications are staged yet — check MHA directly.',
  },
];

export function isPrivateOrLoopbackHostname(hostname: string): boolean {
  const host = hostname.trim().toLowerCase().replace(/^\[|\]$/g, '');
  if (!host) return true;
  if (
    host === 'localhost' ||
    host.endsWith('.local') ||
    host.endsWith('.internal') ||
    host.endsWith('.localhost')
  ) {
    return true;
  }

  // Literal IPv4 detection & private RFC1918/link-local/loopback checks
  const ipv4Match = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(host);
  if (ipv4Match) {
    const octets = ipv4Match.slice(1).map((v) => Number(v));
    const [a, b] = octets;
    if (octets.some((o) => o < 0 || o > 255)) return true;
    // Block ALL raw IPv4 destinations for official court SSRF defence, while classifying private ranges explicitly
    if (a === 10 || a === 127 || a === 0 || (a === 169 && b === 254) || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168)) {
      return true;
    }
    return true;
  }

  // IPv6 loopback / link-local / ULA / IPv4-mapped
  if (
    host.includes(':') &&
    (host === '::1' ||
      host === '::' ||
      host.startsWith('fe80:') ||
      host.startsWith('fc00:') ||
      host.startsWith('fd') ||
      host.includes('::ffff:'))
  ) {
    return true;
  }

  return false;
}

export function isHostAllowlisted(hostname: string): boolean {
  const normalized = hostname.trim().toLowerCase();
  return APPROVED_OFFICIAL_DESTINATION_HOSTS.some(
    (allowed) => normalized === allowed || normalized.endsWith(`.${allowed}`)
  );
}

export function verifyOfficialDestination(rawUrl: string): {
  ok: boolean;
  normalizedUrl?: string;
  hostname?: string;
  reason?: string;
} {
  const trimmed = rawUrl.trim();
  if (!trimmed || trimmed.length > 600) {
    return { ok: false, reason: 'URL is required and must be 600 characters or fewer.' };
  }

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return { ok: false, reason: 'URL could not be parsed as a valid web address.' };
  }

  if (parsed.protocol !== 'https:') {
    return {
      ok: false,
      reason: 'Only encrypted HTTPS official destinations are permitted (HTTP/file/javascript schemes rejected).',
    };
  }

  if (parsed.username || parsed.password) {
    return { ok: false, reason: 'URLs containing embedded user credentials are prohibited.' };
  }

  if (parsed.port && parsed.port !== '443') {
    return { ok: false, reason: 'Non-standard network ports are blocked on official court destinations.' };
  }

  if (isPrivateOrLoopbackHostname(parsed.hostname)) {
    return {
      ok: false,
      reason: 'Private, loopback, link-local, metadata, or raw IP destinations are blocked (SSRF protection).',
    };
  }

  if (!isHostAllowlisted(parsed.hostname)) {
    return {
      ok: false,
      reason: `Host "${parsed.hostname}" is not in the approved official Indian court/statutory registry.`,
    };
  }

  return {
    ok: true,
    normalizedUrl: parsed.toString(),
    hostname: parsed.hostname.toLowerCase(),
  };
}

export function canAutomateSourceAdapter(adapter: OfficialCourtAdapter): boolean {
  return (
    adapter.enabled === true &&
    adapter.allowAutomation === true &&
    adapter.mode !== 'link_manual' &&
    adapter.circuitState !== 'open'
  );
}

export function filterConfiguredCourtTabs(
  adapters: readonly OfficialCourtAdapter[]
): ReadonlyArray<{ id: CourtDeskTabKey; label: string; shortLabel: string }> {
  const activeTabs = new Set(adapters.map((a) => a.tabKey));
  return OFFICIAL_COURT_DESK_TABS.filter((tab) => tab.id === 'all' || activeTabs.has(tab.id));
}

export function computeIstLookbackWindow(
  referenceDate: Date = new Date(),
  lookbackDays = 2
): { fromDateIst: string; toDateIst: string; istTimestampLabel: string; midnightRolloverSafe: boolean } {
  const clampedDays = Math.max(1, Math.min(30, Math.floor(lookbackDays)));
  const istOffsetMs = 330 * 60 * 1000; // Asia/Kolkata UTC+05:30
  const istNow = new Date(referenceDate.getTime() + istOffsetMs);
  const istStart = new Date(istNow.getTime() - clampedDays * 24 * 60 * 60 * 1000);

  const fmtDate = (d: Date) =>
    `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}-${String(d.getUTCDate()).padStart(2, '0')}`;
  const fmtStamp = (d: Date) =>
    `${fmtDate(d)} ${String(d.getUTCHours()).padStart(2, '0')}:${String(d.getUTCMinutes()).padStart(2, '0')} IST`;

  return {
    fromDateIst: fmtDate(istStart),
    toDateIst: fmtDate(istNow),
    istTimestampLabel: fmtStamp(istNow),
    midnightRolloverSafe: clampedDays >= 2,
  };
}

export function computeBackoffDelaySeconds(consecutiveFailures: number): number {
  if (consecutiveFailures <= 0) return 0;
  return Math.min(3600, 30 * 2 ** Math.max(0, consecutiveFailures - 1));
}

export function acquireAdapterLock(
  locks: Map<string, AdapterExecutionLock>,
  adapterId: string,
  holderId: string,
  nowMs: number = Date.now(),
  ttlMs = 300_000
): { acquired: boolean; reason?: string } {
  const existing = locks.get(adapterId);
  if (existing && existing.expiresAtMs > nowMs && existing.holderId !== holderId) {
    return {
      acquired: false,
      reason: `Adapter "${adapterId}" is already locked by "${existing.holderId}" until ${new Date(existing.expiresAtMs).toISOString()}.`,
    };
  }
  locks.set(adapterId, {
    adapterId,
    holderId,
    acquiredAtMs: nowMs,
    expiresAtMs: nowMs + ttlMs,
  });
  return { acquired: true };
}

export function evaluateAdapterHealthAlert(adapter: OfficialCourtAdapter): {
  alertLevel: 'ok' | 'warning' | 'critical';
  message: string;
} {
  if (adapter.circuitState === 'open' || adapter.healthStatus === 'circuit_open' || adapter.consecutiveFailures >= adapter.maxRetries) {
    return {
      alertLevel: 'critical',
      message: `${adapter.shortLabel}: Circuit breaker open after ${adapter.consecutiveFailures} consecutive failure(s). Next retry in ${computeBackoffDelaySeconds(adapter.consecutiveFailures)}s.`,
    };
  }
  if (adapter.healthStatus === 'degraded' || adapter.healthStatus === 'offline' || adapter.consecutiveFailures > 0) {
    return {
      alertLevel: 'warning',
      message: `${adapter.shortLabel}: Connector status "${adapter.healthStatus}" (${adapter.consecutiveFailures} failure(s)).`,
    };
  }
  return {
    alertLevel: 'ok',
    message:
      adapter.mode === 'link_manual'
        ? `${adapter.shortLabel}: Manual verification desk active (automation disabled by default).`
        : `${adapter.shortLabel}: Connector healthy.`,
  };
}

export function derivePublicAdapterStatus(
  adapter: OfficialCourtAdapter,
  counts: { reviewedPublishedCount: number; pendingReviewCount: number }
): PublicCourtStatusRecord {
  return {
    adapterId: adapter.adapterId,
    tabKey: adapter.tabKey,
    courtName: adapter.courtName,
    jurisdiction: adapter.jurisdiction,
    portalUrl: adapter.baseUrl,
    directSearchUrl: adapter.directSearchUrl,
    directSearchLabel: adapter.directSearchLabel,
    mode: adapter.mode,
    enabled: adapter.enabled,
    healthStatus: adapter.healthStatus,
    lastAttemptAt: adapter.lastAttemptAt || 'Not automated (Manual link desk)',
    lastSuccessAt: adapter.lastSuccessAt || 'Verified official link active',
    reviewedPublishedCount: Math.max(0, counts.reviewedPublishedCount),
    pendingReviewCount: Math.max(0, counts.pendingReviewCount),
    neverAssumeEmptyNotice: adapter.neverAssumeEmptyNotice,
  };
}

// Pure-TypeScript FIPS 180-4 SHA-256 so canonical hashing runs identically in Browser, Edge, Node, and Bun
const SHA256_K = new Uint32Array([
  0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
  0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
  0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
  0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
  0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
  0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
  0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
  0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
]);

export function computeCanonicalSha256Hex(input: string): string {
  const bytes = new TextEncoder().encode(input);
  const bitLen = bytes.length * 8;
  const paddedLen = Math.ceil((bytes.length + 9) / 64) * 64;
  const padded = new Uint8Array(paddedLen);
  padded.set(bytes, 0);
  padded[bytes.length] = 0x80;
  const view = new DataView(padded.buffer);
  view.setUint32(paddedLen - 8, Math.floor(bitLen / 0x100000000), false);
  view.setUint32(paddedLen - 4, bitLen >>> 0, false);

  const H = new Uint32Array([
    0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a,
    0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19,
  ]);
  const w = new Uint32Array(64);
  const rotr = (x: number, n: number) => (x >>> n) | (x << (32 - n));

  for (let offset = 0; offset < paddedLen; offset += 64) {
    for (let i = 0; i < 16; i += 1) {
      w[i] = view.getUint32(offset + i * 4, false);
    }
    for (let i = 16; i < 64; i += 1) {
      const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
      const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
    }

    let [a, b, c, d, e, f, g, h] = H;
    for (let i = 0; i < 64; i += 1) {
      const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
      const ch = (e & f) ^ (~e & g);
      const temp1 = (h + S1 + ch + SHA256_K[i] + w[i]) >>> 0;
      const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const temp2 = (S0 + maj) >>> 0;

      h = g;
      g = f;
      f = e;
      e = (d + temp1) >>> 0;
      d = c;
      c = b;
      b = a;
      a = (temp1 + temp2) >>> 0;
    }

    H[0] = (H[0] + a) >>> 0;
    H[1] = (H[1] + b) >>> 0;
    H[2] = (H[2] + c) >>> 0;
    H[3] = (H[3] + d) >>> 0;
    H[4] = (H[4] + e) >>> 0;
    H[5] = (H[5] + f) >>> 0;
    H[6] = (H[6] + g) >>> 0;
    H[7] = (H[7] + h) >>> 0;
  }

  return Array.from(H)
    .map((x) => x.toString(16).padStart(8, '0'))
    .join('');
}

export function buildCanonicalIdentityKey(input: {
  courtCode: string;
  documentClass: JudgmentDocumentClass;
  citation: string;
  caseNumbers?: string[];
  decisionDate: string;
}): string {
  const norm = (s: string) => s.trim().toUpperCase().replace(/[^A-Z0-9]+/g, '');
  const primaryRef =
    input.caseNumbers && input.caseNumbers.length > 0 && input.caseNumbers[0].trim()
      ? norm(input.caseNumbers[0])
      : norm(input.citation);
  return `${norm(input.courtCode)}|${input.documentClass}|${primaryRef}|${input.decisionDate.trim()}`;
}

export function flagAffectedLessonsForReview(input: {
  statutes: string[];
  caseTitle: string;
  headnote: string;
}): string[] {
  const haystack = `${input.caseTitle} ${input.headnote} ${input.statutes.join(' ')}`.toLowerCase();
  const matchedSlugs: string[] = [];

  for (const course of ACADEMY_COURSES) {
    for (const lesson of course.lessons) {
      const lessonCorpus = `${lesson.title} ${lesson.governingStatute} ${lesson.summary}`.toLowerCase();
      const statuteTokens = input.statutes
        .flatMap((s) => s.toLowerCase().split(/[^a-z0-9]+/))
        .filter((tok) => tok.length >= 2 && !['sec', 'section', 'act', 'of', 'the', 'and'].includes(tok));

      const hits = statuteTokens.filter((tok) => lessonCorpus.includes(tok));
      const keywordBoost =
        (haystack.includes('52a') && lessonCorpus.includes('52a')) ||
        (haystack.includes('531') && lessonCorpus.includes('531')) ||
        (haystack.includes('bail') && lessonCorpus.includes('bail')) ||
        (haystack.includes('remand') && lessonCorpus.includes('remand')) ||
        (haystack.includes('superdari') && lessonCorpus.includes('supurdari')) ||
        (haystack.includes('138') && lessonCorpus.includes('138'));

      if (hits.length >= 2 || keywordBoost) {
        matchedSlugs.push(lesson.slug);
      }
    }
  }

  return Array.from(new Set(matchedSlugs)).slice(0, 10);
}

export interface RawIntakeEntryInput {
  adapterId: string;
  documentClass: JudgmentDocumentClass;
  caseTitle: string;
  citation: string;
  caseNumbers?: string[];
  orderSeries?: string;
  bench: string;
  decisionDate: string;
  sourcePostingDate?: string;
  academyPublicationDate?: string;
  gazettePublicationDate?: string;
  commencementDate?: string;
  effectiveDate?: string;
  statutes: string[];
  headnote: string;
  headnotePa?: string;
  headnoteHi?: string;
  fullSummary: string;
  officialSourceUrl: string;
  pdfUrl?: string;
  isSample?: boolean;
  revisionNumber?: number;
}

export function academyDay(now = new Date()) {
  return new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit'}).format(now);
}
export function normalizeIntakeEntrySync(
  raw: RawIntakeEntryInput
): { ok: true; item: NormalizedIntakePayload } | { ok: false; error: string } {
  const adapter = OFFICIAL_COURT_ADAPTERS.find((a) => a.adapterId === raw.adapterId);
  if (!adapter) {
    return { ok: false, error: `Unknown adapter ID "${raw.adapterId}".` };
  }

  const destCheck = verifyOfficialDestination(raw.officialSourceUrl);
  if (!destCheck.ok || !destCheck.normalizedUrl) {
    return { ok: false, error: destCheck.reason || 'Invalid officialSourceUrl.' };
  }

  if (raw.pdfUrl?.trim()) {
    const pdfCheck = verifyOfficialDestination(raw.pdfUrl);
    if (!pdfCheck.ok) {
      return { ok: false, error: `PDF URL rejected: ${pdfCheck.reason}` };
    }
  }

  const caseTitle = raw.caseTitle.trim().slice(0, 240);
  const citation = raw.citation.trim().slice(0, 160);
  const bench = raw.bench.trim().slice(0, 200);
  const decisionDate = raw.decisionDate.trim().slice(0, 32);
  const headnote = raw.headnote.trim().slice(0, 4000);
  const fullSummary = raw.fullSummary.trim().slice(0, 16000);
  const statutes = raw.statutes.map((s) => s.trim()).filter(Boolean).slice(0, 10);
  const caseNumbers = (raw.caseNumbers || []).map((c) => c.trim()).filter(Boolean).slice(0, 10);

  if (caseTitle.length < 3 || citation.length < 3 || bench.length < 2 || decisionDate.length < 4) {
    return {
      ok: false,
      error: 'Case Title, Citation, Bench/Authority, and Decision Date are required.',
    };
  }
  if (statutes.length < 1 || headnote.length < 10 || fullSummary.length < 10) {
    return {
      ok: false,
      error: 'At least one Statute, a Headnote (>=10 chars), and a Summary (>=10 chars) are required.',
    };
  }

  for(const date of [decisionDate,raw.sourcePostingDate,raw.academyPublicationDate,raw.gazettePublicationDate,raw.commencementDate,raw.effectiveDate]){
    if(date && (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isFinite(Date.parse(date)) || new Date(date).toISOString().slice(0,10)!==date))
      return {ok:false,error:'Enter a valid calendar date (YYYY-MM-DD).'};
  }
  const canonicalPayload = JSON.stringify({
    editorial:[caseTitle,citation,bench,fullSummary,headnote,statutes,raw.pdfUrl,raw.headnotePa,raw.headnoteHi,raw.orderSeries,raw.sourcePostingDate,raw.gazettePublicationDate,raw.commencementDate,raw.effectiveDate,Boolean(raw.isSample)],
    courtCode: adapter.courtCode,
    documentClass: raw.documentClass,
    caseTitle: caseTitle.toLowerCase(),
    citation: citation.toLowerCase(),
    caseNumbers: caseNumbers.map((c) => c.toUpperCase()),
    decisionDate,
    statutes: statutes.map((s) => s.toLowerCase()),
    headnote: headnote.toLowerCase(),
    officialSourceUrl: destCheck.normalizedUrl,
  });

  const contentHash = computeCanonicalSha256Hex(canonicalPayload);
  const baseKey = buildCanonicalIdentityKey({
    courtCode: adapter.courtCode,
    documentClass: raw.documentClass,
    citation,
    caseNumbers,
    decisionDate,
  });

  const canonicalKey = raw.orderSeries?.trim() ? baseKey+"|"+computeCanonicalSha256Hex(raw.orderSeries.trim()).slice(0,16) : baseKey;
  const revisionNumber = Math.max(1, raw.revisionNumber ?? 1);

  const slug = 'decision-'+computeCanonicalSha256Hex(JSON.stringify([canonicalKey,raw.orderSeries?.trim() || '']));
  const intakeId = sanitizeFirestoreId(`intake-${slug.slice(0, 48)}-${contentHash.slice(0, 10)}`, 'intake');
  const affectedLessonSlugs = flagAffectedLessonsForReview({
    statutes,
    caseTitle,
    headnote,
  });

  return {
    ok: true,
    item: {
      intakeId,
      adapterId: adapter.adapterId,
      tabKey: adapter.tabKey,
      courtCode: adapter.courtCode,
      courtName: adapter.courtName,
      documentClass: raw.documentClass,
      slug,
      caseTitle,
      citation,
      caseNumbers,
      orderSeries: raw.orderSeries?.trim() ? raw.orderSeries.trim().slice(0, 80) : undefined,
      bench,
      decisionDate,
      sourcePostingDate: raw.sourcePostingDate?.trim() || undefined,
      academyPublicationDate: raw.academyPublicationDate?.trim() || undefined,
      gazettePublicationDate: raw.gazettePublicationDate?.trim() || undefined,
      commencementDate: raw.commencementDate?.trim() || undefined,
      effectiveDate: raw.effectiveDate?.trim() || undefined,
      statutes,
      headnote,
      headnotePa: raw.headnotePa?.trim() ? raw.headnotePa.trim().slice(0, 4000) : undefined,
      headnoteHi: raw.headnoteHi?.trim() ? raw.headnoteHi.trim().slice(0, 4000) : undefined,
      fullSummary,
      officialSourceUrl: destCheck.normalizedUrl,
      pdfUrl: raw.pdfUrl?.trim() || undefined,
      contentHash,
      canonicalKey,
      revisionNumber,
      isSample: Boolean(raw.isSample),
      affectedLessonSlugs,
      intakeStatus: 'staged_pending_review',
    },
  };
}

export function deduplicateOrQueueIntakeRevision(
  existingItems: readonly NormalizedIntakePayload[],
  incoming: NormalizedIntakePayload
): {
  decision: 'new' | 'duplicate_skipped' | 'revision_queued';
  stagedItem: NormalizedIntakePayload;
} {
  const exactHashMatch = existingItems.find((e) => e.contentHash === incoming.contentHash);
  if (exactHashMatch) {
    return {
      decision: 'duplicate_skipped',
      stagedItem: {
        ...incoming,
        intakeStatus: 'duplicate_skipped',
        supersededIntakeId: exactHashMatch.intakeId,
      },
    };
  }

  const sameIdentity = existingItems
    .filter((e) => e.canonicalKey === incoming.canonicalKey)
    .sort((a, b) => b.revisionNumber - a.revisionNumber)[0];

  if (sameIdentity) {
    const nextRevision = sameIdentity.revisionNumber + 1;
    return {
      decision: 'revision_queued',
      stagedItem: {
        ...incoming,
        revisionNumber: nextRevision,
        slug: sameIdentity.slug,
        intakeStatus: 'revision_queued',
        supersededIntakeId: sameIdentity.intakeId,
      },
    };
  }

  return {
    decision: 'new',
    stagedItem: {
      ...incoming,
      intakeStatus: 'staged_pending_review',
    },
  };
}

export const SYNTHETIC_PHASE08_FIXTURES: readonly RawIntakeEntryInput[] = [
  {
    adapterId: 'sci-daily-judgments',
    documentClass: 'judgment',
    caseTitle: '[Sample] Bail Safeguards & Grounds of Arrest Under Sec. 47 BNSS (Dry-Run Fixture)',
    citation: '[Sample Citation - Replace via Admin]',
    caseNumbers: ['Crl. Appeal No. 0000/2026 [Sample]'],
    orderSeries: 'SCI-SYN-DRYRUN',
    bench: '[Sample Bench - Replace via Owner Review]',
    decisionDate: '2026-07-15',
    sourcePostingDate: '2026-07-16',
    statutes: ['Sec. 47 BNSS 2023', 'Sec. 480 BNSS 2023', 'Article 22(1) Constitution'],
    headnote:
      '[Sample Preview] Synthetic dry-run fixture verifying Supreme Court adapter normalization, canonical SHA-256 deduplication, and lesson-impact flagging for Arrest & Bail chapters.',
    headnotePa:
      '[ਨਮੂਨਾ ਪੂਰਵ-ਦਰਸ਼ਨ] ਗ੍ਰਿਫ਼ਤਾਰੀ ਦੇ ਅਧਾਰ ਅਤੇ ਜ਼ਮਾਨਤ ਅਭਿਆਸ ਸਬੰਧੀ ਅਜ਼ਮਾਇਸ਼ੀ ਰਿਕਾਰਡ।',
    fullSummary:
      'Synthetic Phase 08 adapter dry-run fixture only. Must remain marked isSample: true until the Sole Owner manually verifies and replaces it with an authentic ruling from https://www.sci.gov.in/.',
    officialSourceUrl: 'https://www.sci.gov.in/judgements-judgement-date/',
    isSample: true,
  },
  {
    adapterId: 'phhc-orders-judgments',
    documentClass: 'daily_order',
    caseTitle: '[Sample] CRM-M Regular Bail & Sec. 52A NDPS Inventory Verification (Dry-Run Fixture)',
    citation: '[Sample Citation - Replace via Admin]',
    caseNumbers: ['CRM-M-00000-2026 [Sample]'],
    orderSeries: 'PHHC-DAILY-DRYRUN',
    bench: '[Sample P&H HC Coram - Replace via Owner Review]',
    decisionDate: '2026-08-05',
    sourcePostingDate: '2026-08-06',
    statutes: ['Sec. 483 BNSS 2023', 'Sec. 52A NDPS Act 1985'],
    headnote:
      '[Sample Preview] Synthetic dry-run daily order verifying P&H High Court CRM-M case-number parsing and NDPS Section 52A lesson flagging.',
    fullSummary:
      'Synthetic Phase 08 P&H High Court dry-run order. Requires Sole-Owner legal verification before any public study propagation.',
    officialSourceUrl: 'https://highcourtchd.gov.in/?trs=judgements',
    isSample: true,
  },
  {
    adapterId: 'egazette-india-notifications',
    documentClass: 'commencement_notification',
    caseTitle: '[Sample] Statutory Commencement Notification Schedule Test Record (Dry-Run Fixture)',
    citation: '[Sample Citation - Replace via Admin]',
    caseNumbers: ['S.O. 0000(E) [Sample]'],
    orderSeries: 'GAZETTE-SYN',
    bench: 'Union Notification Desk [Sample]',
    decisionDate: '2026-06-25',
    gazettePublicationDate: '2026-06-26',
    commencementDate: '2026-07-01',
    effectiveDate: '2026-07-01',
    statutes: ['Sec. 531 BNSS 2023', 'BNS 2023'],
    headnote:
      '[Sample Preview] Demonstrates strict separation between Gazette publication date, statutory commencement date, and effective date without modifying verified law.',
    fullSummary:
      'Synthetic Gazette fixture verifying separated statutory date fields and Sec. 531 BNSS transitional lesson impact detection.',
    officialSourceUrl: 'https://egazette.gov.in/',
    isSample: true,
  },
];

export function runIntakeDryRun(adapterId: string): {
  ok: boolean;
  adapterId: string;
  lookbackWindow: ReturnType<typeof computeIstLookbackWindow>;
  automationAllowed: boolean;
  stagedFixtures: NormalizedIntakePayload[];
  reason?: string;
} {
  const adapter = OFFICIAL_COURT_ADAPTERS.find((a) => a.adapterId === adapterId);
  if (!adapter) {
    return {
      ok: false,
      adapterId,
      lookbackWindow: computeIstLookbackWindow(),
      automationAllowed: false,
      stagedFixtures: [],
      reason: `Adapter "${adapterId}" does not exist.`,
    };
  }

  const dest = verifyOfficialDestination(adapter.baseUrl);
  if (!dest.ok) {
    return {
      ok: false,
      adapterId,
      lookbackWindow: computeIstLookbackWindow(),
      automationAllowed: false,
      stagedFixtures: [],
      reason: dest.reason,
    };
  }

  const matchingRaw = SYNTHETIC_PHASE08_FIXTURES.filter((f) => f.adapterId === adapterId);
  const rawList =
    matchingRaw.length > 0
      ? matchingRaw
      : [
          {
            ...SYNTHETIC_PHASE08_FIXTURES[0],
            adapterId: adapter.adapterId,
            caseTitle: `[Sample] ${adapter.shortLabel} Synthetic Verification Fixture`,
            officialSourceUrl: adapter.directSearchUrl,
          },
        ];

  const stagedFixtures: NormalizedIntakePayload[] = [];
  for (const raw of rawList) {
    const normalized = normalizeIntakeEntrySync({ ...raw, isSample: true });
    if (normalized.ok) {
      stagedFixtures.push(normalized.item);
    }
  }

  return {
    ok: true,
    adapterId: adapter.adapterId,
    lookbackWindow: computeIstLookbackWindow(new Date(), adapter.lookbackDays),
    automationAllowed: canAutomateSourceAdapter(adapter),
    stagedFixtures,
  };
}

export function evaluateReaderAlertEligibility(
  subscription: ReaderAlertSubscription | null,
  item: Pick<NormalizedIntakePayload, 'tabKey' | 'documentClass' | 'caseTitle' | 'headnote' | 'statutes'>
): { eligible: boolean; matchedReasons: string[] } {
  if (!subscription || subscription.optedIn !== true) {
    return { eligible: false, matchedReasons: [] };
  }

  const reasons: string[] = [];
  if (subscription.courtTabs.includes(item.tabKey)) {
    reasons.push(`Subscribed court desk: ${item.tabKey}`);
  }

  if (
    subscription.includeStatutes &&
    (item.documentClass === 'statutory_amendment' || item.documentClass === 'commencement_notification')
  ) {
    reasons.push('Subscribed statutory/commencement updates');
  }

  const corpus = `${item.caseTitle} ${item.headnote} ${item.statutes.join(' ')}`.toLowerCase();
  for (const topic of subscription.topics) {
    if (topic === 'bail-anticipatory' && (corpus.includes('bail') || corpus.includes('480') || corpus.includes('482') || corpus.includes('483'))) {
      reasons.push('Topic: Bail & Anticipatory Bail');
    } else if (topic === 'ndps-52a' && (corpus.includes('ndps') || corpus.includes('52a'))) {
      reasons.push('Topic: NDPS & Sec. 52A');
    } else if (topic === 'bnss-531-transition' && (corpus.includes('531') || corpus.includes('transition'))) {
      reasons.push('Topic: Sec. 531 BNSS Transition');
    } else if (topic === 'ni-act-138' && (corpus.includes('138') || corpus.includes('negotiable'))) {
      reasons.push('Topic: NI Act s. 138');
    } else if (topic === 'superdari-property' && (corpus.includes('superdari') || corpus.includes('supurdari'))) {
      reasons.push('Topic: Superdari');
    } else if (topic === 'sangrur-sunam-practice' && (corpus.includes('sangrur') || corpus.includes('sunam'))) {
      reasons.push('Topic: Sangrur / Sunam');
    }
  }

  return {
    eligible: reasons.length > 0,
    matchedReasons: Array.from(new Set(reasons)),
  };
}

export function compactOptionalFields<T extends Record<string, unknown>>(obj: T): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(obj)) {
    if (v === undefined || v === null) continue;
    if (typeof v === 'string' && v.trim() === '') continue;
    out[k] = v;
  }
  return out;
}

export function intakeItemToJudgmentPayload(
  item: NormalizedIntakePayload,
  authorUid: string,
  options: { publishImmediately?: boolean; academyPublicationDate?: string } = {}
): Record<string, unknown> {
  const publishDate = options.academyPublicationDate || academyDay();
  const raw: Record<string, unknown> = {
    slug: item.slug.slice(0, 140),
    caseTitle: item.caseTitle.slice(0, 240),
    citation: item.citation.slice(0, 160),
    courtName: item.courtName.slice(0, 160),
    bench: item.bench.slice(0, 200),
    decisionDate: item.decisionDate.slice(0, 32),
    statutes: item.statutes.slice(0, 10),
    headnote: item.headnote.slice(0, 4000),
    headnotePa: item.headnotePa?.slice(0, 4000),
    headnoteHi: item.headnoteHi?.slice(0, 4000),
    fullSummary: item.fullSummary.slice(0, 16000),
    pdfUrl: item.pdfUrl?.slice(0, 600),
    officialSourceUrl: item.officialSourceUrl.slice(0, 600),
    documentClass: item.documentClass,
    caseNumbers: item.caseNumbers.slice(0, 10),
    orderSeries: item.orderSeries?.slice(0, 80),
    sourcePostingDate: item.sourcePostingDate?.slice(0, 32),
    academyPublicationDate: publishDate,
    gazettePublicationDate: item.gazettePublicationDate?.slice(0, 32),
    commencementDate: item.commencementDate?.slice(0, 32),
    effectiveDate: item.effectiveDate?.slice(0, 32),
    contentHash: item.contentHash,
    revisionNumber: item.revisionNumber,
    affectedLessonSlugs: item.affectedLessonSlugs.slice(0, 10),
    status: options.publishImmediately ? 'published' : 'draft',
    isSample: item.isSample,
    authorUid,
  };
  return compactOptionalFields(raw);
}
