import { getUiStrings } from '@/lib/i18n/ui-strings';

export type LanguageCode = 'en' | 'pa' | 'hi' | 'bilingual';

export type NavigationGroupId =
  | 'core-academy'
  | 'research-intelligence'
  | 'practice-courtroom'
  | 'governance-readiness';

export type NavigationIconId =
  | 'home'
  | 'compass'
  | 'gavel'
  | 'book-open'
  | 'scale'
  | 'newspaper'
  | 'search'
  | 'git-branch'
  | 'file-signature'
  | 'file-search'
  | 'calendar-days'
  | 'clipboard-check'
  | 'languages'
  | 'layers'
  | 'bookmark'
  | 'folder-kanban'
  | 'graduation-cap'
  | 'settings'
  | 'palette'
  | 'shield-check';

export interface NavigationItem {
  href: string;
  label: string;
  mobileLabel: string;
  icon: NavigationIconId;
  matchExact?: boolean;
  matchPrefix?: readonly string[];
  status: 'available';
}

export interface NavigationGroup {
  id: NavigationGroupId;
  title: string;
  description: string;
  items: NavigationItem[];
}

export const NAVIGATION_GROUP_IDS: readonly NavigationGroupId[] = [
  'core-academy',
  'research-intelligence',
  'practice-courtroom',
  'governance-readiness',
] as const;

const GROUP_HEADINGS: Record<
  'en' | 'pa' | 'hi',
  Record<NavigationGroupId, { title: string; description: string }>
> = {
  en: {
    'core-academy': {
      title: 'Core Academy',
      description: 'Curriculum modules, roadmap, saved notebook, and display preferences',
    },
    'research-intelligence': {
      title: 'Legal Research & Intelligence',
      description: 'Statutes, judgments, precedent tracking, updates, and unified search',
    },
    'practice-courtroom': {
      title: 'Practice & Courtroom Tools',
      description: 'Drafting studio, diary, chamber workspace, simulator, and tutor',
    },
    'governance-readiness': {
      title: 'Governance & Readiness',
      description: 'Legal verification audit, release readiness, design system, and notices',
    },
  },
  pa: {
    'core-academy': {
      title: 'ਮੂਲ ਅਕੈਡਮੀ',
      description: 'ਪਾਠਕ੍ਰਮ ਮਾਡਿਊਲ, ਰੋਡਮੈਪ, ਸੁਰੱਖਿਅਤ ਨੋਟਬੁੱਕ ਅਤੇ ਸੈਟਿੰਗਾਂ',
    },
    'research-intelligence': {
      title: 'ਕਾਨੂੰਨੀ ਖੋਜ ਅਤੇ ਇੰਟੈਲੀਜੈਂਸ',
      description: 'ਕਾਨੂੰਨ, ਫ਼ੈਸਲੇ, ਨਜ਼ੀਰਾਂ, ਅਪਡੇਟਸ ਅਤੇ ਸਾਂਝੀ ਖੋਜ',
    },
    'practice-courtroom': {
      title: 'ਅਭਿਆਸ ਅਤੇ ਅਦਾਲਤੀ ਸੰਦ',
      description: 'ਡਰਾਫ਼ਟਿੰਗ ਸਟੂਡੀਓ, ਡਾਇਰੀ, ਚੈਂਬਰ, ਸਿਮੂਲੇਟਰ ਅਤੇ ਟਿਊਟਰ',
    },
    'governance-readiness': {
      title: 'ਪ੍ਰਸ਼ਾਸਨ ਅਤੇ ਤਿਆਰੀ',
      description: 'ਤਸਦੀਕ ਆਡਿਟ, ਰਿਲੀਜ਼ ਤਿਆਰੀ, ਡਿਜ਼ਾਈਨ ਸਿਸਟਮ ਅਤੇ ਨੋਟਿਸ',
    },
  },
  hi: {
    'core-academy': {
      title: 'मूल अकादमी',
      description: 'पाठ्यक्रम मॉड्यूल, रोडमैप, सहेजी गई नोटबुक और सेटिंग्स',
    },
    'research-intelligence': {
      title: 'कानूनी शोध एवं इंटेलिजेंस',
      description: 'क़ानून, निर्णय, नज़ीरें, अपडेट और एकीकृत खोज',
    },
    'practice-courtroom': {
      title: 'अभ्यास एवं न्यायालय उपकरण',
      description: 'ड्राफ्टिंग स्टूडियो, डायरी, चैंबर, सिम्युलेटर और ट्यूटर',
    },
    'governance-readiness': {
      title: 'शासन एवं तत्परता',
      description: 'सत्यापन ऑडिट, रिलीज़ तत्परता, डिज़ाइन सिस्टम और सूचनाएं',
    },
  },
};

