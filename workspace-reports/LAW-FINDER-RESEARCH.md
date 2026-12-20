# Law Finder — Clean-Room Competitive Research & CLPAV4 Blueprint (Proposed Phases 41–45)

**Prepared:** Saturday, 19 December 2026 (Asia/Calcutta, UTC+5:30)  
**Target Product:** Criminal Law Practice Academy (CLPAV4) — Punjab Criminal Law Practice (Sangrur District Courts, Sunam Court Complex, Punjab & Haryana High Court, Chandigarh)  
**Compliance & Clean-Room Statement:** This report is based exclusively on publicly accessible product pages, public help documentation, and public login-wall observation. No authentication, subscription, or paywall was bypassed, and no proprietary case-law database records, headnotes, or copyrighted editorial content were copied. All Phase 41–45 designs are independent, clean-room engineering blueprints grounded in official public statutory and judicial sources (India Code, Supreme Court of India, eCourts, and Punjab & Haryana High Court official portals) with mandatory draft-until-verified gating.

---

## 1. Verified Public URLs Inspected & Access Boundaries

| Public URL Inspected | Method | Final URL / HTTP Status | Verification Evidence |
|---|---|---|---|
| `https://www.lawfinderlive.com/` | HTTP Fetch + Headless Playwright | Redirected to `https://www.lawfinderlive.com/Account/Login` (HTTP 200) | Screenshot: `/workspace/test-results/lawfinder-login.png` (107 KB) |
| `https://lawfinderlive.com/Help.html` | WebFetch + Headless Playwright | `https://lawfinderlive.com/Help.html` (HTTP 200) | Screenshot: `/workspace/test-results/lawfinder-help.png` (76 KB) |
| `https://www.lawfinderlive.com/account/LibraryEdition.aspx` | WebFetch | `https://www.lawfinderlive.com/account/LibraryEdition.aspx` (HTTP 200) | 11,894 chars public product feature sheet |
| `https://www.lawfinderlive.com/account/recharge.aspx` | WebFetch | `https://www.lawfinderlive.com/account/recharge.aspx` (HTTP 200) | 1,298 chars public subscription tier sheet |
| `https://www.lawfinderlive.com/index.html` | WebFetch | Gated behind `Log in` screen (HTTP 200) | Confirmed auth-gated; not bypassed |
| `https://www.lawfinderlive.com/EightMustTryWithLawFinder/OnlyInLawFinder.htm` | WebFetch | Gated behind `Log in` screen (HTTP 200) | Confirmed auth-gated; not bypassed |
| `https://chawlapublications.com/` | WebFetch | `https://chawlapublications.com/` (HTTP 200) | Public publisher catalog (books, digests, Punjab/Haryana practice titles) |

### Publicly Observable Boundaries (Intentionally Not Inspected)
- **Authentication Wall:** Visiting `lawfinderlive.com`, `index.html`, or deep feature routes redirects to `/Account/Login` requiring subscriber email and password.
- **Subscription Tiers:** Publicly listed on `/account/recharge.aspx` as Daily Pack, Monthly Pack, Yearly Pack (₹26,000/pa), Yearly Premium (₹31,000/pa, adding `BareActsLive.com`), and AddOn Pack (₹14,000/pa), plus custom subject/state editions (e.g., Criminal only, State only).
- **Not Accessed:** Full-text judgment database, live hitlist/search execution, subscriber-only headnotes, `BareActsLive.com` subscriber views, and subscriber `AI Assistant` / `Drafting Assistant` workspaces were intentionally left untouched.

---

## 2. Publicly Observable Capabilities & UX Patterns

From the public Help guide (`Help.html`), Library Edition feature overview (`LibraryEdition.aspx`), and login-shell navigation chrome:

