import {
  canPersistToUnencryptedLocalStorage,
  evaluateBriefExportReadiness,
  type BriefExportReadiness,
  type OfflineStorageRecordType,
} from '@/lib/legal-verification';

export type ClientStorageDataKind =
  | 'ui_preference'
  | 'bookmark_metadata'
  | 'client_note'
  | 'case_file_note';

export interface ClientStorageWriteInput {
  key: string;
  value: string;
  dataKind: ClientStorageDataKind;
  isEncrypted?: boolean;
}

export interface StorageLike {
  setItem(key: string, value: string): void;
}

export interface SafeStorageWriteResult {
  persisted: boolean;
  blockedByPrivacyGuard: boolean;
  reason: string;
}

const TEN_PLUS_DIGITS_RE = /\b\d{10,}\b/;
const EMAIL_RE = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i;
const CONFIDENTIAL_KEYWORDS = [
  'confidential',
  'client note',
  'privileged',
  'real client',
  'accused mobile',
  'aadhaar',
  'pan card',
  'bank account',
] as const;

export function detectConfidentialOrPiiContent(text: string): {
  hasConfidentialOrPii: boolean;
  reasons: string[];
} {
  const reasons: string[] = [];
  const lower = text.toLowerCase();

  if (TEN_PLUS_DIGITS_RE.test(text)) {
    reasons.push('Contains 10+ digit identifier or phone/Aadhaar-like number.');
  }
  if (EMAIL_RE.test(text)) {
    reasons.push('Contains email address PII.');
  }
  for (const keyword of CONFIDENTIAL_KEYWORDS) {
    if (lower.includes(keyword)) {
      reasons.push(`Contains confidential client-data marker ("${keyword}").`);
      break;
    }
  }

  return {
    hasConfidentialOrPii: reasons.length > 0,
    reasons,
  };
}

function mapDataKindToRecordType(kind: ClientStorageDataKind): OfflineStorageRecordType {
  if (kind === 'bookmark_metadata') return 'public_bookmark';
  return kind;
}

export function evaluateClientStorageWrite(input: ClientStorageWriteInput): {
  allowed: boolean;
  reason: string;
} {
  const isEncrypted = Boolean(input.isEncrypted);
  const piiCheck = detectConfidentialOrPiiContent(input.value);
  const decision = canPersistToUnencryptedLocalStorage({
    recordType: mapDataKindToRecordType(input.dataKind),
    containsConfidentialClientData: piiCheck.hasConfidentialOrPii,
    isEncrypted,
  });

  if (!decision.allowed && piiCheck.hasConfidentialOrPii) {
    return {
      allowed: false,
      reason: `Blocked by privacy guard: ${decision.reason} ${piiCheck.reasons.join(' ')}`.trim(),
    };
  }

  return decision;
}

export function safeSetLocalStorageItem(
  input: ClientStorageWriteInput & { storage?: StorageLike | null }
): SafeStorageWriteResult {
  const decision = evaluateClientStorageWrite(input);
  if (!decision.allowed) {
    return {
      persisted: false,
      blockedByPrivacyGuard: true,
      reason: decision.reason,
    };
  }

  const targetStorage: StorageLike | null =
    input.storage !== undefined
      ? input.storage
      : typeof window !== 'undefined'
        ? window.localStorage
        : null;

  if (!targetStorage) {
    return {
      persisted: false,
      blockedByPrivacyGuard: false,
      reason: 'Browser storage unavailable in current environment.',
    };
  }

  try {
    targetStorage.setItem(input.key, input.value);
    return {
      persisted: true,
      blockedByPrivacyGuard: false,
      reason: decision.reason,
    };
  } catch {
    return {
      persisted: false,
      blockedByPrivacyGuard: false,
      reason: 'Device storage unavailable or quota exceeded.',
    };
  }
}

export function buildNonFilingReadyExportText(input: {
  itemId: string;
  title: string;
  body: string;
  editorialStage?: 'draft' | 'legal_review' | 'verified';
}): {
  text: string;
  readiness: BriefExportReadiness;
} {
  const readiness = evaluateBriefExportReadiness([
    {
      id: input.itemId,
      title: input.title,
      editorialStage: input.editorialStage ?? 'draft',
      verification: {
        officialSourceUrl: '',
        documentVerified: false,
        caseIdentityVerified: false,
        relevantParagraphsVerified: false,
        subsequentTreatmentChecked: false,
        verifiedParagraphRefs: [],
        reviewerId: '',
        reviewedAt: '',
      },
    },
  ]);

  const checklistLines = readiness.mandatoryChecklist
    .map((item, idx) => `  ${idx + 1}. [ ] ${item}`)
    .join('\n');

  const text = [
    '========================================================================',
    `${readiness.disclaimer}`,
    `Export Title: ${input.title}`,
    `Filing Ready: ${String(readiness.filingReady)} | Requires Advocate Verification: ${String(readiness.requiresAdvocateVerification)}`,
    '========================================================================',
    '',
    input.body.trim(),
    '',
    '------------------------------------------------------------------------',
    'MANDATORY ADVOCATE VERIFICATION CHECKLIST (BEFORE ANY COURT USE):',
    checklistLines,
    '------------------------------------------------------------------------',
  ].join('\n');

  return { text, readiness };
}
