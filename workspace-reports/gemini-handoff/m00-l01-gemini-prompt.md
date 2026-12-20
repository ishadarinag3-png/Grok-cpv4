# Gemini Research Prompt — CLPAV4 m00-l01

**Chapter:** Module 00 · Chapter 01 — "Who Does What: Reader, Ahlmad, Naib Court, Nazir & Copying Agency"
**Lesson id:** m00-l01 · **Route:** /courses/module-0-orientation-punjab-criminal-courts/navigating-court-offices-sangrur-sunam
**Current status:** Draft content available — Draft — Legal Verification Pending (developed 20 December 2026)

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

Review and strengthen the existing draft of m00-l01. Focus on closing these outstanding items:

1. Retrieve the official text of BNSS 2023, BSA 2023 and CrPC 1973 from India Code or the Gazette. Verify: the BNSS provision corresponding to CrPC s. 303 (right to be defended by a pleader), the provisions on supply of copies of the police report and documents to the accused (CrPC s. 207 → BNSS), copies of judgment to the accused (CrPC s. 363 / old s. 371 → BNSS), custody and disposal of property (CrPC s. 451 → BNSS), and certified copies (Evidence Act s. 76 → BSA). Report exact section numbers and quote only text you retrieved.
2. Search official judgment databases (SCI, SCR, eCourts judgments, P&H High Court) for decisions on maintenance or loss of court records, certified copies, or accountability of court ministerial staff / Malkhana. Include a judgment only with title, court, date, case number, official URL and holding.
3. Find any official Sangrur District Court or High Court document describing the duties of the Naib Court, Filing Branch, Court Manager, and local counter timings, fees or office locations in Sangrur and Sunam.

Already verified in the draft (do not contradict without an official source): Vol. IV Ch. 16 Part C (inspection) and Part D (custody), Vol. IV Ch. 17 (Copies Rules, 1965), Vol. IV Ch. 19 Part A (record maintenance), Vol. IV Ch. 6 Part A (process-serving), Vol. IV Ch. 10 Part A (Malkhanas), Vol. III Ch. 11 Part E (property sent by police), Vol. III Ch. 9 Part B (Nazarat), Sangrur District Court forms page.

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
