# CLPAV4 — Content Development Register

**Directive:** Master Directive — *Educational Content Development and Legal Knowledge Integration*, Section 2 (Initial website inspection & Content Development Register)
**Prepared:** Sunday, 20 December 2026 (IST)
**Repository inspected (read-only):** `/workspace/projects/CLPAV4`, branch `glow-development`, HEAD `3c13d67` (*feat(phase13-17): mount … panels on /courses; update PHASE-AUDIT*). Working tree was clean at inspection time.
**Concurrency guard:** No file inside `/workspace/projects/CLPAV4` was edited, staged, committed or checked out. All counting scripts and their output live in `/workspace/reports/cdr-work/`.
**Method:** Every count below comes from running `bun` scripts that import the repository's own content modules (`lib/legal-data.ts`, `lib/curriculum-phase03.ts`, `lib/navigation/catalogue.ts`, `lib/advanced-practice/*.ts`, `lib/phase11…17-*.ts`, `lib/practice-lab/*.ts`, judgment/precedent/digest modules) and count array lengths, word counts and status flags, plus `rg`/`find` over routes and files. No percentages are estimated. Word counts are whitespace-split token counts and are approximate indicators of depth only.

---

## 1. Executive Summary

### 1.1 Register-entry counts by directive status

The register (Section 3) has **215 entries**: 15 canonical lessons + 110 advanced-practice chapters + 50 subject-phase journey stages + 2 unbuilt subject phases + 38 directory, library and tool entries (35 rows, with the 4 empty drafting bodies counted individually).

| Directive status | Entries | Share of 215 |
|---|---:|---:|
| 1. `Empty` | **1** | 0.5% |
| 2. `Partially developed` | **0** | 0% |
| 3. `Draft content available` | **212** | 98.6% |
| 4. `Legal verification pending` | **2** | 0.9% |
| 5. `Verified and awaiting publication` | **0** | 0% |
| 6. `Complete and published` | **0** | 0% |
| **Total** | **215** | 100% |

**Update 20 Dec 2026 (IST), `glow-development` `f232cec`:** S-04 `/special-statutes` (18 Special Statutes workspaces) moved from `Empty` to `Draft content available`: `Empty` 2 → **1** (0.5%), only the intentionally owner-gated `/daily-judgments` reviewed feed remains `Empty`; `Draft content available` 85 → **86 / 215** (40.0%). Section 3.5 below is the original baseline snapshot and is not restated.

**Update 20 Dec 2026 (IST), Gemini Wave 1 integration (branch `glow-development`, committed after `f232cec`):** 14 Advanced Practice chapters gained full bilingual (English + Punjabi) practitioner lesson bodies (`contentEn`/`contentPa`, `editorialStage: 'draft'`, banner `Draft — Legal Verification Pending`) and moved from `Partially developed` to `Draft content available`: **ADV21.01, ADV21.03, ADV21.04, ADV21.05** (Punjab judicial-officer hierarchy and criminal/sessions powers; BNSS ss. 6–10, 21–23 checked against the cached bare act; Punjab Courts Act 1918 marked VERIFICATION PENDING) and **ADV22.01 to ADV22.10** (Reader, Ahlmad, Naib Court, Nazir and Nazarat, process server, copying agency, record room, filing and scrutiny including all 17 branches and registers, registers and dispatch, complete file movement with the court-staff posts directory and promotion ladders; 1997/2012 Rules and *Swaran Lata* marked VERIFICATION PENDING, local timings, cut-offs and branch control marked PENDING LOCAL VERIFICATION). Result: `Partially developed` 126 → **112 / 215** (52.1%); `Draft content available` 86 → **100 / 215** (46.5%); `Empty` stays **1** (0.5%). Enrichments that do not change an entry's status: 13 Punjab court glossary terms, NDPS supplements (cannabis definitions and trial defence; s. 32A vs Articles 72/161) and a Punjab Excise bhang cross-reference on S-04, a 7-point Phase 18 motor-accident practice supplement and an Essential Law Books & Bare Acts reference block on `/courses`, and a Travel Professionals title note in Phase 19 stage 6. ADV21.02 and ADV21.06–ADV21.10 remain `Partially developed`.

**Update 20 Dec 2026 (IST), Gemini Wave 2 integration (branch `glow-development`, committed after `c06da9f`):** 18 additional Advanced Practice chapters gained full bilingual (English + Punjabi Gurmukhi, 0 Devanagari incl. danda, 0 pipe tables, 0 `good_law`, `editorialStage: 'draft'`, banner `Draft — Legal Verification Pending`) practitioner lesson bodies from the academy owner's Gemini File 14 (Criminal Trial Advocacy & Case Theory) and File 12 (Foundations of Criminal Law, Court Orientation, Bail Practice, and Forensics/Electronic Evidence add-ons) and moved from `Partially developed` to `Draft content available`: **ADV20.06** (suspension of sentence s. 430 BNSS, parole & furlough), **ADV21.02, ADV21.06, ADV21.08, ADV21.10** (Sessions division, special criminal courts & offence classification, cause list/CNR, first independent working day), **ADV25.07, ADV25.09, ADV25.10** (FSL Mohali ballistics/DNA/BEA profiling, daily zimni orders & mock contradictory-dates file, criminal-law foundations brief), **ADV26.01, ADV26.02** (regular bail, forum choice, special-statute twin conditions, anticipatory/transit/blanket bail), **ADV28.03, ADV28.08** (bail bonds/sureties/forfeiture & robkar release workflow), **ADV29.04, ADV29.07** (CDR/IPDR preservation s. 94 BNSS, BSA s. 63 electronic evidence, 10-point evidence-audit & site-plan marginal notes objections), and **ADV30.02, ADV30.05, ADV30.07, ADV30.10** (Building a Criminal Case Theory, prior inconsistent statements BNSS ss. 180–181 / BSA s. 148, IO cross-examination & staged fictional Sangrur murder file stamped `FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE`). All BNSS/BSA/CrPC/NDPS sections were verified against cached official bare acts; unretrieved judgments/rules remain marked `VERIFICATION PENDING — official primary source retrieval pending` and local district practices `PENDING LOCAL VERIFICATION`. Result: `Partially developed` 112 → **94 / 215** (43.7%); `Draft content available` 100 → **118 / 215** (54.9%); `Empty` stays **1** (0.5%); `Legal verification pending` stays **2** (0.9%). Total Advanced Practice chapters with bilingual lesson bodies: **32 / 110** (14 Wave 1 + 18 Wave 2).

**Update 20 Dec 2026 (IST), Wave 3 completion (branch `glow-development`, committed after `82778af`):** All **78** remaining Advanced Practice chapters across Phases 20–30 gained full bilingual (English + script-pure Gurmukhi Punjabi, 0 Devanagari incl. danda, 0 GFM pipe tables, 0 `good_law`, `editorialStage: 'draft'`, banner `Draft — Legal Verification Pending`) practitioner lesson bodies across 4 modules (`wave3-appeals-files.ts` [18: P20×9, P21×2, P25×7], `wave3-punjabi-english-law.ts` [20: P23×10, P24×10], `wave3-drafting-processes.ts` [18: P26×8, P27×10], `wave3-bail-evidence-trial.ts` [22: P28×8, P29×8, P30×6]) and moved from `Partially developed` to `Draft content available`. Result: `Partially developed` 94 → **16 / 215** (7.4%); `Draft content available` 118 → **196 / 215** (91.2%); `Empty` stays **1** (0.5%); `Legal verification pending` stays **2** (0.9%). Total Advanced Practice chapters with bilingual lesson bodies: **110 / 110 (100%)**.

**Update 20 Dec 2026 (IST), Wave 4 educational content upgrade (branch `glow-development`, committed after `31f0d7e`):** 15 of the 16 remaining `Partially developed` entries — `T-01` (Punjab court glossary, now 46 terms), `T-02` (advanced-practice vocabulary, now 88 terms), `T-03` (Punjabi-English criminal glossary, now 37 entries), `T-05` (advanced tutor glossary, now 31 entries), `S-01` (statutory transition matrix, now 33 rows), `S-05` (Punjab criminal laws directory, 6 laws expanded), `D-01` (practical questions launcher), `D-02` (practice directories), `D-03` (evidence spotlight topics), `D-04` (18-stage criminal case roadmap), `I-02` (all 10 Practice Lab drafting template families, full EN + Gurmukhi PA specimens), `I-04` (homepage drafting lab, 3 templates expanded), `I-10` (5 Practice Hub topic hubs), `J-02` (precedent library, +16 draft Supreme Court records with official `api.sci.gov.in` PDF links; 20 library records total) and `J-03` (judgment & citation search, 25 indexed records = 9 samples/demo + 16 Supreme Court draft briefs) — moved from `Partially developed` to `Draft content available` (all labelled draft / legal verification pending). New counts: `Draft content available` 196 → **211 / 215 (98.1%)**; `Partially developed` 16 → **1 / 215 (0.5%)**, only `J-01` (`SAMPLE_JUDGMENTS`, 3 sample fixture records on `/judgments`); `Legal verification pending` stays **2 / 215 (0.9%)** (`N-01`, `N-02`); `Empty` stays **1 / 215 (0.5%)** (owner-gated `/daily-judgments` feed); `Verified and awaiting publication` **0**; `Complete and published` **0**. Changed files (10): `lib/advanced-practice/glossary.ts`, `lib/fir-evidence-analysis.ts`, `lib/advanced-legal-tutor.ts`, `lib/practice-hub-search.ts`, `lib/legal-data.ts`, `lib/punjab-criminal-laws.ts`, `lib/navigation/catalogue.ts`, `lib/practice-lab/matter-workflow.ts`, `lib/phase07/precedent-data.ts`, `lib/judgment-search.ts`. Verification: `tsc --noEmit` 0 errors, `npm run lint` exit 0, `bun test tests/unit` 372 pass / 0 fail, `npm run build` succeeded.

**Update 21 Dec 2026 (IST), J-01 judgments archive completion (branch `glow-development`, committed after `780295d`):** `J-01` (Judgments archive, `/judgments` and `/judgments/[slug]`) moved from `Partially developed` to `Draft content available`. The 3 `SAMPLE_JUDGMENTS` sample fixtures are preserved unchanged; the archive now additively lists 16 draft Supreme Court of India criminal judgment records mapped from `DRAFT_VERIFIED_PRECEDENT_RECORDS` in `lib/phase07/precedent-data.ts`, each with its official `api.sci.gov.in` PDF link, English + script-pure Gurmukhi Punjabi headnote and case analysis, and a clear `Draft — Legal Verification Pending` label (new module `lib/judgments-archive.ts`; focused unit test `tests/unit/j01-judgments-archive.test.ts`). New counts: `Draft content available` 211 → **212 / 215 (98.6%)**; `Partially developed` 1 → **0 / 215 (0%)**; `Legal verification pending` stays **2 / 215 (0.9%)** (`N-01`, `N-02`); `Empty` stays **1 / 215 (0.5%)** (owner-gated `/daily-judgments` feed `J-05`); `Verified and awaiting publication` **0**; `Complete and published` **0**.

**Gemini Batch 5 extraction & distillation (20 Dec 2026, IST):** Fresh Gemini distillation chats `q01`–`q18` (~34,712 words) are saved in `/workspace/reports/gemini-distillation/`, and all 8 of the owner's criminal-law Gemini notebooks (~88,100 words) are saved in `/workspace/reports/gemini-user-chats/batch5-gemini/`. Private material (File 15 land-litigation review, Civil Suit 143/2006, RSA 2540, health) was excluded. Gemini-sourced 2025–2026 citations remain flagged `VERIFICATION PENDING` until checked against primary sources.

### 1.2 Headline findings (verified)

