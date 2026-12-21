# CLPAV4 — Mobile & Responsive Verification Report (Repair Phase 08)

**Date:** 2026-12-21 (IST)  
**Environment:** Headless Chromium (`/usr/bin/google-chrome` via `playwright-core@1.59.1`) against production server `http://127.0.0.1:3189`.  
**Important Disclosure:** All mobile checks were executed in **simulated browser viewports** on Linux Chromium. **No physical iPhone or iOS WebKit device was tested** (physical iPhone verification remains an owner acceptance step).

## Viewport Matrix Tested
Viewports: `320×568`, `375×667`, `390×844`, `430×932`, `768×1024`, `1280×800`.

| Route | HTTP | 320px | 375px | 390px | 430px | 768px | 1280px | Uncaught Page Errors |
|---|---:|---|---|---|---|---|---|---:|
| `/` | 200 | Pass (0 overflow) | Pass (0 overflow) | Pass (0 overflow) | Pass (0 overflow) | Pass (0 overflow) | Pass (0 overflow) | 0 |
| `/courses` | 200 | Pass (0 overflow) | Pass (0 overflow) | Pass (0 overflow) | Pass (0 overflow) | Pass (0 overflow) | Pass (0 overflow) | 0 |
| `/courses/module-0-orientation-punjab-criminal-courts/navigating-court-offices-sangrur-sunam` | 200 | Pass (0 overflow) | Pass (0 overflow) | Pass (0 overflow) | Pass (0 overflow) | Pass (0 overflow) | Pass (0 overflow) | 0 |
| `/judgments` | 200 | Pass (0 overflow) | Pass (0 overflow) | Pass (0 overflow) | Pass (0 overflow) | Pass (0 overflow) | Pass (0 overflow) | 0 |
| `/practice-hub` | 200 | Pass (0 overflow) | Pass (0 overflow) | Pass (0 overflow) | Pass (0 overflow) | Pass (0 overflow) | Pass (0 overflow) | 0 |
| `/special-statutes` | 200 | Pass (0 overflow) | Pass (0 overflow) | Pass (0 overflow) | Pass (0 overflow) | Pass (0 overflow) | Pass (0 overflow) | 0 |
| `/advanced-practice` | 200 | Pass (0 overflow) | Pass (0 overflow) | Pass (0 overflow) | Pass (0 overflow) | Pass (0 overflow) | Pass (0 overflow) | 0 |

## Interactive Controls Verified in Chromium
- Mobile header navigation button verified at `390×844`.
- Lazy-loaded `AC01` Study Companion expand button verified on `/courses` (fetches `/api/academic-phases/AC01` and renders `AC01.C01`–`S01` cleanly).
- MCQ radio selection verified on `m00-l01`.
- Language switcher (`हिन्दी`) and honest Hindi Summary Stub disclosure verified on `m05-l02`.
- Note on Firestore offline console log: In isolated local testing without live Firestore backend access, the Firebase SDK logs an expected offline fallback notice on Firestore-backed views (`/judgments`, `/practice-hub`, `/advanced-practice`) and gracefully renders local canonical content with 0 uncaught exceptions.
