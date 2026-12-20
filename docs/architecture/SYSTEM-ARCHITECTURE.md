# System Architecture & Infrastructure Assessment (P01.04, P01.05, P01.11)

## 1. Workstation & Runtime Environment (E01.01)
- **Working Directory**: `/app/applet` (isolated sandbox container; no unrelated Civil Academy repositories exist on the host)
- **Operating System**: Linux `4.19.0-gvisor` (`x86_64`)
- **Resources**: 4 vCPUs, 4.0 GiB RAM (0 B Swap), 504 GiB filesystem (503 GiB available)
- **Runtime Toolchain**:
  - Node.js `v22.23.5` / npm `10.9.9`
  - Bun `1.4.5` (lockfile: `bun.lock`, fast unit/smoke test runner)
  - Python `3.11.2`
  - Git `2.34.1`
  - Docker: Not installed (N/A in managed container)
  - Local PostgreSQL (`psql` / `pg_isready`): Not installed (project uses managed isolated Cloud Firestore after Cloud SQL Developer Edition quota exhaustion on project `intelligent-cosine-kghtt`)

## 2. Subsystem Classification Matrix (P01.04)

| Subsystem | Status | Verified Implementation / Evidence |
|---|---|---|
| Frontend routes & layouts | **Verified** | App Router: `/`, `/judgments`, `/judgments/[slug]`, `/courses/[courseSlug]/[lessonSlug]`, `/notebook`, `/admin` |
| Backend services (API routes) | **Verified** | 5 server-side Next.js routes under `/app/api/ai/*` (`tutor`, `deep-research`, `semantic-search`, `analyze-doc`, `diagram-layers`) |
| Database schema & rules | **Verified** | Dedicated Firestore DB `ai-studio-c194453a-9f2e-4abf-80c2-d86a48ee2b34`, `firebase-blueprint.json`, deployed `firestore.rules` (0 ESLint errors) |
| Content management system | **Partial** | Owner Admin Studio (`/admin`) supports Judgment publish/delete, Roadmap stage override, and Corrections review; full Modules 5–10 CMS workflow planned for later phases |
| Authentication | **Verified** | Firebase Auth with Google Sign-In (`signInWithPopup`) and email verification gate |
| Authorisation | **Verified** | Sole-Owner RBAC (`BabbuShergill73@gmail.com` + `/admins/{uid}`) enforced in both UI and `firestore.rules` |
| Object storage | **Partial** | `storageBucket` (`intelligent-cosine-kghtt.firebasestorage.app`) configured in Firebase config; direct PDF upload pipeline & Storage Rules pending dedicated Phase |
| Private downloads | **Missing** | Not yet implemented (offline/private licensed PDF downloads planned under M18/M20) |
| Search | **Verified** | Local multilingual keyword filtering + server-side semantic search (`/app/api/ai/semantic-search` via `gemini-embedding-2`) |
| Scheduled jobs | **Missing** | Not implemented (daily official court feed ingestion belongs to a later authorized phase under M12) |
| External integrations | **Verified** | Server-side `@google/genai` (free-tier defaults: `gemini-4-hydrogen`, `gemini-3.5-flash-lite`, `gemini-embedding-2`) |
| Application dependencies | **Verified** | Locked in `bun.lock` & `package.json`; audited via `bun audit` (0 high/critical issues in runtime dependencies) |
| Deployment infrastructure | **Partial** | Managed AI Studio dev/preview Cloud Run environment; production custom-domain deployment intentionally blocked pending Owner sign-off (A01.02) |
| Testing infrastructure | **Verified** | Automated unit tests (`tests/unit/*`, 10 passing), live HTTP smoke tests (`tests/integration/*`, 5 passing), strict `tsc`, `eslint`, and `next build` |

## 3. Project Isolation Architecture (P01.05)
Criminal Law Practice Academy is strictly isolated from any Civil Law Practice Academy:
1. **Identity Guard (`lib/env.ts`)**: `ACADEMY_IDENTITY` binds the app to `id: "criminal-law-practice-academy"`, `jurisdiction: "IN-PB"`, Firebase project `intelligent-cosine-kghtt`, and dedicated Firestore database `ai-studio-c194453a-9f2e-4abf-80c2-d86a48ee2b34`.
2. **Startup Assertion (`lib/firebase.ts`)**: `assertCriminalAcademyIsolation(firebaseConfig)` executes prior to `initializeApp()` / `getFirestore()`. Any Civil Academy pattern (`civil-law-practice`, `civil_academy`, `civil_db`) or mismatched Firestore DB ID throws immediately and halts initialization.
3. **Repository Isolation**: Dedicated private Git repository rooted at `/app/applet` with zero references to civil academy repositories or databases.

## 4. Route & Continuity Map (P01.11, A01.01)

| Route Pattern | Purpose | Access | Stability / Continuity Rule |
|---|---|---|---|
| `/` | Academy workbench, curriculum directory, roadmap, glossary, tools | Public (Read-Only) | Permanent root route |
| `/judgments` | Daily Judgments catalogue & filter bar | Public (Published only) | Permanent public route |
| `/judgments/[slug]` | Individual judgment detail + SEO `generateMetadata` | Public (Published only) | Stable kebab-case slug; never rename after publication |
| `/courses/[courseSlug]/[lessonSlug]` | Practical lesson, checklists, bare-act refs, MCQs | Public (Published only) | Stable slugs tied to canonical `course-mXX` / `mXX-lXX` IDs |
| `/notebook` | Student private notes, bookmarks, canonical progress | Authenticated User | Isolated strictly to `users/{uid}/*` |
| `/admin` | Sole-Owner editorial studio | Verified Sole Owner | Strictly guarded in UI and `firestore.rules` |
| `/api/ai/*` | Server-side Gemini endpoints | Server Runtime | Server-only secrets; Zod input validation |

### Redirect & Migration Continuity Policy
- No legacy routes currently require HTTP redirects.
- If a future lesson or judgment slug is ever refined, store the prior slug in a `legacySlugs` field and issue an HTTP `301` redirect rather than breaking indexed search engine URLs.
- Canonical lesson progress is keyed by immutable `lessonId` (`m00-l01`, etc.) rather than language-specific slugs so switching between English, Punjabi, and Hindi preserves all completions and MCQ scores.
