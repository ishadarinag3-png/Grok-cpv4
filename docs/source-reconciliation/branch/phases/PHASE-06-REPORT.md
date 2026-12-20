# PHASE-06-REPORT.md — Punjab Practice Lab & Evidence Workbench

**Project**: Criminal Law Practice Academy (CLPA) · *Learn the Law. Understand the Courts. Practise Independently.* · **Developed by Shergill**  
**Phase**: Phase 06 of 20 — Build the Punjab Practice Lab and Evidence Workbench  
**Scope**: `P06.01`–`P06.17`, `A06.01`–`A06.03`, Verification Suite `T06-01`–`T06-08`  
**Isolated Firebase Project**: `intelligent-cosine-kghtt` (Firestore DB: `ai-studio-c194453a-9f2e-4abf-80c2-d86a48ee2b34`; Civil Academy completely untouched)  
**Private Preview URL**: `https://ais-dev-u3xw62zdnc2a4o2tdcf5e5-734066621115.asia-east1.run.app`  
**Repository / Checkpoint Note**: Container workspace `/app/applet` reports `fatal: not a git repository` (ephemeral sandbox filesystem without an attached off-host Git remote). Preserve work by exporting or linking an off-host private Git remote per `docs/operations/BACKUP-RESTORE.md`.

---

## 1. End-to-End Learner Journey Summary (Section 01 / `A06.01`)

From the homepage **"Where Does This File Go Next?"** launcher (`/`), a junior advocate opens `/practice-lab` and works through one shared versioned fictional matter (**`MATTER-PB-SYN-001`**, revision **`rev-2026.06.1`**):

1. **Judicial File Movement Tracker & Court-Office Simulator**: Swimlane diagram + keyboard-accessible ordered list + printable checklist showing current holder, office/register/endorsement, history, alternative referral/rejection endings, replay scrubber, and the 4 beginner questions (*Who has the file?*, *What happened/disputed/needs correction?*, *What next & source?*, *Fictional vs locally verified vs awaiting review?*).
2. **Drafting & Scrutiny Objection Lab**: Prepares a fictional regular bail application citing `Annexure A` while initially missing Synthetic Attachment A → submits `rev-1` → receives a **Scrutiny Objection** → switches language (`en`/`pa`/`hi`/`bilingual`) or reloads the page without losing `rev-1`, the objection, or progress → attaches Synthetic Attachment A → revises and resubmits `rev-2` (preserving `rev-1` defect and objection history as distinguishable records and regenerating the document index).
3. **Virtual Courtroom (Server-Evaluated)**: Submits arguments across any of the 8 courtroom events (`remand`, `appearance`, `bail`, `examination-in-chief`, `cross-examination`, `evidentiary-objections`, `arguments`, `compliance`) to `POST /api/practice/evaluate` (versioned server-side rubrics; zero answer keys or unreleased notes sent to client) → receives authorised feedback, a simulated order (`nextHearingDate: null` — never fabricated), and follow-up duties.
4. **Next-Hearing Preparation Desk & Educational Export**: Reviews latest order, confirmed/disputed issues, evidence, unresolved defects, regenerated document index, and non-auto-completed tasks, then prints/exports the educational preparation sheet.
5. **Supporting Phase 06 Workbenches**:
   - **Locality Profiles & Visit Planner** (`/practice-lab?tab=localities`) for Sangrur District Courts, Sunam Court Complex, and Punjab & Haryana High Court, with Owner single-fact withdrawal in `/admin` (`Locality Facts` tab) without disabling the rest of a locality.
   - **Criminal Evidence Workbench** (`/evidence-workbench`) for BSA 2023 & IEA 1872, preserving original labels and enforcing the 3 strictly independent CCTV proof questions (Source/Custody, What Image Shows, Who Can Be Identified).
   - **Law Comparison & 3-Axis Transitional Applicability Workbench** (`/law-comparison`) across 3 separate tables (`IPC ↔ BNS`, `CrPC ↔ BNSS`, `IEA ↔ BSA`) distinguishing `no-equivalent` from `unmapped`, plus independent Substantive/Procedural/Evidence analysis returning `"Indeterminate — Further Legal Review Required"` with missing inputs when uncertain.
   - **Special Criminal Statutes Commissioning Workspaces** (`/special-statutes`) covering all **18 distinct subjects** (tracking `#17 Prison Law` and `#18 Temporary Release` separately), 10 independent review fields each, honest `Unassigned (Not Contacted)` status, and automatic approval invalidation on source revision change.

---