1. **Five Distinct Search Modes**
   - **Quick Search (`Default.aspx`):** Single-box search across the entire database for rapid lookup on the go, with a `Recent` (last 12 months) toggle and explicit guidance not to use it for citations.
   - **Main Search (`mainsearch.aspx`):** Structured multi-field search splitting every judgment into ~10 discrete fields (`COURT`, `JUDGE`, `HEADNOTE`, `ORDER`, `ADVOCATE`, party/petitioner, date of decision, body text) searchable singly or jointly, with a configurable `Year Range` (default 1836–present).
   - **Citation Search (`Citation.aspx`):** Structured journal-picker (controlled dropdown of reporters), optional volume number (supporting `Sup` for supplement volumes), year, and page number so advocates can retrieve a case even when the volume number is uncertain.
   - **Statute Search (`Section.aspx`):** Type-ahead Act selector paired with a numeric Section input for Central Acts (and expanding State Acts).
   - **DocId Search (`Docid.aspx`):** Direct lookup by a short, stable, proprietary document identifier designed for fast sharing and courtroom citation.

2. **Advocate-Friendly Query Ergonomics**
   - **Zero-Boolean Default:** Pre-configured relevance ranking so advocates type plain English catchwords without needing `AND`/`OR`/`NOT` syntax.
   - **Exact-Phrase Toggle:** Checkbox/tick button for exact matching rather than relying on typographic quotation marks.
   - **Morphological & Transliteration Folding:** Single-pass stemming (e.g., `poison` = `poisoning` = `poisoned` = `poisonous`) and Indian-name/legal spelling thesaurus folding (e.g., `Kapoor` = `Kapur`), plus optional wildcards (`*`, `?`) and common statute abbreviations (`IPC`, `CrPC`, `NDPS`).
   - **Search Within Hitlist:** Iterative narrowing inside an active result set.

3. **Precedent Treatment, Headnotes & Citation Intelligence**
   - **Headnote-First Discovery:** Public docs note that searching headnotes yields higher precision than full-text body search; daily Supreme Court updates (`Supreme Tracker`) publish the judgment promptly and attach headnotes asynchronously once reviewed.
   - **Overruled & Dissented Alerts:** Strong visual cues—overruled cases render with a pink alert background and top banner (`Overruled / Dissented in...`) linking directly to the overruling DocId and highlighting the exact overruling sentence; dissented cases show the banner without the pink background.
   - **Relied / Followed Linking & Hyperlinked Citations:** Bidirectional links to cited/followed precedents so advocates can jump straight to referred cases without re-searching.
   - **Citation-Frequency Star Rating:** Visual importance indicator based on how frequently a judgment has been cited.

4. **Statute & Bare Act Integration**
   - **On-Screen Section Definitions:** Inline statutory text lookup for core enactments (e.g., IPC, CPC) without leaving the reading context, complemented by a dedicated `Bare Acts` navigation entry.

5. **Saved Research Workflows & Courtroom Print UX**
   - **5 Coloured Labels:** Lightweight classification system allowing advocates to tag and instantly recall judgments across matters/issues.
   - **Shell Navigation & History:** Top-level toolbar buttons observed on the shell (`Home`, `History`, `Supreme`, `Today`, `Bare Acts`, `AI Assistant`, `Drafting Assistant`).
   - **Courtroom-Ready Typography:** Emphasizes clean bold/italic/underline hierarchy, margins, and indents optimized for both screen reading and physical court printouts.

---

## 3. Clean-Room Implementation Blueprint for CLPAV4 (Proposed Phases 41–45)

**Architectural Alignment with CLPAV4:**
- **Stack:** Next.js 15.4.9 (App Router), React 19.2.1, TypeScript, Firebase/Firestore with Sole-Owner write rules for editorial records and per-user isolated subcollections for advocate workspace data.
- **Design & Language Preservation:** Preserve the original Roman theme, Lady Justice artwork (`CLPA-ART-001`), cream/biscuit palette, and `EN / PA / HI / Parallel` language switcher.
- **Legal Accuracy & Source Policy:** Every statute text link must point to official public sources (`indiacode.nic.in`, Gazette of India) and every judicial record must link to official court portals (`main.sci.gov.in`, `highcourtchd.gov.in`, `ecourts.gov.in`). Unverified entries remain strictly marked `draft` and are gated out of verified courtroom exports.

