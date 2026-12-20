import {
  EDITORIAL_STAGES,
  PRECEDENT_TREATMENT_STATUSES,
  canPersistToUnencryptedLocalStorage,
  canTransitionEditorialStage,
  validateFourPartVerification,
  validatePrecedentRelationship,
  validatePrecedentTreatment,
  type EditorialStage,
  type FourPartVerificationRecord,
  type PrecedentRelationshipInput,
  type PrecedentTreatmentStatus,
} from './legal-verification';
import { SAMPLE_JUDGMENTS, type LanguageMode } from './legal-data';
import { SAMPLE_PRECEDENT_RECORDS } from './phase07/precedent-data';
import { STATUTORY_MAPPINGS, type StatutoryMappingRecord } from './statutory-comparison';

export type CourtFacetKey = 'supreme_court' | 'phhc' | 'district_sessions';
export type BenchStrengthKey =
  | 'single_bench'
  | 'division_bench'
  | 'full_constitution_bench'
  | 'unspecified';

export interface LocalizedText {
  en: string;
  pa: string;
  hi: string;
}

export interface IndexedJudgmentRecord {
  id: string;
  slug: string;
  sourceDataset: 'legal_data_sample' | 'phase07_precedent_sample' | 'synthetic_demo_fixture';
  caseTitle: string;
  citation: string;
  neutralCitation?: string;
  courtKey: CourtFacetKey;
  courtName: string;
  benchLabel: string;
  benchStrength: BenchStrengthKey;
  decisionDate: string;
  decisionYear: number;
  statutes: string[];
  linkedStatutoryMappingIds: string[];
  headnote: LocalizedText;
  summary: string;
  officialSourceUrl: string;
  editorialStage: EditorialStage;
  precedentTreatment: PrecedentTreatmentStatus;
  treatmentScopeNote: string;
  fourPartVerification: FourPartVerificationRecord;
  precedentRelationships: PrecedentRelationshipInput[];
  syntheticDemoRecord: boolean;
  syntheticDemoNotice?: string;
  redactedOrConfidential?: boolean;
  punjabRelevance?: string;
}

export interface JudgmentSearchOptions {
  q?: string;
  court?: CourtFacetKey | 'all';
  bench?: BenchStrengthKey | 'all';
  yearFrom?: number;
  yearTo?: number;
  statute?: string;
  treatment?: string;
  editorialStage?: EditorialStage | 'all';
}

export interface JudgmentFacetCounts {
  courts: Record<CourtFacetKey, number>;
  benches: Record<BenchStrengthKey, number>;
  treatments: Record<PrecedentTreatmentStatus, number>;
  years: Record<string, number>;
  statuteMappings: Record<string, number>;
}

export interface JudgmentSearchStoragePolicy {
  unencryptedClientNotesAllowed: false;
  publicUiBookmarksAllowed: boolean;
  clientNoteGuardReason: string;
  bookmarkGuardReason: string;
}

export interface JudgmentSearchResult {
  ok: boolean;
  error?: string;
  results: IndexedJudgmentRecord[];
  totalCount: number;
  facets: JudgmentFacetCounts;
  storagePolicy: JudgmentSearchStoragePolicy;
}

export const JUDGMENT_SEARCH_DISCLAIMER: LocalizedText = {
  en: 'Research & educational index only. Official court URLs alone never establish legal correctness; every judgment requires 4-part Sole-Owner verification (document, case identity, relevant paragraphs, subsequent treatment). No record is assumed "good_law". Always verify against official Supreme Court / P&H High Court records before court reliance.',
  pa: 'ਸਿਰਫ਼ ਖੋਜ ਅਤੇ ਸਿੱਖਿਆ ਸੂਚੀ। ਸਿਰਫ਼ ਸਰਕਾਰੀ ਅਦਾਲਤੀ URL ਕਾਨੂੰਨੀ ਸਹੀ-ਪਣ ਦੀ ਪੁਸ਼ਟੀ ਨਹੀਂ ਕਰਦਾ; ਹਰ ਫੈਸਲੇ ਲਈ 4-ਭਾਗਾਂ ਵਾਲੀ ਤਸਦੀਕ (ਦਸਤਾਵੇਜ਼, ਕੇਸ ਪਛਾਣ, ਪੈਰਾਗ੍ਰਾਫ਼, ਬਾਅਦ ਦਾ ਇਲਾਜ) ਲਾਜ਼ਮੀ ਹੈ। ਕਿਸੇ ਵੀ ਫੈਸਲੇ ਨੂੰ ਆਪਣੇ ਆਪ "good_law" ਨਹੀਂ ਮੰਨਿਆ ਜਾਂਦਾ।',
  hi: 'केवल शोध एवं शैक्षणिक सूचकांक। केवल आधिकारिक न्यायालय URL से कानूनी सत्यता सिद्ध नहीं होती; प्रत्येक निर्णय के लिए 4-स्तरीय सत्यापन (दस्तावेज़, केस पहचान, प्रासंगिक पैरा, पश्चातवर्ती उपचार) अनिवार्य है। किसी भी निर्णय को स्वतः "good_law" नहीं माना जाता।',
};

function classifyCourtKey(courtName: string): CourtFacetKey {
  const lower = courtName.toLowerCase();
  if (lower.includes('supreme court')) return 'supreme_court';
  if (lower.includes('punjab') || lower.includes('haryana') || lower.includes('phhc')) return 'phhc';
  return 'district_sessions';
}

