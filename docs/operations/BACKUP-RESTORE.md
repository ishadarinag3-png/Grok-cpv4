# Infrastructure Ownership, Backup, Restore & Rollback Runbook (P01.08, P01.09, P01.10, A01.01)

## 1. Infrastructure Ownership & Recovery Register (P01.09)

| Resource | Provider | Identifier / Ownership | Recovery Method & Limitations | Free Tier / Cost Posture |
|---|---|---|---|---|
| Source Code & Config | Local Git (Private) | `/app/applet` (Branch: `phase-01/foundation-baseline`, Sole Owner: `BabbuShergill73@gmail.com`) | Git archive / clone + off-host encrypted mirror (recommended private GitHub/GitLab remote). Note: managed AI Studio sandbox does not persist `.git` across container recycles; push to an off-host private Git remote for durable history. | $0 (Local Git) |
| Cloud Database | Google Cloud Firestore | Project `intelligent-cosine-kghtt`, DB `ai-studio-c194453a-9f2e-4abf-80c2-d86a48ee2b34` | Managed Firestore export (`gcloud firestore export`) to versioned GCS bucket + PITR (when upgraded for production). **Sandbox free tier has no automated daily GCS export yet.** | Free Tier (Spark/Sandbox); no paid services activated |
| Identity Provider | Firebase Auth (Google OAuth) | Project `intelligent-cosine-kghtt` | **Provider Restriction**: Google OAuth accounts and refresh tokens CANNOT be exported or arbitrarily recreated with identical Google-issued credentials; UIDs are bound to the Firebase project. Exportable metadata only via Firebase Auth CLI (`auth:export`) with Owner project IAM. | Free Tier |
| Media & Static Assets | Git + Firebase Storage | Local static images (`/src/assets/images/`, 4 files); bucket `intelligent-cosine-kghtt.firebasestorage.app` | Static assets versioned in Git; future uploaded judgment PDFs require versioned bucket replication & checksum manifest. | Free Tier |
| AI Inference | Google Gemini API | Server-side `GEMINI_API_KEY` via AI Studio Secrets | Stateless inference; no persistent state stored in Gemini. Free-tier defaults active (`gemini-4-hydrogen`, `gemini-3.5-flash-lite`, `gemini-embedding-2`). | Free Tier (User declined paid API key) |
| Preview Runtime | AI Studio Managed Cloud Run | Sandbox dev & shared preview URLs | Ephemeral container runtime; persistent source lives in workspace & off-host Git remote once linked. | Managed Sandbox |

### Environment Variable Names Register (Secret Values Excluded)
- `GEMINI_API_KEY` (Server-only secret — configured via AI Studio Secrets)
- `APP_URL` (Runtime host URL)
- `NEXT_PUBLIC_ACADEMY_ID` (`criminal-law-practice-academy`)
- `NEXT_PUBLIC_ACADEMY_JURISDICTION` (`IN-PB`)
- `NODE_ENV`, `PORT`

### Proposed Target Objectives (For Future Production Readiness)
- **Incident Contact**: Sole Owner (`BabbuShergill73@gmail.com`)
- **Proposed RPO (Recovery Point Objective)**: <= 24 hours (daily automated Firestore export + Git push on every release)
- **Proposed RTO (Recovery Time Objective)**: <= 4 hours (clean Git checkout + Firestore import + rules deploy)
- **Proposed Backup Retention**: 30 daily snapshots, 12 monthly archival snapshots (encrypted AES-256 at rest)

## 2. Separate Recoverability Matrix (A01.01)

