/**
 * Phase 05 — Punjab Criminal Laws, Punjab Police Rules (1934),
 * Punjab & Haryana High Court Rules & Orders (Vol. III), and Neutral Citation Inspection Reference.
 *
 * Domain Integrity Rule: Zero fabricated case citations, bench names, or invented section numbers.
 * Every entry cites verified statutory provisions and official Indian court / legislation portals only.
 * Unretrieved Punjab state sub-sections are explicitly marked VERIFICATION PENDING.
 */

export type PunjabLawCategory =
  | 'state-excise-local'
  | 'police-rules-registers'
  | 'high-court-rules'
  | 'special-central-punjab-practice';

export interface PunjabCriminalLawEntry {
  id: string;
  category: PunjabLawCategory;
  actName: string;
  title: string;
  titlePa: string;
  titleHi: string;
  keyProvisions: string[];
  responsibleForum: string;
  summaryEn: string;
  summaryPa: string;
  summaryHi: string;
  practicalChecklist: string[];
  commonTrialObjections: string;
  officialSourceLabel: string;
  officialSourceUrl: string;
}

export interface PoliceRegisterQuickRef {
  registerNo: string;
  punjabiName: string;
  governingRule: string;
  purposeInTrial: string;
  purposeInTrialPa?: string;
  crossExamUse: string;
  crossExamUsePa?: string;
}

export interface PrecedentInspectionStep {
  id: string;
  stepNumber: number;
  title: string;
  titlePa: string;
  checkQuestion: string;
  checkQuestionPa?: string;
  statutoryBasis: string;
}

export interface CitationInspectionResult {
  rawInput: string;
  detectedFormat: 'INSC_NEUTRAL' | 'PHHC_NEUTRAL' | 'REPORTER_STANDARD' | 'UNRECOGNIZED';
  formatLabel: string;
  year?: string;
  courtName?: string;
  officialVerifyUrl: string;
  officialPortalName: string;
  guidanceNote: string;
}

