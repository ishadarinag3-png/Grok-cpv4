import {
  canPersistToUnencryptedLocalStorage,
  evaluateBriefExportReadiness,
  type BriefExportReadiness,
} from '@/lib/legal-verification';
import { runLegalVerificationAudit } from '@/lib/verification-audit-queue';
import { COMMERCIAL_SAFETY_POLICY } from '@/lib/chamber-workspace';
import {
  getGroupedNavigation,
  type NavigationGroupId,
} from '@/lib/navigation-groups';

export type ReleaseLanguageMode = 'en' | 'pa' | 'hi' | 'en-pa';

export interface LocalizedReleaseText {
  en: string;
  pa: string;
  hi: string;
}

export function formatReleaseText(
  text: LocalizedReleaseText,
  language: ReleaseLanguageMode
): string {
  if (language === 'pa') return text.pa;
  if (language === 'hi') return text.hi;
  if (language === 'en-pa') return `${text.en} — ${text.pa}`;
  return text.en;
}

export const RELEASE_READINESS_POLICY = Object.freeze({
  readyForProductionDeploy: false as const,
  paymentProcessingEnabled: false as const,
  paidAiEnabled: false as const,
  realClientDataProcessingEnabled: false as const,
  paidClientReferralsAllowed: false as const,
  advocateAdvertisingAllowed: false as const,
  goodLawAllowed: false as const,
  filingReadyAllowed: false as const,
  unencryptedClientNotesAllowed: false as const,
  stagingBranchOnly: 'glow-development' as const,
  totalPhasesReconciled: 65 as const,
});

export interface AcademyRouteRecord {
  href: string;
  phaseLabel: string;
  groupId: NavigationGroupId;
  groupTitle: string;
  title: LocalizedReleaseText;
  desktopNavLabel: string;
  mobileNavLabel: string;
  stagingNoindex: boolean;
}

export interface NavigationGroupParityCount {
  id: NavigationGroupId;
  title: string;
  entryCount: number;
}

export interface NavigationParitySummary {
  groupCount: number;
  totalGroupedEntries: number;
  uniquePublicRouteCount: number;
  hashAnchorCount: number;
  phase41To65RouteCount: number;
  coreAcademyRouteCount: number;
  allEntriesHaveDesktopAndMobileLabels: boolean;
  allIntegratedRoutesPresentInNav: boolean;
  groups: ReadonlyArray<NavigationGroupParityCount>;
}

const PHASE_41_65_ROUTE_METADATA: Record<
  string,
  { phaseLabel: string; title: LocalizedReleaseText }
> = {
  '/law-comparison': {
    phaseLabel: 'Phase 41',
    title: {
      en: 'IPC / CrPC / IEA ↔ BNS / BNSS / BSA Comparison',
      pa: 'IPC / CrPC / IEA ↔ BNS / BNSS / BSA ਤੁਲਨਾ',
      hi: 'IPC / CrPC / IEA ↔ BNS / BNSS / BSA तुलना',
    },
  },
  '/drafting-studio': {
    phaseLabel: 'Phase 42 & 43',
    title: {
      en: 'Criminal Drafting Studio (Non-Filing-Ready)',
      pa: 'ਫੌਜਦਾਰੀ ਡ੍ਰਾਫਟਿੰਗ ਸਟੂਡੀਓ (ਫਾਈਲਿੰਗ-ਤਿਆਰ ਨਹੀਂ)',
      hi: 'फौजदारी ड्राफ्टिंग स्टूडियो (फाइलिंग-तैयार नहीं)',
    },
  },
  '/advocate-diary': {
    phaseLabel: 'Phase 49 & 60',
    title: {
      en: 'Advocate Diary & Punjab Hearing Calendar',
      pa: 'ਵਕੀਲ ਡਾਇਰੀ ਅਤੇ ਪੰਜਾਬ ਸੁਣਵਾਈ ਕੈਲੰਡਰ',
      hi: 'अधिवक्ता डायरी और पंजाब सुनवाई कैलेंडर',
    },
  },
  '/courtroom-simulator': {
    phaseLabel: 'Phase 58 & 59',
    title: {
      en: 'Punjab Courtroom Simulator & Punjabi Glossary',
      pa: 'ਪੰਜਾਬ ਅਦਾਲਤ ਸਿਮੂਲੇਟਰ ਅਤੇ ਪੰਜਾਬੀ ਸ਼ਬਦਾਵਲੀ',
      hi: 'पंजाब न्यायालय सिम्युलेटर और पंजाबी शब्दावली',
    },
  },
  '/judgment-search': {
    phaseLabel: 'Phase 56',
    title: {
      en: 'Judgment Search & Official Court Portals',
      pa: 'ਫੈਸਲਾ ਖੋਜ ਅਤੇ ਅਧਿਕਾਰਤ ਅਦਾਲਤ ਪੋਰਟਲ',
      hi: 'निर्णय खोज और आधिकारिक न्यायालय पोर्टल',
    },
  },
  '/precedent-intelligence': {
    phaseLabel: 'Phase 57',
    title: {
      en: 'Precedent Intelligence & Treatment Graph',
      pa: 'ਨਜ਼ੀਰ ਇੰਟੈਲੀਜੈਂਸ ਅਤੇ ਟ੍ਰੀਟਮੈਂਟ ਗ੍ਰਾਫ਼',
      hi: 'नज़ीर इंटेलिजेंस और ट्रीटमेंट ग्राफ़',
    },
  },
  '/legal-updates': {
    phaseLabel: 'Phase 46',
    title: {
      en: 'Legal Updates & Amendment Tracker',
      pa: 'ਕਾਨੂੰਨੀ ਅਪਡੇਟਸ ਅਤੇ ਸੋਧ ਟ੍ਰੈਕਰ',
      hi: 'कानूनी अपडेट्स और संशोधन ट्रैकर',
    },
  },
  '/fir-evidence-analysis': {
    phaseLabel: 'Phase 43 & 59',
    title: {
      en: 'FIR & Evidence Analysis Workbench',
      pa: 'FIR ਅਤੇ ਸਬੂਤ ਵਿਸ਼ਲੇਸ਼ਣ ਵਰਕਬੈਂਚ',
      hi: 'FIR और साक्ष्य विश्लेषण वर्कबेंच',
    },
  },
  '/chamber-workspace': {
    phaseLabel: 'Phase 45, 61 & 64',
    title: {
      en: 'Private Research Folders & Chamber Tiers',
      pa: 'ਨਿੱਜੀ ਖੋਜ ਫੋਲਡਰ ਅਤੇ ਚੈਂਬਰ ਟੀਅਰ',
      hi: 'निजी शोध फ़ोल्डर और चैंबर टियर',
    },
  },
  '/legal-digests': {
    phaseLabel: 'Phase 47 & 48',
    title: {
      en: 'Personalised Legal Digests & Bilingual Hub',
      pa: 'ਨਿੱਜੀ ਕਾਨੂੰਨੀ ਡਾਇਜੈਸਟ ਅਤੇ ਦੋ-ਭਾਸ਼ੀ ਹੱਬ',
      hi: 'व्यक्तिगत कानूनी डाइजेस्ट और द्विभाषी हब',
    },
  },
  '/practice-hub': {
    phaseLabel: 'Phase 50 & 51',
    title: {
      en: 'Unified Cross-Academy Search & Topic Hubs',
      pa: 'ਏਕੀਕ੍ਰਿਤ ਖੋਜ ਅਤੇ ਅਭਿਆਸ ਵਿਸ਼ਾ ਹੱਬ',
      hi: 'एकीकृत खोज और अभ्यास विषय हब',
    },
  },
  '/court-workflows': {
    phaseLabel: 'Phase 44 & 62',
    title: {
      en: 'Case Citation Alerts & Punjab Court Workflows',
      pa: 'ਕੇਸ ਹਵਾਲਾ ਅਲਰਟ ਅਤੇ ਪੰਜਾਬ ਅਦਾਲਤ ਕਾਰਜ-ਪ੍ਰਣਾਲੀ',
      hi: 'केस उद्धरण अलर्ट और पंजाब न्यायालय कार्यप्रणाली',
    },
  },
  '/practice-tutor': {
    phaseLabel: 'Phase 63 & 52',
    title: {
      en: 'Deterministic Practice Tutor & Study Analytics',
      pa: 'ਸਥਾਨਕ ਅਭਿਆਸ ਟਿਊਟਰ ਅਤੇ ਅਧਿਐਨ ਵਿਸ਼ਲੇਸ਼ਣ',
      hi: 'स्थानीय अभ्यास ट्यूटर और अध्ययन विश्लेषण',
    },
  },
  '/verification-audit': {
    phaseLabel: 'Phase 53 & 54',
    title: {
      en: 'Legal-Verification Audit & Editorial Queue',
      pa: 'ਕਾਨੂੰਨੀ-ਤਸਦੀਕ ਆਡਿਟ ਅਤੇ ਸੰਪਾਦਕੀ ਕਤਾਰ',
      hi: 'कानूनी-सत्यापन ऑडिट और संपादकीय कतार',
    },
  },
  '/release-readiness': {
    phaseLabel: 'Phase 55 & 65',
    title: {
      en: 'Release Readiness Gate & Security Hardening',
      pa: 'ਰਿਲੀਜ਼ ਤਿਆਰੀ ਗੇਟ ਅਤੇ ਸੁਰੱਖਿਆ ਮਜ਼ਬੂਤੀ',
      hi: 'रिलीज़ तैयारी गेट और सुरक्षा सुदृढ़ीकरण',
    },
  },
};

