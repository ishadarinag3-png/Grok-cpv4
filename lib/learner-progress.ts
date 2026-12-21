export const CURRENT_ASSESSMENT_VERSION = 1;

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

export interface LessonProgressRecord {
  completed: boolean;
  /** Mirrors bestScore for backward compatibility with existing UI and Firestore rules. */
  mcqScore: number;
  mcqTotal: number;
  courseSlug: string;
  bestScore: number;
  latestScore: number;
  totalAttempts: number;
  firstCompletedAt: string | null;
  latestAttemptAt: string | null;
  assessmentVersion: number;
}

export interface AssessmentAttemptInput {
  courseSlug: string;
  passed: boolean;
  score: number;
  total: number;
  attemptedAt?: string;
  assessmentVersion?: number;
  explicitReset?: boolean;
}

export interface CanonicalProgressSummary {
  totalLessons: number;
  completedLessons: number;
  remainingLessons: number;
  progressPct: number;
  status: 'active' | 'pending';
  retiredCompletedIds: string[];
}

function clampInt(value: unknown, min: number, max: number): number {
  const n = typeof value === 'number' ? value : Number(value);
  if (!Number.isFinite(n)) return min;
  return Math.max(min, Math.min(max, Math.round(n)));
}

function parseIsoOrNull(value: unknown): string | null {
  if (typeof value !== 'string' || !value.trim()) return null;
  const ts = Date.parse(value);
  return Number.isNaN(ts) ? null : new Date(ts).toISOString();
}

function pickEarliestIso(a: string | null, b: string | null): string | null {
  if (!a) return b;
  if (!b) return a;
  return Date.parse(a) <= Date.parse(b) ? a : b;
}

function pickLatestIso(a: string | null, b: string | null): string | null {
  if (!a) return b;
  if (!b) return a;
  return Date.parse(a) >= Date.parse(b) ? a : b;
}

/**
 * Normalises legacy or rich lesson progress records from localStorage or Firestore.
 * Backward compatible with older records containing only { completed, mcqScore, mcqTotal, courseSlug }.
 */
export function normalizeLessonProgressRecord(
  raw: unknown,
  fallbackCourseSlug = ''
): LessonProgressRecord | null {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return null;
  }

  const entry = raw as Record<string, unknown>;
  const mcqTotal = clampInt(entry.mcqTotal ?? 0, 0, 100);
  const rawMcqScore = clampInt(entry.mcqScore ?? 0, 0, mcqTotal);
  const rawBestScore =
    entry.bestScore !== undefined ? clampInt(entry.bestScore, 0, mcqTotal) : rawMcqScore;
  const bestScore = Math.max(rawMcqScore, rawBestScore);
  const latestScore =
    entry.latestScore !== undefined ? clampInt(entry.latestScore, 0, mcqTotal) : rawMcqScore;
  const completed = Boolean(entry.completed);
  const totalAttempts =
    entry.totalAttempts !== undefined
      ? clampInt(entry.totalAttempts, 0, 10000)
      : mcqTotal > 0 || completed || bestScore > 0
        ? 1
        : 0;
  const assessmentVersion =
    entry.assessmentVersion !== undefined
      ? clampInt(entry.assessmentVersion, 1, 1000)
      : CURRENT_ASSESSMENT_VERSION;

  const firstCompletedAt = parseIsoOrNull(entry.firstCompletedAt);
  const latestAttemptAt = parseIsoOrNull(entry.latestAttemptAt);
  const courseSlug =
    typeof entry.courseSlug === 'string' && entry.courseSlug.trim()
      ? entry.courseSlug.slice(0, 120)
      : fallbackCourseSlug.slice(0, 120);

  return {
    completed,
    mcqScore: bestScore,
    mcqTotal,
    courseSlug,
    bestScore,
    latestScore,
    totalAttempts,
    firstCompletedAt,
    latestAttemptAt,
    assessmentVersion,
  };
}

/**
 * Merges a new assessment attempt into any existing lesson progress record:
 * - Completed lessons retain completion on failed practice retakes unless explicitly reset
 *   or superseded by a newer assessmentVersion.
 * - bestScore never regresses on lower retakes; latestScore tracks the newest attempt.
 * - firstCompletedAt is preserved once earned; repeated identical submissions do not
 *   create duplicate completion timestamps.
 */
