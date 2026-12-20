import { z } from 'zod';

/**
 * Priority #1 — Verified Legal-Data Core & Editorial Approval Engine
 * Enforces all 7 Owner-mandated architecture corrections for CLPAV4 Phases 41–55:
 * 1. Never assume good_law from absence of negative treatment.
 * 2. Require explicit evidence metadata on every precedent relationship.
 * 3. Official-domain URL alone never establishes correctness (4-part verification required).
 * 4. Block confidential client notes from unencrypted localStorage.
 * 5. Enforce 4-way statutory correspondence (equivalent, partial_correspondence, newly_introduced, repealed).
 * 6. Never treat generated courtroom briefs as filing-ready (mandatory advocate-verification gate).
 * 7. Reconciled cleanly with Phases 41–55 without duplicating existing Phase 07/08 governance.
 */

export const EDITORIAL_STAGES = ['draft', 'legal_review', 'verified'] as const;
export type EditorialStage = (typeof EDITORIAL_STAGES)[number];

export const PRECEDENT_TREATMENT_STATUSES = [
  'unverified',
  'no_negative_treatment_found',
  'positively_verified_with_evidence',
  'distinguished',
  'doubted',
  'overruled_in_part',
  'overruled',
] as const;
export type PrecedentTreatmentStatus = (typeof PRECEDENT_TREATMENT_STATUSES)[number];

export const STATUTORY_CORRESPONDENCE_CATEGORIES = [
  'equivalent',
  'partial_correspondence',
  'newly_introduced',
  'repealed',
] as const;
export type StatutoryCorrespondenceCategory =
  (typeof STATUTORY_CORRESPONDENCE_CATEGORIES)[number];

export const OFFICIAL_LEGAL_DOMAINS = [
  'main.sci.gov.in',
  'sci.gov.in',
  'highcourtchd.gov.in',
  'ecourts.gov.in',
  'services.ecourts.gov.in',
  'indiacode.nic.in',
  'egazette.gov.in',
  'legislative.gov.in',
] as const;

export interface FourPartVerificationRecord {
  officialSourceUrl: string;
  documentVerified: boolean;
  caseIdentityVerified: boolean;
  relevantParagraphsVerified: boolean;
  subsequentTreatmentChecked: boolean;
  verifiedParagraphRefs: string[];
  reviewerId: string;
  reviewedAt: string;
}

export interface PrecedentRelationshipInput {
  citingCaseId: string;
  targetCaseId: string;
  relationshipType: Exclude<
    PrecedentTreatmentStatus,
    'unverified' | 'no_negative_treatment_found'
  >;
  sourceReference: string;
  paragraphOrExcerptRef: string;
  verificationRecordId: string;
  reviewerId: string;
  reviewedAt: string;
}

export type OfflineStorageRecordType =
  | 'public_bookmark'
  | 'folder_id'
  | 'ui_preference'
  | 'client_note'
  | 'case_file_note';

export interface BriefCandidateItem {
  id: string;
  title: string;
  editorialStage: EditorialStage;
  verification?: FourPartVerificationRecord;
}

export interface BriefExportReadiness {
  filingReady: false;
  requiresAdvocateVerification: true;
  disclaimer: string;
  mandatoryChecklist: string[];
  includedItemIds: string[];
  excludedUnverifiedIds: string[];
}

const nonEmptyTrimmed = z.string().trim().min(1);

export const FourPartVerificationSchema = z.object({
  officialSourceUrl: z.string().url(),
  documentVerified: z.boolean(),
  caseIdentityVerified: z.boolean(),
  relevantParagraphsVerified: z.boolean(),
  subsequentTreatmentChecked: z.boolean(),
  verifiedParagraphRefs: z.array(nonEmptyTrimmed),
  reviewerId: nonEmptyTrimmed,
  reviewedAt: nonEmptyTrimmed,
});

export const PrecedentRelationshipSchema = z.object({
  citingCaseId: nonEmptyTrimmed,
  targetCaseId: nonEmptyTrimmed,
  relationshipType: z.enum([
    'positively_verified_with_evidence',
    'distinguished',
    'doubted',
    'overruled_in_part',
    'overruled',
  ]),
  sourceReference: nonEmptyTrimmed,
  paragraphOrExcerptRef: nonEmptyTrimmed,
  verificationRecordId: nonEmptyTrimmed,
  reviewerId: nonEmptyTrimmed,
  reviewedAt: nonEmptyTrimmed,
});