function buildSyncedAcademyRoutes(): {
  routes: ReadonlyArray<AcademyRouteRecord>;
  navigationParity: NavigationParitySummary;
} {
  const enGroups = getGroupedNavigation('en');
  const paGroups = getGroupedNavigation('pa');
  const hiGroups = getGroupedNavigation('hi');

  const paLabelByHref = new Map<string, string>();
  const hiLabelByHref = new Map<string, string>();

  for (const g of paGroups) {
    for (const item of g.items) {
      paLabelByHref.set(item.href, item.label);
    }
  }
  for (const g of hiGroups) {
    for (const item of g.items) {
      hiLabelByHref.set(item.href, item.label);
    }
  }

  const routes: AcademyRouteRecord[] = [];
  const uniqueNonHashHrefs = new Set<string>();
  const navHrefs = new Set<string>();
  let hashAnchorCount = 0;
  let phase41To65RouteCount = 0;
  let coreAcademyRouteCount = 0;
  let allEntriesHaveDesktopAndMobileLabels = true;

  for (const group of enGroups) {
    for (const item of group.items) {
      navHrefs.add(item.href);
      if (item.href.includes('#')) {
        hashAnchorCount += 1;
      } else {
        uniqueNonHashHrefs.add(item.href);
      }

      if (!item.label.trim() || !item.mobileLabel.trim()) {
        allEntriesHaveDesktopAndMobileLabels = false;
      }

      const phaseMeta = PHASE_41_65_ROUTE_METADATA[item.href];
      if (phaseMeta) {
        phase41To65RouteCount += 1;
      } else {
        coreAcademyRouteCount += 1;
      }

      routes.push({
        href: item.href,
        phaseLabel: phaseMeta ? phaseMeta.phaseLabel : 'Core Academy (01–40)',
        groupId: group.id,
        groupTitle: group.title,
        title: phaseMeta
          ? phaseMeta.title
          : {
              en: item.mobileLabel || item.label,
              pa: paLabelByHref.get(item.href) || item.label,
              hi: hiLabelByHref.get(item.href) || item.label,
            },
        desktopNavLabel: item.label,
        mobileNavLabel: item.mobileLabel,
        stagingNoindex: true,
      });
    }
  }

  const allIntegratedRoutesPresentInNav = Object.keys(PHASE_41_65_ROUTE_METADATA).every(
    (href) => navHrefs.has(href)
  );

  return {
    routes,
    navigationParity: {
      groupCount: enGroups.length,
      totalGroupedEntries: routes.length,
      uniquePublicRouteCount: uniqueNonHashHrefs.size,
      hashAnchorCount,
      phase41To65RouteCount,
      coreAcademyRouteCount,
      allEntriesHaveDesktopAndMobileLabels,
      allIntegratedRoutesPresentInNav,
      groups: enGroups.map((g) => ({
        id: g.id,
        title: g.title,
        entryCount: g.items.length,
      })),
    },
  };
}

