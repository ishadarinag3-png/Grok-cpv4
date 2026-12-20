import {
  type EditorialStage,
  type FourPartVerificationRecord,
  type PrecedentTreatmentStatus,
  type StatutoryCorrespondenceCategory,
} from '@/lib/legal-verification';
import { detectConfidentialOrPiiContent } from '@/lib/storage-privacy-guard';

/**
 * Phase 14 — Exhibits & Electronic Evidence (Subject Phase)
 *
 * Bilingual (EN / Punjabi Gurmukhi / Hindi Devanagari) 7-stage training journey on seizure and
 * sealing of physical exhibits, exhibit marking and the malkhana custody register, electronic
 * records (devices, CDRs, messages, CCTV), hash values and integrity, the electronic-record
 * certificate, chain-of-custody gaps, and proving exhibits at trial. Complements the Phase 06
 * /evidence-workbench (contradiction/defect analysis) with a staged learning journey.
 *
 * Mandatory Legal, Security & Ethics Locks:
 * - Synthetic fictional file only (SYNTH-P14-...); no real client data.
 * - Never classify anything as 'good_law'; require 4-part verification.
 * - Keep equivalent, partial_correspondence, newly_introduced and repealed distinct.
 * - Uncertain statutory provisions are marked legalReviewRequired.
 * - Study briefs are never filing-ready (filingReady: false).
 * - Practice state is memory-only; no confidential notes in unencrypted localStorage.
 * - Payments, external paid AI and real client data remain hard-disabled. No network calls.
 */

export const PHASE14_SYNTHETIC_RECORD_ID = 'SYNTH-P14-2026-014';

export const PHASE14_POLICY_LOCKS = {
  filingReady: false as const,
  requiresAdvocateVerification: true as const,
  goodLawAllowed: false as const,
  officialDomainUrlAloneVerifies: false as const,
  paymentsEnabled: false as const,
  externalPaidAiEnabled: false as const,
  realClientDataProcessingEnabled: false as const,
  unencryptedClientLocalStorageAllowed: false as const,
  practiceStatePersistence: 'memory_only' as const,
  notLegalAdvice: true as const,
  advocateVerificationBanner:
    'EDUCATIONAL STUDY BRIEF ONLY — NOT FILING-READY (filingReady: false). Verify every seizure, custody-register, hash and electronic-record certificate requirement against official bare acts and the case record; provisions marked for legal review are unverified. Mandatory advocate verification before any filing.',
} as const;

export interface Phase14OfficialSourceLocator {
  actTitle: string;
  sectionLocator: string;
  officialSourceUrl: string;
  officialDomain: string;
  fourPartStatus: 'pending_sole_owner_4_part_verification';
  note: string;
}

export interface Phase14SyntheticExcerpt {
  syntheticMarker: string;
  policeStation: string;
  courtForum: string;
  documentTitleEn: string;
  documentTitlePa: string;
  documentTitleHi: string;
  excerptEn: string;
  excerptPa: string;
  excerptHi: string;
}

export interface ExhibitsEvidenceJourneyStage {
  id: string;
  stageNumber: number;
  titleEn: string;
  titlePa: string;
  titleHi: string;
  currentProvision: string;
  formerProvision: string;
  correspondenceCategory: StatutoryCorrespondenceCategory;
  correspondenceNoteEn: string;
  legalReviewRequired: boolean;
  summaryEn: string;
  summaryPa: string;
  summaryHi: string;
  practicalRecordEn: string;
  practicalRecordPa: string;
  practicalRecordHi: string;
  checklistEn: string[];
  checklistPa: string[];
  checklistHi: string[];
  syntheticFileExcerpt: Phase14SyntheticExcerpt;
  officialSourceLocator: Phase14OfficialSourceLocator;
  editorialStage: EditorialStage;
  precedentTreatmentStatus: PrecedentTreatmentStatus;
  filingReady: false;
}