## 2. Phase 06 Requirement Status Register (Using Exact 6 Master-Plan Statuses)

> Status separation discipline (`A06.03`): Software mechanics verification is reported separately from substantive legal review, regional-language editorial review, local physical counter verification, and Owner acceptance. All fictional practice scenarios and templates are visibly labelled **`Private mechanics test · Awaiting legal review`**.

| ID | Requirement | Master-Plan Status | Software / Legal / Verification Separation & Evidence |
|---|---|---|---|
| `P06.01` | Judicial File Movement Tracker, court-office simulator, drafting lab, virtual courtroom & Next-Hearing Preparation Desk around one versioned fictional matter | **Working and verified** *(Software mechanics)* · **Awaiting legal review** *(Fixtures)* | `/practice-lab`, `lib/practice-lab/matter-workflow.ts` (`MATTER-PB-SYN-001` / `rev-2026.06.1`), `T06-01`, HTTP 200 smoke |
| `P06.02` | One canonical reviewed workflow across tracker, lesson, exercise & printable checklist | **Working and verified** *(Canonical model)* · **Awaiting legal review** *(Workflow sign-off)* | `CANONICAL_WORKFLOW_STEPS` drives Swimlanes, Ordered List, Printable Checklist & cross-links to Modules 00–10 |
| `P06.03` | Model preparer, submitter, receiving office/official, register, scrutiny, endorsement, acceptance/rejection/referral, objection, correction, resubmission, courtroom movement, outcome, custody & next step | **Working and verified** | All fields modeled per step + alternative endings (`wf-alt-referral`, `wf-alt-rejection`); `T06-01`, `T06-02` |
| `P06.04` | Swimlanes, keyboard-accessible text alternative, source & review state per step | **Working and verified** | Swimlane board + ordered list toggle + printable checklist + 4 beginner questions + official source links |
| `P06.05` | Separate locality profiles & visit planner for Sangrur, Sunam & P&H High Court with Owner single-fact withdrawal | **Partially implemented** *(Software mechanics & official links verified; local counter details awaiting on-site verification)* | `lib/practice-lab/localities.ts`, `/practice-lab?tab=localities`, `/admin` `Locality Facts` tab + `/localityFacts` Firestore rules (`DeployRules`), `T06-03` |
| `P06.06` | Keep unverifiable counters pending (`Pending local verification`); never infer Sunam from Sangrur | **Working and verified** | Unverified counters carry `status: 'pending-local-verification'`; Sunam isolated from Sangrur (`T06-03`) |
| `P06.07` | Register all 10 template families (applications, exemption, bonds, sureties, superdari, inspection/copies, witnesses, compounding, submissions, appeals) | **Awaiting legal review** *(Mechanics & registry working; unreviewed families show "Educational content pending")* | `DRAFTING_TEMPLATE_FAMILIES` (all 10 families registered; learner-copy edits only; `T06-04`) |
| `P06.08` | Validate placeholders, annexures, cross-references & regenerate document index; preserve submitted/objection/corrected revisions | **Working and verified** | `validateDraftSubmission`, `buildDocumentIndex`, first-field focus, `rev-1`/`rev-2` history (`T06-01`, `T06-04`) |
| `P06.09` | Simulate remand, appearance, bail, examination-in-chief, cross, evidentiary objections, arguments & compliance | **Working and verified** *(Mechanics)* · **Awaiting legal review** *(Scenario legal review)* | All 8 events in `lib/practice-lab/courtroom-rubrics.server.ts`, `/api/practice/evaluate` (`T06-01`, `T06-05`) |
| `P06.10` | Synthetic files, learner-scoped persistent branches, versioned server-side rubrics/keys, replay & scoped reset | **Working and verified** | `usePracticeBranch.ts`, `/users/{uid}/practiceAttempts/{attemptId}` (isolated from `/progress`), server-only rubrics, replay scrubber, single-branch reset (`T06-02`, `T06-04`, `T06-05`) |
| `P06.11` | Next-Hearing Preparation Desk (latest order, next event, confirmed/disputed issues, evidence, unresolved defects, index & tasks) | **Working and verified** | Hearing Desk tab in `PunjabPracticeLabClient.tsx`; never fabricates dates (`nextHearingDate: null`) or auto-completes tasks (`T06-01`) |
| `P06.12` | Export an educational preparation sheet | **Working and verified** | Printable/exportable educational Next-Hearing Preparation Sheet with explicit fictional & non-advice notice |
| `P06.13` | Exclude real client uploads | **Working and verified** | `rejectRealFileUpload` in UI + `POST /api/practice/upload` & multipart check in `/api/practice/evaluate` returning HTTP `403 REAL_CLIENT_UPLOADS_PROHIBITED` (`T06-05`) |
| `P06.14` | Dedicated Evidence Workbench (BSA 2023 & IEA 1872, witness examination, exhibits, objections, electronic evidence) | **Working and verified** *(Mechanics)* · **Awaiting legal review** *(Fixtures)* | `/evidence-workbench`, `EvidenceWorkbenchClient.tsx`, original labels preserved, Phase 14-ready fields, 3-independent-question CCTV workbench (`T06-06`) |
| `P06.15` | IPC/BNS, CrPC/BNSS & IEA/BSA comparison with versioned sources, one-to-many & no-equivalent vs unmapped, relevant dates, distinct 3-axis analysis & `"Indeterminate — Further Legal Review Required"` | **Working and verified** *(Engine & UI)* · **Awaiting legal review** *(Comprehensive statutory audit)* | `/law-comparison`, `LawComparisonClient.tsx`, `analyzeTransitionalApplicability` (`T06-06`) |
| `P06.16` | Special-statute workspaces for all 18 subjects (NDPS, corruption, POCSO, SC/ST, Arms, NI, IT, juvenile justice, domestic violence, motor vehicles, PMLA, UAPA, Electricity, Essential Commodities, Drugs & Cosmetics, Punjab excise, Prison Law & Temporary Release separately) | **Working and verified** *(18 workspaces registered)* · **Awaiting legal review** *(Substantive commissioning)* | `/special-statutes`, `SpecialStatutesClient.tsx`, `SPECIAL_STATUTE_WORKSPACES` (`T06-07`) |
| `P06.17` | Commission verification of formal titles, ingredients, forum, procedure, bail, evidence, authorities, exceptions, territorial reach & transitions separately + source-change invalidation | **Working and verified** *(Commissioning controls)* · **Awaiting legal review** *(Specialist assignment)* | 10 independent review fields per subject, `unassigned-not-contacted`, `invalidateSubjectApprovalsOnSourceChange` (`T06-07`) |
| `A06.01` | With approved inputs, demonstrate application → scrutiny objection → correction → resubmission → order → next-hearing preparation | **Awaiting legal review** *(Private mechanics tests reported; approved-input acceptance pending)* | `T06-01`, `usePracticeBranch.ts`, `PracticalQuestionLauncher.tsx`; legal inputs and owner acceptance outstanding |
| `A06.02` | Refresh and switch language mid-journey without losing objection, correction or order | **Partially implemented** *(Persistence mechanics reported verified; interactive browser/device acceptance outstanding)* | `T06-01`, `T06-02`, `usePracticeBranch.ts`; physical reload and language-switch check remains pending. Security and isolation evidence remains under `P06.10`, `P06.13`, `T06-05`. |
| `A06.03` | Honest status separation (`Private mechanics test` / `Awaiting legal review`), zero fabricated citations/dates, paid tiers non-active | **Working and verified** | Banners across all Phase 06 UIs, `COMMERCIAL_TIERS_PROPOSED` paid tiers remain `proposed`, Phase 01–05 regression green |

