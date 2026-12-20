# LiveLaw — Clean-Room Competitive Research & CLPAV4 Blueprint (Proposed Phases 46–50)

**Prepared:** Saturday, 19 December 2026 (Asia/Calcutta, UTC+5:30)  
**Target Product:** Criminal Law Practice Academy (CLPAV4) — Punjab Criminal Law Practice (Sangrur District Courts, Sunam Court Complex, Punjab & Haryana High Court, Chandigarh)  
**Compliance & Clean-Room Statement:** This report is based exclusively on publicly accessible pages, navigation structures, and public subscription descriptions on `livelaw.in`. No paywall, login gate, or subscription boundary was bypassed, and no copyrighted journalism, full article prose, or proprietary digest text was copied. All Phase 46–50 designs are independent, clean-room engineering blueprints for CLPAV4 using official judicial orders and Sole-Owner editorial review.

---

## 1. Verified Public URLs Inspected & Access Boundaries

| Public URL Inspected | Method | Final URL / HTTP Status | Verification Evidence |
|---|---|---|---|
| `https://www.livelaw.in/` | HTTP Fetch + WebFetch + Headless Playwright | `https://www.livelaw.in/` (HTTP 200) | Screenshot: `/workspace/test-results/livelaw-home.png` (461 KB); 106 nav links inspected |
| `https://www.livelaw.in/high-court/punjab-and-haryana-high-court` | WebFetch + Headless Playwright | `https://www.livelaw.in/high-court/punjab-and-haryana-high-court` (HTTP 200) | Screenshot: `/workspace/test-results/livelaw-phhc.png` (664 KB); 107 nav links inspected |
| `https://www.livelaw.in/supreme-court` | WebFetch | `https://www.livelaw.in/supreme-court` (HTTP 200) | Public Supreme Court beat feed verified |
| `https://www.livelaw.in/high-court` | WebFetch | `https://www.livelaw.in/high-court` (HTTP 200) | Public All High Courts beat feed verified |
| `https://www.livelaw.in/digests` | WebFetch | `https://www.livelaw.in/digests` (HTTP 200) | Public Roundups & Monthly/Weekly Digests index verified |
| `https://www.livelaw.in/know-the-law` | WebFetch | `https://www.livelaw.in/know-the-law` (HTTP 200) | Public legal explainer & statutory breakdown feed verified |
| `https://www.livelaw.in/topics` | WebFetch | `https://www.livelaw.in/topics` (HTTP 200) | Public Topic Hubs directory verified |
| `https://www.livelaw.in/pricing` | WebFetch | `https://www.livelaw.in/pricing` (HTTP 200) | Public subscription tiers verified (6-month to multi-year plans) |
| `https://www.livelaw.in/subscription` | WebFetch | HTTP 301 redirect (canonicalized to `/pricing`) | Observed redirect cleanly |

### Publicly Observable Paywall & Account Boundaries (Intentionally Not Bypassed)
- **Subscription Model:** Publicly listed on `/pricing` with Premium tiers (6-Month ₹1,099 + 18% GST, 1-Year ₹1,849 + 18% GST, 2-Year ₹3,999, multi-year ₹7,499; plus periodic student offers).
- **Login & Premium Gates:** Header chrome exposes `LoginAccount (/login)` and `Subscribe Premium (/pricing)`. Full subscriber-only articles, judgment PDF downloads, and authenticated account dashboards were intentionally NOT accessed or bypassed.

---

## 2. Publicly Observable Product & Editorial Architecture

1. **Hierarchical Court-Beat & Practice-Area Taxonomy**
   - **Court Beats:** Dedicated top-level feeds for `Supreme Court (/supreme-court)`, `SC Judgements (/sc-judgments)`, and `High Courts (/high-court)` with individual sub-feeds for all 25 Indian High Courts—including a dedicated `Punjab and Haryana High Court (/high-court/punjab-and-haryana-high-court)` beat.
   - **Subject Verticals:** Homepage and navigation organize coverage into `Top Stories`, `News Updates`, `Constitutional Law`, `Criminal Law`, `Civil Law`, `Family Law/Matrimonial Cases`, `Labour & Service`, `Consumer Cases`, `Law Firms`, `Articles`, `Know the Law`, `Digests`, `Videos & Interviews`, `Book Review`, `Events`, `International`, and multilingual `LiveLaw Hindi`.

