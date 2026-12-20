/** P07.05–P07.07: private identity assessment only; never merges or publishes records. */
export interface DecisionIdentity {
  decisionId: string;
  courtId: string;
  matterIds: readonly string[];
  neutralCitation: string | null;
  reportedCitations: readonly string[];
  documentRevision: string;
}

export type DecisionIdentityAssessment = {
  status: 'new' | 'existing' | 'conflict';
  conflictingDecisionIds: string[];
};

function citationKey(value: string | null): string {
  return (value ?? '').normalize('NFC').trim().replace(/\s+/g, ' ').toLowerCase();
}

/** Matter IDs alone cannot identify a decision: a proceeding may have many orders. */
export function assessDecisionIdentity(
  incoming: DecisionIdentity,
  existing: readonly DecisionIdentity[],
): DecisionIdentityAssessment {
  for (const record of [incoming, ...existing]) {
    if (![record.decisionId, record.courtId, record.documentRevision].every(value => value.trim().length > 0)) {
      throw new RangeError('Missing stable decision, court or document revision identity');
    }
  }
  const neutral = citationKey(incoming.neutralCitation);
  const reported = new Set(incoming.reportedCitations.map(citationKey).filter(Boolean));
  const matching = existing.filter(record => record.decisionId === incoming.decisionId);
  const conflicts = new Set<string>();
  if (matching.length > 1 || matching.some(record => record.courtId !== incoming.courtId)) {
    conflicts.add(incoming.decisionId);
  }
  for (const record of existing) {
    if (record.decisionId === incoming.decisionId) continue;
    if ((neutral !== '' && neutral === citationKey(record.neutralCitation)) ||
        record.reportedCitations.some(citation => reported.has(citationKey(citation)))) {
      conflicts.add(record.decisionId);
    }
  }
  if (conflicts.size) return { status: 'conflict', conflictingDecisionIds: [...conflicts].sort() };
  return { status: matching.length ? 'existing' : 'new', conflictingDecisionIds: [] };
}