export function getGroupedNavigation(language: LanguageCode = 'en'): NavigationGroup[] {
  const strings = getUiStrings(language);
  const headings = language === 'bilingual' ? GROUP_HEADINGS.en : (GROUP_HEADINGS[language] ?? GROUP_HEADINGS.en);

  return [
    {
      id: 'core-academy',
      title: headings['core-academy'].title,
      description: headings['core-academy'].description,
      items: [
        {
          href: '/',
          label: strings.nav.home,
          mobileLabel: strings.nav.home,
          icon: 'home',
          matchExact: true,
          status: 'available',
        },
        {
          href: '/courses',
          label: strings.nav.criminalPractice,
          mobileLabel: 'Criminal Practice Modules (00–10)',
          icon: 'gavel',
          matchPrefix: ['/courses'],
          status: 'available',
        },
        {
          href: '/#roadmap',
          label: 'Case Roadmap (00–17)',
          mobileLabel: 'Criminal Case Roadmap (00–17)',
          icon: 'compass',
          status: 'available',
        },
        {
          href: '/development-roadmap',
          label: '40-phase Roadmap',
          mobileLabel: '40-phase Development Roadmap',
          icon: 'compass',
          matchPrefix: ['/development-roadmap'],
          status: 'available',
        },
        {
          href: '/advanced-practice',
          label: 'Advanced Practice 20–30',
          mobileLabel: 'Advanced Punjab Practice · Phases 20–30',
          icon: 'graduation-cap',
          matchPrefix: ['/advanced-practice'],
          status: 'available',
        },
        {
          href: '/#continue-learning',
          label: strings.nav.myLearning,
          mobileLabel: strings.nav.myLearning,
          icon: 'graduation-cap',
          status: 'available',
        },
        {
          href: '/notebook',
          label: strings.nav.savedMaterials,
          mobileLabel: strings.nav.savedMaterials,
          icon: 'bookmark',
          matchPrefix: ['/notebook'],
          status: 'available',
        },
        {
          href: '/settings',
          label: strings.nav.settings,
          mobileLabel: 'Display Modes, Language & Motion Settings',
          icon: 'settings',
          matchPrefix: ['/settings'],
          status: 'available',
        },
      ],
    },
    {
      id: 'research-intelligence',
      title: headings['research-intelligence'].title,
      description: headings['research-intelligence'].description,
      items: [
        {
          href: '/practice-hub',
          label: 'Practice Hub & Search',
          mobileLabel: 'Unified Search & Topic Hubs (Phase 50–51)',
          icon: 'layers',
          matchPrefix: ['/practice-hub'],
          status: 'available',
        },
        {
          href: '/law-comparison',
          label: strings.nav.criminalStatutes,
          mobileLabel: 'IPC/BNS · CrPC/BNSS · IEA/BSA Comparison',
          icon: 'book-open',
          matchPrefix: ['/law-comparison'],
          status: 'available',
        },
        {
          href: '/special-statutes',
          label: '18 Special Statutes',
          mobileLabel: 'Special Criminal Statutes (18 Subjects)',
          icon: 'compass',
          matchPrefix: ['/special-statutes'],
          status: 'available',
        },
        {
          href: '/judgment-search',
          label: 'Judgment Search',
          mobileLabel: 'Judgment & Citation Search (Phase 42)',
          icon: 'search',
          matchPrefix: ['/judgment-search'],
          status: 'available',
        },
        {
          href: '/precedent-intelligence',
          label: 'Precedent Intelligence',
          mobileLabel: 'Precedent Intelligence (Phase 43)',
          icon: 'git-branch',
          matchPrefix: ['/precedent-intelligence'],
          status: 'available',
        },
        {
          href: '/daily-judgments',
          label: strings.nav.judgments,
          mobileLabel: 'Daily Judgments & Official Court Portals',
          icon: 'newspaper',
          matchPrefix: ['/daily-judgments'],
          status: 'available',
        },
        {
          href: '/judgments',
          label: 'Judgments Archive',
          mobileLabel: 'Judgments Digest Archive',
          icon: 'newspaper',
          matchPrefix: ['/judgments'],
          status: 'available',
        },
        {
          href: '/precedents',
          label: 'Precedents & Sources',
          mobileLabel: 'Precedent Library, Citation Inspector & Sources',
          icon: 'scale',
          matchPrefix: ['/precedents'],
          status: 'available',
        },
        {
          href: '/legal-updates',
          label: 'Legal Updates',
          mobileLabel: 'Punjab Legal Updates (Phase 46)',
          icon: 'newspaper',
          matchPrefix: ['/legal-updates'],
          status: 'available',
        },
        {
          href: '/legal-digests',
          label: 'Digests & Bilingual',
          mobileLabel: 'Legal Digests & Punjabi-English Hub (Phase 47–48)',
          icon: 'languages',
          matchPrefix: ['/legal-digests'],
          status: 'available',
        },
        {
          href: '/#glossary',
          label: strings.nav.terminology,
          mobileLabel: 'Multilingual Legal Terminology Glossary',
          icon: 'languages',
          status: 'available',
        },
      ],
    },
    {
      id: 'practice-courtroom',
      title: headings['practice-courtroom'].title,
      description: headings['practice-courtroom'].description,
      items: [
        {
          href: '/practice-lab',
          label: 'Punjab Practice Lab',
          mobileLabel: 'Punjab Practice Lab (Tracker, Drafting & Courtroom)',
          icon: 'file-signature',
          matchPrefix: ['/practice-lab'],
          status: 'available',
        },
        {
          href: '/drafting-studio',
          label: 'Drafting Studio',
          mobileLabel: 'Intelligent Legal Drafting Studio (Phase 56)',
          icon: 'file-signature',
          matchPrefix: ['/drafting-studio'],
          status: 'available',
        },
        {
          href: '/advocate-diary',
          label: 'Advocate Diary',
          mobileLabel: 'Digital Advocate Diary (Phase 57)',
          icon: 'calendar-days',
          matchPrefix: ['/advocate-diary'],
          status: 'available',
        },
        {
          href: '/chamber-workspace',
          label: 'Chamber & Folders',
          mobileLabel: 'Chamber, Folders & Tiers (Phase 45/61/64)',
          icon: 'folder-kanban',
          matchPrefix: ['/chamber-workspace'],
          status: 'available',
        },
        {
          href: '/courtroom-simulator',
          label: 'Courtroom Simulator',
          mobileLabel: 'Virtual Courtroom Simulator (Phase 60)',
          icon: 'gavel',
          matchPrefix: ['/courtroom-simulator'],
          status: 'available',
        },
        {
          href: '/evidence-workbench',
          label: strings.nav.evidenceAcademy,
          mobileLabel: 'Evidence Workbench (BSA 2023 & IEA 1872)',
          icon: 'scale',
          matchPrefix: ['/evidence-workbench'],
          status: 'available',
        },
        {
          href: '/fir-evidence-analysis',
          label: 'FIR & Evidence',
          mobileLabel: 'FIR & Evidence Analysis (Phase 58–59)',
          icon: 'file-search',
          matchPrefix: ['/fir-evidence-analysis'],
          status: 'available',
        },
        {
          href: '/court-workflows',
          label: 'Alerts & Workflows',
          mobileLabel: 'Citation Alerts & Court Workflows (Phase 44 & 62)',
          icon: 'clipboard-check',
          matchPrefix: ['/court-workflows'],
          status: 'available',
        },
        {
          href: '/practice-tutor',
          label: 'Practice Tutor & Analytics',
          mobileLabel: 'Practice Tutor & Study Analytics (Phase 63 & 52)',
          icon: 'graduation-cap',
          matchPrefix: ['/practice-tutor'],
          status: 'available',
        },
      ],
    },
    {
      id: 'governance-readiness',
      title: headings['governance-readiness'].title,
      description: headings['governance-readiness'].description,
      items: [
        {
          href: '/verification-audit',
          label: 'Verification Audit',
          mobileLabel: 'Verification Audit & Editorial Queue (Phase 53 & 54)',
          icon: 'shield-check',
          matchPrefix: ['/verification-audit'],
          status: 'available',
        },
        {
          href: '/release-readiness',
          label: 'Release Readiness',
          mobileLabel: 'Release Readiness Gate (Phase 55 & 65)',
          icon: 'shield-check',
          matchPrefix: ['/release-readiness'],
          status: 'available',
        },
        {
          href: '/design-system',
          label: strings.nav.designSystem,
          mobileLabel: 'Roman Design System Reference',
          icon: 'palette',
          matchPrefix: ['/design-system'],
          status: 'available',
        },
        {
          href: '/legal/notices',
          label: 'Notices & Privacy',
          mobileLabel: 'Educational Use, Privacy & Accessibility',
          icon: 'shield-check',
          matchPrefix: ['/legal/notices'],
          status: 'available',
        },
      ],
    },
  ];
}

export function getAllPrimaryNavigationHrefs(): string[] {
  return getGroupedNavigation('en').flatMap((group) =>
    group.items.map((item) => item.href)
  );
}
