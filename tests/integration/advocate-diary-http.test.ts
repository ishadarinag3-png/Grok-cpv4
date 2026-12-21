import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { resolveIntegrationBaseUrl } from './_base-url';

const BASE_URL = resolveIntegrationBaseUrl();

describe('Phase 57 — Digital Advocate Diary HTTP Integration', () => {
  it('GET /advocate-diary renders HTTP 200 with noindex and synthetic memory-only privacy notice', async () => {
    const res = await fetch(`${BASE_URL}/advocate-diary`, { signal: AbortSignal.timeout(15000) });
    assert.equal(res.status, 200);
    const html = await res.text();
    assert.match(html, /Digital Advocate Diary/);
    assert.match(html, /Synthetic/i);
    assert.match(html, /noindex/);
  });

  it('GET /api/advocate-diary returns seeded synthetic matters, forums, and storage policy with no-store', async () => {
    const res = await fetch(`${BASE_URL}/api/advocate-diary`, { signal: AbortSignal.timeout(10000) });
    assert.equal(res.status, 200);
    assert.match(res.headers.get('cache-control') || '', /no-store/i);
    const data = (await res.json()) as {
      ok: boolean;
      storagePolicy: { unencryptedClientNotesAllowed: boolean };
      forums: unknown[];
      matters: Array<{ syntheticPracticeRecord: boolean }>;
    };
    assert.equal(data.ok, true);
    assert.equal(data.storagePolicy.unencryptedClientNotesAllowed, false);
    assert.equal(data.forums.length, 3);
    assert.ok(data.matters.length >= 3);
    assert.equal(data.matters.every((m) => m.syntheticPracticeRecord === true), true);
  });

  it('POST /api/advocate-diary rejects unencrypted confidential client notes with HTTP 422 and validates synthetic matter/adjournment/task actions', async () => {
    const blockedRes = await fetch(`${BASE_URL}/api/advocate-diary`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'create_matter',
        containsConfidentialClientData: true,
        persistToUnencryptedLocalStorage: true,
        caseRefPlaceholder: 'REAL-01',
        caseTitle: 'Confidential Client Case',
        forumId: 'sangrur-sessions',
        stage: 'Trial',
        nextHearingDate: '2026-12-28',
        linkedStatutoryId: 'map-crpc-438-bnss-482',
      }),
      signal: AbortSignal.timeout(10000),
    });
    assert.equal(blockedRes.status, 422);
    assert.match(blockedRes.headers.get('cache-control') || '', /no-store/i);

    const createRes = await fetch(`${BASE_URL}/api/advocate-diary`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'create_matter',
        caseRefPlaceholder: 'SYN-2026-88',
        caseTitle: 'State of Punjab v. Synthetic Practice Accused X',
        forumId: 'sangrur-sessions',
        stage: 'Anticipatory Bail Arguments',
        nextHearingDate: '2026-12-29',
        linkedStatutoryId: 'map-crpc-438-bnss-482',
        practiceNote: 'Synthetic matter note for hearing prep.',
      }),
      signal: AbortSignal.timeout(10000),
    });
    assert.equal(createRes.status, 200);
    const created = (await createRes.json()) as {
      ok: boolean;
      matter: { id: string; syntheticPracticeRecord: boolean; confidentialClientNotesBlocked: boolean };
    };
    assert.equal(created.ok, true);
    assert.equal(created.matter.syntheticPracticeRecord, true);
    assert.equal(created.matter.confidentialClientNotesBlocked, true);

    const adjRes = await fetch(`${BASE_URL}/api/advocate-diary`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'record_adjournment',
        matterId: 'syn-diary-sangrur-01',
        previousDate: '2026-12-20',
        nextDate: '2027-01-08',
        courtDirection: 'Synthetic adjournment for police record verification.',
        updatedStage: 'Arguments on Bail (Synthetic)',
      }),
      signal: AbortSignal.timeout(10000),
    });
    assert.equal(adjRes.status, 200);
    const adjData = (await adjRes.json()) as { ok: boolean; matter: { nextHearingDate: string } };
    assert.equal(adjData.ok, true);
    assert.equal(adjData.matter.nextHearingDate, '2027-01-08');

    const taskRes = await fetch(`${BASE_URL}/api/advocate-diary`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'add_task',
        matterId: 'syn-diary-sunam-02',
        title: 'Check 60/90 day statutory remand limit (Synthetic)',
        dueDate: '2026-12-25',
        category: 'limitation_reminder',
      }),
      signal: AbortSignal.timeout(10000),
    });
    assert.equal(taskRes.status, 200);
    const taskData = (await taskRes.json()) as { ok: boolean; matter: { tasks: unknown[] } };
    assert.equal(taskData.ok, true);
    assert.ok(taskData.matter.tasks.length >= 1);
  });
});
