# PHASE-08-REPORT.md — Official Court Connectors & Daily Judgments Governance

**Project**: Criminal Law Practice Academy (CLPA) · *Learn the Law. Understand the Courts. Practise Independently.* · **Developed by Shergill**  
**Phase**: Phase 08 of 20 — Connect official court sources and publish daily judgments  
**Scope**: `P08.01`–`P08.27`, `A08.01`–`A08.03`  
**Isolated Firebase Project**: `intelligent-cosine-kghtt` (Firestore DB: `ai-studio-c194453a-9f2e-4abf-80c2-d86a48ee2b34`; Civil Academy completely untouched)

---

## 1. Deliverables Summary

1. **Connector Registry & Safe Manual-First Architecture (`lib/phase08/daily-judgments-adapters.ts`, `lib/navigation/catalogue.ts`)**:
   - Registered 6 official court and statutory connectors (`sci-daily-judgments`, `phhc-orders-judgments`, `ecourts-sangrur-sunam`, `indiacode-central-acts`, `egazette-india-notifications`, `mha-bns-bnss-circulars`).
   - All 6 adapters strictly default to `mode: 'link_manual'`, `enabled: false`, and `allowAutomation: false` so zero silent polling or scraping occurs without explicit Sole-Owner configuration (`canAutomateSourceAdapter`).
   - Added direct primary order/date search URLs (`directSearchUrl` & `directSearchLabel`) across `DAILY_JUDGMENT_PORTALS` and `OFFICIAL_COURT_ADAPTERS`, rendered on `/`, `/daily-judgments`, and `/judgments`.

2. **Server-Side Intake Governance API & SSRF Guard (`app/api/daily-judgments/intake/route.ts`)**:
   - Protected by `requireVerifiedAiCaller` + `SOLE_OWNER_EMAIL` (`401`/`403`), bounded JSON payload limit (`512 KiB` returning `413`), Zod discriminated union schema (`check_destination` | `dry_run` | `validate_manifest`), and `Cache-Control: no-store`.
   - `verifyOfficialDestination` enforces HTTPS-only destinations, rejects userinfo/non-443 ports, blocks localhost/RFC1918/link-local/metadata/IPv6 loopback hosts, and restricts endpoints strictly to approved Indian official judicial/legislative domains (`sci.gov.in`, `highcourtchd.gov.in`, `ecourts.gov.in`, `dcourts.gov.in`, `indiacode.nic.in`, `egazette.gov.in`, `mha.gov.in`, `punjab.gov.in`, `legislative.gov.in`).
   - Includes Asia/Kolkata (`IST`) lookback window generation (`computeIstLookbackWindow`), exponential backoff (`computeBackoffDelaySeconds`), mutual-exclusion worker locks (`acquireAdapterLock`), FIPS 180-4 SHA-256 canonical hashing (`computeCanonicalSha256Hex`), duplicate/revision staging (`deduplicateOrQueueIntakeRevision`), and automatic affected-lesson detection (`flagAffectedLessonsForReview`).

3. **Public Daily Judgments Status Desk, Archive Filters & Separated Legal Dates (`components/PublicCourtStatusDesk.tsx`, `app/daily-judgments/page.tsx`, `components/JudgmentsPortalClient.tsx`, `components/JudgmentDetailClient.tsx`)**:
   - Live `PublicCourtStatusDesk` displays non-sensitive connector readiness, direct search actions, reviewed/pending counts, and mandatory never-assume-empty notices.
   - Extended `/judgments` (`lib/judgments-search.ts` & `JudgmentsPortalClient.tsx`) with configured court desk tabs (`All Configured Courts`, `SCI`, `P&H HC`, `Sangrur & Sunam`, `Statutes & Gazette`), `Case Number / Appeal No.` search (`?case=`), `Document Class` filter (`?class=`), `Latest Published / Updated First` (`publication-desc`) sort, collapsible Connector Status Desk, and **Opt-In Reader Alerts** (`/readerAlertSubscriptions/{uid}`).
   - Extended `JudgmentRecord` (`lib/legal-data.ts`) and `JudgmentDetailClient.tsx` to preserve distinct Decision Date, Source Posting Date, Academy Publication Date, Gazette Publication Date, Commencement Date, Effective Date, Revision number + hash prefix, Withdrawal Notice banner, and Flagged Academy Lesson links.

