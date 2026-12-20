/**
 * Criminal Law Practice Academy (CLPA) — Navigation, Directory & Homepage Infrastructure Catalogue
 * Covers P02.16 (Sections 3, 6, 7, 12), P02.17, P02.19, P02.20, P02.21, A02.02, and Phase 03 Curriculum Expansion.
 * Preserves all Phase 01–02 canonical IDs and maps active Phase 03 directories directly to Modules 00–10.
 */

export type FeatureAvailability =
  | 'available'
  | 'educational-content-pending'
  | 'integration-pending'
  | 'planned-phase';

export interface PracticalQuestionEntry {
  id: string;
  question: string;
  punjabiHint: string;
  officeContext: string;
  guidanceEn?: string;
  guidancePa?: string;
  courtDeskPath?: string;
  status: FeatureAvailability;
  href: string;
  linkedModuleLabel: string;
}

export interface PracticeDirectoryEntry {
  slug: string;
  title: string;
  punjabiTitle: string;
  scope: string;
  scopePa?: string;
  courtDeskOrientation?: string;
  status: FeatureAvailability;
  href: string;
  existingCourseId?: string;
  linkedCourseSlug?: string;
  targetPhase: string;
}

export interface EvidenceTopicEntry {
  slug: string;
  title: string;
  statuteAxis: string;
  summary: string;
  summaryPa?: string;
  courtroomGuidance?: string;
  status: FeatureAvailability;
  href: string;
  linkedCourseSlug?: string;
}

export interface PracticeToolEntry {
  slug: string;
  title: string;
  summary: string;
  status: FeatureAvailability;
  href: string;
  targetPhase: string;
}

export interface CommercialTierEntry {
  id: string;
  name: string;
  status: 'available' | 'proposed';
  availabilityLabel: string;
  summary: string;
  highlights: string[];
}

export interface DailyCourtPortalEntry {
  id: string;
  courtName: string;
  jurisdiction: string;
  portalUrl: string;
  directSearchUrl?: string;
  directSearchLabel?: string;
  sourceStatus: 'official-source-available' | 'integration-pending';
  feedStatus: 'integration-pending' | 'no-reviewed-judgments';
  lastSourceCheckLabel: string;
  scopeNote: string;
}

