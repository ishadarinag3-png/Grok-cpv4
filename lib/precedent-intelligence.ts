import {
  INDEXED_JUDGMENT_RECORDS,
  TREATMENT_BADGE_LABELS,
  type IndexedJudgmentRecord,
} from '@/lib/judgment-search';
import type { LanguageMode } from '@/lib/legal-data';
import {
  PRECEDENT_TREATMENT_STATUSES,
  canPersistToUnencryptedLocalStorage,
  validateFourPartVerification,
  validatePrecedentRelationship,
  validatePrecedentTreatment,
  type EditorialStage,
  type FourPartVerificationRecord,
  type PrecedentRelationshipInput,
  type PrecedentTreatmentStatus,
} from '@/lib/legal-verification';

export type PrecedentLanguage = LanguageMode | 'en-pa';

export interface LocalizedPrecedentText {
  en: string;
  pa: string;
  hi: string;
}

export type PrecedentRelationshipType = Exclude<
  PrecedentTreatmentStatus,
  'unverified' | 'no_negative_treatment_found'
>;

export const PRECEDENT_RELATIONSHIP_TYPES: readonly PrecedentRelationshipType[] = [
  'positively_verified_with_evidence',
  'distinguished',
  'doubted',
  'overruled_in_part',
  'overruled',
] as const;

export interface EvidenceBackedPrecedentLink extends PrecedentRelationshipInput {
  id: string;
  editorialStage: EditorialStage;
  fourPartVerification: FourPartVerificationRecord;
  syntheticDemoRelationship: boolean;
  syntheticDemoNotice?: string;
  summaryNote: LocalizedPrecedentText;
}

export interface PrecedentStoragePolicy {
  unencryptedClientNotesAllowed: false;
  publicUiBookmarksAllowed: boolean;
  clientNoteGuardReason: string;
  bookmarkGuardReason: string;
}

export interface DerivedPrecedentStatusResult {
  targetCaseId: string;
  derivedStatus: PrecedentTreatmentStatus;
  fourPartVerified: boolean;
  validEvidenceCount: number;
  rejectedEvidenceFreeCount: number;
  rationale: string;
}

export interface PrecedentCaseChain {
  caseId: string;
  caseTitle: string;
  citation: string;
  courtName: string;
  benchLabel: string;
  decisionDate: string;
  editorialStage: EditorialStage;
  derivedStatus: PrecedentTreatmentStatus;
  fourPartVerified: boolean;
  validEvidenceCount: number;
  rejectedEvidenceFreeCount: number;
  rationale: string;
  syntheticDemoRecord: boolean;
  syntheticDemoNotice?: string;
  citingLinks: EvidenceBackedPrecedentLink[];
  citedByLinks: EvidenceBackedPrecedentLink[];
}

export interface PrecedentIntelligenceQuery {
  caseId?: string;
  relationshipType?: string;
  derivedStatus?: string;
}

export interface PrecedentIntelligenceQueryResult {
  ok: boolean;
  error?: string;
  chains: PrecedentCaseChain[];
  relationships: EvidenceBackedPrecedentLink[];
  cases: Array<{
    id: string;
    caseTitle: string;
    citation: string;
    courtName: string;
    derivedStatus: PrecedentTreatmentStatus;
    citingCount: number;
    citedByCount: number;
    syntheticDemoRecord: boolean;
  }>;
  storagePolicy: PrecedentStoragePolicy;
  disclaimer: LocalizedPrecedentText;
}

export interface PrecedentSubmissionPayload {
  citingCaseId?: string;
  targetCaseId?: string;
  relationshipType?: string;
  sourceReference?: string;
  paragraphOrExcerptRef?: string;
  verificationRecordId?: string;
  reviewerId?: string;
  reviewedAt?: string;
  fourPartVerification?: Partial<FourPartVerificationRecord>;
}

export interface PrecedentSubmissionValidationResult {
  ok: boolean;
  errors: string[];
  derivedStatusPreview?: PrecedentTreatmentStatus;
  storagePolicy: PrecedentStoragePolicy;
}

