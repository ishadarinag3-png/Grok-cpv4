import type { LanguageMode } from '@/lib/legal-data';
import {
  canPersistToUnencryptedLocalStorage,
  evaluateBriefExportReadiness,
  type BriefCandidateItem,
  type BriefExportReadiness,
  type EditorialStage,
  type OfflineStorageRecordType,
} from '@/lib/legal-verification';
import { STATUTORY_MAPPINGS } from '@/lib/statutory-comparison';
import { INDEXED_JUDGMENT_RECORDS } from '@/lib/judgment-search';
import { PRODUCT_IDEAS } from '@/lib/revenue-preview';

export interface LocalizedText {
  en: string;
  pa: string;
  hi: string;
}

export const COMMERCIAL_SAFETY_POLICY = {
  paymentProcessingEnabled: false as const,
  paidAiEnabled: false as const,
  realClientDataProcessingEnabled: false as const,
  paidClientReferralsAllowed: false as const,
  advocateAdvertisingAllowed: false as const,
  unencryptedClientNotesAllowed: false as const,
  filingReadyExportsAllowed: false as const,
  demoBadge: 'DEMO — PAYMENTS DISABLED' as const,
  bciRule36Notice: {
    en: 'Bar Council of India Rule 36 strictly observed: paid client referrals, lead brokerage, and advocate advertising marketplaces are permanently disabled.',
    pa: 'ਬਾਰ ਕੌਂਸਲ ਆਫ਼ ਇੰਡੀਆ ਨਿਯਮ 36 ਦੀ ਸਖ਼ਤ ਪਾਲਣਾ: ਭੁਗਤਾਨ-ਅਧਾਰਤ ਕਲਾਇੰਟ ਰੈਫਰਲ ਅਤੇ ਵਕੀਲ ਵਿਗਿਆਪਨ ਮਾਰਕੀਟਪਲੇਸ ਸਥਾਈ ਤੌਰ ’ਤੇ ਬੰਦ ਹਨ।',
    hi: 'बार काउंसिल ऑफ इंडिया नियम 36 का कड़ा पालन: सशुल्क क्लाइंट रेफरल और अधिवक्ता विज्ञापन मार्केटप्लेस स्थायी रूप से निष्क्रिय हैं।',
  } as LocalizedText,
  privacyNotice: {
    en: 'Confidential client and case-file notes must NEVER be saved in unencrypted localStorage. Only non-sensitive public folder IDs, bookmarks, and UI preferences may persist locally.',
    pa: 'ਗੁਪਤ ਕਲਾਇੰਟ ਅਤੇ ਕੇਸ-ਫਾਈਲ ਨੋਟਸ ਕਦੇ ਵੀ ਅਣ-ਇਨਕ੍ਰਿਪਟਡ localStorage ਵਿੱਚ ਸੇਵ ਨਹੀਂ ਕੀਤੇ ਜਾ ਸਕਦੇ। ਸਿਰਫ਼ ਗੈਰ-ਸੰਵੇਦਨਸ਼ੀਲ ਜਨਤਕ ਫੋਲਡਰ ID, ਬੁੱਕਮਾਰਕ ਅਤੇ UI ਤਰਜੀਹਾਂ ਹੀ ਸਥਾਨਕ ਤੌਰ ’ਤੇ ਸੇਵ ਹੋ ਸਕਦੀਆਂ ਹਨ।',
    hi: 'गोपनीय क्लाइंट और केस-फाइल नोट्स कभी भी अनएन्क्रिप्टेड localStorage में सहेजे नहीं जा सकते। केवल गैर-संवेदनशील सार्वजनिक फ़ोल्डर ID, बुकमार्क और UI प्राथमिकताएँ ही स्थानीय रूप से सहेजी जा सकती हैं।',
  } as LocalizedText,
  demoModeBanner: {
    en: 'DEMO — PAYMENTS DISABLED · Owner-configurable subscription preview only. Live payments, external paid AI, and real client-data processing are hard-disabled.',
    pa: 'ਡੈਮੋ — ਭੁਗਤਾਨ ਬੰਦ ਹਨ · ਸਿਰਫ਼ ਮਾਲਕ-ਸੰਰਚਨਾਯੋਗ ਸਬਸਕ੍ਰਿਪਸ਼ਨ ਪ੍ਰੀਵਿਊ। ਲਾਈਵ ਭੁਗਤਾਨ, ਭੁਗਤਾਨ-ਅਧਾਰਤ AI, ਅਤੇ ਅਸਲ ਕਲਾਇੰਟ ਡੇਟਾ ਪ੍ਰੋਸੈਸਿੰਗ ਪੂਰੀ ਤਰ੍ਹਾਂ ਬੰਦ ਹਨ।',
    hi: 'डेमो — भुगतान निष्क्रिय · केवल स्वामी-कॉन्फ़िगर करने योग्य सब्सक्रिप्शन पूर्वावलोकन। लाइव भुगतान, सशुल्क AI और वास्तविक क्लाइंट डेटा प्रोसेसिंग पूर्णतः निष्क्रिय हैं।',
  } as LocalizedText,
} as const;

export type ResearchBookmarkKind = 'statute' | 'judgment';

export interface ResearchBookmark {
  id: string;
  kind: ResearchBookmarkKind;
  targetId: string;
  title: LocalizedText;
  citationOrRef: string;
  href: string;
  editorialStage: EditorialStage;
  isPublicReference: true;
}

export interface ResearchFolder {
  id: string;
  name: LocalizedText;
  description: LocalizedText;
  courtFocus: LocalizedText;
  syntheticPracticeRecord: true;
  bookmarks: ResearchBookmark[];
}

export interface PrintableResearchBrief {
  folderId: string;
  folderName: string;
  filingReady: false;
  requiresAdvocateVerification: true;
  readiness: BriefExportReadiness;
  mandatoryBanner: LocalizedText;
  bookmarkCount: number;
  printableText: string;
  generatedAt: string;
}