export const PRACTICAL_QUESTIONS: PracticalQuestionEntry[] = [
  {
    id: 'q-criminal-complaint',
    question: 'Where is a criminal complaint submitted?',
    punjabiHint: 'ਇਸਤਗਾਸਾ (Private Complaint) ਕਿੱਥੇ ਦਾਖ਼ਲ ਹੁੰਦਾ ਹੈ? (ਧਾਰਾ 223 BNSS / 200 CrPC)',
    officeContext: 'Central Filing Counter (CIS/CNR Registration) → Illaqa Magistrate / Duty Magistrate (Sangrur & Sunam) → Reader (Peshkar) & Criminal Ahlmad',
    guidanceEn:
      'A private criminal complaint (Istagasa) is filed at the Central Filing Counter of the District Courts Sangrur or Sub-Divisional Courts Sunam with court-fee stamps, Vakalatnama, list of witnesses, and supporting documents. After CIS generates a 16-digit CNR number, the file is allotted to the Illaqa Magistrate. Under Section 223 BNSS 2023 (for post-01 July 2024 complaints), the Magistrate examines the complainant and witnesses on oath and — importantly — must grant the proposed accused an opportunity of being heard before taking cognizance.',
    guidancePa:
      'ਨਿੱਜੀ ਫੌਜਦਾਰੀ ਸ਼ਿਕਾਇਤ (ਇਸਤਗਾਸਾ) ਜ਼ਿਲ੍ਹਾ ਅਦਾਲਤ ਸੰਗਰੂਰ ਜਾਂ ਸਬ-ਡਵੀਜ਼ਨਲ ਅਦਾਲਤ ਸੁਨਾਮ ਦੇ ਸੈਂਟਰਲ ਫਾਈਲਿੰਗ ਕਾਊਂਟਰ ਉੱਤੇ ਕੋਰਟ-ਫ਼ੀਸ, ਵਕਾਲਤਨਾਮਾ, ਗਵਾਹਾਂ ਦੀ ਸੂਚੀ ਅਤੇ ਦਸਤਾਵੇਜ਼ਾਂ ਸਮੇਤ ਦਾਖ਼ਲ ਕੀਤੀ ਜਾਂਦੀ ਹੈ. CIS ਰਾਹੀਂ 16-ਅੰਕਾਂ ਦਾ CNR ਨੰਬਰ ਮਿਲਣ ਤੋਂ ਬਾਅਦ ਮਿਸਲ ਇਲਾਕਾ ਮੈਜਿਸਟ੍ਰੇਟ ਕੋਲ ਲੱਗਦੀ ਹੈ. ਧਾਰਾ 223 BNSS ਅਧੀਨ ਮੈਜਿਸਟ੍ਰੇਟ ਸ਼ਿਕਾਇਤਕਰਤਾ ਦੇ ਬਿਆਨ ਦਰਜ ਕਰਦਾ ਹੈ ਅਤੇ ਸੰਗਿਆਨ (Cognizance) ਲੈਣ ਤੋਂ ਪਹਿਲਾਂ ਮੁਲਜ਼ਮ ਨੂੰ ਸੁਣਵਾਈ ਦਾ ਮੌਕਾ ਦੇਣਾ ਲਾਜ਼ਮੀ ਹੈ.',
    courtDeskPath: 'Central Filing Counter (Suvidha) → CIS CNR Allotment → Illaqa Magistrate Reader (Peshkar) → Criminal Ahlmad',
    status: 'available',
    href: '/courses/module-10-private-complaints-ni-act-po-remedies/private-complaints-223-bnss-ni-act-and-po-quashing',
    linkedModuleLabel: 'Module 10 — Private Complaints (Sec. 223 BNSS) & NI Act',
  },
  {
    id: 'q-after-fir',
    question: 'What follows registration of an FIR?',
    punjabiHint: 'ਐਫ਼.ਆਈ.ਆਰ. ਦਰਜ ਹੋਣ ਤੋਂ ਬਾਅਦ ਪੁਲਿਸ ਅਤੇ ਅਦਾਲਤੀ ਕਾਰਵਾਈ ਕਿਵੇਂ ਚੱਲਦੀ ਹੈ?',
    officeContext: 'Police Station Munshi (CCTNS & Register I) → Special Report to Illaqa Magistrate (s. 176 BNSS) → Spot Investigation, Search/Seizure (s. 105 BNSS) & First Remand (s. 187 BNSS)',
    guidanceEn:
      'Immediately upon FIR registration under Section 173 BNSS (old Section 154 CrPC), the SHO supplies a free copy to the informant and dispatches the Special Report to the Illaqa Magistrate forthwith (Punjab Police Rule 24.5). Investigation proceeds with spot inspection, site plan (Naksha Mauka), witness statements (s. 180 BNSS / s. 161 CrPC), mandatory audio-video recording of search/seizure (s. 105 BNSS), and forensic inspection for offences punishable with 7+ years (s. 176(3) BNSS). Where arrest is not mandatory (offences up to 7 years), notice of appearance under Section 35(3) BNSS is issued; if arrested, the accused must be produced before the Magistrate within 24 hours.',
    guidancePa:
      'ਧਾਰਾ 173 BNSS ਅਧੀਨ FIR ਦਰਜ ਹੁੰਦੇ ਹੀ SHO ਸ਼ਿਕਾਇਤਕਰਤਾ ਨੂੰ ਮੁਫ਼ਤ ਨਕਲ ਦਿੰਦਾ ਹੈ ਅਤੇ ਪੰਜਾਬ ਪੁਲਿਸ ਨਿਯਮ 24.5 ਅਧੀਨ ਤੁਰੰਤ ਇਲਾਕਾ ਮੈਜਿਸਟ੍ਰੇਟ ਨੂੰ ਸਪੈਸ਼ਲ ਰਿਪੋਰਟ ਭੇਜਦਾ ਹੈ. ਇਸ ਤੋਂ ਬਾਅਦ ਤਫ਼ਤੀਸ਼ ਸ਼ੁਰੂ ਹੁੰਦੀ ਹੈ: ਨਕਸ਼ਾ ਮੌਕਾ, ਧਾਰਾ 180 BNSS ਅਧੀਨ ਗਵਾਹਾਂ ਦੇ ਬਿਆਨ, ਧਾਰਾ 105 BNSS ਅਧੀਨ ਜ਼ਬਤੀ ਦੀ ਵੀਡੀਓਗ੍ਰਾਫੀ ਅਤੇ 7 ਸਾਲ ਤੋਂ ਵੱਧ ਸਜ਼ਾ ਵਾਲੇ ਜੁਰਮਾਂ ਵਿੱਚ ਫੋਰੈਂਸਿਕ ਜਾਂਚ. ਜੇਕਰ ਗ੍ਰਿਫ਼ਤਾਰੀ ਹੁੰਦੀ ਹੈ, ਤਾਂ 24 ਘੰਟਿਆਂ ਅੰਦਰ ਮੈਜਿਸਟ੍ਰੇਟ ਸਾਹਮਣੇ ਪੇਸ਼ੀ ਲਾਜ਼ਮੀ ਹੈ.',
    courtDeskPath: 'Police Station MHC (Register I & II) → Special Messenger → Illaqa Magistrate Endorsement → Naib Court Remand Desk',
    status: 'available',
    href: '/courses/module-1-fir-investigation-remand-bnss/opposing-police-remand-section-187-bnss',
    linkedModuleLabel: 'Module 01 — FIR, Investigation & Remand Practice',
  },
  {
    id: 'q-bail-application',
    question: 'Where does a bail application go?',
    punjabiHint: 'ਰੈਗੂਲਰ ਅਤੇ ਅਗਾਊਂ ਜ਼ਮਾਨਤ ਅਰਜ਼ੀ ਕਿੱਥੇ ਲੱਗਦੀ ਹੈ ਅਤੇ ਰੋਬਕਾਰ ਕਿਵੇਂ ਨਿਕਲਦੀ ਹੈ?',
    officeContext: 'Filing Counter → Illaqa Magistrate (s. 480 BNSS) or Sessions Judge / Special Court Sangrur (s. 482/483 BNSS) → Naib Court Notice → Ahlmad Bail Bond & Robkar',
    guidanceEn:
      'Regular bail in Magistrate-triable non-bailable offences is filed before the Illaqa Magistrate under Section 480 BNSS (old s. 437 CrPC). If rejected — or in Sessions-triable, NDPS, POCSO, or Anticipatory Bail matters — the application goes to the District & Sessions Judge / notified Special Judge at Sangrur under Sections 482/483 BNSS (old ss. 438/439 CrPC) or the Punjab & Haryana High Court. Once bail is granted, counsel furnishes bail bonds (Zamanatnama) and personal bond (Muchalka) with surety solvency proof (Jamabandi Fard / RC / FDR) before the Magistrate/Ahlmad so the Robkar reaches District Jail Sangrur the same day.',
    guidancePa:
      'ਮੈਜਿਸਟ੍ਰੇਟ ਅਦਾਲਤ ਵਾਲੇ ਗੈਰ-ਜ਼ਮਾਨਤੀ ਜੁਰਮਾਂ ਵਿੱਚ ਰੈਗੂਲਰ ਜ਼ਮਾਨਤ ਅਰਜ਼ੀ ਧਾਰਾ 480 BNSS ਅਧੀਨ ਇਲਾਕਾ ਮੈਜਿਸਟ੍ਰੇਟ ਕੋਲ ਲੱਗਦੀ ਹੈ. ਖ਼ਾਰਜ ਹੋਣ ਉੱਤੇ ਜਾਂ ਸੈਸ਼ਨ/NDPS/ਅਗਾਊਂ ਜ਼ਮਾਨਤ ਲਈ ਅਰਜ਼ੀ ਸੈਸ਼ਨ ਜੱਜ ਸੰਗਰੂਰ (ਧਾਰਾ 482/483 BNSS) ਜਾਂ ਪੰਜਾਬ ਅਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ ਵਿੱਚ ਦਾਖ਼ਲ ਹੁੰਦੀ ਹੈ. ਜ਼ਮਾਨਤ ਮਨਜ਼ੂਰ ਹੋਣ ਤੋਂ ਬਾਅਦ ਅਹਿਲਮਦ ਕੋਲ ਜ਼ਾਮਿਨ ਦੀ ਫਰਦ ਜਮ੍ਹਾਂਬੰਦੀ ਜਾਂ RC ਸਮੇਤ ਜ਼ਮਾਨਤਨਾਮਾ ਤੇ ਮੁਚਲਕਾ ਭਰ ਕੇ ਜ਼ਿਲ੍ਹਾ ਜੇਲ੍ਹ ਸੰਗਰੂਰ ਲਈ ਰੋਬਕਾਰ ਜਾਰੀ ਕਰਵਾਈ ਜਾਂਦੀ ਹੈ.',
    courtDeskPath: 'Central Filing Counter → Sessions/Magistrate Reader → Naib Court (Zimni/Police File) → Criminal Ahlmad (Surety & Robkar)',
    status: 'available',
    href: '/courses/module-2-bail-jurisprudence-punjab-practice/bail-drafting-and-surety-robkar-workflow',
    linkedModuleLabel: 'Module 02 — Bail Practice (Sangrur & P&H HC)',
  },
  {
    id: 'q-after-challan',
    question: 'What happens after a challan is presented?',
    punjabiHint: 'ਚਲਾਨ ਪੇਸ਼ ਹੋਣ ਤੋਂ ਬਾਅਦ ਨਕਲਾਂ, ਕਮਿਟਲ ਅਤੇ ਚਾਰਜ ਫ੍ਰੇਮਿੰਗ ਕਿਵੇਂ ਹੁੰਦੀ ਹੈ?',
    officeContext: 'IO & Prosecution Branch → Naib Court → Criminal Ahlmad Scrutiny → Supply of Copies (s. 230 BNSS / s. 207 CrPC) → Committal (s. 232) or Charge Hearing',
    guidanceEn:
      'Once the IO submits the Final Report (Challan) under Section 193 BNSS (old s. 173 CrPC) through the Prosecution Branch and Naib Court, the Criminal Ahlmad checks annexures and enters the case on the court docket. On appearance of the accused, the Magistrate must supply free copies of the police report, FIR, witness statements, and relied-upon documents within 14 days (s. 230 BNSS). If the offence is exclusively triable by the Court of Session, the Magistrate commits the case under Section 232 BNSS; otherwise the Trial Court hears discharge/charge arguments before framing formal Charges.',
    guidancePa:
      'ਜਦੋਂ IO ਪ੍ਰਾਸੀਕਿਊਸ਼ਨ ਬ੍ਰਾਂਚ ਅਤੇ ਨਾਇਬ ਕੋਰਟ ਰਾਹੀਂ ਧਾਰਾ 193 BNSS ਅਧੀਨ ਚਲਾਨ ਪੇਸ਼ ਕਰਦਾ ਹੈ, ਤਾਂ ਫੌਜਦਾਰੀ ਅਹਿਲਮਦ ਦਸਤਾਵੇਜ਼ਾਂ ਦੀ ਜਾਂਚ ਕਰਕੇ ਮਿਸਲ ਅਦਾਲਤ ਵਿੱਚ ਲਗਾਉਂਦਾ ਹੈ. ਮੁਲਜ਼ਮ ਦੀ ਹਾਜ਼ਰੀ ਉੱਤੇ ਧਾਰਾ 230 BNSS ਅਧੀਨ 14 ਦਿਨਾਂ ਅੰਦਰ ਚਲਾਨ, FIR, ਬਿਆਨਾਂ ਅਤੇ ਦਸਤਾਵੇਜ਼ਾਂ ਦੀਆਂ ਮੁਫ਼ਤ ਨਕਲਾਂ ਦਿੱਤੀਆਂ ਜਾਂਦੀਆਂ ਹਨ. ਜੇਕਰ ਜੁਰਮ ਸੈਸ਼ਨ-ਟ੍ਰਾਇਲ ਯੋਗ ਹੋਵੇ ਤਾਂ ਧਾਰਾ 232 BNSS ਅਧੀਨ ਕੇਸ ਸੈਸ਼ਨ ਕੋਰਟ ਨੂੰ ਕਮਿਟ ਕੀਤਾ ਜਾਂਦਾ ਹੈ, ਨਹੀਂ ਤਾਂ ਡਿਸਚਾਰਜ ਅਤੇ ਚਾਰਜ ਫ੍ਰੇਮਿੰਗ ਉੱਤੇ ਬਹਿਸ ਹੁੰਦੀ ਹੈ.',
    courtDeskPath: 'Prosecution Branch (ADA Scrutiny) → Naib Court → Criminal Ahlmad → Presiding Officer (s. 230 Copies & Charge)',
    status: 'available',
    href: '/courses/module-6-criminal-trial-charge-to-arguments/discharge-and-framing-of-charge-bnss-trial',
    linkedModuleLabel: 'Module 06 — Discharge & Framing of Charge',
  },
  {
    id: 'q-seized-property',
    question: 'How is seized property released?',
    punjabiHint: 'ਜ਼ਬਤ ਵਾਹਨ ਜਾਂ ਸਮਾਨ ਦੀ ਸੁਪਰਦਾਰੀ (Supurdari) ਦੀ ਪੂਰੀ ਪ੍ਰਕਿਰਿਆ ਕੀ ਹੈ?',
    officeContext: 'Supurdari Application (ss. 497/503 BNSS) → Police Station Malkhana Report & RC Verification → Court Release Order → Supurdarinama Bond & Robkar to SHO',
    guidanceEn:
      'The registered owner moves a Supurdari application under Sections 497/503 BNSS (old ss. 451/457 CrPC) before the Illaqa Magistrate or Special Court attaching the Registration Certificate (RC), insurance, Aadhaar, and seizure memo. The court calls a Police Report from the concerned SHO/MHC confirming ownership, verification of engine/chassis numbers, and whether confiscation proceedings (such as under Section 78(2) Punjab Excise Act or NDPS Act) are pending. Upon allowance, photographs and a Panchnama are prepared, a Supurdarinama bond with surety is accepted by the Ahlmad, and a Robkar is issued to the SHO for physical release from Malkhana.',
    guidancePa:
      'ਵਾਹਨ ਜਾਂ ਸਮਾਨ ਦਾ ਰਜਿਸਟਰਡ ਮਾਲਕ ਧਾਰਾ 497/503 BNSS ਅਧੀਨ RC, ਬੀਮਾ, ਆਧਾਰ ਕਾਰਡ ਅਤੇ ਫਰਦ ਕਬਜ਼ਾ ਸਮੇਤ ਇਲਾਕਾ ਮੈਜਿਸਟ੍ਰੇਟ ਜਾਂ ਸਪੈਸ਼ਲ ਕੋਰਟ ਵਿੱਚ ਸੁਪਰਦਾਰੀ ਅਰਜ਼ੀ ਦਾਖ਼ਲ ਕਰਦਾ ਹੈ. ਅਦਾਲਤ SHO/MHC ਤੋਂ ਮਾਲਕੀ, ਇੰਜਣ-ਚੈਸੀ ਨੰਬਰ ਅਤੇ ਜ਼ਬਤੀ ਕਾਰਵਾਈ (ਜਿਵੇਂ ਆਬਕਾਰੀ ਧਾਰਾ 78(2) ਜਾਂ NDPS) ਬਾਰੇ ਰਿਪੋਰਟ ਮੰਗਵਾਉਂਦੀ ਹੈ. ਹੁਕਮ ਮਨਜ਼ੂਰ ਹੋਣ ਉੱਤੇ ਫ਼ੋਟੋਆਂ, ਪੰਚਨਾਮਾ ਅਤੇ ਸੁਪਰਦਾਰੀਨਾਮਾ ਬਾਂਡ ਅਹਿਲਮਦ ਕੋਲ ਜਮ੍ਹਾਂ ਕਰਕੇ SHO ਨੂੰ ਰੋਬਕਾਰ ਭੇਜੀ ਜਾਂਦੀ ਹੈ.',
    courtDeskPath: 'Filing Counter → Illaqa Magistrate / Special Court → Naib Court (Police Report) → Ahlmad (Supurdarinama & Release Robkar)',
    status: 'available',
    href: '/courses/module-5-superdari-seized-property-practice/vehicle-seized-property-release-supurdari-bnss',
    linkedModuleLabel: 'Module 05 — Superdari Academy (Active Phase 03)',
  },
  {
    id: 'q-witness-examination',
    question: 'How are witnesses examined?',
    punjabiHint: 'ਅਦਾਲਤ ਵਿੱਚ ਗਵਾਹਾਂ ਦੀ ਗਵਾਹੀ (Examination-in-Chief) ਅਤੇ ਜਿਰਾਹ (Cross-Examination) ਕਿਵੇਂ ਹੁੰਦੀ ਹੈ?',
    officeContext: 'Summons Service (Ahlmad / Naib Court) → Witness Box Oath → Examination-in-Chief (APP/PP) → Cross-Examination (Defence, s. 148 BSA) → Re-examination & Signing',
    guidanceEn:
      'Witnesses are summoned through the Criminal Ahlmad and Naib Court on fixed Prosecution Evidence (PE) dates. Inside the courtroom, the witness takes oath in the witness box and is examined in chief by the APP/PP without leading questions (ss. 142–146 BSA / ss. 137–142 IEA), tendering original memos and case property. Defence counsel then conducts cross-examination (Jirha) to test perception, timing, DDR/Malkhana consistency, and confront prior inconsistent statements recorded under Section 180 BNSS / Section 161 CrPC strictly in accordance with Section 148 BSA (old s. 145 IEA) before the deposition is read over and signed.',
    guidancePa:
      'ਗਵਾਹਾਂ ਨੂੰ ਅਹਿਲਮਦ ਅਤੇ ਨਾਇਬ ਕੋਰਟ ਰਾਹੀਂ ਸੰਮਨ ਭੇਜ ਕੇ ਗਵਾਹੀ ਦੀ ਤਾਰੀਖ਼ (PE) ਉੱਤੇ ਬੁਲਾਇਆ ਜਾਂਦਾ ਹੈ. ਕਟਹਿਰੇ ਵਿੱਚ ਸਹੁੰ ਚੁੱਕਣ ਤੋਂ ਬਾਅਦ APP/PP ਵੱਲੋਂ ਮੁੱਖ ਗਵਾਹੀ (Examination-in-Chief) ਕਰਵਾਈ ਜਾਂਦੀ ਹੈ, ਜਿਸ ਵਿੱਚ ਦਸਤਾਵੇਜ਼ ਅਤੇ ਮਾਲ-ਮੁਕੱਦਮਾ ਪੇਸ਼ ਹੁੰਦੇ ਹਨ. ਇਸ ਤੋਂ ਬਾਅਦ ਬਚਾਅ ਪੱਖ ਦਾ ਵਕੀਲ ਜਿਰਾਹ (Cross-Examination) ਕਰਕੇ ਸਮੇਂ, ਰੋਜ਼ਨਾਮਚੇ ਅਤੇ ਧਾਰਾ 180 BNSS / 161 CrPC ਦੇ ਪੁਰਾਣੇ ਬਿਆਨਾਂ ਨਾਲ ਵਿਰੋਧਾਭਾਸ ਧਾਰਾ 148 BSA ਅਧੀਨ ਰਿਕਾਰਡ ਉੱਤੇ ਲਿਆਉਂਦਾ ਹੈ.',
    courtDeskPath: 'Ahlmad Summons Desk → Naib Court Witness Roster → Witness Box (Stenographer Transcription) → Presiding Officer Signature',
    status: 'available',
    href: '/courses/module-8-cross-examination-witness-impeachment/prior-statement-contradiction-148-bsa-and-impeachment',
    linkedModuleLabel: 'Module 08 — Cross-Examination Academy (Active Phase 03)',
  },
  {
    id: 'q-exhibits-identified',
    question: 'How are exhibits identified?',
    punjabiHint: 'ਦਸਤਾਵੇਜ਼ਾਂ ਉੱਤੇ Exhibit (Ex.P / Ex.D) ਅਤੇ Mark ਕਿਵੇਂ ਲੱਗਦੇ ਹਨ ਤੇ ਇਤਰਾਜ਼ ਕਿਵੇਂ ਦਰਜ ਹੁੰਦਾ ਹੈ?',
    officeContext: 'Trial Court Witness Box → Primary/Secondary Proof Foundation → Contemporaneous Mode-of-Proof Objection → Exhibit Stamp (Ex.P1 / Ex.D1) vs Mark A',
    guidanceEn:
      'A document attached to the challan does not become substantive evidence merely by lying on the judicial file. During a witness deposition, the party must lay statutory foundation under BSA Sections 56–93 (old IEA ss. 61–90A) — or a Section 63 BSA / 65B IEA certificate with hash value for electronic records — before the court stamps it as an Exhibit (Ex.P1, Ex.PA for prosecution; Ex.D1 for defence). Unproved photocopies or documents tendered without author proof are merely "Marked" (Mark A). Always raise and have recorded any objection as to mode of proof immediately when the document is tendered, or the objection may be treated as waived in appeal.',
    guidancePa:
      'ਚਲਾਨ ਨਾਲ ਲੱਗਿਆ ਕੋਈ ਵੀ ਕਾਗ਼ਜ਼ ਆਪਣੇ-ਆਪ ਸਬੂਤ ਨਹੀਂ ਬਣਦਾ. ਗਵਾਹੀ ਸਮੇਂ BSA ਦੀਆਂ ਧਾਰਾਵਾਂ 56–93 (ਜਾਂ ਇਲੈਕਟ੍ਰਾਨਿਕ ਰਿਕਾਰਡ ਲਈ ਧਾਰਾ 63 BSA / 65B IEA ਸਰਟੀਫਿਕੇਟ ਤੇ ਹੈਸ਼-ਵੈਲਿਊ) ਅਧੀਨ ਕਾਨੂੰਨੀ ਨੀਂਹ ਰੱਖਣ ਤੋਂ ਬਾਅਦ ਹੀ ਅਦਾਲਤ ਉਸ ਉੱਤੇ Exhibit (Ex.P1 / Ex.D1) ਲਗਾਉਂਦੀ ਹੈ. ਅਣ-ਸਾਬਤ ਫ਼ੋਟੋਕਾਪੀਆਂ ਸਿਰਫ਼ Mark (Mark A) ਵਜੋਂ ਦਰਜ ਹੁੰਦੀਆਂ ਹਨ. ਦਸਤਾਵੇਜ਼ ਪੇਸ਼ ਹੁੰਦੇ ਸਮੇਂ ਹੀ mode-of-proof ਦਾ ਇਤਰਾਜ਼ ਜ਼ਿਮਨੀ/ਬਿਆਨ ਵਿੱਚ ਦਰਜ ਕਰਵਾਉਣਾ ਲਾਜ਼ਮੀ ਹੈ.',
    courtDeskPath: 'Witness Box Tender → Counsel Objection on Record → Presiding Officer / Reader Exhibit Endorsement → Ahlmad Index Entry',
    status: 'available',
    href: '/courses/module-7-criminal-evidence-bsa-courtroom-proof/documentary-proof-exhibits-marks-and-objections',
    linkedModuleLabel: 'Module 07 — Exhibits, Marks & Objections (Active Phase 03)',
  },
];