export const PRECEDENT_INTELLIGENCE_DISCLAIMER: LocalizedPrecedentText = {
  en: 'Evidence-Gated Precedent Intelligence: Absence of negative treatment NEVER implies "good_law". Every precedent link requires complete source, paragraph/excerpt, verification record ID, reviewer, timestamp, and 4-part Sole-Owner verification. All current relationships are explicitly labeled synthetic structural demos — never cite in court.',
  pa: 'ਸਬੂਤ-ਅਧਾਰਤ ਪੂਰਵ-ਨਿਰਣਾ ਸੂਝ: ਨਕਾਰਾਤਮਕ ਟਿੱਪਣੀ ਨਾ ਮਿਲਣ ਦਾ ਅਰਥ ਕਦੇ ਵੀ "good_law" ਨਹੀਂ ਹੁੰਦਾ। ਹਰ ਸਬੰਧ ਲਈ ਪੂਰਾ ਸਰੋਤ, ਪੈਰਾ ਹਵਾਲਾ, ਤਸਦੀਕ ਰਿਕਾਰਡ ID, ਸਮੀਖਿਅਕ, ਸਮਾਂ ਅਤੇ 4-ਭਾਗੀ ਮਾਲਕ-ਤਸਦੀਕ ਲਾਜ਼ਮੀ ਹੈ। ਮੌਜੂਦਾ ਸਬੰਧ ਸਿਰਫ਼ ਨਕਲੀ ਡੈਮੋ ਹਨ — ਅਦਾਲਤ ਵਿੱਚ ਹਵਾਲਾ ਨਾ ਦਿਓ।',
  hi: 'साक्ष्य-आधारित पूर्वनिर्णय बुद्धिमत्ता: नकारात्मक टिप्पणी न मिलने का अर्थ कभी भी "good_law" नहीं होता। प्रत्येक संबंध के लिए पूर्ण स्रोत, पैरा उद्धरण, सत्यापन रिकॉर्ड ID, समीक्षक, समय और 4-भाग स्वामी-सत्यापन अनिवार्य है। वर्तमान संबंध केवल सिंथेटिक डेमो हैं — न्यायालय में उद्धृत न करें।',
};

export const RELATIONSHIP_TYPE_LABELS: Record<PrecedentRelationshipType, LocalizedPrecedentText> = {
  positively_verified_with_evidence: TREATMENT_BADGE_LABELS.positively_verified_with_evidence,
  distinguished: TREATMENT_BADGE_LABELS.distinguished,
  doubted: TREATMENT_BADGE_LABELS.doubted,
  overruled_in_part: TREATMENT_BADGE_LABELS.overruled_in_part,
  overruled: TREATMENT_BADGE_LABELS.overruled,
};

export const PRECEDENT_INTELLIGENCE_UI_COPY: Record<
  'en' | 'pa' | 'hi',
  {
    eyebrow: string;
    heading: string;
    subheading: string;
    caseSelectorLabel: string;
    relationshipFilterLabel: string;
    allRelationships: string;
    citingHeading: string;
    citedByHeading: string;
    noLinksInChain: string;
    expandEvidence: string;
    hideEvidence: string;
    validatorTitle: string;
    validatorSubtitle: string;
    backToSearch: string;
  }