export interface ChamberMember {
  id: string;
  roleTitle: LocalizedText;
  courtDesk: LocalizedText;
  permissionLevel: 'owner_demo' | 'associate_demo' | 'junior_demo';
  syntheticPracticeRecord: true;
}

export type ChamberTaskPriority = 'high' | 'medium' | 'normal';
export type ChamberTaskStatus = 'pending' | 'in_review' | 'completed';

export interface ChamberDelegationTask {
  id: string;
  title: LocalizedText;
  assignedMemberId: string;
  courtVenue: LocalizedText;
  linkedFolderId?: string;
  linkedStatuteId?: string;
  priority: ChamberTaskPriority;
  status: ChamberTaskStatus;
  dueLabel: string;
  syntheticPracticeRecord: true;
}

export type CommercialTierId = 'free' | 'student' | 'advocate' | 'chamber' | 'institutional';

export interface CommercialTierConfig {
  id: CommercialTierId;
  name: LocalizedText;
  tagline: LocalizedText;
  monthlyPriceInr: number;
  draftingTemplatesQuota: number;
  courseBundlesIncluded: number;
  mockAiCreditsPerMonth: number;
  institutionalAdminSeats: number;
  researchFolderLimit: number;
  chamberSeatsIncluded: number;
  paymentProcessingEnabled: false;
  paidAiEnabled: false;
  realClientDataProcessingEnabled: false;
  paidClientReferralsAllowed: false;
  advocateAdvertisingAllowed: false;
  highlights: LocalizedText[];
}

export function formatChamberText(field: LocalizedText, lang: LanguageMode): string {
  if (lang === 'pa') return field.pa;
  if (lang === 'hi') return field.hi;
  if (lang === 'bilingual') return `${field.en} · ${field.pa}`;
  return field.en;
}

function resolveStatuteTitle(id: string, fallback: LocalizedText): LocalizedText {
  const found = STATUTORY_MAPPINGS.find((m) => m.id === id);
  return found ? found.title : fallback;
}

function resolveJudgmentTitle(id: string, fallback: LocalizedText): LocalizedText {
  const found = INDEXED_JUDGMENT_RECORDS.find((j) => j.id === id);
  if (!found) return fallback;
  return { en: found.caseTitle, pa: found.caseTitle, hi: found.caseTitle };
}

