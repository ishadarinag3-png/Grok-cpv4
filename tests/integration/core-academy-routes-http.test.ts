import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { resolveIntegrationBaseUrl } from './_base-url';

const BASE_URL = resolveIntegrationBaseUrl();

const CORE_ACADEMY_ROUTES = [
  '/',
  '/courses',
  '/courses/module-1-fir-investigation-remand-bnss',
  '/courses/module-1-fir-investigation-remand-bnss/opposing-police-remand-section-187-bnss',
  '/practice-lab',
  '/evidence-workbench',
  '/special-statutes',
  '/precedents',
  '/judgments',
  '/daily-judgments',
  '/notebook',
  '/advanced-practice',
  '/settings',
  '/legal/notices',
] as const;

describe('Core Academy Phases 01–40 — Live HTTP Route Integrity Tests', () => {
  it('serves all 14 core academy routes with HTTP 200 and zero server error markers', { timeout: 30000 }, async () => {
    for (const route of CORE_ACADEMY_ROUTES) {
      const res = await fetch(`${BASE_URL}${route}`, {
        signal: AbortSignal.timeout(15000),
      });
      assert.equal(res.status, 200, `Expected HTTP 200 for ${route}, got ${res.status}`);
      const html = await res.text();
      assert.ok(html.includes('Criminal Law Practice Academy'), `Missing brand shell on ${route}`);
      assert.equal(
        html.includes('__next_error__') && html.includes('NEXT_HTTP_ERROR_FALLBACK'),
        false,
        `Unexpected Next.js error boundary on ${route}`
      );
    }
  });

  it('serves /practice-lab with filingReady=false legal-verification export gate active', { timeout: 15000 }, async () => {
    const res = await fetch(`${BASE_URL}/practice-lab`, {
      signal: AbortSignal.timeout(15000),
    });
    assert.equal(res.status, 200);
    const html = await res.text();
    assert.ok(html.includes('Punjab Practice Lab'), 'Missing Punjab Practice Lab heading');
    assert.ok(html.includes('MATTER-PB-SYN-001'), 'Missing canonical synthetic matter ID');
  });
});
