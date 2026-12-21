# CONTENT-PROGRESS.md — Sequential Content Completion Batch Log

**Programme**: Criminal Law Practice Academy (CLPAV4) — Existing Website Content Completion Programme (Phases 01–40)  
**Jurisdiction**: India — Punjab (District Courts Sangrur, Sunam Udham Singh Wala Court Complex, Punjab and Haryana High Court at Chandigarh, Supreme Court of India)  
**Last Updated**: 2026-12-21

> **Separation of Status Fields (Section 23)**:
> - **Content Completion**: `DRAFT COMPLETE` (substantial original teaching material integrated)
> - **Technical Integration**: `PASSED` (TypeScript, ESLint, `firestore.rules`, unit/integration suites, production build, headless browser check)
> - **Translation Completion**: `TRILINGUAL COMPLETE` on Core Curriculum (`15/15 EN`, `15/15 PA`, `15/15 HI`); `BILINGUAL COMPLETE` on Advanced Practice (`110/110 EN+PA`) and Academic Companions (`AC02`–`AC33`, `32/32 × 25 EN+PA`)
> - **Legal Verification**: `VERIFICATION REQUIRED` (`Draft — Legal Verification Pending` preserved across all educational modules)
> - **Owner Approval**: `PENDING` (`BabbuShergill73@gmail.com`)
> - **Publication**: `PRIVATE PREVIEW ONLY` (no public launch or production DB mutation)

---

## Overall Programme Snapshot (Actual Discovered Units)

