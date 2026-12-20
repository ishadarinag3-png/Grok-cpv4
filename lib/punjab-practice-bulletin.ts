import {
  EDITORIAL_STAGES,
  canPersistToUnencryptedLocalStorage,
  canTransitionEditorialStage,
  evaluateBriefExportReadiness,
  validateFourPartVerification,
  validatePrecedentTreatment,
  validateStatutoryCorrespondence,
  type BriefExportReadiness,
  type EditorialStage,
  type FourPartVerificationRecord,
  type PrecedentTreatmentStatus,
  type StatutoryCorrespondenceCategory,
} from '@/lib/legal-verification';
import type { LanguageMode } from '@/lib/legal-data';
import type { LocalizedText } from '@/lib/punjab-legal-updates';

export const BULLETIN_JURISDICTIONS = [
  'sangrur-sunam-district',
  'phhc',
  'supreme-court',
  'punjab-all',
] as const;

export type BulletinJurisdiction = (typeof BULLETIN_JURISDICTIONS)[number];

export interface PracticeBulletinEntry {
  id: string;
  heading: LocalizedText;
  summary: LocalizedText;
  punjabCourtNote: LocalizedText;
  statutoryCorrespondence: StatutoryCorrespondenceCategory;
  statutoryRef: string;
  officialSourceUrl: string;
  linkedRoute: string;
  linkedRouteLabel: string;
}

export interface PunjabPracticeBulletinIssue {
  id: string;
  issueNumber: string;
  periodLabel: LocalizedText;
  jurisdiction: BulletinJurisdiction;
  editorialStage: EditorialStage;
  precedentTreatment: PrecedentTreatmentStatus;
  evidenceCount: number;
  syntheticDemoRecord: true;
  syntheticBanner: LocalizedText;
  filingReady: false;
  paidAiEnabled: false;
  notLegalAdvice: true;
  title: LocalizedText;
  editorialOverview: LocalizedText;
  verification: FourPartVerificationRecord;
  entries: PracticeBulletinEntry[];
}

export const BULLETIN_JURISDICTION_LABELS: Record<BulletinJurisdiction, LocalizedText> = {
  'sangrur-sunam-district': {
    en: 'Sangrur & Sunam District Courts',
    pa: 'ਸੰਗਰੂਰ ਅਤੇ ਸੁਨਾਮ ਜ਼ਿਲ੍ਹਾ ਅਦਾਲਤਾਂ',
    hi: 'संगरूर एवं सुनाम जिला न्यायालय',
  },
  phhc: {
    en: 'Punjab & Haryana High Court',
    pa: 'ਪੰਜਾਬ ਅਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ',
    hi: 'पंजाब एवं हरियाणा उच्च न्यायालय',
  },
  'supreme-court': {
    en: 'Supreme Court of India',
    pa: 'ਭਾਰਤ ਦੀ ਸੁਪਰੀਮ ਕੋਰਟ',
    hi: 'भारत का सर्वोच्च न्यायालय',
  },
  'punjab-all': {
    en: 'All Punjab Criminal Courts',
    pa: 'ਸਮੂਹ ਪੰਜਾਬ ਫ਼ੌਜਦਾਰੀ ਅਦਾਲਤਾਂ',
    hi: 'समस्त पंजाब आपराधिक न्यायालय',
  },
};

export const CORRESPONDENCE_BADGE_LABELS: Record<StatutoryCorrespondenceCategory, LocalizedText> = {
  equivalent: {
    en: 'Equivalent Provision',
    pa: 'ਸਮਾਨ ਧਾਰਾ',
    hi: 'समतुल्य प्रावधान',
  },
  partial_correspondence: {
    en: 'Partial Correspondence',
    pa: 'ਅੰਸ਼ਿਕ ਮੇਲ',
    hi: 'आंशिक संगति',
  },
  newly_introduced: {
    en: 'Newly Introduced',
    pa: 'ਨਵੀਂ ਸ਼ਾਮਲ ਧਾਰਾ',
    hi: 'नव-प्रविष्ट प्रावधान',
  },
  repealed: {
    en: 'Repealed Provision',
    pa: 'ਰੱਦ ਕੀਤੀ ਧਾਰਾ',
    hi: 'निरस्त प्रावधान',
  },
};

