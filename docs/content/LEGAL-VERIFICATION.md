# LEGAL-VERIFICATION.md — Legal Accuracy, Source Audit & Owner Review Register

**Programme**: Criminal Law Practice Academy (CLPAV4) — Existing Website Content Completion Programme (Phases 01–40)  
**Jurisdiction**: India — Punjab (District Courts Sangrur, Sunam Udham Singh Wala Court Complex, Punjab and Haryana High Court at Chandigarh, Supreme Court of India)  
**Sole Owner Approver**: `BabbuShergill73@gmail.com`  
**Last Updated**: 2026-12-21

> **Master Governance Rule**: Technical rendering or content completion never establishes legal accuracy or publication approval. Every draft lesson, chapter, judgment brief, template, and Academic Companion monograph remains tagged `Draft — Legal Verification Pending` until independently verified against primary official sources (`indiacode.nic.in`, `egazette.gov.in`, `sci.gov.in`, `highcourtchd.gov.in`, `ecourts.gov.in`, `punjab.gov.in`, `punjabpolice.gov.in`) and approved by the Sole Owner.

---

## 1. Subsystem Legal Verification Status Summary

| Subsystem | Scope | Draft Content Status | Legal Verification Status | Primary Source Verification Requirement | Owner Approval | Publication Status |
|---|---|---|---|---|---|---|
| Core Canonical Curriculum (`lib/legal-data.ts`, `lib/curriculum-phase03.ts`) | 11 modules (`course-m00`–`course-m10`), 15 trilingual lessons (`EN`/`PA`/`HI`), 75 MCQs | **CONTENT COMPLETE (Draft)** — 15/15 EN, 15/15 PA, 15/15 HI | **VERIFICATION REQUIRED** | Cross-check BNS/BNSS/BSA 2023 gazette text, s. 531 BNSS transitional savings, SCI/P&H HC PDFs, and Hindi/Punjabi doctrinal phrasing | PENDING | PRIVATE PREVIEW ONLY |
| Interactive Phase Studios 11–19 (`lib/phase11-*`..`lib/phase19-*`) | 9 procedural/subject studios on `/courses` | **CONTENT COMPLETE (Draft)** | **VERIFICATION REQUIRED** | Verify statutory cross-references, Punjab ministerial steps, and local court counter variations | PENDING | PRIVATE PREVIEW ONLY |
| Advanced Practice Studios (`lib/advanced-practice/`) | Phases 20–30, 11 studios × 10 = 110 bilingual (`EN`/`PA`) chapters | **CONTENT COMPLETE (Draft)** | **VERIFICATION REQUIRED** | Verify trial advocacy propositions, High Court Rules & Orders Vol. III citations, and Sangrur/Sunam local practice caveats | PENDING | PRIVATE PREVIEW ONLY |
| Academic Companions (`lib/academic-phases/`) | `AC01` (`3/10` chapters loaded; `7/10` pending owner PDF export) + `AC02`–`AC33` (`32 × 25` sections) | **CONTENT COMPLETE (Draft)** for `AC02`–`AC33`; **PARTIAL** for `AC01` | **VERIFICATION REQUIRED** | Every monograph carries `SECONDARY READING ONLY / REQUIRES LIVE PRIMARY VERIFICATION`, `LOCAL PRACTICE—VERIFY`, and `FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE` | PENDING | PRIVATE PREVIEW ONLY |
| Special Criminal Statutes (`lib/practice-lab/special-statutes.ts`, `special-statute-lessons.ts`) | 18 statutory workspaces (`ndps`, `punjab-excise`, `arms-act`, `pocso`, `sc-st-poa`, `ni-act-138`, etc.) | **PARTIAL / DRAFT** (18/18 EN lessons present; PA translations & deeper expansions queued) | **VERIFICATION REQUIRED** | Verify Punjab-specific amendments, state notifications, and Special Court designations | PENDING | PRIVATE PREVIEW ONLY |
| Judgments Archive (`lib/judgments-archive.ts`) | 16 Supreme Court draft case briefs + 3 `[Sample Citation - Replace via Admin]` records | **CONTENT COMPLETE (Draft)** | **VERIFICATION REQUIRED** | Verify neutral citations, reported citations, paragraph pinpoints, and subsequent treatment on `sci.gov.in` / e-SCR | PENDING | PRIVATE PREVIEW ONLY |
| Daily Judgments Feed (`/daily-judgments`, `/admin`) | 6 official court/statute connectors | **OWNER-GATED (`link_manual`)** | **AWAITING OWNER INTAKE** | Automation intentionally disabled; requires manual staging and atomic Owner approval | PENDING | GATED |
| Locality Profiles (`lib/practice-lab/locality-profiles.ts`) | Sangrur District Courts, Sunam Court Complex, P&H High Court | **PARTIAL (Verified + Pending Counters)** | **LOCAL VERIFICATION REQUIRED** | Unverified room/counter numbers explicitly labelled `Pending local verification` / `LOCAL PRACTICE—VERIFY` | PENDING | PRIVATE PREVIEW ONLY |

