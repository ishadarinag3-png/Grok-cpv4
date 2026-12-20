# CLPAV4 — Master Development Directive: Stage 1 Audit & Stage 2 Repository Comparison Blueprint

**Prepared:** Sunday, 20 December 2026, ~10:45 AM IST
**Companion:** `/workspace/reports/CLPAV4-LICENSE-REGISTER.md` (licence facts, SHAs, decisions)
**Repository access:** read-only. `/workspace/projects/CLPAV4` was not edited and no git command that modifies it was run. Raw inspection data is cached in `/workspace/clpav4-directive-research/`.

---

## Stage 1 — Existing application audit

### 1.1 Baseline and branch state
| Item | Observed (read-only) |
|---|---|
| Isolated development branch | `glow-development` |
| Baseline named in the task | `06e79b0` — Phase 12, Custody, Bail & Court Offices (pushed 10:15 AM IST) |
| Current tip during this research | `3c13d67` — `feat(phase13-17): mount Medical & Forensic Records, Exhibits & Electronic Evidence, Trial Advocacy, Vigilance/NDPS/Arms & Matrimonial/Protective Remedies panels on /courses…` (commit 10:35 AM IST). The five parallel workers' commits `63efdae`, `82e8bd2`, `e58d780`, `91423fb`, `a08b825` are in its history, and `git worktree list` now shows only the main worktree |
| Protected branches | `origin/clpav4` = `821f84c`, `origin/main` = `1e807fc` (unchanged) |
| Working tree | clean at the time of reading |

### 1.2 Stack (from `package.json`)
Next.js ^15.4.9 (App Router), React ^19.2.1, TypeScript 5.9.3, Firebase ^13.5.0 (Auth + Firestore, isolated by `lib/env.ts`), Tailwind CSS 4.1.11, Zod ^4.6.7, DOMPurify, react-markdown, `@google/genai` (present but paid/external AI stays disabled behind route guards). Tests: `bun test tests/unit`, `bun test tests/integration`. There are no vector-database, RAG-framework or PDF-parsing dependencies today.

### 1.3 65-phase reconciliation (from `PHASE-AUDIT.md` rows at `3c13d67`)
| Classification | Count | Phases |
|---|---:|---|
| COMPLETE AND VERIFIED | 0 | — |
| IMPLEMENTED BUT UNVERIFIED | 5 | 01, 02, 06, 07, 08 |
| PARTIALLY IMPLEMENTED | 48 | 03–05, 09, 11–17, 20–30, 32, 37, 41–54, 56–65 |
| INFRASTRUCTURE ONLY | 6 | 31, 33, 34, 36, 38, 39 |
| NOT IMPLEMENTED | 3 | 10, 18, 19 |
| BLOCKED | 3 | 35, 40, 55 |

At the `06e79b0` baseline, Phases 13–17 were still NOT IMPLEMENTED (8 not implemented). They have since been built and mounted on `/courses`. No phase is "complete and verified", because Sole-Owner legal verification, native-language review and release sign-off remain open. 62 of 65 phases (95.4%) have some code or infrastructure.