export const PUNJAB_PRACTICE_BULLETINS: readonly PunjabPracticeBulletinIssue[] = [
  {
    id: 'bulletin-sangrur-bnss-bail-01',
    issueNumber: 'PPB-DEMO-2026-01',
    periodLabel: {
      en: 'December 2026 · Fortnightly Practice Bulletin (Synthetic Demo)',
      pa: 'ਦਸੰਬਰ 2026 · ਪੰਦਰਵਾੜਾ ਅਭਿਆਸ ਬੁਲੇਟਿਨ (ਸਿੰਥੈਟਿਕ ਡੈਮੋ)',
      hi: 'दिसंबर 2026 · पाक्षिक अभ्यास बुलेटिन (सिंथेटिक डेमो)',
    },
    jurisdiction: 'sangrur-sunam-district',
    editorialStage: 'draft',
    precedentTreatment: 'unverified',
    evidenceCount: 0,
    syntheticDemoRecord: true,
    syntheticBanner: {
      en: 'SYNTHETIC EDITORIAL DEMO · NOT VERIFIED FOR COURT FILING',
      pa: 'ਸਿੰਥੈਟਿਕ ਸੰਪਾਦਕੀ ਡੈਮੋ · ਅਦਾਲਤੀ ਦਾਇਰੀ ਲਈ ਤਸਦੀਕ ਨਹੀਂ',
      hi: 'सिंथेटिक संपादकीय डेमो · न्यायालय दाखिल करने हेतु सत्यापित नहीं',
    },
    filingReady: false,
    paidAiEnabled: false,
    notLegalAdvice: true,
    title: {
      en: 'Anticipatory & Regular Bail Filing Hygiene under BNSS ss. 482–483',
      pa: 'BNSS ਧਾਰਾ 482–483 ਅਧੀਨ ਅਗਾਊਂ ਅਤੇ ਨਿਯਮਤ ਜ਼ਮਾਨਤ ਦਾਇਰੀ ਨਿਯਮ',
      hi: 'BNSS धारा 482–483 के अंतर्गत अग्रिम एवं नियमित जमानत दाखिली अभ्यास',
    },
    editorialOverview: {
      en: 'Practice briefing on checking FIR registration dates against the 01 July 2024 BNSS Section 531 transitional boundary before filing bail petitions before Sangrur Sessions and Sunam SDJM courts.',
      pa: 'ਸੰਗਰੂਰ ਸੈਸ਼ਨਜ਼ ਅਤੇ ਸੁਨਾਮ SDJM ਅਦਾਲਤਾਂ ਵਿੱਚ ਜ਼ਮਾਨਤ ਅਰਜ਼ੀਆਂ ਦਾਇਰ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ 01 ਜੁਲਾਈ 2024 BNSS ਧਾਰਾ 531 ਦੀ ਸੀਮਾ ਜਾਂਚਣ ਬਾਰੇ ਅਭਿਆਸ ਨੋਟ।',
      hi: 'संगरूर सेशंस एवं सुनाम SDJM न्यायालयों में जमानत याचिका दाखिल करने से पहले 01 जुलाई 2024 BNSS धारा 531 संक्रमण सीमा जांचने पर अभ्यास नोट।',
    },
    verification: {
      officialSourceUrl: 'https://services.ecourts.gov.in/',
      documentVerified: false,
      caseIdentityVerified: false,
      relevantParagraphsVerified: false,
      subsequentTreatmentChecked: false,
      verifiedParagraphRefs: [],
      reviewerId: 'pending-sole-owner',
      reviewedAt: '2026-12-20T00:00:00.000Z',
    },
    entries: [
      {
        id: 'ppb-01-entry-a',
        heading: {
          en: 'Anticipatory Bail Transition: BNSS s. 482 vs. CrPC s. 438',
          pa: 'ਅਗਾਊਂ ਜ਼ਮਾਨਤ ਤਬਦੀਲੀ: BNSS ਧਾਰਾ 482 ਬਨਾਮ CrPC ਧਾਰਾ 438',
          hi: 'अग्रिम जमानत संक्रमण: BNSS धारा 482 बनाम CrPC धारा 438',
        },
        summary: {
          en: 'Compare statutory conditions, Punjab Sessions filing annexures, and transitional savings where FIRs pre-date 01 July 2024.',
          pa: '01 ਜੁਲਾਈ 2024 ਤੋਂ ਪਹਿਲਾਂ ਦੀਆਂ FIR ਲਈ ਕਾਨੂੰਨੀ ਸ਼ਰਤਾਂ ਅਤੇ ਸੈਸ਼ਨਜ਼ ਦਾਇਰੀ ਨੱਥੀਆਂ ਦੀ ਤੁਲਨਾ ਕਰੋ।',
          hi: '01 जुलाई 2024 से पूर्व की FIR हेतु वैधानिक शर्तों व सेशंस संलग्नकों की तुलना करें।',
        },
        punjabCourtNote: {
          en: 'Verify Sangrur Sessions Ahlmad scrutiny checklist for FIR copy, zimni status, and prior bail disclosure.',
          pa: 'ਸੰਗਰੂਰ ਸੈਸ਼ਨਜ਼ ਅਹਿਲਮਦ ਜਾਂਚ ਸੂਚੀ ਅਨੁਸਾਰ FIR ਨਕਲ ਅਤੇ ਪਿਛਲੀ ਜ਼ਮਾਨਤ ਘੋਸ਼ਣਾ ਪੱਕੀ ਕਰੋ।',
          hi: 'संगरूर सेशंस अहलमद जांच सूची के अनुसार FIR प्रति व पूर्व जमानत घोषणा की पुष्टि करें।',
        },
        statutoryCorrespondence: 'partial_correspondence',
        statutoryRef: 'BNSS s. 482 ↔ CrPC s. 438',
        officialSourceUrl: 'https://indiacode.nic.in/',
        linkedRoute: '/law-comparison',
        linkedRouteLabel: 'Phase 41 Statutory Comparison',
      },
      {
        id: 'ppb-01-entry-b',
        heading: {
          en: 'Zero FIR & Electronic Registration Duty: BNSS s. 173',
          pa: 'ਜ਼ੀਰੋ FIR ਅਤੇ ਇਲੈਕਟ੍ਰਾਨਿਕ ਰਜਿਸਟ੍ਰੇਸ਼ਨ ਫ਼ਰਜ਼: BNSS ਧਾਰਾ 173',
          hi: 'जीरो FIR एवं इलेक्ट्रॉनिक पंजीकरण दायित्व: BNSS धारा 173',
        },
        summary: {
          en: 'BNSS s. 173 codifies Zero FIR and electronic communication with a 3-day signature window for informants.',
          pa: 'BNSS ਧਾਰਾ 173 ਜ਼ੀਰੋ FIR ਅਤੇ 3 ਦਿਨਾਂ ਵਿੱਚ ਦਸਤਖ਼ਤ ਸਮੇਤ ਇਲੈਕਟ੍ਰਾਨਿਕ ਸੂਚਨਾ ਨੂੰ ਕਾਨੂੰਨੀ ਰੂਪ ਦਿੰਦੀ ਹੈ।',
          hi: 'BNSS धारा 173 जीरो FIR व 3 दिनों में हस्ताक्षर सहित इलेक्ट्रॉनिक सूचना को संहिताबद्ध करती है।',
        },
        punjabCourtNote: {
          en: 'Cross-check Sunam SDJM Magistrate s. 175(3) application requirements against prior SSP representation proof.',
          pa: 'ਸੁਨਾਮ SDJM ਅਦਾਲਤ ਵਿੱਚ ਧਾਰਾ 175(3) ਅਰਜ਼ੀ ਤੋਂ ਪਹਿਲਾਂ SSP ਦਰਖ਼ਾਸਤ ਦਾ ਸਬੂਤ ਨੱਥੀ ਕਰੋ।',
          hi: 'सुनाम SDJM न्यायालय में धारा 175(3) आवेदन से पूर्व SSP अभ्यावेदन का प्रमाण संलग्न करें।',
        },
        statutoryCorrespondence: 'newly_introduced',
        statutoryRef: 'BNSS s. 173(1)(ii)',
        officialSourceUrl: 'https://indiacode.nic.in/',
        linkedRoute: '/court-workflows',
        linkedRouteLabel: 'Phase 62 Court Workflows',
      },
    ],
  },
  {
    id: 'bulletin-phhc-bsa-electronic-02',
    issueNumber: 'PPB-DEMO-2026-02',
    periodLabel: {
      en: 'December 2026 · High Court Evidence Briefing (Synthetic Demo)',
      pa: 'ਦਸੰਬਰ 2026 · ਹਾਈ ਕੋਰਟ ਸਬੂਤ ਬ੍ਰੀਫ਼ਿੰਗ (ਸਿੰਥੈਟਿਕ ਡੈਮੋ)',
      hi: 'दिसंबर 2026 · उच्च न्यायालय साक्ष्य ब्रीफिंग (सिंथेटिक डेमो)',
    },
    jurisdiction: 'phhc',
    editorialStage: 'legal_review',
    precedentTreatment: 'no_negative_treatment_found',
    evidenceCount: 0,
    syntheticDemoRecord: true,
    syntheticBanner: {
      en: 'SYNTHETIC EDITORIAL DEMO · IN LEGAL REVIEW (PENDING SOLE OWNER)',
      pa: 'ਸਿੰਥੈਟਿਕ ਸੰਪਾਦਕੀ ਡੈਮੋ · ਕਾਨੂੰਨੀ ਸਮੀਖਿਆ ਅਧੀਨ (ਮਾਲਕ ਦੀ ਮਨਜ਼ੂਰੀ ਬਾਕੀ)',
      hi: 'सिंथेटिक संपादकीय डेमो · विधिक समीक्षाधीन (स्वामी स्वीकृति लंबित)',
    },
    filingReady: false,
    paidAiEnabled: false,
    notLegalAdvice: true,
    title: {
      en: 'Electronic Record Certificates & Hash Integrity under BSA s. 63',
      pa: 'BSA ਧਾਰਾ 63 ਅਧੀਨ ਇਲੈਕਟ੍ਰਾਨਿਕ ਰਿਕਾਰਡ ਸਰਟੀਫਿਕੇਟ ਅਤੇ ਹੈਸ਼ ਪ੍ਰਮਾਣਿਕਤਾ',
      hi: 'BSA धारा 63 के अंतर्गत इलेक्ट्रॉनिक अभिलेख प्रमाणपत्र एवं हैश सत्यापन',
    },
    editorialOverview: {
      en: 'Structured checklist for P&H High Court criminal appeals and Sangrur trial objections examining BSA s. 63 Schedule Part A/Part B certificates vs. IEA s. 65B.',
      pa: 'ਪੰਜਾਬ ਅਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ ਅਪੀਲਾਂ ਅਤੇ ਸੰਗਰੂਰ ਟ੍ਰਾਇਲ ਇਤਰਾਜ਼ਾਂ ਲਈ BSA ਧਾਰਾ 63 ਭਾਗ A/B ਸਰਟੀਫਿਕੇਟ ਦੀ ਜਾਂਚ ਸੂਚੀ।',
      hi: 'पंजाब एवं हरियाणा उच्च न्यायालय अपीलों व संगरूर ट्रायल आपत्तियों हेतु BSA धारा 63 भाग A/B प्रमाणपत्र की जांच सूची।',
    },
    verification: {
      officialSourceUrl: 'https://highcourtchd.gov.in/',
      documentVerified: true,
      caseIdentityVerified: true,
      relevantParagraphsVerified: false,
      subsequentTreatmentChecked: false,
      verifiedParagraphRefs: [],
      reviewerId: 'editorial-draft-queue',
      reviewedAt: '2026-12-20T00:10:00.000Z',
    },
    entries: [
      {
        id: 'ppb-02-entry-a',
        heading: {
          en: 'Schedule Part A & Part B Expert Certification (BSA s. 63)',
          pa: 'ਅਨੁਸੂਚੀ ਭਾਗ A ਅਤੇ ਭਾਗ B ਮਾਹਰ ਤਸਦੀਕ (BSA ਧਾਰਾ 63)',
          hi: 'अनुसूची भाग A एवं भाग B विशेषज्ञ प्रमाणीकरण (BSA धारा 63)',
        },
        summary: {
          en: 'BSA s. 63 expands IEA s. 65B by requiring explicit hash-value documentation and expert sign-off in the statutory Schedule.',
          pa: 'BSA ਧਾਰਾ 63, IEA ਧਾਰਾ 65B ਨੂੰ ਵਧਾਉਂਦੀ ਹੋਈ ਹੈਸ਼-ਵੈਲਿਊ ਅਤੇ ਮਾਹਰ ਦਸਤਖ਼ਤ ਦੀ ਮੰਗ ਕਰਦੀ ਹੈ।',
          hi: 'BSA धारा 63, IEA धारा 65B का विस्तार करते हुए हैश-मान व विशेषज्ञ हस्ताक्षर अनिवार्य करती है।',
        },
        punjabCourtNote: {
          en: 'Raise admissibility objections at the exhibit-marking stage and record device seizure memo discrepancies.',
          pa: 'ਐਗਜ਼ੀਬਿਟ ਦਰਜ ਕਰਨ ਸਮੇਂ ਇਤਰਾਜ਼ ਦਰਜ ਕਰਵਾਓ ਅਤੇ ਡਿਵਾਈਸ ਜ਼ਬਤੀ ਮੀਮੋ ਦੇ ਫ਼ਰਕ ਨੋਟ ਕਰੋ।',
          hi: 'प्रदर्श अंकित करते समय ग्राह्यता आपत्ति दर्ज कराएं व उपकरण जब्ती मेमो की विसंगतियां नोट करें।',
        },
        statutoryCorrespondence: 'partial_correspondence',
        statutoryRef: 'BSA s. 63 ↔ IEA s. 65B',
        officialSourceUrl: 'https://highcourtchd.gov.in/',
        linkedRoute: '/evidence-workbench',
        linkedRouteLabel: 'Evidence Workbench',
      },
      {
        id: 'ppb-02-entry-b',
        heading: {
          en: 'Quashing Petitions & Inherent Powers: BNSS s. 528 vs. CrPC s. 482',
          pa: 'ਰੱਦ ਕਰਨ ਦੀਆਂ ਪਟੀਸ਼ਨਾਂ ਅਤੇ ਅੰਦਰੂਨੀ ਸ਼ਕਤੀਆਂ: BNSS ਧਾਰਾ 528 ਬਨਾਮ CrPC ਧਾਰਾ 482',
          hi: 'निरस्तीकरण याचिकाएं एवं अंतर्निहित शक्तियां: BNSS धारा 528 बनाम CrPC धारा 482',
        },
        summary: {
          en: 'Retains equivalent High Court inherent jurisdiction; verify statutory citation format for post-July 2024 FIRs.',
          pa: 'ਹਾਈ ਕੋਰਟ ਦੀਆਂ ਅੰਦਰੂਨੀ ਸ਼ਕਤੀਆਂ ਬਰਕਰਾਰ ਹਨ; ਜੁਲਾਈ 2024 ਤੋਂ ਬਾਅਦ ਦੀਆਂ FIR ਲਈ ਸਹੀ ਧਾਰਾ ਹਵਾਲਾ ਜਾਂਚੋ।',
          hi: 'उच्च न्यायालय की अंतर्निहित शक्तियां यथावत हैं; जुलाई 2024 पश्चात FIR हेतु सही धारा संदर्भ जांचें।',
        },
        punjabCourtNote: {
          en: 'Attach vernacular translation and complete compromise/statement index per P&H HC Rules & Orders.',
          pa: 'ਪੰਜਾਬ ਅਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ ਨਿਯਮਾਂ ਅਨੁਸਾਰ ਅਨੁਵਾਦ ਅਤੇ ਪੂਰਾ ਇੰਡੈਕਸ ਨੱਥੀ ਕਰੋ।',
          hi: 'पंजाब एवं हरियाणा उच्च न्यायालय नियमों के अनुसार अनुवाद व पूर्ण अनुक्रमणिका संलग्न करें।',
        },
        statutoryCorrespondence: 'equivalent',
        statutoryRef: 'BNSS s. 528 ↔ CrPC s. 482',
        officialSourceUrl: 'https://highcourtchd.gov.in/',
        linkedRoute: '/drafting-studio',
        linkedRouteLabel: 'Phase 56 Drafting Studio',
      },
    ],
  },
  {
    id: 'bulletin-sc-bns-repeal-03',
    issueNumber: 'PPB-DEMO-2026-03',
    periodLabel: {
      en: 'December 2026 · Supreme Court & Statutory Transition Note (Synthetic Demo)',
      pa: 'ਦਸੰਬਰ 2026 · ਸੁਪਰੀਮ ਕੋਰਟ ਅਤੇ ਕਾਨੂੰਨੀ ਤਬਦੀਲੀ ਨੋਟ (ਸਿੰਥੈਟਿਕ ਡੈਮੋ)',
      hi: 'दिसंबर 2026 · सर्वोच्च न्यायालय एवं विधिक संक्रमण नोट (सिंथेटिक डेमो)',
    },
    jurisdiction: 'supreme-court',
    editorialStage: 'legal_review',
    precedentTreatment: 'no_negative_treatment_found',
    evidenceCount: 0,
    syntheticDemoRecord: true,
    syntheticBanner: {
      en: 'SYNTHETIC EDITORIAL DEMO · PENDING SOLE-OWNER 4-PART SIGN-OFF',
      pa: 'ਸਿੰਥੈਟਿਕ ਸੰਪਾਦਕੀ ਡੈਮੋ · ਮਾਲਕ ਦੀ 4-ਭਾਗੀ ਤਸਦੀਕ ਬਾਕੀ',
      hi: 'सिंथेटिक संपादकीय डेमो · स्वामी का 4-स्तरीय सत्यापन लंबित',
    },
    filingReady: false,
    paidAiEnabled: false,
    notLegalAdvice: true,
    title: {
      en: 'Repealed IPC Provisions & Newly Introduced BNS Offences Audit',
      pa: 'ਰੱਦ ਕੀਤੀਆਂ IPC ਧਾਰਾਵਾਂ ਅਤੇ ਨਵੀਆਂ BNS ਅਪਰਾਧ ਧਾਰਾਵਾਂ ਦਾ ਆਡਿਟ',
      hi: 'निरस्त IPC प्रावधानों एवं नव-प्रविष्ट BNS अपराधों का ऑडिट',
    },
    editorialOverview: {
      en: 'Distinguishing repealed IPC provisions (such as s. 124A sedition) from newly introduced BNS offences (such as s. 152 & s. 111 organised crime) for charge-framing scrutiny.',
      pa: 'ਚਾਰਜ-ਫ੍ਰੇਮਿੰਗ ਜਾਂਚ ਲਈ ਰੱਦ ਕੀਤੀਆਂ IPC ਧਾਰਾਵਾਂ (ਜਿਵੇਂ ਧਾਰਾ 124A) ਅਤੇ ਨਵੀਆਂ BNS ਧਾਰਾਵਾਂ (ਜਿਵੇਂ ਧਾਰਾ 111, 152) ਵਿੱਚ ਸਪੱਸ਼ਟ ਫ਼ਰਕ।',
      hi: 'आरोप निर्धारण जांच हेतु निरस्त IPC प्रावधानों (जैसे धारा 124A) और नए BNS अपराधों (जैसे धारा 111, 152) का स्पष्ट अंतर।',
    },
    verification: {
      officialSourceUrl: 'https://main.sci.gov.in/',
      documentVerified: true,
      caseIdentityVerified: false,
      relevantParagraphsVerified: false,
      subsequentTreatmentChecked: false,
      verifiedParagraphRefs: [],
      reviewerId: 'editorial-draft-queue',
      reviewedAt: '2026-12-20T00:15:00.000Z',
    },
    entries: [
      {
        id: 'ppb-03-entry-a',
        heading: {
          en: 'Repealed IPC s. 124A vs. Newly Introduced BNS s. 152',
          pa: 'ਰੱਦ IPC ਧਾਰਾ 124A ਬਨਾਮ ਨਵੀਂ BNS ਧਾਰਾ 152',
          hi: 'निरस्त IPC धारा 124A बनाम नव-प्रविष्ट BNS धारा 152',
        },
        summary: {
          en: 'Never treat IPC s. 124A as equivalent to BNS s. 152; classify IPC s. 124A as repealed and verify independent ingredients of BNS s. 152.',
          pa: 'IPC ਧਾਰਾ 124A ਨੂੰ BNS ਧਾਰਾ 152 ਦੇ ਬਰਾਬਰ ਨਾ ਮੰਨੋ; 124A ਰੱਦ ਹੈ ਅਤੇ BNS 152 ਦੇ ਵੱਖਰੇ ਤੱਤ ਜਾਂਚੋ।',
          hi: 'IPC धारा 124A को BNS धारा 152 के समतुल्य न मानें; 124A निरस्त है और BNS 152 के पृथक तत्व जांचें।',
        },
        punjabCourtNote: {
          en: 'Document exact charge-sheet statutory citation during discharge arguments under BNSS s. 250 / s. 262.',
          pa: 'BNSS ਧਾਰਾ 250 / 262 ਅਧੀਨ ਡਿਸਚਾਰਜ ਬਹਿਸ ਦੌਰਾਨ ਚਾਰਜ-ਸ਼ੀਟ ਦੀ ਸਹੀ ਧਾਰਾ ਨੋਟ ਕਰੋ।',
          hi: 'BNSS धारा 250 / 262 के अंतर्गत उन्मोचन बहस के दौरान आरोपपत्र की सटीक धारा अंकित करें।',
        },
        statutoryCorrespondence: 'repealed',
        statutoryRef: 'IPC s. 124A (Repealed)',
        officialSourceUrl: 'https://main.sci.gov.in/',
        linkedRoute: '/law-comparison',
        linkedRouteLabel: 'Phase 41 Law Comparison',
      },
      {
        id: 'ppb-03-entry-b',
        heading: {
          en: 'Newly Introduced Organised Crime Provision: BNS s. 111',
          pa: 'ਨਵੀਂ ਸੰਗਠਿਤ ਅਪਰਾਧ ਧਾਰਾ: BNS ਧਾਰਾ 111',
          hi: 'नव-प्रविष्ट संगठित अपराध प्रावधान: BNS धारा 111',
        },
        summary: {
          en: 'BNS s. 111 has no direct IPC equivalent; scrutinise threshold continuing unlawful activity and prior charge-sheet requirements.',
          pa: 'BNS ਧਾਰਾ 111 ਦਾ ਕੋਈ ਸਿੱਧਾ IPC ਬਰਾਬਰ ਨਹੀਂ; ਲਗਾਤਾਰ ਗ਼ੈਰ-ਕਾਨੂੰਨੀ ਗਤੀਵਿਧੀ ਦੀਆਂ ਸ਼ਰਤਾਂ ਜਾਂਚੋ।',
          hi: 'BNS धारा 111 का कोई सीधा IPC समतुल्य नहीं है; निरंतर अवैध गतिविधि की शर्तों की जांच करें।',
        },
        punjabCourtNote: {
          en: 'Cross-link with FIR & Charge-Sheet Intelligence analyzer to verify statutory ingredients on fictional files.',
          pa: 'ਕਾਲਪਨਿਕ ਫ਼ਾਈਲਾਂ ਵਿੱਚ ਕਾਨੂੰਨੀ ਤੱਤ ਜਾਂਚਣ ਲਈ FIR ਅਤੇ ਚਾਰਜ-ਸ਼ੀਟ ਵਿਸ਼ਲੇਸ਼ਣ ਨਾਲ ਜੋੜੋ।',
          hi: 'काल्पनिक फ़ाइलों में विधिक तत्व जांचने हेतु FIR एवं आरोपपत्र विश्लेषण से जोड़ें।',
        },
        statutoryCorrespondence: 'newly_introduced',
        statutoryRef: 'BNS s. 111',
        officialSourceUrl: 'https://indiacode.nic.in/',
        linkedRoute: '/fir-evidence-analysis',
        linkedRouteLabel: 'Phases 58–59 FIR Analysis',
      },
    ],
  },
];

