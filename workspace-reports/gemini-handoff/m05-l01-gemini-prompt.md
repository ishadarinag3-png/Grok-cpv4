# Gemini Research Prompt — CLPAV4 next chapter after m04-l01

**Chapter:** Module 05 · Chapter 01 — "Release of Seized Vehicles & Case Property on Supurdari (Sec. 497 & 503 BNSS)"
**Lesson id:** `m05-l01` · **Route:** `/courses/module-5-superdari-seized-property-practice/vehicle-seized-property-release-supurdari-bnss`
**File:** `/workspace/projects/CLPAV4/lib/curriculum-phase03.ts` (course `module-5-superdari-seized-property-practice`, export `PHASE_03_ACADEMY_COURSES`)
**Existing governing statute field:** `Sections 497 & 503 BNSS 2023 (Old Sections 451 & 457 CrPC 1973); Section 531 BNSS for pre-01.07.2024 proceedings.`
**Current state (register):** EN 263w, PA 109w, HI 41w; 1 MCQ; 5 checklist; 2 refs; `Partially developed`.

## Rules for Gemini (mandatory)

1. Research support only. Output is a DRAFT for the owner's review; never mark anything verified or published.
2. Zero fabrication: do not invent judgments, citations, case numbers, paragraph numbers, statutory wording, Punjab Police Malkhana Register No. 19 column formats, RTO/Vahan verification SOPs, or Sangrur/Sunam trial court desk practices.
3. Cite only official primary sources actually opened: `https://egazette.gov.in/`, `https://www.indiacode.nic.in/`, `https://highcourtchd.gov.in/`, `https://sangrur.dcourts.gov.in/`, `https://www.sci.gov.in/`, `https://scr.sci.gov.in/scrsearch/`, `https://judgments.ecourts.gov.in/`. If a primary source cannot be retrieved, write `VERIFICATION PENDING — official primary source retrieval pending`.
4. Never use the term `good_law`.
5. Keep the four crosswalk/status labels distinct: `equivalent`, `partial_correspondence`, `newly_introduced`, `repealed`.
6. Mark all Punjabi and Hindi blocks as educational translations. **STRICT SCRIPT PURITY (ZERO SELF-NOTES):** `contentPa` MUST contain **0** Devanagari characters (U+0900–U+097F, including danda `।`) — do NOT include Hindi Devanagari terms inside `contentPa`'s glossary! `contentHi` MUST contain **0** Gurmukhi characters (U+0A00–U+0A7F) — do NOT include Punjabi Gurmukhi terms inside `contentHi`'s glossary! Never emit internal reasoning or self-correction notes inside the output text.
7. Avoid Markdown pipe tables (the renderer `components/LessonDetailClient.tsx` has no GFM table plugin — use clean CommonMark headings, bulleted lists, and numbered lists only).
8. Every fictional specimen must carry `FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE` (and exact PA / HI equivalents in `contentPa` and `contentHi`).
9. Chapter status label inside content: `Draft — Legal Verification Pending`.

## Required depth & structure (Sections A–R across all 5 levels in EN, PA, and HI)

Produce complete, high-parity trilingual teaching blocks (`contentEn`, `contentPa`, `contentHi`) covering **all 18 sections (A–R)** across **Levels 1 to 5** (Level 1 Beginner -> Level 2 Law Student -> Level 3 Junior Advocate -> Level 4 Practising Advocate -> Level 5 Advanced Research):

