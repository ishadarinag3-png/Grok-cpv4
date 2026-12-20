# CLPAV4 Gemini Neon High Research & Drafting Prompt — Module 08, Chapter 02 (`m08-l02`)

**Target Chapter:** Module 08, Chapter 02 (`m08-l02`)
- **Title (EN):** Structured Cross-Examination of Investigating Officer, Recovery Witnesses & Medical Officer
- **Title (PA):** ਤਫ਼ਤੀਸ਼ੀ ਅਫ਼ਸਰ (IO), ਰਿਕਵਰੀ ਗਵਾਹਾਂ ਅਤੇ ਡਾਕਟਰ (MLR/PMR) ਨਾਲ ਜਿਰਾਹ
- **Course:** Module 8: Cross-Examination & Witness Impeachment (`module-8-cross-examination-witness-impeachment`)
- **Route:** `/courses/module-8-cross-examination-witness-impeachment/cross-examining-io-recovery-and-medical-witnesses`
- **Target File:** `/workspace/projects/CLPAV4/lib/curriculum-phase03.ts`
- **Jurisdiction Focus:** Punjab Criminal Trial Courts — specifically Sessions Division Sangrur (Sessions, ASJ, CJM, JMIC Courts) and Taluka Courts Sunam, Dhuri & Moonak, under Punjab & Haryana High Court supervision.

---

## HARD RULES (NON-NEGOTIABLE)
1. **ENGLISH & PUNJABI ONLY — DO NOT WRITE ANY HINDI:**
   - Produce ONLY **Block 1: `contentEn`** (English) and **Block 2: `contentPa`** (natural legal Punjabi in script-pure Gurmukhi).
   - **STRICTLY ZERO Devanagari characters** (`\u0900-\u097F`, including Hindi danda `।`; use ASCII period `.` or Punjabi phrasing instead). Do NOT generate `contentHi`.
2. **ZERO FABRICATION / PRIMARY-SOURCE VERIFICATION:**
   - Use ONLY official primary Indian legal sources:
     - **Bharatiya Sakshya Adhiniyam, 2023 (Act No. 47 of 2023)** — Gazette of India / India Code (`indiacode.nic.in` / `ncrb.mha.gov.in`) — specifically **ss. 23, 39–45, 57–63, 143, 146, 148, 149, 158, 162–164, 170 BSA 2023** (with exact crosswalk to **IEA 1872 ss. 27, 45–51, 138, 141–143, 145, 146, 155, 159–161**).
     - **Bharatiya Nagarik Suraksha Sanhita, 2023 (Act No. 46 of 2023)** — Gazette of India / India Code — specifically **ss. 103, 105, 173, 176, 177, 180, 181, 192, 193, 194, 329, 531 BNSS 2023** (with exact crosswalk to **CrPC 1973 ss. 100, 154, 157, 158, 161, 162, 172, 173, 174, 293**).
     - **Supreme Court of India** official judgments (`api.sci.gov.in` / `sci.gov.in`): e.g., *Solanki Chimanbhai Ukabhai v. State of Gujarat* (medical vs ocular conflict), *Ram Narain Singh v. State of Punjab* (medical-ocular inconsistency), *Abdul Sayeed v. State of M.P.* (medical vs eyewitness testimony), *State of Rajasthan v. Gurmail Singh* (Malkhana Register No. 19 & link evidence), *State of Himachal Pradesh v. Jai Lal* (expert opinion u/s 45 IEA / s. 39 BSA), *In Re: Criminal Trials Guidelines* (`2021 INSC 260`), *Ramanand @ Nandlal Bharti v. State of U.P.* (`2022 INSC 1072`) / *Subramanya v. State of Karnataka* (`2022 INSC 1084`) (recovery witnesses & independent panch witnesses), and any verified 2023–2026 SC judgments on IO cross-examination, s. 105 BNSS audio-video search/seizure recording, Malkhana link evidence, or medical-ocular conflict.
     - **Punjab Police Rules, 1934 (Chapter 22 — Register No. 2 Roznamcha & Register No. 19 Malkhana)** and **Punjab & Haryana High Court Rules & Orders (Volume III — Criminal)** (`highcourtchd.gov.in`) — flag any unretrieved rule text explicitly as `VERIFICATION PENDING — official primary source retrieval pending`.
   - Never fabricate a case name, neutral citation, paragraph number, URL, or rule number. Flag any unretrieved primary authority explicitly as `VERIFICATION PENDING — official primary source retrieval pending`, and any unwritten local Sangrur/Sunam/Civil Hospital courtroom custom as `PENDING LOCAL VERIFICATION`.
   - Do NOT use BPR&D, `s3waas`, blog, or non-primary links.
3. **FORMATTING & EDITORIAL LOCK:**
   - **ZERO GFM pipe tables** (`| ... |`) outside fenced code blocks — use structured bullet lists, numbered blocks, or clean monospace ASCII boxes inside fenced code blocks.
   - **ZERO** occurrences of `good_law`.
   - **ZERO** backtick-link artifacts (`[text](url)` cleanly without backticks around links).
   - Chapter status: **`Draft — Legal Verification Pending`**.
   - Every fictional specimen MUST carry the exact banner **`FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE`** in BOTH English and Punjabi.
   - Do NOT include trailing conversational follow-up suggestions at the end of your response.

---