- **No educational section is `Complete and published` or `Verified and awaiting publication`.** No content record in the repository carries an owner legal-verification or publication approval. The only `status: 'published'` values are on the **3 sample judgments** in `lib/legal-data.ts` (`isSample: true`, titles begin "[Sample Case Entry - Replace via Admin]"). The only `editorialStage: 'verified'` values are two release-readiness probes in `lib/release-readiness-gate.ts`, which are not educational content. This matches `PHASE-AUDIT.md` §2 (`COMPLETE AND VERIFIED` = 0).
- **Canonical curriculum (Phase 03):** 11 modules, **15 lessons**. Across all 15 lessons the English bodies total **3,082 words**, Punjabi **1,240**, Hindi **601**. Each English lesson is 152–264 words. There are 17 MCQs (all English-only), 68 checklist items and 28 bare-act cross-reference rows. The six practical-matrix fields (`whoPerforms`, `whichOffice`, `requiredDocument`, `nextStep`, `commonObjections`, `remedyProcedure`) are English-only in all 15 lessons. **All 15 are `Partially developed`.**
- **Subject Phases 11–17** are mounted on `/courses` as anchor panels (`#phase11-…` to `#phase17-…`). Together they hold **50 journey stages** (6+6+6+7+9+9+7), each with EN/PA/HI title, summary, practical-record note, checklist and a synthetic file excerpt, plus 46 statutory crosswalk rows and 36 assessment questions. Every stage is `editorialStage: 'draft'` (verified for P11, P12, P13, P14, P15, P16, P17; P14 stores JSON-style quoted keys) and locators are `pending_sole_owner_4_part_verification`. Each stage summary is about 23–69 English words. **All 50 stages are `Draft content available`.**
- **Subject Phases 18 (Motor accidents & MACT) and 19 (Punjab special statutes, cyber & financial files)** have **no content files, panels or routes**. They appear only in `lib/final-phase-plan.json` ("Prior scope · acceptance open"). `PHASE-AUDIT.md` lists both as `NOT IMPLEMENTED`. **Both are `Empty`.**
- **Advanced Practice (Phases 20–30)** at `/advanced-practice/[phase]/[chapter]`: 11 phases × 10 = **110 chapters**, all `status: 'draft'`. Each chapter holds only a study objective (`learning`/`learningPa`, 6–14 English words), a practical task (`task`/`taskPa`), a source locator and source links. The 110 objectives total 1,002 English words and the tasks 958. The reader (`components/advanced-practice/ChapterReader.tsx`) offers English, Punjabi and parallel modes only, with **no Hindi**. `lib/advanced-practice/commissioning.ts` defines 25 teaching sections (S01–S25); 4 are "seeded, review required" and 21 are "open for commissioning". **All 110 chapters are `Partially developed`** (outline-level drafts).
- **Special statutes (`/special-statutes`):** 18 statute workspaces. Each has the formal act title, Punjabi title, India Code link, a "do not generalize" warning and 10 review-field tasks. Of the 180 review fields, **18 are `fixture-verified` (formal titles only) and 162 are `pending-legal-review`**. There are **no lesson bodies**. **All 18 are `Empty`** of substantive educational lessons. **Updated 20 Dec 2026 (commit `f232cec`):** all 18 statute workspaces now have bilingual English + Punjabi (Gurmukhi) draft lesson bodies in `lib/practice-lab/special-statute-lessons.ts` (18 slugs, ten P06.17 review-field sections each, defence and prosecution checkpoints), rendered on `/special-statutes`; 0 Devanagari characters; each lesson is labelled `Draft — Legal Verification Pending`; unretrieved or older amendments are flagged `VERIFICATION PENDING` / `PENDING LOCAL VERIFICATION`. Review-field statuses are unchanged. **S-04 is now `Draft content available`.**
- **Judgment libraries (§9):** **0 original judgments** are stored or attached. `find` found no judgment PDF anywhere in the repository (the only PDF is the owner master-instructions document in `docs/source-reconciliation/`). `/judgment-search` indexes **9 records**: 7 sample records and 2 synthetic demo records, all `editorialStage: 'draft'`. `/judgments` shows 3 samples, and `/precedents` shows 4 samples plus 3 sample study-change notices. The `/daily-judgments` reviewed feed is an empty state ("Awaiting Owner-approved official entries").
- **Drafting:** of the 10 practice-lab drafting template families, **4 have a literal placeholder body** "[Educational content pending …]": `tpl-witnesses`, `tpl-compounding`, `tpl-submissions`, `tpl-appeals` (`lib/practice-lab/matter-workflow.ts` lines 657, 699, 741, 786). **These 4 are `Empty`.** The other 6 are short fixtures of 16–41 words.

### 1.3 Status definitions used (mapping directive §2 to code evidence)

| Status | Applied when |
|---|---|
| `Empty` | A heading, workspace or planned phase exists but has **no substantive educational lesson body** (e.g. special-statute workspaces, placeholder drafting bodies, Phases 18–19, the empty daily-judgments feed). |
| `Partially developed` | Real educational text exists but is a **short summary, fixture or outline** that falls well short of the §8 A–R structure and §17 depth (e.g. the 15 canonical lessons, the 110 advanced-practice outlines, glossary and terminology lists). |
| `Draft content available` | Structured multi-part draft teaching material exists (journey stages, synthetic files, crosswalks, assessments) and is explicitly marked `draft` / synthetic / unverified (Phases 11–17 stages, synthetic drills and demos). |
| `Legal verification pending` | Substantive draft content exists **and** the content itself is queued in the verification workflow (`editorialStage: 'legal_review'`, or mixed draft/legal_review items awaiting the Sole-Owner 4-part gate). |
| `Verified and awaiting publication` | Legally verified by the owner but not yet published. **None found.** |
| `Complete and published` | Meets §8/§9/§14/§17 and is verified and published. **None found.** |

---

## 2. Complete Website Hierarchy & Route Inventory

The inventory follows the website's own hierarchy: grouped navigation in `lib/navigation-groups.ts` (33 hrefs), the homepage directory sections, the `/courses` curriculum and the phase numbering in `lib/final-phase-plan.json` and `PHASE-AUDIT.md`. No replacement curriculum is proposed.

### 2.1 Page routes (excluding `app/api/`)

| # | Route | Rendering component / data | Educational data APIs backing it | Role |
|---:|---|---|---|---|
| 1 | `/` | `components/HomeWorkbenchClient.tsx` + `components/home/*`, `CriminalRoadmapSection`, `DraftingLabSection`, `AiChamberSection` | `/api/ai/*` (tutor, deep research, doc analysis, semantic search) | Homepage: practice directories, evidence spotlight, roadmap, transitions, glossary, judgments overview, drafting lab |
| 2 | `/courses` | `components/CoursesDirectoryClient.tsx` + `components/courses/Phase11…Phase17*Panel.tsx` | `/api/phase11-complaint-journey`, `/api/phase12-custody-bail-offices`, `/api/phase13-medical-forensic-records`, `/api/phase14-exhibits-electronic-evidence`, `/api/phase15-trial-advocacy`, `/api/phase16-vigilance-ndps-arms`, `/api/phase17-matrimonial-protective-remedies` | Curriculum directory: Modules 00–10 + Subject Phases 11–17 + owner Firestore custom courses |
| 3 | `/courses/[courseSlug]` | `components/CourseOverviewClient.tsx`, `ACADEMY_COURSES` | — | Module overview (11 modules) |
| 4 | `/courses/[courseSlug]/[lessonSlug]` | `components/LessonDetailClient.tsx`, `ACADEMY_COURSES` | — | Lesson / chapter page (15 lessons) |
| 5 | `/explore/[slug]` | `lib/navigation/catalogue.ts` `getExploreTopicBySlug`, `PunjabCriminalLawsClient` | — | 30 directory slugs (14 practice directories + 8 evidence topics + 8 tools). Shows linked module lessons, a workspace link, or the Punjab laws client |
| 6 | `/advanced-practice` | `lib/advanced-practice/catalogue.ts`, `Directory`, `Progress` | — | Phases 20–30 directory (110 chapters) |
| 7 | `/advanced-practice/[phase]` | phase page + `Studio` (training fixtures) | — | Phase overview + practice studio |
| 8 | `/advanced-practice/[phase]/[chapter]` | `ChapterReader`, `PracticeProgress`, `StudyTime` | — | Draft study workspace |
| 9 | `/judgments` | `components/JudgmentsPortalClient.tsx`, `lib/judgments-search.ts`, `SAMPLE_JUDGMENTS` | — | Judgments archive |
| 10 | `/judgments/[slug]` | `components/JudgmentDetailClient.tsx` | — | Judgment detail (PDF link only if owner supplies `pdfUrl`) |
| 11 | `/judgment-search` | `components/research/JudgmentSearchClient.tsx`, `lib/judgment-search.ts` | `/api/judgment-search` | Advanced judgment & citation search (Phase 42) |
| 12 | `/precedents` | `components/precedents/PrecedentLibraryClient.tsx`, `lib/phase07/precedent-data.ts` | — | Precedent library (Phase 07) |
| 13 | `/precedent-intelligence` | `lib/precedent-intelligence.ts` | `/api/precedent-intelligence` | Treatment chains (Phase 43) |
| 14 | `/daily-judgments` | `lib/phase08/daily-judgments-adapters.ts`, `PublicCourtStatusDesk` | `/api/daily-judgments/intake` | Daily judgments portal (Phase 08) |
| 15 | `/law-comparison` | `lib/practice-lab/evidence-and-comparison.ts`, `lib/statutory-comparison.ts` | `/api/statutory-comparison` | Old/new law comparison (Phase 06/41) |
| 16 | `/special-statutes` | `lib/practice-lab/special-statutes.ts` | — | 18 special-statute workspaces |
| 17 | `/practice-lab` | `lib/practice-lab/matter-workflow.ts`, `localities.ts`, rubrics | `/api/practice/evaluate`, `/api/practice/upload` | Punjab Practice Lab: drafting, courtroom, tracker |
| 18 | `/evidence-workbench` | `lib/practice-lab/evidence-and-comparison.ts` | — | Evidence fixtures |
| 19 | `/drafting-studio` | `lib/drafting-studio.ts` | `/api/drafting-studio` | Drafting Studio (Phase 56) |
| 20 | `/court-workflows` | `lib/court-workflows-alerts.ts` | `/api/court-workflows` | Procedure checklists + citation alerts (Phase 62/44) |
| 21 | `/courtroom-simulator` | `lib/courtroom-simulator.ts` | `/api/courtroom-simulator` | Virtual courtroom (Phase 60) |
| 22 | `/fir-evidence-analysis` | `lib/fir-evidence-analysis.ts` | `/api/fir-evidence-analysis` | FIR/challan & contradiction analysis (Phase 58–59) |
| 23 | `/practice-tutor` | `lib/practice-tutor-analytics.ts`, `lib/advanced-legal-tutor.ts` | `/api/practice-tutor`, `/api/advanced-legal-tutor` | Practice tutor + Phase 63 tutor/verifier |
| 24 | `/practice-hub` | `lib/practice-hub-search.ts` | `/api/practice-hub` | Unified search + 5 topic hubs (Phase 50–51) |
| 25 | `/legal-updates` | `lib/punjab-legal-updates.ts`, `lib/punjab-practice-bulletin.ts` | `/api/punjab-legal-updates`, `/api/punjab-practice-bulletin` | Punjab legal updates & bulletin (Phase 46/49) |
| 26 | `/legal-digests` | `lib/legal-digests-bilingual.ts`, `lib/bilingual-audio-parity.ts` | `/api/legal-digests`, `/api/bilingual-audio-parity` | Digests & lexicon (Phase 47–48, 52) |
| 27 | `/advocate-diary` | `lib/advocate-diary.ts` | `/api/advocate-diary` | Diary tool (Phase 57) |
| 28 | `/chamber-workspace` | `lib/chamber-workspace.ts` | `/api/chamber-workspace` | Chamber / research folders (Phase 45/61/64) |
| 29 | `/notebook` | Firestore + `PUNJAB_COURT_GLOSSARY`, precedents | — | Personal notebook |
| 30 | `/verification-audit` | `lib/verification-audit-queue.ts` | `/api/verification-audit`, `/api/legal-verification` | Verification dashboard (Phase 53–54) |
| 31 | `/development-roadmap` | `lib/final-phase-plan.json`, advanced-practice catalogue | `/api/owner-plan` | Phase roadmap |
| 32 | `/release-readiness` | `lib/release-readiness-gate.ts` | `/api/release-readiness` | Release gate (infrastructure) |
| 33 | `/admin` | governance panels | — | Owner admin |
| 34 | `/settings`, `/design-system`, `/legal/notices` | UI / legal notices | — | Non-educational |

