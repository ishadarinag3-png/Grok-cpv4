import type { LanguageMode } from '@/lib/legal-data';
import {
  canTransitionEditorialStage,
  validateFourPartVerification,
  validateStatutoryCorrespondence,
  type EditorialStage,
  type FourPartVerificationRecord,
  type StatutoryCorrespondenceCategory,
} from '@/lib/legal-verification';

export type StatuteAxis = 'ipc-bns' | 'crpc-bnss' | 'iea-bsa';
export type LookupDirection = 'both' | 'legacy-to-new' | 'new-to-legacy';
export type MappingCardinality =
  | 'one-to-one'
  | 'one-to-many'
  | 'many-to-one'
  | 'many-to-many'
  | 'new-only'
  | 'repealed-only';

export interface LocalizedField {
  en: string;
  pa: string;
  hi: string;
}

export interface StatuteProvisionRef {
  statute: 'IPC_1860' | 'BNS_2023' | 'CRPC_1973' | 'BNSS_2023' | 'IEA_1872' | 'BSA_2023';
  section: string;
  label: string;
}

export interface OfficialStatutorySourceRef {
  title: string;
  citation: string;
  url: string;
}

export interface StatutoryMappingRecord {
  id: string;
  axis: StatuteAxis;
  cardinality: MappingCardinality;
  correspondence: StatutoryCorrespondenceCategory;
  title: LocalizedField;
  legacyProvisions: StatuteProvisionRef[];
  newProvisions: StatuteProvisionRef[];
  commencementDate: string;
  transitionalProvision: LocalizedField;
  substantiveChange: LocalizedField;
  sourceReferences: OfficialStatutorySourceRef[];
  editorialStage: EditorialStage;
  verificationStatus: 'unverified' | 'verified';
  verification?: FourPartVerificationRecord;
}

export const CORRESPONDENCE_BADGE_LABELS: Record<
  StatutoryCorrespondenceCategory,
  LocalizedField
> = {
  equivalent: {
    en: 'Equivalent',
    pa: 'ਸਮਾਨ ਪ੍ਰਾਵਧਾਨ (Equivalent)',
    hi: 'समान प्रावधान (Equivalent)',
  },
  partial_correspondence: {
    en: 'Partial Correspondence',
    pa: 'ਅੰਸ਼ਕ ਸਮਾਨਤਾ (Partial)',
    hi: 'आंशिक समानता (Partial)',
  },
  newly_introduced: {
    en: 'Newly Introduced',
    pa: 'ਨਵਾਂ ਪ੍ਰਾਵਧਾਨ (Newly Introduced)',
    hi: 'नया प्रावधान (Newly Introduced)',
  },
  repealed: {
    en: 'Repealed / Omitted',
    pa: 'ਰੱਦ / ਹਟਾਇਆ (Repealed)',
    hi: 'निरसित / विलोपित (Repealed)',
  },
};

export const UNVERIFIED_BADGE_LABELS: LocalizedField = {
  en: 'DRAFT · UNVERIFIED (Pending Sole-Owner 4-Part Legal Verification)',
  pa: 'ਡਰਾਫਟ · ਗੈਰ-ਤਸਦੀਕਸ਼ੁਦਾ (ਮਾਲਕ ਵੱਲੋਂ 4-ਪੜਾਵੀ ਕਾਨੂੰਨੀ ਤਸਦੀਕ ਬਾਕੀ)',
  hi: 'मसौदा · असत्यापित (स्वामी द्वारा 4-चरणीय विधिक सत्यापन लंबित)',
};

/**
 * Curated bidirectional statutory mappings across IPC<->BNS, CrPC<->BNSS, and IEA<->BSA.
 * All entries remain explicitly marked editorialStage: 'draft' and verificationStatus: 'unverified'
 * until formal Sole-Owner 4-part verification against official Gazette/IndiaCode texts.
 */