export function isOfficialLegalDomainUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') return false;
    const host = parsed.hostname.toLowerCase();
    return OFFICIAL_LEGAL_DOMAINS.some((d) => host === d || host.endsWith(`.${d}`));
  } catch {
    return false;
  }
}

/**
 * Correction #3: Official-domain URL alone NEVER establishes legal correctness.
 * Requires all 4 verification pillars + paragraph refs + reviewer identity.
 */
export function validateFourPartVerification(
  record: Partial<FourPartVerificationRecord> | undefined
): { ok: boolean; errors: string[] } {
  const errors: string[] = [];
  if (!record) {
    return { ok: false, errors: ['Missing 4-part structured verification record.'] };
  }

  const parsed = FourPartVerificationSchema.safeParse(record);
  if (!parsed.success) {
    for (const issue of parsed.error.issues) {
      errors.push(`${issue.path.join('.') || 'record'}: ${issue.message}`);
    }
  }

  if (record.officialSourceUrl && !isOfficialLegalDomainUrl(record.officialSourceUrl)) {
    errors.push('officialSourceUrl must be an HTTPS URL on an approved official court/statute domain.');
  }
  if (!record.documentVerified) {
    errors.push('Document verification (pillar 1 of 4) is incomplete.');
  }
  if (!record.caseIdentityVerified) {
    errors.push('Case identity verification (pillar 2 of 4) is incomplete.');
  }
  if (!record.relevantParagraphsVerified || !record.verifiedParagraphRefs?.length) {
    errors.push('Relevant paragraphs verification (pillar 3 of 4) requires checked paragraph references.');
  }
  if (!record.subsequentTreatmentChecked) {
    errors.push('Subsequent treatment check (pillar 4 of 4) is incomplete.');
  }

  return { ok: errors.length === 0, errors };
}

/**
 * 3-stage sole-owner editorial state machine: draft -> legal_review -> verified.
 * Blocks skipping legal_review, non-owner verification, or incomplete 4-part proof.
 */
export function canTransitionEditorialStage(input: {
  from: EditorialStage;
  to: EditorialStage;
  actorIsSoleOwner: boolean;
  verification?: FourPartVerificationRecord;
}): { allowed: boolean; reasons: string[] } {
  const reasons: string[] = [];

  if (input.from === input.to) {
    return { allowed: true, reasons: [] };
  }

  const allowedTransitions: Record<EditorialStage, EditorialStage[]> = {
    draft: ['legal_review'],
    legal_review: ['draft', 'verified'],
    verified: ['legal_review', 'draft'],
  };

  if (!allowedTransitions[input.from].includes(input.to)) {
    reasons.push(`Invalid stage transition from "${input.from}" to "${input.to}". Must pass through legal_review.`);
  }

  if (input.to === 'verified') {
    if (!input.actorIsSoleOwner) {
      reasons.push('Only the Sole Owner may transition a legal record to verified.');
    }
    const check = validateFourPartVerification(input.verification);
    if (!check.ok) {
      reasons.push(...check.errors);
    }
  }

  return { allowed: reasons.length === 0, reasons };
}

/**
 * Correction #1: Forbids assumed good_law and distinguishes no_negative_treatment_found
 * from positively_verified_with_evidence.
 */
export function validatePrecedentTreatment(input: {
  status: string;
  evidenceCount: number;
  verification?: FourPartVerificationRecord;
}): { ok: boolean; isPositivelyVerified: boolean; errors: string[] } {
  const errors: string[] = [];

  if (input.status === 'good_law') {
    return {
      ok: false,
      isPositivelyVerified: false,
      errors: [
        'Status "good_law" is forbidden; use "no_negative_treatment_found" or "positively_verified_with_evidence".',
      ],
    };
  }

  if (!(PRECEDENT_TREATMENT_STATUSES as readonly string[]).includes(input.status)) {
    return {
      ok: false,
      isPositivelyVerified: false,
      errors: [`Unsupported precedent treatment status "${input.status}".`],
    };
  }

  const status = input.status as PrecedentTreatmentStatus;

  if (status === 'positively_verified_with_evidence') {
    if (input.evidenceCount < 1) {
      errors.push('positively_verified_with_evidence requires at least one verified supporting evidence record.');
    }
    const check = validateFourPartVerification(input.verification);
    if (!check.ok) {
      errors.push(...check.errors);
    }
  }

  if (
    status === 'distinguished' ||
    status === 'doubted' ||
    status === 'overruled_in_part' ||
    status === 'overruled'
  ) {
    if (input.evidenceCount < 1) {
      errors.push(`Treatment status "${status}" requires at least one linked precedent relationship record.`);
    }
  }

  return {
    ok: errors.length === 0,
    isPositivelyVerified: status === 'positively_verified_with_evidence' && errors.length === 0,
    errors,
  };
}