export const PRACTICE_DIRECTORIES: PracticeDirectoryEntry[] = [
  {
    slug: 'bail-academy',
    title: 'Bail Academy',
    punjabiTitle: 'ਜ਼ਮਾਨਤ ਅਕੈਡਮੀ',
    scope:
      'Regular bail (ss. 480 & 483 BNSS / ss. 437 & 439 CrPC), anticipatory bail (s. 482 BNSS / s. 438 CrPC), statutory default bail (s. 187(3) BNSS / s. 167(2) CrPC), NDPS Section 37 twin-condition arguments, parity claims, and surety/Robkar execution across Magistrate, Sessions (Sangrur), and Punjab & Haryana High Court.',
    scopePa:
      'ਮੈਜਿਸਟ੍ਰੇਟ, ਸੈਸ਼ਨ ਕੋਰਟ ਸੰਗਰੂਰ ਅਤੇ ਪੰਜਾਬ ਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ ਵਿੱਚ ਰੈਗੂਲਰ, ਅਗਾਊਂ ਅਤੇ ਡਿਫ਼ਾਲਟ ਜ਼ਮਾਨਤ (60/90/180 ਦਿਨ), NDPS ਧਾਰਾ 37 ਦੀਆਂ ਸ਼ਰਤਾਂ, ਜ਼ਾਮਿਨ ਤਸਦੀਕ ਅਤੇ ਰੋਬਕਾਰ ਜਾਰੀ ਕਰਵਾਉਣ ਦਾ ਪੂਰਾ ਅਭਿਆਸ.',
    courtDeskOrientation:
      'Filing Counter → Sessions/JMIC Reader → Naib Court (Police Zimni & Notice) → Criminal Ahlmad (Surety Fard/RC & Jail Robkar)',
    status: 'available',
    href: '/courses/module-2-bail-jurisprudence-punjab-practice',
    existingCourseId: 'course-m02',
    linkedCourseSlug: 'module-2-bail-jurisprudence-punjab-practice',
    targetPhase: 'Active — Module 02',
  },
  {
    slug: 'superdari-academy',
    title: 'Superdari Academy',
    punjabiTitle: 'ਸੁਪਰਦਾਰੀ ਅਕੈਡਮੀ',
    scope:
      'Interim custody and release of seized vehicles, mobile phones, cash, and commercial goods under Sections 497 & 503 BNSS (old ss. 451 & 457 CrPC), navigating Punjab Excise Act Section 78(2) security conditions, NDPS conveyance release, Malkhana Register XIX verification, Panchnama photographs, and Supurdarinama surety bonds.',
    scopePa:
      'ਧਾਰਾ 497 ਅਤੇ 503 BNSS ਅਧੀਨ ਜ਼ਬਤ ਵਾਹਨਾਂ, ਮੋਬਾਈਲ ਫ਼ੋਨਾਂ ਅਤੇ ਮਾਲ-ਮੁਕੱਦਮੇ ਦੀ ਸੁਪਰਦਾਰੀ, ਆਬਕਾਰੀ ਧਾਰਾ 78(2) ਦੀਆਂ ਸ਼ਰਤਾਂ, ਮਾਲਖਾਨਾ ਰਿਪੋਰਟ, ਪੰਚਨਾਮਾ ਫ਼ੋਟੋਆਂ ਅਤੇ ਸੁਪਰਦਾਰੀਨਾਮਾ ਬਾਂਡ ਦੀ ਕਾਰਵਾਈ.',
    courtDeskOrientation:
      'Illaqa Magistrate / Special Court Filing → Police Report from SHO/MHC → Ahlmad Supurdarinama Bond → Release Robkar to Police Station',
    status: 'available',
    href: '/courses/module-5-superdari-seized-property-practice',
    existingCourseId: 'course-m05',
    linkedCourseSlug: 'module-5-superdari-seized-property-practice',
    targetPhase: 'Active — Module 05 (Phase 03)',
  },
  {
    slug: 'criminal-trial-academy',
    title: 'Criminal Trial Academy',
    punjabiTitle: 'ਫੌਜਦਾਰੀ ਮੁਕੱਦਮਾ ਅਕੈਡਮੀ',
    scope:
      'End-to-end Magistrate warrant/summons trials and Sessions trials: supply of copies (s. 230 BNSS), committal (s. 232), discharge applications (ss. 250/262 BNSS), framing of charge, prosecution evidence management, accused examination under Section 351 BNSS (old s. 313 CrPC), defence evidence, final arguments, and sentencing hearings.',
    scopePa:
      'ਚਲਾਨ ਨਕਲਾਂ (ਧਾਰਾ 230 BNSS), ਕਮਿਟਲ, ਡਿਸਚਾਰਜ ਅਰਜ਼ੀ, ਚਾਰਜ ਫ੍ਰੇਮਿੰਗ, ਸਰਕਾਰੀ ਗਵਾਹੀ, ਧਾਰਾ 351 BNSS / 313 CrPC ਬਿਆਨ, ਸਫ਼ਾਈ ਗਵਾਹੀ, ਅੰਤਿਮ ਬਹਿਸ ਅਤੇ ਸਜ਼ਾ ਸੁਣਵਾਈ ਦਾ ਪੂਰਾ ਅਭਿਆਸ.',
    courtDeskOrientation:
      'Reader Cause List & Zimni Tracking → Ahlmad Summons/Warrants → Witness Box Transcription → Final Judgment & Copying Agency',
    status: 'available',
    href: '/courses/module-6-criminal-trial-charge-to-arguments',
    existingCourseId: 'course-m06',
    linkedCourseSlug: 'module-6-criminal-trial-charge-to-arguments',
    targetPhase: 'Active — Module 06 (Phase 03)',
  },
  {
    slug: 'criminal-evidence-academy',
    title: 'Criminal Evidence Academy',
    punjabiTitle: 'ਫੌਜਦਾਰੀ ਸਬੂਤ ਅਕੈਡਮੀ',
    scope:
      'Courtroom proof under Bharatiya Sakshya Adhiniyam (BSA 2023) and Indian Evidence Act (IEA 1872): relevancy vs admissibility, confession bars and Section 23 BSA / 27 IEA discovery memos (Fard Inkishaf), dying declarations, primary/secondary documentary proof, Section 63 BSA electronic certificates, and Exhibit vs Mark rules.',
    scopePa:
      'BSA 2023 ਅਤੇ IEA 1872 ਅਧੀਨ ਅਦਾਲਤੀ ਸਬੂਤ, ਧਾਰਾ 23 BSA / 27 IEA ਇੰਕਿਸ਼ਾਫ਼ ਫਰਦ, ਦਸਤਾਵੇਜ਼ੀ ਸਬੂਤ, ਧਾਰਾ 63 BSA ਇਲੈਕਟ੍ਰਾਨਿਕ ਸਰਟੀਫਿਕੇਟ ਅਤੇ Exhibit ਬਨਾਮ Mark ਦੇ ਨਿਯਮ.',
    courtDeskOrientation:
      'Pre-Trial Muaina (File Inspection) → Witness Box Document Tender → Recording Mode-of-Proof Objections → Exhibit Index Check',
    status: 'available',
    href: '/courses/module-7-criminal-evidence-bsa-courtroom-proof',
    existingCourseId: 'course-m07',
    linkedCourseSlug: 'module-7-criminal-evidence-bsa-courtroom-proof',
    targetPhase: 'Active — Module 07 (Phase 03)',
  },
  {
    slug: 'cross-examination-academy',
    title: 'Cross-Examination Academy',
    punjabiTitle: 'ਜਿਰਾਹ ਅਕੈਡਮੀ',
    scope:
      'Structured courtroom cross-examination (Jirha): confronting Section 180 BNSS / 161 CrPC statements via Section 148 BSA (old s. 145 IEA), exposing omissions and improvements, cross-examining Investigating Officers on DDR/Malkhana/site plans, Medical Officers on MLR/PMR timing, and MHC/carrier constables on seal integrity.',
    scopePa:
      'ਧਾਰਾ 148 BSA / 145 IEA ਅਧੀਨ ਪੁਰਾਣੇ ਬਿਆਨਾਂ ਨਾਲ ਵਿਰੋਧਾਭਾਸ, ਤਫ਼ਤੀਸ਼ੀ ਅਫ਼ਸਰ (IO), ਡਾਕਟਰ (MLR/PMR), ਅਤੇ MHC ਉੱਤੇ ਸਟੀਕ ਜਿਰਾਹ ਕਰਨ ਦੀ ਵਿਹਾਰਕ ਤਕਨੀਕ.',
    courtDeskOrientation:
      'Summoning Original Police Registers (s. 94 BNSS) → Marking Contradiction Portions on Record → Verifying Typed Deposition Before Signing',
    status: 'available',
    href: '/courses/module-8-cross-examination-witness-impeachment',
    existingCourseId: 'course-m08',
    linkedCourseSlug: 'module-8-cross-examination-witness-impeachment',
    targetPhase: 'Active — Module 08 (Phase 03) · Simulator in Phase 06',
  },
  {
    slug: 'police-investigation',
    title: 'Police Investigation',
    punjabiTitle: 'ਪੁਲਿਸ ਤਫ਼ਤੀਸ਼ ਪ੍ਰਕਿਰਿਆ',
    scope:
      'Pre-trial criminal procedure from first complaint to challan: DDR/Rapat Roznamcha, 14-day preliminary inquiry (s. 173(3) BNSS), Zero FIR & e-FIR, Section 35(3) BNSS appearance notice, written grounds of arrest, staggered 15-day police remand scrutiny (s. 187 BNSS), mandatory s. 105 seizure videography, and s. 193 challan audit.',
    scopePa:
      'ਰੋਜ਼ਨਾਮਚਾ (DDR), ਜ਼ੀਰੋ FIR, ਧਾਰਾ 35(3) ਨੋਟਿਸ, ਗ੍ਰਿਫ਼ਤਾਰੀ ਦੇ ਲਿਖਤੀ ਕਾਰਨ, ਧਾਰਾ 187 BNSS ਪੁਲਿਸ ਰਿਮਾਂਡ ਵਿਰੋਧ, ਧਾਰਾ 105 ਵੀਡੀਓਗ੍ਰਾਫੀ ਅਤੇ ਚਲਾਨ ਪੜਤਾਲ.',
    courtDeskOrientation:
      'Police Station Munshi / Saanjh Kendra Receipt → SSP Sangrur (s. 173(4)) → Illaqa Magistrate Remand & s. 175(3) Desk',
    status: 'available',
    href: '/courses/module-1-fir-investigation-remand-bnss',
    existingCourseId: 'course-m01',
    linkedCourseSlug: 'module-1-fir-investigation-remand-bnss',
    targetPhase: 'Active — Module 01',
  },
  {
    slug: 'court-ministerial-procedures',
    title: 'Court Ministerial Procedures',
    punjabiTitle: 'ਅਦਾਲਤੀ ਦਫ਼ਤਰੀ ਕਾਰਵਾਈ',
    scope:
      'Practical navigation of Punjab District & Sub-Divisional Court desks: Central Filing Counter (CNR), Reader (Peshkar), Criminal Ahlmad, Naib Court, Nazarat, Judicial Malkhana, Copying Agency (Nakal Khana), Record Room (Muhafizkhana), Muaina (file inspection), Talbana (process fee), and Dakhil Daftar consignment.',
    scopePa:
      'ਪੰਜਾਬ ਦੀਆਂ ਜ਼ਿਲ੍ਹਾ ਤੇ ਤਹਿਸੀਲ ਅਦਾਲਤਾਂ ਦੇ ਦਫ਼ਤਰ: ਫਾਈਲਿੰਗ ਕਾਊਂਟਰ (CNR), ਪੇਸ਼ਕਾਰ, ਫੌਜਦਾਰੀ ਅਹਿਲਮਦ, ਨਾਇਬ ਕੋਰਟ, ਮਾਲਖਾਨਾ, ਨਕਲਖਾਨਾ, ਮੁਹਾਫ਼ਿਜ਼ਖਾਨਾ, ਮੁਆਇਨਾ ਅਤੇ ਤਲਬਾਨਾ ਪ੍ਰਕਿਰਿਆ.',
    courtDeskOrientation:
      'Suvidha / Filing Counter → Courtroom Peshkar & Ahlmad → Nakal Khana (Urgent/Aam Copies) → Muhafizkhana (Consigned Records)',
    status: 'available',
    href: '/courses/module-0-orientation-punjab-criminal-courts',
    existingCourseId: 'course-m00',
    linkedCourseSlug: 'module-0-orientation-punjab-criminal-courts',
    targetPhase: 'Active — Module 00',
  },
  {
    slug: 'criminal-statutes',
    title: 'Criminal Statutes',
    punjabiTitle: 'ਫੌਜਦਾਰੀ ਕਾਨੂੰਨ ਸੰਹਿਤਾਵਾਂ',
    scope:
      'Structured practitioner crosswalk between BNS 2023 / BNSS 2023 / BSA 2023 and pre-01 July 2024 IPC 1860 / CrPC 1973 / IEA 1872, anchored by Article 20(1) date-of-offence rules and Section 531 BNSS transitional savings for pending inquiries, investigations, trials, and appeals.',
    scopePa:
      '01 ਜੁਲਾਈ 2024 ਤੋਂ ਪਹਿਲਾਂ ਅਤੇ ਬਾਅਦ ਦੇ ਕਾਨੂੰਨਾਂ (IPC→BNS, CrPC→BNSS, IEA→BSA) ਦੀ ਤੁਲਨਾ, ਜੁਰਮ ਦੀ ਤਾਰੀਖ਼ ਅਨੁਸਾਰ ਲਾਗੂ ਕਾਨੂੰਨ ਅਤੇ ਧਾਰਾ 531 BNSS ਬਚਤ ਨਿਯਮ.',
    courtDeskOrientation:
      'Always verify (1) Date of Offence for substantive IPC vs BNS and (2) FIR/Trial Registration Date for procedural CrPC vs BNSS',
    status: 'available',
    href: '/#transitions',
    targetPhase: 'Active Transitional Matrix · Full Bare-Act Library in Phase 05',
  },
  {
    slug: 'special-criminal-laws',
    title: 'Special Criminal Laws',
    punjabiTitle: 'ਵਿਸ਼ੇਸ਼ ਫੌਜਦਾਰੀ ਕਾਨੂੰਨ',
    scope:
      'High-stakes special statute trials before Special Courts and Magistrates in Punjab: NDPS Act (ss. 42, 50, 52A Magistrate sampling, commercial vs non-commercial quantity, s. 37 bail bar), NI Act Section 138 cheque-dishonour complaints, Arms Act Section 39 DM sanction, POCSO Act child-friendly trials, and Punjab Excise.',
    scopePa:
      'ਪੰਜਾਬ ਦੀਆਂ ਸਪੈਸ਼ਲ ਅਦਾਲਤਾਂ ਵਿੱਚ NDPS ਐਕਟ (ਧਾਰਾ 42, 50, 52A, 37), NI ਐਕਟ ਧਾਰਾ 138 ਚੈੱਕ ਬਾਊਂਸ, ਅਸਲਾ ਐਕਟ ਧਾਰਾ 39 ਮਨਜ਼ੂਰੀ, POCSO ਅਤੇ ਆਬਕਾਰੀ ਮੁਕੱਦਮੇ.',
    courtDeskOrientation:
      'Notified Special Court (ADJ Sangrur for NDPS/POCSO/SC-ST) or JMIC (NI Act s. 138 / Excise / Arms) → Strict Statutory Timeline Audit',
    status: 'available',
    href: '/courses/module-3-ndps-special-statutes-punjab',
    existingCourseId: 'course-m03',
    linkedCourseSlug: 'module-3-ndps-special-statutes-punjab',
    targetPhase: 'Active — Modules 03 & 10 · Expanded in Phase 05',
  },
  {
    slug: 'punjab-criminal-laws',
    title: 'Punjab Criminal Laws',
    punjabiTitle: 'ਪੰਜਾਬ ਫੌਜਦਾਰੀ ਕਾਨੂੰਨ ਅਤੇ ਨਿਯਮ',
    scope:
      'Punjab state criminal statutes and subordinate court rules: Punjab Excise Act 1914 (ss. 61 & 78(2)), Punjab Police Rules 1934 (Registers I, II, XIX & Road Certificate 21), Punjab & Haryana High Court Rules & Orders Vol. III, Arms Act, Public Gambling Act, and Prevention of Cruelty to Animals / cattle transport practice.',
    scopePa:
      'ਪੰਜਾਬ ਆਬਕਾਰੀ ਐਕਟ 1914, ਪੰਜਾਬ ਪੁਲਿਸ ਨਿਯਮ 1934 (ਰਜਿਸਟਰ I, II, XIX ਅਤੇ RC 21), ਹਾਈ ਕੋਰਟ ਰੂਲਜ਼ ਐਂਡ ਆਰਡਰਜ਼ ਭਾਗ III, ਅਸਲਾ, ਜੂਆ ਅਤੇ ਪਸ਼ੂ ਕਰੂਰਤਾ ਕਾਨੂੰਨ.',
    courtDeskOrientation:
      'Explore Directory → Summon Original Police Registers (s. 94 BNSS) → Verify High Court Vol. III Zimni, Bail Bond & Nakal Rules',
    status: 'available',
    href: '/explore/punjab-criminal-laws',
    targetPhase: 'Active — Phase 05 (Punjab Local Rules & Special Laws)',
  },
  {
    slug: 'medico-legal-forensic-practice',
    title: 'Medico-Legal and Forensic Practice',
    punjabiTitle: 'ਮੈਡੀਕੋ-ਲੀਗਲ ਅਤੇ ਫੋਰੈਂਸਿਕ ਅਭਿਆਸ',
    scope:
      'Forensic and medical record scrutiny for criminal trials: reading Medico-Legal Reports (MLR), x-ray/CT supplementary opinions, Post-Mortem Reports (PMR) on weapon compatibility and time since death, FSL Mohali / CFSL Chandigarh seal integrity, DNA/viscera chain of custody, and Section 63 BSA electronic evidence hash certificates.',
    scopePa:
      'MLR, ਪੋਸਟ-ਮਾਰਟਮ ਰਿਪੋਰਟ (PMR), ਸੱਟਾਂ ਦੀ ਕਿਸਮ ਅਤੇ ਸਮਾਂ, FSL ਮੋਹਾਲੀ ਸੀਲ ਸੁਰੱਖਿਆ, DNA/ਵਿਸਰਾ ਚੇਨ-ਆਫ਼-ਕਸਟਡੀ ਅਤੇ ਧਾਰਾ 63 BSA ਇਲੈਕਟ੍ਰਾਨਿਕ ਸਬੂਤ ਦੀ ਜਾਂਚ.',
    courtDeskOrientation:
      'Civil Hospital MLR/PMR Original Bed-Head Ticket → Malkhana Register XIX & RC 21 → FSL Mohali Report → Medical Officer Cross-Examination',
    status: 'available',
    href: '/courses/module-4-evidence-forensics-cross-examination',
    existingCourseId: 'course-m04',
    linkedCourseSlug: 'module-4-evidence-forensics-cross-examination',
    targetPhase: 'Active — Module 04 · Expanded in Phase 06',
  },
  {
    slug: 'judicial-precedents',
    title: 'Judicial Precedents',
    punjabiTitle: 'ਨਿਆਂਇਕ ਫ਼ੈਸਲੇ ਅਤੇ ਨਜ਼ੀਰਾਂ',
    scope:
      'Binding criminal jurisprudence of the Supreme Court of India (INSC) and Punjab & Haryana High Court (PHHC): Criminal Appeals (CRA-S), Revisions (CRR), Suspension of Sentence (s. 430 BNSS / s. 389 CrPC), Inherent Quashing (CRM-M u/s 528 BNSS / s. 482 CrPC), and the 6-step Courtroom Precedent Verification Protocol.',
    scopePa:
      'ਸੁਪਰੀਮ ਕੋਰਟ (INSC) ਅਤੇ ਪੰਜਾਬ ਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ (PHHC) ਦੇ ਲਾਜ਼ਮੀ ਫ਼ੈਸਲੇ, ਫੌਜਦਾਰੀ ਅਪੀਲ, ਰਵੀਜ਼ਨ, ਸਜ਼ਾ ਮੁਅੱਤਲੀ (ਧਾਰਾ 430 BNSS) ਅਤੇ ਧਾਰਾ 528 BNSS / 482 CrPC ਅਧੀਨ FIR ਰੱਦ (Quashing) ਪ੍ਰਕਿਰਿਆ.',
    courtDeskOrientation:
      'Verify Signed PDF on sci.gov.in / highcourtchd.gov.in → Check Statute Axis & Ratio → Flag Exact Paragraph Numbers for Bench',
    status: 'available',
    href: '/courses/module-9-criminal-appeals-revisions-hc-quashing',
    existingCourseId: 'course-m09',
    linkedCourseSlug: 'module-9-criminal-appeals-revisions-hc-quashing',
    targetPhase: 'Active — Module 09 & Daily Judgments Portal',
  },
  {
    slug: 'legal-drafting',
    title: 'Legal Drafting',
    punjabiTitle: 'ਕਾਨੂੰਨੀ ਡਰਾਫ਼ਟਿੰਗ ਪ੍ਰਯੋਗਸ਼ਾਲਾ',
    scope:
      'Structured bilingual educational drafting specimens for Punjab criminal courts: Regular Bail (s. 483 BNSS), Seized Vehicle Supurdari (ss. 497/503 BNSS), Magistrate FIR Direction (s. 175(3) BNSS), Anticipatory Bail, Discharge, and Section 94 BNSS record preservation — complete with mandatory annexure checklists and filing-desk scrutiny notes.',
    scopePa:
      'ਪੰਜਾਬ ਦੀਆਂ ਫੌਜਦਾਰੀ ਅਦਾਲਤਾਂ ਲਈ ਰੈਗੂਲਰ ਜ਼ਮਾਨਤ (ਧਾਰਾ 483 BNSS), ਵਾਹਨ ਸੁਪਰਦਾਰੀ (497/503), FIR ਨਿਰਦੇਸ਼ (175(3) BNSS) ਅਤੇ ਲਾਜ਼ਮੀ ਨੱਥੀ ਦਸਤਾਵੇਜ਼ਾਂ ਸਮੇਤ ਵਿੱਦਿਅਕ ਡਰਾਫ਼ਟ ਨਮੂਨੇ.',
    courtDeskOrientation:
      'Select Template → Verify Statute Axis (s. 531 BNSS) → Attach Required Annexures & Welfare Stamps → File at Central Filing Counter',
    status: 'available',
    href: '/#drafting-lab',
    targetPhase: 'Active Drafting Lab · Expanded Templates in Phase 07',
  },
  {
    slug: 'advocate-toolkit',
    title: 'Advocate Toolkit',
    punjabiTitle: 'ਵਕੀਲ ਟੂਲਕਿੱਟ',
    scope:
      'Daily chamber workspace for Punjab criminal advocates: personal chamber notebook, IPC/CrPC/IEA to BNS/BNSS/BSA statutory crosswalk, 35+ term Gurmukhi-Roman-English Punjab court glossary, 18-stage criminal case roadmap, and editable courtroom workflow diagrams.',
    scopePa:
      'ਪੰਜਾਬ ਦੇ ਫੌਜਦਾਰੀ ਵਕੀਲਾਂ ਲਈ ਚੈਂਬਰ ਨੋਟਬੁੱਕ, ਪੁਰਾਣੇ-ਨਵੇਂ ਕਾਨੂੰਨਾਂ ਦੀ ਤੁਲਨਾ ਸਾਰਣੀ, 35+ ਅਦਾਲਤੀ ਪੰਜਾਬੀ ਸ਼ਬਦਾਵਲੀ, 18-ਪੜਾਅ ਫੌਜਦਾਰੀ ਰੋਡਮੈਪ ਅਤੇ ਕੋਰਟ-ਵਰਕਫਲੋ ਡਾਇਗ੍ਰਾਮ.',
    courtDeskOrientation:
      'Chamber Preparation → e-Courts CNR & Cause List Check → Glossary & Statute Cross-Check → Courtroom Execution',
    status: 'available',
    href: '/notebook',
    targetPhase: 'Active Notebook & Diagrams · Expanded in Phase 07',
  },
];

