import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  COLLECTION_TAG_LABELS,
  CONTENT_CLASSIFICATION_LABELS,
  INITIAL_SOURCE_REGISTRY,
  SAMPLE_PRECEDENT_RECORDS,
  SAMPLE_STUDY_CHANGE_NOTICES,
  SPEAKER_ROLE_LABELS,
  comparePrecedents,
  exportResearchCardsRestricted,
  filterApprovedStudyNotices,
  filterPublicPrecedents,
  inspectSentencePinpoint,
  isDiscoveryIndexOnly,
  isDraftBlockedFromPublic,
  propagateCorrectionOrWithdrawal,
  validatePrimaryCitationSource,
  type PrecedentRecord,
  type PrivateResearchCard,
  type StudyChangeNotice,
} from '../../lib/phase07/precedent-data';
import { AUDIT_ENTITY_TYPES, REVISION_TARGET_TYPES } from '../../lib/governance';

describe('Phase 07 — Official Source Registry, Versioned Precedents, Citation Inspector & Corrections (P07.01–P07.17, A07.01–A07.02)', () => {
  it('P07.01–P07.04: registers 12 primary official sources and 5 non-primary discovery indexes while rejecting discovery indexes as primary citations', () => {
    const primarySources = INITIAL_SOURCE_REGISTRY.filter((s) => s.sourceClass === 'primary_official');
    const discoveryIndexes = INITIAL_SOURCE_REGISTRY.filter((s) => isDiscoveryIndexOnly(s));

    assert.equal(primarySources.length, 12, 'Expected 12 Primary Official Sources');
    assert.equal(discoveryIndexes.length, 5, 'Expected 5 Non-Primary Discovery Indexes');

    for (const s of INITIAL_SOURCE_REGISTRY) {
      assert.ok(s.issuer.length > 0);
      assert.ok(s.jurisdiction.length > 0);
      assert.ok(s.officialUrl.startsWith('https://'), `Source ${s.sourceId} must use HTTPS`);
      assert.ok(s.permissions.length > 0);
      assert.ok(s.verificationDate.length >= 4);
      assert.ok(s.healthStatus.length > 0);
    }

    const sciCheck = validatePrimaryCitationSource('src-sci-official');
    assert.equal(sciCheck.allowedAsPrimary, true);
    assert.equal(sciCheck.warning, undefined);

    for (const nonPrimaryId of [
      'src-indian-kanoon',
      'src-scc-online',
      'src-manupatra',
      'src-livelaw',
      'src-bar-and-bench',
    ]) {
      const check = validatePrimaryCitationSource(nonPrimaryId);
      assert.equal(
        check.allowedAsPrimary,
        false,
        `Discovery index ${nonPrimaryId} must NEVER pass primary source check`
      );
      assert.ok(
        check.warning && check.warning.toLowerCase().includes('non-primary discovery index'),
        `Expected explicit non-primary discovery index warning for ${nonPrimaryId}`
      );
    }

    const withdrawnRegistry = INITIAL_SOURCE_REGISTRY.map((entry) =>
      entry.sourceId === 'src-egazette-central'
        ? { ...entry, status: 'withdrawn' as const }
        : entry
    );
    const withdrawnCheck = validatePrimaryCitationSource('src-egazette-central', withdrawnRegistry);
    assert.equal(withdrawnCheck.allowedAsPrimary, false);
    assert.ok(withdrawnCheck.warning?.includes('withdrawn'));
  });

  it('P07.05–P07.06: enforces zero-fabrication labels, ratio/obiter separation, unavailable fields, and redaction safeguards on seeded fixtures', () => {
    assert.equal(SAMPLE_PRECEDENT_RECORDS.length, 4);

    for (const rec of SAMPLE_PRECEDENT_RECORDS) {
      assert.equal(rec.isSample, true, `${rec.precedentId} fixture must carry isSample: true`);
      assert.ok(
        rec.title.includes('[Sample Citation - Replace via Admin]'),
        `${rec.precedentId} title must disclose [Sample Citation - Replace via Admin]`
      );
      assert.ok(rec.neutralCitation !== undefined);
      assert.ok(rec.ratio.trim().length >= 10);
      assert.ok(rec.pinpoints.length >= 1);
      assert.notEqual(rec.ratio, rec.obiter ?? '');
    }

    const redactedRecord = SAMPLE_PRECEDENT_RECORDS.find((r) => r.redactedOrConfidential);
    assert.ok(redactedRecord, 'Expected at least one redacted/confidential fixture');
    assert.ok(redactedRecord.unavailableFields.includes('reportedCitation'));
    assert.ok(redactedRecord.unavailableFields.includes('pdfUrl'));
    assert.ok(redactedRecord.unavailableFields.includes('obiter'));
    assert.ok(redactedRecord.redactionNotice && redactedRecord.redactionNotice.length > 0);
  });

  it('P07.07: organizes collections across Supreme Court Landmark, Constitution Bench, P&H High Court, and Subject Collections', () => {
    const tags = new Set(SAMPLE_PRECEDENT_RECORDS.map((r) => r.collectionTag));
    assert.ok(tags.has('supreme_court_landmark'));
    assert.ok(tags.has('constitution_bench'));
    assert.ok(tags.has('punjab_haryana_hc'));
    assert.ok(tags.has('subject_collection'));
    assert.ok(Object.keys(COLLECTION_TAG_LABELS).length === 5);
  });

  it('P07.08 & A07.02: blocks draft and in_review precedents and non-approved study notices from public learner views', () => {
    const draftFixture: PrecedentRecord = {
      ...SAMPLE_PRECEDENT_RECORDS[0],
      precedentId: 'prec-draft-hidden',
      reviewState: 'draft',
    };
    const inReviewFixture: PrecedentRecord = {
      ...SAMPLE_PRECEDENT_RECORDS[0],
      precedentId: 'prec-in-review-hidden',
      reviewState: 'in_review',
    };
    const withdrawnFixture: PrecedentRecord = {
      ...SAMPLE_PRECEDENT_RECORDS[0],
      precedentId: 'prec-withdrawn-flagged',
      reviewState: 'withdrawn',
      withdrawalReason: 'Superseded by later Constitution Bench ruling.',
    };

    assert.equal(isDraftBlockedFromPublic(draftFixture), true);
    assert.equal(isDraftBlockedFromPublic(inReviewFixture), true);
    assert.equal(isDraftBlockedFromPublic(withdrawnFixture), false);

    const mixed = [...SAMPLE_PRECEDENT_RECORDS, draftFixture, inReviewFixture, withdrawnFixture];
    const publicDefault = filterPublicPrecedents(mixed);
    assert.equal(
      publicDefault.some((r) => r.precedentId === 'prec-draft-hidden' || r.precedentId === 'prec-in-review-hidden'),
      false,
      'Draft and in_review records must never leak to public library'
    );
    assert.equal(
      publicDefault.some((r) => r.precedentId === 'prec-withdrawn-flagged'),
      false,
      'Withdrawn records are excluded unless explicitly inspected'
    );

    const approvedNotices = filterApprovedStudyNotices(SAMPLE_STUDY_CHANGE_NOTICES);
    assert.equal(approvedNotices.length, 2);
    assert.equal(
      approvedNotices.some((n) => n.editorialStatus !== 'approved'),
      false,
      'Unapproved study change notices must never surface publicly'
    );
  });

  it('P07.09: side-by-side comparison computes shared statutes, diverging statutes, distinguishing points, and warnings', () => {
    const left = SAMPLE_PRECEDENT_RECORDS[0];
    const right = SAMPLE_PRECEDENT_RECORDS[2];
    const cmp = comparePrecedents(left, right);

    assert.equal(cmp.left.precedentId, left.precedentId);
    assert.equal(cmp.right.precedentId, right.precedentId);
    assert.ok(cmp.leftOnlyStatutes.length > 0);
    assert.ok(cmp.rightOnlyStatutes.length > 0);
    assert.ok(
      cmp.distinguishingPoints.some((p) => p.includes('Forum hierarchy differs')),
      'Expected forum hierarchy distinction between SCI and P&H High Court'
    );
    assert.ok(
      cmp.warnings.some((w) => w.includes('Sample Training Fixtures')),
      'Expected honest sample warning in comparison'
    );
  });

  it('P07.10–P07.11: Sentence-to-Source Citation Inspector distinguishes court reasoning from counsel submissions and classifies content honestly', () => {
    const bailRec = SAMPLE_PRECEDENT_RECORDS[0];

    const reasoningResult = inspectSentencePinpoint(bailRec, 'pin-bail-1');
    assert.equal(reasoningResult.pinpoint.paragraphRef, 'Para 14');
    assert.equal(reasoningResult.speakerRoleLabel, SPEAKER_ROLE_LABELS.court_reasoning);
    assert.equal(reasoningResult.classificationLabel, CONTENT_CLASSIFICATION_LABELS.fictional_illustration);
    assert.equal(reasoningResult.revisionLabel, 'v1.1');
    assert.equal(reasoningResult.officialUrl, 'https://www.sci.gov.in/');

    const counselResult = inspectSentencePinpoint(bailRec, 'pin-bail-2');
    assert.equal(counselResult.speakerRoleLabel, SPEAKER_ROLE_LABELS.counsel_submission);
    assert.ok(
      counselResult.warnings.some((w) => w.includes('counsel submission, NOT the court holding')),
      'Inspector must explicitly warn when pinpoint is counsel submission'
    );
  });

  it('P07.12–P07.13 & P07.16–P07.17 & A07.01: propagates pinpoint corrections and urgent withdrawals to learner research cards and blocks unsafe export', () => {
    const cards: PrivateResearchCard[] = [
      {
        id: 'card-stale-pinpoint',
        ownerId: 'learner-001',
        precedentId: 'prec-sample-bail-checklist',
        precedentTitle: SAMPLE_PRECEDENT_RECORDS[0].title,
        proposition: 'Magistrates must inspect written arrest checklist compliance.',
        passageLocator: 'Para 12', // stale v1.0 locator before v1.1 correction to Para 14
        sourceVersion: 'v1.0',
        sourceRevisionStatus: 'active',
        accessDate: '2026-12-10',
        officialSourceUrl: 'https://www.sci.gov.in/',
        contentClassification: 'fictional_illustration',
        learnerComment: 'My personal checklist reminder for Sangrur remand duty.',
        redactedOrConfidential: false,
      },
      {
        id: 'card-confidential-pocso',
        ownerId: 'learner-001',
        precedentId: 'prec-sample-redacted-pocso',
        precedentTitle: SAMPLE_PRECEDENT_RECORDS[3].title,
        proposition: 'Sensitive factual excerpt',
        passageLocator: 'Para 7',
        sourceVersion: 'v1.0',
        sourceRevisionStatus: 'active',
        accessDate: '2026-12-12',
        officialSourceUrl: 'https://highcourtchd.gov.in/',
        contentClassification: 'commentary',
        learnerComment: 'Remember Section 72 BNS redaction duty.',
        redactedOrConfidential: true,
      },
      {
        id: 'card-withdrawn-target',
        ownerId: 'learner-001',
        precedentId: 'prec-withdrawn-demo',
        precedentTitle: '[Sample] Withdrawn Training Precedent',
        proposition: 'Outdated proposition now withdrawn.',
        passageLocator: 'Para 4',
        sourceVersion: 'v1.0',
        sourceRevisionStatus: 'active',
        accessDate: '2026-12-09',
        officialSourceUrl: 'https://highcourtchd.gov.in/',
        contentClassification: 'paraphrase',
        learnerComment: 'Check updated bench ruling.',
        redactedOrConfidential: false,
      },
    ];

    const precedentsWithWithdrawal: PrecedentRecord[] = [
      ...SAMPLE_PRECEDENT_RECORDS,
      {
        ...SAMPLE_PRECEDENT_RECORDS[2],
        precedentId: 'prec-withdrawn-demo',
        title: '[Sample] Withdrawn Training Precedent',
        reviewState: 'withdrawn',
        withdrawalReason: 'Urgent editorial withdrawal after statutory correction.',
      },
    ];

    const withdrawalNotice: StudyChangeNotice = {
      noticeId: 'scn-urgent-withdraw-demo',
      targetType: 'precedent',
      targetId: 'prec-withdrawn-demo',
      targetTitle: '[Sample] Withdrawn Training Precedent',
      changeType: 'withdrawal',
      revisionFrom: 'v1.0',
      revisionTo: 'v1.0-withdrawn',
      summary: 'Withdrawn urgently by Owner review.',
      affectedLessons: ['Module 03 — NDPS Special Statutes'],
      affectedTranslations: [],
      affectedDiagrams: [],
      editorialStatus: 'approved',
    };

    const notices = [...SAMPLE_STUDY_CHANGE_NOTICES, withdrawalNotice];

    const propagated = propagateCorrectionOrWithdrawal(cards, precedentsWithWithdrawal, notices);
    assert.equal(propagated[0].effectiveStatus, 'corrected');
    assert.equal(propagated[0].latestPrecedentRevision, 'v1.1');
    assert.equal(propagated[0].exportAllowed, true);

    assert.equal(propagated[1].exportAllowed, false); // Confidential redaction guard
    assert.equal(propagated[2].effectiveStatus, 'withdrawn');
    assert.equal(propagated[2].exportAllowed, false); // Urgent withdrawal blocks export

    const exported = exportResearchCardsRestricted(cards, precedentsWithWithdrawal, notices, 'markdown');
    assert.equal(exported.includedCount, 1);
    assert.deepEqual(exported.blockedWithdrawnIds, ['card-withdrawn-target']);
    assert.deepEqual(exported.redactedCardIds, ['card-confidential-pocso']);
    assert.ok(exported.exportedText.includes('[EXPORT BLOCKED — WITHDRAWN SOURCE]'));
    assert.ok(exported.exportedText.includes('[REDACTED / RESTRICTED]'));
    assert.equal(
      exported.exportedText.includes('Sensitive factual excerpt'),
      false,
      'Confidential redacted proposition text must NOT appear in export'
    );
    assert.ok(
      exported.exportedText.includes(
        '**Learner Comment (Separate from Holding):** My personal checklist reminder'
      ),
      'Learner personal comment must stay explicitly separated from judicial holding'
    );

    const exportedTextFormat = exportResearchCardsRestricted(
      cards,
      precedentsWithWithdrawal,
      notices,
      'text'
    );
    assert.ok(
      exportedTextFormat.exportedText.includes(
        'Learner Comment (Separate from Holding): My personal checklist reminder'
      ),
      'Plain-text export must keep learner comment separated from judicial holding'
    );
  });

  it('Security & Governance Audit: enforces firestore.rules Phase 07 paths, governance enums, and atomic admin writes', () => {
    assert.ok(AUDIT_ENTITY_TYPES.includes('sourceRegistry'));
    assert.ok(AUDIT_ENTITY_TYPES.includes('precedent'));
    assert.ok(AUDIT_ENTITY_TYPES.includes('studyChangeNotice'));

    assert.ok(REVISION_TARGET_TYPES.includes('precedent'));
    assert.ok(REVISION_TARGET_TYPES.includes('sourceRegistry'));

    const rules = fs.readFileSync(path.join(process.cwd(), 'firestore.rules'), 'utf8');
    assert.ok(rules.includes('match /sourceRegistry/{sourceId}'));
    assert.ok(rules.includes("existing().status != 'draft' || isAdmin()"));
    assert.ok(rules.includes('match /precedents/{precedentId}'));
    assert.ok(rules.includes("existing().reviewState in ['approved', 'withdrawn'] || isAdmin()"));
    assert.ok(rules.includes('match /studyChangeNotices/{noticeId}'));
    assert.ok(rules.includes("existing().editorialStatus == 'approved' || isAdmin()"));
    assert.ok(rules.includes('match /researchCards/{cardId}'));
    assert.ok(rules.includes('isValidResearchCard(incoming(), userId)'));

    for (const relPath of [
      'components/admin/SourceRegistryPanel.tsx',
      'components/admin/PrecedentGovernancePanel.tsx',
    ]) {
      const src = fs.readFileSync(path.join(process.cwd(), relPath), 'utf8');
      assert.ok(src.includes('commitAtomicAdminWrite('), `${relPath} must use commitAtomicAdminWrite`);
      assert.equal(src.includes('recordAdminAuditEvent('), false, `${relPath} must not call recordAdminAuditEvent`);
    }
  });
});
