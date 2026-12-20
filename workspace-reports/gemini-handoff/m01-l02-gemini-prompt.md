# Gemini Research Prompt — CLPAV4 next chapter after m01-l01

> **Note on file name:** this file is saved as `m01-l02-gemini-prompt.md` as requested, but Module 01 has only one lesson (`m01-l01`). The next chapter in the existing curriculum sequence is **Module 02 · Chapter 01, `m02-l01`**.

**Chapter:** Module 02 · Chapter 01 — "Structuring Bail Arguments, Parity, Custody & Robkar Release Workflow"
**Lesson id:** m02-l01 · **Route:** /courses/module-2-bail-jurisprudence-punjab-practice/bail-drafting-and-surety-robkar-workflow
**File:** /workspace/projects/CLPAV4/lib/legal-data.ts (course module-2-bail-jurisprudence-punjab-practice)
**Existing governing statute field:** Sections 480, 482, 483, 484 & 187(3) BNSS 2023 (Old Sections 437, 438, 439, 441 & 167(2) CrPC 1973).
**Current state (register):** EN 170w, PA 58w, HI 22w; 1 MCQ; 5 checklist; 2 refs; `Partially developed`.

## Rules for Gemini (mandatory)

1. Research support only. Output is a DRAFT for the owner's review; never mark anything verified or published.
2. Zero fabrication: do not invent judgments, citations, case numbers, paragraph numbers, statutory wording, High Court Rule/Chapter numbers, fees, counter timings, room numbers or Sangrur/Sunam desk practices.
3. Cite only official primary sources actually opened: https://egazette.gov.in/, https://www.indiacode.nic.in/, https://highcourtchd.gov.in/, https://sangrur.dcourts.gov.in/, https://www.sci.gov.in/, https://scr.sci.gov.in/scrsearch/, https://judgments.ecourts.gov.in/. Give the exact URL for every citation. (If a live official site does not respond, an Internet Archive copy of the same official URL may be used, and must be disclosed as such.)
4. If a source cannot be opened, write "VERIFICATION PENDING — official primary source retrieval pending" for that item and continue.
5. Any local Sangrur/Sunam practice not stated in an official document: mark "PENDING LOCAL VERIFICATION".
6. Keep the existing lesson id, slug and route unchanged. Do not propose infrastructure changes. Do not use the classification `good_law`.
7. Fictional specimens must carry "FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE".
8. Provide English, Punjabi (Gurmukhi) and Hindi (Devanagari) with substantive parity; mark PA/HI as educational translations; no Devanagari (including danda U+0964) inside Punjabi; no Gurmukhi inside Hindi.
9. Keep the four statutory crosswalk categories distinct: `equivalent`, `partial_correspondence`, `newly_introduced`, `repealed`.

## Already retrieved official sources (reuse; cached in /workspace/m01l01-research)

- BNSS 2023 Gazette, CG-DL-E-25122023-250884: https://egazette.gov.in/WriteReadData/2023/250884.pdf (Internet Archive copy) — use for ss. 478–496 (bail chapter) and s. 187(3).
- CrPC 1973 India Code compilation: https://www.indiacode.nic.in/bitstream/123456789/15272/1/the_code_of_criminal_procedure,_1973.pdf (Internet Archive copy) — ss. 436–450.
- P&H High Court Rules and Orders PDFs cached in /workspace/m00l01-research/pdf (Volume III / IV chapters on bail and bail bonds, if present — verify chapter titles from the PDFs themselves before citing).

## Task

Prepare research notes to expand m02-l01 into a full chapter with the Master Directive §8 A–R structure and §17 five levels (Beginner, Law Student, Junior Advocate, Practising Advocate, Advanced Research):

1. Official text of BNSS bail provisions (regular bail, anticipatory bail, High Court/Sessions powers, bonds and sureties, cancellation) and default bail under s. 187(3) — quote only retrieved text, with URLs.
2. Corresponding CrPC provisions (ss. 436, 436A, 437, 438, 439, 441, 167(2)) with the four-way crosswalk and the s. 531 BNSS transitional position.
3. Separate treatment of regular, anticipatory, default, interim bail and cancellation; parity with co-accused.
4. Punjab practice: P&H High Court Rules and Orders on bail bonds / sureties; the post-order release (Robkar) workflow to District Jail Sangrur — any local step not in an official document: "PENDING LOCAL VERIFICATION".
5. Leading Supreme Court judgments on bail principles — include only if retrieved from an official source with full §9 metadata (title, court, case number, date, coram, bench strength, official URL, verified paragraphs, ratio, practical application); otherwise "VERIFICATION PENDING".
6. Fictional bail application and surety/Robkar checklist specimens stamped "FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE", with paragraph-by-paragraph explanation.
7. Five quiz questions grounded only in retrieved statutory or rule text.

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
