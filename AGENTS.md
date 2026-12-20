# AGENTS.md — Criminal Law Practice Academy (CLPA)

**Brand**: Criminal Law Practice Academy  
**Tagline**: *Learn the Law. Understand the Courts. Practise Independently.*  
**Credit**: Developed by Shergill  
**Jurisdiction**: India — Punjab (Sangrur District Courts, Sunam Court Complex, Punjab and Haryana High Court, Chandigarh)  
**Sole Owner**: `BabbuShergill73@gmail.com`

## 1. Permanent Master Mandate & Phase Discipline (M01, M02, M22)
- Future coding agents MUST preserve the permanent requirement registers (`M01`–`M24`, `P01.01`–`P01.11`, `E01.01`–`E01.12`, `A01.01`–`A01.03`, `P02.01`–`P02.21`, `E02.01`–`E02.13`, `A02.01`–`A02.02`, `P03.01`–`P03.08`, `P04.01`–`P04.06`, `P05.01`–`P05.06`, `P06.01`–`P06.17`, `A06.01`–`A06.03`, and future phase registers) without renumbering or silently deleting them.
- Always consult `/docs/NEXT-SESSION.md`, `/docs/PROJECT-STATUS.md`, and `/docs/REQUIREMENTS-TRACEABILITY.md` before modifying code.
- **Authorized development scope**: Phases 01–40 on `clpav4` only, per the 18 December 2026 owner authorization. This changes the phase-number ceiling, not acceptance requirements. Phase 06 mechanics are reported implemented, but independent runtime, browser/device, legal and locality acceptance remain outstanding; do not advance dependent Phase 07 work until these prerequisites are satisfied. Per the 17 December owner override, skip blocked requirements and record them as OPEN/DEFERRED; independent, non-public implementation may proceed within documented scope when its own prerequisites are met. Do not certify dependent acceptance. Never deploy to production, merge to main, activate paid services, alter production data or publish unverified legal material without the separate required approvals. Stop advancing at Phase 40 and obtain the owner's release decision.

## 2. Preservation & Isolation Rules (M02, P01.03, P01.05)
- **Workspace Root**: `/app/applet` (private local Git checkpoint maintained per phase; link off-host private remote for cross-recycle durability).
- **Project Isolation**: Never connect to any Civil Law Practice Academy repository, database, or environment. `lib/env.ts` (`assertCriminalAcademyIsolation`) enforces the exact Firebase project (`intelligent-cosine-kghtt`) and isolated Firestore database (`ai-studio-c194453a-9f2e-4abf-80c2-d86a48ee2b34`).
- **Non-Destructive Policy**: Never run `git reset --hard`, `git clean -fd`, or overwrite working routes, Firebase rules, or verified curriculum data.

## 3. Legal Domain Integrity Rules
- **Zero Fabrication**: Never invent case citations, judgment dates, bench names, or statutory section numbers. Preview records must retain `isSample: true` and `[Sample Citation - Replace via Admin]`.
- **Statutory Accuracy**: Account for the 01 July 2024 transition (IPC/CrPC/IEA vs. BNS/BNSS/BSA) and transitional savings under Section 531 BNSS 2023.
- **Multilingual Parity**: Support UTF-8 English (`en`), Punjabi Gurmukhi (`pa`), Hindi Devanagari (`hi`), and bilingual display modes without breaking layouts or duplicating canonical progress records.

## 4. Security & Verification Checklist
- Keep `GEMINI_API_KEY` strictly server-side (`app/api/*`); never expose secrets via `NEXT_PUBLIC_*` or commit `.env*` / backup archives.
- Keep `firestore.rules` audited via `npx eslint firestore.rules` with Pillar 0 default-deny and verified Sole-Owner enforcement.
- Before concluding any phase or modification, run:
  1. `npx tsc --noEmit`
  2. `bun test tests/unit`
  3. `bun test tests/integration`
  4. `npm run lint`
  5. `npm run build`
