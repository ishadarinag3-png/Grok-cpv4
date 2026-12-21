# CLPAV4 — Baseline Audit (Repair Phase 01)

- **Date (IST):** Monday, 21 December 2026
- **Repository Root:** `/workspace/projects/CLPAV4`
- **Branch:** `glow-development` (protected branches `clpav4`, `main`, and `audit-fixes-2026-12-20` untouched)
- **Baseline HEAD Commit:** `54d1cbc1bdeb951e3634265c6e3b0a6dc6c86b9a`
- **Working Tree Before Repairs:** Clean (0 modified or untracked files)
- **Recoverable Pre-Repair Backup:** `/workspace/backups/clpav4-pre-repair-2026-12-21.tar.gz` (65 MB; excludes `node_modules` and `.next`)

## Runtime & Package Manager Inventory

| Tool / Package | Version |
|---|---|
| Package Manager (Authoritative) | Bun `1.4.4` (lockfile: `bun.lock`) |
| Node.js | `v24.24.0` |
| Next.js | `^15.4.9` |
| React | `^19.2.1` |
| Application Routes (`app/**/page.tsx`) | 36 routes |
| Core Curriculum | 11 modules, 15 core lessons, 75 core MCQs |
| Advanced Practice & Academic Phases | 32 full Neon High phases (`AC01`–`AC31`, `AC33`; 1,193,329 loaded words) + 110 advanced chapters |

## Reference Documentation Verified

- `AGENTS.md` (present at repository root)
- `docs/NEXT-SESSION.md`
- `docs/PROJECT-STATUS.md`
- `docs/REQUIREMENTS-TRACEABILITY.md`

## Baseline Verification Commands

| Command | Exit Code | Result |
|---|---|---|
| `npx tsc --noEmit` | `0` | 0 errors in `/workspace/projects/CLPAV4` (note: `workspace-reports/` is absent here but synced into mirror/ZIP exports; `tsconfig.json` did not exclude it) |
| `npm run lint` | `0` | 0 ESLint errors (`next.config.ts` had `eslint.ignoreDuringBuilds: true`) |
| `bun test tests/unit` | `0` | 584 pass, 0 fail across 85 files |

## Confirmed Baseline Defects Reproduced Before Repair

1. **P0 — Build & TypeScript Hygiene (Phase 02):** `tsconfig.json` excluded only `["node_modules"]`, leaving any synced `workspace-reports/` scripts in compilation scope; `next.config.ts` set `eslint.ignoreDuringBuilds: true`.
2. **P0 — False Progress Saving (Phase 03):** `components/AcademyProvider.tsx` ignored `SafeStorageWriteResult.persisted` from `safeSetLocalStorageItem` in `writeGuestProgressToStorage` and preference writers, unconditionally marking guest progress `status: 'saved'` even on quota/disabled storage/privacy-guard failure. `components/advanced-practice/StudyTime.tsx` ignored `res.persisted` in its 15-second timer interval.
3. **P0 — Assessment Progress Loss (Phase 04):** `AcademyProvider.tsx` overwrote `progressMap[lessonId]` directly on retake; scoring `0/5` after passing `3/5` changed `completed` from `true` to `false` and discarded the higher score.
4. **HIGH — MCQ & Quiz Engine (Phase 05):** Fixed option order produced 46/75 Option B answers (always selecting Option B passed 9/15 core lessons); no attempt-scoped shuffling, no Retake Assessment button, no stale-feedback clearing on edit, no mode separation, and no jump-to-unanswered navigation.
5. **MEDIUM — Integration Test Base URL Split (Phase 12):** 29 integration tests mixed `SMOKE_BASE_URL`, `INTEGRATION_BASE_URL`, `CLPAV4_BASE_URL`, `TEST_BASE_URL`, and hardcoded ports (`:3000`, `:3176`).