function classifyBenchStrength(benchOrCoram: string): BenchStrengthKey {
  const lower = benchOrCoram.toLowerCase();
  if (lower.includes('constitution') || lower.includes('5-judge') || lower.includes('full bench')) {
    return 'full_constitution_bench';
  }
  if (lower.includes('division bench') || lower.includes('2-judge')) {
    return 'division_bench';
  }
  if (lower.includes('single bench') || lower.includes('single judge') || lower.includes('sessions') || lower.includes('sdjm')) {
    return 'single_bench';
  }
  return 'unspecified';
}

function extractYear(isoDate: string): number {
  const match = /^(\d{4})/.exec(isoDate.trim());
  return match ? Number(match[1]) : 2024;
}

function inferLinkedStatutoryMappingIds(statutes: string[], text: string): string[] {
  const combined = `${statutes.join(' ')} ${text}`.toLowerCase();
  const ids = new Set<string>();
  if (combined.includes('302') || combined.includes('bns 103') || combined.includes('103 bns')) {
    ids.add('map-ipc-302-bns-103');
  }
  if (combined.includes('420') || combined.includes('415') || combined.includes('bns 318') || combined.includes('318 bns')) {
    ids.add('map-ipc-415-420-bns-318');
  }
  if (combined.includes('111 bns') || combined.includes('bns 111') || combined.includes('organised crime')) {
    ids.add('map-bns-111-112-organised-crime');
  }
  if (combined.includes('124a') || combined.includes('sedition')) {
    ids.add('map-ipc-124a-repealed');
  }
  if (combined.includes('438') || combined.includes('482 bnss') || combined.includes('bnss 482') || combined.includes('anticipatory bail')) {
    ids.add('map-crpc-438-bnss-482');
  }
  if (combined.includes('154 crpc') || combined.includes('173 bnss') || combined.includes('zero fir')) {
    ids.add('map-crpc-154-bnss-173');
  }
  if (combined.includes('section 27') || combined.includes('sec. 27') || combined.includes('23 bsa') || combined.includes('bsa 23')) {
    ids.add('map-iea-25-27-bsa-23');
  }
  if (combined.includes('65b') || combined.includes('63 bsa') || combined.includes('bsa 63') || combined.includes('electronic')) {
    ids.add('map-iea-65b-bsa-63');
  }
  return Array.from(ids);
}

function makeUnverifiedFourPart(officialSourceUrl: string): FourPartVerificationRecord {
  return {
    officialSourceUrl,
    documentVerified: false,
    caseIdentityVerified: false,
    relevantParagraphsVerified: false,
    subsequentTreatmentChecked: false,
    verifiedParagraphRefs: [],
    reviewerId: '',
    reviewedAt: '',
  };
}

const FROM_SAMPLE_JUDGMENTS: IndexedJudgmentRecord[] = SAMPLE_JUDGMENTS.map((j) => ({
  id: j.id,
  slug: j.slug,
  sourceDataset: 'legal_data_sample',
  caseTitle: j.caseTitle,
  citation: j.citation,
  courtKey: classifyCourtKey(j.courtName),
  courtName: j.courtName,
  benchLabel: j.bench,
  benchStrength: classifyBenchStrength(j.bench),
  decisionDate: j.decisionDate,
  decisionYear: extractYear(j.decisionDate),
  statutes: j.statutes,
  linkedStatutoryMappingIds: inferLinkedStatutoryMappingIds(j.statutes, `${j.caseTitle} ${j.headnote}`),
  headnote: {
    en: j.headnote,
    pa: j.headnotePa,
    hi: j.headnoteHi,
  },
  summary: j.fullSummary,
  officialSourceUrl: j.officialSourceUrl,
  editorialStage: 'draft',
  precedentTreatment: 'unverified',
  treatmentScopeNote: 'Awaiting Sole-Owner 4-part verification; official court portal URL alone does not verify legal accuracy.',
  fourPartVerification: makeUnverifiedFourPart(j.officialSourceUrl),
  precedentRelationships: [],
  syntheticDemoRecord: j.isSample,
  syntheticDemoNotice: j.isSample
    ? 'SYNTHETIC DEMO — NOT A REAL JUDGMENT (Existing CLPAV4 sample placeholder awaiting Owner Admin replacement).'
    : undefined,
}));

const FROM_PRECEDENT_RECORDS: IndexedJudgmentRecord[] = SAMPLE_PRECEDENT_RECORDS.map((p) => ({
  id: p.precedentId,
  slug: p.slug,
  sourceDataset: 'phase07_precedent_sample',
  caseTitle: p.title,
  citation: p.reportedCitation || p.neutralCitation || p.caseTypeNumberYear,
  neutralCitation: p.neutralCitation,
  courtKey: classifyCourtKey(p.court),
  courtName: p.court,
  benchLabel: p.coram,
  benchStrength: classifyBenchStrength(p.coram),
  decisionDate: p.decisionDate,
  decisionYear: extractYear(p.decisionDate),
  statutes: p.applicableLaw,
  linkedStatutoryMappingIds: inferLinkedStatutoryMappingIds(p.applicableLaw, `${p.title} ${p.ratio}`),
  headnote: {
    en: p.ratio,
    pa: `[ਨਮੂਨਾ ਪੂਰਵ-ਨਿਰਣਾ ਸਾਰ — ਤਸਦੀਕ ਬਾਕੀ] ${p.ratio}`,
    hi: `[नमूना पूर्वनिर्णय सार — सत्यापन लंबित] ${p.ratio}`,
  },
  summary: p.reasoning,
  officialSourceUrl: p.officialUrl || 'https://www.sci.gov.in/',
  editorialStage: 'draft',
  precedentTreatment: 'unverified',
  treatmentScopeNote: 'Awaiting Sole-Owner 4-part verification; sample fixture from Phase 07 precedent library.',
  fourPartVerification: makeUnverifiedFourPart(p.officialUrl || 'https://www.sci.gov.in/'),
  precedentRelationships: [],
  syntheticDemoRecord: p.isSample,
  syntheticDemoNotice: p.isSample
    ? 'SYNTHETIC DEMO — NOT A REAL JUDGMENT (Phase 07 training fixture; replace via Owner Admin Studio).'
    : undefined,
  redactedOrConfidential: p.redactedOrConfidential,
  punjabRelevance: p.punjabRelevance,
}));

