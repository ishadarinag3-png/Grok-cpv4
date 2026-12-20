import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  ALLOWED_REVISION_TRANSITIONS,
  buildAuditEventFields,
  isSafeHttpUrl,
  sanitizeFirestoreId,
  validateLessonInput,
  validateRevisionDraft,
} from '../../lib/governance';

describe('P04.01–P04.06 — Owner Admin Governance, Immutable Audit Trail & Revision Rules', () => {
  it('enforces immutable append-only /auditEvents and governed /contentRevisions in firestore.rules', () => {
    const rules = fs.readFileSync(path.join(process.cwd(), 'firestore.rules'), 'utf8');

    assert.ok(rules.includes('function isValidAuditEvent(data)'), 'Missing isValidAuditEvent blueprint');
    assert.ok(
      rules.includes('function isValidContentRevision(data)'),
      'Missing isValidContentRevision blueprint'
    );
    assert.ok(rules.includes('match /auditEvents/{eventId}'), 'Missing /auditEvents match block');
    assert.ok(
      rules.includes('incoming().actorEmail.lower() == request.auth.token.email.lower()'),
      'Audit events must enforce verified actor email binding'
    );

    const auditBlock = rules.slice(rules.indexOf('match /auditEvents/{eventId}'));
    assert.ok(auditBlock.includes('allow update: if false;'), 'Audit log must forbid updates');
    assert.ok(auditBlock.includes('allow delete: if false;'), 'Audit log must forbid deletes');

    assert.ok(
      rules.includes('match /contentRevisions/{revisionId}'),
      'Missing /contentRevisions match block'
    );
    assert.ok(
      rules.includes("incoming().status in ['draft', 'in_review']"),
      'Revisions must not be created directly in approved/superseded status'
    );
    assert.ok(
      rules.includes("existing().status != 'superseded' || isBootstrappedOwner()"),
      'Superseded revisions must enforce terminal lock'
    );
    assert.ok(
      rules.includes("allow delete: if isValidId(revisionId) && isBootstrappedOwner() && existing().status == 'draft';"),
      'Only bootstrapped sole owner may delete draft revisions'
    );
  });

  it('keeps firebase-blueprint.json synchronized with AuditEvent and ContentRevision schemas', () => {
    const raw = fs.readFileSync(path.join(process.cwd(), 'firebase-blueprint.json'), 'utf8');
    const bp = JSON.parse(raw) as {
      entities: Record<string, unknown>;
      firestore: Record<string, unknown>;
    };

    assert.ok(bp.entities.AuditEvent, 'Missing AuditEvent entity in blueprint');
    assert.ok(bp.entities.ContentRevision, 'Missing ContentRevision entity in blueprint');
    assert.ok(bp.firestore['/auditEvents/{eventId}'], 'Missing /auditEvents path in blueprint');
    assert.ok(
      bp.firestore['/contentRevisions/{revisionId}'],
      'Missing /contentRevisions path in blueprint'
    );
  });

  it('blocks unsafe URL schemes and validates audit, revision, and lesson payloads', () => {
    assert.equal(isSafeHttpUrl('https://highcourtchd.gov.in/'), true);
    assert.equal(isSafeHttpUrl('http://localhost:3000'), true);
    assert.equal(isSafeHttpUrl('javascript:alert(1)'), false);
    assert.equal(isSafeHttpUrl('data:text/html,<script>alert(1)</script>'), false);

    assert.equal(sanitizeFirestoreId('../../admin?x=1'), 'admin-x-1');

    const audit = buildAuditEventFields({
      actorUid: 'owner-uid-1',
      actorEmail: 'BabbuShergill73@gmail.com',
      action: 'publish',
      entityType: 'judgment',
      entityId: 'state-v-sample-2026',
      summary: 'Published verified bail judgment.',
      sourceUrl: 'javascript:alert(1)',
    });
    assert.equal(audit.actorEmail, 'babbushergill73@gmail.com');
    assert.equal(audit.sourceUrl, undefined, 'Unsafe URL must be stripped from audit events');

    const badRev = validateRevisionDraft({
      targetType: 'lesson',
      targetId: 'm05-l01',
      versionLabel: 'v1.2',
      title: 'Update BNSS Sec 497 bond note',
      changeSummary: 'Verified against official BNSS 2023 text.',
      authoritativeSourceUrl: 'javascript:void(0)',
      status: 'in_review',
    });
    assert.equal(badRev.ok, false);

    const goodRev = validateRevisionDraft({
      targetType: 'lesson',
      targetId: 'm05-l01',
      versionLabel: 'v1.2',
      title: 'Update BNSS Sec 497 bond note',
      changeSummary: 'Verified against official BNSS 2023 text and Punjab practice.',
      authoritativeSourceUrl: 'https://www.indiacode.nic.in/',
      status: 'in_review',
    });
    assert.equal(goodRev.ok, true);

    assert.deepEqual(ALLOWED_REVISION_TRANSITIONS.draft, ['in_review']);
    assert.ok(ALLOWED_REVISION_TRANSITIONS.in_review.includes('approved'));
    assert.deepEqual(ALLOWED_REVISION_TRANSITIONS.superseded, []);

    const lessonRes = validateLessonInput({
      courseId: 'course-m05',
      title: 'NDPS Vehicle Release Surety Checklist',
      titlePa: 'ਐਨ.ਡੀ.ਪੀ.ਐਸ. ਵਾਹਨ ਸਪੁਰਦਾਰੀ ਜ਼ਮਾਨਤ ਸੂਚੀ',
      summary: 'Practical verification of surety bonds before the Special Court.',
      contentEn: 'Verify RC ownership, MHC inventory memo, and Special Court conditions.',
      status: 'published',
    });
    assert.equal(lessonRes.ok, true);
    if (lessonRes.ok) {
      assert.equal(lessonRes.slug, 'ndps-vehicle-release-surety-checklist');
      assert.equal(lessonRes.fields.courseId, 'course-m05');
    }
  });
});
