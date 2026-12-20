# Batch 1 — Gemini Legal Chats → CLPAV4 Integration Map (planning only, no code edited)

**Prepared:** Sunday, 20 December 2026 (IST) · **Repo inspected (read-only):** `/workspace/projects/CLPAV4`, branch `glow-development`, HEAD `f232cec` (clean tree)
**Inputs:** `01-punjab-court-glossary.md` … `07-indian-criminal-procedure-mentor.md` in this folder.
**Status:** Mapping only. Nothing in CLPAV4 was changed. Integration should wait for the Batch 2 map (files `08`–`14` are already extracted in this folder) so both batches go in as one or two waves.

---

## 0. Duplication inside Batch 1 (read first)

- **01, 02 and 03 share the same first answer.** The six-part list (8 judicial officers, ministerial staff, Group 'D', allied personnel, 17 branches, 10-term Punjabi glossary) is **byte-identical** in 01, 02 and 03. Treat it as **one source**.
- **01** adds the promotion-hierarchy answer (Group 'D' → Clerk → Reader → Superintendent, the stenography cadre, probation/Rule 17).
- **02** adds nothing usable: Gemini only says it made two PDFs (`punjab_courts_guide_and_glossary`, `punjab_courts_guide_punjabi`), and the PDF contents were **not captured**. If the user wants that material, the PDFs have to be downloaded from Gemini separately.
- **03** adds the 12,054-word Deep Research report that expands each post and each of the 17 branches (duties, controlling officer, registers, High Court Rules & Orders volume/chapter citations). **03 is the richest version for court staff.**
- **07**: about 90% of the file (lines 6–515) is the user's **26-part teaching-method prompt**, not legal content. Only Lesson 1 ("Life Cycle of a Criminal Case", lines 516–560) is Gemini teaching.

## 0.1 What CLPAV4 already has in these areas

- **Court staff:** `m00-l01` "Who Does What: Reader, Ahlmad, Naib Court, Nazir & Copying Agency" (`lib/legal-data.ts`, ~11.9k words, A–R, uses the cached P&H HC Rules & Orders). It covers only those 5 offices. `PHASE12_COURT_OFFICE_DIRECTORY` (`lib/phase12-custody-bail-court-offices.ts`, shown on `/courses#phase12-…`) lists 5 offices: Ahlmad, Nazir, Malkhana, Copying Agency, Surety desk.
- **Glossary:** the homepage `/#glossary` (`PUNJAB_COURT_GLOSSARY` in `lib/legal-data.ts`) has 10 terms. The Advanced Practice glossary (`lib/advanced-practice/glossary.ts`, shown in `/advanced-practice/[phase]` Studio) has 73 terms, including Misl, Peshi, Zimni order, Dakhil daftar, Ahlmad, Reader, Naib Court, Nazir/Nazarat, Munshi, Nakal, Musaddaqa nakal.
- **Advanced Practice Phases 21–23** (`/advanced-practice/21`…`/23`, chapters `ADV21.n`–`ADV23.n`): 21 District court practical orientation, 22 Court staff and ministerial procedure (Reader, Ahlmad, Naib Court, Nazir and Nazarat, Process server, Copying agency, Record room, Filing and scrutiny, Registers and dispatch, Complete file movement), 23 Punjabi court language and legal vocabulary. **Each chapter holds only a study objective (EN/PA), no lesson body**, so they are `Partially developed`. `ChapterReader.tsx` renders only `learning`/`learningPa`, the task and sources.
- **NDPS:** `m03-l01` (NDPS ss. 42/50/52A, sampling; notes that the S.O. 1055(E) quantity schedule is VERIFICATION PENDING), Phase 16 stages (NDPS search, sampling, quantity/bail), `/special-statutes` NDPS and Punjab Excise lessons. **None of them mention cannabis definitions, bhang, ganja, charas, s. 2(iii), Gurdial Singh, Arjun Singh or Excise s. 3(13).**
- **Criminal case life cycle:** Phase 11 stages (complaint → challan) and Phase 15 stages (charge → judgment) already cover it end to end.
- **Civil / revenue / local Punjab statutes:** almost nothing. There is no civil-suit or Order XXI execution content, and no Punjab Land Revenue, Tenancy, Rent, Pre-emption, PAPRA or Co-operative Societies material. The site is a criminal-practice academy.

---

## 1. Chat 01 — Punjab Court Glossary (+ promotion hierarchy) · with 02 as duplicate

