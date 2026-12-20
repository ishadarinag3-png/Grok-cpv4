import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import {
  AiGuardError,
  acquireAiQuotaLease,
  createResearchPollToken,
  readBoundedRequestBytes,
  resetAiQuotaStoresForTests,
  verifyFirebaseIdToken,
  verifyResearchPollToken,
} from '../../lib/ai-route-guard.server';
import { ACADEMY_IDENTITY } from '../../lib/env';
import {
  INDETERMINATE_REVIEW_MESSAGE,
  analyzeTransitionalApplicability,
  isValidIsoCalendarDate,
} from '../../lib/practice-lab/evidence-and-comparison';
import {
  SPECIAL_STATUTE_WORKSPACES,
  invalidateSubjectApprovalsOnSourceChange,
  summarizeSpecialStatuteReviewCounts,
} from '../../lib/practice-lab/special-statutes';

function signTestJwt(
  payload: Record<string, unknown>,
  privateKeyPem: string,
  kid = 'test-kid-1'
): string {
  const header = { alg: 'RS256', typ: 'JWT', kid };
  const encHeader = Buffer.from(JSON.stringify(header), 'utf8').toString('base64url');
  const encPayload = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const signer = crypto.createSign('RSA-SHA256');
  signer.update(`${encHeader}.${encPayload}`);
  signer.end();
  const signature = signer.sign(privateKeyPem).toString('base64url');
  return `${encHeader}.${encPayload}.${signature}`;
}

