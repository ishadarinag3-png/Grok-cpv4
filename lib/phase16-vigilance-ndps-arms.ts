import {
  canPersistToUnencryptedLocalStorage,
  OFFICIAL_LEGAL_DOMAINS,
  type EditorialStage,
  type FourPartVerificationRecord,
  type PrecedentTreatmentStatus,
  type StatutoryCorrespondenceCategory,
} from '@/lib/legal-verification';
import { detectConfidentialOrPiiContent } from '@/lib/storage-privacy-guard';

/**
 * Phase 16 — Vigilance, NDPS & Arms Act (Subject Phase)
 *
 * Bilingual (EN / Punjabi Gurmukhi / Hindi Devanagari) three-track training journey for Punjab
 * special-statute practice (Vigilance Bureau Sangrur / Special Judge (PC Act) Sangrur /
 * Special Court (NDPS) Sangrur / SDJM Sunam). Complements the Phase 06 /special-statutes
 * statute workspaces with linked SYNTHETIC case-file walk-throughs.
 *
 * No real judgments, citations, FIRs or court orders are used. Section locators are
 * pending Sole-Owner 4-part legal verification (legalReviewRequired: true).
 */

export const PHASE16_POLICY_LOCKS = {
  filingReady: false as const,
  requiresAdvocateVerification: true as const,
  goodLawAllowed: false as const,
  officialDomainUrlAloneVerifies: false as const,
  paymentsEnabled: false as const,
  externalPaidAiEnabled: false as const,
  realClientDataProcessingEnabled: false as const,
  unencryptedClientLocalStorageAllowed: false as const,
  syntheticRecordsOnly: true as const,
  notLegalAdvice: true as const,
  complementsRoute: '/special-statutes' as const,
  advocateVerificationBanner:
    'EDUCATIONAL STUDY BRIEF ONLY — NOT FILING-READY (filingReady: false). Verify every Prevention of Corruption Act, NDPS Act and Arms Act provision, quantity notification and sanction requirement against official bare acts and notifications; mandatory advocate verification before any filing.',
} as const;

export type Phase16TrackId = 'vigilance' | 'ndps' | 'arms';

export interface Phase16Track {
  id: Phase16TrackId;
  titleEn: string;
  titlePa: string;
  titleHi: string;
  statuteEn: string;
  syntheticCaseFileId: string;
  syntheticBadge: string;
  settingEn: string;
  stageIds: string[];
  complementsSpecialStatutesSlug: string;
  filingReady: false;
}

export interface Phase16OfficialSourceLocator {
  actTitle: string;
  sectionLocator: string;
  officialSourceUrl: string;
  officialDomain: (typeof OFFICIAL_LEGAL_DOMAINS)[number];
  fourPartStatus: 'pending_sole_owner_4_part_verification';
  note: string;
}