2. **Court-Update Card & Metadata Patterns**
   - **Scannable Legal Headlines:** Cards frequently lead with a statutory or court prefix (e.g., statutory section tag + core holding + court name), enabling busy advocates to triage relevance in seconds.
   - **Structured Lead Excerpt:** Public feed cards consistently surface the court, decision/hearing day, bench composition (named Justices), governing statute (including explicit CrPC → BNSS transition cross-references where relevant), and operative holding.
   - **Attribution & Accessibility:** Clear reporter/desk bylines and audio-listen affordances on supported articles.

3. **Judgment Digest & Round-Up Architecture (`/digests`)**
   - **Cadence Formats:** Combines `Supreme Court Daily Round-Up`, High Court `Weekly Round-Ups`, and High Court `Monthly Digests`.
   - **Structured Indexing:** Public monthly digest cards display a **Citation Range Header** (identifying all entries covered in that period) followed by a **Nominal Index** (party names paired with citations) so advocates can scan a full month of High Court rulings on one page.

4. **Statutory Explainer Pattern (`/know-the-law`)**
   - Pairs recent judgments with structured doctrinal breakdowns (e.g., numbered legal tests under a specific CrPC/BNSS section or Constitutional Article), bridging breaking court orders and foundational legal education.

5. **Search & Topic Hubs (`/topics`)**
   - Global search bar with filter controls (text input + radio/checkbox facets observed in the live DOM) and a dedicated `Topics` hub grouping landmark cases, statutes, and ongoing constitutional/criminal matters.

---

## 3. Clean-Room Implementation Blueprint for CLPAV4 (Proposed Phases 46–50)

**Architectural Alignment with CLPAV4:**
- **Editorial Independence:** CLPAV4 will NEVER scrape or republish third-party legal news. All updates are original, concise, practice-focused intelligence notes authored/approved by the Academy's Sole Owner and anchored directly to official court orders (`main.sci.gov.in`, `highcourtchd.gov.in`, `ecourts.gov.in`).
- **Multilingual & Theme Fidelity:** Every public feed, intelligence card, and digest supports `EN / PA / HI / Parallel` modes and preserves the Roman aesthetic and cream/biscuit palette.
- **Draft-Until-Verified Gate:** Nothing appears on public feeds or digests unless `editorialStatus === "verified"` with a complete 4-part structured verification record (document verified, case identity verified, relevant paragraphs verified, subsequent treatment checked) plus Sole-Owner reviewer identity. An official-domain URL alone does NOT establish correctness.

---

### Phase 46: Legal News & Court-Beat Feed Architecture (Punjab & Haryana HC / Supreme Court Criminal Law Focus)

**Goal:** Build a focused, high-signal criminal-law court-beat feed tailored to Punjab trial and appellate advocates (rather than a broad general-news portal).

1. **Routes & Beat Taxonomy:**
   - `/updates` (Unified Criminal Practice Feed)
   - `/updates/punjab-and-haryana-hc` (Primary High Court Beat — binding precedent for Sangrur & Sunam courts)
   - `/updates/supreme-court` (Supreme Court Criminal Law Beat)
   - `/updates/statute-watch` (BNS / BNSS / BSA notifications, Punjab High Court Rules & Orders amendments, Gazette updates)
   - `/updates/trial-practice` (Sangrur District Courts & Sunam Court Complex procedural practice notes)
2. **Feed UX Patterns:**
   - Filter bar for `Beat`, `Statute` (BNS/BNSS/BSA/NDPS/NI Act), `Procedural Stage` (Arrest/Remand, Bail, Investigation, Trial, Appeal), and `Date Range`.
   - Clean, scannable card layout with statutory prefix badge (e.g., `BNSS s.47 · P&H HC`), decision date in IST (`Asia/Calcutta`), bench names, 2-line practical takeaway, and direct link to the official court order.