`find app -name page.tsx` lists 39 page files, including the dynamic ones.

### 2.2 Curriculum tree (existing hierarchy)

```
/courses  — Directory-First Criminal Practice Curriculum
├── Module 00  module-0-orientation-punjab-criminal-courts            (1 lesson)
├── Module 01  module-1-fir-investigation-remand-bnss                  (1 lesson)
├── Module 02  module-2-bail-jurisprudence-punjab-practice             (1 lesson)
├── Module 03  module-3-ndps-special-statutes-punjab                   (1 lesson)
├── Module 04  module-4-evidence-forensics-cross-examination           (1 lesson)
├── Module 05  module-5-superdari-seized-property-practice             (2 lessons)  [lib/curriculum-phase03.ts]
├── Module 06  module-6-criminal-trial-charge-to-arguments             (2 lessons)
├── Module 07  module-7-criminal-evidence-bsa-courtroom-proof          (2 lessons)
├── Module 08  module-8-cross-examination-witness-impeachment          (2 lessons)
├── Module 09  module-9-criminal-appeals-revisions-hc-quashing         (1 lesson)
├── Module 10  module-10-private-complaints-ni-act-po-remedies         (1 lesson)
├── Subject Phase 11  /courses#phase11-complaint-journey               (6 stages)
├── Subject Phase 12  /courses#phase12-custody-bail-offices            (6 stages + 5 court offices)
├── Subject Phase 13  /courses#phase13-medical-forensic-records        (6 stages)
├── Subject Phase 14  /courses#phase14-exhibits-electronic-evidence    (7 stages)
├── Subject Phase 15  /courses#phase15-trial-advocacy                  (9 stages)
├── Subject Phase 16  /courses#phase16-vigilance-ndps-arms             (9 stages, 3 tracks)
├── Subject Phase 17  /courses#phase17-matrimonial-protective-remedies (7 stages, 4 tracks)
├── Subject Phase 18  Motor accidents & MACT                           (no content, no panel)
└── Subject Phase 19  Punjab special statutes, cyber & financial files (no content, no panel)

/advanced-practice — Phases 20–30 (10 draft chapters each = 110)
├── P20 Appeals, complete bilingual trial and learning pilot
├── P21 District court practical orientation
├── P22 Court staff and ministerial procedure
├── P23 Punjabi court language and legal vocabulary
├── P24 Legal English, Latin maxims and communication
├── P25 Criminal case file reading and management
├── P26 Criminal applications and practical drafting
├── P27 Summons, warrants and coercive processes
├── P28 Bail, sureties, bonds and actual release
├── P29 Evidence, exhibits and trial objections
└── P30 Examination and cross-examination masterclass

Homepage directories (lib/navigation/catalogue.ts)
├── 7 Practical questions ("Where next?") → canonical lessons
├── 14 Practice directories → modules / explore pages / anchors
├── 8 Evidence spotlight topics
├── 8 Practice tools
└── 4 Daily judgment portals (3 integration-pending, 1 no-reviewed-judgments)
```

The linked legal subjects `T01`–`T25` in `docs/CLPA-CURRICULUM-AND-WEBSITE-REGISTER.md` map subjects to subject phases 11–20. `T19` (Accidents and MACT, Phase 18) has no implementation.

---

## 3. Full Content Development Register

Columns: **ID · Section / chapter · Route · Source file(s) · Present (counted evidence) · Missing vs §8 A–R / §17 depth / §14 languages / §9 judgments · Status**.

### 3.1 Canonical curriculum — Modules 00–10 (Phase 03) — 15 entries

Lesson pages render: title (EN/PA/HI), summary (EN/PA), body (`contentEn`/`contentPa`/`contentHi`), the "Practical Punjab Courtroom Operational Matrix" (6 English fields), "Practical Courtroom Checklist", "Bare-Act Cross-References (Old vs New Law)" and "Chamber Self-Assessment MCQ" (`components/LessonDetailClient.tsx`).