export const EVIDENCE_SPOTLIGHT_TOPICS: EvidenceTopicEntry[] = [
  {
    slug: 'bharatiya-sakshya-adhiniyam',
    title: 'Bharatiya Sakshya Adhiniyam, 2023',
    statuteAxis: 'BSA 2023 (Effective 01 Jul 2024)',
    summary:
      'Comprehensive structural map of the Bharatiya Sakshya Adhiniyam, 2023 replacing IEA 1872 for post-01 July 2024 proceedings: expanded primary electronic evidence (s. 57), consolidated police-confession bar and discovery proviso (s. 23), mandatory Schedule hash-value certificate (s. 63), and witness contradiction rules (s. 148).',
    summaryPa:
      '01 ਜੁਲਾਈ 2024 ਤੋਂ ਲਾਗੂ ਭਾਰਤੀ ਸਾਕਸ਼ਯ ਅਧਿਨਿਯਮ, 2023 (BSA) ਦਾ ਪੂਰਾ ਢਾਂਚਾ: ਇਲੈਕਟ੍ਰਾਨਿਕ ਸਬੂਤ (ਧਾਰਾ 57 ਅਤੇ 63 ਹੈਸ਼-ਵੈਲਿਊ ਸਰਟੀਫਿਕੇਟ), ਪੁਲਿਸ ਇਕਬਾਲ ਉੱਤੇ ਰੋਕ ਤੇ ਬਰਾਮਦਗੀ ਪ੍ਰੋਵੀਜ਼ੋ (ਧਾਰਾ 23) ਅਤੇ ਗਵਾਹ ਵਿਰੋਧਾਭਾਸ (ਧਾਰਾ 148).',
    courtroomGuidance:
      'Check trial/FIR applicability date first; cite BSA section numbers accurately alongside corresponding IEA jurisprudence where statutory text is pari materia.',
    status: 'available',
    href: '/courses/module-7-criminal-evidence-bsa-courtroom-proof',
    linkedCourseSlug: 'module-7-criminal-evidence-bsa-courtroom-proof',
  },
  {
    slug: 'indian-evidence-act',
    title: 'Indian Evidence Act, 1872',
    statuteAxis: 'IEA 1872 (Pending Pre-01 Jul 2024 Trials)',
    summary:
      'Transitional evidentiary mastery for the vast volume of Sangrur and Sunam trials, appeals, and revisions pending before 01 July 2024: Sections 25–27 police confessions and discovery statements, Section 32 dying declarations, Section 65B electronic certificates, Section 145 prior-statement contradictions, and Section 154 hostile witnesses.',
    summaryPa:
      '01 ਜੁਲਾਈ 2024 ਤੋਂ ਪਹਿਲਾਂ ਦੇ ਲੰਬਿਤ ਮੁਕੱਦਮਿਆਂ ਅਤੇ ਅਪੀਲਾਂ ਲਈ ਭਾਰਤੀ ਸਬੂਤ ਐਕਟ, 1872 (IEA) ਦੀਆਂ ਮੁੱਖ ਧਾਰਾਵਾਂ: ਧਾਰਾ 25–27 (ਪੁਲਿਸ ਇਕਬਾਲ ਤੇ ਬਰਾਮਦਗੀ), ਧਾਰਾ 32 (ਮਰਨ-ਬਿਆਨ), ਧਾਰਾ 65B ਅਤੇ ਧਾਰਾ 145.',
    courtroomGuidance:
      'Under Section 170(2) BSA / Section 531 BNSS transitional savings, pending pre-July 2024 trials continue to be argued with IEA 1872 citations — verify the FIR/trial date before drafting.',
    status: 'available',
    href: '/courses/module-7-criminal-evidence-bsa-courtroom-proof/relevancy-confessions-and-section-23-bsa-discovery',
    linkedCourseSlug: 'module-7-criminal-evidence-bsa-courtroom-proof',
  },
  {
    slug: 'relevancy-and-admissibility',
    title: 'Relevancy and Admissibility',
    statuteAxis: 'BSA ss. 3–50 / IEA ss. 5–55',
    summary:
      'Core trial distinction between logically relevant facts and legally admissible proof: res gestae (s. 4 BSA / s. 6 IEA), motive/preparation/conduct (s. 6 BSA / s. 8 IEA), Test Identification Parade (s. 7 BSA / s. 9 IEA), absolute bar on police confessions (s. 23(1)-(2) BSA), and strict limits on Section 23 proviso discovery memos (Fard Inkishaf).',
    summaryPa:
      'ਸਬੰਧਤ ਤੱਥ (Relevancy) ਅਤੇ ਕਾਨੂੰਨੀ ਮਾਨਤਾ (Admissibility) ਵਿੱਚ ਅੰਤਰ: ਮੌਕੇ ਦੇ ਤੱਥ (Res Gestae), ਮਕਸਦ ਤੇ ਆਚਰਣ, ਸ਼ਨਾਖ਼ਤ ਪਰੇਡ (TIP), ਪੁਲਿਸ ਅੱਗੇ ਇਕਬਾਲ ਉੱਤੇ ਪਾਬੰਦੀ ਅਤੇ ਧਾਰਾ 23 BSA ਬਰਾਮਦਗੀ ਦੀਆਂ ਹੱਦਾਂ.',
    courtroomGuidance:
      'Inculpatory confessions recorded inside a Fard Inkishaf are inadmissible; object immediately if the APP tries to prove the entire narrative beyond the exact fact discovered.',
    status: 'available',
    href: '/courses/module-7-criminal-evidence-bsa-courtroom-proof/relevancy-confessions-and-section-23-bsa-discovery',
    linkedCourseSlug: 'module-7-criminal-evidence-bsa-courtroom-proof',
  },
  {
    slug: 'documentary-evidence',
    title: 'Documentary Evidence',
    statuteAxis: 'BSA ss. 56–93 / IEA ss. 61–90A',
    summary:
      'Proving documentary records in Punjab criminal courts: primary evidence (original FIR, Ruqa, MLR, Jamabandi, cheques) versus secondary evidence conditions (s. 60 BSA / s. 65 IEA), certified copies of public documents (ss. 74–76 BSA), handwriting/signature proof, and excluding unproved photocopies.',
    summaryPa:
      'ਪੰਜਾਬ ਦੀਆਂ ਅਦਾਲਤਾਂ ਵਿੱਚ ਦਸਤਾਵੇਜ਼ੀ ਸਬੂਤ: ਮੁੱਢਲਾ ਸਬੂਤ (ਅਸਲੀ FIR, ਰੁੱਕਾ, MLR, ਚੈੱਕ) ਬਨਾਮ ਸੈਕੰਡਰੀ ਸਬੂਤ ਦੀਆਂ ਸ਼ਰਤਾਂ (ਧਾਰਾ 60 BSA / 65 IEA), ਸਰਕਾਰੀ ਦਸਤਾਵੇਜ਼ਾਂ ਦੀਆਂ ਤਸਦੀਕਸ਼ੁਦਾ ਨਕਲਾਂ ਅਤੇ ਦਸਤਖ਼ਤ ਸਾਬਤ ਕਰਨਾ.',
    courtroomGuidance:
      'Never permit a photocopy to be exhibited as Ex.P without the party first establishing loss/non-availability of the original under Section 60 BSA / Section 65 IEA.',
    status: 'available',
    href: '/courses/module-7-criminal-evidence-bsa-courtroom-proof/documentary-proof-exhibits-marks-and-objections',
    linkedCourseSlug: 'module-7-criminal-evidence-bsa-courtroom-proof',
  },
  {
    slug: 'electronic-evidence',
    title: 'Electronic Evidence',
    statuteAxis: 'BSA s. 63 / IEA s. 65B',
    summary:
      'Admissibility and challenge of digital proof in modern criminal trials: CCTV DVR footage, Call Detail Records (CDRs) & cell-tower location charts, WhatsApp chats, call recordings, and BNSS s. 105 e-Sakshya seizure videos — focusing on SHA-256 hash-value integrity, Part A (custodian) & Part B (expert) Schedule certificates, and forensic chain of custody.',
    summaryPa:
      'CCTV ਫੁਟੇਜ, ਕਾਲ ਡਿਟੇਲ ਰਿਕਾਰਡ (CDR), ਟਾਵਰ ਲੋਕੇਸ਼ਨ, WhatsApp ਚੈਟ ਅਤੇ e-Sakshya ਵੀਡੀਓ ਦੀ ਕਾਨੂੰਨੀ ਮਾਨਤਾ: ਧਾਰਾ 63 BSA ਅਧੀਨ ਹੈਸ਼-ਵੈਲਿਊ (Hash Value), ਭਾਗ A/B ਸਰਟੀਫਿਕੇਟ ਅਤੇ ਫੋਰੈਂਸਿਕ ਚੇਨ-ਆਫ਼-ਕਸਟਡੀ.',
    courtroomGuidance:
      'Apply the 3-question courtroom test: (1) Is the original device produced as primary evidence? (2) If secondary copy, is a compliant s. 63 BSA / s. 65B IEA certificate with hash value attached? (3) Is authorship and non-tampering proved?',
    status: 'available',
    href: '/courses/module-4-evidence-forensics-cross-examination/electronic-evidence-section-63-bsa-and-cross-exam',
    linkedCourseSlug: 'module-4-evidence-forensics-cross-examination',
  },
  {
    slug: 'examination-in-chief',
    title: 'Examination-in-Chief',
    statuteAxis: 'BSA ss. 142–143 / IEA ss. 137–138',
    summary:
      'Structuring persuasive Examination-in-Chief for prosecution or defence witnesses: establishing competence and chronology, avoiding impermissible leading questions on disputed facts (s. 146 BSA / s. 142 IEA), properly identifying the accused and case property in court, and formally proving each document before exhibit marking.',
    summaryPa:
      'ਮੁੱਖ ਗਵਾਹੀ (Examination-in-Chief) ਦੀ ਸਹੀ ਤਰਤੀਬ: ਵਿਵਾਦਿਤ ਤੱਥਾਂ ਉੱਤੇ ਲੀਡਿੰਗ ਸਵਾਲਾਂ ਤੋਂ ਬਚਣਾ (ਧਾਰਾ 146 BSA), ਅਦਾਲਤ ਵਿੱਚ ਮੁਲਜ਼ਮ ਅਤੇ ਮਾਲ-ਮੁਕੱਦਮੇ ਦੀ ਸਹੀ ਸ਼ਨਾਖ਼ਤ, ਅਤੇ ਦਸਤਾਵੇਜ਼ਾਂ ਉੱਤੇ Exhibit ਲਗਵਾਉਣਾ.',
    courtroomGuidance:
      'Object promptly whenever opposite counsel puts leading questions on material disputed facts during Examination-in-Chief without prior court permission under Section 157 BSA (hostile witness).',
    status: 'available',
    href: '/courses/module-7-criminal-evidence-bsa-courtroom-proof/documentary-proof-exhibits-marks-and-objections',
    linkedCourseSlug: 'module-7-criminal-evidence-bsa-courtroom-proof',
  },
  {
    slug: 'cross-examination',
    title: 'Cross-Examination',
    statuteAxis: 'BSA ss. 145–150 / IEA ss. 140–146',
    summary:
      'Disciplined courtroom cross-examination (Jirha) using leading questions to dismantle unreliable testimony: confronting prior police statements (s. 180 BNSS / s. 161 CrPC) via Section 148 BSA / 145 IEA and proving contradictions through the IO, exposing fatal omissions, and testing Medical Officers, IOs, and MHCs against contemporaneous records.',
    summaryPa:
      'ਅਨੁਸ਼ਾਸਿਤ ਜਿਰਾਹ (Cross-Examination): ਧਾਰਾ 148 BSA / 145 IEA ਅਧੀਨ 161 CrPC / 180 BNSS ਬਿਆਨਾਂ ਨਾਲ ਵਿਰੋਧਾਭਾਸ ਸਾਬਤ ਕਰਨਾ, IO ਰਾਹੀਂ ਪੁਸ਼ਟੀ ਕਰਵਾਉਣਾ, ਅਤੇ ਡਾਕਟਰਾਂ, IO ਤੇ MHC ਤੋਂ ਰਿਕਾਰਡ ਅਧਾਰਿਤ ਸਵਾਲ ਪੁੱਛਣਾ.',
    courtroomGuidance:
      'Never ask "why" in cross-examination and never leave a contradiction half-proved: first confront the witness with exact quoted words (Mark/Ex.DA), then prove the portion through the Investigating Officer.',
    status: 'available',
    href: '/courses/module-8-cross-examination-witness-impeachment',
    linkedCourseSlug: 'module-8-cross-examination-witness-impeachment',
  },
  {
    slug: 'exhibits-and-objections',
    title: 'Exhibits and Objections',
    statuteAxis: 'Trial Practice · Mode-of-Proof Objections',
    summary:
      'Mastering trial-record preservation: distinguishing inherent inadmissibility (can be raised even in appeal) from mode-of-proof objections (must be raised immediately at tendering), understanding Exhibit (Ex.P / Ex.D) versus Mark (Mark A), and insisting the Trial Judge record objections verbatim on the deposition sheet.',
    summaryPa:
      'ਟ੍ਰਾਇਲ ਰਿਕਾਰਡ ਉੱਤੇ ਇਤਰਾਜ਼ ਦਰਜ ਕਰਵਾਉਣ ਦੀ ਕਲਾ: ਮੂਲ ਅਯੋਗਤਾ (Inherent Inadmissibility) ਬਨਾਮ Mode-of-Proof ਇਤਰਾਜ਼, Exhibit (Ex.P/Ex.D) ਬਨਾਮ Mark, ਅਤੇ ਅਪੀਲ ਲਈ ਰਿਕਾਰਡ ਸੁਰੱਖਿਅਤ ਰੱਖਣਾ.',
    courtroomGuidance:
      'If a document is tendered without statutory proof, politely request the Presiding Officer to record "Objected to as to mode of proof and admissibility" right beside the Exhibit/Mark endorsement.',
    status: 'available',
    href: '/courses/module-7-criminal-evidence-bsa-courtroom-proof/documentary-proof-exhibits-marks-and-objections',
    linkedCourseSlug: 'module-7-criminal-evidence-bsa-courtroom-proof',
  },
];