export interface PracticeBulletinStoragePolicy {
  clientNoteLocalStorageAllowed: false;
  caseFileNoteLocalStorageAllowed: false;
  uiPreferenceLocalStorageAllowed: boolean;
  reason: string;
}

export function getPracticeBulletinStoragePolicy(): PracticeBulletinStoragePolicy {
  const clientCheck = canPersistToUnencryptedLocalStorage({
    recordType: 'client_note',
    containsConfidentialClientData: true,
    isEncrypted: false,
  });
  const caseFileCheck = canPersistToUnencryptedLocalStorage({
    recordType: 'case_file_note',
    containsConfidentialClientData: true,
    isEncrypted: false,
  });
  const uiPrefCheck = canPersistToUnencryptedLocalStorage({
    recordType: 'ui_preference',
    containsConfidentialClientData: false,
    isEncrypted: false,
  });

  if (clientCheck.allowed || caseFileCheck.allowed) {
    throw new Error('Invariant violation: confidential client or case-file notes must never be allowed in unencrypted localStorage.');
  }

  return {
    clientNoteLocalStorageAllowed: false,
    caseFileNoteLocalStorageAllowed: false,
    uiPreferenceLocalStorageAllowed: uiPrefCheck.allowed,
    reason: 'Confidential client and case-file notes are hard-blocked from unencrypted localStorage; only non-sensitive UI filter preferences may persist.',
  };
}