---

## 3. Verification Cases (`T06-01`–`T06-08`) & Sandbox Disclosures

- **`T06-01` (End-to-End Application → Objection → Cure → Order → Hearing Sheet)**: Verified via `tests/unit/phase06-practice-lab.test.ts` and live SSR/API smoke tests (`tests/integration/http-smoke.test.ts`).
- **`T06-02` (Alternative Referral/Rejection Endings, Replay & Scoped Reset)**: Verified via unit tests proving referrals preserve destination, rejections halt without creating an order, and reset affects only the active branch.
- **`T06-03` (Locality Separation, Pending Counters & Single-Fact Owner Withdrawal)**: Verified via unit tests + deployed `/localityFacts` Firestore rules (`isAdmin()` write only, public read) + `/admin` Locality Facts panel.
- **`T06-04` (10 Template Families, Validation, Document Index, Idempotency & Two-Tab Version Conflict)**: Verified via unit tests (`MISSING_REQUIRED_FIELD`, `UNFILLED_PLACEHOLDER`, `MISSING_ANNEXURE`, `STALE_ANNEXURE_NUMBERING`, `BROKEN_CROSS_REFERENCE`, duplicate `operationId` deduplication, stale `expectedVersion` conflict).
- **`T06-05` (Upload Blocking, Server-Only Rubrics, Zero Key Leak & Firestore Rules)**: Verified via unit tests + live HTTP `GET/POST /api/practice/evaluate` (asserting absence of `primaryAcceptedChoiceIds` and `unreleasedBranchNote`) + live HTTP `POST /api/practice/upload` returning `403 REAL_CLIENT_UPLOADS_PROHIBITED` + `npx eslint firestore.rules` (0 errors) + `DeployRules`.
- **`T06-06` (Evidence 3-Question CCTV Separation & 3-Axis Law Comparison)**: Verified via unit tests + live SSR checks on `/evidence-workbench` and `/law-comparison`.
- **`T06-07` (18 Special Statutes, 10 Independent Review Tasks & Source-Change Invalidation)**: Verified via unit tests + live SSR check on `/special-statutes`.
- **`T06-08` (Regression, Typecheck, Lint & Live HTTP Smoke)**: Verified via `npx next typegen && npm run typecheck`, `npm run lint`, `npx eslint firestore.rules`, `npm run test`, and `npm run test:smoke`.

