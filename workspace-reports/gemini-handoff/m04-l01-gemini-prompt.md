# Gemini Research Prompt — CLPAV4 next chapter after m03-l01

**Chapter:** Module 04 · Chapter 01 — "Electronic Evidence (Sec. 63 BSA / 65B IEA) & Contradiction Technique"
**Lesson id:** m04-l01 · **Route:** /courses/module-4-evidence-forensics-cross-examination/electronic-evidence-section-63-bsa-and-cross-exam
**File:** /workspace/projects/CLPAV4/lib/legal-data.ts (course module-4-evidence-forensics-cross-examination)
**Existing governing statute field:** Sections 57, 61, 63, 148 BSA 2023 (Old Sections 62, 65B, 145 IEA 1872).
**Current state (register):** EN 152w, PA 37w, HI 21w; 1 MCQ; 4 checklist; 2 refs; `Partially developed`.

## Rules for Gemini (mandatory)

1. Research support only. Output is a DRAFT for the owner's review; never mark anything verified or published.
2. Zero fabrication: do not invent judgments, citations, case numbers, paragraph numbers, statutory wording, BSA Schedule certificate wording, e-Sakshya SOPs, telecom nodal officer formats, or Sangrur/Sunam trial court desk practices.
3. Cite only official primary sources actually opened: https://egazette.gov.in/, https://www.indiacode.nic.in/, https://highcourtchd.gov.in/, https://sangrur.dcourts.gov.in/, https://www.sci.gov.in/, https://scr.sci.gov.in/scrsearch/, https://judgments.ecourts.gov.in/. If a primary source cannot be retrieved, write "VERIFICATION PENDING — official primary source retrieval pending".
4. Never use the term `good_law`.
5. Keep the four crosswalk/status labels distinct: `equivalent`, `partial_correspondence`, `newly_introduced`, `repealed`.
6. Mark all Punjabi and Hindi blocks as educational translations. **STRICT SCRIPT PURITY:** `contentPa` MUST contain **0** Devanagari characters (U+0900–U+097F, including danda `।`) — do NOT include Hindi Devanagari terms inside `contentPa`'s glossary! `contentHi` MUST contain **0** Gurmukhi characters (U+0A00–U+0A7F) — do NOT include Punjabi Gurmukhi terms inside `contentHi`'s glossary!
7. Avoid Markdown pipe tables (the renderer has no GFM table plugin); use clean CommonMark headings, lists, and blockquotes.
8. Every fictional specimen MUST carry the stamp `FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE` in all three languages.
9. Begin each language block with a status banner including `Draft — Legal Verification Pending`.

## What to research and draft (Directive 2 §8 A–R & §17 Levels 1–5)