export const SEEDED_RESEARCH_FOLDERS: ResearchFolder[] = [
  {
    id: 'folder-sangrur-anticipatory-bail',
    name: {
      en: 'Anticipatory Bail — Sangrur Sessions & P&H HC (Demo)',
      pa: 'ਪੇਸ਼ਗੀ ਜ਼ਮਾਨਤ — ਸੰਗਰੂਰ ਸੈਸ਼ਨਜ਼ ਅਤੇ ਪੰਜਾਬ ਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ (ਡੈਮੋ)',
      hi: 'अग्रिम जमानत — संगरूर सेशंस एवं पंजाब व हरियाणा हाई कोर्ट (डेमो)',
    },
    description: {
      en: 'Synthetic research folder linking CrPC 438 ↔ BNSS 482 transitional mappings with bail precedent fixtures for mock courtroom preparation.',
      pa: 'ਮੌਕ ਅਦਾਲਤੀ ਤਿਆਰੀ ਲਈ CrPC 438 ↔ BNSS 482 ਪਰਿਵਰਤਨਸ਼ੀਲ ਮੈਪਿੰਗਾਂ ਅਤੇ ਜ਼ਮਾਨਤ ਨਜ਼ੀਰਾਂ ਨੂੰ ਜੋੜਨ ਵਾਲਾ ਸਿੰਥੈਟਿਕ ਖੋਜ ਫੋਲਡਰ।',
      hi: 'मॉक कोर्ट तैयारी के लिए CrPC 438 ↔ BNSS 482 संक्रमणकालीन मैपिंग और जमानत नज़ीरों को जोड़ने वाला सिंथेटिक शोध फ़ोल्डर।',
    },
    courtFocus: {
      en: 'Sessions Court, Sangrur & Punjab & Haryana High Court',
      pa: 'ਸੈਸ਼ਨਜ਼ ਕੋਰਟ, ਸੰਗਰੂਰ ਅਤੇ ਪੰਜਾਬ ਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ',
      hi: 'सेशंस कोर्ट, संगरूर एवं पंजाब व हरियाणा उच्च न्यायालय',
    },
    syntheticPracticeRecord: true,
    bookmarks: [
      {
        id: 'bm-crpc-438-bnss-482',
        kind: 'statute',
        targetId: 'map-crpc-438-bnss-482',
        title: resolveStatuteTitle('map-crpc-438-bnss-482', {
          en: 'CrPC S. 438 ↔ BNSS S. 482 (Anticipatory Bail)',
          pa: 'CrPC ਧਾਰਾ 438 ↔ BNSS ਧਾਰਾ 482 (ਪੇਸ਼ਗੀ ਜ਼ਮਾਨਤ)',
          hi: 'CrPC धारा 438 ↔ BNSS धारा 482 (अग्रिम जमानत)',
        }),
        citationOrRef: 'BNSS 2023 S. 482 / CrPC 1973 S. 438',
        href: '/law-comparison',
        editorialStage: 'draft',
        isPublicReference: true,
      },
      {
        id: 'bm-synth-sangrur-bail-482',
        kind: 'judgment',
        targetId: 'synth-demo-sangrur-bail-482',
        title: resolveJudgmentTitle('synth-demo-sangrur-bail-482', {
          en: 'Synthetic Demo Fixture: Sangrur Anticipatory Bail (BNSS 482)',
          pa: 'ਸਿੰਥੈਟਿਕ ਡੈਮੋ ਫਿਕਸਚਰ: ਸੰਗਰੂਰ ਪੇਸ਼ਗੀ ਜ਼ਮਾਨਤ (BNSS 482)',
          hi: 'सिंथेटिक डेमो फिक्स्चर: संगरूर अग्रिम जमानत (BNSS 482)',
        }),
        citationOrRef: 'SYNTHETIC DEMO · Sangrur Sessions Practice',
        href: '/judgment-search',
        editorialStage: 'draft',
        isPublicReference: true,
      },
    ],
  },
  {
    id: 'folder-sunam-electronic-evidence',
    name: {
      en: 'Electronic Evidence & Cheating — Sunam SDJM (Demo)',
      pa: 'ਇਲੈਕਟ੍ਰਾਨਿਕ ਸਬੂਤ ਅਤੇ ਧੋਖਾਧੜੀ — ਸੁਨਾਮ SDJM (ਡੈਮੋ)',
      hi: 'इलेक्ट्रॉनिक साक्ष्य एवं धोखाधड़ी — सुनाम SDJM (डेमो)',
    },
    description: {
      en: 'Synthetic research compilation combining IPC 415–420 ↔ BNS 318 and BSA 63 electronic-record admissibility notes for mock trial drills.',
      pa: 'ਮੌਕ ਟ੍ਰਾਇਲ ਅਭਿਆਸ ਲਈ IPC 415–420 ↔ BNS 318 ਅਤੇ BSA 63 ਇਲੈਕਟ੍ਰਾਨਿਕ ਰਿਕਾਰਡ ਸਵੀਕਾਰਯੋਗਤਾ ਨੋਟਸ ਦਾ ਸਿੰਥੈਟਿਕ ਸੰਗ੍ਰਹਿ।',
      hi: 'मॉक ट्रायल अभ्यास के लिए IPC 415–420 ↔ BNS 318 और BSA 63 इलेक्ट्रॉनिक रिकॉर्ड स्वीकार्यता नोट्स का सिंथेटिक संकलन।',
    },
    courtFocus: {
      en: 'SDJM Court Complex, Sunam & Sangrur District',
      pa: 'SDJM ਕੋਰਟ ਕੰਪਲੈਕਸ, ਸੁਨਾਮ ਅਤੇ ਜ਼ਿਲ੍ਹਾ ਸੰਗਰੂਰ',
      hi: 'SDJM कोर्ट कॉम्प्लेक्स, सुनाम एवं जिला संगरूर',
    },
    syntheticPracticeRecord: true,
    bookmarks: [
      {
        id: 'bm-ipc-415-420-bns-318',
        kind: 'statute',
        targetId: 'map-ipc-415-420-bns-318',
        title: resolveStatuteTitle('map-ipc-415-420-bns-318', {
          en: 'IPC S. 415–420 ↔ BNS S. 318 (Cheating Consolidation)',
          pa: 'IPC ਧਾਰਾ 415–420 ↔ BNS ਧਾਰਾ 318 (ਧੋਖਾਧੜੀ)',
          hi: 'IPC धारा 415–420 ↔ BNS धारा 318 (धोखाधड़ी)',
        }),
        citationOrRef: 'BNS 2023 S. 318 / IPC 1860 S. 415–420',
        href: '/law-comparison',
        editorialStage: 'draft',
        isPublicReference: true,
      },
      {
        id: 'bm-synth-phhc-bsa-23',
        kind: 'judgment',
        targetId: 'synth-demo-phhc-db-bsa-23',
        title: resolveJudgmentTitle('synth-demo-phhc-db-bsa-23', {
          en: 'Synthetic Demo Fixture: P&H HC BSA S. 23 / Electronic Evidence',
          pa: 'ਸਿੰਥੈਟਿਕ ਡੈਮੋ ਫਿਕਸਚਰ: P&H HC BSA ਧਾਰਾ 23 / ਇਲੈਕਟ੍ਰਾਨਿਕ ਸਬੂਤ',
          hi: 'सिंथेटिक डेमो फिक्स्चर: P&H HC BSA धारा 23 / इलेक्ट्रॉनिक साक्ष्य',
        }),
        citationOrRef: 'SYNTHETIC DEMO · P&H HC Practice Fixture',
        href: '/judgment-search',
        editorialStage: 'draft',
        isPublicReference: true,
      },
    ],
  },
];

export const SEEDED_CHAMBER_MEMBERS: ChamberMember[] = [
  {
    id: 'member-senior-demo',
    roleTitle: {
      en: 'Senior Advocate (Demo)',
      pa: 'ਸੀਨੀਅਰ ਐਡਵੋਕੇਟ (ਡੈਮੋ)',
      hi: 'वरिष्ठ अधिवक्ता (डेमो)',
    },
    courtDesk: {
      en: 'Sangrur Sessions & P&H High Court Strategy Desk',
      pa: 'ਸੰਗਰੂਰ ਸੈਸ਼ਨਜ਼ ਅਤੇ ਪੰਜਾਬ ਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ ਰਣਨੀਤੀ ਡੈਸਕ',
      hi: 'संगरूर सेशंस एवं पंजाब व हरियाणा हाई कोर्ट रणनीति डेस्क',
    },
    permissionLevel: 'owner_demo',
    syntheticPracticeRecord: true,
  },
  {
    id: 'member-associate-sangrur-demo',
    roleTitle: {
      en: 'Associate — Sangrur Sessions (Demo)',
      pa: 'ਐਸੋਸੀਏਟ — ਸੰਗਰੂਰ ਸੈਸ਼ਨਜ਼ (ਡੈਮੋ)',
      hi: 'एसोसिएट — संगरूर सेशंस (डेमो)',
    },
    courtDesk: {
      en: 'Anticipatory Bail, Regular Bail & Charge-Sheet Review Desk',
      pa: 'ਪੇਸ਼ਗੀ ਜ਼ਮਾਨਤ, ਨਿਯਮਤ ਜ਼ਮਾਨਤ ਅਤੇ ਚਾਰਜਸ਼ੀਟ ਸਮੀਖਿਆ ਡੈਸਕ',
      hi: 'अग्रिम जमानत, नियमित जमानत एवं चार्जशीट समीक्षा डेस्क',
    },
    permissionLevel: 'associate_demo',
    syntheticPracticeRecord: true,
  },
  {
    id: 'member-junior-sunam-demo',
    roleTitle: {
      en: 'Junior — Sunam SDJM (Demo)',
      pa: 'ਜੂਨੀਅਰ — ਸੁਨਾਮ SDJM (ਡੈਮੋ)',
      hi: 'जूनियर — सुनाम SDJM (डेमो)',
    },
    courtDesk: {
      en: 'Remand Hearings, Cause-List Tracking & Statutory Comparison Desk',
      pa: 'ਰਿਮਾਂਡ ਸੁਣਵਾਈ, ਕਾਜ਼-ਲਿਸਟ ਟਰੈਕਿੰਗ ਅਤੇ ਕਾਨੂੰਨੀ ਤੁਲਨਾ ਡੈਸਕ',
      hi: 'रिमांड सुनवाई, कॉज़-लिस्ट ट्रैकिंग एवं वैधानिक तुलना डेस्क',
    },
    permissionLevel: 'junior_demo',
    syntheticPracticeRecord: true,
  },
];

