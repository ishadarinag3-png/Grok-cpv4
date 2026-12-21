# CLPAV4 — Remaining Work & Owner-Gated Items (Priority Order)

**Date:** 2026-12-21 (IST)

1. **[P0 — Legal / Owner Gate] Independent Legal Verification of All Draft Content:** Every core lesson, advanced chapter, judgment brief, and Academic Companion monograph (AC01–AC31, AC33) carries `Draft — Legal Verification Pending` and must be reviewed against India Code, Supreme Court of India, Punjab & Haryana High Court, and Sangrur/Sunam local practice before any public launch.
2. **[P1 — Content] Complete Academic Companion AC32 (NDPS Act 1985) Part 2:** Part 1 (`S01`–`S13`, 27,255 words) is saved; Part 2 (`S14`–`S25`) remains paused per owner usage cap until resumed.
3. **[P1 — Translation] Expand 9 Core Hindi Summary Stubs (`m05-l02`–`m10-l01`):** Currently 208–246 chars each and clearly disclosed with an honest Hindi Summary Stub UI banner; full legally verified Hindi translations remain pending.
4. **[P1 — Cloud / Owner Gate] Live Firebase & Production Launch Gates (Phases 35, 40, 55):** Deploy `firestore.rules`, verify live Google Sign-In + Firestore sync, configure `GEMINI_API_KEY` / `RESEARCH_TOKEN_SECRET` only when owner authorizes AI tutor routes, and activate the `/daily-judgments` intake feed.
5. **[P2 — Device QA] Physical iPhone & iOS Safari Testing:** Simulated Chromium mobile viewports (320px–430px) passed with 0 overflows, but physical iPhone / iOS WebKit testing has not yet been performed.
6. **[P3 — Optional Supply-Chain Hardening] Pin GitHub Actions SHAs:** Pin `actions/checkout@v4` and `oven-sh/setup-bun@v2` in `.github/workflows/clpav4-quality.yml` to full commit SHAs if desired.
