# CLPAV4 — Final Automated Test & Verification Results (Repair Phase 12)

**Date:** 2026-12-21 (IST)  
**Branch:** `glow-development`  

| Verification Layer | Command / Engine | Passed | Failed | Skipped | Exit Code |
|---|---|---:|---:|---:|---:|
| TypeScript Strict Check | `npx tsc --noEmit` | 0 errors | 0 | 0 | 0 |
| ESLint | `npm run lint` | 0 errors, 0 warnings | 0 | 0 | 0 |
| Unit & Regression Tests | `bun test tests/unit` (88 files) | **604** | **0** | **0** | 0 |
| Production Build | `npm run build` (Next.js 15.5.29, 68 static pages) | Clean | 0 | 0 | 0 |
| Integration Tests | `SMOKE_BASE_URL=http://127.0.0.1:3189 INTEGRATION_BASE_URL=http://127.0.0.1:3189 bun test tests/integration` (29 files) | **116** | **0** | **0** | 0 |
| Playwright Responsive (6 viewports × 7 routes) | `playwright-core` + `/usr/bin/google-chrome` | **42/42** viewport checks (0 overflow) | **0** | **0** | 0 |
| Playwright Accessibility (WCAG 2.1 AA) | `axe-core` across 7 core routes | **7/7** routes (0 violations after BUG-009 fix) | **0** | **0** | 0 |
| Static & Core Route HTTP Audit | 32 routes on `127.0.0.1:3189` | **32/32** HTTP 200 | **0** | **0** | 0 |
| Clean ZIP Extract Fresh Build | `CLPAV4-REPAIRED-VERIFIED.zip` → `/tmp/clpav4-zip-verify` | Verified (see Final Report) | 0 | 0 | 0 |