**New value CLPAV4 lacks**
- About 40 staff designations with Gurmukhi names: Superintendent, COC, Civil Nazir, Senior Assistant, Judgment Writer, Stenographer grades, Ahlmad (civil/criminal/execution), Copyist/Nakal Navis, Examiner, English Clerk, Naib Nazir, Malkhana Moharrir, Fine Moharrir, Record Keeper/Muhafiz, Library Assistant, Translator, Bailiff/Kurk Amin, Driver, System Officer/Assistant, Computer Clerk, Process Server/Tameel Kuninda, Daftri, Usher, Record Lifter/Basta Bardar, Peon/Sewadar, Home Peon, Chowkidar, Waterman, Mali, Safai Sewak, plus allied staff (Bakshikhana guard, DA/ADA, PLVs/Mediators).
- The **17 ministerial branches** with who controls each and what it does (Establishment, Accounts, Nazarat, Record Room, Judicial Malkhana, Copying Agency, Process Serving, Fine Branch, Server Room, Filing/Suvidha Centre, Statistical, Library, Store, Dak, DLSA, Mediation, Bakshikhana).
- New glossary terms: Peshkar, Muhafizkhana, Nakal Khana, Tameel Kuninda, Kurk Amin, Basta (Misl, Peshi, Dakhil Daftar already exist).
- Promotion ladders, quotas and probation rules (lower priority for advocates; keep as an optional short appendix).

**Target**
- **Primary:** new lesson bodies for **Advanced Practice Phase 22** `/advanced-practice/22/ADV22.n`. Put the designation directory in "Reader"/"Ahlmad"/"Naib Court"/"Nazir and Nazarat"/"Process server"/"Copying agency"/"Record room", and the 17 branches in "Filing and scrutiny"/"Registers and dispatch"/"Complete file movement". This needs a new optional body field on `Chapter` in `lib/advanced-practice/catalogue.ts` plus rendering in `components/advanced-practice/ChapterReader.tsx`. Keep it EN/PA only and follow the A–R pattern used elsewhere.
- **Glossary:** add the new terms to `lib/advanced-practice/glossary.ts` (`kind: 'court'`). Optionally add a few to the homepage `PUNJAB_COURT_GLOSSARY`, but that type has a `devanagari` field, so leave it empty or skip the homepage to keep 0 Devanagari.
- **Cross-link, don't repeat:** `m00-l01` and the Phase 12 office directory link to the Phase 22 directory. Add no second copy of the Reader/Ahlmad/Nazir/Copying descriptions.

**Needs primary-source verification**
- Punjab Subordinate Courts Establishment (Recruitment and General Conditions of Service) Rules, 1997: Rule 2(a), Rule 7, Rule 17. **Not cached → VERIFICATION PENDING.**
- Group 'D' Service Rules, 2012 (quotas 50/50, 90/10, 3-year and 5-year eligibility). **Not cached → VERIFICATION PENDING.**
- *Swaran Lata v. Punjab & Haryana High Court* (no citation given). **→ VERIFICATION PENDING.**
- Designation lists and branch control lines (e.g. Malkhana under CJM, Nazarat under CJ(SD)) are administrative practice. **→ PENDING LOCAL VERIFICATION.** The cached HC Rules Vol. IV Ch. 10 Part D does say the civil courts' malkhana is placed under the Nazir, so check the wording against it.

## 2. Chat 02 — Punjab Court Staffing Documentation

Fully duplicates 01's list (see §0). **Integrate nothing separately.** Record only that the two PDF attachments are uncaptured.

## 3. Chat 03 — Punjab Court Staff (Deep Research, 12,054 words)