### 1.4 Existing modules the directive work must extend (not replace)
| Capability | Existing CLPAV4 module(s) | Relevance to the directive |
|---|---|---|
| Legal verification core (7 corrections) | `lib/legal-verification.ts`: `PRECEDENT_TREATMENT_STATUSES` = unverified, no_negative_treatment_found, positively_verified_with_evidence, … ; `STATUTORY_CORRESPONDENCE_CATEGORIES` (equivalent, partial_correspondence, newly_introduced, repealed); `OFFICIAL_LEGAL_DOMAINS` (sci.gov.in, highcourtchd.gov.in, ecourts.gov.in, indiacode.nic.in, egazette.gov.in, legislative.gov.in …); `validateFourPartVerification`, `validatePrecedentRelationship`, `canPersistToUnencryptedLocalStorage`, `evaluateBriefExportReadiness` | Backbone for Stages 3, 4, 7 |
| Source registry foundation (Phase 07) | `lib/precedent/source-registry.ts`: `SourceRecord` (issuer, jurisdiction, `sourceClass` primary/discovery-only, officialUrl, revision, status, reviewState, reviewer, health, permissions read/store/quote/export, replacementHistory), `EvidenceReference`, `assessPrimaryReference`, `recordSourceHealthCheck`; tests `phase07-source-registry`, `phase07-source-health`. Document revisions & decision identity: `lib/precedent/document-revisions.ts`, `decision-identity.ts` | **Direct base for Stage 3** |
| Statutory comparison (Phase 41) | `lib/statutory-comparison.ts`, `/law-comparison`, `/api/statutory-comparison` | Stage 9 |
| Judgment search & precedent intelligence (42–45) | `lib/judgment-search.ts`, `lib/precedent-intelligence.ts`, `/judgment-search`, `/precedent-intelligence` | Stages 6, 8 |
| Daily judgments & Punjab updates (08, 46, 49) | `/daily-judgments`, `lib/punjab-legal-updates.ts`, `lib/punjab-practice-bulletin.ts`, `lib/verification-audit-queue.ts` | Stage 16 |
| Tutors (09, 63) | `lib/practice-tutor-analytics.ts`, `lib/advanced-legal-tutor.ts` | Stage 10 |
| AI route security | `lib/ai-route-guard.server.ts`: Firebase ID-token verification, quota leases, timeouts, bounded request bytes | Provider adapter guardrails |
| Drafting, simulator, FIR/evidence (56–60) | `lib/drafting-studio.ts`, `lib/courtroom-simulator.ts`, `lib/fir-evidence-analysis.ts` | Stages 12, 13 |
| Subject journeys (11–17) | `lib/phase11-…` … `lib/phase17-…` on `/courses` | Stage 11 |
| Bilingual/audio (52), navigation | `lib/bilingual-audio-parity.ts`, `lib/navigation-groups.ts` | Stages 15, 17 |
| Verification dashboard & release gate (53, 65) | `/verification-audit`, `/release-readiness` (Gate #10 HOLD) | Stages 19, 20 |

### 1.5 Strict preservation list
Original Roman-era artwork, Lady Justice and animated scales (`ਤੱਕੜੀ`); cream & biscuit reading theme and reading modes; EN / PA (Gurmukhi) / HI (Devanagari) and bilingual modes; existing legal content and directory structure; Firebase architecture and project isolation; owner-only admin and security controls; existing navigation (`DesktopSidebar.tsx`, `MobileNavigation.tsx`); existing legal-verification mechanisms; the 7 mandatory legal-architecture corrections; zero paid AI, payments, live subscriptions, real client data and production deployment; BCI Rule 36 limits. Git: `glow-development` only, no merge to `clpav4`/`main`, no force-push, secret check before push.

### 1.6 Backup
The directive asks for a recoverable backup. `origin/glow-development` already serves as the remote backup of every pushed commit. A local read-only snapshot (e.g., `git bundle`) can be created at the start of Stage 3 without changing branches. This research created none.

---

## Stage 2 — Repository comparison (24 entries, all inspected live)

Each entry lists verified stack facts, strengths, risks, and what is selected versus rejected. Licence details are in the register.

### Category A — Educational platforms
**1. LearnHouse** (Python API + React web; AGPL-3.0, MIT packages). README tour: block editor ("Write the way you think"), checks ("Check what stuck"), "AI that knows the course", courses/communities/certificates. *Selected:* course → chapter → lesson editor concept with draft/publish states, and course-grounded AI tutor concept, for Stage 11. *Rejected:* code (AGPL), its AI provider integrations, payments (Stripe dependency present).

**2. Frappe Learning** (Frappe Framework + Vue; AGPL-3.0). Course → chapter → lesson hierarchy, batches, quizzes (single/multiple/open-ended), PDF assignments, certificates. *Selected:* batches/cohorts and certificate workflow ideas for Stage 14/18. *Rejected:* code (AGPL), live classes/Zoom, commercial hosting.

**3. Moodle** (PHP; GPL-3.0). Mature question bank, quiz engine, gradebook and reporting. *Selected:* question-bank model (question versions, categories, attempt records) as a design reference for Stage 14. *Rejected:* code (GPL), PHP runtime.

**4. Open edX** (Django + React/legacy JS; AGPL-3.0). University-scale course structure (course/section/subsection/unit), XBlocks, completion and grading. *Selected:* hierarchical content model and completion tracking ideas. *Rejected:* code (AGPL), heavyweight platform.

**5. Oppia** (Python + Angular; Apache-2.0 + NOTICE). Scenario-based explorations with guided feedback. *Selected:* branching scenario/feedback pattern for fictional courtroom and procedure exercises (Stage 11/12). *Rejected:* direct code reuse (different framework; not needed).

**6. freeCodeCamp** (TypeScript monorepo; BSD-3-Clause code, curriculum content separately copyrighted). Progressive curriculum, milestones, certifications. *Selected:* milestone/certification progression ideas. *Rejected:* copying curriculum text.

**7. Kolibri** (Python/Django + Vue; MIT). Offline-first learning, downloadable content channels, synchronisation. *Selected:* offline content packaging and sync concepts for Stage 17, extending CLPAV4's existing offline support (Phases 09/32). *Rejected:* running Kolibri itself.

**8. H5P** (organisation, 158 repos; content types mostly MIT, PHP runtime GPL-3.0). Interactive Book, Interactive Video, Branching Scenario, Course Presentation, Question Set, Dialog Cards, Flashcards, Drag/Fill/Mark-the-words, Timeline. *Selected:* activity types as specifications for native React components: branching scenarios, flashcards, mark-the-words for judgment-reading exercises, timeline for procedure flowcharts. *Rejected:* embedding the H5P runtime (GPL PHP libraries) and .h5p packaging.

### Category B — Indian legal intelligence
**9. LawGlance** (Python, LangChain/LangGraph, ChromaDB, FastAPI/Streamlit; Apache-2.0). Agentic retrieval loop over Indian statutes (Constitution, BNS, BNSS, BSA, others), with a citation-labelling module (`citations.py`, `backend/citation.py`) and Redis caching. *Selected:* citation labelling/numbering of retrieved passages. *Risks:* agent loop that decides its own retrieval can wander; corpus provenance not stated in inspected files. *Rejected:* LangGraph agent autonomy, OpenAI dependency.

**10. OpenNyAI** (Python, spaCy/transformers; MIT). Unified pipeline for NER, rhetorical-role classification and extractive summarisation. *Selected:* rhetorical-role taxonomy as the basis for mapping to the directive's 11-category reasoning schema; optional isolated Python service later. *Rejected:* bundling models into the Next.js app.

**11. vanga/indian-supreme-court-judgments** (Python scraper + AWS dataset; CC-BY-4.0). Bulk tar/parquet metadata, English and regional-language judgments from 1950. *Selected:* metadata schema (raw JSON + structured parquet) as the ingestion model for Stage 4; small SC subset only. *Rejected:* running scrapers against court sites without permission review.

**12. vanga/indian-high-court-judgments** (Python; no licence file, README + AWS registry state CC-BY-4.0). Per-court codes (`court-codes.json`, `bench-codes.json`), dedupe by CNR/date scripts, integrity audits. *Selected:* court/bench codes and CNR-based deduplication approach; **Punjab & Haryana High Court** subset for Stage 4. *Rejected:* automated scraping.

**13. Indian Caselaw Toolkit** (Python CLI/library/MCP; MIT code, data CC-BY-4.0; Indian Kanoon API paid). Local DuckDB index over AWS metadata. README status: "Early scaffold." *Selected:* local metadata indexing idea and explicit data-attribution documentation. *Rejected:* Indian Kanoon API (paid, attribution terms), MCP exposure.

**14. Nyaya Legal Research Assistant** (Python; **no licence**). Query classification (section/case/conceptual), hybrid semantic (MiniLM + ChromaDB) + exact-identifier search, weighted RRF, authority re-ranking, IPC↔BNS lookup, `[SOURCE_N]` citation validation, four-signal confidence score. *Selected (ideas):* citation-tag validation against actually-retrieved passages; IPC↔BNS query expansion tied to Phase 41. *Rejected:* code reuse (unlicensed), NVIDIA NIM API.

**15. Ratio** (Python + Next.js frontend; MIT). README reports on 313 hand-labelled queries: dense-only exact recall 0.040, BM25 0.586, reranked 0.730, **routed (exact index + semantic backfill) 0.892**. Citation-shaped queries go to an exact index. Stance labelling separates holding from submissions. Authority multiplier by court hierarchy. JSON schema requiring a citation per claim. The README itself says hierarchy weighting and the corrective retry are "not yet measured", and ~40% of conceptual queries refuse. *Selected (ideas):* identifier routing, stance/rhetorical labelling, required per-claim citations, honest refusal. *Rejected:* code reuse, Groq/paid providers.

**16. Open India Law** (TypeScript + Python scripts; **PolyForm Shield code, Open India Law Data License 1.0 data**). Section-aware chunking pipeline, metadata extraction, status fields (`in_force`, `repealed`, `spent`), Qdrant snapshots (P&H HC listed with 483,253 judgments, 2008–2025). *Selected:* only the general concepts of section-aware chunking and status fields, reimplemented independently; its exclusion rules for identity-protected matters as a compliance checklist. *Rejected:* all code, compilation, metadata and precomputed embeddings (licence restrictions).

**17. NyayaRAG** (Python research code; **no licence**; HF dataset Apache-2.0). RAG for legal judgment *prediction* (accept/reject) with statutes and similar cases; G-Eval. README: "strictly for research and academic purposes and not for real-world deployment." *Selected:* evaluation methodology only (separate retrieval vs generation evaluation). *Rejected:* outcome prediction in the product.

**18. Legal NER** (Python/spaCy; Apache-2.0). Entities: COURT, PETITIONER, RESPONDENT, JUDGE, LAWYER, DATE, ORG, GPE, STATUTE, PROVISION, PRECEDENT, WITNESS, OTHER_PERSON. *Selected:* entity list as the specification for deterministic TS extractors (Stage 5); optional isolated Python service later.

**19. MILDSum** (dataset samples; **no licence**). 3,122 English judgments with practitioner-written English and Hindi summaries; full dataset on request. *Selected:* bilingual summary evaluation idea for Stage 15. *Rejected:* data use (unlicensed).

**20. DELSumm** (Python; MIT; requires Gurobi `gurobipy`). Unsupervised extractive summarisation using rhetorical-role labels and guideline proportions. *Selected:* rhetorical-role-weighted extractive summary idea for Phase 47 order summaries. *Rejected:* solver dependency.

### Category C — RAG and document infrastructure
**21. LangChain.js** (TypeScript; MIT). Component framework with text splitters and provider integrations. *Decision:* permitted but **not selected**. CLPAV4 needs a small, auditable pipeline, and in-house TS modules keep the dependency and supply-chain surface small.

**22. Haystack** (Python; Apache-2.0). Modular pipelines, vendor-agnostic model integrations, evaluation. *Selected:* pipeline-component interface pattern (typed inputs/outputs per step) for the TS pipeline design. *Rejected:* adding a Python runtime for orchestration.

**23. Qdrant** (Rust server; Apache-2.0; official JS/TS client Apache-2.0). Dense/sparse/multivector search, payload filtering, hybrid search with RRF. *Selected:* **deferred option** for when the corpus outgrows an in-process index. Start with TS BM25 + exact-citation index persisted in Firestore/JSON. *Rejected for now:* operating a separate vector server.

**24. Docling** (Python; MIT). PDF/DOCX parsing, layout, OCR, local execution. *Selected:* **optional isolated Python service** only for scanned PDFs. Text-layer PDFs and HTML handled in TS first. *Rejected:* making it a hard dependency.

### Summary of selections
| Approach | Components |
|---|---|
| TypeScript-first, in-house (no new heavy dependency) | Source registry (Stage 3), ingestion metadata model, dedupe, legal metadata extraction, section/paragraph chunking, BM25 + exact-citation index, hybrid fusion, filters, authority reranking, citation/quotation validation, abstention, provider adapter |
| Permissive TS dependency allowed but not selected | LangChain.js |
| Optional isolated Python service (later, owner-approved) | Docling (OCR), OpenNyAI / Legal NER (rhetorical roles, NER), Qdrant server (scale) |
| Clean-room TypeScript reimplementation (copyleft) | LearnHouse, Frappe LMS, Moodle, Open edX, H5P runtime — concepts only |
| Research reference only | Oppia, freeCodeCamp, Kolibri, LawGlance, vanga SC/HC code, caselaw toolkit, Nyaya assistant (unlicensed), Ratio, Open India Law (restricted), NyayaRAG (unlicensed), MILDSum (unlicensed), DELSumm, Haystack |

---

## TypeScript-first Legal RAG & Verification Architecture

### Pipeline: the 16 directive steps mapped to CLPAV4
| # | Step | CLPAV4 implementation (proposed) | Existing module extended |
|---:|---|---|---|
| 1 | Authorised document acquisition | Only sources registered and approved in the Stage 3 registry, with `permissions.store`; manual/owner-approved upload; no scraping by default | `lib/precedent/source-registry.ts` |
| 2 | Original source preservation | Store original bytes + SHA-256 checksum + retrieval date + source revision | `lib/precedent/document-revisions.ts` |
| 3 | PDF parsing / OCR | TS text-layer extraction first; OCR only via optional isolated Docling service later | new `lib/legal-rag/document-processing.ts` |
| 4 | Metadata extraction | Deterministic TS extractors for the Legal NER entity list + judgment metadata fields (directive §6) | `lib/precedent/decision-identity.ts` |
| 5 | Duplicate detection | CNR / case number + court + date + checksum | decision-identity |
| 6 | Legal document classification | statute / judgment / order / rule / notification / circular, plus jurisdiction | new |
| 7 | Section- & paragraph-aware chunking | Keep paragraph numbers and section identifiers as chunk metadata | new |
| 8 | Embedding generation | Provider adapter; disabled by default; deterministic local fallback (no embeddings → keyword/exact only) | new |
| 9 | Vector indexing | In-process TS index for the small corpus; Qdrant optional later | new |
| 10 | Keyword & exact-citation search | Exact index for citations, case numbers, section numbers (Ratio/Nyaya routing idea) | `lib/judgment-search.ts` |
| 11 | Hybrid retrieval | BM25 + semantic with reciprocal rank fusion, identifier queries routed to exact index | new |
| 12 | Jurisdiction & date filtering | Court, bench strength, date range, statute version applicability | judgment-search |
| 13 | Authority-aware reranking | Binding vs persuasive, court hierarchy, bench strength; never marks `good_law` | `lib/precedent-intelligence.ts` |
| 14 | Source-grounded answer generation | Provider adapter; every claim must carry a source id + paragraph | tutors (09/63) |
| 15 | Citation & quotation validation | Check cited ids exist in retrieved set; quotations must match source text exactly after whitespace normalisation | `lib/legal-verification.ts` |
| 16 | Abstention | If evidence insufficient or validation fails → "Insufficient verified legal authority available for this proposition." | new + HTTP 422 locks pattern |

### Provider-agnostic AI adapter
- `lib/ai/provider-adapter.ts` interface: `generateGroundedAnswer`, `embed`, `capabilities`; implementations: `DeterministicLocalProvider` (default, template/extractive answers from retrieved text), `GrokProvider`, `GeminiProvider`, `OpenWeightLocalProvider`.
- All external providers behind a server-side flag `externalAiEnabled: false` / `paidAiEnabled: false`, the existing `lib/ai-route-guard.server.ts` (auth, quota, timeout, bounded body), and owner authorization. No keys are stored in the repo.
- Uploaded or confidential documents are never sent to an external provider without explicit authorization; confidential notes remain blocked from unencrypted `localStorage`.

### 11-category judicial reasoning schema
`material_facts`, `procedural_history`, `issues_for_determination`, `petitioner_appellant_arguments`, `respondent_arguments`, `lower_court_findings`, `judicial_reasoning`, `ratio_decidendi`, `obiter_dicta`, `operative_order`, `dissenting_concurring_opinions`.
- Each segmented span stores paragraph ids and a speaker role (`court`, `counsel_petitioner`, `counsel_respondent`, `lower_court`).
- Validation rule: a span labelled as counsel's submission can never be cited as a holding (Ratio's stance idea; OpenNyAI rhetorical roles as a mapping reference).
- Subsequent treatment stays one of the seven CLPAV4 statuses; never `good_law` by absence of negative treatment.