export const EXHIBITS_EVIDENCE_JOURNEY_STAGES: readonly ExhibitsEvidenceJourneyStage[] = [
  {
    "id": "p14-stage-1-seizure-sealing",
    "stageNumber": 1,
    "titleEn": "Seizure & Sealing of Physical Exhibits",
    "titlePa": "ਭੌਤਿਕ ਪ੍ਰਦਰਸ਼ਨੀਆਂ ਦੀ ਜ਼ਬਤੀ ਅਤੇ ਸੀਲਬੰਦੀ",
    "titleHi": "भौतिक प्रदर्शों की जब्ती एवं सीलबंदी",
    "currentProvision": "BNSS 2023 s. 105 (audio-video recording of search and seizure) — other seizure provisions pending legal review",
    "formerProvision": "CrPC 1973 search & seizure provisions — mapping pending legal review",
    "correspondenceCategory": "newly_introduced" as const,
    "correspondenceNoteEn": "BNSS s. 105 introduces audio-video recording of search and seizure forwarded to the Magistrate; the exact mapping of the older seizure and search-witness provisions is pending legal review.",
    "legalReviewRequired": true,
    "summaryEn": "Read the recovery memo (Fard Baramadgi): what was seized, from whom, where, when, which independent witnesses signed, how the article was packed and sealed, and whose seal was used. Check whether the search and seizure was audio-video recorded and forwarded to the Magistrate.",
    "summaryPa": "ਬਰਾਮਦਗੀ ਮੀਮੋ (ਫ਼ਰਦ ਬਰਾਮਦਗੀ) ਪੜ੍ਹੋ: ਕੀ ਜ਼ਬਤ ਕੀਤਾ ਗਿਆ, ਕਿਸ ਤੋਂ, ਕਿੱਥੇ, ਕਦੋਂ, ਕਿਹੜੇ ਸੁਤੰਤਰ ਗਵਾਹਾਂ ਨੇ ਦਸਤਖਤ ਕੀਤੇ, ਵਸਤੂ ਕਿਵੇਂ ਪੈਕ ਅਤੇ ਸੀਲ ਕੀਤੀ ਗਈ ਅਤੇ ਕਿਸ ਦੀ ਮੋਹਰ ਵਰਤੀ ਗਈ। ਜਾਂਚੋ ਕਿ ਤਲਾਸ਼ੀ ਅਤੇ ਜ਼ਬਤੀ ਦੀ ਆਡੀਓ-ਵੀਡੀਓ ਰਿਕਾਰਡਿੰਗ ਹੋਈ ਅਤੇ ਮੈਜਿਸਟ੍ਰੇਟ ਨੂੰ ਭੇਜੀ ਗਈ।",
    "summaryHi": "बरामदगी मेमो (फर्द बरामदगी) पढ़ें: क्या जब्त किया गया, किससे, कहाँ, कब, किन स्वतंत्र गवाहों ने हस्ताक्षर किए, वस्तु कैसे पैक और सील की गई और किसकी मुहर लगी। जांचें कि तलाशी और जब्ती की ऑडियो-वीडियो रिकॉर्डिंग हुई और मजिस्ट्रेट को भेजी गई।",
    "practicalRecordEn": "Recovery Memo (Fard Baramadgi), Seal Impression Slip, Witness Signatures, Audio-Video Recording of Search & Seizure, Forwarding Note to Magistrate.",
    "practicalRecordPa": "ਬਰਾਮਦਗੀ ਮੀਮੋ (ਫ਼ਰਦ ਬਰਾਮਦਗੀ), ਮੋਹਰ ਦੇ ਨਮੂਨੇ ਦੀ ਪਰਚੀ, ਗਵਾਹਾਂ ਦੇ ਦਸਤਖਤ, ਤਲਾਸ਼ੀ ਅਤੇ ਜ਼ਬਤੀ ਦੀ ਆਡੀਓ-ਵੀਡੀਓ ਰਿਕਾਰਡਿੰਗ ਅਤੇ ਮੈਜਿਸਟ੍ਰੇਟ ਨੂੰ ਭੇਜਣ ਵਾਲਾ ਨੋਟ।",
    "practicalRecordHi": "बरामदगी मेमो (फर्द बरामदगी), मुहर के नमूने की पर्ची, गवाहों के हस्ताक्षर, तलाशी व जब्ती की ऑडियो-वीडियो रिकॉर्डिंग एवं मजिस्ट्रेट को भेजने वाला नोट।",
    "checklistEn": [
      "Match the description of the article in the memo with the parcel label and seal impression.",
      "Check that independent witnesses signed the memo and the parcel.",
      "Note the seal number and who kept the seal after use.",
      "Check whether audio-video recording of the seizure exists and was forwarded."
    ],
    "checklistPa": [
      "ਮੀਮੋ ਵਿੱਚ ਵਸਤੂ ਦਾ ਵੇਰਵਾ ਪਾਰਸਲ ਦੇ ਲੇਬਲ ਅਤੇ ਮੋਹਰ ਦੇ ਨਮੂਨੇ ਨਾਲ ਮਿਲਾਓ।",
      "ਜਾਂਚੋ ਕਿ ਸੁਤੰਤਰ ਗਵਾਹਾਂ ਨੇ ਮੀਮੋ ਅਤੇ ਪਾਰਸਲ ਉੱਤੇ ਦਸਤਖਤ ਕੀਤੇ।",
      "ਮੋਹਰ ਨੰਬਰ ਅਤੇ ਵਰਤੋਂ ਤੋਂ ਬਾਅਦ ਮੋਹਰ ਕਿਸ ਕੋਲ ਰਹੀ, ਨੋਟ ਕਰੋ।",
      "ਜਾਂਚੋ ਕਿ ਜ਼ਬਤੀ ਦੀ ਆਡੀਓ-ਵੀਡੀਓ ਰਿਕਾਰਡਿੰਗ ਮੌਜੂਦ ਹੈ ਅਤੇ ਅੱਗੇ ਭੇਜੀ ਗਈ।"
    ],
    "checklistHi": [
      "मेमो में वस्तु का विवरण पार्सल के लेबल और मुहर के नमूने से मिलाएं।",
      "जांचें कि स्वतंत्र गवाहों ने मेमो और पार्सल पर हस्ताक्षर किए।",
      "मुहर संख्या और उपयोग के बाद मुहर किसके पास रही, नोट करें।",
      "जांचें कि जब्ती की ऑडियो-वीडियो रिकॉर्डिंग मौजूद है और आगे भेजी गई।"
    ],
    "syntheticFileExcerpt": {
      "syntheticMarker": "FICTIONAL CASE FILE · SYNTH-P14-2026-014 (EDUCATIONAL ONLY)",
      "policeStation": "PS Sunam City, District Sangrur (Synthetic Training Record)",
      "courtForum": "SDJM Sunam / Sessions Judge Sangrur (Synthetic Training Record)",
      "documentTitleEn": "Synthetic Exhibit File Note — Stage 01",
      "documentTitlePa": "ਕਾਲਪਨਿਕ ਪ੍ਰਦਰਸ਼ਨੀ ਫ਼ਾਈਲ ਨੋਟ — ਪੜਾਅ 01",
      "documentTitleHi": "काल्पनिक प्रदर्श फाइल नोट — चरण 01",
      "excerptEn": "[FICTIONAL] On 03.10.2026 at PS Sunam City a sealed cloth parcel (Seal 'AK') containing a synthetic knife was recovered from fictional accused A. Kumar; two independent witnesses signed the memo and parcel.",
      "excerptPa": "[ਕਾਲਪਨਿਕ] ਸਿਖਲਾਈ ਰਿਕਾਰਡ: ਭੌਤਿਕ ਪ੍ਰਦਰਸ਼ਨੀਆਂ ਦੀ ਜ਼ਬਤੀ ਅਤੇ ਸੀਲਬੰਦੀ. ਅਸਲ ਧਿਰਾਂ ਜਾਂ ਮੁਕੱਦਮਿਆਂ ਨਾਲ ਕੋਈ ਸੰਬੰਧ ਨਹੀਂ।",
      "excerptHi": "[काल्पनिक] प्रशिक्षण रिकॉर्ड: भौतिक प्रदर्शों की जब्ती एवं सीलबंदी. वास्तविक पक्षों या मामलों से कोई संबंध नहीं।"
    },
    "officialSourceLocator": {
      "actTitle": "Bharatiya Nagarik Suraksha Sanhita, 2023",
      "sectionLocator": "BNSS 2023 s. 105 (pending legal review of remaining seizure provisions)",
      "officialSourceUrl": "https://www.indiacode.nic.in/",
      "officialDomain": "indiacode.nic.in",
      "fourPartStatus": "pending_sole_owner_4_part_verification",
      "note": "Official URL is a locator only; Sole-Owner 4-part verification is required before live legal reliance. Provision marked for legal review."
    },
    "editorialStage": "draft",
    "precedentTreatmentStatus": "unverified",
    "filingReady": false
  },
  {
    "id": "p14-stage-2-exhibit-marking-register",
    "stageNumber": 2,
    "titleEn": "Exhibit Marking & Malkhana Custody Register",
    "titlePa": "ਪ੍ਰਦਰਸ਼ਨੀ ਨਿਸ਼ਾਨਦੇਹੀ ਅਤੇ ਮਾਲਖਾਨਾ ਹਿਰਾਸਤ ਰਜਿਸਟਰ",
    "titleHi": "प्रदर्श अंकन एवं मालखाना अभिरक्षा रजिस्टर",
    "currentProvision": "Malkhana / exhibit register practice — statutory basis pending legal review",
    "formerProvision": "Earlier register practice — mapping pending legal review",
    "correspondenceCategory": "equivalent" as const,
    "correspondenceNoteEn": "Deposit and movement of case property in the police malkhana register is treated as continuing practice; the statutory basis and numbering are pending legal review.",
    "legalReviewRequired": true,
    "summaryEn": "Follow each article from the seizure memo into the malkhana (police storeroom) register: entry number, date of deposit, seal condition, and every later movement to the forensic laboratory, court or back. At trial, articles are marked as exhibits (for example 'Ex. P-1'); keep the exhibit mark linked to the seizure memo number.",
    "summaryPa": "ਹਰ ਵਸਤੂ ਨੂੰ ਜ਼ਬਤੀ ਮੀਮੋ ਤੋਂ ਮਾਲਖਾਨਾ (ਪੁਲਿਸ ਸਟੋਰ) ਰਜਿਸਟਰ ਤੱਕ ਟਰੈਕ ਕਰੋ: ਐਂਟਰੀ ਨੰਬਰ, ਜਮ੍ਹਾਂ ਕਰਨ ਦੀ ਮਿਤੀ, ਮੋਹਰ ਦੀ ਹਾਲਤ ਅਤੇ ਫੋਰੈਂਸਿਕ ਲੈਬ, ਅਦਾਲਤ ਜਾਂ ਵਾਪਸੀ ਦੀ ਹਰ ਬਾਅਦ ਦੀ ਹਿਲਜੁਲ। ਮੁਕੱਦਮੇ ਵਿੱਚ ਵਸਤੂਆਂ ਨੂੰ ਪ੍ਰਦਰਸ਼ਨੀ ਵਜੋਂ ਨਿਸ਼ਾਨਬੱਧ ਕੀਤਾ ਜਾਂਦਾ ਹੈ (ਜਿਵੇਂ 'Ex. P-1'); ਪ੍ਰਦਰਸ਼ਨੀ ਨਿਸ਼ਾਨ ਨੂੰ ਜ਼ਬਤੀ ਮੀਮੋ ਨੰਬਰ ਨਾਲ ਜੋੜ ਕੇ ਰੱਖੋ।",
    "summaryHi": "हर वस्तु को जब्ती मेमो से मालखाना (पुलिस स्टोर) रजिस्टर तक ट्रैक करें: प्रविष्टि संख्या, जमा करने की तिथि, मुहर की स्थिति और फोरेंसिक प्रयोगशाला, न्यायालय या वापसी की हर बाद की गतिविधि। विचारण में वस्तुओं को प्रदर्श के रूप में अंकित किया जाता है (जैसे 'Ex. P-1'); प्रदर्श चिह्न को जब्ती मेमो संख्या से जोड़कर रखें।",
    "practicalRecordEn": "Malkhana Register Entry, Road Certificate / Movement Record, Forensic Lab Receipt & Acknowledgement, Court Exhibit Mark (e.g. Ex. P-1).",
    "practicalRecordPa": "ਮਾਲਖਾਨਾ ਰਜਿਸਟਰ ਐਂਟਰੀ, ਰੋਡ ਸਰਟੀਫਿਕੇਟ / ਹਿਲਜੁਲ ਰਿਕਾਰਡ, ਫੋਰੈਂਸਿਕ ਲੈਬ ਰਸੀਦ ਅਤੇ ਪ੍ਰਾਪਤੀ ਅਤੇ ਅਦਾਲਤੀ ਪ੍ਰਦਰਸ਼ਨੀ ਨਿਸ਼ਾਨ (ਜਿਵੇਂ Ex. P-1)।",
    "practicalRecordHi": "मालखाना रजिस्टर प्रविष्टि, रोड सर्टिफिकेट / गतिविधि रिकॉर्ड, फोरेंसिक प्रयोगशाला रसीद व पावती एवं न्यायालय प्रदर्श चिह्न (जैसे Ex. P-1)।",
    "checklistEn": [
      "Trace the exhibit from seizure memo to malkhana entry number.",
      "Record every movement: date, handing officer, receiving person, seal condition.",
      "Link the court exhibit mark to the seizure memo and malkhana entry.",
      "Flag any unexplained period when the article's location is not recorded."
    ],
    "checklistPa": [
      "ਪ੍ਰਦਰਸ਼ਨੀ ਨੂੰ ਜ਼ਬਤੀ ਮੀਮੋ ਤੋਂ ਮਾਲਖਾਨਾ ਐਂਟਰੀ ਨੰਬਰ ਤੱਕ ਟਰੈਕ ਕਰੋ।",
      "ਹਰ ਹਿਲਜੁਲ ਦਰਜ ਕਰੋ: ਮਿਤੀ, ਸੌਂਪਣ ਵਾਲਾ ਅਧਿਕਾਰੀ, ਪ੍ਰਾਪਤ ਕਰਨ ਵਾਲਾ ਵਿਅਕਤੀ, ਮੋਹਰ ਦੀ ਹਾਲਤ।",
      "ਅਦਾਲਤੀ ਪ੍ਰਦਰਸ਼ਨੀ ਨਿਸ਼ਾਨ ਨੂੰ ਜ਼ਬਤੀ ਮੀਮੋ ਅਤੇ ਮਾਲਖਾਨਾ ਐਂਟਰੀ ਨਾਲ ਜੋੜੋ।",
      "ਕਿਸੇ ਵੀ ਅਣਸਮਝਾਈ ਮਿਆਦ ਨੂੰ ਨਿਸ਼ਾਨਬੱਧ ਕਰੋ ਜਦੋਂ ਵਸਤੂ ਦੀ ਥਾਂ ਦਰਜ ਨਹੀਂ ਹੈ।"
    ],
    "checklistHi": [
      "प्रदर्श को जब्ती मेमो से मालखाना प्रविष्टि संख्या तक ट्रैक करें।",
      "हर गतिविधि दर्ज करें: तिथि, सौंपने वाला अधिकारी, प्राप्तकर्ता, मुहर की स्थिति।",
      "न्यायालय प्रदर्श चिह्न को जब्ती मेमो और मालखाना प्रविष्टि से जोड़ें।",
      "किसी भी अस्पष्ट अवधि को चिह्नित करें जब वस्तु का स्थान दर्ज नहीं है।"
    ],
    "syntheticFileExcerpt": {
      "syntheticMarker": "FICTIONAL CASE FILE · SYNTH-P14-2026-014 (EDUCATIONAL ONLY)",
      "policeStation": "PS Sunam City, District Sangrur (Synthetic Training Record)",
      "courtForum": "SDJM Sunam / Sessions Judge Sangrur (Synthetic Training Record)",
      "documentTitleEn": "Synthetic Exhibit File Note — Stage 02",
      "documentTitlePa": "ਕਾਲਪਨਿਕ ਪ੍ਰਦਰਸ਼ਨੀ ਫ਼ਾਈਲ ਨੋਟ — ਪੜਾਅ 02",
      "documentTitleHi": "काल्पनिक प्रदर्श फाइल नोट — चरण 02",
      "excerptEn": "[FICTIONAL] Sealed parcel deposited in PS Sunam City malkhana on 03.10.2026 (synthetic entry M-114); sent to forensic laboratory on 06.10.2026 and returned sealed on 21.10.2026; marked Ex. P-1 at trial.",
      "excerptPa": "[ਕਾਲਪਨਿਕ] ਸਿਖਲਾਈ ਰਿਕਾਰਡ: ਪ੍ਰਦਰਸ਼ਨੀ ਨਿਸ਼ਾਨਦੇਹੀ ਅਤੇ ਮਾਲਖਾਨਾ ਹਿਰਾਸਤ ਰਜਿਸਟਰ. ਅਸਲ ਧਿਰਾਂ ਜਾਂ ਮੁਕੱਦਮਿਆਂ ਨਾਲ ਕੋਈ ਸੰਬੰਧ ਨਹੀਂ।",
      "excerptHi": "[काल्पनिक] प्रशिक्षण रिकॉर्ड: प्रदर्श अंकन एवं मालखाना अभिरक्षा रजिस्टर. वास्तविक पक्षों या मामलों से कोई संबंध नहीं।"
    },
    "officialSourceLocator": {
      "actTitle": "Bharatiya Nagarik Suraksha Sanhita, 2023",
      "sectionLocator": "Malkhana register practice (pending legal review)",
      "officialSourceUrl": "https://www.indiacode.nic.in/",
      "officialDomain": "indiacode.nic.in",
      "fourPartStatus": "pending_sole_owner_4_part_verification",
      "note": "Official URL is a locator only; Sole-Owner 4-part verification is required before live legal reliance. Provision marked for legal review."
    },
    "editorialStage": "draft",
    "precedentTreatmentStatus": "unverified",
    "filingReady": false
  },
  {
    "id": "p14-stage-3-electronic-records",
    "stageNumber": 3,
    "titleEn": "Electronic Records: Devices, Call Detail Records, Messages & CCTV",
    "titlePa": "ਇਲੈਕਟ੍ਰਾਨਿਕ ਰਿਕਾਰਡ: ਡਿਵਾਈਸ, ਕਾਲ ਵੇਰਵਾ ਰਿਕਾਰਡ, ਸੁਨੇਹੇ ਅਤੇ ਸੀਸੀਟੀਵੀ",
    "titleHi": "इलेक्ट्रॉनिक अभिलेख: डिवाइस, कॉल विवरण रिकॉर्ड, संदेश एवं सीसीटीवी",
    "currentProvision": "BSA 2023 electronic-record provisions (pending legal review of definitions)",
    "formerProvision": "IEA 1872 electronic-record provisions (pending legal review)",
    "correspondenceCategory": "partial_correspondence" as const,
    "correspondenceNoteEn": "Electronic records such as devices, call detail records, messages and CCTV footage are dealt with under the electronic-record provisions; the precise definition mapping is pending legal review.",
    "legalReviewRequired": true,
    "summaryEn": "Identify the source of each electronic record: the seized device itself, a copy made from it, a call detail record from the service provider, exported messages, or CCTV footage from a DVR/NVR. Ask who controlled the device or system, how the copy was made, and whether the original device was seized and sealed.",
    "summaryPa": "ਹਰ ਇਲੈਕਟ੍ਰਾਨਿਕ ਰਿਕਾਰਡ ਦਾ ਸਰੋਤ ਪਛਾਣੋ: ਜ਼ਬਤ ਕੀਤੀ ਡਿਵਾਈਸ ਖੁਦ, ਉਸ ਤੋਂ ਬਣਾਈ ਕਾਪੀ, ਸੇਵਾ ਪ੍ਰਦਾਤਾ ਤੋਂ ਕਾਲ ਵੇਰਵਾ ਰਿਕਾਰਡ, ਐਕਸਪੋਰਟ ਕੀਤੇ ਸੁਨੇਹੇ, ਜਾਂ DVR/NVR ਤੋਂ ਸੀਸੀਟੀਵੀ ਫੁਟੇਜ। ਪੁੱਛੋ ਕਿ ਡਿਵਾਈਸ ਜਾਂ ਸਿਸਟਮ ਕਿਸ ਦੇ ਕੰਟਰੋਲ ਵਿੱਚ ਸੀ, ਕਾਪੀ ਕਿਵੇਂ ਬਣਾਈ ਗਈ ਅਤੇ ਕੀ ਅਸਲ ਡਿਵਾਈਸ ਜ਼ਬਤ ਅਤੇ ਸੀਲ ਕੀਤੀ ਗਈ ਸੀ।",
    "summaryHi": "हर इलेक्ट्रॉनिक अभिलेख का स्रोत पहचानें: जब्त डिवाइस स्वयं, उससे बनाई गई प्रति, सेवा प्रदाता से कॉल विवरण रिकॉर्ड, निर्यात किए गए संदेश, या DVR/NVR से सीसीटीवी फुटेज। पूछें कि डिवाइस या सिस्टम किसके नियंत्रण में था, प्रति कैसे बनाई गई और क्या मूल डिवाइस जब्त व सील की गई थी।",
    "practicalRecordEn": "Device Seizure Memo, Service Provider CDR with Covering Letter, Message Export / Screenshots, CCTV Footage on Storage Media, DVR/NVR Seizure or Copying Record.",
    "practicalRecordPa": "ਡਿਵਾਈਸ ਜ਼ਬਤੀ ਮੀਮੋ, ਕਵਰਿੰਗ ਪੱਤਰ ਸਮੇਤ ਸੇਵਾ ਪ੍ਰਦਾਤਾ ਦਾ ਸੀ.ਡੀ.ਆਰ., ਸੁਨੇਹਾ ਐਕਸਪੋਰਟ / ਸਕਰੀਨਸ਼ਾਟ, ਸਟੋਰੇਜ ਮੀਡੀਆ ਉੱਤੇ ਸੀਸੀਟੀਵੀ ਫੁਟੇਜ ਅਤੇ DVR/NVR ਜ਼ਬਤੀ ਜਾਂ ਕਾਪੀ ਕਰਨ ਦਾ ਰਿਕਾਰਡ।",
    "practicalRecordHi": "डिवाइस जब्ती मेमो, कवरिंग पत्र सहित सेवा प्रदाता का सीडीआर, संदेश निर्यात / स्क्रीनशॉट, स्टोरेज मीडिया पर सीसीटीवी फुटेज एवं DVR/NVR जब्ती या प्रतिलिपि रिकॉर्ड।",
    "checklistEn": [
      "Identify whether the record is the original device or a copy.",
      "Check who controlled the device or system at the relevant time.",
      "For CCTV, check the DVR/NVR clock setting and who copied the footage.",
      "For CDRs, check the service provider covering letter and date range."
    ],
    "checklistPa": [
      "ਪਛਾਣੋ ਕਿ ਰਿਕਾਰਡ ਅਸਲ ਡਿਵਾਈਸ ਹੈ ਜਾਂ ਕਾਪੀ।",
      "ਜਾਂਚੋ ਕਿ ਸੰਬੰਧਿਤ ਸਮੇਂ ਡਿਵਾਈਸ ਜਾਂ ਸਿਸਟਮ ਕਿਸ ਦੇ ਕੰਟਰੋਲ ਵਿੱਚ ਸੀ।",
      "ਸੀਸੀਟੀਵੀ ਲਈ DVR/NVR ਘੜੀ ਦੀ ਸੈਟਿੰਗ ਅਤੇ ਫੁਟੇਜ ਕਿਸ ਨੇ ਕਾਪੀ ਕੀਤੀ, ਜਾਂਚੋ।",
      "ਸੀ.ਡੀ.ਆਰ. ਲਈ ਸੇਵਾ ਪ੍ਰਦਾਤਾ ਦਾ ਕਵਰਿੰਗ ਪੱਤਰ ਅਤੇ ਮਿਤੀ ਰੇਂਜ ਜਾਂਚੋ।"
    ],
    "checklistHi": [
      "पहचानें कि अभिलेख मूल डिवाइस है या प्रति।",
      "जांचें कि संबंधित समय पर डिवाइस या सिस्टम किसके नियंत्रण में था।",
      "सीसीटीवी के लिए DVR/NVR घड़ी की सेटिंग और फुटेज किसने कॉपी की, जांचें।",
      "सीडीआर के लिए सेवा प्रदाता का कवरिंग पत्र और तिथि सीमा जांचें।"
    ],
    "syntheticFileExcerpt": {
      "syntheticMarker": "FICTIONAL CASE FILE · SYNTH-P14-2026-014 (EDUCATIONAL ONLY)",
      "policeStation": "PS Sunam City, District Sangrur (Synthetic Training Record)",
      "courtForum": "SDJM Sunam / Sessions Judge Sangrur (Synthetic Training Record)",
      "documentTitleEn": "Synthetic Exhibit File Note — Stage 03",
      "documentTitlePa": "ਕਾਲਪਨਿਕ ਪ੍ਰਦਰਸ਼ਨੀ ਫ਼ਾਈਲ ਨੋਟ — ਪੜਾਅ 03",
      "documentTitleHi": "काल्पनिक प्रदर्श फाइल नोट — चरण 03",
      "excerptEn": "[FICTIONAL] A mobile phone (SYNTH-P14-EX-02) seized on 04.10.2026; CCTV footage copied from a shop DVR in Sunam onto a pen drive on 05.10.2026 by an investigating constable; CDR sought from the service provider for 01–05.10.2026.",
      "excerptPa": "[ਕਾਲਪਨਿਕ] ਸਿਖਲਾਈ ਰਿਕਾਰਡ: ਇਲੈਕਟ੍ਰਾਨਿਕ ਰਿਕਾਰਡ: ਡਿਵਾਈਸ, ਕਾਲ ਵੇਰਵਾ ਰਿਕਾਰਡ, ਸੁਨੇਹੇ ਅਤੇ ਸੀਸੀਟੀਵੀ. ਅਸਲ ਧਿਰਾਂ ਜਾਂ ਮੁਕੱਦਮਿਆਂ ਨਾਲ ਕੋਈ ਸੰਬੰਧ ਨਹੀਂ।",
      "excerptHi": "[काल्पनिक] प्रशिक्षण रिकॉर्ड: इलेक्ट्रॉनिक अभिलेख: डिवाइस, कॉल विवरण रिकॉर्ड, संदेश एवं सीसीटीवी. वास्तविक पक्षों या मामलों से कोई संबंध नहीं।"
    },
    "officialSourceLocator": {
      "actTitle": "Bharatiya Sakshya Adhiniyam, 2023",
      "sectionLocator": "BSA 2023 electronic-record provisions (pending legal review)",
      "officialSourceUrl": "https://www.indiacode.nic.in/",
      "officialDomain": "indiacode.nic.in",
      "fourPartStatus": "pending_sole_owner_4_part_verification",
      "note": "Official URL is a locator only; Sole-Owner 4-part verification is required before live legal reliance. Provision marked for legal review."
    },
    "editorialStage": "draft",
    "precedentTreatmentStatus": "unverified",
    "filingReady": false
  },
  {
    "id": "p14-stage-4-hash-integrity",
    "stageNumber": 4,
    "titleEn": "Hash Values & Integrity of Electronic Evidence",
    "titlePa": "ਹੈਸ਼ ਵੈਲਯੂ ਅਤੇ ਇਲੈਕਟ੍ਰਾਨਿਕ ਸਬੂਤ ਦੀ ਅਖੰਡਤਾ",
    "titleHi": "हैश वैल्यू एवं इलेक्ट्रॉनिक साक्ष्य की अखंडता",
    "currentProvision": "Hash value particulars in the BSA 2023 electronic-record certificate schedule (pending legal review)",
    "formerProvision": "No express hash requirement in the former certificate provision (pending legal review)",
    "correspondenceCategory": "newly_introduced" as const,
    "correspondenceNoteEn": "Recording a hash value of the electronic record as part of the certificate is treated as a new particular; the exact schedule wording is pending legal review.",
    "legalReviewRequired": true,
    "summaryEn": "A hash value is a digital fingerprint of a file. If the hash recorded when the copy was made matches the hash computed later, the file has not changed; a mismatch means the file differs and must be explained. Check the algorithm used, when and by whom the hash was computed, and whether it appears on the seizure memo, the certificate and the forensic report.",
    "summaryPa": "ਹੈਸ਼ ਵੈਲਯੂ ਕਿਸੇ ਫ਼ਾਈਲ ਦਾ ਡਿਜੀਟਲ ਫਿੰਗਰਪ੍ਰਿੰਟ ਹੈ। ਜੇ ਕਾਪੀ ਬਣਾਉਣ ਵੇਲੇ ਦਰਜ ਹੈਸ਼ ਬਾਅਦ ਵਿੱਚ ਗਿਣੇ ਹੈਸ਼ ਨਾਲ ਮਿਲਦਾ ਹੈ, ਤਾਂ ਫ਼ਾਈਲ ਨਹੀਂ ਬਦਲੀ; ਅੰਤਰ ਦਾ ਮਤਲਬ ਹੈ ਕਿ ਫ਼ਾਈਲ ਵੱਖਰੀ ਹੈ ਅਤੇ ਇਸ ਦੀ ਵਿਆਖਿਆ ਜ਼ਰੂਰੀ ਹੈ। ਵਰਤਿਆ ਐਲਗੋਰਿਦਮ, ਹੈਸ਼ ਕਦੋਂ ਅਤੇ ਕਿਸ ਨੇ ਗਿਣਿਆ ਅਤੇ ਕੀ ਇਹ ਜ਼ਬਤੀ ਮੀਮੋ, ਸਰਟੀਫਿਕੇਟ ਅਤੇ ਫੋਰੈਂਸਿਕ ਰਿਪੋਰਟ ਉੱਤੇ ਹੈ, ਜਾਂਚੋ।",
    "summaryHi": "हैश वैल्यू किसी फाइल का डिजिटल फिंगरप्रिंट है। यदि प्रति बनाते समय दर्ज हैश बाद में निकाले गए हैश से मिलता है, तो फाइल नहीं बदली; अंतर का अर्थ है कि फाइल अलग है और इसकी व्याख्या आवश्यक है। प्रयुक्त एल्गोरिद्म, हैश कब और किसने निकाला और क्या यह जब्ती मेमो, प्रमाणपत्र और फोरेंसिक रिपोर्ट पर है, जांचें।",
    "practicalRecordEn": "Hash Value Noted on Seizure / Copying Memo, Hash Algorithm (e.g. SHA-256), Forensic Report Hash, Certificate Hash Particulars.",
    "practicalRecordPa": "ਜ਼ਬਤੀ / ਕਾਪੀ ਮੀਮੋ ਉੱਤੇ ਦਰਜ ਹੈਸ਼ ਵੈਲਯੂ, ਹੈਸ਼ ਐਲਗੋਰਿਦਮ (ਜਿਵੇਂ SHA-256), ਫੋਰੈਂਸਿਕ ਰਿਪੋਰਟ ਦਾ ਹੈਸ਼ ਅਤੇ ਸਰਟੀਫਿਕੇਟ ਦੇ ਹੈਸ਼ ਵੇਰਵੇ।",
    "practicalRecordHi": "जब्ती / प्रतिलिपि मेमो पर दर्ज हैश वैल्यू, हैश एल्गोरिद्म (जैसे SHA-256), फोरेंसिक रिपोर्ट का हैश एवं प्रमाणपत्र के हैश विवरण।",
    "checklistEn": [
      "Check that a hash value was recorded at seizure or copying.",
      "Check the algorithm is stated and consistent across documents.",
      "Compare the hash at seizure with the hash in the forensic report and at trial.",
      "Treat any mismatch as a matter requiring explanation, not automatic exclusion."
    ],
    "checklistPa": [
      "ਜਾਂਚੋ ਕਿ ਜ਼ਬਤੀ ਜਾਂ ਕਾਪੀ ਵੇਲੇ ਹੈਸ਼ ਵੈਲਯੂ ਦਰਜ ਕੀਤੀ ਗਈ ਸੀ।",
      "ਜਾਂਚੋ ਕਿ ਐਲਗੋਰਿਦਮ ਦੱਸਿਆ ਗਿਆ ਹੈ ਅਤੇ ਸਾਰੇ ਦਸਤਾਵੇਜ਼ਾਂ ਵਿੱਚ ਇੱਕੋ ਜਿਹਾ ਹੈ।",
      "ਜ਼ਬਤੀ ਵੇਲੇ ਦੇ ਹੈਸ਼ ਨੂੰ ਫੋਰੈਂਸਿਕ ਰਿਪੋਰਟ ਅਤੇ ਮੁਕੱਦਮੇ ਵੇਲੇ ਦੇ ਹੈਸ਼ ਨਾਲ ਮਿਲਾਓ।",
      "ਕਿਸੇ ਵੀ ਅੰਤਰ ਨੂੰ ਵਿਆਖਿਆ ਮੰਗਣ ਵਾਲਾ ਮਾਮਲਾ ਮੰਨੋ, ਆਪਣੇ ਆਪ ਖਾਰਜੀ ਨਹੀਂ।"
    ],
    "checklistHi": [
      "जांचें कि जब्ती या प्रतिलिपि के समय हैश वैल्यू दर्ज की गई थी।",
      "जांचें कि एल्गोरिद्म बताया गया है और सभी दस्तावेजों में समान है।",
      "जब्ती के समय के हैश को फोरेंसिक रिपोर्ट और विचारण के समय के हैश से मिलाएं।",
      "किसी भी अंतर को व्याख्या मांगने वाला मामला मानें, स्वतः अस्वीकृति नहीं।"
    ],
    "syntheticFileExcerpt": {
      "syntheticMarker": "FICTIONAL CASE FILE · SYNTH-P14-2026-014 (EDUCATIONAL ONLY)",
      "policeStation": "PS Sunam City, District Sangrur (Synthetic Training Record)",
      "courtForum": "SDJM Sunam / Sessions Judge Sangrur (Synthetic Training Record)",
      "documentTitleEn": "Synthetic Exhibit File Note — Stage 04",
      "documentTitlePa": "ਕਾਲਪਨਿਕ ਪ੍ਰਦਰਸ਼ਨੀ ਫ਼ਾਈਲ ਨੋਟ — ਪੜਾਅ 04",
      "documentTitleHi": "काल्पनिक प्रदर्श फाइल नोट — चरण 04",
      "excerptEn": "[FICTIONAL] Hash of the CCTV copy recorded on 05.10.2026 differs from the hash computed by the forensic laboratory on 22.10.2026; no explanation is on record.",
      "excerptPa": "[ਕਾਲਪਨਿਕ] ਸਿਖਲਾਈ ਰਿਕਾਰਡ: ਹੈਸ਼ ਵੈਲਯੂ ਅਤੇ ਇਲੈਕਟ੍ਰਾਨਿਕ ਸਬੂਤ ਦੀ ਅਖੰਡਤਾ. ਅਸਲ ਧਿਰਾਂ ਜਾਂ ਮੁਕੱਦਮਿਆਂ ਨਾਲ ਕੋਈ ਸੰਬੰਧ ਨਹੀਂ।",
      "excerptHi": "[काल्पनिक] प्रशिक्षण रिकॉर्ड: हैश वैल्यू एवं इलेक्ट्रॉनिक साक्ष्य की अखंडता. वास्तविक पक्षों या मामलों से कोई संबंध नहीं।"
    },
    "officialSourceLocator": {
      "actTitle": "Bharatiya Sakshya Adhiniyam, 2023",
      "sectionLocator": "BSA 2023 s. 63 certificate schedule — hash particulars (pending legal review)",
      "officialSourceUrl": "https://www.indiacode.nic.in/",
      "officialDomain": "indiacode.nic.in",
      "fourPartStatus": "pending_sole_owner_4_part_verification",
      "note": "Official URL is a locator only; Sole-Owner 4-part verification is required before live legal reliance. Provision marked for legal review."
    },
    "editorialStage": "draft",
    "precedentTreatmentStatus": "unverified",
    "filingReady": false
  },
  {
    "id": "p14-stage-5-electronic-record-certificate",
    "stageNumber": 5,
    "titleEn": "Certificate Required for Electronic Records",
    "titlePa": "ਇਲੈਕਟ੍ਰਾਨਿਕ ਰਿਕਾਰਡਾਂ ਲਈ ਲੋੜੀਂਦਾ ਸਰਟੀਫਿਕੇਟ",
    "titleHi": "इलेक्ट्रॉनिक अभिलेखों के लिए आवश्यक प्रमाणपत्र",
    "currentProvision": "BSA 2023 s. 63",
    "formerProvision": "IEA 1872 s. 65B",
    "correspondenceCategory": "partial_correspondence" as const,
    "correspondenceNoteEn": "The certificate for computer output / electronic records under IEA s. 65B corresponds to BSA s. 63, which adds schedule-based particulars; the extent of change is pending legal review.",
    "legalReviewRequired": true,
    "summaryEn": "When electronic records are produced as computer output (printouts, copies on storage media), a certificate from a person in charge of the device or the relevant activities is generally required, stating how the record was produced and that the device operated properly. BSA s. 63 is the successor to IEA s. 65B. Check who signed, their role, the device identified, and whether the schedule particulars (including hash) are filled.",
    "summaryPa": "ਜਦੋਂ ਇਲੈਕਟ੍ਰਾਨਿਕ ਰਿਕਾਰਡ ਕੰਪਿਊਟਰ ਆਊਟਪੁੱਟ (ਪ੍ਰਿੰਟਆਊਟ, ਸਟੋਰੇਜ ਮੀਡੀਆ ਉੱਤੇ ਕਾਪੀਆਂ) ਵਜੋਂ ਪੇਸ਼ ਕੀਤੇ ਜਾਂਦੇ ਹਨ, ਤਾਂ ਆਮ ਤੌਰ ਉੱਤੇ ਡਿਵਾਈਸ ਜਾਂ ਸੰਬੰਧਿਤ ਗਤੀਵਿਧੀਆਂ ਦੇ ਇੰਚਾਰਜ ਵਿਅਕਤੀ ਦਾ ਸਰਟੀਫਿਕੇਟ ਲੋੜੀਂਦਾ ਹੈ, ਜੋ ਦੱਸਦਾ ਹੈ ਕਿ ਰਿਕਾਰਡ ਕਿਵੇਂ ਤਿਆਰ ਹੋਇਆ ਅਤੇ ਡਿਵਾਈਸ ਠੀਕ ਕੰਮ ਕਰ ਰਹੀ ਸੀ। BSA ਧਾਰਾ 63, IEA ਧਾਰਾ 65B ਦੀ ਉੱਤਰਾਧਿਕਾਰੀ ਹੈ। ਜਾਂਚੋ ਕਿ ਕਿਸ ਨੇ ਦਸਤਖਤ ਕੀਤੇ, ਉਸ ਦੀ ਭੂਮਿਕਾ, ਪਛਾਣੀ ਗਈ ਡਿਵਾਈਸ ਅਤੇ ਕੀ ਸ਼ਡਿਊਲ ਵੇਰਵੇ (ਹੈਸ਼ ਸਮੇਤ) ਭਰੇ ਗਏ ਹਨ।",
    "summaryHi": "जब इलेक्ट्रॉनिक अभिलेख कंप्यूटर आउटपुट (प्रिंटआउट, स्टोरेज मीडिया पर प्रतियां) के रूप में प्रस्तुत किए जाते हैं, तो सामान्यतः डिवाइस या संबंधित गतिविधियों के प्रभारी व्यक्ति का प्रमाणपत्र आवश्यक होता है, जो बताता है कि अभिलेख कैसे तैयार हुआ और डिवाइस ठीक से काम कर रही थी। BSA धारा 63, IEA धारा 65B की उत्तराधिकारी है। जांचें कि किसने हस्ताक्षर किए, उसकी भूमिका, पहचानी गई डिवाइस और क्या अनुसूची विवरण (हैश सहित) भरे गए हैं।",
    "practicalRecordEn": "Electronic Record Certificate (BSA s. 63 / former IEA s. 65B), Schedule Particulars, Signatory Role, Device Identification.",
    "practicalRecordPa": "ਇਲੈਕਟ੍ਰਾਨਿਕ ਰਿਕਾਰਡ ਸਰਟੀਫਿਕੇਟ (BSA ਧਾਰਾ 63 / ਪਹਿਲਾਂ IEA ਧਾਰਾ 65B), ਸ਼ਡਿਊਲ ਵੇਰਵੇ, ਦਸਤਖਤ ਕਰਨ ਵਾਲੇ ਦੀ ਭੂਮਿਕਾ ਅਤੇ ਡਿਵਾਈਸ ਦੀ ਪਛਾਣ।",
    "practicalRecordHi": "इलेक्ट्रॉनिक अभिलेख प्रमाणपत्र (BSA धारा 63 / पूर्व IEA धारा 65B), अनुसूची विवरण, हस्ताक्षरकर्ता की भूमिका एवं डिवाइस की पहचान।",
    "checklistEn": [
      "Check whether a certificate accompanies each computer output.",
      "Check the signatory controlled the device or relevant activities.",
      "Check the device is identified and the schedule particulars are complete.",
      "Note whether the matter is governed by IEA (pre-transition) or BSA (pending legal review of transition)."
    ],
    "checklistPa": [
      "ਜਾਂਚੋ ਕਿ ਹਰ ਕੰਪਿਊਟਰ ਆਊਟਪੁੱਟ ਨਾਲ ਸਰਟੀਫਿਕੇਟ ਹੈ।",
      "ਜਾਂਚੋ ਕਿ ਦਸਤਖਤ ਕਰਨ ਵਾਲੇ ਦਾ ਡਿਵਾਈਸ ਜਾਂ ਸੰਬੰਧਿਤ ਗਤੀਵਿਧੀਆਂ ਉੱਤੇ ਕੰਟਰੋਲ ਸੀ।",
      "ਜਾਂਚੋ ਕਿ ਡਿਵਾਈਸ ਦੀ ਪਛਾਣ ਹੈ ਅਤੇ ਸ਼ਡਿਊਲ ਵੇਰਵੇ ਪੂਰੇ ਹਨ।",
      "ਨੋਟ ਕਰੋ ਕਿ ਮਾਮਲਾ IEA (ਸੰਕ੍ਰਮਣ ਤੋਂ ਪਹਿਲਾਂ) ਜਾਂ BSA ਅਧੀਨ ਹੈ (ਸੰਕ੍ਰਮਣ ਦੀ ਕਾਨੂੰਨੀ ਸਮੀਖਿਆ ਬਾਕੀ)।"
    ],
    "checklistHi": [
      "जांचें कि हर कंप्यूटर आउटपुट के साथ प्रमाणपत्र है।",
      "जांचें कि हस्ताक्षरकर्ता का डिवाइस या संबंधित गतिविधियों पर नियंत्रण था।",
      "जांचें कि डिवाइस की पहचान है और अनुसूची विवरण पूर्ण हैं।",
      "नोट करें कि मामला IEA (संक्रमण से पहले) या BSA के अधीन है (संक्रमण की विधिक समीक्षा शेष)।"
    ],
    "syntheticFileExcerpt": {
      "syntheticMarker": "FICTIONAL CASE FILE · SYNTH-P14-2026-014 (EDUCATIONAL ONLY)",
      "policeStation": "PS Sunam City, District Sangrur (Synthetic Training Record)",
      "courtForum": "SDJM Sunam / Sessions Judge Sangrur (Synthetic Training Record)",
      "documentTitleEn": "Synthetic Exhibit File Note — Stage 05",
      "documentTitlePa": "ਕਾਲਪਨਿਕ ਪ੍ਰਦਰਸ਼ਨੀ ਫ਼ਾਈਲ ਨੋਟ — ਪੜਾਅ 05",
      "documentTitleHi": "काल्पनिक प्रदर्श फाइल नोट — चरण 05",
      "excerptEn": "[FICTIONAL] Challan filed before SDJM Sunam attaches CCTV screenshots without any electronic-record certificate; CDR covering letter is present but unsigned by the nodal officer.",
      "excerptPa": "[ਕਾਲਪਨਿਕ] ਸਿਖਲਾਈ ਰਿਕਾਰਡ: ਇਲੈਕਟ੍ਰਾਨਿਕ ਰਿਕਾਰਡਾਂ ਲਈ ਲੋੜੀਂਦਾ ਸਰਟੀਫਿਕੇਟ. ਅਸਲ ਧਿਰਾਂ ਜਾਂ ਮੁਕੱਦਮਿਆਂ ਨਾਲ ਕੋਈ ਸੰਬੰਧ ਨਹੀਂ।",
      "excerptHi": "[काल्पनिक] प्रशिक्षण रिकॉर्ड: इलेक्ट्रॉनिक अभिलेखों के लिए आवश्यक प्रमाणपत्र. वास्तविक पक्षों या मामलों से कोई संबंध नहीं।"
    },
    "officialSourceLocator": {
      "actTitle": "Bharatiya Sakshya Adhiniyam, 2023",
      "sectionLocator": "BSA 2023 s. 63 (corresponding to IEA 1872 s. 65B)",
      "officialSourceUrl": "https://www.indiacode.nic.in/",
      "officialDomain": "indiacode.nic.in",
      "fourPartStatus": "pending_sole_owner_4_part_verification",
      "note": "Official URL is a locator only; Sole-Owner 4-part verification is required before live legal reliance. Provision marked for legal review."
    },
    "editorialStage": "draft",
    "precedentTreatmentStatus": "unverified",
    "filingReady": false
  },
  {
    "id": "p14-stage-6-chain-of-custody-gaps",
    "stageNumber": 6,
    "titleEn": "Chain of Custody Gaps",
    "titlePa": "ਹਿਰਾਸਤ ਦੀ ਲੜੀ ਵਿੱਚ ਕਮੀਆਂ",
    "titleHi": "अभिरक्षा श्रृंखला में कमियां",
    "currentProvision": "Chain-of-custody practice — no single provision; pending legal review",
    "formerProvision": "Earlier practice — mapping pending legal review",
    "correspondenceCategory": "equivalent" as const,
    "correspondenceNoteEn": "The practical requirement to account for every hand that held an exhibit continues; it is a matter of proof and practice rather than one provision, pending legal review.",
    "legalReviewRequired": true,
    "summaryEn": "Build a timeline for each exhibit: seizure, sealing, deposit, transfer to laboratory, return, production in court. Look for gaps: broken or different seals, missing custodian names, unexplained delays, missing hash values, missing certificates, and movements not recorded in the malkhana register.",
    "summaryPa": "ਹਰ ਪ੍ਰਦਰਸ਼ਨੀ ਲਈ ਸਮਾਂ-ਰੇਖਾ ਬਣਾਓ: ਜ਼ਬਤੀ, ਸੀਲਬੰਦੀ, ਜਮ੍ਹਾਂ, ਲੈਬ ਨੂੰ ਭੇਜਣਾ, ਵਾਪਸੀ, ਅਦਾਲਤ ਵਿੱਚ ਪੇਸ਼ੀ। ਕਮੀਆਂ ਲੱਭੋ: ਟੁੱਟੀਆਂ ਜਾਂ ਵੱਖਰੀਆਂ ਮੋਹਰਾਂ, ਗੁੰਮ ਰੱਖਿਅਕਾਂ ਦੇ ਨਾਮ, ਅਣਸਮਝਾਈ ਦੇਰੀ, ਗੁੰਮ ਹੈਸ਼ ਵੈਲਯੂ, ਗੁੰਮ ਸਰਟੀਫਿਕੇਟ ਅਤੇ ਮਾਲਖਾਨਾ ਰਜਿਸਟਰ ਵਿੱਚ ਦਰਜ ਨਾ ਹੋਈਆਂ ਹਿਲਜੁਲਾਂ।",
    "summaryHi": "हर प्रदर्श के लिए समय-रेखा बनाएं: जब्ती, सीलबंदी, जमा, प्रयोगशाला भेजना, वापसी, न्यायालय में प्रस्तुति। कमियां खोजें: टूटी या अलग मुहरें, अनुपस्थित अभिरक्षक नाम, अस्पष्ट विलंब, अनुपस्थित हैश वैल्यू, अनुपस्थित प्रमाणपत्र और मालखाना रजिस्टर में दर्ज न हुई गतिविधियां।",
    "practicalRecordEn": "Exhibit Movement Timeline, Seal Condition Notes, Malkhana Register Extracts, Laboratory Receipts, Certificate Status.",
    "practicalRecordPa": "ਪ੍ਰਦਰਸ਼ਨੀ ਹਿਲਜੁਲ ਸਮਾਂ-ਰੇਖਾ, ਮੋਹਰ ਦੀ ਹਾਲਤ ਦੇ ਨੋਟ, ਮਾਲਖਾਨਾ ਰਜਿਸਟਰ ਅੰਸ਼, ਲੈਬ ਰਸੀਦਾਂ ਅਤੇ ਸਰਟੀਫਿਕੇਟ ਦੀ ਸਥਿਤੀ।",
    "practicalRecordHi": "प्रदर्श गतिविधि समय-रेखा, मुहर स्थिति नोट, मालखाना रजिस्टर अंश, प्रयोगशाला रसीदें एवं प्रमाणपत्र स्थिति।",
    "checklistEn": [
      "List every custodian in date order.",
      "Compare seal impressions at each handover.",
      "Find periods with no record of location.",
      "For electronic exhibits, check hash and certificate at each stage."
    ],
    "checklistPa": [
      "ਹਰ ਰੱਖਿਅਕ ਨੂੰ ਮਿਤੀ ਕ੍ਰਮ ਵਿੱਚ ਸੂਚੀਬੱਧ ਕਰੋ।",
      "ਹਰ ਸੌਂਪਣ ਵੇਲੇ ਮੋਹਰ ਦੇ ਨਮੂਨੇ ਮਿਲਾਓ।",
      "ਉਹ ਮਿਆਦਾਂ ਲੱਭੋ ਜਿੱਥੇ ਥਾਂ ਦਾ ਕੋਈ ਰਿਕਾਰਡ ਨਹੀਂ।",
      "ਇਲੈਕਟ੍ਰਾਨਿਕ ਪ੍ਰਦਰਸ਼ਨੀਆਂ ਲਈ ਹਰ ਪੜਾਅ ਉੱਤੇ ਹੈਸ਼ ਅਤੇ ਸਰਟੀਫਿਕੇਟ ਜਾਂਚੋ।"
    ],
    "checklistHi": [
      "हर अभिरक्षक को तिथि क्रम में सूचीबद्ध करें।",
      "हर सुपुर्दगी पर मुहर के नमूने मिलाएं।",
      "वे अवधियां खोजें जहां स्थान का कोई रिकॉर्ड नहीं।",
      "इलेक्ट्रॉनिक प्रदर्शों के लिए हर चरण पर हैश और प्रमाणपत्र जांचें।"
    ],
    "syntheticFileExcerpt": {
      "syntheticMarker": "FICTIONAL CASE FILE · SYNTH-P14-2026-014 (EDUCATIONAL ONLY)",
      "policeStation": "PS Sunam City, District Sangrur (Synthetic Training Record)",
      "courtForum": "SDJM Sunam / Sessions Judge Sangrur (Synthetic Training Record)",
      "documentTitleEn": "Synthetic Exhibit File Note — Stage 06",
      "documentTitlePa": "ਕਾਲਪਨਿਕ ਪ੍ਰਦਰਸ਼ਨੀ ਫ਼ਾਈਲ ਨੋਟ — ਪੜਾਅ 06",
      "documentTitleHi": "काल्पनिक प्रदर्श फाइल नोट — चरण 06",
      "excerptEn": "[FICTIONAL] Mobile phone SYNTH-P14-EX-02 recorded with Seal 'AK' at seizure but returned from laboratory with Seal 'RS'; no malkhana entry between 07.10.2026 and 15.10.2026.",
      "excerptPa": "[ਕਾਲਪਨਿਕ] ਸਿਖਲਾਈ ਰਿਕਾਰਡ: ਹਿਰਾਸਤ ਦੀ ਲੜੀ ਵਿੱਚ ਕਮੀਆਂ. ਅਸਲ ਧਿਰਾਂ ਜਾਂ ਮੁਕੱਦਮਿਆਂ ਨਾਲ ਕੋਈ ਸੰਬੰਧ ਨਹੀਂ।",
      "excerptHi": "[काल्पनिक] प्रशिक्षण रिकॉर्ड: अभिरक्षा श्रृंखला में कमियां. वास्तविक पक्षों या मामलों से कोई संबंध नहीं।"
    },
    "officialSourceLocator": {
      "actTitle": "Bharatiya Sakshya Adhiniyam, 2023 / BNSS 2023",
      "sectionLocator": "Chain-of-custody practice (pending legal review)",
      "officialSourceUrl": "https://www.indiacode.nic.in/",
      "officialDomain": "indiacode.nic.in",
      "fourPartStatus": "pending_sole_owner_4_part_verification",
      "note": "Official URL is a locator only; Sole-Owner 4-part verification is required before live legal reliance. Provision marked for legal review."
    },
    "editorialStage": "draft",
    "precedentTreatmentStatus": "unverified",
    "filingReady": false
  },
  {
    "id": "p14-stage-7-proving-exhibits-trial",
    "stageNumber": 7,
    "titleEn": "Proving Exhibits at Trial",
    "titlePa": "ਮੁਕੱਦਮੇ ਵਿੱਚ ਪ੍ਰਦਰਸ਼ਨੀਆਂ ਨੂੰ ਸਾਬਤ ਕਰਨਾ",
    "titleHi": "विचारण में प्रदर्शों को सिद्ध करना",
    "currentProvision": "Witness proof of seizure and electronic-record certificate at trial (pending legal review)",
    "formerProvision": "Earlier trial proof practice (pending legal review)",
    "correspondenceCategory": "equivalent" as const,
    "correspondenceNoteEn": "Exhibits are proved through the witnesses who seized, sealed, handled or produced them; the practice continues, with provisions pending legal review.",
    "legalReviewRequired": true,
    "summaryEn": "At trial the prosecution produces the exhibit through witnesses: the recovery witness identifies the article and seal, the investigating officer explains seizure and custody, and for electronic records the certificate signatory or expert explains the device and integrity. Defence cross-examination tests identification, seal condition, custody gaps, hash mismatch and missing certificates.",
    "summaryPa": "ਮੁਕੱਦਮੇ ਵਿੱਚ ਮੁਦੱਈ ਧਿਰ ਪ੍ਰਦਰਸ਼ਨੀ ਨੂੰ ਗਵਾਹਾਂ ਰਾਹੀਂ ਪੇਸ਼ ਕਰਦੀ ਹੈ: ਬਰਾਮਦਗੀ ਗਵਾਹ ਵਸਤੂ ਅਤੇ ਮੋਹਰ ਦੀ ਪਛਾਣ ਕਰਦਾ ਹੈ, ਜਾਂਚ ਅਧਿਕਾਰੀ ਜ਼ਬਤੀ ਅਤੇ ਹਿਰਾਸਤ ਸਮਝਾਉਂਦਾ ਹੈ, ਅਤੇ ਇਲੈਕਟ੍ਰਾਨਿਕ ਰਿਕਾਰਡਾਂ ਲਈ ਸਰਟੀਫਿਕੇਟ ਉੱਤੇ ਦਸਤਖਤ ਕਰਨ ਵਾਲਾ ਜਾਂ ਮਾਹਿਰ ਡਿਵਾਈਸ ਅਤੇ ਅਖੰਡਤਾ ਸਮਝਾਉਂਦਾ ਹੈ। ਬਚਾਅ ਪੱਖ ਦੀ ਜਿਰ੍ਹਾ ਪਛਾਣ, ਮੋਹਰ ਦੀ ਹਾਲਤ, ਹਿਰਾਸਤ ਦੀਆਂ ਕਮੀਆਂ, ਹੈਸ਼ ਅੰਤਰ ਅਤੇ ਗੁੰਮ ਸਰਟੀਫਿਕੇਟਾਂ ਦੀ ਪਰਖ ਕਰਦੀ ਹੈ।",
    "summaryHi": "विचारण में अभियोजन प्रदर्श को गवाहों के माध्यम से प्रस्तुत करता है: बरामदगी गवाह वस्तु और मुहर की पहचान करता है, जांच अधिकारी जब्ती और अभिरक्षा समझाता है, और इलेक्ट्रॉनिक अभिलेखों के लिए प्रमाणपत्र हस्ताक्षरकर्ता या विशेषज्ञ डिवाइस और अखंडता समझाता है। बचाव पक्ष की जिरह पहचान, मुहर स्थिति, अभिरक्षा कमियों, हैश अंतर और अनुपस्थित प्रमाणपत्रों की परख करती है।",
    "practicalRecordEn": "Witness Depositions, Exhibit Marking on the Article, Recovery Witness Identification, Electronic Record Certificate Signatory, Cross-Examination Notes.",
    "practicalRecordPa": "ਗਵਾਹਾਂ ਦੀਆਂ ਗਵਾਹੀਆਂ, ਵਸਤੂ ਉੱਤੇ ਪ੍ਰਦਰਸ਼ਨੀ ਨਿਸ਼ਾਨ, ਬਰਾਮਦਗੀ ਗਵਾਹ ਦੀ ਪਛਾਣ, ਇਲੈਕਟ੍ਰਾਨਿਕ ਰਿਕਾਰਡ ਸਰਟੀਫਿਕੇਟ ਉੱਤੇ ਦਸਤਖਤ ਕਰਨ ਵਾਲਾ ਅਤੇ ਜਿਰ੍ਹਾ ਨੋਟ।",
    "practicalRecordHi": "गवाहों के बयान, वस्तु पर प्रदर्श अंकन, बरामदगी गवाह की पहचान, इलेक्ट्रॉनिक अभिलेख प्रमाणपत्र हस्ताक्षरकर्ता एवं जिरह नोट।",
    "checklistEn": [
      "Identify which witness proves each exhibit.",
      "Check the recovery witness identifies the article and seal.",
      "For electronic records, check who proves the certificate.",
      "Prepare cross-examination on custody gaps and integrity."
    ],
    "checklistPa": [
      "ਪਛਾਣੋ ਕਿ ਕਿਹੜਾ ਗਵਾਹ ਹਰ ਪ੍ਰਦਰਸ਼ਨੀ ਨੂੰ ਸਾਬਤ ਕਰਦਾ ਹੈ।",
      "ਜਾਂਚੋ ਕਿ ਬਰਾਮਦਗੀ ਗਵਾਹ ਵਸਤੂ ਅਤੇ ਮੋਹਰ ਦੀ ਪਛਾਣ ਕਰਦਾ ਹੈ।",
      "ਇਲੈਕਟ੍ਰਾਨਿਕ ਰਿਕਾਰਡਾਂ ਲਈ ਜਾਂਚੋ ਕਿ ਸਰਟੀਫਿਕੇਟ ਕੌਣ ਸਾਬਤ ਕਰਦਾ ਹੈ।",
      "ਹਿਰਾਸਤ ਦੀਆਂ ਕਮੀਆਂ ਅਤੇ ਅਖੰਡਤਾ ਉੱਤੇ ਜਿਰ੍ਹਾ ਤਿਆਰ ਕਰੋ।"
    ],
    "checklistHi": [
      "पहचानें कि कौन सा गवाह हर प्रदर्श को सिद्ध करता है।",
      "जांचें कि बरामदगी गवाह वस्तु और मुहर की पहचान करता है।",
      "इलेक्ट्रॉनिक अभिलेखों के लिए जांचें कि प्रमाणपत्र कौन सिद्ध करता है।",
      "अभिरक्षा कमियों और अखंडता पर जिरह तैयार करें।"
    ],
    "syntheticFileExcerpt": {
      "syntheticMarker": "FICTIONAL CASE FILE · SYNTH-P14-2026-014 (EDUCATIONAL ONLY)",
      "policeStation": "PS Sunam City, District Sangrur (Synthetic Training Record)",
      "courtForum": "SDJM Sunam / Sessions Judge Sangrur (Synthetic Training Record)",
      "documentTitleEn": "Synthetic Exhibit File Note — Stage 07",
      "documentTitlePa": "ਕਾਲਪਨਿਕ ਪ੍ਰਦਰਸ਼ਨੀ ਫ਼ਾਈਲ ਨੋਟ — ਪੜਾਅ 07",
      "documentTitleHi": "काल्पनिक प्रदर्श फाइल नोट — चरण 07",
      "excerptEn": "[FICTIONAL] Before SDJM Sunam, recovery witness PW-2 (synthetic) identifies Ex. P-1 and Seal 'AK'; defence counsel notes that no certificate accompanies the CCTV copy Ex. P-3.",
      "excerptPa": "[ਕਾਲਪਨਿਕ] ਸਿਖਲਾਈ ਰਿਕਾਰਡ: ਮੁਕੱਦਮੇ ਵਿੱਚ ਪ੍ਰਦਰਸ਼ਨੀਆਂ ਨੂੰ ਸਾਬਤ ਕਰਨਾ. ਅਸਲ ਧਿਰਾਂ ਜਾਂ ਮੁਕੱਦਮਿਆਂ ਨਾਲ ਕੋਈ ਸੰਬੰਧ ਨਹੀਂ।",
      "excerptHi": "[काल्पनिक] प्रशिक्षण रिकॉर्ड: विचारण में प्रदर्शों को सिद्ध करना. वास्तविक पक्षों या मामलों से कोई संबंध नहीं।"
    },
    "officialSourceLocator": {
      "actTitle": "Bharatiya Sakshya Adhiniyam, 2023",
      "sectionLocator": "Trial proof of exhibits (pending legal review)",
      "officialSourceUrl": "https://www.indiacode.nic.in/",
      "officialDomain": "indiacode.nic.in",
      "fourPartStatus": "pending_sole_owner_4_part_verification",
      "note": "Official URL is a locator only; Sole-Owner 4-part verification is required before live legal reliance. Provision marked for legal review."
    },
    "editorialStage": "draft",
    "precedentTreatmentStatus": "unverified",
    "filingReady": false
  }
];

