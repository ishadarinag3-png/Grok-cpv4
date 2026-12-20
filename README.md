# Criminal Law Practice Academy (CLPA)

> **Learn the Law. Understand the Courts. Practise Independently.**  
> *Developed by Shergill*

An Indian LegalTech and practical criminal litigation academy built with Next.js App Router, TypeScript, Tailwind CSS, Firebase Firestore + Authentication, and server-side Gemini AI, tailored to Punjab criminal practice across Sangrur District Courts, Sunam Court Complex, and the Punjab and Haryana High Court.

## Architecture Overview
- **Framework**: Next.js 15.4.9 (App Router), React 19.2.1, TypeScript 5.9.3 (`strict: true`), Tailwind CSS 4.1.11.
- **Persistence & Auth**: Dedicated isolated Cloud Firestore database (`ai-studio-c194453a-9f2e-4abf-80c2-d86a48ee2b34` in `intelligent-cosine-kghtt`) + Firebase Google Sign-In with Sole-Owner governance (`BabbuShergill73@gmail.com`).
- **AI Intelligence (Server-Side Only)**: Next.js API routes under `/app/api/ai/*` supporting High-Thinking Legal Tutor, Deep Research, Semantic Search, Document & Case-File Analysis, and Layered Procedural SVG Diagrams.
- **Internationalisation**: UTF-8 ready for English (`en`), Punjabi Gurmukhi (`pa`), Hindi Devanagari (`hi`), and bilingual comparison modes.

## Key Routes
- `/` — Academy workbench (directory-first Modules 0–4, 18-stage Criminal Case Roadmap, BNS/BNSS/BSA transition table, Punjab Court Glossary, Drafting Lab, Layered SVG Diagram Studio, AI Legal Research Chamber).
- `/judgments` & `/judgments/[slug]` — Daily Judgments portal with dynamic SEO metadata and `[Sample Citation - Replace via Admin]` preview guards.
- `/courses/[courseSlug]/[lessonSlug]` — Practical criminal litigation lessons with court-office checklists, bare-act cross-references, and self-assessment MCQs.
- `/notebook` — Private authenticated Student Chamber Notebook and canonical multilingual progress tracker.
- `/admin` — Sole-Owner Administration Studio protected by verified Google Auth and Firestore Security Rules.

## Verification Commands
```bash
npx tsc --noEmit              # Strict TypeScript check
bun test tests/unit           # Unit tests (isolation, env validation, i18n, domain, security rules)
bun test tests/integration    # Live HTTP smoke tests against port 3000
npm run lint                  # ESLint across app code and firestore.rules
npm run build                 # Production Next.js standalone build
```

## Documentation Index
- `AGENTS.md` — Agent operating instructions and permanent mandate guardrails
- `docs/architecture/SYSTEM-ARCHITECTURE.md` — Subsystem assessment, route map, and isolation design
- `docs/architecture/DATA-MODEL.md` — Domain ERD (22 entities), Firestore schema, and migration plan
- `docs/security/SECURITY-BASELINE.md` — Security controls, secret hygiene, and Firestore rules posture
- `docs/operations/BACKUP-RESTORE.md` — Ownership register, separate backup strategy, restore verification, and rollback runbook
- `docs/phases/PHASE-01-REPORT.md` — Phase 01 assessment, inventory, and acceptance verification
- `docs/REQUIREMENTS-TRACEABILITY.md` — Permanent M/P/E/A register traceability
- `docs/PROJECT-STATUS.md` — Current project milestone and subsystem readiness
- `docs/NEXT-SESSION.md` — Exact resumable state for the next authorized session
