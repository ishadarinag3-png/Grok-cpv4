/** P07.08: pure comparison projection of trusted, currently authorized snapshots.
 * Not an authorization, publication or legal-review service. Resolve access server-side.
 */
const fields = ['facts', 'statutoryVersion', 'arguments', 'reasons', 'result', 'pinpoint', 'distinguishingFacts'] as const;
type Field = typeof fields[number];
export interface ComparisonRef {
  decisionId: string;
  documentRevision: string;
  editorialRevision: string;
}
export interface ComparisonRecord extends ComparisonRef {
  issueId: string;
  reviewState: 'reviewed' | 'pending';
  access: 'permitted' | 'restricted';
  publication: 'published' | 'withdrawn' | 'draft';
  fields: Record<Field, string | null>;
}
export type ComparisonResult =
  | { status: 'unavailable'; left: ComparisonRecord | null; right: ComparisonRecord | null }
  | { status: 'ready'; rows: { field: Field; left: string | null; right: string | null }[] };

function eligible(issueId: string, ref: ComparisonRef, records: readonly ComparisonRecord[]): ComparisonRecord | null {
  if (![issueId, ref.decisionId, ref.documentRevision, ref.editorialRevision].every(value => typeof value === 'string' && value.trim().length > 0)) return null;
  const matches = records.filter(r => r.issueId === issueId && r.decisionId === ref.decisionId &&
    r.documentRevision === ref.documentRevision && r.editorialRevision === ref.editorialRevision);
  if (matches.length !== 1) return null;
  const r = matches[0];
  if (r.reviewState !== 'reviewed' || r.access !== 'permitted' || r.publication !== 'published') return null;
  const projected = Object.fromEntries(fields.map(field => [field, typeof r.fields?.[field] === 'string' ? r.fields[field] : null])) as ComparisonRecord['fields'];
  return { decisionId: r.decisionId, documentRevision: r.documentRevision, editorialRevision: r.editorialRevision,
    issueId: r.issueId, reviewState: r.reviewState, access: r.access, publication: r.publication, fields: projected };
}

export function compareIssue(issueId: string, leftRef: ComparisonRef, rightRef: ComparisonRef, records: readonly ComparisonRecord[]): ComparisonResult {
  const left = eligible(issueId, leftRef, records);
  const right = leftRef.decisionId === rightRef.decisionId ? null : eligible(issueId, rightRef, records);
  if (!left || !right) return { status: 'unavailable', left, right };
  return { status: 'ready', rows: fields.map(field => ({ field, left: left.fields[field], right: right.fields[field] })) };
}
