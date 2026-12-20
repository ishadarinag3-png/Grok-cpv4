import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import * as registry from '../../lib/precedent/source-registry';

const source: registry.SourceRecord = {
  id: 'fixture-source', issuer: 'Synthetic test issuer', jurisdiction: 'fixture',
  sourceClass: 'primary', officialUrl: 'https://authority.invalid/',
  revision: 'r1', status: 'active', reviewState: 'reviewed',
  reviewedAt: '2026-12-01', reviewerId: 'fixture-reviewer',
  health: 'reachable', lastAttemptedCheck: '2026-12-02', lastSuccessfulCheck: '2026-12-02',
  permissions: { read: true, store: false, quote: false, export: false }, replacementHistory: [],
};
const reference: registry.EvidenceReference = {
  sourceId: source.id, sourceRevision: source.revision,
  documentUrl: 'https://authority.invalid/documents/fixture', documentRevision: 'doc-r1', pinpoint: 'paragraph 1',
};

describe('P07.01–P07.04 / T07-01: source health history (synthetic only)', () => {
  it('records a failed check without replacing the last successful check or mutating the source', () => {
    const updated = registry.recordSourceHealthCheck(source, '2026-12-03', 'failed');
    assert.equal(updated.health, 'failed');
    assert.equal(updated.lastAttemptedCheck, '2026-12-03');
    assert.equal(updated.lastSuccessfulCheck, '2026-12-02');
    assert.equal(source.health, 'reachable');
    assert.equal(source.lastAttemptedCheck, '2026-12-02');
    assert.equal(registry.assessPrimaryReference(updated, reference).status, 'blocked');
  });
  it('records a successful retry without changing review or revision metadata', () => {
    const failed = registry.recordSourceHealthCheck(source, '2026-12-03', 'failed');
    const updated = registry.recordSourceHealthCheck(failed, '2026-12-04', 'reachable');
    assert.deepEqual(updated, { ...source, lastAttemptedCheck: '2026-12-04', lastSuccessfulCheck: '2026-12-04' });
    assert.equal(registry.assessPrimaryReference(updated, reference).status, 'ready-for-review');
  });
  it('rejects an invalid or older check instead of overwriting evidence', () => {
    for (const date of ['2026-02-30', '2026-12-01']) {
      assert.throws(() => registry.recordSourceHealthCheck(source, date, 'failed'), RangeError);
    }
  });
});

it('does not let a success at the same instant erase a failed check', () => {
  const failed = registry.recordSourceHealthCheck(source, '2026-12-03T10:00:00Z', 'failed');
  for (const time of ['2026-12-03T10:00:00Z', '2026-12-03T15:30:00+05:30']) {
    assert.throws(() => registry.recordSourceHealthCheck(failed, time, 'reachable'), RangeError);
  }
  assert.equal(registry.assessPrimaryReference(failed, reference).status, 'blocked');
  const retry = registry.recordSourceHealthCheck(failed, '2026-12-03T10:00:01Z', 'reachable');
  assert.equal(registry.assessPrimaryReference(retry, reference).status, 'ready-for-review');
});

it('allows a same-instant failure to block a previously successful check', () => {
  const failed = registry.recordSourceHealthCheck(source, '2026-12-02', 'failed');
  assert.equal(failed.lastSuccessfulCheck, source.lastSuccessfulCheck);
  assert.equal(registry.assessPrimaryReference(failed, reference).status, 'blocked');
});

it('rejects malformed stored health dates rather than overwriting the evidence', () => {
  for (const previous of [
    { ...source, lastAttemptedCheck: 'unknown' },
    { ...source, lastSuccessfulCheck: '2026-02-30' },
  ]) {
    assert.throws(() => registry.recordSourceHealthCheck(previous, '2026-12-04', 'reachable'), RangeError);
  }
});

it('accepts a first health check when both history dates are null', () => {
  const previous: registry.SourceRecord = { ...source, lastAttemptedCheck: null, lastSuccessfulCheck: null };
  const result = registry.recordSourceHealthCheck(previous, '2026-12-04', 'reachable');
  assert.equal(result.lastAttemptedCheck, '2026-12-04');
  assert.equal(result.lastSuccessfulCheck, '2026-12-04');
});