export const SEEDED_CHAMBER_TASKS: ChamberDelegationTask[] = [
  {
    id: 'task-demo-sangrur-bail-brief',
    title: {
      en: 'Cross-check BNSS S. 482 transitional clause for mock bail submission',
      pa: 'ਮੌਕ ਜ਼ਮਾਨਤ ਅਰਜ਼ੀ ਲਈ BNSS ਧਾਰਾ 482 ਪਰਿਵਰਤਨਸ਼ੀਲ ਉਪਬੰਧ ਦੀ ਜਾਂਚ ਕਰੋ',
      hi: 'मॉक जमानत आवेदन हेतु BNSS धारा 482 संक्रमणकालीन प्रावधान की जांच करें',
    },
    assignedMemberId: 'member-associate-sangrur-demo',
    courtVenue: {
      en: 'Sessions Court, Sangrur (Synthetic)',
      pa: 'ਸੈਸ਼ਨਜ਼ ਕੋਰਟ, ਸੰਗਰੂਰ (ਸਿੰਥੈਟਿਕ)',
      hi: 'सेशंस कोर्ट, संगरूर (सिंथेटिक)',
    },
    linkedFolderId: 'folder-sangrur-anticipatory-bail',
    linkedStatuteId: 'map-crpc-438-bnss-482',
    priority: 'high',
    status: 'in_review',
    dueLabel: 'Mock Hearing · Mon 10:00 AM',
    syntheticPracticeRecord: true,
  },
  {
    id: 'task-demo-sunam-bsa63',
    title: {
      en: 'Prepare BSA S. 63 certificate objection checklist for mock CCTV exhibit',
      pa: 'ਮੌਕ CCTV ਸਬੂਤ ਲਈ BSA ਧਾਰਾ 63 ਸਰਟੀਫਿਕੇਟ ਇਤਰਾਜ਼ ਚੈੱਕਲਿਸਟ ਤਿਆਰ ਕਰੋ',
      hi: 'मॉक CCTV साक्ष्य के लिए BSA धारा 63 प्रमाणपत्र आपत्ति चेकलिस्ट तैयार करें',
    },
    assignedMemberId: 'member-junior-sunam-demo',
    courtVenue: {
      en: 'SDJM Court, Sunam (Synthetic)',
      pa: 'SDJM ਕੋਰਟ, ਸੁਨਾਮ (ਸਿੰਥੈਟਿਕ)',
      hi: 'SDJM कोर्ट, सुनाम (सिंथेटिक)',
    },
    linkedFolderId: 'folder-sunam-electronic-evidence',
    linkedStatuteId: 'map-ipc-415-420-bns-318',
    priority: 'medium',
    status: 'pending',
    dueLabel: 'Mock Evidence Drill · Wed 11:30 AM',
    syntheticPracticeRecord: true,
  },
  {
    id: 'task-demo-senior-signoff',
    title: {
      en: 'Review synthetic research brief disclaimer & confirm non-filing-ready watermark',
      pa: 'ਸਿੰਥੈਟਿਕ ਖੋਜ ਬ੍ਰੀਫ਼ ਡਿਸਕਲੇਮਰ ਦੀ ਸਮੀਖਿਆ ਕਰੋ ਅਤੇ ਗੈਰ-ਫਾਈਲਿੰਗ ਵਾਟਰਮਾਰਕ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ',
      hi: 'सिंथेटिक शोध ब्रीफ अस्वीकरण की समीक्षा करें और गैर-फाइलिंग वॉटरमार्क की पुष्टि करें',
    },
    assignedMemberId: 'member-senior-demo',
    courtVenue: {
      en: 'Chamber Review Desk (Synthetic)',
      pa: 'ਚੈਂਬਰ ਸਮੀਖਿਆ ਡੈਸਕ (ਸਿੰਥੈਟਿਕ)',
      hi: 'चैंबर समीक्षा डेस्क (सिंथेटिक)',
    },
    linkedFolderId: 'folder-sangrur-anticipatory-bail',
    priority: 'normal',
    status: 'pending',
    dueLabel: 'Weekly Chamber Audit',
    syntheticPracticeRecord: true,
  },
];

// Extends Phase 33 PRODUCT_IDEAS (lib/revenue-preview.ts) into the reconciled 5-tier owner-configurable matrix.
export const PHASE33_BASELINE_PRODUCTS = PRODUCT_IDEAS;