---

### Phase 41: Structured Statute & Section Cross-Reference Engine (BNS/BNSS/BSA ↔ IPC/CrPC/IEA)

**Goal:** Upgrade CLPAV4's existing 12-row statute transition table into a full, bidirectional, searchable Criminal Law Concordance & Section Cross-Reference Engine tailored to Punjab trial and High Court practice.

1. **Data Model (`lib/statutes/schema.ts`):**
   - `StatuteCode`: `"BNS_2023" | "BNSS_2023" | "BSA_2023" | "IPC_1860" | "CRPC_1973" | "IEA_1872" | "NDPS_1985" | "ARMS_1959" | "NI_1881" | "PUNJAB_EXCISE_1914"`
   - `StatuteSectionRecord`:
     - `id`: canonical slug (e.g., `bnss-2023-s-480`)
     - `statute`, `sectionNumber`, `chapter`, `title` (`LocalizedText` for EN/PA/HI)
     - `mappedCounterparts`: array of `{ statute, sectionNumber, mappingType: "equivalent" | "partial_correspondence" | "newly_introduced" | "repealed", transitionNote: LocalizedText }`
     - `proceduralFlags`: `{ cognizable?: boolean; bailable?: boolean; triableBy?: "JMIC" | "CJM" | "Sessions" | "SpecialCourt"; compoundable?: string }`
     - `officialSourceUrl`: verified `indiacode.nic.in` URL
     - `verificationStatus`: `"draft" | "reviewed" | "verified"`
     - `linkedCaseIds`: string[] (connects to Phase 42/43 case records)
2. **UX & Routes:**
   - Route: `/statutes` and `/statutes/[statute]/[section]`
   - **Type-ahead Act + Section Lookup:** Supports typing `438 CrPC`, `482 BNSS`, `302 IPC`, or `103 BNS` and immediately displays the old↔new side-by-side comparison card.
   - **Inline Section Popover Component (`<SectionPopover />`):** Reusable across Courses, Practice Lab, and Case Cards so clicking any statutory badge opens a clean on-screen summary + official India Code link without losing reading position.
3. **Verification & Tests:**
   - Unit tests validating bidirectional mapping symmetry, schema completeness, and zero broken `officialSourceUrl` patterns.
   - Playwright check confirming EN/PA/HI/Parallel switching and keyboard-accessible popover behavior.

---

### Phase 42: Citation, Court, Bench & Year Faceted Search Architecture

**Goal:** Deliver a fast, advocate-grade multi-mode search experience inspired by Law Finder's 5-mode ergonomics, built cleanly in TypeScript for CLPAV4's verified precedent repository.

1. **Search Modes (`/research`):**
   - **Quick Search:** Single input with plain-English catchwords, exact-phrase toggle (checkbox, not fragile quote parsing), and `Last 12 Months` filter.
   - **Structured Multi-Field Search:** Independent fields for `Court` (Supreme Court, Punjab & Haryana HC, Sangrur/Sunam Trial Practice Notes), `Bench / Judge`, `Statute & Section`, `Procedural Stage` (FIR/Remand, Bail, Charge, Trial/Evidence, Quashing, Appeal/Revision), `Year Range`, and `Headnote vs. Full Summary`.
   - **Citation & Neutral Citation Lookup:** Structured parser accepting Indian Neutral Citations (`2025 INSC ...`, `2026:PHHC:...`), official SCR/AIR-style inputs (with optional volume), and CLPAV4's own stable `clpaId` (e.g., `CLPA-PHHC-2026-0014`).
   - **Search Within Results:** Client-side refinement stack preserving active facet chips.
2. **Query Normalization Engine (`lib/research/normalize.ts`):**
   - Morphological stemmer for common criminal law roots (`bail/bailable`, `remand/remanded`, `quash/quashing/quashed`, `arrest/arrestee`).
   - Controlled synonym & transliteration map (e.g., `FIR / First Information Report`, `Challan / Chargesheet / Final Report`, `P&H HC / Punjab and Haryana High Court`, `482 CrPC / 528 BNSS`, common Punjabi/Hindi spelling variants).
