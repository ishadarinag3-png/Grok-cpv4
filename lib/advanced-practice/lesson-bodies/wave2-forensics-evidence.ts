/**
 * Wave 2 bilingual lesson bodies — Scientific Investigation, Forensics (Ballistics, DNA, Profiling)
 * & Electronic/Telecom Evidence (CDR/IPDR, s. 94 BNSS, BSA s. 63).
 * Sources: Academy owner's Gemini File 12 forensics & scientific-investigation add-ons,
 * checked against official India Code BNSS 2023 / BSA 2023 / CrPC 1973 texts where marked.
 * English + Punjabi (Gurmukhi) only. Strictly 0 Devanagari characters (incl. U+0964).
 */
import type { AdvancedLessonBody } from "../lesson-bodies";

export const WAVE2_FORENSICS_EVIDENCE_BODIES: Record<string, AdvancedLessonBody> = {
  "ADV25.07": {
    editorialStage: "draft",
    contentEn: `> **Draft — Legal Verification Pending.** Educational study draft incorporating the academy owner's scientific-investigation and forensics notes (File 12, ballistics / DNA / forensic add-ons), checked against official BNSS 2023 / BSA 2023 / CrPC 1973 texts where marked. Not legal advice and not approved for publication.

## What this lesson covers

Modern criminal trials in Punjab increasingly turn on **ballistics reports**, **DNA profiling**, and other forensic opinions from the **State Forensic Science Laboratory (FSL), SAS Nagar (Mohali)** or Regional FSLs. An advocate must separate genuinely admissible scientific proof from untested investigative tools such as criminal profiling.

## Statutory Admissibility of Forensic & Expert Reports (official India Code texts checked)

- **Opinions of experts (BSA s. 39; formerly IEA s. 45):** When the Court has to form an opinion upon a point of science, art, identity of handwriting or finger impressions, or electronic evidence, opinions of persons specially skilled are relevant facts. Expert opinion is generally corroborative and advisory, not automatically conclusive.
- **Reports of Government scientific experts (BNSS s. 329; formerly CrPC s. 293):** Any document purporting to be a report under the hand of a listed Government scientific expert (such as Chemical Examiner, Chief Controller of Explosives, Director/Deputy Director/Assistant Director of a Central or State Forensic Science Laboratory, Serologist) upon any matter duly submitted for examination may be used as evidence without automatically calling the author, **but** the Court may (and on application of either party, ought to consider) summoning and examining the expert as to the subject-matter of the report.

## State FSL Mohali Ballistics Workflow & Defence Audit Points

In Punjab firearm cases (Arms Act / murder / attempt to murder), seized weapons, spent cartridges, bullets, and gunshot-residue (GSR) swabs are typically forwarded to **State FSL, Phase-IV, SAS Nagar (Mohali)** (**PENDING LOCAL VERIFICATION** — confirm current Regional FSL territorial allocation and laboratory receipt procedures):

- **Link-chain audit:** Check whether the *malkhana* entry (Register No. 19), Road Certificate (RC), sample seal impression, and FSL receipt date match without unexplained delay.
- **Test-firing & striation comparison:** Verify whether the ballistic expert actually test-fired the recovered firearm, matched firing-pin/breech-face/rifling marks under a comparison microscope, and confirmed whether the weapon was in working order (crucial under Arms Act prosecutions).
- **Seal integrity:** If the parcel seal was broken, illegible, or did not match the specimen seal sent with the docket, the forensic linkage collapses.

## DNA Profiling & DNA Data Bank Status

- **DNA profiling (STR analysis):** Compares short tandem repeat loci from biological exhibits (blood, semen, hair root, tissue) against reference blood samples of accused/victim/relatives. Always audit: (1) lawful collection and consent/magistrate procedure for reference samples, (2) contamination prevention (dry storage, sterile swabs, no plastic-bag fungal degradation), (3) continuous chain of custody from hospital/spot to FSL, and (4) complete electropherogram/allele table rather than a bare one-line conclusion (**VERIFICATION PENDING — official primary source retrieval pending** for Supreme Court DNA chain-of-custody authorities).
- **DNA Data Bank status in India:** Note that while the DNA Technology (Use and Application) Regulation Bill was previously introduced in Parliament, it was withdrawn in 2023 and India does **not** currently have a standalone statutory national DNA Data Bank Act on the lines of CODIS (**VERIFICATION PENDING — official primary source retrieval pending** — verify current legislative status and rules under the Criminal Procedure (Identification) Act, 2022 before making any courtroom assertion).

## Investigative Tools vs. Admissible Evidence (Criminal Profiling / BEA)

- Techniques discussed in comparative policing literature (such as FBI/CBI **Behavioural Evidence Analysis (BEA)** or offender profiling) are **investigative leads**, not substantive evidence of guilt under BSA 2023.
- Similarly, narco-analysis, polygraph, and brain-mapping tests cannot be involuntarily administered and their results are not substantive evidence of guilt (**VERIFICATION PENDING — official primary source retrieval pending** for *Selvi v. State of Karnataka* constitutional limits).`,

    contentPa: `> **ਖਰੜਾ — ਕਾਨੂੰਨੀ ਤਸਦੀਕ ਬਾਕੀ.** ਇਹ ਵਿੱਦਿਅਕ ਅਧਿਐਨ ਖਰੜਾ ਅਕੈਡਮੀ ਮਾਲਕ ਦੇ ਵਿਗਿਆਨਕ ਤਫ਼ਤੀਸ਼ ਅਤੇ ਫ਼ੋਰੈਂਸਿਕ ਨੋਟਸ (File 12, ਬੈਲਿਸਟਿਕਸ / DNA / ਪ੍ਰੋਫ਼ਾਈਲਿੰਗ) ਅਤੇ ਅਧਿਕਾਰਤ BNSS/BSA/CrPC ਪਾਠਾਂ ਦੀ ਜਾਂਚ ਉੱਤੇ ਆਧਾਰਿਤ ਹੈ. ਇਹ ਕਾਨੂੰਨੀ ਸਲਾਹ ਨਹੀਂ ਹੈ ਅਤੇ ਪ੍ਰਕਾਸ਼ਨ ਲਈ ਮਨਜ਼ੂਰ ਨਹੀਂ ਹੈ.

## ਇਸ ਪਾਠ ਵਿੱਚ ਕੀ ਸ਼ਾਮਲ ਹੈ

ਪੰਜਾਬ ਦੇ ਫ਼ੌਜਦਾਰੀ ਟ੍ਰਾਇਲਾਂ ਵਿੱਚ **ਸਟੇਟ FSL ਮੋਹਾਲੀ** ਦੀਆਂ **ਬੈਲਿਸਟਿਕਸ ਰਿਪੋਰਟਾਂ** ਅਤੇ **DNA ਪ੍ਰੋਫ਼ਾਈਲਿੰਗ** ਫ਼ੈਸਲਾਕੁੰਨ ਭੂਮਿਕਾ ਨਿਭਾਉਂਦੀਆਂ ਹਨ. ਵਕੀਲ ਨੂੰ ਸਵੀਕਾਰਯੋਗ ਵਿਗਿਆਨਕ ਸਬੂਤ ਅਤੇ ਕੇਵਲ ਤਫ਼ਤੀਸ਼ੀ ਔਜ਼ਾਰਾਂ (ਜਿਵੇਂ criminal profiling) ਵਿਚਕਾਰ ਫ਼ਰਕ ਸਮਝਣਾ ਜ਼ਰੂਰੀ ਹੈ.

## ਫ਼ੋਰੈਂਸਿਕ ਰਿਪੋਰਟਾਂ ਦੀ ਕਾਨੂੰਨੀ ਸਵੀਕਾਰਯੋਗਤਾ (ਅਧਿਕਾਰਤ ਪਾਠ ਜਾਂਚੇ ਗਏ)

- **ਮਾਹਿਰਾਂ ਦੀ ਰਾਏ (BSA ਧਾਰਾ 39; ਪਹਿਲਾਂ IEA ਧਾਰਾ 45):** ਵਿਗਿਆਨ, ਹੱਥ-ਲਿਖਤ, ਉਂਗਲਾਂ ਦੇ ਨਿਸ਼ਾਨ ਜਾਂ ਇਲੈਕਟ੍ਰਾਨਿਕ ਸਬੂਤ ਬਾਰੇ ਮਾਹਿਰ ਦੀ ਰਾਏ ਪ੍ਰਸੰਗਿਕ ਤੱਥ ਹੈ, ਪਰ ਇਹ ਆਮ ਤੌਰ ਤੇ ਸਹਾਇਕ (corroborative) ਹੁੰਦੀ ਹੈ.
- **ਸਰਕਾਰੀ ਵਿਗਿਆਨਕ ਮਾਹਿਰਾਂ ਦੀਆਂ ਰਿਪੋਰਟਾਂ (BNSS ਧਾਰਾ 329; ਪਹਿਲਾਂ CrPC ਧਾਰਾ 293):** ਨਿਰਧਾਰਤ ਸਰਕਾਰੀ FSL ਅਧਿਕਾਰੀ ਦੀ ਰਿਪੋਰਟ ਬਿਨਾਂ ਗਵਾਹੀ ਦੇ ਸਬੂਤ ਵਿੱਚ ਵਰਤੀ ਜਾ ਸਕਦੀ ਹੈ, ਪਰ ਅਦਾਲਤ (ਜਾਂ ਧਿਰ ਦੀ ਅਰਜ਼ੀ ਤੇ) ਮਾਹਿਰ ਨੂੰ ਜਿਰ੍ਹਾ ਲਈ ਤਲਬ ਕਰ ਸਕਦੀ ਹੈ.

## ਸਟੇਟ FSL ਮੋਹਾਲੀ ਬੈਲਿਸਟਿਕਸ ਅਤੇ ਬਚਾਅ ਆਡਿਟ ਨੁਕਤੇ

(**PENDING LOCAL VERIFICATION** — ਮੌਜੂਦਾ ਖੇਤਰੀ FSL ਵੰਡ ਅਤੇ ਰਸੀਦ ਪ੍ਰਕਿਰਿਆ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ):

- **ਚੇਨ-ਆਫ਼-ਕਸਟਡੀ:** ਮਾਲਖ਼ਾਨਾ ਰਜਿਸਟਰ ਨੰ. 19, ਰੋਡ ਸਰਟੀਫਿਕੇਟ (RC), ਨਮੂਨਾ ਮੋਹਰ ਅਤੇ FSL ਪ੍ਰਾਪਤੀ ਤਾਰੀਖ਼ ਵਿੱਚ ਕੋਈ ਬੇਵਜ੍ਹਾ ਦੇਰੀ ਜਾਂ ਫ਼ਰਕ ਨਾ ਹੋਵੇ.
- **ਟੈਸਟ-ਫ਼ਾਇਰਿੰਗ ਅਤੇ ਨਿਸ਼ਾਨ ਮਿਲਾਣ:** ਜਾਂਚੋ ਕਿ ਮਾਹਿਰ ਨੇ ਹਥਿਆਰ ਚਾਲੂ ਹਾਲਤ ਵਿੱਚ ਹੋਣ ਦੀ ਪੁਸ਼ਟੀ ਕੀਤੀ ਅਤੇ ਖ਼ੋਲ/ਗੋਲੀ ਦੇ ਨਿਸ਼ਾਨ ਤੁਲਨਾ ਮਾਈਕ੍ਰੋਸਕੋਪ ਹੇਠ ਮਿਲਾਏ.
- **ਮੋਹਰ ਦੀ ਸੁਰੱਖਿਆ:** ਜੇ ਪਾਰਸਲ ਦੀ ਮੋਹਰ ਟੁੱਟੀ ਜਾਂ ਅਸਪਸ਼ਟ ਹੋਵੇ, ਤਾਂ ਫ਼ੋਰੈਂਸਿਕ ਲਿੰਕ ਕਮਜ਼ੋਰ ਪੈ ਜਾਂਦਾ ਹੈ.

## DNA ਪ੍ਰੋਫ਼ਾਈਲਿੰਗ ਅਤੇ DNA ਡਾਟਾ ਬੈਂਕ ਸਥਿਤੀ

- **DNA ਪ੍ਰੋਫ਼ਾਈਲਿੰਗ:** ਜੈਵਿਕ ਨਮੂਨਿਆਂ (ਖੂਨ, ਵੀਰਜ, ਵਾਲਾਂ ਦੀ ਜੜ੍ਹ) ਦਾ ਮਿਲਾਣ ਕਰਨ ਸਮੇਂ ਕਾਨੂੰਨੀ ਨਮੂਨਾ-ਸੰਗ੍ਰਹਿ, ਗੰਦਗੀ ਤੋਂ ਬਚਾਅ, ਨਿਰੰਤਰ ਚੇਨ-ਆਫ਼-ਕਸਟਡੀ ਅਤੇ ਪੂਰੀ ਅਲੀਲ ਸਾਰਣੀ (allele table) ਦੀ ਜਾਂਚ ਕਰੋ (**VERIFICATION PENDING — official primary source retrieval pending**).
- **DNA ਡਾਟਾ ਬੈਂਕ ਸਥਿਤੀ:** ਭਾਰਤ ਵਿੱਚ ਹਾਲੇ CODIS ਵਰਗਾ ਵੱਖਰਾ ਕਾਨੂੰਨੀ ਰਾਸ਼ਟਰੀ DNA ਡਾਟਾ ਬੈਂਕ ਐਕਟ ਲਾਗੂ ਨਹੀਂ ਹੈ (DNA ਰੈਗੂਲੇਸ਼ਨ ਬਿੱਲ 2023 ਵਿੱਚ ਵਾਪਸ ਲਿਆ ਗਿਆ ਸੀ — ਅਦਾਲਤ ਵਿੱਚ ਕਹਿਣ ਤੋਂ ਪਹਿਲਾਂ ਮੌਜੂਦਾ ਕਾਨੂੰਨੀ ਸਥਿਤੀ ਅਤੇ Criminal Procedure (Identification) Act, 2022 ਦੇ ਨਿਯਮ ਤਸਦੀਕ ਕਰੋ — **VERIFICATION PENDING — official primary source retrieval pending**).

## ਤਫ਼ਤੀਸ਼ੀ ਔਜ਼ਾਰ ਬਨਾਮ ਸਬੂਤ (Criminal Profiling / BEA)

- CBI/FBI ਵੱਲੋਂ ਵਰਤੇ ਜਾਣ ਵਾਲੇ **Behavioural Evidence Analysis (BEA)** ਜਾਂ ਅਪਰਾਧੀ ਪ੍ਰੋਫ਼ਾਈਲਿੰਗ ਕੇਵਲ ਤਫ਼ਤੀਸ਼ੀ ਦਿਸ਼ਾ-ਨਿਰਦੇਸ਼ ਹਨ, BSA 2023 ਅਧੀਨ ਦੋਸ਼ ਸਾਬਤ ਕਰਨ ਵਾਲੇ ਸਬੂਤ ਨਹੀਂ.
- ਨਾਰਕੋ-ਐਨਾਲਿਸਿਸ, ਪੌਲੀਗ੍ਰਾਫ਼ ਅਤੇ ਬ੍ਰੇਨ-ਮੈਪਿੰਗ ਜ਼ਬਰਦਸਤੀ ਨਹੀਂ ਕੀਤੇ ਜਾ ਸਕਦੇ (**VERIFICATION PENDING — official primary source retrieval pending** — *Selvi v. State of Karnataka* ਤਸਦੀਕ ਕਰੋ).`,
  },

  "ADV29.04": {
    editorialStage: "draft",
    contentEn: `> **Draft — Legal Verification Pending.** Educational study draft incorporating the academy owner's telecom tracking, CDR/IPDR preservation, and electronic-evidence compliance notes (File 12, forensics & BSA compliance add-ons), checked against official India Code BNSS 2023 / BSA 2023 / CrPC 1973 texts where marked. Not legal advice and not approved for publication.

## What this lesson covers

Call Detail Records (**CDR**), tower-dump location logs, Internet Protocol Detail Records (**IPDR**), CCTV footage, and mobile extractions decide alibi, presence at the scene, and false-implication defences. Because telecom operators overwrite data after fixed retention windows, **timely preservation under BNSS s. 94** and **strict certificate compliance under BSA s. 63** are non-negotiable.

## Preserving CDR / IPDR & Telecom Records Before Overwrite

- **Why speed matters:** Telecom service providers (TSPs) and ISPs retain CDR, tower location, and IPDR logs only for statutory licensing periods (often cited in practice as 1 to 2 years under DoT licence conditions — **VERIFICATION PENDING — official primary source retrieval pending** for exact current DoT retention circular). Waiting until trial means the defence's best alibi or police-location proof is permanently purged.
- **Defence application under BNSS s. 94 (official India Code text checked; formerly CrPC s. 91):** Where a client claims false implication (for example, alleging they were picked up hours earlier or were 30 km away, or that the police raiding party's phones were never at the alleged recovery spot), move an immediate application before the Area Magistrate / Trial Court under **BNSS s. 94** seeking preservation and production of:
  - CDR and **Cell-ID / Tower Location Chart** (with azimuth/sector direction) of the accused, complainant, and/or police officers for the narrow relevant date/time window.
  - **IPDR** (timestamped IP assignment, destination port/session metadata) in cyber, extortion, or online-fraud allegations.
  - **CCTV / toll-plaza FASTag / GPS logs** of police vehicles or nearby cameras (which often overwrite within 7 to 30 days).
- **Privacy & relevance filter:** Draft s. 94 applications narrowly (exact mobile numbers, specific 24–48 hour window, and direct nexus to the defence of false implication/alibi) so the court does not dismiss it as a roving or privacy-intrusive fishing expedition.

## Admissibility of Electronic Records — BSA s. 63 (official India Code text checked; formerly IEA s. 65B)

- **Core statutory rule (BSA s. 63(1)):** Electronic output (printouts, pen drives, CDs, CDR/IPDR sheets, CCTV exports) is admissible as a document without producing the original server/device **only** if the statutory conditions in **BSA s. 63(2)–(4)** are strictly fulfilled.
- **Mandatory certificate (BSA s. 63(4)):** Must identify the electronic record and describe the manner of its production, give particulars of the device/system involved, confirm lawful control and proper operation during the material period, and be signed by a person occupying a responsible official position **and** (note the BSA 2023 statutory schedule/expert requirement — **verify the exact Schedule form and dual-signature wording of BSA s. 63(4) directly on the bare act before objecting or filing**).
- **Old-law transition savings (BSA s. 170, official text checked):** Proceedings pending immediately before 1 July 2024 continue to be governed by IEA s. 65B, while post-1 July 2024 proceedings follow BSA s. 63. Secondary case-law citations on mandatory certificate compliance (such as *Arjun Panditrao Khotkar v. Kailash Kushanrao Gorantyal*) must be verified from official Supreme Court PDFs (**VERIFICATION PENDING — official primary source retrieval pending**).

## Practitioner Audit Checklist for CDR / IPDR / CCTV

- Is the **hash value (SHA-256 / MD5)** recorded at the moment of extraction/copying to prove zero alteration?
- Does the **BSA s. 63 / IEA s. 65B certificate** come from the actual Nodal Officer of the telecom company (for CDR/IPDR) or the custodian of the DVR/CCTV system, rather than an Investigating Officer who never operated the server?
- Does the **Customer Application Form (CAF)** actually prove that the mobile number belonged to or was used by the accused at the relevant date?`,

    contentPa: `> **ਖਰੜਾ — ਕਾਨੂੰਨੀ ਤਸਦੀਕ ਬਾਕੀ.** ਇਹ ਵਿੱਦਿਅਕ ਅਧਿਐਨ ਖਰੜਾ ਅਕੈਡਮੀ ਮਾਲਕ ਦੇ ਟੈਲੀਕਾਮ ਟਰੈਕਿੰਗ, CDR/IPDR ਸੁਰੱਖਿਆ ਅਤੇ BSA ਇਲੈਕਟ੍ਰਾਨਿਕ ਸਬੂਤ ਨੋਟਸ (File 12) ਅਤੇ ਅਧਿਕਾਰਤ BNSS/BSA/CrPC ਪਾਠਾਂ ਦੀ ਜਾਂਚ ਉੱਤੇ ਆਧਾਰਿਤ ਹੈ. ਇਹ ਕਾਨੂੰਨੀ ਸਲਾਹ ਨਹੀਂ ਹੈ ਅਤੇ ਪ੍ਰਕਾਸ਼ਨ ਲਈ ਮਨਜ਼ੂਰ ਨਹੀਂ ਹੈ.

## ਇਸ ਪਾਠ ਵਿੱਚ ਕੀ ਸ਼ਾਮਲ ਹੈ

ਕਾਲ ਡਿਟੇਲ ਰਿਕਾਰਡ (**CDR**), ਟਾਵਰ ਲੋਕੇਸ਼ਨ, ਇੰਟਰਨੈੱਟ ਪ੍ਰੋਟੋਕੋਲ ਡਿਟੇਲ ਰਿਕਾਰਡ (**IPDR**) ਅਤੇ CCTV ਫ਼ੁਟੇਜ ਝੂਠੇ ਫਸਾਉਣ ਜਾਂ ਐਲੀਬਾਈ (alibi) ਸਾਬਤ ਕਰਨ ਵਿੱਚ ਅਹਿਮ ਹੁੰਦੇ ਹਨ. ਟੈਲੀਕਾਮ ਡਾਟਾ ਨਿਰਧਾਰਤ ਸਮੇਂ ਬਾਅਦ ਮਿਟ ਜਾਂਦਾ ਹੈ, ਇਸ ਲਈ **BNSS ਧਾਰਾ 94** ਅਧੀਨ ਸਮੇਂ ਸਿਰ ਸੁਰੱਖਿਆ ਅਤੇ **BSA ਧਾਰਾ 63** ਅਧੀਨ ਸਰਟੀਫਿਕੇਟ ਲਾਜ਼ਮੀ ਹੈ.

## ਮਿਟਣ ਤੋਂ ਪਹਿਲਾਂ CDR / IPDR ਅਤੇ CCTV ਸੁਰੱਖਿਅਤ ਕਰਵਾਉਣਾ

- **ਸਮੇਂ ਦੀ ਮਹੱਤਤਾ:** ਟੈਲੀਕਾਮ ਕੰਪਨੀਆਂ CDR/IPDR ਰਿਕਾਰਡ ਸੀਮਤ ਮਿਆਦ ਲਈ ਰੱਖਦੀਆਂ ਹਨ (**VERIFICATION PENDING — official primary source retrieval pending** — ਮੌਜੂਦਾ DoT ਸਰਕੂਲਰ ਜਾਂਚੋ) ਅਤੇ CCTV ਫ਼ੁਟੇਜ ਅਕਸਰ 7–30 ਦਿਨਾਂ ਵਿੱਚ ਓਵਰਰਾਈਟ ਹੋ ਜਾਂਦੀ ਹੈ.
- **BNSS ਧਾਰਾ 94 ਅਧੀਨ ਅਰਜ਼ੀ (ਅਧਿਕਾਰਤ ਪਾਠ ਜਾਂਚਿਆ ਗਿਆ; ਪਹਿਲਾਂ CrPC ਧਾਰਾ 91):** ਜੇ ਮੁਲਜ਼ਮ ਦਾ ਦਾਅਵਾ ਹੈ ਕਿ ਉਹ ਘਟਨਾ ਵਾਲੀ ਥਾਂ ਤੇ ਨਹੀਂ ਸੀ ਜਾਂ ਪੁਲਿਸ ਟੀਮ ਮੌਕੇ ਤੇ ਨਹੀਂ ਗਈ, ਤਾਂ ਤੁਰੰਤ ਮੈਜਿਸਟ੍ਰੇਟ / ਟ੍ਰਾਇਲ ਕੋਰਟ ਵਿੱਚ ਧਾਰਾ 94 BNSS ਅਧੀਨ ਅਰਜ਼ੀ ਦੇ ਕੇ ਨਿਸ਼ਚਿਤ 24–48 ਘੰਟਿਆਂ ਦਾ CDR, ਟਾਵਰ ਲੋਕੇਸ਼ਨ ਚਾਰਟ, IPDR ਜਾਂ CCTV ਸੁਰੱਖਿਅਤ ਕਰਵਾਓ.
- **ਨਿੱਜਤਾ ਅਤੇ ਪ੍ਰਸੰਗਿਕਤਾ:** ਅਰਜ਼ੀ ਵਿੱਚ ਕੇਵਲ ਜ਼ਰੂਰੀ ਮੋਬਾਈਲ ਨੰਬਰ ਅਤੇ ਸੀਮਤ ਸਮਾਂ-ਸੀਮਾ ਲਿਖੋ ਤਾਂ ਜੋ ਅਦਾਲਤ ਇਸ ਨੂੰ ਬੇਲੋੜੀ ਤਲਾਸ਼ੀ ਨਾ ਮੰਨੇ.

## ਇਲੈਕਟ੍ਰਾਨਿਕ ਰਿਕਾਰਡ ਦੀ ਸਵੀਕਾਰਯੋਗਤਾ — BSA ਧਾਰਾ 63 (ਅਧਿਕਾਰਤ ਪਾਠ ਜਾਂਚਿਆ ਗਿਆ; ਪਹਿਲਾਂ IEA ਧਾਰਾ 65B)

- **ਮੂਲ ਨਿਯਮ (BSA ਧਾਰਾ 63(1)):** ਕੰਪਿਊਟਰ/ਸਰਵਰ ਤੋਂ ਨਿਕਲਿਆ ਪ੍ਰਿੰਟਆਊਟ, ਪੈੱਨ-ਡਰਾਈਵ, CDR/IPDR ਜਾਂ CCTV ਕਾਪੀ ਤਾਂ ਹੀ ਸਬੂਤ ਵਿੱਚ ਮੰਨੀ ਜਾਂਦੀ ਹੈ ਜੇ **BSA ਧਾਰਾ 63(2)–(4)** ਦੀਆਂ ਸ਼ਰਤਾਂ ਪੂਰੀਆਂ ਹੋਣ.
- **ਲਾਜ਼ਮੀ ਸਰਟੀਫਿਕੇਟ (BSA ਧਾਰਾ 63(4)):** ਸਰਟੀਫਿਕੇਟ ਵਿੱਚ ਡਿਵਾਈਸ/ਸਿਸਟਮ ਦੇ ਵੇਰਵੇ, ਕਾਨੂੰਨੀ ਨਿਯੰਤਰਣ ਅਤੇ ਸਹੀ ਕਾਰਜਸ਼ੀਲਤਾ ਦੀ ਪੁਸ਼ਟੀ ਹੋਣੀ ਚਾਹੀਦੀ ਹੈ (BSA 2023 ਦੇ ਸ਼ਡਿਊਲ ਫ਼ਾਰਮ ਅਤੇ ਦਸਤਖ਼ਤ ਲੋੜਾਂ ਬੇਅਰ ਐਕਟ ਤੋਂ ਜ਼ਰੂਰ ਜਾਂਚੋ).
- **ਪੁਰਾਣੇ ਕਾਨੂੰਨ ਦੀ ਬਚਾਅ ਧਾਰਾ (BSA ਧਾਰਾ 170):** 1 ਜੁਲਾਈ 2024 ਤੋਂ ਪਹਿਲਾਂ ਦੇ ਪੈਂਡਿੰਗ ਕੇਸਾਂ ਵਿੱਚ IEA ਧਾਰਾ 65B ਲਾਗੂ ਰਹਿੰਦੀ ਹੈ (*Arjun Panditrao Khotkar* — **VERIFICATION PENDING — official primary source retrieval pending**).

## CDR / IPDR / CCTV ਆਡਿਟ ਜਾਂਚ-ਸੂਚੀ

- ਕੀ ਕਾਪੀ ਲੈਂਦੇ ਸਮੇਂ **ਹੈਸ਼ ਵੈਲਿਊ (SHA-256 / MD5)** ਦਰਜ ਕੀਤੀ ਗਈ ਸੀ?
- ਕੀ ਸਰਟੀਫਿਕੇਟ ਟੈਲੀਕਾਮ ਨੋਡਲ ਅਫ਼ਸਰ ਜਾਂ DVR ਕਸਟੋਡੀਅਨ ਵੱਲੋਂ ਜਾਰੀ ਹੈ (ਨਾ ਕਿ ਕੇਵਲ IO ਵੱਲੋਂ)?
- ਕੀ **CAF (Customer Application Form)** ਸਾਬਤ ਕਰਦਾ ਹੈ ਕਿ ਸਿਮ ਕਾਰਡ ਮੁਲਜ਼ਮ ਦੇ ਨਾਮ ਜਾਂ ਵਰਤੋਂ ਵਿੱਚ ਸੀ?`,
  },
};