export const STATUTORY_MAPPINGS: StatutoryMappingRecord[] = [
  {
    id: 'map-ipc-302-bns-103',
    axis: 'ipc-bns',
    cardinality: 'one-to-many',
    correspondence: 'partial_correspondence',
    title: {
      en: 'Punishment for Murder (Split into General & Group/Mob Murder Sub-sections)',
      pa: 'ਕਤਲ ਦੀ ਸਜ਼ਾ (ਧਾਰਾ 302 IPC → ਧਾਰਾ 103(1) ਅਤੇ 103(2) BNS)',
      hi: 'हत्या के लिए दंड (धारा 302 IPC → धारा 103(1) व 103(2) BNS)',
    },
    legacyProvisions: [{ statute: 'IPC_1860', section: '302', label: 'Sec. 302 IPC, 1860' }],
    newProvisions: [
      { statute: 'BNS_2023', section: '103(1)', label: 'Sec. 103(1) BNS, 2023' },
      { statute: 'BNS_2023', section: '103(2)', label: 'Sec. 103(2) BNS, 2023 (Mob/Group Murder)' },
    ],
    commencementDate: '2024-07-01',
    transitionalProvision: {
      en: 'Substantive offence is governed by date of alleged act under Art. 20(1) Constitution; BNS 2023 Sec. 358 saves prior IPC liability for pre-01.07.2024 acts.',
      pa: 'ਸੰਵਿਧਾਨ ਦੇ ਅਨੁਛੇਦ 20(1) ਅਧੀਨ ਅਪਰਾਧ ਦੀ ਮਿਤੀ ਅਨੁਸਾਰ ਕਾਨੂੰਨ ਲਾਗੂ ਹੁੰਦਾ ਹੈ; 01.07.2024 ਤੋਂ ਪਹਿਲਾਂ ਦੇ ਕਾਰਿਆਂ ਲਈ ਧਾਰਾ 358 BNS ਪੁਰਾਣੀ ਦੇਣਦਾਰੀ ਬਚਾਉਂਦੀ ਹੈ।',
      hi: 'अनुच्छेद 20(1) के अनुसार अपराध की तिथि का विधि लागू होती है; 01.07.2024 से पूर्व के कृत्यों पर धारा 358 BNS पूर्व दायित्व सुरक्षित रखती है।',
    },
    substantiveChange: {
      en: 'Splits punishment for murder into Sec. 103(1) (general murder) and introduces Sec. 103(2) as a distinct sub-section covering murder committed by a group of five or more persons acting in concert on specified grounds.',
      pa: 'ਕਤਲ ਦੀ ਸਜ਼ਾ ਨੂੰ ਧਾਰਾ 103(1) (ਆਮ ਕਤਲ) ਅਤੇ ਨਵੀਂ ਧਾਰਾ 103(2) (ਪੰਜ ਜਾਂ ਵੱਧ ਵਿਅਕਤੀਆਂ ਦੇ ਸਮੂਹ ਵੱਲੋਂ ਨਿਰਧਾਰਤ ਆਧਾਰਾਂ ਤੇ ਕਤਲ) ਵਿੱਚ ਵੰਡਿਆ ਗਿਆ ਹੈ।',
      hi: 'हत्या के दंड को धारा 103(1) (सामान्य हत्या) और नई धारा 103(2) (पांच या अधिक व्यक्तियों के समूह द्वारा विनिर्दिष्ट आधारों पर हत्या) में विभाजित किया गया है।',
    },
    sourceReferences: [
      {
        title: 'Bharatiya Nyaya Sanhita, 2023 (Act No. 45 of 2023)',
        citation: 'Sec. 103 & Sec. 358 BNS, 2023 (w.e.f. 01.07.2024)',
        url: 'https://www.indiacode.nic.in/',
      },
      {
        title: 'Indian Penal Code, 1860',
        citation: 'Sec. 302 IPC, 1860',
        url: 'https://www.indiacode.nic.in/',
      },
    ],
    editorialStage: 'draft',
    verificationStatus: 'unverified',
  },
  {
    id: 'map-ipc-415-420-bns-318',
    axis: 'ipc-bns',
    cardinality: 'many-to-one',
    correspondence: 'partial_correspondence',
    title: {
      en: 'Cheating & Dishonestly Inducing Delivery of Property (Consolidated)',
      pa: 'ਧੋਖਾਧੜੀ (ਧਾਰਾਵਾਂ 415, 417, 418, 420 IPC → ਧਾਰਾ 318 BNS)',
      hi: 'छल एवं संपत्ति परिदत्त करने हेतु बेईमानी से उत्प्रेरित करना (धारा 415–420 IPC → धारा 318 BNS)',
    },
    legacyProvisions: [
      { statute: 'IPC_1860', section: '415', label: 'Sec. 415 IPC, 1860' },
      { statute: 'IPC_1860', section: '417', label: 'Sec. 417 IPC, 1860' },
      { statute: 'IPC_1860', section: '418', label: 'Sec. 418 IPC, 1860' },
      { statute: 'IPC_1860', section: '420', label: 'Sec. 420 IPC, 1860' },
    ],
    newProvisions: [{ statute: 'BNS_2023', section: '318', label: 'Sec. 318(1)–(4) BNS, 2023' }],
    commencementDate: '2024-07-01',
    transitionalProvision: {
      en: 'Applies to alleged acts of cheating committed on or after 01.07.2024; prior acts remain governed by IPC Secs. 415–420 via BNS Sec. 358 savings.',
      pa: '01.07.2024 ਜਾਂ ਉਸ ਤੋਂ ਬਾਅਦ ਹੋਏ ਧੋਖਾਧੜੀ ਦੇ ਕਾਰਿਆਂ ਤੇ ਲਾਗੂ; ਪਹਿਲਾਂ ਦੇ ਮਾਮਲਿਆਂ ਵਿੱਚ ਧਾਰਾ 358 BNS ਰਾਹੀਂ IPC ਲਾਗੂ ਰਹੇਗਾ।',
      hi: '01.07.2024 या उसके बाद किए गए छल के कृत्यों पर लागू; पूर्व कृत्य धारा 358 BNS की व्यावृत्ति से IPC के अधीन रहेंगे।',
    },
    substantiveChange: {
      en: 'Consolidates four separate IPC sections (415 definition, 417 simple cheating, 418 fiduciary cheating, 420 delivery of property) into numbered sub-sections of Sec. 318 BNS, increasing simple cheating punishment ceiling under Sec. 318(2) from 1 year to 3 years.',
      pa: 'ਚਾਰ ਵੱਖਰੀਆਂ IPC ਧਾਰਾਵਾਂ (415, 417, 418, 420) ਨੂੰ ਧਾਰਾ 318 BNS ਦੀਆਂ ਉਪ-ਧਾਰਾਵਾਂ ਵਿੱਚ ਇਕੱਠਾ ਕੀਤਾ ਗਿਆ ਹੈ ਅਤੇ ਸਾਧਾਰਨ ਧੋਖਾਧੜੀ ਦੀ ਸਜ਼ਾ 1 ਸਾਲ ਤੋਂ ਵਧਾ ਕੇ 3 ਸਾਲ ਕੀਤੀ ਗਈ ਹੈ।',
      hi: 'चार पृथक IPC धाराओं (415, 417, 418, 420) को धारा 318 BNS की उप-धाराओं में समेकित किया गया है तथा साधारण छल का दंड 1 वर्ष से बढ़ाकर 3 वर्ष किया गया है।',
    },
    sourceReferences: [
      {
        title: 'Bharatiya Nyaya Sanhita, 2023',
        citation: 'Sec. 318(1)–(4) BNS, 2023',
        url: 'https://www.indiacode.nic.in/',
      },
      {
        title: 'Indian Penal Code, 1860',
        citation: 'Secs. 415, 417, 418, 420 IPC, 1860',
        url: 'https://www.indiacode.nic.in/',
      },
    ],
    editorialStage: 'draft',
    verificationStatus: 'unverified',
  },
  {
    id: 'map-bns-111-112-organised-crime',
    axis: 'ipc-bns',
    cardinality: 'new-only',
    correspondence: 'newly_introduced',
    title: {
      en: 'Organised Crime & Petty Organised Crime',
      pa: 'ਸੰਗਠਿਤ ਅਪਰਾਧ ਅਤੇ ਛੋਟਾ ਸੰਗਠਿਤ ਅਪਰਾਧ (ਧਾਰਾਵਾਂ 111–112 BNS)',
      hi: 'संगठित अपराध एवं लघु संगठित अपराध (धारा 111–112 BNS)',
    },
    legacyProvisions: [],
    newProvisions: [
      { statute: 'BNS_2023', section: '111', label: 'Sec. 111 BNS, 2023' },
      { statute: 'BNS_2023', section: '112', label: 'Sec. 112 BNS, 2023' },
    ],
    commencementDate: '2024-07-01',
    transitionalProvision: {
      en: 'Strictly prospective from 01.07.2024 under Art. 20(1) Constitution; cannot be charged retrospectively for pre-commencement conduct.',
      pa: 'ਅਨੁਛੇਦ 20(1) ਅਧੀਨ 01.07.2024 ਤੋਂ ਭਵਿੱਖ-ਮੁਖੀ ਤੌਰ ਤੇ ਲਾਗੂ; ਪਹਿਲਾਂ ਦੇ ਕਾਰਿਆਂ ਤੇ ਪਿਛਲੇ ਸਮੇਂ ਤੋਂ ਲਾਗੂ ਨਹੀਂ ਹੋ ਸਕਦਾ।',
      hi: 'अनुच्छेद 20(1) के अंतर्गत 01.07.2024 से केवल भविष्यलक्षी रूप से लागू; पूर्व कृत्यों पर भूतलक्षी आरोप वर्जित हैं।',
    },
    substantiveChange: {
      en: 'Introduces standalone general-code offences for continuing unlawful activity by syndicates (Sec. 111) and petty organised crime such as theft/snatching gangs (Sec. 112), with no direct counterpart in IPC 1860.',
      pa: 'IPC 1860 ਵਿੱਚ ਕੋਈ ਸਿੱਧਾ ਸਮਾਨ ਪ੍ਰਾਵਧਾਨ ਨਹੀਂ ਸੀ; BNS ਵਿੱਚ ਸਿੰਡੀਕੇਟ ਅਪਰਾਧ (ਧਾਰਾ 111) ਅਤੇ ਛੋਟੇ ਸੰਗਠਿਤ ਗਿਰੋਹਾਂ (ਧਾਰਾ 112) ਲਈ ਨਵੇਂ ਅਪਰਾਧ ਜੋੜੇ ਗਏ ਹਨ।',
      hi: 'IPC 1860 में कोई सीधा समकक्ष नहीं था; BNS में सिंडिकेट अपराध (धारा 111) और लघु संगठित अपराध (धारा 112) के नए दंडनीय अपराध जोड़े गए हैं।',
    },
    sourceReferences: [
      {
        title: 'Bharatiya Nyaya Sanhita, 2023',
        citation: 'Secs. 111 & 112 BNS, 2023',
        url: 'https://www.indiacode.nic.in/',
      },
    ],
    editorialStage: 'draft',
    verificationStatus: 'unverified',
  },
  {
    id: 'map-ipc-124a-repealed',
    axis: 'ipc-bns',
    cardinality: 'repealed-only',
    correspondence: 'repealed',
    title: {
      en: 'Sedition (Sec. 124A IPC Omitted — Distinct BNS Sec. 152 Not Verbatim Equivalent)',
      pa: 'ਦੇਸ਼-ਧ੍ਰੋਹ (ਧਾਰਾ 124A IPC ਰੱਦ — ਧਾਰਾ 152 BNS ਵੱਖਰੇ ਰੂਪ ਵਿੱਚ)',
      hi: 'राजद्रोह (धारा 124A IPC विलोपित — धारा 152 BNS पृथक संरचना)',
    },
    legacyProvisions: [{ statute: 'IPC_1860', section: '124A', label: 'Sec. 124A IPC, 1860' }],
    newProvisions: [],
    commencementDate: '2024-07-01',
    transitionalProvision: {
      en: 'IPC Sec. 124A stands omitted w.e.f. 01.07.2024; pending pre-01.07.2024 proceedings remain subject to constitutional orders and BNS Sec. 358 savings.',
      pa: '01.07.2024 ਤੋਂ ਧਾਰਾ 124A IPC ਹਟਾ ਦਿੱਤੀ ਗਈ ਹੈ; ਪੁਰਾਣੇ ਬਕਾਇਆ ਮਾਮਲੇ ਸੰਵਿਧਾਨਕ ਹੁਕਮਾਂ ਅਤੇ ਧਾਰਾ 358 BNS ਅਧੀਨ ਰਹਿਣਗੇ।',
      hi: '01.07.2024 से धारा 124A IPC विलोपित है; पूर्व लंबित कार्यवाही संवैधानिक आदेशों व धारा 358 BNS के अधीन रहेगी।',
    },
    substantiveChange: {
      en: 'Omits the colonial sedition offence ("disaffection towards Government") from the new code; while BNS Sec. 152 introduces a separate offence concerning sovereignty, unity, and integrity of India, practitioners must not treat Sec. 124A IPC and Sec. 152 BNS as mechanical equivalents.',
      pa: 'ਪੁਰਾਣੀ ਧਾਰਾ 124A IPC ਨੂੰ ਹਟਾ ਦਿੱਤਾ ਗਿਆ ਹੈ; BNS ਦੀ ਧਾਰਾ 152 ਭਾਰਤ ਦੀ ਪ੍ਰਭੂਸੱਤਾ ਅਤੇ ਅਖੰਡਤਾ ਬਾਰੇ ਵੱਖਰਾ ਪ੍ਰਾਵਧਾਨ ਹੈ ਅਤੇ ਇਸਨੂੰ ਸਿੱਧਾ ਸਮਾਨ ਨਹੀਂ ਮੰਨਿਆ ਜਾ ਸਕਦਾ।',
      hi: 'पूर्व धारा 124A IPC को विलोपित किया गया है; BNS की धारा 152 भारत की संप्रभुता व अखंडता पर पृथक प्रावधान है जिसे यांत्रिक समकक्ष नहीं माना जाना चाहिए।',
    },
    sourceReferences: [
      {
        title: 'Indian Penal Code, 1860 & BNS 2023 Repeal Schedule',
        citation: 'Sec. 124A IPC (omitted); cf. Sec. 152 BNS, 2023',
        url: 'https://www.indiacode.nic.in/',
      },
    ],
    editorialStage: 'draft',
    verificationStatus: 'unverified',
  },
  {
    id: 'map-crpc-438-bnss-482',
    axis: 'crpc-bnss',
    cardinality: 'one-to-one',
    correspondence: 'equivalent',
    title: {
      en: 'Anticipatory Bail (Direction for Grant of Bail to Person Apprehending Arrest)',
      pa: 'ਅਗਾਊਂ ਜ਼ਮਾਨਤ (ਧਾਰਾ 438 CrPC → ਧਾਰਾ 482 BNSS)',
      hi: 'अग्रिम जमानत (धारा 438 CrPC → धारा 482 BNSS)',
    },
    legacyProvisions: [{ statute: 'CRPC_1973', section: '438', label: 'Sec. 438 CrPC, 1973' }],
    newProvisions: [{ statute: 'BNSS_2023', section: '482', label: 'Sec. 482 BNSS, 2023' }],
    commencementDate: '2024-07-01',
    transitionalProvision: {
      en: 'Under Sec. 531(2)(a) BNSS, 2023, pending appeals, applications, trials, inquiries, or investigations initiated prior to 01.07.2024 continue under CrPC; verify P&H High Court rulings for fresh bail petitions filed after 01.07.2024 in pre-01.07.2024 FIRs.',
      pa: 'ਧਾਰਾ 531(2)(a) BNSS ਅਧੀਨ 01.07.2024 ਤੋਂ ਪਹਿਲਾਂ ਸ਼ੁਰੂ ਹੋਈਆਂ ਕਾਰਵਾਈਆਂ CrPC ਅਧੀਨ ਜਾਰੀ ਰਹਿੰਦੀਆਂ ਹਨ; ਪੁਰਾਣੀ FIR ਵਿੱਚ 01.07.2024 ਤੋਂ ਬਾਅਦ ਨਵੀਂ ਜ਼ਮਾਨਤ ਅਰਜ਼ੀ ਲਈ P&H HC ਦੇ ਫੈਸਲੇ ਤਸਦੀਕ ਕਰੋ।',
      hi: 'धारा 531(2)(a) BNSS के अंतर्गत 01.07.2024 से पूर्व प्रारंभ कार्यवाहियाँ CrPC में जारी रहती हैं; पुरानी FIR में 01.07.2024 के बाद दायर जमानत याचिका पर P&H HC के निर्णय सत्यापित करें।',
    },
    substantiveChange: {
      en: 'Preserves concurrent High Court and Court of Session jurisdiction for anticipatory bail while omitting the former enumerated statutory illustrative factors list and updating cross-referenced excluded offence sections to BNS 2023.',
      pa: 'ਹਾਈ ਕੋਰਟ ਅਤੇ ਸੈਸ਼ਨ ਕੋਰਟ ਦੇ ਅਗਾਊਂ ਜ਼ਮਾਨਤ ਅਧਿਕਾਰ-ਖੇਤਰ ਨੂੰ ਬਰਕਰਾਰ ਰੱਖਦੇ ਹੋਏ ਪੁਰਾਣੇ ਸੂਚੀਬੱਧ ਕਾਰਕਾਂ ਨੂੰ ਹਟਾ ਕੇ BNS 2023 ਦੀਆਂ ਧਾਰਾਵਾਂ ਨਾਲ ਹਵਾਲੇ ਅੱਪਡੇਟ ਕੀਤੇ ਗਏ ਹਨ।',
      hi: 'उच्च न्यायालय व सत्र न्यायालय का अग्रिम जमानत क्षेत्राधिकार सुरक्षित रखते हुए पूर्व सूचीबद्ध कारकों को हटाकर BNS 2023 के संदर्भ अद्यतन किए गए हैं।',
    },
    sourceReferences: [
      {
        title: 'Bharatiya Nagarik Suraksha Sanhita, 2023 (Act No. 46 of 2023)',
        citation: 'Sec. 482 & Sec. 531 BNSS, 2023',
        url: 'https://www.indiacode.nic.in/',
      },
      {
        title: 'Code of Criminal Procedure, 1973',
        citation: 'Sec. 438 CrPC, 1973',
        url: 'https://www.indiacode.nic.in/',
      },
    ],
    editorialStage: 'draft',
    verificationStatus: 'unverified',
  },
  {
    id: 'map-crpc-154-bnss-173',
    axis: 'crpc-bnss',
    cardinality: 'one-to-one',
    correspondence: 'partial_correspondence',
    title: {
      en: 'Information in Cognizable Cases (FIR, Zero FIR, e-FIR & Preliminary Enquiry)',
      pa: 'ਕੋਗਨੀਜ਼ੇਬਲ ਕੇਸਾਂ ਵਿੱਚ ਸੂਚਨਾ / FIR (ਧਾਰਾ 154 CrPC → ਧਾਰਾ 173 BNSS)',
      hi: 'संज्ञेय मामलों में इत्तिला / FIR (धारा 154 CrPC → धारा 173 BNSS)',
    },
    legacyProvisions: [{ statute: 'CRPC_1973', section: '154', label: 'Sec. 154 CrPC, 1973' }],
    newProvisions: [{ statute: 'BNSS_2023', section: '173', label: 'Sec. 173 BNSS, 2023' }],
    commencementDate: '2024-07-01',
    transitionalProvision: {
      en: 'Governs FIR registration on or after 01.07.2024; investigations already pending on 01.07.2024 are saved under Sec. 531(2)(a) BNSS.',
      pa: '01.07.2024 ਜਾਂ ਉਸ ਤੋਂ ਬਾਅਦ ਦਰਜ FIR ਤੇ ਲਾਗੂ; 01.07.2024 ਨੂੰ ਪਹਿਲਾਂ ਤੋਂ ਚੱਲ ਰਹੀ ਤਫ਼ਤੀਸ਼ ਧਾਰਾ 531(2)(a) BNSS ਅਧੀਨ ਬਚਾਈ ਗਈ ਹੈ।',
      hi: '01.07.2024 या उसके बाद दर्ज FIR पर लागू; 01.07.2024 को पूर्व-लंबित अन्वेषण धारा 531(2)(a) BNSS के अंतर्गत सुरक्षित है।',
    },
    substantiveChange: {
      en: 'Statutorily codifies Zero FIR irrespective of territorial jurisdiction, permits electronic communication (e-FIR) subject to informant signature within 3 days, and introduces Sec. 173(3) permitting a 14-day preliminary enquiry with DSP permission for offences punishable with 3 to 7 years.',
      pa: 'ਜ਼ੀਰੋ FIR ਨੂੰ ਕਾਨੂੰਨੀ ਮਾਨਤਾ, 3 ਦਿਨਾਂ ਅੰਦਰ ਦਸਤਖਤ ਦੀ ਸ਼ਰਤ ਨਾਲ e-FIR, ਅਤੇ 3 ਤੋਂ 7 ਸਾਲ ਸਜ਼ਾ ਵਾਲੇ ਅਪਰਾਧਾਂ ਵਿੱਚ DSP ਦੀ ਮਨਜ਼ੂਰੀ ਨਾਲ 14 ਦਿਨਾਂ ਦੀ ਮੁੱਢਲੀ ਜਾਂਚ (ਧਾਰਾ 173(3)) ਜੋੜੀ ਗਈ ਹੈ।',
      hi: 'जीरो FIR को विधिक मान्यता, 3 दिन में हस्ताक्षर की शर्त के साथ e-FIR, और 3 से 7 वर्ष दंडनीय अपराधों में DSP की अनुमति से 14 दिवसीय प्रारंभिक जांच (धारा 173(3)) जोड़ी गई है।',
    },
    sourceReferences: [
      {
        title: 'Bharatiya Nagarik Suraksha Sanhita, 2023',
        citation: 'Sec. 173 BNSS, 2023',
        url: 'https://www.indiacode.nic.in/',
      },
      {
        title: 'Code of Criminal Procedure, 1973',
        citation: 'Sec. 154 CrPC, 1973',
        url: 'https://www.indiacode.nic.in/',
      },
    ],
    editorialStage: 'draft',
    verificationStatus: 'unverified',
  },
  {
    id: 'map-iea-25-27-bsa-23',
    axis: 'iea-bsa',
    cardinality: 'many-to-one',
    correspondence: 'partial_correspondence',
    title: {
      en: 'Confessions to Police & Discovery Statements (Consolidated into Sec. 23 BSA)',
      pa: 'ਪੁਲਿਸ ਅੱਗੇ ਇਕਬਾਲ ਅਤੇ ਬਰਾਮਦਗੀ ਬਿਆਨ (ਧਾਰਾਵਾਂ 25–27 IEA → ਧਾਰਾ 23 BSA)',
      hi: 'पुलिस के समक्ष संस्वीकृति एवं प्रकटीकरण कथन (धारा 25–27 IEA → धारा 23 BSA)',
    },
    legacyProvisions: [
      { statute: 'IEA_1872', section: '25', label: 'Sec. 25 IEA, 1872' },
      { statute: 'IEA_1872', section: '26', label: 'Sec. 26 IEA, 1872' },
      { statute: 'IEA_1872', section: '27', label: 'Sec. 27 IEA, 1872' },
    ],
    newProvisions: [{ statute: 'BSA_2023', section: '23', label: 'Sec. 23(1), 23(2) & Proviso BSA, 2023' }],
    commencementDate: '2024-07-01',
    transitionalProvision: {
      en: 'BSA 2023 Sec. 170 saves pending trials, inquiries, and proceedings initiated before 01.07.2024 under IEA 1872.',
      pa: 'ਧਾਰਾ 170 BSA, 2023 01.07.2024 ਤੋਂ ਪਹਿਲਾਂ ਸ਼ੁਰੂ ਹੋਏ ਮੁਕੱਦਮਿਆਂ ਅਤੇ ਜਾਂਚਾਂ ਨੂੰ IEA 1872 ਅਧੀਨ ਬਚਾਉਂਦੀ ਹੈ।',
      hi: 'धारा 170 BSA, 2023 दिनांक 01.07.2024 से पूर्व प्रारंभ विचारणों और जांचों को IEA 1872 के अंतर्गत सुरक्षित रखती है।',
    },
    substantiveChange: {
      en: 'Consolidates IEA Secs. 25, 26, and 27 into a single Sec. 23 BSA with the discovery rule framed as a proviso to Sec. 23(2); practitioners must examine whether placing the proviso under Sec. 23(2) alters arguments regarding custody vs. non-custody police statements.',
      pa: 'IEA ਦੀਆਂ ਧਾਰਾਵਾਂ 25, 26 ਅਤੇ 27 ਨੂੰ ਇਕੱਲੀ ਧਾਰਾ 23 BSA ਵਿੱਚ ਮਿਲਾ ਦਿੱਤਾ ਗਿਆ ਹੈ ਅਤੇ ਬਰਾਮਦਗੀ ਨਿਯਮ ਨੂੰ ਧਾਰਾ 23(2) ਦੇ ਪ੍ਰੋਵੀਜ਼ੋ ਵਜੋਂ ਰੱਖਿਆ ਗਿਆ ਹੈ।',
      hi: 'IEA की धारा 25, 26 व 27 को एकल धारा 23 BSA में समेकित किया गया है तथा प्रकटीकरण नियम को धारा 23(2) के परंतुक के रूप में रखा गया है।',
    },
    sourceReferences: [
      {
        title: 'Bharatiya Sakshya Adhiniyam, 2023 (Act No. 47 of 2023)',
        citation: 'Sec. 23 & Sec. 170 BSA, 2023',
        url: 'https://www.indiacode.nic.in/',
      },
      {
        title: 'Indian Evidence Act, 1872',
        citation: 'Secs. 25, 26, 27 IEA, 1872',
        url: 'https://www.indiacode.nic.in/',
      },
    ],
    editorialStage: 'draft',
    verificationStatus: 'unverified',
  },
  {
    id: 'map-iea-65b-bsa-63',
    axis: 'iea-bsa',
    cardinality: 'many-to-many',
    correspondence: 'partial_correspondence',
    title: {
      en: 'Admissibility of Electronic Records & Mandatory Hash/Schedule Certificate',
      pa: 'ਇਲੈਕਟ੍ਰਾਨਿਕ ਰਿਕਾਰਡ ਦੀ ਗ੍ਰਹਿਣਯੋਗਤਾ (ਧਾਰਾ 65A–65B IEA → ਧਾਰਾ 62–63 BSA)',
      hi: 'इलेक्ट्रॉनिक अभिलेखों की ग्राह्यता (धारा 65A–65B IEA → धारा 62–63 BSA)',
    },
    legacyProvisions: [
      { statute: 'IEA_1872', section: '65A', label: 'Sec. 65A IEA, 1872' },
      { statute: 'IEA_1872', section: '65B', label: 'Sec. 65B IEA, 1872' },
    ],
    newProvisions: [
      { statute: 'BSA_2023', section: '62', label: 'Sec. 62 BSA, 2023' },
      { statute: 'BSA_2023', section: '63', label: 'Sec. 63 & Schedule BSA, 2023' },
    ],
    commencementDate: '2024-07-01',
    transitionalProvision: {
      en: 'Proceedings pending prior to 01.07.2024 remain saved under Sec. 170 BSA, 2023; post-commencement trials must comply with Sec. 63 BSA & Schedule certificate format.',
      pa: '01.07.2024 ਤੋਂ ਪਹਿਲਾਂ ਬਕਾਇਆ ਕਾਰਵਾਈਆਂ ਧਾਰਾ 170 BSA ਅਧੀਨ ਬਚਾਈਆਂ ਗਈਆਂ ਹਨ; ਨਵੇਂ ਮੁਕੱਦਮਿਆਂ ਵਿੱਚ ਧਾਰਾ 63 BSA ਅਤੇ ਅਨੁਸੂਚੀ ਸਰਟੀਫਿਕੇਟ ਲਾਜ਼ਮੀ ਹੈ।',
      hi: '01.07.2024 से पूर्व लंबित कार्यवाहियाँ धारा 170 BSA के अधीन सुरक्षित हैं; नए विचारणों में धारा 63 BSA व अनुसूची प्रमाण-पत्र अनिवार्य है।',
    },
    substantiveChange: {
      en: 'Expands scope to semiconductor memory and communication devices, introduces a statutory Schedule certificate (Part A by person in charge of device + Part B by expert) with explicit hash value fields, and pairs with Sec. 57 BSA Explanations on primary electronic evidence.',
      pa: 'ਸੈਮੀਕੰਡਕਟਰ ਮੈਮੋਰੀ ਅਤੇ ਸੰਚਾਰ ਉਪਕਰਨਾਂ ਨੂੰ ਸ਼ਾਮਲ ਕਰਦਾ ਹੈ, ਹੈਸ਼ ਵੈਲਿਊ ਸਮੇਤ ਅਨੁਸੂਚੀ ਸਰਟੀਫਿਕੇਟ (ਭਾਗ A ਅਤੇ ਭਾਗ B ਮਾਹਿਰ ਵੱਲੋਂ) ਲਾਜ਼ਮੀ ਕਰਦਾ ਹੈ।',
      hi: 'सेमीकंडक्टर मेमोरी व संचार उपकरणों को सम्मिलित करता है तथा हैश मान सहित अनुसूची प्रमाण-पत्र (भाग A एवं भाग B विशेषज्ञ द्वारा) निर्धारित करता है।',
    },
    sourceReferences: [
      {
        title: 'Bharatiya Sakshya Adhiniyam, 2023',
        citation: 'Secs. 57, 62, 63 & Schedule BSA, 2023',
        url: 'https://www.indiacode.nic.in/',
      },
      {
        title: 'Indian Evidence Act, 1872',
        citation: 'Secs. 65A & 65B IEA, 1872',
        url: 'https://www.indiacode.nic.in/',
      },
    ],
    editorialStage: 'draft',
    verificationStatus: 'unverified',
  },
];

