# Criminal Law Practice Academy | 40-phase audit

**18 December 2026 · Private owner review · Developed by Shergill**

**Decision — keep the uploaded build in private preview.** Eight phases have reports and corresponding work. None has sufficient evidence in this audit to certify full acceptance against the consolidated plan. That leaves eight to reconcile and 32 without demonstrated phase-level completion. This is a count of milestones reached, not a percentage of engineering effort or legal readiness.

## Which version this covers

I tested the uploaded main ZIP, archive comment 3594b18cf7889d0ca761a4e4e75ba0c27207cf6a. The GitHub comparison with clpav4 showed 40 commits unique to clpav4 and two unique to the ZIP side. The development branch status file identifies Phase 06 as the incomplete acceptance checkpoint. Its changes include Phase 07 comparison, source and revision work. Do not replace either branch with the other or add their phase counts. Reconcile the unique changes in a private integration copy, then repeat this audit. No repository edits, production writes or deployments were made.

The benchmark is the consolidated 16 December owner draft, pages 2–4 and the appended original P/A register. The ZIP's AGENTS.md stops at 06, docs/PROJECT-STATUS.md reports 08 pending owner review, and docs/phases contains reports 01–08. A local “verified” row cannot settle a different original requirement.

## Phase register and acceptance evidence to request

| Phase | Evidence in ZIP | Open acceptance work |
|---|---|---|
| 01 | Baseline, isolation checks, routes and tests | Reconcile source lineage. Prove separate restores for applicable database, files and identity records in isolation. |
| 02 | Roman home, reading modes, breadcrumbs, mobile navigation | Repair the home link and keyboard scrolling. Test external entry, Back vs Up, reload and all modes. |
| 03 | 11 modules, 14 practice directory entries, 18 stages and search | The local register ends at P03.08 vs P03.26. Map every A–I destination and alternative path, including complaint and closure. Test exact citations, Gurmukhi and Roman Punjabi with saved queries. |
| 04 | Studio, review and audit components | Local register ends at P04.06 vs P04.21. Demonstrate nested editing, reviewed revision identity, simultaneous edits, interrupted publication and recovery. |
| 05 | Searchable glossary, guest progress and notebook | Local register ends at P05.06 vs P05.15. P05.01 locally concerns Punjab laws, while the original requires a lesson template. Repair progress and term links. Demonstrate casebook, curriculum revisions and learner history. |
| 06 | Fictional matter, drafting, courtroom, evidence and law comparison | Rehearse scrutiny objection through correction and hearing, refresh and switch languages. Verify local procedures separately for Sunam, Sangrur and the High Court. |
| 07 | Precedent inspector, comparison and four sample precedent records | Trace a proposition to an official paragraph and revision, then correct or withdraw it and check saved cards and export. Retain sample labels. |
| 08 | Manual intake, court links, status desk and preferences | Repair identity and versioning first. A08.01–03 require per-source checks. Keep automation disabled pending authorisation and successful scheduled-run evidence. |

**09–40 each remain unverified as complete.** Related features may already exist. The following is a planning index, not a new sequence or authorisation.

| Phases | Scope in number order | Evidence needed |
|---|---|---|
| 09–10 | 09 hardening, offline, tutor and plans · 10 independent handover | Offline invalidation, tutor source checks, independent acceptance and recovery rehearsal. |
| 11–15 | 11 complaint to police report · 12 custody, bail and offices · 13 medical and forensic records · 14 exhibits and electronic evidence · 15 trial advocacy | One reviewed bilingual file journey per phase with source locators, assessment and practical records. |
| 16–20 | 16 vigilance, NDPS and Arms · 17 matrimonial and protective remedies · 18 accidents and MACT · 19 Punjab, cyber and financial files · 20 appeals, trial and pilot | Subject-specific review, linked fictional files and observed learner pilot. |
| 21–25 | 21 architecture · 22 refactoring · 23 cybersecurity · 24 owner administration · 25 data recovery | Reconcile reconstructed requirements with archived instructions. Require architecture, access and restore evidence. |
| 26–30 | 26 testing · 27 UI/UX · 28 performance and costs · 29 legal verification · 30 retrieval and legal intelligence | Continuous regression checks, device measurements and citation accuracy evaluation. |
| 31–35 | 31 SEO · 32 accessibility and offline · 33 payments · 34 deployment · 35 independent acceptance | Reconcile instructions first. Preserve private indexing controls, and test offline, payment sandbox and rollback separately. |
| 36–40 | 36 curriculum commissioning · 37 simulation · 38 learner support · 39 maintenance · 40 controlled handover | New proposals in the PDF. Confirm scope before execution, then collect evidence separately. |

