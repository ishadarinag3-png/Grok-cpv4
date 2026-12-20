/**
 * Wave 2 bilingual lesson bodies — Bail Jurisprudence, Regular & Anticipatory Bail,
 * Bonds/Sureties, Robkar Release, Special-Statute Bail & Suspension of Sentence.
 * Sources: Academy owner's Gemini File 12 (AC02.C01, AC02.C07–C10, Draft Ch. 051–056),
 * checked against official India Code BNSS 2023 / CrPC 1973 / NDPS Act 1985 texts where marked.
 * English + Punjabi (Gurmukhi) only. Strictly 0 Devanagari characters (incl. U+0964).
 */
import type { AdvancedLessonBody } from "../lesson-bodies";

export const WAVE2_BAIL_CUSTODY_BODIES: Record<string, AdvancedLessonBody> = {
  "ADV20.06": {
    editorialStage: "draft",
    contentEn: `> **Draft — Legal Verification Pending.** Educational study draft incorporating the academy owner's post-conviction bail, suspension of sentence, parole and furlough notes (File 12, AC02.C10), checked against official BNSS 2023 / CrPC 1973 texts where marked. Not legal advice and not approved for publication.

## What this lesson covers

Once a trial court convicts an accused, the presumption of innocence ends and ordinary pre-trial bail ends with it. Filing an appeal does **not** automatically stay imprisonment; the convict must obtain a specific order of **suspension of sentence and bail pending appeal**, or separately pursue statutory **parole / furlough** through prison and executive authorities.

## Suspension of Sentence Pending Appeal (BNSS s. 430; formerly CrPC s. 389 — official text checked)

- **Power of the Appellate Court (BNSS s. 430(1)):** Pending any appeal by a convicted person, the Appellate Court may, for reasons to be recorded in writing, order that the execution of the sentence or order appealed against be suspended and, if the convict is in confinement, that they be released on bail or on their own bond.
- **Public Prosecutor opportunity in serious sentences (first proviso to BNSS s. 430(1)):** Where the convict is sentenced to death, imprisonment for life, or imprisonment for a term of not less than ten years, the Appellate Court must give the Public Prosecutor an opportunity to show cause in writing against such release.
- **Interim bail by the convicting Trial Court (BNSS s. 430(3)):** Where the convicted person satisfies the convicting court that they intend to present an appeal, the Trial Court itself *shall* release the convict on bail for a period sufficient to present the appeal and obtain orders from the Appellate Court if: (a) the convict was on bail and is sentenced to imprisonment for a term not exceeding three years, or (b) the offence is bailable and the convict is on bail — unless special reasons exist for refusing bail.
- **Pending appeal != Suspension order:** Never confuse an appellate admission/notice order with suspension of sentence. Until the Appellate Court passes an express order under BNSS s. 430 and fresh appellate bail bonds are accepted, the sentence remains executable.

## Parole and Furlough (Executive / Prison Law Remedies)

Unlike judicial suspension of sentence under BNSS s. 430, **parole** and **furlough** are statutory executive/prison-administration releases governed by State prison/good-conduct legislation (in Punjab, the Punjab Good Conduct Prisoners (Temporary Release) Act and its rules — **VERIFICATION PENDING — official primary source retrieval pending** for exact current Punjab statutory provisions, eligibility periods, and District Magistrate / Superintendent powers):

- **Parole (ਪੈਰੋਲ):** Conditional temporary release granted for specific grounds (such as agricultural operations, house repair, family wedding, medical emergency, or death in the family). Whether parole period counts towards actual sentence undergone depends on the governing State statute (**VERIFICATION PENDING — official primary source retrieval pending**).
- **Furlough (ਫ਼ਰਲੋ):** Earned periodic temporary release granted to long-term prisoners who maintain good conduct in jail, aimed at maintaining family and social ties.
- **High Court writ jurisdiction:** Arbitrary or mechanical rejection of parole/furlough applications (for example citing vague "threat to peace" without supporting material) is commonly challenged before the Punjab and Haryana High Court via criminal writ petition (**VERIFICATION PENDING — official primary source retrieval pending** for specific P&H High Court authorities).

## Practitioner checklist

- Immediately upon conviction with a sentence up to 3 years (where the accused was on bail), move a written **BNSS s. 430(3)** application before the convicting court the *same day* so the client is not sent into custody while preparing the appeal.
- Attach a certified copy of the judgment and order of sentence to the appellate suspension application, along with custody certificate (if in jail) showing actual sentence undergone and jail conduct.`,

    contentPa: `> **ਖਰੜਾ — ਕਾਨੂੰਨੀ ਤਸਦੀਕ ਬਾਕੀ.** ਇਹ ਵਿੱਦਿਅਕ ਅਧਿਐਨ ਖਰੜਾ ਅਕੈਡਮੀ ਮਾਲਕ ਦੇ ਸਜ਼ਾ ਮੁਅੱਤਲੀ, ਪੈਰੋਲ ਅਤੇ ਫ਼ਰਲੋ ਵਾਲੇ ਨੋਟਸ (File 12, AC02.C10) ਅਤੇ ਅਧਿਕਾਰਤ BNSS/CrPC ਪਾਠਾਂ ਦੀ ਜਾਂਚ ਉੱਤੇ ਆਧਾਰਿਤ ਹੈ. ਇਹ ਕਾਨੂੰਨੀ ਸਲਾਹ ਨਹੀਂ ਹੈ ਅਤੇ ਪ੍ਰਕਾਸ਼ਨ ਲਈ ਮਨਜ਼ੂਰ ਨਹੀਂ ਹੈ.

## ਇਸ ਪਾਠ ਵਿੱਚ ਕੀ ਸ਼ਾਮਲ ਹੈ

ਟ੍ਰਾਇਲ ਅਦਾਲਤ ਵੱਲੋਂ ਦੋਸ਼ੀ ਠਹਿਰਾਏ ਜਾਣ (conviction) ਤੋਂ ਬਾਅਦ ਨਿਰਦੋਸ਼ਤਾ ਦੀ ਧਾਰਨਾ ਅਤੇ ਟ੍ਰਾਇਲ ਦੌਰਾਨ ਮਿਲੀ ਜ਼ਮਾਨਤ ਖ਼ਤਮ ਹੋ ਜਾਂਦੀ ਹੈ. ਕੇਵਲ ਅਪੀਲ ਦਾਇਰ ਕਰਨ ਨਾਲ ਸਜ਼ਾ ਆਪਣੇ ਆਪ ਨਹੀਂ ਰੁਕਦੀ; ਕੈਦੀ ਨੂੰ **ਸਜ਼ਾ ਮੁਅੱਤਲੀ ਅਤੇ ਅਪੀਲ ਦੌਰਾਨ ਜ਼ਮਾਨਤ (Suspension of Sentence)** ਦਾ ਵੱਖਰਾ ਹੁਕਮ ਲੈਣਾ ਪੈਂਦਾ ਹੈ.

## ਅਪੀਲ ਦੌਰਾਨ ਸਜ਼ਾ ਮੁਅੱਤਲੀ (BNSS ਧਾਰਾ 430; ਪਹਿਲਾਂ CrPC ਧਾਰਾ 389 — ਅਧਿਕਾਰਤ ਪਾਠ ਜਾਂਚਿਆ ਗਿਆ)

- **ਅਪੀਲੀ ਅਦਾਲਤ ਦੀ ਸ਼ਕਤੀ (BNSS ਧਾਰਾ 430(1)):** ਅਪੀਲ ਪੈਂਡਿੰਗ ਹੋਣ ਦੌਰਾਨ ਅਪੀਲੀ ਅਦਾਲਤ ਲਿਖਤੀ ਕਾਰਨ ਦਰਜ ਕਰਕੇ ਸਜ਼ਾ ਦੀ ਕਾਰਵਾਈ ਮੁਅੱਤਲ ਕਰ ਸਕਦੀ ਹੈ ਅਤੇ ਕੈਦੀ ਨੂੰ ਜ਼ਮਾਨਤ ਜਾਂ ਨਿੱਜੀ ਬਾਂਡ ਉੱਤੇ ਰਿਹਾਅ ਕਰ ਸਕਦੀ ਹੈ.
- **ਗੰਭੀਰ ਸਜ਼ਾ ਵਿੱਚ ਸਰਕਾਰੀ ਵਕੀਲ ਨੂੰ ਮੌਕਾ (BNSS ਧਾਰਾ 430(1) ਪਹਿਲਾ ਪ੍ਰੋਵੀਜ਼ੋ):** ਮੌਤ ਦੀ ਸਜ਼ਾ, ਉਮਰ ਕੈਦ, ਜਾਂ 10 ਸਾਲ ਜਾਂ ਵੱਧ ਕੈਦ ਦੇ ਮਾਮਲੇ ਵਿੱਚ ਸਰਕਾਰੀ ਵਕੀਲ (Public Prosecutor) ਨੂੰ ਲਿਖਤੀ ਵਿਰੋਧ ਦਰਜ ਕਰਨ ਦਾ ਮੌਕਾ ਦੇਣਾ ਲਾਜ਼ਮੀ ਹੈ.
- **ਟ੍ਰਾਇਲ ਅਦਾਲਤ ਵੱਲੋਂ ਅੰਤ੍ਰਿਮ ਜ਼ਮਾਨਤ (BNSS ਧਾਰਾ 430(3)):** ਜੇ ਦੋਸ਼ੀ ਟ੍ਰਾਇਲ ਦੌਰਾਨ ਜ਼ਮਾਨਤ ਉੱਤੇ ਸੀ ਅਤੇ ਸਜ਼ਾ 3 ਸਾਲ ਤੋਂ ਵੱਧ ਨਹੀਂ ਹੈ (ਜਾਂ ਅਪਰਾਧ ਜ਼ਮਾਨਤੀ ਹੈ), ਤਾਂ ਅਪੀਲ ਦਾਇਰ ਕਰਨ ਲਈ ਟ੍ਰਾਇਲ ਅਦਾਲਤ ਖ਼ੁਦ ਅੰਤ੍ਰਿਮ ਜ਼ਮਾਨਤ ਦਿੰਦੀ ਹੈ (ਜਦ ਤੱਕ ਖ਼ਾਸ ਕਾਰਨ ਨਾ ਹੋਣ).
- **ਅਪੀਲ ਪੈਂਡਿੰਗ != ਸਜ਼ਾ ਮੁਅੱਤਲੀ:** ਜਦ ਤੱਕ BNSS ਧਾਰਾ 430 ਅਧੀਨ ਸਪੱਸ਼ਟ ਹੁਕਮ ਪਾਸ ਹੋ ਕੇ ਨਵੇਂ ਜ਼ਮਾਨਤੀ ਬਾਂਡ ਮਨਜ਼ੂਰ ਨਾ ਹੋਣ, ਸਜ਼ਾ ਲਾਗੂ ਰਹਿੰਦੀ ਹੈ.

## ਪੈਰੋਲ ਅਤੇ ਫ਼ਰਲੋ (ਜੇਲ੍ਹ / ਕਾਰਜਕਾਰੀ ਉਪਚਾਰ)

ਪੈਰੋਲ ਅਤੇ ਫ਼ਰਲੋ ਰਾਜ ਦੇ ਜੇਲ੍ਹ / ਚੰਗੇ ਆਚਰਣ ਕਾਨੂੰਨ (ਪੰਜਾਬ ਵਿੱਚ Punjab Good Conduct Prisoners (Temporary Release) Act — **VERIFICATION PENDING — official primary source retrieval pending**) ਅਧੀਨ ਕਾਰਜਕਾਰੀ ਉਪਚਾਰ ਹਨ:

- **ਪੈਰੋਲ (Parole):** ਖ਼ਾਸ ਕਾਰਨਾਂ (ਜਿਵੇਂ ਖੇਤੀਬਾੜੀ, ਘਰ ਦੀ ਮੁਰੰਮਤ, ਪਰਿਵਾਰਕ ਵਿਆਹ, ਬਿਮਾਰੀ ਜਾਂ ਮੌਤ) ਲਈ ਸ਼ਰਤੀਆ ਅਸਥਾਈ ਰਿਹਾਈ.
- **ਫ਼ਰਲੋ (Furlough):** ਲੰਮੀ ਸਜ਼ਾ ਕੱਟ ਰਹੇ ਚੰਗੇ ਆਚਰਣ ਵਾਲੇ ਕੈਦੀਆਂ ਨੂੰ ਸਮਾਜਿਕ ਅਤੇ ਪਰਿਵਾਰਕ ਸਬੰਧ ਬਣਾਈ ਰੱਖਣ ਲਈ ਮਿਲਣ ਵਾਲੀ ਸਮੇਂ-ਸਮੇਂ ਦੀ ਛੁੱਟੀ.
- **ਹਾਈ ਕੋਰਟ ਰਿੱਟ:** ਬਿਨਾਂ ਠੋਸ ਆਧਾਰ ਦੇ ਪੈਰੋਲ/ਫ਼ਰਲੋ ਰੱਦ ਹੋਣ ਉੱਤੇ ਪੰਜਾਬ ਅਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ ਵਿੱਚ ਫ਼ੌਜਦਾਰੀ ਰਿੱਟ ਪਟੀਸ਼ਨ ਰਾਹੀਂ ਚੁਣੌਤੀ ਦਿੱਤੀ ਜਾਂਦੀ ਹੈ (**VERIFICATION PENDING — official primary source retrieval pending**).

## ਅਭਿਆਸ ਜਾਂਚ-ਸੂਚੀ

- 3 ਸਾਲ ਤੱਕ ਦੀ ਸਜ਼ਾ ਹੋਣ ਤੇ ਉਸੇ ਦਿਨ ਟ੍ਰਾਇਲ ਅਦਾਲਤ ਵਿੱਚ **BNSS ਧਾਰਾ 430(3)** ਅਧੀਨ ਲਿਖਤੀ ਅਰਜ਼ੀ ਦਿਓ.
- ਅਪੀਲੀ ਸਜ਼ਾ ਮੁਅੱਤਲੀ ਅਰਜ਼ੀ ਨਾਲ ਫ਼ੈਸਲੇ ਦੀ ਤਸਦੀਕਸ਼ੁਦਾ ਨਕਲ ਅਤੇ ਜੇਲ੍ਹ ਹਿਰਾਸਤ ਸਰਟੀਫਿਕੇਟ (custody certificate) ਜ਼ਰੂਰ ਲਗਾਓ.`,
  },

  "ADV26.01": {
    editorialStage: "draft",
    contentEn: `> **Draft — Legal Verification Pending.** Educational study draft incorporating the academy owner's bail jurisprudence, regular bail, forum selection, and special-statute bail notes (File 12, AC02.C01, AC02.C09, Draft Ch. 051–056), checked against official BNSS 2023 / CrPC 1973 / NDPS Act 1985 texts where marked. Not legal advice and not approved for publication.

## What this lesson covers

Bail jurisprudence balances **personal liberty (Article 21)** against the legitimate interests of investigation and trial attendance. This lesson covers the complete classification of bail remedies, bail in bailable offences, regular bail before Magistrate vs. Sessions Court, special-statute twin conditions, and a fictional Punjab bail drafting specimen.

## Foundations of Bail & Complete Classification of Remedies

- **Bail order != Actual release:** A bail order only grants conditional entitlement to release; actual release occurs only after bail bonds/sureties are accepted and a release warrant (*robkar*) reaches the jail.
- **Core bail remedies under BNSS 2023 (official India Code text checked):**
  - **Bail in bailable offences (BNSS s. 478; formerly CrPC s. 436):** Matter of right once the accused is prepared to furnish bail (and indigent persons unable to furnish surety within a week may be released on bond without sureties).
  - **Regular bail before Magistrate (BNSS s. 480; formerly CrPC s. 437):** Available after arrest/custody in non-bailable offences, subject to statutory restrictions (such as offences punishable with death or imprisonment for life, unless the accused falls under the statutory proviso for child, woman, or sick/infirm person).
  - **Regular bail before Sessions Court or High Court (BNSS s. 483; formerly CrPC s. 439):** Wider discretionary jurisdiction without the Magistrate's s. 480(1) bar; ordinarily approached after the Magistrate rejects bail or directly where the offence is exclusively Sessions-triable or punishable with life/death.
  - **Anticipatory bail (BNSS s. 482; formerly CrPC s. 438):** Pre-arrest protection from Sessions Court or High Court.
  - **Default / statutory bail (BNSS s. 187; formerly CrPC s. 167(2)):** Indefeasible statutory right if investigation is not completed within 60/90 days (or extended special-statute period).
  - **Undertrial maximum detention bail (BNSS s. 479; formerly CrPC s. 436A):** Statutory release rule where an undertrial has undergone one-half of the maximum imprisonment (and one-third for eligible first-time offenders under BNSS s. 479(1) first proviso — verify exact statutory exclusions on the bare act).
  - **Post-conviction suspension of sentence (BNSS s. 430; formerly CrPC s. 389).**

## Choosing the Right Forum: Magistrate (s. 480) vs. Sessions Court (s. 483)

- **Approach the Area Magistrate (BNSS s. 480) first** when the offence is Magistrate-triable and not punishable with death or life imprisonment (or when invoking the s. 480 proviso for a woman/sick/infirm accused).
- **Approach the Sessions Court (BNSS s. 483)** after the Magistrate's dismissal order (annexing a certified copy of the Magistrate's rejection order) or directly in Sessions-triable / death-or-life-punishable offences where the Magistrate lacks jurisdiction under s. 480(1)(i).
- **Case-law research leads (from File 12 bail digest — secondary citations):** Landmark arrest and bail classification guidelines such as *Satender Kumar Antil v. CBI*, *Arnesh Kumar v. State of Bihar*, and *Sanjay Chandra v. CBI* are widely cited on "bail is the rule, jail is the exception" and notice-before-arrest compliance — **VERIFICATION PENDING — official primary source retrieval pending** (retrieve and verify exact official Supreme Court PDFs/paragraphs before citing in court).

## Bail under Special Statutes & Article 21 Balance (AC02.C09)

Special statutes impose strict statutory embargoes ("twin conditions") that displace ordinary BNSS s. 480/483 discretion:

- **NDPS Act, 1985 — s. 37 (official text checked):** For offences under ss. 19, 24, 27A and offences involving **commercial quantity**, no bail unless: (1) Public Prosecutor is given an opportunity to oppose, and (2) the Court is satisfied there are reasonable grounds for believing the accused is **not guilty** and **not likely to commit any offence while on bail**.
- **PMLA (s. 45), UAPA (s. 43D(5)), and Juvenile Justice Act (s. 12 — bail as rule for child in conflict with law unless statutory exceptions apply):** Each has distinct statutory thresholds and appellate forums (**VERIFICATION PENDING — official primary source retrieval pending** for exact current statutory text and Supreme Court constitutional rulings balancing prolonged undertrial incarceration under Article 21 against statutory twin conditions).

## Fictional Regular Bail Application Skeleton (Sessions Court)

> **FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE.** All names, FIR numbers, dates, and court details are fictional training material only.

- **Court heading:** In the Court of the Learned Sessions Judge, Sangrur (Punjab).
- **Title:** Regular Bail Application under Section 483 of BNSS, 2023 on behalf of *Manjit Singh* (fictional accused), aged 31 years, s/o *Sukhchain Singh*, r/o Village Lehra, District Sangrur (in judicial custody since 02.09.2026) in FIR No. 219 dated 01.09.2026, PS Lehra, District Sangrur.
- **Core structured grounds to verify against the actual file:**
  - False implication / delay in FIR without plausible explanation.
  - Exact custody duration (date of arrest, completion of police remand, no further custodial interrogation needed).
  - Investigation status (whether challan under BNSS s. 193 is presented; whether recovery is already effected).
  - Clean antecedents / roots in society / readiness to furnish local solvent surety and abide by all conditions.
  - Parity with co-accused already granted bail (if applicable, annex certified order).
  - Mandatory disclosure of earlier bail applications filed/decided before Magistrate, Sessions, or High Court (**PENDING LOCAL VERIFICATION** — verify exact Punjab Sessions Court affidavit/certificate format).`,

    contentPa: `> **ਖਰੜਾ — ਕਾਨੂੰਨੀ ਤਸਦੀਕ ਬਾਕੀ.** ਇਹ ਵਿੱਦਿਅਕ ਅਧਿਐਨ ਖਰੜਾ ਅਕੈਡਮੀ ਮਾਲਕ ਦੇ ਜ਼ਮਾਨਤ ਸਿਧਾਂਤ, ਰੈਗੂਲਰ ਜ਼ਮਾਨਤ ਅਤੇ ਵਿਸ਼ੇਸ਼-ਕਾਨੂੰਨ ਜ਼ਮਾਨਤ ਨੋਟਸ (File 12, AC02.C01, AC02.C09, Draft Ch. 051–056) ਅਤੇ ਅਧਿਕਾਰਤ BNSS/CrPC/NDPS ਪਾਠਾਂ ਦੀ ਜਾਂਚ ਉੱਤੇ ਆਧਾਰਿਤ ਹੈ. ਇਹ ਕਾਨੂੰਨੀ ਸਲਾਹ ਨਹੀਂ ਹੈ ਅਤੇ ਪ੍ਰਕਾਸ਼ਨ ਲਈ ਮਨਜ਼ੂਰ ਨਹੀਂ ਹੈ.

## ਇਸ ਪਾਠ ਵਿੱਚ ਕੀ ਸ਼ਾਮਲ ਹੈ

ਜ਼ਮਾਨਤ ਦਾ ਸਿਧਾਂਤ **ਨਿੱਜੀ ਆਜ਼ਾਦੀ (ਧਾਰਾ 21 ਸੰਵਿਧਾਨ)** ਅਤੇ ਤਫ਼ਤੀਸ਼ ਤੇ ਟ੍ਰਾਇਲ ਵਿੱਚ ਹਾਜ਼ਰੀ ਦੇ ਹਿੱਤਾਂ ਵਿਚਕਾਰ ਸੰਤੁਲਨ ਬਣਾਉਂਦਾ ਹੈ.

## ਜ਼ਮਾਨਤ ਦੇ ਬੁਨਿਆਦੀ ਸਿਧਾਂਤ ਅਤੇ ਉਪਚਾਰਾਂ ਦਾ ਵਰਗੀਕਰਨ

- **ਜ਼ਮਾਨਤ ਹੁਕਮ != ਅਸਲ ਰਿਹਾਈ:** ਜ਼ਮਾਨਤ ਹੁਕਮ ਕੇਵਲ ਸ਼ਰਤੀਆ ਅਧਿਕਾਰ ਦਿੰਦਾ ਹੈ; ਅਸਲ ਰਿਹਾਈ ਜ਼ਮਾਨਤੀ ਬਾਂਡ ਮਨਜ਼ੂਰ ਹੋਣ ਅਤੇ ਰੋਬਕਾਰ (robkar) ਜੇਲ੍ਹ ਪਹੁੰਚਣ ਤੋਂ ਬਾਅਦ ਹੀ ਹੁੰਦੀ ਹੈ.
- **BNSS 2023 ਅਧੀਨ ਮੁੱਖ ਜ਼ਮਾਨਤ ਉਪਚਾਰ (ਅਧਿਕਾਰਤ ਪਾਠ ਜਾਂਚਿਆ ਗਿਆ):**
  - **ਜ਼ਮਾਨਤੀ ਅਪਰਾਧ ਵਿੱਚ ਜ਼ਮਾਨਤ (BNSS ਧਾਰਾ 478; ਪਹਿਲਾਂ CrPC ਧਾਰਾ 436):** ਇਹ ਕਾਨੂੰਨੀ ਅਧਿਕਾਰ ਹੈ.
  - **ਮੈਜਿਸਟ੍ਰੇਟ ਕੋਲ ਰੈਗੂਲਰ ਜ਼ਮਾਨਤ (BNSS ਧਾਰਾ 480; ਪਹਿਲਾਂ CrPC ਧਾਰਾ 437):** ਗ਼ੈਰ-ਜ਼ਮਾਨਤੀ ਅਪਰਾਧ ਵਿੱਚ ਗ੍ਰਿਫ਼ਤਾਰੀ ਤੋਂ ਬਾਅਦ, ਕਾਨੂੰਨੀ ਪਾਬੰਦੀਆਂ ਅਤੇ ਪ੍ਰੋਵੀਜ਼ੋ (ਔਰਤ, ਬੱਚਾ, ਬਿਮਾਰ/ਕਮਜ਼ੋਰ) ਅਧੀਨ.
  - **ਸੈਸ਼ਨ ਕੋਰਟ ਜਾਂ ਹਾਈ ਕੋਰਟ ਕੋਲ ਰੈਗੂਲਰ ਜ਼ਮਾਨਤ (BNSS ਧਾਰਾ 483; ਪਹਿਲਾਂ CrPC ਧਾਰਾ 439):** ਵਧੇਰੇ ਵਿਆਪਕ ਅਧਿਕਾਰ ਖੇਤਰ.
  - **ਅਗਾਊਂ ਜ਼ਮਾਨਤ (BNSS ਧਾਰਾ 482; ਪਹਿਲਾਂ CrPC ਧਾਰਾ 438).**
  - **ਡਿਫ਼ਾਲਟ ਜ਼ਮਾਨਤ (BNSS ਧਾਰਾ 187; ਪਹਿਲਾਂ CrPC ਧਾਰਾ 167(2)):** 60/90 ਦਿਨਾਂ ਵਿੱਚ ਚਲਾਨ ਪੇਸ਼ ਨਾ ਹੋਣ ਤੇ ਅਟੁੱਟ ਅਧਿਕਾਰ.
  - **ਅੰਡਰਟ੍ਰਾਇਲ ਵੱਧ ਤੋਂ ਵੱਧ ਹਿਰਾਸਤ ਜ਼ਮਾਨਤ (BNSS ਧਾਰਾ 479; ਪਹਿਲਾਂ CrPC ਧਾਰਾ 436A):** ਪਹਿਲੀ ਵਾਰ ਦੇ ਯੋਗ ਮੁਲਜ਼ਮ ਲਈ ਇੱਕ-ਤਿਹਾਈ ਅਤੇ ਆਮ ਅੰਡਰਟ੍ਰਾਇਲ ਲਈ ਅੱਧੀ ਸਜ਼ਾ ਪੂਰੀ ਹੋਣ ਤੇ (ਬੇਅਰ ਐਕਟ ਤੋਂ ਅਪਵਾਦ ਜਾਂਚੋ).
  - **ਸਜ਼ਾ ਮੁਅੱਤਲੀ (BNSS ਧਾਰਾ 430).**

## ਸਹੀ ਅਦਾਲਤ ਦੀ ਚੋਣ: ਮੈਜਿਸਟ੍ਰੇਟ (ਧਾਰਾ 480) ਬਨਾਮ ਸੈਸ਼ਨ (ਧਾਰਾ 483)

- ਮੈਜਿਸਟ੍ਰੇਟ-ਟ੍ਰਾਇਲਯੋਗ ਕੇਸਾਂ ਵਿੱਚ ਪਹਿਲਾਂ **ਇਲਾਕਾ ਮੈਜਿਸਟ੍ਰੇਟ (BNSS ਧਾਰਾ 480)** ਕੋਲ ਅਰਜ਼ੀ ਲਗਾਓ.
- ਮੈਜਿਸਟ੍ਰੇਟ ਵੱਲੋਂ ਖ਼ਾਰਜ ਹੋਣ ਤੋਂ ਬਾਅਦ (ਤਸਦੀਕਸ਼ੁਦਾ ਨਕਲ ਸਮੇਤ) ਜਾਂ ਸੈਸ਼ਨ-ਟ੍ਰਾਇਲਯੋਗ / ਉਮਰ ਕੈਦ / ਮੌਤ ਦੀ ਸਜ਼ਾ ਵਾਲੇ ਕੇਸਾਂ ਵਿੱਚ **ਸੈਸ਼ਨ ਅਦਾਲਤ (BNSS ਧਾਰਾ 483)** ਵਿੱਚ ਜਾਓ.
- **ਕੇਸ-ਲਾਅ ਖੋਜ ਨੁਕਤੇ:** *Satender Kumar Antil v. CBI*, *Arnesh Kumar v. State of Bihar*, *Sanjay Chandra v. CBI* — **VERIFICATION PENDING — official primary source retrieval pending** (ਅਦਾਲਤ ਵਿੱਚ ਹਵਾਲਾ ਦੇਣ ਤੋਂ ਪਹਿਲਾਂ ਅਧਿਕਾਰਤ ਸੁਪਰੀਮ ਕੋਰਟ PDF ਤੋਂ ਤਸਦੀਕ ਕਰੋ).

## ਵਿਸ਼ੇਸ਼ ਕਾਨੂੰਨਾਂ ਅਧੀਨ ਜ਼ਮਾਨਤ

- **NDPS ਐਕਟ ਧਾਰਾ 37 (ਅਧਿਕਾਰਤ ਪਾਠ ਜਾਂਚਿਆ ਗਿਆ):** ਵਪਾਰਕ ਮਾਤਰਾ ਵਿੱਚ ਸਰਕਾਰੀ ਵਕੀਲ ਨੂੰ ਮੌਕਾ ਅਤੇ ਦੋਹਰੀਆਂ ਸ਼ਰਤਾਂ (twin conditions — ਦੋਸ਼ੀ ਨਾ ਹੋਣ ਦੇ ਵਾਜਬ ਆਧਾਰ ਅਤੇ ਭਵਿੱਖ ਵਿੱਚ ਅਪਰਾਧ ਨਾ ਕਰਨ ਦੀ ਸੰਭਾਵਨਾ) ਲਾਜ਼ਮੀ ਹਨ.
- **PMLA (ਧਾਰਾ 45), UAPA (ਧਾਰਾ 43D(5)), ਅਤੇ JJ ਐਕਟ (ਧਾਰਾ 12):** ਹਰ ਕਾਨੂੰਨ ਦੀਆਂ ਵੱਖਰੀਆਂ ਸ਼ਰਤਾਂ ਹਨ (**VERIFICATION PENDING — official primary source retrieval pending** — ਲੰਮੀ ਹਿਰਾਸਤ ਵਿੱਚ ਧਾਰਾ 21 ਦੇ ਸੰਤੁਲਨ ਬਾਰੇ ਅਧਿਕਾਰਤ ਫ਼ੈਸਲੇ ਤਸਦੀਕ ਕਰੋ).

## ਕਾਲਪਨਿਕ ਰੈਗੂਲਰ ਜ਼ਮਾਨਤ ਅਰਜ਼ੀ ਢਾਂਚਾ (ਸੈਸ਼ਨ ਅਦਾਲਤ)

> **FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE (ਕਾਲਪਨਿਕ ਵਿੱਦਿਅਕ ਨਮੂਨਾ · ਦਾਖ਼ਲੇ ਲਈ ਨਹੀਂ).**

- **ਅਦਾਲਤ:** ਮਾਨਯੋਗ ਸੈਸ਼ਨ ਜੱਜ, ਸੰਗਰੂਰ (ਪੰਜਾਬ).
- **ਸਿਰਲੇਖ:** BNSS 2023 ਦੀ ਧਾਰਾ 483 ਅਧੀਨ ਰੈਗੂਲਰ ਜ਼ਮਾਨਤ ਅਰਜ਼ੀ — ਕਾਲਪਨਿਕ ਮੁਲਜ਼ਮ *ਮਨਜੀਤ ਸਿੰਘ* (FIR No. 219/2026, PS Lehra).
- **ਮੁੱਖ ਆਧਾਰ:** FIR ਵਿੱਚ ਬੇਵਜ੍ਹਾ ਦੇਰੀ, ਹਿਰਾਸਤ ਦੀ ਮਿਆਦ ਅਤੇ ਪੁਲਿਸ ਰਿਮਾਂਡ ਦੀ ਲੋੜ ਨਾ ਹੋਣਾ, ਚਲਾਨ/ਬਰਾਮਦਗੀ ਦੀ ਸਥਿਤੀ, ਸਾਫ਼ ਪਿਛੋਕੜ ਅਤੇ ਸਥਾਨਕ ਜ਼ਮਾਨਤੀ ਦੇਣ ਦੀ ਤਿਆਰੀ, ਸਹਿ-ਮੁਲਜ਼ਮ ਨਾਲ ਸਮਾਨਤਾ (parity), ਅਤੇ ਪਿਛਲੀਆਂ ਜ਼ਮਾਨਤ ਅਰਜ਼ੀਆਂ ਦਾ ਲਾਜ਼ਮੀ ਵੇਰਵਾ (**PENDING LOCAL VERIFICATION**).`,
  },

  "ADV26.02": {
    editorialStage: "draft",
    contentEn: `> **Draft — Legal Verification Pending.** Educational study draft incorporating the academy owner's anticipatory bail, transit anticipatory bail, and blanket bail notes (File 12, AC02.C08), checked against official BNSS 2023 / CrPC 1973 texts where marked. Not legal advice and not approved for publication.

## What this lesson covers

Pre-arrest protection under **BNSS s. 482** (formerly CrPC s. 438) shields a person from unnecessary custodial humiliation where accusations appear motivated, civil in character, or do not require custodial interrogation. This lesson also clarifies **interim protection**, **transit anticipatory bail**, and why courts refuse **blanket bail**.

## Statutory Framework — BNSS s. 482 (official India Code text checked; formerly CrPC s. 438)

- **Who may apply & where:** Any person having *reason to believe* that they may be arrested on an accusation of having committed a **non-bailable offence** may apply to the **High Court** or the **Court of Session** for a direction that, in the event of arrest, they shall be released on bail.
- **Key statutory factors (BNSS s. 482(1)):** Nature and gravity of the accusation; antecedents of the applicant (including prior conviction for a cognizable offence); possibility of the applicant fleeing from justice; and whether the accusation appears made with the object of injuring or humiliating the applicant by having them arrested.
- **Standard statutory conditions (BNSS s. 482(2)):** Making oneself available for police interrogation as required; not directly or indirectly inducing, threatening, or promising any person acquainted with the facts; not leaving India without previous court permission; and any other condition imposed under BNSS s. 480(3).
- **Statutory exclusions (BNSS s. 482(4)):** Check express statutory bars (including specified grave offences under BNSS s. 482(4) and special-statute bars such as SC/ST (Prevention of Atrocities) Act s. 18 — **VERIFICATION PENDING — official primary source retrieval pending** for exact bar scope and prima-facie exception).

## Interim Protection ("Join Investigation" Order)

- In Punjab Sessions Courts and the Punjab and Haryana High Court, courts frequently grant **interim anticipatory bail** directing the applicant to join investigation before the IO on a fixed date and furnish interim bail bonds to the satisfaction of the arresting officer, before deciding whether to make the order absolute (**PENDING LOCAL VERIFICATION** — verify current local Sessions / High Court roster practice).
- **Golden rule:** If your client gets interim protection to join investigation, ensure they physically appear before the IO with a written joining application and obtain a signed/stamped acknowledgement or record proof of joining, so the police cannot falsely claim non-cooperation on the next date.

## Transit Anticipatory Bail (Inter-State FIR Protection)

- **What it is:** Temporary, time-bound pre-arrest protection sought from a High Court or Sessions Court *where the applicant resides or carries on business*, when an FIR is registered in a *different State*, solely to enable the applicant to travel safely and approach the competent court having territorial jurisdiction over the FIR.
- **Limits:** Transit protection is limited in duration, requires full disclosure of the out-of-state FIR/notice, and does not replace a full anticipatory bail hearing before the jurisdictional court (**VERIFICATION PENDING — official primary source retrieval pending** for Supreme Court authority governing inter-State transit anticipatory bail, e.g. *Priya Indoria v. State of Karnataka*).

## Why "Blanket Bail" Is Ordinarily Refused

- **Blanket bail** means a sweeping order restraining police from arresting a person in *any unspecified future offence or unknown FIR*.
- Courts ordinarily refuse blanket orders because s. 482 requires concrete, verifiable facts showing reasonable apprehension of arrest on a *specific accusation* (landmark constitutional-bench principles such as *Gurbaksh Singh Sibbia* and *Sushila Aggarwal* — **VERIFICATION PENDING — official primary source retrieval pending**). In exceptional cases where a person faces real apprehension without knowing the exact FIR number, courts may at most consider narrow notice-of-arrest directions if justified by concrete material.`,

    contentPa: `> **ਖਰੜਾ — ਕਾਨੂੰਨੀ ਤਸਦੀਕ ਬਾਕੀ.** ਇਹ ਵਿੱਦਿਅਕ ਅਧਿਐਨ ਖਰੜਾ ਅਕੈਡਮੀ ਮਾਲਕ ਦੇ ਅਗਾਊਂ ਜ਼ਮਾਨਤ, ਟਰਾਂਜ਼ਿਟ ਜ਼ਮਾਨਤ ਅਤੇ ਬਲੈਂਕਟ ਜ਼ਮਾਨਤ ਨੋਟਸ (File 12, AC02.C08) ਅਤੇ ਅਧਿਕਾਰਤ BNSS/CrPC ਪਾਠਾਂ ਦੀ ਜਾਂਚ ਉੱਤੇ ਆਧਾਰਿਤ ਹੈ. ਇਹ ਕਾਨੂੰਨੀ ਸਲਾਹ ਨਹੀਂ ਹੈ ਅਤੇ ਪ੍ਰਕਾਸ਼ਨ ਲਈ ਮਨਜ਼ੂਰ ਨਹੀਂ ਹੈ.

## ਇਸ ਪਾਠ ਵਿੱਚ ਕੀ ਸ਼ਾਮਲ ਹੈ

**BNSS ਧਾਰਾ 482** (ਪਹਿਲਾਂ CrPC ਧਾਰਾ 438) ਅਧੀਨ ਗ੍ਰਿਫ਼ਤਾਰੀ ਤੋਂ ਪਹਿਲਾਂ ਸੁਰੱਖਿਆ (Anticipatory Bail) ਵਿਅਕਤੀ ਨੂੰ ਬੇਲੋੜੀ ਹਿਰਾਸਤ ਅਤੇ ਬੇਇੱਜ਼ਤੀ ਤੋਂ ਬਚਾਉਂਦੀ ਹੈ. ਇਸ ਪਾਠ ਵਿੱਚ ਅੰਤ੍ਰਿਮ ਸੁਰੱਖਿਆ, ਟਰਾਂਜ਼ਿਟ ਅਗਾਊਂ ਜ਼ਮਾਨਤ ਅਤੇ ਬਲੈਂਕਟ ਜ਼ਮਾਨਤ ਦੀਆਂ ਸੀਮਾਵਾਂ ਵੀ ਸ਼ਾਮਲ ਹਨ.

## ਕਾਨੂੰਨੀ ਢਾਂਚਾ — BNSS ਧਾਰਾ 482 (ਅਧਿਕਾਰਤ ਪਾਠ ਜਾਂਚਿਆ ਗਿਆ; ਪਹਿਲਾਂ CrPC ਧਾਰਾ 438)

- **ਕੌਣ ਅਤੇ ਕਿੱਥੇ ਅਰਜ਼ੀ ਦੇ ਸਕਦਾ ਹੈ:** ਜਿਸ ਵਿਅਕਤੀ ਕੋਲ ਇਹ ਮੰਨਣ ਦਾ ਵਾਜਬ ਕਾਰਨ ਹੋਵੇ ਕਿ ਉਸ ਨੂੰ ਕਿਸੇ **ਗ਼ੈਰ-ਜ਼ਮਾਨਤੀ ਅਪਰਾਧ** ਦੇ ਦੋਸ਼ ਵਿੱਚ ਗ੍ਰਿਫ਼ਤਾਰ ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ, ਉਹ **ਸੈਸ਼ਨ ਅਦਾਲਤ** ਜਾਂ **ਹਾਈ ਕੋਰਟ** ਵਿੱਚ ਅਰਜ਼ੀ ਦੇ ਸਕਦਾ ਹੈ.
- **ਮੁੱਖ ਵਿਚਾਰਨਯੋਗ ਨੁਕਤੇ (BNSS ਧਾਰਾ 482(1)):** ਦੋਸ਼ ਦੀ ਗੰਭੀਰਤਾ, ਅਰਜ਼ੀਕਰਤਾ ਦਾ ਪਿਛੋਕੜ, ਫ਼ਰਾਰ ਹੋਣ ਦੀ ਸੰਭਾਵਨਾ, ਅਤੇ ਕੀ ਦੋਸ਼ ਕੇਵਲ ਅਪਮਾਨਿਤ ਕਰਨ ਲਈ ਲਗਾਇਆ ਗਿਆ ਹੈ.
- **ਆਮ ਸ਼ਰਤਾਂ (BNSS ਧਾਰਾ 482(2)):** ਪੁਲਿਸ ਤਫ਼ਤੀਸ਼ ਵਿੱਚ ਸ਼ਾਮਲ ਹੋਣਾ, ਗਵਾਹਾਂ ਨੂੰ ਪ੍ਰਭਾਵਿਤ ਨਾ ਕਰਨਾ, ਅਦਾਲਤ ਦੀ ਇਜਾਜ਼ਤ ਬਿਨਾਂ ਦੇਸ਼ ਨਾ ਛੱਡਣਾ.
- **ਕਾਨੂੰਨੀ ਪਾਬੰਦੀਆਂ (BNSS ਧਾਰਾ 482(4)):** ਖ਼ਾਸ ਗੰਭੀਰ ਅਪਰਾਧਾਂ ਅਤੇ SC/ST ਐਕਟ ਧਾਰਾ 18 ਵਰਗੇ ਵਿਸ਼ੇਸ਼ ਕਾਨੂੰਨਾਂ ਦੀਆਂ ਪਾਬੰਦੀਆਂ ਜ਼ਰੂਰ ਜਾਂਚੋ (**VERIFICATION PENDING — official primary source retrieval pending**).

## ਅੰਤ੍ਰਿਮ ਸੁਰੱਖਿਆ ("ਤਫ਼ਤੀਸ਼ ਵਿੱਚ ਸ਼ਾਮਲ ਹੋਣ" ਦਾ ਹੁਕਮ)

- ਪੰਜਾਬ ਦੀਆਂ ਸੈਸ਼ਨ ਅਦਾਲਤਾਂ ਅਤੇ ਹਾਈ ਕੋਰਟ ਵਿੱਚ ਅਕਸਰ ਪਹਿਲਾਂ **ਅੰਤ੍ਰਿਮ ਅਗਾਊਂ ਜ਼ਮਾਨਤ (Interim Protection)** ਦਿੱਤੀ ਜਾਂਦੀ ਹੈ ਤਾਂ ਜੋ ਅਰਜ਼ੀਕਰਤਾ IO ਕੋਲ ਤਫ਼ਤੀਸ਼ ਵਿੱਚ ਸ਼ਾਮਲ ਹੋਵੇ (**PENDING LOCAL VERIFICATION**).
- **ਸੁਨਹਿਰੀ ਨਿਯਮ:** ਤਫ਼ਤੀਸ਼ ਵਿੱਚ ਸ਼ਾਮਲ ਹੋਣ ਸਮੇਂ ਲਿਖਤੀ ਦਰਖ਼ਾਸਤ ਦੇ ਕੇ IO ਤੋਂ ਰਸੀਦ/ਦਸਤਖ਼ਤ ਲਓ ਤਾਂ ਜੋ ਅਗਲੀ ਤਾਰੀਖ਼ ਤੇ ਅਸਹਿਯੋਗ ਦਾ ਗ਼ਲਤ ਦੋਸ਼ ਨਾ ਲੱਗੇ.

## ਟਰਾਂਜ਼ਿਟ ਅਗਾਊਂ ਜ਼ਮਾਨਤ (Transit Anticipatory Bail)

- ਜਦੋਂ FIR ਕਿਸੇ **ਹੋਰ ਰਾਜ** ਵਿੱਚ ਦਰਜ ਹੋਵੇ, ਤਾਂ ਅਰਜ਼ੀਕਰਤਾ ਦੇ ਨਿਵਾਸ ਵਾਲੇ ਰਾਜ ਦੀ ਸੈਸ਼ਨ ਜਾਂ ਹਾਈ ਕੋਰਟ ਸੀਮਤ ਸਮੇਂ ਲਈ ਅਸਥਾਈ ਸੁਰੱਖਿਆ ਦੇ ਸਕਦੀ ਹੈ ਤਾਂ ਜੋ ਉਹ ਸੁਰੱਖਿਅਤ ਢੰਗ ਨਾਲ ਸਬੰਧਤ ਰਾਜ ਦੀ ਸਮਰੱਥ ਅਦਾਲਤ ਵਿੱਚ ਪਹੁੰਚ ਸਕੇ (**VERIFICATION PENDING — official primary source retrieval pending** — *Priya Indoria* ਆਦਿ ਅਧਿਕਾਰਤ ਫ਼ੈਸਲੇ ਤਸਦੀਕ ਕਰੋ).

## "ਬਲੈਂਕਟ ਬੇਲ" (Blanket Bail) ਕਿਉਂ ਨਹੀਂ ਮਿਲਦੀ

- ਕਿਸੇ ਅਣਪਛਾਤੇ ਭਵਿੱਖੀ ਅਪਰਾਧ ਜਾਂ ਅਣਜਾਣ FIR ਵਿਰੁੱਧ ਖੁੱਲ੍ਹਾ ਸੁਰੱਖਿਆ ਹੁਕਮ (blanket bail) ਆਮ ਤੌਰ ਤੇ ਨਹੀਂ ਦਿੱਤਾ ਜਾਂਦਾ, ਕਿਉਂਕਿ ਧਾਰਾ 482 ਲਈ ਕਿਸੇ **ਨਿਸ਼ਚਿਤ ਦੋਸ਼** ਉੱਤੇ ਗ੍ਰਿਫ਼ਤਾਰੀ ਦੇ ਵਾਜਬ ਡਰ ਦੇ ਠੋਸ ਤੱਥ ਜ਼ਰੂਰੀ ਹਨ (*Gurbaksh Singh Sibbia* ਅਤੇ *Sushila Aggarwal* — **VERIFICATION PENDING — official primary source retrieval pending**).`,
  },

  "ADV28.03": {
    editorialStage: "draft",
    contentEn: `> **Draft — Legal Verification Pending.** Educational study draft incorporating the academy owner's bail-bond, surety verification, and forfeiture notes (File 12, AC02.C01 & AC02.C07), checked against official BNSS 2023 / CrPC 1973 texts where marked. Not legal advice and not approved for publication.

## What this lesson covers

Winning a bail argument is only half the work. The accused stays in jail until the **personal bond and surety bond** are properly executed, verified, and accepted by the competent court.

## Statutory Bond & Surety Framework (BNSS ss. 484–486 & 491 — official India Code text checked)

- **Amount of bond (BNSS s. 484; formerly CrPC s. 440):** The bond amount must be fixed with due regard to the circumstances of the case and **shall not be excessive**. The High Court or Sessions Court may reduce an excessive bond fixed by a police officer or Magistrate.
- **Bond of accused and sureties (BNSS s. 485; formerly CrPC s. 441):** Before any person is released on bail or on their own bond, a bond for the sum fixed by the Court is executed by the accused (personal bond / *muchalka*) and, when released on bail, by one or more sufficient sureties conditioned that the accused shall attend at the time and place mentioned in the bond.
- **Declaration by sureties (BNSS s. 486; formerly CrPC s. 441A):** Every person standing surety **must declare before the Court the number of persons to whom they have stood surety** including the accused, giving all relevant particulars — this statutory affidavit is specifically designed to detect and block professional sureties.
- **Forfeiture of bond (BNSS s. 491; formerly CrPC s. 446):** If the accused defaults in appearance and the bond is proved forfeited, the Court records grounds of proof and calls upon the accused/surety to pay the penalty or show cause why it should not be paid; the Court retains discretion to remit part of the penalty for recorded reasons.

## Practical Surety Document Packet in Punjab Courts

When presenting bail bonds before the Area Magistrate / Trial Court (or Duty Magistrate) pursuant to a Sessions or High Court bail order (**PENDING LOCAL VERIFICATION** — verify exact local scrutiny requirements at the Ahlmad desk):

- **Certified / attested copy of the bail order:** Read the exact bond amount, number of sureties (one or two, local or solvent), and any special condition (such as passport surrender).
- **Solvency / property proof of surety:** Latest *Jamabandi / Fard* (land revenue record showing clear, unencumbered share exceeding the bond amount), registered sale deed, vehicle RC, or bank FDR as accepted by the Court.
- **Identity proof:** Original + self-attested copy of Aadhaar / Voter ID of the surety.
- **BNSS s. 486 Affidavit:** Sworn declaration that the surety is not a professional surety and disclosing any other pending suretyships.
- **Identifier (ਪਛਾਣਕਰਤਾ):** Typically the village *Lambardar*, *Sarpanch*, or Municipal Councillor identifying the surety with their own ID (**PENDING LOCAL VERIFICATION**).
- **Ahlmad & Reader check:** The Ahlmad checks FIR number, sections, bond amount, accused/surety names, and prepares the bail bond entry before placing the file before the Presiding Officer for acceptance.`,

    contentPa: `> **ਖਰੜਾ — ਕਾਨੂੰਨੀ ਤਸਦੀਕ ਬਾਕੀ.** ਇਹ ਵਿੱਦਿਅਕ ਅਧਿਐਨ ਖਰੜਾ ਅਕੈਡਮੀ ਮਾਲਕ ਦੇ ਜ਼ਮਾਨਤੀ ਬਾਂਡ, ਜ਼ਮਾਨਤੀ ਤਸਦੀਕ ਅਤੇ ਜ਼ਬਤੀ ਵਾਲੇ ਨੋਟਸ (File 12, AC02.C01 ਅਤੇ AC02.C07) ਅਤੇ ਅਧਿਕਾਰਤ BNSS/CrPC ਪਾਠਾਂ ਦੀ ਜਾਂਚ ਉੱਤੇ ਆਧਾਰਿਤ ਹੈ. ਇਹ ਕਾਨੂੰਨੀ ਸਲਾਹ ਨਹੀਂ ਹੈ ਅਤੇ ਪ੍ਰਕਾਸ਼ਨ ਲਈ ਮਨਜ਼ੂਰ ਨਹੀਂ ਹੈ.

## ਇਸ ਪਾਠ ਵਿੱਚ ਕੀ ਸ਼ਾਮਲ ਹੈ

ਜ਼ਮਾਨਤ ਬਹਿਸ ਜਿੱਤਣਾ ਕੇਵਲ ਅੱਧਾ ਕੰਮ ਹੈ. ਜਦ ਤੱਕ **ਨਿੱਜੀ ਬਾਂਡ (ਮੁਚੱਲਕਾ) ਅਤੇ ਜ਼ਮਾਨਤੀ ਬਾਂਡ (Surety Bond)** ਸਹੀ ਢੰਗ ਨਾਲ ਭਰ ਕੇ, ਤਸਦੀਕ ਕਰਵਾ ਕੇ ਅਦਾਲਤ ਤੋਂ ਮਨਜ਼ੂਰ ਨਾ ਕਰਵਾਏ ਜਾਣ, ਮੁਲਜ਼ਮ ਜੇਲ੍ਹ ਵਿੱਚ ਹੀ ਰਹਿੰਦਾ ਹੈ.

## ਕਾਨੂੰਨੀ ਢਾਂਚਾ (BNSS ਧਾਰਾਵਾਂ 484–486 ਅਤੇ 491 — ਅਧਿਕਾਰਤ ਪਾਠ ਜਾਂਚਿਆ ਗਿਆ)

- **ਬਾਂਡ ਦੀ ਰਕਮ (BNSS ਧਾਰਾ 484; ਪਹਿਲਾਂ CrPC ਧਾਰਾ 440):** ਬਾਂਡ ਦੀ ਰਕਮ ਕੇਸ ਦੇ ਹਾਲਾਤਾਂ ਅਨੁਸਾਰ ਹੋਣੀ ਚਾਹੀਦੀ ਹੈ ਅਤੇ **ਬੇਲੋੜੀ ਵੱਧ (excessive) ਨਹੀਂ ਹੋਣੀ ਚਾਹੀਦੀ**.
- **ਮੁਲਜ਼ਮ ਅਤੇ ਜ਼ਮਾਨਤੀ ਦਾ ਬਾਂਡ (BNSS ਧਾਰਾ 485; ਪਹਿਲਾਂ CrPC ਧਾਰਾ 441):** ਰਿਹਾਈ ਤੋਂ ਪਹਿਲਾਂ ਮੁਲਜ਼ਮ ਵੱਲੋਂ ਨਿੱਜੀ ਬਾਂਡ ਅਤੇ ਇੱਕ ਜਾਂ ਵੱਧ ਯੋਗ ਜ਼ਮਾਨਤੀਆਂ ਵੱਲੋਂ ਬਾਂਡ ਭਰਿਆ ਜਾਂਦਾ ਹੈ ਕਿ ਮੁਲਜ਼ਮ ਹਰ ਪੇਸ਼ੀ ਤੇ ਹਾਜ਼ਰ ਰਹੇਗਾ.
- **ਜ਼ਮਾਨਤੀ ਦਾ ਹਲਫ਼ੀਆ ਬਿਆਨ (BNSS ਧਾਰਾ 486; ਪਹਿਲਾਂ CrPC ਧਾਰਾ 441A):** ਹਰ ਜ਼ਮਾਨਤੀ ਨੇ ਅਦਾਲਤ ਸਾਹਮਣੇ ਲਿਖਤੀ ਘੋਸ਼ਣਾ ਕਰਨੀ ਹੁੰਦੀ ਹੈ ਕਿ ਉਹ ਕਿੰਨੇ ਵਿਅਕਤੀਆਂ ਦਾ ਜ਼ਮਾਨਤੀ ਬਣਿਆ ਹੋਇਆ ਹੈ — ਇਹ ਪੇਸ਼ੇਵਰ ਜ਼ਮਾਨਤੀਆਂ (professional sureties) ਨੂੰ ਰੋਕਣ ਲਈ ਹੈ.
- **ਬਾਂਡ ਦੀ ਜ਼ਬਤੀ (BNSS ਧਾਰਾ 491; ਪਹਿਲਾਂ CrPC ਧਾਰਾ 446):** ਮੁਲਜ਼ਮ ਦੇ ਗ਼ੈਰ-ਹਾਜ਼ਰ ਹੋਣ ਤੇ ਬਾਂਡ ਜ਼ਬਤ (forfeit) ਹੋਣ ਉਪਰੰਤ ਅਦਾਲਤ ਜ਼ਮਾਨਤੀ ਨੂੰ ਕਾਰਨ-ਦੱਸੋ ਨੋਟਿਸ ਜਾਰੀ ਕਰਦੀ ਹੈ.

## ਪੰਜਾਬ ਦੀਆਂ ਅਦਾਲਤਾਂ ਵਿੱਚ ਜ਼ਮਾਨਤੀ ਦਸਤਾਵੇਜ਼ ਪੈਕਟ

(**PENDING LOCAL VERIFICATION** — ਅਹਿਲਮਦ ਡੈਸਕ ਤੋਂ ਸਥਾਨਕ ਜਾਂਚ-ਨਿਯਮ ਜ਼ਰੂਰ ਪੁਸ਼ਟੀ ਕਰੋ):

- **ਜ਼ਮਾਨਤ ਹੁਕਮ ਦੀ ਤਸਦੀਕਸ਼ੁਦਾ / ਡਾਊਨਲੋਡ ਕਾਪੀ:** ਬਾਂਡ ਦੀ ਰਕਮ, ਜ਼ਮਾਨਤੀਆਂ ਦੀ ਗਿਣਤੀ ਅਤੇ ਖ਼ਾਸ ਸ਼ਰਤਾਂ (ਜਿਵੇਂ ਪਾਸਪੋਰਟ ਜਮ੍ਹਾਂ ਕਰਵਾਉਣਾ) ਧਿਆਨ ਨਾਲ ਪੜ੍ਹੋ.
- **ਜਾਇਦਾਦ ਦਾ ਸਬੂਤ:** ਜ਼ਮੀਨ ਦੀ ਤਾਜ਼ਾ ਜਮ੍ਹਾਂਬੰਦੀ / ਫ਼ਰਦ (ਬਿਨਾਂ ਕਰਜ਼ਾ/ਰਹਿਣ), ਰਜਿਸਟਰੀ, ਗੱਡੀ ਦੀ RC ਜਾਂ ਬੈਂਕ FD (ਅਦਾਲਤ ਦੀ ਸੰਤੁਸ਼ਟੀ ਅਨੁਸਾਰ).
- **ਪਛਾਣ ਪੱਤਰ:** ਜ਼ਮਾਨਤੀ ਦਾ ਅਸਲ ਆਧਾਰ / ਵੋਟਰ ਕਾਰਡ ਅਤੇ ਫ਼ੋਟੋਕਾਪੀ.
- **BNSS ਧਾਰਾ 486 ਹਲਫ਼ੀਆ ਬਿਆਨ:** ਕਿ ਜ਼ਮਾਨਤੀ ਪੇਸ਼ੇਵਰ ਜ਼ਮਾਨਤੀ ਨਹੀਂ ਹੈ.
- **ਪਛਾਣਕਰਤਾ (Identifier):** ਆਮ ਤੌਰ ਤੇ ਪਿੰਡ ਦਾ ਲੰਬੜਦਾਰ, ਸਰਪੰਚ ਜਾਂ ਮਿਊਂਸਪਲ ਕੌਂਸਲਰ (**PENDING LOCAL VERIFICATION**).
- **ਅਹਿਲਮਦ ਅਤੇ ਰੀਡਰ ਦੀ ਜਾਂਚ:** ਅਹਿਲਮਦ FIR ਨੰਬਰ, ਧਾਰਾਵਾਂ, ਰਕਮ ਅਤੇ ਨਾਮ ਚੈੱਕ ਕਰਕੇ ਫ਼ਾਈਲ ਜੱਜ ਸਾਹਮਣੇ ਮਨਜ਼ੂਰੀ ਲਈ ਪੇਸ਼ ਕਰਦਾ ਹੈ.`,
  },

  "ADV28.08": {
    editorialStage: "draft",
    contentEn: `> **Draft — Legal Verification Pending.** Educational study draft incorporating the academy owner's robkar, release warrant, and bail-cancellation notes (File 12, AC02.C07), checked against official BNSS 2023 / CrPC 1973 texts where marked. Not legal advice and not approved for publication.

## What this lesson covers

Once the Presiding Officer signs the order accepting bail bonds, the legal bridge between the courtroom and the prison gate is the **Release Warrant / Robkar (ਰੋਬਕਾਰ / ਰਿਹਾਈ ਪਰਵਾਨਾ)**. This lesson traces the exact release workflow under **BNSS s. 487** and explains what triggers **cancellation of bail** after release.

## Discharge from Custody — BNSS s. 487 (official India Code text checked; formerly CrPC s. 442)

- **Immediate issue of release order (BNSS s. 487(1)):** As soon as the bond or bail bond has been executed and accepted, the person for whose appearance it was executed shall be released; and when the person is in jail, the Court admitting them to bail **shall issue an order of release (robkar)** to the officer in charge of the jail, who on receipt of the order shall release them.
- **Other-custody caveat (BNSS s. 487(2)):** Nothing in s. 487 requires release of a person who is liable to be detained for **some other matter** (for example, another pending FIR, production warrant, or unserved conviction). Always check whether the client has any other pending case or warrant before promising same-evening release.

## Step-by-Step Robkar Workflow to the Jail Gate

(**PENDING LOCAL VERIFICATION** — exact dispatch timing, e-Prison / FASTER electronic transmission, and dasti/messenger rules vary by district and jail):

- **Step 1 — Acceptance Order:** Presiding Officer verifies surety identity/solvency and signs the bail-bond acceptance zimni order.
- **Step 2 — Preparation of Robkar:** The Ahlmad prepares the signed and sealed Release Warrant (*robkar*) containing exact prisoner name, parentage, FIR No., Police Station, Sections, Court name, and direction to release "if not required in any other case."
- **Step 3 — Accuracy Audit before Dispatch:** Personally verify every letter of the accused's name, father's name, FIR number, and **every single section** on the robkar. Even a single missing or mistyped section (for example omitting an added section) causes the Jail Superintendent to return the robkar unexecuted, costing another night in custody.
- **Step 4 — Transmission to Jail:** Delivered through official court dispatch/Naib Court or authorised electronic channel (e.g. FASTER / official court email where implemented — **PENDING LOCAL VERIFICATION**).
- **Step 5 — Jail Gate Verification:** Jail authorities check the prisoner's custody warrant against the robkar, confirm no other detention warrant exists, obtain thumb/signature on personal bond (if sent for jail execution), and release the prisoner.

## Post-Release Bail Cancellation Triggers (BNSS ss. 480(5) & 483(2) — official text checked)

Rejection of bail and **cancellation of bail** already granted stand on very different legal footings. Cancellation requires cogent, supervening circumstances or demonstration of a perverse/illegal bail order, such as:

- Misuse of liberty by intimidating or tampering with prosecution witnesses or destroying evidence.
- Committing a fresh similar offence while on bail.
- Deliberately absconding or repeatedly violating bail conditions (such as leaving India without permission or skipping trial dates).
- Suppression of material facts (such as criminal antecedents or earlier rejected bail orders) when obtaining bail (**VERIFICATION PENDING — official primary source retrieval pending** for Supreme Court cancellation authorities such as *Dolat Ram* and *Deepak Yadav*).`,

    contentPa: `> **ਖਰੜਾ — ਕਾਨੂੰਨੀ ਤਸਦੀਕ ਬਾਕੀ.** ਇਹ ਵਿੱਦਿਅਕ ਅਧਿਐਨ ਖਰੜਾ ਅਕੈਡਮੀ ਮਾਲਕ ਦੇ ਰੋਬਕਾਰ, ਰਿਹਾਈ ਪਰਵਾਨਾ ਅਤੇ ਜ਼ਮਾਨਤ ਰੱਦ ਕਰਨ ਵਾਲੇ ਨੋਟਸ (File 12, AC02.C07) ਅਤੇ ਅਧਿਕਾਰਤ BNSS/CrPC ਪਾਠਾਂ ਦੀ ਜਾਂਚ ਉੱਤੇ ਆਧਾਰਿਤ ਹੈ. ਇਹ ਕਾਨੂੰਨੀ ਸਲਾਹ ਨਹੀਂ ਹੈ ਅਤੇ ਪ੍ਰਕਾਸ਼ਨ ਲਈ ਮਨਜ਼ੂਰ ਨਹੀਂ ਹੈ.

## ਇਸ ਪਾਠ ਵਿੱਚ ਕੀ ਸ਼ਾਮਲ ਹੈ

ਜੱਜ ਵੱਲੋਂ ਜ਼ਮਾਨਤੀ ਬਾਂਡ ਮਨਜ਼ੂਰ ਕਰਨ ਤੋਂ ਬਾਅਦ ਅਦਾਲਤ ਅਤੇ ਜੇਲ੍ਹ ਦੇ ਗੇਟ ਵਿਚਕਾਰ ਕਾਨੂੰਨੀ ਪੁਲ **ਰੋਬਕਾਰ / ਰਿਹਾਈ ਪਰਵਾਨਾ (Release Warrant / Robkar)** ਹੁੰਦਾ ਹੈ.

## ਹਿਰਾਸਤ ਤੋਂ ਰਿਹਾਈ — BNSS ਧਾਰਾ 487 (ਅਧਿਕਾਰਤ ਪਾਠ ਜਾਂਚਿਆ ਗਿਆ; ਪਹਿਲਾਂ CrPC ਧਾਰਾ 442)

- **ਰਿਹਾਈ ਹੁਕਮ ਜਾਰੀ ਕਰਨਾ (BNSS ਧਾਰਾ 487(1)):** ਜਿਵੇਂ ਹੀ ਬਾਂਡ ਭਰ ਕੇ ਮਨਜ਼ੂਰ ਹੋ ਜਾਂਦਾ ਹੈ, ਜੇ ਮੁਲਜ਼ਮ ਜੇਲ੍ਹ ਵਿੱਚ ਹੋਵੇ ਤਾਂ ਅਦਾਲਤ ਜੇਲ੍ਹ ਅਧਿਕਾਰੀ ਨੂੰ **ਰਿਹਾਈ ਹੁਕਮ (ਰੋਬਕਾਰ)** ਭੇਜਦੀ ਹੈ ਅਤੇ ਜੇਲ੍ਹ ਅਧਿਕਾਰੀ ਉਸ ਨੂੰ ਰਿਹਾਅ ਕਰਦਾ ਹੈ.
- **ਹੋਰ ਕੇਸ ਵਿੱਚ ਹਿਰਾਸਤ ਦੀ ਸ਼ਰਤ (BNSS ਧਾਰਾ 487(2)):** ਜੇ ਮੁਲਜ਼ਮ ਕਿਸੇ **ਹੋਰ ਮਾਮਲੇ** (ਹੋਰ FIR, ਪ੍ਰੋਡਕਸ਼ਨ ਵਾਰੰਟ ਜਾਂ ਸਜ਼ਾ) ਵਿੱਚ ਲੋੜੀਂਦਾ ਹੋਵੇ, ਤਾਂ ਰਿਹਾਈ ਨਹੀਂ ਹੁੰਦੀ.

## ਰੋਬਕਾਰ ਤੋਂ ਜੇਲ੍ਹ ਰਿਹਾਈ ਤੱਕ ਦੇ ਪੰਜ ਪੜਾਅ

(**PENDING LOCAL VERIFICATION** — ਡਿਸਪੈਚ ਸਮਾਂ ਅਤੇ ਈ-ਪ੍ਰਿਜ਼ਨ / FASTER ਪ੍ਰਣਾਲੀ ਜ਼ਿਲ੍ਹੇ ਅਨੁਸਾਰ ਜਾਂਚੋ):

- **ਪੜਾਅ 1 — ਬਾਂਡ ਮਨਜ਼ੂਰੀ:** ਜੱਜ ਜ਼ਮਾਨਤੀ ਦੀ ਪਛਾਣ/ਜਾਇਦਾਦ ਜਾਂਚ ਕੇ ਬਾਂਡ ਮਨਜ਼ੂਰੀ ਦਾ ਜ਼ਿਮਨੀ ਹੁਕਮ ਦਸਤਖ਼ਤ ਕਰਦੇ ਹਨ.
- **ਪੜਾਅ 2 — ਰੋਬਕਾਰ ਤਿਆਰੀ:** ਅਹਿਲਮਦ ਦਸਤਖ਼ਤ ਤੇ ਮੋਹਰ ਸਮੇਤ ਰੋਬਕਾਰ ਤਿਆਰ ਕਰਦਾ ਹੈ ("ਜੇ ਕਿਸੇ ਹੋਰ ਕੇਸ ਵਿੱਚ ਲੋੜੀਂਦਾ ਨਾ ਹੋਵੇ ਤਾਂ ਰਿਹਾਅ ਕੀਤਾ ਜਾਵੇ").
- **ਪੜਾਅ 3 — ਸ਼ੁੱਧਤਾ ਜਾਂਚ:** ਮੁਲਜ਼ਮ ਦਾ ਨਾਮ, ਪਿਤਾ ਦਾ ਨਾਮ, FIR ਨੰਬਰ ਅਤੇ **ਹਰ ਇੱਕ ਧਾਰਾ** ਖ਼ੁਦ ਮਿਲਾਓ — ਇੱਕ ਵੀ ਧਾਰਾ ਛੁੱਟਣ ਨਾਲ ਜੇਲ੍ਹ ਸੁਪਰਡੈਂਟ ਰੋਬਕਾਰ ਵਾਪਸ ਮੋੜ ਦਿੰਦਾ ਹੈ.
- **ਪੜਾਅ 4 — ਜੇਲ੍ਹ ਨੂੰ ਭੇਜਣਾ:** ਅਧਿਕਾਰਤ ਅਦਾਲਤੀ ਡਿਸਪੈਚ / ਨਾਇਬ ਕੋਰਟ ਜਾਂ ਅਧਿਕਾਰਤ ਇਲੈਕਟ੍ਰਾਨਿਕ ਚੈਨਲ ਰਾਹੀਂ (**PENDING LOCAL VERIFICATION**).
- **ਪੜਾਅ 5 — ਜੇਲ੍ਹ ਗੇਟ ਤਸਦੀਕ:** ਜੇਲ੍ਹ ਪ੍ਰਸ਼ਾਸਨ ਵਾਰੰਟ ਮਿਲਾ ਕੇ ਅਤੇ ਕੋਈ ਹੋਰ ਕੇਸ ਨਾ ਹੋਣ ਦੀ ਪੁਸ਼ਟੀ ਕਰਕੇ ਰਿਹਾਈ ਕਰਦਾ ਹੈ.

## ਜ਼ਮਾਨਤ ਰੱਦ ਹੋਣ (Cancellation of Bail) ਦੇ ਮੁੱਖ ਕਾਰਨ (BNSS ਧਾਰਾਵਾਂ 480(5), 483(2))

- ਗਵਾਹਾਂ ਨੂੰ ਧਮਕਾਉਣਾ ਜਾਂ ਸਬੂਤਾਂ ਨਾਲ ਛੇੜਛਾੜ ਕਰਨਾ.
- ਜ਼ਮਾਨਤ ਤੇ ਰਹਿੰਦਿਆਂ ਮੁੜ ਅਪਰਾਧ ਕਰਨਾ.
- ਜਾਣਬੁੱਝ ਕੇ ਪੇਸ਼ੀਆਂ ਤੋਂ ਗ਼ੈਰ-ਹਾਜ਼ਰ ਰਹਿਣਾ ਜਾਂ ਸ਼ਰਤਾਂ ਤੋੜਨਾ.
- ਜ਼ਮਾਨਤ ਲੈਂਦੇ ਸਮੇਂ ਪਿਛਲੇ ਕੇਸਾਂ ਜਾਂ ਖ਼ਾਰਜ ਹੋਈਆਂ ਅਰਜ਼ੀਆਂ ਦੇ ਤੱਥ ਛੁਪਾਉਣਾ (**VERIFICATION PENDING — official primary source retrieval pending**).`,
  },
};
