import {readFileSync} from 'node:fs';
import {test} from 'node:test';
import assert from 'node:assert/strict';

const get = (name: string) => readFileSync(new URL(`../../public/demo/${name}`, import.meta.url),'utf8');

test('static demo provides individually labeled interactive pathways and device privacy notice', () => {
  const html=get('index.html');
  for (const id of ['phase-directory','chapter-reader','lexicon','retrieval','case-lab','payment-lab','learner-metrics','maintenance','release','technical-requirements']) {
    assert.match(html,new RegExp(`id="${id}"`),id);
    assert.match(html,new RegExp(`href="#${id}"`),id);
  }
  assert.match(html,/name="robots" content="noindex, nofollow"/);
  assert.match(html,/Draft teaching material/);
  assert.match(html,/No live accounts, real payments, or external AI/);
  assert.match(html,/href="#main"/);
  assert.match(html,/<main id="main["\s]/);
  assert.doesNotMatch(html,/(?:src|href)="https?:\/\//);
});

test('demo uses shared pure functions and has concrete controls for each studio',()=>{
  const app=get('app.mjs');
  assert.match(app,/from '\.\/core\.mjs'/);
  assert.match(app,/from '\.\/data\.mjs'/);
  for (const name of ['retrieve','evaluateCase','applyPayment','summarizeMetrics','releaseDecision','maintenanceDecision','offlineEligibility']) {
    assert.match(app,new RegExp(`\\b${name}\\(`),name);
  }
  for (const id of ['phase-search','chapter-search','term-search','source-search','case-select','payment-paid','payment-duplicate','payment-refund','consent','metrics-export','metrics-delete','maintenance-form','release-form','print-worksheet']) {
    assert.match(app,new RegExp(`['"]${id}['"]`),id);
  }
  assert.match(app,/addEventListener/);
  assert.match(app,/textContent/);
  assert.doesNotMatch(app,/\.innerHTML\s*=|\.outerHTML\s*=|insertAdjacentHTML|\bfetch\s*\(|XMLHttpRequest|WebSocket|sendBeacon/);
});

test('CSS supports keyboard focus, responsive navigation, print and motion preferences',()=>{
  const css=get('style.css');
  assert.match(css,/:focus-visible/);
  assert.match(css,/@media\s*\(max-width:/);
  assert.match(css,/@media\s+print/);
  assert.match(css,/prefers-reduced-motion/);
  assert.doesNotMatch(css,/@import|url\(\s*['"]?https?:\/\//);
});