export const DEFAULT_COMMERCIAL_TIERS: CommercialTierConfig[] = [
  {
    id: 'free',
    name: { en: 'Free', pa: 'ਮੁਫ਼ਤ', hi: 'निःशुल्क' },
    tagline: {
      en: 'Public Academy modules, EN/PA/HI glossary, and statutory comparison preview.',
      pa: 'ਜਨਤਕ ਅਕੈਡਮੀ ਮਾਡਿਊਲ, EN/PA/HI ਸ਼ਬਦਾਵਲੀ ਅਤੇ ਕਾਨੂੰਨੀ ਤੁਲਨਾ ਪ੍ਰੀਵਿਊ।',
      hi: 'सार्वजनिक अकादमी मॉड्यूल, EN/PA/HI शब्दावली और वैधानिक तुलना पूर्वावलोकन।',
    },
    monthlyPriceInr: 0,
    draftingTemplatesQuota: 3,
    courseBundlesIncluded: 4,
    mockAiCreditsPerMonth: 0,
    institutionalAdminSeats: 0,
    researchFolderLimit: 2,
    chamberSeatsIncluded: 1,
    paymentProcessingEnabled: false,
    paidAiEnabled: false,
    realClientDataProcessingEnabled: false,
    paidClientReferralsAllowed: false,
    advocateAdvertisingAllowed: false,
    highlights: [
      {
        en: 'Core BNS/BNSS/BSA comparison & public glossary',
        pa: 'ਮੁੱਖ BNS/BNSS/BSA ਤੁਲਨਾ ਅਤੇ ਜਨਤਕ ਸ਼ਬਦਾਵਲੀ',
        hi: 'मुख्य BNS/BNSS/BSA तुलना और सार्वजनिक शब्दावली',
      },
      {
        en: 'Up to 2 non-sensitive research folders (demo)',
        pa: '2 ਗੈਰ-ਸੰਵੇਦਨਸ਼ੀਲ ਖੋਜ ਫੋਲਡਰਾਂ ਤੱਕ (ਡੈਮੋ)',
        hi: '2 गैर-संवेदनशील शोध फ़ोल्डर तक (डेमो)',
      },
    ],
  },
  {
    id: 'student',
    name: { en: 'Student', pa: 'ਵਿਦਿਆਰਥੀ', hi: 'छात्र' },
    tagline: {
      en: 'Structured LL.B. & AIBE criminal-practice drills, fictional courtroom simulator, and assessments.',
      pa: 'LL.B. ਅਤੇ AIBE ਅਪਰਾਧਿਕ ਅਭਿਆਸ ਡ੍ਰਿੱਲਾਂ, ਕਾਲਪਨਿਕ ਅਦਾਲਤ ਸਿਮੂਲੇਟਰ ਅਤੇ ਮੁਲਾਂਕਣ।',
      hi: 'LL.B. एवं AIBE आपराधिक अभ्यास ड्रिल, काल्पनिक कोर्ट सिम्युलेटर और मूल्यांकन।',
    },
    monthlyPriceInr: 149,
    draftingTemplatesQuota: 10,
    courseBundlesIncluded: 11,
    mockAiCreditsPerMonth: 50,
    institutionalAdminSeats: 0,
    researchFolderLimit: 8,
    chamberSeatsIncluded: 1,
    paymentProcessingEnabled: false,
    paidAiEnabled: false,
    realClientDataProcessingEnabled: false,
    paidClientReferralsAllowed: false,
    advocateAdvertisingAllowed: false,
    highlights: [
      {
        en: 'All 11 criminal-practice modules & fictional courtroom simulator',
        pa: 'ਸਾਰੇ 11 ਅਪਰਾਧਿਕ ਅਭਿਆਸ ਮਾਡਿਊਲ ਅਤੇ ਕਾਲਪਨਿਕ ਅਦਾਲਤ ਸਿਮੂਲੇਟਰ',
        hi: 'सभी 11 आपराधिक अभ्यास मॉड्यूल और काल्पनिक कोर्ट सिम्युलेटर',
      },
      {
        en: '50 deterministic mock AI practice credits / month (no paid AI)',
        pa: '50 ਡੈਮੋ AI ਅਭਿਆਸ ਕ੍ਰੈਡਿਟ / ਮਹੀਨਾ (ਕੋਈ ਭੁਗਤਾਨ-ਅਧਾਰਤ AI ਨਹੀਂ)',
        hi: '50 डेमो AI अभ्यास क्रेडिट / माह (कोई सशुल्क AI नहीं)',
      },
    ],
  },
  {
    id: 'advocate',
    name: { en: 'Advocate', pa: 'ਐਡਵੋਕੇਟ', hi: 'अधिवक्ता' },
    tagline: {
      en: 'Solo Punjab criminal advocate toolkit: drafting studio, digital diary, and verified precedent research.',
      pa: 'ਪੰਜਾਬ ਅਪਰਾਧਿਕ ਵਕੀਲ ਟੂਲਕਿੱਟ: ਡ੍ਰਾਫਟਿੰਗ ਸਟੂਡੀਓ, ਡਿਜੀਟਲ ਡਾਇਰੀ ਅਤੇ ਪ੍ਰਮਾਣਿਤ ਨਜ਼ੀਰ ਖੋਜ।',
      hi: 'पंजाब आपराधिक अधिवक्ता टूलकिट: ड्राफ्टिंग स्टूडियो, डिजिटल डायरी और सत्यापित नज़ीर शोध।',
    },
    monthlyPriceInr: 299,
    draftingTemplatesQuota: 30,
    courseBundlesIncluded: 11,
    mockAiCreditsPerMonth: 200,
    institutionalAdminSeats: 0,
    researchFolderLimit: 25,
    chamberSeatsIncluded: 1,
    paymentProcessingEnabled: false,
    paidAiEnabled: false,
    realClientDataProcessingEnabled: false,
    paidClientReferralsAllowed: false,
    advocateAdvertisingAllowed: false,
    highlights: [
      {
        en: 'Drafting studio, advocate diary, FIR & evidence contradiction workbench',
        pa: 'ਡ੍ਰਾਫਟਿੰਗ ਸਟੂਡੀਓ, ਐਡਵੋਕੇਟ ਡਾਇਰੀ, FIR ਅਤੇ ਸਬੂਤ ਵਿਰੋਧਾਭਾਸ ਵਰਕਬੈਂਚ',
        hi: 'ड्राफ्टिंग स्टूडियो, अधिवक्ता डायरी, FIR एवं साक्ष्य विरोधाभास वर्कबेंच',
      },
      {
        en: 'Printable non-filing-ready courtroom practice briefs',
        pa: 'ਪ੍ਰਿੰਟ ਕਰਨ ਯੋਗ ਗੈਰ-ਫਾਈਲਿੰਗ ਅਭਿਆਸ ਬ੍ਰੀਫ਼',
        hi: 'प्रिंट करने योग्य गैर-फाइलिंग अभ्यास ब्रीफ',
      },
    ],
  },
  {
    id: 'chamber',
    name: { en: 'Chamber', pa: 'ਚੈਂਬਰ', hi: 'चैंबर' },
    tagline: {
      en: 'Multi-seat Punjab criminal chamber desk with role delegation and shared public research folders.',
      pa: 'ਭੂਮਿਕਾ ਸੌਂਪਣ ਅਤੇ ਸਾਂਝੇ ਜਨਤਕ ਖੋਜ ਫੋਲਡਰਾਂ ਵਾਲਾ ਮਲਟੀ-ਸੀਟ ਪੰਜਾਬ ਅਪਰਾਧਿਕ ਚੈਂਬਰ ਡੈਸਕ।',
      hi: 'भूमिका सौंपने और साझा सार्वजनिक शोध फ़ोल्डरों वाला मल्टी-सीट पंजाब आपराधिक चैंबर डेस्क।',
    },
    monthlyPriceInr: 999,
    draftingTemplatesQuota: 100,
    courseBundlesIncluded: 11,
    mockAiCreditsPerMonth: 600,
    institutionalAdminSeats: 2,
    researchFolderLimit: 100,
    chamberSeatsIncluded: 6,
    paymentProcessingEnabled: false,
    paidAiEnabled: false,
    realClientDataProcessingEnabled: false,
    paidClientReferralsAllowed: false,
    advocateAdvertisingAllowed: false,
    highlights: [
      {
        en: 'Up to 6 demo chamber seats (Senior, Associate, Junior desks)',
        pa: '6 ਡੈਮੋ ਚੈਂਬਰ ਸੀਟਾਂ ਤੱਕ (ਸੀਨੀਅਰ, ਐਸੋਸੀਏਟ, ਜੂਨੀਅਰ ਡੈਸਕ)',
        hi: '6 डेमो चैंबर सीटों तक (वरिष्ठ, एसोसिएट, जूनियर डेस्क)',
      },
      {
        en: 'BCI Rule 36 compliant — zero paid client referrals or advocate ads',
        pa: 'BCI ਨਿਯਮ 36 ਅਨੁਕੂਲ — ਜ਼ੀਰੋ ਭੁਗਤਾਨ ਰੈਫਰਲ ਜਾਂ ਵਕੀਲ ਵਿਗਿਆਪਨ',
        hi: 'BCI नियम 36 अनुरूप — शून्य सशुल्क रेफरल या अधिवक्ता विज्ञापन',
      },
    ],
  },
  {
    id: 'institutional',
    name: { en: 'Institutional', pa: 'ਸੰਸਥਾਗਤ', hi: 'संस्थागत' },
    tagline: {
      en: 'Law colleges, bar libraries, and judicial training academies with owner-configured admin seats.',
      pa: 'ਲਾਅ ਕਾਲਜਾਂ, ਬਾਰ ਲਾਇਬ੍ਰੇਰੀਆਂ ਅਤੇ ਨਿਆਂਇਕ ਸਿਖਲਾਈ ਅਕੈਡਮੀਆਂ ਲਈ ਸੰਸਥਾਗਤ ਪ੍ਰਬੰਧਕ ਸੀਟਾਂ।',
      hi: 'विधि महाविद्यालयों, बार पुस्तकालयों और न्यायिक प्रशिक्षण अकादमियों के लिए संस्थागत व्यवस्थापक सीटें।',
    },
    monthlyPriceInr: 3999,
    draftingTemplatesQuota: 250,
    courseBundlesIncluded: 11,
    mockAiCreditsPerMonth: 2000,
    institutionalAdminSeats: 10,
    researchFolderLimit: 500,
    chamberSeatsIncluded: 50,
    paymentProcessingEnabled: false,
    paidAiEnabled: false,
    realClientDataProcessingEnabled: false,
    paidClientReferralsAllowed: false,
    advocateAdvertisingAllowed: false,
    highlights: [
      {
        en: '10 institutional admin seats & 50 cohort demo workspaces',
        pa: '10 ਸੰਸਥਾਗਤ ਪ੍ਰਬੰਧਕ ਸੀਟਾਂ ਅਤੇ 50 ਕੋਹੋਰਟ ਡੈਮੋ ਵਰਕਸਪੇਸ',
        hi: '10 संस्थागत व्यवस्थापक सीटें और 50 कोहोर्ट डेमो कार्यक्षेत्र',
      },
      {
        en: 'Owner-configurable pricing & quota preview (payments hard-disabled)',
        pa: 'ਮਾਲਕ-ਸੰਰਚਨਾਯੋਗ ਕੀਮਤ ਅਤੇ ਕੋਟਾ ਪ੍ਰੀਵਿਊ (ਭੁਗਤਾਨ ਪੂਰੀ ਤਰ੍ਹਾਂ ਬੰਦ)',
        hi: 'स्वामी-कॉन्फ़िगर करने योग्य मूल्य और कोटा पूर्वावलोकन (भुगतान पूर्णतः निष्क्रिय)',
      },
    ],
  },
];

