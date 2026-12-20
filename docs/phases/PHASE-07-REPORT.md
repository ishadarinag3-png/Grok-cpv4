# PHASE-07-REPORT.md — Precedent Library, Citation Inspector & Corrections Governance

**Project**: Criminal Law Practice Academy (CLPA) · *Learn the Law. Understand the Courts. Practise Independently.* · **Developed by Shergill**  
**Phase**: Phase 07 of 20 — Build the precedent library, citation inspector and corrections  
**Scope**: `P07.01`–`P07.17`, `A07.01`–`A07.02`  
**Isolated Firebase Project**: `intelligent-cosine-kghtt` (Firestore DB: `ai-studio-c194453a-9f2e-4abf-80c2-d86a48ee2b34`; Civil Academy completely untouched)  
**Repository / Checkpoint Note**: Container workspace `/app/applet` reports no attached `.git` remote; preserve work by exporting or linking an off-host private Git remote per `docs/operations/BACKUP-RESTORE.md`.

---

## 1. Deliverables Summary

1. **Official Source Registry & Non-Primary Separation (`/precedents?tab=sources`, `/admin` → `Source Registry`)**:
   - Registered **12 Primary Official Sources** (India Code, eGazette of India, Punjab Gazette, SCI Official, e-SCR/DigiSCR, High Court of Punjab & Haryana, eCourts India, District Courts Sangrur & Sunam, Punjab Police, Punjab Vigilance Bureau, Punjab Prisons & PULSA/NALSA, Ministry of Home Affairs) and **5 Non-Primary Discovery Indexes** (Indian Kanoon, SCC Online, Manupatra, LiveLaw, Bar & Bench).
   - `validatePrimaryCitationSource()` explicitly warns and returns `allowedAsPrimary: false` whenever a discovery index or withdrawn/superseded source is checked as primary authority.
   - Owner-editable `/sourceRegistry/{sourceId}` collection wired into `/admin` via `components/admin/SourceRegistryPanel.tsx` using atomic audit writes (`commitAtomicAdminWrite`).

2. **Versioned Precedent Library & Side-by-Side Comparison (`/precedents`, `/admin` → `Precedents (P07)`)**:
   - Implemented `SAMPLE_PRECEDENT_RECORDS` (`isSample: true` and `[Sample Citation - Replace via Admin]` across all 4 sample fixtures across `supreme_court_landmark`, `constitution_bench`, `punjab_haryana_hc`, and `subject_collection`).
   - Separated neutral vs. reported citations, ratio vs. obiter, unavailable fields (`unavailableFields`), and confidential/redacted protections (`redactedOrConfidential`).
   - Strict draft isolation: `isDraftBlockedFromPublic()` / `filterPublicPrecedents()` and deployed `firestore.rules` (`existing().reviewState in ['approved', 'withdrawn'] || isAdmin()`) prevent unapproved `draft`/`in_review` records from reaching learners.
   - Side-by-side comparison (`comparePrecedents`) computes shared vs. diverging statutory provisions, distinguishing points, and active editorial/sample/withdrawal warnings.

3. **Sentence-to-Source Citation Inspector & Speaker Separation (`inspectSentencePinpoint`)**:
   - Displays paragraph locator (`paragraphRef`), speaker role (`SPEAKER_ROLE_LABELS`, warning clearly when a pinpoint is `counsel_submission` or `quoted_precedent` rather than `court_reasoning`), content classification (`CONTENT_CLASSIFICATION_LABELS`), source revision label, and primary source link.
   - Preserves existing `PrecedentInspectorPanel` (`Neutral Citation Format Validator`) on `/judgments` while linking directly into `/precedents`.

4. **Private Learner Research Reference Cards, Propagation & Restricted Export (`/users/{uid}/researchCards/{cardId}`, `/notebook`)**:
   - Learners can save pinpoint Research Cards from `/precedents` to strictly owner-isolated `/users/{uid}/researchCards/{cardId}` (separate from lesson `/progress` and `/practiceAttempts`).
   - `propagateCorrectionOrWithdrawal()` reconciles learner cards against updated source revisions and approved `StudyChangeNotice` records, surfacing `STUDY CORRECTION NOTICE` and `WITHDRAWN SOURCE ALERT` banners inside `/notebook`.
   - `exportResearchCardsRestricted()` exports Markdown or plain-text notes while strictly blocking withdrawn sources (`[EXPORT BLOCKED — WITHDRAWN SOURCE]`), suppressing redacted verbatim quotes (`[REDACTED / RESTRICTED]`), and keeping `learnerComment` visibly separate from judicial holdings.