export interface Phase14CustodyEvent {
  date: string;
  eventEn: string;
  custodianEn: string | null;
  sealImpression: string | null;
  hashValue?: string | null;
  certificatePresent?: boolean | null;
}

export interface Phase14ExhibitRegisterEntry {
  id: string;
  syntheticMarker: string;
  kind: 'physical' | 'electronic';
  exhibitMark: string;
  descriptionEn: string;
  descriptionPa: string;
  descriptionHi: string;
  malkhanaEntry: string;
  custodyEvents: Phase14CustodyEvent[];
  filingReady: false;
}

const SYN = 'FICTIONAL · SYNTH-P14-2026-014';

export const PHASE14_EXHIBIT_REGISTER: readonly Phase14ExhibitRegisterEntry[] = [
  {
    id: 'SYNTH-P14-EX-01',
    syntheticMarker: SYN,
    kind: 'physical',
    exhibitMark: 'Ex. P-1',
    descriptionEn: 'Sealed cloth parcel containing a synthetic knife recovered on 03.10.2026.',
    descriptionPa: '03.10.2026 ਨੂੰ ਬਰਾਮਦ ਕੀਤਾ ਸੀਲਬੰਦ ਕੱਪੜੇ ਦਾ ਪਾਰਸਲ ਜਿਸ ਵਿੱਚ ਕਾਲਪਨਿਕ ਚਾਕੂ ਹੈ।',
    descriptionHi: '03.10.2026 को बरामद सीलबंद कपड़े का पार्सल जिसमें काल्पनिक चाकू है।',
    malkhanaEntry: 'M-114 (synthetic)',
    custodyEvents: [
      { date: '2026-10-03', eventEn: 'Seized and sealed at spot', custodianEn: 'Investigating Officer (synthetic)', sealImpression: 'AK' },
      { date: '2026-10-03', eventEn: 'Deposited in malkhana', custodianEn: 'Malkhana Moharrir (synthetic)', sealImpression: 'AK' },
      { date: '2026-10-06', eventEn: 'Sent to forensic laboratory', custodianEn: 'Escort constable (synthetic)', sealImpression: 'AK' },
      { date: '2026-10-21', eventEn: 'Returned sealed from laboratory', custodianEn: 'Malkhana Moharrir (synthetic)', sealImpression: 'AK' },
      { date: '2026-11-10', eventEn: 'Produced in court and marked Ex. P-1', custodianEn: 'Ahlmad (synthetic)', sealImpression: 'AK' },
    ],
    filingReady: false,
  },
  {
    id: 'SYNTH-P14-EX-02',
    syntheticMarker: SYN,
    kind: 'electronic',
    exhibitMark: 'Ex. P-2',
    descriptionEn: 'Mobile phone seized on 04.10.2026 and sent for forensic extraction.',
    descriptionPa: '04.10.2026 ਨੂੰ ਜ਼ਬਤ ਕੀਤਾ ਮੋਬਾਈਲ ਫ਼ੋਨ ਜੋ ਫੋਰੈਂਸਿਕ ਨਿਕਾਸੀ ਲਈ ਭੇਜਿਆ ਗਿਆ।',
    descriptionHi: '04.10.2026 को जब्त मोबाइल फोन जो फोरेंसिक निष्कर्षण हेतु भेजा गया।',
    malkhanaEntry: 'M-117 (synthetic)',
    custodyEvents: [
      { date: '2026-10-04', eventEn: 'Seized and sealed; no hash recorded', custodianEn: 'Investigating Officer (synthetic)', sealImpression: 'AK', hashValue: null },
      { date: '2026-10-04', eventEn: 'Deposited in malkhana', custodianEn: 'Malkhana Moharrir (synthetic)', sealImpression: 'AK' },
      { date: '2026-10-07', eventEn: 'Sent to forensic laboratory', custodianEn: null, sealImpression: 'AK' },
      { date: '2026-10-15', eventEn: 'Returned from laboratory with different seal', custodianEn: 'Malkhana Moharrir (synthetic)', sealImpression: 'RS' },
      { date: '2026-11-10', eventEn: 'Produced in court without certificate', custodianEn: 'Ahlmad (synthetic)', sealImpression: 'RS', certificatePresent: false },
    ],
    filingReady: false,
  },
  {
    id: 'SYNTH-P14-EX-03',
    syntheticMarker: SYN,
    kind: 'electronic',
    exhibitMark: 'Ex. P-3',
    descriptionEn: 'CCTV footage copied from a shop DVR in Sunam onto a pen drive on 05.10.2026.',
    descriptionPa: '05.10.2026 ਨੂੰ ਸੁਨਾਮ ਦੀ ਇੱਕ ਦੁਕਾਨ ਦੇ DVR ਤੋਂ ਪੈੱਨ ਡਰਾਈਵ ਉੱਤੇ ਕਾਪੀ ਕੀਤੀ ਸੀਸੀਟੀਵੀ ਫੁਟੇਜ।',
    descriptionHi: '05.10.2026 को सुनाम की एक दुकान के DVR से पेन ड्राइव पर कॉपी की गई सीसीटीवी फुटेज।',
    malkhanaEntry: 'M-119 (synthetic)',
    custodyEvents: [
      { date: '2026-10-05', eventEn: 'Copied onto pen drive; hash recorded', custodianEn: 'Investigating constable (synthetic)', sealImpression: 'AK', hashValue: 'synthetic-hash-recorded-at-copy' },
      { date: '2026-10-22', eventEn: 'Laboratory reports different hash', custodianEn: 'Forensic laboratory (synthetic)', sealImpression: 'AK', hashValue: 'synthetic-hash-laboratory' },
      { date: '2026-11-10', eventEn: 'Produced in court without certificate', custodianEn: 'Ahlmad (synthetic)', sealImpression: 'AK', certificatePresent: false },
    ],
    filingReady: false,
  },
  {
    id: 'SYNTH-P14-EX-04',
    syntheticMarker: SYN,
    kind: 'electronic',
    exhibitMark: 'Ex. P-4',
    descriptionEn: 'Call detail record for 01–05.10.2026 supplied by the service provider.',
    descriptionPa: 'ਸੇਵਾ ਪ੍ਰਦਾਤਾ ਵੱਲੋਂ ਦਿੱਤਾ 01–05.10.2026 ਦਾ ਕਾਲ ਵੇਰਵਾ ਰਿਕਾਰਡ।',
    descriptionHi: 'सेवा प्रदाता द्वारा दिया गया 01–05.10.2026 का कॉल विवरण रिकॉर्ड।',
    malkhanaEntry: 'M-121 (synthetic)',
    custodyEvents: [
      { date: '2026-10-09', eventEn: 'CDR received with covering letter', custodianEn: 'Investigating Officer (synthetic)', sealImpression: null },
      { date: '2026-11-10', eventEn: 'Produced in court; certificate unsigned', custodianEn: 'Ahlmad (synthetic)', sealImpression: null, certificatePresent: false },
    ],
    filingReady: false,
  },
];