/**
 * Clearly labeled structural test fixtures for facet coverage (District/Sessions Punjab practice
 * and Division Bench evidence-backed treatment demonstration). Zero real Indian judgments fabricated.
 */
const SYNTHETIC_FACET_FIXTURES: IndexedJudgmentRecord[] = [
  {
    id: 'synth-demo-sangrur-bail-482',
    slug: 'synthetic-demo-sangrur-anticipatory-bail-bnss-482',
    sourceDataset: 'synthetic_demo_fixture',
    caseTitle: '[SYNTHETIC DEMO — NOT A REAL JUDGMENT] Sangrur Sessions Anticipatory Bail & Zero-FIR Practice Reference (Sec. 482 BNSS / Sec. 438 CrPC)',
    citation: '[SYNTHETIC DEMO FIXTURE — NO REAL CITATION] CLPA-DEMO-SGR-01',
    neutralCitation: '[SYNTHETIC DEMO] CLPA-SGR-2024-001',
    courtKey: 'district_sessions',
    courtName: 'Sessions Court, Sangrur / Sunam Practice Reference (Synthetic Demo)',
    benchLabel: 'Single Bench — Additional Sessions Judge (Synthetic Demo)',
    benchStrength: 'single_bench',
    decisionDate: '2024-11-12',
    decisionYear: 2024,
    statutes: ['Sec. 482 BNSS 2023', 'Sec. 438 CrPC 1973', 'Sec. 173 BNSS 2023', 'Sec. 154 CrPC 1973'],
    linkedStatutoryMappingIds: ['map-crpc-438-bnss-482', 'map-crpc-154-bnss-173'],
    headnote: {
      en: '[SYNTHETIC DEMO — NOT A REAL JUDGMENT] Structural fixture illustrating District & Sessions practice indexing for anticipatory bail and Zero-FIR transitional queries in Sangrur / Sunam courts.',
      pa: '[ਨਕਲੀ ਡੈਮੋ — ਅਸਲ ਫੈਸਲਾ ਨਹੀਂ] ਸੰਗਰੂਰ/ਸੁਨਾਮ ਸੈਸ਼ਨ ਅਦਾਲਤਾਂ ਵਿੱਚ ਅਗਾਊਂ ਜ਼ਮਾਨਤ (ਧਾਰਾ 482 BNSS / 438 CrPC) ਅਤੇ ਜ਼ੀਰੋ-FIR ਖੋਜ ਢਾਂਚੇ ਦਾ ਡੈਮੋ।',
      hi: '[सिंथेटिक डेमो — वास्तविक निर्णय नहीं] संगरूर/सुनाम सत्र न्यायालय में अग्रिम जमानत (धारा 482 BNSS / 438 CrPC) व ज़ीरो-FIR खोज संरचना का डेमो।',
    },
    summary:
      'SYNTHETIC DEMO — NOT A REAL JUDGMENT. Created strictly to exercise the District/Sessions court facet, Single Bench facet, and Phase 41 CrPC 438 ↔ BNSS 482 statutory cross-link without fabricating any real judicial decision.',
    officialSourceUrl: 'https://services.ecourts.gov.in/',
    editorialStage: 'draft',
    precedentTreatment: 'no_negative_treatment_found',
    treatmentScopeNote:
      'Scoped demo status ("no_negative_treatment_found" within fixture index only — NOT "good_law"; remains draft pending 4-part Sole-Owner verification).',
    fourPartVerification: makeUnverifiedFourPart('https://services.ecourts.gov.in/'),
    precedentRelationships: [],
    syntheticDemoRecord: true,
    syntheticDemoNotice:
      'SYNTHETIC DEMO — NOT A REAL JUDGMENT. Structural test fixture only; never cite in any court or legal filing.',
    punjabRelevance: 'Sangrur Sessions & Sunam SDJM anticipatory bail and Zero-FIR workflow training.',
  },
  {
    id: 'synth-demo-phhc-db-bsa-23',
    slug: 'synthetic-demo-phhc-division-bench-discovery-murder',
    sourceDataset: 'synthetic_demo_fixture',
    caseTitle: '[SYNTHETIC DEMO — NOT A REAL JUDGMENT] Division Bench Discovery Statement & Murder Sentencing Structure (Sec. 23 BSA / Sec. 103 BNS)',
    citation: '[SYNTHETIC DEMO FIXTURE — NO REAL CITATION] CLPA-DEMO-PHHC-DB-02',
    neutralCitation: '[SYNTHETIC DEMO] CLPA-PHHC-DB-2025-002',
    courtKey: 'phhc',
    courtName: 'High Court of Punjab and Haryana, Chandigarh (Synthetic Demo)',
    benchLabel: 'Division Bench (Synthetic Demo Fixture)',
    benchStrength: 'division_bench',
    decisionDate: '2025-03-18',
    decisionYear: 2025,
    statutes: ['Sec. 103 BNS 2023', 'Sec. 302 IPC 1860', 'Sec. 23 BSA 2023', 'Sec. 27 IEA 1872'],
    linkedStatutoryMappingIds: ['map-ipc-302-bns-103', 'map-iea-25-27-bsa-23'],
    headnote: {
      en: '[SYNTHETIC DEMO — NOT A REAL JUDGMENT] Structural fixture demonstrating Division Bench facet filtering and evidence-backed precedent relationship metadata (citing case, source reference, paragraph excerpt, verification record ID, reviewer, and timestamp).',
      pa: '[ਨਕਲੀ ਡੈਮੋ — ਅਸਲ ਫੈਸਲਾ ਨਹੀਂ] ਡਿਵੀਜ਼ਨ ਬੈਂਚ ਫਿਲਟਰ ਅਤੇ ਸਬੂਤ-ਅਧਾਰਤ ਪੂਰਵ-ਨਿਰਣਾ ਸਬੰਧ ਮੈਟਾਡੇਟਾ (ਧਾਰਾ 103 BNS / 23 BSA) ਦਾ ਢਾਂਚਾਗਤ ਡੈਮੋ।',
      hi: '[सिंथेटिक डेमो — वास्तविक निर्णय नहीं] डिवीजन बेंच फ़िल्टर और साक्ष्य-आधारित पूर्वनिर्णय संबंध मेटाडेटा (धारा 103 BNS / 23 BSA) का संरचनात्मक डेमो।',
    },
    summary:
      'SYNTHETIC DEMO — NOT A REAL JUDGMENT. Demonstrates how a "distinguished" treatment badge MUST carry complete evidence metadata under lib/legal-verification.ts while remaining in draft stage.',
    officialSourceUrl: 'https://highcourtchd.gov.in/',
    editorialStage: 'draft',
    precedentTreatment: 'distinguished',
    treatmentScopeNote:
      'Synthetic demo demonstrating evidence-backed "distinguished" relationship metadata (draft fixture only — NOT verified real case law).',
    fourPartVerification: makeUnverifiedFourPart('https://highcourtchd.gov.in/'),
    precedentRelationships: [
      {
        citingCaseId: 'synth-demo-phhc-db-bsa-23',
        targetCaseId: 'prec-sample-bail-checklist',
        relationshipType: 'distinguished',
        sourceReference: 'https://highcourtchd.gov.in/ (Synthetic Fixture Cross-Reference)',
        paragraphOrExcerptRef: 'Demo Para 18 — Distinguishes custodial discovery statement scrutiny from initial remand checklist',
        verificationRecordId: 'synth-ver-rec-001',
        reviewerId: 'demo-editorial-queue',
        reviewedAt: '2026-12-20T00:00:00.000Z',
      },
    ],
    syntheticDemoRecord: true,
    syntheticDemoNotice:
      'SYNTHETIC DEMO — NOT A REAL JUDGMENT. Structural test fixture only; never cite in any court or legal filing.',
    punjabRelevance: 'Illustrates P&H High Court Division Bench criminal appeal structure and Section 23 BSA discovery statement scrutiny.',
  },
];