export interface StatutorySearchOptions {
  query?: string;
  axis?: StatuteAxis | 'all';
  correspondence?: StatutoryCorrespondenceCategory | 'all';
  direction?: LookupDirection;
  onlyVerified?: boolean;
}

export function searchStatutoryMappings(
  options: StatutorySearchOptions = {}
): StatutoryMappingRecord[] {
  const q = (options.query || '').trim().toLowerCase();
  const axis = options.axis || 'all';
  const correspondence = options.correspondence || 'all';
  const direction = options.direction || 'both';
  const onlyVerified = Boolean(options.onlyVerified);

  return STATUTORY_MAPPINGS.filter((item) => {
    if (axis !== 'all' && item.axis !== axis) return false;
    if (correspondence !== 'all' && item.correspondence !== correspondence) return false;
    if (onlyVerified && item.editorialStage !== 'verified') return false;
    if (!q) return true;

    const legacyHaystack = item.legacyProvisions
      .map((p) => `${p.statute} ${p.section} ${p.label}`)
      .join(' ')
      .toLowerCase();
    const newHaystack = item.newProvisions
      .map((p) => `${p.statute} ${p.section} ${p.label}`)
      .join(' ')
      .toLowerCase();
    const metaHaystack = `${item.title.en} ${item.title.pa} ${item.title.hi} ${item.substantiveChange.en}`.toLowerCase();

    if (direction === 'legacy-to-new') {
      return legacyHaystack.includes(q) || metaHaystack.includes(q);
    }
    if (direction === 'new-to-legacy') {
      return newHaystack.includes(q) || metaHaystack.includes(q);
    }
    return legacyHaystack.includes(q) || newHaystack.includes(q) || metaHaystack.includes(q);
  });
}