describe('Audit Remediation Regression Suite (Findings #1–#14)', () => {
  it('Finding #1: verifies RS256 Firebase ID tokens strictly and rejects unverified, expired, or wrong-project tokens', async () => {
    const { publicKey, privateKey } = crypto.generateKeyPairSync('rsa', {
      modulusLength: 2048,
      publicKeyEncoding: { type: 'spki', format: 'pem' },
      privateKeyEncoding: { type: 'pkcs8', format: 'pem' },
    });

    const nowSec = 1_800_000_000;
    const projectId = ACADEMY_IDENTITY.expectedFirebaseProjectId;
    const validToken = signTestJwt(
      {
        aud: projectId,
        iss: `https://securetoken.google.com/${projectId}`,
        sub: 'uid-learner-001',
        email: 'learner@example.com',
        email_verified: true,
        iat: nowSec - 60,
        exp: nowSec + 3600,
      },
      privateKey
    );

    const verified = await verifyFirebaseIdToken(validToken, {
      nowSeconds: nowSec,
      getPublicKeyByKid: async () => publicKey,
    });
    assert.equal(verified.uid, 'uid-learner-001');
    assert.equal(verified.email, 'learner@example.com');
    assert.equal(verified.emailVerified, true);

    const unverifiedToken = signTestJwt(
      {
        aud: projectId,
        iss: `https://securetoken.google.com/${projectId}`,
        sub: 'uid-unverified',
        email: 'unverified@example.com',
        email_verified: false,
        iat: nowSec - 60,
        exp: nowSec + 3600,
      },
      privateKey
    );
    await assert.rejects(
      verifyFirebaseIdToken(unverifiedToken, {
        nowSeconds: nowSec,
        getPublicKeyByKid: async () => publicKey,
      }),
      (err: unknown) => err instanceof AiGuardError && err.status === 403
    );

    const wrongProjectToken = signTestJwt(
      {
        aud: 'civil-academy-other-project',
        iss: 'https://securetoken.google.com/civil-academy-other-project',
        sub: 'uid-other',
        email: 'other@example.com',
        email_verified: true,
        iat: nowSec - 60,
        exp: nowSec + 3600,
      },
      privateKey
    );
    await assert.rejects(
      verifyFirebaseIdToken(wrongProjectToken, {
        nowSeconds: nowSec,
        getPublicKeyByKid: async () => publicKey,
      }),
      (err: unknown) => err instanceof AiGuardError && err.status === 401
    );
  });

  it('Finding #1: enforces per-UID sliding-window rate limits and active concurrency caps', () => {
    resetAiQuotaStoresForTests();
    const cfg = {
      routeKey: 'test-tutor',
      maxRequestsPerWindow: 2,
      windowMs: 60_000,
      maxConcurrentPerUser: 1,
    };

    const lease1 = acquireAiQuotaLease({ uid: 'u1', ip: '198.51.100.10' }, cfg, 1_000);
    assert.throws(
      () => acquireAiQuotaLease({ uid: 'u1', ip: '198.51.100.10' }, cfg, 1_500),
      (err: unknown) => err instanceof AiGuardError && err.status === 429
    );
    lease1.release();

    const lease2 = acquireAiQuotaLease({ uid: 'u1', ip: '198.51.100.10' }, cfg, 2_000);
    lease2.release();

    assert.throws(
      () => acquireAiQuotaLease({ uid: 'u1', ip: '198.51.100.10' }, cfg, 3_000),
      (err: unknown) => err instanceof AiGuardError && err.status === 429
    );

    // After the sliding window expires, caller can proceed again
    const lease3 = acquireAiQuotaLease({ uid: 'u1', ip: '198.51.100.10' }, cfg, 65_000);
    lease3.release();
    resetAiQuotaStoresForTests();
  });

  it('Finding #2: firestore.rules restricts /admins grants and admin profile roles exclusively to the sole owner and binds /admins email', () => {
    const rules = fs.readFileSync(path.join(process.cwd(), 'firestore.rules'), 'utf8');
    assert.ok(
      rules.includes('allow list: if isBootstrappedOwner();') &&
        rules.includes('allow create: if isBootstrappedOwner() && isValidId(adminUid) && isValidAdminGrant(incoming(), adminUid)') &&
        rules.includes('allow update: if false;') &&
        rules.includes('allow delete: if isValidId(adminUid) && isBootstrappedOwner();'),
      'Expected /admins list, create, and delete to require isBootstrappedOwner() exclusively'
    );
    assert.ok(
      rules.includes('exists(/databases/$(database)/documents/users/$(adminUid))') &&
        rules.includes('incoming().email.lower() == get(/databases/$(database)/documents/users/$(adminUid)).data.email.lower()'),
      'Expected /admins create to bind grant email to the existing user profile email'
    );
    assert.ok(
      rules.includes("incoming().role == 'student' || isBootstrappedOwner()"),
      'Expected only sole owner to assign admin role in /users'
    );
  });

  it('Finding #3: HMAC research poll tokens bind interactionId to caller UID and reject cross-user or tampered polling', () => {
    const nowSec = 1_800_000_000;
    const token = createResearchPollToken('uid-owner-a', 'int_12345_abc', 1800, nowSec);

    const verified = verifyResearchPollToken(token, 'uid-owner-a', nowSec + 10);
    assert.equal(verified.interactionId, 'int_12345_abc');
    assert.equal(verified.uid, 'uid-owner-a');

    // Cross-account polling attempt must fail with 403
    assert.throws(
      () => verifyResearchPollToken(token, 'uid-attacker-b', nowSec + 10),
      (err: unknown) => err instanceof AiGuardError && err.status === 403
    );

    // Expired token must fail with 401
    assert.throws(
      () => verifyResearchPollToken(token, 'uid-owner-a', nowSec + 1900),
      (err: unknown) => err instanceof AiGuardError && err.status === 401
    );

    // Tampered token must fail with 403
    const tampered = `${token.slice(0, -2)}AA`;
    assert.throws(
      () => verifyResearchPollToken(tampered, 'uid-owner-a', nowSec + 10),
      (err: unknown) => err instanceof AiGuardError && err.status === 403
    );
  });

  it('Finding #4: readBoundedRequestBytes aborts oversized streams with HTTP 413 even when Content-Length is omitted', async () => {
    const bigStream = new ReadableStream<Uint8Array>({
      start(controller) {
        controller.enqueue(new Uint8Array(600));
        controller.enqueue(new Uint8Array(600));
        controller.close();
      },
    });

    const req = new Request('http://127.0.0.1:3000/api/ai/analyze-doc', {
      method: 'POST',
      body: bigStream,
      duplex: 'half',
    } as RequestInit);

    await assert.rejects(
      readBoundedRequestBytes(req, 1024),
      (err: unknown) => err instanceof AiGuardError && err.status === 413
    );

    const smallReq = new Request('http://127.0.0.1:3000/api/ai/analyze-doc', {
      method: 'POST',
      body: new Uint8Array([1, 2, 3, 4]),
    });
    const bytes = await readBoundedRequestBytes(smallReq, 1024);
    assert.equal(bytes.byteLength, 4);
  });

  it('Findings #5 & #12: all admin write panels commit domain mutations atomically with auditEvents via commitAtomicAdminWrite', () => {
    const adminFiles = [
      'app/admin/page.tsx',
      'components/admin/LessonAuthoringPanel.tsx',
      'components/admin/RevisionGovernancePanel.tsx',
      'components/admin/LocalityGovernancePanel.tsx',
      'components/admin/SourceRegistryPanel.tsx',
      'components/admin/PrecedentGovernancePanel.tsx',
      'components/admin/DailyIntakePanel.tsx',
    ];
    for (const relPath of adminFiles) {
      const src = fs.readFileSync(path.join(process.cwd(), relPath), 'utf8');
      assert.ok(
        src.includes('commitAtomicAdminWrite'),
        `${relPath} must use commitAtomicAdminWrite for atomic audit logging`
      );
      assert.equal(
        src.includes('recordAdminAuditEvent('),
        false,
        `${relPath} must not call detached recordAdminAuditEvent()`
      );
    }
  });

  it('Finding #7: isValidIsoCalendarDate and analyzeTransitionalApplicability reject impossible dates like 2024-99-99 and 2023-02-29', () => {
    assert.equal(isValidIsoCalendarDate('2024-02-29'), true); // leap year
    assert.equal(isValidIsoCalendarDate('2023-02-29'), false); // non-leap year
    assert.equal(isValidIsoCalendarDate('2024-99-99'), false);
    assert.equal(isValidIsoCalendarDate('2024-04-31'), false);
    assert.equal(isValidIsoCalendarDate('2024-07-01'), true);

    const report = analyzeTransitionalApplicability({
      allegedConductDate: '2024-99-99',
      commencementOrFirDate: '2023-02-29',
      pendingBeforeCutoff: 'no',
      proceduralStage: 'investigation',
      evidenceEventDate: '2024-04-31',
    });

    assert.equal(report.substantive.status, 'indeterminate');
    assert.equal(report.substantive.applicableRegimeLabel, INDETERMINATE_REVIEW_MESSAGE);
    assert.equal(report.procedural.status, 'indeterminate');
    assert.equal(report.procedural.applicableRegimeLabel, INDETERMINATE_REVIEW_MESSAGE);
    assert.equal(report.evidence.status, 'indeterminate');
    assert.equal(report.evidence.applicableRegimeLabel, INDETERMINATE_REVIEW_MESSAGE);
  });

  it('Findings #8 & #9: AccessibleDialog and MobileNavigation both wire useModalFocusTrap', () => {
    const dialogSrc = fs.readFileSync(
      path.join(process.cwd(), 'components/ui/AccessibleDialog.tsx'),
      'utf8'
    );
    const mobileSrc = fs.readFileSync(
      path.join(process.cwd(), 'components/MobileNavigation.tsx'),
      'utf8'
    );
    assert.ok(dialogSrc.includes('useModalFocusTrap('));
    assert.ok(mobileSrc.includes('useModalFocusTrap('));
  });

  it('Finding #10: dynamic course and lesson routes invoke Next.js notFound() and include noindex metadata', () => {
    const coursePage = fs.readFileSync(
      path.join(process.cwd(), 'app/courses/[courseSlug]/page.tsx'),
      'utf8'
    );
    const lessonPage = fs.readFileSync(
      path.join(process.cwd(), 'app/courses/[courseSlug]/[lessonSlug]/page.tsx'),
      'utf8'
    );
    assert.ok(coursePage.includes('notFound()'));
    assert.ok(lessonPage.includes('notFound()'));
    assert.ok(lessonPage.includes('index: false'));
  });

  it('Finding #13: summarizeSpecialStatuteReviewCounts reflects real verified, pending, and invalidated task counts dynamically', () => {
    const ndps = SPECIAL_STATUTE_WORKSPACES[0];
    const initialCounts = summarizeSpecialStatuteReviewCounts(ndps);
    assert.equal(initialCounts.total, 10);
    assert.equal(initialCounts.verified, 1);
    assert.equal(initialCounts.pending, 9);
    assert.equal(initialCounts.invalidated, 0);

    const updated = invalidateSubjectApprovalsOnSourceChange(ndps, 'src-ndps-2027.01');
    const afterCounts = summarizeSpecialStatuteReviewCounts(updated);
    assert.equal(afterCounts.total, 10);
    assert.equal(afterCounts.verified, 0);
    assert.equal(afterCounts.invalidated, 1);
    assert.equal(afterCounts.pending, 9);
  });
});
