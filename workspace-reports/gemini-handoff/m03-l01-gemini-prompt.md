# Gemini Research Prompt — CLPAV4 next chapter after m02-l01

**Chapter:** Module 03 · Chapter 01 — "NDPS Act Compliance Audit: Sections 42, 50, 52A Sampling & Chain of Custody"
**Lesson id:** m03-l01 · **Route:** /courses/module-3-ndps-special-statutes-punjab/ndps-mandatory-safeguards-42-50-52a
**File:** /workspace/projects/CLPAV4/lib/legal-data.ts (course module-3-ndps-special-statutes-punjab)
**Existing governing statute field:** NDPS Act, 1985 (Sections 21, 22, 29, 36A, 37, 42, 50, 52A, 55, 57) & NDPS (Seizure, Storage, Sampling and Disposal) Rules, 2022.
**Current state (register):** EN 184w, PA 54w, HI 28w; 1 MCQ; 5 checklist; 1 ref; `Partially developed`.

## Rules for Gemini (mandatory)

1. Research support only. Output is a DRAFT for the owner's review; never mark anything verified or published.
2. Zero fabrication: do not invent judgments, citations, case numbers, paragraph numbers, statutory wording, NDPS Rules 2022 rule/form numbers, Malkhana register numbers, FSL turnaround times, or Sangrur Special Court desk practices.
3. Cite only official primary sources actually opened: https://egazette.gov.in/, https://www.indiacode.nic.in/, https://highcourtchd.gov.in/, https://sangrur.dcourts.gov.in/, https://www.sci.gov.in/, https://scr.sci.gov.in/scrsearch/, https://judgments.ecourts.gov.in/. If a primary source cannot be retrieved, write "VERIFICATION PENDING — official primary source retrieval pending".
4. Never use the term `good_law`.
5. Keep the four crosswalk/statutory comparison types distinct where BNSS 2023 / BSA 2023 interact with NDPS Act, 1985: `equivalent`, `partial_correspondence`, `newly_introduced`, `repealed`.
6. Label all fictional specimens: `FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE`.
7. Mark PA and HI blocks as educational translations and keep full substantive parity across all three languages (full A–R sections and all 5 levels in EN, PA, and HI — do not compress PA or HI). Keep Punjabi strictly pure Gurmukhi (ZERO Devanagari characters, including ZERO danda U+0964) and Hindi strictly pure Devanagari (ZERO Gurmukhi characters).

## Required output (Directive 2 §8 A–R & §17 Levels 1–5)

1. Full §8 A–R structure in English, Punjabi (Gurmukhi) and Hindi (Devanagari), covering Levels 1–5 (Beginner, Law Student, Junior Advocate, Practising Advocate, Advanced Research).
2. Governing statutory text verified against India Code / Gazette of India: NDPS Act, 1985 Sections 2(viia)/(xxiiia) (commercial & small quantity), 21, 22, 29, 35, 36A, 37, 41, 42, 43, 50, 52A, 54, 55, 57, plus the NDPS (Seizure, Storage, Sampling and Disposal) Rules, 2022 (G.S.R. 899(E), dated 23 December 2022 — verify exact rules and Form numbers from official Gazette; otherwise mark VERIFICATION PENDING).
3. Step-by-step NDPS challan compliance audit: Ruqa & secret information memo (Sec. 42(1)–(2) writing down & 72-hour transmission to immediate official superior), personal search vs. bag/vehicle search & Gazetted Officer/Magistrate option (Sec. 50), Magistrate inventory & representative sampling certification (Sec. 52A & 2022 Rules), Form 29 / CFSL form, Malkhana Register No. 19 & Road Certificate chain of custody, and Sec. 37 twin conditions for commercial quantity bail.
4. Punjab practice: Special Court (NDPS) Sangrur & Illaqa Magistrate Sec. 52A certification workflow, Punjab Police Rules / FSL Mohali / Bathinda / Amritsar chain-of-custody checkpoints — any local step not verified in an official primary source: "PENDING LOCAL VERIFICATION".
5. Leading Supreme Court judgments on NDPS Sections 42, 50, 52A, and 37 (e.g., *Karnail Singh*, *Vijaysinh Chandubha Jadeja*, *Mohan Lal*, *Union of India v. Mohanlal* (2016), *Simarnjit Singh*, *Yusuf @ Asif*, *Mohammed Khalid*, *Rabi Prakash*, *Tofan Singh*) — include full §9 metadata (title, court, case number, date, coram, bench strength, official URL, verified paragraphs, ratio, practical application) ONLY if directly retrieved from `api.sci.gov.in` / `scr.sci.gov.in`; otherwise mark "VERIFICATION PENDING".
6. Fictional NDPS challan compliance audit memo AND fictional Sec. 52A / chain-of-custody defence cross-examination checklist stamped `FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE`.
7. Five quiz questions grounded only in retrieved official statutory/rule text or verified SC PDFs.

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
