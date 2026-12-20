/**
 * Wave 2 bilingual lesson bodies — Criminal Trial Advocacy, Case Theory, Evidence-Audit Framework,
 * Site-Plan Marginal Notes, IO Cross-Examination & Staged Fictional Sangrur Murder File.
 * Sources: Academy owner's Gemini File 14 ("Notebook: Examination in criminal law", Module 1 + Master Instruction),
 * checked against official India Code BNSS 2023 / BSA 2023 / CrPC 1973 texts where marked.
 * English + Punjabi (Gurmukhi) only. Strictly 0 Devanagari characters (incl. U+0964).
 */
import type { AdvancedLessonBody } from "../lesson-bodies";

export const WAVE2_TRIAL_ADVOCACY_BODIES: Record<string, AdvancedLessonBody> = {
  "ADV29.07": {
    editorialStage: "draft",
    contentEn: `> **Draft — Legal Verification Pending.** Educational study draft incorporating the academy owner's trial-advocacy evidence-audit and contradiction framework (File 14, Master Instruction & Module 1), checked against official India Code BNSS 2023 / BSA 2023 texts where marked. Not legal advice and not approved for publication.

## What this lesson covers

Randomly asking "You are lying" destroys credibility. Systematic trial advocacy begins with a **10-Point Evidence-Audit Framework** that classifies every discrepancy before trial and proves statutory contradictions strictly under **BNSS s. 181** and **BSA s. 148**.

## The 10-Point Evidence-Audit Framework (File 14 Method)

Before any witness enters the witness box, audit every single assertion in the challan across ten structured dimensions (written as bullet points in your trial notebook):

- **1. Fact / Event Claimed:** Exact date, time, place, weapon, or act asserted.
- **2. Source Document:** GD/DDR entry, FIR (BNSS s. 173), police statement (BNSS s. 180), rough site plan, recovery memo, or PMR/MLR.
- **3. Witness / Author:** Name and role (informant, eyewitness, chance witness, IO, medical officer).
- **4. Exact Prior Statement Text:** Verbatim quote (Punjabi/English) with page and line reference.
- **5. Competing Record / Counter-Fact:** What another document, medical timing, light source, distance, or witness says on the same point.
- **6. Statutory Nature of Document:** Substantive evidence, corroborative/contradiction-only statement (BNSS s. 181), or hearsay bar.
- **7. Discrepancy Classification:** Minor natural variation, material omission, or fatal contradiction.
- **8. Legal Impact on Case Theory:** Does it undermine presence, visibility, weapon, motive, or time of death?
- **9. Proof Sequence Required:** Exact confrontation under BSA s. 148 during witness cross-examination + subsequent proof through the IO.
- **10. Objection / Preservation Note:** Any inadmissibility objection to raise if the prosecution tries to smuggle hearsay (such as site-plan marginal notes) as substantive proof.

## Classifying Discrepancies — Not Every Error Is Equal

- **Minor / Natural Discrepancy:** Trivial variations due to lapse of time or human estimation (for example, saying "about 9:25 PM" vs. "about 9:30 PM"). Do **not** waste cross-examination capital chasing these.
- **Material Omission (Amounting to Contradiction):** Leaving out a vital core fact in the first police statement under BNSS s. 180 (such as the source of light at night, the specific weapon, or the exact role of an accused) and introducing it for the first time in court as an improvement.
- **Fatal Contradiction:** Direct irreconcilable clash between ocular testimony and medical/physical/documentary reality (for example, eyewitness claiming a single blunt iron-rod blow while preliminary medical findings show incised/sharp-edged wounds, or claiming visibility from 30 *karams* in pitch darkness when the site plan shows no electric supply or bulb).

## Statutory Inadmissibility Objection: Site-Plan Marginal Notes (BNSS s. 181)

- A rough site plan (*Naksha Mauka Be-Paimana*) contains two legally distinct layers:
  - **Admissible layer:** What the Investigating Officer personally observed with their own eyes at the scene (fixed structures, walls, canal bank, blood-stained earth, distances measured by the IO).
  - **Inadmissible hearsay layer (hit by BNSS s. 181; formerly CrPC s. 162):** Marginal notes recording what witnesses *told* the IO happened at Point A ("here the accused struck the deceased") or Point B ("here the eyewitness stood").
- **Courtroom objection:** Object immediately if the prosecution attempts to treat marginal-note arrows or witness-pointed positions as substantive proof of the incident (**VERIFICATION PENDING — official primary source retrieval pending** for classic Supreme Court site-plan authorities such as *Tori Singh v. State of U.P.*).`,

    contentPa: `> **ਖਰੜਾ — ਕਾਨੂੰਨੀ ਤਸਦੀਕ ਬਾਕੀ.** ਇਹ ਵਿੱਦਿਅਕ ਅਧਿਐਨ ਖਰੜਾ ਅਕੈਡਮੀ ਮਾਲਕ ਦੇ ਟ੍ਰਾਇਲ ਐਡਵੋਕੇਸੀ ਸਬੂਤ-ਆਡਿਟ ਅਤੇ ਵਿਰੋਧਾਭਾਸ ਢਾਂਚੇ (File 14) ਅਤੇ ਅਧਿਕਾਰਤ BNSS/BSA ਪਾਠਾਂ ਦੀ ਜਾਂਚ ਉੱਤੇ ਆਧਾਰਿਤ ਹੈ. ਇਹ ਕਾਨੂੰਨੀ ਸਲਾਹ ਨਹੀਂ ਹੈ ਅਤੇ ਪ੍ਰਕਾਸ਼ਨ ਲਈ ਮਨਜ਼ੂਰ ਨਹੀਂ ਹੈ.

## ਇਸ ਪਾਠ ਵਿੱਚ ਕੀ ਸ਼ਾਮਲ ਹੈ

ਗਵਾਹ ਨੂੰ ਬਿਨਾਂ ਤਿਆਰੀ "ਤੁਸੀਂ ਝੂਠ ਬੋਲ ਰਹੇ ਹੋ" ਕਹਿਣਾ ਬੇਅਸਰ ਹੁੰਦਾ ਹੈ. ਯੋਜਨਾਬੱਧ ਟ੍ਰਾਇਲ ਐਡਵੋਕੇਸੀ **10-ਨੁਕਾਤੀ ਸਬੂਤ-ਆਡਿਟ ਢਾਂਚੇ** ਨਾਲ ਸ਼ੁਰੂ ਹੁੰਦੀ ਹੈ ਅਤੇ **BNSS ਧਾਰਾ 181** ਤੇ **BSA ਧਾਰਾ 148** ਅਧੀਨ ਵਿਰੋਧਾਭਾਸ ਸਾਬਤ ਕਰਦੀ ਹੈ.

## 10-ਨੁਕਾਤੀ ਸਬੂਤ-ਆਡਿਟ ਢਾਂਚਾ (File 14 ਵਿਧੀ)

ਹਰ ਗਵਾਹ ਦੀ ਗਵਾਹੀ ਤੋਂ ਪਹਿਲਾਂ ਚਲਾਨ ਦੇ ਹਰ ਦਾਅਵੇ ਨੂੰ ਦਸ ਨੁਕਤਿਆਂ ਵਿੱਚ ਪਰਖੋ:

- **1. ਦਾਅਵਾ ਕੀਤਾ ਤੱਥ:** ਸਹੀ ਤਾਰੀਖ਼, ਸਮਾਂ, ਥਾਂ, ਹਥਿਆਰ ਜਾਂ ਕਾਰਵਾਈ.
- **2. ਸਰੋਤ ਦਸਤਾਵੇਜ਼:** DDR/GD, FIR (BNSS ਧਾਰਾ 173), ਪੁਲਿਸ ਬਿਆਨ (BNSS ਧਾਰਾ 180), ਨਕਸ਼ਾ ਮੌਕਾ, ਫ਼ਰਦ ਬਰਾਮਦਗੀ ਜਾਂ PMR/MLR.
- **3. ਗਵਾਹ / ਲੇਖਕ:** ਸ਼ਿਕਾਇਤਕਰਤਾ, ਚਸ਼ਮਦੀਦ ਗਵਾਹ, IO ਜਾਂ ਡਾਕਟਰ.
- **4. ਪਿਛਲੇ ਬਿਆਨ ਦੇ ਅਸਲ ਸ਼ਬਦ:** ਪੰਨਾ ਅਤੇ ਲਾਈਨ ਹਵਾਲੇ ਸਮੇਤ.
- **5. ਵਿਰੋਧੀ ਰਿਕਾਰਡ / ਤੱਥ:** ਮੈਡੀਕਲ ਸਮਾਂ, ਰੋਸ਼ਨੀ, ਦੂਰੀ ਜਾਂ ਹੋਰ ਦਸਤਾਵੇਜ਼ ਕੀ ਕਹਿੰਦੇ ਹਨ.
- **6. ਦਸਤਾਵੇਜ਼ ਦੀ ਕਾਨੂੰਨੀ ਹੈਸੀਅਤ:** ਮੂਲ ਸਬੂਤ, ਕੇਵਲ ਵਿਰੋਧਾਭਾਸ ਲਈ (BNSS ਧਾਰਾ 181), ਜਾਂ ਸੁਣੀ-ਸੁਣਾਈ (hearsay).
- **7. ਫ਼ਰਕ ਦਾ ਵਰਗੀਕਰਨ:** ਮਾਮੂਲੀ ਫ਼ਰਕ, ਮਹੱਤਵਪੂਰਨ ਭੁੱਲ (material omission), ਜਾਂ ਘਾਤਕ ਵਿਰੋਧਾਭਾਸ (fatal contradiction).
- **8. ਕੇਸ ਥਿਊਰੀ ਉੱਤੇ ਅਸਰ:** ਕੀ ਇਹ ਹਾਜ਼ਰੀ, ਰੋਸ਼ਨੀ, ਹਥਿਆਰ ਜਾਂ ਮੌਤ ਦੇ ਸਮੇਂ ਨੂੰ ਢਾਹ ਲਾਉਂਦਾ ਹੈ?
- **9. ਸਾਬਤ ਕਰਨ ਦਾ ਕ੍ਰਮ:** ਗਵਾਹ ਸਾਹਮਣੇ BSA ਧਾਰਾ 148 ਅਧੀਨ ਟਕਰਾਅ + ਬਾਅਦ ਵਿੱਚ IO ਰਾਹੀਂ ਪੁਸ਼ਟੀ.
- **10. ਇਤਰਾਜ਼ ਨੋਟ:** ਜੇ ਇਸਤਗਾਸਾ ਨਕਸ਼ਾ ਮੌਕਾ ਦੇ ਹਾਸ਼ੀਏ ਵਾਲੇ ਨੋਟਸ (marginal notes) ਨੂੰ ਮੂਲ ਸਬੂਤ ਵਜੋਂ ਪੇਸ਼ ਕਰੇ ਤਾਂ ਤੁਰੰਤ ਇਤਰਾਜ਼ ਦਰਜ ਕਰਵਾਉਣਾ.

## ਫ਼ਰਕਾਂ ਦਾ ਵਰਗੀਕਰਨ

- **ਮਾਮੂਲੀ ਫ਼ਰਕ:** ਸਮੇਂ ਦੇ ਅੰਦਾਜ਼ੇ ਵਿੱਚ ਛੋਟਾ ਫ਼ਰਕ (ਜਿਵੇਂ 9:25 ਬਨਾਮ 9:30 PM) — ਇਨ੍ਹਾਂ ਉੱਤੇ ਸਮਾਂ ਬਰਬਾਦ ਨਾ ਕਰੋ.
- **ਮਹੱਤਵਪੂਰਨ ਭੁੱਲ (Material Omission):** BNSS ਧਾਰਾ 180 ਵਾਲੇ ਪਹਿਲੇ ਬਿਆਨ ਵਿੱਚ ਰੋਸ਼ਨੀ, ਖ਼ਾਸ ਹਥਿਆਰ ਜਾਂ ਭੂਮਿਕਾ ਦਾ ਜ਼ਿਕਰ ਨਾ ਹੋਣਾ ਅਤੇ ਅਦਾਲਤ ਵਿੱਚ ਪਹਿਲੀ ਵਾਰ ਸੁਧਾਰ (improvement) ਕਰਨਾ.
- **ਘਾਤਕ ਵਿਰੋਧਾਭਾਸ (Fatal Contradiction):** ਅੱਖੀਂ ਵੇਖੇ ਬਿਆਨ ਅਤੇ ਮੈਡੀਕਲ / ਭੌਤਿਕ ਹਕੀਕਤ ਵਿੱਚ ਸਿੱਧਾ ਟਕਰਾਅ.

## ਨਕਸ਼ਾ ਮੌਕਾ ਦੇ ਹਾਸ਼ੀਏ ਵਾਲੇ ਨੋਟਸ (Site-Plan Marginal Notes) ਉੱਤੇ ਇਤਰਾਜ਼

- **ਸਵੀਕਾਰਯੋਗ ਹਿੱਸਾ:** ਜੋ IO ਨੇ ਮੌਕੇ ਤੇ ਆਪਣੀਆਂ ਅੱਖਾਂ ਨਾਲ ਵੇਖਿਆ (ਕੋਠਾ, ਕੰਧ, ਸੂਆ, ਖੂਨ-ਲੱਗੀ ਮਿੱਟੀ, ਮਾਪੀ ਦੂਰੀ).
- **ਗ਼ੈਰ-ਸਵੀਕਾਰਯੋਗ ਹਿੱਸਾ (BNSS ਧਾਰਾ 181; ਪਹਿਲਾਂ CrPC ਧਾਰਾ 162):** ਗਵਾਹਾਂ ਦੇ ਦੱਸਣ ਤੇ IO ਵੱਲੋਂ ਲਿਖੇ ਨੋਟਸ ("ਪੁਆਇੰਟ A ਤੇ ਮੁਲਜ਼ਮ ਨੇ ਵਾਰ ਕੀਤਾ") ਮੂਲ ਸਬੂਤ ਨਹੀਂ ਹੁੰਦੇ (**VERIFICATION PENDING — official primary source retrieval pending** — *Tori Singh* ਅਧਿਕਾਰਤ ਫ਼ੈਸਲਾ ਤਸਦੀਕ ਕਰੋ).`,
  },

  "ADV30.02": {
    editorialStage: "draft",
    contentEn: `> **Draft — Legal Verification Pending.** Educational study draft incorporating the academy owner's Criminal Trial Advocacy Module 1 — Building a Criminal Case Theory & Question-Design Laboratory (File 14), checked against official India Code BNSS 2023 / BSA 2023 texts where marked. Not legal advice and not approved for publication.

## What this lesson covers

Cross-examination without a **Case Theory (ਕੇਸ ਥਿਊਰੀ)** is aimless questioning that often strengthens the prosecution's case. This lesson establishes the **Case Theory Method** as Step 1 of trial advocacy, anchored in statutory proof burdens and a disciplined **Question-Design Laboratory**.

## What Is a Criminal Case Theory?

A **Case Theory** is a single, coherent, legally grounded explanation of *what actually happened*, *why the record points to that conclusion*, and *which exact statutory ingredients succeed or fail*.

- **Prosecution Case Theory:** Must prove every statutory ingredient of the charged offence **beyond reasonable doubt** (anchored in **BSA ss. 2(1)(f), 2(1)(k), 104, and 105** — official India Code text checked) by showing a seamless chain connecting motive/preparation, presence, overt act, medical cause, and unbiased investigation.
- **Defence Case Theory:** Does **not** have to prove innocence beyond reasonable doubt (unless raising a statutory general exception under **BSA s. 108**, official text checked). Instead, the defence builds a focused, plausible counter-narrative that creates **reasonable doubt** on one or more core pillars — such as *blind night occurrence with no real eyewitness*, *ante-timed FIR after consultation*, *impossibility of identification in darkness*, *medical-ocular mismatch*, or *planted recovery / false implication due to prior land/watercourse enmity*.
- **Transition Check (BNSS s. 531 & BSA s. 170, official texts checked):** Always verify whether the FIR/trial falls under the pre-1 July 2024 CrPC/IEA regime or the post-1 July 2024 BNSS/BSA regime before framing statutory questions or objections.

## Statutory Foundations for Witness Examination (BSA ss. 142, 143, 146 — official texts checked)

- **Three stages (BSA ss. 142–143):** Examination-in-chief (by the party calling the witness), cross-examination (by the adverse party), and re-examination (by the calling party, limited to explaining matters referred to in cross-examination).
- **Leading questions (BSA s. 146):** Questions suggesting the desired answer are ordinarily barred in examination-in-chief (except introductory/undisputed matters) but are **expressly permitted in cross-examination** — this is the structural engine of witness control.

## The Question-Design Laboratory (Rules for Cross-Examination Control)

Before stepping into court, draft every cross-examination chapter using four strict rules:

- **One fact per closed leading question:** Never ask a compound question ("Isn't it true there was no electricity and you were 30 karams away and didn't call the police?"). Break it into three short, single-fact assertions ending in *"is it not?"* or *"correct?"*
- **Build the trap before closing it (Lock-In -> Confront -> Stop):** First lock the witness into their court version (exact distance, light, timing, lack of phone), then confront them with the incompatible physical/documentary fact (no electric pole, 11-hour delay, medical findings), and **STOP** — never ask *"Why?"* or *"Explain how that is possible?"* (Save the conclusion for final arguments).
- **Never ask a question whose answer you cannot control from the record:** Every risky question must be backed by a page number in the FIR, GD, site plan, PMR, or BNSS s. 180 statement.
- **Organise by chapters, not chronologically:** Group questions into tight topical chapters (1. Enmity/Motive to falsely implicate; 2. Night visibility & distance; 3. Unnatural post-incident conduct & 11-hour delay; 4. Medical/weapon impossibility).`,

    contentPa: `> **ਖਰੜਾ — ਕਾਨੂੰਨੀ ਤਸਦੀਕ ਬਾਕੀ.** ਇਹ ਵਿੱਦਿਅਕ ਅਧਿਐਨ ਖਰੜਾ ਅਕੈਡਮੀ ਮਾਲਕ ਦੇ ਫ਼ੌਜਦਾਰੀ ਟ੍ਰਾਇਲ ਐਡਵੋਕੇਸੀ ਮੋਡੀਊਲ 1 — ਕੇਸ ਥਿਊਰੀ ਨਿਰਮਾਣ ਅਤੇ ਪ੍ਰਸ਼ਨ-ਡਿਜ਼ਾਈਨ ਪ੍ਰਯੋਗਸ਼ਾਲਾ (File 14) ਅਤੇ ਅਧਿਕਾਰਤ BNSS/BSA ਪਾਠਾਂ ਦੀ ਜਾਂਚ ਉੱਤੇ ਆਧਾਰਿਤ ਹੈ. ਇਹ ਕਾਨੂੰਨੀ ਸਲਾਹ ਨਹੀਂ ਹੈ ਅਤੇ ਪ੍ਰਕਾਸ਼ਨ ਲਈ ਮਨਜ਼ੂਰ ਨਹੀਂ ਹੈ.

## ਇਸ ਪਾਠ ਵਿੱਚ ਕੀ ਸ਼ਾਮਲ ਹੈ

**ਕੇਸ ਥਿਊਰੀ (Case Theory)** ਤੋਂ ਬਿਨਾਂ ਜਿਰ੍ਹਾ (cross-examination) ਕਰਨਾ ਨਿਸ਼ਾਨੇ ਤੋਂ ਬਿਨਾਂ ਤੀਰ ਚਲਾਉਣ ਵਾਂਗ ਹੈ, ਜੋ ਅਕਸਰ ਇਸਤਗਾਸਾ ਦੇ ਕੇਸ ਨੂੰ ਮਜ਼ਬੂਤ ਕਰ ਦਿੰਦਾ ਹੈ.

## ਫ਼ੌਜਦਾਰੀ ਕੇਸ ਥਿਊਰੀ ਕੀ ਹੁੰਦੀ ਹੈ?

- **ਇਸਤਗਾਸਾ (Prosecution) ਕੇਸ ਥਿਊਰੀ:** **BSA ਧਾਰਾਵਾਂ 2(1)(f), 2(1)(k), 104 ਅਤੇ 105** (ਅਧਿਕਾਰਤ ਪਾਠ ਜਾਂਚੇ ਗਏ) ਅਧੀਨ ਅਪਰਾਧ ਦੇ ਹਰ ਤੱਤ ਨੂੰ **ਸ਼ੱਕ ਤੋਂ ਪਰੇ (beyond reasonable doubt)** ਸਾਬਤ ਕਰਨ ਦੀ ਕੜੀ.
- **ਬਚਾਅ (Defence) ਕੇਸ ਥਿਊਰੀ:** ਬਚਾਅ ਪੱਖ ਨੇ ਨਿਰਦੋਸ਼ਤਾ ਸ਼ੱਕ ਤੋਂ ਪਰੇ ਸਾਬਤ ਨਹੀਂ ਕਰਨੀ ਹੁੰਦੀ (ਸਿਵਾਏ BSA ਧਾਰਾ 108 ਅਧੀਨ ਆਮ ਅਪਵਾਦਾਂ ਦੇ). ਬਚਾਅ ਪੱਖ ਨੇ ਇੱਕ ਤਰਕਸੰਗਤ ਵਿਕਲਪਿਕ ਕਹਾਣੀ ਰਾਹੀਂ **ਵਾਜਬ ਸ਼ੱਕ (reasonable doubt)** ਪੈਦਾ ਕਰਨਾ ਹੁੰਦਾ ਹੈ — ਜਿਵੇਂ ਰਾਤ ਦੀ ਅਣਦੇਖੀ ਵਾਰਦਾਤ, ਸਲਾਹ-ਮਸ਼ਵਰੇ ਤੋਂ ਬਾਅਦ ਦੇਰੀ ਨਾਲ FIR, ਹਨੇਰੇ ਵਿੱਚ ਪਛਾਣ ਦੀ ਅਸੰਭਵਤਾ, ਜਾਂ ਜ਼ਮੀਨੀ/ਖਾਲ ਰੰਜਿਸ਼ ਕਾਰਨ ਝੂਠੀ ਫਸਾਈ.
- **ਕਾਨੂੰਨੀ ਬਦਲਾਅ ਜਾਂਚ (BNSS ਧਾਰਾ 531 ਅਤੇ BSA ਧਾਰਾ 170):** ਸਵਾਲ ਤਿਆਰ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਤੈਅ ਕਰੋ ਕਿ ਕੇਸ CrPC/IEA ਅਧੀਨ ਹੈ ਜਾਂ BNSS/BSA ਅਧੀਨ.

## ਗਵਾਹ-ਪ੍ਰੀਖਿਆ ਦੀਆਂ ਕਾਨੂੰਨੀ ਬੁਨਿਆਦਾਂ (BSA ਧਾਰਾਵਾਂ 142, 143, 146 — ਅਧਿਕਾਰਤ ਪਾਠ ਜਾਂਚੇ ਗਏ)

- **ਤਿੰਨ ਪੜਾਅ (BSA ਧਾਰਾਵਾਂ 142–143):** ਮੁੱਖ ਗਵਾਹੀ (Examination-in-chief), ਜਿਰ੍ਹਾ (Cross-examination), ਅਤੇ ਮੁੜ-ਗਵਾਹੀ (Re-examination).
- **ਲੀਡਿੰਗ ਸਵਾਲ (Leading Questions, BSA ਧਾਰਾ 146):** ਜਿਰ੍ਹਾ ਵਿੱਚ ਲੀਡਿੰਗ ਸਵਾਲ ਪੁੱਛਣ ਦੀ ਖੁੱਲ੍ਹ ਗਵਾਹ ਉੱਤੇ ਨਿਯੰਤਰਣ ਦਾ ਮੁੱਖ ਹਥਿਆਰ ਹੈ.

## ਪ੍ਰਸ਼ਨ-ਡਿਜ਼ਾਈਨ ਪ੍ਰਯੋਗਸ਼ਾਲਾ (Question-Design Laboratory)

- **ਇੱਕ ਸਵਾਲ ਵਿੱਚ ਕੇਵਲ ਇੱਕ ਤੱਥ:** ਲੰਮੇ ਰਲਗੱਡ ਸਵਾਲ ਨਾ ਪੁੱਛੋ; ਛੋਟੇ, ਸਪੱਸ਼ਟ ਲੀਡਿੰਗ ਸਵਾਲ ਪੁੱਛੋ ਜਿਨ੍ਹਾਂ ਦਾ ਜਵਾਬ "ਹਾਂ" ਜਾਂ "ਨਹੀਂ" ਹੋਵੇ.
- **ਲਾਕ-ਇਨ -> ਟਕਰਾਅ -> ਰੁਕੋ:** ਪਹਿਲਾਂ ਗਵਾਹ ਨੂੰ ਉਸ ਦੇ ਅਦਾਲਤੀ ਬਿਆਨ (ਦੂਰੀ, ਰੋਸ਼ਨੀ, ਸਮਾਂ) ਵਿੱਚ ਬੰਨ੍ਹੋ, ਫਿਰ ਦਸਤਾਵੇਜ਼ੀ ਹਕੀਕਤ ਨਾਲ ਟਕਰਾਓ, ਅਤੇ **ਰੁਕ ਜਾਓ** — ਕਦੇ *"ਕਿਉਂ?"* ਨਾ ਪੁੱਛੋ.
- **ਰਿਕਾਰਡ ਤੋਂ ਬਿਨਾਂ ਸਵਾਲ ਨਾ ਪੁੱਛੋ:** ਹਰ ਖ਼ਤਰਨਾਕ ਸਵਾਲ ਦਾ ਆਧਾਰ FIR, GD, ਨਕਸ਼ਾ ਮੌਕਾ, PMR ਜਾਂ BNSS ਧਾਰਾ 180 ਬਿਆਨ ਦਾ ਪੰਨਾ ਨੰਬਰ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ.
- **ਵਿਸ਼ੇ-ਵਾਰ ਅਧਿਆਇ ਬਣਾਓ:** 1. ਪੁਰਾਣੀ ਰੰਜਿਸ਼; 2. ਰਾਤ ਦੀ ਰੋਸ਼ਨੀ ਤੇ ਦੂਰੀ; 3. 11 ਘੰਟੇ ਦੀ ਦੇਰੀ ਤੇ ਅਸੁਭਾਵਿਕ ਵਿਵਹਾਰ; 4. ਮੈਡੀਕਲ-ਹਥਿਆਰ ਵਿਰੋਧਾਭਾਸ.`,
  },

  "ADV30.05": {
    editorialStage: "draft",
    contentEn: `> **Draft — Legal Verification Pending.** Educational study draft incorporating the academy owner's prior-statement contradiction and FIR/site-plan proof rules (File 14, Module 1), checked against official India Code BNSS 2023 / BSA 2023 / CrPC 1973 texts where marked. Not legal advice and not approved for publication.

## What this lesson covers

Trial lawyers win or lose credibility on how cleanly they handle **prior written statements** — specifically the **FIR (BNSS s. 173)**, **police statements (BNSS ss. 180–181)**, and **site-plan marginal notes** — using the exact statutory drill of **BSA s. 148**.

## Legal Status of Three Key Pre-Trial Documents (official texts checked)

- **First Information Report (BNSS s. 173; formerly CrPC s. 154):** An FIR is **not substantive evidence** (unless it qualifies as a dying declaration of a deceased informant). It can be used only to **corroborate** or **contradict** its maker (the informant) under BSA. It cannot be used to contradict a *different* witness who did not author it.
- **Statements to Police during Investigation (BNSS ss. 180–181; formerly CrPC ss. 161–162):**
  - Statements recorded by police under BNSS s. 180 are **not signed** by the witness.
  - Under **BNSS s. 181(1)**, such a statement **cannot be used for any purpose** at any inquiry or trial **except** that when any witness is called for the prosecution, any part of their statement (if duly proved) may be used by the accused (and with court permission, by the prosecution) **to contradict such witness in the manner provided by BSA s. 148**.
- **Site Plan — IO Observations vs. Marginal Notes:** Only the IO's direct physical observations are admissible substantive evidence; witness-supplied marginal notes are hit by **BNSS s. 181** and cannot corroborate the witness.

## Exact Four-Step Contradiction Sequence under BSA s. 148 (official India Code text checked; formerly IEA s. 145)

Never stop halfway when contradicting a witness. Follow all four mandatory steps so the contradiction is legally proved on the appellate record:

- **Step 1 — Elicit the Court Version:** Ensure the witness has clearly stated the disputed fact in court (for example, *"I saw the accused clearly in the light of the outside electric bulb"*).
- **Step 2 — Attention-Drawing & Confrontation (BSA s. 148):** Before proving the contradiction, **call the witness's attention to those exact parts of the writing** (or the absence of that fact in their BNSS s. 180 statement): *"I put it to you that in your police statement dated 12.10.2026 under s. 180 BNSS, you never mentioned any electric bulb outside the tubewell kotha."* Show the statement to the witness if confronting with a positive contradiction, and have the Court mark the confronted portion (for example, Portion A to A, **Mark DA**).
- **Step 3 — Record the Witness's Response:** If the witness admits the omission/contradiction, the point is established. If the witness denies it (*"I told the police, I don't know why the IO didn't write it"*), move to Step 4.
- **Step 4 — Formal Proof through the Investigating Officer:** When the IO enters the witness box, put the exact confronted portion/omission to the IO (*"Did PW-1 Kuldeep Singh state in his s. 180 BNSS statement that there was a lit bulb outside the kotha?"*). Once the IO confirms *"No, he did not state this"* (or confirms recording Portion A to A verbatim as stated), the statutory contradiction is legally proved (**VERIFICATION PENDING — official primary source retrieval pending** for classic Supreme Court contradiction procedure authorities such as *Tahsildar Singh v. State of U.P.*).`,

    contentPa: `> **ਖਰੜਾ — ਕਾਨੂੰਨੀ ਤਸਦੀਕ ਬਾਕੀ.** ਇਹ ਵਿੱਦਿਅਕ ਅਧਿਐਨ ਖਰੜਾ ਅਕੈਡਮੀ ਮਾਲਕ ਦੇ ਪਿਛਲੇ ਬਿਆਨਾਂ, FIR ਅਤੇ ਨਕਸ਼ਾ ਮੌਕਾ ਦੇ ਸਬੂਤ ਨਿਯਮਾਂ (File 14, ਮੋਡੀਊਲ 1) ਅਤੇ ਅਧਿਕਾਰਤ BNSS/BSA/CrPC ਪਾਠਾਂ ਦੀ ਜਾਂਚ ਉੱਤੇ ਆਧਾਰਿਤ ਹੈ. ਇਹ ਕਾਨੂੰਨੀ ਸਲਾਹ ਨਹੀਂ ਹੈ ਅਤੇ ਪ੍ਰਕਾਸ਼ਨ ਲਈ ਮਨਜ਼ੂਰ ਨਹੀਂ ਹੈ.

## ਇਸ ਪਾਠ ਵਿੱਚ ਕੀ ਸ਼ਾਮਲ ਹੈ

ਟ੍ਰਾਇਲ ਵਕੀਲਾਂ ਦੀ ਮੁਹਾਰਤ ਇਸ ਗੱਲ ਤੋਂ ਪਰਖੀ ਜਾਂਦੀ ਹੈ ਕਿ ਉਹ **FIR (BNSS ਧਾਰਾ 173)**, **ਪੁਲਿਸ ਬਿਆਨਾਂ (BNSS ਧਾਰਾਵਾਂ 180–181)** ਅਤੇ **ਨਕਸ਼ਾ ਮੌਕਾ** ਦੇ ਵਿਰੋਧਾਭਾਸ **BSA ਧਾਰਾ 148** ਅਧੀਨ ਕਿੰਨੀ ਸ਼ੁੱਧਤਾ ਨਾਲ ਸਾਬਤ ਕਰਦੇ ਹਨ.

## ਤਿੰਨ ਮੁੱਖ ਦਸਤਾਵੇਜ਼ਾਂ ਦੀ ਕਾਨੂੰਨੀ ਹੈਸੀਅਤ (ਅਧਿਕਾਰਤ ਪਾਠ ਜਾਂਚੇ ਗਏ)

- **FIR (BNSS ਧਾਰਾ 173; ਪਹਿਲਾਂ CrPC ਧਾਰਾ 154):** FIR **ਮੂਲ ਸਬੂਤ (substantive evidence) ਨਹੀਂ ਹੈ** (ਸਿਵਾਏ ਮ੍ਰਿਤਕ ਦੇ ਆਖ਼ਰੀ ਬਿਆਨ / dying declaration ਦੇ). ਇਸ ਦੀ ਵਰਤੋਂ ਕੇਵਲ FIR ਦਰਜ ਕਰਵਾਉਣ ਵਾਲੇ (informant) ਦੇ ਬਿਆਨ ਦੀ ਪੁਸ਼ਟੀ ਜਾਂ ਖੰਡਨ ਲਈ ਹੋ ਸਕਦੀ ਹੈ.
- **ਪੁਲਿਸ ਬਿਆਨ (BNSS ਧਾਰਾਵਾਂ 180–181; ਪਹਿਲਾਂ CrPC ਧਾਰਾਵਾਂ 161–162):** ਧਾਰਾ 180 ਅਧੀਨ ਬਿਆਨਾਂ ਤੇ ਗਵਾਹ ਦੇ ਦਸਤਖ਼ਤ ਨਹੀਂ ਹੁੰਦੇ. **BNSS ਧਾਰਾ 181(1)** ਅਧੀਨ ਇਨ੍ਹਾਂ ਦੀ ਵਰਤੋਂ ਕੇਵਲ **BSA ਧਾਰਾ 148** ਦੇ ਢੰਗ ਨਾਲ ਗਵਾਹ ਦੇ ਬਿਆਨ ਵਿੱਚ ਵਿਰੋਧਾਭਾਸ ਸਾਬਤ ਕਰਨ ਲਈ ਹੀ ਹੋ ਸਕਦੀ ਹੈ.
- **ਨਕਸ਼ਾ ਮੌਕਾ:** ਕੇਵਲ IO ਵੱਲੋਂ ਅੱਖੀਂ ਵੇਖੇ ਭੌਤਿਕ ਤੱਥ ਸਵੀਕਾਰਯੋਗ ਹਨ; ਗਵਾਹ ਦੇ ਦੱਸਣ ਤੇ ਲਿਖੇ ਹਾਸ਼ੀਏ ਵਾਲੇ ਨੋਟਸ (marginal notes) BNSS ਧਾਰਾ 181 ਅਧੀਨ ਵਰਜਿਤ ਹਨ.

## BSA ਧਾਰਾ 148 ਅਧੀਨ ਵਿਰੋਧਾਭਾਸ ਸਾਬਤ ਕਰਨ ਦੇ ਚਾਰ ਲਾਜ਼ਮੀ ਪੜਾਅ (ਅਧਿਕਾਰਤ ਪਾਠ ਜਾਂਚਿਆ ਗਿਆ; ਪਹਿਲਾਂ IEA ਧਾਰਾ 145)

- **ਪੜਾਅ 1 — ਅਦਾਲਤੀ ਬਿਆਨ ਦਰਜ ਕਰਵਾਉਣਾ:** ਯਕੀਨੀ ਬਣਾਓ ਕਿ ਗਵਾਹ ਨੇ ਅਦਾਲਤ ਵਿੱਚ ਉਹ ਦਾਅਵਾ ਸਾਫ਼ ਕਿਹਾ ਹੈ (ਜਿਵੇਂ *"ਮੈਂ ਕੋਠੇ ਦੇ ਬਾਹਰ ਲੱਗੇ ਬਲਬ ਦੀ ਰੋਸ਼ਨੀ ਵਿੱਚ ਮੁਲਜ਼ਮ ਨੂੰ ਵੇਖਿਆ"*).
- **ਪੜਾਅ 2 — ਧਿਆਨ ਦਿਵਾਉਣਾ ਅਤੇ ਟਕਰਾਅ (Confrontation):** ਗਵਾਹ ਦਾ ਧਿਆਨ ਉਸ ਦੇ ਪਿਛਲੇ ਲਿਖਤੀ ਬਿਆਨ (BNSS ਧਾਰਾ 180) ਦੇ ਸਹੀ ਹਿੱਸੇ ਵੱਲ ਦਿਵਾਓ ਅਤੇ ਟਕਰਾਏ ਗਏ ਹਿੱਸੇ ਨੂੰ ਅਦਾਲਤ ਤੋਂ ਮਾਰਕ ਕਰਵਾਓ (ਜਿਵੇਂ Portion A to A, Mark DA).
- **ਪੜਾਅ 3 — ਗਵਾਹ ਦਾ ਜਵਾਬ ਦਰਜ ਕਰਨਾ:** ਜੇ ਗਵਾਹ ਇਨਕਾਰ ਕਰੇ (*"ਮੈਂ ਪੁਲਿਸ ਨੂੰ ਦੱਸਿਆ ਸੀ"*), ਤਾਂ ਪੜਾਅ 4 ਤੇ ਜਾਓ.
- **ਪੜਾਅ 4 — IO ਰਾਹੀਂ ਰਸਮੀ ਪੁਸ਼ਟੀ:** ਜਦੋਂ IO ਗਵਾਹੀ ਵਿੱਚ ਆਵੇ, ਤਾਂ ਉਸ ਤੋਂ ਸਿੱਧਾ ਪੁੱਛੋ ਕਿ ਕੀ ਗਵਾਹ ਨੇ ਧਾਰਾ 180 ਬਿਆਨ ਵਿੱਚ ਬਲਬ ਦਾ ਜ਼ਿਕਰ ਕੀਤਾ ਸੀ. IO ਦੇ *"ਨਹੀਂ"* ਕਹਿਣ ਤੇ ਹੀ ਵਿਰੋਧਾਭਾਸ ਕਾਨੂੰਨੀ ਤੌਰ ਤੇ ਸਾਬਤ ਹੁੰਦਾ ਹੈ (**VERIFICATION PENDING — official primary source retrieval pending** — *Tahsildar Singh* ਅਧਿਕਾਰਤ ਫ਼ੈਸਲਾ ਤਸਦੀਕ ਕਰੋ).`,
  },

  "ADV30.07": {
    editorialStage: "draft",
    contentEn: `> **Draft — Legal Verification Pending.** Educational study draft incorporating the academy owner's IO cross-examination strategy and fictional Sangrur murder file exercises (File 14, Module 1). Not legal advice and not approved for publication.

## What this lesson covers

Cross-examining the **Investigating Officer (IO)** is where the defence proves investigative shortcuts, ante-timed records, site-plan weaknesses, and statutory contradictions under **BSA s. 148**. This lesson applies the File 14 method directly to the staged fictional Sangrur murder file.

> **FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE.** *State of Punjab vs. Gurpreet Singh @ Gopi* (FIR No. 184 dated 12.10.2026, PS Sadar Sangrur; IO: SI Rajwinder Singh; Complainant: Kuldeep Singh; Deceased: Jagtar Singh, Village Badrukhan) is a fictional training file.

## First Five Records Defence Must Demand / Inspect Before IO Cross-Examination

Before the IO steps into the witness box on the fictional Badrukhan tubewell murder file, defence counsel should inspect or summon five foundational records:

- **1. Complete GD / Daily Diary (Rojnamcha) extracts** from 11.10.2026 evening to 12.10.2026 afternoon — including Sarpanch Harbans Singh's phone intimation entry, departure entry (*rawangi*), ruqa receipt entry, and FIR registration entry.
- **2. Special Report dispatch & Ilaqa Magistrate endorsement timestamp** (under BNSS s. 176 / formerly CrPC s. 157 — verify exact BNSS section on bare act) to test whether FIR No. 184 was ante-timed after consultation.
- **3. Original Rough Site Plan & Scaled Site Plan** (checking whether any electric pole, bulb, transformer, or PSPCL supply timing for agricultural tubewells on the night of 11.10.2026 was verified by the IO).
- **4. Inquest Report (BNSS s. 194; formerly CrPC s. 174), PMR, and Hospital Ruqa** — checking rigor mortis, stomach contents (time since last meal at 9:00 PM vs. time of death), and exact nature/dimensions of head injury vs. alleged iron rod (*saria*).
- **5. Call Detail Records (CDR) & Tower Location (BNSS s. 94)** of Sarpanch Harbans Singh, complainant Kuldeep Singh (testing his claim that he had no phone), Uncle Sukhdev Singh, and the accused Gurpreet Singh for 11–12.10.2026.

## First Ten Structured Questions for IO SI Rajwinder Singh (Fictional Training Drill)

Notice how every question is short, closed, anchored in the fictional Stage 1 packet, and avoids arguing with the witness:

- **Q1 (First Information Timing):** "Sarpanch Harbans Singh's telephone call was the very first information received at PS Sadar Sangrur about Jagtar Singh's dead body, correct?"
- **Q2 (Absence of Accused's Name in GD):** "In that first GD entry recorded on Sarpanch Harbans Singh's call, the name of accused Gurpreet Singh @ Gopi does not appear, correct?"
- **Q3 (11-Hour Delay):** "According to the FIR, the alleged occurrence took place at about 9:30 PM on 11.10.2026, yet Kuldeep Singh's statement was recorded at 8:30 AM on 12.10.2026 — roughly eleven hours later, correct?"
- **Q4 (Distance to PS & Village):** "Village Badrukhan is only 6 kilometres from PS Sadar Sangrur and connected by motorable road, correct?"
- **Q5 (PSPCL Power Supply Audit):** "You did not collect any record from PSPCL / the local grid to verify whether electricity supply to agricultural tubewells in Village Badrukhan was even on at 9:30 PM on 11.10.2026, correct?"
- **Q6 (Light Source Verification):** "In the rough site plan prepared at 9:45 AM on 12.10.2026, you did not seize any electric bulb, holder, or torch belonging to Kuldeep Singh, correct?"
- **Q7 (Site-Plan Marginal Notes — BNSS s. 181):** "Point 'B' in your rough site plan showing where Kuldeep Singh allegedly stood 30 *karams* away was marked solely on what Kuldeep Singh told you, not from your personal observation, correct?"
- **Q8 (Independent Neighbours):** "You did not record the statement of any independent neighbouring farmer whose tubewell adjoins the canal distributary (*sua*), correct?"
- **Q9 (Unnatural Conduct Check):** "During investigation, you found no record that Kuldeep Singh called 112, contacted the Sarpanch, or woke any neighbour during the entire night of 11.10.2026, correct?"
- **Q10 (Prior Enmity Confirmation):** "It came into your investigation that there was an active 6-month dispute over watercourse (*khal*) turn and boundary (*watt*) between the complainant's family and Gurpreet Singh, correct?"`,

    contentPa: `> **ਖਰੜਾ — ਕਾਨੂੰਨੀ ਤਸਦੀਕ ਬਾਕੀ.** ਇਹ ਵਿੱਦਿਅਕ ਅਧਿਐਨ ਖਰੜਾ ਅਕੈਡਮੀ ਮਾਲਕ ਦੀ IO ਜਿਰ੍ਹਾ ਰਣਨੀਤੀ ਅਤੇ ਕਾਲਪਨਿਕ ਸੰਗਰੂਰ ਕਤਲ ਫ਼ਾਈਲ ਅਭਿਆਸ (File 14, ਮੋਡੀਊਲ 1) ਉੱਤੇ ਆਧਾਰਿਤ ਹੈ. ਇਹ ਕਾਨੂੰਨੀ ਸਲਾਹ ਨਹੀਂ ਹੈ ਅਤੇ ਪ੍ਰਕਾਸ਼ਨ ਲਈ ਮਨਜ਼ੂਰ ਨਹੀਂ ਹੈ.

## ਇਸ ਪਾਠ ਵਿੱਚ ਕੀ ਸ਼ਾਮਲ ਹੈ

**ਤਫ਼ਤੀਸ਼ੀ ਅਫ਼ਸਰ (IO)** ਦੀ ਜਿਰ੍ਹਾ ਉਹ ਪੜਾਅ ਹੈ ਜਿੱਥੇ ਬਚਾਅ ਪੱਖ ਤਫ਼ਤੀਸ਼ ਦੀਆਂ ਕਮੀਆਂ, FIR ਵਿੱਚ ਦੇਰੀ, ਨਕਸ਼ਾ ਮੌਕਾ ਦੀਆਂ ਕਮਜ਼ੋਰੀਆਂ ਅਤੇ BSA ਧਾਰਾ 148 ਅਧੀਨ ਵਿਰੋਧਾਭਾਸ ਸਾਬਤ ਕਰਦਾ ਹੈ.

> **FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE (ਕਾਲਪਨਿਕ ਵਿੱਦਿਅਕ ਨਮੂਨਾ · ਦਾਖ਼ਲੇ ਲਈ ਨਹੀਂ).** *State of Punjab vs. Gurpreet Singh @ Gopi* (FIR No. 184/2026, PS Sadar Sangrur; ਪਿੰਡ ਬਡਰੁੱਖਾਂ) ਕੇਵਲ ਸਿਖਲਾਈ ਲਈ ਕਾਲਪਨਿਕ ਕੇਸ ਹੈ.

## IO ਦੀ ਜਿਰ੍ਹਾ ਤੋਂ ਪਹਿਲਾਂ ਮੰਗਣ/ਜਾਂਚਣ ਵਾਲੇ ਪਹਿਲੇ ਪੰਜ ਰਿਕਾਰਡ

- **1. ਪੂਰਾ GD / ਰੋਜ਼ਨਾਮਚਾ ਰਿਕਾਰਡ (11–12.10.2026):** ਸਰਪੰਚ ਹਰਬੰਸ ਸਿੰਘ ਦੀ ਫ਼ੋਨ ਇਤਲਾਹ, ਪੁਲਿਸ ਪਾਰਟੀ ਦੀ ਰਵਾਨਗੀ, ਰੁੱਕਾ ਪ੍ਰਾਪਤੀ ਅਤੇ FIR ਦਰਜ ਕਰਨ ਦਾ ਸਮਾਂ.
- **2. ਸਪੈਸ਼ਲ ਰਿਪੋਰਟ (Special Report) ਅਤੇ ਇਲਾਕਾ ਮੈਜਿਸਟ੍ਰੇਟ ਵੱਲੋਂ ਪ੍ਰਾਪਤੀ ਸਮਾਂ:** FIR ਵਿੱਚ ਦੇਰੀ ਜਾਂ ਸਲਾਹ-ਮਸ਼ਵਰੇ ਦੀ ਜਾਂਚ ਲਈ.
- **3. ਅਸਲ ਨਕਸ਼ਾ ਮੌਕਾ (Rough & Scaled Site Plan):** ਬਿਜਲੀ ਦੇ ਬਲਬ, ਖੰਭੇ ਅਤੇ 11.10.2026 ਰਾਤ ਨੂੰ ਖੇਤੀਬਾੜੀ ਬਿਜਲੀ ਸਪਲਾਈ (PSPCL) ਦੀ ਜਾਂਚ.
- **4. ਇਨਕੁਐਸਟ ਰਿਪੋਰਟ (BNSS ਧਾਰਾ 194) ਅਤੇ PMR:** ਮੌਤ ਦਾ ਸਮਾਂ, ਪੇਟ ਵਿੱਚ ਭੋਜਨ ਦੀ ਸਥਿਤੀ (ਰਾਤ 9 ਵਜੇ ਰੋਟੀ ਖਾਣ ਦੇ ਦਾਅਵੇ ਨਾਲ ਮਿਲਾਣ) ਅਤੇ ਸੱਟ ਦੀ ਕਿਸਮ.
- **5. CDR ਅਤੇ ਟਾਵਰ ਲੋਕੇਸ਼ਨ (BNSS ਧਾਰਾ 94):** ਸਰਪੰਚ, ਸ਼ਿਕਾਇਤਕਰਤਾ ਕੁਲਦੀਪ ਸਿੰਘ, ਚਾਚਾ ਸੁਖਦੇਵ ਸਿੰਘ ਅਤੇ ਮੁਲਜ਼ਮ ਗੁਰਪ੍ਰੀਤ ਸਿੰਘ ਦੇ ਫ਼ੋਨ ਰਿਕਾਰਡ.

## IO SI ਰਾਜਵਿੰਦਰ ਸਿੰਘ ਲਈ ਪਹਿਲੇ ਦਸ ਢਾਂਚਾਗਤ ਸਵਾਲ (ਕਾਲਪਨਿਕ ਅਭਿਆਸ)

- **ਸਵਾਲ 1:** ਥਾਣਾ ਸਦਰ ਸੰਗਰੂਰ ਵਿੱਚ ਜਗਤਾਰ ਸਿੰਘ ਦੀ ਲਾਸ਼ ਬਾਰੇ ਸਭ ਤੋਂ ਪਹਿਲੀ ਇਤਲਾਹ ਸਰਪੰਚ ਹਰਬੰਸ ਸਿੰਘ ਦੇ ਫ਼ੋਨ ਰਾਹੀਂ ਮਿਲੀ ਸੀ, ਠੀਕ?
- **ਸਵਾਲ 2:** ਉਸ ਪਹਿਲੀ GD ਐਂਟਰੀ ਵਿੱਚ ਮੁਲਜ਼ਮ ਗੁਰਪ੍ਰੀਤ ਸਿੰਘ ਉਰਫ਼ ਗੋਪੀ ਦਾ ਨਾਮ ਦਰਜ ਨਹੀਂ ਸੀ, ਠੀਕ?
- **ਸਵਾਲ 3:** FIR ਮੁਤਾਬਕ ਘਟਨਾ 11.10.2026 ਰਾਤ 9:30 ਵਜੇ ਦੀ ਹੈ, ਪਰ ਕੁਲਦੀਪ ਸਿੰਘ ਦਾ ਬਿਆਨ 12.10.2026 ਸਵੇਰੇ 8:30 ਵਜੇ — ਲਗਭਗ 11 ਘੰਟੇ ਬਾਅਦ ਲਿਖਿਆ ਗਿਆ, ਠੀਕ?
- **ਸਵਾਲ 4:** ਪਿੰਡ ਬਡਰੁੱਖਾਂ ਥਾਣਾ ਸਦਰ ਸੰਗਰੂਰ ਤੋਂ ਕੇਵਲ 6 ਕਿਲੋਮੀਟਰ ਦੂਰ ਹੈ, ਠੀਕ?
- **ਸਵਾਲ 5:** ਤੁਸੀਂ PSPCL ਤੋਂ ਕੋਈ ਰਿਕਾਰਡ ਨਹੀਂ ਲਿਆ ਕਿ 11.10.2026 ਰਾਤ 9:30 ਵਜੇ ਬਡਰੁੱਖਾਂ ਦੇ ਖੇਤਾਂ ਵਿੱਚ ਬਿਜਲੀ ਸਪਲਾਈ ਚੱਲ ਰਹੀ ਸੀ ਜਾਂ ਨਹੀਂ, ਠੀਕ?
- **ਸਵਾਲ 6:** ਤੁਸੀਂ ਮੌਕੇ ਤੋਂ ਕੋਈ ਬਿਜਲੀ ਦਾ ਬਲਬ, ਹੋਲਡਰ ਜਾਂ ਕੁਲਦੀਪ ਸਿੰਘ ਦੀ ਟਾਰਚ ਕਬਜ਼ੇ ਵਿੱਚ ਨਹੀਂ ਲਈ, ਠੀਕ?
- **ਸਵਾਲ 7:** ਨਕਸ਼ਾ ਮੌਕਾ ਵਿੱਚ ਪੁਆਇੰਟ 'B' (30 ਕਰਮ ਦੂਰੀ) ਤੁਸੀਂ ਕੇਵਲ ਕੁਲਦੀਪ ਸਿੰਘ ਦੇ ਦੱਸਣ ਤੇ ਬਣਾਇਆ, ਆਪਣੀ ਅੱਖੀਂ ਨਹੀਂ ਵੇਖਿਆ, ਠੀਕ?
- **ਸਵਾਲ 8:** ਤੁਸੀਂ ਸੂਏ ਦੇ ਨਾਲ ਲੱਗਦੇ ਕਿਸੇ ਸੁਤੰਤਰ ਗੁਆਂਢੀ ਕਿਸਾਨ ਦਾ ਬਿਆਨ ਦਰਜ ਨਹੀਂ ਕੀਤਾ, ਠੀਕ?
- **ਸਵਾਲ 9:** ਤਫ਼ਤੀਸ਼ ਵਿੱਚ ਸਾਹਮਣੇ ਆਇਆ ਕਿ ਕੁਲਦੀਪ ਸਿੰਘ ਨੇ ਪੂਰੀ ਰਾਤ 112 ਤੇ ਕਾਲ ਜਾਂ ਸਰਪੰਚ ਨੂੰ ਇਤਲਾਹ ਨਹੀਂ ਦਿੱਤੀ, ਠੀਕ?
- **ਸਵਾਲ 10:** ਤਫ਼ਤੀਸ਼ ਵਿੱਚ ਪੁਸ਼ਟੀ ਹੋਈ ਕਿ ਦੋਵਾਂ ਧਿਰਾਂ ਵਿਚਕਾਰ 6 ਮਹੀਨੇ ਤੋਂ ਖਾਲ ਦੀ ਵਾਰੀ ਅਤੇ ਵੱਟ ਦਾ ਝਗੜਾ ਚੱਲ ਰਿਹਾ ਸੀ, ਠੀਕ?`,
  },

  "ADV30.10": {
    editorialStage: "draft",
    contentEn: `> **Draft — Legal Verification Pending.** Educational study draft incorporating the academy owner's Complete Trial Advocacy, Consistency Ledger & Staged Mock-Trial Method (File 14, Module 1 & Master Instruction). Not legal advice and not approved for publication.

## What this lesson covers

A complete criminal trial is won by maintaining a live **Consistency Ledger** across every prosecution and defence witness from Day 1 to final arguments, and rehearsing through **Staged Mock-Trial Practice**.

## Staged Fictional Case File — Stage 1 Packet (File 14)

> **FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE.** All names, dates, FIR details, police numbers, and facts below are fictional educational specimens for mock-trial practice only.

- **Case Title:** *State of Punjab vs. Gurpreet Singh @ Gopi* (s/o Nachhattar Singh, aged 34, Village Badrukhan, District Sangrur).
- **Offence Alleged:** Murder (verify exact BNS 2023 murder section — e.g., BNS s. 103(1) — directly on the official BNS bare act; **VERIFICATION PENDING — official primary source retrieval pending**).
- **Document 1 — GD / Phone Intimation (12.10.2026 morning):** Sarpanch Harbans Singh (Village Badrukhan) phones PS Sadar Sangrur reporting that Jagtar Singh (aged ~52) is lying dead with head bleeding outside his tubewell *kotha* near the canal distributary (*sua*). SI Rajwinder Singh departs with police party.
- **Document 2 — FIR No. 184 (12.10.2026, registered 09:15 AM; spot statement recorded 08:30 AM):** Informant Kuldeep Singh (aged 28, son of deceased) alleges a 6-month dispute with neighbouring farmer Gurpreet Singh @ Gopi over watercourse (*khal*) turn and boundary (*watt*). Claims deceased went at 9:00 PM on 11.10.2026 after dinner to turn off the tubewell motor; Kuldeep followed at 9:20 PM with a torch; at 9:30 PM from 30 *karams* away on the *sua* bank, saw Gurpreet abuse and strike his father on the right side of the head with an iron rod (*saria*) in the light of an outside bulb; claims he ran home frightened without a mobile phone and told Uncle Sukhdev Singh only the next morning.
- **Document 3 — Rough Site Plan (12.10.2026, 09:45 AM):** Prepared at Kuldeep Singh's instance showing tubewell *kotha*, *sua* bank, sugarcane field (*kamad*), and witness point 30 *karams* away.
- **Document 4 — Stage 1 Audit Questions (Mock-Trial Exercise):**
  - **Prosecution Theory:** Targeted night murder motivated by 6-month *khal/watt* enmity, directly witnessed by son in bulb light, corroborated by medical head injury and prompt next-morning statement.
  - **Two Plausible Alternative Defence Theories:** (a) *Blind night murder / accidental fall* where nobody witnessed the occurrence and the son fabricated eyewitness presence after morning discovery due to pre-existing enmity; (b) *Unreliable identification* — 30 *karams* (~165 feet) at night across open fields without verified electricity, combined with unnatural 11-hour silence of a son who leaves his bleeding father all night without raising an alarm in the village.
  - **Weakest Prosecution Links:** 11-hour unexplained delay; no name in Sarpanch's initial GD call; zero independent witnesses; unverified bulb/PSPCL supply; unnatural post-event conduct; enmity as a double-edged sword.

## Maintaining a Live Trial Consistency Ledger

During a real or mock trial, maintain a running **Consistency Ledger** tracking every fact across stages:

- **Fixed Anchors:** Dates, times, distances (*karams*/feet), weather/light, phone numbers, vehicle numbers, and injury count.
- **Cross-Witness Drift Tracker:** Whenever PW-1 (complainant), PW-2 (uncle), PW-3 (doctor), and PW-4 (IO) give divergent answers on the same anchor, log both exact deposition dates and page numbers immediately so you can confront subsequent witnesses and weave the contradictions seamlessly into **BNSS s. 351** (formerly CrPC s. 313 — verify exact BNSS section on bare act) explanations and final written arguments.

## Module 1 Courtroom Vocabulary (Bilingual Quick Reference)

- **Case Theory (ਕੇਸ ਥਿਊਰੀ):** Structured factual + legal explanation of the occurrence.
- **Substantive Evidence (ਮੂਲ ਸਬੂਤ):** Evidence capable of proving a fact independently in court.
- **Corroboration (ਪੁਸ਼ਟੀ):** Independent evidence supporting an already admissible piece of evidence.
- **Contradiction (ਵਿਰੋਧਾਭਾਸ):** Direct inconsistency between a witness's court deposition and prior written statement proved under BSA s. 148.
- **Material Omission (ਮਹੱਤਵਪੂਰਨ ਭੁੱਲ):** Failure to state a vital core fact at the earliest opportunity (BNSS s. 180), surfacing as an improvement in court.
- **Site Plan Marginal Notes (ਨਕਸ਼ਾ ਮੌਕਾ ਦੇ ਹਾਸ਼ੀਏ ਵਾਲੇ ਨੋਟਸ):** Witness-supplied narrative captions on a site plan, hit by BNSS s. 181.`,

    contentPa: `> **ਖਰੜਾ — ਕਾਨੂੰਨੀ ਤਸਦੀਕ ਬਾਕੀ.** ਇਹ ਵਿੱਦਿਅਕ ਅਧਿਐਨ ਖਰੜਾ ਅਕੈਡਮੀ ਮਾਲਕ ਦੀ ਸੰਪੂਰਨ ਟ੍ਰਾਇਲ ਐਡਵੋਕੇਸੀ, ਕੰਸਿਸਟੈਂਸੀ ਲੈਜਰ ਅਤੇ ਮੌਕ-ਟ੍ਰਾਇਲ ਵਿਧੀ (File 14, ਮੋਡੀਊਲ 1) ਉੱਤੇ ਆਧਾਰਿਤ ਹੈ. ਇਹ ਕਾਨੂੰਨੀ ਸਲਾਹ ਨਹੀਂ ਹੈ ਅਤੇ ਪ੍ਰਕਾਸ਼ਨ ਲਈ ਮਨਜ਼ੂਰ ਨਹੀਂ ਹੈ.

## ਇਸ ਪਾਠ ਵਿੱਚ ਕੀ ਸ਼ਾਮਲ ਹੈ

ਪੂਰਾ ਫ਼ੌਜਦਾਰੀ ਟ੍ਰਾਇਲ ਪਹਿਲੇ ਦਿਨ ਤੋਂ ਅੰਤਿਮ ਬਹਿਸ ਤੱਕ **ਕੰਸਿਸਟੈਂਸੀ ਲੈਜਰ (Consistency Ledger)** ਬਣਾਈ ਰੱਖਣ ਅਤੇ **ਪੜਾਅ-ਵਾਰ ਮੌਕ-ਟ੍ਰਾਇਲ ਅਭਿਆਸ** ਨਾਲ ਜਿੱਤਿਆ ਜਾਂਦਾ ਹੈ.

## ਪੜਾਅ-ਵਾਰ ਕਾਲਪਨਿਕ ਕੇਸ ਫ਼ਾਈਲ — ਪੜਾਅ 1 ਪੈਕਟ (File 14)

> **FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE (ਕਾਲਪਨਿਕ ਵਿੱਦਿਅਕ ਨਮੂਨਾ · ਦਾਖ਼ਲੇ ਲਈ ਨਹੀਂ).** ਹੇਠ ਲਿਖੇ ਸਾਰੇ ਨਾਮ, ਤਾਰੀਖ਼ਾਂ ਅਤੇ ਵੇਰਵੇ ਕੇਵਲ ਮੌਕ-ਟ੍ਰਾਇਲ ਸਿਖਲਾਈ ਲਈ ਕਾਲਪਨਿਕ ਹਨ.

- **ਕੇਸ ਸਿਰਲੇਖ:** *State of Punjab vs. Gurpreet Singh @ Gopi* (ਪਿੰਡ ਬਡਰੁੱਖਾਂ, ਜ਼ਿਲ੍ਹਾ ਸੰਗਰੂਰ).
- **ਕਥਿਤ ਅਪਰਾਧ:** ਕਤਲ (BNS 2023 ਦੀ ਸਹੀ ਧਾਰਾ, ਜਿਵੇਂ ਧਾਰਾ 103(1), ਅਧਿਕਾਰਤ BNS ਬੇਅਰ ਐਕਟ ਤੋਂ ਤਸਦੀਕ ਕਰੋ — **VERIFICATION PENDING — official primary source retrieval pending**).
- **ਦਸਤਾਵੇਜ਼ 1 — GD ਇਤਲਾਹ (12.10.2026 ਸਵੇਰੇ):** ਸਰਪੰਚ ਹਰਬੰਸ ਸਿੰਘ ਫ਼ੋਨ ਤੇ ਥਾਣਾ ਸਦਰ ਸੰਗਰੂਰ ਨੂੰ ਦੱਸਦੇ ਹਨ ਕਿ ਜਗਤਾਰ ਸਿੰਘ (52 ਸਾਲ) ਦੀ ਲਾਸ਼ ਟਿਊਬਵੈੱਲ ਕੋਠੇ ਦੇ ਬਾਹਰ ਪਈ ਹੈ. SI ਰਾਜਵਿੰਦਰ ਸਿੰਘ ਪੁਲਿਸ ਪਾਰਟੀ ਸਮੇਤ ਰਵਾਨਾ ਹੁੰਦੇ ਹਨ.
- **ਦਸਤਾਵੇਜ਼ 2 — FIR ਨੰ. 184 (12.10.2026, ਸਵੇਰੇ 09:15; ਮੌਕੇ ਤੇ ਬਿਆਨ 08:30 AM):** ਪੁੱਤਰ ਕੁਲਦੀਪ ਸਿੰਘ (28 ਸਾਲ) ਖਾਲ ਦੀ ਵਾਰੀ ਅਤੇ ਵੱਟ ਦੇ 6 ਮਹੀਨੇ ਪੁਰਾਣੇ ਝਗੜੇ ਦਾ ਦੋਸ਼ ਲਾਉਂਦਾ ਹੈ. ਦਾਅਵਾ ਕਰਦਾ ਹੈ ਕਿ 11.10.2026 ਰਾਤ 9:30 ਵਜੇ ਸੂਏ ਦੀ ਪਟੜੀ ਤੋਂ 30 ਕਰਮ ਦੂਰ ਖੜ੍ਹੇ ਹੋ ਕੇ ਬਲਬ ਦੀ ਰੋਸ਼ਨੀ ਵਿੱਚ ਗੁਰਪ੍ਰੀਤ ਨੂੰ ਲੋਹੇ ਦੀ ਰਾਡ ਨਾਲ ਸਿਰ ਤੇ ਵਾਰ ਕਰਦੇ ਵੇਖਿਆ, ਡਰ ਕੇ ਪਿੰਡ ਭੱਜ ਆਇਆ, ਫ਼ੋਨ ਨਹੀਂ ਸੀ, ਅਤੇ ਸਵੇਰੇ ਚਾਚਾ ਸੁਖਦੇਵ ਸਿੰਘ ਨੂੰ ਦੱਸਿਆ.
- **ਦਸਤਾਵੇਜ਼ 3 — ਨਕਸ਼ਾ ਮੌਕਾ ਬੇ-ਪੈਮਾਨਾ (09:45 AM):** ਕੁਲਦੀਪ ਸਿੰਘ ਦੀ ਨਿਸ਼ਾਨਦੇਹੀ ਤੇ ਤਿਆਰ.
- **ਮੌਕ-ਟ੍ਰਾਇਲ ਵਿਸ਼ਲੇਸ਼ਣ:**
  - **ਇਸਤਗਾਸਾ ਥਿਊਰੀ:** ਰੰਜਿਸ਼ ਕਾਰਨ ਰਾਤ ਨੂੰ ਕਤਲ, ਪੁੱਤਰ ਵੱਲੋਂ ਅੱਖੀਂ ਵੇਖੀ ਵਾਰਦਾਤ.
  - **ਦੋ ਵਿਕਲਪਿਕ ਬਚਾਅ ਥਿਊਰੀਆਂ:** (ੳ) ਅਣਦੇਖੀ ਰਾਤ ਦੀ ਵਾਰਦਾਤ, ਸਵੇਰੇ ਲਾਸ਼ ਮਿਲਣ ਤੇ ਰੰਜਿਸ਼ ਕਾਰਨ ਪੁੱਤਰ ਨੂੰ ਝੂਠਾ ਚਸ਼ਮਦੀਦ ਬਣਾਇਆ ਗਿਆ; (ਅ) 30 ਕਰਮ ਦੂਰੀ ਤੋਂ ਹਨੇਰੇ ਵਿੱਚ ਪਛਾਣ ਅਸੰਭਵ ਅਤੇ 11 ਘੰਟੇ ਦੀ ਅਸੁਭਾਵਿਕ ਚੁੱਪ.
  - **ਸਭ ਤੋਂ ਕਮਜ਼ੋਰ ਕੜੀਆਂ:** 11 ਘੰਟੇ ਦੀ ਦੇਰੀ; ਸਰਪੰਚ ਦੀ ਪਹਿਲੀ GD ਕਾਲ ਵਿੱਚ ਨਾਮ ਨਾ ਹੋਣਾ; ਕੋਈ ਸੁਤੰਤਰ ਗਵਾਹ ਨਹੀਂ; ਬਿਜਲੀ/ਬਲਬ ਦੀ ਗ਼ੈਰ-ਤਸਦੀਕ.

## ਲਾਈਵ ਟ੍ਰਾਇਲ ਕੰਸਿਸਟੈਂਸੀ ਲੈਜਰ (Consistency Ledger)

- **ਸਥਿਰ ਨੁਕਤੇ:** ਤਾਰੀਖ਼ਾਂ, ਸਮਾਂ, ਦੂਰੀ (ਕਰਮ/ਫੁੱਟ), ਰੋਸ਼ਨੀ, ਫ਼ੋਨ ਨੰਬਰ, ਸੱਟਾਂ ਦੀ ਗਿਣਤੀ.
- **ਗਵਾਹ-ਦਰ-ਗਵਾਹ ਫ਼ਰਕ ਟਰੈਕਰ:** ਜਿਵੇਂ ਹੀ PW-1, PW-2, ਡਾਕਟਰ ਅਤੇ IO ਦੇ ਬਿਆਨਾਂ ਵਿੱਚ ਫ਼ਰਕ ਆਵੇ, ਤੁਰੰਤ ਪੰਨਾ ਨੰਬਰ ਦਰਜ ਕਰੋ ਤਾਂ ਜੋ ਅੰਤਿਮ ਲਿਖਤੀ ਬਹਿਸ ਵਿੱਚ ਵਰਤਿਆ ਜਾ ਸਕੇ.

## ਮੋਡੀਊਲ 1 ਅਦਾਲਤੀ ਸ਼ਬਦਾਵਲੀ

- **Case Theory (ਕੇਸ ਥਿਊਰੀ):** ਘਟਨਾ ਦੀ ਢਾਂਚਾਗਤ ਤੱਥ-ਅਤੇ-ਕਾਨੂੰਨ ਵਿਆਖਿਆ.
- **Substantive Evidence (ਮੂਲ ਸਬੂਤ):** ਅਦਾਲਤ ਵਿੱਚ ਸੁਤੰਤਰ ਤੌਰ ਤੇ ਤੱਥ ਸਾਬਤ ਕਰਨ ਵਾਲਾ ਸਬੂਤ.
- **Corroboration (ਪੁਸ਼ਟੀ):** ਪਹਿਲਾਂ ਤੋਂ ਸਵੀਕਾਰਯੋਗ ਸਬੂਤ ਦੀ ਸੁਤੰਤਰ ਹਮਾਇਤ.
- **Contradiction (ਵਿਰੋਧਾਭਾਸ):** BSA ਧਾਰਾ 148 ਅਧੀਨ ਸਾਬਤ ਪਿਛਲੇ ਬਿਆਨ ਨਾਲ ਸਿੱਧਾ ਟਕਰਾਅ.
- **Material Omission (ਮਹੱਤਵਪੂਰਨ ਭੁੱਲ):** BNSS ਧਾਰਾ 180 ਵਿੱਚ ਅਹਿਮ ਤੱਥ ਦਾ ਗ਼ੈਰ-ਹਾਜ਼ਰ ਹੋਣਾ.
- **Site Plan Marginal Notes (ਨਕਸ਼ਾ ਮੌਕਾ ਦੇ ਹਾਸ਼ੀਏ ਵਾਲੇ ਨੋਟਸ):** BNSS ਧਾਰਾ 181 ਅਧੀਨ ਵਰਜਿਤ ਗਵਾਹ-ਆਧਾਰਿਤ ਨੋਟਸ.`,
  },
};