export const INDEXED_JUDGMENT_RECORDS: IndexedJudgmentRecord[] = [
  ...FROM_SAMPLE_JUDGMENTS,
  ...FROM_PRECEDENT_RECORDS,
  ...SYNTHETIC_FACET_FIXTURES,
];

export function assertJudgmentSearchStorageSafety(): JudgmentSearchStoragePolicy {
  const clientNoteCheck = canPersistToUnencryptedLocalStorage({
    recordType: 'client_note',
    containsConfidentialClientData: true,
    isEncrypted: false,
  });
  const bookmarkCheck = canPersistToUnencryptedLocalStorage({
    recordType: 'public_bookmark',
    containsConfidentialClientData: false,
    isEncrypted: false,
  });

  return {
    unencryptedClientNotesAllowed: false,
    publicUiBookmarksAllowed: bookmarkCheck.allowed,
    clientNoteGuardReason: clientNoteCheck.reason,
    bookmarkGuardReason: bookmarkCheck.reason,
  };
}

function buildFacetCounts(records: ReadonlyArray<IndexedJudgmentRecord>): JudgmentFacetCounts {
  const courts: Record<CourtFacetKey, number> = {
    supreme_court: 0,
    phhc: 0,
    district_sessions: 0,
  };
  const benches: Record<BenchStrengthKey, number> = {
    single_bench: 0,
    division_bench: 0,
    full_constitution_bench: 0,
    unspecified: 0,
  };
  const treatments: Record<PrecedentTreatmentStatus, number> = {
    unverified: 0,
    no_negative_treatment_found: 0,
    positively_verified_with_evidence: 0,
    distinguished: 0,
    doubted: 0,
    overruled_in_part: 0,
    overruled: 0,
  };
  const years: Record<string, number> = {};
  const statuteMappings: Record<string, number> = {};

  for (const r of records) {
    courts[r.courtKey] = (courts[r.courtKey] ?? 0) + 1;
    benches[r.benchStrength] = (benches[r.benchStrength] ?? 0) + 1;
    treatments[r.precedentTreatment] = (treatments[r.precedentTreatment] ?? 0) + 1;
    const yKey = String(r.decisionYear);
    years[yKey] = (years[yKey] ?? 0) + 1;
    for (const mId of r.linkedStatutoryMappingIds) {
      statuteMappings[mId] = (statuteMappings[mId] ?? 0) + 1;
    }
  }

  return { courts, benches, treatments, years, statuteMappings };
}

