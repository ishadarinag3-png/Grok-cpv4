/**
 * Phase 05 — Punjab Criminal Laws, Punjab Police Rules (1934),
 * Punjab & Haryana High Court Rules & Orders (Vol. III), and Neutral Citation Inspection Reference.
 *
 * Domain Integrity Rule: Zero fabricated case citations, bench names, or invented section numbers.
 * Every entry cites verified statutory provisions and official Indian court / legislation portals only.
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
  crossExamUse: string;
}

export interface PrecedentInspectionStep {
  id: string;
  stepNumber: number;
  title: string;
  titlePa: string;
  checkQuestion: string;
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
      'Section 61 (Unlawful import, export, transport, manufacture, or possession of intoxicants)',
      'Section 78(2) (Confiscation of conveyance & security/sapurdari release parameters)',
      'BNSS §§497 & 503 / CrPC §§451 & 457 (Interim custody interaction)',
    ],
    responsibleForum:
      'Illaqa Magistrate (JMIC Sunam / Sangrur) for criminal trial; Collector (Excise) for statutory confiscation notices',
    summaryEn:
      'Excise prosecutions in Punjab Magisterial courts frequently turn on independent joining of public witnesses, Form M-29 Excise Laboratory seal integrity, and whether Section 78(2) statutory security conditions govern interim release of seized vehicles.',
    summaryPa:
      'ਪੰਜਾਬ ਦੀਆਂ ਮੈਜਿਸਟ੍ਰੇਟ ਅਦਾਲਤਾਂ ਵਿੱਚ ਆਬਕਾਰੀ ਮੁਕੱਦਮੇ ਅਕਸਰ ਸੁਤੰਤਰ ਗਵਾਹਾਂ, ਫਾਰਮ M-29 ਸੀਲ ਦੀ ਸੁਰੱਖਿਆ ਅਤੇ ਧਾਰਾ 78(2) ਅਧੀਨ ਵਾਹਨ ਦੀ ਸੁਪਰਦਾਰੀ ਦੀਆਂ ਸ਼ਰਤਾਂ ਉੱਤੇ ਨਿਰਭਰ ਕਰਦੇ ਹਨ।',
    summaryHi:
      'पंजाब की मजिस्ट्रेट अदालतों में आबकारी मुकदमे अक्सर स्वतंत्र गवाहों, फॉर्म M-29 सील की अखंडता और धारा 78(2) के तहत वाहन सुपुर्दगी शर्तों पर निर्भर करते हैं।',
    practicalChecklist: [
      'Inspect recovery memo for exact quantity of liquor/lahan, sample nip sealing, and sample seal impression on Form M-29.',
      'Check Malkhana Register No. XIX and Road Certificate No. 21 for unexplained delay between seizure and Chemical Examiner deposit.',
      'Verify whether the Excise Inspector or Head Constable who effected recovery also conducted the entire investigation.',
      'For seized vehicle Superdari, verify if Collector confiscation proceedings under Section 78(2) have been initiated before moving the Magistrate or Sessions Court.',
    ],
    commonTrialObjections:
      'Missing link evidence (carrier constable affidavit / Register XIX entry), broken or illegible seal impression on Form M-29, and failure to explain why no independent villager or shopkeeper was joined despite secret information.',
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
      'Rule 22.45 & 22.48 (Daily Diary / Rapat Roznamcha Register No. II)',
      'Rule 24.1 & 24.5 (FIR Register & Special Report dispatch to Illaqa Magistrate)',
      'Rule 25.53 (Case Diaries / Zimnis maintenance)',
      'Rule 27.1 (Malkhana Register No. XIX & Road Certificate No. 21)',
    ],
    responsibleForum:
      'Police Station Munshi / MHC (Malkhana Moharrir) & Trial Court (Summoning Registers under Sec. 94 BNSS / Sec. 91 CrPC)',
    summaryEn:
      'Punjab Police Rules, 1934 provide the operational backbone for testing police testimony in Sangrur and Sunam trial courts. Summoning DDR departure/arrival entries and Register XIX extracts routinely exposes timing contradictions and broken chain of custody.',
    summaryPa:
      'ਪੰਜਾਬ ਪੁਲਿਸ ਨਿਯਮ 1934 ਸੰਗਰੂਰ ਅਤੇ ਸੁਨਾਮ ਦੀਆਂ ਅਦਾਲਤਾਂ ਵਿੱਚ ਪੁਲਿਸ ਗਵਾਹੀ ਦੀ ਜਾਂਚ ਕਰਨ ਦਾ ਮੁੱਖ ਆਧਾਰ ਹਨ। ਰੋਜ਼ਨਾਮਚਾ ਰਵਾਨਗੀ-ਵਾਪਸੀ ਅਤੇ ਰਜਿਸਟਰ XIX ਤਲਬ ਕਰਨ ਨਾਲ ਸਮੇਂ ਅਤੇ ਮਾਲ-ਸੁਰੱਖਿਆ ਦੀਆਂ ਖਾਮੀਆਂ ਸਾਹਮਣੇ ਆਉਂਦੀਆਂ ਹਨ।',
    summaryHi:
      'पंजाब पुलिस नियम 1934 संगरूर और सुनाम की अदालतों में पुलिस गवाही की जांच का मुख्य आधार हैं। रोजनामचा रवानगी-वापसी और रजिस्टर XIX तलब करने से समय और चेन-ऑफ-कस्टडी की कमियां सामने आती हैं।',
    practicalChecklist: [
      'Move an application under Sec. 94 BNSS / Sec. 91 CrPC early to preserve DDR (Register II) departure and arrival rapats of the raiding party.',
      'Cross-check FIR registration timestamp against Special Report receipt endorsement by the Illaqa Magistrate (Rule 24.5).',
      'Inspect original Malkhana Register No. XIX in court during MHC cross-examination for overwriting, missing signatures, or absent deposit times.',
      'Verify Road Certificate No. 21 entry showing who carried sealed parcels to FSL Mohali / Kharar and whether seals remained intact.',
    ],
    commonTrialObjections:
      'Absence of DDR arrival entry showing deposit of case property in Malkhana; mismatch between sample weight recorded in recovery memo and Register XIX; unexplained delay in dispatching Special Report in heinous offences.',
    officialSourceLabel: 'Punjab & Haryana High Court — Official Portal',
    officialSourceUrl: 'https://highcourtchd.gov.in/',
  },
  {
    id: 'pb-law-03',
    category: 'high-court-rules',
    actName: 'Punjab and Haryana High Court Rules and Orders (Volume III — Criminal)',
    title: 'Trial Court Order Sheets, Bail Bonds, Depositions & Record Inspection',
    titlePa: 'ਪੰਜਾਬ ਅਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ ਰੂਲਜ਼ ਐਂਡ ਆਰਡਰਜ਼ (ਭਾਗ III): ਜ਼ਿਮਨੀ, ਜ਼ਮਾਨਤ ਅਤੇ ਨਕਲ ਨਿਯਮ',
    titleHi: 'पंजाब एवं हरियाणा उच्च न्यायालय नियम व आदेश (भाग III): ज़िमनी, जमानत व नकल नियम',
    keyProvisions: [
      'Vol. III, Ch. 1 (Maintenance of criminal order sheets / zimnis & diary control)',
      'Vol. III, Ch. 10 (Bail applications, surety verification & release Robkar)',
      'Vol. III, Ch. 12 (Recording of witness statements & exhibit marking)',
      'Vol. III, Ch. 24 (Inspection of pending/decided records & Copying Agency copies)',
    ],
    responsibleForum:
      'Reader, Criminal Ahlmad, Copying Agency & Record Room (Sangrur District Courts & Sunam Court Complex)',
    summaryEn:
      'Volume III of the Punjab & Haryana High Court Rules and Orders governs day-to-day criminal court administration across Punjab—from how Ahlmads index challan files and verify surety Jamabandis to how advocates inspect judicial records and obtain urgent certified copies.',
    summaryPa:
      'ਪੰਜਾਬ ਅਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ ਰੂਲਜ਼ ਐਂਡ ਆਰਡਰਜ਼ (ਭਾਗ III) ਪੰਜਾਬ ਦੀਆਂ ਫੌਜਦਾਰੀ ਅਦਾਲਤਾਂ ਦੀ ਰੋਜ਼ਾਨਾ ਕਾਰਵਾਈ—ਜਿਵੇਂ ਜ਼ਿਮਨੀ ਆਰਡਰ, ਜ਼ਮਾਨਤੀ ਜਮ੍ਹਾਂਬੰਦੀ ਤਸਦੀਕ ਅਤੇ ਨਕਲ ਏਜੰਸੀ ਪ੍ਰਕਿਰਿਆ—ਨੂੰ ਨਿਯੰਤਰਿਤ ਕਰਦੇ ਹਨ।',
    summaryHi:
      'पंजाब एवं हरियाणा उच्च न्यायालय नियम व आदेश (भाग III) पंजाब की फौजदारी अदालतों के दैनिक कामकाज—जैसे ज़िमनी आदेश, जमानती जमाबंदी सत्यापन और नकल एजेंसी प्रक्रिया—को नियंत्रित करते हैं।',
    practicalChecklist: [
      'Always file a formal Inspection Slip (Muaina Form) with court fee stamp before inspecting an Ahlmad or Record Room criminal file.',
      'Check every interim zimni order to confirm whether accused presence, exemption, or supply of Sec. 230 BNSS / Sec. 207 CrPC copies was recorded accurately.',
      'Ensure bail surety papers include latest Jamabandi/RC valuation, Aadhaar identity copy, and surety affidavit compliant with Chapter 10.',
      'Apply for urgent certified copies of impugned orders at the Copying Agency immediately to preserve limitation for Sessions Revision or High Court CRM-M.',
    ],
    commonTrialObjections:
      'Unendorsed photocopies placed on record without formal Exhibit/Mark protocol; missing Robkar endorsement delaying jail release; unrecorded defence objections during witness examination.',
    officialSourceLabel: 'Punjab & Haryana High Court — Rules & Orders',
    officialSourceUrl: 'https://highcourtchd.gov.in/',
  },
  {
    id: 'pb-law-04',
    category: 'special-central-punjab-practice',
    actName: 'The Arms Act, 1959 (Punjab Criminal Trial Practice)',
    title: 'Section 25 Possession Offences & Mandatory Section 39 DM Sanction',
    titlePa: 'ਆਰਮਜ਼ ਐਕਟ 1959: ਧਾਰਾ 25 ਮੁਕੱਦਮੇ ਅਤੇ ਧਾਰਾ 39 ਜ਼ਿਲ੍ਹਾ ਮੈਜਿਸਟ੍ਰੇਟ ਮਨਜ਼ੂਰੀ',
    titleHi: 'आर्म्स एक्ट 1959: धारा 25 मुकदमे और धारा 39 जिला मजिस्ट्रेट अभियोजन स्वीकृति',
    keyProvisions: [
      'Section 25 (Possession/manufacture of unlicensed firearms or ammunition)',
      'Section 27 (Use of arms/ammunition in contravention of licence)',
      'Section 39 (Mandatory previous sanction of District Magistrate for Sec. 3/25(1B)(a) prosecution)',
    ],
    responsibleForum:
      'JMIC / Chief Judicial Magistrate (Sangrur & Sunam) & Office of the District Magistrate (Arms Branch)',
    summaryEn:
      'In Punjab Arms Act trials under Section 25(1B)(a), prosecution cannot validly proceed without prior sanction of the District Magistrate under Section 39, supported by an Armourer mechanical test report proving the recovered weapon was in working condition.',
    summaryPa:
      'ਪੰਜਾਬ ਵਿੱਚ ਆਰਮਜ਼ ਐਕਟ ਦੀ ਧਾਰਾ 25(1B)(a) ਅਧੀਨ ਮੁਕੱਦਮੇ ਲਈ ਧਾਰਾ 39 ਅਧੀਨ ਜ਼ਿਲ੍ਹਾ ਮੈਜਿਸਟ੍ਰੇਟ ਦੀ ਪੂਰਵ ਮਨਜ਼ੂਰੀ ਅਤੇ ਆਰਮਰਰ ਦੀ ਟੈਸਟ ਰਿਪੋਰਟ ਲਾਜ਼ਮੀ ਹੈ।',
    summaryHi:
      'पंजाब में आर्म्स एक्ट की धारा 25(1B)(a) के मुकदमों में धारा 39 के तहत जिला मजिस्ट्रेट की पूर्व स्वीकृति और आर्मरर की परीक्षण रिपोर्ट अनिवार्य होती है।',
    practicalChecklist: [
      'Verify that the Section 39 District Magistrate sanction order is annexed to the challan and reflects application of mind to case file & weapon test report.',
      'Examine whether the Police Armourer (Head Constable Armourer) tested the firearm and proved firing mechanism / test-fire cartridge.',
      'Inspect the sketch (Khaka) of the country-made pistol/firearm prepared at the spot for exact measurements and serial number.',
      'Check if the sealed parcel produced in court carries an intact seal matching the recovery memo and Malkhana Register XIX.',
    ],
    commonTrialObjections:
      'Cyclostyled/mechanical Section 39 sanction signed without placing the weapon or Armourer report before the District Magistrate; prosecution failure to prove sanction via the DM Reader/Clerk.',
    officialSourceLabel: 'India Code — The Arms Act, 1959',
    officialSourceUrl: 'https://www.indiacode.nic.in/',
  },
  {
    id: 'pb-law-05',
    category: 'state-excise-local',
    actName: 'The Public Gambling Act, 1867 (as amended for Punjab)',
    title: 'Sections 13 & 13A Public Gambling Raids & Search Compliance',
    titlePa: 'ਪਬਲਿਕ ਗੈਂਬਲਿੰਗ ਐਕਟ 1867: ਧਾਰਾ 13/13A ਛਾਪੇ ਅਤੇ ਤਲਾਸ਼ੀ ਪ੍ਰਕਿਰਿਆ',
    titleHi: 'सार्वजनिक जुआ अधिनियम 1867: धारा 13/13A छापे और तलाशी प्रक्रिया',
    keyProvisions: [
      'Section 5 (Search warrant requirement for gaming house entry)',
      'Section 13 & 13A (Gaming/satta in public street or thoroughfare — Punjab amendment)',
      'BNSS §105 / CrPC §100 (Search witnesses & audio-video recording post-01.07.2024)',
    ],
    responsibleForum: 'Illaqa Magistrate (JMIC Sangrur / Sunam)',
    summaryEn:
      'Public Gambling Act prosecutions in local Magisterial courts require strict scrutiny of whether the spot qualifies as a public place versus a private dwelling requiring a Section 5 warrant, alongside verification of seized currency serial numbers and satta slips.',
    summaryPa:
      'ਮੈਜਿਸਟ੍ਰੇਟ ਅਦਾਲਤਾਂ ਵਿੱਚ ਜੂਆ ਐਕਟ ਦੇ ਮੁਕੱਦਮਿਆਂ ਵਿੱਚ ਇਹ ਜਾਂਚਣਾ ਜ਼ਰੂਰੀ ਹੈ ਕਿ ਮੌਕਾ ਜਨਤਕ ਥਾਂ ਸੀ ਜਾਂ ਨਿੱਜੀ ਘਰ (ਜਿੱਥੇ ਧਾਰਾ 5 ਦਾ ਵਾਰੰਟ ਲਾਜ਼ਮੀ ਹੈ), ਅਤੇ ਬਰਾਮਦ ਨੋਟਾਂ/ਪਰਚੀਆਂ ਦਾ ਵੇਰਵਾ ਦਰਜ ਹੈ ਜਾਂ ਨਹੀਂ।',
    summaryHi:
      'मजिस्ट्रेट अदालतों में जुआ अधिनियम के मुकदमों में यह जांचना आवश्यक है कि स्थल सार्वजनिक स्थान था या निजी मकान (जहां धारा 5 का वारंट अनिवार्य है), तथा जब्त नोटों और पर्चियों का विवरण दर्ज है या नहीं।',
    practicalChecklist: [
      'Verify whether the alleged raid occurred in a private room/shop (requiring a Section 5 warrant) or an open public thoroughfare (Section 13/13A).',
      'Check if recovery memo records exact denominations/numbers of currency notes, satta parchi markings, and independent witness signatures.',
      'For post-01 July 2024 FIRs, verify compliance with Section 105 BNSS audio-video recording of search and seizure.',
      'Check site plan (Naksha Mauka) to verify visibility and public accessibility of the alleged gaming spot.',
    ],
    commonTrialObjections:
      'Raid conducted inside enclosed premises without a Section 5 warrant; zero independent locality witnesses joined in a crowded bazaar; failure to connect seized slips to the accused.',
    officialSourceLabel: 'India Code — Statutory Reference',
    officialSourceUrl: 'https://www.indiacode.nic.in/',
  },
  {
    id: 'pb-law-06',
    category: 'special-central-punjab-practice',
    actName: 'Prevention of Cruelty to Animals Act, 1960 & Punjab Cattle Transport Practice',
    title: 'Vehicle Seizure, Veterinary Certification & Interim Custody',
    titlePa: 'ਪਸ਼ੂ ਕਰੂਰਤਾ ਰੋਕਥਾਮ ਐਕਟ 1960: ਵਾਹਨ ਜ਼ਬਤੀ, ਵੈਟਰਨਰੀ ਰਿਪੋਰਟ ਅਤੇ ਸੁਪਰਦਾਰੀ',
    titleHi: 'पशु क्रूरता निवारण अधिनियम 1960: वाहन ज़ब्ती, पशु चिकित्सा रिपोर्ट और सुपुर्दगी',
    keyProvisions: [
      'Section 11 (Treating animals cruelly — Punjab police challan practice)',
      'Section 35 (Treatment and care of animals pending trial)',
      'BNSS §§497 & 503 / CrPC §§451 & 457 (Interim custody of transport vehicles)',
    ],
    responsibleForum: 'Illaqa Magistrate (JMIC) & Sessions Court (Revision)',
    summaryEn:
      'Criminal practice around cattle transport FIRs in Punjab involves examining veterinary examination certificates, transport permits/purchase receipts, and contesting protracted detention of commercial transport vehicles parked in police stations.',
    summaryPa:
      'ਪੰਜਾਬ ਵਿੱਚ ਪਸ਼ੂ ਢੋਆ-ਢੁਆਈ ਨਾਲ ਜੁੜੀਆਂ ਐਫ਼.ਆਈ.ਆਰ. ਵਿੱਚ ਵੈਟਰਨਰੀ ਸਰਟੀਫਿਕੇਟ, ਖਰੀਦ ਰਸੀਦਾਂ ਅਤੇ ਥਾਣੇ ਵਿੱਚ ਖੜ੍ਹੇ ਵਾਹਨ ਦੀ ਸੁਪਰਦਾਰੀ ਦੀ ਅਰਜ਼ੀ ਮੁੱਖ ਕਾਨੂੰਨੀ ਨੁਕਤੇ ਹੁੰਦੇ ਹਨ।',
    summaryHi:
      'पंजाब में पशु परिवहन से जुड़ी एफआईआर में पशु चिकित्सा प्रमाण-पत्र, खरीद रसीदों और थाने में खड़े वाहन की सुपुर्दगी का आवेदन मुख्य कानूनी बिंदु होते हैं।',
    practicalChecklist: [
      'Check whether a qualified Government Veterinary Officer examined the animals immediately and certified cruelty or injury.',
      'Attach registered owner RC, valid insurance, fitness certificate, and transport/purchase receipts with the Superdari petition.',
      'Ensure the Superdari prayer offers photographic/videographic panchnama and undertaking to produce the vehicle as directed by court.',
      'Verify whether any statutory bar applies before moving criminal revision under Sec. 438 BNSS / Sec. 397 CrPC against a rejection order.',
    ],
    commonTrialObjections:
      'Absence of contemporaneous veterinary examination; prolonged deterioration of seized vehicle in police station yard despite verified registered ownership.',
    officialSourceLabel: 'India Code — Prevention of Cruelty to Animals Act, 1960',
    officialSourceUrl: 'https://www.indiacode.nic.in/',
  },
];

export const PUNJAB_POLICE_REGISTERS: PoliceRegisterQuickRef[] = [
  {
    registerNo: 'Register No. II',
    punjabiName: 'ਰੋਜ਼ਨਾਮਚਾ (DDR / Daily Diary)',
    governingRule: 'Punjab Police Rules 22.45 & 22.48',
    purposeInTrial: 'Chronological station record of every police officer departure (Rawangi), arrival (Wapsi), and non-cognizable/initial report.',
    crossExamUse: 'Summon via Sec. 94 BNSS / 91 CrPC to prove raiding officers were elsewhere or failed to deposit seized parcels upon return.',
  },
  {
    registerNo: 'Register No. I',
    punjabiName: 'ਐਫ਼.ਆਈ.ਆਰ. ਰਜਿਸਟਰ (FIR Register)',
    governingRule: 'Punjab Police Rules 24.1 & 24.5',
    purposeInTrial: 'Primary cognizable offence register and Special Report dispatch timestamp to the Illaqa Magistrate.',
    crossExamUse: 'Detect ante-timed FIRs by comparing FIR registration hour with the Magistrate’s endorsement on the Special Report.',
  },
  {
    registerNo: 'Register No. XIX',
    punjabiName: 'ਮਾਲਖਾਨਾ ਰਜਿਸਟਰ (Store Room / Malkhana)',
    governingRule: 'Punjab Police Rules 27.1',
    purposeInTrial: 'Official entry of every seized parcel, weapon, vehicle, or NDPS contraband deposited with the MHC.',
    crossExamUse: 'Essential in NDPS, Excise, and Arms trials to verify seal intactness, sample weight, and dispatch dates.',
  },
  {
    registerNo: 'Road Certificate No. 21',
    punjabiName: 'ਰੋਡ ਸਰਟੀਫਿਕੇਟ (RC No. 21)',
    governingRule: 'Punjab Police Rules 27.1 / Malkhana Movement',
    purposeInTrial: 'Transit voucher authorizing a constable to carry sealed forensic/chemical samples from Malkhana to FSL / Chemical Examiner.',
    crossExamUse: 'Cross-examine both MHC and carrier constable on custody gaps, objections raised by FSL, or re-deposit dates.',
  },
];

export const PRECEDENT_INSPECTION_CHECKLIST: PrecedentInspectionStep[] = [
  {
    id: 'prec-01',
    stepNumber: 1,
    title: 'Verify Exact Neutral / Official Citation',
    titlePa: 'ਸਹੀ ਨਿਊਟਰਲ ਜਾਂ ਅਧਿਕਾਰਤ ਸਾਈਟੇਸ਼ਨ ਦੀ ਤਸਦੀਕ',
    checkQuestion:
      'Does the judgment match an official Supreme Court (YYYY:INSC:...) or Punjab & Haryana High Court (YYYY:PHHC:...) record downloaded from sci.gov.in or highcourtchd.gov.in?',
    statutoryBasis: 'Zero-Fabrication & Courtroom Citation Accuracy Protocol (M10)',
  },
  {
    id: 'prec-02',
    stepNumber: 2,
    title: 'Check Pre- vs Post-01 July 2024 Statute Mapping',
    titlePa: '01 ਜੁਲਾਈ 2024 ਤੋਂ ਪਹਿਲਾਂ ਅਤੇ ਬਾਅਦ ਦੇ ਕਾਨੂੰਨ ਦਾ ਮਿਲਾਨ',
    checkQuestion:
      'If the precedent interprets an IPC/CrPC/IEA section, have you verified whether the corresponding BNS/BNSS/BSA 2023 section retains identical wording or introduces a substantive change (and checked Sec. 531 BNSS savings)?',
    statutoryBasis: 'Section 531 BNSS 2023 (Repeal & Transitional Savings)',
  },
  {
    id: 'prec-03',
    stepNumber: 3,
    title: 'Separate Ratio Decidendi from Obiter Dicta',
    titlePa: 'ਮੁੱਖ ਕਾਨੂੰਨੀ ਸਿਧਾਂਤ (Ratio) ਅਤੇ ਆਮ ਟਿੱਪਣੀ (Obiter) ਵਿੱਚ ਫ਼ਰਕ',
    checkQuestion:
      'Does the binding legal principle (ratio) directly arise from comparable facts (e.g., commercial vs non-commercial NDPS quantity, regular vs anticipatory bail stage)?',
    statutoryBasis: 'Article 141, Constitution of India (Binding Precedent Doctrine)',
  },
  {
    id: 'prec-04',
    stepNumber: 4,
    title: 'Confirm Bench Strength & Jurisdictional Binding Force',
    titlePa: 'ਬੈਂਚ ਦੀ ਗਿਣਤੀ ਅਤੇ ਅਧਿਕਾਰ ਖੇਤਰ ਦੀ ਜਾਂਚ',
    checkQuestion:
      'Is the ruling from a binding forum for Sangrur/Sunam courts (Supreme Court of India or Punjab & Haryana High Court) or only persuasive (another High Court), and has a larger bench spoken on the issue?',
    statutoryBasis: 'Judicial Hierarchy — SCI → P&H High Court → Sessions/Magistrate Courts',
  },
  {
    id: 'prec-05',
    stepNumber: 5,
    title: 'Check Subsequent Overruling or Legislative Amendment',
    titlePa: 'ਬਾਅਦ ਵਿੱਚ ਰੱਦ ਹੋਣ ਜਾਂ ਕਾਨੂੰਨੀ ਸੋਧ ਦੀ ਜਾਂਚ',
    checkQuestion:
      'Have you checked on official portals whether the judgment was overruled, distinguished by a larger bench, or superseded by statutory amendment?',
    statutoryBasis: 'Ethical Duty of Counsel to the Court',
  },
  {
    id: 'prec-06',
    stepNumber: 6,
    title: 'Prepare Clean Bench & Opposite Counsel Copies',
    titlePa: 'ਅਦਾਲਤ ਅਤੇ ਵਿਰੋਧੀ ਵਕੀਲ ਲਈ ਸਪੱਸ਼ਟ ਨਕਲ ਤਿਆਰ ਰੱਖਣਾ',
    checkQuestion:
      'Do you have the full judgment text (not an isolated AI or blog headnote) with exact paragraph numbers flagged for the Presiding Officer and APP/PP?',
    statutoryBasis: 'Punjab & Haryana High Court Rules & Courtroom Etiquette',
  },
];

const INSC_REGEX = /^(\d{4})\s*[: ]\s*INSC\s*[: ]\s*(\d{1,6})$/i;
const PHHC_REGEX = /^(\d{4})\s*[: ]\s*PHHC\s*[: ]\s*(\d{1,7})$/i;
const REPORTER_REGEX =
  /\b(19|20)\d{2}\b.*\b(?:SCC\b|AIR\b|RCR\s*\(Criminal\)|RCR\s*\(Crl\.?\)|Cri\.?\s*LJ\b|SCR\b)/i;

/**
 * Pure structural parser for Indian Neutral & Reporter Citations (M10).
 * Never invents or fabricates case titles—only validates format structure and points
 * the advocate directly to the appropriate official court portal for live verification.
 */
export function inspectIndianCitationFormat(input: string): CitationInspectionResult {
  const rawInput = input.trim().slice(0, 180);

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
      guidanceNote: `Valid INSC neutral citation pattern for year ${inscMatch[1]} (Case Serial ${inscMatch[2]}). Verify the exact party title, Coram, and full PDF directly on sci.gov.in before citing in court.`,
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
