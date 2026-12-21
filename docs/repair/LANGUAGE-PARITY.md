# CLPAV4 — Multilingual Content Parity Audit (Repair Phase 07)

**Date:** 2026-12-21 (IST)  
**Scope:** All 15 core lessons (`m00-l01`–`m10-l01`), all 110 Advanced Practice chapters (`lib/advanced-practice/lesson-bodies.ts`), and UI language attributes.

## Key Findings
1. **Script Purity (Punjabi Gurmukhi):**
   - **0 Devanagari letters** (`U+0900–U+0963`, `U+0966–U+097F`) found in any Punjabi (`PA`) field across all 15 core lessons and all 110 Advanced Practice chapters.
   - Note: Standard Unicode danda punctuation (`U+0964` `।`, `U+0965` `॥`) is officially shared between Gurmukhi and Devanagari in Unicode.
2. **Core Lessons (15 Lessons across Modules 00–10):**
   - **English (`EN`):** 15/15 complete draft lessons (28,202–107,249 chars each).
   - **Punjabi Gurmukhi (`PA`):** 15/15 complete draft lessons (18,452–56,882 chars each).
   - **Hindi Devanagari (`HI`):** 15/15 complete draft lessons (`m00-l01` through `m10-l01`, 19,307–59,712 chars each; all 9 former summary stubs `m05-l02`–`m10-l01` expanded to full line-by-line structural parity with `Draft — Legal Verification Pending` disclosure).
3. **Advanced Practice (110 Chapters):**
   - **110/110** chapters contain full bilingual `EN` + `PA` (Gurmukhi) bodies with 0 Devanagari letters in PA.
4. **Repairs Implemented:**
   - Added explicit `lang="pa"`, `lang="hi"`, and `lang="en"` attributes plus `font-gurmukhi` / `font-devanagari` classes to lesson body containers in `components/LessonDetailClient.tsx`.
   - Retained the defensive `role="note"` **Hindi Summary Stub** fallback banner in `components/LessonDetailClient.tsx` (`contentHi.length < 1500 && contentEn.length > 5000`) for any future un-translated custom lesson, while completing all 9 canonical Hindi lessons (`m05-l02`–`m10-l01`).

## Exact Core Lesson Language Coverage Matrix

| Lesson ID | Slug | EN Chars | PA Chars (Gurmukhi) | HI Chars (Devanagari) | PA Devanagari Letters | Hindi Status |
|---|---|---:|---:|---:|---:|---|
| `m00-l01` | `navigating-court-offices-sangrur-sunam` | 28,202 | 18,452 | 19,307 | 0 | FULL DRAFT (Legal Verification Pending) |
| `m01-l01` | `opposing-police-remand-section-187-bnss` | 32,626 | 29,326 | 30,057 | 0 | FULL DRAFT (Legal Verification Pending) |
| `m02-l01` | `bail-drafting-and-surety-robkar-workflow` | 51,389 | 28,894 | 30,006 | 0 | FULL DRAFT (Legal Verification Pending) |
| `m03-l01` | `ndps-mandatory-safeguards-42-50-52a` | 56,199 | 39,198 | 40,365 | 0 | FULL DRAFT (Legal Verification Pending) |
| `m04-l01` | `electronic-evidence-section-63-bsa-and-cross-exam` | 52,232 | 25,684 | 26,426 | 0 | FULL DRAFT (Legal Verification Pending) |
| `m05-l01` | `vehicle-seized-property-release-supurdari-bnss` | 40,889 | 27,926 | 29,220 | 0 | FULL DRAFT (Legal Verification Pending) |
| `m05-l02` | `malkhana-verification-ndps-excise-confiscation-objections` | 107,249 | 56,882 | 59,712 | 0 | FULL DRAFT (Legal Verification Pending) |
| `m06-l01` | `discharge-and-framing-of-charge-bnss-trial` | 53,417 | 29,701 | 31,351 | 0 | FULL DRAFT (Legal Verification Pending) |
| `m06-l02` | `statement-of-accused-351-bnss-defence-and-arguments` | 71,594 | 43,475 | 46,436 | 0 | FULL DRAFT (Legal Verification Pending) |
| `m07-l01` | `relevancy-confessions-and-section-23-bsa-discovery` | 78,431 | 51,746 | 53,411 | 0 | FULL DRAFT (Legal Verification Pending) |
| `m07-l02` | `documentary-proof-exhibits-marks-and-objections` | 82,278 | 46,572 | 48,554 | 0 | FULL DRAFT (Legal Verification Pending) |
| `m08-l01` | `prior-statement-contradiction-148-bsa-and-impeachment` | 57,884 | 34,151 | 35,723 | 0 | FULL DRAFT (Legal Verification Pending) |
| `m08-l02` | `cross-examining-io-recovery-and-medical-witnesses` | 84,094 | 47,860 | 49,571 | 0 | FULL DRAFT (Legal Verification Pending) |
| `m09-l01` | `appeals-suspension-of-sentence-and-528-bnss-quashing` | 95,222 | 45,694 | 48,057 | 0 | FULL DRAFT (Legal Verification Pending) |
| `m10-l01` | `private-complaints-223-bnss-ni-act-and-po-quashing` | 88,736 | 39,111 | 40,772 | 0 | FULL DRAFT (Legal Verification Pending) |