export function searchJudgments(
  options: JudgmentSearchOptions = {},
  corpus: ReadonlyArray<IndexedJudgmentRecord> = INDEXED_JUDGMENT_RECORDS
): JudgmentSearchResult {
  const storagePolicy = assertJudgmentSearchStorageSafety();
  const emptyFacets = buildFacetCounts(corpus);

  // Enforce Correction #1: strictly reject good_law or unsupported treatment filters
  if (options.treatment && options.treatment !== 'all') {
    if (options.treatment === 'good_law') {
      return {
        ok: false,
        error:
          'Treatment filter "good_law" is forbidden by CLPAV4 legal-verification policy. Use "unverified", "no_negative_treatment_found", or "positively_verified_with_evidence".',
        results: [],
        totalCount: 0,
        facets: emptyFacets,
        storagePolicy,
      };
    }
    if (!(PRECEDENT_TREATMENT_STATUSES as readonly string[]).includes(options.treatment)) {
      return {
        ok: false,
        error: `Unsupported precedent treatment filter "${options.treatment}".`,
        results: [],
        totalCount: 0,
        facets: emptyFacets,
        storagePolicy,
      };
    }
  }

  if (options.editorialStage && options.editorialStage !== 'all') {
    if (!(EDITORIAL_STAGES as readonly string[]).includes(options.editorialStage)) {
      return {
        ok: false,
        error: `Unsupported editorialStage filter "${options.editorialStage}".`,
        results: [],
        totalCount: 0,
        facets: emptyFacets,
        storagePolicy,
      };
    }
  }

  if (
    typeof options.yearFrom === 'number' &&
    typeof options.yearTo === 'number' &&
    options.yearFrom > options.yearTo
  ) {
    return {
      ok: false,
      error: `Invalid year range: yearFrom (${options.yearFrom}) cannot exceed yearTo (${options.yearTo}).`,
      results: [],
      totalCount: 0,
      facets: emptyFacets,
      storagePolicy,
    };
  }

  const normalizedQuery = (options.q ?? '').trim().toLowerCase();
  const queryTerms = normalizedQuery ? normalizedQuery.split(/\s+/).filter(Boolean) : [];
  const normalizedStatute = (options.statute ?? '').trim().toLowerCase();

  const filtered = corpus.filter((record) => {
    if (options.court && options.court !== 'all' && record.courtKey !== options.court) {
      return false;
    }
    if (options.bench && options.bench !== 'all' && record.benchStrength !== options.bench) {
      return false;
    }
    if (typeof options.yearFrom === 'number' && record.decisionYear < options.yearFrom) {
      return false;
    }
    if (typeof options.yearTo === 'number' && record.decisionYear > options.yearTo) {
      return false;
    }
    if (
      options.treatment &&
      options.treatment !== 'all' &&
      record.precedentTreatment !== options.treatment
    ) {
      return false;
    }
    if (
      options.editorialStage &&
      options.editorialStage !== 'all' &&
      record.editorialStage !== options.editorialStage
    ) {
      return false;
    }
    if (normalizedStatute && normalizedStatute !== 'all') {
      const mappingMatch = record.linkedStatutoryMappingIds.some(
        (id) => id.toLowerCase() === normalizedStatute
      );
      const statuteTextMatch = record.statutes.some((s) =>
        s.toLowerCase().includes(normalizedStatute)
      );
      if (!mappingMatch && !statuteTextMatch) {
        return false;
      }
    }
    if (queryTerms.length > 0) {
      const haystack = [
        record.caseTitle,
        record.citation,
        record.neutralCitation ?? '',
        record.courtName,
        record.benchLabel,
        record.statutes.join(' '),
        record.headnote.en,
        record.headnote.pa,
        record.headnote.hi,
        record.summary,
        record.punjabRelevance ?? '',
      ]
        .join(' ')
        .toLowerCase();
      if (!queryTerms.every((term) => haystack.includes(term))) {
        return false;
      }
    }
    return true;
  });

  return {
    ok: true,
    results: filtered,
    totalCount: filtered.length,
    facets: buildFacetCounts(corpus),
    storagePolicy,
  };
}

export function getLinkedJudgmentStatutoryMappings(
  record: IndexedJudgmentRecord
): StatutoryMappingRecord[] {
  return record.linkedStatutoryMappingIds
    .map((id) => STATUTORY_MAPPINGS.find((m) => m.id === id))
    .filter((m): m is StatutoryMappingRecord => Boolean(m));
}

export interface JudgmentVerificationSubmission {
  recordId: string;
  fromStage: EditorialStage;
  toStage: EditorialStage;
  actorIsSoleOwner: boolean;
  precedentTreatment: string;
  verification?: Partial<FourPartVerificationRecord>;
  precedentRelationships: PrecedentRelationshipInput[];
}