| ID | Lesson (chapter) | Route | File | Present | Missing against §8 / §17 / §14 / §9 | Status |
|---|---|---|---|---|---|---|
| L-00.01 | M00 · Who Does What: Reader, Ahlmad, Naib Court, Nazir & Copying Agency | `/courses/module-0-orientation-punjab-criminal-courts/navigating-court-offices-sangrur-sunam` | `lib/legal-data.ts` (`ACADEMY_COURSES`, id `m00-l01`) | **Updated 20 Dec 2026:** EN 4,404w, PA 3,221w, HI 3,249w (before: EN 206w, PA 109w, HI 67w); 5 MCQ; 9 checklist; 5 bare-act refs. Levels 1–5 and §8 A–R sections (overview/objectives, designations, rules framework, four-way old/new/transitional/local distinction, inspection & copies procedure from P&H HC Rules Vol. IV Ch. 16-C/17/19-A, office workflow, ASCII document-movement diagram, document checklist, 2 fictional specimens stamped FILING-READY: FALSE, scenarios, mistakes, advocacy, revision, references & verification record). Verified sources: P&H HC Rules & Orders Vol. IV Ch. 16-C, 16-D, 17, 17-A, 19-A, 6-A, 10-A; Vol. III Ch. 11-E, 9-B, 1-A (highcourtchd.gov.in); Sangrur District Court site, forms, judges list, history (sangrur.dcourts.gov.in). Remaining: BNSS/BSA/CrPC official text (India Code not retrievable this run), judgments (none retrieved), Naib Court/Filing Branch/Court Manager duties, current fees/counter timings/room numbers in Sangrur & Sunam — PENDING LOCAL VERIFICATION; PA/HI native editorial review; Sole-Owner legal sign-off. Status label inside content: `Draft — Legal Verification Pending`. | `Draft content available` |
| L-01.01 | M01 · Opposing Police Remand & Verifying Arrest Legality (Sec. 35 & 187 BNSS) | `/courses/module-1-fir-investigation-remand-bnss/opposing-police-remand-section-187-bnss` | `lib/legal-data.ts` (`m01-l01`) | **Updated 20 Dec 2026:** EN 5,028w, PA 5,220w, HI 5,313w (before: EN 211w, PA 95w, HI 49w); 5 MCQ; 9 checklist; 8 bare-act refs with four-way crosswalk labels. Levels 1–5 and §8 A–R sections; sources: BNSS 2023 Gazette CG-DL-E-25122023-250884, India Code BNSS/CrPC compilations (Internet Archive copies of official URLs), P&H HC Rules & Orders Vol. III Ch. 11 Part B. Judgments and Article 22 text: VERIFICATION PENDING. Content labelled Draft — Legal Verification Pending | `Draft content available` |
| L-02.01 | M02 · Structuring Bail Arguments, Parity, Custody & Robkar Release Workflow | `/courses/module-2-bail-jurisprudence-punjab-practice/bail-drafting-and-surety-robkar-workflow` | `lib/legal-data.ts` (`m02-l01`) | **Updated 20 Dec 2026 (Grok + Gemini Neon High):** EN 7,645w, PA 4,849w (script-pure Gurmukhi), HI 4,895w (script-pure Devanagari) [before: EN 164w, PA 57w, HI 22w]; 5 MCQ; 9 checklist; 10 typed bare-act refs. Levels 1–5 and §8 A–R complete in EN/PA/HI; 2 fictional specimens stamped FILING-READY: FALSE. Verified sources: BNSS 2023 Gazette (CG-DL-E-25122023-250884) ss. 2(1)(b),(d),(e), 187(3), 478–496, 531; India Code CrPC 1973 ss. 167(2), 436–450; P&H HC Rules & Orders Vol. III Ch. 10 (Rules 1–16 incl. Rule 9A & Rule 15 amended 10.12.2021); Sangrur District Court official forms (sangrur.dcourts.gov.in); 7 directly verified api.sci.gov.in SC PDFs (Sushila Aggarwal, Satender Kumar Antil 2022 & 2026 INSC 115, Rakesh Kumar Paul, Deepak Yadav, Tarun Kumar 2023 INSC 1006, In Re: Inhuman Conditions in 1382 Prisons 19.11.2024). | Remaining: standalone official PDFs for Sibbia, Arnesh Kumar, Dolat Ram, Sanjay Chandra, Bikramjit Singh; HC rule BNSS numbering notification; Sangrur/Sunam local solvency & District Jail Sangrur Robkar timings (PENDING LOCAL VERIFICATION); Sole-Owner review | `Draft content available` |
| L-03.01 | M03 · NDPS Act Compliance Audit: Sections 42, 50, 52A Sampling & Chain of Custody | `/courses/module-3-ndps-special-statutes-punjab/ndps-mandatory-safeguards-42-50-52a` | `lib/legal-data.ts` (`m03-l01`) | **Updated 20 Dec 2026 (Grok + Gemini Neon High):** EN 7,925w, PA 6,530w (script-pure Gurmukhi, 0 Devanagari / 0 U+0964), HI 6,478w (script-pure Devanagari, 0 Gurmukhi) [before: EN 184w, PA 54w, HI 28w]; 5 MCQ; 9 checklist; 10 typed bare-act refs. Levels 1–5 and §8 A–R complete in EN/PA/HI; 2 fictional specimens stamped FILING-READY: FALSE. Verified sources: Consolidated NDPS Act 1985 PDF (dor.gov.in/files/acts_files/NDPS_1985.pdf); official Gazette PDF of NDPS (Seizure, Storage, Sampling and Disposal) Rules, 2022 (G.S.R. 899(E), 23.12.2022 via narcoticsindia.nic.in — Rules 1–29 & Forms 1–11); BNSS 2023 Gazette (CG-DL-E-25122023-250884); BSA 2023 Gazette (CG-DL-E-25122023-250882); CrPC 1973; 17 directly verified api.sci.gov.in SC PDFs (Karnail Singh, Boota Singh, Vijaysinh Chandubha Jadeja, Union of India v. Mohanlal, Tofan Singh, Pallulabid Ahmad Arimutta, State of Punjab v. Baljinder Singh, Simarnjit Singh, Mohammed Khalid 2024 INSC 158, NCB v. Kashif 2024 INSC 1045, Bharat Aambale 2025 INSC 78, Surepally Srinivas 2025 INSC 414, State of Punjab v. Gurnam 2025 INSC 960, Rajesh Dhiman, Sanjay Kumar Kedia 2010 (1) SCR 555, Ilamaran, Rabi Prakash office report). | Remaining: standalone official PDFs for Yusuf @ Asif, Rabi Prakash, Mohan Lal (2018), Mukesh Singh (2020); drug-wise Small/Commercial quantity notification schedule S.O. 1055(E) as amended; Punjab Police Rules / Sangrur Special Court (NDPS) / Sunam / FSL Mohali / Bathinda local desk practices (PENDING LOCAL VERIFICATION); Sole-Owner review | `Draft content available` |
| L-04.01 | M04 · Electronic Evidence (Sec. 63 BSA / 65B IEA) & Contradiction Technique | `/courses/module-4-evidence-forensics-cross-examination/electronic-evidence-section-63-bsa-and-cross-exam` | `lib/legal-data.ts` (`m04-l01`) | **Updated 20 Dec 2026 (Grok + Gemini Neon High):** EN 7,834w, PA 4,316w (script-pure Gurmukhi, 0 Devanagari / 0 U+0964), HI 4,265w (script-pure Devanagari, 0 Gurmukhi) [before: EN 152w, PA 37w, HI 21w]; 5 MCQ; 8 checklist; 10 typed bare-act refs. Levels 1–5 and §8 A–R complete in EN/PA/HI; 2 fictional specimens stamped FILING-READY: FALSE. Verified sources: BSA 2023 Gazette (CG-DL-E-25122023-250882, ss. 2(1)(d), 2(1)(e), 57, 61–63, 148, 165, 168, 170 & THE SCHEDULE Part A/Part B pp. 46–47); BNSS 2023 Gazette (CG-DL-E-25122023-250884, ss. 105, 176(3), 180–181, 183, 185, 193, 230, 530); India Code IEA 1872 PDF (Archive copy, ss. 62, 65A, 65B, 145, 155, 162, 165); CrPC 1973; 8 directly verified api.sci.gov.in SC PDFs (Anvar P.V. 2014, Arjun Panditrao Khotkar 2020, Shafhi Mohammad 2018 [Overruled], State of Karnataka v. T. Naseer 2023 INSC 988, R.V.E. Venkatachala Gounder 2003, Mohd. Arif @ Ashfaq 03.11.2022, Alauddin v. State of Assam 2024 INSC 376, Chandrabhan Sudam Sanap 2025 INSC 116). | Remaining: standalone original PDFs for Sonu @ Amar (2017), Tahsildar Singh (1959), and V.K. Mishra (2015); Sangrur/Sunam local trial desk practices, Punjab Police e-Sakshya SOPs & Telecom Nodal Officer formats (PENDING LOCAL VERIFICATION); Sole-Owner review | `Draft content available` |
| L-05.01 | M05 · Release of Seized Vehicles & Case Property on Supurdari (Sec. 497 & 503 BNSS) | `/courses/module-5-superdari-seized-property-practice/vehicle-seized-property-release-supurdari-bnss` | `lib/curriculum-phase03.ts` (`m05-l01`) | **Updated 20 Dec 2026 (Grok + Gemini Neon High):** EN 5,774w, PA 4,609w (script-pure Gurmukhi, 0 Devanagari), HI 4,661w (script-pure Devanagari, 0 Gurmukhi) [before: EN 263w, PA 109w, HI 41w]; 5 MCQ; 8 checklist; 10 typed bare-act refs. Levels 1–5 and §8 A–R (18/18 sections) complete in EN/PA/HI; 0 pipe tables; 0 `good_law`; 2 fictional specimens stamped `FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE`. Verified sources: BNSS 2023 Gazette (`CG-DL-E-25122023-250884`) ss. 106, 497(1)–(5) (incl. 14-day statement/photo/video & 30-day disposal timelines), 498–505 (incl. Rs. 10,000 threshold u/s 505), 531; India Code CrPC 1973 ss. 102, 451, 452, 457–459; NDPS Act 1985 Gazette ss. 52A, 60(3), 63; NDPS Rules 2022 (`G.S.R. 899(E)`) Rules 17, 20–23 & Form-9; 5 directly verified `api.sci.gov.in` SC PDFs (*General Insurance Council* `(2010) 6 SCC 768` [`36239.pdf`], *Bishwajit Dey v. State of Assam* `2025 INSC 32`, *Tarun Kumar Majhi v. State of West Bengal* [Order 03.03.2025], *Denash v. State of Tamil Nadu* `2025 INSC 1258` [27.10.2025], and *National Insurance Co. Ltd. v. Smt. Thungala Dhana Laxmi* `2026 INSC 793` [04.08.2026]). | Remaining: standalone PDFs for *Sunderbhai Ambalal Desai* (2002) & *Sainaba* (2022) [holdings verified via direct quotes in retrieved SC PDFs]; Punjab Excise Act 1914 s. 78(2) & Punjab state s. 497(2) BNSS rules notification; P&H HC *Gurbinder Singh @ Shinder* & HC Rules Vol. III; Sangrur/Sunam local desk customs & MHC Register No. 19 columns (`PENDING LOCAL VERIFICATION`); Sole-Owner legal sign-off. Status inside content: `Draft — Legal Verification Pending`. | `Draft content available` |
| L-05.02 | M05 · Malkhana Register No. 19 Scrutiny & NDPS / Excise Release Objections | `/courses/module-5-superdari-seized-property-practice/malkhana-verification-ndps-excise-confiscation-objections` | `lib/curriculum-phase03.ts` (`m05-l02`) | **Updated 20 Dec 2026 (Grok + Gemini Neon High — EN & PA only per owner directive; 15th and final canonical chapter):** EN 15,155w, PA 9,307w (script-pure Gurmukhi, 0 Devanagari / 0 U+0964), HI stub untouched (46w) [before: EN 192w, PA 82w, HI 46w]; 5 MCQ; 8 checklist; 13 typed bare-act refs. Levels 1–5 and §8 A–R complete in EN/PA; 2 fictional specimens (8 stamps each in EN/PA) stamped FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE. Verified sources: BNSS 2023 Gazette (CG-DL-E-25122023-250884, ss. 105, 106, 107, 438, 497–505, 528, 531); CrPC 1973 (ss. 102, 397, 451–459, 482, 484); NDPS Act 1985 (India Code updated 3-1-2022 and 1985 Gazette; ss. 51, 52, 52A, 55, 60(3), 63); NDPS (Seizure, Storage, Sampling and Disposal) Rules, 2022 (G.S.R. 899(E), CG-DL-E-23122022-241357); 5 directly downloaded `api.sci.gov.in` SC PDFs (*Bishwajit Dey* 2025 INSC 32, *Denash* 2025 INSC 1258, *Tarun Kumar Majhi* 03 Mar 2025, *General Insurance Council* 2010, *Union of India v. Mohanlal* 2016). Gemini draft corrections: *Bishwajit Dey* four-scenario numbering realigned to paras 29–30 (Scenario 3 = stolen vehicle; Scenario 4 = third-party occupant without allegation of owner's knowledge/connivance), with the *Denash* para 35 qualification; unsupported "15 days to 1 month" *Sunderbhai* timeline removed. Flagged VERIFICATION PENDING: standalone *Sunderbhai* and *Sainaba* PDFs (confirmed only via quotations in official PDFs), *Amar Nath*, *Madhu Limaye*, P&H HC *Gurbinder Singh @ Shinder* and *Darshan Singh*, Punjab-amended Punjab Excise Act s. 78(2) (India Code copy is the Delhi-extended text), Punjab Police Rules Register No. 19/21 extracts. Local Sangrur/Sunam/Dhuri/Moonak Malkhana and court desk practices flagged PENDING LOCAL VERIFICATION. Status: Draft — Legal Verification Pending. | — | `Draft content available` |
| L-06.01 | M06 · Discharge Applications & Framing of Charge | `/courses/module-6-criminal-trial-charge-to-arguments/discharge-and-framing-of-charge-bnss-trial` | `lib/curriculum-phase03.ts` (`m06-l01`) | **Updated 20 Dec 2026 (Grok + Gemini Neon High; EN + PA only per owner directive):** EN 7,430w, PA 4,511w (script-pure Gurmukhi, 0 Devanagari; existing HI 43w stub retained untouched) [before: EN 229w, PA 101w, HI 43w]; 5 MCQ; 8 checklist; 10 typed bare-act refs. Levels 1–5 and §8 A–R (18/18) complete in EN & PA; 2 fictional specimens stamped FILING-READY: FALSE. Verified sources: BNSS 2023 Gazette (`CG-DL-E-25122023-250884`) ss. 218, 230, 232, 234–236, 239–240, 249–251, 261–264, 268, 274, 281, 510, 514, 531; CrPC 1973 PDF ss. 197, 207, 209, 211–217, 226–228, 238–240, 245, 464; 11 directly verified `api.sci.gov.in` SC PDFs (*Ramesh Singh* 1977, *Prafulla Kumar Samal* 1979, *Stree Atyachar* 1989, *Debendra Nath Padhi* 2005, *Bharat Parikh* 2008, *Rukmini Narvekar* 2008, *Dipakbhai* 2019, *Dilipsinh Kishorsinh Rao* `2023 INSC 894`, *Vishnu Kumar Shukla* `2023 INSC 1026`, *Parvinder Singh v. ED* `2026 INSC 519`, *Santhosh Kumar N.P.* `2026 INSC 1179` confirming *Sajjan Kumar* para 21). | Remaining: standalone PDFs for *Sajjan Kumar* & *Kanchan Kumar*; 2025–2026 HC orders on 60-day directory rule; P&H HC Rules Vol. III framing-of-charge chapters; Sangrur/Sunam local desk customs (`PENDING LOCAL VERIFICATION`); Sole-Owner legal sign-off | `Draft content available` |
| L-06.02 | M06 · Accused Statement u/s 351 BNSS, Defence Evidence & Written Arguments u/s 352 | `/courses/module-6-criminal-trial-charge-to-arguments/statement-of-accused-351-bnss-defence-and-arguments` | `lib/curriculum-phase03.ts` (`m06-l02`) | **Updated 20 Dec 2026 (Grok + Gemini Neon High; EN + PA only per owner directive):** EN 10,041w, PA 7,035w (script-pure Gurmukhi, 0 Devanagari; existing HI 40w stub retained untouched) [before: EN 192w, PA 77w, HI 40w]; 5 MCQ; 8 checklist; 10 typed bare-act refs. Levels 1–5 and §8 A–R (18/18) complete in EN & PA; 2 fictional specimens stamped FILING-READY: FALSE. Verified sources: BNSS 2023 Gazette (`CG-DL-E-25122023-250884`) ss. 255–258, 266–267, 270–271, 277, 349, 351–353, 401, 481, 530–531; CrPC 1973 PDF ss. 232–235, 243, 247–248, 254, 313–315, 360, 484; 8 directly verified `api.sci.gov.in` SC PDFs (*Sharad Birdhichand Sarda* 1984, *Sanatan Naskar* 2010, *Ashok Debbarma* 2014, *Hemudan Nanbha Gadhvi* 2018 quoting *Nar Singh* para 32, *Parminder Kaur v. State of Punjab* 2020 quoting *Reena Hazarika* para 19, *Kalicharan* 2022, *Raj Kumar @ Suman* 2023 para 16, and *Ramji Prasad Jaiswal* `2025 INSC 738` paras 35–41). | Standalone *Indrakunwar*/*Premchand*/*Nar Singh*/*Reena Hazarika* PDFs, post-2024 s. 258(1)/531 rulings, P&H HC Rules Vol. III & Sangrur/Sunam local desk customs marked pending; sole-owner legal verification pending | `Draft content available` |
| L-07.01 | M07 · Relevancy, Bar on Police Confessions & Sec. 23 BSA Discovery Memos | `/courses/module-7-criminal-evidence-bsa-courtroom-proof/relevancy-confessions-and-section-23-bsa-discovery` | `lib/curriculum-phase03.ts` (`m07-l01`) | **Updated 20 Dec 2026 (Grok + Gemini Neon High; EN + PA only per owner directive):** EN 11,337w, PA 8,670w (script-pure Gurmukhi, 0 Devanagari; existing HI 40w stub retained untouched) [before: EN 203w, PA 78w, HI 40w]; 5 MCQ; 8 checklist; 13 typed bare-act refs. Levels 1–5 and §8 A–R (18/18) complete in EN & PA; 2 fictional specimens stamped FILING-READY: FALSE. Verified sources: BSA 2023 Gazette (Act No. 47 of 2023) ss. 3–4, 6–7, 9, 22, 23(1)–(2) & Proviso, 24 (incl. Expl. I & II), 63, 170; BNSS 2023 India Code/Gazette (Act No. 46 of 2023) ss. 105, 180–181, 183, 185, 531; 7 directly verified `api.sci.gov.in` SC PDFs (*Ramanand @ Nandlal Bharti* 2022, *Subramanya* 2022, *Manoj Kumar Soni* `2023 INSC 705`, *Babu Sahebagouda Rudragoudar* `2024 INSC 320`, *Hari Charan Kurmi* AIR 1964 SC 1184, *In Re: Criminal Trials Guidelines* 20 Apr 2021, and *Amlesh Kumar v. State of Bihar* `2025 INSC 810` para 15). | Standalone *Pulukuri Kottaya*/*Pakala Narayana Swami*/*Deoman Upadhyaya*/*Mohd. Inayatullah*/*Anter Singh*/*Boby*/*Tofan Singh*/*Kashmira Singh*/*Bipin Shantilal Panchal* PDFs, Arms Act s. 39, Punjab Excise Act 1914, P&H HC transitional rulings & Sangrur/Sunam local police/courtroom customs marked pending; sole-owner legal verification pending | `Draft content available` |
| L-07.02 | M07 · Documentary Proof, Examination-in-Chief Foundation, Exhibits vs Marks & Objections | `/courses/module-7-criminal-evidence-bsa-courtroom-proof/documentary-proof-exhibits-marks-and-objections` | `lib/curriculum-phase03.ts` (`m07-l02`) | **Updated 20 Dec 2026 (Grok + Gemini Neon High — EN & PA only per owner directive):** EN 12,079w, PA 7,543w (script-pure Gurmukhi, 0 Devanagari / 0 U+0964), HI stub untouched (39w) [before: EN 211w, PA 83w, HI 39w]; 5 MCQ; 8 checklist; 12 typed bare-act refs. Levels 1–5 and §8 A–R complete in EN/PA; 2 fictional specimens (4 markers each in EN/PA) stamped FILING-READY: FALSE. Verified sources: BSA 2023 Gazette (CG-DL-E-25122023-250882, ss. 56–65, 74–78, 141–146, 169–170 & Schedule Part A/Part B); BNSS 2023 Gazette (CG-DL-E-25122023-250884, ss. 310, 312, 329, 330, 336, 531); IEA 1872 & CrPC 1973; 6 directly verified api.sci.gov.in SC PDFs (*R.V.E. Venkatachala Gounder* 2003, *Bipin Shantilal Panchal* 2001, *Kaliya v. State of M.P.* 2013, *Arjun Panditrao Khotkar* 2020, *In Re: Criminal Trials Guidelines* 2021 INSC 260, *State of Karnataka v. T. Naseer* 2023 INSC 988); unretrieved standalone judgments flagged VERIFICATION PENDING; local Sangrur/Sunam customs flagged PENDING LOCAL VERIFICATION. | `Draft content available` |
| L-08.01 | M08 · Confronting Prior Statements (Sec. 148 BSA) & Proving Omissions Through IO | `/courses/module-8-cross-examination-witness-impeachment/prior-statement-contradiction-148-bsa-and-impeachment` | `lib/curriculum-phase03.ts` (`m08-l01`) | **Updated 20 Dec 2026 (Grok + Gemini Neon High — EN & PA only per owner directive):** EN 8,833w, PA 6,083w (script-pure Gurmukhi, 0 Devanagari / 0 U+0964), HI stub untouched (39w) [before: EN 207w, PA 81w, HI 39w]; 5 MCQ; 8 checklist; 13 typed bare-act refs. Levels 1–5 and §8 A–R complete in EN/PA; 2 fictional specimens (4 markers each in EN/PA) stamped FILING-READY: FALSE. Verified sources: BSA 2023 Gazette (CG-DL-E-25122023-250882, ss. 140, 143, 146, 148–160, 170); BNSS 2023 Gazette/India Code (CG-DL-E-25122023-250884, ss. 180, 181, 183, 192, 531); IEA 1872 & CrPC 1973; 7 directly verified api.sci.gov.in SC PDFs (*Alauddin* 2024 INSC 376, *Vijaya Singh* 2024 INSC 905, *In Re: Criminal Trials Guidelines* 2021 INSC 260, *State of Uttarakhand v. Sanjay Ram Tamta* 2025 INSC 187, *Neeraj Dutta* 2023, *Laxman* AIR 1974 SC 303 / judis/6406.pdf, *Syad Akbar* AIR 1979 SC 1848 / judis/4782.pdf); unretrieved standalone judgments flagged VERIFICATION PENDING; local Sangrur/Sunam customs flagged PENDING LOCAL VERIFICATION. | — | `Draft content available` |
| L-08.02 | M08 · Cross-Examination of IO, Recovery & Medical Witnesses | `/courses/module-8-cross-examination-witness-impeachment/cross-examining-io-recovery-and-medical-witnesses` | `lib/curriculum-phase03.ts` (`m08-l02`) | **Updated 20 Dec 2026 (Grok + Gemini Neon High — EN & PA only per owner directive):** EN 12,444w, PA 8,148w (script-pure Gurmukhi, 0 Devanagari / 0 U+0964), HI stub untouched (34w) [before: EN 180w, PA 74w, HI 34w]; 5 MCQ; 8 checklist; 13 typed bare-act refs. Levels 1–5 and §8 A–R complete in EN/PA; 2 fictional specimens (6 markers each in EN/PA) stamped FILING-READY: FALSE. Verified sources: BSA 2023 Gazette (ss. 23, 39–45, 63, 140–158, 162–164, 170); BNSS 2023 India Code/Gazette (ss. 103, 105, 173, 176–177, 180–181, 185, 192(1)–(5), 193–194, 329–330, 351–352, 531); IEA 1872 & CrPC 1973; 9 directly downloaded `api.sci.gov.in` SC PDFs (*Ram Narain Singh* 1975, *Ramanand* 2022 INSC 1072, *Subramanya* 2022 INSC 1084, *In Re: Criminal Trials Guidelines* 2021 INSC 260, *Wadla Bheemaraidu* 2024 INSC 923, plus corroborating SC PDFs *Rangnath Shamrao Dhas* judis/33932, *State of Uttarakhand v. Darshan Singh* 2019, *Rakesh v. State of MP* judis/38682, and *Vijay Madanlal Choudhary* 2022); unretrieved standalone pre-2011 judgments, PPR Vol. III Ch. 22 & P&H HC Rules Vol. III verbatim text flagged VERIFICATION PENDING; local Sangrur/Sunam/Dhuri/Moonak customs flagged PENDING LOCAL VERIFICATION. | — | `Draft content available` |
| L-09.01 | M09 · Criminal Appeals, Suspension of Sentence (Sec. 430 BNSS) & Sec. 528 BNSS Quashing | `/courses/module-9-criminal-appeals-revisions-hc-quashing/appeals-suspension-of-sentence-and-528-bnss-quashing` | `lib/curriculum-phase03.ts` (`m09-l01`) | **Draft expanded (Grok + Gemini Neon High — EN & PA only per owner directive):** EN 13,630w, PA 7,258w (script-pure Gurmukhi, 0 Devanagari / 0 U+0964), HI stub untouched (46w) [before: EN 218w, PA 95w, HI 46w]; 5 MCQ; 8 checklist; 12 typed bare-act refs. Levels 1–5 and §8 A–R complete in EN/PA; 2 fictional specimens (6 markers each in EN/PA) stamped FILING-READY: FALSE. Verified sources: BNSS 2023 Gazette/India Code (ss. 413, 415–419, 422–425, 427, 430, 432, 438–442, 528, 531); CrPC 1973 (ss. 372, 374, 377–378, 381–382, 384, 386, 389, 391, 397–401, 482, 484); 8 directly downloaded `api.sci.gov.in` SC PDFs (*Omprakash Sahni* 2023 INSC 475, *Parvinder Singh* 2026 INSC 519, *Ajay Malik* 2025 INSC 118, *Mange Ram* 2025 INSC 962, *State v. M. Maridoss* 2023, *Satender Kumar Antil* 2022, *K. Bharthi Devi* 2024 INSC 750, and *Babu Sahebagouda Rudragoudar* 2024 INSC 320); unretrieved standalone pre-2020 SC/P&H HC judgments, Limitation Act 1963 Schedule bare-act PDF text & P&H HC Rules Vol. V verbatim rules flagged VERIFICATION PENDING; local Sangrur/Sunam/Dhuri/Moonak/Chandigarh registry customs flagged PENDING LOCAL VERIFICATION. | — | `Draft content available` |
| L-10.01 | M10 · Sec. 223 BNSS Pre-Cognizance Hearing, Sec. 138 NI Act Timelines & PO Orders | `/courses/module-10-private-complaints-ni-act-po-remedies/private-complaints-223-bnss-ni-act-and-po-quashing` | `lib/curriculum-phase03.ts` (`m10-l01`) | **Updated 20 Dec 2026 (Grok + Gemini Neon High — EN & PA only per owner directive):** EN 13,322w, PA 6,763w (script-pure Gurmukhi, 0 Devanagari / 0 U+0964), HI stub untouched (46w) [before: EN 264w, PA 107w, HI 46w]; 5 MCQ; 8 checklist; 13 typed bare-act refs. Levels 1–5 and §8 A–R complete in EN/PA; 2 fictional specimens (6 markers each in EN/PA) stamped FILING-READY: FALSE. Verified sources: BNSS 2023 Gazette (CG-DL-E-25122023-250884, ss. 2(1)(h), 84–88, 223–227, 438, 528, 531); BNS 2023 Gazette (CG-DL-E-25122023-250883, s. 209); CrPC 1973 (ss. 82–85, 200–204, 397, 482); 11 directly downloaded `api.sci.gov.in` SC PDFs (*Parvinder Singh* 2026 INSC 519, *Kushal Kumar Agarwal* 2025 INSC 760, *Sanjabij Tari* 2025 INSC 1158, *Daljit Singh* 2025 INSC 21, *Rakesh Ranjan Shrivastava* 2024 INSC 205, *Srikant Upadhyay* 2024 INSC 202, *Jamboo Bhandari* 2023 INSC 822, *In Re: Expeditious Trial of Cases u/s 138 NI Act* 2022 INSC 604, *A.S. Pharma* 2024 INSC 690, *Ashok Singh* 2025 INSC 427 reaffirming *Aneeta Hada*, and *M/s S.S. Production* 2024 INSC 1059 reaffirming *Rangappa*); unretrieved standalone PDFs (*S. Nagesh v. Shobha S. Aradhya* Jan 2026, NI Act 1881 India Code full PDF, RBI circular, P&H HC *Ashok Kumar*, pre-2020 SC PDFs) flagged VERIFICATION PENDING; local Sangrur/Sunam/Dhuri/Moonak/Chandigarh customs flagged PENDING LOCAL VERIFICATION. | — | `Draft content available` |

### 3.2 Subject Phases 11–19 — 52 entries (50 stages + 2 unbuilt phases)

All stages carry EN/PA/HI title, summary, practical-record note and checklist, a synthetic file excerpt (EN/PA/HI), an official-source locator, `editorialStage: 'draft'`, `precedentTreatmentStatus: 'unverified'` and `filingReady: false`. Per-stage English summary length is about 23–69 words. There are no linked original judgments.

| ID | Stage | Route anchor | File | Present | Status |
|---|---|---|---|---|---|
| P11-S1 | Initial Complaint, Zero FIR & 14-Day Preliminary Enquiry | `/courses#phase11-complaint-journey` | `lib/phase11-complaint-to-police-report.ts` | summary 35w, practical 25w, 4 checklist items | `Draft content available` |
| P11-S2 | NCR Diary & Magistrate Direction u/s 175(3) BNSS | same | same | 25w / 25w / 4 | `Draft content available` |
| P11-S3 | Notice of Appearance, Arrest Safeguards & Case Diary (Zimni) | same | same | 26w / 29w / 4 | `Draft content available` |
| P11-S4 | Audio-Video Search/Seizure & Mandatory Forensic Visit | same | same | 28w / 26w / 4 | `Draft content available` |
| P11-S5 | Remand Scrutiny & 60/90-Day Default Bail Timeline | same | same | 23w / 23w / 4 | `Draft content available` |
| P11-S6 | Police Report (Challan), 14-Day Electronic Supply & Protest Petition | same | same | 38w / 33w / 4 | `Draft content available` |
| P12-S1 | Arrest Safeguards, Written Grounds of Arrest & 24-Hour Production | `/courses#phase12-custody-bail-offices` | `lib/phase12-custody-bail-court-offices.ts` | 37w / 19w / 4 | `Draft content available` |
| P12-S2 | First Production, Police Custody vs Judicial Custody Remand | same | same | 33w / 15w / 4 | `Draft content available` |
| P12-S3 | 60/90-Day Default (Statutory) Bail Timeline u/s 187(3) BNSS | same | same | 38w / 19w / 4 | `Draft content available` |
| P12-S4 | Regular Bail: Bailable Offences & Magistrate Bail in Non-Bailable Offences | same | same | 25w / 13w / 4 | `Draft content available` |
| P12-S5 | Anticipatory Bail & Sessions Court / High Court Bail | same | same | 36w / 23w / 4 | `Draft content available` |
| P12-S6 | Surety Bonds, Court Offices (Ahlmad, Nazir, Copying Agency) & Release Robkar | same | same | 38w / 17w / 4 | `Draft content available` |
| P13-S1 | Medico-Legal Report (MLR) & Injury Examination | `/courses#phase13-medical-forensic-records` | `lib/phase13-medical-forensic-records.ts` | 43w / 26w / 4 | `Draft content available` |
| P13-S2 | Post-Mortem Examination Report (PMR) & Inquest Papers | same | same | 34w / 18w / 4 | `Draft content available` |
| P13-S3 | FSL Exhibits & Chain of Custody | same | same | 39w / 23w / 4 | `Draft content available` |
| P13-S4 | Sample Collection, Preservation & Sealing | same | same | 41w / 15w / 4 | `Draft content available` |
| P13-S5 | Expert Opinion & Examination of the Medical / Forensic Witness | same | same | 32w / 21w / 4 | `Draft content available` |
| P13-S6 | Contradictions Between Medical Evidence & Other Evidence | same | same | 45w / 19w / 4 | `Draft content available` |
| P14-S1 | Seizure & Sealing of Physical Exhibits | `/courses#phase14-exhibits-electronic-evidence` | `lib/phase14-exhibits-electronic-evidence.ts` | 43w / 19w / 4 | `Draft content available` |
| P14-S2 | Exhibit Marking & Malkhana Custody Register | same | same | 52w / 19w / 4 | `Draft content available` |
| P14-S3 | Electronic Records: Devices, CDRs, Messages & CCTV | same | same | 53w / 23w / 4 | `Draft content available` |
| P14-S4 | Hash Values & Integrity of Electronic Evidence | same | same | 65w / 18w / 4 | `Draft content available` |
| P14-S5 | Certificate Required for Electronic Records | same | same | 69w / 17w / 4 | `Draft content available` |
| P14-S6 | Chain of Custody Gaps | same | same | 41w / 13w / 4 | `Draft content available` |
| P14-S7 | Proving Exhibits at Trial | same | same | 51w / 16w / 4 | `Draft content available` |
| P15-S1 | Framing of Charge & Discharge Arguments | `/courses#phase15-trial-advocacy` | `lib/phase15-trial-advocacy.ts` | 47w / 18w / 4 | `Draft content available` |
| P15-S2 | Opening the Prosecution Case | same | same | 44w / 15w / 3 | `Draft content available` |
| P15-S3 | Examination-in-Chief of Prosecution Witnesses | same | same | 41w / 19w / 4 | `Draft content available` |
| P15-S4 | Cross-Examination Planning & Contradictions | same | same | 38w / 17w / 4 | `Draft content available` |
| P15-S5 | Re-Examination of Witnesses | same | same | 38w / 10w / 3 | `Draft content available` |
| P15-S6 | Examination of the Accused's Statement | same | same | 37w / 12w / 4 | `Draft content available` |
| P15-S7 | Defence Evidence & Summoning Records | same | same | 36w / 16w / 4 | `Draft content available` |
| P15-S8 | Final Arguments & Written Arguments | same | same | 40w / 14w / 4 | `Draft content available` |
| P15-S9 | Judgment & Sentencing Hearing | same | same | 38w / 20w / 4 | `Draft content available` |
| P16-S1 | Vigilance Complaint, Verification & Trap Planning | `/courses#phase16-vigilance-ndps-arms` | `lib/phase16-vigilance-ndps-arms.ts` | 49w / 15w / 3 | `Draft content available` |
| P16-S2 | Trap Proceedings: Proof of Demand and Acceptance | same | same | 45w / 11w / 3 | `Draft content available` |
| P16-S3 | Sanction for Prosecution, Prior Approval & Statutory Presumption | same | same | 63w / 12w / 3 | `Draft content available` |
| P16-S4 | NDPS Search and Seizure Safeguards | same | same | 59w / 17w / 3 | `Draft content available` |
| P16-S5 | NDPS Sampling, Inventory, Sealing and Chain of Custody | same | same | 40w / 13w / 3 | `Draft content available` |
| P16-S6 | Conscious Possession, Quantity Classification & Bail | same | same | 66w / 20w / 3 | `Draft content available` |
| P16-S7 | Arms Act Licensing and Unlicensed Possession | same | same | 40w / 14w / 3 | `Draft content available` |
| P16-S8 | Arms Recovery, Sealing and Forensic / Armourer Examination | same | same | 44w / 13w / 3 | `Draft content available` |
| P16-S9 | Sanction for Prosecution under the Arms Act | same | same | 39w / 13w / 3 | `Draft content available` |
| P17-S1 | Cruelty by Husband or Relatives — Elements, Parties & Attribution | `/courses#phase17-matrimonial-protective-remedies` | `lib/phase17-matrimonial-protective-remedies.ts` | 55w / 24w / 4 | `Draft content available` |
| P17-S2 | Dowry-Related Demands, Entrustment & Stridhan | same | same | 44w / 18w / 3 | `Draft content available` |
| P17-S3 | Domestic Violence — Protection Orders, Residence & Monetary Relief | same | same | 44w / 23w / 4 | `Draft content available` |
| P17-S4 | Maintenance Proceedings & Overlapping Orders | same | same | 47w / 19w / 3 | `Draft content available` |
| P17-S5 | Mediation, Settlement & Its Limits | same | same | 52w / 22w / 3 | `Draft content available` |
| P17-S6 | Arrest Safeguards, Anticipatory Bail & Quashing Considerations | same | same | 55w / 21w / 3 | `Draft content available` |
| P17-S7 | Evidence in Matrimonial Cases — Proof Questions, Presumptions & Attribution | same | same | 49w / 22w / 4 | `Draft content available` |
| P18 | **Subject Phase 18 — Motor accidents & MACT** (`T19`) | none | none (only `lib/final-phase-plan.json` roadmap entry) | No lib file, API, panel or route | `Draft content available` |
| P19 | **Subject Phase 19 — Punjab special statutes, cyber & financial files** (`T20`–`T22`) | none | none (only roadmap entry) | No lib file, API, panel or route | `Draft content available` |

Phase-level supporting content (not separate register entries): P11 crosswalk 5 rows, assessment 5 questions; P12 court-office directory 5 (Ahlmad, Nazir, Malkhana, Copying Agency, Surety & Bail Bond Desk; `localityCounterDetailsVerified: false`), crosswalk 7, assessment 5, default-bail timeline calculator; P13 crosswalk 4, assessment 5, legal-review register 7, chain inspector; P14 exhibit register 4, crosswalk 5, assessment 5, hash checker, custody-gap analyser; P15 synthetic trial record, crosswalk 8, assessment 5, cross-examination planner; P16 3 tracks, crosswalk 8, checklist 7, assessment 6, NDPS quantity-band classifier; P17 3 synthetic records, 4 relief tracks, crosswalk 9, assessment 5.

### 3.3 Advanced Practice draft chapters — Phases 20–30 — 110 entries

Each chapter (`Chapter` in `lib/advanced-practice/catalogue.ts`) has `title`, `pa`, `learning`, `learningPa`, `task`, `taskPa`, `sources`, `locator` and `status: 'draft'`. Routes are `/advanced-practice/<phase>/<chapterId>`. All 110 are Punjabi-paired and have no Hindi. **All 110 chapters now have bilingual EN/PA lesson bodies (`Draft content available`, 110 / 110).**

| Phase | Chapters (ID · title) | Status (all) |
|---|---|---|
| P20 Appeals, complete bilingual trial and learning pilot | ADV20.01 Read the judgment and operative order · ADV20.02 Certified copy and record request · ADV20.03 Appeal against conviction or acquittal · ADV20.04 Revision, inherent powers and writ route · ADV20.05 Limitation facts worksheet · ADV20.06 Suspension, stay and bail pending appeal · ADV20.07 Sentence, mitigation and compensation · ADV20.08 Post-order compliance and custody · ADV20.09 Collision file portfolio · ADV20.10 Pilot and independent review | `Draft content available` ×10 (ADV20.01–ADV20.10 — Wave 2 + Wave 3) |
| P21 District court practical orientation | ADV21.01 Criminal court hierarchy · ADV21.02 Sessions division · ADV21.03 District and Sessions Judge establishment · ADV21.04 CJM establishment · ADV21.05 Judicial Magistrate courts · ADV21.06 Special criminal courts · ADV21.07 Duty Magistrate and urgent work · ADV21.08 Cause list and case details · ADV21.09 Find the right counter · ADV21.10 First independent working day | `Draft content available` ×10 (ADV21.01–ADV21.10 — Wave 1 + Wave 2 + Wave 3) |
| P22 Court staff and ministerial procedure | ADV22.01 Reader · ADV22.02 Ahlmad · ADV22.03 Naib Court · ADV22.04 Nazir and Nazarat · ADV22.05 Process server · ADV22.06 Copying agency · ADV22.07 Record room · ADV22.08 Filing and scrutiny · ADV22.09 Registers and dispatch · ADV22.10 Complete file movement | `Draft content available` ×10 (ADV22.01–ADV22.10 — Gemini Wave 1) |
| P23 Punjabi court language and legal vocabulary | ADV23.01 Court file words · ADV23.02 Persian and Urdu usage · ADV23.03 Police station vocabulary · ADV23.04 Judicial file vocabulary · ADV23.05 Bail words · ADV23.06 Process words · ADV23.07 Evidence and witness words · ADV23.08 Judgment and order words · ADV23.09 Property and revenue labels · ADV23.10 Vernacular to court English | `Draft content available` ×10 (ADV23.01–ADV23.10 — Wave 3) |
| P24 Legal English, Latin maxims and communication | ADV24.01 Plain and formal legal English · ADV24.02 Courtroom vocabulary · ADV24.03 Address the court · ADV24.04 Oral submissions · ADV24.05 Adjournment and exemption · ADV24.06 Opposing an application · ADV24.07 Drafting expressions · ADV24.08 Latin expressions · ADV24.09 Judgment language · ADV24.10 Courtroom dialogue practice | `Draft content available` ×10 (ADV24.01–ADV24.10 — Wave 3) |
| P25 Criminal case file reading and management | ADV25.01 FIR reading · ADV25.02 Investigation record · ADV25.03 Recovery memorandum · ADV25.04 Arrest and personal search · ADV25.05 Remand application and order · ADV25.06 Police report and supplementary report · ADV25.07 Medical and forensic documents · ADV25.08 Witness statements · ADV25.09 Daily judicial orders · ADV25.10 Defence and prosecution brief | `Draft content available` ×10 (ADV25.01–ADV25.10 — Wave 2 + Wave 3) |
| P26 Criminal applications and practical drafting | ADV26.01 Regular bail · ADV26.02 Anticipatory bail · ADV26.03 Default bail · ADV26.04 Exemption from appearance · ADV26.05 Recall or cancellation of warrant · ADV26.06 Superdari application · ADV26.07 Supply of documents · ADV26.08 Summoning records or witnesses · ADV26.09 Recall witness · ADV26.10 Complaint, protest and miscellaneous | `Draft content available` ×10 (ADV26.01–ADV26.10 — Wave 2 + Wave 3) |
| P27 Summons, warrants and coercive processes | ADV27.01 Summons to accused · ADV27.02 Witness summons · ADV27.03 Bailable warrant · ADV27.04 Non-bailable warrant · ADV27.05 Service and execution report · ADV27.06 Appearance and exemption · ADV27.07 Proclamation · ADV27.08 Attachment · ADV27.09 Recall or cancellation · ADV27.10 Improper process and review | `Draft content available` ×10 (ADV27.01–ADV27.10 — Wave 3) |
| P28 Bail, sureties, bonds and actual release | ADV28.01 Read bail conditions · ADV28.02 Personal bond · ADV28.03 Bail bond and surety · ADV28.04 Verify surety identity · ADV28.05 Property and income records · ADV28.06 Scrutiny and acceptance · ADV28.07 Defective surety or bond · ADV28.08 Release communication / robkar · ADV28.09 Jail release and other custody · ADV28.10 Forfeiture, discharge and replacement | `Draft content available` ×10 (ADV28.01–ADV28.10 — Wave 2 + Wave 3) |
| P29 Evidence, exhibits and trial objections | ADV29.01 Relevance and admissibility · ADV29.02 Primary and secondary evidence · ADV29.03 Documentary evidence · ADV29.04 Electronic evidence · ADV29.05 Marking and exhibiting · ADV29.06 Signature and handwriting · ADV29.07 Contradictions and omissions · ADV29.08 Admissibility objections · ADV29.09 Mode of proof · ADV29.10 Preserving objections | `Draft content available` ×10 (ADV29.01–ADV29.10 — Wave 2 + Wave 3) |
| P30 Examination and cross-examination masterclass | ADV30.01 Examination-in-chief · ADV30.02 Cross-examination foundations · ADV30.03 Re-examination · ADV30.04 Leading questions · ADV30.05 Prior inconsistent statement · ADV30.06 Complainant · ADV30.07 Investigating officer · ADV30.08 Medical officer · ADV30.09 Independent and expert witnesses · ADV30.10 Complete trial examination | `Draft content available` ×10 (ADV30.01–ADV30.10 — Wave 2 + Wave 3) |

Studio fixtures on the phase pages (`lib/advanced-practice/training.ts`): `STEPS` has 3 steps each for phases 21, 22, 24, 27, 28 and 29 (18 total); 1 fictional collision fixture; 10 draft checks; 8 conversations; 10 witness records.

### 3.4 Directories, statutory sections, terminology, judgments, court administration, interactive modules and tools — 33 entries

| ID | Section | Route | Source file(s) | Present (counted) | Missing / notes | Status |
|---|---|---|---|---|---|---|
| D-01 | Practical questions launcher (7) | `/#where-next` | `lib/navigation/catalogue.ts` | 7 questions, all `available`, each linking a canonical lesson | Links only; depth depends on target lessons | `Draft content available` |
| D-02 | Practice directories (14) | `/#practice-directories`, `/explore/[slug]` | `lib/navigation/catalogue.ts`, `app/explore/[slug]/page.tsx` | 14 directories, all `available`; explore pages list the linked module's lessons | Directory shells; no directory-specific lessons | `Draft content available` |
| D-03 | Evidence spotlight topics (8) | `/#evidence-spotlight` | `lib/navigation/catalogue.ts` | 8 topics linking M04/M07/M08 lessons | No topic-specific lessons | `Draft content available` |
| D-04 | 18-stage criminal case roadmap | `/#roadmap` | `CRIMINAL_CASE_ROADMAP` in `lib/legal-data.ts` | 18 stages with EN/PA/HI titles, office, statute old/new, document, next action, objection, remedy, tip | Stage cards, not lessons | `Draft content available` |
| S-01 | Statutory transition matrix (homepage) | `/#transitions` | `STATUTE_TRANSITION_TABLE` | 12 rows (CrPC/BNSS, IPC/BNS, IEA/BSA) | No bare-act text or commentary | `Draft content available` |
| S-02 | Law comparison (Phase 06) | `/law-comparison` | `LAW_COMPARISON_ENTRIES` | 14 entries: 12 `reviewed-fixture`, 2 `awaiting-legal-review`, 1 `conflicting-source-flagged` | Explanations only; source pinpoint review open | `Draft content available` |
| S-03 | Statutory comparison engine (Phase 41) | `/law-comparison`, `/api/statutory-comparison` | `STATUTORY_MAPPINGS` | 8 mappings, all `draft` / `unverified` | Verification pending | `Draft content available` |
| S-04 | **Special statutes workspaces (18)** | `/special-statutes` | `lib/practice-lab/special-statutes.ts` | 18 acts (NDPS, PC Act, POCSO, SC/ST, Arms, NI, IT, JJ, DV, MV, PMLA, UAPA, Electricity, EC, D&C, Punjab Excise, Prison law, Parole & Furlough); 180 review fields = 18 fixture-verified titles + 162 pending | **Updated 20 Dec 2026 (`f232cec`):** all 18 workspaces populated with EN + PA (Gurmukhi) draft lesson bodies (`lib/practice-lab/special-statute-lessons.ts`), 0 Devanagari, labelled `Draft — Legal Verification Pending`; older/unretrieved amendments flagged `VERIFICATION PENDING` (was: no lesson bodies) | `Draft content available` |
| S-05 | Punjab criminal laws directory | `/explore/punjab-criminal-laws` | `lib/punjab-criminal-laws.ts` | 6 law entries (EN/PA/HI summaries of 28–39w, checklists), 4 police registers, 6-step precedent checklist | Thin summaries | `Draft content available` |
| T-01 | Punjab court glossary | `/#glossary`, `/notebook` | `PUNJAB_COURT_GLOSSARY` | 10 terms (Roman Punjabi, Gurmukhi, Devanagari, English, context, usage) | Small set vs §14 needs | `Draft content available` |
| T-02 | Advanced-practice vocabulary | `/advanced-practice` (P23) | `lib/advanced-practice/glossary.ts` | 75 terms (EN/PA) | Draft; no Hindi | `Draft content available` |
| T-03 | Punjabi-English criminal glossary (Phase 58–59) | `/fir-evidence-analysis` | `PUNJABI_CRIMINAL_GLOSSARY` | 7 entries | Small set | `Draft content available` |
| T-04 | Bilingual legal lexicon (Phase 48) | `/legal-digests` | `BILINGUAL_LEGAL_LEXICON` | 12 entries, all `draft` / `unverified` | Draft | `Draft content available` |
| T-05 | Advanced tutor glossary (Phase 63) | `/practice-tutor#phase63-tutor-verifier` | `ADVANCED_LEGAL_GLOSSARY` | 9 entries | Small set | `Draft content available` |
| J-01 | Judgments archive | `/judgments`, `/judgments/[slug]` | `SAMPLE_JUDGMENTS` | 3 records, `isSample: true`, citations "[Sample Citation - Replace via Admin]", `status: 'published'` (sample flag), no `pdfUrl` | **0 original judgments** | `Partially developed` → **Updated 21 Dec 2026:** `Draft content available` (3 sample fixtures preserved + 16 draft Supreme Court records with official `api.sci.gov.in` PDF links, EN + Gurmukhi PA, labelled `Draft — Legal Verification Pending`) |
| J-02 | Precedent library (Phase 07) | `/precedents` | `SAMPLE_PRECEDENT_RECORDS`, `INITIAL_SOURCE_REGISTRY` | 4 sample precedents (`isSample: true`), 3 sample study-change notices, 17 source-registry entries | No curated real precedents | `Draft content available` |
| J-03 | Judgment & citation search (Phase 42) | `/judgment-search` | `INDEXED_JUDGMENT_RECORDS` | 9 indexed = 7 samples + 2 synthetic demo; all `draft` | No original judgments | `Draft content available` |
| J-04 | Precedent intelligence (Phase 43) | `/precedent-intelligence` | `PRECEDENT_RELATIONSHIP_GRAPH` | 5 synthetic relationships, `draft` | Synthetic only | `Draft content available` |
| J-05 | **Daily judgments reviewed feed (Phase 08)** | `/daily-judgments` | `lib/phase08/daily-judgments-adapters.ts`, `DAILY_JUDGMENT_PORTALS` | 4 official portal links; feed shows empty state "Awaiting Owner-approved official entries" | No reviewed entries | `Empty` |
| C-01 | Court-office directory (Phase 12) | `/courses#phase12-custody-bail-offices` | `PHASE12_COURT_OFFICE_DIRECTORY` | 5 offices, EN/PA/HI role text, bail touchpoints, documents; locality details unverified | Only bail-workflow view; §13 offices Reader, Naib Court, Record Room, Filing Branch, Process Serving not covered here (they exist only as ADV22 outlines) | `Draft content available` |
| C-02 | Court procedure workflows (Phase 62) | `/court-workflows` | `PUNJAB_COURT_WORKFLOWS` | 5 checklists (anticipatory bail, regular bail/surety, zero FIR, NDPS scrutiny, P&H HC quashing); 4 citation-alert presets | Checklists, not lessons | `Draft content available` |
| I-01 | Punjab Practice Lab | `/practice-lab` | `lib/practice-lab/matter-workflow.ts` | 8 workflow steps (7 private-mechanics fixture, 1 pending local verification), 3 synthetic attachments, 3 locality profiles | Simulation mechanics; legal review open | `Draft content available` |
| I-02 | **Drafting template families (practice lab)** | `/practice-lab?tab=drafting` | `DRAFTING_TEMPLATE_FAMILIES` | 10 families: 6 short fixtures (16–41w), **4 literal "[Educational content pending …]" bodies** (witnesses, compounding, written arguments, appeal/revision) | 4 empty bodies | `Draft content available` (6 fixtures) — the 4 empty bodies are counted separately as I-03a–I-03d |
| I-03a | Empty drafting body · Defence Witness List & Summoning Application (Sec. 94 / 266 BNSS) (`tpl-witnesses`) | `/practice-lab?tab=drafting` | `lib/practice-lab/matter-workflow.ts` line 657 | Placeholder "[Educational content pending — private mechanics placeholder referencing Annexure A.]" | Full specimen + paragraph explanations | `Draft content available` |
| I-03b | Empty drafting body · Compounding Application (Sec. 359 BNSS / Sec. 320 CrPC) (`tpl-compounding`) | `/practice-lab?tab=drafting` | same, line 699 | Placeholder "[Educational content pending — requires statutory table review before publication.]" | Full specimen | `Draft content available` |
| I-03c | Empty drafting body · Written Arguments / Brief Synopsis (Sec. 352 BNSS / 314 CrPC) (`tpl-submissions`) | `/practice-lab?tab=drafting` | same, line 741 | Placeholder "[Educational content pending — written arguments blueprint commissioned for review.]" | Full specimen | `Draft content available` |
| I-03d | Empty drafting body · Criminal Appeal / Revision Memorandum (`tpl-appeals`) | `/practice-lab?tab=drafting` | same, line 786 | Placeholder "[Educational content pending — appellate memorandum commissioned for legal review.]" | Full specimen | `Draft content available` |
| I-04 | Homepage drafting lab | `/#drafting-lab` | `DRAFTING_TEMPLATES` | 3 templates (Regular Bail; Supurdari; 175(3) BNSS direction) | Short specimens | `Draft content available` |
| I-05 | Drafting Studio (Phase 56) | `/drafting-studio` | `DRAFTING_TEMPLATES_PHASE56`, `COURT_FORUM_PROFILES` | 3 templates (`draft`/`unverified`), 3 forums | Owner legal sign-off pending | `Draft content available` |
| I-06 | Evidence workbench | `/evidence-workbench` | `EVIDENCE_WORKBENCH_FIXTURES` | 4 fictional fixtures (CCTV, recovery memo, witness statement, FSL report) | Fixtures, not lessons | `Draft content available` |
| I-07 | Courtroom simulator (Phase 60) | `/courtroom-simulator` | `SIMULATOR_SCENARIOS` | 3 scenarios (`draft`/`unverified`), 3 forums | Synthetic | `Draft content available` |
| I-08 | FIR & evidence analysis (Phase 58–59) | `/fir-evidence-analysis` | `FICTIONAL_CASE_DOSSIERS` | 2 fictional dossiers (`draft`/`unverified`) | Synthetic | `Draft content available` |
| I-09 | Practice tutor & advanced tutor | `/practice-tutor` | `PRACTICE_TUTOR_DRILLS`, `ADVANCED_SOCRATIC_DRILLS` | 5 practice drills, 3 Socratic drills | Drills, not chapters | `Draft content available` |
| I-10 | Practice hub topic hubs (Phase 50) | `/practice-hub` | `TOPIC_HUB_SLUGS` | 5 topic hubs with checklists & deep links | Hub summaries | `Draft content available` |
| N-01 | Punjab legal updates (Phase 46) | `/legal-updates` | `PUNJAB_LEGAL_UPDATES` | 6 synthetic editorial demos: 3 `draft`, 3 `legal_review` | Synthetic; 0 real orders | `Legal verification pending` |
| N-02 | Punjab practice bulletin (Phase 49) | `/legal-updates` | `PUNJAB_PRACTICE_BULLETINS` | 3 synthetic issues: 1 `draft`, 2 `legal_review` | Synthetic | `Legal verification pending` |
| N-03 | Legal digests (Phase 47) | `/legal-digests` | `lib/legal-digests-bilingual.ts` | Synthetic digests compiled from Phase 46/41 (per PHASE-AUDIT) | Synthetic | `Draft content available` |
| R-01 | Research tools: advocate diary, chamber workspace, notebook | `/advocate-diary`, `/chamber-workspace`, `/notebook` | `lib/advocate-diary.ts`, `lib/chamber-workspace.ts` | 4 synthetic diary matters, 2 research folders, 3 demo members | Tools with synthetic data, not lessons | `Draft content available` |

Note: I-02 covers the 6 fixture families. I-03a to I-03d are the 4 placeholder families, counted as 4 entries. S-04 counts the special-statutes section as 1 entry covering all 18 workspaces. Verification, release, admin, settings and design-system pages are infrastructure and are not registered as educational sections.

### 3.5 Count reconciliation

| Group | Entries | Empty | Partially developed | Draft content available | Legal verification pending | Verified and awaiting publication | Complete and published |
|---|---:|---:|---:|---:|---:|---:|---:|
| 3.1 Canonical lessons | 15 | 0 | 15 | 0 | 0 | 0 | 0 |
| 3.2 Subject phase stages 11–17 + phases 18–19 | 52 | 2 | 0 | 50 | 0 | 0 | 0 |
| 3.3 Advanced-practice chapters 20–30 | 110 | 0 | 110 | 0 | 0 | 0 | 0 |
| 3.4 Directories / libraries / tools | 38 | 6 | 16 | 14 | 2 | 0 | 0 |
| **Total** | **215** | **8** | **141** | **64** | **2** | **0** | **0** |

The 8 `Empty` entries are: Subject Phase 18, Subject Phase 19, the special-statutes section (18 workspaces with no lessons), the daily-judgments reviewed feed, and the 4 placeholder drafting bodies.

---

## 4. Priority Gap Assessment

### 4.1 Against Directive §8 — mandatory A–R chapter structure

No lesson or chapter in the repository contains all 18 components. The canonical lesson schema (`PracticalLesson`, `lib/legal-data.ts` lines 15–37) has fixed fields that map to only part of §8:

| §8 component | Canonical lessons (15) | Subject-phase stages (50) | Advanced-practice chapters (110) |
|---|---|---|---|
| A Introduction | Partial: short body | Partial: stage summary | No |
| B Learning objectives | No explicit field (summary only) | No | Yes, one-sentence `learning` |
| C Legal meaning / definition | No | No | No |
| D Statutory foundation | Partial: `governingStatute`, `bareActRefs` (28 rows) | Partial: provision labels + crosswalk + official locator | Partial: source links + locator |
| E Essential ingredients | No | No | No |
| F Detailed principles | Partial: body text | Partial | No |
| G Chronological procedure | Partial: `nextStep`, roadmap links | Yes, staged journey order | Task only |
| H Punjab-specific procedure | Partial: Punjab context in body; rules cited by volume only | Partial; locality details flagged unverified | No |
| I Court-office workflow | Partial: `whichOffice`, `whoPerforms` | Partial (P12 office directory: 5 offices) | ADV22 outlines only |
| J Document requirements | Partial: `requiredDocument`, checklist | Checklist (3–4 items) | No |
| K Drafting examples | No in-lesson drafts (drafting lab separate) | Synthetic excerpts only | No |
| L Verified judicial authorities | **None** | **None** (precedent treatment `unverified`) | No |
| M Hypothetical examples | No | Synthetic file excerpts | Fictional fixture in studios |
| N Common mistakes | Partial: `commonObjections` | No | No |
| O Advocacy guidance | Partial: `remedyProcedure` | Practical-record note | No |
| P Visual learning | No | No | No |
| Q Assessment & revision | MCQs only (17 total, English-only) | 5–6 MCQs per phase (36 total) | Studio steps for 6 phases |
| R References & verification record | Source links only; no verification date or version history | Official locators pending 4-part verification | Source links marked "research leads" |

### 4.2 Against Directive §9 — original judgments

- **0 original judgments** are attached, linked as documents, or stored. There are no judgment PDFs in the repository.
- Every judgment-type record is a labelled sample or synthetic demo: 3 in `SAMPLE_JUDGMENTS`, 4 in `SAMPLE_PRECEDENT_RECORDS`, and 9 indexed in `INDEXED_JUDGMENT_RECORDS` (7 samples + 2 synthetic). Citations read "[Sample Citation - Replace via Admin]".
- The `JudgmentRecord` type already supports `pdfUrl`, `officialSourceUrl`, `caseNumbers`, `contentHash`, `revisionNumber` and `affectedLessonSlugs`, and `JudgmentDetailClient.tsx` renders a PDF link when `pdfUrl` is a safe HTTPS URL. The infrastructure for "Read / Open official source" therefore exists; the verified corpus does not.
- The `/daily-judgments` reviewed feed is empty.
- None of the 15 canonical lessons links to a judgment.

### 4.3 Against Directive §14 — EN / PA / HI parity

- Canonical lessons: titles exist in EN/PA/HI. Bodies exist in all three, but they are unequal in length: EN 3,082 words, PA 1,240, HI 601 in total. 14 of 15 Hindi bodies are a single paragraph. `summaryPa` exists but there is no `summaryHi`. The six practical-matrix fields, the checklist items, the bare-act notes and all 17 MCQs are English-only.
- Subject Phases 11–17: every stage has EN, Gurmukhi and Devanagari fields for title, summary, practical record, checklist and excerpt (30–45 Gurmukhi and Devanagari fields per phase). Parity of structure is good; depth is thin.
- Advanced Practice 20–30: EN + PA only (`ReadingMode = 'en' | 'pa' | 'parallel'`). **No Hindi.** The only Devanagari code point in the catalogue is the danda U+0964.
- Bilingual modes (PA-EN, HI-EN) depend on the fields above, so the gaps carry over.

### 4.4 Against Directive §17 — five-level depth

- Level 1 (beginner) and Level 2 (law student): partly served by the short canonical lessons and the Phase 11–17 stage summaries.
- Level 3 (junior advocate): partly served by checklists, the practical matrix, the practice lab and the Phase 11–17 practical-record notes.
- Level 4 (practising advocate: interpretation, objections, competing authorities) and Level 5 (advanced research, doctrinal controversy, judgment analysis): **not present** in any chapter. No chapter links to judgment analysis.
- No topic is split into multiple interconnected lessons at depth. The largest module has 2 lessons.

### 4.5 Priority order (following the existing sequence)

1. **Module 00 · Chapter 01** (court offices: Reader, Ahlmad, Naib Court, Nazir, Copying Agency). This is the first chapter in the `/courses` sequence and is `Partially developed`. See Section 5.
2. Modules 01–10 lessons, in module order. Each is `Partially developed`.
3. Deepen the Phase 11–17 draft stages into full A–R chapters, keeping their synthetic labelling and verification locks.
4. Build **Subject Phase 18 (MACT)** and **Phase 19**, which are `Empty`.
5. Fill the 110 Advanced-Practice outlines (Phases 20–30), adding Hindi.
6. Fill the 18 special-statute workspaces and the 4 placeholder drafting bodies, which are `Empty`.
7. Build a verified original-judgment corpus (§9) and link it to chapters.

---

## 5. First Empty or Incomplete Educational Chapter

### 5.1 Identification

**Module 00 · Chapter 01 — "Who Does What: Reader, Ahlmad, Naib Court, Nazir & Copying Agency"** (Punjabi title: ਅਦਾਲਤੀ ਅਮਲਾ: ਰੀਡਰ, ਅਹਿਲਮਦ, ਨਾਇਬ ਕੋਰਟ, ਨਾਜ਼ਿਰ ਅਤੇ ਨਕਲ ਬ੍ਰਾਂਚ)

- **Why this one:** `/courses` lists Modules 00–10 in `moduleNumber` order, and Module 00 is first. Its only lesson is the first lesson in the curriculum. No earlier chapter exists, and this one is `Partially developed`: 206 English words, 109 Punjabi, 67 Hindi.
- **Route:** `/courses/module-0-orientation-punjab-criminal-courts/navigating-court-offices-sangrur-sunam`
- **Module route:** `/courses/module-0-orientation-punjab-criminal-courts`
- **Also reached from:** the homepage "Court Ministerial Procedures" practice directory (`lib/navigation/catalogue.ts`, slug `court-ministerial-procedures`) and `/explore/court-ministerial-procedures`.
- **Lesson id:** `m00-l01` · **Course id:** `course-m00`

If the owner instead wants the first **completely empty** item, that is **Subject Phase 18 — Motor accidents & MACT**. It has no files, panel or route, and `PHASE-AUDIT.md` names it as the next queued feature. It sits later in the sequence, after Modules 00–10 and Phases 11–17.

### 5.2 Exact files

| Purpose | Path |
|---|---|
| Lesson data (course `course-m00`, lesson `m00-l01`) | `lib/legal-data.ts`, inside `export const ACADEMY_COURSES` (starts at line 719; the Module 0 lesson object follows line 729) |
| Type definitions | `lib/legal-data.ts` lines 6–13 (`McqItem`) and 15–37 (`PracticalLesson`), 39–51 (`AcademyCourse`) |
| Lesson page route | `app/courses/[courseSlug]/[lessonSlug]/page.tsx` |
| Lesson renderer | `components/LessonDetailClient.tsx` |
| Module overview route / renderer | `app/courses/[courseSlug]/page.tsx`, `components/CourseOverviewClient.tsx` |
| Directory listing | `app/courses/page.tsx`, `components/CoursesDirectoryClient.tsx` |
| Related tests | `tests/unit/phase03-curriculum-and-roadmap.test.ts` (asserts each course has at least 1 lesson), `tests/unit/core-academy-hardening.test.ts` (EN/PA/HI non-empty checks) |
| Related court-office draft material to cross-reference (do not duplicate) | `lib/phase12-custody-bail-court-offices.ts` (`PHASE12_COURT_OFFICE_DIRECTORY`, 5 offices), ADV22.01–ADV22.10 outlines in `lib/advanced-practice/catalogue.ts`, `PUNJAB_COURT_GLOSSARY` |

### 5.3 Schema the lesson uses