export const PRACTICE_TOOLS: PracticeToolEntry[] = [
  {
    slug: 'virtual-courtroom',
    title: 'Virtual Courtroom',
    summary: 'Structured remand, appearance, bail, examination, evidentiary objection, arguments & compliance simulations with server-side rubrics.',
    status: 'available',
    href: '/practice-lab?tab=courtroom',
    targetPhase: 'Active — Phase 06 (Private Mechanics Test)',
  },
  {
    slug: 'drafting-laboratory',
    title: 'Drafting Laboratory',
    summary: 'Interactive criminal pleading blueprints across 10 template families with scrutiny objection validation and document indexing.',
    status: 'available',
    href: '/practice-lab?tab=drafting',
    targetPhase: 'Active — Phase 06 (Private Mechanics Test)',
  },
  {
    slug: 'case-file-simulator',
    title: 'Case-File Simulator',
    summary: 'Judicial File Movement Tracker tracing one versioned fictional Punjab matter across chamber, filing counter, Ahlmad, Reader & court.',
    status: 'available',
    href: '/practice-lab?tab=tracker',
    targetPhase: 'Active — Phase 06 (Private Mechanics Test)',
  },
  {
    slug: 'evidence-workbench',
    title: 'Evidence Workbench',
    summary: 'Dedicated BSA 2023 & IEA 1872 workbench covering witness proof, exhibits, objections, and three-question electronic evidence review.',
    status: 'available',
    href: '/evidence-workbench',
    targetPhase: 'Active — Phase 06 (Private Mechanics Test)',
  },
  {
    slug: 'cross-examination-simulator',
    title: 'Cross-Examination Simulator',
    summary: 'Turn-by-turn examination-in-chief, cross-examination, and Sec. 148 BSA / 145 IEA confrontation drills inside the Virtual Courtroom.',
    status: 'available',
    href: '/practice-lab?tab=courtroom',
    targetPhase: 'Active — Phase 06 (Private Mechanics Test)',
  },
  {
    slug: 'statutory-comparison',
    title: 'Statutory Comparison',
    summary: 'Three separate IPC/BNS, CrPC/BNSS & IEA/BSA workbenches with independent 3-axis transitional applicability analysis.',
    status: 'available',
    href: '/law-comparison',
    targetPhase: 'Active — Phase 06 (Private Mechanics Test)',
  },
  {
    slug: 'legal-research',
    title: 'Legal Research Chamber',
    summary: 'Evidence-grounded AI tutor, statutory search, and document inspection workbench.',
    status: 'available',
    href: '/#ai-chamber',
    targetPhase: 'Available Now (Free-Tier AI)',
  },
  {
    slug: 'practical-assessments',
    title: 'Practical Assessments',
    summary: 'Module-linked self-assessment MCQs across Modules 00–10 with statutory explanations and canonical progress tracking.',
    status: 'available',
    href: '/courses',
    targetPhase: 'Available Now (Modules 00–10)',
  },
];

