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


---

# Batch 2 Additions (Phases 06–12)

## BUG-006 — Oversized Client JS Bundles (4.35 MB /courses, 4.18 MB Lesson Reader, 1.1–1.44 MB Core Routes)
- **Bug ID:** BUG-006
- **Severity:** HIGH (Performance)
- **Affected feature:** `/courses`, `/courses/[courseSlug]/[lessonSlug]`, `/`, `/admin`, `/practice-hub`, `/judgment-search`, `/notebook`
- **Reproduction steps:** Run `npm run build` and inspect Next.js First Load JS route table.
- **Root cause:** `lib/legal-data.ts` co-located 3 MB of lesson prose with small reference tables, and `AcademicPhase01CompanionPanel` / `AcademicPhasesCompanionPanel` statically imported 9.2 MB of collapsed monographs into client bundles.
- **Files modified:** `lib/legal-data-types.ts`, `lib/legal-reference-data.ts`, `lib/course-catalog.ts`, `lib/legal-data.ts`, `lib/academic-phases/catalog-meta.ts`, `app/api/academic-phases/[phaseId]/route.ts`, `components/AcademicPhase01CompanionPanel.tsx`, `components/AcademicPhasesCompanionPanel.tsx`, `components/CoursesDirectoryClient.tsx`, `components/LessonDetailClient.tsx`, `components/CourseOverviewClient.tsx`, `components/HomeWorkbenchClient.tsx`, `app/admin/page.tsx`, `app/notebook/page.tsx`, and 19 client/lib import sites.
- **Repair description:** Separated lightweight metadata and reference arrays, added on-demand `/api/academic-phases/[phaseId]` lazy loading for collapsed monographs, scoped lesson props, and dynamically imported heavy optional panels.
- **Regression test:** Verified by all 604 unit tests (including all 32 `ac*-integration.test.ts` suites), 116 integration tests, and Playwright live AC01 expand check.
- **Verification evidence:** `/courses` 4.35 MB → 413 kB (−90.5%); lesson reader 4.18 MB → 450 kB (−89.2%); `/` 1.19 MB → 429 kB (−64.0%); `/admin` 1.44 MB → 393 kB (−72.7%).
- **Commit hash:** Batch 2 commit on `glow-development`
- **Final status:** REPAIRED & VERIFIED

## BUG-007 — Unlabelled Core Hindi Summary Stubs & Missing Language Attributes on Lesson Prose
- **Bug ID:** BUG-007
- **Severity:** MEDIUM (Multilingual Integrity & Accessibility)
- **Affected feature:** Core lessons `m05-l02` through `m10-l01` in Hindi (`hi`) mode and screen-reader pronunciation on `/courses/[courseSlug]/[lessonSlug]`
- **Reproduction steps:** Switch language to Hindi on `m05-l02`–`m10-l01`; a 208–246 character summary rendered without disclosing it was a stub, and lesson prose containers lacked `lang="pa"` / `lang="hi"` attributes.
- **Root cause:** `LessonDetailClient.tsx` rendered `lesson.contentHi` without length-parity disclosure or explicit `lang` attributes.
- **Files modified:** `components/LessonDetailClient.tsx`
- **Repair description:** Added explicit `lang` attributes and Gurmukhi/Devanagari font classes plus an honest `role="note"` Hindi Summary Stub banner with one-click buttons to switch to full English or Punjabi lessons.
- **Regression test:** Verified live in Playwright Chromium on `m05-l02` (`m05-l02 Hindi stub notice visible: true`).
- **Verification evidence:** Live Playwright check + `docs/repair/LANGUAGE-PARITY.md`.
- **Commit hash:** Batch 2 commit on `glow-development`
- **Final status:** REPAIRED & VERIFIED

## BUG-008 — WCAG 2.1 AA Violation (`scrollable-region-focusable`) on Homepage Drafting Template Preview
- **Bug ID:** BUG-008
- **Severity:** MEDIUM (Accessibility — WCAG 2.1 AA Serious)
- **Affected feature:** `components/DraftingLabSection.tsx` on `/`
- **Reproduction steps:** Run `axe-core` (`wcag2a`, `wcag2aa`) on `/`; reports 1 serious violation on the horizontally scrollable `<pre>` element.
- **Root cause:** `<pre className="... overflow-x-auto">` had no `tabIndex={0}` or `aria-label`.
- **Files modified:** `components/DraftingLabSection.tsx`
- **Repair description:** Added `tabIndex={0}` and `aria-label="Drafting template preview"`.
- **Regression test:** Re-ran `axe-core` on `/` after production rebuild.
- **Verification evidence:** `HOME_AXE_VIOLATIONS_AFTER_FIX=0` (0 violations across all 7 tested routes).
- **Commit hash:** Batch 2 commit on `glow-development`
- **Final status:** REPAIRED & VERIFIED
