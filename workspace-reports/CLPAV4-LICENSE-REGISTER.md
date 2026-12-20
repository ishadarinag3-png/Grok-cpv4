# CLPAV4 — Third-Party Software & Dataset Licence Register

**Prepared:** Sunday, 20 December 2026, ~10:40 AM IST · **Scope:** Master Development Directive §3 (mandatory repository research) and §17 (licensing compliance)
**Method:** Live inspection through the GitHub REST API (`gh api`, authenticated) on 20 Dec 2026: repository metadata, default-branch HEAD commit, recursive git tree, `LICENSE`/`COPYING`/`license.txt`/dataset-licence files, `README.md`, and dependency manifests. Hugging Face model/dataset cards were read through the HF API. AWS Open Data Registry pages were read with `curl`. **No repository was cloned, installed or executed.** Commit SHAs below are the exact 40-character values returned by the API.
**CLPAV4 baseline:** `glow-development`. The directive audit referenced `06e79b0`. While this research ran, the parallel Phase 13–17 work was merged and pushed, and `glow-development` moved to `3c13d67` (pushed 10:35 AM IST). This research did not modify the repository.

> This register records verified licence facts. It is not legal advice. Before any commercial release, the owner (or counsel) should confirm the flagged items.

## 1. Summary table (24 directive entries)

Legend — **Decision** values: `Direct TS dependency` · `Optional isolated Python service` · `Clean-room TypeScript reimplementation (copyleft/incompatible)` · `Research reference only`.

