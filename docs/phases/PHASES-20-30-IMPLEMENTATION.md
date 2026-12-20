# CLPA | Phases 20–30 private integration and acceptance report
**18 December 2026 · owner-approved local build · not a production release**

## Executive decision
Built a working, additive first implementation for eleven numbered academic phases, including the expansion of existing Phase 20. It includes 110 distinct bilingual draft chapter workspaces, 11 interactive practice studios, 75 vocabulary records, 14 source registry entries, and an owner review checklist for the original 25-section teaching standard. This is not certification of eleven complete teaching phases, of the earlier 20, or of 30 out of 40 accepted phases. Prior P/A/R and X IDs remain intact. Phase 31–40 implementation is outside this approval.

## Build lineage and preservation
- Main archive snapshot 3594b18cf7889d0ca761a4e4e75ba0c27207cf6a, with the prior private audit repairs.
- Read-only comparison against development branch `clpav4` head ee01bd1167a1eaa55067aded13b9a981026f56e1. Comparison identified 41 branch-only commits and two main-only commits. Retrieved all 35 changed branch files and checked Git blob hashes. Integrated branch-only legal comparison, precedent citation, source-health and revision modules/tests, CI and navigation safeguards. Retained the more expansive local Phase 08 implementation, private source document and learner fixes. Both historic documentation versions retained in docs/source-reconciliation.
- This is a reconciled working tree, not a Git merge commit. A reviewable diff against the current remote head is mandatory before any later push. Never replace an entire branch blindly.
- Original owner Word is held byte-for-byte in the protected owner-plan route data. Fidelity regression checks SHA-256 and all 1,009 indexed body paragraphs. The original includes tables, blank cells and layout information not reproduced by the paragraph index. Original PDF remains unchanged in the supplied project's assets. Review its existing public-asset exposure before sharing or deploying.
- No GitHub pushes, cloud database writes, secret changes, production deployment, external AI activation or payment activation were performed in this build. Preview metadata requests noindex; noindex is not access control. Do not deploy these draft pages to a public host as an access restriction alone.

## Academic delivery matrix
| Academic phase | Interactive capability implemented | Commissioning and acceptance still required |
|---|---|---|
| 20 · Appeals, complete bilingual trial and learning pilot | Fictional collision portfolio, document review by role, date-fact task, post-order checklist and export | Full appeal/trial materials, validated limitation computation, owner-reviewed remedies, observed pilot; offers inactive |
| 21 · District court practical orientation | Locality selector, official court links, navigation decisions | Architecturally correct local office maps, working hours, filing windows, district-specific confirmation from officials |
| 22 · Court staff and ministerial procedure | File movement decision trainer, role vocabulary | Actual office workflow, register samples, scrutiny/return drill using reviewed locality-specific records |
| 23 · Punjabi court language and legal vocabulary | 75 searchable terms across English, Punjabi and Latin, contextual usage | Expanded vocabulary targets, verified terminology variants and Hindi review/audio |
| 24 · Legal English, Latin maxims and communication | 8 bilingual communication exercises and language decision trainer | Full oral practice corpus, reviewed pronouncing/audio exercises, expanded maxims and translation assessment |
| 25 · Criminal case file reading and management | Read-only synthetic case viewer, six documents and five facts, missing records visible | Full fictional files by case type, versioned record index and completeness checks |
| 26 · Criminal applications and practical drafting | Ten application-family research checklists and scaffold download | Reviewed pleadings/forms, exact statute/forum/relief checks and submission templates; do not file scaffold |
| 27 · Summons, warrants and coercive processes | Branching process decision trainer | Reviewed statutory prerequisites, court orders, service and execution evidence; no automation of coercive process |
| 28 · Bail, sureties, bonds and actual release | Bail-to-release decision trainer; distinguish orders, bonds, acceptance and release | Reviewed standalone drills across bail types, bond verification, special statutes, release orders and local process |
| 29 · Evidence, exhibits and trial objections | Synthetic exhibit analysis trainer, separate proof questions | Reviewed exhibit sources, procedural exceptions, electronic evidence requirements, case-specific assessments |
| 30 · Examination and cross-examination | Ten witness categories, scripted answers keyed to the fictional record, safe abstention when record missing | Complete case packets per witness, approved examination scenarios, retrieval evaluation and optional AI under separate approval |

