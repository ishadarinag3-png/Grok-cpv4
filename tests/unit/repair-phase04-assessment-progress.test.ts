import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { ACADEMY_COURSES } from '../../lib/legal-data';
import {
  CURRENT_ASSESSMENT_VERSION,
  mergeLessonAssessmentAttempt,
  mergeProgressRecords,
  normalizeLessonProgressRecord,
  summarizeCanonicalProgress,
} from '../../lib/learner-progress';

describe('Repair Phase 04 — Assessment Progress Loss Prevention & Sticky Completion', () => {
  const courseSlug = ACADEMY_COURSES[0].slug;
  const lessonId = ACADEMY_COURSES[0].lessons[0].id;

  it('Scenario 1 (Pass -> Fail): preserves completed=true, bestScore, and firstCompletedAt on 0/5 retake', () => {
    const pass = mergeLessonAssessmentAttempt(undefined, {
      courseSlug,
      passed: true,
      score: 3,
      total: 5,
      attemptedAt: '2026-12-21T09:00:00.000Z',
    });
    assert.equal(pass.completed, true);
    assert.equal(pass.bestScore, 3);
    assert.equal(pass.mcqScore, 3);
    assert.equal(pass.latestScore, 3);
    assert.equal(pass.totalAttempts, 1);
    assert.equal(pass.firstCompletedAt, '2026-12-21T09:00:00.000Z');

    const failRetake = mergeLessonAssessmentAttempt(pass, {
      courseSlug,
      passed: false,
      score: 0,
      total: 5,
      attemptedAt: '2026-12-21T09:15:00.000Z',
    });
    assert.equal(failRetake.completed, true);
    assert.equal(failRetake.bestScore, 3);
    assert.equal(failRetake.mcqScore, 3);
    assert.equal(failRetake.latestScore, 0);
    assert.equal(failRetake.totalAttempts, 2);
    assert.equal(failRetake.firstCompletedAt, '2026-12-21T09:00:00.000Z');
    assert.equal(failRetake.latestAttemptAt, '2026-12-21T09:15:00.000Z');

    // Canonical course completion percentage remains intact
    const summary = summarizeCanonicalProgress(ACADEMY_COURSES, { [lessonId]: failRetake });
    assert.equal(summary.completedLessons, 1);
  });

  it('Scenario 2 (Fail -> Pass): achieves completion on subsequent passing attempt', () => {
    const fail = mergeLessonAssessmentAttempt(undefined, {
      courseSlug,
      passed: false,
      score: 1,
      total: 5,
      attemptedAt: '2026-12-21T08:00:00.000Z',
    });
    assert.equal(fail.completed, false);
    assert.equal(fail.firstCompletedAt, null);

    const pass = mergeLessonAssessmentAttempt(fail, {
      courseSlug,
      passed: true,
      score: 4,
      total: 5,
      attemptedAt: '2026-12-21T08:10:00.000Z',
    });
    assert.equal(pass.completed, true);
    assert.equal(pass.bestScore, 4);
    assert.equal(pass.latestScore, 4);
    assert.equal(pass.totalAttempts, 2);
    assert.equal(pass.firstCompletedAt, '2026-12-21T08:10:00.000Z');
  });

  it('Scenario 3 (Pass -> Higher Pass): updates bestScore while preserving firstCompletedAt', () => {
    const firstPass = mergeLessonAssessmentAttempt(undefined, {
      courseSlug,
      passed: true,
      score: 3,
      total: 5,
      attemptedAt: '2026-12-21T10:00:00.000Z',
    });
    const higherPass = mergeLessonAssessmentAttempt(firstPass, {
      courseSlug,
      passed: true,
      score: 5,
      total: 5,
      attemptedAt: '2026-12-21T10:30:00.000Z',
    });
    assert.equal(higherPass.completed, true);
    assert.equal(higherPass.bestScore, 5);
    assert.equal(higherPass.mcqScore, 5);
    assert.equal(higherPass.latestScore, 5);
    assert.equal(higherPass.totalAttempts, 2);
    assert.equal(higherPass.firstCompletedAt, '2026-12-21T10:00:00.000Z');
  });

  it('Scenario 4 (Pass -> Lower Pass): preserves bestScore while recording latestScore', () => {
    const highPass = mergeLessonAssessmentAttempt(undefined, {
      courseSlug,
      passed: true,
      score: 5,
      total: 5,
      attemptedAt: '2026-12-21T11:00:00.000Z',
    });
    const lowerPass = mergeLessonAssessmentAttempt(highPass, {
      courseSlug,
      passed: true,
      score: 3,
      total: 5,
      attemptedAt: '2026-12-21T11:15:00.000Z',
    });
    assert.equal(lowerPass.completed, true);
    assert.equal(lowerPass.bestScore, 5);
    assert.equal(lowerPass.mcqScore, 5);
    assert.equal(lowerPass.latestScore, 3);
    assert.equal(lowerPass.totalAttempts, 2);
    assert.equal(lowerPass.firstCompletedAt, '2026-12-21T11:00:00.000Z');
  });

  it('Scenario 5 (Repeated identical submission): does not create duplicate completion record', () => {
    const first = mergeLessonAssessmentAttempt(undefined, {
      courseSlug,
      passed: true,
      score: 4,
      total: 5,
      attemptedAt: '2026-12-21T12:00:00.000Z',
    });
    const duplicate = mergeLessonAssessmentAttempt(first, {
      courseSlug,
      passed: true,
      score: 4,
      total: 5,
      attemptedAt: '2026-12-21T12:00:00.000Z',
    });
    assert.equal(duplicate.totalAttempts, 1);
    assert.equal(duplicate.firstCompletedAt, '2026-12-21T12:00:00.000Z');
  });

  it('maintains backward compatibility with legacy progress records and supports explicit reset / version bump', () => {
    const legacy = normalizeLessonProgressRecord({
      completed: true,
      mcqScore: 4,
      mcqTotal: 5,
      courseSlug,
    });
    assert.ok(legacy);
    assert.equal(legacy.completed, true);
    assert.equal(legacy.bestScore, 4);
    assert.equal(legacy.assessmentVersion, CURRENT_ASSESSMENT_VERSION);

    const afterFail = mergeLessonAssessmentAttempt(legacy, {
      courseSlug,
      passed: false,
      score: 0,
      total: 5,
      attemptedAt: '2026-12-21T13:00:00.000Z',
    });
    assert.equal(afterFail.completed, true);
    assert.equal(afterFail.bestScore, 4);

    const bumped = mergeLessonAssessmentAttempt(afterFail, {
      courseSlug,
      passed: false,
      score: 1,
      total: 5,
      assessmentVersion: CURRENT_ASSESSMENT_VERSION + 1,
      attemptedAt: '2026-12-21T14:00:00.000Z',
    });
    assert.equal(bumped.completed, false);
    assert.equal(bumped.assessmentVersion, CURRENT_ASSESSMENT_VERSION + 1);
  });

  it('prevents older retry or stale remote records from overwriting newer higher progress', () => {
    const newerHigher = mergeLessonAssessmentAttempt(undefined, {
      courseSlug,
      passed: true,
      score: 5,
      total: 5,
      attemptedAt: '2026-12-21T15:00:00.000Z',
    });
    const olderLower = mergeLessonAssessmentAttempt(undefined, {
      courseSlug,
      passed: false,
      score: 1,
      total: 5,
      attemptedAt: '2026-12-21T14:00:00.000Z',
    });

    const merged = mergeProgressRecords(newerHigher, olderLower);
    assert.ok(merged);
    assert.equal(merged.completed, true);
    assert.equal(merged.bestScore, 5);
    assert.equal(merged.latestScore, 5);
  });
});