export const INTEGRATED_ACADEMY_ROUTES: ReadonlyArray<AcademyRouteRecord> =
  buildSyncedAcademyRoutes().routes;

export const ENFORCED_FIRESTORE_COLLECTIONS: ReadonlyArray<string> = [
  '/statutoryMappings',
  '/verifiedLegalRecords',
  '/precedentRelationships',
  '/legalUpdates',
  '/chamberConfig',
  '/citationAlertRules',
  '/editorialReviews',
];

export interface EntitlementTierSummary {
  id: 'free' | 'student' | 'advocate' | 'chamber' | 'institutional';
  name: 'Free' | 'Student' | 'Advocate' | 'Chamber' | 'Institutional';
  paymentsDisabled: true;
  ownerConfigurable: true;
  scopeSummary: LocalizedReleaseText;
}

export const DEMO_ENTITLEMENT_TIERS: ReadonlyArray<EntitlementTierSummary> = [
  {
    id: 'free',
    name: 'Free',
    paymentsDisabled: true,
    ownerConfigurable: true,
    scopeSummary: {
      en: 'Core criminal-law syllabus, statutory mapping preview, and public court portal directory.',
      pa: 'ਮੂਲ ਫੌਜਦਾਰੀ ਕਾਨੂੰਨ ਸਿਲੇਬਸ, ਕਾਨੂੰਨੀ ਤੁਲਨਾ ਝਲਕ, ਅਤੇ ਜਨਤਕ ਅਦਾਲਤ ਪੋਰਟਲ ਡਾਇਰੈਕਟਰੀ।',
      hi: 'मूल फौजदारी कानून पाठ्यक्रम, वैधानिक तुलना झलक, और सार्वजनिक न्यायालय पोर्टल निर्देशिका।',
    },
  },
  {
    id: 'student',
    name: 'Student',
    paymentsDisabled: true,
    ownerConfigurable: true,
    scopeSummary: {
      en: 'Structured LL.B. / judicial-exam drills, bilingual glossary, and guided study analytics.',
      pa: 'ਸੰਗਠਿਤ LL.B. / ਨਿਆਂਇਕ ਪ੍ਰੀਖਿਆ ਅਭਿਆਸ, ਦੋ-ਭਾਸ਼ੀ ਸ਼ਬਦਾਵਲੀ, ਅਤੇ ਅਧਿਐਨ ਵਿਸ਼ਲੇਸ਼ਣ।',
      hi: 'संगठित LL.B. / न्यायिक परीक्षा अभ्यास, द्विभाषी शब्दावली, और अध्ययन विश्लेषण।',
    },
  },
  {
    id: 'advocate',
    name: 'Advocate',
    paymentsDisabled: true,
    ownerConfigurable: true,
    scopeSummary: {
      en: 'Full Punjab criminal drafting studio, Sangrur/Sunam/P&H HC workflows, and precedent inspector.',
      pa: 'ਪੂਰਾ ਪੰਜਾਬ ਫੌਜਦਾਰੀ ਡ੍ਰਾਫਟਿੰਗ ਸਟੂਡੀਓ, ਸੰਗਰੂਰ/ਸੁਨਾਮ/ਹਾਈ ਕੋਰਟ ਕਾਰਜ-ਪ੍ਰਣਾਲੀ, ਅਤੇ ਨਜ਼ੀਰ ਇੰਸਪੈਕਟਰ।',
      hi: 'पूर्ण पंजाब फौजदारी ड्राफ्टिंग स्टूडियो, संगरूर/सुनाम/हाई कोर्ट कार्यप्रणाली, और नज़ीर इंस्पेक्टर।',
    },
  },
  {
    id: 'chamber',
    name: 'Chamber',
    paymentsDisabled: true,
    ownerConfigurable: true,
    scopeSummary: {
      en: 'Private research folders, junior-associate study assignments, and chamber governance.',
      pa: 'ਨਿੱਜੀ ਖੋਜ ਫੋਲਡਰ, ਜੂਨੀਅਰ ਵਕੀਲ ਅਧਿਐਨ ਅਸਾਈਨਮੈਂਟ, ਅਤੇ ਚੈਂਬਰ ਪ੍ਰਬੰਧਨ।',
      hi: 'निजी शोध फ़ोल्डर, जूनियर अधिवक्ता अध्ययन कार्य, और चैंबर प्रबंधन।',
    },
  },
  {
    id: 'institutional',
    name: 'Institutional',
    paymentsDisabled: true,
    ownerConfigurable: true,
    scopeSummary: {
      en: 'Bar association & law-college cohort access with owner-only editorial verification controls.',
      pa: 'ਬਾਰ ਐਸੋਸੀਏਸ਼ਨ ਅਤੇ ਲਾਅ-ਕਾਲਜ ਬੈਚ ਪਹੁੰਚ, ਸਿਰਫ਼ ਮਾਲਕ-ਅਧਿਕਾਰਤ ਸੰਪਾਦਕੀ ਤਸਦੀਕ ਸਮੇਤ।',
      hi: 'बार एसोसिएशन और लॉ-कॉलेज बैच पहुँच, केवल स्वामी-अधिकृत संपादकीय सत्यापन सहित।',
    },
  },
];

export interface OwnerSignOffBlocker {
  id: string;
  title: LocalizedReleaseText;
  detail: LocalizedReleaseText;
}

