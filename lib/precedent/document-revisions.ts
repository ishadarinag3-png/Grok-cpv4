/** P07.05–P07.06: private provenance chain; no storage, publication or approval. */
export interface DocumentRevision {
  decisionId: string;
  revisionId: string;
  previousRevisionId: string | null;
  sourceId: string;
  sourceRevision: string;
}

function validateRevision(revision: DocumentRevision): void {
  if (![revision.decisionId, revision.revisionId, revision.sourceId, revision.sourceRevision]
    .every(value => typeof value === 'string' && value.trim().length > 0 && value === value.trim())) {
    throw new RangeError('Missing or malformed document provenance identity');
  }
}

function equalRevision(a: DocumentRevision, b: DocumentRevision): boolean {
  return a.decisionId === b.decisionId && a.revisionId === b.revisionId &&
    a.previousRevisionId === b.previousRevisionId && a.sourceId === b.sourceId &&
    a.sourceRevision === b.sourceRevision;
}

/** Append to the exact current head, or replay identical evidence without duplication. */
export function appendDocumentRevision(
  history: readonly DocumentRevision[], next: DocumentRevision,
): readonly DocumentRevision[] {
  validateRevision(next);
  const seen = new Set<string>();
  let previous: string | null = null;
  for (const revision of history) {
    validateRevision(revision);
    if (revision.decisionId !== next.decisionId || revision.previousRevisionId !== previous || seen.has(revision.revisionId)) {
      throw new RangeError('Invalid or mismatched document revision history');
    }
    seen.add(revision.revisionId);
    previous = revision.revisionId;
  }
  const existing = history.find(revision => revision.revisionId === next.revisionId);
  if (existing) {
    if (!equalRevision(existing, next)) throw new RangeError('Conflicting document revision identity');
    return history;
  }
  if (next.previousRevisionId !== previous) throw new RangeError('Stale document revision predecessor');
  return [...history, { ...next }];
}
