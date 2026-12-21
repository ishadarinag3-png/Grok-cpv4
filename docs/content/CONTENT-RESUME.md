# CONTENT-RESUME.md — Resumable Content Completion Checkpoint

**Programme**: Criminal Law Practice Academy (CLPAV4) — Existing Website Content Completion Programme (Phases 01–40)  
**Checkpoint Date**: 2026-12-21  
**Branch**: `cursor/publish-clpav4-production-9cf7` (PR #1 → `glow-development`)

---

## 1. Last Completed Work in Latest Run

- **Last Completed Phase / Monograph**:
  - **Batch 1**: Core Canonical Curriculum Modules `05`–`10` (`m05-l02` through `m10-l01` — all **9 remaining Hindi Devanagari lessons** completed to full line-by-line parity with `Draft — Legal Verification Pending` banners; `15/15` core lessons now trilingual `EN` + `PA` + `HI`).
  - **Batch 2**: **Academic Companion `AC32` (CLPAV4 Phase 32)** — *NDPS Act, 1985 Deep Study Companion* (`S01`–`S25`, bilingual `EN` + script-pure Gurmukhi `PA`, registered in `lib/academic-phases/registry.ts` and `lib/academic-phases/catalog-meta.ts`, served via `/api/academic-phases/AC32`).
- **Last Modified / Created Files**:
  - `lib/curriculum-phase03.ts` (9 full Hindi lesson bodies `m05-l02`–`m10-l01`)
  - `lib/course-catalog.ts` (updated `contentHiLength` metadata for `m05-l02`–`m10-l01`)
  - `lib/academic-phases/ac32-phase32.ts` (new 25-section NDPS monograph `AC32`)
  - `lib/academic-phases/registry.ts` (registered `AC32_STUDY_PHASE` between `AC31` and `AC33`)
  - `lib/academic-phases/catalog-meta.ts` (synced `ACADEMIC_STUDY_PHASES_META` with `AC32`)
  - `components/AcademicPhasesCompanionPanel.tsx` (updated header doc comment to `AC02–AC33`)
  - `tests/unit/hindi-lesson-parity.test.ts` (regression test for 15/15 trilingual core parity)
  - `tests/unit/ac32-integration.test.ts` (regression test for `AC32` 25-section invariants)
  - `docs/content/CONTENT-AUDIT.md`, `docs/content/CONTENT-PROGRESS.md`, `docs/content/LEGAL-VERIFICATION.md`, `docs/content/CONTENT-RESUME.md`
  - `docs/repair/LANGUAGE-PARITY.md`, `docs/repair/REMAINING-WORK.md`, `docs/repair/PHASE-COMPLETION-MATRIX.md`

---

## 2. Verification & Test Status

- `npx tsc --noEmit`: **PASSED**
- `bun test tests/unit`: **PASSED** (incl. `hindi-lesson-parity.test.ts` & `ac32-integration.test.ts`)
- `npm run lint`: **PASSED**
- `npx eslint firestore.rules`: **PASSED**
- `npm run build`: **PASSED**
- `bun test tests/integration`: **PASSED**
- Browser / UI rendering check (Hindi lesson rendering + `AC32` companion visibility): **PASSED**
- Pending / Blocked external checks:
  - Physical iPhone / iOS WebKit device testing (`OPEN` — Chromium mobile viewports verified)
  - Live Firebase Google Auth owner workflows in production (`DEFERRED` per owner gate)

---

## 3. Outstanding Verification & Deferred Items

1. **Independent Legal & Locality Verification (`VERIFICATION REQUIRED`)**:
   - All core lessons (`15`), Phase 11–19 panels (`9`), Advanced Practice chapters (`110`), Academic Companions (`AC01`–`AC33`), Special Statutes (`18`), and Judgment Briefs (`16`) retain `Draft — Legal Verification Pending`.
   - Review the **8 preserved source-text proposed corrections (`LV-01`–`LV-08`)** in `docs/content/LEGAL-VERIFICATION.md` before modifying verified/existing English or Punjabi source prose.
2. **External Source Dependency (`DEFERRED`)**:
   - `AC01` (`lib/academic-phases/ac01-phase01.ts`): `7` of `10` tracker items (`AC01.C02`, `C03`, `C06`–`C10`) await export from the Owner's external 169-page master PDF.
3. **Owner-Gated Features (`DEFERRED` by Mandate)**:
   - `/daily-judgments` 6 official connectors remain `link_manual` (`allowAutomation: false`).
   - Commercial tiers remain proposed-only (`0` active payments).
   - `GEMINI_API_KEY` and `RESEARCH_TOKEN_SECRET` remain optional/unset with graceful server fallbacks (do not prompt for secrets unasked).

---

## 4. Exact Next Incomplete Topic for `"NEXT"` / `"CONTINUE"` / `"RESUME"` / `"PROCEED"`

When resumed, **do NOT repeat the full 40-phase audit**. Read this file and `docs/content/CONTENT-PROGRESS.md`, then immediately execute:

### Next Batch (Batch 3): Special Criminal Statutes Depth & Gurmukhi Parity — Group A
- **Target File(s)**: `lib/practice-lab/special-statute-lessons.ts` (and `components/SpecialStatutesClient.tsx` if adding a bilingual `EN` / `PA` toggle to `/special-statutes` lesson drawers while preserving existing `EN` rendering by default).
- **Exact First 4 Subjects to Expand**:
  1. `arms-act` — *Arms Act, 1959* (currently `542` words EN only → expand to `2,000–3,000` words EN + Gurmukhi PA covering s. 25(1B)(a) vs s. 25(1A), mandatory DM sanction under s. 39, Armourer & FSL Mohali ballistics chain, Sangrur/Sunam remand & bail, specimen discharge draft, and 10 MCQs).
  2. `sc-st-poa` — *SC/ST (Prevention of Atrocities) Act, 1989* (currently `597` words EN only → expand with s. 18/18A bail bar, Rule 7 DSP investigation, s. 15A victim notice, s. 14A(2) `CRA-S` appeal before P&H HC, Gurmukhi PA commentary, and 10 MCQs).
  3. `pocso` — *Protection of Children from Sexual Offences Act, 2012* (currently `608` words EN only → expand with Special Court Sangrur child-friendly procedure under ss. 33–37, s. 29–30 presumptions, age determination under s. 94 JJ Act, medical/DNA chain, Gurmukhi PA commentary, and 10 MCQs).
  4. `ni-act-138` — *Negotiable Instruments Act, 1881 (Section 138)* (currently `648` words EN only → expand with 30/15/30-day statutory clock, s. 223 BNSS pre-cognizance proviso interplay, s. 143A/148 interim deposit, Sunam/Sangrur JMIC digital summons & compounding practice, Gurmukhi PA commentary, and 10 MCQs).