| Asset Domain | Separate Backup Mechanism | Current Status |
|---|---|---|
| **Code** | Private Git repository + `git archive` tarball stored outside repo (`/tmp/clpa-phase01-backup/clpa-phase01-source.tar.gz`) | **Verified** (Clean-checkout restore verified below) |
| **Data (Firestore)** | Schema (`firebase-blueprint.json`) & rules (`firestore.rules`) tracked in Git; live Firestore documents exported separately via `gcloud firestore export` (requires GCS bucket / Owner Cloud Billing when moving to production) | **Schema/Rules Verified; Live Data Export Pending Production GCS Bucket** |
| **Media** | 4 static images tracked in Git with SHA-256 checksums; future uploaded judgment PDFs stored separately in object storage | **Static Assets Verified; Uploaded PDF Backup N/A (0 uploaded PDFs)** |
| **Identities** | Firebase Auth Google Sign-In identities are owned by Google/Firebase project `intelligent-cosine-kghtt`; cannot be restored into an unrelated project with identical OAuth tokens | **Documented Provider Restriction (Pending Owner IAM export policy)** |

## 3. Rollback Runbook (P01.11, A01.01)

### A. Application Code Rollback
1. Identify the last known good Git commit (`git log --oneline -n 10`).
2. Create a safe recovery branch from the known good commit (never run destructive `git reset --hard` against unbacked changes):
   ```bash
   git branch backup/pre-rollback-$(date +%Y%m%d-%H%M%S)
   git checkout -b recovery/rollback <GOOD_COMMIT_HASH>
   ```
3. Reinstall exact locked dependencies and verify build:
   ```bash
   bun install --frozen-lockfile
   npx tsc --noEmit && bun test tests/unit && npm run lint && npm run build
   ```

### B. Firestore Security Rules Rollback
1. Restore the prior known-good `firestore.rules` and `firebase-blueprint.json` from Git.
2. Validate syntax and security invariants:
   ```bash
   npx eslint firestore.rules
   ```
3. Redeploy verified rules via authorized Firebase deployment workflow.

### C. Database Content Rollback
- Because Firestore documents are non-relational, reversible updates to published judgments or roadmap stages should first be staged as `status: "draft"` or backed up as JSON exports prior to bulk modifications. Never restore a test backup over a production database.

## 4. Phase 01 Clean-Checkout Restore Verification Evidence (P01.10)
- **Verification Timestamp**: `2026-12-14`
- **Verified Baseline Commit (`main`)**: `a8e27e5f955dc7eeeb2821cf1bac58384e0141f4` (64 tracked files)
- **External Source Archive**: `/tmp/clpa-phase01-backup/clpa-phase01-source.tar.gz`
- **Archive SHA-256**: `5a7ffd6c595db5fe430dd04b67720590c5e26010730fb3f60132758106ccc328`
- **Verification Scope**: Source code, static media assets, Firestore rules, schema blueprint, and unit tests restored into an isolated temporary directory (`/tmp/clpa-restore-verify`) via `git archive` (no production resources touched; temporary restore folder removed after verification).
- **Checksum Reconciliation**: Exact SHA-256 `MATCH` across `firestore.rules`, `firebase-blueprint.json`, `lib/env.ts`, and all 4 static images in `src/assets/images/`.
- **Restored Codebase Test Execution**: `bun test --cwd /tmp/clpa-restore-verify tests/unit` -> **10 pass, 0 fail** (197 ms).
- **Media Asset SHA-256 Checksums**:
  - `src/assets/images/advocate_chamber_desk_1797235433206.jpg`: `fa03520226b8304b1febdcffdce06432fe40de05c5153f0b075863c9316e8f6f`
  - `src/assets/images/forensic_evidence_lab_1797235433043.jpg`: `f66ce1e548c0f6162b6b0f81781309ba682589d15844d1bafea40e3a72da00eb`
  - `src/assets/images/hero_lady_justice_1797235430174.jpg`: `5352553cc4d3bd3ff562cf8d429e4296ace63335339d59c7e2b30c11320ce156`
  - `src/assets/images/punjab_court_complex_1797235431344.jpg`: `ab412c4b07a8c7ef42127ec7dd82e4450d88571053b2d670e937fceaf49352a4`
- **Data & Identity Restoration**: Recorded as **Not Applicable / Pending** (0 live production records exist; Firebase Auth identity restoration restricted by Google OAuth provider architecture).