3. **Verification & Tests:**
   - Unit tests verifying strict filtering (zero `draft` or `legal_review` items leaked into public beat queries) and chronological IST sorting.

---

### Phase 47: Judgment Intelligence Cards (Metadata, Procedural Posture, Issue Tags, Official Source Link)

**Goal:** Standardize how every court update is structured so an advocate can evaluate binding value and trial applicability in under 30 seconds.

1. **Intelligence Card Schema (`lib/updates/intelligence-schema.ts`):**
   - `id`, `slug`, `beat`: `"phhc" | "sc" | "statute_watch" | "trial_practice"`
   - `headline` (`LocalizedText`), `statutePrefix` (e.g., `"s.187 BNSS / s.167 CrPC"`)
   - `metadata`:
     - `caseTitle`, `neutralCitation`, `court`, `bench`: string[]
     - `decisionDateIso`: string (formatted in IST)
     - `officialOrderUrl`: string (validated allowlist: `sci.gov.in`, `highcourtchd.gov.in`, `ecourts.gov.in`, `indiacode.nic.in`, `egazette.gov.in`)
   - `proceduralPosture`: `"Pre-Arrest / Anticipatory Bail" | "Regular Bail" | "Remand / Grounds of Arrest" | "Quashing (528 BNSS)" | "Framing of Charge" | "Trial / Evidence" | "Sentencing / Appeal" | "Statutory Amendment"`
   - `issueTags`: string[] (shared taxonomy with Phase 43)
   - `keyHolding` (`LocalizedText`) & `sangrurSunamPracticeNote` (`LocalizedText` — concrete guidance for Magistrate/Sessions courtroom arguments)
   - `editorialStatus`: `"draft" | "legal_review" | "verified"`
2. **Card Detail Page (`/updates/[slug]`):**
   - Displays structured metadata table, inline `<SectionPopover />` chips (from Phase 41), one-click **Save to Research Folder** (Phase 44), **Copy Courtroom Citation** (Phase 45), and prominent **Verify on Official Court Portal** outbound link.
3. **Verification & Tests:**
   - Zod validation enforcing the complete 4-part verification record, non-empty `proceduralPosture`, evidence-gated precedent treatment statuses (never assuming `good_law`), and 4-way statutory correspondence (`equivalent`, `partial_correspondence`, `newly_introduced`, `repealed`).

---

### Phase 48: Daily/Weekly Criminal Practice Digest & Saved Alerts

**Goal:** Deliver structured Daily and Weekly Criminal Practice Round-Ups inspired by LiveLaw's `Nominal Index` digests, built strictly from verified CLPAV4 intelligence cards.

1. **Digest Architecture (`/digests` and `/digests/[periodSlug]`):**
   - **Cadence:** `Weekly Punjab & Supreme Court Criminal Digest` (primary) and `Monthly Consolidated Digest`, plus optional `Daily Courtroom Briefing` when multiple high-impact rulings are verified.
   - **Nominal Index Block:** Auto-generated at the top of each digest listing `Case Title · Neutral Citation · Court · Primary Issue Tag` with anchor links to each summary below.
   - **Printable Briefing Mode:** Clean `@media print` stylesheet so advocates can print a 2-page Monday morning courtroom briefing.
2. **Saved Alerts & Watchlists:**
   - Authenticated learners/advocates can save topic/statute watchlists (e.g., `NDPS Bail`, `P&H HC Remand Orders`, `BSA Electronic Evidence`) in `users/{uid}/alertPreferences`.
   - In-app **Unread Matches** badge on `/updates` and `/digests` highlighting newly verified items matching their watchlist (no unsolicited external emails without explicit opt-in).
3. **Verification & Tests:**
   - Unit tests for Nominal Index generation, empty-period handling, and draft-exclusion guarantees.

---

### Phase 49: Owner-Only Editorial Workflow (Draft → Legal Review → Verified Publication Gate)

**Goal:** Enforce CLPAV4's Sole-Owner governance and legal-accuracy mandate across all Phases 41–50 content with zero bypass paths.

