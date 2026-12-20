/**
 * Phase 07 registry foundation (P07.01–P07.04).
 * Pure policy only: does not retrieve URLs, verify documents, authorize writes,
 * or determine binding law. All approval metadata requires a trusted review
 * workflow before persistence or use in a publication gate.
 */
export interface SourceRecord {
  id: string;
  issuer: string;
  jurisdiction: string;
  sourceClass: 'primary' | 'discovery-only';
  officialUrl: string;
  revision: string;
  status: 'active' | 'retired' | 'replaced';
  reviewState: 'pending' | 'reviewed';
  reviewedAt: string | null;
  reviewerId: string | null;
  health: 'unknown' | 'reachable' | 'failed';
  lastAttemptedCheck: string | null;
  lastSuccessfulCheck: string | null;
  permissions: { read: boolean; store: boolean; quote: boolean; export: boolean };
  replacementHistory: ReadonlyArray<{
    previousUrl: string;
    previousRevision: string;
    changedAt: string;
    reason: string;
    changeKind: 'relocation' | 'material-change';
  }>;
}

export interface EvidenceReference {
  sourceId: string;
  sourceRevision: string;
  documentUrl: string;
  documentRevision: string;
  pinpoint: string;
}

export type PrimaryReferenceAssessment = {
  status: 'blocked' | 'ready-for-review';
  reasons: string[];
};

function parseSecureUrl(value: string): URL | null {
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'https:' && !parsed.username && !parsed.password
      ? parsed : null;
  } catch {
    return null;
  }
}

function nonblank(value: string | null): boolean {
  return typeof value === 'string' && value.trim().length > 0;
}

/** Accept calendar dates or explicit-offset ISO timestamps; reject rolled-over dates. */
function validEvidenceDate(value: string | null): boolean {
  if (typeof value !== 'string') return false;
  const match = /^(\d{4}-\d{2}-\d{2})(?:T(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d))?$/.exec(value);
  if (!match || match[0] !== value) return false;
  const day = new Date(`${match[1]}T00:00:00Z`);
  return Number.isFinite(day.getTime()) && day.toISOString().slice(0, 10) === match[1] &&
    Number.isFinite(Date.parse(value));
}

/**
 * Fail closed for missing, stale, discovery-only or inaccessible evidence.
 * Same-origin is an initial conservative restriction; separate official
 * document origins require explicit registration and review in a later step.
 * A ready-for-review result is NOT proof of the proposition or legal approval.
 */
export function assessPrimaryReference(
  source: SourceRecord,
  reference: EvidenceReference,
): PrimaryReferenceAssessment {
  const reasons: string[] = [];
  if (source.sourceClass !== 'primary') reasons.push('discovery-only');
  if (source.status !== 'active') reasons.push('inactive-source');
  if (!nonblank(source.id) || !nonblank(source.issuer) || !nonblank(source.jurisdiction) ||
      !nonblank(source.revision)) reasons.push('missing-source-identity');
  if (source.reviewState !== 'reviewed' ||
      !validEvidenceDate(source.reviewedAt) || !nonblank(source.reviewerId)) reasons.push('source-review-required');
  if (source.health !== 'reachable' ||
      !validEvidenceDate(source.lastAttemptedCheck) || !validEvidenceDate(source.lastSuccessfulCheck) ||
      source.lastAttemptedCheck !== source.lastSuccessfulCheck) reasons.push('source-check-required');
  if (source.permissions.read !== true) reasons.push('read-not-permitted');
  if (reference.sourceId !== source.id || reference.sourceRevision !== source.revision) reasons.push('source-version-mismatch');
  if (!nonblank(reference.documentRevision) || !nonblank(reference.pinpoint)) reasons.push('document-evidence-incomplete');

  const portal = parseSecureUrl(source.officialUrl);
  const document = parseSecureUrl(reference.documentUrl);
  if (!portal || !document || portal.origin !== document.origin) {
    reasons.push('unapproved-document-origin');
  } else if (portal.pathname === document.pathname && portal.search === document.search) {
    reasons.push('portal-is-not-document-evidence');
  }

  return { status: reasons.length ? 'blocked' : 'ready-for-review', reasons };
}

/** Record observed health only; a failed attempt never erases successful evidence. */
export function recordSourceHealthCheck(
  source: SourceRecord,
  checkedAt: string,
  health: 'reachable' | 'failed',
): SourceRecord {
  if ((source.lastAttemptedCheck !== null && !validEvidenceDate(source.lastAttemptedCheck)) ||
      (source.lastSuccessfulCheck !== null && !validEvidenceDate(source.lastSuccessfulCheck))) {
    throw new RangeError('Invalid stored source check date');
  }
  if (!validEvidenceDate(checkedAt) ||
      (source.lastAttemptedCheck !== null && Date.parse(checkedAt) < Date.parse(source.lastAttemptedCheck)) ||
      (source.lastSuccessfulCheck !== null && Date.parse(checkedAt) < Date.parse(source.lastSuccessfulCheck))) {
    throw new RangeError('Invalid or out-of-order source check date');
  }
  // A failure takes precedence over conflicting observations at the same instant.
  if (health === 'reachable' && source.health === 'failed' &&
      source.lastAttemptedCheck !== null && Date.parse(checkedAt) === Date.parse(source.lastAttemptedCheck)) {
    throw new RangeError('A successful retry must follow the failed check');
  }
  return {
    ...source,
    health,
    lastAttemptedCheck: checkedAt,
    lastSuccessfulCheck: health === 'reachable' ? checkedAt : source.lastSuccessfulCheck,
  };
}