export const COMMERCIAL_TIERS_PROPOSED: CommercialTierEntry[] = [
  {
    id: 'tier-free',
    name: 'Free Educational Access',
    status: 'available',
    availabilityLabel: 'Available Now',
    summary: 'Open public reading access to published orientation & trial modules (00–10), transitional tables, glossary, and official court links.',
    highlights: [
      'Complete Modules 00–10 & Criminal Case Roadmap (00–17)',
      'BNS/BNSS/BSA Transitional Matrix & Punjab Glossary',
      'Official Supreme Court & P&H High Court portal links',
    ],
  },
  {
    id: 'tier-packs',
    name: 'Individual Learning Packs',
    status: 'proposed',
    availabilityLabel: 'Proposed — Not Yet Active',
    summary: 'Planned topic-specific practice packs (Bail, NDPS, Evidence, Cross-Examination) pending curriculum completion and Owner approval.',
    highlights: [
      'No payments or subscriptions enabled in Phase 03',
      'Commercial pricing subject to separate Owner authorisation',
    ],
  },
  {
    id: 'tier-premium',
    name: 'Premium Educational Access',
    status: 'proposed',
    availabilityLabel: 'Proposed — Not Yet Active',
    summary: 'Planned full chamber membership for future courtroom simulations and advanced drafting workshops.',
    highlights: [
      'Not purchasable during current development phase',
      'Zero compulsory paid walls on core learning foundation',
    ],
  },
  {
    id: 'tier-institutional',
    name: 'Institutional Learning Plans',
    status: 'proposed',
    availabilityLabel: 'Proposed — Not Yet Active',
    summary: 'Planned access model for law colleges, Bar libraries, and judicial coaching cohorts.',
    highlights: [
      'Pending Phase 09+ institutional governance approval',
      'No Razorpay or payment gateway connected',
    ],
  },
];

