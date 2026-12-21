# CLPAV4 — Accessibility Audit Report (Repair Phase 08)

**Date:** 2026-12-21 (IST)  
**Engine:** `axe-core` (WCAG 2.0/2.1 Level A & AA ruleset: `wcag2a`, `wcag2aa`) via Playwright Chromium against `http://127.0.0.1:3189`.

## Defect Found & Repaired
- **BUG-009 (`scrollable-region-focusable`, Serious, on `/`):** The horizontally scrollable `<pre>` template preview in `components/DraftingLabSection.tsx` (line 211) lacked keyboard focusability.
- **Fix:** Added `tabIndex={0}` and `aria-label="Drafting template preview"` to the `<pre>` element.
- **Re-verification:** Re-ran `axe-core` on `/` after production rebuild — confirmed **0 WCAG 2.1 AA violations** (`HOME_AXE_VIOLATIONS_AFTER_FIX=0`).

## Additional Accessibility Improvements
- Added explicit `lang="pa"`, `lang="hi"`, and `lang="en"` attributes on lesson content containers in `components/LessonDetailClient.tsx` for screen-reader and text-to-speech pronunciation accuracy.
- Verified `role="note"`, `role="status"`, and `role="alert"` semantics on Hindi stub disclosures and lazy-loaded monograph panels.
- Preserved modal focus trapping (`useModalFocusTrap`) in `AccessibleDialog` and `MobileNavigation`, Classical Light / Imperial Dark / Focused Reading themes, and reduced-motion support.

## Final Automated WCAG 2.1 AA Results

| Route | Violations Before | Violations After |
|---|---:|---:|
| `/` | 1 (`scrollable-region-focusable`) | **0** |
| `/courses` | 0 | **0** |
| `/courses/module-0-orientation-punjab-criminal-courts/navigating-court-offices-sangrur-sunam` | 0 | **0** |
| `/judgments` | 0 | **0** |
| `/practice-hub` | 0 | **0** |
| `/special-statutes` | 0 | **0** |
| `/advanced-practice` | 0 | **0** |