export function validateFolderStoragePolicy(input: {
  recordType: OfflineStorageRecordType;
  containsConfidentialClientData: boolean;
  isEncrypted?: boolean;
}): { allowed: boolean; reason: string } {
  return canPersistToUnencryptedLocalStorage({
    recordType: input.recordType,
    containsConfidentialClientData: input.containsConfidentialClientData,
    isEncrypted: input.isEncrypted ?? false,
  });
}

export function createResearchFolder(input: {
  nameEn: string;
  namePa?: string;
  nameHi?: string;
  courtFocusEn?: string;
  containsConfidentialClientData?: boolean;
}): { ok: true; folder: ResearchFolder } | { ok: false; error: string } {
  const storageCheck = validateFolderStoragePolicy({
    recordType: 'folder_id',
    containsConfidentialClientData: Boolean(input.containsConfidentialClientData),
    isEncrypted: false,
  });
  if (!storageCheck.allowed) {
    return { ok: false, error: storageCheck.reason };
  }

  const trimmed = input.nameEn.trim();
  if (trimmed.length < 3 || trimmed.length > 120) {
    return { ok: false, error: 'Folder name must be between 3 and 120 characters.' };
  }

  const slug = trimmed
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
    .slice(0, 48);

  const courtEn = (input.courtFocusEn ?? 'Punjab Criminal Practice (Demo)').trim();

  return {
    ok: true,
    folder: {
      id: `folder-custom-${slug || 'practice'}`,
      name: {
        en: trimmed,
        pa: input.namePa?.trim() || trimmed,
        hi: input.nameHi?.trim() || trimmed,
      },
      description: {
        en: 'Non-sensitive public research folder created in local demo session.',
        pa: 'ਸਥਾਨਕ ਡੈਮੋ ਸੈਸ਼ਨ ਵਿੱਚ ਬਣਾਇਆ ਗਿਆ ਗੈਰ-ਸੰਵੇਦਨਸ਼ੀਲ ਜਨਤਕ ਖੋਜ ਫੋਲਡਰ।',
        hi: 'स्थानीय डेमो सत्र में बनाया गया गैर-संवेदनशील सार्वजनिक शोध फ़ोल्डर।',
      },
      courtFocus: {
        en: courtEn,
        pa: courtEn,
        hi: courtEn,
      },
      syntheticPracticeRecord: true,
      bookmarks: [],
    },
  };
}

