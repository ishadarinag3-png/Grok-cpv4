/**
 * Wave 2 bilingual lesson bodies — Foundations of Criminal Law, Court Orientation & Reading the Case File.
 * Sources: Academy owner's Gemini File 12 (AC01.C01, AC01.C02, AC01.C04), checked against
 * official BNSS 2023 / BSA 2023 / CrPC 1973 bare acts where marked.
 * English + Punjabi (Gurmukhi) only. Strictly 0 Devanagari characters (incl. U+0964).
 */
import type { AdvancedLessonBody } from "../lesson-bodies";

export const WAVE2_FOUNDATIONS_ORIENTATION_BODIES: Record<string, AdvancedLessonBody> = {
  "ADV21.02": {
    editorialStage: "draft",
    contentEn: `> **Draft — Legal Verification Pending.** Educational study draft incorporating the academy owner's foundations and Punjab court-hierarchy notes (File 12, AC01.C02), checked against official India Code BNSS/CrPC texts where marked. Not legal advice and not approved for publication.

## What this lesson covers

Every criminal matter in Punjab sits inside a statutory **Sessions Division** and a specific territorial and subject-matter jurisdiction. Selecting the wrong forum wastes critical custody days and risks dismissal for want of jurisdiction.

## Sessions Division under BNSS 2023 (official India Code text checked)

- **Establishment (BNSS s. 8; formerly CrPC s. 9):** The State Government establishes a Court of Session for every sessions division, presided over by a Sessions Judge appointed by the High Court. The High Court may also appoint Additional Sessions Judges to exercise jurisdiction in a Court of Session.
- **Magistrate Courts inside the division (BNSS ss. 9–10; formerly CrPC ss. 11–12):** Within every district, Courts of Judicial Magistrates of the first class and second class are established, and the High Court appoints one Judicial Magistrate of the first class as Chief Judicial Magistrate (CJM), and may designate a Sub-divisional Judicial Magistrate (SDJM) for a sub-division.
- **Trial jurisdiction vs. sentencing power (BNSS ss. 21–23):** Do not confuse who *can try* an offence (First Schedule to BNSS or a special statute) with the *maximum sentence* that court can impose.
- **Committal to Court of Session (BNSS s. 232; formerly CrPC s. 209):** Where an offence is triable exclusively by the Court of Session, the Judicial Magistrate does not conduct the trial; after complying with document supply under BNSS s. 230 (formerly CrPC s. 207), the Magistrate commits the case to the Court of Session.

## Territorial, subject-matter and forum-specific checks

Always separate four distinct jurisdictional questions on every new file:

- **Cognizance forum:** Which Magistrate or Special Judge has territorial jurisdiction over the police station where the FIR was registered or the place where the offence occurred.
- **Trial forum:** Whether the offence is Magistrate-triable (summons, warrant, or summary procedure), Sessions-triable (requiring committal under BNSS s. 232), or Special-Court-triable.
- **Bail forum:** Whether regular bail lies first before the Area Magistrate (BNSS s. 480) or Sessions Court (BNSS s. 483), and whether anticipatory bail lies before the Sessions Court or High Court (BNSS s. 482).
- **Appellate / revisional forum:** Whether a challenge against an order lies to the Sessions Court or directly to the Punjab and Haryana High Court.

## Punjab Sessions Division & Sub-Division practice

- In Punjab districts such as Sangrur, the District and Sessions Judge heads the Sessions Division at district headquarters, while sub-divisional courts (such as Sunam, Dhuri, Moonak, Malerkotla where applicable after district reorganisation) exercise local magisterial jurisdiction through SDJM/JMIC courts (**PENDING LOCAL VERIFICATION** — verify current police-station allocation, sub-division boundaries, and Additional Sessions Judge sittings from the official District Court notification and monthly roster).
- **Objecting to wrong forum:** Raise territorial or subject-matter jurisdiction objections early in writing, citing the FIR police-station territorial notification and the First Schedule or special statute, rather than waiting until final arguments.

## Practitioner checklist

- Confirm the exact police station on the FIR and verify the Area Magistrate / Ilaqa Magistrate from the current CJM allocation roster (**PENDING LOCAL VERIFICATION**).
- Check whether any invoked section makes the case exclusively Sessions-triable (committal under BNSS s. 232) or triggers a Special Court.
- Check transition applicability under BNSS s. 531 (official text checked): proceedings pending immediately before 1 July 2024 continue under CrPC 1973, while fresh FIRs/proceedings after 1 July 2024 follow BNSS 2023 (subject to any High Court or Supreme Court clarification — **VERIFICATION PENDING — official primary source retrieval pending**).`,

    contentPa: `> **ਖਰੜਾ — ਕਾਨੂੰਨੀ ਤਸਦੀਕ ਬਾਕੀ.** ਇਹ ਵਿੱਦਿਅਕ ਅਧਿਐਨ ਖਰੜਾ ਅਕੈਡਮੀ ਮਾਲਕ ਦੇ ਨੋਟਸ (File 12, AC01.C02) ਅਤੇ ਅਧਿਕਾਰਤ BNSS/CrPC ਪਾਠਾਂ ਦੀ ਜਾਂਚ ਉੱਤੇ ਆਧਾਰਿਤ ਹੈ. ਇਹ ਕਾਨੂੰਨੀ ਸਲਾਹ ਨਹੀਂ ਹੈ ਅਤੇ ਪ੍ਰਕਾਸ਼ਨ ਲਈ ਮਨਜ਼ੂਰ ਨਹੀਂ ਹੈ.

## ਇਸ ਪਾਠ ਵਿੱਚ ਕੀ ਸ਼ਾਮਲ ਹੈ

ਪੰਜਾਬ ਵਿੱਚ ਹਰ ਫ਼ੌਜਦਾਰੀ ਮਾਮਲਾ ਇੱਕ ਕਾਨੂੰਨੀ **ਸੈਸ਼ਨ ਡਿਵੀਜ਼ਨ (Sessions Division)** ਅਤੇ ਨਿਸ਼ਚਿਤ ਖੇਤਰੀ ਤੇ ਵਿਸ਼ਾ-ਵਸਤੂ ਅਧਿਕਾਰ ਖੇਤਰ (territorial and subject-matter jurisdiction) ਦੇ ਅੰਦਰ ਆਉਂਦਾ ਹੈ. ਗ਼ਲਤ ਅਦਾਲਤ ਵਿੱਚ ਅਰਜ਼ੀ ਦਾਇਰ ਕਰਨ ਨਾਲ ਹਿਰਾਸਤ ਦੇ ਕੀਮਤੀ ਦਿਨ ਖਰਾਬ ਹੁੰਦੇ ਹਨ.

## BNSS 2023 ਅਧੀਨ ਸੈਸ਼ਨ ਡਿਵੀਜ਼ਨ (ਅਧਿਕਾਰਤ India Code ਪਾਠ ਜਾਂਚਿਆ ਗਿਆ)

- **ਸਥਾਪਨਾ (BNSS ਧਾਰਾ 8; ਪਹਿਲਾਂ CrPC ਧਾਰਾ 9):** ਰਾਜ ਸਰਕਾਰ ਹਰ ਸੈਸ਼ਨ ਡਿਵੀਜ਼ਨ ਲਈ ਸੈਸ਼ਨ ਅਦਾਲਤ (Court of Session) ਸਥਾਪਤ ਕਰਦੀ ਹੈ, ਜਿਸ ਦੇ ਪ੍ਰਧਾਨ ਸੈਸ਼ਨ ਜੱਜ ਦੀ ਨਿਯੁਕਤੀ ਹਾਈ ਕੋਰਟ ਕਰਦੀ ਹੈ. ਹਾਈ ਕੋਰਟ ਵਧੀਕ ਸੈਸ਼ਨ ਜੱਜ (Additional Sessions Judges) ਵੀ ਨਿਯੁਕਤ ਕਰ ਸਕਦੀ ਹੈ.
- **ਡਿਵੀਜ਼ਨ ਅੰਦਰ ਮੈਜਿਸਟ੍ਰੇਟ ਅਦਾਲਤਾਂ (BNSS ਧਾਰਾਵਾਂ 9–10; ਪਹਿਲਾਂ CrPC ਧਾਰਾਵਾਂ 11–12):** ਹਰ ਜ਼ਿਲ੍ਹੇ ਵਿੱਚ ਪਹਿਲੀ ਅਤੇ ਦੂਜੀ ਸ਼੍ਰੇਣੀ ਦੇ ਜੁਡੀਸ਼ੀਅਲ ਮੈਜਿਸਟ੍ਰੇਟਾਂ ਦੀਆਂ ਅਦਾਲਤਾਂ ਹੁੰਦੀਆਂ ਹਨ. ਹਾਈ ਕੋਰਟ ਇੱਕ JMIC ਨੂੰ ਚੀਫ਼ ਜੁਡੀਸ਼ੀਅਲ ਮੈਜਿਸਟ੍ਰੇਟ (CJM) ਅਤੇ ਸਬ-ਡਿਵੀਜ਼ਨ ਲਈ SDJM ਨਿਯੁਕਤ ਕਰ ਸਕਦੀ ਹੈ.
- **ਟ੍ਰਾਇਲ ਅਧਿਕਾਰ ਬਨਾਮ ਸਜ਼ਾ ਦੀ ਸ਼ਕਤੀ (BNSS ਧਾਰਾਵਾਂ 21–23):** ਕਿਹੜੀ ਅਦਾਲਤ ਕੇਸ ਦਾ *ਟ੍ਰਾਇਲ* ਕਰ ਸਕਦੀ ਹੈ (BNSS ਦੀ ਪਹਿਲੀ ਅਨੁਸੂਚੀ ਜਾਂ ਵਿਸ਼ੇਸ਼ ਕਾਨੂੰਨ) ਅਤੇ ਉਹ ਵੱਧ ਤੋਂ ਵੱਧ ਕਿੰਨੀ *ਸਜ਼ਾ* ਦੇ ਸਕਦੀ ਹੈ — ਇਹ ਦੋਵੇਂ ਵੱਖਰੇ ਸਵਾਲ ਹਨ.
- **ਸੈਸ਼ਨ ਅਦਾਲਤ ਨੂੰ ਕਮਿਟਲ (BNSS ਧਾਰਾ 232; ਪਹਿਲਾਂ CrPC ਧਾਰਾ 209):** ਜਿੱਥੇ ਕੋਈ ਅਪਰਾਧ ਕੇਵਲ ਸੈਸ਼ਨ ਅਦਾਲਤ ਵੱਲੋਂ ਟ੍ਰਾਇਲਯੋਗ ਹੋਵੇ, ਉੱਥੇ ਜੁਡੀਸ਼ੀਅਲ ਮੈਜਿਸਟ੍ਰੇਟ BNSS ਧਾਰਾ 230 ਅਧੀਨ ਦਸਤਾਵੇਜ਼ਾਂ ਦੀਆਂ ਨਕਲਾਂ ਦੇਣ ਤੋਂ ਬਾਅਦ ਕੇਸ ਸੈਸ਼ਨ ਅਦਾਲਤ ਨੂੰ ਕਮਿਟ (commit) ਕਰਦਾ ਹੈ.

## ਚਾਰ ਵੱਖਰੇ ਅਧਿਕਾਰ-ਖੇਤਰ ਸਵਾਲ

ਹਰ ਨਵੀਂ ਫ਼ਾਈਲ ਉੱਤੇ ਹੇਠ ਲਿਖੇ ਚਾਰ ਮੰਚ ਵੱਖਰੇ ਤੌਰ ਤੇ ਜਾਂਚੋ:

- **ਸੰਗਿਆਨ (Cognizance) ਮੰਚ:** FIR ਵਾਲੇ ਥਾਣੇ ਦਾ ਇਲਾਕਾ ਮੈਜਿਸਟ੍ਰੇਟ ਜਾਂ ਵਿਸ਼ੇਸ਼ ਜੱਜ ਕੌਣ ਹੈ.
- **ਟ੍ਰਾਇਲ ਮੰਚ:** ਕੀ ਕੇਸ ਮੈਜਿਸਟ੍ਰੇਟ-ਟ੍ਰਾਇਲਯੋਗ (ਸੰਮਨ, ਵਾਰੰਟ ਜਾਂ ਸੰਖੇਪ), ਸੈਸ਼ਨ-ਟ੍ਰਾਇਲਯੋਗ (ਧਾਰਾ 232 BNSS ਕਮਿਟਲ) ਜਾਂ ਵਿਸ਼ੇਸ਼ ਅਦਾਲਤ ਅਧੀਨ ਹੈ.
- **ਜ਼ਮਾਨਤ ਮੰਚ:** ਰੈਗੂਲਰ ਜ਼ਮਾਨਤ ਪਹਿਲਾਂ ਮੈਜਿਸਟ੍ਰੇਟ (BNSS ਧਾਰਾ 480) ਜਾਂ ਸੈਸ਼ਨ ਕੋਰਟ (BNSS ਧਾਰਾ 483) ਕੋਲ ਲੱਗੇਗੀ, ਅਤੇ ਅਗਾਊਂ ਜ਼ਮਾਨਤ (BNSS ਧਾਰਾ 482) ਸੈਸ਼ਨ ਜਾਂ ਹਾਈ ਕੋਰਟ ਵਿੱਚ.
- **ਅਪੀਲ / ਰੀਵਿਜ਼ਨ ਮੰਚ:** ਹੁਕਮ ਵਿਰੁੱਧ ਚੁਣੌਤੀ ਸੈਸ਼ਨ ਅਦਾਲਤ ਵਿੱਚ ਜਾਵੇਗੀ ਜਾਂ ਸਿੱਧੀ ਪੰਜਾਬ ਅਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ ਵਿੱਚ.

## ਪੰਜਾਬ ਸੈਸ਼ਨ ਡਿਵੀਜ਼ਨ ਅਤੇ ਸਬ-ਡਿਵੀਜ਼ਨ ਅਭਿਆਸ

- ਸੰਗਰੂਰ ਵਰਗੇ ਜ਼ਿਲ੍ਹਿਆਂ ਵਿੱਚ ਜ਼ਿਲ੍ਹਾ ਅਤੇ ਸੈਸ਼ਨ ਜੱਜ ਜ਼ਿਲ੍ਹਾ ਮੁੱਖ ਦਫ਼ਤਰ ਵਿਖੇ ਸੈਸ਼ਨ ਡਿਵੀਜ਼ਨ ਦੀ ਅਗਵਾਈ ਕਰਦੇ ਹਨ, ਜਦਕਿ ਸਬ-ਡਿਵੀਜ਼ਨ ਅਦਾਲਤਾਂ (ਜਿਵੇਂ ਸੁਨਾਮ, ਧੂਰੀ ਆਦਿ) SDJM/JMIC ਰਾਹੀਂ ਸਥਾਨਕ ਅਧਿਕਾਰ ਖੇਤਰ ਨਿਭਾਉਂਦੀਆਂ ਹਨ (**PENDING LOCAL VERIFICATION** — ਮੌਜੂਦਾ ਥਾਣਾ ਵੰਡ ਅਤੇ ਰੋਸਟਰ ਅਧਿਕਾਰਤ ਜ਼ਿਲ੍ਹਾ ਅਦਾਲਤ ਨੋਟੀਫਿਕੇਸ਼ਨ ਤੋਂ ਜ਼ਰੂਰ ਜਾਂਚੋ).
- **ਗ਼ਲਤ ਮੰਚ ਤੇ ਇਤਰਾਜ਼:** ਖੇਤਰੀ ਜਾਂ ਵਿਸ਼ਾ-ਵਸਤੂ ਅਧਿਕਾਰ ਖੇਤਰ ਦਾ ਇਤਰਾਜ਼ ਅੰਤਿਮ ਬਹਿਸ ਤੱਕ ਨਾ ਟਾਲੋ, ਸਗੋਂ ਸ਼ੁਰੂਆਤੀ ਪੜਾਅ ਤੇ ਲਿਖਤੀ ਰੂਪ ਵਿੱਚ ਉਠਾਓ.

## ਅਭਿਆਸ ਜਾਂਚ-ਸੂਚੀ

- FIR ਉੱਤੇ ਦਰਜ ਥਾਣੇ ਦੀ ਪੁਸ਼ਟੀ ਕਰਕੇ ਮੌਜੂਦਾ CJM ਰੋਸਟਰ ਤੋਂ ਇਲਾਕਾ ਮੈਜਿਸਟ੍ਰੇਟ ਜਾਂਚੋ (**PENDING LOCAL VERIFICATION**).
- ਜਾਂਚੋ ਕਿ ਕੀ ਕੋਈ ਧਾਰਾ ਕੇਸ ਨੂੰ ਸੈਸ਼ਨ-ਟ੍ਰਾਇਲਯੋਗ (BNSS ਧਾਰਾ 232) ਜਾਂ ਵਿਸ਼ੇਸ਼ ਅਦਾਲਤ ਅਧੀਨ ਬਣਾਉਂਦੀ ਹੈ.
- BNSS ਧਾਰਾ 531 ਅਧੀਨ 1 ਜੁਲਾਈ 2024 ਤੋਂ ਪਹਿਲਾਂ ਅਤੇ ਬਾਅਦ ਦੇ ਕੇਸਾਂ ਦੀ ਲਾਗੂ ਹੋਣ ਵਾਲੀ ਪ੍ਰਕਿਰਿਆ (CrPC ਬਨਾਮ BNSS) ਜ਼ਰੂਰ ਤਸਦੀਕ ਕਰੋ (**VERIFICATION PENDING — official primary source retrieval pending**).`,
  },

  "ADV21.06": {
    editorialStage: "draft",
    contentEn: `> **Draft — Legal Verification Pending.** Educational study draft incorporating the academy owner's jurisdiction and procedural-route notes (File 12, AC01.C02), checked against official India Code BNSS/CrPC texts where marked. Not legal advice and not approved for publication.

## What this lesson covers

Ordinary criminal procedure under BNSS 2023 yields whenever a special statute creates a Special Court or prescribes special bail, remand, or trial rules. Alongside forum selection, a junior advocate must classify every offence and select the correct procedural route from day one.

## Offence classification matrix (BNSS s. 2 & First Schedule — official text checked)

Before choosing a court or drafting an application, check three binary classifications in the First Schedule to BNSS (or the special statute):

- **Cognizable vs. Non-cognizable (BNSS s. 2):** In a cognizable offence, police may register an FIR under BNSS s. 173 (formerly CrPC s. 154) and investigate without a Magistrate's prior order; in a non-cognizable case, police record the information and direct the informant to the Magistrate, and investigation requires the Magistrate's order.
- **Bailable vs. Non-bailable (BNSS s. 2 & ss. 478, 480):** In a bailable offence, release on bail is a statutory right upon readiness to furnish bail; in a non-bailable offence, bail is discretionary and subject to statutory bars.
- **Compoundable vs. Non-compoundable (BNSS s. 359; formerly CrPC s. 320):** Only listed offences may be compounded by the specified person (with or without court permission). For non-compoundable offences, settlement does not end trial before the Magistrate; parties typically explore High Court quashing jurisdiction (**VERIFICATION PENDING — official primary source retrieval pending** for specific High Court/Supreme Court quashing parameters).

## Three procedural routes to initiate criminal law

- **Police report route (FIR -> Investigation -> Challan):** Begins with BNSS s. 173 FIR and culminates in a police report under BNSS s. 193 (formerly CrPC s. 173).
- **Private complaint route (BNSS s. 223; formerly CrPC s. 200):** Where police refuse to act or the offence is non-cognizable or statute-barred from police cognizance (for example certain NI Act or special-act complaints), the complainant files a complaint before the Magistrate. Under BNSS s. 223(1), note the statutory pre-cognizance hearing safeguard for the accused before cognizance is taken (**official BNSS s. 223 text checked — verify exact proviso wording on the bare act before arguing**).
- **Magistrate-directed investigation route:** Where a cognizable offence is disclosed but police fail to register an FIR despite approaching senior officers, an application seeking investigation direction may be moved before the Magistrate under BNSS s. 175(3) (formerly CrPC s. 156(3) — **verify exact statutory pre-conditions in BNSS s. 175(3) and s. 173(4) before filing**).

## Special Criminal Courts and statutory overrides

Special statutes override ordinary BNSS courts and procedure to the extent expressly provided:

- **NDPS Act, 1985:** Commercial-quantity and specified offences go to the Special Court constituted under the NDPS Act, with strict bail twin conditions under s. 37 (official text checked).
- **POCSO Act, Prevention of Corruption Act, SC/ST (PoA) Act, UAPA, PMLA, Electricity Act, Juvenile Justice Act:** Each designates its own Special Court or Board (such as Juvenile Justice Board for children in conflict with law) and often alters remand, bail, appeal forum, or limitation (**VERIFICATION PENDING — official primary source retrieval pending** for each special statute's exact forum and appeal section).
- **Punjab district practice:** In most Punjab districts, specific Additional Sessions Judges are notified as Special Judges for NDPS, POCSO, SC/ST, or Vigilance/PC Act cases (**PENDING LOCAL VERIFICATION** — verify the current High Court / State Government notification assigning special-court powers at Sangrur or your district).

## Wrong-forum remedies

- If an application is filed before a court lacking jurisdiction, seek withdrawal with liberty to approach the competent court, or request transfer/return of the complaint under the applicable BNSS chapter rather than letting an adverse order on merits be recorded.
- Always inspect the headnote of the FIR and every invoked section — adding a single special-statute section (such as SC/ST Act or POCSO or commercial NDPS) shifts the entire bail and trial forum.`,

    contentPa: `> **ਖਰੜਾ — ਕਾਨੂੰਨੀ ਤਸਦੀਕ ਬਾਕੀ.** ਇਹ ਵਿੱਦਿਅਕ ਅਧਿਐਨ ਖਰੜਾ ਅਕੈਡਮੀ ਮਾਲਕ ਦੇ ਨੋਟਸ (File 12, AC01.C02) ਅਤੇ ਅਧਿਕਾਰਤ BNSS/CrPC ਪਾਠਾਂ ਦੀ ਜਾਂਚ ਉੱਤੇ ਆਧਾਰਿਤ ਹੈ. ਇਹ ਕਾਨੂੰਨੀ ਸਲਾਹ ਨਹੀਂ ਹੈ ਅਤੇ ਪ੍ਰਕਾਸ਼ਨ ਲਈ ਮਨਜ਼ੂਰ ਨਹੀਂ ਹੈ.

## ਇਸ ਪਾਠ ਵਿੱਚ ਕੀ ਸ਼ਾਮਲ ਹੈ

ਜਦੋਂ ਕੋਈ ਵਿਸ਼ੇਸ਼ ਕਾਨੂੰਨ (Special Statute) ਆਪਣੀ ਵਿਸ਼ੇਸ਼ ਅਦਾਲਤ (Special Court) ਬਣਾਉਂਦਾ ਹੈ ਜਾਂ ਜ਼ਮਾਨਤ, ਰਿਮਾਂਡ ਅਤੇ ਟ੍ਰਾਇਲ ਦੇ ਵੱਖਰੇ ਨਿਯਮ ਦਿੰਦਾ ਹੈ, ਤਾਂ ਆਮ BNSS ਪ੍ਰਕਿਰਿਆ ਉਸ ਹੱਦ ਤੱਕ ਬਦਲ ਜਾਂਦੀ ਹੈ. ਇਸ ਦੇ ਨਾਲ-ਨਾਲ ਵਕੀਲ ਨੂੰ ਪਹਿਲੇ ਦਿਨ ਅਪਰਾਧ ਦੀ ਸ਼੍ਰੇਣੀ ਅਤੇ ਸਹੀ ਕਾਨੂੰਨੀ ਰਾਹ ਦੀ ਪਛਾਣ ਕਰਨੀ ਆਉਣੀ ਚਾਹੀਦੀ ਹੈ.

## ਅਪਰਾਧ ਵਰਗੀਕਰਨ (BNSS ਧਾਰਾ 2 ਅਤੇ ਪਹਿਲੀ ਅਨੁਸੂਚੀ — ਅਧਿਕਾਰਤ ਪਾਠ ਜਾਂਚਿਆ ਗਿਆ)

ਕਿਸੇ ਵੀ ਅਰਜ਼ੀ ਤੋਂ ਪਹਿਲਾਂ ਤਿੰਨ ਬੁਨਿਆਦੀ ਵਰਗੀਕਰਨ ਜਾਂਚੋ:

- **ਸੰਗੇਯ ਬਨਾਮ ਗ਼ੈਰ-ਸੰਗੇਯ (Cognizable vs. Non-cognizable, BNSS ਧਾਰਾ 2):** ਸੰਗੇਯ ਅਪਰਾਧ ਵਿੱਚ ਪੁਲਿਸ BNSS ਧਾਰਾ 173 (ਪਹਿਲਾਂ CrPC ਧਾਰਾ 154) ਅਧੀਨ FIR ਦਰਜ ਕਰਕੇ ਤਫ਼ਤੀਸ਼ ਕਰ ਸਕਦੀ ਹੈ; ਗ਼ੈਰ-ਸੰਗੇਯ ਅਪਰਾਧ ਵਿੱਚ ਮੈਜਿਸਟ੍ਰੇਟ ਦੇ ਹੁਕਮ ਬਿਨਾਂ ਤਫ਼ਤੀਸ਼ ਨਹੀਂ ਹੁੰਦੀ.
- **ਜ਼ਮਾਨਤੀ ਬਨਾਮ ਗ਼ੈਰ-ਜ਼ਮਾਨਤੀ (Bailable vs. Non-bailable, BNSS ਧਾਰਾਵਾਂ 2, 478, 480):** ਜ਼ਮਾਨਤੀ ਅਪਰਾਧ ਵਿੱਚ ਜ਼ਮਾਨਤ ਕਾਨੂੰਨੀ ਅਧਿਕਾਰ ਹੈ; ਗ਼ੈਰ-ਜ਼ਮਾਨਤੀ ਅਪਰਾਧ ਵਿੱਚ ਇਹ ਅਦਾਲਤ ਦੇ ਵਿਵੇਕ ਅਤੇ ਕਾਨੂੰਨੀ ਸ਼ਰਤਾਂ ਅਧੀਨ ਹੈ.
- **ਸਮਝੌਤਾਯੋਗ ਬਨਾਮ ਗ਼ੈਰ-ਸਮਝੌਤਾਯੋਗ (Compoundable vs. Non-compoundable, BNSS ਧਾਰਾ 359; ਪਹਿਲਾਂ CrPC ਧਾਰਾ 320):** ਕੇਵਲ ਸੂਚੀਬੱਧ ਅਪਰਾਧਾਂ ਵਿੱਚ ਹੀ ਸਮਝੌਤਾ (compounding) ਹੋ ਸਕਦਾ ਹੈ. ਗ਼ੈਰ-ਸਮਝੌਤਾਯੋਗ ਕੇਸਾਂ ਵਿੱਚ ਧਿਰਾਂ ਆਮ ਤੌਰ ਤੇ ਹਾਈ ਕੋਰਟ ਵਿੱਚ ਰੱਦ ਕਰਨ (quashing) ਦੀ ਚਾਰਾਜੋਈ ਕਰਦੀਆਂ ਹਨ (**VERIFICATION PENDING — official primary source retrieval pending**).

## ਫ਼ੌਜਦਾਰੀ ਕਾਰਵਾਈ ਸ਼ੁਰੂ ਕਰਨ ਦੇ ਤਿੰਨ ਰਾਹ

- **ਪੁਲਿਸ ਰਿਪੋਰਟ ਰਾਹ (FIR -> ਤਫ਼ਤੀਸ਼ -> ਚਲਾਨ):** BNSS ਧਾਰਾ 173 ਅਧੀਨ FIR ਅਤੇ BNSS ਧਾਰਾ 193 (ਪਹਿਲਾਂ CrPC ਧਾਰਾ 173) ਅਧੀਨ ਚਲਾਨ.
- **ਨਿੱਜੀ ਸ਼ਿਕਾਇਤ ਰਾਹ (Private Complaint, BNSS ਧਾਰਾ 223; ਪਹਿਲਾਂ CrPC ਧਾਰਾ 200):** ਜਿੱਥੇ ਪੁਲਿਸ ਕਾਰਵਾਈ ਨਾ ਕਰੇ ਜਾਂ ਕਾਨੂੰਨ ਸਿੱਧੀ ਸ਼ਿਕਾਇਤ ਦੀ ਮੰਗ ਕਰੇ. BNSS ਧਾਰਾ 223(1) ਅਧੀਨ ਸੰਗਿਆਨ ਤੋਂ ਪਹਿਲਾਂ ਮੁਲਜ਼ਮ ਨੂੰ ਸੁਣਵਾਈ ਦਾ ਮੌਕਾ ਦੇਣ ਦੀ ਸ਼ਰਤ ਬੇਅਰ ਐਕਟ ਤੋਂ ਜ਼ਰੂਰ ਪੜ੍ਹੋ.
- **ਮੈਜਿਸਟ੍ਰੇਟ ਵੱਲੋਂ ਤਫ਼ਤੀਸ਼ ਦੇ ਨਿਰਦੇਸ਼:** ਜਿੱਥੇ ਸੰਗੇਯ ਅਪਰਾਧ ਬਣਦਾ ਹੋਵੇ ਪਰ ਪੁਲਿਸ FIR ਦਰਜ ਨਾ ਕਰੇ, ਉੱਥੇ BNSS ਧਾਰਾ 175(3) (ਪਹਿਲਾਂ CrPC ਧਾਰਾ 156(3)) ਅਧੀਨ ਅਰਜ਼ੀ ਦਿੱਤੀ ਜਾਂਦੀ ਹੈ (ਦਾਇਰ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ BNSS ਧਾਰਾ 173(4) ਅਤੇ 175(3) ਦੀਆਂ ਪੂਰਵ-ਸ਼ਰਤਾਂ ਬੇਅਰ ਐਕਟ ਤੋਂ ਜਾਂਚੋ).

## ਵਿਸ਼ੇਸ਼ ਫ਼ੌਜਦਾਰੀ ਅਦਾਲਤਾਂ

- **NDPS ਐਕਟ, 1985:** ਵਪਾਰਕ ਮਾਤਰਾ ਅਤੇ ਨਿਰਧਾਰਤ ਕੇਸ ਵਿਸ਼ੇਸ਼ ਅਦਾਲਤ ਵਿੱਚ ਚਲਦੇ ਹਨ ਅਤੇ ਧਾਰਾ 37 ਦੀਆਂ ਸਖ਼ਤ ਦੋਹਰੀਆਂ ਸ਼ਰਤਾਂ (twin conditions) ਲਾਗੂ ਹੁੰਦੀਆਂ ਹਨ (ਅਧਿਕਾਰਤ ਪਾਠ ਜਾਂਚਿਆ ਗਿਆ).
- **POCSO, ਭ੍ਰਿਸ਼ਟਾਚਾਰ ਰੋਕੂ ਕਾਨੂੰਨ (PC Act), SC/ST ਐਕਟ, UAPA, PMLA, ਬਿਜਲੀ ਐਕਟ, ਜੁਵੇਨਾਈਲ ਜਸਟਿਸ ਐਕਟ:** ਹਰ ਕਾਨੂੰਨ ਆਪਣੀ ਵਿਸ਼ੇਸ਼ ਅਦਾਲਤ ਜਾਂ ਬੋਰਡ ਨਿਰਧਾਰਤ ਕਰਦਾ ਹੈ (**VERIFICATION PENDING — official primary source retrieval pending**).
- **ਪੰਜਾਬ ਜ਼ਿਲ੍ਹਾ ਅਭਿਆਸ:** ਪੰਜਾਬ ਦੇ ਜ਼ਿਲ੍ਹਿਆਂ ਵਿੱਚ ਵੱਖ-ਵੱਖ ਵਧੀਕ ਸੈਸ਼ਨ ਜੱਜਾਂ ਨੂੰ NDPS, POCSO, SC/ST ਜਾਂ ਵਿਜੀਲੈਂਸ ਲਈ ਵਿਸ਼ੇਸ਼ ਜੱਜ ਨੋਟੀਫਾਈ ਕੀਤਾ ਜਾਂਦਾ ਹੈ (**PENDING LOCAL VERIFICATION** — ਆਪਣੇ ਜ਼ਿਲ੍ਹੇ ਦਾ ਮੌਜੂਦਾ ਨੋਟੀਫਿਕੇਸ਼ਨ ਜਾਂਚੋ).

## ਗ਼ਲਤ ਮੰਚ ਲਈ ਉਪਚਾਰ

- ਜੇ ਅਰਜ਼ੀ ਗ਼ਲਤ ਅਦਾਲਤ ਵਿੱਚ ਲੱਗ ਜਾਵੇ, ਤਾਂ ਮੈਰਿਟ ਤੇ ਖ਼ਾਰਜ ਕਰਵਾਉਣ ਦੀ ਬਜਾਏ ਸਮਰੱਥ ਅਦਾਲਤ ਵਿੱਚ ਜਾਣ ਦੀ ਛੋਟ (liberty) ਸਮੇਤ ਵਾਪਸੀ ਦੀ ਬੇਨਤੀ ਕਰੋ.
- FIR ਦੀਆਂ ਸਾਰੀਆਂ ਧਾਰਾਵਾਂ ਧਿਆਨ ਨਾਲ ਪੜ੍ਹੋ — ਇੱਕ ਵੀ ਵਿਸ਼ੇਸ਼ ਕਾਨੂੰਨ ਦੀ ਧਾਰਾ ਪੂਰੇ ਕੇਸ ਦਾ ਮੰਚ ਬਦਲ ਸਕਦੀ ਹੈ.`,
  },

  "ADV21.08": {
    editorialStage: "draft",
    contentEn: `> **Draft — Legal Verification Pending.** Educational study draft incorporating the academy owner's Punjab District Court orientation and file-reading notes (File 12, AC01.C02 & AC01.C04). Not legal advice and not approved for publication.

## What this lesson covers

Every morning in a District Court begins with reading the **Cause List (ਪੇਸ਼ੀ ਸੂਚੀ)** and verifying case status through **CIS / eCourts**. Treating an online portal entry as identical to the Court's signed judicial order is one of the commonest beginner errors.

## Decoding the Cause List and Case-Type Labels

A District Court daily cause list groups matters by procedural stage (for example: Urgent/Bail, Appearance/Service, Framing of Charge, Prosecution Evidence, Defence Evidence, Arguments, Orders). Common Punjab criminal case-type abbreviations you will encounter on cause lists and case covers include (**PENDING LOCAL VERIFICATION** — exact CIS codes may vary slightly across districts/updates):

- **CHI:** Challan / Police Report case before a Judicial Magistrate.
- **SC:** Sessions Case (committed to the Court of Session).
- **CRM / CRM-M / BA / ABA:** Criminal Miscellaneous or Bail Application (regular or anticipatory).
- **COMI / COMA:** Criminal Complaint case (IPC/BNS complaint or special-act complaint such as NI Act s. 138).
- **CRA / CRR:** Criminal Appeal / Criminal Revision before Sessions Court.
- **NDPS / PC / POCSO:** Special-statute trial registrations.

## Using CNR and eCourts / CIS without making mistakes

- **CNR (Case Number Record):** The unique 16-character alphanumeric identifier assigned to every court case in India (State code + District code + Court establishment code + 6-digit serial + 4-digit year). Searching by CNR avoids spelling mismatches in party names.
- **Case cover vs. online record:** Always cross-check six fields between the physical file cover and CIS/eCourts: Case Number & CNR, FIR Number & Police Station, Exact Sections invoked, Names of all Accused (and custody status), Next Date of Hearing (NDOH), and Exact Purpose fixed.
- **Signed order overrides CIS:** CIS/eCourts status entries are clerical updates entered by court staff after the sitting. If CIS shows "Arguments" or "Bail allowed", **never act or advise the client until you read the Judge's signed order sheet (zimni order)** or obtain a certified copy.

## Morning Cause-List Routine for a Junior Advocate

- Download or check the court-wise cause list the evening before or early morning and note the **Item / Serial Number** in each court where you have a matter.
- Check whether your case is listed in the **Urgent / First Call** list or the **Regular / Evidence** list, and confirm with the Reader whether the physical file is on the dais.
- Update your **Chamber Diary (ਵਕੀਲ ਡਾਇਰੀ)** only after confirming the next date and purpose directly from the courtroom Reader or signed zimni order, never from hearsay outside the courtroom.`,

    contentPa: `> **ਖਰੜਾ — ਕਾਨੂੰਨੀ ਤਸਦੀਕ ਬਾਕੀ.** ਇਹ ਵਿੱਦਿਅਕ ਅਧਿਐਨ ਖਰੜਾ ਅਕੈਡਮੀ ਮਾਲਕ ਦੇ ਜ਼ਿਲ੍ਹਾ ਅਦਾਲਤ ਅਤੇ ਫ਼ਾਈਲ ਪੜ੍ਹਨ ਵਾਲੇ ਨੋਟਸ (File 12, AC01.C02 ਅਤੇ AC01.C04) ਉੱਤੇ ਆਧਾਰਿਤ ਹੈ. ਇਹ ਕਾਨੂੰਨੀ ਸਲਾਹ ਨਹੀਂ ਹੈ ਅਤੇ ਪ੍ਰਕਾਸ਼ਨ ਲਈ ਮਨਜ਼ੂਰ ਨਹੀਂ ਹੈ.

## ਇਸ ਪਾਠ ਵਿੱਚ ਕੀ ਸ਼ਾਮਲ ਹੈ

ਜ਼ਿਲ੍ਹਾ ਅਦਾਲਤ ਵਿੱਚ ਹਰ ਸਵੇਰ ਦੀ ਸ਼ੁਰੂਆਤ **ਪੇਸ਼ੀ ਸੂਚੀ (Cause List)** ਪੜ੍ਹਨ ਅਤੇ **CIS / eCourts** ਰਾਹੀਂ ਕੇਸ ਦੀ ਸਥਿਤੀ ਜਾਂਚਣ ਨਾਲ ਹੁੰਦੀ ਹੈ. ਔਨਲਾਈਨ ਪੋਰਟਲ ਦੀ ਐਂਟਰੀ ਨੂੰ ਜੱਜ ਦੇ ਦਸਤਖ਼ਤ ਕੀਤੇ ਹੁਕਮ ਦੇ ਬਰਾਬਰ ਮੰਨ ਲੈਣਾ ਨਵੇਂ ਵਕੀਲਾਂ ਦੀ ਸਭ ਤੋਂ ਆਮ ਗ਼ਲਤੀ ਹੈ.

## ਪੇਸ਼ੀ ਸੂਚੀ ਅਤੇ ਕੇਸ-ਕਿਸਮ ਕੋਡ (Case-Type Labels)

ਪੰਜਾਬ ਦੀਆਂ ਜ਼ਿਲ੍ਹਾ ਅਦਾਲਤਾਂ ਵਿੱਚ ਪੇਸ਼ੀ ਸੂਚੀ ਕੇਸਾਂ ਨੂੰ ਪੜਾਅ ਅਨੁਸਾਰ ਵੰਡਦੀ ਹੈ (ਜਿਵੇਂ ਜ਼ਮਾਨਤ, ਹਾਜ਼ਰੀ, ਚਾਰਜ, ਗਵਾਹੀ, ਬਹਿਸ, ਹੁਕਮ). ਆਮ ਕੇਸ-ਕਿਸਮ ਸੰਖੇਪ (**PENDING LOCAL VERIFICATION** — ਜ਼ਿਲ੍ਹੇ ਅਨੁਸਾਰ CIS ਕੋਡਾਂ ਵਿੱਚ ਥੋੜ੍ਹਾ ਫ਼ਰਕ ਹੋ ਸਕਦਾ ਹੈ):

- **CHI:** ਮੈਜਿਸਟ੍ਰੇਟ ਅਦਾਲਤ ਵਿੱਚ ਪੁਲਿਸ ਚਲਾਨ ਕੇਸ.
- **SC:** ਸੈਸ਼ਨ ਕੇਸ (ਸੈਸ਼ਨ ਅਦਾਲਤ ਨੂੰ ਕਮਿਟ ਹੋਇਆ ਮਾਮਲਾ).
- **CRM / BA / ABA:** ਫ਼ੌਜਦਾਰੀ ਫੁਟਕਲ ਅਰਜ਼ੀ ਜਾਂ ਜ਼ਮਾਨਤ ਅਰਜ਼ੀ.
- **COMI / COMA:** ਨਿੱਜੀ ਫ਼ੌਜਦਾਰੀ ਸ਼ਿਕਾਇਤ ਕੇਸ (ਜਿਵੇਂ NI Act ਧਾਰਾ 138).
- **CRA / CRR:** ਸੈਸ਼ਨ ਅਦਾਲਤ ਵਿੱਚ ਫ਼ੌਜਦਾਰੀ ਅਪੀਲ / ਰੀਵਿਜ਼ਨ.
- **NDPS / PC / POCSO:** ਵਿਸ਼ੇਸ਼ ਕਾਨੂੰਨ ਅਧੀਨ ਦਰਜ ਟ੍ਰਾਇਲ ਕੇਸ.

## CNR ਅਤੇ eCourts / CIS ਦੀ ਸਹੀ ਵਰਤੋਂ

- **CNR (Case Number Record):** ਹਰ ਕੇਸ ਦਾ ਵਿਲੱਖਣ 16-ਅੱਖਰੀ ਕੋਡ. ਨਾਮ ਦੇ ਸਪੈਲਿੰਗ ਦੀ ਗ਼ਲਤੀ ਤੋਂ ਬਚਣ ਲਈ ਹਮੇਸ਼ਾ CNR ਰਾਹੀਂ ਖੋਜ ਕਰੋ.
- **ਫ਼ਾਈਲ ਕਵਰ ਬਨਾਮ ਔਨਲਾਈਨ ਰਿਕਾਰਡ:** ਛੇ ਵੇਰਵੇ ਜ਼ਰੂਰ ਮਿਲਾਓ — ਕੇਸ ਨੰਬਰ ਅਤੇ CNR, FIR ਨੰਬਰ ਤੇ ਥਾਣਾ, ਲੱਗੀਆਂ ਧਾਰਾਵਾਂ, ਸਾਰੇ ਮੁਲਜ਼ਮਾਂ ਦੇ ਨਾਮ ਅਤੇ ਹਿਰਾਸਤ ਸਥਿਤੀ, ਅਗਲੀ ਤਾਰੀਖ਼ (NDOH), ਅਤੇ ਅਗਲੀ ਪੇਸ਼ੀ ਦਾ ਮਕਸਦ.
- **ਦਸਤਖ਼ਤ ਕੀਤਾ ਹੁਕਮ ਸਭ ਤੋਂ ਉੱਪਰ ਹੈ:** CIS/eCourts ਉੱਤੇ ਐਂਟਰੀ ਕਲੈਰੀਕਲ ਅੱਪਡੇਟ ਹੁੰਦੀ ਹੈ. ਜੱਜ ਦੇ ਦਸਤਖ਼ਤ ਕੀਤੇ ਜ਼ਿਮਨੀ ਹੁਕਮ (signed order) ਨੂੰ ਪੜ੍ਹੇ ਬਿਨਾਂ ਕਦੇ ਵੀ ਮੁਵੱਕਿਲ ਨੂੰ ਪੱਕੀ ਸਲਾਹ ਨਾ ਦਿਓ.

## ਨਵੇਂ ਵਕੀਲ ਦੀ ਸਵੇਰ ਦੀ ਰੁਟੀਨ

- ਅਦਾਲਤ-ਵਾਰ ਪੇਸ਼ੀ ਸੂਚੀ ਵੇਖ ਕੇ ਹਰ ਕੇਸ ਦਾ **ਸੀਰੀਅਲ ਨੰਬਰ** ਨੋਟ ਕਰੋ.
- ਰੀਡਰ ਤੋਂ ਪੁਸ਼ਟੀ ਕਰੋ ਕਿ ਫ਼ਾਈਲ ਡਾਇਸ ਉੱਤੇ ਲੱਗੀ ਹੋਈ ਹੈ.
- ਆਪਣੀ **ਚੈਂਬਰ ਡਾਇਰੀ** ਵਿੱਚ ਅਗਲੀ ਤਾਰੀਖ਼ ਅਤੇ ਮਕਸਦ ਕੇਵਲ ਰੀਡਰ ਜਾਂ ਦਸਤਖ਼ਤ ਕੀਤੇ ਜ਼ਿਮਨੀ ਹੁਕਮ ਤੋਂ ਪੁਸ਼ਟੀ ਕਰਕੇ ਹੀ ਦਰਜ ਕਰੋ.`,
  },

  "ADV21.10": {
    editorialStage: "draft",
    contentEn: `> **Draft — Legal Verification Pending.** Educational study draft incorporating the academy owner's first-day District Court practice and foundations notes (File 12, AC01.C01 & AC01.C04). Not legal advice and not approved for publication.

## What this lesson covers

Your first independent working day in a District Court combines client intake ethics, procedural discipline (vakalatnama, inspection, cause-list tracking), courtroom address, and a rapid bare-act foundations audit of the client's problem.

## Client Conference, Conflicts, Confidentiality & Scope

- **Conflict check first:** Before hearing sensitive facts, ask for the names of all accused, the complainant, injured persons, and key witnesses to verify that neither you nor your senior chamber already represents an opposing party.
- **Confidentiality:** Reassure the client that disclosures made for legal advice are protected by professional confidentiality (check BSA 2023 professional-communication privilege sections directly on the bare act — **VERIFICATION PENDING — official primary source retrieval pending** for exact BSA section numbering).
- **Engagement scope:** Clearly define what you are engaged for (for example, regular bail only, or full trial representation), what documents the client must supply, and never promise a guaranteed judicial outcome.
- **Document intake checklist:** Collect a copy of the FIR/complaint, arrest memo or remand order (if in custody), earlier bail orders (if any), ID proof of the client/parokar, and a handwritten chronological timeline of events.

## Vakalatnama Formalities & Inspection

- **Vakalatnama / Memo of Appearance:** Execute a properly signed vakalatnama (with advocate enrolment number, address, phone, welfare stamp where required — **PENDING LOCAL VERIFICATION** on current Punjab Bar Council / district welfare-stamp rules). If the accused is in judicial custody, the vakalatnama is signed by the accused and attested by the Jail Superintendent or presented through a memo of appearance with the Court's permission for urgent bail (**PENDING LOCAL VERIFICATION**).
- **File inspection:** Never argue blind. File a formal inspection application (ਮੁਆਇਨਾ ਅਰਜ਼ੀ) before the Ahlmad/Record Keeper and read the actual order sheet, challan index, and earlier orders before your first substantive submission.

## Quick Criminal-Liability & Bare-Act Research Audit (AC01.C01 method)

Before opening any commentary, apply the **bare-act-first method**:

- Identify whether the FIR/complaint falls under **IPC/CrPC/IEA** (pre-1 July 2024 transitional cases under BNSS s. 531 & BSA s. 170) or **BNS/BNSS/BSA** (post-1 July 2024).
- Read the exact wording of the charged section and break it into **statutory ingredients** (act/omission, required *mens rea*, circumstances, result, and any statutory exception).
- Check the **presumption of innocence** and **proof beyond reasonable doubt** baseline: the prosecution must prove every ingredient, while general exceptions (such as private defence, accident, mistake, unsoundness of mind) carry a specific evidentiary burden on the accused under **BSA s. 108** (official text checked; formerly IEA s. 105).
- Distinguish **criminal liability** from **civil wrong** or **regulatory contravention** — many commercial, property, or family disputes are improperly dressed up as criminal FIRs, which becomes a primary ground for bail or quashing.

## Courtroom Address & First-Appearance Etiquette

- Stand straight, address the presiding officer politely as **"May it please the Court"** or **"Your Honour"** (avoid over-deferential or casual language).
- State your appearance clearly and concisely: *"I appear for the applicant/accused [Name], Your Honour. My vakalatnama is on record / being filed today. This matter is fixed for [purpose]."*
- Keep your file indexed with coloured flags (FIR, Arrest/Remand, Earlier Orders, Relevant Bare-Act Section) so you never fumble for a page while the Judge is waiting.`,

    contentPa: `> **ਖਰੜਾ — ਕਾਨੂੰਨੀ ਤਸਦੀਕ ਬਾਕੀ.** ਇਹ ਵਿੱਦਿਅਕ ਅਧਿਐਨ ਖਰੜਾ ਅਕੈਡਮੀ ਮਾਲਕ ਦੇ ਪਹਿਲੇ ਦਿਨ ਦੇ ਅਦਾਲਤੀ ਅਭਿਆਸ ਅਤੇ ਬੁਨਿਆਦੀ ਨੋਟਸ (File 12, AC01.C01 ਅਤੇ AC01.C04) ਉੱਤੇ ਆਧਾਰਿਤ ਹੈ. ਇਹ ਕਾਨੂੰਨੀ ਸਲਾਹ ਨਹੀਂ ਹੈ ਅਤੇ ਪ੍ਰਕਾਸ਼ਨ ਲਈ ਮਨਜ਼ੂਰ ਨਹੀਂ ਹੈ.

## ਇਸ ਪਾਠ ਵਿੱਚ ਕੀ ਸ਼ਾਮਲ ਹੈ

ਜ਼ਿਲ੍ਹਾ ਅਦਾਲਤ ਵਿੱਚ ਤੁਹਾਡਾ ਪਹਿਲਾ ਸੁਤੰਤਰ ਕੰਮਕਾਜੀ ਦਿਨ ਮੁਵੱਕਿਲ ਨਾਲ ਮੁਲਾਕਾਤ, ਵਕਾਲਤਨਾਮਾ ਤੇ ਫ਼ਾਈਲ ਮੁਆਇਨਾ, ਅਦਾਲਤੀ ਸ਼ਿਸ਼ਟਾਚਾਰ, ਅਤੇ ਬੇਅਰ ਐਕਟ ਉੱਤੇ ਆਧਾਰਿਤ ਤੇਜ਼ ਕਾਨੂੰਨੀ ਜਾਂਚ ਨੂੰ ਜੋੜਦਾ ਹੈ.

## ਮੁਵੱਕਿਲ ਨਾਲ ਮੁਲਾਕਾਤ, ਹਿੱਤਾਂ ਦਾ ਟਕਰਾਅ ਅਤੇ ਗੁਪਤਤਾ

- **ਹਿੱਤਾਂ ਦੇ ਟਕਰਾਅ (Conflict Check) ਦੀ ਜਾਂਚ:** ਸੰਵੇਦਨਸ਼ੀਲ ਤੱਥ ਸੁਣਨ ਤੋਂ ਪਹਿਲਾਂ ਸਾਰੇ ਮੁਲਜ਼ਮਾਂ, ਸ਼ਿਕਾਇਤਕਰਤਾ ਅਤੇ ਮੁੱਖ ਗਵਾਹਾਂ ਦੇ ਨਾਮ ਪੁੱਛੋ ਤਾਂ ਜੋ ਪਤਾ ਲੱਗੇ ਕਿ ਤੁਹਾਡਾ ਚੈਂਬਰ ਵਿਰੋਧੀ ਧਿਰ ਦੀ ਪੈਰਵੀ ਤਾਂ ਨਹੀਂ ਕਰ ਰਿਹਾ.
- **ਗੁਪਤਤਾ (Confidentiality):** ਮੁਵੱਕਿਲ ਨੂੰ ਭਰੋਸਾ ਦਿਓ ਕਿ ਕਾਨੂੰਨੀ ਸਲਾਹ ਲਈ ਦੱਸੀਆਂ ਗੱਲਾਂ ਪੇਸ਼ੇਵਰ ਗੁਪਤਤਾ ਅਧੀਨ ਸੁਰੱਖਿਅਤ ਹਨ (**VERIFICATION PENDING — official primary source retrieval pending** — BSA 2023 ਦੀਆਂ ਸਬੰਧਤ ਧਾਰਾਵਾਂ ਬੇਅਰ ਐਕਟ ਤੋਂ ਜਾਂਚੋ).
- **ਕੰਮ ਦਾ ਦਾਇਰਾ:** ਸਾਫ਼ ਕਰੋ ਕਿ ਤੁਸੀਂ ਕੇਵਲ ਜ਼ਮਾਨਤ ਲਈ ਜਾਂ ਪੂਰੇ ਟ੍ਰਾਇਲ ਲਈ ਨਿਯੁਕਤ ਹੋ, ਅਤੇ ਕਦੇ ਵੀ ਕਿਸੇ ਅਦਾਲਤੀ ਫ਼ੈਸਲੇ ਦੀ ਗਾਰੰਟੀ ਨਾ ਦਿਓ.
- **ਦਸਤਾਵੇਜ਼ ਜਾਂਚ-ਸੂਚੀ:** FIR/ਸ਼ਿਕਾਇਤ ਦੀ ਕਾਪੀ, ਗ੍ਰਿਫ਼ਤਾਰੀ/ਰਿਮਾਂਡ ਹੁਕਮ, ਪਿਛਲੇ ਜ਼ਮਾਨਤ ਹੁਕਮ, ਪਛਾਣ ਪੱਤਰ, ਅਤੇ ਘਟਨਾਵਾਂ ਦੀ ਤਾਰੀਖ਼-ਵਾਰ ਸੂਚੀ ਇਕੱਠੀ ਕਰੋ.

## ਵਕਾਲਤਨਾਮਾ ਅਤੇ ਫ਼ਾਈਲ ਮੁਆਇਨਾ

- **ਵਕਾਲਤਨਾਮਾ:** ਸਹੀ ਦਸਤਖ਼ਤ, ਐਨਰੋਲਮੈਂਟ ਨੰਬਰ ਅਤੇ ਲੋੜੀਂਦੀ ਵੈਲਫ਼ੇਅਰ ਸਟੈਂਪ ਸਮੇਤ ਵਕਾਲਤਨਾਮਾ ਦਾਇਰ ਕਰੋ (**PENDING LOCAL VERIFICATION** — ਪੰਜਾਬ ਬਾਰ ਕੌਂਸਲ / ਸਥਾਨਕ ਨਿਯਮਾਂ ਅਨੁਸਾਰ). ਜੇ ਮੁਲਜ਼ਮ ਜੇਲ੍ਹ ਵਿੱਚ ਹੈ, ਤਾਂ ਜੇਲ੍ਹ ਸੁਪਰਡੈਂਟ ਤੋਂ ਤਸਦੀਕਸ਼ੁਦਾ ਵਕਾਲਤਨਾਮਾ ਜਾਂ ਅਦਾਲਤ ਦੀ ਇਜਾਜ਼ਤ ਨਾਲ ਮੈਮੋ ਆਫ਼ ਅਪੀਅਰੈਂਸ ਪੇਸ਼ ਕਰੋ (**PENDING LOCAL VERIFICATION**).
- **ਫ਼ਾਈਲ ਮੁਆਇਨਾ:** ਅਸਲ ਫ਼ਾਈਲ ਵੇਖੇ ਬਿਨਾਂ ਕਦੇ ਬਹਿਸ ਨਾ ਕਰੋ. ਅਹਿਲਮਦ ਕੋਲ ਮੁਆਇਨਾ ਅਰਜ਼ੀ ਦੇ ਕੇ ਜ਼ਿਮਨੀ ਹੁਕਮ ਅਤੇ ਚਲਾਨ ਇੰਡੈਕਸ ਜ਼ਰੂਰ ਪੜ੍ਹੋ.

## ਬੇਅਰ-ਐਕਟ-ਪਹਿਲਾਂ (Bare-Act-First) ਕਾਨੂੰਨੀ ਜਾਂਚ

- ਪਹਿਲਾਂ ਪੁਸ਼ਟੀ ਕਰੋ ਕਿ ਕੇਸ **IPC/CrPC/IEA** (1 ਜੁਲਾਈ 2024 ਤੋਂ ਪਹਿਲਾਂ ਦੇ ਪੈਂਡਿੰਗ ਕੇਸ, BNSS ਧਾਰਾ 531 ਅਤੇ BSA ਧਾਰਾ 170 ਅਨੁਸਾਰ) ਅਧੀਨ ਹੈ ਜਾਂ **BNS/BNSS/BSA** ਅਧੀਨ.
- ਧਾਰਾ ਦੇ ਅਸਲ ਸ਼ਬਦ ਪੜ੍ਹ ਕੇ ਉਸ ਦੇ **ਕਾਨੂੰਨੀ ਤੱਤ (ingredients)** ਵੱਖ ਕਰੋ — ਕਾਰਵਾਈ/ਭੁੱਲ, ਮਾਨਸਿਕ ਇਰਾਦਾ (mens rea), ਹਾਲਾਤ, ਨਤੀਜਾ ਅਤੇ ਅਪਵਾਦ.
- **ਨਿਰਦੋਸ਼ਤਾ ਦੀ ਧਾਰਨਾ** ਅਤੇ **ਸ਼ੱਕ ਤੋਂ ਪਰੇ ਸਬੂਤ** ਨੂੰ ਯਾਦ ਰੱਖੋ: ਇਸਤਗਾਸਾ ਨੇ ਹਰ ਤੱਤ ਸਾਬਤ ਕਰਨਾ ਹੈ, ਜਦਕਿ ਆਮ ਅਪਵਾਦ (ਜਿਵੇਂ ਸਵੈ-ਰੱਖਿਆ, ਦੁਰਘਟਨਾ) ਸਾਬਤ ਕਰਨ ਦਾ ਭਾਰ ਮੁਲਜ਼ਮ ਉੱਤੇ **BSA ਧਾਰਾ 108** (ਅਧਿਕਾਰਤ ਪਾਠ ਜਾਂਚਿਆ ਗਿਆ; ਪਹਿਲਾਂ IEA ਧਾਰਾ 105) ਅਧੀਨ ਹੁੰਦਾ ਹੈ.
- **ਫ਼ੌਜਦਾਰੀ ਅਪਰਾਧ** ਨੂੰ **ਦੀਵਾਨੀ ਵਿਵਾਦ (civil wrong)** ਤੋਂ ਵੱਖ ਕਰੋ — ਕਈ ਜਾਇਦਾਦ ਜਾਂ ਵਪਾਰਕ ਝਗੜੇ ਗ਼ਲਤ ਢੰਗ ਨਾਲ ਫ਼ੌਜਦਾਰੀ FIR ਬਣਾ ਦਿੱਤੇ ਜਾਂਦੇ ਹਨ.

## ਅਦਾਲਤੀ ਸੰਬੋਧਨ

- ਸਿੱਧੇ ਖੜ੍ਹੇ ਹੋ ਕੇ ਜੱਜ ਨੂੰ ਸਤਿਕਾਰ ਨਾਲ **"May it please the Court"** ਜਾਂ **"Your Honour"** ਕਹਿ ਕੇ ਸੰਬੋਧਨ ਕਰੋ.
- ਆਪਣੀ ਹਾਜ਼ਰੀ ਸੰਖੇਪ ਵਿੱਚ ਦੱਸੋ: *"I appear for the applicant/accused [Name], Your Honour. My vakalatnama is on record."*
- ਫ਼ਾਈਲ ਉੱਤੇ ਰੰਗਦਾਰ ਫ਼ਲੈਗ (FIR, ਰਿਮਾਂਡ, ਪਿਛਲੇ ਹੁਕਮ, ਬੇਅਰ ਐਕਟ) ਲਗਾ ਕੇ ਰੱਖੋ.`,
  },

  "ADV25.09": {
    editorialStage: "draft",
    contentEn: `> **Draft — Legal Verification Pending.** Educational study draft incorporating the academy owner's case-file and zimni-order notes (File 12, AC01.C04). Not legal advice and not approved for publication.

## What this lesson covers

Reading a criminal court file is a structured audit, not passive reading. The backbone of the judicial file is the sequence of **Daily Judicial Orders (ਜ਼ਿਮਨੀ ਹੁਕਮ / Zimni Orders)**, which must never be confused with the police Case Diary or the advocate's Chamber Diary.

## Anatomy of a Criminal Court File (Misl / ਮਿਸਲ)

When you inspect a court file before the Ahlmad, verify five core parts in order:

- **Case Cover (ਫ਼ਾਈਲ ਕਵਰ):** Case number, CNR, court name, FIR number/year/police station, sections, parties, and custody indicator.
- **Index Sheet (ਫ਼ਹਿਰਿਸਤ / Index):** Lists every pleading, order, report, and exhibit placed on record with page numbers.
- **Order Sheet (ਜ਼ਿਮਨੀ ਹੁਕਮਨਾਮਾ):** Chronological record of every date of hearing, presence of accused/counsel/APP, applications filed, witnesses examined, and the Judge's signed directions.
- **Pleadings & Police Report:** FIR, remand papers, bail applications/orders, challan under BNSS s. 193 (formerly CrPC s. 173), witness statements under BNSS s. 180 (formerly CrPC s. 161), memos, and FSL/MLR reports.
- **Deposition & Exhibit Folder:** Signed witness statements recorded in court and formally exhibited documents.

## Three Diaries You Must Never Confuse

- **Court Daily Order / Zimni Order (ਜ਼ਿਮਨੀ ਹੁਕਮ):** Public judicial record signed by the presiding officer on each date of hearing. It proves what actually happened in court, whether the accused was present or exempted, whether copies under BNSS s. 230 were supplied, and why an adjournment occurred.
- **Police Case Diary (ਜ਼ਿਮਨੀ ਪੁਲਿਸ / Case Diary, BNSS s. 192; formerly CrPC s. 172):** Day-to-day investigation record maintained by the Investigating Officer. Neither the accused nor counsel has a general right to inspect or call for it as of right, except in the narrow statutory circumstances where the IO uses it to refresh memory or the Court uses it to contradict the IO (**verify exact wording of BNSS s. 192 on the bare act**).
- **Advocate's Chamber Diary (ਵਕੀਲ ਡਾਇਰੀ):** Your private office calendar tracking dates, client instructions, fees, and pending tasks. It has zero evidentiary value in court.

## Inspection & Certified Copies

- **Inspection (ਮੁਆਇਨਾ):** Used to read the file, note zimni dates, check missing documents, and verify signatures.
- **Certified Copy (ਤਸਦੀਕਸ਼ੁਦਾ ਨਕਲ):** Applied through the Copying Agency whenever you must annex an order or deposition to a bail application, revision, or appeal. Always check whether the certified copy carries the Judge's signature date and copying-agency readiness/delivery dates (essential for limitation).

## Fictional Exercise — Spotting Contradictory Dates in a Mock File Packet

> **FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE.** All names, FIR numbers, dates, and orders below are fictional and created strictly for training.

Audit this fictional extract from a Magistrate file (*State of Punjab vs. Harjinder Singh*, FIR No. 412/2026, PS City Sangrur):

- **FIR registration timestamp:** 14.08.2026 at 11:30 AM.
- **Arrest memo on file:** Shows arrest on 14.08.2026 at 09:15 AM (two hours *before* FIR registration, with no GD/DDR explanation).
- **First Zimni Order (15.08.2026):** Records "Accused produced at 04:10 PM, remanded to judicial custody till 29.08.2026" — yet the **eCourts status page** shows next date as 28.08.2026.
- **Challan filing stamp:** Dated 13.10.2026, while the zimni order of 14.10.2026 says "Challan not yet presented; awaiting report."

**Practitioner tasks on this fictional packet:**

- Flag the **pre-FIR arrest gap** (09:15 AM vs. 11:30 AM) for bail and IO cross-examination.
- Rely on the **signed zimni order (29.08.2026)** over eCourts (28.08.2026), and verify with the Reader whether a clerical correction is needed.
- Inspect the Ahlmad's challan receipt register to resolve the **13.10.2026 vs. 14.10.2026** discrepancy immediately, because a single day can determine statutory default bail under **BNSS s. 187** (official text checked; formerly CrPC s. 167).`,

    contentPa: `> **ਖਰੜਾ — ਕਾਨੂੰਨੀ ਤਸਦੀਕ ਬਾਕੀ.** ਇਹ ਵਿੱਦਿਅਕ ਅਧਿਐਨ ਖਰੜਾ ਅਕੈਡਮੀ ਮਾਲਕ ਦੇ ਕੇਸ-ਫ਼ਾਈਲ ਅਤੇ ਜ਼ਿਮਨੀ ਹੁਕਮਾਂ ਵਾਲੇ ਨੋਟਸ (File 12, AC01.C04) ਉੱਤੇ ਆਧਾਰਿਤ ਹੈ. ਇਹ ਕਾਨੂੰਨੀ ਸਲਾਹ ਨਹੀਂ ਹੈ ਅਤੇ ਪ੍ਰਕਾਸ਼ਨ ਲਈ ਮਨਜ਼ੂਰ ਨਹੀਂ ਹੈ.

## ਇਸ ਪਾਠ ਵਿੱਚ ਕੀ ਸ਼ਾਮਲ ਹੈ

ਫ਼ੌਜਦਾਰੀ ਅਦਾਲਤੀ ਫ਼ਾਈਲ ਪੜ੍ਹਨਾ ਇੱਕ ਯੋਜਨਾਬੱਧ ਆਡਿਟ ਹੈ. ਨਿਆਂਇਕ ਫ਼ਾਈਲ ਦੀ ਰੀੜ੍ਹ ਦੀ ਹੱਡੀ **ਰੋਜ਼ਾਨਾ ਨਿਆਂਇਕ ਹੁਕਮ (ਜ਼ਿਮਨੀ ਹੁਕਮ / Zimni Orders)** ਹੁੰਦੇ ਹਨ, ਜਿਨ੍ਹਾਂ ਨੂੰ ਕਦੇ ਵੀ ਪੁਲਿਸ ਕੇਸ ਡਾਇਰੀ ਜਾਂ ਵਕੀਲ ਦੀ ਚੈਂਬਰ ਡਾਇਰੀ ਨਾਲ ਰਲਗੱਡ ਨਹੀਂ ਕਰਨਾ ਚਾਹੀਦਾ.

## ਫ਼ੌਜਦਾਰੀ ਫ਼ਾਈਲ (ਮਿਸਲ) ਦੇ ਪੰਜ ਮੁੱਖ ਹਿੱਸੇ

- **ਫ਼ਾਈਲ ਕਵਰ:** ਕੇਸ ਨੰਬਰ, CNR, ਅਦਾਲਤ, FIR ਨੰਬਰ ਤੇ ਥਾਣਾ, ਧਾਰਾਵਾਂ, ਧਿਰਾਂ ਅਤੇ ਹਿਰਾਸਤ ਸਥਿਤੀ.
- **ਫ਼ਹਿਰਿਸਤ (Index):** ਫ਼ਾਈਲ ਵਿੱਚ ਲੱਗੇ ਹਰ ਦਸਤਾਵੇਜ਼ ਅਤੇ ਪੰਨਾ ਨੰਬਰ ਦੀ ਸੂਚੀ.
- **ਜ਼ਿਮਨੀ ਹੁਕਮਨਾਮਾ (Order Sheet):** ਹਰ ਪੇਸ਼ੀ ਦਾ ਤਾਰੀਖ਼-ਵਾਰ ਰਿਕਾਰਡ, ਹਾਜ਼ਰੀ, ਅਰਜ਼ੀਆਂ ਅਤੇ ਜੱਜ ਦੇ ਦਸਤਖ਼ਤ ਕੀਤੇ ਨਿਰਦੇਸ਼.
- **ਪੁਲਿਸ ਰਿਪੋਰਟ ਅਤੇ ਦਸਤਾਵੇਜ਼:** FIR, ਰਿਮਾਂਡ ਕਾਗ਼ਜ਼, ਜ਼ਮਾਨਤ ਹੁਕਮ, BNSS ਧਾਰਾ 193 ਅਧੀਨ ਚਲਾਨ, BNSS ਧਾਰਾ 180 ਅਧੀਨ ਗਵਾਹਾਂ ਦੇ ਬਿਆਨ, ਫ਼ਰਦਾਂ ਅਤੇ FSL/MLR ਰਿਪੋਰਟਾਂ.
- **ਗਵਾਹੀਆਂ ਅਤੇ ਐਗਜ਼ੀਬਿਟ ਫ਼ੋਲਡਰ:** ਅਦਾਲਤ ਵਿੱਚ ਦਰਜ ਦਸਤਖ਼ਤਸ਼ੁਦਾ ਗਵਾਹੀਆਂ ਅਤੇ ਐਗਜ਼ੀਬਿਟ ਕੀਤੇ ਦਸਤਾਵੇਜ਼.

## ਤਿੰਨ ਡਾਇਰੀਆਂ ਜਿਨ੍ਹਾਂ ਵਿੱਚ ਕਦੇ ਭੁਲੇਖਾ ਨਾ ਖਾਓ

- **ਅਦਾਲਤੀ ਜ਼ਿਮਨੀ ਹੁਕਮ (Court Daily Order):** ਜੱਜ ਵੱਲੋਂ ਹਰ ਪੇਸ਼ੀ ਤੇ ਦਸਤਖ਼ਤ ਕੀਤਾ ਜਨਤਕ ਨਿਆਂਇਕ ਰਿਕਾਰਡ. ਇਹ ਸਾਬਤ ਕਰਦਾ ਹੈ ਕਿ ਅਦਾਲਤ ਵਿੱਚ ਅਸਲ ਵਿੱਚ ਕੀ ਹੋਇਆ ਅਤੇ ਕੀ BNSS ਧਾਰਾ 230 ਅਧੀਨ ਨਕਲਾਂ ਮਿਲੀਆਂ.
- **ਪੁਲਿਸ ਕੇਸ ਡਾਇਰੀ (BNSS ਧਾਰਾ 192; ਪਹਿਲਾਂ CrPC ਧਾਰਾ 172):** ਤਫ਼ਤੀਸ਼ੀ ਅਫ਼ਸਰ ਵੱਲੋਂ ਰੱਖਿਆ ਰੋਜ਼ਾਨਾ ਤਫ਼ਤੀਸ਼ ਰਿਕਾਰਡ. ਮੁਲਜ਼ਮ ਨੂੰ ਇਸ ਨੂੰ ਆਮ ਤੌਰ ਤੇ ਵੇਖਣ ਦਾ ਅਧਿਕਾਰ ਨਹੀਂ ਹੁੰਦਾ, ਸਿਵਾਏ ਸੀਮਤ ਕਾਨੂੰਨੀ ਹਾਲਾਤਾਂ ਦੇ (BNSS ਧਾਰਾ 192 ਬੇਅਰ ਐਕਟ ਤੋਂ ਪੜ੍ਹੋ).
- **ਵਕੀਲ ਦੀ ਚੈਂਬਰ ਡਾਇਰੀ:** ਤੁਹਾਡੇ ਦਫ਼ਤਰ ਦਾ ਨਿੱਜੀ ਕੈਲੰਡਰ. ਅਦਾਲਤ ਵਿੱਚ ਇਸ ਦੀ ਕੋਈ ਸਬੂਤੀ ਕੀਮਤ ਨਹੀਂ ਹੁੰਦੀ.

## ਮੁਆਇਨਾ ਅਤੇ ਤਸਦੀਕਸ਼ੁਦਾ ਨਕਲਾਂ

- **ਮੁਆਇਨਾ (Inspection):** ਫ਼ਾਈਲ ਪੜ੍ਹਨ, ਜ਼ਿਮਨੀ ਤਾਰੀਖ਼ਾਂ ਨੋਟ ਕਰਨ ਅਤੇ ਗੁੰਮ ਦਸਤਾਵੇਜ਼ ਜਾਂਚਣ ਲਈ.
- **ਤਸਦੀਕਸ਼ੁਦਾ ਨਕਲ (Certified Copy):** ਜ਼ਮਾਨਤ, ਰੀਵਿਜ਼ਨ ਜਾਂ ਅਪੀਲ ਨਾਲ ਲਗਾਉਣ ਲਈ ਕਾਪੀਇੰਗ ਏਜੰਸੀ ਰਾਹੀਂ ਪ੍ਰਾਪਤ ਕੀਤੀ ਜਾਂਦੀ ਹੈ.

## ਕਾਲਪਨਿਕ ਅਭਿਆਸ — ਫ਼ਾਈਲ ਵਿੱਚ ਤਾਰੀਖ਼ਾਂ ਦੇ ਵਿਰੋਧਾਭਾਸ ਫੜਨਾ

> **FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE (ਕਾਲਪਨਿਕ ਵਿੱਦਿਅਕ ਨਮੂਨਾ · ਦਾਖ਼ਲੇ ਲਈ ਨਹੀਂ).** ਹੇਠ ਲਿਖੇ ਸਾਰੇ ਨਾਮ, FIR ਨੰਬਰ ਅਤੇ ਤਾਰੀਖ਼ਾਂ ਕੇਵਲ ਸਿਖਲਾਈ ਲਈ ਕਾਲਪਨਿਕ ਹਨ.

ਕਾਲਪਨਿਕ ਮੈਜਿਸਟ੍ਰੇਟ ਫ਼ਾਈਲ (*State of Punjab vs. Harjinder Singh*, FIR No. 412/2026, PS City Sangrur) ਦਾ ਆਡਿਟ ਕਰੋ:

- **FIR ਦਰਜ ਹੋਣ ਦਾ ਸਮਾਂ:** 14.08.2026 ਸਵੇਰੇ 11:30 ਵਜੇ.
- **ਗ੍ਰਿਫ਼ਤਾਰੀ ਮੈਮੋ:** 14.08.2026 ਸਵੇਰੇ 09:15 ਵਜੇ (FIR ਤੋਂ ਦੋ ਘੰਟੇ ਪਹਿਲਾਂ, ਬਿਨਾਂ ਕਿਸੇ DDR ਸਪੱਸ਼ਟੀਕਰਨ ਦੇ).
- **ਪਹਿਲਾ ਜ਼ਿਮਨੀ ਹੁਕਮ (15.08.2026):** ਅਗਲੀ ਤਾਰੀਖ਼ 29.08.2026 ਦਰਜ ਕਰਦਾ ਹੈ, ਪਰ eCourts ਉੱਤੇ 28.08.2026 ਦਿਖਾਈ ਦਿੰਦੀ ਹੈ.
- **ਚਲਾਨ ਮੋਹਰ:** 13.10.2026, ਜਦਕਿ 14.10.2026 ਦਾ ਜ਼ਿਮਨੀ ਹੁਕਮ ਲਿਖਦਾ ਹੈ "ਚਲਾਨ ਹਾਲੇ ਪੇਸ਼ ਨਹੀਂ ਹੋਇਆ".

**ਅਭਿਆਸ ਦੇ ਮੁੱਖ ਨੁਕਤੇ:**

- FIR ਤੋਂ ਪਹਿਲਾਂ ਗ੍ਰਿਫ਼ਤਾਰੀ (09:15 AM ਬਨਾਮ 11:30 AM) ਨੂੰ ਜ਼ਮਾਨਤ ਅਤੇ IO ਦੀ ਜਿਰ੍ਹਾ ਲਈ ਨੋਟ ਕਰੋ.
- eCourts ਦੀ ਬਜਾਏ ਦਸਤਖ਼ਤ ਕੀਤੇ ਜ਼ਿਮਨੀ ਹੁਕਮ (29.08.2026) ਉੱਤੇ ਭਰੋਸਾ ਕਰੋ.
- 13.10.2026 ਬਨਾਮ 14.10.2026 ਦੇ ਫ਼ਰਕ ਦੀ ਤੁਰੰਤ ਅਹਿਲਮਦ ਰਜਿਸਟਰ ਤੋਂ ਜਾਂਚ ਕਰੋ, ਕਿਉਂਕਿ ਇੱਕ ਦਿਨ ਦਾ ਫ਼ਰਕ **BNSS ਧਾਰਾ 187** (ਅਧਿਕਾਰਤ ਪਾਠ ਜਾਂਚਿਆ ਗਿਆ; ਪਹਿਲਾਂ CrPC ਧਾਰਾ 167) ਅਧੀਨ ਡਿਫ਼ਾਲਟ ਜ਼ਮਾਨਤ ਤੈਅ ਕਰ ਸਕਦਾ ਹੈ.`,
  },

  "ADV25.10": {
    editorialStage: "draft",
    contentEn: `> **Draft — Legal Verification Pending.** Educational study draft incorporating the academy owner's foundations of criminal law notes (File 12, AC01.C01), checked against official BNSS/BSA bare acts where marked. Not legal advice and not approved for publication.

## What this lesson covers

A strong defence or prosecution brief is never a narrative summary of the client's story. It is a structured legal audit built on the **foundations of criminal law** — mapping raw facts against legislative domains, offence elements, *mens rea*, general exceptions, stages of participation, and proof burdens.

## Three Legislative Domains & the 1 July 2024 Transition

Every criminal brief must locate each issue in its correct statutory domain:

- **Substantive Criminal Law:** Defines offences, general exceptions, and punishments — **Bharatiya Nyaya Sanhita, 2023 (BNS)** replacing the Indian Penal Code, 1860 (IPC), plus special statutes (NDPS, POCSO, Arms, Excise, NI Act).
- **Procedural Criminal Law:** Governs FIR, arrest, remand, bail, investigation, trial, and appeal — **Bharatiya Nagarik Suraksha Sanhita, 2023 (BNSS)** replacing CrPC 1973 (savings under **BNSS s. 531**, official text checked).
- **Law of Evidence:** Governs relevancy, admissibility, electronic records, burdens, and witness examination — **Bharatiya Sakshya Adhiniyam, 2023 (BSA)** replacing the Indian Evidence Act, 1872 (savings under **BSA s. 170**, official text checked).
- **Crime vs. Civil Wrong vs. Regulatory Contravention:** Always test whether the alleged act truly discloses criminal *mens rea* or is merely a breach of contract, civil property dispute, or regulatory non-compliance. Remember that civil and criminal remedies can run concurrently where independent criminal ingredients are genuinely made out.

## Elements of an Offence & Mens Rea Matrix

Break every charged offence into six analytical boxes before drafting your brief:

- **Actus reus (Act or illegal omission):** What exact physical conduct or breach of legal duty is alleged.
- **Mens rea (Guilty mind):** Identify the exact statutory mental state — *intention*, *knowledge*, *dishonestly*, *fraudulently*, *rashness*, or *negligence*. Strict-liability statutory offences are narrow exceptions and must be verified from the exact statute.
- **Causation & Circumstances:** Did the accused's act directly cause the prohibited result, and were required statutory circumstances (such as age, possession, public-servant status) present.
- **General Exceptions:** Capacity/infancy, mistake of fact (not law), consent, necessity, accident, unsoundness of mind, and right of private defence (**VERIFICATION PENDING — official primary source retrieval pending** for exact BNS 2023 section numbers; verify each exception directly in the BNS bare act). Under **BSA s. 108** (official text checked), the burden of proving circumstances bringing the case within a general exception lies on the accused (on preponderance of probabilities — **VERIFICATION PENDING — official primary source retrieval pending** for case-law standard).
- **Stages & Participation:** Distinguish non-punishable **preparation** from punishable **attempt**, and check vicarious/group liability triggers — **abetment**, **common intention**, **criminal conspiracy**, and **common object / unlawful assembly** (verify exact BNS 2023 sections on the bare act before citing).
- **Classification & Punishment:** Check maximum sentence, fine/community service alternatives (BNSS s. 23 checked), and whether the offence is cognizable, bailable, or compoundable.

## Five-Step Brief Construction (Fact -> Issue -> Element -> Source -> Unknown)

Apply this disciplined matrix to every client narrative:

> **FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE.** Fictional client scenario for brief-building practice only.

- **Fictional Narrative:** Client *Balwinder Singh* (Sangrur) took Rs. 4,50,000 from complainant *Ramesh Kumar* under a written agreement to sell agricultural land, later failed to execute the sale deed citing a family stay order, and an FIR for cheating and criminal breach of trust has been registered.
- **Fact:** Written agreement exists; earnest money received by bank transfer; civil suit and stay order allegedly exist; no allegation of forged title at inception.
- **Issue:** Does non-performance of an agreement to sell disclose dishonest intention *at the inception* of the transaction, or is it a civil breach of contract.
- **Element:** Cheating requires deception and dishonest inducement *from the very beginning*; criminal breach of trust requires entrustment and dishonest misappropriation (cannot ordinarily coexist on identical facts without distinct ingredients — **VERIFICATION PENDING — official primary source retrieval pending** for Supreme Court authority).
- **Source:** Exact BNS/IPC cheating & CBT sections; BNSS s. 482 (anticipatory bail) or s. 480/483 (regular bail); BSA ss. 104–105 (burden of proof, official text checked).
- **Unknowns to verify before filing:** Exact date of the family stay order (before or after the agreement?), whether any civil suit for specific performance is already pending, and whether the client is willing to deposit or account for the earnest money.

## Essential Latin & Practical Brief Phrases (Lexical Working Meanings)

- **Prima facie:** At first sight; whether the record on its face discloses ingredients of an offence.
- **Ingredients:** The mandatory statutory elements that must all be proved for conviction.
- **Locus standi:** Legal standing to approach the court or oppose a proceeding.
- **In limine:** At the very threshold, before full hearing on merits.`,

    contentPa: `> **ਖਰੜਾ — ਕਾਨੂੰਨੀ ਤਸਦੀਕ ਬਾਕੀ.** ਇਹ ਵਿੱਦਿਅਕ ਅਧਿਐਨ ਖਰੜਾ ਅਕੈਡਮੀ ਮਾਲਕ ਦੇ ਫ਼ੌਜਦਾਰੀ ਕਾਨੂੰਨ ਦੀਆਂ ਬੁਨਿਆਦਾਂ ਵਾਲੇ ਨੋਟਸ (File 12, AC01.C01) ਅਤੇ ਅਧਿਕਾਰਤ BNSS/BSA ਪਾਠਾਂ ਦੀ ਜਾਂਚ ਉੱਤੇ ਆਧਾਰਿਤ ਹੈ. ਇਹ ਕਾਨੂੰਨੀ ਸਲਾਹ ਨਹੀਂ ਹੈ ਅਤੇ ਪ੍ਰਕਾਸ਼ਨ ਲਈ ਮਨਜ਼ੂਰ ਨਹੀਂ ਹੈ.

## ਇਸ ਪਾਠ ਵਿੱਚ ਕੀ ਸ਼ਾਮਲ ਹੈ

ਮਜ਼ਬੂਤ ਬਚਾਅ ਜਾਂ ਇਸਤਗਾਸਾ ਬ੍ਰੀਫ਼ (brief) ਕਦੇ ਵੀ ਮੁਵੱਕਿਲ ਦੀ ਕਹਾਣੀ ਦਾ ਸਾਰ ਨਹੀਂ ਹੁੰਦਾ. ਇਹ **ਫ਼ੌਜਦਾਰੀ ਕਾਨੂੰਨ ਦੀਆਂ ਬੁਨਿਆਦਾਂ** ਉੱਤੇ ਬਣਿਆ ਇੱਕ ਢਾਂਚਾਗਤ ਕਾਨੂੰਨੀ ਆਡਿਟ ਹੁੰਦਾ ਹੈ.

## ਤਿੰਨ ਕਾਨੂੰਨੀ ਖੇਤਰ ਅਤੇ 1 ਜੁਲਾਈ 2024 ਦਾ ਬਦਲਾਅ

- **ਮੂਲ ਫ਼ੌਜਦਾਰੀ ਕਾਨੂੰਨ (Substantive Law):** ਅਪਰਾਧ, ਆਮ ਅਪਵਾਦ ਅਤੇ ਸਜ਼ਾਵਾਂ — **ਭਾਰਤੀ ਨਿਆਂ ਸੰਹਿਤਾ, 2023 (BNS)** (ਪਹਿਲਾਂ IPC 1860) ਅਤੇ ਵਿਸ਼ੇਸ਼ ਕਾਨੂੰਨ (NDPS, POCSO, Arms, Excise, NI Act).
- **ਪ੍ਰਕਿਰਿਆਤਮਕ ਕਾਨੂੰਨ (Procedural Law):** FIR, ਗ੍ਰਿਫ਼ਤਾਰੀ, ਰਿਮਾਂਡ, ਜ਼ਮਾਨਤ, ਤਫ਼ਤੀਸ਼, ਟ੍ਰਾਇਲ ਅਤੇ ਅਪੀਲ — **ਭਾਰਤੀ ਨਾਗਰਿਕ ਸੁਰੱਖਿਆ ਸੰਹਿਤਾ, 2023 (BNSS)** (ਪਹਿਲਾਂ CrPC 1973; ਬਚਾਅ ਧਾਰਾ **BNSS ਧਾਰਾ 531**, ਅਧਿਕਾਰਤ ਪਾਠ ਜਾਂਚਿਆ ਗਿਆ).
- **ਸਬੂਤ ਦਾ ਕਾਨੂੰਨ (Law of Evidence):** ਪ੍ਰਸੰਗਿਕਤਾ, ਸਵੀਕਾਰਯੋਗਤਾ, ਇਲੈਕਟ੍ਰਾਨਿਕ ਰਿਕਾਰਡ ਅਤੇ ਗਵਾਹੀ — **ਭਾਰਤੀ ਸਾਕਸ਼ ਅਧਿਨਿਯਮ, 2023 (BSA)** (ਪਹਿਲਾਂ IEA 1872; ਬਚਾਅ ਧਾਰਾ **BSA ਧਾਰਾ 170**, ਅਧਿਕਾਰਤ ਪਾਠ ਜਾਂਚਿਆ ਗਿਆ).
- **ਅਪਰਾਧ ਬਨਾਮ ਦੀਵਾਨੀ ਵਿਵਾਦ:** ਹਮੇਸ਼ਾ ਜਾਂਚੋ ਕਿ ਕੀ ਕਥਿਤ ਕਾਰਵਾਈ ਵਿੱਚ ਅਸਲ ਅਪਰਾਧਕ ਇਰਾਦਾ (mens rea) ਹੈ ਜਾਂ ਇਹ ਕੇਵਲ ਕਰਾਰ ਦੀ ਉਲੰਘਣਾ ਜਾਂ ਦੀਵਾਨੀ ਝਗੜਾ ਹੈ.

## ਅਪਰਾਧ ਦੇ ਤੱਤ ਅਤੇ Mens Rea ਮੈਟ੍ਰਿਕਸ

- **Actus reus (ਕਾਰਵਾਈ ਜਾਂ ਗ਼ੈਰ-ਕਾਨੂੰਨੀ ਭੁੱਲ):** ਕਿਹੜੀ ਠੋਸ ਕਾਰਵਾਈ ਦਾ ਦੋਸ਼ ਹੈ.
- **Mens rea (ਦੋਸ਼ੀ ਮਾਨਸਿਕ ਸਥਿਤੀ):** ਇਰਾਦਾ (intention), ਗਿਆਨ (knowledge), ਬੇਈਮਾਨੀ (dishonestly), ਧੋਖਾਧੜੀ (fraudulently), ਲਾਪਰਵਾਹੀ (rashness/negligence).
- **ਕਾਰਨ-ਪ੍ਰਭਾਵ ਅਤੇ ਹਾਲਾਤ:** ਕੀ ਮੁਲਜ਼ਮ ਦੀ ਕਾਰਵਾਈ ਨਾਲ ਸਿੱਧਾ ਨਤੀਜਾ ਨਿਕਲਿਆ.
- **ਆਮ ਅਪਵਾਦ (General Exceptions):** ਸਵੈ-ਰੱਖਿਆ, ਦੁਰਘਟਨਾ, ਤੱਥ ਦੀ ਭੁੱਲ, ਅਸਮਰੱਥਾ, ਸਹਿਮਤੀ, ਲੋੜ (**VERIFICATION PENDING — official primary source retrieval pending** — BNS 2023 ਦੀਆਂ ਸਹੀ ਧਾਰਾਵਾਂ ਬੇਅਰ ਐਕਟ ਤੋਂ ਜਾਂਚੋ). **BSA ਧਾਰਾ 108** (ਅਧਿਕਾਰਤ ਪਾਠ ਜਾਂਚਿਆ ਗਿਆ) ਅਧੀਨ ਅਪਵਾਦ ਸਾਬਤ ਕਰਨ ਦਾ ਭਾਰ ਮੁਲਜ਼ਮ ਉੱਤੇ ਹੁੰਦਾ ਹੈ.
- **ਪੜਾਅ ਅਤੇ ਭਾਗੀਦਾਰੀ:** ਤਿਆਰੀ (preparation) ਬਨਾਮ ਕੋਸ਼ਿਸ਼ (attempt), ਉਕਸਾਹਟ (abetment), ਸਾਂਝਾ ਇਰਾਦਾ (common intention), ਅਪਰਾਧਕ ਸਾਜ਼ਿਸ਼ (conspiracy), ਅਤੇ ਸਾਂਝਾ ਉਦੇਸ਼ (common object).

## ਪੰਜ-ਕਦਮੀ ਬ੍ਰੀਫ਼ ਨਿਰਮਾਣ (ਤੱਥ -> ਮੁੱਦਾ -> ਤੱਤ -> ਸਰੋਤ -> ਅਣਜਾਣ ਨੁਕਤੇ)

> **FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE (ਕਾਲਪਨਿਕ ਵਿੱਦਿਅਕ ਨਮੂਨਾ · ਦਾਖ਼ਲੇ ਲਈ ਨਹੀਂ).**

- **ਕਾਲਪਨਿਕ ਮਾਮਲਾ:** ਬਲਵਿੰਦਰ ਸਿੰਘ (ਸੰਗਰੂਰ) ਨੇ ਜ਼ਮੀਨ ਵੇਚਣ ਦੇ ਇਕਰਾਰਨਾਮੇ ਅਧੀਨ ਰਮੇਸ਼ ਕੁਮਾਰ ਤੋਂ 4,50,000 ਰੁਪਏ ਬਿਆਨਾ ਲਿਆ, ਬਾਅਦ ਵਿੱਚ ਪਰਿਵਾਰਕ ਸਟੇਅ ਹੁਕਮ ਕਾਰਨ ਰਜਿਸਟਰੀ ਨਹੀਂ ਹੋਈ ਅਤੇ ਧੋਖਾਧੜੀ ਦੀ FIR ਦਰਜ ਹੋ ਗਈ.
- **ਤੱਥ:** ਲਿਖਤੀ ਇਕਰਾਰਨਾਮਾ ਅਤੇ ਬੈਂਕ ਟਰਾਂਸਫ਼ਰ ਮੌਜੂਦ; ਸ਼ੁਰੂਆਤ ਵਿੱਚ ਜਾਅਲੀ ਮਾਲਕੀ ਦਾ ਕੋਈ ਦੋਸ਼ ਨਹੀਂ.
- **ਮੁੱਦਾ:** ਕੀ ਇਕਰਾਰਨਾਮੇ ਦੀ ਪਾਲਣਾ ਨਾ ਹੋਣਾ ਸ਼ੁਰੂਆਤੀ ਧੋਖਾਧੜੀ ਹੈ ਜਾਂ ਦੀਵਾਨੀ ਵਿਵਾਦ.
- **ਤੱਤ:** ਧੋਖਾਧੜੀ ਲਈ *ਸ਼ੁਰੂਆਤ ਤੋਂ ਹੀ* ਬੇਈਮਾਨ ਇਰਾਦਾ ਜ਼ਰੂਰੀ ਹੈ (**VERIFICATION PENDING — official primary source retrieval pending**).
- **ਸਰੋਤ:** ਸਬੰਧਤ BNS/IPC ਧਾਰਾਵਾਂ; BNSS ਧਾਰਾ 482/480/483; BSA ਧਾਰਾਵਾਂ 104–105 (ਅਧਿਕਾਰਤ ਪਾਠ ਜਾਂਚਿਆ ਗਿਆ).
- **ਦਾਖ਼ਲੇ ਤੋਂ ਪਹਿਲਾਂ ਜਾਂਚਣਯੋਗ ਅਣਜਾਣ ਨੁਕਤੇ:** ਸਟੇਅ ਹੁਕਮ ਦੀ ਅਸਲ ਤਾਰੀਖ਼, ਕੀ ਦੀਵਾਨੀ ਮੁਕੱਦਮਾ ਪਹਿਲਾਂ ਤੋਂ ਪੈਂਡਿੰਗ ਹੈ, ਅਤੇ ਬਿਆਨੇ ਦੀ ਰਕਮ ਦਾ ਹਿਸਾਬ.

## ਜ਼ਰੂਰੀ ਅਦਾਲਤੀ ਸ਼ਬਦਾਵਲੀ

- **Prima facie:** ਪਹਿਲੀ ਨਜ਼ਰੇ; ਕੀ ਰਿਕਾਰਡ ਤੋਂ ਅਪਰਾਧ ਦੇ ਤੱਤ ਨਜ਼ਰ ਆਉਂਦੇ ਹਨ.
- **Ingredients:** ਅਪਰਾਧ ਸਾਬਤ ਕਰਨ ਲਈ ਲਾਜ਼ਮੀ ਕਾਨੂੰਨੀ ਤੱਤ.
- **Locus standi:** ਅਦਾਲਤ ਵਿੱਚ ਜਾਣ ਜਾਂ ਵਿਰੋਧ ਕਰਨ ਦਾ ਕਾਨੂੰਨੀ ਅਧਿਕਾਰ.
- **In limine:** ਸ਼ੁਰੂਆਤੀ ਪੜਾਅ ਤੇ ਹੀ (ਪੂਰੀ ਸੁਣਵਾਈ ਤੋਂ ਪਹਿਲਾਂ).`,
  },
};