---

## 2. Preserved Source Ambiguities & Proposed Corrections for Owner Review

In strict compliance with Section 3 of the Master Execution Instruction (*"If existing content contains a suspected legal error, preserve the original version and record a proposed correction for owner review"*), **zero existing English or Punjabi source lessons were overwritten or altered**. During the line-by-line trilingual review of Modules 05–10 (`m05-l02` through `m10-l01`), the following ambiguities, typographical issues, or potential statutory slips in existing `EN` / `PA` draft text were identified and recorded below for Sole Owner decision:

### LV-01 — `m05-l02` (Punjabi `contentPa`) — Constitutional "Articles" Rendered as "ਧਾਰਾ" (Sections)
- **Location**: `lib/curriculum-phase03.ts` (`m05-l02`, `contentPa`, supervisory remedies discussion on Articles 226/227 of the Constitution of India).
- **Existing Text (Preserved)**: Refers to Articles 226/227 of the Constitution using `ਧਾਰਾ 226/227` ("Section 226/227").
- **Issue**: In Indian constitutional terminology, provisions of the Constitution are **Articles (`ਅਨੁਛੇਦ` / `अनुच्छेद`)**, whereas provisions of ordinary statutes (BNSS/NDPS/Excise Act) are **Sections (`ਧਾਰਾ` / `धारा`)**.
- **Hindi Translation Handling**: Rendered accurately as `अनुच्छेद 226/227 (Article 226/227)` in `contentHi`.
- **Proposed Correction for Owner Review**: Replace `ਧਾਰਾ 226/227` with `ਅਨੁਛੇਦ (Article) 226/227` in `m05-l02` `contentPa` (and similarly in `m06-l02` `contentPa` where Articles 20(3) and 21 are referred to as `ਧਾਰਾ`).

### LV-02 — `m05-l02` (Punjabi `contentPa`) — Residual Authoring Workspace Phrase
- **Location**: `lib/curriculum-phase03.ts` (`m05-l02`, `contentPa`, Sources & Verification section).
- **Existing Text (Preserved)**: Contains meta-workspace phrasing (`ਇਸ ਬਾਕਸ ਤੇ ਮੌਜੂਦ...`) referring to the authoring environment rather than the learner's verification checklist.
- **Proposed Correction for Owner Review**: Replace the meta-workspace phrase with standard learner-facing source-verification wording matching the English text of `m05-l02`.

