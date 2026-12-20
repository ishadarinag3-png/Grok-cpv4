import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { formatGeminiError } from '../../lib/gemini';
import { ACADEMY_IDENTITY } from '../../lib/env';

describe('E01.07 & E01.10 — Secure Error Handling & Firestore Rules Baseline', () => {
  it('maps Gemini authorization, quota, not-found, and generic errors cleanly', () => {
    const authErr = formatGeminiError(new Error('403 PERMISSION_DENIED'));
    assert.equal(authErr.status, 403);
    assert.match(authErr.message, /Settings > Secrets/i);

    const quotaErr = formatGeminiError(new Error('429 RESOURCE_EXHAUSTED'));
    assert.equal(quotaErr.status, 429);
    assert.match(quotaErr.message, /Free Tier/i);

    const notFoundErr = formatGeminiError(new Error('404 NOT_FOUND'));
    assert.equal(notFoundErr.status, 404);

    const genericErr = formatGeminiError(new Error('Temporary network timeout'));
    assert.equal(genericErr.status, 500);
    assert.equal(genericErr.message, 'Temporary network timeout');
  });

  it('verifies firestore.rules enforces Pillar 0 default-deny and verified Sole-Owner gate', () => {
    const rulesPath = path.join(process.cwd(), 'firestore.rules');
    const rules = fs.readFileSync(rulesPath, 'utf8');

    assert.ok(rules.includes('allow read, write: if false;'), 'Missing Pillar 0 default-deny');
    assert.ok(
      rules.includes(`request.auth.token.email.lower() == '${ACADEMY_IDENTITY.soleOwnerEmail}'`),
      'Missing Sole-Owner email gate'
    );
    assert.ok(
      rules.includes('request.auth.token.email_verified == true'),
      'Missing verified email requirement'
    );
    assert.ok(
      rules.includes("incoming().role == 'student' || isBootstrappedOwner()"),
      'Missing sole-owner-only anti-self-elevation check on user profiles'
    );
  });
});
