import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { navigateAcademyBack } from '../../lib/navigation/back';

const parentHref = '/courses/fixture-course';
function run(browser: { history: { length: number }; navigation?: { canGoBack: boolean } }) {
  const actions: string[] = [];
  navigateAcademyBack({ back: () => actions.push('back'), push: href => actions.push(href) }, parentHref, browser);
  return actions;
}

describe('P02.20: Back distinguishes same-origin history from total history', () => {
  it('uses the parent on a direct lesson entry despite extra browser history', () => {
    assert.deepEqual(run({ history: { length: 2 }, navigation: { canGoBack: false } }), [parentHref]);
  });
  it('uses actual Back for an internal navigation', () => {
    assert.deepEqual(run({ history: { length: 3 }, navigation: { canGoBack: true } }), ['back']);
  });
  it('uses the parent on older browsers rather than guessing from history length', () => {
    assert.deepEqual(run({ history: { length: 4 } }), [parentHref]);
  });
});