export interface Phase16SyntheticExcerpt {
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

export interface VigilanceNdpsArmsJourneyStage {
  id: string;
  trackId: Phase16TrackId;
  stageNumber: number;
  titleEn: string;
  titlePa: string;
  titleHi: string;
  specialStatuteProvision: string;
  comparatorProvision: string;
  correspondenceCategory: StatutoryCorrespondenceCategory;
  summaryEn: string;
  summaryPa: string;
  summaryHi: string;
  practicalRecordEn: string;
  practicalRecordPa: string;
  practicalRecordHi: string;
  checklistEn: string[];
  checklistPa: string[];
  checklistHi: string[];
  syntheticFileExcerpt: Phase16SyntheticExcerpt;
  officialSourceLocator: Phase16OfficialSourceLocator;
  legalReviewRequired: boolean;
  editorialStage: EditorialStage;
  precedentTreatmentStatus: PrecedentTreatmentStatus;
  filingReady: false;
}

export const VIGILANCE_NDPS_ARMS_JOURNEY_STAGES: readonly VigilanceNdpsArmsJourneyStage[] = [
  {
    id: "p16-stage-1-vigilance-complaint-trap-planning",
    trackId: "vigilance",
    stageNumber: 1,
    titleEn: "Vigilance Complaint, Verification & Trap Planning",
    titlePa: "ਵਿਜੀਲੈਂਸ ਸ਼ਿਕਾਇਤ, ਤਸਦੀਕ ਅਤੇ ਟਰੈਪ ਦੀ ਯੋਜਨਾ",
    titleHi: "सतर्कता शिकायत, सत्यापन एवं ट्रैप की योजना",
    specialStatuteProvision: "Prevention of Corruption Act, 1988 (as amended 2018) — trap & investigation provisions (section locator pending legal review)",
    comparatorProvision: "BNSS 2023 general investigation provisions (special-statute procedure prevails where provided)",
    correspondenceCategory: "partial_correspondence",
    summaryEn: "A vigilance trap usually begins with a written complaint alleging a demand of illegal gratification by a public servant. Study how the complaint is recorded, how the demand is independently verified, how independent (shadow) witnesses are associated, and how the trap party, phenolphthalein-treated currency and pre-trap memo are prepared.",
    summaryPa: "ਵਿਜੀਲੈਂਸ ਟਰੈਪ ਆਮ ਤੌਰ ਤੇ ਲੋਕ ਸੇਵਕ ਵੱਲੋਂ ਗੈਰ-ਕਾਨੂੰਨੀ ਰਿਸ਼ਵਤ ਦੀ ਮੰਗ ਦੇ ਦੋਸ਼ ਵਾਲੀ ਲਿਖਤੀ ਸ਼ਿਕਾਇਤ ਨਾਲ ਸ਼ੁਰੂ ਹੁੰਦਾ ਹੈ। ਪੜ੍ਹੋ ਕਿ ਸ਼ਿਕਾਇਤ ਕਿਵੇਂ ਦਰਜ ਹੁੰਦੀ ਹੈ, ਮੰਗ ਦੀ ਸੁਤੰਤਰ ਤਸਦੀਕ ਕਿਵੇਂ ਹੁੰਦੀ ਹੈ, ਸੁਤੰਤਰ (ਸ਼ੈਡੋ) ਗਵਾਹ ਕਿਵੇਂ ਸ਼ਾਮਲ ਕੀਤੇ ਜਾਂਦੇ ਹਨ ਅਤੇ ਟਰੈਪ ਪਾਰਟੀ, ਫਿਨੌਲਫਥਲੀਨ ਲੱਗੇ ਨੋਟ ਅਤੇ ਪ੍ਰੀ-ਟਰੈਪ ਮੈਮੋ ਕਿਵੇਂ ਤਿਆਰ ਹੁੰਦੇ ਹਨ।",
    summaryHi: "सतर्कता ट्रैप आमतौर पर लोक सेवक द्वारा अवैध रिश्वत की मांग के आरोप वाली लिखित शिकायत से शुरू होता है। पढ़ें कि शिकायत कैसे दर्ज होती है, मांग का स्वतंत्र सत्यापन कैसे होता है, स्वतंत्र (शैडो) गवाह कैसे शामिल किए जाते हैं और ट्रैप पार्टी, फिनोलफ्थलीन लगे नोट एवं प्री-ट्रैप मेमो कैसे तैयार होते हैं।",
    practicalRecordEn: "Written complaint to Vigilance Bureau, demand-verification record, pre-trap memo with currency note numbers, shadow-witness briefing.",
    practicalRecordPa: "ਵਿਜੀਲੈਂਸ ਬਿਊਰੋ ਨੂੰ ਲਿਖਤੀ ਸ਼ਿਕਾਇਤ, ਮੰਗ-ਤਸਦੀਕ ਰਿਕਾਰਡ, ਨੋਟਾਂ ਦੇ ਨੰਬਰਾਂ ਵਾਲਾ ਪ੍ਰੀ-ਟਰੈਪ ਮੈਮੋ, ਸ਼ੈਡੋ ਗਵਾਹ ਦੀ ਬ੍ਰੀਫਿੰਗ।",
    practicalRecordHi: "सतर्कता ब्यूरो को लिखित शिकायत, मांग-सत्यापन रिकॉर्ड, नोटों के नंबरों वाला प्री-ट्रैप मेमो, शैडो गवाह की ब्रीफिंग।",
    checklistEn: ["Check whether the complaint records a specific demand and its date.","Compare the currency note numbers in the pre-trap memo with the recovery memo.","Identify the independent shadow witnesses and their departmental independence."],
    checklistPa: ["ਜਾਂਚੋ ਕਿ ਸ਼ਿਕਾਇਤ ਵਿੱਚ ਖ਼ਾਸ ਮੰਗ ਅਤੇ ਉਸ ਦੀ ਮਿਤੀ ਦਰਜ ਹੈ ਜਾਂ ਨਹੀਂ।","ਪ੍ਰੀ-ਟਰੈਪ ਮੈਮੋ ਵਿੱਚ ਨੋਟਾਂ ਦੇ ਨੰਬਰ ਰਿਕਵਰੀ ਮੈਮੋ ਨਾਲ ਮਿਲਾਓ।","ਸੁਤੰਤਰ ਸ਼ੈਡੋ ਗਵਾਹਾਂ ਅਤੇ ਉਨ੍ਹਾਂ ਦੀ ਵਿਭਾਗੀ ਸੁਤੰਤਰਤਾ ਦੀ ਪਛਾਣ ਕਰੋ।"],
    checklistHi: ["जांचें कि शिकायत में विशिष्ट मांग एवं उसकी तिथि दर्ज है या नहीं।","प्री-ट्रैप मेमो में नोटों के नंबर रिकवरी मेमो से मिलाएं।","स्वतंत्र शैडो गवाहों एवं उनकी विभागीय स्वतंत्रता की पहचान करें।"],
    syntheticFileExcerpt: {
      syntheticMarker: "FICTIONAL CASE FILE · SYNTH-P16-VIG-2026-031 (SYNTHETIC · EDUCATIONAL ONLY)",
      policeStation: "Vigilance Bureau, Sangrur Range (Synthetic Training Record)",
      courtForum: "Special Judge (PC Act), Sangrur",
      documentTitleEn: "Synthetic VIGILANCE Training File Note — Stage 01",
      documentTitlePa: "ਕਾਲਪਨਿਕ ਸਿਖਲਾਈ ਫ਼ਾਈਲ ਨੋਟ — ਪੜਾਅ 01",
      documentTitleHi: "काल्पनिक प्रशिक्षण फाइल नोट — चरण 01",
      excerptEn: "[FICTIONAL] Complainant \"A\" (synthetic) alleges that a clerk at a Sunam office demanded money for issuing a certificate; Vigilance Bureau Sangrur records the complaint and plans a trap with two shadow witnesses.",
      excerptPa: "[ਕਾਲਪਨਿਕ] ਸਿਖਲਾਈ ਰਿਕਾਰਡ: ਵਿਜੀਲੈਂਸ ਸ਼ਿਕਾਇਤ, ਤਸਦੀਕ ਅਤੇ ਟਰੈਪ ਦੀ ਯੋਜਨਾ. ਅਸਲ ਧਿਰਾਂ ਜਾਂ ਮੁਕੱਦਮਿਆਂ ਨਾਲ ਕੋਈ ਸੰਬੰਧ ਨਹੀਂ।",
      excerptHi: "[काल्पनिक] प्रशिक्षण रिकॉर्ड: सतर्कता शिकायत, सत्यापन एवं ट्रैप की योजना. वास्तविक पक्षों या मामलों से कोई संबंध नहीं।",
    },
    officialSourceLocator: {
      actTitle: "The Prevention of Corruption Act, 1988",
      sectionLocator: "Prevention of Corruption Act, 1988 (as amended 2018) — trap & investigation provisions (section locator pending legal review)",
      officialSourceUrl: 'https://www.indiacode.nic.in/',
      officialDomain: 'indiacode.nic.in',
      fourPartStatus: 'pending_sole_owner_4_part_verification',
      note: 'Official URL is a locator only; Sole-Owner 4-part verification is required before live legal reliance.',
    },
    legalReviewRequired: true,
    editorialStage: 'draft',
    precedentTreatmentStatus: 'unverified',
    filingReady: false,
  },
  {
    id: "p16-stage-2-vigilance-demand-acceptance",
    trackId: "vigilance",
    stageNumber: 2,
    titleEn: "Trap Proceedings: Proof of Demand and Acceptance of Illegal Gratification",
    titlePa: "ਟਰੈਪ ਕਾਰਵਾਈ: ਗੈਰ-ਕਾਨੂੰਨੀ ਰਿਸ਼ਵਤ ਦੀ ਮੰਗ ਅਤੇ ਸਵੀਕ੍ਰਿਤੀ ਦਾ ਸਬੂਤ",
    titleHi: "ट्रैप कार्यवाही: अवैध रिश्वत की मांग एवं स्वीकृति का प्रमाण",
    specialStatuteProvision: "Prevention of Corruption Act, 1988 s. 7 (public servant taking undue advantage)",
    comparatorProvision: "IPC 1860 ss. 161–165A (repealed on enactment of the PC Act, 1988)",
    correspondenceCategory: "repealed",
    summaryEn: "At trial, the prosecution must prove both demand and acceptance of undue advantage; recovery of tainted money alone is not treated as proof of demand. Study the post-trap memo, hand-wash and pocket-wash colour tests, recovery of currency, and the shadow witness account of the demand.",
    summaryPa: "ਮੁਕੱਦਮੇ ਵਿੱਚ ਦੋਸ਼ ਪੱਖ ਨੂੰ ਨਾਜਾਇਜ਼ ਲਾਭ ਦੀ ਮੰਗ ਅਤੇ ਸਵੀਕ੍ਰਿਤੀ ਦੋਵੇਂ ਸਾਬਤ ਕਰਨੇ ਪੈਂਦੇ ਹਨ; ਸਿਰਫ਼ ਦਾਗ਼ਦਾਰ ਪੈਸੇ ਦੀ ਬਰਾਮਦਗੀ ਨੂੰ ਮੰਗ ਦਾ ਸਬੂਤ ਨਹੀਂ ਮੰਨਿਆ ਜਾਂਦਾ। ਪੋਸਟ-ਟਰੈਪ ਮੈਮੋ, ਹੱਥ ਅਤੇ ਜੇਬ ਧੋਣ ਦੇ ਰੰਗ ਟੈਸਟ, ਨੋਟਾਂ ਦੀ ਬਰਾਮਦਗੀ ਅਤੇ ਮੰਗ ਬਾਰੇ ਸ਼ੈਡੋ ਗਵਾਹ ਦੇ ਬਿਆਨ ਦਾ ਅਧਿਐਨ ਕਰੋ।",
    summaryHi: "मुकदमे में अभियोजन को अनुचित लाभ की मांग एवं स्वीकृति दोनों साबित करनी होती है; केवल दूषित धन की बरामदगी को मांग का प्रमाण नहीं माना जाता। पोस्ट-ट्रैप मेमो, हाथ एवं जेब धोने के रंग परीक्षण, नोटों की बरामदगी एवं मांग के बारे में शैडो गवाह के बयान का अध्ययन करें।",
    practicalRecordEn: "Post-trap memo, hand-wash / pocket-wash samples, sealed currency parcel, shadow-witness statement.",
    practicalRecordPa: "ਪੋਸਟ-ਟਰੈਪ ਮੈਮੋ, ਹੱਥ/ਜੇਬ ਧੋਣ ਦੇ ਨਮੂਨੇ, ਸੀਲਬੰਦ ਨੋਟਾਂ ਦਾ ਪਾਰਸਲ, ਸ਼ੈਡੋ ਗਵਾਹ ਦਾ ਬਿਆਨ।",
    practicalRecordHi: "पोस्ट-ट्रैप मेमो, हाथ/जेब धोने के नमूने, सीलबंद नोटों का पार्सल, शैडो गवाह का बयान।",
    checklistEn: ["Separate evidence of demand from evidence of recovery.","Check the colour-test results and the FSL report on wash samples.","Note whether the complainant turned hostile and what corroboration remains."],
    checklistPa: ["ਮੰਗ ਦੇ ਸਬੂਤ ਨੂੰ ਬਰਾਮਦਗੀ ਦੇ ਸਬੂਤ ਤੋਂ ਵੱਖ ਕਰੋ।","ਰੰਗ ਟੈਸਟ ਦੇ ਨਤੀਜੇ ਅਤੇ ਧੋਣ ਦੇ ਨਮੂਨਿਆਂ ਬਾਰੇ ਐਫ਼.ਐਸ.ਐਲ. ਰਿਪੋਰਟ ਜਾਂਚੋ।","ਨੋਟ ਕਰੋ ਕਿ ਸ਼ਿਕਾਇਤਕਰਤਾ ਮੁੱਕਰਿਆ ਜਾਂ ਨਹੀਂ ਅਤੇ ਕਿਹੜੀ ਪੁਸ਼ਟੀ ਬਾਕੀ ਹੈ।"],
    checklistHi: ["मांग के प्रमाण को बरामदगी के प्रमाण से अलग करें।","रंग परीक्षण के परिणाम एवं धोने के नमूनों पर एफएसएल रिपोर्ट जांचें।","नोट करें कि शिकायतकर्ता मुकरा या नहीं एवं कौन-सी पुष्टि शेष है।"],
    syntheticFileExcerpt: {
      syntheticMarker: "FICTIONAL CASE FILE · SYNTH-P16-VIG-2026-031 (SYNTHETIC · EDUCATIONAL ONLY)",
      policeStation: "Vigilance Bureau, Sangrur Range (Synthetic Training Record)",
      courtForum: "Special Judge (PC Act), Sangrur",
      documentTitleEn: "Synthetic VIGILANCE Training File Note — Stage 02",
      documentTitlePa: "ਕਾਲਪਨਿਕ ਸਿਖਲਾਈ ਫ਼ਾਈਲ ਨੋਟ — ਪੜਾਅ 02",
      documentTitleHi: "काल्पनिक प्रशिक्षण फाइल नोट — चरण 02",
      excerptEn: "[FICTIONAL] Trap party records recovery of treated currency from the clerk's desk drawer at Sunam; hand-wash solution turns pink; post-trap memo signed by shadow witnesses.",
      excerptPa: "[ਕਾਲਪਨਿਕ] ਸਿਖਲਾਈ ਰਿਕਾਰਡ: ਟਰੈਪ ਕਾਰਵਾਈ: ਗੈਰ-ਕਾਨੂੰਨੀ ਰਿਸ਼ਵਤ ਦੀ ਮੰਗ ਅਤੇ ਸਵੀਕ੍ਰਿਤੀ ਦਾ ਸਬੂਤ. ਅਸਲ ਧਿਰਾਂ ਜਾਂ ਮੁਕੱਦਮਿਆਂ ਨਾਲ ਕੋਈ ਸੰਬੰਧ ਨਹੀਂ।",
      excerptHi: "[काल्पनिक] प्रशिक्षण रिकॉर्ड: ट्रैप कार्यवाही: अवैध रिश्वत की मांग एवं स्वीकृति का प्रमाण. वास्तविक पक्षों या मामलों से कोई संबंध नहीं।",
    },
    officialSourceLocator: {
      actTitle: "The Prevention of Corruption Act, 1988",
      sectionLocator: "Prevention of Corruption Act, 1988 s. 7 (public servant taking undue advantage)",
      officialSourceUrl: 'https://www.indiacode.nic.in/',
      officialDomain: 'indiacode.nic.in',
      fourPartStatus: 'pending_sole_owner_4_part_verification',
      note: 'Official URL is a locator only; Sole-Owner 4-part verification is required before live legal reliance.',
    },
    legalReviewRequired: true,
    editorialStage: 'draft',
    precedentTreatmentStatus: 'unverified',
    filingReady: false,
  },
  {
    id: "p16-stage-3-vigilance-sanction-presumption",
    trackId: "vigilance",
    stageNumber: 3,
    titleEn: "Sanction for Prosecution, Prior Approval & Statutory Presumption",
    titlePa: "ਮੁਕੱਦਮਾ ਚਲਾਉਣ ਦੀ ਮਨਜ਼ੂਰੀ, ਪੂਰਵ ਪ੍ਰਵਾਨਗੀ ਅਤੇ ਕਾਨੂੰਨੀ ਧਾਰਨਾ",
    titleHi: "अभियोजन की मंजूरी, पूर्व अनुमोदन एवं कानूनी उपधारणा",
    specialStatuteProvision: "Prevention of Corruption Act, 1988 ss. 17A (prior approval), 19 (sanction) & 20 (presumption)",
    comparatorProvision: "Pre-2018 PC Act text (no s. 17A; presumption tied to the earlier s. 13(1)(d) formulation)",
    correspondenceCategory: "newly_introduced",
    summaryEn: "Before cognizance, check whether valid sanction for prosecution was granted by the competent authority, and whether prior approval for investigation applies to the alleged act. Once acceptance of undue advantage is proved, a statutory presumption arises that it was taken as a motive or reward; the accused may rebut it. Errors in sanction are examined for whether they caused a failure of justice.",
    summaryPa: "ਸੰਗਿਆਨ ਲੈਣ ਤੋਂ ਪਹਿਲਾਂ ਜਾਂਚੋ ਕਿ ਸਮਰੱਥ ਅਥਾਰਟੀ ਨੇ ਮੁਕੱਦਮਾ ਚਲਾਉਣ ਦੀ ਜਾਇਜ਼ ਮਨਜ਼ੂਰੀ ਦਿੱਤੀ ਹੈ ਅਤੇ ਕੀ ਦੋਸ਼ ਲਗਾਏ ਕੰਮ ਲਈ ਜਾਂਚ ਦੀ ਪੂਰਵ ਪ੍ਰਵਾਨਗੀ ਲਾਗੂ ਹੁੰਦੀ ਹੈ। ਨਾਜਾਇਜ਼ ਲਾਭ ਦੀ ਸਵੀਕ੍ਰਿਤੀ ਸਾਬਤ ਹੋਣ ਤੇ ਕਾਨੂੰਨੀ ਧਾਰਨਾ ਪੈਦਾ ਹੁੰਦੀ ਹੈ ਕਿ ਇਹ ਪ੍ਰੇਰਨਾ ਜਾਂ ਇਨਾਮ ਵਜੋਂ ਲਿਆ ਗਿਆ; ਦੋਸ਼ੀ ਇਸ ਦਾ ਖੰਡਨ ਕਰ ਸਕਦਾ ਹੈ। ਮਨਜ਼ੂਰੀ ਦੀਆਂ ਗਲਤੀਆਂ ਇਸ ਆਧਾਰ ਤੇ ਜਾਂਚੀਆਂ ਜਾਂਦੀਆਂ ਹਨ ਕਿ ਕੀ ਨਿਆਂ ਦੀ ਅਸਫਲਤਾ ਹੋਈ।",
    summaryHi: "संज्ञान लेने से पहले जांचें कि सक्षम प्राधिकारी ने अभियोजन की वैध मंजूरी दी है एवं क्या आरोपित कार्य के लिए जांच की पूर्व अनुमति लागू होती है। अनुचित लाभ की स्वीकृति साबित होने पर कानूनी उपधारणा उत्पन्न होती है कि यह प्रेरणा या इनाम के रूप में लिया गया; अभियुक्त इसका खंडन कर सकता है। मंजूरी की त्रुटियां इस आधार पर जांची जाती हैं कि क्या न्याय की विफलता हुई।",
    practicalRecordEn: "Sanction order with authority details, prior-approval record (where applicable), charge framing order.",
    practicalRecordPa: "ਅਥਾਰਟੀ ਵੇਰਵਿਆਂ ਸਮੇਤ ਮਨਜ਼ੂਰੀ ਹੁਕਮ, ਪੂਰਵ-ਪ੍ਰਵਾਨਗੀ ਰਿਕਾਰਡ (ਜਿੱਥੇ ਲਾਗੂ), ਦੋਸ਼ ਤੈਅ ਕਰਨ ਦਾ ਹੁਕਮ।",
    practicalRecordHi: "प्राधिकारी विवरण सहित मंजूरी आदेश, पूर्व-अनुमोदन रिकॉर्ड (जहां लागू), आरोप तय करने का आदेश।",
    checklistEn: ["Verify the sanctioning authority was competent to remove the public servant.","Check that the sanction order shows application of mind to the material.","Plan how the defence may rebut the presumption on the balance of probabilities."],
    checklistPa: ["ਤਸਦੀਕ ਕਰੋ ਕਿ ਮਨਜ਼ੂਰੀ ਦੇਣ ਵਾਲੀ ਅਥਾਰਟੀ ਲੋਕ ਸੇਵਕ ਨੂੰ ਹਟਾਉਣ ਲਈ ਸਮਰੱਥ ਸੀ।","ਜਾਂਚੋ ਕਿ ਮਨਜ਼ੂਰੀ ਹੁਕਮ ਵਿੱਚ ਸਮੱਗਰੀ ਤੇ ਵਿਚਾਰ ਕੀਤਾ ਗਿਆ ਦਿਖਦਾ ਹੈ।","ਯੋਜਨਾ ਬਣਾਓ ਕਿ ਬਚਾਅ ਪੱਖ ਸੰਭਾਵਨਾਵਾਂ ਦੇ ਸੰਤੁਲਨ ਤੇ ਧਾਰਨਾ ਦਾ ਖੰਡਨ ਕਿਵੇਂ ਕਰ ਸਕਦਾ ਹੈ।"],
    checklistHi: ["सत्यापित करें कि मंजूरी देने वाला प्राधिकारी लोक सेवक को हटाने के लिए सक्षम था।","जांचें कि मंजूरी आदेश में सामग्री पर विचार किया गया दिखता है।","योजना बनाएं कि बचाव पक्ष संभावनाओं के संतुलन पर उपधारणा का खंडन कैसे कर सकता है।"],
    syntheticFileExcerpt: {
      syntheticMarker: "FICTIONAL CASE FILE · SYNTH-P16-VIG-2026-031 (SYNTHETIC · EDUCATIONAL ONLY)",
      policeStation: "Vigilance Bureau, Sangrur Range (Synthetic Training Record)",
      courtForum: "Special Judge (PC Act), Sangrur",
      documentTitleEn: "Synthetic VIGILANCE Training File Note — Stage 03",
      documentTitlePa: "ਕਾਲਪਨਿਕ ਸਿਖਲਾਈ ਫ਼ਾਈਲ ਨੋਟ — ਪੜਾਅ 03",
      documentTitleHi: "काल्पनिक प्रशिक्षण फाइल नोट — चरण 03",
      excerptEn: "[FICTIONAL] Sanction order placed on the synthetic file by the competent departmental authority; defence lists an objection on application of mind for Special Judge, Sangrur.",
      excerptPa: "[ਕਾਲਪਨਿਕ] ਸਿਖਲਾਈ ਰਿਕਾਰਡ: ਮੁਕੱਦਮਾ ਚਲਾਉਣ ਦੀ ਮਨਜ਼ੂਰੀ, ਪੂਰਵ ਪ੍ਰਵਾਨਗੀ ਅਤੇ ਕਾਨੂੰਨੀ ਧਾਰਨਾ. ਅਸਲ ਧਿਰਾਂ ਜਾਂ ਮੁਕੱਦਮਿਆਂ ਨਾਲ ਕੋਈ ਸੰਬੰਧ ਨਹੀਂ।",
      excerptHi: "[काल्पनिक] प्रशिक्षण रिकॉर्ड: अभियोजन की मंजूरी, पूर्व अनुमोदन एवं कानूनी उपधारणा. वास्तविक पक्षों या मामलों से कोई संबंध नहीं।",
    },
    officialSourceLocator: {
      actTitle: "The Prevention of Corruption Act, 1988",
      sectionLocator: "Prevention of Corruption Act, 1988 ss. 17A (prior approval), 19 (sanction) & 20 (presumption)",
      officialSourceUrl: 'https://www.indiacode.nic.in/',
      officialDomain: 'indiacode.nic.in',
      fourPartStatus: 'pending_sole_owner_4_part_verification',
      note: 'Official URL is a locator only; Sole-Owner 4-part verification is required before live legal reliance.',
    },
    legalReviewRequired: true,
    editorialStage: 'draft',
    precedentTreatmentStatus: 'unverified',
    filingReady: false,
  },
  {
    id: "p16-stage-4-ndps-search-seizure",
    trackId: "ndps",
    stageNumber: 4,
    titleEn: "NDPS Search and Seizure Safeguards (Building, Conveyance, Person)",
    titlePa: "NDPS ਤਲਾਸ਼ੀ ਅਤੇ ਜ਼ਬਤੀ ਸੁਰੱਖਿਆ ਉਪਾਅ (ਇਮਾਰਤ, ਵਾਹਨ, ਵਿਅਕਤੀ)",
    titleHi: "NDPS तलाशी एवं जब्ती सुरक्षा उपाय (भवन, वाहन, व्यक्ति)",
    specialStatuteProvision: "NDPS Act, 1985 ss. 42, 43 & 50",
    comparatorProvision: "BNSS 2023 general search provisions (NDPS special safeguards prevail)",
    correspondenceCategory: "partial_correspondence",
    summaryEn: "Study the safeguards for search of a building or conveyance (recording information and reporting to a superior), seizure in a public place, and the right of a person to be searched before a Gazetted Officer or Magistrate, including informing the person of that right. Record whether the search was of a person or only of bags or a vehicle.",
    summaryPa: "ਇਮਾਰਤ ਜਾਂ ਵਾਹਨ ਦੀ ਤਲਾਸ਼ੀ (ਜਾਣਕਾਰੀ ਦਰਜ ਕਰਨਾ ਅਤੇ ਉੱਚ ਅਧਿਕਾਰੀ ਨੂੰ ਰਿਪੋਰਟ), ਜਨਤਕ ਥਾਂ ਤੇ ਜ਼ਬਤੀ, ਅਤੇ ਵਿਅਕਤੀ ਦਾ ਗਜ਼ਟਿਡ ਅਧਿਕਾਰੀ ਜਾਂ ਮੈਜਿਸਟ੍ਰੇਟ ਸਾਹਮਣੇ ਤਲਾਸ਼ੀ ਦਾ ਅਧਿਕਾਰ, ਜਿਸ ਵਿੱਚ ਉਸ ਅਧਿਕਾਰ ਬਾਰੇ ਦੱਸਣਾ ਸ਼ਾਮਲ ਹੈ, ਦੇ ਸੁਰੱਖਿਆ ਉਪਾਵਾਂ ਦਾ ਅਧਿਐਨ ਕਰੋ। ਦਰਜ ਕਰੋ ਕਿ ਤਲਾਸ਼ੀ ਵਿਅਕਤੀ ਦੀ ਸੀ ਜਾਂ ਸਿਰਫ਼ ਬੈਗ ਜਾਂ ਵਾਹਨ ਦੀ।",
    summaryHi: "भवन या वाहन की तलाशी (सूचना दर्ज करना एवं वरिष्ठ अधिकारी को रिपोर्ट), सार्वजनिक स्थान पर जब्ती, एवं व्यक्ति का राजपत्रित अधिकारी या मजिस्ट्रेट के समक्ष तलाशी का अधिकार, जिसमें उस अधिकार के बारे में बताना शामिल है, के सुरक्षा उपायों का अध्ययन करें। दर्ज करें कि तलाशी व्यक्ति की थी या केवल बैग या वाहन की।",
    practicalRecordEn: "Ruqa / information report, superior-officer report, consent or option memo for personal search, recovery memo (Fard Baramadgi).",
    practicalRecordPa: "ਰੁੱਕਾ / ਜਾਣਕਾਰੀ ਰਿਪੋਰਟ, ਉੱਚ ਅਧਿਕਾਰੀ ਨੂੰ ਰਿਪੋਰਟ, ਨਿੱਜੀ ਤਲਾਸ਼ੀ ਲਈ ਚੋਣ ਮੈਮੋ, ਫ਼ਰਦ ਬਰਾਮਦਗੀ।",
    practicalRecordHi: "रुक्का / सूचना रिपोर्ट, वरिष्ठ अधिकारी को रिपोर्ट, व्यक्तिगत तलाशी के लिए विकल्प मेमो, फर्द बरामदगी।",
    checklistEn: ["Check whether secret information was reduced to writing and sent to a superior.","Check the personal-search option memo and whether the right was explained.","Match recovery memo witnesses with the seal impressions."],
    checklistPa: ["ਜਾਂਚੋ ਕਿ ਗੁਪਤ ਜਾਣਕਾਰੀ ਲਿਖਤੀ ਕੀਤੀ ਗਈ ਅਤੇ ਉੱਚ ਅਧਿਕਾਰੀ ਨੂੰ ਭੇਜੀ ਗਈ।","ਨਿੱਜੀ ਤਲਾਸ਼ੀ ਦਾ ਚੋਣ ਮੈਮੋ ਅਤੇ ਕੀ ਅਧਿਕਾਰ ਸਮਝਾਇਆ ਗਿਆ, ਜਾਂਚੋ।","ਬਰਾਮਦਗੀ ਮੈਮੋ ਦੇ ਗਵਾਹਾਂ ਨੂੰ ਮੋਹਰ ਦੇ ਨਿਸ਼ਾਨਾਂ ਨਾਲ ਮਿਲਾਓ।"],
    checklistHi: ["जांचें कि गुप्त सूचना लिखित की गई एवं वरिष्ठ अधिकारी को भेजी गई।","व्यक्तिगत तलाशी का विकल्प मेमो एवं क्या अधिकार समझाया गया, जांचें।","बरामदगी मेमो के गवाहों को मुहर के निशानों से मिलाएं।"],
    syntheticFileExcerpt: {
      syntheticMarker: "FICTIONAL CASE FILE · SYNTH-P16-NDPS-2026-032 (SYNTHETIC · EDUCATIONAL ONLY)",
      policeStation: "PS Sunam City, District Sangrur (Synthetic Training Record)",
      courtForum: "Special Court (NDPS), Sangrur",
      documentTitleEn: "Synthetic NDPS Training File Note — Stage 04",
      documentTitlePa: "ਕਾਲਪਨਿਕ ਸਿਖਲਾਈ ਫ਼ਾਈਲ ਨੋਟ — ਪੜਾਅ 04",
      documentTitleHi: "काल्पनिक प्रशिक्षण फाइल नोट — चरण 04",
      excerptEn: "[FICTIONAL] Patrol near Sunam stops a synthetic accused \"B\"; option memo offers search before a Gazetted Officer or Magistrate; recovery memo records a sealed parcel.",
      excerptPa: "[ਕਾਲਪਨਿਕ] ਸਿਖਲਾਈ ਰਿਕਾਰਡ: NDPS ਤਲਾਸ਼ੀ ਅਤੇ ਜ਼ਬਤੀ ਸੁਰੱਖਿਆ ਉਪਾਅ (ਇਮਾਰਤ, ਵਾਹਨ, ਵਿਅਕਤੀ). ਅਸਲ ਧਿਰਾਂ ਜਾਂ ਮੁਕੱਦਮਿਆਂ ਨਾਲ ਕੋਈ ਸੰਬੰਧ ਨਹੀਂ।",
      excerptHi: "[काल्पनिक] प्रशिक्षण रिकॉर्ड: NDPS तलाशी एवं जब्ती सुरक्षा उपाय (भवन, वाहन, व्यक्ति). वास्तविक पक्षों या मामलों से कोई संबंध नहीं।",
    },
    officialSourceLocator: {
      actTitle: "The Narcotic Drugs and Psychotropic Substances Act, 1985",
      sectionLocator: "NDPS Act, 1985 ss. 42, 43 & 50",
      officialSourceUrl: 'https://www.indiacode.nic.in/',
      officialDomain: 'indiacode.nic.in',
      fourPartStatus: 'pending_sole_owner_4_part_verification',
      note: 'Official URL is a locator only; Sole-Owner 4-part verification is required before live legal reliance.',
    },
    legalReviewRequired: true,
    editorialStage: 'draft',
    precedentTreatmentStatus: 'unverified',
    filingReady: false,
  },
  {
    id: "p16-stage-5-ndps-sampling-52a",
    trackId: "ndps",
    stageNumber: 5,
    titleEn: "NDPS Sampling, Inventory, Sealing and Chain of Custody",
    titlePa: "NDPS ਨਮੂਨਾਕਰਨ, ਇਨਵੈਂਟਰੀ, ਸੀਲਿੰਗ ਅਤੇ ਸਬੂਤ ਦੀ ਲੜੀ",
    titleHi: "NDPS नमूनाकरण, इन्वेंट्री, सीलिंग एवं साक्ष्य श्रृंखला",
    specialStatuteProvision: "NDPS Act, 1985 s. 52A (disposal and sampling before Magistrate) with ss. 55–57 (custody and reporting)",
    comparatorProvision: "General BNSS 2023 / BSA 2023 custody and proof rules",
    correspondenceCategory: "partial_correspondence",
    summaryEn: "Follow the seized material from recovery to the malkhana, to sampling and inventory certification before a Magistrate, and to the forensic laboratory. Compare seal impressions, sample numbers, road certificate and malkhana register entries, and check delay in deposit or dispatch.",
    summaryPa: "ਜ਼ਬਤ ਸਮੱਗਰੀ ਨੂੰ ਬਰਾਮਦਗੀ ਤੋਂ ਮਾਲਖ਼ਾਨੇ, ਮੈਜਿਸਟ੍ਰੇਟ ਸਾਹਮਣੇ ਨਮੂਨਾਕਰਨ ਅਤੇ ਇਨਵੈਂਟਰੀ ਤਸਦੀਕ, ਅਤੇ ਫੋਰੈਂਸਿਕ ਪ੍ਰਯੋਗਸ਼ਾਲਾ ਤੱਕ ਫਾਲੋ ਕਰੋ। ਮੋਹਰ ਦੇ ਨਿਸ਼ਾਨ, ਨਮੂਨਾ ਨੰਬਰ, ਰੋਡ ਸਰਟੀਫਿਕੇਟ ਅਤੇ ਮਾਲਖ਼ਾਨਾ ਰਜਿਸਟਰ ਦੀਆਂ ਐਂਟਰੀਆਂ ਮਿਲਾਓ ਅਤੇ ਜਮ੍ਹਾਂ ਜਾਂ ਭੇਜਣ ਵਿੱਚ ਦੇਰੀ ਜਾਂਚੋ।",
    summaryHi: "जब्त सामग्री को बरामदगी से मालखाने, मजिस्ट्रेट के समक्ष नमूनाकरण एवं इन्वेंट्री प्रमाणन, एवं फोरेंसिक प्रयोगशाला तक फॉलो करें। मुहर के निशान, नमूना नंबर, रोड सर्टिफिकेट एवं मालखाना रजिस्टर की प्रविष्टियां मिलाएं एवं जमा या भेजने में देरी जांचें।",
    practicalRecordEn: "Sample seal impression, inventory and Magistrate certification, malkhana register, road certificate, FSL report.",
    practicalRecordPa: "ਨਮੂਨਾ ਮੋਹਰ ਨਿਸ਼ਾਨ, ਇਨਵੈਂਟਰੀ ਅਤੇ ਮੈਜਿਸਟ੍ਰੇਟ ਤਸਦੀਕ, ਮਾਲਖ਼ਾਨਾ ਰਜਿਸਟਰ, ਰੋਡ ਸਰਟੀਫਿਕੇਟ, ਐਫ਼.ਐਸ.ਐਲ. ਰਿਪੋਰਟ।",
    practicalRecordHi: "नमूना मुहर निशान, इन्वेंट्री एवं मजिस्ट्रेट प्रमाणन, मालखाना रजिस्टर, रोड सर्टिफिकेट, एफएसएल रिपोर्ट।",
    checklistEn: ["Trace each seal from recovery memo to FSL receipt.","Check Magistrate certification of inventory, photographs and samples.","Note any unexplained delay in deposit or dispatch."],
    checklistPa: ["ਹਰ ਮੋਹਰ ਨੂੰ ਬਰਾਮਦਗੀ ਮੈਮੋ ਤੋਂ ਐਫ਼.ਐਸ.ਐਲ. ਰਸੀਦ ਤੱਕ ਟਰੇਸ ਕਰੋ।","ਇਨਵੈਂਟਰੀ, ਫ਼ੋਟੋਆਂ ਅਤੇ ਨਮੂਨਿਆਂ ਦੀ ਮੈਜਿਸਟ੍ਰੇਟ ਤਸਦੀਕ ਜਾਂਚੋ।","ਜਮ੍ਹਾਂ ਜਾਂ ਭੇਜਣ ਵਿੱਚ ਕਿਸੇ ਬਿਨਾਂ ਸਮਝਾਈ ਦੇਰੀ ਨੂੰ ਨੋਟ ਕਰੋ।"],
    checklistHi: ["हर मुहर को बरामदगी मेमो से एफएसएल रसीद तक ट्रेस करें।","इन्वेंट्री, फोटो एवं नमूनों का मजिस्ट्रेट प्रमाणन जांचें।","जमा या भेजने में किसी अस्पष्ट देरी को नोट करें।"],
    syntheticFileExcerpt: {
      syntheticMarker: "FICTIONAL CASE FILE · SYNTH-P16-NDPS-2026-032 (SYNTHETIC · EDUCATIONAL ONLY)",
      policeStation: "PS Sunam City, District Sangrur (Synthetic Training Record)",
      courtForum: "Special Court (NDPS), Sangrur",
      documentTitleEn: "Synthetic NDPS Training File Note — Stage 05",
      documentTitlePa: "ਕਾਲਪਨਿਕ ਸਿਖਲਾਈ ਫ਼ਾਈਲ ਨੋਟ — ਪੜਾਅ 05",
      documentTitleHi: "काल्पनिक प्रशिक्षण फाइल नोट — चरण 05",
      excerptEn: "[FICTIONAL] Sealed parcel deposited in PS Sunam City malkhana; samples drawn and inventory certified before an Illaqa Magistrate; FSL report awaited.",
      excerptPa: "[ਕਾਲਪਨਿਕ] ਸਿਖਲਾਈ ਰਿਕਾਰਡ: NDPS ਨਮੂਨਾਕਰਨ, ਇਨਵੈਂਟਰੀ, ਸੀਲਿੰਗ ਅਤੇ ਸਬੂਤ ਦੀ ਲੜੀ. ਅਸਲ ਧਿਰਾਂ ਜਾਂ ਮੁਕੱਦਮਿਆਂ ਨਾਲ ਕੋਈ ਸੰਬੰਧ ਨਹੀਂ।",
      excerptHi: "[काल्पनिक] प्रशिक्षण रिकॉर्ड: NDPS नमूनाकरण, इन्वेंट्री, सीलिंग एवं साक्ष्य श्रृंखला. वास्तविक पक्षों या मामलों से कोई संबंध नहीं।",
    },
    officialSourceLocator: {
      actTitle: "The Narcotic Drugs and Psychotropic Substances Act, 1985",
      sectionLocator: "NDPS Act, 1985 s. 52A (disposal and sampling before Magistrate) with ss. 55–57 (custody and reporting)",
      officialSourceUrl: 'https://www.indiacode.nic.in/',
      officialDomain: 'indiacode.nic.in',
      fourPartStatus: 'pending_sole_owner_4_part_verification',
      note: 'Official URL is a locator only; Sole-Owner 4-part verification is required before live legal reliance.',
    },
    legalReviewRequired: true,
    editorialStage: 'draft',
    precedentTreatmentStatus: 'unverified',
    filingReady: false,
  },
  {
    id: "p16-stage-6-ndps-possession-quantity-bail",
    trackId: "ndps",
    stageNumber: 6,
    titleEn: "Conscious Possession, Quantity Classification (Small / Intermediate / Commercial) & Bail Restrictions",
    titlePa: "ਸੁਚੇਤ ਕਬਜ਼ਾ, ਮਾਤਰਾ ਵਰਗੀਕਰਨ (ਥੋੜ੍ਹੀ / ਦਰਮਿਆਨੀ / ਵਪਾਰਕ) ਅਤੇ ਜ਼ਮਾਨਤ ਪਾਬੰਦੀਆਂ",
    titleHi: "सचेत कब्जा, मात्रा वर्गीकरण (अल्प / मध्यम / व्यावसायिक) एवं जमानत प्रतिबंध",
    specialStatuteProvision: "NDPS Act, 1985 ss. 35 & 54 (presumptions), s. 37 (bail restrictions); quantity notifications (thresholds pending legal review)",
    comparatorProvision: "BNSS 2023 general bail provisions (ss. 480–483) — restricted by NDPS s. 37 for specified offences",
    correspondenceCategory: "partial_correspondence",
    summaryEn: "Conscious possession requires proof that the accused knew of the contraband and had control over it. Quantity is classified in words as small quantity, intermediate quantity (more than small but less than commercial) or commercial quantity, using the official notification thresholds. For offences involving commercial quantity and certain listed offences, bail is restricted by additional conditions, including hearing the Public Prosecutor and satisfaction about reasonable grounds.",
    summaryPa: "ਸੁਚੇਤ ਕਬਜ਼ੇ ਲਈ ਸਾਬਤ ਕਰਨਾ ਪੈਂਦਾ ਹੈ ਕਿ ਦੋਸ਼ੀ ਨੂੰ ਨਸ਼ੀਲੇ ਪਦਾਰਥ ਬਾਰੇ ਪਤਾ ਸੀ ਅਤੇ ਉਸ ਦਾ ਕੰਟਰੋਲ ਸੀ। ਮਾਤਰਾ ਨੂੰ ਸਰਕਾਰੀ ਨੋਟੀਫਿਕੇਸ਼ਨ ਦੀਆਂ ਸੀਮਾਵਾਂ ਨਾਲ ਸ਼ਬਦਾਂ ਵਿੱਚ ਥੋੜ੍ਹੀ ਮਾਤਰਾ, ਦਰਮਿਆਨੀ ਮਾਤਰਾ (ਥੋੜ੍ਹੀ ਤੋਂ ਵੱਧ ਪਰ ਵਪਾਰਕ ਤੋਂ ਘੱਟ) ਜਾਂ ਵਪਾਰਕ ਮਾਤਰਾ ਵਜੋਂ ਵਰਗੀਕ੍ਰਿਤ ਕੀਤਾ ਜਾਂਦਾ ਹੈ। ਵਪਾਰਕ ਮਾਤਰਾ ਅਤੇ ਕੁਝ ਸੂਚੀਬੱਧ ਅਪਰਾਧਾਂ ਲਈ ਜ਼ਮਾਨਤ ਤੇ ਵਾਧੂ ਸ਼ਰਤਾਂ ਹਨ, ਜਿਨ੍ਹਾਂ ਵਿੱਚ ਸਰਕਾਰੀ ਵਕੀਲ ਨੂੰ ਸੁਣਨਾ ਅਤੇ ਵਾਜਬ ਆਧਾਰਾਂ ਬਾਰੇ ਸੰਤੁਸ਼ਟੀ ਸ਼ਾਮਲ ਹੈ।",
    summaryHi: "सचेत कब्जे के लिए साबित करना होता है कि अभियुक्त को मादक पदार्थ के बारे में पता था एवं उसका नियंत्रण था। मात्रा को सरकारी अधिसूचना की सीमाओं से शब्दों में अल्प मात्रा, मध्यम मात्रा (अल्प से अधिक पर व्यावसायिक से कम) या व्यावसायिक मात्रा के रूप में वर्गीकृत किया जाता है। व्यावसायिक मात्रा एवं कुछ सूचीबद्ध अपराधों के लिए जमानत पर अतिरिक्त शर्तें हैं, जिनमें सरकारी वकील को सुनना एवं उचित आधारों के बारे में संतुष्टि शामिल है।",
    practicalRecordEn: "Recovery memo on place and control, weighment memo, FSL quantity finding, bail application and reply before Special Court (NDPS) Sangrur.",
    practicalRecordPa: "ਥਾਂ ਅਤੇ ਕੰਟਰੋਲ ਬਾਰੇ ਬਰਾਮਦਗੀ ਮੈਮੋ, ਤੋਲ ਮੈਮੋ, ਐਫ਼.ਐਸ.ਐਲ. ਮਾਤਰਾ ਨਤੀਜਾ, ਸਪੈਸ਼ਲ ਕੋਰਟ (NDPS) ਸੰਗਰੂਰ ਵਿੱਚ ਜ਼ਮਾਨਤ ਅਰਜ਼ੀ ਅਤੇ ਜਵਾਬ।",
    practicalRecordHi: "स्थान एवं नियंत्रण पर बरामदगी मेमो, तौल मेमो, एफएसएल मात्रा निष्कर्ष, विशेष न्यायालय (NDPS) संगरूर में जमानत आवेदन एवं जवाब।",
    checklistEn: ["Identify who had control of the place or vehicle of recovery.","Classify the quantity band in words from the notification, not from memory.","Check whether the additional bail conditions are argued on both sides."],
    checklistPa: ["ਪਛਾਣ ਕਰੋ ਕਿ ਬਰਾਮਦਗੀ ਵਾਲੀ ਥਾਂ ਜਾਂ ਵਾਹਨ ਤੇ ਕਿਸ ਦਾ ਕੰਟਰੋਲ ਸੀ।","ਮਾਤਰਾ ਵਰਗ ਨੂੰ ਯਾਦ ਤੋਂ ਨਹੀਂ, ਨੋਟੀਫਿਕੇਸ਼ਨ ਤੋਂ ਸ਼ਬਦਾਂ ਵਿੱਚ ਵਰਗੀਕ੍ਰਿਤ ਕਰੋ।","ਜਾਂਚੋ ਕਿ ਦੋਵੇਂ ਧਿਰਾਂ ਨੇ ਵਾਧੂ ਜ਼ਮਾਨਤ ਸ਼ਰਤਾਂ ਤੇ ਦਲੀਲ ਦਿੱਤੀ ਹੈ।"],
    checklistHi: ["पहचानें कि बरामदगी वाले स्थान या वाहन पर किसका नियंत्रण था।","मात्रा वर्ग को याद से नहीं, अधिसूचना से शब्दों में वर्गीकृत करें।","जांचें कि दोनों पक्षों ने अतिरिक्त जमानत शर्तों पर दलील दी है।"],
    syntheticFileExcerpt: {
      syntheticMarker: "FICTIONAL CASE FILE · SYNTH-P16-NDPS-2026-032 (SYNTHETIC · EDUCATIONAL ONLY)",
      policeStation: "PS Sunam City, District Sangrur (Synthetic Training Record)",
      courtForum: "Special Court (NDPS), Sangrur",
      documentTitleEn: "Synthetic NDPS Training File Note — Stage 06",
      documentTitlePa: "ਕਾਲਪਨਿਕ ਸਿਖਲਾਈ ਫ਼ਾਈਲ ਨੋਟ — ਪੜਾਅ 06",
      documentTitleHi: "काल्पनिक प्रशिक्षण फाइल नोट — चरण 06",
      excerptEn: "[FICTIONAL] Synthetic accused \"B\" seeks bail before the Special Court (NDPS), Sangrur; prosecution says the quantity falls in the commercial quantity band (training description only).",
      excerptPa: "[ਕਾਲਪਨਿਕ] ਸਿਖਲਾਈ ਰਿਕਾਰਡ: ਸੁਚੇਤ ਕਬਜ਼ਾ, ਮਾਤਰਾ ਵਰਗੀਕਰਨ (ਥੋੜ੍ਹੀ / ਦਰਮਿਆਨੀ / ਵਪਾਰਕ) ਅਤੇ ਜ਼ਮਾਨਤ ਪਾਬੰਦੀਆਂ. ਅਸਲ ਧਿਰਾਂ ਜਾਂ ਮੁਕੱਦਮਿਆਂ ਨਾਲ ਕੋਈ ਸੰਬੰਧ ਨਹੀਂ।",
      excerptHi: "[काल्पनिक] प्रशिक्षण रिकॉर्ड: सचेत कब्जा, मात्रा वर्गीकरण (अल्प / मध्यम / व्यावसायिक) एवं जमानत प्रतिबंध. वास्तविक पक्षों या मामलों से कोई संबंध नहीं।",
    },
    officialSourceLocator: {
      actTitle: "The Narcotic Drugs and Psychotropic Substances Act, 1985",
      sectionLocator: "NDPS Act, 1985 ss. 35 & 54 (presumptions), s. 37 (bail restrictions); quantity notifications (thresholds pending legal review)",
      officialSourceUrl: 'https://www.indiacode.nic.in/',
      officialDomain: 'indiacode.nic.in',
      fourPartStatus: 'pending_sole_owner_4_part_verification',
      note: 'Official URL is a locator only; Sole-Owner 4-part verification is required before live legal reliance.',
    },
    legalReviewRequired: true,
    editorialStage: 'draft',
    precedentTreatmentStatus: 'unverified',
    filingReady: false,
  },
  {
    id: "p16-stage-7-arms-licensing-possession",
    trackId: "arms",
    stageNumber: 7,
    titleEn: "Arms Act Licensing and Unlicensed Possession",
    titlePa: "ਆਰਮਜ਼ ਐਕਟ ਲਾਇਸੈਂਸ ਅਤੇ ਬਿਨਾਂ ਲਾਇਸੈਂਸ ਕਬਜ਼ਾ",
    titleHi: "आर्म्स एक्ट लाइसेंस एवं बिना लाइसेंस कब्जा",
    specialStatuteProvision: "Arms Act, 1959 ss. 3 & 25 (and Arms Rules on licence conditions)",
    comparatorProvision: "No IPC / BNS counterpart (special licensing statute)",
    correspondenceCategory: "equivalent",
    summaryEn: "Study how a licence authorises acquisition, possession and carrying of arms, and how possession without a valid licence, or in breach of licence conditions, is charged. Check the licence validity, area, weapon description and ammunition limit against the recovered weapon.",
    summaryPa: "ਅਧਿਐਨ ਕਰੋ ਕਿ ਲਾਇਸੈਂਸ ਹਥਿਆਰ ਖਰੀਦਣ, ਰੱਖਣ ਅਤੇ ਲਿਜਾਣ ਦੀ ਇਜਾਜ਼ਤ ਕਿਵੇਂ ਦਿੰਦਾ ਹੈ, ਅਤੇ ਬਿਨਾਂ ਜਾਇਜ਼ ਲਾਇਸੈਂਸ ਜਾਂ ਲਾਇਸੈਂਸ ਸ਼ਰਤਾਂ ਦੀ ਉਲੰਘਣਾ ਵਿੱਚ ਕਬਜ਼ੇ ਤੇ ਕਿਵੇਂ ਦੋਸ਼ ਲੱਗਦਾ ਹੈ। ਲਾਇਸੈਂਸ ਦੀ ਮਿਆਦ, ਖੇਤਰ, ਹਥਿਆਰ ਦਾ ਵੇਰਵਾ ਅਤੇ ਗੋਲੀ-ਸਿੱਕੇ ਦੀ ਸੀਮਾ ਨੂੰ ਬਰਾਮਦ ਹਥਿਆਰ ਨਾਲ ਮਿਲਾਓ।",
    summaryHi: "अध्ययन करें कि लाइसेंस हथियार खरीदने, रखने एवं ले जाने की अनुमति कैसे देता है, एवं बिना वैध लाइसेंस या लाइसेंस शर्तों के उल्लंघन में कब्जे पर कैसे आरोप लगता है। लाइसेंस की वैधता, क्षेत्र, हथियार का विवरण एवं कारतूस सीमा को बरामद हथियार से मिलाएं।",
    practicalRecordEn: "Arms licence copy, licence verification report from licensing authority, recovery memo with weapon description.",
    practicalRecordPa: "ਆਰਮਜ਼ ਲਾਇਸੈਂਸ ਦੀ ਕਾਪੀ, ਲਾਇਸੈਂਸ ਅਥਾਰਟੀ ਦੀ ਤਸਦੀਕ ਰਿਪੋਰਟ, ਹਥਿਆਰ ਵੇਰਵੇ ਸਮੇਤ ਬਰਾਮਦਗੀ ਮੈਮੋ।",
    practicalRecordHi: "आर्म्स लाइसेंस की प्रति, लाइसेंस प्राधिकारी की सत्यापन रिपोर्ट, हथियार विवरण सहित बरामदगी मेमो।",
    checklistEn: ["Compare weapon make, bore and serial number with the licence entries.","Check licence validity dates and permitted area.","Ask whether the accused claims licensed possession or safekeeping for another."],
    checklistPa: ["ਹਥਿਆਰ ਦੀ ਬਣਾਵਟ, ਬੋਰ ਅਤੇ ਸੀਰੀਅਲ ਨੰਬਰ ਨੂੰ ਲਾਇਸੈਂਸ ਐਂਟਰੀਆਂ ਨਾਲ ਮਿਲਾਓ।","ਲਾਇਸੈਂਸ ਦੀ ਮਿਆਦ ਦੀਆਂ ਮਿਤੀਆਂ ਅਤੇ ਮਨਜ਼ੂਰ ਖੇਤਰ ਜਾਂਚੋ।","ਪੁੱਛੋ ਕਿ ਕੀ ਦੋਸ਼ੀ ਲਾਇਸੈਂਸਸ਼ੁਦਾ ਕਬਜ਼ੇ ਜਾਂ ਕਿਸੇ ਹੋਰ ਲਈ ਸੰਭਾਲ ਦਾ ਦਾਅਵਾ ਕਰਦਾ ਹੈ।"],
    checklistHi: ["हथियार की बनावट, बोर एवं सीरियल नंबर को लाइसेंस प्रविष्टियों से मिलाएं।","लाइसेंस की वैधता तिथियां एवं अनुमत क्षेत्र जांचें।","पूछें कि क्या अभियुक्त लाइसेंसशुदा कब्जे या किसी अन्य के लिए रखरखाव का दावा करता है।"],
    syntheticFileExcerpt: {
      syntheticMarker: "FICTIONAL CASE FILE · SYNTH-P16-ARMS-2026-033 (SYNTHETIC · EDUCATIONAL ONLY)",
      policeStation: "PS Sunam City, District Sangrur (Synthetic Training Record)",
      courtForum: "SDJM Sunam / Sessions Judge Sangrur",
      documentTitleEn: "Synthetic ARMS Training File Note — Stage 07",
      documentTitlePa: "ਕਾਲਪਨਿਕ ਸਿਖਲਾਈ ਫ਼ਾਈਲ ਨੋਟ — ਪੜਾਅ 07",
      documentTitleHi: "काल्पनिक प्रशिक्षण फाइल नोट — चरण 07",
      excerptEn: "[FICTIONAL] Synthetic accused \"C\" is found near Sunam with a country-made pistol; verification reply from the licensing office says no licence exists in that name.",
      excerptPa: "[ਕਾਲਪਨਿਕ] ਸਿਖਲਾਈ ਰਿਕਾਰਡ: ਆਰਮਜ਼ ਐਕਟ ਲਾਇਸੈਂਸ ਅਤੇ ਬਿਨਾਂ ਲਾਇਸੈਂਸ ਕਬਜ਼ਾ. ਅਸਲ ਧਿਰਾਂ ਜਾਂ ਮੁਕੱਦਮਿਆਂ ਨਾਲ ਕੋਈ ਸੰਬੰਧ ਨਹੀਂ।",
      excerptHi: "[काल्पनिक] प्रशिक्षण रिकॉर्ड: आर्म्स एक्ट लाइसेंस एवं बिना लाइसेंस कब्जा. वास्तविक पक्षों या मामलों से कोई संबंध नहीं।",
    },
    officialSourceLocator: {
      actTitle: "The Arms Act, 1959",
      sectionLocator: "Arms Act, 1959 ss. 3 & 25 (and Arms Rules on licence conditions)",
      officialSourceUrl: 'https://www.indiacode.nic.in/',
      officialDomain: 'indiacode.nic.in',
      fourPartStatus: 'pending_sole_owner_4_part_verification',
      note: 'Official URL is a locator only; Sole-Owner 4-part verification is required before live legal reliance.',
    },
    legalReviewRequired: true,
    editorialStage: 'draft',
    precedentTreatmentStatus: 'unverified',
    filingReady: false,
  },
  {
    id: "p16-stage-8-arms-recovery-forensic",
    trackId: "arms",
    stageNumber: 8,
    titleEn: "Arms Recovery, Sealing and Forensic / Armourer Examination",
    titlePa: "ਹਥਿਆਰ ਬਰਾਮਦਗੀ, ਸੀਲਿੰਗ ਅਤੇ ਫੋਰੈਂਸਿਕ / ਅਸਲਾਸਾਜ਼ ਜਾਂਚ",
    titleHi: "हथियार बरामदगी, सीलिंग एवं फोरेंसिक / अस्लाहकार जांच",
    specialStatuteProvision: "Arms Act, 1959 read with BNSS 2023 seizure procedure and BSA 2023 expert opinion provisions",
    comparatorProvision: "CrPC 1973 seizure procedure and IEA 1872 expert opinion (procedure carried forward with changes)",
    correspondenceCategory: "partial_correspondence",
    summaryEn: "Follow the recovered weapon and cartridges from the spot to sealing, deposit in the malkhana and examination by the forensic laboratory or armourer, including whether the weapon was in working order and whether cartridges were live. Check the chain of custody and independent witnesses.",
    summaryPa: "ਬਰਾਮਦ ਹਥਿਆਰ ਅਤੇ ਕਾਰਤੂਸਾਂ ਨੂੰ ਮੌਕੇ ਤੋਂ ਸੀਲਿੰਗ, ਮਾਲਖ਼ਾਨੇ ਵਿੱਚ ਜਮ੍ਹਾਂ ਅਤੇ ਫੋਰੈਂਸਿਕ ਪ੍ਰਯੋਗਸ਼ਾਲਾ ਜਾਂ ਅਸਲਾਸਾਜ਼ ਦੀ ਜਾਂਚ ਤੱਕ ਫਾਲੋ ਕਰੋ, ਜਿਸ ਵਿੱਚ ਇਹ ਵੀ ਕਿ ਹਥਿਆਰ ਚੱਲਣ ਯੋਗ ਸੀ ਅਤੇ ਕਾਰਤੂਸ ਜ਼ਿੰਦਾ ਸਨ। ਸਬੂਤ ਦੀ ਲੜੀ ਅਤੇ ਸੁਤੰਤਰ ਗਵਾਹਾਂ ਦੀ ਜਾਂਚ ਕਰੋ।",
    summaryHi: "बरामद हथियार एवं कारतूसों को मौके से सीलिंग, मालखाने में जमा एवं फोरेंसिक प्रयोगशाला या अस्लाहकार की जांच तक फॉलो करें, जिसमें यह भी कि हथियार चलने योग्य था एवं कारतूस जिंदा थे। साक्ष्य श्रृंखला एवं स्वतंत्र गवाहों की जांच करें।",
    practicalRecordEn: "Recovery memo, sketch of weapon, sealed parcel, malkhana entry, armourer / FSL report.",
    practicalRecordPa: "ਬਰਾਮਦਗੀ ਮੈਮੋ, ਹਥਿਆਰ ਦਾ ਖਾਕਾ, ਸੀਲਬੰਦ ਪਾਰਸਲ, ਮਾਲਖ਼ਾਨਾ ਐਂਟਰੀ, ਅਸਲਾਸਾਜ਼ / ਐਫ਼.ਐਸ.ਐਲ. ਰਿਪੋਰਟ।",
    practicalRecordHi: "बरामदगी मेमो, हथियार का रेखाचित्र, सीलबंद पार्सल, मालखाना प्रविष्टि, अस्लाहकार / एफएसएल रिपोर्ट।",
    checklistEn: ["Check that the weapon sketch and description match the parcel seals.","Read the armourer opinion on whether the weapon was serviceable.","Note whether public witnesses were joined at recovery."],
    checklistPa: ["ਜਾਂਚੋ ਕਿ ਹਥਿਆਰ ਦਾ ਖਾਕਾ ਅਤੇ ਵੇਰਵਾ ਪਾਰਸਲ ਦੀਆਂ ਮੋਹਰਾਂ ਨਾਲ ਮੇਲ ਖਾਂਦਾ ਹੈ।","ਅਸਲਾਸਾਜ਼ ਦੀ ਰਾਏ ਪੜ੍ਹੋ ਕਿ ਹਥਿਆਰ ਚੱਲਣ ਯੋਗ ਸੀ ਜਾਂ ਨਹੀਂ।","ਨੋਟ ਕਰੋ ਕਿ ਬਰਾਮਦਗੀ ਵੇਲੇ ਆਮ ਗਵਾਹ ਸ਼ਾਮਲ ਕੀਤੇ ਗਏ ਸਨ।"],
    checklistHi: ["जांचें कि हथियार का रेखाचित्र एवं विवरण पार्सल की मुहरों से मेल खाता है।","अस्लाहकार की राय पढ़ें कि हथियार चलने योग्य था या नहीं।","नोट करें कि बरामदगी के समय आम गवाह शामिल किए गए थे।"],
    syntheticFileExcerpt: {
      syntheticMarker: "FICTIONAL CASE FILE · SYNTH-P16-ARMS-2026-033 (SYNTHETIC · EDUCATIONAL ONLY)",
      policeStation: "PS Sunam City, District Sangrur (Synthetic Training Record)",
      courtForum: "SDJM Sunam / Sessions Judge Sangrur",
      documentTitleEn: "Synthetic ARMS Training File Note — Stage 08",
      documentTitlePa: "ਕਾਲਪਨਿਕ ਸਿਖਲਾਈ ਫ਼ਾਈਲ ਨੋਟ — ਪੜਾਅ 08",
      documentTitleHi: "काल्पनिक प्रशिक्षण फाइल नोट — चरण 08",
      excerptEn: "[FICTIONAL] Recovered pistol and two cartridges sealed at the spot; parcel deposited in malkhana; armourer report describes the weapon as in working order.",
      excerptPa: "[ਕਾਲਪਨਿਕ] ਸਿਖਲਾਈ ਰਿਕਾਰਡ: ਹਥਿਆਰ ਬਰਾਮਦਗੀ, ਸੀਲਿੰਗ ਅਤੇ ਫੋਰੈਂਸਿਕ / ਅਸਲਾਸਾਜ਼ ਜਾਂਚ. ਅਸਲ ਧਿਰਾਂ ਜਾਂ ਮੁਕੱਦਮਿਆਂ ਨਾਲ ਕੋਈ ਸੰਬੰਧ ਨਹੀਂ।",
      excerptHi: "[काल्पनिक] प्रशिक्षण रिकॉर्ड: हथियार बरामदगी, सीलिंग एवं फोरेंसिक / अस्लाहकार जांच. वास्तविक पक्षों या मामलों से कोई संबंध नहीं।",
    },
    officialSourceLocator: {
      actTitle: "The Arms Act, 1959",
      sectionLocator: "Arms Act, 1959 read with BNSS 2023 seizure procedure and BSA 2023 expert opinion provisions",
      officialSourceUrl: 'https://www.indiacode.nic.in/',
      officialDomain: 'indiacode.nic.in',
      fourPartStatus: 'pending_sole_owner_4_part_verification',
      note: 'Official URL is a locator only; Sole-Owner 4-part verification is required before live legal reliance.',
    },
    legalReviewRequired: true,
    editorialStage: 'draft',
    precedentTreatmentStatus: 'unverified',
    filingReady: false,
  },
  {
    id: "p16-stage-9-arms-sanction",
    trackId: "arms",
    stageNumber: 9,
    titleEn: "Sanction for Prosecution under the Arms Act",
    titlePa: "ਆਰਮਜ਼ ਐਕਟ ਅਧੀਨ ਮੁਕੱਦਮਾ ਚਲਾਉਣ ਦੀ ਮਨਜ਼ੂਰੀ",
    titleHi: "आर्म्स एक्ट के तहत अभियोजन की मंजूरी",
    specialStatuteProvision: "Arms Act, 1959 s. 39 (previous sanction of the District Magistrate)",
    comparatorProvision: "No IPC / BNS counterpart (special sanction requirement)",
    correspondenceCategory: "equivalent",
    summaryEn: "Prosecution for specified Arms Act offences requires previous sanction of the District Magistrate. Check that the sanction identifies the accused, the weapon and the offence, and that the sanctioning authority applied its mind to the recovered material and reports.",
    summaryPa: "ਆਰਮਜ਼ ਐਕਟ ਦੇ ਕੁਝ ਅਪਰਾਧਾਂ ਲਈ ਮੁਕੱਦਮਾ ਚਲਾਉਣ ਵਾਸਤੇ ਜ਼ਿਲ੍ਹਾ ਮੈਜਿਸਟ੍ਰੇਟ ਦੀ ਪੂਰਵ ਮਨਜ਼ੂਰੀ ਲੋੜੀਂਦੀ ਹੈ। ਜਾਂਚੋ ਕਿ ਮਨਜ਼ੂਰੀ ਵਿੱਚ ਦੋਸ਼ੀ, ਹਥਿਆਰ ਅਤੇ ਅਪਰਾਧ ਦੀ ਪਛਾਣ ਹੈ ਅਤੇ ਮਨਜ਼ੂਰੀ ਦੇਣ ਵਾਲੀ ਅਥਾਰਟੀ ਨੇ ਬਰਾਮਦ ਸਮੱਗਰੀ ਅਤੇ ਰਿਪੋਰਟਾਂ ਤੇ ਵਿਚਾਰ ਕੀਤਾ।",
    summaryHi: "आर्म्स एक्ट के कुछ अपराधों के लिए अभियोजन हेतु जिला मजिस्ट्रेट की पूर्व मंजूरी आवश्यक है। जांचें कि मंजूरी में अभियुक्त, हथियार एवं अपराध की पहचान है एवं मंजूरी देने वाले प्राधिकारी ने बरामद सामग्री एवं रिपोर्टों पर विचार किया।",
    practicalRecordEn: "District Magistrate sanction order, police report (challan), armourer report annexed to sanction request.",
    practicalRecordPa: "ਜ਼ਿਲ੍ਹਾ ਮੈਜਿਸਟ੍ਰੇਟ ਦਾ ਮਨਜ਼ੂਰੀ ਹੁਕਮ, ਪੁਲਿਸ ਰਿਪੋਰਟ (ਚਲਾਨ), ਮਨਜ਼ੂਰੀ ਬੇਨਤੀ ਨਾਲ ਨੱਥੀ ਅਸਲਾਸਾਜ਼ ਰਿਪੋਰਟ।",
    practicalRecordHi: "जिला मजिस्ट्रेट का मंजूरी आदेश, पुलिस रिपोर्ट (चालान), मंजूरी अनुरोध के साथ संलग्न अस्लाहकार रिपोर्ट।",
    checklistEn: ["Confirm the sanction predates taking cognizance.","Match accused name and weapon description in sanction and challan.","List defence objections on non-application of mind."],
    checklistPa: ["ਪੁਸ਼ਟੀ ਕਰੋ ਕਿ ਮਨਜ਼ੂਰੀ ਸੰਗਿਆਨ ਲੈਣ ਤੋਂ ਪਹਿਲਾਂ ਦੀ ਹੈ।","ਮਨਜ਼ੂਰੀ ਅਤੇ ਚਲਾਨ ਵਿੱਚ ਦੋਸ਼ੀ ਦਾ ਨਾਮ ਅਤੇ ਹਥਿਆਰ ਦਾ ਵੇਰਵਾ ਮਿਲਾਓ।","ਬਿਨਾਂ ਵਿਚਾਰ ਕੀਤੇ ਮਨਜ਼ੂਰੀ ਤੇ ਬਚਾਅ ਪੱਖ ਦੇ ਇਤਰਾਜ਼ ਸੂਚੀਬੱਧ ਕਰੋ।"],
    checklistHi: ["पुष्टि करें कि मंजूरी संज्ञान लेने से पहले की है।","मंजूरी एवं चालान में अभियुक्त का नाम एवं हथियार का विवरण मिलाएं।","बिना विचार की गई मंजूरी पर बचाव पक्ष की आपत्तियां सूचीबद्ध करें।"],
    syntheticFileExcerpt: {
      syntheticMarker: "FICTIONAL CASE FILE · SYNTH-P16-ARMS-2026-033 (SYNTHETIC · EDUCATIONAL ONLY)",
      policeStation: "PS Sunam City, District Sangrur (Synthetic Training Record)",
      courtForum: "SDJM Sunam / Sessions Judge Sangrur",
      documentTitleEn: "Synthetic ARMS Training File Note — Stage 09",
      documentTitlePa: "ਕਾਲਪਨਿਕ ਸਿਖਲਾਈ ਫ਼ਾਈਲ ਨੋਟ — ਪੜਾਅ 09",
      documentTitleHi: "काल्पनिक प्रशिक्षण फाइल नोट — चरण 09",
      excerptEn: "[FICTIONAL] Sanction order of the District Magistrate placed before SDJM Sunam with the challan against synthetic accused \"C\".",
      excerptPa: "[ਕਾਲਪਨਿਕ] ਸਿਖਲਾਈ ਰਿਕਾਰਡ: ਆਰਮਜ਼ ਐਕਟ ਅਧੀਨ ਮੁਕੱਦਮਾ ਚਲਾਉਣ ਦੀ ਮਨਜ਼ੂਰੀ. ਅਸਲ ਧਿਰਾਂ ਜਾਂ ਮੁਕੱਦਮਿਆਂ ਨਾਲ ਕੋਈ ਸੰਬੰਧ ਨਹੀਂ।",
      excerptHi: "[काल्पनिक] प्रशिक्षण रिकॉर्ड: आर्म्स एक्ट के तहत अभियोजन की मंजूरी. वास्तविक पक्षों या मामलों से कोई संबंध नहीं।",
    },
    officialSourceLocator: {
      actTitle: "The Arms Act, 1959",
      sectionLocator: "Arms Act, 1959 s. 39 (previous sanction of the District Magistrate)",
      officialSourceUrl: 'https://www.indiacode.nic.in/',
      officialDomain: 'indiacode.nic.in',
      fourPartStatus: 'pending_sole_owner_4_part_verification',
      note: 'Official URL is a locator only; Sole-Owner 4-part verification is required before live legal reliance.',
    },
    legalReviewRequired: true,
    editorialStage: 'draft',
    precedentTreatmentStatus: 'unverified',
    filingReady: false,
  },
];

export const PHASE16_TRACKS: readonly Phase16Track[] = (
  [
    {
      id: 'vigilance',
      titleEn: 'Vigilance & Anti-Corruption (PC Act)',
      titlePa: 'ਵਿਜੀਲੈਂਸ ਅਤੇ ਭ੍ਰਿਸ਼ਟਾਚਾਰ ਵਿਰੋਧੀ (PC Act)',
      titleHi: 'सतर्कता एवं भ्रष्टाचार निरोध (PC Act)',
      statuteEn: 'The Prevention of Corruption Act, 1988 (as amended 2018)',
      syntheticCaseFileId: 'SYNTH-P16-VIG-2026-031',
      settingEn: 'Vigilance Bureau Sangrur · Special Judge (PC Act), Sangrur · Sunam office (fictional)',
      complementsSpecialStatutesSlug: 'corruption',
    },
    {
      id: 'ndps',
      titleEn: 'NDPS: Search, Sampling, Possession & Bail',
      titlePa: 'NDPS: ਤਲਾਸ਼ੀ, ਨਮੂਨਾਕਰਨ, ਕਬਜ਼ਾ ਅਤੇ ਜ਼ਮਾਨਤ',
      titleHi: 'NDPS: तलाशी, नमूनाकरण, कब्जा एवं जमानत',
      statuteEn: 'The Narcotic Drugs and Psychotropic Substances Act, 1985',
      syntheticCaseFileId: 'SYNTH-P16-NDPS-2026-032',
      settingEn: 'PS Sunam City, District Sangrur · Special Court (NDPS), Sangrur (fictional)',
      complementsSpecialStatutesSlug: 'ndps',
    },
    {
      id: 'arms',
      titleEn: 'Arms Act: Licensing, Recovery & Sanction',
      titlePa: 'ਆਰਮਜ਼ ਐਕਟ: ਲਾਇਸੈਂਸ, ਬਰਾਮਦਗੀ ਅਤੇ ਮਨਜ਼ੂਰੀ',
      titleHi: 'आर्म्स एक्ट: लाइसेंस, बरामदगी एवं मंजूरी',
      statuteEn: 'The Arms Act, 1959',
      syntheticCaseFileId: 'SYNTH-P16-ARMS-2026-033',
      settingEn: 'PS Sunam City · SDJM Sunam · District Magistrate Sangrur (fictional)',
      complementsSpecialStatutesSlug: 'arms',
    },
  ] as const
).map((t) => ({
  ...t,
  syntheticBadge: `SYNTHETIC TRAINING RECORD · ${t.syntheticCaseFileId} · FICTIONAL`,
  stageIds: VIGILANCE_NDPS_ARMS_JOURNEY_STAGES.filter((s) => s.trackId === t.id).map((s) => s.id),
  filingReady: false as const,
}));

export interface Phase16StatutoryCrosswalkRow {
  id: string;
  trackId: Phase16TrackId;
  topic: string;
  specialStatuteProvision: string;
  predecessorOrComparatorProvision: string;
  correspondenceCategory: StatutoryCorrespondenceCategory;
  practicalDifferenceEn: string;
  practicalDifferencePa: string;
  practicalDifferenceHi: string;
  legalReviewRequired: boolean;
}

export const PHASE16_STATUTORY_CROSSWALK: readonly Phase16StatutoryCrosswalkRow[] = [
  {
    id: 'p16-cw-arms-licence',
    trackId: 'arms',
    topic: 'Licence Requirement for Acquisition and Possession of Arms',
    specialStatuteProvision: 'Arms Act, 1959 s. 3',
    predecessorOrComparatorProvision: 'Arms Act licensing scheme (continuing special statute; not displaced by BNS 2023)',
    correspondenceCategory: 'equivalent',
    practicalDifferenceEn: 'The licensing requirement for arms continues as a special statute alongside the new criminal codes; verify any later amendments.',
    practicalDifferencePa: 'ਹਥਿਆਰਾਂ ਲਈ ਲਾਇਸੈਂਸ ਦੀ ਲੋੜ ਨਵੇਂ ਫ਼ੌਜਦਾਰੀ ਕਾਨੂੰਨਾਂ ਦੇ ਨਾਲ ਵਿਸ਼ੇਸ਼ ਕਾਨੂੰਨ ਵਜੋਂ ਜਾਰੀ ਹੈ; ਬਾਅਦ ਦੀਆਂ ਸੋਧਾਂ ਦੀ ਤਸਦੀਕ ਕਰੋ।',
    practicalDifferenceHi: 'हथियारों के लिए लाइसेंस की आवश्यकता नए आपराधिक कानूनों के साथ विशेष कानून के रूप में जारी है; बाद के संशोधनों का सत्यापन करें।',
    legalReviewRequired: true,
  },
  {
    id: 'p16-cw-arms-sanction',
    trackId: 'arms',
    topic: 'Previous Sanction of District Magistrate',
    specialStatuteProvision: 'Arms Act, 1959 s. 39',
    predecessorOrComparatorProvision: 'Arms Act sanction requirement (continuing special statute)',
    correspondenceCategory: 'equivalent',
    practicalDifferenceEn: 'Previous sanction of the District Magistrate remains a pre-condition for prosecution of specified Arms Act offences.',
    practicalDifferencePa: 'ਜ਼ਿਲ੍ਹਾ ਮੈਜਿਸਟ੍ਰੇਟ ਦੀ ਪੂਰਵ ਮਨਜ਼ੂਰੀ ਆਰਮਜ਼ ਐਕਟ ਦੇ ਕੁਝ ਅਪਰਾਧਾਂ ਲਈ ਮੁਕੱਦਮੇ ਦੀ ਪੂਰਵ-ਸ਼ਰਤ ਬਣੀ ਹੋਈ ਹੈ।',
    practicalDifferenceHi: 'जिला मजिस्ट्रेट की पूर्व मंजूरी आर्म्स एक्ट के कुछ अपराधों के लिए अभियोजन की पूर्व-शर्त बनी हुई है।',
    legalReviewRequired: true,
  },
  {
    id: 'p16-cw-ndps-bail',
    trackId: 'ndps',
    topic: 'NDPS Bail Restrictions vs General Bail',
    specialStatuteProvision: 'NDPS Act, 1985 s. 37',
    predecessorOrComparatorProvision: 'BNSS 2023 ss. 480–483 (general bail provisions)',
    correspondenceCategory: 'partial_correspondence',
    practicalDifferenceEn: 'General BNSS bail procedure applies, but NDPS s. 37 adds restrictions for commercial quantity and certain listed offences.',
    practicalDifferencePa: 'ਆਮ BNSS ਜ਼ਮਾਨਤ ਪ੍ਰਕਿਰਿਆ ਲਾਗੂ ਹੁੰਦੀ ਹੈ, ਪਰ NDPS ਧਾਰਾ 37 ਵਪਾਰਕ ਮਾਤਰਾ ਅਤੇ ਕੁਝ ਸੂਚੀਬੱਧ ਅਪਰਾਧਾਂ ਲਈ ਵਾਧੂ ਪਾਬੰਦੀਆਂ ਲਗਾਉਂਦੀ ਹੈ।',
    practicalDifferenceHi: 'सामान्य BNSS जमानत प्रक्रिया लागू होती है, पर NDPS धारा 37 व्यावसायिक मात्रा एवं कुछ सूचीबद्ध अपराधों के लिए अतिरिक्त प्रतिबंध लगाती है।',
    legalReviewRequired: true,
  },
  {
    id: 'p16-cw-ndps-sampling',
    trackId: 'ndps',
    topic: 'NDPS Sampling, Inventory and Disposal',
    specialStatuteProvision: 'NDPS Act, 1985 s. 52A',
    predecessorOrComparatorProvision: 'General seizure and custody procedure under BNSS 2023',
    correspondenceCategory: 'partial_correspondence',
    practicalDifferenceEn: 'NDPS sampling and inventory certification before a Magistrate is a statute-specific safeguard beyond general seizure procedure.',
    practicalDifferencePa: 'ਮੈਜਿਸਟ੍ਰੇਟ ਸਾਹਮਣੇ NDPS ਨਮੂਨਾਕਰਨ ਅਤੇ ਇਨਵੈਂਟਰੀ ਤਸਦੀਕ ਆਮ ਜ਼ਬਤੀ ਪ੍ਰਕਿਰਿਆ ਤੋਂ ਵੱਖ ਕਾਨੂੰਨ-ਵਿਸ਼ੇਸ਼ ਸੁਰੱਖਿਆ ਉਪਾਅ ਹੈ।',
    practicalDifferenceHi: 'मजिस्ट्रेट के समक्ष NDPS नमूनाकरण एवं इन्वेंट्री प्रमाणन सामान्य जब्ती प्रक्रिया से अलग कानून-विशिष्ट सुरक्षा उपाय है।',
    legalReviewRequired: true,
  },
  {
    id: 'p16-cw-pc-17a',
    trackId: 'vigilance',
    topic: 'Prior Approval for Investigation of Public Servants (2018 Amendment)',
    specialStatuteProvision: 'Prevention of Corruption Act, 1988 s. 17A (inserted 2018)',
    predecessorOrComparatorProvision: 'No counterpart in the pre-2018 PC Act text',
    correspondenceCategory: 'newly_introduced',
    practicalDifferenceEn: 'The 2018 amendment introduced a prior-approval requirement for certain investigations relating to official decisions; scope is pending legal review.',
    practicalDifferencePa: '2018 ਦੀ ਸੋਧ ਨੇ ਸਰਕਾਰੀ ਫ਼ੈਸਲਿਆਂ ਨਾਲ ਸੰਬੰਧਿਤ ਕੁਝ ਜਾਂਚਾਂ ਲਈ ਪੂਰਵ-ਪ੍ਰਵਾਨਗੀ ਦੀ ਲੋੜ ਸ਼ਾਮਲ ਕੀਤੀ; ਦਾਇਰਾ ਕਾਨੂੰਨੀ ਸਮੀਖਿਆ ਲਈ ਬਾਕੀ ਹੈ।',
    practicalDifferenceHi: '2018 के संशोधन ने सरकारी निर्णयों से संबंधित कुछ जांचों के लिए पूर्व-अनुमोदन की आवश्यकता जोड़ी; दायरा कानूनी समीक्षा के लिए शेष है।',
    legalReviewRequired: true,
  },
  {
    id: 'p16-cw-pc-bribe-giver',
    trackId: 'vigilance',
    topic: 'Offence by Person Giving a Bribe (2018 Amendment)',
    specialStatuteProvision: 'Prevention of Corruption Act, 1988 s. 8 (substituted 2018)',
    predecessorOrComparatorProvision: 'No direct earlier PC Act offence of giving a bribe (abetment provisions applied)',
    correspondenceCategory: 'newly_introduced',
    practicalDifferenceEn: 'Giving an undue advantage became a distinct offence, with a protection for persons compelled to give it who report promptly; details pending legal review.',
    practicalDifferencePa: 'ਨਾਜਾਇਜ਼ ਲਾਭ ਦੇਣਾ ਵੱਖਰਾ ਅਪਰਾਧ ਬਣ ਗਿਆ, ਅਤੇ ਮਜਬੂਰ ਕੀਤੇ ਗਏ ਅਤੇ ਤੁਰੰਤ ਰਿਪੋਰਟ ਕਰਨ ਵਾਲੇ ਵਿਅਕਤੀਆਂ ਲਈ ਸੁਰੱਖਿਆ ਹੈ; ਵੇਰਵੇ ਕਾਨੂੰਨੀ ਸਮੀਖਿਆ ਲਈ ਬਾਕੀ।',
    practicalDifferenceHi: 'अनुचित लाभ देना अलग अपराध बन गया, एवं मजबूर किए गए तथा तुरंत रिपोर्ट करने वाले व्यक्तियों के लिए सुरक्षा है; विवरण कानूनी समीक्षा के लिए शेष।',
    legalReviewRequired: true,
  },
  {
    id: 'p16-cw-ipc-corruption',
    trackId: 'vigilance',
    topic: 'IPC Corruption Offences Replaced by the PC Act',
    specialStatuteProvision: 'Prevention of Corruption Act, 1988 ss. 7–13',
    predecessorOrComparatorProvision: 'IPC 1860 ss. 161–165A (repealed by the PC Act, 1988)',
    correspondenceCategory: 'repealed',
    practicalDifferenceEn: 'The IPC provisions on bribery of public servants were repealed and replaced by the PC Act, later restructured by the 2018 amendment.',
    practicalDifferencePa: 'ਲੋਕ ਸੇਵਕਾਂ ਦੀ ਰਿਸ਼ਵਤ ਬਾਰੇ IPC ਵਿਵਸਥਾਵਾਂ ਰੱਦ ਕਰਕੇ PC Act ਨਾਲ ਬਦਲੀਆਂ ਗਈਆਂ, ਜਿਸ ਨੂੰ ਬਾਅਦ ਵਿੱਚ 2018 ਦੀ ਸੋਧ ਨੇ ਮੁੜ ਢਾਲਿਆ।',
    practicalDifferenceHi: 'लोक सेवकों की रिश्वत संबंधी IPC प्रावधान निरस्त कर PC Act से बदले गए, जिसे बाद में 2018 के संशोधन ने पुनर्गठित किया।',
    legalReviewRequired: true,
  },
  {
    id: 'p16-cw-pc-13-1-d',
    trackId: 'vigilance',
    topic: 'Earlier Criminal Misconduct Formulation (PC Act s. 13(1)(d))',
    specialStatuteProvision: 'Prevention of Corruption Act, 1988 s. 7 (restructured 2018)',
    predecessorOrComparatorProvision: 'PC Act s. 13(1)(d) as it stood before the 2018 amendment (omitted / substituted)',
    correspondenceCategory: 'repealed',
    practicalDifferenceEn: 'The earlier criminal-misconduct formulation was omitted or substituted by the 2018 amendment; transition for pending matters needs legal review.',
    practicalDifferencePa: 'ਅਪਰਾਧਿਕ ਦੁਰਾਚਾਰ ਦੀ ਪਹਿਲੀ ਵਿਵਸਥਾ 2018 ਦੀ ਸੋਧ ਨਾਲ ਹਟਾਈ ਜਾਂ ਬਦਲੀ ਗਈ; ਬਕਾਇਆ ਮਾਮਲਿਆਂ ਲਈ ਤਬਦੀਲੀ ਕਾਨੂੰਨੀ ਸਮੀਖਿਆ ਮੰਗਦੀ ਹੈ।',
    practicalDifferenceHi: 'आपराधिक कदाचार का पूर्व प्रावधान 2018 के संशोधन से हटाया या बदला गया; लंबित मामलों के लिए संक्रमण कानूनी समीक्षा मांगता है।',
    legalReviewRequired: true,
  },
];

export interface Phase16ChecklistItem {
  id: string;
  trackId: Phase16TrackId;
  labelEn: string;
  labelPa: string;
  labelHi: string;
}

export const PHASE16_MEMORY_ONLY_CHECKLIST: readonly Phase16ChecklistItem[] = [
  { id: 'p16-chk-1', trackId: 'vigilance', labelEn: 'Demand verified before trap and recorded in writing', labelPa: 'ਟਰੈਪ ਤੋਂ ਪਹਿਲਾਂ ਮੰਗ ਦੀ ਤਸਦੀਕ ਅਤੇ ਲਿਖਤੀ ਰਿਕਾਰਡ', labelHi: 'ट्रैप से पहले मांग का सत्यापन एवं लिखित रिकॉर्ड' },
  { id: 'p16-chk-2', trackId: 'vigilance', labelEn: 'Sanction order checked for competent authority and application of mind', labelPa: 'ਮਨਜ਼ੂਰੀ ਹੁਕਮ ਵਿੱਚ ਸਮਰੱਥ ਅਥਾਰਟੀ ਅਤੇ ਵਿਚਾਰ ਦੀ ਜਾਂਚ', labelHi: 'मंजूरी आदेश में सक्षम प्राधिकारी एवं विचार की जांच' },
  { id: 'p16-chk-3', trackId: 'ndps', labelEn: 'Personal search option memo (Gazetted Officer / Magistrate) checked', labelPa: 'ਨਿੱਜੀ ਤਲਾਸ਼ੀ ਚੋਣ ਮੈਮੋ (ਗਜ਼ਟਿਡ ਅਧਿਕਾਰੀ / ਮੈਜਿਸਟ੍ਰੇਟ) ਦੀ ਜਾਂਚ', labelHi: 'व्यक्तिगत तलाशी विकल्प मेमो (राजपत्रित अधिकारी / मजिस्ट्रेट) की जांच' },
  { id: 'p16-chk-4', trackId: 'ndps', labelEn: 'Sampling, inventory certification and seal chain traced', labelPa: 'ਨਮੂਨਾਕਰਨ, ਇਨਵੈਂਟਰੀ ਤਸਦੀਕ ਅਤੇ ਮੋਹਰ ਲੜੀ ਦੀ ਜਾਂਚ', labelHi: 'नमूनाकरण, इन्वेंट्री प्रमाणन एवं मुहर श्रृंखला की जांच' },
  { id: 'p16-chk-5', trackId: 'ndps', labelEn: 'Quantity band classified in words from the official notification', labelPa: 'ਮਾਤਰਾ ਵਰਗ ਸਰਕਾਰੀ ਨੋਟੀਫਿਕੇਸ਼ਨ ਤੋਂ ਸ਼ਬਦਾਂ ਵਿੱਚ ਵਰਗੀਕ੍ਰਿਤ', labelHi: 'मात्रा वर्ग सरकारी अधिसूचना से शब्दों में वर्गीकृत' },
  { id: 'p16-chk-6', trackId: 'arms', labelEn: 'Licence validity and weapon description compared', labelPa: 'ਲਾਇਸੈਂਸ ਮਿਆਦ ਅਤੇ ਹਥਿਆਰ ਵੇਰਵੇ ਦੀ ਤੁਲਨਾ', labelHi: 'लाइसेंस वैधता एवं हथियार विवरण की तुलना' },
  { id: 'p16-chk-7', trackId: 'arms', labelEn: 'Armourer / forensic report and District Magistrate sanction checked', labelPa: 'ਅਸਲਾਸਾਜ਼ / ਫੋਰੈਂਸਿਕ ਰਿਪੋਰਟ ਅਤੇ ਜ਼ਿਲ੍ਹਾ ਮੈਜਿਸਟ੍ਰੇਟ ਮਨਜ਼ੂਰੀ ਦੀ ਜਾਂਚ', labelHi: 'अस्लाहकार / फोरेंसिक रिपोर्ट एवं जिला मजिस्ट्रेट मंजूरी की जांच' },
];

export interface Phase16AssessmentOption {
  id: 'a' | 'b' | 'c' | 'd';
  labelEn: string;
  labelPa: string;
  labelHi: string;
}

export interface Phase16AssessmentQuestion {
  id: string;
  trackId: Phase16TrackId;
  stageId: string;
  promptEn: string;
  promptPa: string;
  promptHi: string;
  options: Phase16AssessmentOption[];
  correctOptionId: 'a' | 'b' | 'c' | 'd';
  rationaleEn: string;
  rationalePa: string;
  rationaleHi: string;
  statutoryRef: string;
}

export const PHASE16_ASSESSMENT_QUESTIONS: readonly Phase16AssessmentQuestion[] = [
  {
    id: 'p16-q1-demand-acceptance',
    trackId: 'vigilance',
    stageId: 'p16-stage-2-vigilance-demand-acceptance',
    promptEn: 'In a vigilance trap case, what must the prosecution prove besides recovery of tainted currency?',
    promptPa: 'ਵਿਜੀਲੈਂਸ ਟਰੈਪ ਮਾਮਲੇ ਵਿੱਚ ਦਾਗ਼ਦਾਰ ਨੋਟਾਂ ਦੀ ਬਰਾਮਦਗੀ ਤੋਂ ਇਲਾਵਾ ਦੋਸ਼ ਪੱਖ ਨੂੰ ਕੀ ਸਾਬਤ ਕਰਨਾ ਪੈਂਦਾ ਹੈ?',
    promptHi: 'सतर्कता ट्रैप मामले में दूषित नोटों की बरामदगी के अलावा अभियोजन को क्या साबित करना होता है?',
    options: [
      { id: 'a', labelEn: 'Only the colour of the wash solution', labelPa: 'ਸਿਰਫ਼ ਧੋਣ ਵਾਲੇ ਘੋਲ ਦਾ ਰੰਗ', labelHi: 'केवल धोने वाले घोल का रंग' },
      { id: 'b', labelEn: 'Demand of undue advantage, together with its acceptance', labelPa: 'ਨਾਜਾਇਜ਼ ਲਾਭ ਦੀ ਮੰਗ, ਉਸ ਦੀ ਸਵੀਕ੍ਰਿਤੀ ਸਮੇਤ', labelHi: 'अनुचित लाभ की मांग, उसकी स्वीकृति सहित' },
      { id: 'c', labelEn: 'That the complainant is a public servant', labelPa: 'ਕਿ ਸ਼ਿਕਾਇਤਕਰਤਾ ਲੋਕ ਸੇਵਕ ਹੈ', labelHi: 'कि शिकायतकर्ता लोक सेवक है' },
      { id: 'd', labelEn: 'Nothing; recovery alone is always enough', labelPa: 'ਕੁਝ ਨਹੀਂ; ਸਿਰਫ਼ ਬਰਾਮਦਗੀ ਹਮੇਸ਼ਾ ਕਾਫ਼ੀ ਹੈ', labelHi: 'कुछ नहीं; केवल बरामदगी हमेशा पर्याप्त है' },
    ],
    correctOptionId: 'b',
    rationaleEn: 'Proof of demand is treated as a sine qua non; recovery of tainted money alone does not establish demand.',
    rationalePa: 'ਮੰਗ ਦਾ ਸਬੂਤ ਲਾਜ਼ਮੀ ਮੰਨਿਆ ਜਾਂਦਾ ਹੈ; ਸਿਰਫ਼ ਦਾਗ਼ਦਾਰ ਪੈਸੇ ਦੀ ਬਰਾਮਦਗੀ ਮੰਗ ਸਾਬਤ ਨਹੀਂ ਕਰਦੀ।',
    rationaleHi: 'मांग का प्रमाण अनिवार्य माना जाता है; केवल दूषित धन की बरामदगी मांग साबित नहीं करती।',
    statutoryRef: 'Prevention of Corruption Act, 1988 s. 7 (pending legal review)',
  },
  {
    id: 'p16-q2-sanction',
    trackId: 'vigilance',
    stageId: 'p16-stage-3-vigilance-sanction-presumption',
    promptEn: 'Which PC Act provision deals with previous sanction for prosecution of a public servant?',
    promptPa: 'PC Act ਦੀ ਕਿਹੜੀ ਵਿਵਸਥਾ ਲੋਕ ਸੇਵਕ ਵਿਰੁੱਧ ਮੁਕੱਦਮਾ ਚਲਾਉਣ ਦੀ ਪੂਰਵ ਮਨਜ਼ੂਰੀ ਨਾਲ ਸੰਬੰਧਿਤ ਹੈ?',
    promptHi: 'PC Act का कौन-सा प्रावधान लोक सेवक के विरुद्ध अभियोजन की पूर्व मंजूरी से संबंधित है?',
    options: [
      { id: 'a', labelEn: 'Section 7', labelPa: 'ਧਾਰਾ 7', labelHi: 'धारा 7' },
      { id: 'b', labelEn: 'Section 20', labelPa: 'ਧਾਰਾ 20', labelHi: 'धारा 20' },
      { id: 'c', labelEn: 'Section 19', labelPa: 'ਧਾਰਾ 19', labelHi: 'धारा 19' },
      { id: 'd', labelEn: 'Section 52A', labelPa: 'ਧਾਰਾ 52A', labelHi: 'धारा 52A' },
    ],
    correctOptionId: 'c',
    rationaleEn: 'Section 19 PC Act requires previous sanction; section 20 deals with the presumption.',
    rationalePa: 'PC Act ਦੀ ਧਾਰਾ 19 ਪੂਰਵ ਮਨਜ਼ੂਰੀ ਮੰਗਦੀ ਹੈ; ਧਾਰਾ 20 ਧਾਰਨਾ ਨਾਲ ਸੰਬੰਧਿਤ ਹੈ।',
    rationaleHi: 'PC Act की धारा 19 पूर्व मंजूरी मांगती है; धारा 20 उपधारणा से संबंधित है।',
    statutoryRef: 'Prevention of Corruption Act, 1988 ss. 19 & 20 (pending legal review)',
  },
  {
    id: 'p16-q3-ndps-personal-search',
    trackId: 'ndps',
    stageId: 'p16-stage-4-ndps-search-seizure',
    promptEn: 'Before a personal search under NDPS s. 50, the person must be informed of the right to be searched before whom?',
    promptPa: 'NDPS ਧਾਰਾ 50 ਅਧੀਨ ਨਿੱਜੀ ਤਲਾਸ਼ੀ ਤੋਂ ਪਹਿਲਾਂ ਵਿਅਕਤੀ ਨੂੰ ਕਿਸ ਦੇ ਸਾਹਮਣੇ ਤਲਾਸ਼ੀ ਦੇ ਅਧਿਕਾਰ ਬਾਰੇ ਦੱਸਣਾ ਪੈਂਦਾ ਹੈ?',
    promptHi: 'NDPS धारा 50 के तहत व्यक्तिगत तलाशी से पहले व्यक्ति को किसके समक्ष तलाशी के अधिकार के बारे में बताना होता है?',
    options: [
      { id: 'a', labelEn: 'A Gazetted Officer or a Magistrate', labelPa: 'ਗਜ਼ਟਿਡ ਅਧਿਕਾਰੀ ਜਾਂ ਮੈਜਿਸਟ੍ਰੇਟ', labelHi: 'राजपत्रित अधिकारी या मजिस्ट्रेट' },
      { id: 'b', labelEn: 'The village sarpanch only', labelPa: 'ਸਿਰਫ਼ ਪਿੰਡ ਦਾ ਸਰਪੰਚ', labelHi: 'केवल गांव का सरपंच' },
      { id: 'c', labelEn: 'The District Treasury Officer', labelPa: 'ਜ਼ਿਲ੍ਹਾ ਖ਼ਜ਼ਾਨਾ ਅਧਿਕਾਰੀ', labelHi: 'जिला कोषागार अधिकारी' },
      { id: 'd', labelEn: 'No one; no such right exists', labelPa: 'ਕੋਈ ਨਹੀਂ; ਅਜਿਹਾ ਕੋਈ ਅਧਿਕਾਰ ਨਹੀਂ', labelHi: 'कोई नहीं; ऐसा कोई अधिकार नहीं' },
    ],
    correctOptionId: 'a',
    rationaleEn: 'Section 50 NDPS concerns the right to be searched before a Gazetted Officer or Magistrate.',
    rationalePa: 'NDPS ਧਾਰਾ 50 ਗਜ਼ਟਿਡ ਅਧਿਕਾਰੀ ਜਾਂ ਮੈਜਿਸਟ੍ਰੇਟ ਸਾਹਮਣੇ ਤਲਾਸ਼ੀ ਦੇ ਅਧਿਕਾਰ ਨਾਲ ਸੰਬੰਧਿਤ ਹੈ।',
    rationaleHi: 'NDPS धारा 50 राजपत्रित अधिकारी या मजिस्ट्रेट के समक्ष तलाशी के अधिकार से संबंधित है।',
    statutoryRef: 'NDPS Act, 1985 s. 50 (pending legal review)',
  },
  {
    id: 'p16-q4-quantity-bail',
    trackId: 'ndps',
    stageId: 'p16-stage-6-ndps-possession-quantity-bail',
    promptEn: 'For which quantity band do the additional NDPS s. 37 bail restrictions typically apply?',
    promptPa: 'ਕਿਹੜੇ ਮਾਤਰਾ ਵਰਗ ਲਈ NDPS ਧਾਰਾ 37 ਦੀਆਂ ਵਾਧੂ ਜ਼ਮਾਨਤ ਪਾਬੰਦੀਆਂ ਆਮ ਤੌਰ ਤੇ ਲਾਗੂ ਹੁੰਦੀਆਂ ਹਨ?',
    promptHi: 'किस मात्रा वर्ग के लिए NDPS धारा 37 के अतिरिक्त जमानत प्रतिबंध आमतौर पर लागू होते हैं?',
    options: [
      { id: 'a', labelEn: 'Small quantity only', labelPa: 'ਸਿਰਫ਼ ਥੋੜ੍ਹੀ ਮਾਤਰਾ', labelHi: 'केवल अल्प मात्रा' },
      { id: 'b', labelEn: 'Intermediate quantity only', labelPa: 'ਸਿਰਫ਼ ਦਰਮਿਆਨੀ ਮਾਤਰਾ', labelHi: 'केवल मध्यम मात्रा' },
      { id: 'c', labelEn: 'Commercial quantity (and certain listed offences)', labelPa: 'ਵਪਾਰਕ ਮਾਤਰਾ (ਅਤੇ ਕੁਝ ਸੂਚੀਬੱਧ ਅਪਰਾਧ)', labelHi: 'व्यावसायिक मात्रा (एवं कुछ सूचीबद्ध अपराध)' },
      { id: 'd', labelEn: 'Any quantity, always', labelPa: 'ਕੋਈ ਵੀ ਮਾਤਰਾ, ਹਮੇਸ਼ਾ', labelHi: 'कोई भी मात्रा, हमेशा' },
    ],
    correctOptionId: 'c',
    rationaleEn: 'The twin conditions in s. 37 apply to commercial quantity and specified offences; check the provision text.',
    rationalePa: 'ਧਾਰਾ 37 ਦੀਆਂ ਦੋਹਰੀਆਂ ਸ਼ਰਤਾਂ ਵਪਾਰਕ ਮਾਤਰਾ ਅਤੇ ਨਿਸ਼ਚਿਤ ਅਪਰਾਧਾਂ ਤੇ ਲਾਗੂ ਹੁੰਦੀਆਂ ਹਨ; ਵਿਵਸਥਾ ਦਾ ਪਾਠ ਜਾਂਚੋ।',
    rationaleHi: 'धारा 37 की दोहरी शर्तें व्यावसायिक मात्रा एवं निर्दिष्ट अपराधों पर लागू होती हैं; प्रावधान का पाठ जांचें।',
    statutoryRef: 'NDPS Act, 1985 s. 37 (pending legal review)',
  },
  {
    id: 'p16-q5-arms-licence',
    trackId: 'arms',
    stageId: 'p16-stage-7-arms-licensing-possession',
    promptEn: 'Which Arms Act provision prohibits acquiring or possessing firearms without a licence?',
    promptPa: 'ਆਰਮਜ਼ ਐਕਟ ਦੀ ਕਿਹੜੀ ਵਿਵਸਥਾ ਬਿਨਾਂ ਲਾਇਸੈਂਸ ਹਥਿਆਰ ਖਰੀਦਣ ਜਾਂ ਰੱਖਣ ਤੇ ਪਾਬੰਦੀ ਲਗਾਉਂਦੀ ਹੈ?',
    promptHi: 'आर्म्स एक्ट का कौन-सा प्रावधान बिना लाइसेंस हथियार खरीदने या रखने पर रोक लगाता है?',
    options: [
      { id: 'a', labelEn: 'Section 3', labelPa: 'ਧਾਰਾ 3', labelHi: 'धारा 3' },
      { id: 'b', labelEn: 'Section 39', labelPa: 'ਧਾਰਾ 39', labelHi: 'धारा 39' },
      { id: 'c', labelEn: 'Section 50', labelPa: 'ਧਾਰਾ 50', labelHi: 'धारा 50' },
      { id: 'd', labelEn: 'Section 19', labelPa: 'ਧਾਰਾ 19', labelHi: 'धारा 19' },
    ],
    correctOptionId: 'a',
    rationaleEn: 'Section 3 Arms Act requires a licence; section 39 concerns sanction for prosecution.',
    rationalePa: 'ਆਰਮਜ਼ ਐਕਟ ਦੀ ਧਾਰਾ 3 ਲਾਇਸੈਂਸ ਮੰਗਦੀ ਹੈ; ਧਾਰਾ 39 ਮੁਕੱਦਮੇ ਦੀ ਮਨਜ਼ੂਰੀ ਨਾਲ ਸੰਬੰਧਿਤ ਹੈ।',
    rationaleHi: 'आर्म्स एक्ट की धारा 3 लाइसेंस मांगती है; धारा 39 अभियोजन की मंजूरी से संबंधित है।',
    statutoryRef: 'Arms Act, 1959 s. 3 (pending legal review)',
  },
  {
    id: 'p16-q6-arms-sanction',
    trackId: 'arms',
    stageId: 'p16-stage-9-arms-sanction',
    promptEn: 'Whose previous sanction is required for prosecution of specified Arms Act offences?',
    promptPa: 'ਆਰਮਜ਼ ਐਕਟ ਦੇ ਕੁਝ ਅਪਰਾਧਾਂ ਲਈ ਮੁਕੱਦਮਾ ਚਲਾਉਣ ਵਾਸਤੇ ਕਿਸ ਦੀ ਪੂਰਵ ਮਨਜ਼ੂਰੀ ਲੋੜੀਂਦੀ ਹੈ?',
    promptHi: 'आर्म्स एक्ट के कुछ अपराधों के लिए अभियोजन हेतु किसकी पूर्व मंजूरी आवश्यक है?',
    options: [
      { id: 'a', labelEn: 'The Station House Officer', labelPa: 'ਥਾਣਾ ਮੁਖੀ', labelHi: 'थाना प्रभारी' },
      { id: 'b', labelEn: 'The District Magistrate', labelPa: 'ਜ਼ਿਲ੍ਹਾ ਮੈਜਿਸਟ੍ਰੇਟ', labelHi: 'जिला मजिस्ट्रेट' },
      { id: 'c', labelEn: 'The armourer', labelPa: 'ਅਸਲਾਸਾਜ਼', labelHi: 'अस्लाहकार' },
      { id: 'd', labelEn: 'The complainant', labelPa: 'ਸ਼ਿਕਾਇਤਕਰਤਾ', labelHi: 'शिकायतकर्ता' },
    ],
    correctOptionId: 'b',
    rationaleEn: 'Section 39 Arms Act requires previous sanction of the District Magistrate.',
    rationalePa: 'ਆਰਮਜ਼ ਐਕਟ ਦੀ ਧਾਰਾ 39 ਜ਼ਿਲ੍ਹਾ ਮੈਜਿਸਟ੍ਰੇਟ ਦੀ ਪੂਰਵ ਮਨਜ਼ੂਰੀ ਮੰਗਦੀ ਹੈ।',
    rationaleHi: 'आर्म्स एक्ट की धारा 39 जिला मजिस्ट्रेट की पूर्व मंजूरी मांगती है।',
    statutoryRef: 'Arms Act, 1959 s. 39 (pending legal review)',
  },
];

export interface Phase16AssessmentFeedback {
  questionId: string;
  selectedOptionId: string | null;
  correctOptionId: string;
  isCorrect: boolean;
  statutoryRef: string;
  rationaleEn: string;
  rationalePa: string;
  rationaleHi: string;
}

export interface Phase16AssessmentResult {
  score: number;
  total: number;
  percentage: number;
  masteryBand: 'proficient' | 'developing' | 'needs_review';
  feedback: Phase16AssessmentFeedback[];
  filingReady: false;
  requiresAdvocateVerification: true;
  externalPaidAiEnabled: false;
  paymentsEnabled: false;
  realClientDataProcessingEnabled: false;
}

export function evaluatePhase16Assessment(answers: Record<string, string | undefined>): Phase16AssessmentResult {
  let score = 0;
  const feedback: Phase16AssessmentFeedback[] = PHASE16_ASSESSMENT_QUESTIONS.map((q) => {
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
  const total = PHASE16_ASSESSMENT_QUESTIONS.length;
  const percentage = Math.round((score / total) * 100);
  const masteryBand: Phase16AssessmentResult['masteryBand'] =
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
// NDPS quantity band classifier (words only; thresholds stay with the official notification)
// ---------------------------------------------------------------------------

export type Phase16NdpsQuantityBand = 'small' | 'intermediate' | 'commercial';

export interface Phase16NdpsQuantityClassification {
  band: Phase16NdpsQuantityBand;
  labelEn: string;
  labelPa: string;
  labelHi: string;
  descriptionEn: string;
  descriptionPa: string;
  descriptionHi: string;
  section37RigoursApply: boolean;
  thresholdSource: 'Official NDPS quantity notification (numeric thresholds not reproduced; verify)';
  legalReviewRequired: true;
  filingReady: false;
}

export type Phase16NdpsQuantityResult =
  | { ok: true; httpStatus: 200; classification: Phase16NdpsQuantityClassification }
  | { ok: false; httpStatus: 422; code: string; error: string };

const QUANTITY_BANDS: Record<Phase16NdpsQuantityBand, Omit<Phase16NdpsQuantityClassification, 'band' | 'thresholdSource' | 'legalReviewRequired' | 'filingReady'>> = {
  small: {
    labelEn: 'Small quantity',
    labelPa: 'ਥੋੜ੍ਹੀ ਮਾਤਰਾ',
    labelHi: 'अल्प मात्रा',
    descriptionEn: 'Small quantity: at or below the small-quantity threshold fixed for the substance in the official notification. The additional s. 37 bail restrictions for commercial quantity do not apply on this ground.',
    descriptionPa: 'ਥੋੜ੍ਹੀ ਮਾਤਰਾ: ਸਰਕਾਰੀ ਨੋਟੀਫਿਕੇਸ਼ਨ ਵਿੱਚ ਪਦਾਰਥ ਲਈ ਤੈਅ ਥੋੜ੍ਹੀ-ਮਾਤਰਾ ਸੀਮਾ ਤੱਕ। ਇਸ ਆਧਾਰ ਤੇ ਵਪਾਰਕ ਮਾਤਰਾ ਲਈ ਧਾਰਾ 37 ਦੀਆਂ ਵਾਧੂ ਜ਼ਮਾਨਤ ਪਾਬੰਦੀਆਂ ਲਾਗੂ ਨਹੀਂ ਹੁੰਦੀਆਂ।',
    descriptionHi: 'अल्प मात्रा: सरकारी अधिसूचना में पदार्थ के लिए तय अल्प-मात्रा सीमा तक। इस आधार पर व्यावसायिक मात्रा के लिए धारा 37 के अतिरिक्त जमानत प्रतिबंध लागू नहीं होते।',
    section37RigoursApply: false,
  },
  intermediate: {
    labelEn: 'Intermediate quantity',
    labelPa: 'ਦਰਮਿਆਨੀ ਮਾਤਰਾ',
    labelHi: 'मध्यम मात्रा',
    descriptionEn: 'Intermediate quantity: more than small quantity but less than commercial quantity. The additional s. 37 bail restrictions for commercial quantity do not apply on this ground, subject to the specific offence charged.',
    descriptionPa: 'ਦਰਮਿਆਨੀ ਮਾਤਰਾ: ਥੋੜ੍ਹੀ ਮਾਤਰਾ ਤੋਂ ਵੱਧ ਪਰ ਵਪਾਰਕ ਮਾਤਰਾ ਤੋਂ ਘੱਟ। ਲਗਾਏ ਗਏ ਖ਼ਾਸ ਅਪਰਾਧ ਦੇ ਅਧੀਨ, ਇਸ ਆਧਾਰ ਤੇ ਵਪਾਰਕ ਮਾਤਰਾ ਲਈ ਧਾਰਾ 37 ਦੀਆਂ ਵਾਧੂ ਪਾਬੰਦੀਆਂ ਲਾਗੂ ਨਹੀਂ ਹੁੰਦੀਆਂ।',
    descriptionHi: 'मध्यम मात्रा: अल्प मात्रा से अधिक पर व्यावसायिक मात्रा से कम। लगाए गए विशिष्ट अपराध के अधीन, इस आधार पर व्यावसायिक मात्रा के लिए धारा 37 के अतिरिक्त प्रतिबंध लागू नहीं होते।',
    section37RigoursApply: false,
  },
  commercial: {
    labelEn: 'Commercial quantity',
    labelPa: 'ਵਪਾਰਕ ਮਾਤਰਾ',
    labelHi: 'व्यावसायिक मात्रा',
    descriptionEn: 'Commercial quantity: at or above the commercial-quantity threshold fixed for the substance in the official notification. Additional s. 37 bail conditions apply, including hearing the Public Prosecutor and satisfaction on reasonable grounds.',
    descriptionPa: 'ਵਪਾਰਕ ਮਾਤਰਾ: ਸਰਕਾਰੀ ਨੋਟੀਫਿਕੇਸ਼ਨ ਵਿੱਚ ਪਦਾਰਥ ਲਈ ਤੈਅ ਵਪਾਰਕ-ਮਾਤਰਾ ਸੀਮਾ ਜਾਂ ਉਸ ਤੋਂ ਵੱਧ। ਧਾਰਾ 37 ਦੀਆਂ ਵਾਧੂ ਜ਼ਮਾਨਤ ਸ਼ਰਤਾਂ ਲਾਗੂ ਹੁੰਦੀਆਂ ਹਨ, ਜਿਨ੍ਹਾਂ ਵਿੱਚ ਸਰਕਾਰੀ ਵਕੀਲ ਨੂੰ ਸੁਣਨਾ ਅਤੇ ਵਾਜਬ ਆਧਾਰਾਂ ਤੇ ਸੰਤੁਸ਼ਟੀ ਸ਼ਾਮਲ ਹੈ।',
    descriptionHi: 'व्यावसायिक मात्रा: सरकारी अधिसूचना में पदार्थ के लिए तय व्यावसायिक-मात्रा सीमा या उससे अधिक। धारा 37 की अतिरिक्त जमानत शर्तें लागू होती हैं, जिनमें सरकारी वकील को सुनना एवं उचित आधारों पर संतुष्टि शामिल है।',
    section37RigoursApply: true,
  },
};

export function classifyPhase16NdpsQuantityBand(band: unknown): Phase16NdpsQuantityResult {
  if (band !== 'small' && band !== 'intermediate' && band !== 'commercial') {
    return {
      ok: false,
      httpStatus: 422,
      code: 'UNKNOWN_QUANTITY_BAND',
      error: 'quantityBand must be one of: small, intermediate, commercial (described in words).',
    };
  }
  return {
    ok: true,
    httpStatus: 200,
    classification: {
      band,
      ...QUANTITY_BANDS[band],
      thresholdSource: 'Official NDPS quantity notification (numeric thresholds not reproduced; verify)',
      legalReviewRequired: true,
      filingReady: false,
    },
  };
}

// ---------------------------------------------------------------------------
// Memory-only storage policy (delegates to canPersistToUnencryptedLocalStorage)
// ---------------------------------------------------------------------------

export interface Phase16StoragePolicyInput {
  storage?: unknown;
  confidential?: unknown;
  content?: unknown;
}

export interface Phase16StoragePolicyResult {
  allowed: boolean;
  persistence: 'memory_only' | 'none';
  httpStatus: 200 | 422;
  reason: string;
}

export function evaluatePhase16StoragePolicy(input: Phase16StoragePolicyInput): Phase16StoragePolicyResult {
  const content = typeof input.content === 'string' ? input.content : '';
  const pii = content ? detectConfidentialOrPiiContent(content) : { hasConfidentialOrPii: false, reasons: [] as string[] };
  const confidential = input.confidential === true || pii.hasConfidentialOrPii;
  if (input.storage === 'localStorage' || input.storage === 'sessionStorage') {
    if (confidential) {
      const guard = canPersistToUnencryptedLocalStorage({
        recordType: 'client_note',
        containsConfidentialClientData: true,
        isEncrypted: false,
      });
      return { allowed: false, persistence: 'none', httpStatus: 422, reason: guard.reason };
    }
    return {
      allowed: false,
      persistence: 'memory_only',
      httpStatus: 422,
      reason: 'Phase 16 practice state is memory-only; browser storage persistence is disabled for this module.',
    };
  }
  if (confidential) {
    return {
      allowed: false,
      persistence: 'memory_only',
      httpStatus: 422,
      reason: 'Confidential client notes are not accepted by the Phase 16 practice module.',
    };
  }
  return { allowed: true, persistence: 'memory_only', httpStatus: 200, reason: 'Practice state kept in memory only.' };
}

// ---------------------------------------------------------------------------
// Study brief compiler
// ---------------------------------------------------------------------------

export interface CompilePhase16StudyBriefInput {
  stageIds?: string[];
  trackIds?: string[];
  studyNote?: string;
  language?: 'en' | 'pa' | 'hi' | 'bilingual';
  filingReady?: boolean;
  persistClientNoteUnencrypted?: boolean;
}

export interface Phase16CompiledBrief {
  generatedAt: string;
  language: 'en' | 'pa' | 'hi' | 'bilingual';
  filingReady: false;
  requiresAdvocateVerification: true;
  advocateVerificationBanner: string;
  syntheticBadge: string;
  stagesIncluded: Array<{
    id: string;
    trackId: Phase16TrackId;
    stageNumber: number;
    titleEn: string;
    titlePa: string;
    titleHi: string;
    specialStatuteProvision: string;
    comparatorProvision: string;
    correspondenceCategory: StatutoryCorrespondenceCategory;
    legalReviewRequired: boolean;
    checklistEn: string[];
  }>;
  studyNote: string;
}

export type CompilePhase16StudyBriefResult =
  | { ok: true; httpStatus: 200; brief: Phase16CompiledBrief }
  | { ok: false; httpStatus: 422; error: string; code: string };

export function compilePhase16StudyBrief(input: CompilePhase16StudyBriefInput): CompilePhase16StudyBriefResult {
  if (input.filingReady === true) {
    return {
      ok: false,
      httpStatus: 422,
      code: 'FILING_READY_FORBIDDEN',
      error: 'Generated study briefs can never be marked filingReady=true. Advocate verification is mandatory.',
    };
  }
  if (input.persistClientNoteUnencrypted === true) {
    return {
      ok: false,
      httpStatus: 422,
      code: 'UNENCRYPTED_CLIENT_STORAGE_FORBIDDEN',
      error: 'Confidential client notes cannot be persisted in unencrypted localStorage.',
    };
  }
  const cleanNote = (input.studyNote ?? '').trim().slice(0, 2000);
  if (cleanNote.length > 0) {
    const pii = detectConfidentialOrPiiContent(cleanNote);
    if (pii.hasConfidentialOrPii) {
      return {
        ok: false,
        httpStatus: 422,
        code: 'CONFIDENTIAL_OR_PII_BLOCKED',
        error: `Blocked confidential/PII study note: ${pii.reasons.join(' ')}`,
      };
    }
  }
  const stageSet = new Set(input.stageIds ?? []);
  const trackSet = new Set(input.trackIds ?? []);
  const matched = VIGILANCE_NDPS_ARMS_JOURNEY_STAGES.filter((s) => stageSet.has(s.id) || trackSet.has(s.trackId));
  if (matched.length === 0) {
    return {
      ok: false,
      httpStatus: 422,
      code: 'NO_VALID_STAGES_SELECTED',
      error: 'Select at least one valid Phase 16 stage or track (vigilance, ndps, arms).',
    };
  }
  return {
    ok: true,
    httpStatus: 200,
    brief: {
      generatedAt: new Date().toISOString(),
      language: input.language ?? 'bilingual',
      filingReady: false,
      requiresAdvocateVerification: true,
      advocateVerificationBanner: PHASE16_POLICY_LOCKS.advocateVerificationBanner,
      syntheticBadge: 'SYNTHETIC TRAINING RECORDS ONLY (SYNTH-P16-*) — FICTIONAL',
      stagesIncluded: matched.map((s) => ({
        id: s.id,
        trackId: s.trackId,
        stageNumber: s.stageNumber,
        titleEn: s.titleEn,
        titlePa: s.titlePa,
        titleHi: s.titleHi,
        specialStatuteProvision: s.specialStatuteProvision,
        comparatorProvision: s.comparatorProvision,
        correspondenceCategory: s.correspondenceCategory,
        legalReviewRequired: s.legalReviewRequired,
        checklistEn: s.checklistEn,
      })),
      studyNote: cleanNote,
    },
  };
}

// ---------------------------------------------------------------------------
// Verification submission gate
// ---------------------------------------------------------------------------

export interface Phase16VerificationSubmissionInput {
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

export type Phase16VerificationSubmissionResult =
  | { ok: true; httpStatus: 200; stageId: string; editorialStage: 'legal_review'; filingReady: false }
  | { ok: false; httpStatus: 422; code: string; error: string };

export function validatePhase16VerificationSubmission(
  input: Phase16VerificationSubmissionInput
): Phase16VerificationSubmissionResult {
  const stage = VIGILANCE_NDPS_ARMS_JOURNEY_STAGES.find((s) => s.id === input.stageId);
  if (!stage) {
    return { ok: false, httpStatus: 422, code: 'UNKNOWN_STAGE', error: 'Unknown Phase 16 stage id.' };
  }
  if (input.treatmentStatus === 'good_law') {
    return {
      ok: false,
      httpStatus: 422,
      code: 'GOOD_LAW_FORBIDDEN',
      error: 'Classification "good_law" is permanently forbidden. Use evidence-backed verification states only.',
    };
  }
  if (input.filingReady === true) {
    return { ok: false, httpStatus: 422, code: 'FILING_READY_FORBIDDEN', error: 'Phase 16 study records can never be marked filingReady=true.' };
  }
  if (input.officialUrlOnlyApproval === true) {
    return {
      ok: false,
      httpStatus: 422,
      code: 'OFFICIAL_URL_ONLY_INSUFFICIENT',
      error: 'An official-domain URL alone never verifies a legal claim. Complete all 4 verification parts.',
    };
  }
  if (input.persistClientNoteUnencrypted === true) {
    return {
      ok: false,
      httpStatus: 422,
      code: 'UNENCRYPTED_CLIENT_STORAGE_FORBIDDEN',
      error: 'Confidential client notes must never be stored in unencrypted localStorage.',
    };
  }
  if (input.enableExternalPaidAi === true || input.enableLivePayments === true || input.enableRealClientData === true) {
    return {
      ok: false,
      httpStatus: 422,
      code: 'HARD_LOCKED_CAPABILITY_FORBIDDEN',
      error: 'External paid AI, live payments, and real client-data processing are hard-disabled.',
    };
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
    return {
      ok: false,
      httpStatus: 422,
      code: 'INCOMPLETE_FOUR_PART_VERIFICATION',
      error: 'All 4 verification parts (document, identity, paragraphs, subsequent treatment) are required.',
    };
  }
  return { ok: true, httpStatus: 200, stageId: stage.id, editorialStage: 'legal_review', filingReady: false };
}
