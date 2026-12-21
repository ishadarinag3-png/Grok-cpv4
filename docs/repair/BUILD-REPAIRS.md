# CLPAV4 — Build & TypeScript Hygiene Repairs (Repair Phase 02)

- **Priority:** P0 — Release Blocker
- **Date (IST):** Monday, 21 December 2026

## Root Cause Analysis

1. The independent audit of the exported ZIP recorded 29 TypeScript errors from machine-specific absolute imports inside `workspace-reports/cdr-work/*.ts`. Although `workspace-reports/` is not present inside `/workspace/projects/CLPAV4`, `tsconfig.json` only excluded `["node_modules"]`, so any checkout or mirror that includes `workspace-reports/` compiled scratch report scripts as part of the application.
2. `next.config.ts` had `eslint: { ignoreDuringBuilds: true }`, allowing production builds to skip ESLint verification.

## Changes Applied

1. **`tsconfig.json`:** Safely merged `"workspace-reports"` into `exclude`: `["node_modules", "workspace-reports"]`. Strict TypeScript checking (`"strict": true`, `"noEmit": true`) remains fully enforced for all application code and tests.
2. **`next.config.ts`:** Changed `eslint.ignoreDuringBuilds` from `true` to `false` (keeping `typescript.ignoreBuildErrors: false`).
3. **`.gitignore`:** Added `workspace-reports/cdr-work/` to prevent generated scratch report scripts from entering application commits.

## Verification Evidence

- `npx tsc --noEmit`: **Exit 0** (0 errors)
- `npm run lint`: **Exit 0** (0 errors)
- `npm run build`: **Exit 0** (production build succeeded with ESLint enforced during build)