3. **Architecture & Scale:**
   - Pre-built static JSON search index generated at build time for sub-50ms client-side faceted filtering up to 10,000 verified records, with a clean adapter boundary (`SearchProvider`) to swap in Firestore/Typesense later without changing UI components.
4. **Verification & Tests:**
   - Unit tests for citation parser edge cases (missing volume, neutral citations, BNSS↔CrPC synonym expansion) and deterministic facet counts.

---

### Phase 43: Independent Headnote, Ratio & Issue-Tag Taxonomy (Schema + Draft Review Workflow)

**Goal:** Establish a legally rigorous, clean-room precedent schema that clearly separates official judicial text from academy-authored analytical headnotes, with explicit precedent-status alerts.

1. **Clean-Room Case Record Schema (`lib/research/case-schema.ts`):**
   - `clpaId`: stable internal identifier
   - `caseTitle`, `neutralCitation`, `court`, `bench`, `decisionDate`, `officialOrderUrl` (required for `verified` status)
   - `statutesCited`: structured links to Phase 41 `StatuteSectionRecord` IDs
   - `headnotes`: array of independent academy-authored structured items:
     - `issueTag` (controlled criminal-law taxonomy: e.g., `Grounds of Arrest`, `Default Bail — s.187 BNSS`, `NDPS s.50 Compliance`, `Electronic Evidence — s.63 BSA`)
     - `ratioDecidendi` (`LocalizedText`)
     - `trialCourtApplication` (practical note for JMIC/CJM/Sessions practice in Sangrur/Sunam & P&H HC)
   - `precedentTreatment`:
     - `status`: `"good_law" | "distinguished" | "doubted" | "overruled_in_part" | "overruled" | "unverified"`
     - `linkedAuthorityClpaId?`, `treatmentNote?`, `officialSourceUrl?`
   - `editorialState`: `"draft" | "legal_review" | "verified"`, `reviewedBy?`, `verifiedAt?`
2. **Precedent Alert UI:**
   - Distinct visual banners (accessible contrast within the Roman/cream theme): muted crimson alert banner for `overruled` / `overruled_in_part` linking directly to the superseding authority, amber banner for `doubted` / `distinguished`, and neutral draft watermark for `draft` items.
3. **Verification & Tests:**
   - Zod schema validation rejecting any `verified` record missing complete 4-part verification (`documentVerified`, `caseIdentityVerified`, `relevantParagraphsVerified`, `subsequentTreatmentChecked`) and reviewer identity — an official-domain URL alone fails verification.
   - Firestore rules test confirming only the Sole Owner can transition `editorialState` to `verified`.

---

### Phase 44: Advocate Research Folders, Case-Note Workspace & Local/Firestore Sync

**Goal:** Give advocates and law students a persistent, offline-resilient workspace to organize cases by court matter, apply colour-coded labels, and keep private litigation notes.

1. **Core Capabilities:**
   - **5 Customizable Matter/Status Labels:** Inspired by Law Finder's 5-colour recall pattern, tailored to criminal litigation (e.g., `1. Bail Authority`, `2. Quashing / 528 BNSS`, `3. Trial & Cross-Exam`, `4. Adverse / Distinguish`, `5. Cite in Next Hearing`).
   - **Matter Folders:** Create folders per client matter or exam topic (e.g., `State v. X — Sunam JMIC Bail`), attach cases + statute sections, and reorder authorities by argument sequence.
   - **Private Case Notes & Reading History:** Per-case advocate annotations and an automatic local `Recently Viewed` history drawer.
