# Security Baseline & Governance Specification (P01.05, P01.07, E01.07)

## 1. Foundational Security Controls Implemented
1. **Secret Management**:
   - `GEMINI_API_KEY` is accessed exclusively in server-side modules (`lib/gemini.ts`, `/app/api/ai/*`).
   - Verified via automated unit test (`tests/unit/isolation-and-env.test.ts`) that zero client components or page modules reference `GEMINI_API_KEY`.
   - `.gitignore` excludes `.env*` (except `.env.example`), `node_modules/`, `.next/`, `coverage/`, and `*.log`; backup archives are stored strictly outside the workspace (`/tmp/clpa-phase01-backup`) so they can never be committed to Git.
2. **Environment Validation & Isolation (`lib/env.ts`)**:
   - Validates runtime configuration with Zod (`validateRuntimeEnvironment`).
   - Rejects `NEXT_PUBLIC_GEMINI_API_KEY` if ever set.
   - Blocks startup if Firebase config or academy identifiers match Civil Law Practice Academy patterns or unexpected database IDs.
3. **Database Access Policies (`firestore.rules` & `security_spec.md`)**:
   - **Pillar 0 Default-Deny**: `match /{document=**} { allow read, write: if false; }`.
   - **Verified Sole-Owner Authority**: Write/publish/delete on `/judgments`, `/courses`, `/lessons`, `/roadmapStages`, and `/admins` requires `email_verified == true` and exact match to `babbushergill73@gmail.com` (or explicit `/admins/{uid}` grant).
   - **Anti-Self-Elevation**: Standard learners cannot register or update their `/users/{uid}` profile with `role: "admin"`.
   - **PII & Private Note Isolation**: Learners may only access their own `/users/{uid}`, `/users/{uid}/notes/*`, and `/users/{uid}/progress/*` documents.
   - **Strict Allowlists & Bounds**: `hasOnly(...)` key validation, string length limits, bounded statute arrays (`<= 10`), and server-enforced `request.time` timestamps.
   - **Static Rules Audit**: Verified with `npx eslint firestore.rules` (`@firebase/eslint-plugin-security-rules`) — **0 errors, 0 warnings**.
4. **AI Route Authentication, Quotas & Upload Bounds (`lib/ai-route-guard.server.ts`)**:
   - Every `/api/ai/*` endpoint (`/api/ai/tutor`, `/api/ai/semantic-search`, `/api/ai/analyze-doc`, `/api/ai/deep-research`, `/api/ai/diagram-layers`) requires a verified Firebase ID token (`Authorization: Bearer <idToken>`) cryptographically verified with RS256 against Google SecureToken X.509 certificates for `intelligent-cosine-kghtt` with `email_verified === true`.
   - Enforces per-UID and per-IP sliding-window quotas, per-UID concurrency caps, hard server-side request timeouts (`504`), and `Cache-Control: no-store`.
   - Deep Research polling binds `interactionId` to the originating caller UID inside a short-lived HMAC-SHA256 `X-Research-Token` header (never query string) and suppresses raw model thought traces.
   - `/api/ai/analyze-doc` enforces a pre-parse streaming byte limit (`13 MB`, HTTP `413`) before buffering multipart payloads, plus the `12 MB` file cap and strict MIME allowlist.
   - Editable Procedural SVG Studio sanitizes all generated and edited SVG markup via `DOMPurify` (`USE_PROFILES: { svg: true }`) before rendering or exporting.
5. **Secure Error Handling & Atomic Governance Auditing (`lib/admin-firestore.ts`)**:
   - `formatGeminiError()` translates 403/429/404/500 errors into actionable user messages without exposing API keys or internal stack traces.
   - Studio governance mutations commit atomically with `/auditEvents/{eventId}` via Firestore `writeBatch(db)` so content state and audit records succeed or roll back together.
6. **Dependency Auditing**:
   - `bun audit --audit-level=high` executed.
   - **Result**: Zero high/critical advisories in runtime dependencies (`next`, `react`, `firebase`, `@google/genai`, `zod`, `dompurify`, `react-markdown`). Advisory alerts reported only in build-time CLI/CSS tooling (`postcss`, transitive `tar` under `firebase-tools` / `@tailwindcss/postcss`), tracked for upstream toolchain updates.

## 2. Authority & Access Assessment (P01.07)

| Resource Area | Current Local / Sandbox Access | Production Modification Status |
|---|---|---|
| Local workspace (`/app/applet`) | Full read/write inside isolated sandbox | N/A (sandbox development workspace) |
| Private Git repository | Local private Git repository initialized in `/app/applet` (no remote push credentials configured) | Remote private repository not yet linked (Owner decision) |
| Firestore database | Dedicated dev database `ai-studio-c194453a-9f2e-4abf-80c2-d86a48ee2b34` provisioned and rules deployed | Separate production database not provisioned; production untouched |
| Firebase Auth (Google) | Configured for sandbox/preview domains via `firebase-applet-config.json` | Production custom domain OAuth authorized domains pending Owner setup |
| Firebase Storage | Bucket identifier present (`intelligent-cosine-kghtt.firebasestorage.app`) | Storage rules & private download signing not yet configured |
| Hosting / Production | Preview Cloud Run URLs managed by AI Studio | **Blocked / Not Authorized** (A01.02 — no production deployment performed) |

## 3. Future Controls Planned (Production Hardening)
- Distributed/edge rate limiting store (e.g., Redis/Cloud Armor) to supplement per-instance quotas across horizontally scaled containers.
- Firebase Storage security rules and short-lived signed URLs for licensed/private judicial PDFs.
- Automated CI dependency and security-rule gates in `.github/workflows/`.