1. **Three-Stage State Machine (`lib/editorial/workflow.ts`):**
   - **Stage 1 — `draft`:** Initial structured entry (can be drafted from official orders); visible ONLY in the owner-only `/admin/editorial` queue, never in public feeds, search indexes, sitemaps, or digests.
   - **Stage 2 — `legal_review`:** Checklist-gated review state requiring the 4-part verification record: (a) source document verified, (b) case identity verified, (c) relevant paragraphs verified, (d) subsequent treatment checked — plus 4-way BNS/BNSS/BSA ↔ IPC/CrPC/IEA mapping checks and Punjab/Haryana jurisdiction confirmation.
   - **Stage 3 — `verified`:** Published to public feeds, search index, and digests with immutable audit fields (`verifiedByUid`, `verifiedAt`, `sourceCheckedAt`, `revisionHistory[]`).
2. **Security & Firestore Rules:**
   - Firestore rules restrict all writes on `editorialItems/*`, `statutes/*`, `cases/*`, and `digests/*` strictly to the Sole Owner UID (`isOwner()`).
   - Public read rules on `editorialItems/*` enforce `resource.data.editorialStatus == "verified"` at the database layer (defense-in-depth, not just UI filtering).
   - Dedicated `noindex, nofollow` headers on all `/admin/*` and draft preview routes.
3. **Verification & Tests:**
   - Firestore rules emulator / eslint tests verifying anonymous and non-owner users cannot read `draft` documents or mutate `editorialStatus`.
   - Unit tests verifying state-transition invariants (cannot jump from `draft` to `verified` without completing the legal-review checklist).

---

### Phase 50: Search, Topic Hubs & Integration with Academy Courses/Practice Lab

**Goal:** Unify the Research Engine (Phases 41–45), Court-Beat Intelligence (Phases 46–49), and CLPAV4's existing Courses & `/advanced-practice` Lab into one cohesive learning-to-practice platform.

1. **Criminal Law Topic Hubs (`/topics` and `/topics/[topicSlug]`):**
   - Curated practice hubs tailored to Punjab criminal advocates (e.g., `Anticipatory & Regular Bail`, `Arrest, Remand & Grounds of Arrest`, `NDPS Trials & Seizure Safeguards`, `Quashing of FIRs (528 BNSS)`, `Cheque Dishonour (s.138 NI Act)`, `Electronic Evidence under BSA 2023`).
   - Each Topic Hub automatically aggregates:
     1. Governing Statutes (Phase 41 BNS/BNSS/BSA ↔ IPC/CrPC/IEA cards)
     2. Verified Leading Precedents (Phase 42/43)
     3. Recent P&H HC & SC Intelligence Updates (Phase 46/47)
     4. Related Academy Lessons & `/advanced-practice` Workspaces
2. **Unified Global Search (`/search`):**
   - Single command palette / search page querying across Lessons, Statutes, Verified Cases, Court-Beat Updates, and Topic Hubs with grouped result tabs and keyboard shortcuts.
3. **Course & Practice Lab Cross-Linking:**
   - Add a `Recent Judicial Developments` panel inside relevant Academy Lesson pages and `/advanced-practice` modules so learners immediately see how newly verified P&H HC and Supreme Court rulings apply to the procedural stage they are studying.
4. **Verification & Tests:**
   - Integration tests verifying Topic Hub cross-links resolve with HTTP 200 and zero orphaned references.
   - Playwright E2E walkthrough: Topic Hub → Statute Popover → Verified Judgment Card → Save to Research Folder → Print Brief Preview, verified across EN/PA/HI modes.


---

## 4. Mandatory Architecture Corrections & 55-Phase Reconciliation

- Incorporates all 7 Owner-mandated architecture corrections (evidence-gated treatment statuses with no assumed `good_law`, evidence-backed precedent relationships, 4-part verification beyond official URL, no unencrypted confidential client notes in `localStorage`, 4-way statutory correspondence, non-filing-ready courtroom brief gate, and Phase 41–55 reconciliation).
- **Phase 50 vs. Phase 51 Reconciliation:** Phase 50 covers Criminal Law Topic Hubs and Course/Practice Lab cross-linking; unified cross-academy search & knowledge graph indexing across all 50 phases is consolidated in **Phase 51** so no requirements are duplicated or lost across Phases 41–55.
