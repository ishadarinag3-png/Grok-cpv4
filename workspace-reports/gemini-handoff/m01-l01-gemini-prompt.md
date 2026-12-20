# Gemini Research Prompt — CLPAV4 m01-l01 (next chapter)

**Chapter:** Module 01 · Chapter 01 — "Opposing Police Remand & Verifying Arrest Legality (Sec. 35 & 187 BNSS)"
**Lesson id:** m01-l01 · **Route:** /courses/module-1-fir-investigation-remand-bnss/opposing-police-remand-section-187-bnss
**File:** /workspace/projects/CLPAV4/lib/legal-data.ts (course module-1-fir-investigation-remand-bnss)
**Existing governing statute field:** Sections 35, 47, 48, 53 & 187 BNSS 2023 (Old Sections 41, 41A, 50 & 167 CrPC 1973); Article 22 Constitution of India.

## Rules for Gemini (mandatory)

1. Research support only. Output is a DRAFT for the owner's review; never mark anything verified or published.
2. Zero fabrication: do not invent judgments, citations, case numbers, paragraph numbers, High Court Rule/Chapter numbers, fees, counter timings, room numbers or Sangrur/Sunam desk practices.
3. Cite only official primary sources you actually opened: https://highcourtchd.gov.in/ (Rules and Orders volumes), https://sangrur.dcourts.gov.in/, https://www.indiacode.nic.in/, https://www.sci.gov.in/, https://scr.sci.gov.in/scrsearch/, https://judgments.ecourts.gov.in/, https://egazette.gov.in/. Give the exact URL for every citation.
4. If a source cannot be opened, write "VERIFICATION PENDING — official primary source retrieval pending" for that item and continue.
5. Any local Sangrur/Sunam practice not stated in an official document: mark "PENDING LOCAL VERIFICATION".
6. Keep the existing lesson id, slug and route unchanged. Do not propose infrastructure changes.
7. Fictional specimens must carry "FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE".
8. Provide English, Punjabi (Gurmukhi) and Hindi (Devanagari) with substantive parity; mark PA/HI as educational translations; no Devanagari danda (U+0964) inside Punjabi; no Gurmukhi inside Hindi.

## Task

Prepare research notes to expand m01-l01 into a full chapter with the Master Directive §8 A–R structure and §17 five levels (Beginner, Law Student, Junior Advocate, Practising Advocate, Advanced Research):

1. Official text of BNSS 2023 sections 35, 36, 47, 48, 53, 57, 58, 187 and Article 22 of the Constitution — quote only retrieved text, with URLs.
2. Corresponding CrPC 1973 provisions and the transitional position for proceedings begun before 1 July 2024 — only from official commencement/savings text.
3. P&H High Court Rules and Orders, Volume III, Chapter 11 Part B (Remands to Police Custody) — verify rule numbers from the official PDF.
4. Leading Supreme Court judgments on arrest safeguards and remand (e.g., guidelines on arrest and detention) — include only if retrieved from an official source with full metadata; otherwise "VERIFICATION PENDING".
5. Punjab police / court-office steps at remand hearings in Sangrur/Sunam — any local practice not in an official document: "PENDING LOCAL VERIFICATION".
6. Fictional remand-objection drafting specimen stamped "FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE".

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

Location: /workspace/projects/CLPAV4/lib/legal-data.ts, export ACADEMY_COURSES. Renderer: components/LessonDetailClient.tsx (renders bodies as Markdown, matrix fields, checklist, bare-act refs, MCQs).

Return your draft as three Markdown blocks (contentEn, contentPa, contentHi), plus proposed checklist items, bareActRefs and MCQs, plus a verification table: item | source URL | retrieved? yes/no | status.