| # | Repository (verified URL) | Default branch | HEAD commit (full SHA) · commit date (IST) | Licence file(s) found · SPDX | Separate dataset / model-weight licence | Copyleft / attribution flags | Commercial compatibility decision |
|---:|---|---|---|---|---|---|---|
| 1 | https://github.com/learnhouse/learnhouse | dev | `cb4e2948db5b3ee83baf90d0b4e264faec09bd4f` · 19 Dec 2026 7:24 PM | `LICENSE` = **AGPL-3.0**; `packages/react`, `packages/sdk`, `packages/vue` each carry an **MIT** LICENSE | — | **AGPL** (network copyleft) on the platform; README: "LearnHouse is licensed under AGPL-3.0. The packages in packages/ are MIT." | **Clean-room TypeScript reimplementation (copyleft/incompatible)** for platform concepts. The MIT SDK/React/Vue packages could be used with attribution, but aren't needed. |
| 2 | https://github.com/frappe/lms | develop | `d24807527c1ba97ed396bd06c8b63483e4759717` · 18 Dec 2026 1:06 PM | `license.txt` = **AGPL-3.0** | — | **AGPL** | **Clean-room TypeScript reimplementation (copyleft/incompatible)** |
| 3 | https://github.com/moodle/moodle | main | `a8cfae9d7aa3eab9c4771e5f667eef0f60c92b2c` · 15 Dec 2026 4:41 PM | `COPYING.txt` = **GPL-3.0** (README confirms GPLv3). Tree truncated by the API (56,244 entries), root listing complete | — | **GPL** | **Clean-room TypeScript reimplementation (copyleft/incompatible)** |
| 4 | https://github.com/openedx/openedx-platform | master | `03afd5e2ec3b5c036646e8a507714bb09f5669d1` · 20 Dec 2026 8:21 AM | `LICENSE` = **AGPL-3.0** | — | **AGPL** | **Clean-room TypeScript reimplementation (copyleft/incompatible)** |
| 5 | https://github.com/oppia/oppia | develop | `3a9940f4f5abc48f9ac96d914f7967896bf79d39` · 19 Dec 2026 1:28 PM | `LICENSE` = **Apache-2.0**; `NOTICE` (Oppia Foundation) | — | Apache NOTICE/attribution + patent grant | **Research reference only** (Angular/Python stack; adopt interaction design ideas, not code) |
| 6 | https://github.com/freeCodeCamp/freeCodeCamp | main | `674536747af465dbf12941a76a93093295160ba1` · 20 Dec 2026 10:01 AM | `LICENSE.md` = **BSD-3-Clause** (software) | README: learning resources in `/curriculum` are "copyright © 2014 freeCodeCamp.org" (no reuse grant stated) | BSD attribution; curriculum content not openly licensed | **Research reference only** (curriculum structure ideas; do not copy curriculum content) |
| 7 | https://github.com/learningequality/kolibri | develop | `ac5c20f33994a45b9144210661fadb19edeb06c2` · 19 Dec 2026 6:09 PM* | `LICENSE` = **MIT** (platform LICENSE files also MIT) | Educational content delivered via Kolibri comes from separate channels with their own licences (not in this repo) | MIT attribution | **Research reference only** (offline/sync design; Python/Django + Vue stack) |
| 8 | https://github.com/h5p (organisation, 158 public repos) | — | See §2 H5P table | Mixed: core `h5p-php-library` **GPL-3.0**; `moodle-mod_hvp` **GPL-3.0**; content types mostly **MIT** (some declared only in `library.json`) | — | **GPL** on the PHP runtime/editor libraries | **Clean-room TypeScript reimplementation (copyleft/incompatible)** of the runtime; interaction patterns reimplemented natively in React (MIT content types could be reused with attribution if ever needed) |
| 9 | https://github.com/lawglance/lawglance | main | `1a3d7427c9381e2479379f7e477350e3ec472e86` · 22 Sep 2026 12:07 AM | `LICENSE.md` = **Apache-2.0** | Corpus provenance/licence not stated in the files inspected | Apache attribution | **Research reference only** (Python/LangGraph/Chroma; citation-labelling pattern reimplemented in TS) |
| 10 | https://github.com/OpenNyAI/Opennyai | master | `2abee8fc7085270d7197dcb70d7b8c07d00364e3` · 1 Apr 2026 6:45 PM | `LICENSE` = **MIT** (copyright line reads "Copyright (c) 2015 Mosquito", apparently a template leftover) | Model weights on HF: `opennyaiorg/en_legal_ner_trf` and `en_legal_ner_sm` are **Apache-2.0**; `opennyaiorg/InJudgements_dataset` **Apache-2.0** (gated: auto) | MIT attribution | **Optional isolated Python service** (only if deterministic TS extraction proves insufficient) |
| 11 | https://github.com/vanga/indian-supreme-court-judgments | main | `8288a29e57de4586d78610da85f1681b471e7b52` · 15 Oct 2026 1:49 AM | `LICENSE.md` = **CC-BY-4.0** | Dataset (AWS Open Data Registry) **CC-BY-4.0** per registry page and README | **Attribution required** | **Research reference only** for code; dataset usable as *dataset-source only* with attribution, subject to four-part verification |
| 12 | https://github.com/vanga/indian-high-court-judgments | main | `5b890fdd8c246fa75fd838e3a4cf7b27a506e002` · 23 Nov 2026 11:51 AM | **No LICENSE file in the repository** (GitHub licence API: none). README states "License: CC-BY-4.0" | Dataset (AWS Open Data Registry) **CC-BY-4.0** per registry page | Attribution required for data; code licence not stated in a licence file | **Research reference only** for code; dataset usable as *dataset-source only* with attribution |
| 13 | https://github.com/ShantanuApricus/indian-caselaw-toolkit | main | `8cc4e21d12a3c7b3928dfa6ace4f31d718d5a010` · 17 Jul 2026 4:41 PM | `LICENSE` = **MIT** (GitHub detected NOASSERTION because of an added note) | LICENSE note: "This MIT licence covers the SOFTWARE ONLY. Judgment data … see ATTRIBUTION.md." `ATTRIBUTION.md`: AWS judgments **CC-BY-4.0**; **Indian Kanoon API is paid/prepaid**, with mandatory "powered by IndianKanoon" attribution and no bulk mirroring | Attribution; third-party API terms | **Research reference only** (Python CLI/MCP; ingestion/citation-lookup design) |
| 14 | https://github.com/sanskar-94/legal-research-assistant | main | `61e455281ce5f637640306b3127bb8504c1472a6` · 2 Nov 2026 8:34 AM | **No licence file** (GitHub licence API: none) | Not stated | **Unlicensed → all rights reserved by default** | **Research reference only** (ideas only; no code reuse) |
| 15 | https://github.com/rasinmuhammed/ratio | main | `d5718b60dad9d0608036f0d9fb3cff622e67a3b0` · 18 Sep 2026 3:48 PM | `LICENSE` = **MIT** | Corpus: OpenNyAI InJudgements (HF, Apache-2.0, gated auto). Embedding/reranker models `BAAI/bge-small-en-v1.5`, `BAAI/bge-reranker-base`: **MIT** | MIT attribution | **Research reference only** (Python; reimplement router/stance/authority ideas in TS). Claims were checked against its own README, which itself marks several as unmeasured |
| 16 | https://github.com/Vaquill-AI/open-india-law | main | `d9fe255d32c7fedd413ea86186902dfc58f8df7a` · 15 Dec 2026 2:07 PM | **Code: `LICENSE` = PolyForm Shield License 1.0.0** (GitHub NOASSERTION). `LICENSE-HISTORY.md`: Apache-2.0 up to 14 Dec 2026, PolyForm Shield from 15 Dec 2026 | **Data: `data/LICENSE.md` = Open India Law Data License 1.0 (`LicenseRef-Open-India-Law-Data-1.0`)**. Previously CC BY 4.0 up to 14 Dec 2026 | **Source-available, non-compete** on code. Data licence bars "Competing Products" (data APIs, bulk download, search/retrieval services for developers, MCP servers), bars public redistribution, and requires attribution | **Research reference only.** Do **not** integrate code or compilation/metadata/embeddings. Underlying legal text may be obtained from official sources under s.52(1)(q) of the Copyright Act 1957 (as the licence itself states) |
| 17 | https://github.com/ShubhamKumarNigam/NyayaRAG | main | `9d4a13a2a6c54a88577a1e094642a9fad37d80ba` · 3 Jun 2026 5:22 PM | **No licence file** | HF dataset `L-NLProc/NyayaRAG`: **Apache-2.0**. `meta-llama/Llama-3.1-8B-Instruct`: **Llama 3.1 Community License** (gated: manual). Mixtral-8x7B-Instruct and all-MiniLM-L6-v2: Apache-2.0. Source judgments from Indian Kanoon | Unlicensed code; custom Llama licence; README says "strictly for research and academic purposes and not for real-world deployment" | **Research reference only** (evaluation methodology). Judgment-prediction outputs must never be shown as legal conclusions |
| 18 | https://github.com/Legal-NLP-EkStep/legal_NER | main | `a25ca29c876cd96d9d3a2635e424eadf95c4986a` · 15 May 2024 10:56 AM | `LICENSE` = **Apache-2.0** | HF `opennyaiorg/InLegalNER` dataset **MIT** (gated: auto); NER models Apache-2.0 (see #10) | Apache attribution | **Optional isolated Python service** (entity taxonomy reused as a specification for TS regex/rule extractors) |
| 19 | https://github.com/Law-AI/MILDSum | main | `036559b376c6a545c63db5b0a7b7a83112c3d3f7` · 5 Nov 2024 7:23 PM | **No licence file**; only `README.md` plus sample files in the repo | Full dataset only "please contact" the authors; licence not stated | **Unlicensed** | **Research reference only** |
| 20 | https://github.com/Law-AI/DELSumm | main | `4b4096ecba2fb88cc6c1784ad2955a54bc0e3700` · 18 Oct 2022 4:03 PM | `LICENSE` = **MIT** | — | MIT attribution; depends on `gurobipy` (commercial Gurobi solver licence, per README requirements) | **Research reference only** (rhetorical-role-weighted extractive summary idea) |
| 21 | https://github.com/langchain-ai/langchainjs | main | `a0e1669cada3558eb9946d11ddc05eca07252a1a` · 19 Dec 2026 6:14 AM | `LICENSE` = **MIT** (per-package LICENSE files under `libs/`) | — | MIT attribution | **Direct TS dependency — permitted but *not selected*** (adds a large dependency surface; CLPAV4 will use small in-house TS interfaces instead) |
| 22 | https://github.com/deepset-ai/haystack | main | `fc840b52459c78ea3964767feb70983746b3843f` · 18 Dec 2026 9:53 PM | `LICENSE` = **Apache-2.0** (headers: deepset GmbH) | — | Apache attribution | **Research reference only** (Python; pipeline/component design patterns) |
| 23 | https://github.com/qdrant/qdrant | master | `f3b7a4fba9f7876d436d11018c106e1f2f14e926` · 15 Dec 2026 11:22 AM* | `LICENSE` = **Apache-2.0** | — | Apache attribution | **Optional isolated service** (Rust server + official JS/TS client `qdrant/qdrant-js`, Apache-2.0, HEAD `2a3b4bcdb642c233a4f72acfd8c6920d26eca068`, 22 Oct 2026). **Deferred**: start with an in-process TS index for the small corpus |
| 24 | https://github.com/docling-project/docling | main | `c56ff39f95bf10d698fb8d134d70cff0542171a7` · 19 Dec 2026 6:38 PM* | `LICENSE` = **MIT** | OCR/VLM model weights have their own licences (not inspected individually) | MIT attribution | **Optional isolated Python service** (only for scanned PDFs needing OCR/layout; text-layer PDFs handled in TS) |