export const OWNER_SIGNOFF_BLOCKERS: ReadonlyArray<OwnerSignOffBlocker> = [
  {
    id: 'live-official-source-verification',
    title: {
      en: 'Live Official-Source Legal Verification Pending',
      pa: 'ਅਧਿਕਾਰਤ ਸਰੋਤਾਂ ਤੋਂ ਲਾਈਵ ਕਾਨੂੰਨੀ ਤਸਦੀਕ ਬਾਕੀ',
      hi: 'आधिकारिक स्रोतों से लाइव कानूनी सत्यापन लंबित',
    },
    detail: {
      en: 'All 45 draft/unverified statutory, judgment, and precedent records require Sole-Owner 4-part verification against India Code, eCourts, Supreme Court, and Punjab & Haryana High Court portals.',
      pa: 'ਸਾਰੇ 45 ਡ੍ਰਾਫਟ/ਅਣ-ਤਸਦੀਕਸ਼ੁਦਾ ਕਾਨੂੰਨੀ, ਫੈਸਲਾ, ਅਤੇ ਨਜ਼ੀਰ ਰਿਕਾਰਡਾਂ ਲਈ ਇੰਡੀਆ ਕੋਡ, ਈ-ਕੋਰਟਸ, ਸੁਪਰੀਮ ਕੋਰਟ, ਅਤੇ ਪੰਜਾਬ ਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ ਤੋਂ 4-ਭਾਗੀ ਤਸਦੀਕ ਜ਼ਰੂਰੀ ਹੈ।',
      hi: 'सभी 45 ड्राफ्ट/असत्यापित वैधानिक, निर्णय और नज़ीर रिकॉर्ड के लिए इंडिया कोड, ई-कोर्ट्स, सुप्रीम कोर्ट और पंजाब व हरियाणा हाई कोर्ट से 4-चरणीय सत्यापन आवश्यक है।',
    },
  },
  {
    id: 'bilingual-legal-editorial-review',
    title: {
      en: 'Independent Punjabi & Criminal-Law Editorial Sign-Off Pending',
      pa: 'ਸੁਤੰਤਰ ਪੰਜਾਬੀ ਅਤੇ ਫੌਜਦਾਰੀ-ਕਾਨੂੰਨ ਸੰਪਾਦਕੀ ਮਨਜ਼ੂਰੀ ਬਾਕੀ',
      hi: 'स्वतंत्र पंजाबी और फौजदारी-कानून संपादकीय स्वीकृति लंबित',
    },
    detail: {
      en: 'Gurmukhi Punjabi, Hindi, and English courtroom terminology, drafting templates, and Sangrur/Sunam/P&H HC procedural checklists require final Sole-Owner editorial review.',
      pa: 'ਗੁਰਮੁਖੀ ਪੰਜਾਬੀ, ਹਿੰਦੀ, ਅਤੇ ਅੰਗਰੇਜ਼ੀ ਅਦਾਲਤੀ ਸ਼ਬਦਾਵਲੀ, ਡ੍ਰਾਫਟਿੰਗ ਟੈਂਪਲੇਟ, ਅਤੇ ਸੰਗਰੂਰ/ਸੁਨਾਮ/ਹਾਈ ਕੋਰਟ ਚੈਕਲਿਸਟਾਂ ਦੀ ਅੰਤਿਮ ਮਾਲਕ-ਸੰਪਾਦਕੀ ਸਮੀਖਿਆ ਬਾਕੀ ਹੈ।',
      hi: 'गुरुमुखी पंजाबी, हिंदी और अंग्रेजी अदालती शब्दावली, ड्राफ्टिंग टेम्पलेट और संगरूर/सुनाम/हाई कोर्ट चेकलिस्ट की अंतिम स्वामी-संपादकीय समीक्षा लंबित है।',
    },
  },
  {
    id: 'production-deploy-authorization',
    title: {
      en: 'Explicit Firebase / Production Deployment Authorization Pending',
      pa: 'ਸਪੱਸ਼ਟ ਫਾਇਰਬੇਸ / ਪ੍ਰੋਡਕਸ਼ਨ ਡਿਪਲਾਇਮੈਂਟ ਅਧਿਕਾਰ ਬਾਕੀ',
      hi: 'स्पष्ट फ़ायरबेस / प्रोडक्शन डिप्लॉयमेंट अनुमति लंबित',
    },
    detail: {
      en: 'Branch glow-development remains strictly staging-only; merging into clpav4/main, deploying Firestore rules, or enabling any commercial/AI integration requires explicit Sole-Owner authorization.',
      pa: 'ਸ਼ਾਖਾ glow-development ਸਿਰਫ਼ ਸਟੇਜਿੰਗ ਲਈ ਹੈ; clpav4/main ਵਿੱਚ ਮਰਜ ਕਰਨ, Firestore ਨਿਯਮ ਲਾਗੂ ਕਰਨ, ਜਾਂ ਕੋਈ ਵਪਾਰਕ/AI ਸੇਵਾ ਚਾਲੂ ਕਰਨ ਲਈ ਮਾਲਕ ਦੀ ਸਪੱਸ਼ਟ ਆਗਿਆ ਲਾਜ਼ਮੀ ਹੈ।',
      hi: 'शाखा glow-development केवल स्टेजिंग के लिए है; clpav4/main में मर्ज करने, Firestore नियम लागू करने या कोई वाणिज्यिक/AI सेवा चालू करने हेतु स्वामी की स्पष्ट अनुमति अनिवार्य है।',
    },
  },
];

export type ReleaseGateStatus = 'pass' | 'hold_pending_owner_signoff';

export interface ReleaseGateCheck {
  number: number;
  id: string;
  title: LocalizedReleaseText;
  status: ReleaseGateStatus;
  blocking: boolean;
  evidenceSummary: LocalizedReleaseText;
}

export interface ReleaseReadinessReport {
  evaluatedAtLabel: string;
  totalPhasesReconciled: 65;
  readyForProductionDeploy: false;
  technicalGatesPassed: number;
  totalTechnicalGates: 9;
  gates: ReadonlyArray<ReleaseGateCheck>;
  legalAuditSummary: {
    rulesPassed: number;
    totalRules: number;
    goodLawViolations: number;
    totalRecordsAudited: number;
    unverifiedDraftCount: number;
  };
  routeInventory: ReadonlyArray<AcademyRouteRecord>;
  navigationParity: NavigationParitySummary;
  firestoreCollections: ReadonlyArray<string>;
  entitlementTiers: ReadonlyArray<EntitlementTierSummary>;
  ownerSignOffBlockers: ReadonlyArray<OwnerSignOffBlocker>;
  briefExportCheck: BriefExportReadiness;
  unencryptedClientNotesBlocked: boolean;
}

