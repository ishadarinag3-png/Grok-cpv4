# NEXT-SESSION.md — Resumable Development Handoff (End of Phase 08)

## 1. Accepted Workspace & Environment
- **Working Directory**: `/app/applet`
- **Phase 08 Active Workspaces**:
  - **Daily Judgments & Official Connector Status Portal**: `/daily-judgments` (`PublicCourtStatusDesk`, direct primary order search links, never-assume-empty notices)
  - **Judgments Archive & Opt-In Reader Alerts**: `/judgments` (5 configured court desk tabs, `Case Number / Appeal No.`, `Document Class`, multi-field search, date range filter, `PrecedentInspectorPanel`, and `Opt-In Reader Alerts` → `/readerAlertSubscriptions/{uid}`)
  - **Structured Judgment Detail**: `/judgments/[slug]` (displays Decision Date, Source Posting Date, Academy Publication Date, Gazette Publication Date, Commencement Date, Effective Date, Revision + SHA-256 prefix, Withdrawal banner, and flagged academy lessons)
  - **Owner Daily Intake Studio**: `/admin` → **Daily Intake (P08)** (`DailyIntakePanel`, SSRF URL verifier, 6 connector toggles synced to `/courtAdapters` & `/publicCourtStatuses`, Synthetic Dry-Run, Manual Official Staging, and atomic Approve/Reject/Withdraw queue backed by `/api/daily-judgments/intake`)
- **Preserved Phase 01–07 Routes**: `/`, `/courses`, `/courses/[courseSlug]/[lessonSlug]`, `/precedents`, `/notebook`, `/explore/punjab-criminal-laws`, `/practice-lab`, `/evidence-workbench`, `/law-comparison`, `/special-statutes`, `/design-system`, `/settings`, `/legal/notices`.
- **Firebase Project**: `intelligent-cosine-kghtt` (Isolated Firestore DB: `ai-studio-c194453a-9f2e-4abf-80c2-d86a48ee2b34` — Civil Academy never touched).
- **Sole Owner Account**: `BabbuShergill73@gmail.com`

## 2. End-of-Phase-08 Verification Status
- `firestore.rules` audited via `npx eslint firestore.rules` and deployed via `DeployRules` RPC covering `/courtAdapters`, `/publicCourtStatuses`, `/intakeItems`, `/readerAlertSubscriptions`, extended `/judgments`, and extended `/auditEvents`.
- `npx next typegen && npx tsc --noEmit`, `npm run lint`, `bun test tests/unit`, and targeted live HTTP SSR/API smoke verification verified cleanly.
- **Known Sandbox Constraints**:
  1. No headless Chromium/Playwright binary in container — spot-check live Google Auth Opt-In Reader Alerts, Admin connector saves, Synthetic Dry-Run staging, and Approve & Publish round-trips directly on the private preview URL.
  2. Running massive concurrent 27-route integration bursts against `next dev` in the 4 GiB / 0 Swap sandbox risks OOM; run live verification in gentle sequential batches or targeted `-t` suites.

## 3. Owner Decisions & Next Authorized Phase
- **Do NOT start Phase 09** or activate commercial tiers (`M18`) until the Owner reviews Phase 08 (`docs/phases/PHASE-08-REPORT.md`) and explicitly authorizes Phase 09 (`M22`).
- **Pending Owner Reviews**:
  1. Confirm all 6 court/statute connectors remain safely on `link_manual` (`enabled: false`, `allowAutomation: false`) until ready to toggle individual connectors in `/admin` → **Daily Intake (P08)**.
  2. Spot-check Synthetic Dry-Run → Approve & Publish → `/judgments` (`Case Number` & `Document Class` filter) → **Opt-In Reader Alerts** under live Owner authentication.


## Private Phases 20–30 handoff (2026-12-18)
Read [the integration report](phases/PHASES-20-30-IMPLEMENTATION.md) first. Preserve both histories and the original requirement IDs. All 11 academic phase studios and 110 chapter drafts are locally implemented, not accepted. No remote push or deployment in this build. Obtain separate publication or upload approval before any remote write. Compare against current branch head before pushing. Legal review, owner-only live tests, indexed archive queries, migration/recovery, and earlier acceptance gates remain open.


## Owner upload authorization (18 December 2026)
Owner explicitly authorized uploading the tested Phases 20–30 draft implementation and audit repairs to private clpav4. This is approval for source control, not production deployment, approval of legal teaching, or closure of prior gates. Remain on clpav4; no main merge. The original master PDF is preserved in docs/source-reconciliation rather than adding a new public asset. Review CI on the exact resulting commit.


## Phases 30–40 owner-approved safe demonstration
See docs/phases/PHASES-30-40-DEMONSTRATION.md. Source-control scope clpav4 only; actual production release remains blocked. Publish static demo allowlist only. Do not treat successful CI as legal acceptance.

## Original Roman application continuation (18 December 2026)
Owner approved continuation of the original academy. See [Roman integration blueprint and acceptance limits](phases/ROMAN-INTEGRATION-2026-12-18.md). Preserve original home and the six registered JPEGs. The native `/development-roadmap` is distinct from the isolated static demo. No main merge, live database writes, real payments, production release, or legal acceptance.


## Independent commercial-value prototype (18 December 2026)
A Phase 33 development-only product catalogue and fictional hearing-pack builder were added for owner review. The existing mock payment flow and all academic routes remain unchanged. Proposed example prices are not approved or active. No real client information, payment provider, entitlement, database or live AI call is used. Live activation and real data/authority compilation require separate acceptance and qualified reviews. See `docs/phases/REVENUE-PREVIEW-2026-12-18.md`.