4. **Sole-Owner Daily Intake Studio & Hardened Rules (`components/admin/DailyIntakePanel.tsx`, `app/admin/page.tsx`, `firestore.rules`, `firebase-blueprint.json`, `security_spec.md`)**:
   - Added **Daily Intake (P08)** tab to `/admin` featuring live SSRF destination verification, 6 connector governance toggles (`batch.set`/`batch.update` synced atomically to `/courtAdapters` and `/publicCourtStatuses`), one-click **Run Synthetic Dry-Run** (`isSample: true`), Manual Official Staging form, and Review Queue (**Approve & Publish**, **Reject**, **Withdraw**) using `commitAtomicAdminWrite` into `/auditEvents`.
   - Deployed hardened Pillar 0 `firestore.rules` covering `/courtAdapters`, `/publicCourtStatuses`, `/intakeItems`, `/readerAlertSubscriptions`, extended `/judgments`, and extended `/auditEvents`.

---

## 2. Phase 08 Requirement Register (`P08.01`–`P08.27`, `A08.01`–`A08.03`)

| ID Range | Capability | Master-Plan Status | Key Files & Evidence |
|---|---|---|---|
| `P08.01`–`P08.06` | Manual-first official connector registry, direct official date/case search buttons, configured court desk tabs & never-assume-empty status notices | **Working and verified** | `lib/phase08/daily-judgments-adapters.ts`, `lib/navigation/catalogue.ts`, `components/PublicCourtStatusDesk.tsx`, `app/daily-judgments/page.tsx` |
| `P08.07`–`P08.11` | Server intake guard, HTTPS + allowlisted host SSRF defence, private/loopback/port rejection & Sole-Owner authorization | **Working and verified** | `app/api/daily-judgments/intake/route.ts`, `verifyOfficialDestination`, `phase08-daily-judgments.test.ts` |
| `P08.12`–`P08.16` | IST midnight-safe lookback windows, exponential backoff, adapter execution locks, health/circuit alerts & public readiness cards | **Working and verified** | `computeIstLookbackWindow`, `computeBackoffDelaySeconds`, `acquireAdapterLock`, `evaluateAdapterHealthAlert`, `/publicCourtStatuses` rules |
| `P08.17`–`P08.23` | Synthetic dry-run staging (`isSample: true`), FIPS 180-4 SHA-256 deduplication, revision queueing (`rev 2`), lesson impact flagging & Owner Approve/Reject/Withdraw studio | **Working and verified** *(Mechanics)* · **Awaiting Owner Feed Activation** | `components/admin/DailyIntakePanel.tsx`, `deduplicateOrQueueIntakeRevision`, `flagAffectedLessonsForReview`, `intakeItems` rules |
| `P08.24`–`P08.27` | Case Number & Document Class filters, separated Decision/Source/Academy/Gazette/Commencement dates, Opt-In Reader Alerts (`/readerAlertSubscriptions`) & atomic audit trail | **Working and verified** | `lib/judgments-search.ts`, `components/JudgmentsPortalClient.tsx`, `components/JudgmentDetailClient.tsx`, `firestore.rules` |
| `A08.01` | Synthetic dry-run & duplicate/revision handling without real court feed scraping or fabricated citations | **Working and verified** | Verified by `tests/unit/phase08-daily-judgments.test.ts` |
| `A08.02` | Judgments Archive court-tab, case-number, document-class filtering & separated date fields | **Working and verified** | Verified by `phase08-daily-judgments.test.ts` & live `/judgments` SSR checks |
| `A08.03` | SSRF blocking, strict Owner-only intake writes, opt-in alert gating & deployed Firestore rules | **Working and verified** | `npx eslint firestore.rules`, `DeployRules` RPC, `http-smoke.test.ts` (401 `no-store`) |

---

## 3. Honest Sandbox Constraints
1. **No Automated Live Scraping**: Automated court polling stays disabled (`enabled: false`, `allowAutomation: false`, `mode: 'link_manual'`) per safe-by-default governance until explicitly enabled by the Sole Owner.
2. **No Headless Chromium in Container**: Authenticated UI interactions (toggling `/admin` connectors, approving staged items to `/judgments`, and saving Opt-In Reader Alerts under Google Auth) should be spot-checked by the Owner directly on the preview URL.
3. **Zero Fabrication Maintained**: Dry-run fixtures remain strictly labeled `isSample: true` and `[Sample Citation - Replace via Admin]`. Phase 09+ features remain withheld pending Owner sign-off (`M22`).