\* Commit timestamps converted from UTC to IST (UTC+5:30). Kolibri 18:39:36Z = 00:09 IST on 20 Dec; Qdrant 11:22:11Z = 4:52 PM IST; Docling 06:38:12Z = 12:08 PM IST.

## 2. H5P organisation — relevant repositories inspected

The organisation lists **158** public repositories (`gh api orgs/h5p`). The ones relevant to interactive books, video, branching scenarios, assessments and activities:

| Repository | HEAD commit (full SHA) · date (UTC) | GitHub licence API | `library.json` declared licence | Note |
|---|---|---|---|---|
| h5p/h5p-interactive-book | `b73c8f0b06e08ea7366b1aa2d346d257832c4ad3` · 2026-11-18 | MIT | MIT | Interactive books |
| h5p/h5p-interactive-video | `238f0ef520c231d998215151ef32e47f4cb80869` · 2026-12-02 | MIT (`LICENCE.md`) | MIT | Interactive video |
| h5p/h5p-branching-scenario | `ecb3732bbfafd474ead6001c78138889af650220` · 2026-10-28 | none detected | MIT | Scenario-based branching (useful for courtroom simulations) |
| h5p/h5p-course-presentation | `4d05ca440e01f7fa2fd58cbe1620d9ab1e8ee15d` · 2026-11-11 | MIT (`LICENCE.md`) | MIT | Slide-based lessons |
| h5p/h5p-question-set | `a961bacde0afcd4711abc8afaf68cdaf1bfc7177` · 2026-10-14 | none detected | MIT | Quiz sets |
| h5p/h5p-multi-choice | `d9c8cd3077a1728b65802ea037a085d1ec369b66` · 2026-10-13 | none detected | MIT | Assessment |
| h5p/h5p-true-false | `783d8a257562e2fca2f224172faf4950b095900d` · 2026-12-17 | none detected | MIT | Assessment |
| h5p/h5p-dialogcards | `a87cbfe36d9ac40c2d5f8fdfcba5cd77730c06cc` · 2026-11-17 | none detected | MIT | Flashcards |
| h5p/h5p-flashcards | `0fb84048c7f75d77512d7b957c74f870080d40f1` · 2026-11-20 | none detected | MIT | Flashcards |
| h5p/h5p-drag-text | `086676c6bf47ef68339a92dab6ebbe67238b9536` · 2026-11-17 | MIT | MIT | Fill-in activity |
| h5p/h5p-blanks | `e6d8858d74d628c4dd78924fd306a06cbbcdc90e` · 2026-08-21 | none detected | MIT | Fill in the blanks |
| h5p/h5p-mark-the-words | `71b92d6b8232ee1a0dd47dc09774a638abf9fba1` · 2026-08-28 | none detected | MIT | Judgment-reading exercise idea |
| h5p/h5p-summary | `7e98e5a3a0b3b688faf79c6f74d92f03de4db220` · 2026-08-31 | none detected | MIT | Summary activity |
| h5p/h5p-accordion | `3bd053837cd1f01bfedea13d3e0abd1258903d07` · 2026-08-21 | MIT | MIT | Content |
| h5p/h5p-timeline | `fcfec2187527b3d1e9af0825d449fbefb054212d` · 2026-09-08 | MIT | MIT | Procedure timelines |
| h5p/h5p-php-library | `8cafe4ddb3c586014152b672908027a61197a6fc` · 2026-12-04 | **GPL-3.0** (`LICENSE.txt`) | — | Core runtime — **GPL** |
| h5p/h5p-editor-php-library | `ae7fdd2f9d230ee4a47859a08f1de8641a26bdaa` · 2026-12-04 | none detected; no LICENSE file in root listing | — | Editor runtime — licence not stated in repo root |
| h5p/moodle-mod_hvp | (not pinned) | **GPL-3.0** | — | Moodle plugin — **GPL** |