1. **Statutory Framework & Typed Crosswalk:**
   - **BNSS 2023 Chapter XXXVI (Disposal of Property):** Verify Sections **497** (order for custody and disposal of property pending trial — including the **new BNSS timelines**: statement/photograph/videography within 14 days and disposal/release within 30 days), **498** (order for disposal at conclusion of trial), **503** (procedure by police upon seizure of property / Magistrate release before inquiry or trial), **504** (procedure where no claimant appears within 6 months), **505** (power to sell perishable property), and **531** (repeal & savings for pre-01.07.2024 FIRs/trials).
   - **CrPC 1973 Chapter XXXIV:** Sections **451**, **452**, **457**, **458**, **459**.
   - **Special-Statute Overlaps (Punjab District Practice):** NDPS Act 1985 Sections **60(3)** & **63** (conveyance confiscation & release of vehicle to innocent registered owner), Punjab Excise Act 1914 Section **78(2)** / vehicle release security conditions (flag exact section text `VERIFICATION PENDING` unless retrieved from an official Gazette/India Code PDF), and Motor Vehicles Act / hypothecation (financier vs. registered owner).
2. **Practical Punjab District Court Workflow (Sangrur / Sunam):**
   - Filing Supurdari application before Illaqa Magistrate / Special Judge -> Court calling Police Report from SHO/MHC (Malkhana Register No. 19 verification, engine/chassis verification, "not required for further investigation" / "not involved in other FIR" report) -> Arguments & conditional release order -> Furnishing **Supurdarinama** bond & solvent surety before Criminal Ahlmad -> Issuance of **Release Robkar** -> Presentation at Police Station Malkhana, photo/video Panchnama, and taking physical delivery of vehicle/property. Mark all unretrieved local Sangrur/Sunam desk rules, bond valuation customs, and MHC Register No. 19 local practices as `PENDING LOCAL VERIFICATION`.
3. **Leading Supreme Court Jurisprudence (§9 Metadata Audit — verify against official `api.sci.gov.in` PDFs; never fabricate):**
   - *Sunderbhai Ambalal Desai v. State of Gujarat* (2002) 10 SCC 283 (landmark guidelines on expeditious release of seized vehicles, valuable articles, currency, and liquor — avoiding rotting in police stations)
   - *General Insurance Council & Ors. v. State of Andhra Pradesh* (2010) 6 SCC 768 (insurer/owner release directions supplementing *Sunderbhai*)
   - *Bishwajit Dey v. State of Assam* (2025) (Supreme Court decision on interim release of seized vehicle in NDPS cases to innocent registered owner under Sec. 451 CrPC / Sec. 497 BNSS — verify exact date, coram, neutral citation, and holding from `api.sci.gov.in`)
   - *Sainaba v. State of Kerala* (2022) / *Denash v. State of Tamil Nadu* (2025) (if retrieved from official `api.sci.gov.in` PDF; otherwise flag `VERIFICATION PENDING`)
   - Any directly retrieved official Punjab & Haryana High Court judgment on vehicle Supurdari / NDPS / Excise release (otherwise flag `VERIFICATION PENDING`).
4. **Two Fictional Specimens** stamped `FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE` in all three languages:
   - **Specimen 1:** Application for Release of Seized Vehicle on Supurdari u/s 497 / 503 BNSS 2023 (with RC, Insurance, Aadhaar, Hypothecation NOC checklist, and standard undertakings not to alter/sell/change colour and to produce when directed);
   - **Specimen 2:** Draft Supurdarinama Bond & Surety Affidavit + MHC/IO Police Report Scrutiny Checklist.
5. **Five Quiz Questions (MCQs)** grounded strictly in verified statutory text or retrieved official SC PDFs.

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
  contentEn: string; contentPa: string; contentHi: string;   // Markdown (CommonMark; NO pipe tables — renderer has no GFM plugin)
  mcqs: { id: string; question: string; options: string[]; correctIndex: number; explanation: string; statuteRef: string }[];
}
~~~

Location: `/workspace/projects/CLPAV4/lib/curriculum-phase03.ts`, export `PHASE_03_ACADEMY_COURSES`. Renderer: `components/LessonDetailClient.tsx`.

Return your draft as three Markdown blocks (`contentEn`, `contentPa`, `contentHi`), plus proposed `checklist`, `bareActRefs`, and `mcqs`, plus a verification list (CommonMark list format, NO pipe tables): item — source URL — retrieved? yes/no — status.