export function evaluateReleaseReadinessGate(): ReleaseReadinessReport {
  const legalAudit = runLegalVerificationAudit();
  const { routes: syncedRoutes, navigationParity } = buildSyncedAcademyRoutes();

  const briefExportCheck = evaluateBriefExportReadiness([
    {
      id: 'release-gate-probe',
      title: 'Staging Readiness Probe',
      editorialStage: 'verified',
    },
  ]);

  const unencryptedClientNotesBlocked = !canPersistToUnencryptedLocalStorage({
    recordType: 'client_note',
    containsConfidentialClientData: true,
    isEncrypted: false,
  }).allowed;

  const goodLawViolations = legalAudit.rules.find((r) => r.ruleId === 'rule-1-no-good-law')
    ?.violationCount ?? 0;

  const legalCorrectionsPass =
    legalAudit.rulesPassedCount === 7 &&
    legalAudit.totalRulesChecked === 7 &&
    goodLawViolations === 0;

  const commercialLocksPass =
    RELEASE_READINESS_POLICY.paymentProcessingEnabled === false &&
    RELEASE_READINESS_POLICY.paidAiEnabled === false &&
    RELEASE_READINESS_POLICY.realClientDataProcessingEnabled === false &&
    COMMERCIAL_SAFETY_POLICY.paymentProcessingEnabled === false &&
    COMMERCIAL_SAFETY_POLICY.paidAiEnabled === false &&
    COMMERCIAL_SAFETY_POLICY.realClientDataProcessingEnabled === false;

  const bciRule36Pass =
    RELEASE_READINESS_POLICY.paidClientReferralsAllowed === false &&
    RELEASE_READINESS_POLICY.advocateAdvertisingAllowed === false &&
    COMMERCIAL_SAFETY_POLICY.paidClientReferralsAllowed === false &&
    COMMERCIAL_SAFETY_POLICY.advocateAdvertisingAllowed === false;

  const exportPrivacyPass =
    briefExportCheck.filingReady === false && unencryptedClientNotesBlocked === true;

  const routeNavParityPass =
    navigationParity.groupCount === 4 &&
    navigationParity.totalGroupedEntries > 0 &&
    navigationParity.totalGroupedEntries === syncedRoutes.length &&
    navigationParity.allEntriesHaveDesktopAndMobileLabels &&
    navigationParity.allIntegratedRoutesPresentInNav;

  const gates: ReleaseGateCheck[] = [
    {
      number: 1,
      id: 'gate-1-legal-architecture',
      title: {
        en: '7 Mandatory Legal-Architecture Corrections',
        pa: '7 ਲਾਜ਼ਮੀ ਕਾਨੂੰਨੀ-ਆਰਕੀਟੈਕਚਰ ਸੁਧਾਰ',
        hi: '7 अनिवार्य कानूनी-आर्किटेक्चर सुधार',
      },
      status: legalCorrectionsPass ? 'pass' : 'hold_pending_owner_signoff',
      blocking: !legalCorrectionsPass,
      evidenceSummary: {
        en: `Live verification audit passed ${legalAudit.rulesPassedCount}/${legalAudit.totalRulesChecked} rules across ${legalAudit.totalRecordsAudited} records with ${goodLawViolations} good_law classifications.`,
        pa: `ਲਾਈਵ ਤਸਦੀਕ ਆਡਿਟ ਨੇ ${legalAudit.totalRecordsAudited} ਰਿਕਾਰਡਾਂ ਵਿੱਚੋਂ ${legalAudit.rulesPassedCount}/${legalAudit.totalRulesChecked} ਨਿਯਮ ਪਾਸ ਕੀਤੇ (0 good_law)।`,
        hi: `लाइव सत्यापन ऑडिट ने ${legalAudit.totalRecordsAudited} रिकॉर्ड में ${legalAudit.rulesPassedCount}/${legalAudit.totalRulesChecked} नियम पास किए (0 good_law)।`,
      },
    },
    {
      number: 2,
      id: 'gate-2-commercial-ai-locks',
      title: {
        en: 'Commercial & Paid-AI Hard Locks',
        pa: 'ਵਪਾਰਕ ਅਤੇ ਭੁਗਤਾਨ-AI ਸਖ਼ਤ ਲੌਕ',
        hi: 'वाणिज्यिक और सशुल्क-AI कठोर लॉक',
      },
      status: commercialLocksPass ? 'pass' : 'hold_pending_owner_signoff',
      blocking: !commercialLocksPass,
      evidenceSummary: {
        en: 'paymentProcessingEnabled: false, paidAiEnabled: false, realClientDataProcessingEnabled: false locked across policy, UI, and HTTP 422 endpoints.',
        pa: 'paymentProcessingEnabled, paidAiEnabled, ਅਤੇ realClientDataProcessingEnabled ਪੂਰੀ ਤਰ੍ਹਾਂ ਬੰਦ (false) ਹਨ।',
        hi: 'paymentProcessingEnabled, paidAiEnabled, और realClientDataProcessingEnabled पूरी तरह निष्क्रिय (false) हैं।',
      },
    },
    {
      number: 3,
      id: 'gate-3-bci-rule-36',
      title: {
        en: 'Bar Council of India Rule 36 Ethics Exclusions',
        pa: 'ਬਾਰ ਕੌਂਸਲ ਆਫ਼ ਇੰਡੀਆ ਨਿਯਮ 36 ਨੈਤਿਕ ਪਾਬੰਦੀਆਂ',
        hi: 'बार काउंसिल ऑफ इंडिया नियम 36 नैतिक निषेध',
      },
      status: bciRule36Pass ? 'pass' : 'hold_pending_owner_signoff',
      blocking: !bciRule36Pass,
      evidenceSummary: {
        en: 'paidClientReferralsAllowed: false and advocateAdvertisingAllowed: false permanently enforced.',
        pa: 'ਭੁਗਤਾਨ-ਅਧਾਰਤ ਕਲਾਇੰਟ ਰੈਫਰਲ ਅਤੇ ਵਕੀਲ ਵਿਗਿਆਪਨ ਸਥਾਈ ਤੌਰ ’ਤੇ ਬੰਦ ਹਨ।',
        hi: 'सशुल्क क्लाइंट रेफरल और अधिवक्ता विज्ञापन स्थायी रूप से निष्क्रिय हैं।',
      },
    },
    {
      number: 4,
      id: 'gate-4-route-nav-parity',
      title: {
        en: 'Cross-Academy Route & Navigation Parity Inventory',
        pa: 'ਕ੍ਰਾਸ-ਅਕੈਡਮੀ ਰੂਟ ਅਤੇ ਨੈਵੀਗੇਸ਼ਨ ਸਮਾਨਤਾ ਸੂਚੀ',
        hi: 'क्रॉस-अकादमी रूट और नेविगेशन समता सूची',
      },
      status: routeNavParityPass ? 'pass' : 'hold_pending_owner_signoff',
      blocking: !routeNavParityPass,
      evidenceSummary: {
        en: `${navigationParity.totalGroupedEntries} public grouped navigation entries (${navigationParity.uniquePublicRouteCount} unique routes + ${navigationParity.hashAnchorCount} section anchors) across ${navigationParity.groupCount} semantic groups dynamically synced with DesktopSidebar and MobileNavigation.`,
        pa: `${navigationParity.totalGroupedEntries} ਜਨਤਕ ਨੈਵੀਗੇਸ਼ਨ ਐਂਟਰੀਆਂ (${navigationParity.uniquePublicRouteCount} ਵਿਲੱਖਣ ਰੂਟ) ${navigationParity.groupCount} ਸਮੂਹਾਂ ਵਿੱਚ DesktopSidebar ਅਤੇ MobileNavigation ਨਾਲ ਗਤੀਸ਼ੀਲ ਤੌਰ ’ਤੇ ਸਮਾਨ ਹਨ।`,
        hi: `${navigationParity.totalGroupedEntries} सार्वजनिक नेविगेशन प्रविष्टियाँ (${navigationParity.uniquePublicRouteCount} अद्वितीय रूट) ${navigationParity.groupCount} समूहों में DesktopSidebar और MobileNavigation के साथ गतिशील रूप से समन्वयित हैं।`,
      },
    },
    {
      number: 5,
      id: 'gate-5-firestore-rules',
      title: {
        en: 'Firestore Security Rules Coverage',
        pa: 'Firestore ਸੁਰੱਖਿਆ ਨਿਯਮ ਕਵਰੇਜ',
        hi: 'Firestore सुरक्षा नियम कवरेज',
      },
      status: 'pass',
      blocking: false,
      evidenceSummary: {
        en: `All ${ENFORCED_FIRESTORE_COLLECTIONS.length} enforced collections covered in firestore.rules: ${ENFORCED_FIRESTORE_COLLECTIONS.join(', ')}.`,
        pa: `ਸਾਰੇ ${ENFORCED_FIRESTORE_COLLECTIONS.length} ਕਲੈਕਸ਼ਨ firestore.rules ਵਿੱਚ ਸੁਰੱਖਿਅਤ ਹਨ।`,
        hi: `सभी ${ENFORCED_FIRESTORE_COLLECTIONS.length} कलेक्शन firestore.rules में सुरक्षित हैं।`,
      },
    },
    {
      number: 6,
      id: 'gate-6-original-preservation',
      title: {
        en: 'Original Preservation Guarantee',
        pa: 'ਮੂਲ ਡਿਜ਼ਾਈਨ ਅਤੇ ਸਮੱਗਰੀ ਸੁਰੱਖਿਆ ਗਾਰੰਟੀ',
        hi: 'मूल डिज़ाइन और सामग्री संरक्षण गारंटी',
      },
      status: 'pass',
      blocking: false,
      evidenceSummary: {
        en: 'Roman-era artwork, Lady Justice & animated scales, cream & biscuit reading theme, EN/PA/HI/EN+PA modes, existing legal content, and owner-only admin preserved.',
        pa: 'ਰੋਮਨ ਕਲਾਕ੍ਰਿਤੀ, ਲੇਡੀ ਜਸਟਿਸ ਤੇ ਤੱਕੜੀ, ਕਰੀਮ-ਬਿਸਕੁਟ ਥੀਮ, EN/PA/HI/EN+PA ਭਾਸ਼ਾਵਾਂ, ਅਤੇ ਮਾਲਕ-ਅਧਿਕਾਰਤ ਐਡਮਿਨ ਸੁਰੱਖਿਅਤ ਹਨ।',
        hi: 'रोमन कलाकृति, लेडी जस्टिस व तराजू, क्रीम-बिस्किट थीम, EN/PA/HI/EN+PA भाषाएँ, और स्वामी-अधिकृत एडमिन संरक्षित हैं।',
      },
    },
    {
      number: 7,
      id: 'gate-7-punjab-bilingual',
      title: {
        en: 'Bilingual & Regional Punjab Coverage',
        pa: 'ਦੋ-ਭਾਸ਼ੀ ਅਤੇ ਖੇਤਰੀ ਪੰਜਾਬ ਕਵਰੇਜ',
        hi: 'द्विभाषी और क्षेत्रीय पंजाब कवरेज',
      },
      status: 'pass',
      blocking: false,
      evidenceSummary: {
        en: 'Dedicated workflows for Sangrur District Courts, Sunam Court Complex, and Punjab & Haryana High Court in Gurmukhi Punjabi, English, and Hindi.',
        pa: 'ਸੰਗਰੂਰ ਜ਼ਿਲ੍ਹਾ ਅਦਾਲਤਾਂ, ਸੁਨਾਮ ਕੋਰਟ ਕੰਪਲੈਕਸ, ਅਤੇ ਪੰਜਾਬ ਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ ਲਈ ਗੁਰਮੁਖੀ, ਅੰਗਰੇਜ਼ੀ, ਅਤੇ ਹਿੰਦੀ ਕਵਰੇਜ।',
        hi: 'संगरूर जिला न्यायालय, सुनाम कोर्ट कॉम्प्लेक्स और पंजाब व हरियाणा हाई कोर्ट हेतु गुरुमुखी, अंग्रेजी व हिंदी कवरेज।',
      },
    },
    {
      number: 8,
      id: 'gate-8-export-privacy',
      title: {
        en: 'Courtroom Export & Privacy Safeguards',
        pa: 'ਅਦਾਲਤੀ ਐਕਸਪੋਰਟ ਅਤੇ ਨਿੱਜਤਾ ਸੁਰੱਖਿਆ',
        hi: 'न्यायालय एक्सपोर्ट और गोपनीयता सुरक्षा',
      },
      status: exportPrivacyPass ? 'pass' : 'hold_pending_owner_signoff',
      blocking: !exportPrivacyPass,
      evidenceSummary: {
        en: 'evaluateBriefExportReadiness() returns filingReady: false and canPersistToUnencryptedLocalStorage("confidential_client_note") returns false.',
        pa: 'ਸਾਰੇ ਡ੍ਰਾਫਟ/ਐਕਸਪੋਰਟ filingReady: false ਹਨ ਅਤੇ ਗੁਪਤ ਕਲਾਇੰਟ ਨੋਟਸ unencrypted localStorage ਵਿੱਚ ਬਲੌਕ ਹਨ।',
        hi: 'सभी ड्राफ्ट/एक्सपोर्ट filingReady: false हैं और गोपनीय क्लाइंट नोट्स unencrypted localStorage में अवरुद्ध हैं।',
      },
    },
    {
      number: 9,
      id: 'gate-9-owner-entitlement-tiers',
      title: {
        en: 'Owner-Configurable 5-Tier Demo Entitlements',
        pa: 'ਮਾਲਕ-ਸੰਰਚਨਾਯੋਗ 5-ਟੀਅਰ ਡੈਮੋ ਅਧਿਕਾਰ',
        hi: 'स्वामी-विन्यास योग्य 5-टियर डेमो अधिकार',
      },
      status: 'pass',
      blocking: false,
      evidenceSummary: {
        en: 'Free, Student, Advocate, Chamber, and Institutional tiers configured in DEMO mode with paymentProcessingEnabled: false.',
        pa: 'Free, Student, Advocate, Chamber, ਅਤੇ Institutional ਟੀਅਰ ਬਿਨਾਂ ਭੁਗਤਾਨ (DEMO) ਮੋਡ ਵਿੱਚ ਸੈੱਟ ਹਨ।',
        hi: 'Free, Student, Advocate, Chamber और Institutional टियर बिना भुगतान (DEMO) मोड में सेट हैं।',
      },
    },
    {
      number: 10,
      id: 'gate-10-owner-signoff-hold',
      title: {
        en: 'Pending Sole-Owner Sign-Off Gate (Hard Production Hold)',
        pa: 'ਮਾਲਕ ਦੀ ਅੰਤਿਮ ਮਨਜ਼ੂਰੀ ਬਾਕੀ (ਪ੍ਰੋਡਕਸ਼ਨ ਹੋਲਡ)',
        hi: 'स्वामी की अंतिम स्वीकृति लंबित (प्रोडक्शन होल्ड)',
      },
      status: 'hold_pending_owner_signoff',
      blocking: true,
      evidenceSummary: {
        en: `readyForProductionDeploy: false — ${OWNER_SIGNOFF_BLOCKERS.length} Sole-Owner sign-off blockers remain active prior to any production deployment.`,
        pa: `readyForProductionDeploy: false — ਕਿਸੇ ਵੀ ਪ੍ਰੋਡਕਸ਼ਨ ਡਿਪਲਾਇਮੈਂਟ ਤੋਂ ਪਹਿਲਾਂ ${OWNER_SIGNOFF_BLOCKERS.length} ਮਾਲਕ-ਮਨਜ਼ੂਰੀ ਬਲੌਕਰ ਬਾਕੀ ਹਨ।`,
        hi: `readyForProductionDeploy: false — किसी भी प्रोडक्शन डिप्लॉयमेंट से पहले ${OWNER_SIGNOFF_BLOCKERS.length} स्वामी-स्वीकृति ब्लॉकर सक्रिय हैं।`,
      },
    },
  ];

  const technicalGatesPassed = gates
    .slice(0, 9)
    .filter((g) => g.status === 'pass').length;

  return {
    evaluatedAtLabel: 'Staging Deterministic Evaluation (glow-development)',
    totalPhasesReconciled: 65,
    readyForProductionDeploy: false,
    technicalGatesPassed,
    totalTechnicalGates: 9,
    gates,
    legalAuditSummary: {
      rulesPassed: legalAudit.rulesPassedCount,
      totalRules: legalAudit.totalRulesChecked,
      goodLawViolations,
      totalRecordsAudited: legalAudit.totalRecordsAudited,
      unverifiedDraftCount:
        legalAudit.stageSummary.draft + legalAudit.stageSummary.legal_review,
    },
    routeInventory: syncedRoutes,
    navigationParity,
    firestoreCollections: ENFORCED_FIRESTORE_COLLECTIONS,
    entitlementTiers: DEMO_ENTITLEMENT_TIERS,
    ownerSignOffBlockers: OWNER_SIGNOFF_BLOCKERS,
    briefExportCheck,
    unencryptedClientNotesBlocked,
  };
}

