import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { assessPrimaryReference, type SourceRecord, type EvidenceReference } from '../../lib/precedent/source-registry';

const source: SourceRecord = {
  id: 'fixture-source', issuer: 'Synthetic test issuer', jurisdiction: 'fixture',
  sourceClass: 'primary', officialUrl: 'https://authority.invalid/',
  revision: 'r1', status: 'active', reviewState: 'reviewed',
  reviewedAt: '2026-12-01', reviewerId: 'fixture-reviewer',
  health: 'reachable', lastAttemptedCheck: '2026-12-02', lastSuccessfulCheck: '2026-12-02',
  permissions: { read: true, store: false, quote: false, export: false },
  replacementHistory: [],
};
const reference: EvidenceReference = {
  sourceId: source.id, sourceRevision: source.revision,
  documentUrl: 'https://authority.invalid/documents/fixture',
  documentRevision: 'doc-r1', pinpoint: 'paragraph 1',
};

describe('P07.01–P07.04 — Source registry primary-reference gate (synthetic fixtures)', () => {
  it('permits only eligibility for human review, not automatic legal verification', () => {
    assert.deepEqual(assessPrimaryReference(source, reference), { status: 'ready-for-review', reasons: [] });
  });
  it('rejects discovery-only, retired, unreviewed and unreachable sources', () => {
    for (const record of [
      { ...source, sourceClass: 'discovery-only' as const },
      { ...source, status: 'retired' as const },
      { ...source, reviewState: 'pending' as const },
      { ...source, health: 'failed' as const },
      { ...source, permissions: { ...source.permissions, read: false } },
    ]) assert.equal(assessPrimaryReference(record, reference).status, 'blocked');
  });
  it('rejects missing or stale document evidence', () => {
    for (const ref of [
      { ...reference, sourceId: 'other-source' },
      { ...reference, sourceRevision: 'r0' },
      { ...reference, documentRevision: '' },
      { ...reference, pinpoint: ' ' },
      { ...reference, documentUrl: source.officialUrl },
    ]) assert.equal(assessPrimaryReference(source, ref).status, 'blocked');
  });
  it('rejects unapproved origins, unsafe protocols and credential-bearing URLs', () => {
    for (const documentUrl of [
      'https://authority.invalid.evil.invalid/document',
      'http://authority.invalid/document',
      'https://user:pass@authority.invalid/document',
      'javascript:alert(1)',
    ]) assert.equal(assessPrimaryReference(source, { ...reference, documentUrl }).status, 'blocked');
  });
  it('does not confuse an old success or absent review metadata with current evidence', () => {
    for (const record of [
      { ...source, lastAttemptedCheck: '2026-12-03' },
      { ...source, reviewedAt: null },
      { ...source, reviewerId: null },
      { ...source, lastSuccessfulCheck: null },
    ]) assert.equal(assessPrimaryReference(record, reference).status, 'blocked');
  });
  it('rejects invalid review and health dates even when check fields agree', () => {
    for (const invalid of ['not-a-date', '2026-02-30', '2026-12-02T25:00:00Z']) {
      assert.equal(assessPrimaryReference({ ...source, reviewedAt: invalid }, reference).status, 'blocked');
      assert.equal(assessPrimaryReference({ ...source, lastAttemptedCheck: invalid, lastSuccessfulCheck: invalid }, reference).status, 'blocked');
    }
  });
  it('accepts valid ISO timestamps as well as existing calendar dates', () => {
    const check = '2026-12-02T10:30:00+05:30';
    assert.equal(assessPrimaryReference({ ...source, reviewedAt: '2026-12-01T12:00:00Z', lastAttemptedCheck: check, lastSuccessfulCheck: check }, reference).status, 'ready-for-review');
  });
});