export function mergeLessonAssessmentAttempt(
  previous: LessonProgressRecord | undefined,
  attempt: AssessmentAttemptInput
): LessonProgressRecord {
  const nowIso = parseIsoOrNull(attempt.attemptedAt) ?? new Date().toISOString();
  const attemptVersion = clampInt(
    attempt.assessmentVersion ?? CURRENT_ASSESSMENT_VERSION,
    1,
    1000
  );
  const total = clampInt(attempt.total, 0, 100);
  const score = clampInt(attempt.score, 0, total);
  const courseSlug = (attempt.courseSlug || previous?.courseSlug || '').slice(0, 120);

  const shouldReset =
    Boolean(attempt.explicitReset) ||
    (previous !== undefined && attemptVersion > previous.assessmentVersion);

  if (!previous || shouldReset) {
    const completed = Boolean(attempt.passed);
    return {
      completed,
      mcqScore: score,
      mcqTotal: total,
      courseSlug,
      bestScore: score,
      latestScore: score,
      totalAttempts: 1,
      firstCompletedAt: completed ? nowIso : null,
      latestAttemptAt: nowIso,
      assessmentVersion: attemptVersion,
    };
  }

  // Guard against older out-of-order retry overwriting a newer assessmentVersion
  if (attemptVersion < previous.assessmentVersion) {
    return previous;
  }

  // Idempotent guard against duplicate rapid submission with identical timestamp & score
  if (
    previous.latestAttemptAt === nowIso &&
    previous.latestScore === score &&
    previous.mcqTotal >= total
  ) {
    return previous;
  }

  const prevBest = Math.max(previous.bestScore, previous.mcqScore);
  const mergedTotal = Math.max(previous.mcqTotal, total);
  const bestScore = Math.min(mergedTotal, Math.max(prevBest, score));
  const completed = Boolean(previous.completed) || Boolean(attempt.passed);
  const firstCompletedAt = previous.firstCompletedAt ?? (completed ? nowIso : null);
  const totalAttempts = Math.max(1, previous.totalAttempts || 1) + 1;

  return {
    completed,
    mcqScore: bestScore,
    mcqTotal: mergedTotal,
    courseSlug,
    bestScore,
    latestScore: score,
    totalAttempts,
    firstCompletedAt,
    latestAttemptAt: pickLatestIso(previous.latestAttemptAt, nowIso),
    assessmentVersion: previous.assessmentVersion,
  };
}

/**
 * Safely merges two progress records (e.g., guest-to-account migration, cross-device sync,
 * or retry queue replay) without losing earned completion or higher best scores.
 */
export function mergeProgressRecords(
  a: LessonProgressRecord | undefined,
  b: LessonProgressRecord | undefined
): LessonProgressRecord | undefined {
  if (!a) return b;
  if (!b) return a;

  if (a.assessmentVersion > b.assessmentVersion) return a;
  if (b.assessmentVersion > a.assessmentVersion) return b;

  const mergedTotal = Math.max(a.mcqTotal, b.mcqTotal);
  const bestScore = Math.min(
    mergedTotal,
    Math.max(a.bestScore, a.mcqScore, b.bestScore, b.mcqScore)
  );
  const completed = Boolean(a.completed) || Boolean(b.completed);

  const aTs = a.latestAttemptAt ? Date.parse(a.latestAttemptAt) : -1;
  const bTs = b.latestAttemptAt ? Date.parse(b.latestAttemptAt) : -1;
  const newer = bTs > aTs ? b : a;

  return {
    completed,
    mcqScore: bestScore,
    mcqTotal: mergedTotal,
    courseSlug: newer.courseSlug || a.courseSlug || b.courseSlug,
    bestScore,
    latestScore: newer.latestScore,
    totalAttempts: Math.max(a.totalAttempts, b.totalAttempts),
    firstCompletedAt: completed
      ? pickEarliestIso(a.firstCompletedAt, b.firstCompletedAt)
      : null,
    latestAttemptAt: pickLatestIso(a.latestAttemptAt, b.latestAttemptAt),
    assessmentVersion: a.assessmentVersion,
  };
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