export interface Phase14StatutoryCrosswalkRow {
  id: string;
  topic: string;
  currentProvision: string;
  formerProvision: string;
  correspondenceCategory: StatutoryCorrespondenceCategory;
  practicalDifferenceEn: string;
  practicalDifferencePa: string;
  practicalDifferenceHi: string;
  legalReviewRequired: boolean;
}

export const PHASE14_STATUTORY_CROSSWALK: readonly Phase14StatutoryCrosswalkRow[] = [
  {
    id: 'p14-cw-certificate',
    topic: 'Certificate for Electronic Records',
    currentProvision: 'BSA 2023 s. 63',
    formerProvision: 'IEA 1872 s. 65B',
    correspondenceCategory: 'partial_correspondence',
    practicalDifferenceEn: 'The certificate requirement for computer output continues, with schedule-based particulars in BSA; the extent of the change is pending legal review.',
    practicalDifferencePa: 'ਕੰਪਿਊਟਰ ਆਊਟਪੁੱਟ ਲਈ ਸਰਟੀਫਿਕੇਟ ਦੀ ਲੋੜ ਜਾਰੀ ਹੈ, BSA ਵਿੱਚ ਸ਼ਡਿਊਲ-ਅਧਾਰਿਤ ਵੇਰਵਿਆਂ ਨਾਲ; ਬਦਲਾਅ ਦੀ ਹੱਦ ਦੀ ਕਾਨੂੰਨੀ ਸਮੀਖਿਆ ਬਾਕੀ ਹੈ।',
    practicalDifferenceHi: 'कंप्यूटर आउटपुट के लिए प्रमाणपत्र की आवश्यकता जारी है, BSA में अनुसूची-आधारित विवरणों के साथ; परिवर्तन की सीमा की विधिक समीक्षा शेष है।',
    legalReviewRequired: true,
  },
  {
    id: 'p14-cw-av-search',
    topic: 'Audio-Video Recording of Search and Seizure',
    currentProvision: 'BNSS 2023 s. 105',
    formerProvision: 'No corresponding CrPC 1973 requirement (pending legal review)',
    correspondenceCategory: 'newly_introduced',
    practicalDifferenceEn: 'Search and seizure is to be audio-video recorded and forwarded to the Magistrate; check the recording and its hash for exhibit integrity.',
    practicalDifferencePa: 'ਤਲਾਸ਼ੀ ਅਤੇ ਜ਼ਬਤੀ ਦੀ ਆਡੀਓ-ਵੀਡੀਓ ਰਿਕਾਰਡਿੰਗ ਕਰਕੇ ਮੈਜਿਸਟ੍ਰੇਟ ਨੂੰ ਭੇਜਣੀ ਹੈ; ਪ੍ਰਦਰਸ਼ਨੀ ਦੀ ਅਖੰਡਤਾ ਲਈ ਰਿਕਾਰਡਿੰਗ ਅਤੇ ਉਸ ਦਾ ਹੈਸ਼ ਜਾਂਚੋ।',
    practicalDifferenceHi: 'तलाशी और जब्ती की ऑडियो-वीडियो रिकॉर्डिंग कर मजिस्ट्रेट को भेजनी है; प्रदर्श की अखंडता हेतु रिकॉर्डिंग और उसका हैश जांचें।',
    legalReviewRequired: true,
  },
  {
    id: 'p14-cw-hash',
    topic: 'Hash Value Particulars for Electronic Records',
    currentProvision: 'Hash particulars in the BSA 2023 s. 63 certificate schedule (pending legal review)',
    formerProvision: 'No express hash particular in IEA 1872 s. 65B (pending legal review)',
    correspondenceCategory: 'newly_introduced',
    practicalDifferenceEn: 'Recording the hash value and algorithm helps show the electronic record is unchanged; exact schedule wording is pending legal review.',
    practicalDifferencePa: 'ਹੈਸ਼ ਵੈਲਯੂ ਅਤੇ ਐਲਗੋਰਿਦਮ ਦਰਜ ਕਰਨਾ ਇਹ ਦਿਖਾਉਣ ਵਿੱਚ ਮਦਦ ਕਰਦਾ ਹੈ ਕਿ ਇਲੈਕਟ੍ਰਾਨਿਕ ਰਿਕਾਰਡ ਨਹੀਂ ਬਦਲਿਆ; ਸ਼ਡਿਊਲ ਦੇ ਸਹੀ ਸ਼ਬਦਾਂ ਦੀ ਕਾਨੂੰਨੀ ਸਮੀਖਿਆ ਬਾਕੀ ਹੈ।',
    practicalDifferenceHi: 'हैश वैल्यू और एल्गोरिद्म दर्ज करना यह दिखाने में मदद करता है कि इलेक्ट्रॉनिक अभिलेख नहीं बदला; अनुसूची के सटीक शब्दों की विधिक समीक्षा शेष है।',
    legalReviewRequired: true,
  },
  {
    id: 'p14-cw-malkhana',
    topic: 'Malkhana Custody Register for Seized Property',
    currentProvision: 'Continuing malkhana / case-property register practice (pending legal review)',
    formerProvision: 'Earlier malkhana / case-property register practice (pending legal review)',
    correspondenceCategory: 'equivalent',
    practicalDifferenceEn: 'Deposit and movement of seized property continues to be recorded in the malkhana register; statutory basis pending legal review.',
    practicalDifferencePa: 'ਜ਼ਬਤ ਕੀਤੀ ਜਾਇਦਾਦ ਦਾ ਜਮ੍ਹਾਂ ਹੋਣਾ ਅਤੇ ਹਿਲਜੁਲ ਮਾਲਖਾਨਾ ਰਜਿਸਟਰ ਵਿੱਚ ਦਰਜ ਹੁੰਦੀ ਰਹਿੰਦੀ ਹੈ; ਕਾਨੂੰਨੀ ਆਧਾਰ ਦੀ ਸਮੀਖਿਆ ਬਾਕੀ ਹੈ।',
    practicalDifferenceHi: 'जब्त संपत्ति का जमा होना और गतिविधि मालखाना रजिस्टर में दर्ज होती रहती है; विधिक आधार की समीक्षा शेष है।',
    legalReviewRequired: true,
  },
  {
    id: 'p14-cw-iea-repeal',
    topic: 'Repeal of the Indian Evidence Act, 1872',
    currentProvision: 'Bharatiya Sakshya Adhiniyam, 2023 (in force from 01 July 2024)',
    formerProvision: 'Indian Evidence Act, 1872 (repealed, subject to transitional provisions)',
    correspondenceCategory: 'repealed',
    practicalDifferenceEn: 'The IEA 1872 stands repealed and replaced by BSA 2023; which law governs a pending matter depends on transitional provisions (pending legal review).',
    practicalDifferencePa: 'IEA 1872 ਰੱਦ ਹੋ ਕੇ BSA 2023 ਨਾਲ ਬਦਲੀ ਗਈ ਹੈ; ਲੰਬਿਤ ਮਾਮਲੇ ਉੱਤੇ ਕਿਹੜਾ ਕਾਨੂੰਨ ਲਾਗੂ ਹੁੰਦਾ ਹੈ, ਇਹ ਸੰਕ੍ਰਮਣ ਵਿਵਸਥਾਵਾਂ ਉੱਤੇ ਨਿਰਭਰ ਹੈ (ਕਾਨੂੰਨੀ ਸਮੀਖਿਆ ਬਾਕੀ)।',
    practicalDifferenceHi: 'IEA 1872 निरस्त होकर BSA 2023 से प्रतिस्थापित हुई है; लंबित मामले पर कौन सा कानून लागू होगा, यह संक्रमण प्रावधानों पर निर्भर है (विधिक समीक्षा शेष)।',
    legalReviewRequired: true,
  },
];