export function validateJudgmentVerificationSubmission(
  input: JudgmentVerificationSubmission
): { ok: boolean; isPositivelyVerified: boolean; errors: string[] } {
  const errors: string[] = [];

  if (!input.recordId.trim()) {
    errors.push('recordId is required.');
  }

  // 1. Validate editorial stage transition (blocks non-owner verify & incomplete 4-part proof)
  const stageCheck = canTransitionEditorialStage({
    from: input.fromStage,
    to: input.toStage,
    actorIsSoleOwner: input.actorIsSoleOwner,
    verification: input.verification as FourPartVerificationRecord | undefined,
  });
  if (!stageCheck.allowed) {
    errors.push(...stageCheck.reasons);
  }

  // 2. Validate every precedent relationship has complete evidence metadata
  for (let i = 0; i < input.precedentRelationships.length; i += 1) {
    const relCheck = validatePrecedentRelationship(input.precedentRelationships[i]);
    if (!relCheck.ok) {
      errors.push(...relCheck.errors.map((e) => `precedentRelationships[${i}].${e}`));
    }
  }

  // 3. Validate precedent treatment status (rejects good_law & unverified positive claims)
  const treatmentCheck = validatePrecedentTreatment({
    status: input.precedentTreatment,
    evidenceCount: input.precedentRelationships.length,
    verification: input.verification as FourPartVerificationRecord | undefined,
  });
  if (!treatmentCheck.ok) {
    errors.push(...treatmentCheck.errors);
  }

  // 4. Explicit 4-part check whenever verification is provided for verified stage
  if (input.toStage === 'verified') {
    const fourPart = validateFourPartVerification(input.verification);
    if (!fourPart.ok) {
      for (const err of fourPart.errors) {
        if (!errors.includes(err)) errors.push(err);
      }
    }
  }

  return {
    ok: errors.length === 0,
    isPositivelyVerified: treatmentCheck.isPositivelyVerified && errors.length === 0,
    errors,
  };
}

export interface JudgmentSearchUiStrings {
  pageTitle: string;
  subtitle: string;
  searchPlaceholder: string;
  courtLabel: string;
  benchLabel: string;
  yearFromLabel: string;
  yearToLabel: string;
  statuteLabel: string;
  treatmentLabel: string;
  resetFiltersLabel: string;
  resultsSummary: string;
  noResultsTitle: string;
  noResultsBody: string;
  verificationBreakdownLabel: string;
  statutoryCrossLinksLabel: string;
  precedentEvidenceLabel: string;
  storageNoticeLabel: string;
  disclaimerHeading: string;
  disclaimerBody: string;
}

