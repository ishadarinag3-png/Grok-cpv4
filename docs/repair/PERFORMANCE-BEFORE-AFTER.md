# CLPAV4 — Performance Before-and-After Report (Repair Phase 06)

**Date:** 2026-12-21 (IST)  
**Branch:** `glow-development`  
**Build Tooling:** Next.js 15.5.29 production build (`npm run build`), TypeScript 5.9.3, ESLint 9.39.1  
**Testing Conditions:** Local production build bundle analysis (`next build` route First Load JS) and local headless Chromium (`/usr/bin/google-chrome`) against `http://127.0.0.1:3189`. These are **laboratory build/local measurements**, not real-user CrUX / field Core Web Vitals.

## Root Cause of Oversized Client Bundles
1. `lib/legal-data.ts` (1.1 MB) imported `PHASE_03_ACADEMY_COURSES` from `lib/curriculum-phase03.ts` (1.9 MB) and exported `ACADEMY_COURSES` alongside lightweight reference tables (`SAMPLE_JUDGMENTS`, `OFFICIAL_AUTHORITATIVE_SOURCES`, `STATUTE_TRANSITION_TABLE`, `PUNJAB_COURT_GLOSSARY`, `CRIMINAL_CASE_ROADMAP`, `DRAFTING_TEMPLATES`). Any client component or library importing even a 5 KB table dragged ~3.0 MB of full lesson prose into client JS.
2. `components/AcademicPhase01CompanionPanel.tsx` and `components/AcademicPhasesCompanionPanel.tsx` statically imported all 32 Neon High academic phase monographs (`lib/academic-phases/`, 9.2 MB) directly into `/courses` and `/courses/[courseSlug]/[lessonSlug]` even though every companion panel starts collapsed.
3. Heavy optional sections on `/`, `/courses`, and `/admin` (e.g., `Phase11..Phase19` panels, `EssentialLawBooksReference`, `AiChamberSection`, `EditableDiagramStudio`, `DraftingLabSection`, and admin tab panels) were statically bundled into initial route JS.

## Zero-Content-Loss Optimisations Implemented
1. **Split `lib/legal-data.ts` cleanly with 100% backward-compatible re-exports:**
   - `lib/legal-data-types.ts` (4 KB) — TypeScript types only.
   - `lib/legal-reference-data.ts` (134 KB) — non-lesson reference arrays only.
   - `lib/course-catalog.ts` (50 KB) — lightweight `ACADEMY_COURSE_CATALOG` metadata (all 11 courses, 15 lessons, titles, summaries, slugs, counts; zero prose bodies).
   - `lib/legal-data.ts` continues to re-export every original symbol so zero tests or server routes break.
2. **On-Demand Academic Phase Monographs:**
   - Created `lib/academic-phases/catalog-meta.ts` (217 KB vs 9.2 MB — 97.6% smaller) for collapsed headers, word counts, and lesson links.
   - Added `GET /api/academic-phases/[phaseId]` (`Cache-Control: public, max-age=3600, stale-while-revalidate=86400`) to serve full AC01 chapters and AC02–AC31/AC33 sections on expand.
   - Verified live in Playwright: clicking "Open AC01 Companion" fetches and renders S01–S25 cleanly with zero content loss (all 1,193,329 loaded words preserved).
3. **Scoped Server-to-Client Props & Dynamic Imports:**
   - `/courses/[courseSlug]` and `/courses/[courseSlug]/[lessonSlug]` pass lightweight `CourseCatalogEntry` metadata and only the single requested `PracticalLesson`.
   - Dynamically imported heavy optional panels on `/`, `/courses`, and `/admin` via `next/dynamic`.

## Exact Before-vs-After First Load JS Measurements

| Route | BEFORE First Load JS | AFTER First Load JS | Reduction | Target Status |
|---|---:|---:|---:|---|
| `/courses` | 4.35 MB | 413 kB | **−90.5%** | Exceeds ≥70% target |
| `/courses/[courseSlug]/[lessonSlug]` | 4.18 MB | 450 kB | **−89.2%** | Exceeds ≥70% target |
| `/` (Homepage) | 1.19 MB | 429 kB | **−64.0%** | Meets <500 kB target |
| `/admin` | 1.44 MB | 393 kB | **−72.7%** | Exceeds ≥70% target |
| `/practice-hub` | 1.23 MB | 507 kB | **−58.8%** | Major reduction |
| `/judgment-search` | 1.14 MB | 417 kB | **−63.4%** | Major reduction |
| `/notebook` | 1.12 MB | 372 kB | **−66.8%** | Major reduction |
| `/courses/[courseSlug]` | 1.10 MB | 350 kB | **−68.2%** | Major reduction |
| `/judgments` | 1.17 MB | 465 kB | **−60.3%** | Major reduction |
| `/daily-judgments` | 1.09 MB | 346 kB | **−68.3%** | Major reduction |
| `/chamber-workspace` | 1.15 MB | 427 kB | **−62.9%** | Major reduction |
| `/court-workflows` | 978 kB | 256 kB | **−73.8%** | Major reduction |
| `/practice-tutor` | 1.04 MB | 322 kB | **−69.0%** | Major reduction |
| `/advanced-practice` | 138 kB | 138 kB | 0% (already lean) | Preserved |
| Shared by all | 102 kB | 103 kB | +1 kB | Stable |

## Preservation Verification
- 0 missing lessons, 0 removed artwork (Lady Justice & animated bronze scales preserved), 0 broken routes, 0 hydration errors, 604/604 unit tests pass, 116/116 integration tests pass.
