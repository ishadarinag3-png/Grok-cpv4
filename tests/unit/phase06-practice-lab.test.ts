import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  CANONICAL_FICTIONAL_MATTER,
  CANONICAL_WORKFLOW_STEPS,
  DRAFTING_TEMPLATE_FAMILIES,
  SYNTHETIC_ATTACHMENTS,
  buildDocumentIndex,
  validateDraftSubmission,
  rejectRealFileUpload,
  createInitialBranchState,
  applyBranchOperation,
} from '../../lib/practice-lab/matter-workflow';
import {
  listPublicCourtroomEvents,
  evaluateCourtroomSubmission,
} from '../../lib/practice-lab/courtroom-rubrics.server';
import {
  CANONICAL_LOCALITY_PROFILES,
  resolveLocalityProfilesWithOverrides,
} from '../../lib/practice-lab/localities';
import {
  EVIDENCE_WORKBENCH_FIXTURES,
  LAW_COMPARISON_ENTRIES,
  INDETERMINATE_REVIEW_MESSAGE,
  analyzeTransitionalApplicability,
} from '../../lib/practice-lab/evidence-and-comparison';
import {
  SPECIAL_STATUTE_WORKSPACES,
  invalidateSubjectApprovalsOnSourceChange,
  type SpecialStatuteReviewFieldKey,
} from '../../lib/practice-lab/special-statutes';