export const DAILY_JUDGMENT_PORTALS: DailyCourtPortalEntry[] = [
  {
    id: 'portal-sci',
    courtName: 'Supreme Court of India',
    jurisdiction: 'National Appellate & Constitutional Criminal Jurisdiction',
    portalUrl: 'https://www.sci.gov.in/',
    directSearchUrl: 'https://www.sci.gov.in/judgements-judgement-date/',
    directSearchLabel: 'Search SCI Daily Judgments by Date',
    sourceStatus: 'official-source-available',
    feedStatus: 'integration-pending',
    lastSourceCheckLabel: 'Verified manual link · Automation off by default (Phase 08)',
    scopeNote: 'Official judgments, daily orders, neutral citations, and constitution bench pronouncements.',
  },
  {
    id: 'portal-phhc',
    courtName: 'Punjab and Haryana High Court, Chandigarh',
    jurisdiction: 'Punjab, Haryana & U.T. Chandigarh High Court',
    portalUrl: 'https://highcourtchd.gov.in/',
    directSearchUrl: 'https://highcourtchd.gov.in/?trs=judgements',
    directSearchLabel: 'Search P&H High Court Orders & Judgments',
    sourceStatus: 'official-source-available',
    feedStatus: 'integration-pending',
    lastSourceCheckLabel: 'Verified manual link · Automation off by default (Phase 08)',
    scopeNote: 'Official criminal bail orders, Section 528 BNSS / 482 CrPC quashing judgments, NDPS rulings, and cause lists.',
  },
  {
    id: 'portal-ecourts',
    courtName: 'eCourts India Services Portal',
    jurisdiction: 'District & Taluka Criminal Courts Across India',
    portalUrl: 'https://ecourts.gov.in/',
    directSearchUrl: 'https://ecourts.gov.in/ecourts_home/',
    directSearchLabel: 'Search eCourts CNR & Daily Orders',
    sourceStatus: 'official-source-available',
    feedStatus: 'integration-pending',
    lastSourceCheckLabel: 'Verified manual link · Automation off by default (Phase 08)',
    scopeNote: 'CNR status lookup, daily zimni orders, and district court cause lists.',
  },
  {
    id: 'portal-sangrur',
    courtName: 'District Courts, Sangrur (incl. Sunam Sub-Division)',
    jurisdiction: 'Sangrur District & Sessions Division, Punjab',
    portalUrl: 'https://sangrur.dcourts.gov.in/',
    directSearchUrl: 'https://sangrur.dcourts.gov.in/court-orders/',
    directSearchLabel: 'Open Sangrur / Sunam Court Orders Desk',
    sourceStatus: 'official-source-available',
    feedStatus: 'no-reviewed-judgments',
    lastSourceCheckLabel: 'Verified official district reference link (Phase 08)',
    scopeNote: 'Official district court notices, court complex roster, and judicial officer postings for Sangrur & Sunam.',
  },
];