export interface Phase14AssessmentOption {
  id: 'a' | 'b' | 'c' | 'd';
  labelEn: string;
  labelPa: string;
  labelHi: string;
}

export interface Phase14AssessmentQuestion {
  id: string;
  stageId: string;
  promptEn: string;
  promptPa: string;
  promptHi: string;
  options: Phase14AssessmentOption[];
  correctOptionId: 'a' | 'b' | 'c' | 'd';
  rationaleEn: string;
  rationalePa: string;
  rationaleHi: string;
  statutoryRef: string;
}

const opt = (id: 'a' | 'b' | 'c' | 'd', en: string, pa: string, hi: string): Phase14AssessmentOption => ({ id, labelEn: en, labelPa: pa, labelHi: hi });

export const PHASE14_ASSESSMENT_QUESTIONS: readonly Phase14AssessmentQuestion[] = [
  {
    id: 'p14-q1-seal',
    stageId: 'p14-stage-1-seizure-sealing',
    promptEn: 'Which detail in a recovery memo best helps show that a seized article was not tampered with later?',
    promptPa: 'ਬਰਾਮਦਗੀ ਮੀਮੋ ਵਿੱਚ ਕਿਹੜਾ ਵੇਰਵਾ ਸਭ ਤੋਂ ਵਧੀਆ ਦਿਖਾਉਂਦਾ ਹੈ ਕਿ ਜ਼ਬਤ ਕੀਤੀ ਵਸਤੂ ਨਾਲ ਬਾਅਦ ਵਿੱਚ ਛੇੜਛਾੜ ਨਹੀਂ ਹੋਈ?',
    promptHi: 'बरामदगी मेमो में कौन सा विवरण सबसे अच्छी तरह दिखाता है कि जब्त वस्तु के साथ बाद में छेड़छाड़ नहीं हुई?',
    options: [
      opt('a', 'The colour of the police vehicle', 'ਪੁਲਿਸ ਵਾਹਨ ਦਾ ਰੰਗ', 'पुलिस वाहन का रंग'),
      opt('b', 'The seal impression and sealing details on the parcel', 'ਪਾਰਸਲ ਉੱਤੇ ਮੋਹਰ ਦਾ ਨਮੂਨਾ ਅਤੇ ਸੀਲਬੰਦੀ ਦੇ ਵੇਰਵੇ', 'पार्सल पर मुहर का नमूना एवं सीलबंदी के विवरण'),
      opt('c', 'The weather on the day of seizure', 'ਜ਼ਬਤੀ ਵਾਲੇ ਦਿਨ ਦਾ ਮੌਸਮ', 'जब्ती वाले दिन का मौसम'),
      opt('d', 'The number of pages in the FIR', 'ਐਫ.ਆਈ.ਆਰ. ਦੇ ਪੰਨਿਆਂ ਦੀ ਗਿਣਤੀ', 'एफआईआर के पृष्ठों की संख्या'),
    ],
    correctOptionId: 'b',
    rationaleEn: 'The seal impression and sealing details allow later comparison of the parcel condition through the custody chain.',
    rationalePa: 'ਮੋਹਰ ਦਾ ਨਮੂਨਾ ਅਤੇ ਸੀਲਬੰਦੀ ਦੇ ਵੇਰਵੇ ਹਿਰਾਸਤ ਦੀ ਲੜੀ ਦੌਰਾਨ ਪਾਰਸਲ ਦੀ ਹਾਲਤ ਦੀ ਬਾਅਦ ਦੀ ਤੁਲਨਾ ਦੀ ਇਜਾਜ਼ਤ ਦਿੰਦੇ ਹਨ।',
    rationaleHi: 'मुहर का नमूना एवं सीलबंदी विवरण अभिरक्षा श्रृंखला में पार्सल की स्थिति की बाद की तुलना संभव बनाते हैं।',
    statutoryRef: 'Seizure and sealing practice (pending legal review)',
  },
  {
    id: 'p14-q2-register',
    stageId: 'p14-stage-2-exhibit-marking-register',
    promptEn: 'Where is the deposit and movement of seized case property at the police station recorded?',
    promptPa: 'ਥਾਣੇ ਵਿੱਚ ਜ਼ਬਤ ਕੀਤੀ ਕੇਸ ਜਾਇਦਾਦ ਦਾ ਜਮ੍ਹਾਂ ਹੋਣਾ ਅਤੇ ਹਿਲਜੁਲ ਕਿੱਥੇ ਦਰਜ ਹੁੰਦੀ ਹੈ?',
    promptHi: 'थाने में जब्त केस संपत्ति का जमा होना और गतिविधि कहाँ दर्ज होती है?',
    options: [
      opt('a', 'Malkhana register', 'ਮਾਲਖਾਨਾ ਰਜਿਸਟਰ', 'मालखाना रजिस्टर'),
      opt('b', 'Cause list', 'ਕਾਜ਼ ਲਿਸਟ', 'कॉज़ लिस्ट'),
      opt('c', 'Bail bond register', 'ਜ਼ਮਾਨਤਨਾਮਾ ਰਜਿਸਟਰ', 'जमानतनामा रजिस्टर'),
      opt('d', 'Vakalatnama', 'ਵਕਾਲਤਨਾਮਾ', 'वकालतनामा'),
    ],
    correctOptionId: 'a',
    rationaleEn: 'The malkhana is the police storeroom; its register records deposit and movement of case property.',
    rationalePa: 'ਮਾਲਖਾਨਾ ਪੁਲਿਸ ਸਟੋਰ ਹੈ; ਇਸ ਦਾ ਰਜਿਸਟਰ ਕੇਸ ਜਾਇਦਾਦ ਦੇ ਜਮ੍ਹਾਂ ਹੋਣ ਅਤੇ ਹਿਲਜੁਲ ਨੂੰ ਦਰਜ ਕਰਦਾ ਹੈ।',
    rationaleHi: 'मालखाना पुलिस स्टोर है; इसका रजिस्टर केस संपत्ति के जमा होने और गतिविधि को दर्ज करता है।',
    statutoryRef: 'Malkhana register practice (pending legal review)',
  },
  {
    id: 'p14-q3-hash',
    stageId: 'p14-stage-4-hash-integrity',
    promptEn: 'What does a mismatch between the hash recorded at copying and the hash computed later indicate?',
    promptPa: 'ਕਾਪੀ ਕਰਨ ਵੇਲੇ ਦਰਜ ਹੈਸ਼ ਅਤੇ ਬਾਅਦ ਵਿੱਚ ਗਿਣੇ ਹੈਸ਼ ਵਿਚਕਾਰ ਅੰਤਰ ਕੀ ਦਰਸਾਉਂਦਾ ਹੈ?',
    promptHi: 'कॉपी करते समय दर्ज हैश और बाद में निकाले गए हैश के बीच अंतर क्या दर्शाता है?',
    options: [
      opt('a', 'The file is certainly authentic', 'ਫ਼ਾਈਲ ਪੱਕੀ ਤੌਰ ਉੱਤੇ ਅਸਲੀ ਹੈ', 'फाइल निश्चित रूप से असली है'),
      opt('b', 'The certificate is automatically valid', 'ਸਰਟੀਫਿਕੇਟ ਆਪਣੇ ਆਪ ਵੈਧ ਹੈ', 'प्रमाणपत्र स्वतः वैध है'),
      opt('c', 'The file content differs and the difference must be explained', 'ਫ਼ਾਈਲ ਦੀ ਸਮੱਗਰੀ ਵੱਖਰੀ ਹੈ ਅਤੇ ਅੰਤਰ ਦੀ ਵਿਆਖਿਆ ਜ਼ਰੂਰੀ ਹੈ', 'फाइल की सामग्री अलग है और अंतर की व्याख्या आवश्यक है'),
      opt('d', 'The exhibit is automatically excluded', 'ਪ੍ਰਦਰਸ਼ਨੀ ਆਪਣੇ ਆਪ ਖਾਰਜ ਹੋ ਜਾਂਦੀ ਹੈ', 'प्रदर्श स्वतः अस्वीकृत हो जाता है'),
    ],
    correctOptionId: 'c',
    rationaleEn: 'A hash is a digital fingerprint; a mismatch shows the data differs and calls for explanation.',
    rationalePa: 'ਹੈਸ਼ ਇੱਕ ਡਿਜੀਟਲ ਫਿੰਗਰਪ੍ਰਿੰਟ ਹੈ; ਅੰਤਰ ਦਿਖਾਉਂਦਾ ਹੈ ਕਿ ਡਾਟਾ ਵੱਖਰਾ ਹੈ ਅਤੇ ਵਿਆਖਿਆ ਮੰਗਦਾ ਹੈ।',
    rationaleHi: 'हैश एक डिजिटल फिंगरप्रिंट है; अंतर दिखाता है कि डेटा अलग है और व्याख्या मांगता है।',
    statutoryRef: 'Hash integrity practice (pending legal review)',
  },
  {
    id: 'p14-q4-certificate',
    stageId: 'p14-stage-5-electronic-record-certificate',
    promptEn: 'Which BSA 2023 provision corresponds to the former IEA 1872 s. 65B certificate for electronic records?',
    promptPa: 'ਇਲੈਕਟ੍ਰਾਨਿਕ ਰਿਕਾਰਡਾਂ ਲਈ ਪਹਿਲਾਂ ਦੀ IEA 1872 ਧਾਰਾ 65B ਸਰਟੀਫਿਕੇਟ ਨਾਲ BSA 2023 ਦੀ ਕਿਹੜੀ ਧਾਰਾ ਮੇਲ ਖਾਂਦੀ ਹੈ?',
    promptHi: 'इलेक्ट्रॉनिक अभिलेखों के लिए पूर्व IEA 1872 धारा 65B प्रमाणपत्र से BSA 2023 का कौन सा प्रावधान मेल खाता है?',
    options: [
      opt('a', 'BSA 2023 s. 63', 'BSA 2023 ਧਾਰਾ 63', 'BSA 2023 धारा 63'),
      opt('b', 'BNSS 2023 s. 187', 'BNSS 2023 ਧਾਰਾ 187', 'BNSS 2023 धारा 187'),
      opt('c', 'BNSS 2023 s. 482', 'BNSS 2023 ਧਾਰਾ 482', 'BNSS 2023 धारा 482'),
      opt('d', 'BNS 2023 s. 103', 'BNS 2023 ਧਾਰਾ 103', 'BNS 2023 धारा 103'),
    ],
    correctOptionId: 'a',
    rationaleEn: 'BSA s. 63 is the successor provision to IEA s. 65B for the electronic-record certificate (correspondence pending legal review).',
    rationalePa: 'ਇਲੈਕਟ੍ਰਾਨਿਕ ਰਿਕਾਰਡ ਸਰਟੀਫਿਕੇਟ ਲਈ BSA ਧਾਰਾ 63, IEA ਧਾਰਾ 65B ਦੀ ਉੱਤਰਾਧਿਕਾਰੀ ਵਿਵਸਥਾ ਹੈ (ਤੁਲਨਾ ਦੀ ਕਾਨੂੰਨੀ ਸਮੀਖਿਆ ਬਾਕੀ)।',
    rationaleHi: 'इलेक्ट्रॉनिक अभिलेख प्रमाणपत्र हेतु BSA धारा 63, IEA धारा 65B का उत्तराधिकारी प्रावधान है (तुलना की विधिक समीक्षा शेष)।',
    statutoryRef: 'BSA 2023 s. 63 / IEA 1872 s. 65B (pending legal review)',
  },
  {
    id: 'p14-q5-chain',
    stageId: 'p14-stage-6-chain-of-custody-gaps',
    promptEn: 'Which of these is a chain-of-custody gap for an electronic exhibit?',
    promptPa: 'ਇਹਨਾਂ ਵਿੱਚੋਂ ਕਿਹੜੀ ਇਲੈਕਟ੍ਰਾਨਿਕ ਪ੍ਰਦਰਸ਼ਨੀ ਲਈ ਹਿਰਾਸਤ ਦੀ ਲੜੀ ਵਿੱਚ ਕਮੀ ਹੈ?',
    promptHi: 'इनमें से कौन सी इलेक्ट्रॉनिक प्रदर्श के लिए अभिरक्षा श्रृंखला में कमी है?',
    options: [
      opt('a', 'Every custodian is named in date order', 'ਹਰ ਰੱਖਿਅਕ ਦਾ ਨਾਮ ਮਿਤੀ ਕ੍ਰਮ ਵਿੱਚ ਹੈ', 'हर अभिरक्षक का नाम तिथि क्रम में है'),
      opt('b', 'Seal impressions match at every handover', 'ਹਰ ਸੌਂਪਣ ਵੇਲੇ ਮੋਹਰ ਦੇ ਨਮੂਨੇ ਮਿਲਦੇ ਹਨ', 'हर सुपुर्दगी पर मुहर के नमूने मिलते हैं'),
      opt('c', 'Hash values match across seizure and laboratory', 'ਜ਼ਬਤੀ ਅਤੇ ਲੈਬ ਵਿੱਚ ਹੈਸ਼ ਵੈਲਯੂ ਮਿਲਦੀਆਂ ਹਨ', 'जब्ती और प्रयोगशाला में हैश वैल्यू मिलती हैं'),
      opt('d', 'A period with no record of where the exhibit was kept', 'ਇੱਕ ਮਿਆਦ ਜਿਸ ਵਿੱਚ ਪ੍ਰਦਰਸ਼ਨੀ ਕਿੱਥੇ ਰੱਖੀ ਗਈ, ਇਸ ਦਾ ਕੋਈ ਰਿਕਾਰਡ ਨਹੀਂ', 'एक अवधि जिसमें प्रदर्श कहाँ रखा गया, इसका कोई रिकॉर्ड नहीं'),
    ],
    correctOptionId: 'd',
    rationaleEn: 'An unrecorded period breaks the documented chain of custody and must be explained.',
    rationalePa: 'ਬਿਨਾਂ ਰਿਕਾਰਡ ਵਾਲੀ ਮਿਆਦ ਦਰਜ ਹਿਰਾਸਤ ਦੀ ਲੜੀ ਨੂੰ ਤੋੜਦੀ ਹੈ ਅਤੇ ਇਸ ਦੀ ਵਿਆਖਿਆ ਜ਼ਰੂਰੀ ਹੈ।',
    rationaleHi: 'बिना रिकॉर्ड वाली अवधि दर्ज अभिरक्षा श्रृंखला को तोड़ती है और इसकी व्याख्या आवश्यक है।',
    statutoryRef: 'Chain-of-custody practice (pending legal review)',
  },
];

