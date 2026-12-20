import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { appendDocumentRevision, type DocumentRevision } from '../../lib/precedent/document-revisions';

const first: DocumentRevision = {
  decisionId: 'fixture-decision', revisionId: 'fixture-r1', previousRevisionId: null,
  sourceId: 'fixture-source', sourceRevision: 'fixture-source-r1',
};
const second: DocumentRevision = { ...first, revisionId: 'fixture-r2', previousRevisionId: first.revisionId };

describe('P07.05–P07.06: private official document revision history', () => {
  it('appends a new revision without modifying the previous record', () => {
    const history = [first];
    assert.deepEqual(appendDocumentRevision(history, second), [first, second]);
    assert.deepEqual(history, [first]);
  });
  it('accepts an exact replay without duplicating the revision', () => {
    assert.deepEqual(appendDocumentRevision([first, second], first), [first, second]);
  });
  it('rejects changed provenance for an existing revision ID', () => {
    assert.throws(() => appendDocumentRevision([first], { ...first, sourceRevision: 'different' }), RangeError);
  });
  it('rejects stale predecessors and decisions from another matter identity', () => {
    for (const next of [{ ...second, previousRevisionId: null }, { ...second, decisionId: 'other' }]) {
      assert.throws(() => appendDocumentRevision([first], next), RangeError);
    }
  });
  it('requires nonblank source and revision identifiers and a root predecessor of null', () => {
    for (const next of [{ ...first, sourceId: '' }, { ...first, revisionId: ' ' }, second]) {
      assert.throws(() => appendDocumentRevision([], next), RangeError);
    }
    assert.deepEqual(appendDocumentRevision([], first), [first]);
  });
  it('rejects an invalid stored chain before accepting another revision', () => {
    assert.throws(() => appendDocumentRevision([first, { ...second, previousRevisionId: 'missing' }], second), RangeError);
    assert.throws(() => appendDocumentRevision([first, first], second), RangeError);
  });
});