export const PUNJAB_CRIMINAL_LAWS: PunjabCriminalLawEntry[] = [
  {
    id: 'pb-law-01',
    category: 'state-excise-local',
    actName: 'The Punjab Excise Act, 1914 (as applicable to Punjab)',
    title: 'Illicit Liquor, Lahan Seizure & Section 78(2) Vehicle Release',
    titlePa: 'ਪੰਜਾਬ ਆਬਕਾਰੀ ਐਕਟ 1914: ਨਾਜਾਇਜ਼ ਸ਼ਰਾਬ, ਲਾਹਣ ਜ਼ਬਤੀ ਅਤੇ ਵਾਹਨ ਸੁਪਰਦਾਰੀ',
    titleHi: 'पंजाब आबकारी अधिनियम 1914: अवैध शराब, लाहन ज़ब्ती और वाहन सुपुर्दगी',
    keyProvisions: [
      'Section 61 — Unlawful import, export, transport, manufacture, or possession of intoxicants (illicit country liquor, working still / bhatti, and lahan)',
      'Section 78(2) — Confiscation of conveyance and statutory security / bank-guarantee parameters governing interim release (Supurdari) of vehicles seized under the Act',
      'Section 46 & Section 49 — Power of Excise Officers to enter, inspect, search, and arrest without warrant (exact Punjab amendment sub-clauses: VERIFICATION PENDING — official primary source retrieval pending)',
      'BNSS Sections 497 & 503 (Old CrPC Sections 451 & 457) — Interaction between general Magisterial Supurdari jurisdiction and special statutory security conditions under Section 78(2)',
      'BNSS Section 105 — Mandatory audio-video recording of search and seizure proceedings forwarded without delay to the Illaqa Magistrate',
    ],
    responsibleForum:
      'Illaqa Magistrate (JMIC Sunam / Sangrur) for criminal trial and interim custody applications; Collector (Excise) for statutory confiscation notices; Sessions Court Sangrur for Criminal Revision against onerous Supurdari conditions',
    summaryEn:
      'Prosecutions under the Punjab Excise Act, 1914 represent one of the highest-volume dockets before Judicial Magistrates (JMICs) in Sangrur, Sunam, Dhuri, and Moonak. Trials routinely centre on whether the raiding police or excise party complied with secret-information reduction into writing, genuine efforts to join independent public witnesses despite proximity to inhabited villages or busy highways, and unbroken chain-of-custody of sample nips and drums. In working-still (bhatti) and lahan recoveries, defence counsel must scrutinize the Excise Inspector test report (hydrometer/thermometer readings and fermentation notes) alongside Form M-29 prepared at the spot with the specimen seal impression. Equally critical is vehicle release: Section 78(2) of the Punjab Excise Act imposes special statutory security conditions when a vehicle is seized carrying contraband liquor. Practitioners must check whether Collector confiscation proceedings have actually been initiated, verify the current Punjab statutory amendment text before arguing Supurdari, and challenge mechanical demands for excessive bank guarantees where the registered owner is not an accused or no confiscation order exists.',
    summaryPa:
      'ਪੰਜਾਬ ਆਬਕਾਰੀ ਐਕਟ, 1914 ਅਧੀਨ ਮੁਕੱਦਮੇ ਸੰਗਰੂਰ, ਸੁਨਾਮ, ਧੂਰੀ ਅਤੇ ਮੂਨਕ ਦੀਆਂ ਜੁਡੀਸ਼ੀਅਲ ਮੈਜਿਸਟ੍ਰੇਟ (JMIC) ਅਦਾਲਤਾਂ ਵਿੱਚ ਸਭ ਤੋਂ ਵੱਧ ਆਉਂਦੇ ਹਨ. ਇਹਨਾਂ ਮੁਕੱਦਮਿਆਂ ਵਿੱਚ ਫ਼ੈਸਲਾ ਅਕਸਰ ਇਸ ਗੱਲ ਉੱਤੇ ਨਿਰਭਰ ਕਰਦਾ ਹੈ ਕਿ ਕੀ ਛਾਪਾਮਾਰ ਪੁਲਿਸ ਜਾਂ ਆਬਕਾਰੀ ਟੀਮ ਨੇ ਗੁਪਤ ਸੂਚਨਾ (ਮੁਖਬਰੀ) ਲਿਖਤੀ ਰੂਪ ਵਿੱਚ ਦਰਜ ਕੀਤੀ, ਕੀ ਪਿੰਡ ਜਾਂ ਸੜਕ ਨੇੜੇ ਹੋਣ ਦੇ ਬਾਵਜੂਦ ਸੁਤੰਤਰ ਗਵਾਹ ਸ਼ਾਮਲ ਕਰਨ ਦੀ ਅਸਲੀ ਕੋਸ਼ਿਸ਼ ਕੀਤੀ, ਅਤੇ ਕੀ ਸੈਂਪਲ ਨਿੱਪਾਂ ਤੇ ਡਰੰਮਾਂ ਦੀ ਸੀਲ ਸੁਰੱਖਿਅਤ ਰਹੀ. ਭੱਠੀ ਅਤੇ ਲਾਹਣ ਬਰਾਮਦਗੀ ਦੇ ਮਾਮਲਿਆਂ ਵਿੱਚ ਵਕੀਲ ਨੂੰ ਆਬਕਾਰੀ ਇੰਸਪੈਕਟਰ ਦੀ ਟੈਸਟ ਰਿਪੋਰਟ ਅਤੇ ਮੌਕੇ ਉੱਤੇ ਤਿਆਰ ਫਾਰਮ M-29 ਉੱਤੇ ਨਮੂਨਾ ਸੀਲ ਦੀ ਜਾਂਚ ਕਰਨੀ ਚਾਹੀਦੀ ਹੈ. ਜ਼ਬਤ ਵਾਹਨ ਦੀ ਸੁਪਰਦਾਰੀ ਲਈ ਧਾਰਾ 78(2) ਦੀਆਂ ਵਿਸ਼ੇਸ਼ ਸ਼ਰਤਾਂ ਅਤੇ ਕਲੈਕਟਰ (ਆਬਕਾਰੀ) ਦੀ ਜ਼ਬਤੀ ਕਾਰਵਾਈ ਦੀ ਸਥਿਤੀ ਦੀ ਪੁਸ਼ਟੀ ਕਰਨਾ ਜ਼ਰੂਰੀ ਹੈ. ਜੇਕਰ ਵਾਹਨ ਦਾ ਮਾਲਕ ਮੁਲਜ਼ਮ ਨਹੀਂ ਹੈ ਜਾਂ ਜ਼ਬਤੀ ਦਾ ਹੁਕਮ ਨਹੀਂ ਹੋਇਆ, ਤਾਂ ਭਾਰੀ ਬੈਂਕ ਗਾਰੰਟੀ ਦੀਆਂ ਸ਼ਰਤਾਂ ਨੂੰ ਸੈਸ਼ਨ ਕੋਰਟ ਵਿੱਚ ਰਵੀਜ਼ਨ ਰਾਹੀਂ ਚੁਣੌਤੀ ਦਿੱਤੀ ਜਾ ਸਕਦੀ ਹੈ.',
    summaryHi:
      'पंजाब की मजिस्ट्रेट अदालतों में आबकारी मुकदमे अक्सर स्वतंत्र गवाहों, फॉर्म M-29 सील की अखंडता और धारा 78(2) के तहत वाहन सुपुर्दगी शर्तों पर निर्भर करते हैं।',
    practicalChecklist: [
      'Inspect the Ruqa and Recovery Memo (Fard Baramadgi) for exact quantity of liquor/lahan, number of sealed sample nips, and whether the FIR number was pre-written on the memo before FIR registration.',
      'Check whether Form M-29 was filled on the spot with the specimen seal impression and whether the seal after use was handed over to an independent witness rather than a subordinate constable.',
      'Verify MHC (Malkhana Moharrir) Register No. XIX entry and Road Certificate No. 21 for the exact date and time samples reached the Chemical Examiner / Excise Lab without delay.',
      'Cross-examine the Excise Inspector on whether lahan drums were tested on the spot with a calibrated hydrometer/thermometer and whether destroyed case property was photographed under court orders.',
      'Verify BNSS Section 105 audio-video recording compliance for post-01 July 2024 raids; absence of video on a smartphone in a planned raid weakens prosecution credibility.',
      'For vehicle Supurdari, obtain a written Police Report confirming whether Collector confiscation notice under Section 78(2) has been served, and attach RC, valid insurance, Aadhaar, and solvency proof.',
    ],
    commonTrialObjections:
      'Non-joining of independent witnesses despite secret information received in advance in a populated area; delay in sending sample nips to the Excise Chemical Examiner; Form M-29 missing specimen seal or prepared later at the Police Station; link-evidence affidavit of MHC/carrier constable failing to attest that seals remained untampered throughout; absence of BNSS Section 105 videography.',
    officialSourceLabel: 'India Code — State & Central Acts Repository',
    officialSourceUrl: 'https://www.indiacode.nic.in/',
  },
  {
    id: 'pb-law-02',
    category: 'police-rules-registers',
    actName: 'Punjab Police Rules, 1934 (Volume III — Investigation & Station Records)',
    title: 'Station Registers (DDR Register II, Malkhana XIX & Road Certificate 21)',
    titlePa: 'ਪੰਜਾਬ ਪੁਲਿਸ ਨਿਯਮ 1934: ਰੋਜ਼ਨਾਮਚਾ ਰਜਿਸਟਰ II, ਮਾਲਖਾਨਾ XIX ਅਤੇ ਰੋਡ ਸਰਟੀਫਿਕੇਟ 21',
    titleHi: 'पंजाब पुलिस नियम 1934: रोजनामचा रजिस्टर II, मालखाना XIX और रोड सर्टिफिकेट 21',
    keyProvisions: [
      'Rule 22.45 & Rule 22.48 — Daily Diary (Rapat Roznamcha / Register No. II) recording every departure (Rawangi), arrival (Amad), arrest, and property deposit chronologically',
      'Rule 24.1 & Rule 24.5 — First Information Report Register (Register No. I) and immediate dispatch of Special Reports in heinous offences to the Illaqa Magistrate',
      'Rule 25.53 & Rule 25.54 — Case Diaries (Zimnis) written daily during investigation, paginated sequentially, and protected from retrospective interpolation',
      'Rule 27.1 — Store Room / Malkhana Register (Register No. XIX) and Road Certificate (RC No. 21) governing custody and movement of seized case property and FSL samples',
      'Rule 22.70 — Station Register of Arrests & Lock-up entries (verify exact local Punjab amendment status: VERIFICATION PENDING — official primary source retrieval pending)',
      'BNSS Section 94 (Old CrPC Section 91) — Court summons to compel production of original station registers during defence evidence or cross-examination',
    ],
    responsibleForum:
      'Police Station Munshi / MHC (Malkhana Moharrir) for custody of registers; Illaqa Magistrate & Sessions Trial Court (Sangrur / Sunam) for summoning original registers under Section 94 BNSS / Section 91 CrPC',
    summaryEn:
      'The Punjab Police Rules, 1934 (Volume III) remain the most decisive practical weapon for testing police credibility in Sangrur and Sunam criminal trials. While oral testimony of police witnesses can be rehearsed, contemporaneous station registers maintained under statutory rules create an objective paper trail that is difficult to fabricate consistently. Register No. II (Rapat Roznamcha / DDR) records the exact minute an Investigating Officer departed for patrolling or a raid (Rawangi), the companions and official vehicle taken, and the exact time of return (Amad) with the accused and seized articles. Register No. I tracks FIR serial continuity and Special Report dispatch to the Illaqa Magistrate under Rule 24.5. Register No. XIX (Malkhana) and Road Certificate No. 21 establish whether sealed parcels were actually deposited with the MHC on the date of seizure and who physically transported them to FSL Mohali or Kharar. Defence advocates should never wait until final arguments: file a preservation and summoning application under Section 94 BNSS / Section 91 CrPC early so original bound registers are brought into the witness box during cross-examination.',
    summaryPa:
      'ਪੰਜਾਬ ਪੁਲਿਸ ਨਿਯਮ, 1934 (ਭਾਗ III) ਸੰਗਰੂਰ ਅਤੇ ਸੁਨਾਮ ਦੀਆਂ ਫੌਜਦਾਰੀ ਅਦਾਲਤਾਂ ਵਿੱਚ ਪੁਲਿਸ ਗਵਾਹੀ ਦੀ ਸੱਚਾਈ ਪਰਖਣ ਦਾ ਸਭ ਤੋਂ ਮਜ਼ਬੂਤ ਕਾਨੂੰਨੀ ਹਥਿਆਰ ਹਨ. ਭਾਵੇਂ ਪੁਲਿਸ ਗਵਾਹਾਂ ਦੀ ਜ਼ੁਬਾਨੀ ਗਵਾਹੀ ਰਟਾਈ ਜਾ ਸਕਦੀ ਹੈ, ਪਰ ਥਾਣੇ ਦੇ ਅਸਲੀ ਰਜਿਸਟਰਾਂ ਵਿੱਚ ਦਰਜ ਸਮੇਂ ਅਤੇ ਤਾਰੀਖ਼ਾਂ ਵਿੱਚ ਫੇਰਬਦਲ ਕਰਨਾ ਸੌਖਾ ਨਹੀਂ ਹੁੰਦਾ. ਰਜਿਸਟਰ ਨੰ. II (ਰੋਜ਼ਨਾਮਚਾ / DDR) ਵਿੱਚ ਪੁਲਿਸ ਪਾਰਟੀ ਦੀ ਗਸ਼ਤ ਜਾਂ ਛਾਪੇ ਲਈ ਰਵਾਨਗੀ, ਨਾਲ ਗਏ ਕਰਮਚਾਰੀ, ਸਰਕਾਰੀ ਗੱਡੀ ਅਤੇ ਵਾਪਸੀ (ਆਮਦ) ਦਾ ਸਹੀ ਸਮਾਂ ਦਰਜ ਹੁੰਦਾ ਹੈ. ਰਜਿਸਟਰ ਨੰ. I ਰਾਹੀਂ FIR ਦੀ ਲੜੀ ਅਤੇ ਨਿਯਮ 24.5 ਅਧੀਨ ਇਲਾਕਾ ਮੈਜਿਸਟ੍ਰੇਟ ਨੂੰ ਭੇਜੀ ਸਪੈਸ਼ਲ ਰਿਪੋਰਟ ਦੇ ਸਮੇਂ ਦੀ ਜਾਂਚ ਹੁੰਦੀ ਹੈ. ਰਜਿਸਟਰ ਨੰ. XIX (ਮਾਲਖਾਨਾ) ਅਤੇ ਰੋਡ ਸਰਟੀਫਿਕੇਟ ਨੰ. 21 ਇਹ ਸਾਬਤ ਕਰਦੇ ਹਨ ਕਿ ਜ਼ਬਤ ਸਮਾਨ ਕਦੋਂ ਜਮ੍ਹਾਂ ਹੋਇਆ ਅਤੇ ਕਿਸ ਸਿਪਾਹੀ ਰਾਹੀਂ FSL ਮੋਹਾਲੀ ਭੇਜਿਆ ਗਿਆ. ਬਚਾਅ ਪੱਖ ਦੇ ਵਕੀਲਾਂ ਨੂੰ ਚਾਹੀਦਾ ਹੈ ਕਿ ਧਾਰਾ 94 BNSS / ਧਾਰਾ 91 CrPC ਅਧੀਨ ਸਮੇਂ ਸਿਰ ਅਰਜ਼ੀ ਦੇ ਕੇ ਅਸਲੀ ਰਜਿਸਟਰ ਅਦਾਲਤ ਵਿੱਚ ਤਲਬ ਕਰਵਾਉਣ.',
    summaryHi:
      'पंजाब पुलिस नियम 1934 संगरूर और सुनाम की अदालतों में पुलिस गवाही की जांच का मुख्य आधार हैं। रोजनामचा रवानगी-वापसी और रजिस्टर XIX तलब करने से समय और चेन-ऑफ-कस्टडी की कमियां सामने आती हैं।',
    practicalChecklist: [
      'Move an early application under Section 94 BNSS / Section 91 CrPC to preserve and summon original DDR (Register II) departure and arrival rapats of the IO and raiding party.',
      'Compare the exact FIR registration timestamp in Register No. I against the Illaqa Magistrate handwritten receipt hour on the Special Report (Rule 24.5).',
      'Inspect the physical bound Malkhana Register No. XIX in court during MHC cross-examination for overwriting, whitener, missing IO signatures, or absent deposit timestamps.',
      'Demand production of Road Certificate No. 21 and the FSL receipt endorsement to verify whether sample seals matched and why any dispatch delay occurred.',
      'Request the Trial Judge to peruse Case Diaries (Zimnis) under Section 192 BNSS / Section 172 CrPC when pagination breaks or post-dated interpolations are suspected.',
      'Cross-verify CCTV footage retention and police station duty roster entries alongside DDR entries to expose ante-timed recoveries or illegal detention.',
    ],
    commonTrialObjections:
      'Absence of DDR departure/arrival entry corroborating police presence at the alleged recovery spot; mismatch between sample weight or seal letters in Fard Baramadgi and Register No. XIX; unexplained gap between seizure date and Road Certificate dispatch to FSL; unpaginated or loose-leaf Case Diaries violating Rule 25.53; unexplained delay in Special Report delivery.',
    officialSourceLabel: 'Punjab & Haryana High Court — Official Portal',
    officialSourceUrl: 'https://highcourtchd.gov.in/',
  },
  {
    id: 'pb-law-03',
    category: 'high-court-rules',
    actName: 'Punjab and Haryana High Court Rules and Orders (Volume III — Criminal)',
    title: 'Trial Court Order Sheets, Bail Bonds, Depositions & Record Inspection',
    titlePa: 'ਪੰਜਾਬ ਅਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ ਰੂਲਜ਼ ਐਂਡ ਆਰਡਰਜ਼ (ਭਾਗ III): ਜ਼ਿਮਨੀ, ਜ਼ਮਾਨਤ ਅਤੇ ਨਕਲ ਨਿਯਮ',
    titleHi: 'पंजाब एवं हरियाणा उच्च न्यायालय नियम व आदेश (भाग III): ज़िमनी, ज़मानत और नकल नियम',
    keyProvisions: [
      'Volume III, Chapter 1 — General rules for criminal trial procedure, attendance of witnesses, and chronological maintenance of daily interim orders (Zimni Hukam)',
      'Volume III, Chapter 10 — Bail bonds, personal recognizance (Muchalka), verification of surety solvency, and prompt issuance of release warrants (Robkar)',
      'Volume III, Chapter 11 — Remand to police and judicial custody, production warrants, and judicial scrutiny of arrest grounds before granting police remand',
      'Volume III, Chapter 16 & Volume IV — Inspection of pending and decided judicial records (Muaina) and supply of certified copies through Copying Agency (Nakal Khana)',
      'Volume III, Chapter 19 — Recording of confessions and statements under Section 183 BNSS / Section 164 CrPC (exact chapter/part sub-rule numbers: VERIFICATION PENDING — official primary source retrieval pending)',
    ],
    responsibleForum:
      'Presiding Judicial Officers (D&SJ, ADJ, CJM, JMIC), Court Reader (Peshkar), Criminal Ahlmad, Copying Agency (Nakal Khana), and Record Room (Muhafizkhana) across Punjab District Courts',
    summaryEn:
      'Volume III of the Punjab and Haryana High Court Rules and Orders translates statutory criminal procedure into daily courtroom mechanics across every District and Sub-Divisional Court in Punjab. For young advocates at Sangrur and Sunam, mastery of Volume III prevents avoidable procedural setbacks at the Peshkar, Ahlmad, and Copying Agency desks. The Rules prescribe how every hearing must be recorded on the daily order sheet (Zimni) noting the presence of the accused, counsel, and witnesses; how Magistrate courts must record substantive judicial reasons before authorizing police remand rather than signing mechanical endorsements; and how bail bonds (Zamanatnama) and personal bonds (Muchalka) are attested with surety verification (Fard Jamabandi, Vehicle RC, or FDR) so the Criminal Ahlmad issues the Robkar promptly to District Jail Sangrur. Volume III and Volume IV also govern formal file inspection (Muaina) applications, urgent versus ordinary certified copy timelines at Nakal Khana, exhibit marking protocols (Ex.P / Ex.D vs Mark), and consignment of decided files (Dakhil Daftar) to the Record Room.',
    summaryPa:
      'ਪੰਜਾਬ ਅਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ ਰੂਲਜ਼ ਐਂਡ ਆਰਡਰਜ਼ (ਭਾਗ III) ਪੰਜਾਬ ਦੀਆਂ ਸਾਰੀਆਂ ਜ਼ਿਲ੍ਹਾ ਅਤੇ ਸਬ-ਡਵੀਜ਼ਨਲ ਅਦਾਲਤਾਂ ਵਿੱਚ ਫੌਜਦਾਰੀ ਕਾਰਵਾਈ ਦੇ ਰੋਜ਼ਾਨਾ ਨਿਯਮ ਤੈਅ ਕਰਦੇ ਹਨ. ਸੰਗਰੂਰ ਅਤੇ ਸੁਨਾਮ ਦੇ ਨਵੇਂ ਵਕੀਲਾਂ ਲਈ ਇਹਨਾਂ ਨਿਯਮਾਂ ਦੀ ਸਮਝ ਪੇਸ਼ਕਾਰ, ਅਹਿਲਮਦ ਅਤੇ ਨਕਲਖਾਨੇ ਵਿੱਚ ਹੋਣ ਵਾਲੀਆਂ ਰੁਕਾਵਟਾਂ ਤੋਂ ਬਚਾਉਂਦੀ ਹੈ. ਇਹ ਨਿਯਮ ਦੱਸਦੇ ਹਨ ਕਿ ਹਰ ਪੇਸ਼ੀ ਉੱਤੇ ਜ਼ਿਮਨੀ ਹੁਕਮ ਵਿੱਚ ਮੁਲਜ਼ਮ, ਵਕੀਲ ਅਤੇ ਗਵਾਹਾਂ ਦੀ ਹਾਜ਼ਰੀ ਕਿਵੇਂ ਦਰਜ ਹੋਵੇ, ਪੁਲਿਸ ਰਿਮਾਂਡ ਦੇਣ ਤੋਂ ਪਹਿਲਾਂ ਮੈਜਿਸਟ੍ਰੇਟ ਵੱਲੋਂ ਠੋਸ ਲਿਖਤੀ ਕਾਰਨ ਕਿਉਂ ਜ਼ਰੂਰੀ ਹਨ, ਅਤੇ ਜ਼ਮਾਨਤ ਮਨਜ਼ੂਰ ਹੋਣ ਤੋਂ ਬਾਅਦ ਜ਼ਾਮਿਨ ਦੀ ਫਰਦ ਜਮ੍ਹਾਂਬੰਦੀ ਜਾਂ RC ਦੀ ਤਸਦੀਕ ਕਰਕੇ ਜ਼ਿਲ੍ਹਾ ਜੇਲ੍ਹ ਸੰਗਰੂਰ ਲਈ ਰੋਬਕਾਰ ਕਿਵੇਂ ਜਾਰੀ ਹੁੰਦੀ ਹੈ. ਇਸ ਤੋਂ ਇਲਾਵਾ ਫ਼ਾਈਲ ਮੁਆਇਨਾ (Muaina), ਨਕਲਖਾਨੇ ਤੋਂ ਅਰਜੰਟ/ਆਮ ਤਸਦੀਕਸ਼ੁਦਾ ਨਕਲਾਂ ਲੈਣ, ਗਵਾਹੀ ਸਮੇਂ Exhibit (Ex.P / Ex.D) ਅਤੇ Mark ਲਗਾਉਣ, ਅਤੇ ਫ਼ੈਸਲੇ ਤੋਂ ਬਾਅਦ ਮਿਸਲ ਦਾਖ਼ਲ ਦਫ਼ਤਰ ਕਰਨ ਦੇ ਸਾਰੇ ਤਰੀਕੇ ਇਹਨਾਂ ਨਿਯਮਾਂ ਅਧੀਨ ਚੱਲਦੇ ਹਨ.',
    summaryHi:
      'पंजाब एवं हरियाणा उच्च न्यायालय नियम व आदेश (भाग III) पंजाब की सत्र व मजिस्ट्रेट अदालतों में ज़िमनी आदेश, रिमांड, ज़मानत बांड सत्यापन और अभिलेख निरीक्षण के व्यावहारिक नियम निर्धारित करते हैं।',
    practicalChecklist: [
      'Inspect the daily Zimni order sheet after every hearing (and verify on e-Courts using the 16-digit CNR number) to ensure presence, objections, and next purpose are accurately recorded.',
      'Before furnishing bail bonds before the Ahlmad, verify surety identity (Aadhaar), solvency proof (latest Jamabandi Fard / RC / FDR), and confirm the surety has not stood surety in an impermissible number of cases.',
      'Track Robkar issuance from the Criminal Ahlmad desk to the District Jail Sangrur dispatch channel on the same afternoon to prevent overnight custody delays.',
      'File a formal Muaina (inspection) application with prescribed court-fee stamps before cross-examining key prosecution witnesses so you inspect original exhibits and zimni orders.',
      'Apply at Copying Agency (Nakal Khana) using Urgent Nakal Arzi for bail rejection orders, charge orders, and final judgments where limitation periods are tight.',
      'Insist that every admissibility or mode-of-proof objection raised during witness deposition is recorded contemporaneously by the Presiding Officer.',
    ],
    commonTrialObjections:
      'Omission to record defence objection to an unproved document at the time of exhibit marking; mechanical police remand order without recording reasons or checking medical examination; illegible or unsigned deposition sheets violating High Court transcription norms; failure to supply complete relied-upon documents before framing of charge.',
    officialSourceLabel: 'Punjab & Haryana High Court — Rules & Orders',
    officialSourceUrl: 'https://highcourtchd.gov.in/',
  },
  {
    id: 'pb-law-04',
    category: 'special-central-punjab-practice',
    actName: 'The Arms Act, 1959 (Punjab Criminal Trial Practice)',
    title: 'Illegal Firearm Recovery, Armourer Test Report & Section 39 DM Sanction',
    titlePa: 'ਅਸਲਾ ਐਕਟ 1959: ਨਾਜਾਇਜ਼ ਹਥਿਆਰ ਬਰਾਮਦਗੀ, ਆਰਮਰਰ ਰਿਪੋਰਟ ਅਤੇ ਧਾਰਾ 39 ਮਨਜ਼ੂਰੀ',
    titleHi: 'आयुध अधिनियम 1959: अवैध हथियार बरामदगी, आर्मरर रिपोर्ट और धारा 39 स्वीकृति',
    keyProvisions: [
      'Section 3 & Section 25 — Prohibition on acquiring, possessing, or carrying firearms/ammunition without a valid licence and graded punishments (including Section 25(1B)(a) and 25(1A) for prohibited arms)',
      'Section 27 — Punishment for using arms or prohibited arms in contravention of Sections 5 or 7',
      'Section 39 — Mandatory prior sanction of the District Magistrate (DM / Deputy Commissioner, Sangrur) before institution of prosecution for offences under Section 3',
      'Section 23 BSA 2023 (Old Section 27 IEA) — Strict limits on admissibility of disclosure statements (Fard Inkishaf) leading to alleged weapon recovery',
      'BNSS Section 105 & Section 193 — Audio-video recording of weapon recovery and mandatory filing of Armourer / Ballistic FSL report with the Challan',
    ],
    responsibleForum:
      'Illaqa Magistrate (JMIC) for standalone Section 25(1B)(a) trials; Sessions Court (Sangrur) where tried jointly with Sessions-triable offences (e.g., murder / attempt to murder / dacoity) or prohibited-arms charges',
    summaryEn:
      'Arms Act, 1959 prosecutions in Punjab arise both as standalone recoveries of country-made pistols (desi katta) or live cartridges during police nakabandi and as companion charges in serious Sessions trials involving Sections 103 or 109 BNS (old Sections 302 / 307 IPC). Two technical pillars frequently decide the outcome of an Arms Act trial: first, valid prior sanction of the District Magistrate under Section 39, which is a mandatory condition precedent to taking cognizance of an offence under Section 3 read with Section 25(1B)(a). A mechanical cyclostyled sanction signed without perusing the recovery memo, sketch (khaka), sealed parcel, and Armourer test report is legally defective and vitiates conviction. Second, proof that the seized article is a functional "firearm" capable of firing live ammunition — established through a qualified Police Armourer report or Ballistic FSL Mohali report proving unbroken seal custody from spot recovery to test firing. Defence counsel should carefully inspect the weapon sketch (khaka) for exact barrel/body measurements, test-fire markings, and whether any independent witness signed the disclosure and recovery memos.',
    summaryPa:
      'ਪੰਜਾਬ ਵਿੱਚ ਅਸਲਾ ਐਕਟ, 1959 ਅਧੀਨ ਮੁਕੱਦਮੇ ਨਾਕਾਬੰਦੀ ਦੌਰਾਨ ਦੇਸੀ ਕੱਟੇ/ਕਾਰਤੂਸ ਬਰਾਮਦਗੀ ਵਜੋਂ ਇਕੱਲੇ ਵੀ ਚੱਲਦੇ ਹਨ ਅਤੇ ਕਤਲ ਜਾਂ ਇਰਾਦਾ ਕਤਲ (ਧਾਰਾ 103/109 BNS, ਪੁਰਾਣੀ 302/307 IPC) ਵਰਗੇ ਸੈਸ਼ਨ ਮੁਕੱਦਮਿਆਂ ਨਾਲ ਵੀ ਜੁੜੇ ਹੁੰਦੇ ਹਨ. ਇਹਨਾਂ ਮੁਕੱਦਮਿਆਂ ਵਿੱਚ ਦੋ ਕਾਨੂੰਨੀ ਨੁਕਤੇ ਸਭ ਤੋਂ ਅਹਿਮ ਹੁੰਦੇ ਹਨ: ਪਹਿਲਾ, ਧਾਰਾ 39 ਅਧੀਨ ਜ਼ਿਲ੍ਹਾ ਮੈਜਿਸਟ੍ਰੇਟ (DC ਸੰਗਰੂਰ) ਦੀ ਪੂਰਵ ਮਨਜ਼ੂਰੀ (Sanction), ਜੋ ਧਾਰਾ 3/25(1B)(a) ਅਧੀਨ ਮੁਕੱਦਮਾ ਚਲਾਉਣ ਲਈ ਲਾਜ਼ਮੀ ਸ਼ਰਤ ਹੈ. ਜੇਕਰ ਮਨਜ਼ੂਰੀ ਬਿਨਾਂ ਫ਼ਾਈਲ, ਖਾਕਾ, ਬਰਾਮਦਗੀ ਫਰਦ ਅਤੇ ਆਰਮਰਰ ਰਿਪੋਰਟ ਵੇਖੇ ਮਕੈਨੀਕਲ ਢੰਗ ਨਾਲ ਦਿੱਤੀ ਗਈ ਹੋਵੇ, ਤਾਂ ਸਜ਼ਾ ਟਿਕ ਨਹੀਂ ਸਕਦੀ. ਦੂਜਾ, ਇਹ ਸਾਬਤ ਕਰਨਾ ਕਿ ਬਰਾਮਦ ਹਥਿਆਰ ਚੱਲਣ ਯੋਗ ਹੈ, ਜਿਸ ਲਈ ਪੁਲਿਸ ਆਰਮਰਰ ਜਾਂ ਬੈਲਿਸਟਿਕ FSL ਮੋਹਾਲੀ ਦੀ ਰਿਪੋਰਟ ਅਤੇ ਸੀਲ ਦੀ ਅਖੰਡਤਾ ਜ਼ਰੂਰੀ ਹੈ. ਵਕੀਲ ਨੂੰ ਹਥਿਆਰ ਦੇ ਖਾਕੇ (Sketch) ਦੇ ਨਾਪ, ਟੈਸਟ-ਫਾਇਰ ਦੇ ਨਿਸ਼ਾਨ ਅਤੇ ਸੁਤੰਤਰ ਗਵਾਹਾਂ ਦੀ ਗੈਰ-ਮੌਜੂਦਗੀ ਉੱਤੇ ਜਿਰਾਹ ਕਰਨੀ ਚਾਹੀਦੀ ਹੈ.',
    summaryHi:
      'पंजाब में आयुध अधिनियम 1959 के मुकदमों में धारा 39 के तहत जिला मजिस्ट्रेट (डीएम) की वैध पूर्व स्वीकृति, हथियार के खाके (स्केच) का मिलान और आर्मरर परीक्षण रिपोर्ट निर्णायक होते हैं।',
    practicalChecklist: [
      'Inspect the original District Magistrate (DC Sangrur) Sanction Order under Section 39 to verify whether the case file, recovery memo, weapon sketch, and Armourer report were actually placed before the DM.',
      'Compare the exact measurements (barrel length, butt, body, serial number) on the spot weapon sketch (Khaka) against the Armourer report and the physical weapon produced in court.',
      'Cross-examine the Armourer on whether the sealed parcel was opened by breaking an intact seal, whether test-firing was conducted with live ammunition, and whether the empty cartridge case was returned.',
      'Verify whether the disclosure statement (Fard Inkishaf) under Section 23 BSA / Section 27 IEA led to recovery from an exclusive place within the accused sole knowledge, not an open public field.',
      'Check Malkhana Register No. XIX and Road Certificate No. 21 for the exact movement of the sealed weapon parcel to the Armourer and/or Ballistic FSL.',
      'Verify whether BNSS Section 105 audio-video recording was carried out during spot recovery in post-01 July 2024 cases.',
    ],
    commonTrialObjections:
      'Invalid or mechanical Section 39 DM sanction without proof of application of mind; failure to produce the sealed weapon parcel intact during trial; missing or contradictory weapon sketch measurements; Armourer failing to conduct actual test fire or lacking documented qualification; recovery from an accessible open area negating exclusive conscious possession.',
    officialSourceLabel: 'India Code — The Arms Act, 1959',
    officialSourceUrl: 'https://www.indiacode.nic.in/',
  },
  {
    id: 'pb-law-05',
    category: 'state-excise-local',
    actName: 'The Public Gambling Act, 1867 (as amended for Punjab)',
    title: 'Common Gaming House, Warrant Compliance & Public Place Gaming Trials',
    titlePa: 'ਪਬਲਿਕ ਗੈਂਬਲਿੰਗ ਐਕਟ 1867 (ਪੰਜਾਬ): ਜੂਆਘਰ, ਵਾਰੰਟ ਨਿਯਮ ਅਤੇ ਜਨਤਕ ਥਾਂ ਉੱਤੇ ਜੂਆ',
    titleHi: 'पब्लिक गैंबलिंग एक्ट 1867 (पंजाब): जुआघर, वारंट अनुपालन और सार्वजनिक स्थान पर जुआ',
    keyProvisions: [
      'Section 3 & Section 4 — Penalty for owning, keeping, or having charge of a common gaming house and being found therein for the purpose of gaming',
      'Section 5 — Power of Magistrate or District Superintendent of Police to issue a special warrant authorizing entry and search of a suspected common gaming house',
      'Section 6 — Statutory presumption arising from discovery of instruments of gaming only when entry and search strictly conform to a valid Section 5 warrant',
      'Section 13 & Section 13A (Punjab State Amendment) — Gaming or setting birds/animals to fight in a public street, place, or thoroughfare (exact Punjab amendment penalties and sub-clauses: VERIFICATION PENDING — official primary source retrieval pending)',
      'BNSS Section 105 & Section 274–285 — Summary/summons trial safeguards and videography of raid seizure',
    ],
    responsibleForum:
      'Illaqa Magistrate (JMIC Sunam / Sangrur) exercising summons/summary criminal jurisdiction; Sessions Court for Revision against illegal confiscation of personal cash',
    summaryEn:
      'Prosecutions under the Public Gambling Act, 1867 (as amended in its application to Punjab) are routinely tried as summons or summary cases before Judicial Magistrates in Sangrur and Sunam, covering both alleged private "common gaming houses" (Sections 3–4) and street/public-place gaming or satta-parchi raids (Section 13 / 13A Punjab amendment). The sharpest legal distinction for trial advocates lies in Section 5 and Section 6: the statutory presumption that a premises is a common gaming house applies ONLY where the raiding officer entered pursuant to a valid, reasoned search warrant issued under Section 5 by a competent Magistrate or SSP/DSP-rank authority. Without a valid Section 5 warrant, the prosecution loses the Section 6 presumption and must affirmatively prove that the occupier was taking a profit or commission (naal) for the use of the premises. Similarly, in Section 13 public-place raids, the prosecution must prove both that the spot was genuinely a "public street or place" (not a private enclosed courtyard or shop backroom) and that actual gaming for stakes was occurring when police arrived. Defence counsel should also move separately for release of personal cash seized beyond alleged stake money.',
    summaryPa:
      'ਪਬਲਿਕ ਗੈਂਬਲਿੰਗ ਐਕਟ, 1867 (ਪੰਜਾਬ ਸੋਧ ਸਮੇਤ) ਅਧੀਨ ਮੁਕੱਦਮੇ ਸੰਗਰੂਰ ਅਤੇ ਸੁਨਾਮ ਦੀਆਂ JMIC ਅਦਾਲਤਾਂ ਵਿੱਚ ਸੰਮਨ ਜਾਂ ਸਮਰੀ ਟ੍ਰਾਇਲ ਵਜੋਂ ਚੱਲਦੇ ਹਨ. ਇਹਨਾਂ ਵਿੱਚ ਨਿੱਜੀ ਜੂਆਘਰ (ਧਾਰਾ 3–4) ਅਤੇ ਜਨਤਕ ਥਾਂ ਉੱਤੇ ਜੂਆ/ਸੱਟਾ ਪਰਚੀ (ਧਾਰਾ 13 / 13A) ਦੋਵੇਂ ਸ਼ਾਮਲ ਹਨ. ਵਕੀਲ ਲਈ ਸਭ ਤੋਂ ਜ਼ਰੂਰੀ ਕਾਨੂੰਨੀ ਨੁਕਤਾ ਧਾਰਾ 5 ਅਤੇ ਧਾਰਾ 6 ਦਾ ਸਬੰਧ ਹੈ: ਕਿਸੇ ਘਰ ਨੂੰ "ਕਾਮਨ ਗੇਮਿੰਗ ਹਾਊਸ" ਮੰਨਣ ਦੀ ਕਾਨੂੰਨੀ ਧਾਰਨਾ (ਧਾਰਾ 6) ਤਦ ਹੀ ਲਾਗੂ ਹੁੰਦੀ ਹੈ ਜਦੋਂ ਛਾਪਾ ਧਾਰਾ 5 ਅਧੀਨ ਸਮਰੱਥ ਮੈਜਿਸਟ੍ਰੇਟ ਜਾਂ SSP ਵੱਲੋਂ ਜਾਰੀ ਵੈਧ ਸਰਚ ਵਾਰੰਟ ਨਾਲ ਮਾਰਿਆ ਗਿਆ ਹੋਵੇ. ਵੈਧ ਵਾਰੰਟ ਤੋਂ ਬਿਨਾਂ ਇਸਤਗਾਸਾ ਪੱਖ ਨੂੰ ਸਾਬਤ ਕਰਨਾ ਪੈਂਦਾ ਹੈ ਕਿ ਮਾਲਕ ਥਾਂ ਵਰਤਣ ਬਦਲੇ ਕਮਿਸ਼ਨ (ਨਾਲ) ਲੈ ਰਿਹਾ ਸੀ. ਧਾਰਾ 13 ਦੇ ਮਾਮਲਿਆਂ ਵਿੱਚ ਇਹ ਸਾਬਤ ਕਰਨਾ ਲਾਜ਼ਮੀ ਹੈ ਕਿ ਥਾਂ ਅਸਲ ਵਿੱਚ ਜਨਤਕ ਰਸਤਾ ਸੀ, ਨਾ ਕਿ ਨਿੱਜੀ ਵਿਹੜਾ ਜਾਂ ਦੁਕਾਨ ਦਾ ਅੰਦਰਲਾ ਕਮਰਾ. ਜ਼ਬਤ ਨਿੱਜੀ ਨਕਦੀ ਦੀ ਵਾਪਸੀ ਲਈ ਵੱਖਰੀ ਅਰਜ਼ੀ ਦੇਣੀ ਚਾਹੀਦੀ ਹੈ.',
    summaryHi:
      'पंजाब में पब्लिक गैंबलिंग एक्ट 1867 के मुकदमों में धारा 5 के वैध सर्च वारंट के बिना धारा 6 की विधिक उपधारणा लागू नहीं होती, और सार्वजनिक स्थान का वास्तविक प्रमाण आवश्यक होता है।',
    practicalChecklist: [
      'Inspect the judicial file for the original Section 5 search warrant (in Sections 3–4 cases), checking issuing authority, date, exact premises description, and reasons recorded.',
      'In Section 13 cases, examine the Site Plan (Naksha Mauka) to verify whether the alleged spot was truly a public street/thoroughfare or private residential/commercial premises.',
      'Check the Recovery Memo (Fard Baramadgi) for separate itemization of alleged stake money (fard/board money) versus personal cash recovered during personal search (Jamatalashi).',
      'Cross-examine police witnesses on whether any decoy punter or marked currency notes were used (especially in satta-parchi allegations) and whether any independent shopkeeper or passerby was joined.',
      'Verify whether the seized playing cards, slips (parchis), and currency denominations were sealed on the spot and produced intact in court from Malkhana Register No. XIX.',
      'Where the accused wishes to contest, guard against mechanical "plead guilty" disposal without verifying whether confiscation of cash or mobile phones is being ordered.',
    ],
    commonTrialObjections:
      'Absence of valid Section 5 warrant defeating the Section 6 statutory presumption; failure to prove profit/commission (naal) taken by the occupier; site plan showing enclosed private property rather than a public place under Section 13; absence of marked currency notes or decoy witness in satta cases; clubbing personal cash with stake money.',
    officialSourceLabel: 'India Code — Public Gambling Act, 1867',
    officialSourceUrl: 'https://www.indiacode.nic.in/',
  },
  {
    id: 'pb-law-06',
    category: 'special-central-punjab-practice',
    actName: 'Prevention of Cruelty to Animals Act, 1960 & Punjab Cattle Transport Practice',
    title: 'Livestock Seizure, Gaushala Custody & Vehicle Release Safeguards',
    titlePa: 'ਪਸ਼ੂ ਕਰੂਰਤਾ ਰੋਕਥਾਮ ਐਕਟ 1960: ਪਸ਼ੂ ਜ਼ਬਤੀ, ਗਊਸ਼ਾਲਾ ਸਪੁਰਦਗੀ ਅਤੇ ਵਾਹਨ ਛੁਡਵਾਉਣਾ',
    titleHi: 'पशु क्रूरता निवारण अधिनियम 1960: पशु ज़ब्ती, गौशाला सुपुर्दगी और वाहन छुड़वाना',
    keyProvisions: [
      'Section 11 — Treating animals cruelly (overcrowding, painful transport, deprivation of food/water during transit) and statutory penalties',
      'Prevention of Cruelty to Animals (Care and Maintenance of Case Property Animals) Rules, 2017 — Interim custody in infirmary/pinjrapole/gaushala, veterinary examination, and maintenance cost bond',
      'Punjab Prohibition of Cow Slaughter Act, 1955 (where invoked alongside PCA Act — exact Punjab sections & transport permit rules: VERIFICATION PENDING — official primary source retrieval pending)',
      'BNSS Sections 497 & 503 (Old CrPC Sections 451 & 457) — Interim release (Supurdari) of commercial transport vehicles and seized livestock upon proof of lawful ownership and dairy/agricultural purpose',
      'Transport of Animals Rules, 1978 — Space, ventilation, water, and veterinary fitness-certificate standards for road transport of cattle',
    ],
    responsibleForum:
      'Illaqa Magistrate (JMIC Sunam / Sangrur) for trial, veterinary verification, and interim vehicle/animal custody orders; Sessions Court Sangrur for Revision against refusal of Supurdari or forfeiture orders',
    summaryEn:
      'Highway interception of cattle-transport trucks and pickups on Punjab border routes (including Sangrur–Moonak–Patran–Khanauri corridors) routinely leads to FIRs combining Section 11 of the Prevention of Cruelty to Animals Act, 1960 with the Punjab Prohibition of Cow Slaughter Act, 1955. For practitioners, speed is decisive: seized animals are immediately sent to a local gaushala or pinjrapole, while the transport vehicle sits deteriorating in the Police Station Malkhana. Under the Care and Maintenance of Case Property Animals Rules, 2017, the Magistrate must call for a Government Veterinary Officer examination report documenting the health, age, breed, and any actual injuries to each animal — mere transport without cruelty or with valid dairy purchase receipts (pashu mandi parchi) does not establish an offence. Defence counsel should move promptly for vehicle Supurdari under Sections 497/503 BNSS attaching RC, permit, insurance, and driver licence, and challenge any premature forfeiture of animals prior to conviction, while carefully auditing maintenance-cost demands raised by custodial shelters.',
    summaryPa:
      'ਪੰਜਾਬ ਦੇ ਹਾਈਵੇਅ ਅਤੇ ਸਰਹੱਦੀ ਰਸਤਿਆਂ (ਜਿਵੇਂ ਸੰਗਰੂਰ–ਮੂਨਕ–ਪਾਤੜਾਂ–ਖਨੌਰੀ) ਉੱਤੇ ਪਸ਼ੂ ਲਿਜਾ ਰਹੇ ਟਰੱਕਾਂ ਅਤੇ ਪਿੱਕਅੱਪ ਵਾਹਨਾਂ ਨੂੰ ਰੋਕ ਕੇ ਅਕਸਰ ਪਸ਼ੂ ਕਰੂਰਤਾ ਰੋਕਥਾਮ ਐਕਟ, 1960 ਦੀ ਧਾਰਾ 11 ਅਤੇ ਪੰਜਾਬ ਗਊ ਹੱਤਿਆ ਰੋਕਥਾਮ ਐਕਟ, 1955 ਅਧੀਨ FIR ਦਰਜ ਕੀਤੀ ਜਾਂਦੀ ਹੈ. ਇਹਨਾਂ ਮਾਮਲਿਆਂ ਵਿੱਚ ਵਕੀਲ ਵੱਲੋਂ ਤੁਰੰਤ ਕਾਰਵਾਈ ਜ਼ਰੂਰੀ ਹੁੰਦੀ ਹੈ, ਕਿਉਂਕਿ ਜ਼ਬਤ ਪਸ਼ੂ ਗਊਸ਼ਾਲਾ ਭੇਜ ਦਿੱਤੇ ਜਾਂਦੇ ਹਨ ਅਤੇ ਵਾਹਨ ਥਾਣੇ ਦੇ ਮਾਲਖਾਨੇ ਵਿੱਚ ਖੜ੍ਹੇ ਖ਼ਰਾਬ ਹੁੰਦੇ ਰਹਿੰਦੇ ਹਨ. 2017 ਦੇ ਨਿਯਮਾਂ ਅਧੀਨ ਸਰਕਾਰੀ ਵੈਟਰਨਰੀ ਡਾਕਟਰ ਦੀ ਜਾਂਚ ਰਿਪੋਰਟ (ਸਿਹਤ, ਉਮਰ, ਨਸਲ ਅਤੇ ਸੱਟਾਂ ਦਾ ਵੇਰਵਾ) ਲਾਜ਼ਮੀ ਹੈ. ਜੇਕਰ ਪਸ਼ੂ ਮੰਡੀ ਦੀ ਅਸਲੀ ਰਸੀਦ, ਡੇਅਰੀ ਮਾਲਕੀ ਦੇ ਸਬੂਤ ਅਤੇ ਸਹੀ ਆਵਾਜਾਈ ਪ੍ਰਬੰਧ ਹੋਣ, ਤਾਂ ਕਰੂਰਤਾ ਸਾਬਤ ਨਹੀਂ ਹੁੰਦੀ. ਵਕੀਲ ਨੂੰ ਧਾਰਾ 497/503 BNSS ਅਧੀਨ RC, ਪਰਮਿਟ ਅਤੇ ਬੀਮੇ ਸਮੇਤ ਵਾਹਨ ਦੀ ਸੁਪਰਦਾਰੀ ਅਰਜ਼ੀ ਤੁਰੰਤ ਦਾਖ਼ਲ ਕਰਨੀ ਚਾਹੀਦੀ ਹੈ ਅਤੇ ਦੋਸ਼ ਸਾਬਤ ਹੋਣ ਤੋਂ ਪਹਿਲਾਂ ਪਸ਼ੂਆਂ ਦੀ ਪੱਕੀ ਜ਼ਬਤੀ ਦਾ ਵਿਰੋਧ ਕਰਨਾ ਚਾਹੀਦਾ ਹੈ.',
    summaryHi:
      'पशु परिवहन मामलों में सरकारी पशु चिकित्सा रिपोर्ट, क्रूरता के वास्तविक साक्ष्य और सीआरपीसी/बीएनएसएस के तहत वाहन व पशु सुपुर्दगी की वैधानिक शर्तें महत्वपूर्ण होती हैं।',
    practicalChecklist: [
      'Obtain the Government Veterinary Officer inspection report immediately to verify whether any animal actually suffered injury, dehydration, or cruelty during transit.',
      'Collect and annex Pashu Mandi purchase receipts (parchis), dairy farm registration, local Sarpanch/Numberdar verification, and veterinary fitness certificates proving lawful dairy or agricultural ownership.',
      'Inspect the FIR and seizure memo to distinguish genuine cruelty or unlawful slaughter intent from lawful inter-district dairy cattle movement.',
      'File a prompt Supurdari application under Sections 497/503 BNSS for release of the commercial vehicle with RC, national/state permit, valid insurance, and fitness certificate.',
      'Scrutinize any gaushala/pinjrapole maintenance-cost claim under the 2017 Rules against official district-notified per-day rates and oppose permanent forfeiture before final conviction.',
      'Check whether independent witnesses were joined during highway interception and whether vehicle dimensions actually breached Transport of Animals Rules, 1978.',
    ],
    commonTrialObjections:
      'Absence of Government Veterinary Officer injury/cruelty report; lack of evidence of slaughter intent where animals are milch cattle with valid mandi purchase receipts; mechanical refusal of vehicle Supurdari despite owner having no criminal involvement; inflated unverified shelter maintenance bills; non-compliance with BNSS Section 105 seizure videography.',
    officialSourceLabel: 'India Code — Prevention of Cruelty to Animals Act, 1960',
    officialSourceUrl: 'https://www.indiacode.nic.in/',
  },
];