export function formatBulletinText(text: LocalizedText, language: LanguageMode): string {
  if (language === 'pa') return text.pa;
  if (language === 'hi') return text.hi;
  if (language === 'bilingual') return `${text.en} · ${text.pa}`;
  return text.en;
}

export interface PracticeBulletinQuery {
  jurisdiction?: string;
  editorialStage?: string;
  treatment?: string;
  q?: string;
}

export interface PracticeBulletinQueryResult {
  ok: boolean;
  items: PunjabPracticeBulletinIssue[];
  totalCount: number;
  errors: string[];
  storagePolicy: PracticeBulletinStoragePolicy;
  editorialPolicy: {
    goodLawForbidden: true;
    officialUrlAloneInsufficient: true;
    soleOwnerRequiredForVerification: true;
    filingReadyAlwaysFalse: true;
    paidAiEnabled: false;
  };
}

export function queryPunjabPracticeBulletins(
  query: PracticeBulletinQuery
): PracticeBulletinQueryResult {
  const errors: string[] = [];
  const storagePolicy = getPracticeBulletinStoragePolicy();
  const editorialPolicy = {
    goodLawForbidden: true as const,
    officialUrlAloneInsufficient: true as const,
    soleOwnerRequiredForVerification: true as const,
    filingReadyAlwaysFalse: true as const,
    paidAiEnabled: false as const,
  };

  if (query.treatment === 'good_law') {
    errors.push('Treatment status "good_law" is strictly forbidden across Punjab Practice Bulletins.');
  }

  if (
    query.jurisdiction &&
    query.jurisdiction !== 'all' &&
    !(BULLETIN_JURISDICTIONS as readonly string[]).includes(query.jurisdiction)
  ) {
    errors.push(`Unsupported bulletin jurisdiction "${query.jurisdiction}".`);
  }

  if (
    query.editorialStage &&
    query.editorialStage !== 'all' &&
    !(EDITORIAL_STAGES as readonly string[]).includes(query.editorialStage)
  ) {
    errors.push(`Unsupported editorial stage "${query.editorialStage}".`);
  }

  if (errors.length > 0) {
    return {
      ok: false,
      items: [],
      totalCount: 0,
      errors,
      storagePolicy,
      editorialPolicy,
    };
  }

  const normalizedQ = (query.q ?? '').trim().toLowerCase();

  const items = PUNJAB_PRACTICE_BULLETINS.filter((item) => {
    if (query.jurisdiction && query.jurisdiction !== 'all' && item.jurisdiction !== query.jurisdiction) {
      return false;
    }
    if (query.editorialStage && query.editorialStage !== 'all' && item.editorialStage !== query.editorialStage) {
      return false;
    }
    if (query.treatment && query.treatment !== 'all' && item.precedentTreatment !== query.treatment) {
      return false;
    }
    if (normalizedQ) {
      const haystack = [
        item.id,
        item.issueNumber,
        item.title.en,
        item.title.pa,
        item.title.hi,
        item.editorialOverview.en,
        item.editorialOverview.pa,
        item.editorialOverview.hi,
        ...item.entries.flatMap((e) => [
          e.heading.en,
          e.heading.pa,
          e.heading.hi,
          e.summary.en,
          e.statutoryRef,
          e.statutoryCorrespondence,
        ]),
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(normalizedQ)) {
        return false;
      }
    }
    return true;
  });

  return {
    ok: true,
    items,
    totalCount: items.length,
    errors: [],
    storagePolicy,
    editorialPolicy,
  };
}

