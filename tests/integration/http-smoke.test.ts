import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { resolveIntegrationBaseUrl } from './_base-url';

const BASE_URL = resolveIntegrationBaseUrl();

function fetchWithTimeout(url: string, init: RequestInit = {}, timeoutMs = 15000): Promise<Response> {
  return fetch(url, {
    ...init,
    signal: AbortSignal.timeout(timeoutMs),
  });
}

describe('E01.10 & E02.10 — Live Application Routing, Branding, Navigation & Phase 02 Smoke Tests', () => {
  it(
    'serves homepage with complete Phase 02 branding, Roman sections, scales control, notices, and private robots meta',
    { timeout: 15000 },
    async () => {
      const res = await fetchWithTimeout(`${BASE_URL}/`);
      assert.equal(res.status, 200);
      const html = await res.text();

      // Core Brand Identity (P02.06–P02.08)
      assert.ok(html.includes('Criminal Law Practice Academy'), 'Missing academy name');
      assert.ok(
        html.includes('Learn the Law. Understand the Courts. Practise Independently.'),
        'Missing official tagline'
      );
      assert.ok(html.includes('Developed by Shergill'), 'Missing brand credit');
      assert.ok(html.includes('width=device-width'), 'Missing mobile-first viewport meta tag');
      assert.ok(html.includes('noindex'), 'Private preview must carry noindex directive (E02.07)');

      // Artwork & Animated Scales Accessibility (P02.09–P02.12)
      assert.ok(html.includes('ਤੱਕੜੀ'), 'Missing Punjabi Gurmukhi Scales terminology (ਤੱਕੜੀ)');
      assert.ok(html.includes('Scales of Justice'), 'Missing Scales of Justice label');
      assert.ok(html.includes('Pause Scales'), 'Missing accessible scales pause/resume button');
      assert.ok(html.includes('Imagined Historical Illustration'), 'Missing Julius Caesar disclosure');

      // Mandatory 13-Section Homepage & Navigation Elements (P02.16, P02.18, P02.19)
      assert.ok(html.includes('Skip to main content'), 'Missing accessibility skip link');
      assert.ok(html.includes('Sidebar Primary Navigation'), 'Missing desktop sidebar navigation');
      assert.ok(html.includes('Mobile Bottom Navigation'), 'Missing mobile bottom navigation');
      assert.ok(html.includes('Where Does This File Go Next?'), 'Missing Practical Question Launcher');
      assert.ok(html.includes('Continue Learning'), 'Missing Continue Learning section');
      assert.ok(html.includes('Frequently Used Practice Directories'), 'Missing Practice Directories');
      assert.ok(html.includes('Criminal Evidence Academy'), 'Missing Evidence Spotlight');
      assert.ok(html.includes('Landmark Judgments'), 'Missing Landmark Judgments section');
      assert.ok(html.includes('Daily Judgments'), 'Missing Daily Judgments section');
      assert.ok(html.includes('Legal Terminology of the Day'), 'Missing Terminology of the Day');
      assert.ok(html.includes('Learning Dashboard Preview'), 'Missing Dashboard Preview');
      assert.ok(html.includes('Professional Practice Tools'), 'Missing Practice Tools');
      assert.ok(
        html.includes('Educational Purpose'),
        'Missing educational purpose & non-affiliation notice (P02.18)'
      );
    }
  );

  it(
    'serves /daily-judgments with verified official court portal URLs and honest status indicators (P02.21)',
    { timeout: 15000 },
    async () => {
      const res = await fetchWithTimeout(`${BASE_URL}/daily-judgments`);
      assert.equal(res.status, 200);
      const html = await res.text();
      assert.ok(html.includes('https://www.sci.gov.in/'), 'Missing Supreme Court official URL');
      assert.ok(html.includes('https://highcourtchd.gov.in/'), 'Missing P&H High Court official URL');
      assert.ok(html.includes('https://ecourts.gov.in/'), 'Missing eCourts official URL');
      assert.ok(html.includes('Official source available'), 'Missing honest source status indicator');
      assert.ok(html.includes('Integration pending'), 'Missing honest integration pending indicator');
    }
  );

  it(
    'serves Phase 03 activated directory /explore/superdari-academy with live Module 05 chapters and Up-to-Parent navigation',
    { timeout: 15000 },
    async () => {
      const res = await fetchWithTimeout(`${BASE_URL}/explore/superdari-academy`);
      assert.equal(res.status, 200);
      const html = (await res.text()).replace(/<!--[\s\S]*?-->/g, '');
      assert.ok(html.includes('Superdari Academy'), 'Missing topic title');
      assert.ok(html.includes('Up to Frequently Used Practice Directories'), 'Missing parent directory link');
      assert.ok(html.includes('Available'), 'Expected Available status on activated Phase 03 directory');
      assert.ok(html.includes('Module 05'), 'Expected linked Module 05 preview');
      assert.ok(html.includes('Open Full Module Overview'), 'Expected Full Module Overview CTA');
    }
  );

  it(
    'serves Phase 05 activated directory /explore/punjab-criminal-laws with Punjab statutes, Police Registers, and Available status (P05.02)',
    { timeout: 15000 },
    async () => {
      const res = await fetchWithTimeout(`${BASE_URL}/explore/punjab-criminal-laws`);
      assert.equal(res.status, 200);
      const html = (await res.text()).replace(/<!--[\s\S]*?-->/g, '');
      assert.ok(html.includes('Punjab Criminal Laws'), 'Missing topic title');
      assert.ok(html.includes('Up to Frequently Used Practice Directories'), 'Missing parent directory link');
      assert.ok(html.includes('Available'), 'Expected Available status on activated Phase 05 directory');
      assert.ok(html.includes('Punjab Excise Act'), 'Missing Punjab Excise Act content');
      assert.ok(html.includes('Register No. XIX'), 'Missing Punjab Police Rules Register No. XIX reference');
    }
  );

  it(
    'serves Phase 06 activated tool /explore/virtual-courtroom with live launch card and Private mechanics test notice (A06.03)',
    { timeout: 15000 },
    async () => {
      const res = await fetchWithTimeout(`${BASE_URL}/explore/virtual-courtroom`);
      assert.equal(res.status, 200);
      const html = await res.text();
      assert.ok(html.includes('Virtual Courtroom'), 'Missing tool title');
      assert.ok(html.includes('Private mechanics test'), 'Missing honest Phase 06 mechanics label');
      assert.ok(html.includes('/practice-lab?tab=courtroom'), 'Missing direct launch link');
    }
  );

  it(
    'serves Phase 06 /practice-lab, /evidence-workbench, /law-comparison, and /special-statutes with HTTP 200 and live content',
    { timeout: 30000 },
    async () => {
      const practiceRes = await fetchWithTimeout(`${BASE_URL}/practice-lab`);
      assert.equal(practiceRes.status, 200);
      const practiceHtml = await practiceRes.text();
      assert.ok(practiceHtml.includes('MATTER-PB-SYN-001'), 'Missing canonical fictional matter ID');
      assert.ok(practiceHtml.includes('noindex'), 'Missing preview noindex meta');

      const evRes = await fetchWithTimeout(`${BASE_URL}/evidence-workbench`);
      assert.equal(evRes.status, 200);
      const evHtml = await evRes.text();
      assert.ok(evHtml.includes('Criminal Evidence Workbench'), 'Missing Evidence Workbench heading');
      assert.ok(evHtml.includes('Three Independent Questions'), 'Missing 3-question CCTV workbench');

      const cmpRes = await fetchWithTimeout(`${BASE_URL}/law-comparison`);
      assert.equal(cmpRes.status, 200);
      const cmpHtml = await cmpRes.text();
      assert.ok(cmpHtml.includes('IPC/BNS'), 'Missing Law Comparison heading');
      assert.ok(cmpHtml.includes('Indeterminate'), 'Missing Indeterminate guidance label');

      const ssRes = await fetchWithTimeout(`${BASE_URL}/special-statutes`);
      assert.equal(ssRes.status, 200);
      const ssHtml = await ssRes.text();
      assert.ok(ssHtml.includes('Special Criminal Statutes'), 'Missing Special Statutes heading');
      assert.ok(ssHtml.includes('Temporary Release'), 'Missing separate Temporary Release subject');
    }
  );

  it(
    'evaluates courtroom submissions server-side via /api/practice/evaluate without leaking answer keys and rejects real client uploads via /api/practice/upload (T06-05)',
    { timeout: 15000 },
    async () => {
      const getRes = await fetchWithTimeout(`${BASE_URL}/api/practice/evaluate`);
      assert.equal(getRes.status, 200);
      const getText = await getRes.text();
      assert.equal(getText.includes('primaryAcceptedChoiceIds'), false, 'Client payload must never expose answer keys');
      assert.equal(getText.includes('unreleasedBranchNote'), false, 'Client payload must never expose unreleased notes');
      const getData = JSON.parse(getText) as {
        events: Array<{
          eventId: string;
          scenarioRevision: string;
          rubricRevision: string;
          choices: Array<{ choiceId: string }>;
        }>;
      };
      assert.equal(getData.events.length, 8);

      const postRes = await fetchWithTimeout(`${BASE_URL}/api/practice/evaluate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          eventId: getData.events[0].eventId,
          scenarioRevision: getData.events[0].scenarioRevision,
          rubricRevision: getData.events[0].rubricRevision,
          choiceId: getData.events[0].choices[0].choiceId,
        }),
      });
      assert.equal(postRes.status, 200);
      const postText = await postRes.text();
      assert.equal(postText.includes('primaryAcceptedChoiceIds'), false);
      const postData = JSON.parse(postText) as {
        ok: boolean;
        nextHearingDate: null;
      };
      assert.equal(postData.ok, true);
      assert.equal(postData.nextHearingDate, null);

      const uploadRes = await fetchWithTimeout(`${BASE_URL}/api/practice/upload`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ filename: 'real-client-fir.pdf' }),
      });
      assert.equal(uploadRes.status, 403);
      const uploadData = (await uploadRes.json()) as { code: string };
      assert.equal(uploadData.code, 'REAL_CLIENT_UPLOADS_PROHIBITED');
    }
  );

  it(
    'serves /judgments with Phase 05–08 Neutral Citation Format Validator, Court Desk Tabs, Case Number search, Document Class filter, and Opt-In Reader Alerts',
    { timeout: 20000 },
    async () => {
      const res = await fetchWithTimeout(`${BASE_URL}/judgments`);
      assert.equal(res.status, 200);
      const html = (await res.text()).replace(/<!--[\s\S]*?-->/g, '');
      assert.ok(html.includes('Neutral Citation Format Validator'), 'Missing Precedent Inspector panel');
      assert.ok(html.includes('Owner Verified Only'), 'Missing Verification Status filter');
      assert.ok(html.includes('All Configured Courts'), 'Missing Phase 08 court desk tabs');
      assert.ok(html.includes('case number'), 'Missing case number search prompt');
      assert.ok(html.includes('Opt-In Reader Alerts'), 'Missing Phase 08 opt-in reader alerts panel');

      const filteredRes = await fetchWithTimeout(`${BASE_URL}/judgments?case=CRM-M&tab=phhc`);
      assert.equal(filteredRes.status, 200);
      const filteredHtml = (await filteredRes.text()).replace(/<!--[\s\S]*?-->/g, '');
      assert.ok(filteredHtml.includes('Case Number / Appeal No.'), 'Expected expanded Case Number filter');
      assert.ok(filteredHtml.includes('Document Class'), 'Expected expanded Document Class filter');
    }
  );

  it(
    'serves Phase 07 /precedents with Precedent Library, Citation Inspector, Official Source Registry, and private noindex metadata (P07.01–P07.17)',
    { timeout: 20000 },
    async () => {
      const res = await fetchWithTimeout(`${BASE_URL}/precedents`);
      assert.equal(res.status, 200);
      const html = (await res.text()).replace(/<!--[\s\S]*?-->/g, '');
      assert.ok(html.includes('Precedent Library'), 'Missing Precedent Library heading');
      assert.ok(html.includes('Citation Inspector'), 'Missing Citation Inspector label');
      assert.ok(html.includes('Official Source Registry'), 'Missing Official Source Registry tab');
      assert.ok(html.includes('noindex'), 'Missing preview noindex metadata');
    }
  );

  it(
    'serves direct-linked lesson with Breadcrumbs, Up-to-Parent module overview, and Next Chapter controls (P02.20, P03.02)',
    { timeout: 15000 },
    async () => {
      const res = await fetchWithTimeout(
        `${BASE_URL}/courses/module-0-orientation-punjab-criminal-courts/navigating-court-offices-sangrur-sunam`
      );
      assert.equal(res.status, 200);
      const html = (await res.text()).replace(/<!--[\s\S]*?-->/g, '');
      assert.ok(html.includes('Breadcrumb'), 'Missing hierarchical breadcrumb nav');
      assert.ok(html.includes('Curriculum Directory'), 'Missing Curriculum Directory breadcrumb');
      assert.ok(html.includes('Up to Module 00 Overview'), 'Missing Up-to-Parent module overview link');
      assert.ok(html.includes('Return to Roadmap'), 'Missing Return to Roadmap link');
    }
  );

  it(
    'serves /courses directory with all 11 canonical modules (Modules 00–10)',
    { timeout: 15000 },
    async () => {
      const res = await fetchWithTimeout(`${BASE_URL}/courses`);
      assert.equal(res.status, 200);
      const html = (await res.text()).replace(/<!--[\s\S]*?-->/g, '');
      assert.ok(html.includes('Curriculum Directory'), 'Missing directory heading');
      assert.ok(html.includes('Module 00'), 'Missing Module 00');
      assert.ok(html.includes('Module 05'), 'Missing Module 05');
      assert.ok(html.includes('Module 10'), 'Missing Module 10');
    }
  );

  const routes = [
    '/courses/module-0-orientation-punjab-criminal-courts',
    '/courses/module-5-superdari-seized-property-practice',
    '/courses/module-5-superdari-seized-property-practice/vehicle-seized-property-release-supurdari-bnss',
    '/courses/module-6-criminal-trial-charge-to-arguments',
    '/courses/module-7-criminal-evidence-bsa-courtroom-proof',
    '/courses/module-8-cross-examination-witness-impeachment',
    '/courses/module-9-criminal-appeals-revisions-hc-quashing',
    '/courses/module-10-private-complaints-ni-act-po-remedies',
    '/notebook',
    '/admin',
    '/design-system',
    '/settings',
    '/legal/notices',
    '/explore/bharatiya-sakshya-adhiniyam',
  ];

  for (const route of routes) {
    it(
      `serves ${route} with HTTP 200`,
      { timeout: 15000 },
      async () => {
        const res = await fetchWithTimeout(`${BASE_URL}${route}`);
        assert.equal(res.status, 200, `Expected HTTP 200 on ${route}, got ${res.status}`);
        await res.body?.cancel();
      }
    );
  }

  it(
    'Findings #1 & #3: rejects anonymous callers on all 5 /api/ai/* routes with HTTP 401 and Cache-Control: no-store',
    { timeout: 25000 },
    async () => {
      const postEndpoints: Array<{ path: string; body: Record<string, unknown> }> = [
        { path: '/api/ai/tutor', body: { message: 'Explain bail under Sec. 483 BNSS' } },
        { path: '/api/ai/semantic-search', body: { query: 'default bail' } },
        { path: '/api/ai/deep-research', body: { query: 'Sec. 531 BNSS savings' } },
        { path: '/api/ai/diagram-layers', body: { topic: 'Remand workflow' } },
        {
          path: '/api/daily-judgments/intake',
          body: { action: 'check_destination', url: 'https://www.sci.gov.in/' },
        },
      ];

      for (const ep of postEndpoints) {
        const res = await fetchWithTimeout(`${BASE_URL}${ep.path}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(ep.body),
        });
        assert.equal(res.status, 401, `Expected HTTP 401 on anonymous POST ${ep.path}, got ${res.status}`);
        assert.match(res.headers.get('cache-control') || '', /no-store/i);
        await res.body?.cancel();
      }

      const analyzeForm = new FormData();
      analyzeForm.append('file', new Blob(['sample'], { type: 'text/plain' }), 'sample.txt');
      const analyzeRes = await fetchWithTimeout(`${BASE_URL}/api/ai/analyze-doc`, {
        method: 'POST',
        body: analyzeForm,
      });
      assert.equal(
        analyzeRes.status,
        401,
        `Expected HTTP 401 on anonymous POST /api/ai/analyze-doc, got ${analyzeRes.status}`
      );
      assert.match(analyzeRes.headers.get('cache-control') || '', /no-store/i);
      await analyzeRes.body?.cancel();

      const pollRes = await fetchWithTimeout(`${BASE_URL}/api/ai/deep-research?id=fake-interaction-id`);
      assert.equal(
        pollRes.status,
        401,
        `Expected HTTP 401 on anonymous GET /api/ai/deep-research, got ${pollRes.status}`
      );
      assert.match(pollRes.headers.get('cache-control') || '', /no-store/i);
      await pollRes.body?.cancel();
    }
  );

  it(
    'Finding #10: returns HTTP 404 with noindex on unknown course and lesson slugs',
    { timeout: 20000 },
    async () => {
      const badCourse = await fetchWithTimeout(`${BASE_URL}/courses/non-existent-module-slug-999`);
      assert.equal(badCourse.status, 404, `Expected HTTP 404 for unknown course, got ${badCourse.status}`);
      const badCourseHtml = await badCourse.text();
      assert.ok(badCourseHtml.includes('noindex'), 'Expected noindex metadata on 404 course page');

      const badLesson = await fetchWithTimeout(
        `${BASE_URL}/courses/module-0-orientation-punjab-criminal-courts/non-existent-lesson-slug-999`
      );
      assert.equal(badLesson.status, 404, `Expected HTTP 404 for unknown lesson, got ${badLesson.status}`);
      const badLessonHtml = await badLesson.text();
      assert.ok(badLessonHtml.includes('noindex'), 'Expected noindex metadata on 404 lesson page');
    }
  );
});