export const PUNJAB_POLICE_REGISTERS: PoliceRegisterQuickRef[] = [
  {
    registerNo: 'Register No. II',
    punjabiName: 'ਰੋਜ਼ਨਾਮਚਾ (DDR / Daily Diary)',
    governingRule: 'Punjab Police Rules, 1934 — Rules 22.45 & 22.48 (Volume III)',
    purposeInTrial:
      'Chronological station diary maintained by the Police Station Munshi recording every departure (Rawangi) and arrival (Amad) of officers, arrest entries, lock-up checks, non-cognizable reports (NCR), and dispatch of special messengers.',
    purposeInTrialPa:
      'ਥਾਣੇ ਦੇ ਮੁਨਸ਼ੀ ਵੱਲੋਂ ਰੱਖਿਆ ਰੋਜ਼ਾਨਾ ਰਜਿਸਟਰ ਜਿਸ ਵਿੱਚ ਪੁਲਿਸ ਅਧਿਕਾਰੀਆਂ ਦੀ ਰਵਾਨਗੀ, ਵਾਪਸੀ, ਗ੍ਰਿਫ਼ਤਾਰੀ, ਹਵਾਲਾਤ ਜਾਂਚ ਅਤੇ ਗੈਰ-ਸੰਗੀਨ ਰਪਟਾਂ (NCR) ਦਾ ਸਮੇਂ ਸਮੇਤ ਵੇਰਵਾ ਦਰਜ ਹੁੰਦਾ ਹੈ.',
    crossExamUse:
      'Summon the original bound Register No. II under Section 94 BNSS / Section 91 CrPC to verify whether the IO actually departed for the raid at the stated hour, returned with the accused and sealed parcels, and did not ante-time the FIR or recovery memo.',
    crossExamUsePa:
      'ਧਾਰਾ 94 BNSS / 91 CrPC ਅਧੀਨ ਅਸਲੀ ਰਜਿਸਟਰ ਤਲਬ ਕਰਕੇ ਜਾਂਚ ਕਰੋ ਕਿ ਕੀ IO ਦੱਸੇ ਸਮੇਂ ਉੱਤੇ ਛਾਪੇ ਲਈ ਨਿਕਲਿਆ ਸੀ, ਮੁਲਜ਼ਮ ਤੇ ਮਾਲ-ਮੁਕੱਦਮਾ ਸਮੇਂ ਸਿਰ ਥਾਣੇ ਪਹੁੰਚੇ, ਅਤੇ FIR ਪਹਿਲਾਂ ਦੇ ਸਮੇਂ ਦੀ ਤਾਂ ਨਹੀਂ ਬਣਾਈ ਗਈ.',
  },
  {
    registerNo: 'Register No. I',
    punjabiName: 'ਐਫ਼.ਆਈ.ਆਰ. ਰਜਿਸਟਰ (FIR Register)',
    governingRule: 'Punjab Police Rules, 1934 — Rules 24.1 & 24.5 (Volume III)',
    purposeInTrial:
      'Primary bound/CCTNS statutory register of cognizable offences containing sequential FIR numbers, informant details, Ruqa receipt timestamp, sections invoked, and Special Report dispatch particulars to the Illaqa Magistrate.',
    purposeInTrialPa:
      'ਸੰਗੀਨ ਜੁਰਮਾਂ ਦਾ ਮੁੱਖ ਰਜਿਸਟਰ ਜਿਸ ਵਿੱਚ FIR ਨੰਬਰ, ਮੁਦੱਈ ਦਾ ਵੇਰਵਾ, ਰੁੱਕਾ ਪਹੁੰਚਣ ਦਾ ਸਮਾਂ, ਲਗਾਈਆਂ ਧਾਰਾਵਾਂ ਅਤੇ ਇਲਾਕਾ ਮੈਜਿਸਟ੍ਰੇਟ ਨੂੰ ਸਪੈਸ਼ਲ ਰਿਪੋਰਟ ਭੇਜਣ ਦਾ ਵੇਰਵਾ ਦਰਜ ਹੁੰਦਾ ਹੈ.',
    crossExamUse:
      'Compare the exact registration timestamp in Register No. I against the Ruqa dispatch time and the Magistrate handwritten date/hour endorsement on the Special Report to expose ante-timing, deliberation, or false implication.',
    crossExamUsePa:
      'ਰਜਿਸਟਰ ਨੰ. I ਦੇ ਸਮੇਂ ਦਾ ਮਿਲਾਨ ਰੁੱਕਾ ਭੇਜਣ ਦੇ ਸਮੇਂ ਅਤੇ ਸਪੈਸ਼ਲ ਰਿਪੋਰਟ ਉੱਤੇ ਮੈਜਿਸਟ੍ਰੇਟ ਦੇ ਹੱਥ-ਲਿਖਤ ਸਮੇਂ ਨਾਲ ਕਰਕੇ ਦੇਰੀ ਜਾਂ ਝੂਠੀ ਸ਼ਮੂਲੀਅਤ ਸਾਹਮਣੇ ਲਿਆਂਦੀ ਜਾਂਦੀ ਹੈ.',
  },
  {
    registerNo: 'Register No. XIX',
    punjabiName: 'ਮਾਲਖਾਨਾ ਰਜਿਸਟਰ (Store Room / Malkhana)',
    governingRule: 'Punjab Police Rules, 1934 — Rule 27.1 (Volume III)',
    purposeInTrial:
      'Official custody ledger maintained by the Malkhana Moharrir (MHC) logging every seized weapon, narcotic parcel, liquor drum, vehicle, or cash article deposited in the Police Station Malkhana, along with seal impressions, IO signatures, and subsequent withdrawals.',
    purposeInTrialPa:
      'ਮਾਲਖਾਨਾ ਮੁਹੱਰਰ (MHC) ਵੱਲੋਂ ਰੱਖਿਆ ਰਜਿਸਟਰ ਜਿਸ ਵਿੱਚ ਜ਼ਬਤ ਹਥਿਆਰ, ਨਸ਼ੇ ਦੇ ਪਾਰਸਲ, ਸ਼ਰਾਬ, ਵਾਹਨ ਜਾਂ ਨਕਦੀ ਜਮ੍ਹਾਂ ਹੋਣ, ਸੀਲ ਦੇ ਨਿਸ਼ਾਨ, IO ਦੇ ਦਸਤਖ਼ਤ ਅਤੇ ਬਾਹਰ ਭੇਜਣ ਦਾ ਪੂਰਾ ਰਿਕਾਰਡ ਹੁੰਦਾ ਹੈ.',
    crossExamUse:
      'Inspect the original Register No. XIX in the witness box during MHC cross-examination for missing deposit times, absent IO signatures, overwriting of sample weights, or omission of Form 29 / M-29 seal deposit — fatal gaps in NDPS, Excise, and Arms Act chain of custody.',
    crossExamUsePa:
      'MHC ਦੀ ਜਿਰਾਹ ਸਮੇਂ ਅਸਲੀ ਰਜਿਸਟਰ XIX ਵੇਖ ਕੇ ਜਮ੍ਹਾਂ ਸਮੇਂ ਦੀ ਕਮੀ, IO ਦੇ ਦਸਤਖ਼ਤਾਂ ਦੀ ਗੈਰ-ਮੌਜੂਦਗੀ, ਵਜ਼ਨ ਵਿੱਚ ਕੱਟ-ਵੱਢ ਜਾਂ ਫਾਰਮ 29/M-29 ਦੇ ਅੰਦਰਾਜ ਦੀ ਗੈਰ-ਹਾਜ਼ਰੀ ਸਾਬਤ ਕੀਤੀ ਜਾਂਦੀ ਹੈ.',
  },
  {
    registerNo: 'Road Certificate No. 21',
    punjabiName: 'ਰੋਡ ਸਰਟੀਫਿਕੇਟ (RC No. 21)',
    governingRule: 'Punjab Police Rules, 1934 — Rule 27.1 / Malkhana Movement Voucher',
    purposeInTrial:
      'Official transit voucher issued by the MHC authorizing a named carrier constable to transport sealed forensic/chemical samples from the Police Station Malkhana to FSL Mohali, CFSL Chandigarh, or the Excise Laboratory, recording dispatch date, seal description, and lab receipt.',
    purposeInTrialPa:
      'MHC ਵੱਲੋਂ ਜਾਰੀ ਆਵਾਜਾਈ ਪਰਚੀ ਜੋ ਨਾਮਜ਼ਦ ਸਿਪਾਹੀ ਨੂੰ ਸੀਲਬੰਦ ਸੈਂਪਲ ਥਾਣੇ ਦੇ ਮਾਲਖਾਨੇ ਤੋਂ FSL ਮੋਹਾਲੀ, CFSL ਚੰਡੀਗੜ੍ਹ ਜਾਂ ਆਬਕਾਰੀ ਲੈਬ ਤੱਕ ਲਿਜਾਣ ਅਤੇ ਰਸੀਦ ਵਾਪਸ ਜਮ੍ਹਾਂ ਕਰਵਾਉਣ ਦਾ ਅਧਿਕਾਰ ਦਿੰਦੀ ਹੈ.',
    crossExamUse:
      'Cross-examine both the MHC and the carrier constable on exact RC No. 21 dates, objections raised by FSL if a parcel was returned unaccepted, and whether the carrier affidavit confirms seals remained untampered from receipt to deposit.',
    crossExamUsePa:
      'MHC ਅਤੇ ਸੈਂਪਲ ਲਿਜਾਣ ਵਾਲੇ ਸਿਪਾਹੀ ਉੱਤੇ RC ਨੰ. 21 ਦੀ ਤਾਰੀਖ਼, FSL ਵੱਲੋਂ ਲਗਾਏ ਕਿਸੇ ਇਤਰਾਜ਼ ਅਤੇ ਸੀਲ ਸੁਰੱਖਿਅਤ ਰਹਿਣ ਦੇ ਹਲਫ਼ਨਾਮੇ ਬਾਰੇ ਜਿਰਾਹ ਕਰਕੇ ਲਿੰਕ-ਸਬੂਤ ਪਰਖੇ ਜਾਂਦੇ ਹਨ.',
  },
];

