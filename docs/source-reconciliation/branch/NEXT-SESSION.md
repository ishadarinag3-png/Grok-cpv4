# NEXT-SESSION.md — Resumable Development Handoff (End of Phase 06)

## 1. Accepted Workspace & Environment
- **Working Directory**: `/app/applet`
- **Private Preview URL**: `https://ais-dev-u3xw62zdnc2a4o2tdcf5e5-734066621115.asia-east1.run.app`
- **Phase 06 Active Workspaces (Private Mechanics Tests — Awaiting Legal Review)**:
  - **Punjab Practice Lab** (Tracker, Drafting & Scrutiny Lab, Virtual Courtroom, Next-Hearing Desk, Locality Planner): `/practice-lab`
  - **Criminal Evidence Workbench (BSA 2023 & IEA 1872)**: `/evidence-workbench`
  - **Law Comparison & 3-Axis Transitional Analyzer (IPC/BNS, CrPC/BNSS, IEA/BSA)**: `/law-comparison`
  - **Special Criminal Statutes Commissioning Workspaces (18 Subjects)**: `/special-statutes`
  - **Server Practice APIs**: `/api/practice/evaluate` (server-side versioned rubrics, zero client keys) & `/api/practice/upload` (HTTP `403` client upload block)
- **Preserved Phase 01–05 Routes**: `/`, `/courses`, `/courses/[courseSlug]/[lessonSlug]`, `/explore/punjab-criminal-laws`, `/daily-judgments`, `/judgments`, `/notebook`, `/admin` (now 8 governance tabs including `Locality Facts`), `/design-system`, `/settings`, `/legal/notices`.
- **Firebase Project**: `intelligent-cosine-kghtt` (Isolated Firestore DB: `ai-studio-c194453a-9f2e-4abf-80c2-d86a48ee2b34` — Civil Academy never touched).
- **Sole Owner Account**: `BabbuShergill73@gmail.com`

## 2. End-of-Phase-06 Verification Status
- `firestore.rules` deployed via `DeployRules` RPC with Pillar 0 default-deny, strict learner-scoped `/users/{uid}/practiceAttempts/{attemptId}` (isolated from `/progress`), Owner-only writable `/localityFacts/{factId}`, and immutable `/auditEvents`.
- `npx next typegen && npm run typecheck`, `npm run lint`, `npx eslint firestore.rules`, `npm run test` (incl. `T06-01`–`T06-07`), and live SSR/API `npm run test:smoke` all verified green.
- **Known Sandbox Constraints**:
  1. No headless Chromium/Playwright binary in container — run interactive browser reload, two-tab conflict, print preview, and mobile touch QA directly via the private preview URL.
  2. Running standalone `next build` concurrently with the managed `next dev` server in the 4 GiB / 0 Swap sandbox risks OOM container recycle; verify via `npx next typegen && npm run typecheck`, `npm run lint`, unit tests, and live SSR smoke tests.
  3. Container `/app/applet` has no active `.git` repo; export workspace or link an off-host private Git remote for cross-recycle durability.

## 3. Owner Decisions & Next Authorized Phase
- **Do NOT start Phase 07** (full citation & precedent verification system) or **Phase 08** (external court intake) until outstanding Phase 06 acceptance gates are satisfied. Phase-number authorization through 35 is already recorded; see section 4.
- **Pending Owner Reviews**:
  1. End-to-end learner journey walkthrough on `/practice-lab` (Application → Scrutiny Objection → Language Switch/Reload → Correction → Resubmission → Virtual Courtroom → Next-Hearing Sheet).
  2. Commissioning legal review for the fictional practice fixtures, 10 drafting template families, and 18 special-statute subjects.
  3. On-site local verification of Sangrur, Sunam, and P&H High Court counters before changing any item from `Pending local verification`.

## 4. CLPAV4 bounded repair checkpoint — 16 December 2026 IST

