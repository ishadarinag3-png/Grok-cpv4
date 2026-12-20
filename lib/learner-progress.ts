export interface AssessmentQuestionRef {
  id: string;
  correctIndex: number;
}

export interface AssessmentEvaluation {
  answeredCount: number;
  total: number;
  allAnswered: boolean;
  score: number;
  passingScore: number;
  passed: boolean;
  completed: boolean;
}

export interface CanonicalCourseLike {
  lessons: ReadonlyArray<{ id: string }>;
}

export interface LessonProgressEntryLike {
  completed?: boolean;
}

export interface CanonicalProgressSummary {
  totalLessons: number;
  completedLessons: number;
  remainingLessons: number;
  progressPct: number;
  status: 'active' | 'pending';
  retiredCompletedIds: string[];
}

/**
 * Evaluates a chamber self-assessment submission independently of completion.
 * Blank or incomplete submissions never pass; scoring 0 on a non-empty quiz
 * records the attempt without marking the lesson completed.
 */
export function evaluateLessonAssessment(
  mcqs: ReadonlyArray<AssessmentQuestionRef>,
  answers: Readonly<Record<string, number | undefined>>
): AssessmentEvaluation {
  const total = mcqs.length;
  if (total === 0) {
    return {
      answeredCount: 0,
      total: 0,
      allAnswered: false,
      score: 0,
      passingScore: 1,
      passed: false,
      completed: false,
    };
  }

  let answeredCount = 0;
  let score = 0;
  for (const q of mcqs) {
    const picked = answers[q.id];
    if (typeof picked === 'number') {
      answeredCount += 1;
      if (picked === q.correctIndex) {
        score += 1;
      }
    }
  }

  const allAnswered = answeredCount === total;
  const passingScore = Math.max(1, Math.ceil(total / 2));
  const passed = allAnswered && score >= passingScore;

  return {
    answeredCount,
    total,
    allAnswered,
    score,
    passingScore,
    passed,
    completed: passed,
  };
}

/**
 * Centralises canonical learner progress across distinct eligible active lesson IDs,
 * separating retired lesson completions so active progress never exceeds 100%.
 */
export function summarizeCanonicalProgress(
  courses: ReadonlyArray<CanonicalCourseLike>,
  progressMap: Readonly<Record<string, LessonProgressEntryLike | undefined>>
): CanonicalProgressSummary {
  const eligibleIds = new Set<string>();
  for (const course of courses) {
    for (const lesson of course.lessons) {
      if (lesson.id) {
        eligibleIds.add(lesson.id);
      }
    }
  }

  const totalLessons = eligibleIds.size;
  let completedLessons = 0;
  for (const id of eligibleIds) {
    if (progressMap[id]?.completed) {
      completedLessons += 1;
    }
  }

  const retiredCompletedIds: string[] = [];
  for (const [id, entry] of Object.entries(progressMap)) {
    if (entry?.completed && !eligibleIds.has(id)) {
      retiredCompletedIds.push(id);
    }
  }
  retiredCompletedIds.sort();

  const remainingLessons = Math.max(0, totalLessons - completedLessons);
  const progressPct =
    totalLessons > 0
      ? Math.min(100, Math.max(0, Math.round((completedLessons / totalLessons) * 100)))
      : 0;

  return {
    totalLessons,
    completedLessons,
    remainingLessons,
    progressPct,
    status: totalLessons > 0 ? 'active' : 'pending',
    retiredCompletedIds,
  };
}