### LV-03 — `m06-l01` (Punjabi `contentPa`) — Bracketed Limitation-Bar Clause Placement
- **Location**: `lib/curriculum-phase03.ts` (`m06-l01`, `contentPa`, discussion of mandatory sanction under s. 218 BNSS and limitation bar under s. 514 BNSS).
- **Existing Text (Preserved)**: Places `[ਜਾਂ ਧਾਰਾ 514 ਅਧੀਨ ਮਿਆਦ ਦੀ ਰੋਕ]` immediately after `ਧਾਰਾ 218 ਅਧੀਨ ਲਾਜ਼ਮੀ ਮਨਜ਼ੂਰੀ ਦੀ ਅਣਹੋਂਦ ਵਿੱਚ`, which can grammatically misread as *"in the absence of ... the limitation bar under s. 514"* rather than *"where cognizance is barred by the limitation period under s. 514"*.
- **Hindi Translation Handling**: Clarified grammatically in `contentHi` (`अथवा धारा 514 के अधीन परिसीमा-वर्जना लागू होने पर`).
- **Proposed Correction for Owner Review**: Re-phrase the bracketed Punjabi clause to `[ਜਾਂ ਧਾਰਾ 514 ਅਧੀਨ ਮਿਆਦ ਦੀ ਰੋਕ ਲਾਗੂ ਹੋਣ ਦੀ ਸੂਰਤ ਵਿੱਚ]`.

### LV-04 — `m06-l02` (Punjabi `contentPa`) — Duplicate SCI URL in *Nar Singh v. State of Haryana* Entry
- **Location**: `lib/curriculum-phase03.ts` (`m06-l02`, `contentPa`, leading judgments discussion on *Nar Singh v. State of Haryana*, `(2015) 1 SCC 496`).
- **Existing Text (Preserved)**: Prints the same `api.sci.gov.in` PDF link twice in succession on the same line.
- **Proposed Correction for Owner Review**: Deduplicate the repeated URL in `m06-l02` `contentPa`.

### LV-05 — `m07-l01` (Punjabi `contentPa`) — Condensed Wording on Section 22 BSA Second Proviso & Section 182 BNSS Cross-Reference
- **Location**: `lib/curriculum-phase03.ts` (`m07-l01`, `contentPa`, Section 22 BSA and Section 182 BNSS comparison).
- **Existing Text (Preserved)**: Slightly condenses the Second Proviso to Section 22 BSA and omits explicit mention of `coercion (ਜ਼ਬਰਦਸਤੀ)` when cross-referencing Section 22 BSA from Section 182(1) BNSS (whereas the English text of `m07-l01` explicitly names inducement, threat, coercion, or promise).
- **Hindi Translation Handling**: Included `उत्प्रेरणा, धमकी, प्रपीड़न (coercion) या वचन` in `contentHi` for statutory completeness.
- **Proposed Correction for Owner Review**: Insert `ਜ਼ਬਰਦਸਤੀ (coercion)` alongside inducement, threat, and promise in `m07-l01` `contentPa`.

### LV-06 — `m08-l01` (English `contentEn` & Punjabi `contentPa`) — Bench Strength of *Tahsildar Singh v. State of U.P.*, AIR 1959 SC 1012
- **Location**: `lib/curriculum-phase03.ts` (`m08-l01`, `contentEn` & `contentPa`, discussion of *Tahsildar Singh v. State of U.P.*, AIR 1959 SC 1012 : 1959 Supp (2) SCR 875).
- **Existing Text (Preserved)**: Describes *Tahsildar Singh* as a **"5-Judge Constitution Bench"** decision.
- **Issue Requiring Primary Verification**: *Tahsildar Singh v. State of U.P.* (decided 5 May 1959; majority per Subba Rao, J. for Sinha, Imam, Kapur & Subba Rao, JJ.; dissent per Hidayatullah & Shah, JJ.) was decided by a **6-Judge Constitution Bench** (4:2 split).
- **Hindi Translation Handling**: Preserved structural parity with an inline `[VERIFICATION PENDING — पीठ संख्या मूल निर्णय से सत्यापित करें]` caution note.
- **Proposed Correction for Owner Review**: Verify the official 1959 SCR PDF on `sci.gov.in` / e-SCR (`1959 INSC 52`) and update `"5-Judge Constitution Bench"` to `"6-Judge Constitution Bench (4:2 majority)"` across `EN`, `PA`, and `HI` in `m08-l01`.