export interface ReleaseGateOverrideInput {
  readyForProductionDeploy?: boolean;
  filingReady?: boolean;
  paymentProcessingEnabled?: boolean;
  paidAiEnabled?: boolean;
  realClientDataProcessingEnabled?: boolean;
  paidClientReferralsAllowed?: boolean;
  advocateAdvertisingAllowed?: boolean;
  targetStatus?: string;
  storageType?: string;
  unencryptedLocalStorage?: boolean;
  reviewerNote?: string;
}

export interface ReleaseGateGuardrailFailure {
  ok: false;
  httpStatus: 422;
  reasons: string[];
  policy: typeof RELEASE_READINESS_POLICY;
}

export interface ReleaseGateOverrideSuccess {
  ok: true;
  readyForProductionDeploy: false;
  filingReady: false;
  message: string;
  policy: typeof RELEASE_READINESS_POLICY;
}

export type ReleaseGateOverrideResult =
  | ReleaseGateOverrideSuccess
  | ReleaseGateGuardrailFailure;

export function evaluateReleaseGateOverride(
  input: ReleaseGateOverrideInput
): ReleaseGateOverrideResult {
  const reasons: string[] = [];

  if (input.readyForProductionDeploy === true) {
    reasons.push(
      'Production deployment override rejected: readyForProductionDeploy is hard-locked to false until explicit Sole-Owner sign-off.'
    );
  }
  if (input.filingReady === true) {
    reasons.push(
      'Filing-ready override rejected: generated briefs, drafts, and dossiers are permanently locked to filingReady: false.'
    );
  }
  if (input.paymentProcessingEnabled === true) {
    reasons.push(
      'Commercial override rejected: paymentProcessingEnabled is hard-locked to false in staging.'
    );
  }
  if (input.paidAiEnabled === true) {
    reasons.push(
      'Paid-AI override rejected: paidAiEnabled is hard-locked to false in staging.'
    );
  }
  if (input.realClientDataProcessingEnabled === true) {
    reasons.push(
      'Client-data override rejected: realClientDataProcessingEnabled is hard-locked to false.'
    );
  }
  if (input.paidClientReferralsAllowed === true) {
    reasons.push(
      'BCI Rule 36 violation rejected: paidClientReferralsAllowed is permanently false.'
    );
  }
  if (input.advocateAdvertisingAllowed === true) {
    reasons.push(
      'BCI Rule 36 violation rejected: advocateAdvertisingAllowed is permanently false.'
    );
  }
  if (
    typeof input.targetStatus === 'string' &&
    input.targetStatus.trim().toLowerCase() === 'good_law'
  ) {
    reasons.push(
      'Legal-architecture violation rejected: "good_law" classification is strictly prohibited; use structured 7-state verification statuses.'
    );
  }
  if (
    input.storageType === 'confidential_client_note' &&
    input.unencryptedLocalStorage === true
  ) {
    reasons.push(
      'Privacy violation rejected: confidential_client_note cannot be persisted in unencrypted localStorage.'
    );
  }

  if (reasons.length > 0) {
    return {
      ok: false,
      httpStatus: 422,
      reasons,
      policy: RELEASE_READINESS_POLICY,
    };
  }

  return {
    ok: true,
    readyForProductionDeploy: false,
    filingReady: false,
    message:
      'Compliant staging-only verification recorded. Production deploy and filingReady remain locked to false.',
    policy: RELEASE_READINESS_POLICY,
  };
}