describe('Phase 06 (P06.01–P06.17, T06-01 to T06-07) — Punjab Practice Lab & Evidence Workbench', () => {
  it('T06-01: runs the full Section 01 learner journey (missing Attachment A objection -> rev-2 cure -> courtroom order -> hearing tasks) without losing rev-1 history or fabricating dates', () => {
    assert.equal(CANONICAL_FICTIONAL_MATTER.matterId, 'MATTER-PB-SYN-001');
    assert.equal(CANONICAL_FICTIONAL_MATTER.isFictional, true);

    const branch0 = createInitialBranchState('branch-t06-01', 'T06-01 Journey');
    assert.equal(branch0.attachedIds.includes('syn-att-a'), false);

    // 1. Submit rev-1 missing Attachment A -> Scrutiny Objection raised
    const sub1 = applyBranchOperation(branch0, {
      operationId: 'op-sub-1',
      expectedVersion: branch0.branchVersion,
      type: 'submit-scrutiny',
      payload: {
        templateId: branch0.activeTemplateId,
        fields: branch0.draftFields,
        bodyText: branch0.draftBody,
        attachedIds: branch0.attachedIds,
      },
    });
    assert.equal(sub1.ok, true);
    if (!sub1.ok) return;
    assert.equal(sub1.state.outcomeStatus, 'objection-raised');
    assert.equal(sub1.state.submittedRevisions.length, 1);
    assert.equal(sub1.state.submittedRevisions[0].revisionNumber, 1);
    assert.equal(sub1.state.submittedRevisions[0].scrutinyOutcome, 'objection-raised');
    assert.ok(sub1.state.activeObjection);
    assert.equal(sub1.state.activeObjection.id, 'obj-1');
    assert.equal(sub1.state.activeObjection.resolvedInRevision, undefined);

    // 2. Attach Synthetic Attachment A (Annexure A) and resubmit -> rev-2 accepted while rev-1 defect & objection stay preserved
    const nextAttached = [...sub1.state.attachedIds, 'syn-att-a'];
    const edit1 = applyBranchOperation(sub1.state, {
      operationId: 'op-attach-a',
      expectedVersion: sub1.state.branchVersion,
      type: 'save-draft',
      payload: {
        attachedIds: nextAttached,
      },
    });
    assert.equal(edit1.ok, true);
    if (!edit1.ok) return;

    const sub2 = applyBranchOperation(edit1.state, {
      operationId: 'op-sub-2',
      expectedVersion: edit1.state.branchVersion,
      type: 'submit-scrutiny',
      payload: {
        templateId: edit1.state.activeTemplateId,
        fields: edit1.state.draftFields,
        bodyText: edit1.state.draftBody,
        attachedIds: edit1.state.attachedIds,
      },
    });
    assert.equal(sub2.ok, true);
    if (!sub2.ok) return;
    assert.equal(sub2.state.outcomeStatus, 'accepted-for-hearing');
    assert.equal(sub2.state.submittedRevisions.length, 2);
    assert.equal(sub2.state.submittedRevisions[0].scrutinyOutcome, 'objection-raised');
    assert.equal(sub2.state.submittedRevisions[1].scrutinyOutcome, 'accepted');
    assert.equal(sub2.state.activeObjection?.id, 'obj-1');
    assert.equal(sub2.state.activeObjection?.resolvedInRevision, 2);

    // 3. Server-side courtroom evaluation produces simulated order (with nextHearingDate: null) and hearing tasks
    const publicEvents = listPublicCourtroomEvents();
    const bailEvent = publicEvents.find((e) => e.eventId === 'bail');
    assert.ok(bailEvent, 'Expected bail courtroom event');
    const evalResult = evaluateCourtroomSubmission({
      eventId: bailEvent.eventId,
      scenarioRevision: bailEvent.scenarioRevision,
      rubricRevision: bailEvent.rubricRevision,
      choiceId: bailEvent.choices[0].choiceId,
    });
    assert.equal(evalResult.ok, true);
    if (!evalResult.ok) return;
    assert.equal(evalResult.nextHearingDate, null);

    const recorded = applyBranchOperation(sub2.state, {
      operationId: 'op-courtroom-bail',
      expectedVersion: sub2.state.branchVersion,
      type: 'record-courtroom-order',
      payload: {
        evaluation: {
          eventId: evalResult.eventId,
          scenarioRevision: evalResult.scenarioRevision,
          rubricRevision: evalResult.rubricRevision,
          selectedChoiceId: evalResult.selectedChoiceId,
          evaluatedAt: new Date().toISOString(),
          status: evalResult.status,
          recordUseFeedback: evalResult.recordUseFeedback,
          reasoningFeedback: evalResult.reasoningFeedback,
          remainingUncertainty: evalResult.remainingUncertainty,
        },
        order: {
          orderId: 'ord-t06-01',
          orderReference: evalResult.orderReference,
          eventId: evalResult.eventId,
          scenarioRevision: evalResult.scenarioRevision,
          rubricRevision: evalResult.rubricRevision,
          issuedAt: new Date().toISOString(),
          presidingForum: evalResult.presidingForum,
          orderSummary: evalResult.orderSummary,
          orderSummaryPa: evalResult.orderSummaryPa,
          communicationStatus: 'recorded-in-zimni',
          complianceStatus: 'pending',
          nextHearingDate: null,
        },
        newTasks: evalResult.tasks,
      },
    });
    assert.equal(recorded.ok, true);
    if (!recorded.ok) return;
    assert.equal(recorded.state.outcomeStatus, 'order-recorded');
    assert.ok(recorded.state.latestOrder);
    assert.equal(recorded.state.latestOrder.nextHearingDate, null);
    assert.ok(recorded.state.tasks.length >= 1);
    const newlyAddedTasks = recorded.state.tasks.filter((t) =>
      evalResult.tasks.some((nt) => nt.id === t.id)
    );
    assert.equal(
      newlyAddedTasks.every((t) => t.status === 'pending'),
      true,
      'Newly added hearing tasks must never auto-complete'
    );
  });

  it('T06-02: supports alternative referral/rejection endings without silently advancing to an order, plus replay history', () => {
    // Alternative endings exist in canonical workflow
    const referralStep = CANONICAL_WORKFLOW_STEPS.find((s) => s.stepId === 'wf-alt-referral');
    const rejectionStep = CANONICAL_WORKFLOW_STEPS.find((s) => s.stepId === 'wf-alt-rejection');
    assert.ok(referralStep && referralStep.isAlternativeEnding);
    assert.ok(rejectionStep && rejectionStep.isAlternativeEnding);

    // Every step exposes the 4 beginner questions
    for (const step of CANONICAL_WORKFLOW_STEPS) {
      assert.ok(step.beginnerFour.whoHasFile.length >= 10);
      assert.ok(step.beginnerFour.whatHappenedAndDisputed.length >= 10);
      assert.ok(step.beginnerFour.whatNextAndSource.length >= 10);
      assert.ok(step.beginnerFour.verificationClassification.length >= 10);
    }

    // Referral preserves destination and does NOT issue a hearing order
    const bRef = createInitialBranchState('branch-ref', 'Referral Test');
    const refRes = applyBranchOperation(bRef, {
      operationId: 'op-ref-1',
      expectedVersion: bRef.branchVersion,
      type: 'record-referral',
      payload: {
        referralDestination: 'Court of Special Judge (NDPS), Sangrur',
      },
    });
    assert.equal(refRes.ok, true);
    if (!refRes.ok) return;
    assert.equal(refRes.state.outcomeStatus, 'referred-to-proper-forum');
    assert.equal(refRes.state.referralDestination, 'Court of Special Judge (NDPS), Sangrur');
    assert.equal(refRes.state.latestOrder, null);

    // Rejection halts without silently creating an order
    const bRej = createInitialBranchState('branch-rej', 'Rejection Test');
    const rejRes = applyBranchOperation(bRej, {
      operationId: 'op-rej-1',
      expectedVersion: bRej.branchVersion,
      type: 'record-rejection',
      payload: {
        rejectionReason: 'Returned unnumbered for uncured territorial defect',
      },
    });
    assert.equal(rejRes.ok, true);
    if (!rejRes.ok) return;
    assert.equal(rejRes.state.outcomeStatus, 'rejected-returned');
    assert.equal(rejRes.state.latestOrder, null);
    assert.ok(rejRes.state.actionLog.length >= 1);
  });

  it('T06-03: keeps Sangrur, Sunam, and P&H High Court profiles separate, leaves unverified counters pending, and allows single-fact Owner withdrawal without disabling other facts', () => {
    assert.equal(CANONICAL_LOCALITY_PROFILES.length, 3);
    const ids = CANONICAL_LOCALITY_PROFILES.map((l) => l.id);
    assert.deepEqual(ids, ['locality-sangrur', 'locality-sunam', 'locality-phhc']);

    const sunam = CANONICAL_LOCALITY_PROFILES.find((l) => l.id === 'locality-sunam');
    assert.ok(sunam);
    const sunamCounter = sunam.facts.find((f) => f.category === 'office-counter');
    assert.ok(sunamCounter);
    assert.equal(sunamCounter.status, 'pending-local-verification');

    // Withdraw ONE fact in Sangrur only
    const sangrur = CANONICAL_LOCALITY_PROFILES.find((l) => l.id === 'locality-sangrur');
    assert.ok(sangrur);
    const targetFactId = sangrur.facts[0].factId;

    const resolvedForPrint = resolveLocalityProfilesWithOverrides(
      {
        [targetFactId]: {
          factId: targetFactId,
          localityId: 'locality-sangrur',
          status: 'withdrawn',
          withdrawalReason: 'Temporary notice moved counter window',
          updatedByEmail: 'babbushergill73@gmail.com',
        },
      },
      { excludeWithdrawn: true }
    );

    const sangrurPrint = resolvedForPrint.find((l) => l.id === 'locality-sangrur');
    const sunamPrint = resolvedForPrint.find((l) => l.id === 'locality-sunam');
    assert.ok(sangrurPrint && sunamPrint);
    assert.equal(
      sangrurPrint.facts.some((f) => f.factId === targetFactId),
      false,
      'Withdrawn fact must be excluded from new printouts'
    );
    assert.equal(
      sangrurPrint.facts.length,
      sangrur.facts.length - 1,
      'All other Sangrur facts must remain active'
    );
    assert.equal(
      sunamPrint.facts.length,
      sunam.facts.length,
      'Sunam locality must remain completely unaffected'
    );
  });

  it('T06-04: registers all 10 drafting template families, catches placeholders/missing annexures/stale numbering/broken cross-refs, deduplicates operationId, and flags stale expectedVersion', () => {
    assert.equal(DRAFTING_TEMPLATE_FAMILIES.length, 10);
    const familyKeys = DRAFTING_TEMPLATE_FAMILIES.map((f) => f.familyKey);
    for (const expected of [
      'applications',
      'exemption',
      'bonds',
      'sureties',
      'superdari',
      'inspection-copies',
      'witnesses',
      'compounding',
      'submissions',
      'appeals',
    ]) {
      assert.ok(familyKeys.includes(expected as never), `Missing template family: ${expected}`);
    }

    const template = DRAFTING_TEMPLATE_FAMILIES[0];
    const issues = validateDraftSubmission({
      template,
      fields: {
        courtHeading: '',
        applicantName: '[FILL APPLICANT NAME]',
        statuteProvision: 'Sec. 480 BNSS, 2023',
        reliefPrayer: 'Grant regular bail',
      },
      bodyText: 'Relying on Annexure A, Annexure Z, and Annexure P-3.',
      attachedIds: [],
    });

    const codes = new Set(issues.map((i) => i.code));
    assert.ok(codes.has('MISSING_REQUIRED_FIELD'));
    assert.ok(codes.has('UNFILLED_PLACEHOLDER'));
    assert.ok(codes.has('MISSING_ANNEXURE'));
    assert.ok(codes.has('STALE_ANNEXURE_NUMBERING'));
    assert.ok(codes.has('BROKEN_CROSS_REFERENCE'));

    // Document index regenerates from selected attachments
    const docIdx = buildDocumentIndex(template, [SYNTHETIC_ATTACHMENTS[0].id], 'Body', 2);
    assert.equal(docIdx.length, 2);
    assert.equal(docIdx[1].annexureCode, 'Annexure A');

    // Idempotent duplicate operationId + optimistic concurrency version guard
    const b0 = createInitialBranchState('branch-idemp', 'Idempotency');
    const op1 = applyBranchOperation(b0, {
      operationId: 'same-op-id',
      expectedVersion: 1,
      type: 'save-draft',
      payload: { bodyText: 'Updated draft text' },
    });
    assert.equal(op1.ok, true);
    if (!op1.ok) return;
    assert.equal(op1.state.branchVersion, 2);

    const dup = applyBranchOperation(op1.state, {
      operationId: 'same-op-id',
      expectedVersion: 1,
      type: 'save-draft',
      payload: { bodyText: 'Updated draft text' },
    });
    assert.equal(dup.ok, true);
    if (!dup.ok) return;
    assert.equal(dup.deduplicated, true);
    assert.equal(dup.state.branchVersion, 2);

    const stale = applyBranchOperation(op1.state, {
      operationId: 'different-op-id',
      expectedVersion: 1,
      type: 'save-draft',
      payload: { bodyText: 'Stale tab overwrite attempt' },
    });
    assert.equal(stale.ok, false);
    if (stale.ok) return;
    assert.equal(stale.conflict, true);
    assert.equal(stale.serverVersion, 2);
  });

  it('T06-05: rejects real client file uploads (P06.13), keeps courtroom answer keys off client payloads, and enforces strict learner/admin Firestore rules', () => {
    const uploadCheck = rejectRealFileUpload('client-fir-scan.pdf');
    assert.equal(uploadCheck.allowed, false);
    assert.equal(uploadCheck.code, 'REAL_CLIENT_UPLOADS_PROHIBITED');

    // Public courtroom event list must NEVER leak private answer keys or unreleased notes
    const publicEvents = listPublicCourtroomEvents();
    assert.equal(publicEvents.length, 8);
    const serializedPublic = JSON.stringify(publicEvents);
    assert.equal(serializedPublic.includes('primaryAcceptedChoiceIds'), false);
    assert.equal(serializedPublic.includes('reviewedAlternativeChoiceIds'), false);
    assert.equal(serializedPublic.includes('unreleasedBranchNote'), false);

    // Server evaluation response must NEVER leak private answer keys
    const evalRes = evaluateCourtroomSubmission({
      eventId: publicEvents[0].eventId,
      scenarioRevision: publicEvents[0].scenarioRevision,
      rubricRevision: publicEvents[0].rubricRevision,
      choiceId: publicEvents[0].choices[0].choiceId,
    });
    const serializedEval = JSON.stringify(evalRes);
    assert.equal(serializedEval.includes('primaryAcceptedChoiceIds'), false);
    assert.equal(serializedEval.includes('unreleasedBranchNote'), false);

    // Firestore rules enforce strict owner-only practiceAttempts and admin-only localityFacts writes
    const rulesText = fs.readFileSync(path.join(process.cwd(), 'firestore.rules'), 'utf8');
    assert.ok(rulesText.includes('match /practiceAttempts/{attemptId}'));
    assert.ok(rulesText.includes('isValidPracticeAttempt(incoming(), userId, attemptId)'));
    assert.ok(rulesText.includes('match /localityFacts/{factId}'));
    assert.ok(rulesText.includes('isValidLocalityFact(incoming(), factId)'));
    assert.ok(rulesText.includes("'localityFact'"));
    assert.ok(rulesText.includes("'withdraw'"));
  });

  it('T06-06: separates the 3 CCTV proof questions, covers all 3 law comparison workbenches (distinguishing no-equivalent vs unmapped), and runs independent 3-axis transitional analysis', () => {
    const cctv = EVIDENCE_WORKBENCH_FIXTURES.find((e) => e.id === 'ev-cctv-syn-01');
    assert.ok(cctv && cctv.electronicDetails);
    const qs = cctv.electronicDetails.threeSeparateQuestions;
    assert.ok(qs.sourceOfRecordingQuestion.includes('Source'));
    assert.ok(qs.whatImageShowsQuestion.includes('Image'));
    assert.ok(qs.whoCanBeIdentifiedQuestion.includes('Identified'));

    const workbenches = new Set(LAW_COMPARISON_ENTRIES.map((e) => e.workbench));
    assert.deepEqual([...workbenches].sort(), ['crpc-bnss', 'iea-bsa', 'ipc-bns']);

    const rels = new Set(LAW_COMPARISON_ENTRIES.map((e) => e.relationshipType));
    assert.ok(rels.has('no-equivalent'));
    assert.ok(rels.has('unmapped'));
    assert.ok(rels.has('split'));
    assert.ok(rels.has('combined'));
    assert.ok(rels.has('added'));
    assert.ok(rels.has('repealed'));

    // Mixed scenario: pre-cutoff conduct (determined IPC), post-cutoff appeal (indeterminate Procedure), pre-cutoff saved evidence (determined IEA)
    const mixed = analyzeTransitionalApplicability({
      allegedConductDate: '2024-05-15',
      commencementOrFirDate: '2024-06-10',
      pendingBeforeCutoff: 'yes',
      proceduralStage: 'post-cutoff-appeal-revision',
      evidenceEventDate: '2024-08-20',
    });
    assert.equal(mixed.substantive.status, 'determined-educational-guidance');
    assert.equal(mixed.procedural.status, 'indeterminate');
    assert.equal(mixed.procedural.applicableRegimeLabel, INDETERMINATE_REVIEW_MESSAGE);
    assert.ok(mixed.procedural.missingInputs.length >= 1);
    assert.equal(mixed.evidence.status, 'determined-educational-guidance');

    // Missing dates scenario returns Indeterminate + missing inputs on each affected axis
    const missing = analyzeTransitionalApplicability({
      allegedConductDate: '',
      commencementOrFirDate: '',
      pendingBeforeCutoff: 'unknown',
      proceduralStage: 'unknown',
      evidenceEventDate: '',
    });
    assert.equal(missing.substantive.applicableRegimeLabel, INDETERMINATE_REVIEW_MESSAGE);
    assert.equal(missing.procedural.applicableRegimeLabel, INDETERMINATE_REVIEW_MESSAGE);
    assert.equal(missing.evidence.applicableRegimeLabel, INDETERMINATE_REVIEW_MESSAGE);
  });

  it('T06-07: registers all 18 special-statute subjects (Prison Law & Temporary Release separate), tracks 10 independent review fields each, and invalidates approvals when source changes', () => {
    assert.equal(SPECIAL_STATUTE_WORKSPACES.length, 18);
    const slugs = SPECIAL_STATUTE_WORKSPACES.map((s) => s.slug);
    assert.ok(slugs.includes('prison-law'), 'Prison Law must be a separate subject');
    assert.ok(slugs.includes('temporary-release'), 'Temporary Release must be a separate subject');

    const expectedFields: SpecialStatuteReviewFieldKey[] = [
      'formalTitle',
      'ingredients',
      'forum',
      'procedure',
      'bail',
      'evidence',
      'authorities',
      'exceptions',
      'territorialReach',
      'transitions',
    ];

    for (const ws of SPECIAL_STATUTE_WORKSPACES) {
      for (const field of expectedFields) {
        assert.ok(ws.reviewTasks[field], `Missing review task ${field} on ${ws.slug}`);
        assert.equal(ws.reviewTasks[field].assignmentStatus, 'unassigned-not-contacted');
      }
      // Verified formalTitle NEVER auto-approves bail, forum, procedure, or evidence
      assert.equal(ws.reviewTasks.formalTitle.status, 'fixture-verified');
      assert.equal(ws.reviewTasks.bail.status, 'pending-legal-review');
      assert.equal(ws.reviewTasks.forum.status, 'pending-legal-review');
      assert.equal(ws.reviewTasks.evidence.status, 'pending-legal-review');
    }

    // Source revision bump invalidates previously verified approvals
    const ndps = SPECIAL_STATUTE_WORKSPACES[0];
    const invalidated = invalidateSubjectApprovalsOnSourceChange(ndps, 'src-ndps-2026.12-amended');
    assert.equal(invalidated.linkedSourceRevision, 'src-ndps-2026.12-amended');
    assert.equal(invalidated.reviewTasks.formalTitle.status, 'invalidated-source-changed');
    assert.equal(invalidated.reviewTasks.bail.status, 'pending-legal-review');
  });
});