/**
 * Correction #2: Every precedent relationship requires citing case ID, source reference,
 * paragraph/excerpt reference, verification record ID, and reviewer identity.
 */
export function validatePrecedentRelationship(
  rel: PrecedentRelationshipInput
): { ok: boolean; errors: string[] } {
  const parsed = PrecedentRelationshipSchema.safeParse(rel);
  if (!parsed.success) {
    return {
      ok: false,
      errors: parsed.error.issues.map((i) => `${i.path.join('.') || 'relationship'}: ${i.message}`),
    };
  }
  if (rel.citingCaseId.trim() === rel.targetCaseId.trim()) {
    return { ok: false, errors: ['citingCaseId and targetCaseId must reference distinct cases.'] };
  }
  return { ok: true, errors: [] };
}

/**
 * Correction #5: Strictly enforces the 4 statutory correspondence categories.
 */
export function validateStatutoryCorrespondence(
  category: string
): { ok: boolean; category?: StatutoryCorrespondenceCategory; error?: string } {
  if ((STATUTORY_CORRESPONDENCE_CATEGORIES as readonly string[]).includes(category)) {
    return { ok: true, category: category as StatutoryCorrespondenceCategory };
  }
  return {
    ok: false,
    error: `Invalid statutory correspondence "${category}". Must be one of: ${STATUTORY_CORRESPONDENCE_CATEGORIES.join(', ')}.`,
  };
}

/**
 * Correction #4: Never store confidential client notes in unencrypted localStorage.
 */
export function canPersistToUnencryptedLocalStorage(input: {
  recordType: OfflineStorageRecordType;
  containsConfidentialClientData: boolean;
  isEncrypted: boolean;
}): { allowed: boolean; reason: string } {
  if (input.containsConfidentialClientData && !input.isEncrypted) {
    return {
      allowed: false,
      reason: 'Confidential client data must never be persisted to unencrypted localStorage.',
    };
  }

  if (
    (input.recordType === 'client_note' || input.recordType === 'case_file_note') &&
    !input.isEncrypted
  ) {
    return {
      allowed: false,
      reason: 'Client and case-file notes are blocked from unencrypted localStorage.',
    };
  }

  return {
    allowed: true,
    reason: 'Non-sensitive UI/bookmark metadata is permitted in localStorage.',
  };
}

/**
 * Correction #6: Never treat generated courtroom briefs as automatically ready for filing.
 * Excludes draft/legal_review items by default and attaches mandatory advocate checklist.
 */
export function evaluateBriefExportReadiness(
  items: ReadonlyArray<BriefCandidateItem>
): BriefExportReadiness {
  const includedItemIds: string[] = [];
  const excludedUnverifiedIds: string[] = [];

  for (const item of items) {
    const check =
      item.editorialStage === 'verified'
        ? validateFourPartVerification(item.verification)
        : { ok: false, errors: [] };
    if (item.editorialStage === 'verified' && check.ok) {
      includedItemIds.push(item.id);
    } else {
      excludedUnverifiedIds.push(item.id);
    }
  }

  return {
    filingReady: false,
    requiresAdvocateVerification: true,
    disclaimer:
      'DRAFT RESEARCH COMPILATION — NOT READY FOR COURT FILING. Advocate must independently verify every citation, official court order, statutory section (BNS/BNSS/BSA vs. IPC/CrPC/IEA), and Punjab & Haryana High Court / District Court applicability before filing.',
    mandatoryChecklist: [
      'Confirm every cited order against the signed official court portal copy (SCI / P&H HC / eCourts).',
      'Verify subsequent judicial treatment and confirm no later overruling or statutory amendment applies.',
      'Confirm applicable statutory regime (pre-01 July 2024 IPC/CrPC/IEA vs. BNS/BNSS/BSA & Section 531 BNSS transitional savings).',
      'Verify Sangrur / Sunam / P&H High Court local procedural rules and remove all non-filing research notes.',
    ],
    includedItemIds,
    excludedUnverifiedIds,
  };
}
