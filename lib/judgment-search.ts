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
import { SAMPLE_JUDGMENTS } from './legal-reference-data';
import type { LanguageMode } from './legal-data-types';
import { SAMPLE_PRECEDENT_RECORDS, DRAFT_VERIFIED_PRECEDENT_RECORDS } from './phase07/precedent-data';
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
  sourceDataset: 'legal_data_sample' | 'phase07_precedent_sample' | 'synthetic_demo_fixture' | 'verified_sci_draft_brief';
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
  pa: 'ਸਿਰਫ਼ ਖੋਜ ਅਤੇ ਸਿੱਖਿਆ ਸੂਚੀ. ਸਿਰਫ਼ ਸਰਕਾਰੀ ਅਦਾਲਤੀ URL ਕਾਨੂੰਨੀ ਸਹੀ-ਪਣ ਦੀ ਪੁਸ਼ਟੀ ਨਹੀਂ ਕਰਦਾ; ਹਰ ਫੈਸਲੇ ਲਈ 4-ਭਾਗਾਂ ਵਾਲੀ ਤਸਦੀਕ (ਦਸਤਾਵੇਜ਼, ਕੇਸ ਪਛਾਣ, ਪੈਰਾਗ੍ਰਾਫ਼, ਬਾਅਦ ਦਾ ਇਲਾਜ) ਲਾਜ਼ਮੀ ਹੈ. ਕਿਸੇ ਵੀ ਫੈਸਲੇ ਨੂੰ ਆਪਣੇ ਆਪ "good_law" ਨਹੀਂ ਮੰਨਿਆ ਜਾਂਦਾ.',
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
      pa: '[ਨਕਲੀ ਡੈਮੋ — ਅਸਲ ਫੈਸਲਾ ਨਹੀਂ] ਸੰਗਰੂਰ/ਸੁਨਾਮ ਸੈਸ਼ਨ ਅਦਾਲਤਾਂ ਵਿੱਚ ਅਗਾਊਂ ਜ਼ਮਾਨਤ (ਧਾਰਾ 482 BNSS / 438 CrPC) ਅਤੇ ਜ਼ੀਰੋ-FIR ਖੋਜ ਢਾਂਚੇ ਦਾ ਡੈਮੋ.',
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
      pa: '[ਨਕਲੀ ਡੈਮੋ — ਅਸਲ ਫੈਸਲਾ ਨਹੀਂ] ਡਿਵੀਜ਼ਨ ਬੈਂਚ ਫਿਲਟਰ ਅਤੇ ਸਬੂਤ-ਅਧਾਰਤ ਪੂਰਵ-ਨਿਰਣਾ ਸਬੰਧ ਮੈਟਾਡੇਟਾ (ਧਾਰਾ 103 BNS / 23 BSA) ਦਾ ਢਾਂਚਾਗਤ ਡੈਮੋ.',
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


