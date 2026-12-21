import {
  evaluateLessonAssessment,
  type AssessmentEvaluation,
} from '@/lib/learner-progress';

export type McqMode = 'assessment' | 'practice';

export type QuestionBankCategory =
  | 'conceptual_knowledge'
  | 'practical_court_procedure'
  | 'scenario_based'
  | 'drafting_errors'
  | 'court_office_identification'
  | 'evidence_and_objection'
  | 'old_vs_new_law'
  | 'punjab_specific_procedure'
  | 'judgment_application';

export interface McqSourceQuestion {
  id: string;
  question: string;
  options: ReadonlyArray<string>;
  correctIndex: number;
  explanation: string;
  statuteRef: string;
  category?: QuestionBankCategory;
  editorialStatus?: 'draft_pending_verification' | 'verified';
}

export interface ShuffledMcqOption {
  /** Stable identifier bound to the canonical original option index. */
  optionId: string;
  originalIndex: number;
  text: string;
  displayLetter: string;
}

export interface PreparedMcqQuestion {
  id: string;
  question: string;
  statuteRef: string;
  explanation: string;
  options: ShuffledMcqOption[];
  correctOptionId: string;
  correctOriginalIndex: number;
  category?: QuestionBankCategory;
  editorialStatus: 'draft_pending_verification' | 'verified';
}

export interface PrepareMcqAttemptOptions {
  lessonId: string;
  attemptNumber: number;
  shuffleQuestions?: boolean;
  salt?: string;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'] as const;

export function makeStableOptionId(questionId: string, originalIndex: number): string {
  return `${questionId}::opt-${originalIndex}`;
}

/**
 * Deterministic 32-bit FNV-1a hash so SSR and initial client hydration produce
 * identical option orders while breaking fixed-position Option B bias.
 */
export function hashSeed(input: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0) || 1;
}

/**
 * Pure xorshift32 PRNG for reproducible, attempt-scoped Fisher-Yates shuffling.
 */
export function createSeededRng(seed: number): () => number {
  let state = (seed >>> 0) || 0x9e3779b9;
  return () => {
    state ^= state << 13;
    state ^= state >>> 17;
    state ^= state << 5;
    return (state >>> 0) / 0x100000000;
  };
}

function fisherYatesShuffle<T>(items: ReadonlyArray<T>, rng: () => number): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}

/**
 * Prepares an attempt-scoped list of MCQ questions with shuffled options and
 * stable option IDs that preserve exact correct-answer identity.
 * - Attempt 1 is deterministic per lessonId (hydration-safe between SSR and client).
 * - Incrementing attemptNumber on Retake produces a new option order.
 * - Order stays frozen throughout the active attempt.
 */
export function prepareMcqAttempt(
  mcqs: ReadonlyArray<McqSourceQuestion>,
  options: PrepareMcqAttemptOptions
): PreparedMcqQuestion[] {
  const attemptNum = Math.max(1, Math.round(options.attemptNumber));
  const saltPart = options.salt ? `:${options.salt}` : '';

  const prepared: PreparedMcqQuestion[] = mcqs.map((q) => {
    const baseOptions = q.options.map((text, originalIndex) => ({
      optionId: makeStableOptionId(q.id, originalIndex),
      originalIndex,
      text,
    }));

    const rng = createSeededRng(
      hashSeed(`${options.lessonId}:${q.id}:attempt-${attemptNum}${saltPart}`)
    );
    const shuffled = fisherYatesShuffle(baseOptions, rng).map((opt, displayIdx) => ({
      ...opt,
      displayLetter: OPTION_LETTERS[displayIdx] ?? String(displayIdx + 1),
    }));

    return {
      id: q.id,
      question: q.question,
      statuteRef: q.statuteRef,
      explanation: q.explanation,
      options: shuffled,
      correctOptionId: makeStableOptionId(q.id, q.correctIndex),
      correctOriginalIndex: q.correctIndex,
      category: q.category,
      editorialStatus: q.editorialStatus ?? 'draft_pending_verification',
    };
  });

  if (options.shuffleQuestions && prepared.length > 1) {
    const qRng = createSeededRng(
      hashSeed(`${options.lessonId}:questions:attempt-${attemptNum}${saltPart}`)
    );
    return fisherYatesShuffle(prepared, qRng);
  }

  return prepared;
}

/**
 * Maps stable selected optionIds back to their canonical originalIndex values
 * and evaluates via evaluateLessonAssessment to preserve canonical scoring policy.
 */
export function evaluatePreparedMcqAttempt(
  prepared: ReadonlyArray<PreparedMcqQuestion>,
  selectedOptionIds: Readonly<Record<string, string | undefined>>
): AssessmentEvaluation {
  const canonicalAnswers: Record<string, number | undefined> = {};
  const questionRefs = prepared.map((q) => {
    const pickedId = selectedOptionIds[q.id];
    const matched = pickedId ? q.options.find((o) => o.optionId === pickedId) : undefined;
    canonicalAnswers[q.id] = matched ? matched.originalIndex : undefined;
    return {
      id: q.id,
      correctIndex: q.correctOriginalIndex,
    };
  });

  return evaluateLessonAssessment(questionRefs, canonicalAnswers);
}

/**
 * Returns the first unanswered question ID in the current rendered order, or null if all answered.
 */
export function findFirstUnansweredQuestionId(
  prepared: ReadonlyArray<PreparedMcqQuestion>,
  selectedOptionIds: Readonly<Record<string, string | undefined>>
): string | null {
  for (const q of prepared) {
    if (!selectedOptionIds[q.id]) {
      return q.id;
    }
  }
  return null;
}

export function countUnansweredQuestions(
  prepared: ReadonlyArray<PreparedMcqQuestion>,
  selectedOptionIds: Readonly<Record<string, string | undefined>>
): number {
  let unanswered = 0;
  for (const q of prepared) {
    if (!selectedOptionIds[q.id]) {
      unanswered += 1;
    }
  }
  return unanswered;
}

/**
 * Maps selected stable optionIds back to canonical original option indices
 * for direct evaluation with evaluateLessonAssessment.
 */
export function mapSelectedOptionIdsToCanonicalAnswers(
  prepared: ReadonlyArray<PreparedMcqQuestion>,
  selectedOptionIds: Readonly<Record<string, string | undefined>>
): Record<string, number | undefined> {
  const canonicalAnswers: Record<string, number | undefined> = {};
  for (const q of prepared) {
    const pickedId = selectedOptionIds[q.id];
    const matched = pickedId ? q.options.find((o) => o.optionId === pickedId) : undefined;
    canonicalAnswers[q.id] = matched ? matched.originalIndex : undefined;
  }
  return canonicalAnswers;
}
