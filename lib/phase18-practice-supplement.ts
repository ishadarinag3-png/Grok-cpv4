/**
 * Subject Phase 18 — supplementary practitioner study block from the academy owner's
 * research discussion on motor accident practice (criminal, MACT and insurance).
 * English + Punjabi (Gurmukhi) only. Draft — Legal Verification Pending.
 */

export interface Phase18SupplementPoint {
  id: string;
  headingEn: string;
  headingPa: string;
  en: string;
  pa: string;
  verification: string;
}

export const PHASE18_PRACTICE_SUPPLEMENT_STATUS = 'Draft — Legal Verification Pending';
export const PHASE18_PRACTICE_SUPPLEMENT_STATUS_PA = 'ਖਰੜਾ — ਕਾਨੂੰਨੀ ਤਸਦੀਕ ਬਾਕੀ';

export const PHASE18_PRACTICE_SUPPLEMENT: Phase18SupplementPoint[] = [
  {
    id: 'p18-sup-third-party-insurance',
    headingEn: 'Third-party insurance: who must be insured and who pays the award',
    headingPa: 'ਤੀਜੀ ਧਿਰ ਬੀਮਾ: ਬੀਮਾ ਕਿਸ ਲਈ ਲਾਜ਼ਮੀ ਹੈ ਅਤੇ ਅਵਾਰਡ ਕੌਣ ਦਿੰਦਾ ਹੈ',
    en: 'Sec. 146 MV Act requires insurance against third-party risks before a motor vehicle is used in a public place, subject to its own terms. Sec. 147 sets out the requirements of such policies and limits of liability. Sec. 150(1) requires the insurer, after a certificate of insurance has been issued, to pay to the person entitled the sum payable under a judgment or award in respect of a liability required to be covered, as if that person were the decree holder, even if the insurer may be entitled to avoid or cancel the policy, subject to the section. Sec. 150(2) entitles an insurer given notice of the proceedings to be made a party and to defend on specified grounds, including breach of specified policy conditions such as use or driving by a person not duly licensed.',
    pa: 'ਐਮ.ਵੀ. ਐਕਟ ਦੀ ਧਾਰਾ 146 ਆਪਣੀਆਂ ਸ਼ਰਤਾਂ ਦੇ ਅਧੀਨ, ਜਨਤਕ ਥਾਂ ਉੱਤੇ ਮੋਟਰ ਵਾਹਨ ਵਰਤਣ ਤੋਂ ਪਹਿਲਾਂ ਤੀਜੀ ਧਿਰ ਦੇ ਖ਼ਤਰਿਆਂ ਵਿਰੁੱਧ ਬੀਮਾ ਲਾਜ਼ਮੀ ਕਰਦੀ ਹੈ. ਧਾਰਾ 147 ਅਜਿਹੀਆਂ ਪਾਲਿਸੀਆਂ ਦੀਆਂ ਲੋੜਾਂ ਅਤੇ ਦੇਣਦਾਰੀ ਦੀਆਂ ਹੱਦਾਂ ਦੱਸਦੀ ਹੈ. ਧਾਰਾ 150(1) ਅਨੁਸਾਰ ਬੀਮਾ ਸਰਟੀਫਿਕੇਟ ਜਾਰੀ ਹੋਣ ਤੋਂ ਬਾਅਦ, ਬੀਮਾਕਰਤਾ ਨੂੰ, ਧਾਰਾ ਦੇ ਅਧੀਨ, ਹੱਕਦਾਰ ਵਿਅਕਤੀ ਨੂੰ ਉਹ ਰਕਮ ਦੇਣੀ ਪੈਂਦੀ ਹੈ ਜੋ ਢੱਕੀ ਜਾਣ ਵਾਲੀ ਦੇਣਦਾਰੀ ਬਾਰੇ ਫ਼ੈਸਲੇ ਜਾਂ ਅਵਾਰਡ ਅਧੀਨ ਦੇਣੀ ਬਣਦੀ ਹੈ, ਜਿਵੇਂ ਉਹ ਵਿਅਕਤੀ ਡਿਗਰੀਦਾਰ ਹੋਵੇ, ਭਾਵੇਂ ਬੀਮਾਕਰਤਾ ਪਾਲਿਸੀ ਤੋਂ ਬਚਣ ਜਾਂ ਰੱਦ ਕਰਨ ਦਾ ਹੱਕਦਾਰ ਹੋਵੇ. ਧਾਰਾ 150(2) ਉਸ ਬੀਮਾਕਰਤਾ ਨੂੰ, ਜਿਸ ਨੂੰ ਕਾਰਵਾਈ ਦਾ ਨੋਟਿਸ ਦਿੱਤਾ ਗਿਆ ਹੋਵੇ, ਧਿਰ ਬਣਾਏ ਜਾਣ ਅਤੇ ਦੱਸੇ ਆਧਾਰਾਂ ਉੱਤੇ ਬਚਾਅ ਕਰਨ ਦਾ ਹੱਕ ਦਿੰਦੀ ਹੈ, ਜਿਨ੍ਹਾਂ ਵਿੱਚ ਪਾਲਿਸੀ ਦੀਆਂ ਦੱਸੀਆਂ ਸ਼ਰਤਾਂ ਦੀ ਉਲੰਘਣਾ ਸ਼ਾਮਲ ਹੈ, ਜਿਵੇਂ ਵਰਤੋਂ ਜਾਂ ਉਸ ਵਿਅਕਤੀ ਵੱਲੋਂ ਚਲਾਉਣਾ ਜੋ ਠੀਕ ਤਰ੍ਹਾਂ ਲਾਇਸੰਸਸ਼ੁਦਾ ਨਹੀਂ.',
    verification: 'Verified against the cached official India Code Motor Vehicles Act text (ss. 146, 147, 150). Later amendments: VERIFICATION PENDING — official primary source retrieval pending.',
  },
  {
    id: 'p18-sup-pay-and-recover',
    headingEn: 'Insurer defences and "pay and recover"',
    headingPa: 'ਬੀਮਾਕਰਤਾ ਦੇ ਬਚਾਅ ਅਤੇ "ਪਹਿਲਾਂ ਅਦਾ ਕਰੋ, ਫਿਰ ਵਸੂਲੋ"',
    en: 'The owner\'s notes explain that courts sometimes direct the insurer to satisfy a third-party award and then recover from the owner or driver, often called "pay and recover", especially where a licence or permit breach is alleged. The leading authorities named in the notes are Supreme Court decisions on driving licences and recovery rights. Those judgments were not retrieved from api.sci.gov.in in this pass, so they are VERIFICATION PENDING — official primary source retrieval pending. Read the award to see whether recovery rights were actually granted and on what finding.',
    pa: 'ਮਾਲਕ ਦੇ ਨੋਟ ਸਮਝਾਉਂਦੇ ਹਨ ਕਿ ਅਦਾਲਤਾਂ ਕਈ ਵਾਰ ਬੀਮਾਕਰਤਾ ਨੂੰ ਤੀਜੀ ਧਿਰ ਦਾ ਅਵਾਰਡ ਪਹਿਲਾਂ ਦੇਣ ਅਤੇ ਫਿਰ ਮਾਲਕ ਜਾਂ ਡਰਾਈਵਰ ਤੋਂ ਵਸੂਲਣ ਦਾ ਨਿਰਦੇਸ਼ ਦਿੰਦੀਆਂ ਹਨ, ਜਿਸ ਨੂੰ ਅਕਸਰ "ਪਹਿਲਾਂ ਅਦਾ ਕਰੋ, ਫਿਰ ਵਸੂਲੋ" ਕਿਹਾ ਜਾਂਦਾ ਹੈ, ਖ਼ਾਸ ਕਰਕੇ ਜਿੱਥੇ ਲਾਇਸੈਂਸ ਜਾਂ ਪਰਮਿਟ ਦੀ ਉਲੰਘਣਾ ਦਾ ਦੋਸ਼ ਹੋਵੇ. ਨੋਟਾਂ ਵਿੱਚ ਦੱਸੇ ਮੁੱਖ ਫ਼ੈਸਲੇ ਡਰਾਈਵਿੰਗ ਲਾਇਸੈਂਸਾਂ ਅਤੇ ਵਸੂਲੀ ਅਧਿਕਾਰਾਂ ਬਾਰੇ ਸੁਪਰੀਮ ਕੋਰਟ ਦੇ ਫ਼ੈਸਲੇ ਹਨ. ਇਸ ਵਾਰ ਉਹ ਫ਼ੈਸਲੇ api.sci.gov.in ਤੋਂ ਪ੍ਰਾਪਤ ਨਹੀਂ ਕੀਤੇ ਗਏ, ਇਸ ਲਈ ਉਹ VERIFICATION PENDING — official primary source retrieval pending ਹਨ. ਅਵਾਰਡ ਪੜ੍ਹੋ ਕਿ ਕੀ ਵਸੂਲੀ ਦੇ ਅਧਿਕਾਰ ਅਸਲ ਵਿੱਚ ਦਿੱਤੇ ਗਏ ਅਤੇ ਕਿਸ ਨਿਰਣੇ ਉੱਤੇ.',
    verification: 'Case law VERIFICATION PENDING — official primary source retrieval pending.',
  },
  {
    id: 'p18-sup-limitation-166-3',
    headingEn: 'Six-month limit for claim petitions: Sec. 166(3)',
    headingPa: 'ਦਾਅਵਾ ਪਟੀਸ਼ਨਾਂ ਲਈ ਛੇ ਮਹੀਨੇ ਦੀ ਹੱਦ: ਧਾਰਾ 166(3)',
    en: 'Sec. 166(3) MV Act, as it stands in the cached official text, says: "No application for compensation shall be entertained unless it is made within six months of the occurrence of the accident." Sec. 166(4) requires the Claims Tribunal to treat an accident report forwarded under Sec. 159 as an application for compensation. Sec. 166(2) lets the claimant choose the tribunal for the area of the accident, the claimant\'s residence or business, or the defendant\'s residence. Whether, and how, the six-month limit has been affected by later judicial orders or amendments is VERIFICATION PENDING — official primary source retrieval pending. Diary the accident date and the six-month date immediately.',
    pa: 'ਸੰਭਾਲੇ ਅਧਿਕਾਰਤ ਪਾਠ ਅਨੁਸਾਰ ਐਮ.ਵੀ. ਐਕਟ ਦੀ ਧਾਰਾ 166(3) ਕਹਿੰਦੀ ਹੈ: "No application for compensation shall be entertained unless it is made within six months of the occurrence of the accident." ਧਾਰਾ 166(4) ਕਲੇਮ ਟ੍ਰਿਬਿਊਨਲ ਨੂੰ ਧਾਰਾ 159 ਅਧੀਨ ਭੇਜੀ ਹਾਦਸਾ ਰਿਪੋਰਟ ਨੂੰ ਮੁਆਵਜ਼ੇ ਦੀ ਅਰਜ਼ੀ ਮੰਨਣ ਲਈ ਕਹਿੰਦੀ ਹੈ. ਧਾਰਾ 166(2) ਦਾਅਵੇਦਾਰ ਨੂੰ ਹਾਦਸੇ ਵਾਲੇ ਇਲਾਕੇ, ਦਾਅਵੇਦਾਰ ਦੀ ਰਿਹਾਇਸ਼ ਜਾਂ ਕਾਰੋਬਾਰ, ਜਾਂ ਪ੍ਰਤੀਵਾਦੀ ਦੀ ਰਿਹਾਇਸ਼ ਵਾਲਾ ਟ੍ਰਿਬਿਊਨਲ ਚੁਣਨ ਦਿੰਦੀ ਹੈ. ਬਾਅਦ ਦੇ ਨਿਆਂਇਕ ਹੁਕਮਾਂ ਜਾਂ ਸੋਧਾਂ ਨੇ ਛੇ ਮਹੀਨੇ ਦੀ ਹੱਦ ਨੂੰ ਪ੍ਰਭਾਵਿਤ ਕੀਤਾ ਹੈ ਜਾਂ ਨਹੀਂ ਅਤੇ ਕਿਵੇਂ, ਇਹ VERIFICATION PENDING — official primary source retrieval pending ਹੈ. ਹਾਦਸੇ ਦੀ ਤਾਰੀਖ਼ ਅਤੇ ਛੇ ਮਹੀਨੇ ਦੀ ਤਾਰੀਖ਼ ਤੁਰੰਤ ਡਾਇਰੀ ਵਿੱਚ ਦਰਜ ਕਰੋ.',
    verification: 'Sec. 166(2)–(4) verified against cached official India Code text. Judicial treatment of s. 166(3): VERIFICATION PENDING — official primary source retrieval pending.',
  },
  {
    id: 'p18-sup-fixed-compensation-164',
    headingEn: 'Fixed compensation under Sec. 164 and the election under Sec. 167',
    headingPa: 'ਧਾਰਾ 164 ਅਧੀਨ ਨਿਸ਼ਚਿਤ ਮੁਆਵਜ਼ਾ ਅਤੇ ਧਾਰਾ 167 ਅਧੀਨ ਚੋਣ',
    en: 'Sec. 164(1) makes the owner or authorised insurer liable to pay, in the case of death or grievous hurt due to an accident arising out of the use of a motor vehicle, five lakh rupees in case of death or two and a half lakh rupees in case of grievous hurt. Sec. 164(2) says the claimant is not required to plead or establish wrongful act, neglect or default. Sec. 166 provides that where a person accepts compensation under Sec. 164 in accordance with the procedure under Sec. 149, the claims petition before the Claims Tribunal lapses. Sec. 167 gives an option, where death or injury gives rise to a claim under the MV Act and also under the Workmen\'s Compensation Act, 1923 (now the Employee\'s Compensation Act), to claim under either Act but not both. The commencement dates of the post-2019 provisions are VERIFICATION PENDING — official primary source retrieval pending.',
    pa: 'ਧਾਰਾ 164(1) ਮੋਟਰ ਵਾਹਨ ਦੀ ਵਰਤੋਂ ਤੋਂ ਹੋਏ ਹਾਦਸੇ ਕਾਰਨ ਮੌਤ ਜਾਂ ਗੰਭੀਰ ਸੱਟ ਦੀ ਹਾਲਤ ਵਿੱਚ ਮਾਲਕ ਜਾਂ ਅਧਿਕਾਰਤ ਬੀਮਾਕਰਤਾ ਨੂੰ ਮੌਤ ਦੀ ਹਾਲਤ ਵਿੱਚ ਪੰਜ ਲੱਖ ਰੁਪਏ ਜਾਂ ਗੰਭੀਰ ਸੱਟ ਦੀ ਹਾਲਤ ਵਿੱਚ ਢਾਈ ਲੱਖ ਰੁਪਏ ਦੇਣ ਦਾ ਜ਼ਿੰਮੇਵਾਰ ਬਣਾਉਂਦੀ ਹੈ. ਧਾਰਾ 164(2) ਕਹਿੰਦੀ ਹੈ ਕਿ ਦਾਅਵੇਦਾਰ ਨੂੰ ਗ਼ਲਤ ਕੰਮ, ਅਣਗਹਿਲੀ ਜਾਂ ਕੁਤਾਹੀ ਦਾ ਦਾਅਵਾ ਜਾਂ ਸਬੂਤ ਦੇਣ ਦੀ ਲੋੜ ਨਹੀਂ. ਧਾਰਾ 166 ਵਿੱਚ ਵਿਵਸਥਾ ਹੈ ਕਿ ਜਿੱਥੇ ਕੋਈ ਵਿਅਕਤੀ ਧਾਰਾ 149 ਅਧੀਨ ਕਾਰਜਵਿਧੀ ਅਨੁਸਾਰ ਧਾਰਾ 164 ਅਧੀਨ ਮੁਆਵਜ਼ਾ ਸਵੀਕਾਰ ਕਰਦਾ ਹੈ, ਉੱਥੇ ਕਲੇਮ ਟ੍ਰਿਬਿਊਨਲ ਅੱਗੇ ਦਾਅਵਾ ਪਟੀਸ਼ਨ ਖ਼ਤਮ ਹੋ ਜਾਂਦੀ ਹੈ. ਧਾਰਾ 167 ਉੱਥੇ ਚੋਣ ਦਿੰਦੀ ਹੈ ਜਿੱਥੇ ਮੌਤ ਜਾਂ ਸੱਟ ਤੋਂ ਐਮ.ਵੀ. ਐਕਟ ਅਧੀਨ ਅਤੇ ਵਰਕਮੈਨ ਕੰਪਨਸੇਸ਼ਨ ਐਕਟ, 1923 (ਹੁਣ ਕਰਮਚਾਰੀ ਮੁਆਵਜ਼ਾ ਐਕਟ) ਅਧੀਨ ਵੀ ਦਾਅਵਾ ਬਣਦਾ ਹੋਵੇ: ਦੋਵਾਂ ਵਿੱਚੋਂ ਕਿਸੇ ਇੱਕ ਐਕਟ ਅਧੀਨ ਦਾਅਵਾ, ਦੋਵਾਂ ਅਧੀਨ ਨਹੀਂ. 2019 ਤੋਂ ਬਾਅਦ ਦੀਆਂ ਵਿਵਸਥਾਵਾਂ ਦੀਆਂ ਲਾਗੂ ਹੋਣ ਦੀਆਂ ਤਾਰੀਖ਼ਾਂ VERIFICATION PENDING — official primary source retrieval pending ਹਨ.',
    verification: 'ss. 164, 166 proviso and 167 verified against cached official India Code text. Commencement: VERIFICATION PENDING — official primary source retrieval pending.',
  },
  {
    id: 'p18-sup-accident-report-rules-2022',
    headingEn: 'Accident reports and the 2022 rules',
    headingPa: 'ਹਾਦਸਾ ਰਿਪੋਰਟਾਂ ਅਤੇ 2022 ਦੇ ਨਿਯਮ',
    en: 'The owner\'s notes refer to the Central Motor Vehicles (Fifth Amendment) Rules, 2022, described as introducing a detailed accident report / e-DAR procedure with time-bound police reports in prescribed forms. Those rules were not retrieved in this pass: VERIFICATION PENDING — official primary source retrieval pending. The statutory anchor is Sec. 159 MV Act, which requires the police officer to give information regarding the accident; check its text and the applicable rules before relying on any timeline. A Supreme Court decision on the DAR procedure named in the notes is also VERIFICATION PENDING — official primary source retrieval pending.',
    pa: 'ਮਾਲਕ ਦੇ ਨੋਟ ਕੇਂਦਰੀ ਮੋਟਰ ਵਾਹਨ (ਪੰਜਵੀਂ ਸੋਧ) ਨਿਯਮ, 2022 ਦਾ ਹਵਾਲਾ ਦਿੰਦੇ ਹਨ, ਜਿਨ੍ਹਾਂ ਬਾਰੇ ਕਿਹਾ ਗਿਆ ਹੈ ਕਿ ਉਹ ਵਿਸਤ੍ਰਿਤ ਹਾਦਸਾ ਰਿਪੋਰਟ / ਈ-ਡੀ.ਏ.ਆਰ. ਕਾਰਜਵਿਧੀ ਲਿਆਏ, ਜਿਸ ਵਿੱਚ ਨਿਰਧਾਰਤ ਫਾਰਮਾਂ ਵਿੱਚ ਸਮਾਂ-ਬੱਧ ਪੁਲਿਸ ਰਿਪੋਰਟਾਂ ਹਨ. ਇਸ ਵਾਰ ਉਹ ਨਿਯਮ ਪ੍ਰਾਪਤ ਨਹੀਂ ਕੀਤੇ ਗਏ: VERIFICATION PENDING — official primary source retrieval pending. ਕਾਨੂੰਨੀ ਆਧਾਰ ਐਮ.ਵੀ. ਐਕਟ ਦੀ ਧਾਰਾ 159 ਹੈ, ਜੋ ਪੁਲਿਸ ਅਧਿਕਾਰੀ ਨੂੰ ਹਾਦਸੇ ਬਾਰੇ ਜਾਣਕਾਰੀ ਦੇਣ ਲਈ ਕਹਿੰਦੀ ਹੈ; ਕਿਸੇ ਸਮਾਂ-ਸੀਮਾ ਉੱਤੇ ਭਰੋਸਾ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਇਸ ਦਾ ਪਾਠ ਅਤੇ ਲਾਗੂ ਨਿਯਮ ਜਾਂਚੋ. ਨੋਟਾਂ ਵਿੱਚ ਦੱਸਿਆ ਡੀ.ਏ.ਆਰ. ਕਾਰਜਵਿਧੀ ਬਾਰੇ ਸੁਪਰੀਮ ਕੋਰਟ ਦਾ ਫ਼ੈਸਲਾ ਵੀ VERIFICATION PENDING — official primary source retrieval pending ਹੈ.',
    verification: 'Sec. 159 heading checked in cached official text. 2022 rules and case law: VERIFICATION PENDING — official primary source retrieval pending.',
  },
  {
    id: 'p18-sup-criminal-overlap',
    headingEn: 'Criminal prosecution and MACT claim: overlap without merger',
    headingPa: 'ਫ਼ੌਜਦਾਰੀ ਮੁਕੱਦਮਾ ਅਤੇ ਐਮ.ਏ.ਸੀ.ਟੀ. ਦਾਅਵਾ: ਆਪਸੀ ਸੰਬੰਧ, ਪਰ ਇੱਕ ਨਹੀਂ',
    en: 'The notes list the study set for the criminal side: BNS ss. 281, 125(a), 125(b), 106(1) and 106(2); BNSS s. 194 (inquest) and ss. 497 and 503 (interim custody / supurdari); and BSA provisions on expert and electronic evidence. Keep a common document index (FIR, site plan, MLR or post-mortem, mechanical inspection, insurance policy) but keep the standards separate: proof beyond reasonable doubt in the criminal trial, and the tribunal\'s own standard in the claim. An acquittal or conviction does not by itself decide the claim. The commencement of BNS s. 106(2) is already marked VERIFICATION PENDING in the Phase 18 crosswalk.',
    pa: 'ਨੋਟ ਫ਼ੌਜਦਾਰੀ ਪਾਸੇ ਲਈ ਅਧਿਐਨ ਸਮੱਗਰੀ ਦੱਸਦੇ ਹਨ: BNS ਧਾਰਾ 281, 125(a), 125(b), 106(1) ਅਤੇ 106(2); BNSS ਧਾਰਾ 194 (ਮੌਤ ਦੀ ਜਾਂਚ) ਅਤੇ ਧਾਰਾ 497 ਅਤੇ 503 (ਆਰਜ਼ੀ ਹਿਰਾਸਤ / ਸਪੁਰਦਾਰੀ); ਅਤੇ ਮਾਹਿਰ ਅਤੇ ਇਲੈਕਟ੍ਰਾਨਿਕ ਸਬੂਤ ਬਾਰੇ BSA ਦੀਆਂ ਵਿਵਸਥਾਵਾਂ. ਸਾਂਝੀ ਦਸਤਾਵੇਜ਼ ਸੂਚੀ (FIR, ਮੌਕਾ ਨਕਸ਼ਾ, ਐਮ.ਐਲ.ਆਰ. ਜਾਂ ਪੋਸਟ-ਮਾਰਟਮ, ਮਕੈਨੀਕਲ ਜਾਂਚ, ਬੀਮਾ ਪਾਲਿਸੀ) ਰੱਖੋ ਪਰ ਮਾਪਦੰਡ ਵੱਖ ਰੱਖੋ: ਫ਼ੌਜਦਾਰੀ ਮੁਕੱਦਮੇ ਵਿੱਚ ਵਾਜਬ ਸ਼ੱਕ ਤੋਂ ਪਰੇ ਸਬੂਤ, ਅਤੇ ਦਾਅਵੇ ਵਿੱਚ ਟ੍ਰਿਬਿਊਨਲ ਦਾ ਆਪਣਾ ਮਾਪਦੰਡ. ਬਰੀ ਹੋਣਾ ਜਾਂ ਦੋਸ਼ੀ ਠਹਿਰਾਇਆ ਜਾਣਾ ਆਪਣੇ ਆਪ ਦਾਅਵੇ ਦਾ ਫ਼ੈਸਲਾ ਨਹੀਂ ਕਰਦਾ. BNS ਧਾਰਾ 106(2) ਦੇ ਲਾਗੂ ਹੋਣ ਨੂੰ ਪੜਾਅ 18 ਦੇ ਕ੍ਰਾਸਵਾਕ ਵਿੱਚ ਪਹਿਲਾਂ ਹੀ VERIFICATION PENDING ਦੱਸਿਆ ਗਿਆ ਹੈ.',
    verification: 'Cross-reference only; see the Phase 18 crosswalk for provision-level status.',
  },
  {
    id: 'p18-sup-quantum-study',
    headingEn: 'Quantum study sequence',
    headingPa: 'ਮੁਆਵਜ਼ਾ ਗਣਨਾ ਦਾ ਅਧਿਐਨ ਕ੍ਰਮ',
    en: 'The notes suggest studying the multiplier method, future prospects, conventional heads (loss of estate, consortium, funeral expenses), the different forms of consortium, and the difference between physical impairment and functional disability. The Supreme Court decisions named for these points were not retrieved from api.sci.gov.in in this pass: VERIFICATION PENDING — official primary source retrieval pending. Use the Phase 18 compensation worksheet with disputed and missing inputs rather than fixed figures.',
    pa: 'ਨੋਟ ਗੁਣਾਂਕ ਢੰਗ, ਭਵਿੱਖ ਦੀਆਂ ਸੰਭਾਵਨਾਵਾਂ, ਰਵਾਇਤੀ ਮੱਦਾਂ (ਸੰਪਦਾ ਦਾ ਨੁਕਸਾਨ, ਸਾਥ ਦਾ ਨੁਕਸਾਨ, ਅੰਤਿਮ ਸੰਸਕਾਰ ਖ਼ਰਚੇ), ਸਾਥ ਦੇ ਨੁਕਸਾਨ ਦੇ ਵੱਖ-ਵੱਖ ਰੂਪ, ਅਤੇ ਸਰੀਰਕ ਕਮਜ਼ੋਰੀ ਤੇ ਕਾਰਜਸ਼ੀਲ ਅਪੰਗਤਾ ਵਿੱਚ ਫ਼ਰਕ ਦਾ ਅਧਿਐਨ ਕਰਨ ਦਾ ਸੁਝਾਅ ਦਿੰਦੇ ਹਨ. ਇਨ੍ਹਾਂ ਨੁਕਤਿਆਂ ਲਈ ਦੱਸੇ ਸੁਪਰੀਮ ਕੋਰਟ ਦੇ ਫ਼ੈਸਲੇ ਇਸ ਵਾਰ api.sci.gov.in ਤੋਂ ਪ੍ਰਾਪਤ ਨਹੀਂ ਕੀਤੇ ਗਏ: VERIFICATION PENDING — official primary source retrieval pending. ਪੱਕੇ ਅੰਕੜਿਆਂ ਦੀ ਥਾਂ ਵਿਵਾਦਿਤ ਅਤੇ ਗੁੰਮ ਜਾਣਕਾਰੀ ਵਾਲੀ ਪੜਾਅ 18 ਦੀ ਮੁਆਵਜ਼ਾ ਵਰਕਸ਼ੀਟ ਵਰਤੋ.',
    verification: 'Case law VERIFICATION PENDING — official primary source retrieval pending.',
  },
];