export interface Phase14AssessmentFeedback {
  questionId: string;
  selectedOptionId: string | null;
  correctOptionId: string;
  isCorrect: boolean;
  statutoryRef: string;
  rationaleEn: string;
  rationalePa: string;
  rationaleHi: string;
}

export interface Phase14AssessmentResult {
  score: number;
  total: number;
  percentage: number;
  masteryBand: 'proficient' | 'developing' | 'needs_review';
  feedback: Phase14AssessmentFeedback[];
  filingReady: false;
  requiresAdvocateVerification: true;
  externalPaidAiEnabled: false;
  paymentsEnabled: false;
  realClientDataProcessingEnabled: false;
}

export function evaluatePhase14Assessment(answers: Record<string, string | undefined>): Phase14AssessmentResult {
  let score = 0;
  const feedback: Phase14AssessmentFeedback[] = PHASE14_ASSESSMENT_QUESTIONS.map((q) => {
    const selected = answers[q.id] ?? null;
    const isCorrect = selected === q.correctOptionId;
    if (isCorrect) score += 1;
    return {
      questionId: q.id,
      selectedOptionId: selected,
      correctOptionId: q.correctOptionId,
      isCorrect,
      statutoryRef: q.statutoryRef,
      rationaleEn: q.rationaleEn,
      rationalePa: q.rationalePa,
      rationaleHi: q.rationaleHi,
    };
  });
  const total = PHASE14_ASSESSMENT_QUESTIONS.length;
  const percentage = Math.round((score / total) * 100);
  const masteryBand: Phase14AssessmentResult['masteryBand'] =
    percentage >= 80 ? 'proficient' : percentage >= 40 ? 'developing' : 'needs_review';
  return {
    score,
    total,
    percentage,
    masteryBand,
    feedback,
    filingReady: false,
    requiresAdvocateVerification: true,
    externalPaidAiEnabled: false,
    paymentsEnabled: false,
    realClientDataProcessingEnabled: false,
  };
}