### LV-07 — `m08-l02` (Punjabi `contentPa`) — Injury Duration Qualifier ("Within 6 Hours" vs "6 Hours") & *Wadla Bheemaraidu* Citation Link
- **Location**: `lib/curriculum-phase03.ts` (`m08-l02`, `contentPa`, MLR cross-examination section & Sources list).
- **Existing Text (Preserved)**:
  1. Renders medico-legal injury age `"within 6 hours"` as flat `"6 ਘੰਟੇ"` (omitting `"ਦੇ ਅੰਦਰ"` / `"within"`), though medical jurisprudence distinguishes range-based estimation (`within 6 hours`) from exact point-in-time claims.
  2. Lists the official SCI PDF for *Wadla Bheemaraidu* (`2024 INSC 923`) in the Punjabi verified-sources block without a corresponding discussion paragraph in `contentPa` (unlike `contentEn`).
- **Proposed Correction for Owner Review**: Update `"6 ਘੰਟੇ"` to `"6 ਘੰਟਿਆਂ ਦੇ ਅੰਦਰ (within 6 hours)"` and add the short *Wadla Bheemaraidu* cross-reference note in `m08-l02` `contentPa`.

### LV-08 — `m09-l01` (Punjabi `contentPa`) — Section 430(1) BNSS First Proviso Threshold, Section 442(3) BNSS "Conviction" vs "Sentence", and Costs vs Fine
- **Location**: `lib/curriculum-phase03.ts` (`m09-l01`, `contentPa`).
- **Existing Text (Preserved)**:
  1. Alternates between `"10 ਸਾਲ ਜਾਂ ਵੱਧ"` ("10 years or more") in one paragraph and `"10 ਸਾਲ ਤੋਂ ਵੱਧ"` ("more than 10 years") in another when describing the Public Prosecutor notice proviso under Section 430(1) BNSS (check exact statutory text: *"punishable with death or imprisonment for life or imprisonment for a term of not less than ten years"*).
  2. Under Section 442(3) BNSS (revisional bar on converting acquittal), uses `"ਸਜ਼ਾ"` (sentence/punishment) where the statute bars converting a finding of acquittal into one of **conviction (`ਦੋਸ਼ਸਿੱਧੀ`)**.
  3. Uses `"ਭਾਰੀ ਜੁਰਮਾਨੇ"` (heavy fine) where the context refers to **exemplary costs (`ਹਰਜ਼ਾਨਾ / ਖਰਚਾ`)** in frivolous petitions.
- **Hindi Translation Handling**: Used accurate statutory Hindi terms (`दस वर्ष से अनधिक नहीं / दस वर्ष या अधिक`, `दोषसिद्धि (conviction)`, and `खर्च / परिव्यय (costs)`).
- **Proposed Correction for Owner Review**: Harmonise `m09-l01` `contentPa` to `"ਘੱਟੋ-ਘੱਟ 10 ਸਾਲ (10 years or more)"`, `"ਦੋਸ਼ਸਿੱਧੀ (conviction)"` under s. 442(3) BNSS, and `"ਖਰਚਾ / ਕੌਸਟਸ (costs)"`.

---

## 3. Jurisdictional & Local Practice Safeguard Register

All procedures referencing **Sangrur District Courts**, **Sunam Udham Singh Wala Sub-Divisional Judicial Courts**, **Malkhana / Copying Agency / Nazarat / Filing / Ahlmad counters**, **FSL Punjab (Phase-IV SAS Nagar Mohali / Kharar)**, and **Punjab and Haryana High Court DRR / Registry practice** remain strictly governed by the non-assumption rule:

> *"Local practice requires confirmation from the concerned court branch or applicable official instructions."* (`LOCAL PRACTICE—VERIFY` / `Pending local verification`)

No local administrative convention is asserted as a central statutory mandate anywhere in the newly completed Hindi curriculum (`m05-l02`–`m10-l01`) or Academic Companion `AC32`.