export function compilePrintableResearchBrief(
  folder: ResearchFolder,
  options?: {
    language?: LanguageMode;
    customPracticeNote?: string;
  }
): PrintableResearchBrief {
  const lang: LanguageMode = options?.language ?? 'en';
  const candidates: BriefCandidateItem[] = folder.bookmarks.map((bm) => ({
    id: bm.id,
    title: bm.title.en,
    editorialStage: bm.editorialStage,
  }));

  const readiness = evaluateBriefExportReadiness(candidates);
  const folderName = formatChamberText(folder.name, lang);
  const mandatoryBanner: LocalizedText = {
    en: 'NOT FILING-READY · EDUCATIONAL & RESEARCH COMPILATION ONLY · INDEPENDENT ADVOCATE VERIFICATION AGAINST OFFICIAL GAZETTE & COURT RECORDS MANDATORY.',
    pa: 'ਅਦਾਲਤੀ ਦਾਇਰੀ ਲਈ ਤਿਆਰ ਨਹੀਂ · ਸਿਰਫ਼ ਸਿੱਖਿਆ ਅਤੇ ਖੋਜ ਸੰਗ੍ਰਹਿ · ਅਧਿਕਾਰਤ ਗਜ਼ਟ ਅਤੇ ਅਦਾਲਤੀ ਰਿਕਾਰਡ ਨਾਲ ਵਕੀਲ ਦੀ ਸੁਤੰਤਰ ਪੁਸ਼ਟੀ ਲਾਜ਼ਮੀ ਹੈ।',
    hi: 'न्यायालय में दाखिल करने हेतु तैयार नहीं · केवल शैक्षिक एवं शोध संकलन · आधिकारिक राजपत्र और न्यायालय अभिलेखों से स्वतंत्र अधिवक्ता सत्यापन अनिवार्य है।',
  };

  const lines: string[] = [
    'CRIMINAL LAW PRACTICE ACADEMY — PUNJAB RESEARCH BRIEF COMPILATION',
    formatChamberText(mandatoryBanner, lang),
    `Folder: ${folderName}`,
    `Court Focus: ${formatChamberText(folder.courtFocus, lang)}`,
    `Filing-Ready Status: FALSE (requiresAdvocateVerification: true)`,
    `Excluded Draft/Unverified Records (${readiness.excludedUnverifiedIds.length}): ${readiness.excludedUnverifiedIds.join(', ') || 'None'}`,
    '',
    'BOOKMARKED PUBLIC REFERENCES:',
    ...(folder.bookmarks.length > 0
      ? folder.bookmarks.map(
          (bm, idx) =>
            `${idx + 1}. [${bm.kind.toUpperCase()} · ${bm.editorialStage.toUpperCase()}] ${formatChamberText(bm.title, lang)} (${bm.citationOrRef})`
        )
      : ['(No public bookmarks added yet.)']),
  ];

  if (options?.customPracticeNote?.trim()) {
    lines.push('', 'PRACTICE RESEARCH NOTE (SESSION MEMORY ONLY):', options.customPracticeNote.trim());
  }

  lines.push('', 'MANDATORY ADVOCATE CHECKLIST:', ...readiness.mandatoryChecklist.map((item) => `- ${item}`));

  return {
    folderId: folder.id,
    folderName,
    filingReady: false,
    requiresAdvocateVerification: true,
    readiness,
    mandatoryBanner,
    bookmarkCount: folder.bookmarks.length,
    printableText: lines.join('\n'),
    generatedAt: new Date().toISOString(),
  };
}