## Test record

Frozen Bun install with lifecycle scripts disabled. Next 15.5.29 production build, TypeScript and separate ESLint passed. Bun ran 65 unit tests and 27 HTTP smoke tests with zero failures. The HTTP suite includes anonymous rejection on five AI routes. The additional local crawl combined catalogue URLs and rendered links, stripping fragments. 51 of 52 distinct paths and query combinations returned 200, one returned 404. No missing fragment target was detected in that crawl. A successful HTTP response does not establish correct interactive behaviour.

Chromium at 390 × 844 with external browser requests blocked showed no document-wide horizontal overflow on 13 initial screens. The sample included Home, Courses, Module 00 lesson, Judgments, Practice Lab, Precedents, Daily Judgments, Evidence, Comparison, Special Statutes, Settings, Punjab laws and signed-out Notebook. Automated axe checks using wcag2a, wcag2aa and wcag21aa tags flagged two scroll regions. This does not certify accessibility or iOS Safari.

The bundled curriculum contains 15 lessons across 11 modules, 17 quiz questions, 10 glossary entries, 3 sample judgments and 4 sample precedents. English narrative bodies range from 152 to 264 whitespace-separated words, excluding other lesson fields. These are short lessons. The counts exclude any remote owner additions. No live Firebase workflows, official court availability, legal accuracy, notification delivery, real-device behaviour or production recovery were certified.

## Repair queue

### Before real judgment publication

1. **Distinct decisions share one publication address.** In lib/phase08/daily-judgments-adapters.ts lines 717–742, normalize the first synthetic fixture and a copy with a different citation and case number. Result is a different canonical key and a “new” decision but identical slug. components/admin/DailyIntakePanel.tsx lines 603–632 updates an existing document by that slug. A different case could replace the first. Use immutable document IDs, a separate unique URL index and transaction checks. Test same title/date across courts, multiple orders in one case, and withdrawing an older version without archiving the current one. No live overwrite was attempted.

2. **Corrections skipped.** Change only fullSummary, bench, headnotePa or pdfUrl separately on the same fixture. Each produced duplicate_skipped. The hash omits these fields. Fingerprint the entire editorial revision and track source file hashes separately. An identical retry should be a no-op, while any material correction should queue review and preserve the earlier approved text.

3. **Review labels and actions conflict.** DailyIntakePanel.tsx lines 211, 1234 and 1254–1288 default the sample flag to false, label non-samples VERIFIED even while pending, and offer approval for rejected records and rejection for withdrawn records. Derive verification from explicit review evidence. Restrict actions by state, record reasons, require reopening before reapproval and test every permitted transition. This is a UI and code finding, not a claim of a successful backend write.

4. **Invalid dates and wrong calendar day.** The normalizer accepted both 2026-02-31 and abcd. app/api/daily-judgments/intake/route.ts lines 45–49 checks string lengths. DailyIntakePanel.tsx line 596 takes the UTC date, which falls on the previous day from midnight until 05:29 IST. Validate real calendar dates, preserve unknown dates explicitly and derive academy publication day in Asia/Kolkata. Test leap years and 00:15 IST.

5. **Incomplete archive and intake totals.** JudgmentsPortalClient.tsx lines 113–119 reads up to 100 published items before local search. DailyIntakePanel.tsx lines 65, 296–305 and 416 calculates counts and duplicate decisions from at most 60 loaded intake items. Add ordered pagination, complete filtered queries, authoritative counts and persistent identity lookup. Test an older matching item beyond each cap. Show a visible partial-results warning on failure.