export const PRECEDENT_INSPECTION_CHECKLIST: PrecedentInspectionStep[] = [
  {
    id: 'prec-01',
    stepNumber: 1,
    title: 'Verify Official Neutral Citation & Court Portal PDF',
    titlePa: 'ਅਧਿਕਾਰਤ ਨਿਊਟਰਲ ਸਾਈਟੇਸ਼ਨ ਅਤੇ ਕੋਰਟ PDF ਦੀ ਪੁਸ਼ਟੀ',
    checkQuestion:
      'Have you downloaded the authentic signed judgment PDF directly from sci.gov.in (INSC) or highcourtchd.gov.in (PHHC) rather than trusting an unverified blog snippet, WhatsApp forward, or AI summary?',
    checkQuestionPa:
      'ਕੀ ਤੁਸੀਂ sci.gov.in (INSC) ਜਾਂ highcourtchd.gov.in (PHHC) ਤੋਂ ਅਸਲੀ ਦਸਤਖ਼ਤਸ਼ੁਦਾ PDF ਡਾਊਨਲੋਡ ਕੀਤੀ ਹੈ, ਨਾ ਕਿ ਕਿਸੇ ਗੈਰ-ਤਸਦੀਕਸ਼ੁਦਾ ਬਲੌਗ ਜਾਂ AI ਸਾਰ ਉੱਤੇ ਭਰੋਸਾ ਕੀਤਾ ਹੈ?',
    statutoryBasis: 'Supreme Court of India & P&H High Court Neutral Citation Mandate',
  },
  {
    id: 'prec-02',
    stepNumber: 2,
    title: 'Check Statute Axis (IPC/CrPC/IEA vs BNS/BNSS/BSA)',
    titlePa: 'ਕਾਨੂੰਨੀ ਸੰਹਿਤਾ (ਪੁਰਾਣਾ ਬਨਾਮ ਨਵਾਂ ਕਾਨੂੰਨ) ਦੀ ਪੁਸ਼ਟੀ',
    checkQuestion:
      'Was the ruling decided under IPC/CrPC/IEA or under BNS/BNSS/BSA, and does the new section carry a material textual change (such as BNSS s. 105 videography, s. 175(3) affidavit/report, s. 187 staggered remand, or s. 531 savings) that alters the old principle?',
    checkQuestionPa:
      'ਕੀ ਇਹ ਫ਼ੈਸਲਾ IPC/CrPC/IEA ਅਧੀਨ ਸੀ ਜਾਂ BNS/BNSS/BSA ਅਧੀਨ, ਅਤੇ ਕੀ ਨਵੀਂ ਧਾਰਾ ਵਿੱਚ ਕੋਈ ਅਜਿਹੀ ਤਬਦੀਲੀ ਹੈ ਜੋ ਪੁਰਾਣੇ ਸਿਧਾਂਤ ਨੂੰ ਬਦਲਦੀ ਹੋਵੇ?',
    statutoryBasis: 'Section 531 BNSS 2023 & Section 358 BNS 2023 (Transitional Savings)',
  },
  {
    id: 'prec-03',
    stepNumber: 3,
    title: 'Distinguish Ratio Decidendi from Obiter Dicta & Facts',
    titlePa: 'ਮੁੱਖ ਕਾਨੂੰਨੀ ਸਿਧਾਂਤ (Ratio) ਅਤੇ ਤੱਥਾਂ ਦਾ ਅੰਤਰ',
    checkQuestion:
      'Does the binding legal principle (ratio) arise from comparable procedural posture and facts (e.g., commercial vs non-commercial NDPS quantity, regular vs anticipatory bail stage, pre-charge vs post-conviction appeal)?',
    checkQuestionPa:
      'ਕੀ ਫ਼ੈਸਲੇ ਦਾ ਮੁੱਖ ਕਾਨੂੰਨੀ ਸਿਧਾਂਤ (Ratio) ਤੁਹਾਡੇ ਕੇਸ ਦੇ ਤੱਥਾਂ ਅਤੇ ਪੜਾਅ (ਜਿਵੇਂ ਵਪਾਰਕ ਬਨਾਮ ਗੈਰ-ਵਪਾਰਕ NDPS ਮਾਤਰਾ, ਰੈਗੂਲਰ ਬਨਾਮ ਅਗਾਊਂ ਜ਼ਮਾਨਤ) ਨਾਲ ਮੇਲ ਖਾਂਦਾ ਹੈ?',
    statutoryBasis: 'Article 141, Constitution of India (Binding Precedent Doctrine)',
  },
  {
    id: 'prec-04',
    stepNumber: 4,
    title: 'Confirm Bench Strength & Jurisdictional Binding Force',
    titlePa: 'ਬੈਂਚ ਦੀ ਗਿਣਤੀ ਅਤੇ ਅਧਿਕਾਰ ਖੇਤਰ ਦੀ ਜਾਂਚ',
    checkQuestion:
      'Is the ruling from a binding forum for Sangrur/Sunam courts (Supreme Court of India or Punjab & Haryana High Court) or merely persuasive (another High Court), and has a larger Bench (Full Bench / Constitution Bench) spoken differently?',
    checkQuestionPa:
      'ਕੀ ਇਹ ਫ਼ੈਸਲਾ ਸੰਗਰੂਰ/ਸੁਨਾਮ ਦੀਆਂ ਅਦਾਲਤਾਂ ਉੱਤੇ ਲਾਜ਼ਮੀ ਲਾਗੂ ਹੁੰਦਾ ਹੈ (ਸੁਪਰੀਮ ਕੋਰਟ ਜਾਂ ਪੰਜਾਬ ਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ) ਜਾਂ ਸਿਰਫ਼ ਸਹਾਇਕ (ਹੋਰ ਹਾਈ ਕੋਰਟ) ਹੈ, ਅਤੇ ਕੀ ਵੱਡੇ ਬੈਂਚ ਦਾ ਕੋਈ ਨਵਾਂ ਫ਼ੈਸਲਾ ਮੌਜੂਦ ਹੈ?',
    statutoryBasis: 'Judicial Hierarchy — SCI → P&H High Court → Sessions/Magistrate Courts',
  },
  {
    id: 'prec-05',
    stepNumber: 5,
    title: 'Check Subsequent Overruling, Clarification, or Statutory Amendment',
    titlePa: 'ਬਾਅਦ ਵਿੱਚ ਰੱਦ ਹੋਣ, ਸਪੱਸ਼ਟੀਕਰਨ ਜਾਂ ਕਾਨੂੰਨੀ ਸੋਧ ਦੀ ਜਾਂਚ',
    checkQuestion:
      'Have you verified via official court portals and subsequent reported rulings whether the judgment has been overruled, referred to a larger bench, stayed in review/SLP, or superseded by a statutory amendment?',
    checkQuestionPa:
      'ਕੀ ਤੁਸੀਂ ਅਧਿਕਾਰਤ ਪੋਰਟਲਾਂ ਰਾਹੀਂ ਜਾਂਚ ਕੀਤੀ ਹੈ ਕਿ ਇਹ ਫ਼ੈਸਲਾ ਬਾਅਦ ਵਿੱਚ ਰੱਦ, ਵੱਡੇ ਬੈਂਚ ਨੂੰ ਰੈਫਰ, ਜਾਂ ਕਿਸੇ ਕਾਨੂੰਨੀ ਸੋਧ ਰਾਹੀਂ ਬਦਲਿਆ ਤਾਂ ਨਹੀਂ ਗਿਆ?',
    statutoryBasis: 'Ethical Duty of Counsel to the Court & Bar Council Rules',
  },
  {
    id: 'prec-06',
    stepNumber: 6,
    title: 'Prepare Clean Highlighted Bench & Opposite Counsel Copies',
    titlePa: 'ਅਦਾਲਤ ਅਤੇ ਵਿਰੋਧੀ ਵਕੀਲ ਲਈ ਸਪੱਸ਼ਟ ਨਕਲ ਤਿਆਰ ਰੱਖਣਾ',
    checkQuestion:
      'Do you have the complete official judgment text (never an isolated headnote) with exact page and paragraph numbers flagged in advance for both the Presiding Officer and the APP/PP or opposite counsel?',
    checkQuestionPa:
      'ਕੀ ਤੁਹਾਡੇ ਕੋਲ ਪੂਰੇ ਫ਼ੈਸਲੇ ਦੀ ਸਪੱਸ਼ਟ ਨਕਲ (ਸਿਰਫ਼ ਹੈੱਡਨੋਟ ਨਹੀਂ) ਮੌਜੂਦ ਹੈ ਜਿਸ ਵਿੱਚ ਜੱਜ ਸਾਹਿਬ ਅਤੇ APP/PP ਲਈ ਸਹੀ ਪੰਨਾ ਅਤੇ ਪੈਰਾ ਨੰਬਰ ਨਿਸ਼ਾਨਬੱਧ ਕੀਤੇ ਹੋਣ?',
    statutoryBasis: 'Punjab & Haryana High Court Rules & Courtroom Advocacy Etiquette',
  },
];

