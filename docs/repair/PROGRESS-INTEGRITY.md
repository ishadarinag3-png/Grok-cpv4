# CLPAV4 — Learner Progress Integrity Audit & Repairs (Repair Phase 03)

- **Priority:** P0 — Learner Data Integrity
- **Date (IST):** Monday, 21 December 2026

## Reproduced Defect

When `localStorage` was unavailable, blocked by private browsing, threw `QuotaExceededError`, or was rejected by `lib/storage-privacy-guard.ts`:
- `AcademyProvider.tsx` called `writeGuestProgressToStorage(guest)` without inspecting `SafeStorageWriteResult.persisted`.
- `saveLessonProgress` unconditionally transitioned `progressSync.status` to `'saved'`, and `LessonDetailClient.tsx` rendered `Progress saved (3/5 — Completed)`. Reloading the page lost the progress completely.
- `AcademyProvider.tsx` preference writers (`clpa_lang`, `clpa_theme`, `clpa_reading_width`, `clpa_reading_size`, `clpa_scales_motion`, `clpa_sidebar_collapsed`, `clpa_last_visited`) also discarded `res.persisted`.
- `components/advanced-practice/StudyTime.tsx` discarded `res.persisted` inside the 15-second bucket recorder.

## Audit of All Browser Storage Writers

| File | Storage Key(s) | Status After Repair |
|---|---|---|
| `lib/progress-sync.ts` | `clpa_guest_progress_v1` | Added `persistGuestProgressMap` & `readGuestProgressMap`; always returns `SafeStorageWriteResult`, handles disabled storage, quota exceeded, privacy-guard block, and malformed JSON. |
| `components/AcademyProvider.tsx` | `clpa_guest_progress_v1`, `clpa_lang`, `clpa_theme`, `clpa_reading_width`, `clpa_reading_size`, `clpa_scales_motion`, `clpa_sidebar_collapsed`, `clpa_last_visited` | Every write inspects `res.persisted`. Failed guest or Firestore progress saves preserve temporary progress in `temporaryProgressMap`, never set `status: 'saved'`, and support retry via `retryPendingProgressWrites`. |
| `components/LessonDetailClient.tsx` | Delegates to `AcademyProvider` | Renders exact accessible learner messages (`role="status"` / `role="alert"`, `aria-live`) and working `Retry saving` button for both guest and signed-in failures. |
| `components/advanced-practice/StudyTime.tsx` | `clpa-advanced-time-enabled`, `clpa-advanced-time-buckets` | Fixed 15-second timer write to inspect `res.persisted` and display `role="alert"` on failure. |
| `components/advanced-practice/Progress.tsx` | `clpa-advanced-practice-v1` | Already checks `res.persisted` and displays `role="alert"` (`Device storage unavailable.`). |
| `components/practice-lab/usePracticeBranch.ts` | `clpa_p06_practice_branches_*` | Already runs `evaluatePracticeBranchStoragePolicy` and wraps `localStorage.setItem` in `try/catch` displaying an explicit error notice on failure. |

## Required Learner Messages Implemented

- `Saving progress…`
- `Progress saved on this device.`
- `Progress saved to your account.`
- `Progress could not be saved.`
- `Temporary progress only. Reloading may lose changes.`
- `Retry saving`

## Automated Regression Suite

- `tests/unit/repair-phase03-progress-integrity.test.ts` (8 tests, all passing): simulates successful storage + reload, `QuotaExceededError` + empty reload, disabled/null storage, privacy-guard PII rejection, malformed JSON recovery, flaky-storage retry success, mocked Firestore failure + rollback + retry flush, and UI contract/live-region verification.