const VERIFIED_SCI_BILINGUAL_HEADNOTES: Record<string, { pa: string; hi: string }> = {
  'prec-sci-sushila-aggarwal-2020': {
    pa: '5-ਜੱਜ ਸੰਵਿਧਾਨਕ ਬੈਂਚ ਨੇ ਫੈਸਲਾ ਦਿੱਤਾ ਕਿ ਧਾਰਾ 438 CrPC (ਹੁਣ ਧਾਰਾ 482 BNSS) ਅਧੀਨ ਅਗਾਊਂ ਜ਼ਮਾਨਤ ਦੀ ਸੁਰੱਖਿਆ ਨੂੰ ਲਾਜ਼ਮੀ ਤੌਰ ਉੱਤੇ ਕਿਸੇ ਨਿਸ਼ਚਿਤ ਸਮੇਂ ਤੱਕ ਸੀਮਤ ਨਹੀਂ ਕੀਤਾ ਜਾਣਾ ਚਾਹੀਦਾ ਅਤੇ ਇਹ ਆਮ ਤੌਰ ਉੱਤੇ ਮੁਕੱਦਮੇ ਦੇ ਅੰਤ ਤੱਕ ਜਾਰੀ ਰਹਿੰਦੀ ਹੈ, ਜਦਕਿ ਵਿਸ਼ੇਸ਼ ਹਾਲਾਤਾਂ ਵਿੱਚ ਅਦਾਲਤ ਉਚਿਤ ਸ਼ਰਤਾਂ ਲਗਾ ਸਕਦੀ ਹੈ.',
    hi: '5-न्यायाधीश संविधान पीठ ने निर्धारित किया कि धारा 438 CrPC (अब धारा 482 BNSS) के अंतर्गत अग्रिम जमानत की सुरक्षा को अनिवार्य रूप से निश्चित अवधि तक सीमित नहीं किया जाना चाहिए और यह सामान्यतः विचारण के अंत तक जारी रहती है।',
  },
  'prec-sci-satender-antil-2022': {
    pa: 'ਸੁਪਰੀਮ ਕੋਰਟ ਨੇ ਨਿੱਜੀ ਆਜ਼ਾਦੀ ਅਤੇ ਧਾਰਾ 41 ਤੇ 41A CrPC (ਹੁਣ ਧਾਰਾ 35 BNSS) ਦੀ ਸਖ਼ਤ ਪਾਲਣਾ ਉੱਤੇ ਜ਼ੋਰ ਦਿੱਤਾ; ਨਿਰਦੇਸ਼ ਦਿੱਤਾ ਕਿ ਇਨ੍ਹਾਂ ਨਿਯਮਾਂ ਦੀ ਅਣਪਾਲਣਾ ਮੁਲਜ਼ਮ ਨੂੰ ਜ਼ਮਾਨਤ ਦਾ ਹੱਕਦਾਰ ਬਣਾਉਂਦੀ ਹੈ ਅਤੇ ਬੇਲੋੜੀ ਹਿਰਾਸਤ ਤੋਂ ਬਚਿਆ ਜਾਵੇ.',
    hi: 'सर्वोच्च न्यायालय ने व्यक्तिगत स्वतंत्रता और धारा 41 तथा 41A CrPC (अब धारा 35 BNSS) के कठोर अनुपालन पर बल दिया और निर्देश दिया कि इनका उल्लंघन अभियुक्त को जमानत का अधिकारी बनाता है।',
  },
  'prec-sci-satender-antil-2026-insc-115': {
    pa: 'ਸੁਪਰੀਮ ਕੋਰਟ (2026 INSC 115) ਨੇ ਸਪਸ਼ਟ ਕੀਤਾ ਕਿ ਧਾਰਾ 35(3) BNSS ਨੋਟਿਸ ਤੋਂ ਬਾਅਦ ਧਾਰਾ 35(6) ਅਤੇ 35(1)(b) BNSS ਅਧੀਨ ਗ੍ਰਿਫ਼ਤਾਰੀ ਦੀ ਸ਼ਕਤੀ ਰੁਟੀਨ ਨਹੀਂ ਸਗੋਂ ਇੱਕ ਅਪਵਾਦ ਹੈ, ਅਤੇ ਪੁਲਿਸ ਅਧਿਕਾਰੀਆਂ ਨੂੰ ਲਾਜ਼ਮੀ ਲੋੜ ਤੋਂ ਬਿਨਾਂ ਗ੍ਰਿਫ਼ਤਾਰੀ ਤੋਂ ਗੁਰੇਜ਼ ਕਰਨਾ ਚਾਹੀਦਾ ਹੈ.',
    hi: 'सर्वोच्च न्यायालय (2026 INSC 115) ने स्पष्ट किया कि धारा 35(3) BNSS नोटिस के पश्चात धारा 35(6) सहपठित 35(1)(b) BNSS के तहत गिरफ्तारी की शक्ति सामान्य प्रक्रिया नहीं बल्कि अपवाद है।',
  },
  'prec-sci-rakesh-kumar-paul-2017': {
    pa: 'ਬਹੁਮਤ ਫੈਸਲੇ ਅਨੁਸਾਰ 90-ਦਿਨਾਂ ਦੀ ਡਿਫਾਲਟ ਜ਼ਮਾਨਤ ਮਿਆਦ ਸਿਰਫ਼ ਉੱਥੇ ਲਾਗੂ ਹੁੰਦੀ ਹੈ ਜਿੱਥੇ ਘੱਟੋ-ਘੱਟ ਸਜ਼ਾ 10 ਸਾਲ ਤੋਂ ਘੱਟ ਨਾ ਹੋਵੇ (ਜਾਂ ਮੌਤ/ਉਮਰ ਕੈਦ); 10 ਸਾਲ ਤੱਕ ਦੀ ਸਜ਼ਾ ਵਾਲੇ ਅਪਰਾਧ 60-ਦਿਨਾਂ ਦੀ ਸ਼੍ਰੇਣੀ ਵਿੱਚ ਆਉਂਦੇ ਹਨ ਅਤੇ ਚਲਾਨ ਪੇਸ਼ ਹੋਣ ਤੋਂ ਪਹਿਲਾਂ ਜ਼ਮਾਨਤ ਦੀ ਪੇਸ਼ਕਸ਼ ਕਰਨ ਉੱਤੇ ਇਹ ਅਟੱਲ ਅਧਿਕਾਰ ਬਣਦਾ ਹੈ.',
    hi: 'बहुमत निर्णय के अनुसार 90 दिनों की डिफ़ॉल्ट जमानत अवधि केवल न्यूनतम 10 वर्ष (या मृत्यु/आजीवन कारावास) के अपराधों पर लागू होती है; 10 वर्ष तक की सजा वाले अपराध 60 दिनों की श्रेणी में आते हैं।',
  },
  'prec-sci-deepak-yadav-2022': {
    pa: '3-ਜੱਜ ਬੈਂਚ ਨੇ ਜ਼ਮਾਨਤ ਤੋਂ ਬਾਅਦ ਦੁਰਵਰਤੋਂ ਕਾਰਨ ਜ਼ਮਾਨਤ ਰੱਦ ਕਰਨ ਅਤੇ ਅਪਰਾਧ ਦੀ ਗੰਭੀਰਤਾ, ਭੂਮਿਕਾ ਤੇ ਪਿਛੋਕੜ ਵਰਗੇ ਅਹਿਮ ਤੱਥਾਂ ਨੂੰ ਅਣਦੇਖਿਆ ਕਰਕੇ ਦਿੱਤੇ ਗਏ ਗ਼ੈਰ-ਵਾਜਬ ਜ਼ਮਾਨਤ ਹੁਕਮ ਨੂੰ ਰੱਦ ਕਰਨ ਵਿਚਕਾਰ ਸਪਸ਼ਟ ਅੰਤਰ ਦਰਸਾਇਆ.',
    hi: '3-न्यायाधीश पीठ ने जमानत के बाद के कदाचार के आधार पर जमानत निरस्तीकरण और अपराध की गंभीरता, भूमिका व पृष्ठभूमि की अनदेखी कर पारित त्रुटिपूर्ण जमानत आदेश को निरस्त करने के बीच अंतर स्पष्ट किया।',
  },
  'prec-sci-tarun-kumar-2023-insc-1006': {
    pa: 'ਸੁਪਰੀਮ ਕੋਰਟ (2023 INSC 1006) ਨੇ ਫੈਸਲਾ ਦਿੱਤਾ ਕਿ ਸਮਾਨਤਾ (Parity) ਜ਼ਮਾਨਤ ਦਾ ਇਕੱਲਾ ਜਾਂ ਮਸ਼ੀਨੀ ਆਧਾਰ ਨਹੀਂ ਹੈ; ਅਦਾਲਤਾਂ ਨੂੰ ਹਰੇਕ ਮੁਲਜ਼ਮ ਦੀ ਭੂਮਿਕਾ ਅਤੇ ਸਬੂਤਾਂ ਦੀ ਤੁਲਨਾ ਕਰਨੀ ਚਾਹੀਦੀ ਹੈ ਅਤੇ ਧਾਰਾ 21 ਅਧੀਨ ਤੇਜ਼ ਸੁਣਵਾਈ ਦਾ ਵੀ ਧਿਆਨ ਰੱਖਣਾ ਚਾਹੀਦਾ ਹੈ.',
    hi: 'सर्वोच्च न्यायालय (2023 INSC 1006) ने निर्णय दिया कि समता (Parity) जमानत का एकमात्र या यांत्रिक आधार नहीं है; न्यायालय को प्रत्येक अभियुक्त की भूमिका व साक्ष्य की तुलना करनी होगी।',
  },
  'prec-sci-inhuman-conditions-1382-prisons-2024': {
    pa: 'ਸੁਪਰੀਮ ਕੋਰਟ ਨੇ ਪੁਸ਼ਟੀ ਕੀਤੀ ਕਿ ਧਾਰਾ 479 BNSS 2023 ਦੇ ਲਾਭਦਾਇਕ ਉਪਬੰਧ (ਪਹਿਲੀ ਵਾਰ ਦੇ ਮੁਲਜ਼ਮਾਂ ਲਈ 1/3 ਹਿਰਾਸਤ ਸੀਮਾ ਅਤੇ ਧਾਰਾ 479(3) ਅਧੀਨ ਜੇਲ੍ਹ ਸੁਪਰਡੈਂਟ ਦੀ ਡਿਊਟੀ) 1 ਜੁਲਾਈ 2024 ਤੋਂ ਪਹਿਲਾਂ ਦਰਜ ਲੰਬਿਤ ਮਾਮਲਿਆਂ ਉੱਤੇ ਵੀ ਪਿਛਲੀ ਤਾਰੀਖ ਤੋਂ ਲਾਗੂ ਹੁੰਦੇ ਹਨ.',
    hi: 'सर्वोच्च न्यायालय ने पुष्टि की कि धारा 479 BNSS 2023 के लाभकारी प्रावधान (प्रथम बार के अभियुक्तों हेतु 1/3 अवधि एवं धारा 479(3) का कर्तव्य) 1 जुलाई 2024 से पूर्व दर्ज लंबित मामलों पर भी पूर्वव्यापी रूप से लागू होते हैं।',
  },
  'prec-sci-general-insurance-council-2010': {
    pa: 'ਸੁਪਰੀਮ ਕੋਰਟ ਨੇ Sunderbhai Ambalal Desai ਦੇ ਸਿਧਾਂਤਾਂ ਨੂੰ ਅੱਗੇ ਵਧਾਉਂਦਿਆਂ ਜ਼ਬਤ, ਬਰਾਮਦ ਅਤੇ ਲਾਵਾਰਿਸ ਵਾਹਨਾਂ ਦੀ ਫੋਟੋਗ੍ਰਾਫੀ ਤੇ ਪੰਚਨਾਮੇ ਉਪਰੰਤ ਮਾਲਕਾਂ ਅਤੇ ਬੀਮਾ ਕੰਪਨੀਆਂ ਨੂੰ ਤੁਰੰਤ ਸਪੁਰਦਾਰੀ/ਨਿਪਟਾਰੇ ਲਈ ਦੇਸ਼-ਵਿਆਪੀ ਨਿਰਦੇਸ਼ ਜਾਰੀ ਕੀਤੇ.',
    hi: 'सर्वोच्च न्यायालय ने Sunderbhai Ambalal Desai के निर्देशों को आगे बढ़ाते हुए जब्त व बरामद वाहनों की शीघ्र सुपुर्दगी और बीमा कंपनियों के दावों के निस्तारण हेतु राष्ट्रव्यापी निर्देश जारी किए।',
  },
  'prec-sci-bishwajit-dey-2025-insc-32': {
    pa: 'ਸੁਪਰੀਮ ਕੋਰਟ (2025 INSC 32) ਨੇ ਫੈਸਲਾ ਦਿੱਤਾ ਕਿ NDPS ਐਕਟ ਅਧੀਨ ਜ਼ਬਤ ਵਾਹਨ ਦੀ ਅੰਤਰਿਮ ਸਪੁਰਦਾਰੀ ਉੱਤੇ ਕੋਈ ਖਾਸ ਪਾਬੰਦੀ ਨਹੀਂ ਹੈ; ਪੈਰਾ 29-30 ਵਿੱਚ ਚਾਰ ਤੱਥ-ਆਧਾਰਤ ਸ਼੍ਰੇਣੀਆਂ ਨਿਰਧਾਰਤ ਕਰਦਿਆਂ ਬੇਕਸੂਰ ਤੀਜੇ ਪੱਖ ਦੇ ਮਾਲਕਾਂ ਨੂੰ ਸਪੁਰਦਾਰੀਨਾਮੇ ਉੱਤੇ ਵਾਹਨ ਛੱਡਣ ਨੂੰ ਤਰਜੀਹ ਦਿੱਤੀ ਗਈ.',
    hi: 'सर्वोच्च न्यायालय (2025 INSC 32) ने स्पष्ट किया कि NDPS अधिनियम में जब्त वाहन की अंतरिम सुपुर्दगी पर कोई विशिष्ट रोक नहीं है और निर्दोष तृतीय-पक्ष मालिकों हेतु चार परिस्थितियां निर्धारित कीं।',
  },
  'prec-sci-denash-2025-insc-1258': {
    pa: 'ਸੁਪਰੀਮ ਕੋਰਟ (2025 INSC 1258) ਨੇ ਫੈਸਲਾ ਦਿੱਤਾ ਕਿ NDPS ਨਿਯਮ 2022 (Drug Disposal Committee) ਮੂਲ NDPS ਐਕਟ ਦੀਆਂ ਧਾਰਾਵਾਂ 60(3) ਤੇ 63 ਅਤੇ ਧਾਰਾਵਾਂ 497 ਤੇ 503 BNSS (451/457 CrPC) ਤੋਂ ਉੱਪਰ ਨਹੀਂ ਜਾ ਸਕਦੇ; ਵਿਸ਼ੇਸ਼ ਅਦਾਲਤ/ਮੈਜਿਸਟ੍ਰੇਟ ਕੋਲ ਵਾਹਨ ਸਪੁਰਦਾਰੀ ਦਾ ਪੂਰਾ ਅਧਿਕਾਰ ਹੈ.',
    hi: 'सर्वोच्च न्यायालय (2025 INSC 1258) ने निर्णय दिया कि NDPS नियम 2022 (ड्रग डिस्पोजल कमेटी) मूल अधिनियम की धारा 60(3)/63 और धारा 497/503 BNSS को अधिरोहित नहीं कर सकते।',
  },
  'prec-sci-parvinder-singh-2026-insc-519': {
    pa: 'ਸੁਪਰੀਮ ਕੋਰਟ (2026 INSC 519) ਨੇ ਧਾਰਾ 223(1) BNSS ਦੇ ਪਹਿਲੇ ਪਰੰਤੂਕ ਨੂੰ ਧਾਰਾ 21 ਅਧੀਨ ਮੂਲ ਨਿਰਪੱਖ ਸੁਣਵਾਈ ਅਧਿਕਾਰ ਕਰਾਰ ਦਿੱਤਾ; ਸੁਣਵਾਈ ਤੋਂ ਬਿਨਾਂ ਲਿਆ ਗਿਆ ਸੰਘਿਆਨ ਸ਼ੁਰੂ ਤੋਂ ਹੀ ਰੱਦ (void ab initio) ਹੈ ਅਤੇ ਧਾਰਾ 531(2)(a) ਅਧੀਨ ਜਾਂਚ ਅਦਾਲਤੀ ਮਨ ਲਾਗੂ ਹੋਣ ਉੱਤੇ ਹੀ ਸ਼ੁਰੂ ਹੁੰਦੀ ਹੈ.',
    hi: 'सर्वोच्च न्यायालय (2026 INSC 519) ने धारा 223(1) BNSS के प्रथम परंतुक को अनुच्छेद 21 के अंतर्गत सारवान अधिकार माना; सुनवाई के बिना लिया गया संज्ञान आरंभ से ही शून्य (void ab initio) है।',
  },
  'prec-sci-kushal-kumar-agarwal-2025-insc-760': {
    pa: 'ਸੁਪਰੀਮ ਕੋਰਟ (2025 INSC 760) ਨੇ ਫੈਸਲਾ ਦਿੱਤਾ ਕਿ 1 ਜੁਲਾਈ 2024 ਤੋਂ ਬਾਅਦ ਦਾਇਰ ਸ਼ਿਕਾਇਤਾਂ ਉੱਤੇ ਅਧਿਆਇ XVI BNSS ਲਾਗੂ ਹੁੰਦਾ ਹੈ ਅਤੇ ਧਾਰਾ 223(1) ਪਰੰਤੂਕ ਮੁਲਜ਼ਮ ਨੂੰ ਸੁਣਵਾਈ ਦਾ ਮੌਕਾ ਦਿੱਤੇ ਬਿਨਾਂ ਸੰਘਿਆਨ ਲੈਣ ਉੱਤੇ ਸਪਸ਼ਟ ਕਾਨੂੰਨੀ ਰੋਕ ਲਗਾਉਂਦਾ ਹੈ.',
    hi: 'सर्वोच्च न्यायालय (2025 INSC 760) ने निर्धारित किया कि 1 जुलाई 2024 के पश्चात दायर परिवादों पर धारा 223(1) BNSS का प्रथम परंतुक अभियुक्त को सुने बिना संज्ञान लेने पर स्पष्ट वैधानिक रोक लगाता है।',
  },
  'prec-sci-sanjabij-tari-2025-insc-1158': {
    pa: 'ਸੁਪਰੀਮ ਕੋਰਟ (2025 INSC 1158) ਨੇ ਧਾਰਾ 138 NI Act ਸ਼ਿਕਾਇਤਾਂ ਨੂੰ ਧਾਰਾ 223(1) BNSS ਪੂਰਵ-ਸੰਘਿਆਨ ਸੁਣਵਾਈ ਤੋਂ ਬਾਹਰ ਰੱਖਿਆ, Damodar S. Prabhu ਸਮਝੌਤਾ-ਖ਼ਰਚ ਸੂਚੀ (0%/5%/7.5%/10%) ਵਿੱਚ ਸੋਧ ਕੀਤੀ ਅਤੇ ਲਾਜ਼ਮੀ Synopsis ਤੇ ਇਲੈਕਟ੍ਰਾਨਿਕ/ਦਸਤੀ ਸੰਮਨ ਨਿਰਦੇਸ਼ ਦਿੱਤੇ.',
    hi: 'सर्वोच्च न्यायालय (2025 INSC 1158) ने धारा 138 NI Act परिवादों को धारा 223(1) BNSS पूर्व-संज्ञान सुनवाई से बाहर रखा, समझौता शुल्क दर (0%/5%/7.5%/10%) संशोधित की और अनिवार्य सार-संक्षेप (Synopsis) का निर्देश दिया।',
  },
  'prec-sci-rakesh-ranjan-shrivastava-2024-insc-205': {
    pa: 'ਸੁਪਰੀਮ ਕੋਰਟ (2024 INSC 205) ਨੇ ਸਪਸ਼ਟ ਕੀਤਾ ਕਿ ਧਾਰਾ 143A NI Act ਅਧੀਨ 20% ਤੱਕ ਅੰਤਰਿਮ ਮੁਆਵਜ਼ਾ ਲਾਜ਼ਮੀ ਨਹੀਂ ਸਗੋਂ ਵਿਵੇਕਾਧੀਨ ਹੈ; ਮੈਜਿਸਟ੍ਰੇਟ ਨੂੰ ਮੁੱਢਲੇ ਕੇਸ, ਬਚਾਅ ਦੀ ਸੰਭਾਵਨਾ ਅਤੇ ਵਿੱਤੀ ਸਮਰੱਥਾ ਦਾ ਤਰਕਪੂਰਨ ਮੁਲਾਂਕਣ ਕਰਨਾ ਲਾਜ਼ਮੀ ਹੈ.',
    hi: 'सर्वोच्च न्यायालय (2024 INSC 205) ने स्पष्ट किया कि धारा 143A NI Act के अंतर्गत अंतरिम मुआवजा अनिवार्य नहीं बल्कि विवेकाधीन है और इसके लिए सकारण आदेश आवश्यक है।',
  },
  'prec-sci-srikant-upadhyay-2024-insc-202': {
    pa: 'ਸੁਪਰੀਮ ਕੋਰਟ (2024 INSC 202) ਨੇ ਫੈਸਲਾ ਦਿੱਤਾ ਕਿ ਧਾਰਾ 82 CrPC (ਹੁਣ ਧਾਰਾ 84 BNSS) ਅਧੀਨ ਇਸ਼ਤਿਹਾਰੀ ਕਾਰਵਾਈ ਸ਼ੁਰੂ ਹੋਣ ਅਤੇ ਭਗੌੜਾ ਘੋਸ਼ਿਤ ਹੋਣ ਉਪਰੰਤ ਧਾਰਾ 438 CrPC / 482 BNSS ਅਧੀਨ ਅਗਾਊਂ ਜ਼ਮਾਨਤ ਆਮ ਤੌਰ ਉੱਤੇ ਵਰਜਿਤ ਹੈ; ਪਹਿਲਾਂ PO ਹੁਕਮ ਨੂੰ ਸਿੱਧੀ ਚੁਣੌਤੀ ਦੇਣੀ ਚਾਹੀਦੀ ਹੈ.',
    hi: 'सर्वोच्च न्यायालय (2024 INSC 202) ने निर्णय दिया कि धारा 82 CrPC (अब धारा 84 BNSS) के तहत उद्घोषणा जारी होने के बाद अग्रिम जमानत सामान्यतः वर्जित है; पहले उद्घोषणा आदेश को चुनौती देनी चाहिए।',
  },
  'prec-sci-daljit-singh-2025-insc-21': {
    pa: 'ਸੁਪਰੀਮ ਕੋਰਟ (2025 INSC 21) ਨੇ ਧਾਰਾ 174A IPC (ਹੁਣ ਧਾਰਾ 209 BNS) ਦੇ ਸੁਤੰਤਰ ਅਪਰਾਧ ਹੋਣ ਅਤੇ ਨੁਕਸਦਾਰ PO ਹੁਕਮ ਜਾਂ ਮੂਲ ਧਾਰਾ 138 NI Act ਵਿਵਾਦ ਦੇ ਸਮਝੌਤੇ ਉਪਰੰਤ consequential FIR ਰੱਦ ਕਰਨ ਦੇ ਮਾਪਦੰਡ ਸਪਸ਼ਟ ਕੀਤੇ.',
    hi: 'सर्वोच्च न्यायालय (2025 INSC 21) ने धारा 174A IPC (अब धारा 209 BNS) की स्वतंत्र प्रकृति तथा त्रुटिपूर्ण उद्घोषणा या मूल विवाद के समझौते पर FIR निरस्तीकरण के मानदंड स्पष्ट किए।',
  },
};