const UI_STRINGS: Record<'en' | 'pa' | 'hi', JudgmentSearchUiStrings> = {
  en: {
    pageTitle: 'Advanced Judgment & Citation Search',
    subtitle: 'Phase 42 · Faceted precedent search with 4-part Sole-Owner verification & evidence-gated treatment badges',
    searchPlaceholder: 'Search case title, neutral/reporter citation, headnote, or section (e.g. 52A NDPS, 531 BNSS, 63 BSA)...',
    courtLabel: 'Court',
    benchLabel: 'Bench Strength',
    yearFromLabel: 'Year From',
    yearToLabel: 'Year To',
    statuteLabel: 'Phase 41 Statutory Link',
    treatmentLabel: 'Evidence-Gated Treatment',
    resetFiltersLabel: 'Reset Filters',
    resultsSummary: 'Indexed Records',
    noResultsTitle: 'No matching judgment records',
    noResultsBody: 'Adjust your search query or facet filters to view available draft/sample academy records.',
    verificationBreakdownLabel: '4-Part Verification Breakdown',
    statutoryCrossLinksLabel: 'Phase 41 Statutory Cross-Links',
    precedentEvidenceLabel: 'Evidence-Backed Precedent Links',
    storageNoticeLabel: 'Privacy Guard: Confidential client research notes are blocked from unencrypted localStorage.',
    disclaimerHeading: 'Verification & Zero-Fabrication Policy',
    disclaimerBody: JUDGMENT_SEARCH_DISCLAIMER.en,
  },
  pa: {
    pageTitle: 'ਐਡਵਾਂਸਡ ਫੈਸਲੇ ਅਤੇ ਹਵਾਲਾ ਖੋਜ',
    subtitle: 'ਫੇਜ਼ 42 · 4-ਭਾਗਾਂ ਵਾਲੀ ਤਸਦੀਕ ਅਤੇ ਸਬੂਤ-ਅਧਾਰਤ ਟ੍ਰੀਟਮੈਂਟ ਬੈਜਾਂ ਨਾਲ ਫੈਸਲਿਆਂ ਦੀ ਖੋਜ',
    searchPlaceholder: 'ਕੇਸ ਦਾ ਨਾਮ, ਸਾਈਟੇਸ਼ਨ, ਹੈੱਡਨੋਟ ਜਾਂ ਧਾਰਾ ਖੋਜੋ (ਜਿਵੇਂ 52A NDPS, 531 BNSS, 63 BSA)...',
    courtLabel: 'ਅਦਾਲਤ',
    benchLabel: 'ਬੈਂਚ ਦੀ ਤਾਕਤ',
    yearFromLabel: 'ਸਾਲ ਤੋਂ',
    yearToLabel: 'ਸਾਲ ਤੱਕ',
    statuteLabel: 'ਫੇਜ਼ 41 ਕਾਨੂੰਨੀ ਧਾਰਾ ਲਿੰਕ',
    treatmentLabel: 'ਸਬੂਤ-ਅਧਾਰਤ ਟ੍ਰੀਟਮੈਂਟ',
    resetFiltersLabel: 'ਫਿਲਟਰ ਰੀਸੈੱਟ ਕਰੋ',
    resultsSummary: 'ਸੂਚੀਬੱਧ ਰਿਕਾਰਡ',
    noResultsTitle: 'ਕੋਈ ਮਿਲਦਾ-ਜੁਲਦਾ ਫੈਸਲਾ ਰਿਕਾਰਡ ਨਹੀਂ ਮਿਲਿਆ',
    noResultsBody: 'ਉਪਲਬਧ ਡਰਾਫ਼ਟ/ਨਮੂਨਾ ਅਕੈਡਮੀ ਰਿਕਾਰਡ ਵੇਖਣ ਲਈ ਖੋਜ ਜਾਂ ਫਿਲਟਰ ਬਦਲੋ।',
    verificationBreakdownLabel: '4-ਭਾਗਾਂ ਵਾਲੀ ਤਸਦੀਕ ਸਥਿਤੀ',
    statutoryCrossLinksLabel: 'ਫੇਜ਼ 41 ਕਾਨੂੰਨੀ ਤੁਲਨਾ ਲਿੰਕ',
    precedentEvidenceLabel: 'ਸਬੂਤ-ਅਧਾਰਤ ਪੂਰਵ-ਨਿਰਣਾ ਲਿੰਕ',
    storageNoticeLabel: 'ਗੋਪਨੀਯਤਾ ਸੁਰੱਖਿਆ: ਗੁਪਤ ਕਲਾਇੰਟ ਨੋਟਸ ਨੂੰ ਅਣ-ਇਨਕ੍ਰਿਪਟਡ localStorage ਵਿੱਚ ਸੇਵ ਕਰਨ ਦੀ ਮਨਾਹੀ ਹੈ।',
    disclaimerHeading: 'ਤਸਦੀਕ ਅਤੇ ਜ਼ੀਰੋ-ਫੈਬਰੀਕੇਸ਼ਨ ਨੀਤੀ',
    disclaimerBody: JUDGMENT_SEARCH_DISCLAIMER.pa,
  },
  hi: {
    pageTitle: 'उन्नत निर्णय एवं उद्धरण खोज',
    subtitle: 'चरण 42 · 4-स्तरीय सत्यापन और साक्ष्य-आधारित उपचार बैज के साथ न्यायिक खोज',
    searchPlaceholder: 'केस शीर्षक, उद्धरण, हेडनोट या धारा खोजें (जैसे 52A NDPS, 531 BNSS, 63 BSA)...',
    courtLabel: 'न्यायालय',
    benchLabel: 'पीठ की संरचना',
    yearFromLabel: 'वर्ष से',
    yearToLabel: 'वर्ष तक',
    statuteLabel: 'चरण 41 वैधानिक लिंक',
    treatmentLabel: 'साक्ष्य-आधारित उपचार',
    resetFiltersLabel: 'फ़िल्टर रीसेट करें',
    resultsSummary: 'सूचीबद्ध अभिलेख',
    noResultsTitle: 'कोई मेल खाता निर्णय अभिलेख नहीं मिला',
    noResultsBody: 'उपलब्ध ड्राफ्ट/नमूना अकादमी अभिलेख देखने के लिए खोज या फ़िल्टर बदलें।',
    verificationBreakdownLabel: '4-स्तरीय सत्यापन विवरण',
    statutoryCrossLinksLabel: 'चरण 41 वैधानिक तुलना लिंक',
    precedentEvidenceLabel: 'साक्ष्य-आधारित पूर्वनिर्णय लिंक',
    storageNoticeLabel: 'गोपनीयता सुरक्षा: गोपनीय क्लाइंट नोट्स को अनएन्क्रिप्टेड localStorage में सहेजना प्रतिबंधित है।',
    disclaimerHeading: 'सत्यापन एवं शून्य-निर्माण नीति',
    disclaimerBody: JUDGMENT_SEARCH_DISCLAIMER.hi,
  },
};

export function getLocalizedJudgmentSearchStrings(mode: LanguageMode): JudgmentSearchUiStrings {
  if (mode === 'bilingual') {
    const en = UI_STRINGS.en;
    const pa = UI_STRINGS.pa;
    return {
      pageTitle: `${en.pageTitle} · ${pa.pageTitle}`,
      subtitle: `${en.subtitle} / ${pa.subtitle}`,
      searchPlaceholder: en.searchPlaceholder,
      courtLabel: `${en.courtLabel} / ${pa.courtLabel}`,
      benchLabel: `${en.benchLabel} / ${pa.benchLabel}`,
      yearFromLabel: `${en.yearFromLabel} / ${pa.yearFromLabel}`,
      yearToLabel: `${en.yearToLabel} / ${pa.yearToLabel}`,
      statuteLabel: `${en.statuteLabel} / ${pa.statuteLabel}`,
      treatmentLabel: `${en.treatmentLabel} / ${pa.treatmentLabel}`,
      resetFiltersLabel: `${en.resetFiltersLabel} / ${pa.resetFiltersLabel}`,
      resultsSummary: `${en.resultsSummary} / ${pa.resultsSummary}`,
      noResultsTitle: `${en.noResultsTitle} / ${pa.noResultsTitle}`,
      noResultsBody: en.noResultsBody,
      verificationBreakdownLabel: `${en.verificationBreakdownLabel} / ${pa.verificationBreakdownLabel}`,
      statutoryCrossLinksLabel: `${en.statutoryCrossLinksLabel} / ${pa.statutoryCrossLinksLabel}`,
      precedentEvidenceLabel: `${en.precedentEvidenceLabel} / ${pa.precedentEvidenceLabel}`,
      storageNoticeLabel: `${en.storageNoticeLabel} / ${pa.storageNoticeLabel}`,
      disclaimerHeading: `${en.disclaimerHeading} / ${pa.disclaimerHeading}`,
      disclaimerBody: `${en.disclaimerBody} | ${pa.disclaimerBody}`,
    };
  }
  return UI_STRINGS[mode];
}

