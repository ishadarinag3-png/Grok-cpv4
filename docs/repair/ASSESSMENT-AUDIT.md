# CLPAV4 — Assessment Progress Integrity & MCQ Engine Audit (Repair Phases 04 & 05)

- **Priorities:** Phase 04 (P0 — Assessment Progress Loss), Phase 05 (HIGH — MCQ & Quiz Engine)
- **Date (IST):** Monday, 21 December 2026

## Phase 04 — Assessment Progress Loss Repair

### Root Cause
`AcademyProvider.tsx` replaced `progressMap[lessonId]` wholesale with each new submission, so completing a lesson (`3/5`) and retaking with `0/5` overwrote `completed` to `false` and erased the prior higher score.

### Repaired Data Model (`lib/learner-progress.ts`)
- `LessonProgressRecord` tracks:
  - `completed` (sticky once earned unless `explicitReset: true` or a higher `assessmentVersion` is introduced)
  - `bestScore` (and `mcqScore` mirroring `bestScore` for full backward compatibility with existing UI & `firestore.rules`)
  - `latestScore`, `mcqTotal`, `totalAttempts`, `firstCompletedAt`, `latestAttemptAt`, `assessmentVersion`
- `normalizeLessonProgressRecord` transparently upgrades legacy `{ completed, mcqScore, mcqTotal, courseSlug }` records.
- `mergeLessonAssessmentAttempt` enforces:
  - `Pass → Fail`: preserves `completed: true`, `bestScore`, and `firstCompletedAt`
  - `Fail → Pass`: achieves `completed: true`
  - `Pass → Higher Pass`: updates `bestScore`, preserves `firstCompletedAt`
  - `Pass → Lower Pass`: preserves `bestScore`, records `latestScore`
  - `Repeated identical submission`: idempotent, no duplicate completion record
- `mergeProgressRecords` protects guest-to-account migration, cross-device sync, and retry queue replay against out-of-order overwrites.
- Firestore writes in `AcademyProvider.tsx` remain strictly compliant with `firestore.rules` (`ownerId`, `lessonId`, `courseSlug`, `completed`, `mcqScore`, `mcqTotal`, `updatedAt`) without weakening any security rule.

## Phase 05 — MCQ & Quiz Engine Repair

### Root Cause
All 75 core MCQs rendered in static source order where Option B was correct 46/75 times (61%), allowing a learner clicking Option B on every question to pass 9 of 15 core lessons. Additionally, `LessonDetailClient.tsx` lacked an explicit Retake button, kept stale score banners visible when editing answers, had no mode separation, and lacked unanswered-question navigation.

### Repaired Engine (`lib/mcq-engine.ts` & `components/LessonDetailClient.tsx`)
- **Attempt-scoped deterministic shuffling:** `prepareMcqAttempt` uses FNV-1a + xorshift32 Fisher-Yates shuffling keyed by `(lessonId, questionId, attemptNumber)`. Attempt 1 is identical between SSR and client (zero hydration mismatch) while eliminating the fixed Option B bias across all 75 core MCQs; clicking **Retake Assessment** increments `attemptNumber` for a fresh shuffle while keeping order frozen during the active attempt.
- **Stable option IDs:** Each option carries `${questionId}::opt-${originalIndex}`, preserving exact correct-answer identity and delegating final scoring to `evaluateLessonAssessment`.
- **Mode separation & UX:** Explicit **Assessment Mode** (no answer leakage before submission) vs **Practice Mode** toggle; **Retake Assessment** button; stale feedback cleared immediately on answer edit; duplicate-submission prevention (`isSubmittingRef`); **Jump to unanswered question** button; question-by-question review summary; canonical `lesson.id` preserved across EN/PA/HI/Bilingual modes; full `<fieldset>/<legend>` keyboard and screen-reader accessibility.
- **Question-bank infrastructure:** Typed `QuestionBankCategory` (all 9 required criminal-practice categories) and `editorialStatus: 'draft_pending_verification' | 'verified'` ready for future vetted question banks.

## Automated Regression Suites

- `tests/unit/repair-phase04-assessment-progress.test.ts` (7 tests, all passing)
- `tests/unit/repair-phase05-mcq-engine.test.ts` (5 tests, all passing)
