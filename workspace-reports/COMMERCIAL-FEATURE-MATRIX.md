# CLPAV4 — Commercial Feature Matrix & Configurable Entitlements Architecture

**Prepared:** Sunday, 20 December 2026 (Asia/Calcutta, UTC+5:30)  
**Status:** Architecture & Demonstration Prototype Specification (Payments Hard-Disabled)  
**Extends:** Phase 04 (Owner Admin Studio), Phase 09 (`/api/ai/*` authenticated endpoints), Phase 33 (`lib/revenue-preview.ts` deterministic mock subscription engine), and Phase 49 (`lib/legal-verification.ts`)

---

## 1. Hard-Disabled Commercial & Safety Controls (Mandatory Invariants)

| Control | Enforcement State | Technical Implementation |
|---|---|---|
| **Payment Processing** | **HARD-DISABLED** | Zero live Stripe, Razorpay, Cashfree, or UPI SDKs/keys; Phase 33 `lib/revenue-preview.ts` runs strictly in deterministic demonstration mode (`mode: 'demo_disabled'`). |
| **Live Subscriptions & Auto-Billing** | **HARD-DISABLED** | No live recurring charges or webhooks; tier switching is simulated for Owner Admin demonstration and QA only. |
| **External Paid AI Providers** | **HARD-DISABLED** | `/api/ai/*` continues enforcing HTTP 401 for anonymous callers and runs only against local/mock/owner-approved deterministic engines with usage-credit accounting; zero paid external LLM API keys permitted. |
| **Production Client Data Processing** | **DISABLED** | Synthetic/fictional criminal case files only during development; real client data ingestion blocked until Phase 65 privacy, ethics & security gates pass. |
| **Owner-Configurable Pricing** | **ENABLED (Config-Only)** | All tier prices, currency (`INR` default), billing intervals, scholarship/student waivers, and credit packs live in an Owner-editable Firestore config document (`admin_config/commercial_tiers`) with zero hardcoded live prices in UI or server code. |
| **BCI Rule 36 Ethics Boundary** | **PERMANENTLY EXCLUDED** | Zero paid client referrals, zero client lead-gen directories, zero advocate advertising marketplaces, zero sponsored lawyer rankings. |

---

## 2. Five-Tier Configurable Entitlements Matrix

All numeric caps below are **default demonstration templates** editable by the Sole Owner in `/admin` (Phase 04) without code deploys.