// ---------------------------------------------------------------------------
// Hash integrity checker (pure, deterministic, no network)
// ---------------------------------------------------------------------------

const HASH_LENGTHS: Record<string, number> = { 'SHA-256': 64, 'SHA-1': 40, 'SHA-512': 128 };

export interface Phase14HashCheckInput {
  algorithm?: unknown;
  recordedHash?: unknown;
  currentHash?: unknown;
}

export interface Phase14HashCheckResult {
  algorithm: string;
  recordedHash: string;
  currentHash: string;
  status: 'match' | 'mismatch';
  studyNoteEn: string;
  filingReady: false;
}

export type Phase14HashCheckOutcome =
  | { ok: true; httpStatus: 200; result: Phase14HashCheckResult }
  | { ok: false; httpStatus: 422; code: string; error: string };

export function checkPhase14HashIntegrity(input: Phase14HashCheckInput): Phase14HashCheckOutcome {
  const algorithm = typeof input.algorithm === 'string' ? input.algorithm.trim().toUpperCase() : '';
  const expected = HASH_LENGTHS[algorithm];
  if (!expected) {
    return { ok: false, httpStatus: 422, code: 'UNSUPPORTED_HASH_ALGORITHM', error: 'Supported algorithms: SHA-1, SHA-256, SHA-512.' };
  }
  const recorded = typeof input.recordedHash === 'string' ? input.recordedHash.trim().toLowerCase() : '';
  const current = typeof input.currentHash === 'string' ? input.currentHash.trim().toLowerCase() : '';
  // Literal anchored hex patterns (length fixed per supported algorithm; no dynamic RegExp construction).
  const hexByLength: Record<number, RegExp> = { 40: /^[0-9a-f]{40}$/, 64: /^[0-9a-f]{64}$/, 128: /^[0-9a-f]{128}$/ };
  const hex = hexByLength[expected];
  if (!hex.test(recorded) || !hex.test(current)) {
    return {
      ok: false,
      httpStatus: 422,
      code: 'MALFORMED_HASH_VALUE',
      error: `Both hash values must be ${expected} hexadecimal characters for ${algorithm}.`,
    };
  }
  const status = recorded === current ? 'match' : 'mismatch';
  return {
    ok: true,
    httpStatus: 200,
    result: {
      algorithm,
      recordedHash: recorded,
      currentHash: current,
      status,
      studyNoteEn:
        status === 'match'
          ? 'Hashes match: consistent with the file being unchanged. Integrity still depends on custody and the certificate.'
          : 'Hashes differ: the file content differs from the recorded copy. Seek an explanation; a mismatch is not automatic exclusion.',
      filingReady: false,
    },
  };
}