### Branch CI checkpoint — 16 December 2026 IST

GitHub Actions `clpav4 quality gates` run [#49616073877](https://github.com/ishadarinag3-png/Crimimal-law-version-4-consolidateion-to-phases/actions/runs/49616073877) completed successfully for commit `f0a7ad4c774ae4f30b982157850dba317bd13046`: frozen dependency installation, Next.js type generation, TypeScript checking, lint, Firestore rules lint, unit tests and production compilation (no deployment) all reported success. This is fresh branch-level CI evidence; exact unit-test counts were not inspected. No independent browser/device, emulator authorization, runtime HTTP smoke, legal, locality or owner-acceptance result is established by this run. Earlier runtime results remain historical. Phase 06 acceptance remains incomplete and Phase 07 implementation is not advanced by this documentation correction.

### Honest Sandbox Constraints Disclosed
1. **No Headless Browser / Physical Device QA**: Chromium/Playwright is not installed in this container. Interactive multi-tab `localStorage` persistence across browser reload, print preview CSS, and mobile touch layout at 320px–1440px should be spot-checked by the Owner directly on the private preview URL.
2. **Sequential Multi-Role Review**: Legal, security, accessibility, and engineering checks were performed sequentially by the implementation agent rather than by independent human legal specialists; all legal fixtures therefore remain explicitly marked **`Awaiting legal review`**.
3. **Standalone `next build` Memory Guard**: In the 4 GiB / 0 Swap sandbox, running standalone `next build` concurrently with the managed `next dev` server risks OOM container recycle; compilation and type integrity are verified via `npx next typegen && npm run typecheck`, `npm run lint`, unit tests, and live SSR smoke tests.

---

## 4. Rollback & Recovery Notes
- All Phase 06 logic lives cleanly inside `/lib/practice-lab/*`, `/components/practice-lab/*`, `/components/admin/LocalityGovernancePanel.tsx`, `/app/practice-lab`, `/app/evidence-workbench`, `/app/law-comparison`, `/app/special-statutes`, `/app/api/practice/*`, and additive Firestore rules (`/users/{uid}/practiceAttempts/{attemptId}` and `/localityFacts/{factId}`).
- Zero Phase 01–05 routes, canonical course IDs (`course-m00`..`course-m10`), roadmap stages (`00`–`17`), or `/users/{uid}/progress` records were modified or overwritten.

## 5. Quick Owner Walkthrough on Private Preview
1. Open `/` → click **"Open Judicial File Movement Tracker"** inside **"Where Does This File Go Next?"**.
2. In **Drafting & Scrutiny Lab**, click **Submit Application** without attaching Annexure A → confirm Scrutiny Objection appears on `rev-1`.
3. Switch language (e.g., Punjabi `ਪੰਜਾਬੀ`) and refresh the page → confirm `rev-1` and the objection remain intact.
4. Check **Synthetic Attachment A (Annexure A)** and click **Resubmit Corrected Revision** → confirm `rev-2` passes while `rev-1` history stays preserved.
5. Open **Virtual Courtroom**, submit an argument, then inspect **Next-Hearing Preparation Desk** and click **Print / Export Educational Sheet**.
6. Inspect `/evidence-workbench` (test the 3 independent CCTV questions), `/law-comparison` (test the 3-Axis Transitional Analyzer presets), `/special-statutes` (confirm 18 subjects + Simulate Source Update), and `/admin` → **Locality Facts** tab (withdraw and restore one Sangrur/Sunam fact).