Each phase has exactly ten separate chapters with stable ADV20.01–ADV30.10 IDs and bilingual titles, learning goals, practical tasks and reading locators. Each is marked **draft**. The original 25 teaching sections are retained as explicit owner commissioning checks; they have not been populated as full lessons. Neither chapter counts nor exercise counts constitute legal review or curriculum acceptance.

## Source and language policy
Registry includes India Code (BNSS, BSA and historical Acts), Punjab and Haryana High Court Rules & Orders, district and eCourts links, Punjab Police Rules, Supreme Court portal and two lexical references. High Court Volume III Chapter 1 Part E relates to evidence records; Volume IV Chapter 19 Part A is a reading lead for record custody. BNSS section 531 is a savings/transitional reading lead; determine applicable procedure from case-specific facts and law, not present date alone. Each source is a research starting point, not final verification of any legal proposition. Additional checks against current Gazette, amendments, official copies and local instructions remain required. No fabricated case citations, local office hours or legal deadlines are commissioned. `Pro tanto` and `quid pro quo` are distinct terms. Latin phrases need accurate contextual use, not decorative substitution. Hindi lesson material remains uncommissioned. Source links can change.

## Technical implementation and limits
- Catalogue, source registry, glossary, synthetic scenarios, progress and study-time modules in lib/advanced-practice. Index, phase and chapter pages under app/advanced-practice. Navigation integrated into existing home, desktop and mobile layouts. No new authenticated API or external database schema is needed for the new practice labs.
- All 122 advanced routes have stable IDs/URLs, draft markers and noindex. Optional device exercise-progress state stores eligible IDs, not private case notes. Optional active-time timer uses bounded buckets and IST; opt-in and deletion tested. No synchronised learner account, cross-device results or closed pilot claim. Fictional record selection and checklists are in-memory, and downloads are synthetic scaffold text.
- Owner-only review UI within the existing admin guard displays the 25 teaching-record fields; exports commissioning checklists only. No new publishing workflow or owner authentication assurance.
- Phase 30 uses deterministic training, not a generative model. It does not invent a response when no record supports the answer. Missing witness packets are explicitly shown. An eventual retrieval implementation needs an approved corpus, source and revision tracking, independent citation testing, legal-error evaluation, and privacy and access review.
- Existing stack remains Next 15.5.29 with Firebase. Verify live signed-in owner/learner, Firebase rules, concurrency, backup and restore and dependency health before deployment. No Supabase substitution.

## Original engineering requirements X20–X30
The numbered academic expansion is additive to the original engineering master plan. The latter is not superseded by similarly numbered lessons.

| Existing scope | Evidence now available | Status |
|---|---|---|
| X20 pilot/acceptance | Local synthetic capstone, tests | OPEN actual learner pilot |
| X21 architecture | Additive isolated feature module, route/test inventory above | PARTIAL; full architecture and integration review |
| X22 refactoring | Separate typed content, studio and storage helpers; bounded archive reads | PARTIAL; broader maintainability/dependency review |
| X23 cybersecurity | Existing server guards retained; anon denial, local data isolation | PARTIAL; full threat review, live emulator and owner access boundaries |
| X24 owner administration | Guarded commissioning checklist | PARTIAL; signed-in ownership, roles, publication, audit and concurrent edits |
| X25 recovery | Reversible source archive and preserved source history | OPEN database and identity recovery exercises |
| X26 testing | 119 unit tests and 29 HTTP integration cases; browser smoke | PARTIAL; live integration/CI, full regression and device coverage |
| X27 UI/UX | New bilingual desktop/mobile pages and focused axe checks | PARTIAL; user study, full-site accessibility, translations |
| X28 performance and costs | Next build route bundle sizes | PARTIAL; production latency, low-end mobile, large archive query costs |
| X29 legal verification | Draft source locators and owner 25-section checklist | OPEN substantive verification and editorial acceptance |
| X30 retrieval/legal intelligence | Deterministic, record-bound witness training | OPEN real retrieval, evaluation and approval |

## Earlier 16-finding audit follow-up
These are local code remedies or remaining gates; do not mistake them for signed-in, live verification.

