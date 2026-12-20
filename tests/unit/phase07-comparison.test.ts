import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { compareIssue, type ComparisonRecord } from '../../lib/precedent/comparison';

const a: ComparisonRecord = {
  decisionId: 'fixture-a', issueId: 'fixture-issue', documentRevision: 'doc-a1',
  editorialRevision: 'edit-a1', reviewState: 'reviewed', access: 'permitted', publication: 'published',
  fields: { facts: 'Fixture facts A', statutoryVersion: null, arguments: 'Fixture arguments A', reasons: 'Fixture reasons A', result: 'Fixture result A', pinpoint: 'Fixture passage A', distinguishingFacts: null },
};
const b: ComparisonRecord = { ...a, decisionId: 'fixture-b', documentRevision: 'doc-b1', editorialRevision: 'edit-b1', fields: { ...a.fields, facts: 'Fixture facts B', reasons: 'Fixture reasons B' } };
const ref = (r: ComparisonRecord) => ({ decisionId: r.decisionId, documentRevision: r.documentRevision, editorialRevision: r.editorialRevision });
const run = (left: ComparisonRecord, right: ComparisonRecord) => compareIssue('fixture-issue', ref(a), ref(b), [left, right]);

describe('P07.08: issue comparison with exact revision eligibility', () => {
  it('aligns eligible records in a fixed field order, without inferring missing values', () => {
    const result = run(a, b);
    assert.equal(result.status, 'ready');
    if (result.status !== 'ready') assert.fail('expected ready');
    assert.deepEqual(result.rows.map(r => r.field), ['facts', 'statutoryVersion', 'arguments', 'reasons', 'result', 'pinpoint', 'distinguishingFacts']);
    assert.deepEqual(result.rows[0], { field: 'facts', left: 'Fixture facts A', right: 'Fixture facts B' });
    assert.deepEqual(result.rows[1], { field: 'statutoryVersion', left: null, right: null });
  });
  it('withholds a restricted, withdrawn or unreviewed counterpart while keeping eligible side readable', () => {
    for (const unavailable of [{ ...b, access: 'restricted' as const }, { ...b, publication: 'withdrawn' as const }, { ...b, reviewState: 'pending' as const }]) {
      assert.deepEqual(run(a, unavailable), { status: 'unavailable', left: a, right: null });
    }
  });
  it('never substitutes a different document or editorial revision', () => {
    for (const changed of [{ ...b, documentRevision: 'doc-b2' }, { ...b, editorialRevision: 'edit-b2' }]) {
      assert.deepEqual(run(a, changed), { status: 'unavailable', left: a, right: null });
    }
  });
  it('does not compare a different issue even on the same decision revision', () => {
    assert.deepEqual(run(a, { ...b, issueId: 'other-issue' }), { status: 'unavailable', left: a, right: null });
  });
  it('fails closed for ambiguous duplicates instead of choosing a record arbitrarily', () => {
    assert.deepEqual(compareIssue('fixture-issue', ref(a), ref(b), [a, b, { ...b }]), { status: 'unavailable', left: a, right: null });
  });
  it('does not compare a decision to itself', () => {
    assert.deepEqual(compareIssue('fixture-issue', ref(a), ref(a), [a]), { status: 'unavailable', left: a, right: null });
  });
});

it('keeps the right side readable when the left side is unavailable', () => {
  assert.deepEqual(run({ ...a, publication: 'draft' }, b), { status: 'unavailable', left: null, right: b });
});
it('projects only the explicit comparison fields, excluding additional private data', () => {
  const extra = { ...a, privateNote: 'private fixture', fields: { ...a.fields, privateNote: 'private fixture' } };
  assert.deepEqual(run(extra, { ...b, access: 'restricted' }), { status: 'unavailable', left: a, right: null });
});