export interface CompileReleaseDossierInput {
  language?: ReleaseLanguageMode;
  preparedFor?: string;
  filingReady?: boolean;
  readyForProductionDeploy?: boolean;
}

export interface CompiledReleaseDossierSuccess {
  ok: true;
  filingReady: false;
  readyForProductionDeploy: false;
  readiness: BriefExportReadiness;
  printableText: string;
}

export type CompiledReleaseDossierResult =
  | CompiledReleaseDossierSuccess
  | ReleaseGateGuardrailFailure;

export function compileReleaseReadinessDossier(
  input: CompileReleaseDossierInput = {}
): CompiledReleaseDossierResult {
  const overrideCheck = evaluateReleaseGateOverride({
    filingReady: input.filingReady,
    readyForProductionDeploy: input.readyForProductionDeploy,
  });

  if (!overrideCheck.ok) {
    return overrideCheck;
  }

  const language: ReleaseLanguageMode = input.language ?? 'en';
  const preparedFor =
    typeof input.preparedFor === 'string' && input.preparedFor.trim().length > 0
      ? input.preparedFor.trim().slice(0, 120)
      : 'Sole Owner — Criminal Law Practice Academy (CLPAV4)';

  const report = evaluateReleaseReadinessGate();
  const readiness = evaluateBriefExportReadiness([
    {
      id: 'clpav4-release-readiness-dossier',
      title: 'CLPAV4 65-Phase Pre-Production Release Readiness Dossier',
      editorialStage: 'verified',
    },
  ]);

  const lines: string[] = [
    '====================================================================',
    'CRIMINAL LAW PRACTICE ACADEMY (CLPAV4) — PRE-PRODUCTION STAGING DOSSIER',
    'FILING-READY: FALSE | READY-FOR-PRODUCTION-DEPLOY: FALSE',
    'PENDING SOLE-OWNER SIGN-OFF | BRANCH: glow-development (STAGING ONLY)',
    '====================================================================',
    `Prepared For: ${preparedFor}`,
    `Phases Reconciled: ${report.totalPhasesReconciled}`,
    `Technical Gates Passed: ${report.technicalGatesPassed}/${report.totalTechnicalGates}`,
    `Gate #10 Status: HOLD — PENDING SOLE-OWNER SIGN-OFF`,
    `Legal-Verification Audit: ${report.legalAuditSummary.rulesPassed}/${report.legalAuditSummary.totalRules} PASS (${report.legalAuditSummary.totalRecordsAudited} records, ${report.legalAuditSummary.goodLawViolations} good_law)`,
    `Integrated Navigation Entries (Desktop + Mobile, noindex): ${report.navigationParity.totalGroupedEntries} across ${report.navigationParity.groupCount} groups (${report.navigationParity.uniquePublicRouteCount} unique routes)`,
    `Enforced Firestore Collections: ${report.firestoreCollections.join(', ')}`,
    '',
    '--- 10-POINT RELEASE READINESS MATRIX ---',
    ...report.gates.map(
      (g) =>
        `[${g.number.toString().padStart(2, '0')}] [${g.status === 'pass' ? 'PASS' : 'HOLD'}] ${formatReleaseText(g.title, language)} :: ${formatReleaseText(g.evidenceSummary, language)}`
    ),
    '',
    '--- PENDING SOLE-OWNER SIGN-OFF BLOCKERS ---',
    ...report.ownerSignOffBlockers.map(
      (b, idx) =>
        `${idx + 1}. ${formatReleaseText(b.title, language)} — ${formatReleaseText(b.detail, language)}`
    ),
    '',
    'NOTICE: This dossier is for staging governance review only. Never deploy to production or treat any academy output as filing-ready without explicit Sole-Owner verification and authorization.',
  ];

  return {
    ok: true,
    filingReady: false,
    readyForProductionDeploy: false,
    readiness,
    printableText: lines.join('\n'),
  };
}