const INSC_REGEX = /^(\d{4})\s*[: ]\s*INSC\s*[: ]\s*(\d{1,6})$/i;
const PHHC_REGEX = /^(\d{4})\s*[: ]\s*PHHC\s*[: ]\s*(\d{1,7})$/i;
const REPORTER_REGEX =
  /\b(19|20)\d{2}\b.*\b(SCC|AIR|RCR\s*\(Criminal\)|RCR|Cri\s*LJ|CrLJ|SCALE|SCR|PLR)(?:\b|$|\s)/i;

export function inspectIndianCitationFormat(input: string): CitationInspectionResult {
  const rawInput = input.trim();

  const inscMatch = rawInput.match(INSC_REGEX);
  if (inscMatch) {
    return {
      rawInput,
      detectedFormat: 'INSC_NEUTRAL',
      formatLabel: 'Supreme Court of India — Neutral Citation (INSC)',
      year: inscMatch[1],
      courtName: 'Supreme Court of India',
      officialVerifyUrl: 'https://www.sci.gov.in/',
      officialPortalName: 'Supreme Court of India Official Portal (sci.gov.in)',
      guidanceNote: `Valid INSC neutral citation pattern for year ${inscMatch[1]} (Serial ${inscMatch[2]}). Verify the exact Bench, case title, and full signed PDF on sci.gov.in before citing in court.`,
    };
  }

  const phhcMatch = rawInput.match(PHHC_REGEX);
  if (phhcMatch) {
    return {
      rawInput,
      detectedFormat: 'PHHC_NEUTRAL',
      formatLabel: 'Punjab & Haryana High Court — Neutral Citation (PHHC)',
      year: phhcMatch[1],
      courtName: 'Punjab and Haryana High Court, Chandigarh',
      officialVerifyUrl: 'https://highcourtchd.gov.in/',
      officialPortalName: 'Punjab & Haryana High Court Portal (highcourtchd.gov.in)',
      guidanceNote: `Valid PHHC neutral citation pattern for year ${phhcMatch[1]} (Serial ${phhcMatch[2]}). Confirm the exact Bench, case number (CRM-M / CRA-S), and PDF directly on highcourtchd.gov.in.`,
    };
  }

  const repMatch = rawInput.match(REPORTER_REGEX);
  if (repMatch) {
    const isRcr = /RCR/i.test(rawInput);
    return {
      rawInput,
      detectedFormat: 'REPORTER_STANDARD',
      formatLabel: 'Recognized Indian Law Reporter Citation Format',
      year: rawInput.match(/\b(19|20)\d{2}\b/)?.[0],
      courtName: isRcr
        ? 'Punjab & Haryana High Court / Supreme Court (RCR Criminal)'
        : 'Supreme Court / High Court (Reporter Series)',
      officialVerifyUrl: isRcr ? 'https://highcourtchd.gov.in/' : 'https://www.sci.gov.in/',
      officialPortalName: isRcr
        ? 'Punjab & Haryana High Court Portal (highcourtchd.gov.in)'
        : 'Supreme Court of India Official Portal (sci.gov.in)',
      guidanceNote:
        'Recognized print reporter citation structure. Cross-verify the corresponding official Neutral Citation (INSC / PHHC) and full judgment PDF on the official court website.',
    };
  }

  return {
    rawInput,
    detectedFormat: 'UNRECOGNIZED',
    formatLabel: 'Unrecognized or Incomplete Citation Format',
    officialVerifyUrl: 'https://www.sci.gov.in/',
    officialPortalName: 'Supreme Court of India & P&H High Court Official Portals',
    guidanceNote:
      'Enter an official Neutral Citation such as "2024:INSC:0001" or "2025:PHHC:000001", or a standard reporter format like "2024 (2) RCR (Criminal) 100". Never rely on unverified citations without downloading the official court PDF.',
  };
}