export interface ExploreTopicLookup {
  slug: string;
  title: string;
  punjabiTitle?: string;
  category: string;
  parentHref: string;
  parentLabel: string;
  status: FeatureAvailability;
  summary: string;
  targetPhase: string;
  relatedHref?: string;
  relatedLabel?: string;
  linkedCourseSlug?: string;
}

export function getExploreTopicBySlug(slug: string): ExploreTopicLookup | null {
  const dir = PRACTICE_DIRECTORIES.find((d) => d.slug === slug);
  if (dir) {
    return {
      slug: dir.slug,
      title: dir.title,
      punjabiTitle: dir.punjabiTitle,
      category: 'Practice Directory',
      parentHref: '/#practice-directories',
      parentLabel: 'Frequently Used Practice Directories',
      status: dir.status,
      summary: dir.scope,
      targetPhase: dir.targetPhase,
      relatedHref: dir.linkedCourseSlug ? dir.href : '/courses',
      relatedLabel: dir.linkedCourseSlug
        ? 'Open Canonical Curriculum Module'
        : 'Browse Canonical Modules (00–10)',
      linkedCourseSlug: dir.linkedCourseSlug,
    };
  }

  const ev = EVIDENCE_SPOTLIGHT_TOPICS.find((t) => t.slug === slug);
  if (ev) {
    return {
      slug: ev.slug,
      title: ev.title,
      category: `Criminal Evidence Academy · ${ev.statuteAxis}`,
      parentHref: '/#evidence-spotlight',
      parentLabel: 'Criminal Evidence Academy Spotlight',
      status: ev.status,
      summary: ev.summary,
      targetPhase: 'Active — Criminal Evidence Curriculum (Modules 04, 07 & 08)',
      relatedHref: ev.href,
      relatedLabel: 'Open Active Evidence Chapter',
      linkedCourseSlug: ev.linkedCourseSlug,
    };
  }

  const tool = PRACTICE_TOOLS.find((t) => t.slug === slug);
  if (tool) {
    return {
      slug: tool.slug,
      title: tool.title,
      category: 'Professional Practice Tool',
      parentHref: '/#practice-tools',
      parentLabel: 'Professional Practice Tools',
      status: tool.status,
      summary: tool.summary,
      targetPhase: tool.targetPhase,
      relatedHref: tool.href,
      relatedLabel: `Open ${tool.title}`,
    };
  }

  return null;
}
