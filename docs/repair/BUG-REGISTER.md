# CLPAV4 — Repair Bug Register (Batch 1: Phases 01–05 & 12)

> Note: Commit hashes are recorded immediately following the Batch 1 commit on `glow-development`.

## BUG-001 — Unexcluded Scratch Report Scripts & Disabled Build ESLint
- **Bug ID:** BUG-001
- **Severity:** P0 (Release Blocker)
- **Affected feature:** TypeScript compilation (`tsc`) & Next.js production build (`next build`)
- **Reproduction steps:** Syncing `workspace-reports/cdr-work/*.ts` into the repository caused 29 TypeScript errors from machine-specific absolute paths; `next.config.ts` also had `eslint.ignoreDuringBuilds: true`.
- **Root cause:** `tsconfig.json` only excluded `["node_modules"]`, and `next.config.ts` bypassed ESLint during builds.
- **Files modified:** `tsconfig.json`, `next.config.ts`, `.gitignore`
- **Repair description:** Added `"workspace-reports"` to `tsconfig.json` `exclude`, set `eslint.ignoreDuringBuilds: false` in `next.config.ts`, and ignored `workspace-reports/cdr-work/` in `.gitignore`.
- **Regression test:** Verified directly via `npx tsc --noEmit`, `npm run lint`, and `npm run build`.
- **Verification evidence:** All three commands exited `0` with 0 errors.
- **Commit hash:** Batch 1 commit on `glow-development` (see `git log -1`)
- **Final status:** REPAIRED & VERIFIED

## BUG-002 — False Progress Saving When Browser Storage or Firestore Fails
- **Bug ID:** BUG-002
- **Severity:** P0 (Learner Data Integrity)
- **Affected feature:** Guest & signed-in lesson progress persistence, UI preferences, and device study timer
- **Reproduction steps:** Disable `localStorage` or throw `QuotaExceededError`, submit a passing MCQ attempt; UI displayed `Progress saved (3/5 — Completed)` while reload lost all progress.
- **Root cause:** `AcademyProvider.tsx` ignored `SafeStorageWriteResult.persisted` from `safeSetLocalStorageItem` and unconditionally set `status: 'saved'`; `StudyTime.tsx` also ignored `res.persisted` in its interval callback.
- **Files modified:** `lib/progress-sync.ts`, `components/AcademyProvider.tsx`, `components/LessonDetailClient.tsx`, `components/advanced-practice/StudyTime.tsx`
- **Repair description:** Added `persistGuestProgressMap` and `readGuestProgressMap`, checked `res.persisted` on every write, preserved unsaved attempts in `temporaryProgressMap`, implemented working `Retry saving` for both guest and signed-in paths, and rendered all 6 required accessible learner messages.
- **Regression test:** `tests/unit/repair-phase03-progress-integrity.test.ts` (8 tests)
- **Verification evidence:** 8/8 passing in `bun test tests/unit`.
- **Commit hash:** Batch 1 commit on `glow-development`
- **Final status:** REPAIRED & VERIFIED

## BUG-003 — Assessment Retake Overwrites Earned Lesson Completion & Higher Score
- **Bug ID:** BUG-003
- **Severity:** P0 (Learner Data Integrity)
- **Affected feature:** Lesson self-assessment completion & score persistence
- **Reproduction steps:** Complete a lesson with `3/5` (`completed: true`), then retake and submit `0/5`; `completed` was overwritten to `false` and score became `0/5`.
- **Root cause:** `saveLessonProgress` wrote the raw latest attempt directly into `progressMap` and Firestore without merging against existing completion or best score.
- **Files modified:** `lib/learner-progress.ts`, `components/AcademyProvider.tsx`, `components/LessonDetailClient.tsx`
- **Repair description:** Introduced `LessonProgressRecord`, `normalizeLessonProgressRecord`, `mergeLessonAssessmentAttempt`, and `mergeProgressRecords` tracking `bestScore`, `latestScore`, `totalAttempts`, `firstCompletedAt`, `latestAttemptAt`, `assessmentVersion`, and sticky `completed` while keeping Firestore writes compliant with `firestore.rules`.
- **Regression test:** `tests/unit/repair-phase04-assessment-progress.test.ts` (7 tests)
- **Verification evidence:** 7/7 passing in `bun test tests/unit`.
- **Commit hash:** Batch 1 commit on `glow-development`
- **Final status:** REPAIRED & VERIFIED

## BUG-004 — Predictable Option B Bias & Incomplete Quiz Retake UX
- **Bug ID:** BUG-004
- **Severity:** HIGH
- **Affected feature:** Core 15-lesson Chamber Self-Assessment MCQ engine (75 questions)
- **Reproduction steps:** Inspecting static option indices showed Option B was correct 46/75 times; always clicking Option B passed 9/15 core lessons. Editing answers left stale score feedback visible and there was no Retake button or unanswered-question jump.
- **Root cause:** `LessonDetailClient.tsx` rendered `lesson.mcqs` in fixed array order with index-based keys and no attempt lifecycle.
- **Files modified:** `lib/mcq-engine.ts`, `components/LessonDetailClient.tsx`
- **Repair description:** Built hydration-safe attempt-scoped shuffling with stable option IDs, Assessment vs Practice modes, explicit Retake Assessment button, stale-feedback clearing on edit, duplicate-submission prevention, jump-to-unanswered navigation, and question-by-question review.
- **Regression test:** `tests/unit/repair-phase05-mcq-engine.test.ts` (5 tests)
- **Verification evidence:** 5/5 passing in `bun test tests/unit`.
- **Commit hash:** Batch 1 commit on `glow-development`
- **Final status:** REPAIRED & VERIFIED

## BUG-005 — Inconsistent Integration Test Base URL Environment Variables
- **Bug ID:** BUG-005
- **Severity:** MEDIUM
- **Affected feature:** Integration / HTTP smoke test suite (29 test files)
- **Reproduction steps:** Running `bun test tests/integration` with only `SMOKE_BASE_URL` or only `INTEGRATION_BASE_URL` caused 7 connection failures because tests read different env vars and defaulted to `:3000` or `:3176`.
- **Root cause:** Each integration test duplicated its own ad-hoc `const BASE_URL = process.env....` expression.
- **Files modified:** `tests/integration/_base-url.ts` and all 29 `tests/integration/*.test.ts` files
- **Repair description:** Created shared `resolveIntegrationBaseUrl()` supporting `INTEGRATION_BASE_URL`, `SMOKE_BASE_URL`, `CLPAV4_BASE_URL`, and `TEST_BASE_URL` with default `http://127.0.0.1:3189`, and wired all 29 integration tests to use it.
- **Regression test:** Full integration test suite (`bun test tests/integration`) run with zero env overrides against local preview on `127.0.0.1:3189`.
- **Verification evidence:** 116/116 integration tests passing across 29 files.
- **Commit hash:** Batch 1 commit on `glow-development`
- **Final status:** REPAIRED & VERIFIED