export interface BulletinStageTransitionInput {
  bulletinId: string;
  targetStage: EditorialStage;
  actorIsSoleOwner: boolean;
  precedentTreatment: string;
  evidenceCount: number;
  verification?: FourPartVerificationRecord;
}

export interface BulletinStageTransitionResult {
  ok: boolean;
  bulletinId: string;
  fromStage?: EditorialStage;
  resultingStage?: EditorialStage;
  filingReady: false;
  errors: string[];
  storagePolicy: PracticeBulletinStoragePolicy;
}

export function evaluateBulletinStageTransition(
  input: BulletinStageTransitionInput
): BulletinStageTransitionResult {
  const storagePolicy = getPracticeBulletinStoragePolicy();
  const bulletin = PUNJAB_PRACTICE_BULLETINS.find((b) => b.id === input.bulletinId);

  if (!bulletin) {
    return {
      ok: false,
      bulletinId: input.bulletinId,
      filingReady: false,
      errors: [`Unknown Punjab Practice Bulletin "${input.bulletinId}".`],
      storagePolicy,
    };
  }

  const errors: string[] = [];

  const treatmentCheck = validatePrecedentTreatment({
    status: input.precedentTreatment,
    evidenceCount: input.evidenceCount,
    verification: input.verification,
  });
  if (!treatmentCheck.ok) {
    errors.push(...treatmentCheck.errors);
  }

  const transitionCheck = canTransitionEditorialStage({
    from: bulletin.editorialStage,
    to: input.targetStage,
    actorIsSoleOwner: input.actorIsSoleOwner,
    verification: input.verification,
  });
  if (!transitionCheck.allowed) {
    errors.push(...transitionCheck.reasons);
  }

  if (input.targetStage === 'verified') {
    const fourPart = validateFourPartVerification(input.verification);
    if (!fourPart.ok) {
      for (const err of fourPart.errors) {
        if (!errors.includes(err)) errors.push(err);
      }
    }
  }

  return {
    ok: errors.length === 0,
    bulletinId: bulletin.id,
    fromStage: bulletin.editorialStage,
    resultingStage: errors.length === 0 ? input.targetStage : bulletin.editorialStage,
    filingReady: false,
    errors,
    storagePolicy,
  };
}