## PEDAGOGICAL ARCHITECTURE (5 LEVELS · 18 SECTIONS A–R)
Follow the exact 5-Level, 18-Section (`Section A` through `Section R` in EN; `ਭਾਗ A` through `ਭਾਗ R` in PA) CLPAV4 architecture covering:
- **Level 1 (Sections A–D):** Doctrinal Foundation & Statutory Architecture — Regime selection (`s. 170 BSA` / `s. 531 BNSS`), IO accountability & Case Diary (`s. 192 BNSS` / `s. 172 CrPC` + `s. 164 BSA` refreshing memory), mandatory audio-video search/seizure recording (`s. 105 BNSS` — `newly_introduced`) & independent witnesses (`s. 103 BNSS` / `s. 100 CrPC`), and Expert Opinion framework (`s. 39 BSA` / `s. 45 IEA` + `s. 329 BNSS` / `s. 293 CrPC` FSL/chemical examiner reports).
- **Level 2 (Sections E–H):** Supreme Court Jurisprudence & Punjab Trial Standards — Medical vs. ocular conflict doctrine (*Solanki Chimanbhai*, *Abdul Sayeed*, *Ram Narain Singh*), Malkhana link evidence & seal integrity (*Gurmail Singh*, Register No. 19, Road Certificate, CFSL/FSL Form 29), pre-FIR memos bearing FIR numbers & ante-timed FIR/Special Report delay (`s. 176 BNSS` / `s. 157 CrPC`), and recovery/panch witness credibility (*Ramanand*, *Subramanya*, *In Re: Criminal Trials Guidelines* `2021 INSC 260`).
- **Level 3 (Sections I–L):** The Three Structured Cross-Examination Matrices —
  - **Matrix 1 (Section I):** Investigating Officer (IO) — *Ruqa* vs. FIR vs. Special Report vs. *Roznamcha* DDR (*Rawangi*/*Amad*) timeline audit, *Naksha Mauka* (Site Plan) visibility/distance traps, pre-FIR memos carrying FIR numbers, and `s. 105 BNSS` audio-video seizure compliance.
  - **Matrix 2 (Section J):** Recovery Witnesses & Malkhana MHC — Register No. 19 entry timing, specimen seal custody (who kept the seal and when returned), Road Certificate (*RC*) dispatch & delay to FSL Mohali/Madhuban, and stock/official vs. independent public witness traps.
  - **Matrix 3 (Section K):** Medical Officer (MLR / PMR — Civil Hospital Sangrur / Sunam) — Weapon-injury mismatch (incised vs. lacerated/abrasion/contusion), probable duration of injuries vs. alleged occurrence time, friendly-hand/self-suffered/fall-on-hard-surface possibilities, rigor mortis/stomach contents in PMR, and omission of assailant names in hospital admission history.
  - **Section L:** Handling Police Case Diary (`s. 192(3) BNSS` / `s. 164 BSA`) Traps & FSL/Ballistics/DNA Reports (`s. 329 BNSS`).
- **Level 4 (Sections M–O):** Punjab Trial Court Execution (Sangrur / Sunam / Dhuri / Moonak) & Two Full Fictional Specimens in BOTH EN and PA (stamped `FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE`):
  - **Specimen 1 (Section M):** Master Documentary Audit & 3-Witness Cross-Examination Preparation Matrix (IO + Malkhana MHC + Civil Hospital Medical Officer) for a fictional Sangrur/Sunam trial.
  - **Section N:** Neutralizing Experienced Police & Medical Witnesses' Evasive Answers (Control Tactics & Record-Preservation Rules).
  - **Specimen 2 (Section O):** Verbatim Courtroom Cross-Examination Scripts (IO Timeline/Pre-FIR Memo Script + MHC Seal-Chain Script + Medical Officer Weapon/Duration Script).
- **Level 5 (Sections P–R):** Fatal Cross-Examination Mistakes with IOs & Doctors, Building the Final-Arguments Evidentiary Collapse Digest, Statutory Crosswalk Summary & Verification Status.

---

## Required Output Structure (Strict)
1. `## Block 1: contentEn` — Comprehensive 5-Level, 18-Section (`Section A` through `Section R`) English chapter (~8,000–11,000 words), zero pipe tables, zero `good_law`, clean URLs.
2. `## Block 2: contentPa` — Full-depth, natural legal Punjabi (Gurmukhi) 5-Level, 18-Section (`ਭਾਗ A` through `ਭਾਗ R`) chapter (~5,500–8,000 words), **strictly 0 Devanagari characters (`\u0900-\u097F`)**, zero pipe tables, zero `good_law`, matching EN depth and including both Punjabi fictional specimens stamped `FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE`.
3. `## Proposed checklist` — 8 crisp, high-value trial practitioner checklist items.
4. `## Proposed bareActRefs` — 10–12 typed statutory crosswalk entries strictly using `equivalent`, `partial_correspondence`, `newly_introduced`, or `repealed`.
5. `## Proposed mcqs` — 5 rigorous MCQs (`m08-l02-q1` .. `m08-l02-q5`) grounded 100% in verified BSA 2023/IEA 1872 & BNSS 2023/CrPC 1973 statutory text and landmark SC judgments, each with `Question`, `Options` (A–D), `Correct Answer`, `statuteRef`, and `Explanation`.
6. `## Verification List` — Complete list of official primary URLs verified vs. items marked `VERIFICATION PENDING` and local practices marked `PENDING LOCAL VERIFICATION`.