| Metric | Count | Details |
|---|---:|---|
| Total development phases inspected | **40** | Phases `01`–`40` (`20` teaching-bearing phases + `20` `TECHNICAL ONLY` / governance phases) |
| Core canonical modules | **11** | `course-m00` through `course-m10` |
| Core canonical lessons | **15** | `m00-l01` through `m10-l01` (`75` bilingual MCQs) |
| Interactive subject studios (Phases 11–19) | **9** | Mounted on `/courses` + `/api/phase11-*`..`/api/phase19-*` |
| Advanced Practice chapters (Phases 20–30) | **110** | `11` studios × `10` chapters (`EN` + script-pure `PA`) |
| Academic Companions (`AC01`–`AC33`) | **33** | `AC01` (`3/10` chapters loaded; `7/10` pending external PDF export) + `AC02`–`AC33` (`32 × 25 = 800` sections) |
| Special Criminal Statutes workspaces | **18** | `/special-statutes` (`18/18` `EN` lessons; `16/18` queued for deeper expansion + `PA` bodies) |
| Core Hindi (`HI`) translation gaps resolved in this run | **9 / 9** | `m05-l02`, `m06-l01`, `m06-l02`, `m07-l01`, `m07-l02`, `m08-l01`, `m08-l02`, `m09-l01`, `m10-l01` (`208–246` chars → `31,351–59,712` chars each; `+411,525` net Hindi chars) |
| Missing Academic Companions completed in this run | **1 / 1** | `AC32` (`lib/academic-phases/ac32-phase32.ts`, `S01`–`S25`, NDPS Act 1985 Deep Study Companion) |
| Empty educational lessons remaining in core/studios/`AC02`–`AC33` | **0** | Zero empty routes or unpopulated canonical/companion lessons |
| Remaining partial / translation-gap units | **23** | `7` `AC01` tracker items (`PENDING_EXPORT` from owner's external PDF) + `16` concise `/special-statutes` workspaces (`EN` present; `PA` body parity & `1,800–3,000w` expansion queued) |
| Legally verified & owner-approved public lessons | **0** | All lessons intentionally retain `Draft — Legal Verification Pending` pending Sole Owner sign-off |

---

## Batch 1 — Core Canonical Curriculum Trilingual (`HI`) Completion (`m05-l02` – `m10-l01`)

- **Phases Covered**: Phase 03 / Phases 13–18 Core Canonical Curriculum (`Modules 05–10`)
- **Lessons Completed (Hindi Devanagari `contentHi` Parity)**:
  1. `m05-l02` (`malkhana-verification-ndps-excise-confiscation-objections`): `246` → **`59,712` chars**
  2. `m06-l01` (`discharge-and-framing-of-charge-bnss-trial`): `231` → **`31,351` chars**
  3. `m06-l02` (`statement-of-accused-351-bnss-defence-and-arguments`): `221` → **`46,436` chars**
  4. `m07-l01` (`relevancy-confessions-and-section-23-bsa-discovery`): `208` → **`53,411` chars**
  5. `m07-l02` (`documentary-proof-exhibits-marks-and-objections`): `234` → **`48,554` chars**
  6. `m08-l01` (`prior-statement-contradiction-148-bsa-and-impeachment`): `213` → **`35,723` chars**
  7. `m08-l02` (`cross-examining-io-recovery-and-medical-witnesses`): `219` → **`49,571` chars**
  8. `m09-l01` (`appeals-suspension-of-sentence-and-528-bnss-quashing`): `245` → **`48,057` chars**
  9. `m10-l01` (`private-complaints-223-bnss-ni-act-and-po-quashing`): `245` → **`40,772` chars**
- **Existing Content Preserved**: 100% of `contentEn`, `contentPa`, lesson IDs, slugs, MCQs, and UI components preserved untouched; 8 minor source ambiguities in `EN`/`PA` recorded in `docs/content/LEGAL-VERIFICATION.md` (`LV-01`–`LV-08`) for Owner review.
- **Statutory Provisions Covered**: BNSS 2023 (`ss. 84–86, 105, 180, 182, 183, 185, 187, 193, 210, 218, 223, 230, 232, 239, 250, 251, 262, 263, 274, 329, 330, 351, 353, 430, 438–442, 497, 503, 514, 528, 531`), BSA 2023 (`ss. 22, 23, 39, 56–63, 148, 157, 168`), BNS 2023 (`s. 209`), NDPS Act 1985 (`ss. 52A, 60(3), 63`), Punjab Excise Act 1914 (`s. 78`), NI Act 1881 (`ss. 138, 141–143A, 148`).
- **Automated Structural Validation**: 100/100 translation chunks passed strict line-count, heading-level, table-pipe, ASCII numeral, code-fence, `0` Gurmukhi leakage, and disclaimer-token parity checks (`tests/unit/hindi-lesson-parity.test.ts`).
- **Files Modified / Created**:
  - Modified: `lib/curriculum-phase03.ts`, `lib/course-catalog.ts`
  - Created: `tests/unit/hindi-lesson-parity.test.ts`

---

## Batch 2 — Academic Companion `AC32` (CLPAV4 Phase 32: NDPS Act, 1985 Deep Study Companion, `S01`–`S25`)

- **Phase / Monograph**: Phase 32 — `AC32` (`lib/academic-phases/ac32-phase32.ts`)
- **Scope Completed**: Full 25-section (`S01`–`S25`) bilingual (`EN` + script-pure Gurmukhi `PA`) practitioner monograph (`39,734` words) covering:
  - `S01`–`S03`: Special Court (NDPS) Sangrur vs Magisterial remand/52A forums (Sunam, Dhuri, Moonak), post-1 July 2024 BNSS/BSA crosswalk, substantive NDPS offences (`ss. 8, 15, 18, 20–22, 25, 27, 27A, 29`), conscious possession, S.O. 1055(E) small/intermediate/commercial quantity bands & neutral-mixture rule.
  - `S04`–`S10`: Mandatory safeguards (`ss. 41, 42, 43, 50, 52A, 55, 57`), BNSS `s. 105` audio-video interface, NDPS Rules 2022, Malkhana Register No. 19 & Road Certificate Register No. 21 link evidence to FSL Mohali/Kharar, and `s. 67` inadmissibility (*Tofan Singh*).
  - `S11`–`S13`: `s. 36A(4)` 180-day remand & PP extension contests, `s. 37(1)(b)(ii)` twin-conditions bail strategy, and `ss. 60(3)/63` vehicle confiscation vs `ss. 497/503` BNSS Superdari (*Bishwajit Dey*, `2025 INSC 32`).
  - `S14`–`S25`: Bilingual chamber intake scripts, remand/52A/default-bail oral scripts, `s. 250` BNSS discharge arguments, long cross-examination drills (Seizing Officer, DSP, MHC, Sample Carrier, FSL Chemical Examiner), 3 fictional specimen drafts (`S19`–`S21` marked `FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE`), verified Supreme Court case-law compendium (`S22`), trial playbooks (`S23`), practice red flags & Gurmukhi-English glossary (`S24`), and 12 MCQs + 5 practical problems + 5 viva voce questions with bilingual model answers (`S25`).
- **Files Modified / Created**:
  - Created: `lib/academic-phases/ac32-phase32.ts`, `tests/unit/ac32-integration.test.ts`
  - Modified: `lib/academic-phases/registry.ts`, `lib/academic-phases/catalog-meta.ts`, `components/AcademicPhasesCompanionPanel.tsx`

---

## Next Batch Queue (Ready for `"NEXT"` / `"CONTINUE"` / `"RESUME"`)

1. **Batch 3 (`Priority 2 & Priority 4` — `/special-statutes` Expansion & Gurmukhi Parity)**:
   - Target: Expand the first group of concise Special Criminal Statutes workspaces in `lib/practice-lab/special-statute-lessons.ts` (starting with **`arms-act` — Arms Act, 1959 (`542` words EN)**, **`pocso` — POCSO Act, 2012 (`608` words EN)**, **`sc-st-poa` — SC/ST (PoA) Act, 1989 (`597` words EN)**, and **`ni-act-138` — NI Act Section 138 (`648` words EN)**) to full 4-level English + Gurmukhi Punjabi lessons with Sangrur/Sunam ministerial checklists, specimen drafts, and MCQs.
2. **Batch 4 (`/special-statutes` Remaining Workspaces)**:
   - Target: Remaining Special Statutes (`jj-act`, `dv-act`, `dowry-matrimonial`, `it-cyber`, `pmla`, `pc-act`, `mv-act-criminal`, `prison-law`, `temporary-release-parole`, etc.).
3. **Owner-Dependent / Blocked Items (`OPEN / DEFERRED`)**:
   - `AC01` Chapters `C02`, `C03`, `C06`–`C10` (`PENDING_EXPORT` from Owner's external 169-page master PDF).
   - Independent legal & Sangrur/Sunam locality verification (`LEGAL-VERIFICATION.md`).