export interface CompiledPracticeBulletinBrief {
  bulletinId: string;
  issueNumber: string;
  language: LanguageMode;
  filingReady: false;
  paidAiEnabled: false;
  readiness: BriefExportReadiness;
  markdownPreview: string;
}

export function compilePracticeBulletinBrief(
  bulletinId: string,
  language: LanguageMode = 'en'
): { ok: boolean; brief?: CompiledPracticeBulletinBrief; errors: string[] } {
  const bulletin = PUNJAB_PRACTICE_BULLETINS.find((b) => b.id === bulletinId);
  if (!bulletin) {
    return { ok: false, errors: [`Unknown Punjab Practice Bulletin "${bulletinId}".`] };
  }

  const readiness = evaluateBriefExportReadiness(
    bulletin.entries.map((entry) => ({
      id: entry.id,
      title: entry.heading.en,
      editorialStage: bulletin.editorialStage,
      verification: bulletin.verification,
    }))
  );

  const lines: string[] = [
    `# ${formatBulletinText(bulletin.title, language)}`,
    `**Issue:** ${bulletin.issueNumber} | **Stage:** ${bulletin.editorialStage} | **Filing Ready:** false`,
    `> ${readiness.disclaimer}`,
    '',
    formatBulletinText(bulletin.editorialOverview, language),
    '',
    '## Bulletin Practice Entries',
    ...bulletin.entries.flatMap((entry, idx) => [
      `### ${idx + 1}. ${formatBulletinText(entry.heading, language)}`,
      `- **Statutory Reference:** ${entry.statutoryRef} (${entry.statutoryCorrespondence})`,
      `- **Summary:** ${formatBulletinText(entry.summary, language)}`,
      `- **Punjab Court Practice Note:** ${formatBulletinText(entry.punjabCourtNote, language)}`,
      `- **Official Portal:** ${entry.officialSourceUrl}`,
      '',
    ]),
    '## Mandatory Advocate Verification Checklist',
    ...readiness.mandatoryChecklist.map((step, i) => `${i + 1}. ${step}`),
  ];

  return {
    ok: true,
    brief: {
      bulletinId: bulletin.id,
      issueNumber: bulletin.issueNumber,
      language,
      filingReady: false,
      paidAiEnabled: false,
      readiness,
      markdownPreview: lines.join('\n'),
    },
    errors: [],
  };
}