const FROM_VERIFIED_SCI_DRAFT_RECORDS: IndexedJudgmentRecord[] = DRAFT_VERIFIED_PRECEDENT_RECORDS.map((p) => {
  const localized = VERIFIED_SCI_BILINGUAL_HEADNOTES[p.precedentId] ?? {
    pa: `[ਡਰਾਫਟ — ਕਾਨੂੰਨੀ ਤਸਦੀਕ ਬਾਕੀ] ${p.ratio}`,
    hi: `[ड्राफ्ट — कानूनी सत्यापन लंबित] ${p.ratio}`,
  };
  const citationLabel =
    p.neutralCitation && !p.neutralCitation.startsWith('VERIFICATION PENDING')
      ? p.neutralCitation
      : p.reportedCitation && !p.reportedCitation.startsWith('VERIFICATION PENDING')
        ? p.reportedCitation
        : p.caseTypeNumberYear;

  return {
    id: p.precedentId,
    slug: p.slug,
    sourceDataset: 'verified_sci_draft_brief',
    caseTitle: p.title,
    citation: citationLabel,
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
      pa: localized.pa,
      hi: localized.hi,
    },
    summary: `${p.facts} ${p.reasoning} [Draft — Legal Verification Pending; grounded in official api.sci.gov.in PDF awaiting Sole-Owner 4-part review.]`,
    officialSourceUrl: p.officialUrl || 'https://www.sci.gov.in/',
    editorialStage: 'draft',
    precedentTreatment: 'unverified',
    treatmentScopeNote:
      'Draft — Legal Verification Pending. Grounded in official api.sci.gov.in PDF; awaits Sole-Owner 4-part verification before publication.',
    fourPartVerification: makeUnverifiedFourPart(p.officialUrl || 'https://www.sci.gov.in/'),
    precedentRelationships: [],
    syntheticDemoRecord: false,
    punjabRelevance: p.punjabRelevance,
  };
});

export const INDEXED_JUDGMENT_RECORDS: IndexedJudgmentRecord[] = [
  ...FROM_SAMPLE_JUDGMENTS,
  ...FROM_PRECEDENT_RECORDS,
  ...SYNTHETIC_FACET_FIXTURES,
  ...FROM_VERIFIED_SCI_DRAFT_RECORDS,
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