- Owner authorization through Phase 35 is recorded in `docs/CLPAV4-AUTONOMOUS-DEVELOPMENT.md`; it supersedes the older phase-number restriction above, not independent acceptance or legal/locality review.
- Parent `ba0ee7ca4a68084583cf147734b7a530229bb669`, CI run 49617518070: frozen install, Next types, typecheck, lint, rules lint, unit tests and compilation passed. Browser, live Firebase integration, independent professional review and recovery acceptance remain unverified.
- Existing P07.01–P07.04 pure source-reference policy repaired: nonblank but invalid review/check dates no longer qualify. Calendar dates and explicit-offset ISO timestamps are supported; this is a format check, not proof that a real review occurred. Synthetic regression: isolated Node 22.16.0 test (explicit .ts import for Node) initially 6 pass/1 fail, then 7 pass/0 fail; isolated strict TypeScript check passed. Full branch CI must be checked on the resulting commit.
- Original 20-phase plan and detailed Phase 07 instructions located in Library. Complete separate 15–35 extension is now available in docs/CLPAV4-Master-Instructions-15-35.md and owner Library Markdown (677 lines); standing instructions rechecked 2026-12-16. Read relevant full phase requirements before implementation.
- Do not advance dependent work. Resolve A06.01 legal approvals, A06.02 browser/device QA, multi-user isolated Firebase and earlier outstanding acceptance; preserve private fixture status. No publication or deployment. Registry remains partial; no owner UI or authoritative source verification claimed.

## 5. Verified browser checkpoint — 16 December 2026

- Commit `de0d3e724be941aee9dcf5a778f3fa19476cf531`, CI run 49741606261: 54 unit and 33 HTTP tests passed; both A06.02 browser PASS markers verified in job logs. Guest synthetic objection, Punjabi switch, mobile-width reload, corrected resubmission and original revision/objection preservation passed. No real-device or signed-in Firebase acceptance implied.
- Next independent task: isolated Firebase authorization or remaining browser journeys; A06.01 professional review, physical locality checks and full A06.02 device acceptance remain open. No dependent Phase 07 advancement.

## 6. Active sequential acceptance checkpoint — Phase 01 (16 December 2026 IST)

This checkpoint supersedes the next-task routing in sections 3–5, without deleting historical evidence or relaxing any Phase 06 gates. The owner requires sequential phase acceptance; resolve Phase 01 before moving to Phase 02.

