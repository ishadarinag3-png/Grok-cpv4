/**
 * Phase 04 — Owner Administration Governance, Immutable Audit Trail & Content Revision Utilities
 * Synchronized verbatim with `firebase-blueprint.json` and `firestore.rules`.
 */

export const AUDIT_ACTIONS = [
  'create',
  'update',
  'delete',
  'publish',
  'archive',
  'revert',
  'approve',
  'reject',
  'resolve',
  'withdraw',
] as const;
export type AuditAction = (typeof AUDIT_ACTIONS)[number];

export const AUDIT_ENTITY_TYPES = [
  'judgment',
  'course',
  'lesson',
  'roadmapStage',
  'correction',
  'contentRevision',
  'adminGrant',
  'localityFact',
  'sourceRegistry',
  'precedent',
  'studyChangeNotice',
  'courtAdapter',
  'intakeItem',
  'publicCourtStatus',
  'readerAlertSubscription',
] as const;
export type AuditEntityType = (typeof AUDIT_ENTITY_TYPES)[number];

export const REVISION_TARGET_TYPES = [
  'judgment',
  'course',
  'lesson',
  'roadmapStage',
  'statute',
  'precedent',
  'sourceRegistry',
] as const;
export type RevisionTargetType = (typeof REVISION_TARGET_TYPES)[number];

export const REVISION_STATUSES = [
  'draft',
  'in_review',
  'approved',
  'rejected',
  'superseded',
] as const;
export type RevisionStatus = (typeof REVISION_STATUSES)[number];

export const FIRESTORE_ID_REGEX = /^[a-zA-Z0-9_-]{1,128}$/;
export const SLUG_REGEX = /^[a-z0-9-]{3,120}$/;

export const GOVERNANCE_LIMITS = {
  auditSummaryMin: 3,
  auditSummaryMax: 500,
  sourceUrlMax: 600,
  revisionVersionMax: 32,
  revisionTitleMin: 3,
  revisionTitleMax: 220,
  revisionSummaryMin: 10,
  revisionSummaryMax: 3000,
  reviewNotesMax: 2000,
  lessonTitleMin: 3,
  lessonTitleMax: 220,
  lessonTitleLocalizedMax: 240,
  lessonSummaryMin: 10,
  lessonSummaryMax: 2000,
  lessonContentMin: 10,
  lessonContentMax: 20000,
  lessonPillarShortMax: 400,
  lessonPillarLongMax: 1000,
} as const;

export const ALLOWED_REVISION_TRANSITIONS: Record<RevisionStatus, RevisionStatus[]> = {
  draft: ['in_review'],
  in_review: ['approved', 'rejected', 'draft'],
  approved: ['superseded'],
  rejected: ['draft', 'in_review'],
  superseded: [],
};

export interface AuditEventRow {
  id: string;
  actorUid: string;
  actorEmail: string;
  action: AuditAction;
  entityType: AuditEntityType;
  entityId: string;
  summary: string;
  sourceUrl?: string;
  createdAtLabel: string;
}

export interface ContentRevisionRow {
  id: string;
  targetType: RevisionTargetType;
  targetId: string;
  versionLabel: string;
  title: string;
  changeSummary: string;
  authoritativeSourceUrl?: string;
  reviewNotes?: string;
  status: RevisionStatus;
  authorUid: string;
  reviewerUid?: string;
  updatedAtLabel: string;
}

export interface FirestoreLessonRow {
  id: string;
  courseId: string;
  slug: string;
  title: string;
  titlePa?: string;
  titleHi?: string;
  summary: string;
  contentEn: string;
  contentPa?: string;
  contentHi?: string;
  whoPerforms?: string;
  whichOffice?: string;
  requiredDocument?: string;
  governingStatute?: string;
  nextStep?: string;
  commonObjections?: string;
  remedyProcedure?: string;
  status: 'draft' | 'published';
}

export function slugifyLegal(input: string, maxLen = 120): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, maxLen);
}

export function sanitizeFirestoreId(input: string, fallbackPrefix = 'rec'): string {
  const cleaned = input.replace(/[^a-zA-Z0-9_-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 128);
  if (cleaned.length >= 1 && FIRESTORE_ID_REGEX.test(cleaned)) {
    return cleaned;
  }
  return `${fallbackPrefix}-${Date.now()}`.slice(0, 128);
}

export function isSafeHttpUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) return true;
  if (trimmed.length > GOVERNANCE_LIMITS.sourceUrlMax) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function generateAuditEventId(entityType: AuditEntityType, action: AuditAction): string {
  const rand = Math.random().toString(36).slice(2, 8);
  return sanitizeFirestoreId(`aud-${Date.now()}-${entityType}-${action}-${rand}`, 'aud');
}

export function buildAuditEventFields(input: {
  actorUid: string;
  actorEmail: string;
  action: AuditAction;
  entityType: AuditEntityType;
  entityId: string;
  summary: string;
  sourceUrl?: string;
}): Record<string, string> {
  const entityId = sanitizeFirestoreId(input.entityId, input.entityType);
  const summary = input.summary.trim().slice(0, GOVERNANCE_LIMITS.auditSummaryMax);
  if (summary.length < GOVERNANCE_LIMITS.auditSummaryMin) {
    throw new Error('Audit summary must be at least 3 characters.');
  }

  const fields: Record<string, string> = {
    actorUid: input.actorUid.trim().slice(0, 128),
    actorEmail: input.actorEmail.trim().toLowerCase().slice(0, 200),
    action: input.action,
    entityType: input.entityType,
    entityId,
    summary,
  };

  const trimmedUrl = input.sourceUrl?.trim();
  if (trimmedUrl && isSafeHttpUrl(trimmedUrl)) {
    fields.sourceUrl = trimmedUrl.slice(0, GOVERNANCE_LIMITS.sourceUrlMax);
  }
  return fields;
}