> = {
  en: {
    eyebrow: 'Phase 43 · Evidence-Backed Precedent Intelligence',
    heading: 'Precedent Intelligence & Treatment Chains',
    subheading:
      'Inspect citing ↔ cited precedent relationships, exact paragraph/excerpt citations, and 4-part Sole-Owner verification records. Never assumes "good_law".',
    caseSelectorLabel: 'Select Indexed Case Record',
    relationshipFilterLabel: 'Filter Relationship Type',
    allRelationships: 'All Relationship Types',
    citingHeading: 'Outgoing: This Case Cites',
    citedByHeading: 'Incoming: Cited By Subsequent Cases',
    noLinksInChain: 'No evidence-backed precedent links recorded for this direction yet.',
    expandEvidence: 'Inspect Evidence & 4-Part Verification',
    hideEvidence: 'Hide Evidence Details',
    validatorTitle: 'Live Evidence & 4-Part Verification Gate (POST /api/precedent-intelligence)',
    validatorSubtitle:
      'Test server-side enforcement: good_law, missing evidence metadata, and official-URL-only payloads are rejected with HTTP 422.',
    backToSearch: 'Back to Judgment & Citation Search',
  },
  pa: {
    eyebrow: 'ਫੇਜ਼ 43 · ਸਬੂਤ-ਅਧਾਰਤ ਪੂਰਵ-ਨਿਰਣਾ ਸੂਝ',
    heading: 'ਪੂਰਵ-ਨਿਰਣਾ ਸੂਝ ਅਤੇ ਸਬੰਧ ਲੜੀ',
    subheading:
      'ਹਵਾਲਾ ਦੇਣ ਵਾਲੇ ↔ ਹਵਾਲੇ ਵਾਲੇ ਕੇਸਾਂ ਦੇ ਸਬੰਧ, ਪੈਰਾ ਹਵਾਲੇ ਅਤੇ 4-ਭਾਗੀ ਮਾਲਕ-ਤਸਦੀਕ ਰਿਕਾਰਡ ਵੇਖੋ। ਕਦੇ ਵੀ "good_law" ਨਹੀਂ ਮੰਨਿਆ ਜਾਂਦਾ।',
    caseSelectorLabel: 'ਸੂਚੀਬੱਧ ਕੇਸ ਰਿਕਾਰਡ ਚੁਣੋ',
    relationshipFilterLabel: 'ਸਬੰਧ ਦੀ ਕਿਸਮ ਫਿਲਟਰ ਕਰੋ',
    allRelationships: 'ਸਾਰੀਆਂ ਸਬੰਧ ਕਿਸਮਾਂ',
    citingHeading: 'ਬਾਹਰੀ: ਇਹ ਕੇਸ ਹਵਾਲਾ ਦਿੰਦਾ ਹੈ',
    citedByHeading: 'ਅੰਦਰੂਨੀ: ਬਾਅਦ ਦੇ ਕੇਸਾਂ ਵੱਲੋਂ ਹਵਾਲਾ',
    noLinksInChain: 'ਇਸ ਦਿਸ਼ਾ ਲਈ ਅਜੇ ਕੋਈ ਸਬੂਤ-ਅਧਾਰਤ ਪੂਰਵ-ਨਿਰਣਾ ਸਬੰਧ ਦਰਜ ਨਹੀਂ ਹੈ।',
    expandEvidence: 'ਸਬੂਤ ਅਤੇ 4-ਭਾਗੀ ਤਸਦੀਕ ਵੇਖੋ',
    hideEvidence: 'ਸਬੂਤ ਵੇਰਵੇ ਲੁਕਾਓ',
    validatorTitle: 'ਲਾਈਵ ਸਬੂਤ ਅਤੇ 4-ਭਾਗੀ ਤਸਦੀਕ ਗੇਟ (POST /api/precedent-intelligence)',
    validatorSubtitle:
      'ਸਰਵਰ-ਸਾਈਡ ਨਿਯਮ ਪਰਖੋ: good_law, ਅਧੂਰੇ ਸਬੂਤ, ਅਤੇ ਸਿਰਫ਼-URL ਪੇਲੋਡ HTTP 422 ਨਾਲ ਰੱਦ ਕੀਤੇ ਜਾਂਦੇ ਹਨ।',
    backToSearch: 'ਫੈਸਲਾ ਅਤੇ ਹਵਾਲਾ ਖੋਜ ਤੇ ਵਾਪਸ ਜਾਓ',
  },
  hi: {
    eyebrow: 'फेज़ 43 · साक्ष्य-आधारित पूर्वनिर्णय बुद्धिमत्ता',
    heading: 'पूर्वनिर्णय बुद्धिमत्ता और उपचार श्रृंखला',
    subheading:
      'उद्धृत करने वाले ↔ उद्धृत मामलों के संबंध, पैरा उद्धरण और 4-भाग स्वामी-सत्यापन रिकॉर्ड देखें। कभी भी "good_law" नहीं माना जाता।',
    caseSelectorLabel: 'सूचीबद्ध मामला रिकॉर्ड चुनें',
    relationshipFilterLabel: 'संबंध प्रकार फ़िल्टर करें',
    allRelationships: 'सभी संबंध प्रकार',
    citingHeading: 'बहिर्गामी: यह मामला उद्धृत करता है',
    citedByHeading: 'आगामी: बाद के मामलों द्वारा उद्धृत',
    noLinksInChain: 'इस दिशा के लिए अभी कोई साक्ष्य-आधारित पूर्वनिर्णय संबंध दर्ज नहीं है।',
    expandEvidence: 'साक्ष्य और 4-भाग सत्यापन देखें',
    hideEvidence: 'साक्ष्य विवरण छिपाएं',
    validatorTitle: 'लाइव साक्ष्य और 4-भाग सत्यापन गेट (POST /api/precedent-intelligence)',
    validatorSubtitle:
      'सर्वर-साइड प्रवर्तन जांचें: good_law, अधूरा साक्ष्य, और केवल-URL पेलोड HTTP 422 के साथ अस्वीकार किए जाते हैं।',
    backToSearch: 'निर्णय और उद्धरण खोज पर वापस जाएं',
  },
};