6. **Alert consent may carry over between users.** JudgmentsPortalClient.tsx lines 266–288 and 389–416 leave previous state when there is no user or no saved subscription. Reset form and record existence on UID change, disable saving until loaded, and test two accounts in one browser. Subscription storage exists. I found no delivery worker in app, components or lib. Keep delivery labelled inactive until verified end to end.

### Before learner pilot

7. **Broken home link.** Home → Terminology → Module 01 — Investigation & Challan Scrutiny returned 404. components/home/TerminologyOfDaySection.tsx line 83 points to an obsolete course and lesson. Use /courses/module-1-fir-investigation-remand-bnss as a temporary module destination with an accurate label. The current lesson is about opposing remand. Add a reviewed challan-specific lesson before promising that destination. Resolve links from stable IDs and crawl all featured terms in CI.

8. **Blank assessment earns completion.** In a clean guest browser, submit Module 00 without selecting answers. Storage recorded m00-l01 completed true and 0/2. LessonDetailClient.tsx lines 68–75 passes true unconditionally. Track reading, submission and score independently. Require answers before submission, preserve access after an incorrect attempt and test refresh, retakes and language changes.

9. **107% progress.** In an isolated profile, seed clpa_guest_progress_v1 with 16 retired IDs marked complete. Home showed 16/15 (107%) and Courses showed 0/15. DashboardAndToolsSection.tsx lines 20–23, HeroSection and ContinueLearning count all entries. CoursesDirectoryClient intersects current IDs. Centralise the calculation using distinct eligible IDs, retain retired history separately and show pending when there are no eligible lessons. Clamping alone hides incorrect counting.

10. **Save status and retries.** AcademyProvider.tsx lines 609–657 updates the screen before the signed-in write completes. The error path has no explicit rollback or retry queue there. Add visible pending, saved and failed states. Test a failed write followed by refresh and reconnection.

11. **Incomplete language coverage.** LessonDetailClient.tsx lines 166–176 falls back to English summary for Hindi. Bundled quizzes use a single question/options/explanation set. Label untranslated fields and commission reviewed Punjabi and Hindi summaries, checklists and quizzes. Keep one progress ID. Test a mixed-language reader and native-script search.

12. **Keyboard scrolling.** The homepage comparison wrapper in StatuteTransitionSection.tsx line 64 and PunjabCriminalLawsClient.tsx line 255 were flagged by axe. Give each a keyboard focus target, accessible name and visible focus indicator. Test reaching the final column with keyboard and VoiceOver.

13. **Unfinished metrics and static daily term.** DashboardAndToolsSection.tsx lines 29–31 still schedules daily time, weekly time and streak for Phase 04. TerminologyOfDaySection.tsx line 13 always selects the first entry. Remove stale promises, track active time with idle and duplicate-tab safeguards, and rotate reviewed terms by IST date or call it a featured term.

### Engineering follow-up

14. **Launch script mismatch.** next.config.ts selects standalone while package.json starts next start. The local server responded but warned about the mismatch. Test the actual standalone server with public assets and .next/static staged correctly, or align the output and start command. Keep separate lint in CI because the build skips it.

15. **Loading cost.** Next reported 462 kB first-load JS for Home and 413 kB for a lesson. Profile on a low-end phone before choosing a budget. Defer optional tools and data until requested, then measure reading readiness and interaction latency.

16. **Traceability drift.** Retain local IDs as aliases. Record original requirement, exact implementation, test, reviewer, outstanding evidence and commit in separate columns. Do not count a generated report, sample, helper or route as phase acceptance.

## Suggested order

First preserve both code histories and create the requirement crosswalk. Fix publication identity, corrections, labels and dates. In parallel with the editorial review, repair the learner link, completion and progress. Add regression cases for each reproduced defect. Then rehearse the owner, learner and correction journeys against isolated data. Resume Phase 09 work with unresolved acceptance items explicitly open. Do not use this audit to authorise publication.
