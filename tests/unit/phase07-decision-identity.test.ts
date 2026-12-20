import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { assessDecisionIdentity, type DecisionIdentity } from '../../lib/precedent/decision-identity';

// Opaque synthetic identifiers only; no real or invented legal citations.
const a: DecisionIdentity = {
  decisionId: 'fixture-decision-a', courtId: 'fixture-court',
  matterIds: ['fixture-matter-1', 'fixture-matter-2'],
  neutralCitation: 'fixture-neutral-a', reportedCitations: ['fixture-report-a'],
  documentRevision: 'fixture-rev-1',
};

describe('P07.05–P07.07 / T07-02: private decision identity', () => {
  it('allows another decision in the same proceeding', () => {
    assert.equal(assessDecisionIdentity({ ...a, decisionId: 'fixture-decision-b', neutralCitation: null, reportedCitations: [] }, [a]).status, 'new');
  });
  it('recognizes the stable decision across document revisions and connected matters', () => {
    assert.equal(assessDecisionIdentity({ ...a, matterIds: [...a.matterIds, 'fixture-matter-3'], documentRevision: 'fixture-rev-2' }, [a]).status, 'existing');
    assert.equal(assessDecisionIdentity(a, [a]).status, 'existing');
  });
  it('flags neutral and reported citation collisions across distinct decision IDs', () => {
    for (const incoming of [
      { ...a, decisionId: 'fixture-decision-b', neutralCitation: ' FIXTURE-NEUTRAL-A ', reportedCitations: [] },
      { ...a, decisionId: 'fixture-decision-b', neutralCitation: null, reportedCitations: [' fixture-report-a '] },
    ]) assert.deepEqual(assessDecisionIdentity(incoming, [a]), { status: 'conflict', conflictingDecisionIds: [a.decisionId] });
  });
  it('keeps citation classes distinct', () => {
    assert.equal(assessDecisionIdentity({ ...a, decisionId: 'fixture-decision-b', neutralCitation: 'fixture-report-a', reportedCitations: [] }, [a]).status, 'new');
  });
  it('flags inconsistent court identity and repeated stored IDs', () => {
    assert.equal(assessDecisionIdentity({ ...a, courtId: 'fixture-other-court' }, [a]).status, 'conflict');
    assert.equal(assessDecisionIdentity(a, [a, { ...a }]).status, 'conflict');
  });
  it('rejects missing stable identifiers instead of guessing', () => {
    for (const incoming of [{ ...a, decisionId: ' ' }, { ...a, courtId: '' }, { ...a, documentRevision: '' }]) {
      assert.throws(() => assessDecisionIdentity(incoming, [a]), RangeError);
    }
  });
});