export function validateRevisionDraft(input: {
  targetType: RevisionTargetType;
  targetId: string;
  versionLabel: string;
  title: string;
  changeSummary: string;
  authoritativeSourceUrl?: string;
  reviewNotes?: string;
  status: 'draft' | 'in_review';
}): { ok: true; sanitized: Record<string, string> } | { ok: false; error: string } {
  const targetId = sanitizeFirestoreId(input.targetId, '');
  if (!FIRESTORE_ID_REGEX.test(targetId) || input.targetId.trim().length < 1) {
    return { ok: false, error: 'Target ID must contain only letters, numbers, hyphens, or underscores.' };
  }
  const versionLabel = input.versionLabel.trim().slice(0, GOVERNANCE_LIMITS.revisionVersionMax);
  if (versionLabel.length < 1) {
    return { ok: false, error: 'Version label is required (e.g., v1.1 or 2026-rev1).' };
  }
  const title = input.title.trim().slice(0, GOVERNANCE_LIMITS.revisionTitleMax);
  if (title.length < GOVERNANCE_LIMITS.revisionTitleMin) {
    return { ok: false, error: 'Revision title must be at least 3 characters.' };
  }
  const changeSummary = input.changeSummary.trim().slice(0, GOVERNANCE_LIMITS.revisionSummaryMax);
  if (changeSummary.length < GOVERNANCE_LIMITS.revisionSummaryMin) {
    return { ok: false, error: 'Change summary must be at least 10 characters explaining the legal update.' };
  }
  const sourceUrl = input.authoritativeSourceUrl?.trim() || '';
  if (sourceUrl && !isSafeHttpUrl(sourceUrl)) {
    return { ok: false, error: 'Authoritative source URL must start with https:// or http://.' };
  }

  const sanitized: Record<string, string> = {
    targetType: input.targetType,
    targetId,
    versionLabel,
    title,
    changeSummary,
    status: input.status,
  };
  if (sourceUrl) {
    sanitized.authoritativeSourceUrl = sourceUrl.slice(0, GOVERNANCE_LIMITS.sourceUrlMax);
  }
  const notes = input.reviewNotes?.trim();
  if (notes) {
    sanitized.reviewNotes = notes.slice(0, GOVERNANCE_LIMITS.reviewNotesMax);
  }
  return { ok: true, sanitized };
}

export function validateLessonInput(input: {
  courseId: string;
  title: string;
  titlePa?: string;
  titleHi?: string;
  summary: string;
  contentEn: string;
  contentPa?: string;
  contentHi?: string;
  whoPerforms?: string;
  whichOffice?: string;
  requiredDocument?: string;
  governingStatute?: string;
  nextStep?: string;
  commonObjections?: string;
  remedyProcedure?: string;
  status: 'draft' | 'published';
}): { ok: true; slug: string; fields: Record<string, string> } | { ok: false; error: string } {
  const slug = slugifyLegal(input.title, 120);
  if (!SLUG_REGEX.test(slug)) {
    return { ok: false, error: 'Lesson title must produce a valid URL slug (at least 3 alphanumeric characters).' };
  }
  const title = input.title.trim().slice(0, GOVERNANCE_LIMITS.lessonTitleMax);
  if (title.length < GOVERNANCE_LIMITS.lessonTitleMin) {
    return { ok: false, error: 'Lesson title must be at least 3 characters.' };
  }
  const summary = input.summary.trim().slice(0, GOVERNANCE_LIMITS.lessonSummaryMax);
  if (summary.length < GOVERNANCE_LIMITS.lessonSummaryMin) {
    return { ok: false, error: 'Lesson summary must be at least 10 characters.' };
  }
  const contentEn = input.contentEn.trim().slice(0, GOVERNANCE_LIMITS.lessonContentMax);
  if (contentEn.length < GOVERNANCE_LIMITS.lessonContentMin) {
    return { ok: false, error: 'English lesson content must be at least 10 characters.' };
  }

  const fields: Record<string, string> = {
    slug,
    courseId: input.courseId,
    title,
    summary,
    contentEn,
    status: input.status,
  };

  const optionalShort: Array<[string, string | undefined, number]> = [
    ['titlePa', input.titlePa, GOVERNANCE_LIMITS.lessonTitleLocalizedMax],
    ['titleHi', input.titleHi, GOVERNANCE_LIMITS.lessonTitleLocalizedMax],
    ['contentPa', input.contentPa, GOVERNANCE_LIMITS.lessonContentMax],
    ['contentHi', input.contentHi, GOVERNANCE_LIMITS.lessonContentMax],
    ['whoPerforms', input.whoPerforms, GOVERNANCE_LIMITS.lessonPillarShortMax],
    ['whichOffice', input.whichOffice, GOVERNANCE_LIMITS.lessonPillarShortMax],
    ['requiredDocument', input.requiredDocument, GOVERNANCE_LIMITS.lessonPillarShortMax],
    ['governingStatute', input.governingStatute, GOVERNANCE_LIMITS.lessonPillarShortMax],
    ['nextStep', input.nextStep, GOVERNANCE_LIMITS.lessonPillarShortMax],
    ['commonObjections', input.commonObjections, GOVERNANCE_LIMITS.lessonPillarLongMax],
    ['remedyProcedure', input.remedyProcedure, GOVERNANCE_LIMITS.lessonPillarLongMax],
  ];

  for (const [key, val, maxLen] of optionalShort) {
    const trimmed = val?.trim();
    if (trimmed) {
      fields[key] = trimmed.slice(0, maxLen);
    }
  }

  return { ok: true, slug, fields };
}