### Zero-fabrication and abstention controls
- Answers are assembled only from retrieved, registered sources; any claim without a valid source id is dropped and the response abstains if a material proposition loses support.
- Citations not found in the corpus are reported as "not found in verified corpus", never invented.
- Display statuses: Official-source verified · Dataset-source only · Verification pending · Subsequent treatment unknown · Superseded or overruled (independently established). These map onto the existing four-part verification and treatment statuses.
- UI states plainly that retrieval does not eliminate hallucination.

### Prompt-injection defence
- Retrieved judgment text and uploads are treated as **data**: wrapped in delimited source blocks, never concatenated into instructions.
- Instruction-like text inside sources (e.g., "ignore previous instructions") is flagged and neutralised for display; it is never executed.
- The model gets no tools that write, fetch arbitrary URLs or change verification status. Verification state changes only through owner review workflows, server endpoints (HTTP 422 on violation) and `firestore.rules`.
- Output validation rejects answers that cite sources outside the retrieved set or claim filing readiness (`evaluateBriefExportReadiness` → `filingReady: false`).

---

## 20-Stage Sequential Implementation Plan mapped onto existing phases

| Stage | Directive workstream | Existing CLPAV4 phases / modules | Status at `3c13d67` | Planned action |
|---:|---|---|---|---|
| 1 | Existing application audit & backup | Whole repo, `PHASE-AUDIT.md` | **Done (this report)** | Optional local bundle backup at Stage 3 start |
| 2 | Repository comparison, licensing & architecture | — | **Done (this report + licence register)** | — |
| 3 | **Authoritative source registry** | Phase 07 `lib/precedent/source-registry.ts`, Phase 54 review queue, `lib/legal-verification.ts` | Foundation exists (pure policy) | **First independently testable implementation commit after Phases 13–17 merge (now merged at `3c13d67`)**: extend the Phase 07 registry with the directive's primary sources (indiacode.nic.in, sci.gov.in, scr.sci.gov.in, judgments.ecourts.gov.in, highcourtchd.gov.in, egazette.gov.in, sangrur.dcourts.gov.in), the AWS/HF historical datasets as `dataset` class, and secondary discovery sources (Indian Kanoon, SCC Online, Manupatra, Law Finder, LiveLaw, Bar & Bench) as `discovery-only`; add licence/attribution fields, a read-only owner API with HTTP 422 on "official URL alone = verified", Firestore rules, and an owner-visible panel linked from existing navigation |
| 4 | Small verified judgment corpus & ingestion | Phases 07, 08, 42 | Not started | Small SC + P&H HC subset from CC-BY-4.0 AWS data or owner uploads; checksums; `unverified` by default |
| 5 | Document processing & legal metadata extraction | Phase 07 decision identity | Not started | TS extractors per Legal NER entity list |
| 6 | Legal search & hybrid RAG | Phases 42, 51 | Partial (search) | Exact + BM25 hybrid in TS |
| 7 | Citation verification & abstention | Priority #1 verification core, Phase 53 | Partial | Citation/quotation validators, abstention text |
| 8 | Judgment research workbench | Phases 42–45 | Partial | Paragraph viewer, bench filters, comparison |
| 9 | Version-aware statutory library | Phases 06, 41 | Partial | Amendments, commencement, savings |
| 10 | Verified AI legal tutor | Phases 09, 63 | Partial | Ground tutor in retrieved sources; provider adapter disabled |
| 11 | Interactive course editor & practical education | Phases 03, 04, 11–17 (13–17 now built), 18–19 pending | Partial | Finish Phases 18–19; native activity components inspired by H5P/Oppia |
| 12 | Courtroom simulator | Phases 37, 60 | Partial | Branching scenarios, clearly fictional |
| 13 | Legal drafting studio | Phases 26, 56 | Partial | Source-linked propositions, placeholder detection |
| 14 | Examinations & student progress | Phases 03, 05 | Partial | Question bank & gradebook concepts (Moodle, clean-room) |
| 15 | Multilingual expansion | Phases 23, 48, 52 | Partial | Translate remaining 22 English-only nav labels; native review |
| 16 | Daily judgments & legal updates | Phases 08, 44, 46, 49 | Partial | Owner review before publishing; no scraping without permission check |
| 17 | Offline learning & accessibility | Phases 09, 32, 52 | Partial | Offline packaging concepts (Kolibri) |
| 18 | Owner administration & commercial infrastructure | Phases 04, 33, 61, 64 | Partial | Payments stay disabled |
| 19 | Security, performance & legal accuracy evaluation | Phases 34, 53, 65 | Partial | Advocate-reviewed benchmark; prompt-injection tests |
| 20 | Final integration & release-readiness audit | Phases 35, 40, 55 (BLOCKED) | Blocked on owner | Gate #10 remains HOLD |

Independent subject work still queued: Phases 18 (Accidents & MACT) and 19 (Punjab, Cyber & Financial Files). Stage 3 does not overwrite them.

### Stage 3 acceptance checks (proposed)
TDD red → green; `bun run typecheck`, `bun run lint`, unit + integration tests, production build; HTTP 422 tests for: official-domain URL alone treated as verification, discovery-only source used as primary authority, unregistered source ingested; Firestore rules tests; desktop 1280×720 and mobile 390×844 navigation, console and overflow checks; Semgrep; secret check; push to `origin/glow-development` only.

---

## Security and legal-verification concerns recorded
- Copyleft (AGPL/GPL) and Open India Law's restrictive licences rule out code reuse from those projects.
- Three legal-intelligence repos have no licence; ideas only.
- Dataset records are not verification; four-part verification and subsequent-treatment checks remain mandatory.
- Identity-protected matters must be excluded from any corpus.
- External AI, paid APIs (including Indian Kanoon), scraping, payments and production deployment remain disabled pending owner authorization.
