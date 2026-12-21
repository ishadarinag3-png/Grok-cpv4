import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { resolveIntegrationBaseUrl } from './_base-url';

const BASE_URL = resolveIntegrationBaseUrl();

describe('Phase 45, 61 & 64 — Chamber Workspace, Research Folders & Commercial Tiers HTTP Integration', () => {
  it('GET /api/chamber-workspace returns seeded folders, chamber roles/tasks, 5 tiers, and hard-locked policy with no-store', async () => {
    const res = await fetch(`${BASE_URL}/api/chamber-workspace`, {
      signal: AbortSignal.timeout(10000),
    });
    assert.equal(res.status, 200);
    assert.equal(res.headers.get('cache-control'), 'no-store');
    const data = await res.json();
    assert.equal(data.ok, true);
    assert.equal(data.policy.paymentProcessingEnabled, false);
    assert.equal(data.policy.paidAiEnabled, false);
    assert.equal(data.policy.realClientDataProcessingEnabled, false);
    assert.equal(data.policy.paidClientReferralsAllowed, false);
    assert.equal(data.policy.advocateAdvertisingAllowed, false);
    assert.ok(Array.isArray(data.folders) && data.folders.length >= 2);
    assert.ok(Array.isArray(data.chamberMembers) && data.chamberMembers.length === 3);
    assert.ok(Array.isArray(data.chamberTasks) && data.chamberTasks.length >= 3);
    assert.ok(Array.isArray(data.tiers) && data.tiers.length === 5);
  });

  it('POST /api/chamber-workspace rejects enabling payments, paid AI, BCI Rule 36 referrals/ads, or unencrypted confidential notes with HTTP 422', async () => {
    const payRes = await fetch(`${BASE_URL}/api/chamber-workspace`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'validate_tier_config',
        config: { id: 'advocate', monthlyPriceInr: 499, paymentProcessingEnabled: true },
      }),
      signal: AbortSignal.timeout(10000),
    });
    assert.equal(payRes.status, 422);
    assert.equal(payRes.headers.get('cache-control'), 'no-store');

    const bciRes = await fetch(`${BASE_URL}/api/chamber-workspace`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'validate_tier_config',
        config: { id: 'chamber', monthlyPriceInr: 999, paidClientReferralsAllowed: true, advocateAdvertisingAllowed: true },
      }),
      signal: AbortSignal.timeout(10000),
    });
    assert.equal(bciRes.status, 422);

    const storageRes = await fetch(`${BASE_URL}/api/chamber-workspace`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'validate_storage',
        recordType: 'client_note',
        containsConfidentialClientData: true,
        isEncrypted: false,
      }),
      signal: AbortSignal.timeout(10000),
    });
    assert.equal(storageRes.status, 422);
  });

  it('POST /api/chamber-workspace compiles a non-filing-ready printable brief and validates owner demo tier preview', async () => {
    const briefRes = await fetch(`${BASE_URL}/api/chamber-workspace`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'compile_brief',
        folderId: 'folder-sangrur-anticipatory-bail',
        language: 'bilingual',
        customPracticeNote: 'Confirm BNSS 482 transitional application.',
      }),
      signal: AbortSignal.timeout(10000),
    });
    assert.equal(briefRes.status, 200);
    assert.equal(briefRes.headers.get('cache-control'), 'no-store');
    const briefData = await briefRes.json();
    assert.equal(briefData.ok, true);
    assert.equal(briefData.brief.filingReady, false);
    assert.equal(briefData.brief.requiresAdvocateVerification, true);

    const tierRes = await fetch(`${BASE_URL}/api/chamber-workspace`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'validate_tier_config',
        config: {
          id: 'advocate',
          monthlyPriceInr: 399,
          draftingTemplatesQuota: 35,
          courseBundlesIncluded: 11,
          mockAiCreditsPerMonth: 200,
          institutionalAdminSeats: 1,
          paymentProcessingEnabled: false,
          paidAiEnabled: false,
          realClientDataProcessingEnabled: false,
          paidClientReferralsAllowed: false,
          advocateAdvertisingAllowed: false,
        },
      }),
      signal: AbortSignal.timeout(10000),
    });
    assert.equal(tierRes.status, 200);
    const tierData = await tierRes.json();
    assert.equal(tierData.ok, true);
    assert.equal(tierData.tier.monthlyPriceInr, 399);
    assert.equal(tierData.tier.paymentProcessingEnabled, false);
  });
});