export function createChamberDelegationTask(input: {
  titleEn: string;
  assignedMemberId: string;
  courtVenueEn: string;
  linkedFolderId?: string;
  linkedStatuteId?: string;
  priority?: ChamberTaskPriority;
  dueLabel?: string;
  containsRealClientPii?: boolean;
}): { ok: true; task: ChamberDelegationTask } | { ok: false; error: string } {
  if (input.containsRealClientPii) {
    return {
      ok: false,
      error: 'Real client PII is hard-disabled in Chamber Workspace demo mode. Use fictional practice records only.',
    };
  }
  const title = input.titleEn.trim();
  if (title.length < 4 || title.length > 180) {
    return { ok: false, error: 'Task title must be between 4 and 180 characters.' };
  }
  const memberExists = SEEDED_CHAMBER_MEMBERS.some((m) => m.id === input.assignedMemberId);
  if (!memberExists) {
    return { ok: false, error: 'Assigned chamber role does not exist.' };
  }
  const venue = input.courtVenueEn.trim() || 'Sangrur District Courts (Synthetic)';

  return {
    ok: true,
    task: {
      id: `task-custom-${Date.now()}`,
      title: { en: title, pa: title, hi: title },
      assignedMemberId: input.assignedMemberId,
      courtVenue: { en: venue, pa: venue, hi: venue },
      linkedFolderId: input.linkedFolderId,
      linkedStatuteId: input.linkedStatuteId,
      priority: input.priority ?? 'medium',
      status: 'pending',
      dueLabel: (input.dueLabel ?? 'Upcoming Mock Hearing').trim(),
      syntheticPracticeRecord: true,
    },
  };
}

export function validateCommercialTierConfig(
  input: Record<string, unknown>
):
  | { ok: true; tier: CommercialTierConfig; policyNotice: string }
  | { ok: false; errors: string[] } {
  const errors: string[] = [];

  if (input.paymentProcessingEnabled === true) {
    errors.push('Payment processing is hard-disabled (paymentProcessingEnabled must remain false).');
  }
  if (input.paidAiEnabled === true) {
    errors.push('External paid AI providers are hard-disabled (paidAiEnabled must remain false).');
  }
  if (input.realClientDataProcessingEnabled === true) {
    errors.push('Real client-data processing is hard-disabled (realClientDataProcessingEnabled must remain false).');
  }
  if (input.paidClientReferralsAllowed === true) {
    errors.push('Bar Council of India Rule 36 prohibition: paidClientReferralsAllowed must remain false.');
  }
  if (input.advocateAdvertisingAllowed === true) {
    errors.push('Bar Council of India Rule 36 prohibition: advocateAdvertisingAllowed must remain false.');
  }

  const tierId = typeof input.id === 'string' ? input.id : '';
  const baseTier = DEFAULT_COMMERCIAL_TIERS.find((t) => t.id === tierId);
  if (!baseTier) {
    errors.push('Tier id must be one of: free, student, advocate, chamber, institutional.');
  }

  const monthlyPriceInr =
    typeof input.monthlyPriceInr === 'number' ? input.monthlyPriceInr : baseTier?.monthlyPriceInr ?? -1;
  if (!Number.isFinite(monthlyPriceInr) || monthlyPriceInr < 0 || monthlyPriceInr > 100000) {
    errors.push('monthlyPriceInr must be a finite number between 0 and 100000.');
  }

  const draftingTemplatesQuota =
    typeof input.draftingTemplatesQuota === 'number'
      ? input.draftingTemplatesQuota
      : baseTier?.draftingTemplatesQuota ?? 0;
  if (!Number.isInteger(draftingTemplatesQuota) || draftingTemplatesQuota < 0 || draftingTemplatesQuota > 1000) {
    errors.push('draftingTemplatesQuota must be an integer between 0 and 1000.');
  }

  const courseBundlesIncluded =
    typeof input.courseBundlesIncluded === 'number'
      ? input.courseBundlesIncluded
      : baseTier?.courseBundlesIncluded ?? 0;
  if (!Number.isInteger(courseBundlesIncluded) || courseBundlesIncluded < 0 || courseBundlesIncluded > 100) {
    errors.push('courseBundlesIncluded must be an integer between 0 and 100.');
  }

  const mockAiCreditsPerMonth =
    typeof input.mockAiCreditsPerMonth === 'number'
      ? input.mockAiCreditsPerMonth
      : baseTier?.mockAiCreditsPerMonth ?? 0;
  if (!Number.isInteger(mockAiCreditsPerMonth) || mockAiCreditsPerMonth < 0 || mockAiCreditsPerMonth > 50000) {
    errors.push('mockAiCreditsPerMonth must be an integer between 0 and 50000.');
  }

  const institutionalAdminSeats =
    typeof input.institutionalAdminSeats === 'number'
      ? input.institutionalAdminSeats
      : baseTier?.institutionalAdminSeats ?? 0;
  if (!Number.isInteger(institutionalAdminSeats) || institutionalAdminSeats < 0 || institutionalAdminSeats > 500) {
    errors.push('institutionalAdminSeats must be an integer between 0 and 500.');
  }

  if (errors.length > 0 || !baseTier) {
    return { ok: false, errors };
  }

  const validated: CommercialTierConfig = {
    ...baseTier,
    monthlyPriceInr,
    draftingTemplatesQuota,
    courseBundlesIncluded,
    mockAiCreditsPerMonth,
    institutionalAdminSeats,
    paymentProcessingEnabled: false,
    paidAiEnabled: false,
    realClientDataProcessingEnabled: false,
    paidClientReferralsAllowed: false,
    advocateAdvertisingAllowed: false,
  };

  return {
    ok: true,
    tier: validated,
    policyNotice: 'DEMO — PAYMENTS DISABLED: Owner-configurable entitlement preview validated with all commercial & BCI Rule 36 safeguards locked.',
  };
}