export function getLocalizedMappingText(
  mapping: StatutoryMappingRecord,
  language: LanguageMode
): {
  title: string;
  secondaryTitle?: string;
  substantiveChange: string;
  secondarySubstantiveChange?: string;
  transitionalProvision: string;
  correspondenceLabel: string;
  unverifiedBadge: string;
} {
  const corr = CORRESPONDENCE_BADGE_LABELS[mapping.correspondence];
  if (language === 'pa') {
    return {
      title: mapping.title.pa,
      substantiveChange: mapping.substantiveChange.pa,
      transitionalProvision: mapping.transitionalProvision.pa,
      correspondenceLabel: corr.pa,
      unverifiedBadge: UNVERIFIED_BADGE_LABELS.pa,
    };
  }
  if (language === 'hi') {
    return {
      title: mapping.title.hi,
      substantiveChange: mapping.substantiveChange.hi,
      transitionalProvision: mapping.transitionalProvision.hi,
      correspondenceLabel: corr.hi,
      unverifiedBadge: UNVERIFIED_BADGE_LABELS.hi,
    };
  }
  if (language === 'bilingual') {
    return {
      title: mapping.title.en,
      secondaryTitle: mapping.title.pa,
      substantiveChange: mapping.substantiveChange.en,
      secondarySubstantiveChange: mapping.substantiveChange.pa,
      transitionalProvision: mapping.transitionalProvision.en,
      correspondenceLabel: `${corr.en} · ${corr.pa}`,
      unverifiedBadge: `${UNVERIFIED_BADGE_LABELS.en} · ${UNVERIFIED_BADGE_LABELS.pa}`,
    };
  }
  return {
    title: mapping.title.en,
    substantiveChange: mapping.substantiveChange.en,
    transitionalProvision: mapping.transitionalProvision.en,
    correspondenceLabel: corr.en,
    unverifiedBadge: UNVERIFIED_BADGE_LABELS.en,
  };
}

/**
 * Enforces lib/legal-verification.ts rules on any statutory mapping write or transition.
 */
export function validateStatutoryMappingSubmission(input: {
  correspondence: string;
  editorialStage: EditorialStage;
  previousStage?: EditorialStage;
  actorIsSoleOwner: boolean;
  verification?: FourPartVerificationRecord;
}): { ok: boolean; errors: string[] } {
  const errors: string[] = [];

  const corrCheck = validateStatutoryCorrespondence(input.correspondence);
  if (!corrCheck.ok && corrCheck.error) {
    errors.push(corrCheck.error);
  }

  if (input.editorialStage === 'verified') {
    const stageCheck = canTransitionEditorialStage({
      from: input.previousStage ?? 'legal_review',
      to: 'verified',
      actorIsSoleOwner: input.actorIsSoleOwner,
      verification: input.verification,
    });
    if (!stageCheck.allowed) {
      errors.push(...stageCheck.reasons);
    }

    const fourPart = validateFourPartVerification(input.verification);
    if (!fourPart.ok) {
      for (const e of fourPart.errors) {
        if (!errors.includes(e)) errors.push(e);
      }
    }
  }

  return { ok: errors.length === 0, errors };
}