export function formatPrecedentLocalizedText(
  text: LocalizedPrecedentText,
  language: PrecedentLanguage
): string {
  if (language === 'en-pa' || language === 'bilingual') {
    return `${text.en} · ${text.pa}`;
  }
  return text[language];
}

function makeDraftFourPart(officialSourceUrl: string): FourPartVerificationRecord {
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

/**
 * Curated structural precedent relationships built strictly on existing INDEXED_JUDGMENT_RECORDS IDs.
 * Zero real Indian judgments, citations, bench names, or overruling histories are fabricated.
 */
export const PRECEDENT_RELATIONSHIP_GRAPH: EvidenceBackedPrecedentLink[] = [
  {
    id: 'rel-demo-01',
    citingCaseId: 'synth-demo-phhc-db-bsa-23',
    targetCaseId: 'prec-sample-bail-checklist',
    relationshipType: 'distinguished',
    sourceReference: 'https://highcourtchd.gov.in/ (Synthetic Fixture Cross-Reference)',
    paragraphOrExcerptRef:
      'Demo Para 18 — Distinguishes custodial discovery statement scrutiny under Sec. 23 BSA from initial remand checklist criteria.',
    verificationRecordId: 'synth-ver-rec-001',
    reviewerId: 'demo-editorial-queue',
    reviewedAt: '2026-12-20T00:00:00.000Z',
    editorialStage: 'draft',
    fourPartVerification: makeDraftFourPart('https://highcourtchd.gov.in/'),
    syntheticDemoRelationship: true,
    syntheticDemoNotice:
      'SYNTHETIC DEMO — NOT A REAL JUDGMENT RELATIONSHIP. Structural evidence-chain fixture only; awaiting Sole-Owner replacement.',
    summaryNote: {
      en: 'Structural demo showing how a "distinguished" treatment link carries exact paragraph/excerpt evidence while staying draft until 4-part Sole-Owner sign-off.',
      pa: 'ਢਾਂਚਾਗਤ ਡੈਮੋ ਜੋ ਦਰਸਾਉਂਦਾ ਹੈ ਕਿ "ਵੱਖਰਾ ਕੀਤਾ" (distinguished) ਸਬੰਧ ਲਈ ਪੂਰਾ ਪੈਰਾ ਸਬੂਤ ਲਾਜ਼ਮੀ ਹੈ।',
      hi: 'संरचनात्मक डेमो जो दिखाता है कि "विभेदित" (distinguished) संबंध के लिए सटीक पैरा साक्ष्य अनिवार्य है।',
    },
  },
  {
    id: 'rel-demo-02',
    citingCaseId: 'sample-j-01',
    targetCaseId: 'prec-sample-constitution-531',
    relationshipType: 'positively_verified_with_evidence',
    sourceReference: 'https://highcourtchd.gov.in/ (Synthetic Transitional Savings Demo)',
    paragraphOrExcerptRef:
      'Demo Para 11 — Applies transitional savings principle under Sec. 531 BNSS for pending CrPC proceedings instituted prior to 1 July 2024.',
    verificationRecordId: 'synth-ver-rec-002',
    reviewerId: 'demo-editorial-queue',
    reviewedAt: '2026-12-20T00:00:00.000Z',
    editorialStage: 'draft',
    fourPartVerification: makeDraftFourPart('https://highcourtchd.gov.in/'),
    syntheticDemoRelationship: true,
    syntheticDemoNotice:
      'SYNTHETIC DEMO — NOT A REAL JUDGMENT RELATIONSHIP. Demonstrates that a draft positive link does NOT grant verified status until all 4 pillars pass.',
    summaryNote: {
      en: 'Structural demo: even with positive evidence metadata, derived status stays "unverified" until all 4 verification pillars are completed by the Sole Owner.',
      pa: 'ਢਾਂਚਾਗਤ ਡੈਮੋ: 4-ਭਾਗੀ ਮਾਲਕ-ਤਸਦੀਕ ਪੂਰੀ ਹੋਣ ਤੱਕ ਸਕਾਰਾਤਮਕ ਸਬੰਧ ਵੀ "ਅਣ-ਤਸਦੀਕਸ਼ੁਦਾ" ਹੀ ਰਹਿੰਦਾ ਹੈ।',
      hi: 'संरचनात्मक डेमो: 4-भाग स्वामी-सत्यापन पूर्ण होने तक सकारात्मक संबंध भी "असत्यापित" ही रहता है।',
    },
  },
  {
    id: 'rel-demo-03',
    citingCaseId: 'prec-sample-phhc-ndps-52a',
    targetCaseId: 'sample-j-02',
    relationshipType: 'doubted',
    sourceReference: 'https://highcourtchd.gov.in/ (Synthetic NDPS Sec. 52A Demo)',
    paragraphOrExcerptRef:
      'Demo Para 22 — Expresses doubt over delayed sampling certification where Magistrate inventory under Sec. 52A NDPS lacks contemporaneous endorsement.',
    verificationRecordId: 'synth-ver-rec-003',
    reviewerId: 'demo-editorial-queue',
    reviewedAt: '2026-12-20T00:00:00.000Z',
    editorialStage: 'draft',
    fourPartVerification: makeDraftFourPart('https://highcourtchd.gov.in/'),
    syntheticDemoRelationship: true,
    syntheticDemoNotice:
      'SYNTHETIC DEMO — NOT A REAL JUDGMENT RELATIONSHIP. Structural NDPS Section 52A scrutiny fixture only.',
    summaryNote: {
      en: 'Structural demo illustrating evidence-backed "doubted" treatment on NDPS Section 52A Magistrate inventory procedure.',
      pa: 'NDPS ਧਾਰਾ 52A ਮੈਜਿਸਟ੍ਰੇਟ ਇਨਵੈਂਟਰੀ ਪ੍ਰਕਿਰਿਆ ਉੱਤੇ ਸਬੂਤ-ਅਧਾਰਤ "ਸ਼ੱਕੀ" (doubted) ਸਬੰਧ ਦਾ ਡੈਮੋ।',
      hi: 'NDPS धारा 52A मजिस्ट्रेट इन्वेंटरी प्रक्रिया पर साक्ष्य-आधारित "संदिग्ध" (doubted) संबंध का डेमो।',
    },
  },
  {
    id: 'rel-demo-04',
    citingCaseId: 'synth-demo-sangrur-bail-482',
    targetCaseId: 'sample-j-03',
    relationshipType: 'overruled_in_part',
    sourceReference: 'https://services.ecourts.gov.in/ (Synthetic Sangrur Practice Demo)',
    paragraphOrExcerptRef:
      'Demo Para 9 — Flags partial narrowing of written grounds of arrest timing for remand production practice training.',
    verificationRecordId: 'synth-ver-rec-004',
    reviewerId: 'demo-editorial-queue',
    reviewedAt: '2026-12-20T00:00:00.000Z',
    editorialStage: 'draft',
    fourPartVerification: makeDraftFourPart('https://services.ecourts.gov.in/'),
    syntheticDemoRelationship: true,
    syntheticDemoNotice:
      'SYNTHETIC DEMO — NOT A REAL JUDGMENT RELATIONSHIP. Structural training fixture only; never cite in any court.',
    summaryNote: {
      en: 'Structural demo showing how an evidence-backed "overruled_in_part" link surfaces cautionary status with paragraph reference.',
      pa: 'ਸਬੂਤ-ਅਧਾਰਤ "ਅੰਸ਼ਕ ਤੌਰ ਤੇ ਰੱਦ" (overruled_in_part) ਸਬੰਧ ਅਤੇ ਪੈਰਾ ਹਵਾਲੇ ਦਾ ਢਾਂਚਾਗਤ ਡੈਮੋ।',
      hi: 'साक्ष्य-आधारित "आंशिक रूप से निरस्त" (overruled_in_part) संबंध और पैरा उद्धरण का संरचनात्मक डेमो।',
    },
  },
  {
    id: 'rel-demo-05',
    citingCaseId: 'synth-demo-phhc-db-bsa-23',
    targetCaseId: 'sample-j-01',
    relationshipType: 'positively_verified_with_evidence',
    sourceReference: 'https://highcourtchd.gov.in/ (Synthetic Division Bench Cross-Link)',
    paragraphOrExcerptRef:
      'Demo Para 6 — References transitional statutory framework for post-1 July 2024 trial evidence evaluation.',
    verificationRecordId: 'synth-ver-rec-005',
    reviewerId: 'demo-editorial-queue',
    reviewedAt: '2026-12-20T00:00:00.000Z',
    editorialStage: 'draft',
    fourPartVerification: makeDraftFourPart('https://highcourtchd.gov.in/'),
    syntheticDemoRelationship: true,
    syntheticDemoNotice:
      'SYNTHETIC DEMO — NOT A REAL JUDGMENT RELATIONSHIP. Structural multi-hop citation chain fixture only.',
    summaryNote: {
      en: 'Structural demo linking Division Bench discovery fixture to transitional BNSS/CrPC sample record.',
      pa: 'ਡਿਵੀਜ਼ਨ ਬੈਂਚ ਡੈਮੋ ਨੂੰ BNSS/CrPC ਤਬਦੀਲੀ ਨਮੂਨਾ ਰਿਕਾਰਡ ਨਾਲ ਜੋੜਨ ਵਾਲਾ ਢਾਂਚਾਗਤ ਡੈਮੋ।',
      hi: 'डिवीजन बेंच डेमो को BNSS/CrPC संक्रमण नमूना रिकॉर्ड से जोड़ने वाला संरचनात्मक डेमो।',
    },
  },
];

export function assertPrecedentStorageSafety(): PrecedentStoragePolicy {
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

const NEGATIVE_SEVERITY_ORDER: readonly PrecedentRelationshipType[] = [
  'overruled',
  'overruled_in_part',
  'doubted',
  'distinguished',
] as const;

/**
 * Deterministically derives honest precedent status strictly from evidence-backed links
 * and 4-part verification state. NEVER infers or returns "good_law".
 */
export function derivePrecedentStatusFromEvidence(
  targetCaseId: string,
  links: ReadonlyArray<EvidenceBackedPrecedentLink>,
  targetVerification?: FourPartVerificationRecord
): DerivedPrecedentStatusResult {
  const indexedTarget: IndexedJudgmentRecord | undefined = INDEXED_JUDGMENT_RECORDS.find(
    (r) => r.id === targetCaseId
  );
  const effectiveTargetVerification = targetVerification ?? indexedTarget?.fourPartVerification;
  const targetFourPartCheck = validateFourPartVerification(effectiveTargetVerification);

  const incoming = links.filter((l) => l.targetCaseId === targetCaseId);
  const validLinks: EvidenceBackedPrecedentLink[] = [];
  let rejectedEvidenceFreeCount = 0;

  for (const link of incoming) {
    const check = validatePrecedentRelationship(link);
    if (check.ok && link.citingCaseId !== link.targetCaseId) {
      validLinks.push(link);
    } else {
      rejectedEvidenceFreeCount += 1;
    }
  }

  for (const negType of NEGATIVE_SEVERITY_ORDER) {
    const match = validLinks.find((l) => l.relationshipType === negType);
    if (match) {
      return {
        targetCaseId,
        derivedStatus: negType,
        fourPartVerified: targetFourPartCheck.ok && validateFourPartVerification(match.fourPartVerification).ok,
        validEvidenceCount: validLinks.length,
        rejectedEvidenceFreeCount,
        rationale: `Derived "${negType}" from evidence-backed link ${match.id} (${match.paragraphOrExcerptRef}).`,
      };
    }
  }

  const verifiedPositive = validLinks.find(
    (l) =>
      l.relationshipType === 'positively_verified_with_evidence' &&
      validateFourPartVerification(l.fourPartVerification).ok
  );
  if (verifiedPositive && targetFourPartCheck.ok) {
    return {
      targetCaseId,
      derivedStatus: 'positively_verified_with_evidence',
      fourPartVerified: true,
      validEvidenceCount: validLinks.length,
      rejectedEvidenceFreeCount,
      rationale: `Positively verified with 4-part proof and evidence link ${verifiedPositive.id}.`,
    };
  }

  if (targetFourPartCheck.ok) {
    return {
      targetCaseId,
      derivedStatus: 'no_negative_treatment_found',
      fourPartVerified: true,
      validEvidenceCount: validLinks.length,
      rejectedEvidenceFreeCount,
      rationale:
        '4-part subsequent treatment check completed with no negative links discovered. Explicitly NOT classified as "good_law".',
    };
  }

  return {
    targetCaseId,
    derivedStatus: 'unverified',
    fourPartVerified: false,
    validEvidenceCount: validLinks.length,
    rejectedEvidenceFreeCount,
    rationale:
      validLinks.length > 0
        ? 'Draft evidence link(s) recorded, but 4-part Sole-Owner verification is incomplete; remains "unverified".'
        : 'No 4-part Sole-Owner verification completed; status remains "unverified".',
  };
}

/**
 * Enforces lib/legal-verification.ts on candidate precedent relationship submissions.
 * Rejects good_law, missing evidence metadata, self-citation loops, and URL-only verification.
 */
export function validatePrecedentRelationshipSubmission(
  payload: PrecedentSubmissionPayload
): PrecedentSubmissionValidationResult {
  const storagePolicy = assertPrecedentStorageSafety();
  const errors: string[] = [];

  if (payload.relationshipType === 'good_law') {
    errors.push(
      'Forbidden relationshipType "good_law": absence of negative treatment never establishes good law. Use an explicit evidence-backed treatment status.'
    );
  }

  if (
    payload.citingCaseId &&
    payload.targetCaseId &&
    payload.citingCaseId.trim() === payload.targetCaseId.trim()
  ) {
    errors.push('Self-citation rejected: citingCaseId and targetCaseId must reference distinct case records.');
  }

  const relCheck = validatePrecedentRelationship({
    citingCaseId: payload.citingCaseId ?? '',
    targetCaseId: payload.targetCaseId ?? '',
    relationshipType: payload.relationshipType as PrecedentRelationshipInput['relationshipType'],
    sourceReference: payload.sourceReference ?? '',
    paragraphOrExcerptRef: payload.paragraphOrExcerptRef ?? '',
    verificationRecordId: payload.verificationRecordId ?? '',
    reviewerId: payload.reviewerId ?? '',
    reviewedAt: payload.reviewedAt ?? '',
  });
  if (!relCheck.ok) {
    errors.push(...relCheck.errors);
  }

  const fourPartCheck = validateFourPartVerification(payload.fourPartVerification);
  if (!fourPartCheck.ok) {
    errors.push(...fourPartCheck.errors);
  }

  if (payload.relationshipType && payload.relationshipType !== 'good_law') {
    const treatmentCheck = validatePrecedentTreatment({
      status: payload.relationshipType,
      evidenceCount: relCheck.ok ? 1 : 0,
      verification: payload.fourPartVerification as FourPartVerificationRecord | undefined,
    });
    if (!treatmentCheck.ok) {
      errors.push(...treatmentCheck.errors);
    }
  }

  const uniqueErrors = Array.from(new Set(errors));
  if (uniqueErrors.length > 0) {
    return {
      ok: false,
      errors: uniqueErrors,
      storagePolicy,
    };
  }

  return {
    ok: true,
    errors: [],
    derivedStatusPreview: payload.relationshipType as PrecedentTreatmentStatus,
    storagePolicy,
  };
}

export function queryPrecedentIntelligence(
  query: PrecedentIntelligenceQuery = {}
): PrecedentIntelligenceQueryResult {
  const storagePolicy = assertPrecedentStorageSafety();

  if (query.derivedStatus === 'good_law' || query.relationshipType === 'good_law') {
    return {
      ok: false,
      error:
        'Status "good_law" is forbidden in CLPAV4. Query by an evidence-gated status (unverified, no_negative_treatment_found, positively_verified_with_evidence, distinguished, doubted, overruled_in_part, overruled).',
      chains: [],
      relationships: [],
      cases: [],
      storagePolicy,
      disclaimer: PRECEDENT_INTELLIGENCE_DISCLAIMER,
    };
  }

  if (
    query.derivedStatus &&
    query.derivedStatus !== 'all' &&
    !(PRECEDENT_TREATMENT_STATUSES as readonly string[]).includes(query.derivedStatus)
  ) {
    return {
      ok: false,
      error: `Unsupported derivedStatus "${query.derivedStatus}".`,
      chains: [],
      relationships: [],
      cases: [],
      storagePolicy,
      disclaimer: PRECEDENT_INTELLIGENCE_DISCLAIMER,
    };
  }

  if (
    query.relationshipType &&
    query.relationshipType !== 'all' &&
    !(PRECEDENT_RELATIONSHIP_TYPES as readonly string[]).includes(query.relationshipType)
  ) {
    return {
      ok: false,
      error: `Unsupported relationshipType "${query.relationshipType}".`,
      chains: [],
      relationships: [],
      cases: [],
      storagePolicy,
      disclaimer: PRECEDENT_INTELLIGENCE_DISCLAIMER,
    };
  }

  const allChains: PrecedentCaseChain[] = INDEXED_JUDGMENT_RECORDS.map((record) => {
    const derived = derivePrecedentStatusFromEvidence(
      record.id,
      PRECEDENT_RELATIONSHIP_GRAPH,
      record.fourPartVerification
    );
    const citingLinks = PRECEDENT_RELATIONSHIP_GRAPH.filter((l) => l.citingCaseId === record.id);
    const citedByLinks = PRECEDENT_RELATIONSHIP_GRAPH.filter((l) => l.targetCaseId === record.id);

    return {
      caseId: record.id,
      caseTitle: record.caseTitle,
      citation: record.citation,
      courtName: record.courtName,
      benchLabel: record.benchLabel,
      decisionDate: record.decisionDate,
      editorialStage: record.editorialStage,
      derivedStatus: derived.derivedStatus,
      fourPartVerified: derived.fourPartVerified,
      validEvidenceCount: derived.validEvidenceCount,
      rejectedEvidenceFreeCount: derived.rejectedEvidenceFreeCount,
      rationale: derived.rationale,
      syntheticDemoRecord: record.syntheticDemoRecord,
      syntheticDemoNotice: record.syntheticDemoNotice,
      citingLinks,
      citedByLinks,
    };
  });

  const cases = allChains.map((c) => ({
    id: c.caseId,
    caseTitle: c.caseTitle,
    citation: c.citation,
    courtName: c.courtName,
    derivedStatus: c.derivedStatus,
    citingCount: c.citingLinks.length,
    citedByCount: c.citedByLinks.length,
    syntheticDemoRecord: c.syntheticDemoRecord,
  }));

  let filteredChains = allChains;
  if (query.caseId && query.caseId !== 'all') {
    filteredChains = filteredChains.filter((c) => c.caseId === query.caseId);
  }
  if (query.derivedStatus && query.derivedStatus !== 'all') {
    filteredChains = filteredChains.filter((c) => c.derivedStatus === query.derivedStatus);
  }

  let filteredRelationships = [...PRECEDENT_RELATIONSHIP_GRAPH];
  if (query.caseId && query.caseId !== 'all') {
    filteredRelationships = filteredRelationships.filter(
      (l) => l.citingCaseId === query.caseId || l.targetCaseId === query.caseId
    );
  }
  if (query.relationshipType && query.relationshipType !== 'all') {
    filteredRelationships = filteredRelationships.filter(
      (l) => l.relationshipType === query.relationshipType
    );
    filteredChains = filteredChains.map((c) => ({
      ...c,
      citingLinks: c.citingLinks.filter((l) => l.relationshipType === query.relationshipType),
      citedByLinks: c.citedByLinks.filter((l) => l.relationshipType === query.relationshipType),
    }));
  }

  return {
    ok: true,
    chains: filteredChains,
    relationships: filteredRelationships,
    cases,
    storagePolicy,
    disclaimer: PRECEDENT_INTELLIGENCE_DISCLAIMER,
  };
}