// ---------------------------------------------------------------------------
// Chain-of-custody gap analyser (synthetic register only)
// ---------------------------------------------------------------------------

export interface Phase14CustodyGap {
  code: 'SEAL_MISMATCH' | 'MISSING_CUSTODIAN' | 'HASH_NOT_RECORDED' | 'HASH_MISMATCH' | 'CERTIFICATE_MISSING' | 'UNEXPLAINED_DELAY';
  date: string;
  descriptionEn: string;
  descriptionPa: string;
  descriptionHi: string;
}

export interface Phase14ChainAnalysis {
  exhibitId: string;
  exhibitMark: string;
  kind: 'physical' | 'electronic';
  events: Phase14CustodyEvent[];
  gaps: Phase14CustodyGap[];
  integrityStatus: 'no_gaps_detected' | 'gaps_found';
  filingReady: false;
}

export type Phase14ChainAnalysisOutcome =
  | { ok: true; httpStatus: 200; analysis: Phase14ChainAnalysis }
  | { ok: false; httpStatus: 422; code: string; error: string };

const DAY = 24 * 60 * 60 * 1000;

export function analyzePhase14ChainOfCustody(exhibitId: unknown): Phase14ChainAnalysisOutcome {
  const id = typeof exhibitId === 'string' ? exhibitId.trim() : '';
  const entry = PHASE14_EXHIBIT_REGISTER.find((e) => e.id === id);
  if (!entry) {
    return {
      ok: false,
      httpStatus: 422,
      code: 'UNKNOWN_SYNTHETIC_EXHIBIT',
      error: 'Only synthetic Phase 14 exhibit ids (SYNTH-P14-EX-..) can be analysed.',
    };
  }
  const gaps: Phase14CustodyGap[] = [];
  const events = entry.custodyEvents;
  const firstSeal = events.find((e) => e.sealImpression)?.sealImpression ?? null;
  let sawHash = false;
  let firstHash: string | null = null;
  events.forEach((ev, idx) => {
    if (firstSeal && ev.sealImpression && ev.sealImpression !== firstSeal) {
      gaps.push({
        code: 'SEAL_MISMATCH',
        date: ev.date,
        descriptionEn: `Seal impression "${ev.sealImpression}" differs from the seizure seal "${firstSeal}".`,
        descriptionPa: `ਮੋਹਰ ਦਾ ਨਮੂਨਾ "${ev.sealImpression}" ਜ਼ਬਤੀ ਦੀ ਮੋਹਰ "${firstSeal}" ਨਾਲੋਂ ਵੱਖਰਾ ਹੈ।`,
        descriptionHi: `मुहर का नमूना "${ev.sealImpression}" जब्ती की मुहर "${firstSeal}" से अलग है।`,
      });
    }
    if (!ev.custodianEn) {
      gaps.push({
        code: 'MISSING_CUSTODIAN',
        date: ev.date,
        descriptionEn: 'No custodian is recorded for this movement.',
        descriptionPa: 'ਇਸ ਹਿਲਜੁਲ ਲਈ ਕੋਈ ਰੱਖਿਅਕ ਦਰਜ ਨਹੀਂ ਹੈ।',
        descriptionHi: 'इस गतिविधि के लिए कोई अभिरक्षक दर्ज नहीं है।',
      });
    }
    if (entry.kind === 'electronic' && ev.hashValue) {
      if (!firstHash) firstHash = ev.hashValue;
      else if (ev.hashValue !== firstHash) {
        gaps.push({
          code: 'HASH_MISMATCH',
          date: ev.date,
          descriptionEn: 'Recorded hash differs from the earlier hash value.',
          descriptionPa: 'ਦਰਜ ਹੈਸ਼ ਪਹਿਲਾਂ ਦੀ ਹੈਸ਼ ਵੈਲਯੂ ਨਾਲੋਂ ਵੱਖਰਾ ਹੈ।',
          descriptionHi: 'दर्ज हैश पहले की हैश वैल्यू से अलग है।',
        });
      }
      sawHash = true;
    }
    if (ev.certificatePresent === false) {
      gaps.push({
        code: 'CERTIFICATE_MISSING',
        date: ev.date,
        descriptionEn: 'Electronic record produced without the required certificate (BSA s. 63 / former IEA s. 65B).',
        descriptionPa: 'ਇਲੈਕਟ੍ਰਾਨਿਕ ਰਿਕਾਰਡ ਲੋੜੀਂਦੇ ਸਰਟੀਫਿਕੇਟ (BSA ਧਾਰਾ 63 / ਪਹਿਲਾਂ IEA ਧਾਰਾ 65B) ਤੋਂ ਬਿਨਾਂ ਪੇਸ਼ ਕੀਤਾ ਗਿਆ।',
        descriptionHi: 'इलेक्ट्रॉनिक अभिलेख आवश्यक प्रमाणपत्र (BSA धारा 63 / पूर्व IEA धारा 65B) के बिना प्रस्तुत किया गया।',
      });
    }
    if (idx > 0) {
      const prev = events[idx - 1];
      const days = Math.round((Date.parse(ev.date) - Date.parse(prev.date)) / DAY);
      if (!ev.custodianEn || !prev.custodianEn ? days > 3 : false) {
        gaps.push({
          code: 'UNEXPLAINED_DELAY',
          date: ev.date,
          descriptionEn: `${days} days between recorded movements without a named custodian.`,
          descriptionPa: `ਦਰਜ ਹਿਲਜੁਲਾਂ ਵਿਚਕਾਰ ${days} ਦਿਨ ਬਿਨਾਂ ਨਾਮਜ਼ਦ ਰੱਖਿਅਕ ਦੇ।`,
          descriptionHi: `दर्ज गतिविधियों के बीच ${days} दिन बिना नामित अभिरक्षक के।`,
        });
      }
    }
  });
  if (entry.kind === 'electronic' && !sawHash) {
    gaps.push({
      code: 'HASH_NOT_RECORDED',
      date: events[0]?.date ?? '',
      descriptionEn: 'No hash value is recorded for this electronic exhibit.',
      descriptionPa: 'ਇਸ ਇਲੈਕਟ੍ਰਾਨਿਕ ਪ੍ਰਦਰਸ਼ਨੀ ਲਈ ਕੋਈ ਹੈਸ਼ ਵੈਲਯੂ ਦਰਜ ਨਹੀਂ ਹੈ।',
      descriptionHi: 'इस इलेक्ट्रॉनिक प्रदर्श के लिए कोई हैश वैल्यू दर्ज नहीं है।',
    });
  }
  return {
    ok: true,
    httpStatus: 200,
    analysis: {
      exhibitId: entry.id,
      exhibitMark: entry.exhibitMark,
      kind: entry.kind,
      events,
      gaps,
      integrityStatus: gaps.length ? 'gaps_found' : 'no_gaps_detected',
      filingReady: false,
    },
  };
}

// ---------------------------------------------------------------------------
// Study brief compiler
// ---------------------------------------------------------------------------

export interface CompilePhase14StudyBriefInput {
  stageIds: string[];
  exhibitIds?: string[];
  studyNote?: string;
  language?: 'en' | 'pa' | 'hi' | 'bilingual';
  filingReady?: boolean;
  persistClientNoteUnencrypted?: boolean;
}

export interface Phase14CompiledBrief {
  generatedAt: string;
  syntheticRecordId: string;
  language: 'en' | 'pa' | 'hi' | 'bilingual';
  filingReady: false;
  requiresAdvocateVerification: true;
  advocateVerificationBanner: string;
  stagesIncluded: Array<{
    id: string;
    stageNumber: number;
    titleEn: string;
    titlePa: string;
    titleHi: string;
    currentProvision: string;
    formerProvision: string;
    correspondenceCategory: StatutoryCorrespondenceCategory;
    legalReviewRequired: boolean;
    checklistEn: string[];
  }>;
  exhibitsIncluded: Array<{ id: string; exhibitMark: string; kind: string; descriptionEn: string }>;
  studyNote: string;
}

export type CompilePhase14StudyBriefResult =
  | { ok: true; httpStatus: 200; brief: Phase14CompiledBrief }
  | { ok: false; httpStatus: 422; code: string; error: string };

export function compilePhase14StudyBrief(input: CompilePhase14StudyBriefInput): CompilePhase14StudyBriefResult {
  if (input.filingReady === true) {
    return { ok: false, httpStatus: 422, code: 'FILING_READY_FORBIDDEN', error: 'Phase 14 study briefs can never be marked filingReady=true.' };
  }
  if (input.persistClientNoteUnencrypted === true) {
    return {
      ok: false,
      httpStatus: 422,
      code: 'UNENCRYPTED_CLIENT_STORAGE_FORBIDDEN',
      error: 'Confidential client notes must never be stored in unencrypted localStorage.',
    };
  }
  const cleanNote = typeof input.studyNote === 'string' ? input.studyNote.trim().slice(0, 1000) : '';
  if (cleanNote.length > 0) {
    const pii = detectConfidentialOrPiiContent(cleanNote);
    if (pii.hasConfidentialOrPii) {
      return { ok: false, httpStatus: 422, code: 'CONFIDENTIAL_OR_PII_BLOCKED', error: `Blocked confidential/PII study note: ${pii.reasons.join(' ')}` };
    }
  }
  const idSet = new Set(input.stageIds ?? []);
  const matched = EXHIBITS_EVIDENCE_JOURNEY_STAGES.filter((s) => idSet.has(s.id));
  if (matched.length === 0) {
    return { ok: false, httpStatus: 422, code: 'NO_VALID_STAGES_SELECTED', error: 'Select at least one valid Phase 14 Exhibits & Electronic Evidence stage.' };
  }
  const exSet = new Set(input.exhibitIds ?? []);
  const exhibits = PHASE14_EXHIBIT_REGISTER.filter((e) => exSet.has(e.id));
  const lang = input.language;
  return {
    ok: true,
    httpStatus: 200,
    brief: {
      generatedAt: new Date().toISOString(),
      syntheticRecordId: PHASE14_SYNTHETIC_RECORD_ID,
      language: lang === 'en' || lang === 'pa' || lang === 'hi' ? lang : 'bilingual',
      filingReady: false,
      requiresAdvocateVerification: true,
      advocateVerificationBanner: PHASE14_POLICY_LOCKS.advocateVerificationBanner,
      stagesIncluded: matched.map((s) => ({
        id: s.id,
        stageNumber: s.stageNumber,
        titleEn: s.titleEn,
        titlePa: s.titlePa,
        titleHi: s.titleHi,
        currentProvision: s.currentProvision,
        formerProvision: s.formerProvision,
        correspondenceCategory: s.correspondenceCategory,
        legalReviewRequired: s.legalReviewRequired,
        checklistEn: s.checklistEn,
      })),
      exhibitsIncluded: exhibits.map((e) => ({ id: e.id, exhibitMark: e.exhibitMark, kind: e.kind, descriptionEn: e.descriptionEn })),
      studyNote: cleanNote,
    },
  };
}

// ---------------------------------------------------------------------------
// Verification submission gate
// ---------------------------------------------------------------------------

export interface Phase14VerificationSubmissionInput {
  stageId: string;
  treatmentStatus?: string;
  filingReady?: boolean;
  officialUrlOnlyApproval?: boolean;
  officialSourceUrl?: string;
  persistClientNoteUnencrypted?: boolean;
  enableExternalPaidAi?: boolean;
  enableLivePayments?: boolean;
  enableRealClientData?: boolean;
  fourPartVerification?: FourPartVerificationRecord;
}

export type Phase14VerificationSubmissionResult =
  | { ok: true; httpStatus: 200; stageId: string; editorialStage: 'legal_review'; filingReady: false }
  | { ok: false; httpStatus: 422; code: string; error: string };

export function validatePhase14VerificationSubmission(
  input: Phase14VerificationSubmissionInput
): Phase14VerificationSubmissionResult {
  const stage = EXHIBITS_EVIDENCE_JOURNEY_STAGES.find((s) => s.id === input.stageId);
  if (!stage) {
    return { ok: false, httpStatus: 422, code: 'UNKNOWN_STAGE_ID', error: `Unknown Phase 14 stageId: ${input.stageId}` };
  }
  if (input.treatmentStatus === 'good_law') {
    return { ok: false, httpStatus: 422, code: 'GOOD_LAW_FORBIDDEN', error: 'Classification "good_law" is permanently forbidden. Use evidence-backed verification states only.' };
  }
  if (input.filingReady === true) {
    return { ok: false, httpStatus: 422, code: 'FILING_READY_FORBIDDEN', error: 'Phase 14 study records can never be marked filingReady=true.' };
  }
  if (input.officialUrlOnlyApproval === true) {
    return { ok: false, httpStatus: 422, code: 'OFFICIAL_URL_ONLY_INSUFFICIENT', error: 'An official-domain URL alone never verifies a legal claim. Complete all 4 verification parts.' };
  }
  if (input.persistClientNoteUnencrypted === true) {
    return { ok: false, httpStatus: 422, code: 'UNENCRYPTED_CLIENT_STORAGE_FORBIDDEN', error: 'Confidential client notes must never be stored in unencrypted localStorage.' };
  }
  if (input.enableExternalPaidAi === true || input.enableLivePayments === true || input.enableRealClientData === true) {
    return { ok: false, httpStatus: 422, code: 'HARD_LOCKED_CAPABILITY_FORBIDDEN', error: 'External paid AI, live payments, and real client-data processing are hard-disabled.' };
  }
  const fp = input.fourPartVerification;
  if (
    !fp ||
    !fp.documentVerified ||
    !fp.caseIdentityVerified ||
    !fp.relevantParagraphsVerified ||
    !fp.subsequentTreatmentChecked ||
    !Array.isArray(fp.verifiedParagraphRefs) ||
    !fp.verifiedParagraphRefs.length
  ) {
    return { ok: false, httpStatus: 422, code: 'INCOMPLETE_FOUR_PART_VERIFICATION', error: 'All 4 verification parts (document, identity, paragraphs, subsequent treatment) are required.' };
  }
  return { ok: true, httpStatus: 200, stageId: stage.id, editorialStage: 'legal_review', filingReady: false };
}