`h5p/h5p-standalone` returned **HTTP 404** through the authenticated API, so it is not listed as inspected.

Across all 158 public repositories in the organisation, GitHub detected GPL-3.0 on 2, MIT on 47, Apache-2.0 on 1, NOASSERTION on 2 and no licence on 106. For content types with no detected root LICENSE file, the MIT declaration in `library.json` is the only licence statement found.

## 3. Detailed notes and flags

### 3.1 Copyleft (AGPL / GPL) — do not copy code
- **AGPL-3.0:** LearnHouse (platform; its `packages/*` are MIT), Frappe Learning, Open edX platform. AGPL extends copyleft to users interacting over a network, which would reach a hosted academy.
- **GPL-3.0:** Moodle (`COPYING.txt`), H5P `h5p-php-library`, H5P `moodle-mod_hvp`.
- Decision: study features and UX patterns only. Reimplement independently in TypeScript inside CLPAV4, with no copied source.

### 3.2 Open India Law (Vaquill-AI) — separate code and data licences, both restrictive since 15 Dec 2026
- **Code:** PolyForm Shield 1.0.0. Its Noncompete clause permits any purpose "except for providing any product that competes with the software or any product the licensor or any of its affiliates provides using the software." The Licensor Line of Business is "Legal data products, including legal data APIs, bulk datasets, data feeds, search services and MCP servers."
- **Data:** Open India Law Data License 1.0 covers the compilation, structuring, identifiers, status classification, **embeddings** and metadata. It allows use for research, teaching, internal use and showing individual provisions to an application's own users. It bars "Competing Products", meaning products that make the data available "as data", including data APIs, bulk downloads, data feeds, search/retrieval services for developers and MCP servers. It bars publishing or redistributing the data publicly, and requires attribution.
- The current HEAD (`d9fe255…`, 15 Dec 2026) is on or after the relicensing date, so the current terms apply. Only copies obtained up to 14 Dec 2026 keep Apache-2.0 / CC BY 4.0.
- The licence itself states the underlying legal text is a Government work (s.17(d)), reproducible under s.52(1)(q), and that the exemption doesn't apply where a court prohibited publication. It also lists exclusions for identity-protection provisions (BNS s.72, JJ Act s.74, POCSO, HIV Act s.34).
- **Decision:** research reference only. Take no code, metadata compilation or precomputed embeddings. Acquire statutes and judgments from official sources or the CC-BY-4.0 AWS datasets. If the owner ever wants this corpus, a separate licence from Vaquill would be needed.