export function formatJudgmentLocalizedText(text: LocalizedText, mode: LanguageMode): string {
  if (mode === 'bilingual') {
    return `${text.en} — ${text.pa}`;
  }
  return text[mode];
}

export const COURT_FACET_LABELS: Record<CourtFacetKey, LocalizedText> = {
  supreme_court: {
    en: 'Supreme Court of India',
    pa: 'ਸੁਪਰੀਮ ਕੋਰਟ ਆਫ਼ ਇੰਡੀਆ',
    hi: 'भारत का सर्वोच्च न्यायालय',
  },
  phhc: {
    en: 'Punjab & Haryana High Court',
    pa: 'ਪੰਜਾਬ ਅਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ',
    hi: 'पंजाब एवं हरियाणा उच्च न्यायालय',
  },
  district_sessions: {
    en: 'District & Sessions (Sangrur / Sunam)',
    pa: 'ਜ਼ਿਲ੍ਹਾ ਅਤੇ ਸੈਸ਼ਨ ਕੋਰਟ (ਸੰਗਰੂਰ / ਸੁਨਾਮ)',
    hi: 'जिला एवं सत्र न्यायालय (संगरूर / सुनाम)',
  },
};

export const BENCH_FACET_LABELS: Record<BenchStrengthKey, LocalizedText> = {
  single_bench: {
    en: 'Single Bench',
    pa: 'ਸਿੰਗਲ ਬੈਂਚ',
    hi: 'एकल पीठ',
  },
  division_bench: {
    en: 'Division Bench',
    pa: 'ਡਿਵੀਜ਼ਨ ਬੈਂਚ',
    hi: 'खंड पीठ (डिवीजन बेंच)',
  },
  full_constitution_bench: {
    en: 'Full / Constitution Bench',
    pa: 'ਫੁੱਲ / ਸੰਵਿਧਾਨਕ ਬੈਂਚ',
    hi: 'पूर्ण / संविधान पीठ',
  },
  unspecified: {
    en: 'Unspecified (Sample Placeholder)',
    pa: 'ਅਣ-ਨਿਰਧਾਰਤ (ਨਮੂਨਾ)',
    hi: 'अनिर्दिष्ट (नमूना)',
  },
};

export const TREATMENT_BADGE_LABELS: Record<PrecedentTreatmentStatus, LocalizedText> = {
  unverified: {
    en: 'Unverified (Draft)',
    pa: 'ਅਣ-ਤਸਦੀਕਸ਼ੁਦਾ (ਡਰਾਫ਼ਟ)',
    hi: 'असत्यापित (ड्राफ्ट)',
  },
  no_negative_treatment_found: {
    en: 'No Negative Treatment Found (Scoped)',
    pa: 'ਕੋਈ ਨਕਾਰਾਤਮਕ ਟ੍ਰੀਟਮੈਂਟ ਨਹੀਂ ਮਿਲਿਆ',
    hi: 'कोई नकारात्मक उपचार नहीं मिला (सीमित)',
  },
  positively_verified_with_evidence: {
    en: 'Positively Verified With Evidence',
    pa: 'ਸਬੂਤ ਸਮੇਤ ਸਕਾਰਾਤਮਕ ਤਸਦੀਕ',
    hi: 'साक्ष्य सहित सकारात्मक सत्यापित',
  },
  distinguished: {
    en: 'Distinguished (With Evidence)',
    pa: 'ਵੱਖਰਾ ਕੀਤਾ ਗਿਆ (ਸਬੂਤ ਸਮੇਤ)',
    hi: 'विभेदित (साक्ष्य सहित)',
  },
  doubted: {
    en: 'Doubted (With Evidence)',
    pa: 'ਸ਼ੱਕੀ (ਸਬੂਤ ਸਮੇਤ)',
    hi: 'संदिग्ध (साक्ष्य सहित)',
  },
  overruled_in_part: {
    en: 'Overruled in Part (With Evidence)',
    pa: 'ਅੰਸ਼ਕ ਤੌਰ ਤੇ ਰੱਦ (ਸਬੂਤ ਸਮੇਤ)',
    hi: 'आंशिक रूप से निरस्त (साक्ष्य सहित)',
  },
  overruled: {
    en: 'Overruled (With Evidence)',
    pa: 'ਰੱਦ ਕੀਤਾ ਗਿਆ (ਸਬੂਤ ਸਮੇਤ)',
    hi: 'निरस्त (साक्ष्य सहित)',
  },
};