2. **Storage & Sync Architecture:**
   - **Anonymous / Offline Mode (Security Restriction):** Unencrypted `localStorage` is strictly restricted to non-sensitive records (public bookmark IDs, folder metadata, non-confidential UI preferences). Confidential client notes are explicitly blocked from unencrypted `localStorage` unless an audited encrypted storage architecture is implemented.
   - **Signed-In Mode:** Synced to per-user isolated Firestore paths (`users/{uid}/researchFolders/{folderId}`, `users/{uid}/caseNotes/{clpaId}`), using the explicit save-state machine (`idle | saving | saved | failed` with retry queue and rollback) planned in Cycle 2.
   - **Security:** Firestore rules enforce strict `request.auth.uid == uid` isolation; private advocate notes are never readable by other users or exposed in public feeds.
3. **Verification & Tests:**
   - Unit tests for folder CRUD, label filtering, and offline→online merge conflict resolution.
   - Semgrep & Firestore rules lint confirming zero cross-user data leakage.

---

### Phase 45: Courtroom Citation Export, Brief Builder & Verification Badges

**Goal:** Turn organized research folders into clean, courtroom-ready citation packets with strict provenance and verification guardrails.

1. **Brief Builder & Print Layout (`/research/brief/[folderId]`):**
   - Compiles selected authorities from a Research Folder into a structured **List of Authorities / Proposition Sheet** containing: Case Title, Neutral Citation, Court & Bench, Decision Date, Relevant Statutory Provisions (with BNS/BNSS/BSA ↔ IPC/CrPC/IEA tags), Academy Ratio Summary, and Official Court Portal URL.
   - **Print-First CSS (`@media print`):** High-contrast serif typography, numbered margins, page-break protection inside individual case cards, and clean headers/footers suitable for District Court (Sangrur/Sunam) and P&H High Court paperbooks.
   - **Export Formats:** Copy formatted courtroom citation string, download clean Markdown / printable HTML / PDF (via browser print dialog).
2. **Verification Badges & Safety Guardrails:**
   - Every exported item displays an explicit provenance badge:
     - **`VERIFIED — OFFICIAL SOURCE`** (links to SCI / P&H HC / India Code)
     - **`DRAFT — UNVERIFIED (DO NOT CITE WITHOUT CHECKING ORIGINAL ORDER)`**
     - **`PRECEDENT ALERT — OVERRULED / DOUBTED`**
   - **Mandatory Non-Filing-Ready Gate:** Every generated courtroom brief is marked `filingReady: false` with a mandatory advocate-verification disclaimer and checklist gate—never treated as automatically ready for court filing. Default export strictly excludes `draft` and unverified records.
3. **Verification & Tests:**
   - Unit tests ensuring draft-exclusion default and mandatory official-URL rendering for verified citations.
   - Playwright print-emulation screenshot test verifying clean A4 pagination and zero layout clipping.


---

## 4. Mandatory Architecture Corrections Applied (Reconciled with Phases 41–55)

1. **No assumed `good_law`:** Replaced with evidence-gated statuses (`unverified`, `no_negative_treatment_found`, `positively_verified_with_evidence`, `distinguished`, `doubted`, `overruled_in_part`, `overruled`).
2. **Evidence-backed precedent links:** Every precedent relationship requires citing case/order ID, source reference, paragraph/excerpt reference, verification record, and reviewer.
3. **4-part verification beyond URL:** Official-domain URL alone never establishes correctness; requires (a) document verified, (b) case identity verified, (c) relevant paragraphs verified, and (d) subsequent treatment checked.
4. **No unencrypted confidential client notes in `localStorage`:** Offline `localStorage` strictly limited to non-sensitive records (bookmarks/folder IDs/UI preferences).
5. **4-way statutory correspondence:** `equivalent`, `partial_correspondence`, `newly_introduced`, `repealed`.
6. **Non-filing-ready brief gate:** Every generated brief carries `filingReady: false` + mandatory advocate verification checklist/disclaimer.
7. **55-Phase Reconciliation:** Phases 41–45 map cleanly to Law Finder-inspired research without duplicating Phases 46–50 (LiveLaw-inspired intelligence/governance) or Phases 51–55 (cross-academy search/integration, bilingual parity, device/offline resilience, independent audit, and controlled launch).