**New value:** in-depth duties, reporting lines, registers and rule references for every post and all 17 branches, plus:
- Judicial hierarchy detail: D&SJ, ADJ, Principal Judge Family Court, CJ(SD), CJM, SDJM, CJ(JD)/JMIC, Secretary DLSA, with pecuniary and sentencing powers.
- Registers kept by each branch (Peshi register, Malkhana registers, Sheriff's Petty Accounts, Diary/Despatch registers, mediation referral register, and others).
- Court timings (10:00–16:00, lunch 13:00–13:30; offices 09:45–17:00; 14:00 filing cut-off).
- Expanded 10-term glossary with practical function.

**Target:** the same **Phase 22** bodies as chat 01, using 03 as the main text and 01 for the Punjabi labels. Judicial-officer hierarchy goes to **Phase 21** chapters `ADV21.1` Criminal court hierarchy, `ADV21.3` D&SJ establishment, `ADV21.4` CJM establishment, `ADV21.5` Judicial Magistrate courts. Timings and registers go to `ADV21.8` Cause list and `ADV22.9` Registers and dispatch.

**Needs verification**
- **Can verify from cache:** BNSS s. 22 and s. 23(1)–(3): CJM sentencing; JMFC up to 3 years / ₹50,000; Second Class up to 1 year / ₹10,000. Confirmed against `/workspace/m01l01-research/bnss_ic.txt`. P&H HC Rules & Orders Vol. I (Ch. 1, 2, 4, 12, 18), Vol. IV (Ch. 6, 10-D, 11, 16, 17, 17-A, 18, 25) are cached as text in `/workspace/m00l01-research/txt/`, so the branch and register citations can be checked there.
- **Punjab Courts Act, 1918:** ss. 21, 24, 25, 26, 36, 39 (as substituted by Punjab Act 29 of 2006). Not cached → retrieve from India Code, otherwise **VERIFICATION PENDING**.
- **Not cached:** 1997 Rules and 2012 Group 'D' Rules, Punjab Financial Rules, Punjab Police Rules 1934 (Naib Court / Bakshikhana), Legal Services Authorities Act 1987 (DLSA). → **VERIFICATION PENDING.**
- Pecuniary limits (₹10 lakh for CJ(JD) with under 5 years' experience), court timings, the 14:00 cut-off, ₹1,000 and ₹5,000 malkhana thresholds: local or administrative. → **PENDING LOCAL VERIFICATION.**
- The Deep Research citation markers were dropped in capture, so every factual claim must be traced to a primary source before it is presented as settled.

## 4. Chat 04 — District Court Case Procedure (civil suit + Order XXI execution)

**New value:** a 10-step civil-suit life cycle (plaint → scrutiny → summons → written statement → issues/ਤਨਕੀਹਾਂ → evidence → judgment/decree → execution), ministerial workflow per office, the three stages of witness examination, a fictional civil courtroom dialogue (oath in Punjabi, mode-of-proof objection), a 12-term civil Punjabi glossary (ਦਾਅਵਾ, ਮੁਦਈ/ਮੁਦਾਲਾ, ਜਵਾਬ ਦਾਅਵਾ, ਤਨਕੀਹਾਂ, ਖ਼ੁਰਾਕੀ, ਡਿਕਰੀ, ਇਜਰਾ …), an advocate checklist, and a 9-step **Execution Petition (ਇਜਰਾ)** procedure under Order XXI with Nazir/Bailiff roles (ਵਾਰੰਟ ਕੁਰਕੀ, ਵਾਰੰਟ ਕਬਜ਼ਾ, ਨਿਲਾਮੀ, ਪੂਰੀ ਤਸੱਲੀ). **None of this exists in CLPAV4.**

**Target:** this is civil procedure, outside the criminal core. Recommended: a **new reference section "District Court Civil Suit & Execution Procedure (EN/PA)"**, either a new Advanced Practice phase or a panel on `/advanced-practice`, clearly labelled as a civil-procedure reference. Link it from Phase 21 (`ADV21.9` Find the right counter) and Phase 22 (Nazir/Bailiff/Process server). Glossary terms go into `lib/advanced-practice/glossary.ts`. The fictional dialogue can be labelled `FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE`. **This needs the owner's OK because it widens scope beyond criminal practice.**

**Needs verification**
- CPC 1908: ss. 9, 15–20, 26, 38–39, 47, 50, 51, 80, 89, 96, 152; Orders IV, V, VI r. 15(4), VII r. 14, VIII rr. 1/1A/6/6A/9/10, IX r. 2, X, XII, XIV, XVI, XVIII rr. 2/4, XX, XXI (rr. 1–2, 10, 11(2), 17, 22, 24, 30, 35, 41, 54, 58, 64–94, 66, 97–101), XXXIX rr. 1–2, XLI r. 5. **CPC not cached → fetch India Code, otherwise VERIFICATION PENDING.**
- BSA 2023 ss. 142, 143, 146: **cached** (`/workspace/m03l01-research/bsa_gaz.txt`). Note: the chat says "Section 143 BSA, corresponding to old Sections 137–138 IEA". Check that mapping; 142/143 BSA correspond to 137/138 IEA in the usual scheme.
- Limitation Act 1963, Arts. 135 (3 years, mandatory injunction) and 136 (12 years). The cached `limitation_1963.pdf` is actually an HTML page, so **re-fetch → otherwise VERIFICATION PENDING.**
- Supreme Court: *Salem Advocate Bar Association v. UOI* (AIR 2005 SC 3353), *Rahul S. Shah v. Jinendra Kumar Gandhi* (2021) 6 SCC 418, *Periyammal v. V. Rajamani* 2025 INSC 329. These can be checked on `api.sci.gov.in` if the PDFs are retrievable, otherwise **VERIFICATION PENDING**. The "dispose within 6 months" claim needs the exact paragraph.
- *Asha Rani v. Tarsem Kumar* (P&H HC) and HC Rules Vol. I Ch. 12 (execution sales): P&H judgments → **VERIFICATION PENDING**; Vol. I Ch. 12 is cached.
- Commercial-suit 120-day written-statement limit, "list of witnesses within 15 days": check against the Commercial Courts Act / CPC amendments → **VERIFICATION PENDING.**

## 5. Chat 05 — Punjab Judicial Laws and Practice

**New value:** the PCS-JB syllabus papers, and a catalogue of statutes used often in Punjab practice. Almost all of the **land/revenue and local Punjab Acts are new**: Punjab Land Revenue Act 1887 (ss. 44, 101, 111, 158), Punjab Tenancy Act 1887 (ss. 50, 77(3)), Village Common Lands Act 1961, Consolidation Act 1948, Security of Land Tenures 1953, PEPSU Tenancy 1955, Land Reforms 1972, Canal & Drainage 1873, Redemption of Mortgages 1913, Occupancy Tenants Acts, Package Deal Properties 1976, Public Premises 1973, **Pre-emption repeal 1973**, Punjab Rent Act 1995 vs East Punjab Urban Rent Restriction Act 1949 (30-11-2013 cut-off), PAPRA 1995, PRTPD 1995, Apartment Ownership 1995, Municipal Acts, Town Improvement 1922, Periphery Control 1952, PLPA 1900, Co-operative Societies 1961, Money-Lenders 1938, Panchayati Raj 1994, Punjab Courts Act 1918 s. 41 RSA. The criminal-side Acts (NDPS, Excise, Gambling, Arms, Travel Professionals) are already covered by `/special-statutes` and Phase 19.

**Target:** a **new reference page/section "Punjab Statutes in Regular Practice — Land, Revenue & Local Acts (EN/PA)"**, grouped by forum (civil court / revenue authority / tribunal). Do not add it to the criminal lessons. Criminal overlaps: link to the existing special-statute workspaces.
- **Conflict to resolve:** chat 05 calls it the "Punjab Travel Professionals' Regulation Act, 2012 (Act 2 of 2013)", but CLPAV4 Phase 19 says "…Act, 2014". Verify the title and year against India Code before either is kept.

**Needs verification:** every Act title, year and section listed above. None are cached except those already handled for special statutes. → **VERIFICATION PENDING** unless retrieved from India Code / the Punjab government gazette. The PCS-JB syllabus → **VERIFICATION PENDING** (PPSC notification). The rent cut-off date of 30-11-2013 and the pre-emption repeal → **VERIFICATION PENDING.**

## 6. Chat 06 — NDPS Act: Cannabis Definition and Trial Guide

**New value (high, and squarely in scope):**
- NDPS s. 2(iii)(a)–(c) text, s. 2(iv), s. 2(xii).
- The charas / ganja / bhang distinction: leaves and seeds are not ganja unless accompanied by the tops.
- Small/commercial quantities: charas 100 g / 1 kg, ganja 1 kg / 20 kg.
- Cultivation of the cannabis plant is an offence (ss. 8(b), 20(a)).
- Three conceptual illustrations and a Sangrur 22 kg "ganja" defence scenario (s. 20(b)(ii)(C), s. 37 bail bar).
- P&H cases *Gurdial Singh v. State of Punjab*, 2002 (3) RCR (Cri) 334 and *Arjun Singh v. State of Haryana* (21.08.2004).
- Punjab Excise Act s. 3(13) "intoxicating drug" includes bhang.
- A 4-point advocate checklist, and the open trial issue of mixed leaves and tops.

**Target:**
- **Primary:** `/special-statutes` NDPS lesson, `SPECIAL_STATUTE_LESSONS["ndps"]` in `lib/practice-lab/special-statute-lessons.ts`. Add a new section "Cannabis (hemp): charas, ganja and bhang" plus defence checkpoints taken from the checklist.
- Add a short cross-reference in `SPECIAL_STATUTE_LESSONS["punjab-excise"]` to s. 3(13).
- Link from `m03-l01` and the Phase 16 quantity stage. Don't copy the text there.
- **Do not use the chat's images** (Wikipedia, rehab/commercial sites). Describe the substances in words only.

**Needs verification**
- **Cached, checked in this pass:** NDPS s. 2(iii)(a)–(c), 2(iv), 2(xii) match the cached India Code text (`/tmp/ss-research/ndps.txt`). Punjab Excise s. 3(13)(i) is cached (`/tmp/ss-research/pbexcise.txt`), but that copy is the Delhi-extended text and **reads "bhang, saddhi or ganja"**, while the chat says "siddhi". Also confirm the Punjab-amended text.
- ss. 8(b), 20(a), 20(b)(ii)(C), 37, 52A: in the cached NDPS text, confirm the sub-clause wording.
- S.O. 1055(E) entries 23 and 55 (quantity thresholds): not cached → **VERIFICATION PENDING** (as already flagged in `m03-l01`).
- *Gurdial Singh* and *Arjun Singh* are P&H HC judgments → **VERIFICATION PENDING** (official HC copy needed).
- The defence scenario is fictional; label it as such.

## 7. Chat 07 — Indian Criminal Procedure Mentor (Custom Gem)

**New value:** small.
- The life-cycle stages (FIR route vs private complaint route, challan s. 193 BNSS, cognizance, supply of copies s. 230 BNSS, charge/discharge, evidence, s. 351 BNSS statement, judgment) are **already covered** by Phase 11 and Phase 15.
- The 4-term glossary (Challan, Cognizance/ਸੰਗਿਆਨ, Cross-examination, Acquittal) duplicates existing glossary entries, except possibly ਸੰਗਿਆਨ as a searchable term.
- The user's **26-part mentor format** overlaps heavily with the site's existing 5-level A–R lesson structure. Use it only as a checklist for gaps (e.g. "Opposite side's argument", "Questions for me"), not as content.

**Target:** at most, add ਸੰਗਿਆਨ (Cognizance) to `lib/advanced-practice/glossary.ts` if missing, and add a one-line "two entry routes" pointer in Phase 11 if it isn't already explicit. Otherwise **no integration**.

**Verification:** BNSS ss. 193, 210, 230, 351 are cached (`m01l01-research/bnss_ic.txt`).

---

## 8. Compliance check (applies to every integration)

- **Language:** sources 01–07 contain **0 Devanagari letters**. The only matches in the U+0900–097F range are the danda "।" (U+0964), which Punjabi also uses. Keep EN + PA Gurmukhi only, and don't add Hindi fields even where existing types (Phase 11–19, homepage glossary) have `*Hi`/`devanagari` fields.
- **Pipe tables:** the sources contain many markdown pipe tables (01: 87 lines, 02: 73, 03: 73, 05: 19, 06: 12, 07: 6). 03 and 04 also have tab-separated tables. **Convert all of them** to headed lists or definition cards. Final content must have 0 pipe tables.
- **Status labels:** every new or enriched block carries `Draft — Legal Verification Pending` (PA: `ਖਰੜਾ — ਕਾਨੂੰਨੀ ਤਸਦੀਕ ਬਾਕੀ`). No `good_law` anywhere (none in the sources).
- **Theme:** reuse existing cream-theme tokens (`--bg-surface`, `--border-hairline`, `--accent-burgundy`). No new palette.
- **Copyright / images:** don't embed third-party images from chat 06. Paraphrase Gemini text into the site's own lesson voice rather than pasting it.
- **Gates after integration:** typecheck, lint, unit tests, build, smoke, Playwright desktop/mobile, plus scans for Devanagari, pipe tables and `good_law`.

## 9. Suggested waves (combine with Batch 2)

1. **Wave 1 — court staff, glossary, criminal core:** Chats 01/03 → Phase 22 and Phase 21 chapter bodies plus glossary additions; Chat 06 → NDPS/Excise special-statute lessons; Chat 07 → glossary only, if anything. Merge with any Batch 2 criminal material (e.g. 12, 14).
2. **Wave 2 — civil / local-statute references (owner scope decision):** Chat 04 civil suit and execution reference; Chat 05 Punjab land/revenue/local Acts reference. Merge with Batch 2 items 10 and 11, which may overlap on jurisdiction and the Punjab law framework.