| Capability / Entitlement | `Free` | `Student` | `Advocate` | `Chamber` | `Institutional` |
|---|---|---|---|---|---|
| **Target Persona** | Public visitor / prospective learner | LL.B. / LL.M. / Punjab ADA-APP aspirant | Independent criminal practitioner (Sangrur, Sunam, P&H HC) | Senior advocate + juniors & clerks (multi-seat) | Law colleges, bar associations, judicial academies |
| **Owner-Configurable Pricing** | `0` (always configurable) | Owner-set (monthly / semester / scholarship waiver) | Owner-set (monthly / annual) | Owner-set (base + per-seat) | Owner-set (custom institutional contract / seat band) |
| **Core Academy Curriculum (Phases 03, 11–30, 37)** | Modules 00–02 + sample lessons | Full 11 modules + 18-stage roadmap + 6 synthetic case files | Full academy + Punjab District Court & P&H HC practice labs | Full academy for all chamber seats | Full academy + cohort syllabus mapping |
| **Bilingual EN / PA / HI & Legal Vocabulary (Phases 23, 24, 52)** | UI switcher + sample glossary | Full EN/PA/HI parallel reader + 75+ Punjabi court terms | Full EN/PA/HI + Punjabi-English drafting & glossary intelligence | Shared chamber bilingual glossary | Institutional multilingual labs + accessibility parity |
| **Statutory Comparison Engine (Phase 41: IPC/BNS, CrPC/BNSS, IEA/BSA)** | Read-only basic concordance | Full 4-way comparison + transitional rules + study flashcards | Full 4-way comparison + section bookmarks + citation exports | Shared chamber statutory notes | Cohort assignments + verified statutory packs |
| **Editable Document Templates & Drafting Studio (Phase 56 + Phase 26)** | 3 read-only sample scaffolds | 15 educational criminal drafting templates (watermarked practice) | Full criminal drafting library (Bail, Quashing, Remand, 156(3)/175 BNSS, NDPS, Appeals) + custom clause library | Shared chamber templates, approval workflow & letterhead blocks | Faculty-managed template assignments & rubric grading |
| **Filing-Readiness Gate (Correction #6)** | `filingReady: false` | `filingReady: false` | `filingReady: false` (mandatory advocate verification banner) | `filingReady: false` (senior advocate review sign-off required) | `filingReady: false` (academic exercise watermark) |
| **Advocate Digital Diary & Cause List (Phase 57)** | Demo sandbox (5 fictional matters) | Practice diary (15 fictional training matters) | Manual case diary (configurable cap, e.g., 250+ matters), custody/default-bail & limitation reminders, printable/CSV export | Shared chamber diary, junior hearing assignments, court-hall conflict alerts & private senior fee ledger | Moot-court / clinic docket simulator |
| **Virtual Courtroom Simulator (Phase 60 + Phases 20, 27–30)** | 1 introductory bail/remand scenario | Full scripted criminal trial, bail, remand & cross-examination simulations | Advanced P&H HC & Sessions trial strategy simulations + bilingual witness drills | Chamber junior training tracks & performance reviews | Batch moot-court scenarios & faculty evaluation rubrics |
| **FIR & Charge-Sheet Intelligence (Phase 58 + Phase 25)** | Synthetic sample walkthrough | Guided synthetic FIR/Challan checklist trainer | Structured FIR/Charge-sheet ingredient & statutory-gap analyzer (authenticated encrypted workspace) | Multi-reviewer chamber FIR/Challan review workbench | Supervised clinical legal-aid synthetic case packets |
| **Evidence & Contradiction Analysis (Phase 59 + Phases 06, 14, 29)** | Read-only sample exhibit matrix | Guided synthetic deposition & exhibit admissibility drills | Structured witness-contradiction matrix (Sec. 145 IEA / 148 BSA) & Sec. 65B IEA / 63 BSA certificate checklist | Collaborative chamber trial-book & exhibit proof matrix | Clinical evidence-law lab cohorts |
| **Verified Legal Research & Daily Digest (Phases 42–51)** | Public verified digests & topic hubs | Headnote/ratio search + topic hubs + study bookmarks | Full Boolean/phrase search, P&H HC/SCI filters, cited-in-para viewer, research folders & brief export | Shared chamber research folders & annotated pinpoint clips | Campus-wide verified research library |
| **Usage-Based AI Credits (Phase 09 + Phase 63)** | Demo quota (owner-configurable, e.g., 5/mo; local/mock only) | Student monthly credit pool (owner-configurable; local/mock only) | Advocate monthly credit pool + top-up demo pack (owner-configurable) | Pooled chamber credits with per-seat caps | Institutional credit pool with cohort caps |
| **Course Bundles & Certification (Phase 64)** | Free orientation track | Individual criminal litigation & Punjab ADA/APP course bundles | Practitioner CLE/refresher bundles (BNS/BNSS/BSA transition) | Chamber onboarding bundles for junior advocates | Institutional degree/diploma companion bundles & cohort certificates |
| **Institutional & Chamber Administration (Phases 61, 64)** | None | None | Solo workspace settings | Seat roles (Senior, Associate, Junior, Clerk), case-level ACLs, private fee ledger, audit log | Institutional Admin console: bulk seat provisioning, cohort progress reports, faculty roles, CSV export (scoped under Sole-Owner root governance) |
| **Demonstration Subscription Management (Phase 33)** | Self-serve demo tier view | Demo upgrade/downgrade preview | Demo plan & credit-ledger preview | Demo multi-seat billing preview | Demo institutional quote & seat-band preview |

---

## 3. Owner-Configurable Pricing & Entitlement Schema (`admin_config/commercial_tiers`)

```json
{
  "schemaVersion": "1.0.0",
  "paymentsEnabled": false,
  "liveSubscriptionsEnabled": false,
  "externalPaidAiEnabled": false,
  "productionClientDataEnabled": false,
  "currency": "INR",
  "updatedBy": "sole_owner",
  "tiers": {
    "free":          { "displayName": "Free",          "monthlyPrice": 0,    "annualPrice": 0,    "aiCreditsMonthly": 5,    "maxDiaryCases": 5,    "maxSeats": 1,  "demoOnly": true },
    "student":       { "displayName": "Student",       "monthlyPrice": null, "annualPrice": null, "aiCreditsMonthly": 50,   "maxDiaryCases": 15,   "maxSeats": 1,  "demoOnly": true, "scholarshipWaiverSupported": true },
    "advocate":      { "displayName": "Advocate",      "monthlyPrice": null, "annualPrice": null, "aiCreditsMonthly": 200,  "maxDiaryCases": 500,  "maxSeats": 1,  "demoOnly": true },
    "chamber":       { "displayName": "Chamber",       "monthlyPrice": null, "annualPrice": null, "aiCreditsMonthly": 1000, "maxDiaryCases": 2500, "maxSeats": 15, "demoOnly": true },
    "institutional": { "displayName": "Institutional", "monthlyPrice": null, "annualPrice": null, "aiCreditsMonthly": 5000, "maxDiaryCases": 5000, "maxSeats": 250,"demoOnly": true }
  },
  "prohibitedFeatures": [
    "paid_client_referrals",
    "advocate_advertising_marketplace",
    "client_lead_generation",
    "unencrypted_localstorage_client_notes",
    "auto_filing_ready_brief_export"
  ]
}
```

*(All `null` prices signify strictly owner-configured values entered in `/admin`; no hardcoded commercial prices are ever shipped in source code.)*

---

## 4. Explicit Ethics, Privacy & Storage Exclusions

1. **Zero Paid Client Referrals or Advocate Advertising Marketplaces:** Prohibited permanently in architecture and Firestore rules to maintain strict compliance with Bar Council of India Rules (Rule 36).
2. **Zero Confidential Client Data in Unencrypted `localStorage`:** Enforced in code via `canPersistToUnencryptedLocalStorage()` in `lib/legal-verification.ts`. Only non-sensitive UI preferences (theme, EN/PA/HI language, reading mode) and non-confidential public bookmarks may touch `localStorage`. Case diary remarks, client names, FIR uploads, deposition notes, and chamber fee ledgers require authenticated Firestore storage protected by strict UID/chamber-ACL security rules.
3. **Mandatory Non-Filing-Ready Output Gate:** Enforced in code via `evaluateBriefExportReadiness()` in `lib/legal-verification.ts`. Every drafting studio output, courtroom brief, FIR checklist, or evidence matrix returns `filingReady: false`, strips unverified/draft citations by default, and renders an unmistakable advocate-verification disclaimer.
4. **Usage-Based AI Credit Transparency:** Every AI tutor or verification call decrements a deterministic demo credit ledger in Firestore (server-side verified via authenticated Firebase token), logs zero raw confidential prompts to third parties, and halts cleanly when a tier's demonstration quota is exhausted.