### 3.3 No licence file (treat as all rights reserved)
- `sanskar-94/legal-research-assistant`, `ShubhamKumarNigam/NyayaRAG`, `Law-AI/MILDSum`: no LICENSE/COPYING file. Ideas only.
- `vanga/indian-high-court-judgments`: no licence file, but the README and the AWS registry both state CC-BY-4.0 for the dataset.

### 3.4 Dataset and model-weight licences
| Asset | Licence (verified) | Condition |
|---|---|---|
| AWS Open Data — Indian Supreme Court Judgments | CC-BY-4.0 (registry page, repo LICENSE.md) | Attribution; *dataset-source only* until four-part verification |
| AWS Open Data — Indian High Court Judgments | CC-BY-4.0 (registry page, repo README) | Attribution; includes Punjab & Haryana HC |
| HF `KanoonGPT/indian-case-laws` | Apache-2.0 (HF card) | Attribution/NOTICE; provenance should be checked before use |
| HF `opennyaiorg/InJudgements_dataset` | Apache-2.0, gated (auto) | Access requires accepting HF terms |
| HF `opennyaiorg/InLegalNER` | MIT, gated (auto) | — |
| HF `L-NLProc/NyayaRAG` | Apache-2.0 | Research use |
| HF `meta-llama/Llama-3.1-8B-Instruct` | Llama 3.1 Community License, gated (manual) | Custom terms; not needed |
| Indian Kanoon API | Paid/prepaid, own terms; mandatory attribution | Not to be used (paid providers disabled; no scraping) |

### 3.5 Legal-data caveats that apply to every dataset
- A dataset record is **not** verification. Every imported judgment stays `unverified` / "Dataset-source only" until `documentVerified`, `caseIdentityVerified`, `relevantParagraphsVerified` and `subsequentTreatmentChecked` are all recorded.
- Identity-protected matters (e.g., sexual-offence victims, juveniles, POCSO) must be excluded from any corpus, consistent with the exclusions described by Open India Law.
- Publisher headnotes and edited law-report text must not be ingested (see *Eastern Book Company v. D.B. Modak*, cited in the Open India Law data licence).

## 4. Counts
- Directive entries inspected: **24 of 24** (23 repositories + the H5P organisation).
- Unavailable: none of the 24. `h5p/h5p-standalone` (an extra H5P lookup) returned 404.
- No licence file: `vanga/indian-high-court-judgments` (README states CC-BY-4.0), `sanskar-94/legal-research-assistant`, `ShubhamKumarNigam/NyayaRAG`, `Law-AI/MILDSum`, and several H5P content-type repos (MIT declared in `library.json`).
- Copyleft: AGPL-3.0 ×3 (LearnHouse, Frappe LMS, Open edX); GPL-3.0 ×1 main entry (Moodle) plus H5P PHP/Moodle libraries.
- Source-available / custom: Open India Law (PolyForm Shield code + Open India Law Data License 1.0 data).