Produce full 5-level (`Beginner`, `Law Student`, `Junior Advocate`, `Practising Advocate`, `Advanced Research`), A–R structured draft content in **English**, **Punjabi (Gurmukhi)**, and **Hindi (Devanagari)** covering:
1. Statutory bare-act analysis of **Bharatiya Sakshya Adhiniyam (BSA), 2023** Sections 2(1)(d) (document), 57 (primary evidence incl. Explanations 4–7 for electronic/digital records), 61 (electronic or digital record admissibility), 62 & 63 (special provisions & admissibility of electronic records + **Schedule Certificate Part A & Part B with Hash Value**), 148 (cross-examination as to previous statements in writing), 165 (production of documents / judge's power) & 170 (repeal & savings), alongside **BNSS 2023** Sections 105 (audio-video search/seizure recording), 180 (examination of witnesses by police), 181 (statements to police not to be signed — use for contradiction under Sec. 148 BSA), 183 (recording of confessions & statements by Magistrate), and 185 (search by police officer).
2. Complete typed crosswalk table (as CommonMark bullets, NO pipe tables) mapping **IEA 1872 / CrPC 1973** to **BSA 2023 / BNSS 2023** using the 4 distinct labels (`equivalent`, `partial_correspondence`, `newly_introduced`, `repealed`).
3. Practical trial-court workflow in Punjab District Courts (Sangrur / Sunam):
   - Primary vs. Secondary electronic evidence (original DVR/mobile device vs. exported pendrive/CD/printout/WhatsApp screenshot);
   - Auditing a **Sec. 63(4) BSA Schedule Certificate** (Part A by person in charge of device + Part B by expert + Hash Value algorithm SHA-256/MD5/SHA-1);
   - Scrutinizing **Call Detail Records (CDRs)**, Cell ID / Tower Location charts, Customer Application Form (CAF), CCTV footage continuity, and e-Sakshya audio-video recordings;
   - Recording timely **mode-of-proof objections** at the moment an exhibit is tendered (distinguishing inherent inadmissibility vs. mode-of-proof waiver);
   - Mastering the **3-Step Contradiction & Omission Technique** (Sec. 148 BSA read with Sec. 181 BNSS / old Sec. 145 IEA read with Sec. 162 CrPC): Commit → Confront (mark portion e.g. Ex. D1 / A to A1) → Prove through Investigating Officer (distinguishing material contradiction/omission vs. minor discrepancy).
   - Mark any unverified Sangrur/Sunam/Punjab Police e-Sakshya or nodal-officer desk practice `PENDING LOCAL VERIFICATION`.
4. Leading Supreme Court judgments on electronic evidence and contradiction technique (e.g., *Anvar P.V. v. P.K. Basheer* (2014), *Arjun Panditrao Khotkar v. Kailash Kushanrao Gorantyal* (2020), *Shafhi Mohammad* [overruled by *Arjun Panditrao*], *Sonu @ Amar v. State of Haryana* (2017) on mode-of-proof objection timing, *Mohd. Arif @ Ashfaq*, *Tahsildar Singh v. State of U.P.* (1959) on Sec. 145 IEA / Sec. 162 CrPC contradiction & omission, *V.K. Mishra v. State of Uttarakhand* (2015), *R.V.E. Venkatachala Gounder* (2003)) — include full §9 metadata (court, case number, date, coram, bench strength, official URL, verified paragraphs, ratio, practical application) ONLY if directly retrieved from `api.sci.gov.in` / `scr.sci.gov.in`; otherwise mark `VERIFICATION PENDING — official primary source retrieval pending`.
5. Two fictional specimens stamped `FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE` in all three languages:
   - Specimen 1: Defence Objection Application & Audit Checklist challenging uncertified CCTV/WhatsApp/CDR electronic exhibits under Sec. 63 BSA;
   - Specimen 2: Step-by-Step Cross-Examination Contradiction Script (Commit → Confront → Prove through IO) under Sec. 148 BSA / Sec. 181 BNSS.
6. Five quiz questions grounded strictly in verified statutory text or retrieved official SC PDFs.

## Import schema reference (existing, do not extend)

~~~ts
interface PracticalLesson {
  id: string; slug: string; courseSlug: string;
  title: string; titlePa: string; titleHi: string;
  summary: string; summaryPa: string;
  whoPerforms: string; whichOffice: string; requiredDocument: string;
  governingStatute: string; nextStep: string;
  commonObjections: string; remedyProcedure: string;
  checklist: string[];
  bareActRefs: { oldLaw: string; newLaw: string; note: string }[];
  contentEn: string; contentPa: string; contentHi: string;   // Markdown (CommonMark; avoid pipe tables — renderer has no GFM plugin)
  mcqs: { id: string; question: string; options: string[]; correctIndex: number; explanation: string; statuteRef: string }[];
}
~~~

Location: /workspace/projects/CLPAV4/lib/legal-data.ts, export ACADEMY_COURSES. Renderer: components/LessonDetailClient.tsx.

Return your draft as three Markdown blocks (contentEn, contentPa, contentHi), plus proposed checklist items, bareActRefs and MCQs, plus a verification table: item | source URL | retrieved? yes/no | status.
