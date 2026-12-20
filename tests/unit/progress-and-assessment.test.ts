import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ACADEMY_COURSES } from '../../lib/legal-data';
import {
  evaluateLessonAssessment,
  summarizeCanonicalProgress,
} from '../../lib/learner-progress';

describe('Phase 05 — Learner Assessment Gating & Canonical Progress Integrity (Repair Queue #8 & #9)', () => {
  const sampleMcqs = [
    { id: 'q1', correctIndex: 1 },
    { id: 'q2', correctIndex: 0 },
  ];

  it('rejects incomplete or blank assessment submissions and never marks them complete', () => {
    const blank = evaluateLessonAssessment(sampleMcqs, {});
    assert.equal(blank.allAnswered, false);
    assert.equal(blank.answeredCount, 0);
    assert.equal(blank.passed, false);
    assert.equal(blank.completed, false);

    const partial = evaluateLessonAssessment(sampleMcqs, { q1: 1 });
    assert.equal(partial.allAnswered, false);
    assert.equal(partial.answeredCount, 1);
    assert.equal(partial.completed, false);
  });

  it('records 0/2 incorrect submission without marking the lesson completed', () => {
    const failed = evaluateLessonAssessment(sampleMcqs, { q1: 0, q2: 2 });
    assert.equal(failed.allAnswered, true);
    assert.equal(failed.score, 0);
    assert.equal(failed.total, 2);
    assert.equal(failed.passed, false);
    assert.equal(failed.completed, false);
  });

  it('marks lesson completed on passing retake (1/2 or 2/2)', () => {
    const passingOne = evaluateLessonAssessment(sampleMcqs, { q1: 1, q2: 2 });
    assert.equal(passingOne.score, 1);
    assert.equal(passingOne.passed, true);
    assert.equal(passingOne.completed, true);

    const perfect = evaluateLessonAssessment(sampleMcqs, { q1: 1, q2: 0 });
    assert.equal(perfect.score, 2);
    assert.equal(perfect.passed, true);
    assert.equal(perfect.completed, true);
  });

  it('handles empty MCQ arrays safely without marking completed', () => {
    const empty = evaluateLessonAssessment([], {});
    assert.equal(empty.total, 0);
    assert.equal(empty.allAnswered, false);
    assert.equal(empty.completed, false);
  });

  it('excludes retired lesson IDs from active percentage while retaining retired history separately (prevents 107% bug)', () => {
    const retiredMap: Record<string, { completed: boolean }> = {};
    for (let i = 1; i <= 16; i++) {
      retiredMap[`retired-lesson-${i}`] = { completed: true };
    }
    const summary = summarizeCanonicalProgress(ACADEMY_COURSES, retiredMap);
    assert.equal(summary.totalLessons, 15);
    assert.equal(summary.completedLessons, 0);
    assert.equal(summary.remainingLessons, 15);
    assert.equal(summary.progressPct, 0);
    assert.equal(summary.status, 'active');
    assert.equal(summary.retiredCompletedIds.length, 16);
  });

  it('counts only distinct eligible active lessons and returns pending when catalogue is empty', () => {
    const firstLessonId = ACADEMY_COURSES[0].lessons[0].id;
    const mixed = summarizeCanonicalProgress(ACADEMY_COURSES, {
      [firstLessonId]: { completed: true },
      'retired-legacy-01': { completed: true },
      'incomplete-lesson': { completed: false },
    });
    assert.equal(mixed.completedLessons, 1);
    assert.equal(mixed.remainingLessons, mixed.totalLessons - 1);
    assert.equal(mixed.progressPct, Math.round((1 / mixed.totalLessons) * 100));
    assert.deepEqual(mixed.retiredCompletedIds, ['retired-legacy-01']);

    const emptyCatalogue = summarizeCanonicalProgress([], {
      [firstLessonId]: { completed: true },
    });
    assert.equal(emptyCatalogue.totalLessons, 0);
    assert.equal(emptyCatalogue.completedLessons, 0);
    assert.equal(emptyCatalogue.progressPct, 0);
    assert.equal(emptyCatalogue.status, 'pending');
    assert.deepEqual(emptyCatalogue.retiredCompletedIds, [firstLessonId]);
  });

  it('wires evaluateLessonAssessment and summarizeCanonicalProgress into UI components', () => {
    const root = process.cwd();
    const lessonSrc = readFileSync(join(root, 'components/LessonDetailClient.tsx'), 'utf8');
    const dashSrc = readFileSync(join(root, 'components/home/DashboardAndToolsSection.tsx'), 'utf8');
    const heroSrc = readFileSync(join(root, 'components/home/HeroSection.tsx'), 'utf8');
    const contSrc = readFileSync(join(root, 'components/home/ContinueLearningSection.tsx'), 'utf8');

    assert.ok(lessonSrc.includes('evaluateLessonAssessment'));
    assert.ok(!lessonSrc.includes('saveLessonProgress(lesson.id, course.slug, true, score, total)'));
    assert.ok(dashSrc.includes('summarizeCanonicalProgress'));
    assert.ok(heroSrc.includes('summarizeCanonicalProgress'));
    assert.ok(contSrc.includes('summarizeCanonicalProgress'));
  });
});