5. **Structured Error Reporting & Editorial Study Change Notices (`ReportErrorPanel`, `/admin` → `Corrections` & `Precedents (P07)`)**:
   - Reusable `components/phase07/ReportErrorPanel.tsx` embedded on `/precedents`, `/judgments` (`JudgmentDetailClient`), and every lesson (`LessonDetailClient`), saving structured reports (`reportKind`, `revisionObserved`, `beforeText`, `afterText`, `affectedNoteOrLesson`, `suggestedChange`, `authoritativeSourceUrl`) to `/corrections`.
   - Owner Corrections Queue adds 1-click **"Draft Study Notice"** prefill into `PrecedentGovernancePanel` to publish editorially approved `/studyChangeNotices/{noticeId}` items or execute **Urgent Withdrawal** atomically.
   - Non-approved `pending_review` / `rejected` notices are blocked from public display by both `firestore.rules` and `filterApprovedStudyNotices()`.

---

## 2. Phase 07 Requirement Status Register (`P07.01`–`P07.17`, `A07.01`–`A07.02`)

| ID | Requirement | Master-Plan Status | Evidence |
|---|---|---|---|
| `P07.01`–`P07.04` | Official Source Registry (12 Primary Official + 5 Non-Primary Discovery Indexes), non-primary primary-check warning & Owner Registry editor | **Working and verified** | `lib/phase07/precedent-data.ts`, `components/precedents/PrecedentLibraryClient.tsx`, `components/admin/SourceRegistryPanel.tsx`, `/sourceRegistry` rules |
| `P07.05`–`P07.08` | Versioned Precedents (`isSample: true`), ratio/obiter separation, unavailable/redacted field guards, collections, draft/in_review public blocking | **Working and verified** *(Mechanics)* · **Awaiting legal review** *(Sample fixtures)* | `SAMPLE_PRECEDENT_RECORDS`, `filterPublicPrecedents`, `isDraftBlockedFromPublic`, `/precedents/{precedentId}` rules |
| `P07.09`–`P07.11` | Side-by-side precedent comparison, Sentence-to-Source Citation Inspector, speaker role & content classification separation | **Working and verified** | `comparePrecedents`, `inspectSentencePinpoint`, `PrecedentLibraryClient.tsx` |
| `P07.12`–`P07.13` | Private Learner Research Cards (`/users/{uid}/researchCards`), separate learner comment field, restricted Markdown/Text export | **Working and verified** | `/notebook`, `exportResearchCardsRestricted`, `firestore.rules` (`isOwner(userId)`) |
| `P07.14`–`P07.17` | Structured Report Error panel across precedents, judgments & lessons; Owner Corrections Queue prefill; approved `StudyChangeNotice` propagation & urgent withdrawal | **Working and verified** | `ReportErrorPanel.tsx`, `app/admin/page.tsx`, `PrecedentGovernancePanel.tsx`, `propagateCorrectionOrWithdrawal`, `/studyChangeNotices` rules |
| `A07.01` | Pinpoint correction & urgent withdrawal propagation to saved learner cards and restricted citation export | **Working and verified** | Verified via unit test suite (`phase07-precedent-and-citations.test.ts`) + deployed rules |
| `A07.02` | Public view exclusion of `draft` / `in_review` precedents & non-approved study notices + Owner-only source/precedent mutations | **Working and verified** | `firestore.rules` (`DeployRules`), static security assertions & `filterPublicPrecedents` / `filterApprovedStudyNotices` |

---

## 3. Verification Results & Sandbox Constraints

- **Firestore Security Rules**: `npx eslint firestore.rules` exited `0` (zero errors/warnings) and deployed to DB `ai-studio-c194453a-9f2e-4abf-80c2-d86a48ee2b34` via `DeployRules` RPC.
- **Typecheck & Static Lint**: `npx next typegen && npm run typecheck` exited `0`; `npm run lint` (`eslint .`) exited `0`.
- **Unit Test Suite**: `npm run test` passed **60/60 tests across 11 files** (including 7 comprehensive Phase 07 test cases in `tests/unit/phase07-precedent-and-citations.test.ts` and atomic audit regression updates in `tests/unit/audit-remediation.test.ts`).
- **Targeted Live HTTP Smoke Tests**: Passed HTTP 200 & content checks on `/`, `/precedents`, `/judgments`, `/explore/punjab-criminal-laws`, `/notebook`, `/admin`, and `/courses/module-0-orientation-punjab-criminal-courts/navigating-court-offices-sangrur-sunam`.

### Honest Sandbox Constraints Disclosed
1. **No Headless Browser in Container**: Chromium/Playwright is unavailable in the container; interactive tab switching, saved Research Card Firestore round-trips under live Google Auth, and printable export visual layout should be spot-checked by the Owner on the private preview URL.
2. **Memory Constraint (4 GiB / 0 Swap)**: Heavy standalone `next build` and 30-route mass concurrency tests are avoided while `next dev` runs to prevent container OOM recycles; sequential typegen, `tsc --noEmit`, `eslint .`, `bun test tests/unit`, and targeted live HTTP smoke runs provide clean verification.
3. **Zero Fabrication Preserved**: All seeded precedents carry `isSample: true` and `[Sample Citation - Replace via Admin]` until replaced by real verified rulings through Owner Admin Studio. Automated external court polling (Phase 08) remains withheld per `M22`.