- Verified commit `c4dcd3dacb5d37ea852351f0a2952d17c0564791`, [CI run 49823990954](https://github.com/ishadarinag3-png/Crimimal-law-version-4-consolidateion-to-phases/actions/runs/49823990954), job 153513822496: all quality-gate steps successful. Actual logs confirm 9 selected tracked files restored byte-for-byte, two synthetic Firestore documents exported/imported with matching IDs, Punjabi text, revision and relationship, and synthetic email/password Auth export/import preserving UID, successful sign-in and wrong-password rejection. Unit tests 54 passed / 0 failed; HTTP tests 33 passed / 0 failed; compilation, rules lint and browser integration step passed.
- P01.08–P01.10: these are temporary CI emulator and archive exercises, not durable encrypted backups, full-source archive verification or real data/identity restoration. Current static-media evidence covers six tracked image files. Historical Phase 01 baseline/archive is not freshly verified. Do not infer actual data counts or account recovery from historical notes or synthetic fixtures.
- A01.01 remains OPEN: next independent task is a full tracked-source recovery exercise with clean extraction and file-integrity evidence; then reconcile P01.01–P01.11 against the original specification, record actual resource inventory gaps, and obtain owner-approved evidence for encrypted backups and isolated restore of applicable real data, storage and identities. Do not access, export or alter real records without appropriate access and explicit authorization. Never copy credentials or real records into GitHub or CI logs. Google OAuth sessions and MFA are not covered by the emulator tests. No paid provisioning.
- A01.02 restriction remains in force; A01.03 has fresh local standalone compilation/HTTP/browser evidence from this CI, not a fresh hosted deployment. Preserve later-phase code and acceptance requirements. No main merge, deployment or publication. Stop advancing when a required gate cannot be met; report the precise blocker rather than creating redundant commits.
- Governing compilation: owner Library file libfile_a4c1d72a19888191b196c03c6ca5a12f, original Phase 01 P/A register on page 188. Reconcile reconstructed later phases against archived exact requirements before implementation; authorization ceiling remains Phase 35.

## 7. Active Phase 01–02 priority package — 17 December 2026 IST

Supersedes section 6 task routing only: owner permits independent Phase 02 work alongside Phase 01 recovery reconciliation, with one writer and no Phase 03 advancement until both phases are accepted.

- Verified HEAD `6053299bb192d0d273b5f4b1650e9e0db87eac3e`, [CI 49872568484](https://github.com/ishadarinag3-png/Crimimal-law-version-4-consolidateion-to-phases/actions/runs/49872568484), job 153686455924: actual logs confirm P01.10 full tracked-source archive restore (150 entries), synthetic Firestore restore (two documents with IDs, Punjabi text, revision and relationship), synthetic Auth stable UID and valid/invalid password checks, 54 unit and 33 HTTP tests with zero failures.
- P02.05/P02.11/A02.01 partial: actual browser logs confirm all three display modes persist across reload with correct root classes and selected state; keyboard pause/resume, persistence and reduced-motion at narrow viewport passed. Physical devices and shared-link Back/Up remain unverified.
- Original owner P/A register pages 188–189 rechecked. A01.01 remains open for actual encrypted data/media backups, identity-provider limitations, resource inventory and isolated restore evidence. A02.01 remains partial; no phase acceptance inferred from CI.
- Next independent task: reproduce shared-link Back/Up behavior in isolated Chromium, then repair only confirmed defects. Preserve historical evidence and later-phase code. No production access, writes, deployment, paid provisioning or publication.

## Independent Phase 07 source-health checkpoint — 17 December 2026

Under the owner's latest bypass instruction, independent private Phase 07 mechanics can proceed without marking Phase 01–02 or Phase 06 accepted. P07.01–P07.04 / T07-01: added a pure source-health transition that preserves last successful check after failure, records successful retries without changing review/revision metadata, and rejects invalid or older check dates. Equal timestamps remain permitted; no claim of durable concurrent-write protection. Source review and document eligibility still do not constitute legal verification.

Local isolated Node 22.16.0 test (explicit .ts import locally; extensionless import in repository to match existing tests): RED 0/3 pass (missing function), GREEN 3/3 pass; strict standalone TypeScript source check passed. No full repository suite or real authority checks locally. Parent CI 49928717810 succeeded; new commit CI must be checked before further writes. No production access, publication, network source polling, admin UI integration, or agent dispatch. A07.01–A07.02 and prior acceptance gates remain open.

## Phase 07 conflicting health-check observations — 17 December 2026

Parent 85c328bb8e415ea10f774aa9734ac613c7415f7b, CI [50094226708](https://github.com/ishadarinag3-png/Crimimal-law-version-4-consolidateion-to-phases/actions/runs/50094226708) completed successfully (workflow conclusion checked, individual logs not inspected). P07.01–P07.04/T07-01: reproduced a failed check being overwritten by a success at the same instant. Failure now takes precedence; a successful retry after failure must have a strictly later timestamp. Equivalent offset timestamps are compared by parsed instant. Same-date-only failures require a later date or later timestamp to restore eligibility. This is a conservative pure-policy decision, not a transactional/concurrent database guarantee.

Local isolated Node 22.16.0 native TypeScript test (temporary explicit .ts import): RED 4 passed/1 failed (missing expected RangeError); GREEN 5 passed/0 failed. Strict standalone source typecheck passed (tsc --noEmit --strict --target es2022). Baseline source/test Git blob hashes matched; updated source/test hashes checked before branch update. Full suite and new CI not yet verified. No actual official-source checks, legal publication, agent dispatch, cloud writes or deployment. Earlier acceptance gates remain open.

## Phase 07 decision identity foundation — 17 December 2026

Parent a05e79074156fd08188ae47ff201a32cd126b2b9, [CI 50096142609](https://github.com/ishadarinag3-png/Crimimal-law-version-4-consolidateion-to-phases/actions/runs/50096142609) completed successfully (conclusion checked). Owner directs independent website development to bypass blocked earlier acceptance tasks without certifying them. P07.05–P07.07/T07-02: new private pure identity assessment distinguishes stable decision IDs from proceedings and document revisions; connected matters and multiple orders are supported by the identity model. Separate neutral/reported citation collisions across different decision IDs, inconsistent court identity and duplicate stored IDs require review, never automatic merging. Normalized aliases are comparison keys only; stored originals remain untouched. Opaque synthetic identifiers only.

Local Node 22.16.0 native TypeScript test with temporary explicit .ts import: RED 2 passed/4 failed on minimal stub; GREEN 6 passed/0 failed. Strict standalone source typecheck passed. Source and repository-format test blobs checked against local hashes. Full new commit CI pending. No persistence, public integration, comprehensive judgment schema, access enforcement, real legal verification, or acceptance claimed. Next: complete private decision revision and provenance fields, then access-safe integration and duplicate review. No production writes or deployment.

## Phase 07 malformed source-health history regression

P07.01–P07.04 / T07-01: an otherwise valid health check previously replaced malformed stored dates. The transition now rejects non-null invalid stored attempted and successful dates before comparison; null history still permits a first check. Synthetic isolated Node run: baseline 6 passed, 1 failed (missing RangeError); patched run 7 passed. Local test used an explicit .ts import; repository import convention unchanged. Latest full CI was not visible at write time. No legal verification, production data, deployment, or phase acceptance.

## Shared lesson navigation regression

P02.20 / A02.01: extend the existing isolated Chromium suite at mobile width with fresh-context Back and Up from a directly opened lesson, plus actual curriculum-to-course-to-lesson history. The script selects routes from rendered curriculum links and verifies same-origin destinations. Existing browser cases and loopback isolation remain intact. Syntax checked in isolation; application/browser result awaits CI. Parent CI 50113273036 passed. No production deployment, physical-device claim, or phase sign-off.

## P02.20 shared lesson Back repair — 18 December 2026 IST

Parent 360e5a50ac31377d63b40eeeb39194a6cd639243, [CI 50123569043](https://github.com/ishadarinag3-png/Crimimal-law-version-4-consolidateion-to-phases/actions/runs/50123569043), job 154551846019: direct-link loop timed out at line 113 after the internal-history journey; the first direct control is Back. The stack identifies the assertion, not the runtime history state. The previous handler guessed from history.length, which does not establish same-origin back history. Use the browser Navigation API canGoBack (https://html.spec.whatwg.org/dev/nav-history-apis.html) through a pure helper; otherwise push the existing parentHref. Up and existing Chromium assertions unchanged. Older browsers without the API deliberately use hierarchical fallback, not guaranteed historical Back.

Local Node 22.16.0 synthetic router test, baseline adapter preserving old history.length condition: RED 1 passed/2 failed; patched helper GREEN 3 passed/0 failed. Strict standalone source typecheck passed. Attempted local Chromium loopback navigation was blocked by environment administrator policy; no actual browser pass or complete repository typecheck claimed. Existing browser failure remains open pending new CI. Repair of failed parent only; no release, live data or deployment.

## Phase 07 document provenance revision history — 18 December 2026 IST

Parent c6b027c832abc573f7142eebb601d20f85b950c4, [CI 50152679052](https://github.com/ishadarinag3-png/Crimimal-law-version-4-consolidateion-to-phases/actions/runs/50152679052) completed successfully (workflow conclusion checked; individual logs not inspected in this iteration). P07.05–P07.06: private pure document-revision history requires stable decision, document revision and source revision identities; validates the existing predecessor chain; accepts identical replay without duplication; rejects changed provenance under an existing revision ID, stale predecessors and cross-decision records. No source content, editorial approval, legal verification, storage or publication is implied.

Local Node 22.16.0 native TypeScript test (temporary explicit .ts import): RED 1 passed/5 failed against a naive append implementation; GREEN 6 passed/0 failed. Strict standalone source typecheck passed (tsc --noEmit --strict --target es2022). Repository-format blobs verified against local Git hashes. Full new-commit CI pending. Next: separate official document revisions from Academy editorial revisions and integrate with private review only after authorization and persistence safeguards are verified. No independent dispatch, real data access, deployment, release or phase acceptance.

## Phase 07 issue comparison projection — 18 December 2026 IST

Parent ba1ac0c5e6d9322cab04fbe6551694ac99f99700, [CI 50153506920](https://github.com/ishadarinag3-png/Crimimal-law-version-4-consolidateion-to-phases/actions/runs/50153506920) completed successfully. P07.08: integrate the previously prepared private comparison projection. Align facts, statutory version, arguments, reasons, result, pinpoint and distinguishing facts for the exact issue, decision, document and editorial revisions. Require trusted reviewed/permitted/published snapshots, reject ambiguous matches and retain an eligible side when the other is unavailable. Preserve null values and project only whitelisted fields. This is a pure helper, not a server authorization boundary, proof of binding force, or legal review.

Fresh local Node 22.16.0 regression run (temporary explicit .ts import) on the supplied patch: 8 passed, 0 failed. Strict standalone source typecheck passed. Exact repository-format source and test Git hashes verified. New CI pending. P07.08 UI/server integration and P07.09 proposition-specific treatment remain open. Owner prioritizes Phases 07–08; retrieve full Phase 08 requirements before independent sandbox intake work. No independent agent dispatch, real data, external intake, payment activation, release or deployment.


## 18 December · Owner plan and learner repairs
Owner-only plan reader, source fidelity test, guest progress, blank submission, glossary and keyboard scrolling changes. Phase acceptance OPEN. Full Phase 08 changes belong to a divergent ZIP and are not integrated here. Verify signed-in access, restore and branch CI before acceptance.
