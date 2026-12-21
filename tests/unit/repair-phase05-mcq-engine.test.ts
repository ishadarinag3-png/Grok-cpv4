import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ACADEMY_COURSES } from '../../lib/legal-data';
import {
  countUnansweredQuestions,
  evaluatePreparedMcqAttempt,
  findFirstUnansweredQuestionId,
  prepareMcqAttempt,
} from '../../lib/mcq-engine';

describe('Repair Phase 05 — MCQ Shuffling, Stable Option IDs & Quiz Engine Integrity', () => {
  const allLessons = ACADEMY_COURSES.flatMap((c) => c.lessons);

  it('preserves exact correct-answer identity after shuffling across all 75 core MCQs', () => {
    let totalQuestions = 0;
    for (const lesson of allLessons) {
      const prepared = prepareMcqAttempt(lesson.mcqs, {
        lessonId: lesson.id,
        attemptNumber: 1,
      });
      assert.equal(prepared.length, lesson.mcqs.length);

      const perfectSelection: Record<string, string> = {};
      const wrongSelection: Record<string, string> = {};

      for (let i = 0; i < prepared.length; i += 1) {
        totalQuestions += 1;
        const orig = lesson.mcqs[i];
        const pq = prepared[i];
        const correctOpt = pq.options.find((o) => o.optionId === pq.correctOptionId);
        assert.ok(correctOpt, `Missing correct option for ${lesson.id}:${orig.id}`);
        assert.equal(correctOpt.text, orig.options[orig.correctIndex]);
        assert.equal(correctOpt.originalIndex, orig.correctIndex);

        perfectSelection[pq.id] = pq.correctOptionId;
        const wrongOpt = pq.options.find((o) => o.optionId !== pq.correctOptionId);
        assert.ok(wrongOpt);
        wrongSelection[pq.id] = wrongOpt.optionId;
      }

      const perfectEval = evaluatePreparedMcqAttempt(prepared, perfectSelection);
      assert.equal(perfectEval.score, lesson.mcqs.length);
      assert.equal(perfectEval.passed, true);

      const wrongEval = evaluatePreparedMcqAttempt(prepared, wrongSelection);
      assert.equal(wrongEval.score, 0);
      assert.equal(wrongEval.passed, false);
    }

    assert.equal(totalQuestions, 75);
  });

  it('eliminates predictable Option B bias across the 15 core lessons', () => {
    const positionCounts = [0, 0, 0, 0];
    let lessonsPassedByAlwaysPickingB = 0;

    for (const lesson of allLessons) {
      const prepared = prepareMcqAttempt(lesson.mcqs, {
        lessonId: lesson.id,
        attemptNumber: 1,
      });
      const alwaysPickDisplayB: Record<string, string> = {};
      for (const q of prepared) {
        const correctDisplayIdx = q.options.findIndex((o) => o.optionId === q.correctOptionId);
        assert.ok(correctDisplayIdx >= 0 && correctDisplayIdx < 4);
        positionCounts[correctDisplayIdx] += 1;
        alwaysPickDisplayB[q.id] = q.options[1].optionId;
      }
      const evalB = evaluatePreparedMcqAttempt(prepared, alwaysPickDisplayB);
      if (evalB.passed) lessonsPassedByAlwaysPickingB += 1;
    }

    // Previously Option B was 46/75 (61%) and always-B passed 9/15 lessons.
    assert.ok(positionCounts[1] < 30, `Option B bias still too high: ${positionCounts[1]}/75`);
    assert.ok(
      positionCounts.every((c) => c >= 10),
      `Shuffled positions should be balanced across A/B/C/D: ${JSON.stringify(positionCounts)}`
    );
    assert.ok(
      lessonsPassedByAlwaysPickingB <= 4,
      `Always picking Option B should not systematically pass: ${lessonsPassedByAlwaysPickingB}/15`
    );
  });

  it('is hydration-safe within an attempt and produces a fresh shuffle on retake', () => {
    const lesson = allLessons[0];
    const ssrAttempt = prepareMcqAttempt(lesson.mcqs, { lessonId: lesson.id, attemptNumber: 1 });
    const clientAttempt = prepareMcqAttempt(lesson.mcqs, { lessonId: lesson.id, attemptNumber: 1 });
    assert.deepEqual(ssrAttempt, clientAttempt);

    const retakeAttempt = prepareMcqAttempt(lesson.mcqs, {
      lessonId: lesson.id,
      attemptNumber: 2,
      shuffleQuestions: true,
    });
    const order1 = ssrAttempt.map((q) => q.options.map((o) => o.optionId).join(',')).join('|');
    const order2 = retakeAttempt.map((q) => q.options.map((o) => o.optionId).join(',')).join('|');
    assert.notEqual(order1, order2);
  });

  it('tracks unanswered questions accurately for jump-to-unanswered navigation', () => {
    const lesson = allLessons[0];
    const prepared = prepareMcqAttempt(lesson.mcqs, { lessonId: lesson.id, attemptNumber: 1 });
    assert.equal(countUnansweredQuestions(prepared, {}), prepared.length);
    assert.equal(findFirstUnansweredQuestionId(prepared, {}), prepared[0].id);

    const partial = { [prepared[0].id]: prepared[0].options[0].optionId };
    assert.equal(countUnansweredQuestions(prepared, partial), prepared.length - 1);
    assert.equal(findFirstUnansweredQuestionId(prepared, partial), prepared[1].id);
  });

  it('wires Retake Assessment, stale-feedback clearing, duplicate-submit guard, and mode separation into LessonDetailClient', () => {
    const src = readFileSync(join(process.cwd(), 'components/LessonDetailClient.tsx'), 'utf8');
    assert.ok(src.includes('prepareMcqAttempt'));
    assert.ok(src.includes('Retake Assessment'));
    assert.ok(src.includes('isSubmittingRef'));
    assert.ok(src.includes('Jump to unanswered question'));
    assert.ok(src.includes('Assessment Mode'));
    assert.ok(src.includes('Practice Mode'));
    assert.ok(src.includes('Question-by-question review summary'));
  });
});