| Audit finding | Current private integration |
|---|---|
| 1 publication collision | Identity-derived slug and transactional preconditions preserved; existing-record migration, concurrent identity tests and backend uniqueness remain open |
| 2 correction skipped | Expanded content fingerprint and revision tests retained; source-byte comparison and cross-identifier correction remain open |
| 3 review status | Review/action guard and sample designation retained; authoritative backend state transitions and signed-in tests remain open |
| 4 invalid dates | Calendar validation and IST handling regression coverage; deployed intake untested |
| 5 incomplete archive totals | Bounded server-only page reads; explicit failure and sample fallback warning. Owner mutations disabled if initial load incomplete. Indexed server search, authoritative counts and read-cost benchmarks still needed |
| 6 user alert consent | State reset/load guard retained; two-account live test and actual notification delivery open |
| 7 broken home link | Repair retained; link resolves to correct module, dedicated challan lesson still pending |
| 8 blank quiz | Answer submission guard retained; explicit score vs completion; owner/learner signed-in tests remain |
| 9 107% progress | Eligible-ID calculation retained; new advanced progress independently bounded |
| 10 save status | Waits for signed-in-write result, propagates failures rather than silently claiming save; live failure/retry and reconnection tests remain |
| 11 language coverage | New parallel English/Punjabi draft workspaces, original untranslated status labels; Hindi, complete quizzes and editorial review open |
| 12 keyboard scrolling | Existing focus/labels retained; new content axe scan clean in tested scope, manual keyboard and VoiceOver test open |
| 13 metrics/static term | Existing featured-term label and new opt-in active-time panel; whole-site time metrics and real pilot validation open |
| 14 launch script | Standalone launcher stages static/public assets and defaults to loopback; build and local server tested |
| 15 loading cost | New routes substantially smaller than home, existing heavy routes remain; actual low-end device and network profiling open |
| 16 traceability drift | Additive IDs, both historic registers preserved, explicit crosswalk above; full requirement/acceptance reconciliation remains open |

## Local test evidence
| Check | Result |
|---|---|
| Bun unit suite | 119 passed, zero failures, 22 files |
| Local production HTTP integration | 29 passed, zero failures, 2 files; includes all 122 advanced routes, 4 invalid phase/chapter URL checks and anonymous owner endpoint denial |
| TypeScript | pass |
| ESLint | pass |
| Next.js production build | pass (Next 15.5.29) |
| Chromium with external requests blocked | core feature journeys passed; 26 route/viewport combinations (390 and 1280 px); no horizontal overflow |
| Axe in new main-content scope | zero detected violations with selected wcag2a/wcag2aa/wcag21aa tags on 13 mobile pages |
| Browser page errors | none reported in above run |

New directory first-load JS 110 kB, phase routes 127 kB, chapter routes 110 kB, per production build. Existing home 464 kB and existing course lesson 415 kB. These are build bundle sizes, not device measurements. Axe is automated scoped evidence, not accessibility certification. No live Firebase data, real iPhone Safari, independent reviewer or CI results were examined for this local integration.

## Run and next steps
Use an isolated folder. Install from the included lockfile with `bun install --frozen-lockfile`. Run `bun run typecheck`, `bun run lint`, `bun run test`, `bun run build`, and `PORT=3107 bun run start`. Visit http://127.0.0.1:3107/advanced-practice. Set `SMOKE_BASE_URL=http://127.0.0.1:3107` before running `bun run test:smoke`. Browser script tests/browser/advanced-practice.py requires Python Playwright, a local Chromium executable, and axe-core JS; select them via CLPA_CHROMIUM and CLPA_AXE_PATH. The script blocks external network requests. Use sandbox/emulator data only and no real credentials for testing. Keep draft material private.

Next approval gate: review this package, compare file-by-file with the current clpav4 head, independently review legal material and local office procedures, run isolated CI/emulator and test owner authentication, reconcile original acceptance criteria and publish only separately approved reviewed content. Phase 31–40 remains outside scope.

## Source-control authorization — 18 December 2026
Owner approved uploading the tested private source and repairs to clpav4. The preceding report records the original local build. The upload tree keeps existing branch history and places the unchanged master PDF under docs/source-reconciliation, not public assets. The text of the protected owner Word document remains unchanged. CI and acceptance must be assessed independently on the resulting commit.
