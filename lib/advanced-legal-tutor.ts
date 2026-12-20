import {
  CORRESPONDENCE_BADGE_LABELS,
  STATUTORY_MAPPINGS,
  searchStatutoryMappings,
  type LocalizedField,
  type StatutoryMappingRecord,
} from '@/lib/statutory-comparison';
import {
  PRECEDENT_RELATIONSHIP_GRAPH,
  queryPrecedentIntelligence,
  type EvidenceBackedPrecedentLink,
} from '@/lib/precedent-intelligence';
import {
  canPersistToUnencryptedLocalStorage,
  isOfficialLegalDomainUrl,
  validateFourPartVerification,
  validatePrecedentTreatment,
  type OfflineStorageRecordType,
  type StatutoryCorrespondenceCategory,
} from '@/lib/legal-verification';
import type { NarrationSegment } from '@/lib/bilingual-audio-parity';

/**
 * Phase 63 — Advanced AI Legal Tutor and Verification
 * Commercial Priority C4 — Punjabi-English Legal Intelligence
 *
 * Strictly deterministic local engine. Zero paid AI, zero external AI APIs,
 * zero assumed good_law labels, zero filing-ready outputs, and zero unencrypted
 * confidential/client PII localStorage writes.
 */

export type AdvancedTutorLanguage = 'en' | 'pa' | 'hi' | 'en-pa' | 'bilingual';

export const ADVANCED_LEGAL_TUTOR_POLICY = Object.freeze({
  paidAiEnabled: false as const,
  externalAiEnabled: false as const,
  goodLawAllowed: false as const,
  filingReady: false as const,
  notLegalAdvice: true as const,
  unencryptedConfidentialLocalStorageAllowed: false as const,
  deterministicLocalOnly: true as const,
  officialDomainUrlAloneVerifies: false as const,
});

export const ADVANCED_TUTOR_DISCLAIMER: LocalizedField = {
  en: 'EDUCATIONAL PRACTICE ONLY · NOT LEGAL ADVICE · FILING-READY: FALSE. Deterministic local engine (zero paid/external AI). Every statutory section, citation, and precedent treatment must be independently verified by an enrolled advocate against the official gazette and certified court record.',
  pa: 'ਸਿਰਫ਼ ਸਿੱਖਿਆ ਅਭਿਆਸ ਲਈ · ਕਾਨੂੰਨੀ ਸਲਾਹ ਨਹੀਂ · FILING-READY: FALSE। ਇਹ ਪੂਰੀ ਤਰ੍ਹਾਂ ਲੋਕਲ ਡਿਟਰਮਿਨਿਸਟਿਕ ਇੰਜਣ ਹੈ (ਕੋਈ paid ਜਾਂ external AI ਨਹੀਂ)। ਹਰ ਧਾਰਾ, ਹਵਾਲਾ ਅਤੇ ਫ਼ੈਸਲੇ ਦੀ ਸਥਿਤੀ ਦੀ ਵਕੀਲ ਵੱਲੋਂ ਅਧਿਕਾਰਤ ਗਜ਼ਟ ਅਤੇ ਅਦਾਲਤੀ ਰਿਕਾਰਡ ਨਾਲ ਸੁਤੰਤਰ ਪੁਸ਼ਟੀ ਲਾਜ਼ਮੀ ਹੈ।',
  hi: 'केवल शैक्षणिक अभ्यास हेतु · विधिक सलाह नहीं · FILING-READY: FALSE। पूर्णतः स्थानीय डिटरमिनिस्टिक इंजन (कोई paid या external AI नहीं)। प्रत्येक धारा, उद्धरण और निर्णय-स्थिति का अधिकृत राजपत्र एवं प्रमाणित न्यायालयीन अभिलेख से अधिवक्ता द्वारा स्वतंत्र सत्यापन अनिवार्य है।',
};

export function formatAdvancedTutorText(
  field: LocalizedField,
  language: AdvancedTutorLanguage
): string {
  if (language === 'pa') return field.pa;
  if (language === 'hi') return field.hi;
  if (language === 'en-pa' || language === 'bilingual') return `${field.en} / ${field.pa}`;
  return field.en;
}

export function buildTutorNarrationSegments(
  field: LocalizedField,
  language: AdvancedTutorLanguage
): NarrationSegment[] {
  if (language === 'pa') {
    return [{ lang: 'pa-IN', text: field.pa }];
  }
  if (language === 'hi') {
    return [{ lang: 'hi-IN', text: field.hi }];
  }
  if (language === 'en-pa' || language === 'bilingual') {
    return [
      { lang: 'en-IN', text: field.en },
      { lang: 'pa-IN', text: field.pa },
    ];
  }
  return [{ lang: 'en-IN', text: field.en }];
}

export interface AdvancedTutorStorageCheckInput {
  recordType: OfflineStorageRecordType;
  containsConfidentialClientData?: boolean;
  containsClientPii?: boolean;
  isEncrypted?: boolean;
}

export function checkUnencryptedTutorStorage(
  input: AdvancedTutorStorageCheckInput
): { allowed: boolean; reason: string } {
  const hasSensitive =
    input.containsConfidentialClientData === true || input.containsClientPii === true;
  const base = canPersistToUnencryptedLocalStorage({
    recordType: input.recordType,
    containsConfidentialClientData: hasSensitive,
    isEncrypted: input.isEncrypted === true,
  });
  return base;
}

export interface AdvancedTutorValidationInput {
  action?: string;
  query?: string;
  paidAiEnabled?: unknown;
  externalAiEnabled?: unknown;
  externalAiCallsAllowed?: unknown;
  filingReady?: unknown;
  treatmentStatus?: unknown;
  recordType?: unknown;
  containsConfidentialClientData?: unknown;
  containsConfidentialClientNotes?: unknown;
  containsClientPii?: unknown;
  isEncrypted?: unknown;
}

export interface AdvancedTutorValidationResult {
  ok: boolean;
  status: 200 | 422;
  errors: string[];
}

export function validateAdvancedTutorRequest(
  input: AdvancedTutorValidationInput
): AdvancedTutorValidationResult {
  const errors: string[] = [];

  if (input.paidAiEnabled === true) {
    errors.push(
      'Hard-lock violation: paidAiEnabled cannot be enabled. Phase 63 runs strictly with zero paid AI.'
    );
  }
  if (input.externalAiEnabled === true || input.externalAiCallsAllowed === true) {
    errors.push(
      'Hard-lock violation: externalAiEnabled cannot be enabled. Phase 63 runs strictly as a deterministic local engine.'
    );
  }
  if (input.filingReady === true) {
    errors.push(
      'Hard-lock violation: filingReady cannot be set to true. All tutor outputs are educational only (FILING-READY: FALSE).'
    );
  }
  if (
    typeof input.treatmentStatus === 'string' &&
    input.treatmentStatus.trim().toLowerCase() === 'good_law'
  ) {
    errors.push(
      'Hard-lock violation: treatmentStatus="good_law" is forbidden. Never classify a judgment as good_law from absent negative treatment.'
    );
  }

  const containsSensitive =
    input.containsConfidentialClientData === true ||
    input.containsConfidentialClientNotes === true ||
    input.containsClientPii === true;
  const recordType =
    typeof input.recordType === 'string'
      ? (input.recordType as OfflineStorageRecordType)
      : containsSensitive
        ? 'client_note'
        : 'ui_preference';

  if (containsSensitive || recordType === 'client_note' || recordType === 'case_file_note') {
    const storageCheck = checkUnencryptedTutorStorage({
      recordType,
      containsConfidentialClientData: containsSensitive,
      containsClientPii: input.containsClientPii === true,
      isEncrypted: input.isEncrypted === true,
    });
    if (!storageCheck.allowed) {
      errors.push(`Privacy lock violation: ${storageCheck.reason}`);
    }
  }

  if (errors.length > 0) {
    return { ok: false, status: 422, errors };
  }
  return { ok: true, status: 200, errors: [] };
}

/* -------------------------------------------------------------------------- */
/* 1. Punjabi (Gurmukhi) / Hindi (Devanagari) / English Legal Terminology     */
/* -------------------------------------------------------------------------- */

export type GlossaryCategory =
  | 'criminal_procedure'
  | 'evidence'
  | 'substantive_offence'
  | 'latin_maxim';

export interface AdvancedGlossaryEntry {
  id: string;
  category: GlossaryCategory;
  term: LocalizedField;
  transliteration: string;
  definition: LocalizedField;
  statutoryCrossRef: {
    legacyRef: string;
    newRef: string;
    correspondence: StatutoryCorrespondenceCategory;
    mappingId?: string;
  };
  courtroomUsage: LocalizedField;
}

export const ADVANCED_LEGAL_GLOSSARY: readonly AdvancedGlossaryEntry[] = [
  {
    id: 'term-anticipatory-bail',
    category: 'criminal_procedure',
    term: {
      en: 'Anticipatory Bail (Pre-Arrest Bail)',
      pa: 'ਪੇਸ਼ਗੀ ਜ਼ਮਾਨਤ (ਗ੍ਰਿਫ਼ਤਾਰੀ ਤੋਂ ਪਹਿਲਾਂ ਜ਼ਮਾਨਤ)',
      hi: 'अग्रिम जमानत (गिरफ्तारी पूर्व जमानत)',
    },
    transliteration: 'Peshgi Zamaanat / Agrim Jamanat',
    definition: {
      en: 'Direction for grant of bail to a person apprehending arrest on an accusation of having committed a non-bailable offence, before Sessions Court or High Court.',
      pa: 'ਗੈਰ-ਜ਼ਮਾਨਤੀ ਅਪਰਾਧ ਦੇ ਦੋਸ਼ ਹੇਠ ਗ੍ਰਿਫ਼ਤਾਰੀ ਦੇ ਖ਼ਦਸ਼ੇ ਵਾਲੇ ਵਿਅਕਤੀ ਨੂੰ ਸੈਸ਼ਨ ਕੋਰਟ ਜਾਂ ਹਾਈ ਕੋਰਟ ਵੱਲੋਂ ਗ੍ਰਿਫ਼ਤਾਰੀ ਤੋਂ ਪਹਿਲਾਂ ਜ਼ਮਾਨਤ ਦਾ ਹੁਕਮ।',
      hi: 'गैर-जमानती अपराध के आरोप में गिरफ्तारी की आशंका रखने वाले व्यक्ति को सत्र न्यायालय या उच्च न्यायालय द्वारा गिरफ्तारी-पूर्व जमानत का निर्देश।',
    },
    statutoryCrossRef: {
      legacyRef: 'CrPC s. 438',
      newRef: 'BNSS s. 482',
      correspondence: 'equivalent',
      mappingId: 'map-crpc-438-bnss-482',
    },
    courtroomUsage: {
      en: 'Sangrur Sessions / P&H HC: Address absence of custodial interrogation need, clean antecedents, and readiness to join investigation under BNSS s. 482.',
      pa: 'ਸੰਗਰੂਰ ਸੈਸ਼ਨਜ਼ / ਪੰਜਾਬ ਅਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ: BNSS ਧਾਰਾ 482 ਹੇਠ ਹਿਰਾਸਤੀ ਪੁੱਛਗਿੱਛ ਦੀ ਲੋੜ ਨਾ ਹੋਣ ਅਤੇ ਜਾਂਚ ਵਿੱਚ ਸ਼ਾਮਲ ਹੋਣ ਦੀ ਤਿਆਰੀ ਦਰਸਾਓ।',
      hi: 'संगरूर सत्र न्यायालय / पी एंड एच हाई कोर्ट: BNSS धारा 482 के अंतर्गत अभिरक्षा में पूछताछ की आवश्यकता न होने व जांच में सहयोग का तर्क रखें।',
    },
  },
  {
    id: 'term-electronic-certificate',
    category: 'evidence',
    term: {
      en: 'Electronic Record Admissibility Certificate',
      pa: 'ਇਲੈਕਟ੍ਰਾਨਿਕ ਰਿਕਾਰਡ ਗ੍ਰਾਹਤਾ ਸਰਟੀਫਿਕੇਟ',
      hi: 'इलेक्ट्रॉनिक अभिलेख ग्राह्यता प्रमाणपत्र',
    },
    transliteration: 'Electronic Record Graahyata Certificate',
    definition: {
      en: 'Mandatory hash-verified certificate accompanying secondary electronic evidence (CCTV, CDR, WhatsApp exports), now requiring Schedule format and expert countersignature under BSA s. 63(4).',
      pa: 'ਸੈਕੰਡਰੀ ਇਲੈਕਟ੍ਰਾਨਿਕ ਸਬੂਤ (CCTV, CDR, WhatsApp) ਨਾਲ ਲਾਜ਼ਮੀ ਸਰਟੀਫਿਕੇਟ, ਜਿਸ ਵਿੱਚ BSA ਧਾਰਾ 63(4) ਹੇਠ ਸ਼ਡਿਊਲ ਫਾਰਮੈਟ ਅਤੇ ਹੈਸ਼ ਵੈਲਿਊ ਸ਼ਾਮਲ ਹੈ।',
      hi: 'द्वितीयक इलेक्ट्रॉनिक साक्ष्य (CCTV, CDR, WhatsApp) के साथ अनिवार्य प्रमाणपत्र, जिसमें BSA धारा 63(4) के तहत अनुसूची प्रारूप व हैश मान आवश्यक है।',
    },
    statutoryCrossRef: {
      legacyRef: 'IEA s. 65B',
      newRef: 'BSA s. 63',
      correspondence: 'partial_correspondence',
      mappingId: 'map-iea-65b-bsa-63',
    },
    courtroomUsage: {
      en: 'Sunam SDJM Trial: Object to exhibition of uncertified pen-drive/CCTV prints lacking BSA s. 63(4) Schedule Part A & Part B hash verification.',
      pa: 'ਸੁਨਾਮ SDJM ਟ੍ਰਾਇਲ: BSA ਧਾਰਾ 63(4) ਦੇ ਸ਼ਡਿਊਲ ਭਾਗ A ਅਤੇ B ਬਿਨਾਂ ਪੇਸ਼ ਕੀਤੀ CCTV ਜਾਂ ਪੈੱਨ-ਡਰਾਈਵ ਦੀ ਪ੍ਰਦਰਸ਼ਨੀ ਤੇ ਇਤਰਾਜ਼ ਦਰਜ ਕਰੋ।',
      hi: 'सुनाम SDJM विचारण: BSA धारा 63(4) अनुसूची भाग A व B के बिना प्रस्तुत CCTV या पेन-ड्राइव के प्रदर्शन पर आपत्ति दर्ज करें।',
    },
  },
  {
    id: 'term-zero-fir-efir',
    category: 'criminal_procedure',
    term: {
      en: 'Zero FIR & Electronic FIR (e-FIR)',
      pa: 'ਜ਼ੀਰੋ ਐਫ.ਆਈ.ਆਰ. ਅਤੇ ਇਲੈਕਟ੍ਰਾਨਿਕ ਐਫ.ਆਈ.ਆਰ.',
      hi: 'ज़ीरो एफ.आई.आर. एवं इलेक्ट्रॉनिक एफ.आई.आर.',
    },
    transliteration: 'Zero FIR ate Electronic FIR',
    definition: {
      en: 'Information of a cognizable offence recorded irrespective of territorial jurisdiction, with BNSS s. 173 codifying e-FIR subject to signature within 3 days.',
      pa: 'ਖੇਤਰੀ ਅਧਿਕਾਰ-ਖੇਤਰ ਦੀ ਪਰਵਾਹ ਕੀਤੇ ਬਿਨਾਂ ਕਾਗਨੀਜ਼ੇਬਲ ਅਪਰਾਧ ਦੀ ਸੂਚਨਾ ਦਰਜ ਕਰਨਾ; BNSS ਧਾਰਾ 173 ਵਿੱਚ 3 ਦਿਨਾਂ ਵਿੱਚ ਦਸਤਖਤ ਸਮੇਤ e-FIR ਦੀ ਵਿਵਸਥਾ ਹੈ।',
      hi: 'क्षेत्रीय अधिकारिता की परवाह किए बिना संज्ञेय अपराध की सूचना दर्ज करना; BNSS धारा 173 में 3 दिन के भीतर हस्ताक्षर सहित e-FIR का प्रावधान है।',
    },
    statutoryCrossRef: {
      legacyRef: 'CrPC s. 154',
      newRef: 'BNSS s. 173',
      correspondence: 'partial_correspondence',
      mappingId: 'map-crpc-154-bnss-173',
    },
    courtroomUsage: {
      en: 'Verify whether an e-FIR was signed within 3 days under BNSS s. 173(1)(ii) and check unexplained delay in lodging FIR.',
      pa: 'ਜਾਂਚ ਕਰੋ ਕਿ BNSS ਧਾਰਾ 173(1)(ii) ਹੇਠ e-FIR ਉੱਤੇ 3 ਦਿਨਾਂ ਵਿੱਚ ਦਸਤਖਤ ਹੋਏ ਹਨ ਜਾਂ ਨਹੀਂ ਅਤੇ FIR ਵਿੱਚ ਬੇਵਜ੍ਹਾ ਦੇਰੀ ਦਾ ਮੁਲਾਂਕਣ ਕਰੋ।',
      hi: 'जांचें कि BNSS धारा 173(1)(ii) के तहत e-FIR पर 3 दिनों में हस्ताक्षर हुए हैं या नहीं और FIR में अकारण विलंब का विश्लेषण करें।',
    },
  },
  {
    id: 'term-cheating-inducement',
    category: 'substantive_offence',
    term: {
      en: 'Cheating and Dishonest Inducement',
      pa: 'ਧੋਖਾਧੜੀ ਅਤੇ ਬੇਈਮਾਨੀ ਨਾਲ ਪ੍ਰੇਰਣਾ',
      hi: 'छल एवं बेईमानी से उत्प्रेरण',
    },
    transliteration: 'Dhokhadhari / Chhal',
    definition: {
      en: 'Fraudulent or dishonest deception inducing delivery of property; BNS s. 318 consolidates legacy IPC ss. 415, 417, 418, and 420 into one structured provision.',
      pa: 'ਧੋਖੇ ਜਾਂ ਬੇਈਮਾਨੀ ਨਾਲ ਸੰਪਤੀ ਸੌਂਪਣ ਲਈ ਪ੍ਰੇਰਿਤ ਕਰਨਾ; BNS ਧਾਰਾ 318 ਨੇ ਪੁਰਾਣੀਆਂ IPC ਧਾਰਾਵਾਂ 415, 417, 418 ਅਤੇ 420 ਨੂੰ ਇਕੱਠਾ ਕੀਤਾ ਹੈ।',
      hi: 'कपट या बेईमानी से संपत्ति परिदत्त करने हेतु उत्प्रेरित करना; BNS धारा 318 ने पूर्व IPC धारा 415, 417, 418 व 420 को समेकित किया है।',
    },
    statutoryCrossRef: {
      legacyRef: 'IPC ss. 415–420',
      newRef: 'BNS s. 318',
      correspondence: 'partial_correspondence',
      mappingId: 'map-ipc-415-420-bns-318',
    },
    courtroomUsage: {
      en: 'Distinguish pure civil breach of contract from fraudulent intention at inception when arguing quashing or bail under BNS s. 318(4).',
      pa: 'BNS ਧਾਰਾ 318(4) ਹੇਠ ਜ਼ਮਾਨਤ ਜਾਂ ਰੱਦ ਕਰਨ ਦੀ ਬਹਿਸ ਵਿੱਚ ਸ਼ੁਰੂਆਤੀ ਧੋਖਾਧੜੀ ਦੀ ਨੀਅਤ ਅਤੇ ਸਿਵਲ ਇਕਰਾਰਨਾਮੇ ਦੀ ਉਲੰਘਣਾ ਵਿੱਚ ਫ਼ਰਕ ਦੱਸੋ।',
      hi: 'BNS धारा 318(4) के तहत जमानत या निरस्तीकरण बहस में प्रारंभिक कपटपूर्ण आशय और सिविल संविदा भंग के बीच अंतर स्पष्ट करें।',
    },
  },
  {
    id: 'term-organised-crime',
    category: 'substantive_offence',
    term: {
      en: 'Organised Crime (Newly Introduced)',
      pa: 'ਸੰਗਠਿਤ ਅਪਰਾਧ (ਨਵਾਂ ਪ੍ਰਾਵਧਾਨ)',
      hi: 'संगठित अपराध (नया प्रावधान)',
    },
    transliteration: 'Sangathit Apradh',
    definition: {
      en: 'Continuing unlawful activity by a crime syndicate for direct or indirect material benefit; newly introduced in national penal code under BNS s. 111 with no direct IPC equivalent.',
      pa: 'ਅਪਰਾਧਿਕ ਗਿਰੋਹ ਵੱਲੋਂ ਮਾਲੀ ਲਾਭ ਲਈ ਲਗਾਤਾਰ ਗੈਰ-ਕਾਨੂੰਨੀ ਗਤੀਵਿਧੀ; BNS ਧਾਰਾ 111 ਹੇਠ ਨਵਾਂ ਪ੍ਰਾਵਧਾਨ ਜਿਸ ਦਾ IPC ਵਿੱਚ ਸਿੱਧਾ ਸਮਾਨ ਨਹੀਂ ਸੀ।',
      hi: 'आपराधिक सिंडिकेट द्वारा आर्थिक लाभ हेतु निरंतर अवैध गतिविधि; BNS धारा 111 में नया प्रावधान जिसका IPC में सीधा समकक्ष नहीं था।',
    },
    statutoryCrossRef: {
      legacyRef: 'None in IPC 1860',
      newRef: 'BNS s. 111',
      correspondence: 'newly_introduced',
      mappingId: 'map-bns-111-112-organised-crime',
    },
    courtroomUsage: {
      en: 'Scrutinize mandatory prerequisite of prior charge-sheets within the preceding 10 years before invoking BNS s. 111.',
      pa: 'BNS ਧਾਰਾ 111 ਲਾਗੂ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਪਿਛਲੇ 10 ਸਾਲਾਂ ਵਿੱਚ ਦਰਜ ਚਾਰਜਸ਼ੀਟਾਂ ਦੀ ਲਾਜ਼ਮੀ ਸ਼ਰਤ ਦੀ ਜਾਂਚ ਕਰੋ।',
      hi: 'BNS धारा 111 लागू करने से पूर्व विगत 10 वर्षों में दाखिल आरोप-पत्रों की अनिवार्य शर्त का परीक्षण करें।',
    },
  },
  {
    id: 'term-sedition-repealed',
    category: 'substantive_offence',
    term: {
      en: 'Sedition (Repealed Legacy Provision)',
      pa: 'ਰਾਜਧ੍ਰੋਹ (ਰੱਦ ਕੀਤਾ ਪੁਰਾਣਾ ਪ੍ਰਾਵਧਾਨ)',
      hi: 'राजद्रोह (निरसित पूर्व प्रावधान)',
    },
    transliteration: 'Rajdroh (Radd)',
    definition: {
      en: 'Legacy IPC s. 124A (Sedition) was omitted/repealed on commencement of BNS 2023; transitional trials for pre-1 July 2024 offences remain governed by saving clauses.',
      pa: 'ਪੁਰਾਣੀ IPC ਧਾਰਾ 124A (ਰਾਜਧ੍ਰੋਹ) ਨੂੰ BNS 2023 ਵਿੱਚ ਹਟਾ ਦਿੱਤਾ ਗਿਆ ਹੈ; 1 ਜੁਲਾਈ 2024 ਤੋਂ ਪਹਿਲਾਂ ਦੇ ਮਾਮਲੇ ਸੇਵਿੰਗ ਕਲਾਜ਼ ਅਧੀਨ ਚੱਲਦੇ ਹਨ।',
      hi: 'पूर्व IPC धारा 124A (राजद्रोह) को BNS 2023 में विलोपित किया गया है; 1 जुलाई 2024 से पूर्व के मामले व्यावृत्ति खंड के अधीन चलते हैं।',
    },
    statutoryCrossRef: {
      legacyRef: 'IPC s. 124A',
      newRef: 'Repealed / Omitted in BNS',
      correspondence: 'repealed',
      mappingId: 'map-ipc-124a-repealed',
    },
    courtroomUsage: {
      en: 'Check offence date carefully: do not conflate repealed IPC s. 124A with distinct BNS s. 152 elements without statutory comparison.',
      pa: 'ਅਪਰਾਧ ਦੀ ਮਿਤੀ ਧਿਆਨ ਨਾਲ ਜਾਂਚੋ: ਰੱਦ ਕੀਤੀ IPC ਧਾਰਾ 124A ਨੂੰ BNS ਧਾਰਾ 152 ਨਾਲ ਬਿਨਾਂ ਤੁਲਨਾ ਕੀਤੇ ਨਾ ਮਿਲਾਓ।',
      hi: 'अपराध की तिथि सावधानी से जांचें: निरसित IPC धारा 124A को बिना विधिक तुलना के BNS धारा 152 के समान न मानें।',
    },
  },
  {
    id: 'maxim-audi-alteram-partem',
    category: 'latin_maxim',
    term: {
      en: 'Audi alteram partem (Hear the other side)',
      pa: 'ਦੂਜੇ ਪੱਖ ਨੂੰ ਵੀ ਸੁਣੋ (Audi alteram partem)',
      hi: 'दूसरे पक्ष को भी सुना जाए (Audi alteram partem)',
    },
    transliteration: 'Aw-dee al-ter-am par-tem / Dooje pakkh nu vi suno',
    definition: {
      en: 'Foundational principle of natural justice that no adverse order affecting liberty or property should be passed without granting a fair hearing.',
      pa: 'ਕੁਦਰਤੀ ਨਿਆਂ ਦਾ ਬੁਨਿਆਦੀ ਸਿਧਾਂਤ ਕਿ ਕਿਸੇ ਵੀ ਵਿਅਕਤੀ ਦੇ ਖ਼ਿਲਾਫ਼ ਬਿਨਾਂ ਸੁਣਵਾਈ ਦਾ ਮੌਕਾ ਦਿੱਤੇ ਕੋਈ ਪ੍ਰਤੀਕੂਲ ਹੁਕਮ ਨਹੀਂ ਦਿੱਤਾ ਜਾ ਸਕਦਾ।',
      hi: 'नैसर्गिक न्याय का मूल सिद्धांत कि किसी भी व्यक्ति के विरुद्ध सुनवाई का उचित अवसर दिए बिना प्रतिकूल आदेश पारित नहीं किया जाना चाहिए।',
    },
    statutoryCrossRef: {
      legacyRef: 'CrPC ss. 227, 401(2)',
      newRef: 'BNSS ss. 250, 442(2)',
      correspondence: 'equivalent',
    },
    courtroomUsage: {
      en: 'Invoke during revision or cancellation of bail when an adverse order was passed ex parte without notice to the accused.',
      pa: 'ਰਿਵੀਜ਼ਨ ਜਾਂ ਜ਼ਮਾਨਤ ਰੱਦ ਕਰਨ ਸਮੇਂ ਜਦੋਂ ਦੋਸ਼ੀ ਨੂੰ ਨੋਟਿਸ ਦਿੱਤੇ ਬਿਨਾਂ ਇੱਕ-ਤਰਫ਼ਾ ਹੁਕਮ ਪਾਸ ਹੋਇਆ ਹੋਵੇ, ਤਾਂ ਇਸ ਸਿਧਾਂਤ ਦਾ ਹਵਾਲਾ ਦਿਓ।',
      hi: 'पुनरीक्षण या जमानत निरस्तीकरण में अभियुक्त को सूचना दिए बिना एकपक्षीय आदेश पारित होने पर इस सूत्र का प्रयोग करें।',
    },
  },
  {
    id: 'maxim-ei-incumbit-probatio',
    category: 'latin_maxim',
    term: {
      en: 'Ei incumbit probatio qui dicit, non qui negat',
      pa: 'ਸਾਬਤ ਕਰਨ ਦਾ ਭਾਰ ਦਾਅਵਾ ਕਰਨ ਵਾਲੇ ਉੱਤੇ ਹੁੰਦਾ ਹੈ (Ei incumbit probatio)',
      hi: 'सिद्ध करने का भार आरोप लगाने वाले पर होता है (Ei incumbit probatio)',
    },
    transliteration: 'Ay-ee in-kum-bit pro-bah-tee-oh / Sabat karan da bhaar',
    definition: {
      en: 'The burden of proof lies upon the party who affirms (the prosecution in criminal trials), not upon the accused who denies.',
      pa: 'ਅਪਰਾਧਿਕ ਮੁਕੱਦਮੇ ਵਿੱਚ ਦੋਸ਼ ਸਾਬਤ ਕਰਨ ਦਾ ਬੁਨਿਆਦੀ ਭਾਰ ਮੁਦਈ ਪੱਖ (ਪ੍ਰੌਸੀਕਿਊਸ਼ਨ) ਉੱਤੇ ਹੁੰਦਾ ਹੈ, ਨਾ ਕਿ ਇਨਕਾਰ ਕਰਨ ਵਾਲੇ ਦੋਸ਼ੀ ਉੱਤੇ।',
      hi: 'दांडिक विचारण में आरोप सिद्ध करने का प्राथमिक भार अभियोजन पक्ष पर होता है, न कि खंडन करने वाले अभियुक्त पर।',
    },
    statutoryCrossRef: {
      legacyRef: 'IEA ss. 101–102',
      newRef: 'BSA ss. 104–105',
      correspondence: 'equivalent',
    },
    courtroomUsage: {
      en: 'Anchor final arguments in Sunam/Sangrur Magistrate trials: prosecution must stand on its own legs beyond reasonable doubt.',
      pa: 'ਸੁਨਾਮ/ਸੰਗਰੂਰ ਮੈਜਿਸਟ੍ਰੇਟ ਅਦਾਲਤਾਂ ਵਿੱਚ ਅੰਤਿਮ ਬਹਿਸ: ਪ੍ਰੌਸੀਕਿਊਸ਼ਨ ਨੂੰ ਸ਼ੱਕ ਤੋਂ ਪਰ੍ਹੇ ਆਪਣੇ ਪੈਰਾਂ ਉੱਤੇ ਕੇਸ ਸਾਬਤ ਕਰਨਾ ਪੈਂਦਾ ਹੈ।',
      hi: 'सुनाम/संगरूर मजिस्ट्रेट न्यायालयों में अंतिम बहस: अभियोजन को संदेह से परे स्वयं अपना मामला सिद्ध करना होता है।',
    },
  },
  {
    id: 'maxim-actus-non-facit-reum',
    category: 'latin_maxim',
    term: {
      en: 'Actus non facit reum nisi mens sit rea',
      pa: 'ਅਪਰਾਧਿਕ ਨੀਅਤ ਬਿਨਾਂ ਕੇਵਲ ਕੰਮ ਅਪਰਾਧ ਨਹੀਂ (Mens Rea)',
      hi: 'आपराधिक आशय के बिना केवल कार्य अपराध नहीं (Mens Rea)',
    },
    transliteration: 'Ak-tus non fah-sit ray-um nee-see mens sit ray-ah',
    definition: {
      en: 'An act alone does not make a person guilty unless accompanied by a guilty mind (mens rea), except in strict-liability statutory offences.',
      pa: 'ਕੋਈ ਵੀ ਕਾਰਵਾਈ ਉਦੋਂ ਤੱਕ ਅਪਰਾਧ ਨਹੀਂ ਬਣਦੀ ਜਦੋਂ ਤੱਕ ਉਸ ਦੇ ਪਿੱਛੇ ਅਪਰਾਧਿਕ ਨੀਅਤ (Mens Rea) ਨਾ ਹੋਵੇ।',
      hi: 'कोई भी कृत्य तब तक अपराध नहीं बनता जब तक उसके साथ दोषपूर्ण मनःस्थिति (Mens Rea) विद्यमान न हो।',
    },
    statutoryCrossRef: {
      legacyRef: 'IPC ss. 76–106 (General Exceptions)',
      newRef: 'BNS ss. 14–44 (General Exceptions)',
      correspondence: 'partial_correspondence',
    },
    courtroomUsage: {
      en: 'Use in discharge applications and BNS s. 318 (cheating) defences to demonstrate absence of dishonest intention at inception.',
      pa: 'ਡਿਸਚਾਰਜ ਅਰਜ਼ੀ ਅਤੇ BNS ਧਾਰਾ 318 (ਧੋਖਾਧੜੀ) ਦੇ ਬਚਾਅ ਵਿੱਚ ਸ਼ੁਰੂਆਤੀ ਬੇਈਮਾਨੀ ਦੀ ਨੀਅਤ ਦੀ ਗੈਰ-ਮੌਜੂਦਗੀ ਦਰਸਾਉਣ ਲਈ ਵਰਤੋ।',
      hi: 'उन्मोचन आवेदन और BNS धारा 318 (छल) के बचाव में प्रारंभिक कपटपूर्ण आशय के अभाव को दर्शाने हेतु प्रयुक्त करें।',
    },
  },
  {
    id: "term-discharge",
    category: "criminal_procedure",
    term: {
      en: "Discharge",
      pa: "ਡਿਸਚਾਰਜ (ਦੋਸ਼ ਤੋਂ ਮੁਕਤੀ ਤੋਂ ਪਹਿਲਾਂ ਰਿਹਾਈ)",
      hi: "उन्मोचन (डिस्चार्ज)",
    },
    transliteration: "Discharge / Bari",
    definition: {
      en: "Release of the accused before trial when the court finds no sufficient ground to proceed, for example under BNSS s. 250 in sessions cases triable on a police report and BNSS s. 262 in warrant cases.",
      pa: "ਮੁਕੱਦਮਾ ਚੱਲਣ ਤੋਂ ਪਹਿਲਾਂ ਮੁਲਜ਼ਮ ਨੂੰ ਰਿਹਾਅ ਕਰਨਾ ਜਦੋਂ ਅਦਾਲਤ ਨੂੰ ਅੱਗੇ ਕਾਰਵਾਈ ਲਈ ਲੋੜੀਂਦਾ ਆਧਾਰ ਨਾ ਮਿਲੇ, ਜਿਵੇਂ ਪੁਲਿਸ ਰਿਪੋਰਟ ਉੱਤੇ ਸੈਸ਼ਨ ਕੇਸਾਂ ਵਿੱਚ BNSS ਧਾਰਾ 250 ਅਤੇ ਵਾਰੰਟ ਕੇਸਾਂ ਵਿੱਚ BNSS ਧਾਰਾ 262 ਅਧੀਨ.",
      hi: "Release of the accused before trial when the court finds no sufficient ground to proceed, for example under BNSS s. 250 in sessions cases triable on a police report and BNSS s. 262 in warrant cases.",
    },
    statutoryCrossRef: {
      legacyRef: "CrPC ss. 227, 239",
      newRef: "BNSS ss. 250, 262",
      correspondence: "equivalent",
    },
    courtroomUsage: {
      en: "Sangrur Sessions practice drill: argue from the challan papers alone that the material, even if accepted, does not disclose the ingredients of the offence; keep discharge distinct from acquittal after trial.",
      pa: "ਸੰਗਰੂਰ ਸੈਸ਼ਨ ਅਭਿਆਸ: ਸਿਰਫ਼ ਚਲਾਨ ਦੇ ਕਾਗ਼ਜ਼ਾਂ ਤੋਂ ਦਲੀਲ ਦਿਓ ਕਿ ਸਮੱਗਰੀ ਮੰਨ ਵੀ ਲਈ ਜਾਵੇ ਤਾਂ ਵੀ ਅਪਰਾਧ ਦੇ ਤੱਤ ਨਹੀਂ ਬਣਦੇ; ਡਿਸਚਾਰਜ ਨੂੰ ਟ੍ਰਾਇਲ ਤੋਂ ਬਾਅਦ ਬਰੀਅਤ ਤੋਂ ਵੱਖ ਰੱਖੋ.",
      hi: "Sangrur Sessions practice drill: argue from the challan papers alone that the material, even if accepted, does not disclose the ingredients of the offence; keep discharge distinct from acquittal after trial.",
    },
  },
  {
    id: "term-framing-of-charge",
    category: "criminal_procedure",
    term: {
      en: "Framing of Charge",
      pa: "ਦੋਸ਼ ਤੈਅ ਕਰਨਾ (ਚਾਰਜ ਫਰੇਮ ਕਰਨਾ)",
      hi: "आरोप विरचन",
    },
    transliteration: "Charge Frame Karna",
    definition: {
      en: "The stage where the court formally states the accusation to which the accused must plead, under BNSS s. 251 in sessions trials and BNSS s. 263 in warrant cases.",
      pa: "ਉਹ ਪੜਾਅ ਜਿੱਥੇ ਅਦਾਲਤ ਰਸਮੀ ਤੌਰ ਤੇ ਉਹ ਦੋਸ਼ ਦੱਸਦੀ ਹੈ ਜਿਸ ਦਾ ਮੁਲਜ਼ਮ ਨੂੰ ਜਵਾਬ ਦੇਣਾ ਹੁੰਦਾ ਹੈ, ਸੈਸ਼ਨ ਟ੍ਰਾਇਲਾਂ ਵਿੱਚ BNSS ਧਾਰਾ 251 ਅਤੇ ਵਾਰੰਟ ਕੇਸਾਂ ਵਿੱਚ BNSS ਧਾਰਾ 263 ਅਧੀਨ.",
      hi: "The stage where the court formally states the accusation to which the accused must plead, under BNSS s. 251 in sessions trials and BNSS s. 263 in warrant cases.",
    },
    statutoryCrossRef: {
      legacyRef: "CrPC ss. 228, 240",
      newRef: "BNSS ss. 251, 263",
      correspondence: "equivalent",
    },
    courtroomUsage: {
      en: "Before charge, confirm supply of police report and documents under BNSS s. 230; after charge, record the plea and the list of prosecution witnesses.",
      pa: "ਦੋਸ਼ ਤੈਅ ਹੋਣ ਤੋਂ ਪਹਿਲਾਂ BNSS ਧਾਰਾ 230 ਅਧੀਨ ਪੁਲਿਸ ਰਿਪੋਰਟ ਅਤੇ ਦਸਤਾਵੇਜ਼ਾਂ ਦੀ ਸਪਲਾਈ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ; ਦੋਸ਼ ਤੋਂ ਬਾਅਦ ਮੁਲਜ਼ਮ ਦਾ ਜਵਾਬ ਅਤੇ ਸਰਕਾਰੀ ਗਵਾਹਾਂ ਦੀ ਸੂਚੀ ਦਰਜ ਕਰੋ.",
      hi: "Before charge, confirm supply of police report and documents under BNSS s. 230; after charge, record the plea and the list of prosecution witnesses.",
    },
  },
  {
    id: "term-commitment-sessions",
    category: "criminal_procedure",
    term: {
      en: "Commitment to Court of Session",
      pa: "ਸੈਸ਼ਨ ਅਦਾਲਤ ਨੂੰ ਸੌਂਪਣਾ (ਕਮਿਟਮੈਂਟ)",
      hi: "सत्र न्यायालय को सुपुर्दगी",
    },
    transliteration: "Commitment",
    definition: {
      en: "Sending a case by the Magistrate to the Court of Session when the offence is triable exclusively by it, under BNSS s. 232.",
      pa: "ਜਦੋਂ ਅਪਰਾਧ ਸਿਰਫ਼ ਸੈਸ਼ਨ ਅਦਾਲਤ ਵੱਲੋਂ ਹੀ ਸੁਣਿਆ ਜਾ ਸਕਦਾ ਹੋਵੇ, ਤਾਂ ਮੈਜਿਸਟ੍ਰੇਟ ਵੱਲੋਂ ਕੇਸ ਸੈਸ਼ਨ ਅਦਾਲਤ ਨੂੰ ਭੇਜਣਾ, BNSS ਧਾਰਾ 232 ਅਧੀਨ.",
      hi: "Sending a case by the Magistrate to the Court of Session when the offence is triable exclusively by it, under BNSS s. 232.",
    },
    statutoryCrossRef: {
      legacyRef: "CrPC s. 209",
      newRef: "BNSS s. 232",
      correspondence: "equivalent",
    },
    courtroomUsage: {
      en: "Track the commitment order, supply of documents and the date fixed before the Sessions Court in Sangrur; local listing practice: PENDING LOCAL VERIFICATION.",
      pa: "ਸੌਂਪਣ ਦਾ ਹੁਕਮ, ਦਸਤਾਵੇਜ਼ਾਂ ਦੀ ਸਪਲਾਈ ਅਤੇ ਸੰਗਰੂਰ ਸੈਸ਼ਨ ਅਦਾਲਤ ਅੱਗੇ ਤੈਅ ਤਾਰੀਖ਼ ਦਾ ਧਿਆਨ ਰੱਖੋ; ਸਥਾਨਕ ਪੇਸ਼ੀ ਪ੍ਰਬੰਧ: PENDING LOCAL VERIFICATION.",
      hi: "Track the commitment order, supply of documents and the date fixed before the Sessions Court in Sangrur; local listing practice: PENDING LOCAL VERIFICATION.",
    },
  },
  {
    id: "term-default-bail",
    category: "criminal_procedure",
    term: {
      en: "Default Bail (Statutory / Indefeasible Bail)",
      pa: "ਡਿਫਾਲਟ ਜ਼ਮਾਨਤ (ਕਾਨੂੰਨੀ ਮਿਆਦ ਪੂਰੀ ਹੋਣ ਉੱਤੇ ਜ਼ਮਾਨਤ)",
      hi: "डिफॉल्ट जमानत",
    },
    transliteration: "Default Zamanat",
    definition: {
      en: "Right to be released on bail when investigation is not completed within the statutory period and the accused is prepared to furnish bail, under the proviso to BNSS s. 187.",
      pa: "ਜਦੋਂ ਜਾਂਚ ਕਾਨੂੰਨੀ ਮਿਆਦ ਅੰਦਰ ਪੂਰੀ ਨਾ ਹੋਵੇ ਅਤੇ ਮੁਲਜ਼ਮ ਜ਼ਮਾਨਤ ਦੇਣ ਲਈ ਤਿਆਰ ਹੋਵੇ, ਤਾਂ ਜ਼ਮਾਨਤ ਉੱਤੇ ਰਿਹਾਈ ਦਾ ਅਧਿਕਾਰ, BNSS ਧਾਰਾ 187 ਦੇ ਪਰੰਤੁਕ ਅਧੀਨ.",
      hi: "Right to be released on bail when investigation is not completed within the statutory period and the accused is prepared to furnish bail, under the proviso to BNSS s. 187.",
    },
    statutoryCrossRef: {
      legacyRef: "CrPC s. 167(2)",
      newRef: "BNSS s. 187",
      correspondence: "equivalent",
    },
    courtroomUsage: {
      en: "Calculate the period from the date of remand, check the date and time of challan filing, and record readiness to furnish bail; verify the period applicable to the offence.",
      pa: "ਰਿਮਾਂਡ ਦੀ ਮਿਤੀ ਤੋਂ ਮਿਆਦ ਗਿਣੋ, ਚਲਾਨ ਦਾਖ਼ਲ ਹੋਣ ਦੀ ਮਿਤੀ ਅਤੇ ਸਮਾਂ ਜਾਂਚੋ, ਅਤੇ ਜ਼ਮਾਨਤ ਦੇਣ ਦੀ ਤਿਆਰੀ ਦਰਜ ਕਰੋ; ਅਪਰਾਧ ਉੱਤੇ ਲਾਗੂ ਮਿਆਦ ਤਸਦੀਕ ਕਰੋ.",
      hi: "Calculate the period from the date of remand, check the date and time of challan filing, and record readiness to furnish bail; verify the period applicable to the offence.",
    },
  },
  {
    id: "term-regular-bail",
    category: "criminal_procedure",
    term: {
      en: "Regular Bail after Arrest",
      pa: "ਗ੍ਰਿਫ਼ਤਾਰੀ ਤੋਂ ਬਾਅਦ ਨਿਯਮਤ ਜ਼ਮਾਨਤ",
      hi: "गिरफ्तारी के बाद नियमित जमानत",
    },
    transliteration: "Niyamit Zamanat",
    definition: {
      en: "Release on bail of a person in custody, considered by a Magistrate under BNSS s. 480 in non-bailable offences or by the High Court or Court of Session under BNSS s. 483.",
      pa: "ਹਿਰਾਸਤ ਵਿੱਚ ਵਿਅਕਤੀ ਨੂੰ ਜ਼ਮਾਨਤ ਉੱਤੇ ਰਿਹਾਅ ਕਰਨਾ, ਜਿਸ ਉੱਤੇ ਗ਼ੈਰ-ਜ਼ਮਾਨਤੀ ਅਪਰਾਧਾਂ ਵਿੱਚ ਮੈਜਿਸਟ੍ਰੇਟ BNSS ਧਾਰਾ 480 ਅਧੀਨ ਜਾਂ ਹਾਈ ਕੋਰਟ ਜਾਂ ਸੈਸ਼ਨ ਅਦਾਲਤ BNSS ਧਾਰਾ 483 ਅਧੀਨ ਵਿਚਾਰ ਕਰਦੀ ਹੈ.",
      hi: "Release on bail of a person in custody, considered by a Magistrate under BNSS s. 480 in non-bailable offences or by the High Court or Court of Session under BNSS s. 483.",
    },
    statutoryCrossRef: {
      legacyRef: "CrPC ss. 437, 439",
      newRef: "BNSS ss. 480, 483",
      correspondence: "equivalent",
    },
    courtroomUsage: {
      en: "Address period of custody, role attributed, stage of investigation and likelihood of tampering; separate the grant from bond acceptance and robkar.",
      pa: "ਹਿਰਾਸਤ ਦੀ ਮਿਆਦ, ਲਾਈ ਗਈ ਭੂਮਿਕਾ, ਜਾਂਚ ਦਾ ਪੜਾਅ ਅਤੇ ਸਬੂਤਾਂ ਨਾਲ ਛੇੜਛਾੜ ਦੀ ਸੰਭਾਵਨਾ ਬਾਰੇ ਦਲੀਲ ਦਿਓ; ਜ਼ਮਾਨਤ ਮਨਜ਼ੂਰੀ ਨੂੰ ਬਾਂਡ ਪ੍ਰਵਾਨਗੀ ਅਤੇ ਰੋਬਕਾਰ ਤੋਂ ਵੱਖ ਰੱਖੋ.",
      hi: "Address period of custody, role attributed, stage of investigation and likelihood of tampering; separate the grant from bond acceptance and robkar.",
    },
  },
  {
    id: "term-examination-in-chief",
    category: "evidence",
    term: {
      en: "Examination-in-Chief",
      pa: "ਮੁੱਖ ਗਵਾਹੀ (ਪਰੀਖਿਆ-ਮੁੱਖ)",
      hi: "मुख्य परीक्षा",
    },
    transliteration: "Mukhya Gawahi",
    definition: {
      en: "Examination of a witness by the party who calls the witness, under BSA s. 142; BSA s. 143 sets the order: examination-in-chief, then cross-examination, then re-examination.",
      pa: "ਗਵਾਹ ਨੂੰ ਪੇਸ਼ ਕਰਨ ਵਾਲੀ ਧਿਰ ਵੱਲੋਂ ਗਵਾਹ ਦੀ ਪੁੱਛਗਿੱਛ, BSA ਧਾਰਾ 142 ਅਧੀਨ; BSA ਧਾਰਾ 143 ਕ੍ਰਮ ਤੈਅ ਕਰਦੀ ਹੈ: ਪਹਿਲਾਂ ਮੁੱਖ ਗਵਾਹੀ, ਫਿਰ ਜਿਰ੍ਹਾ, ਫਿਰ ਮੁੜ-ਪੁੱਛਗਿੱਛ.",
      hi: "Examination of a witness by the party who calls the witness, under BSA s. 142; BSA s. 143 sets the order: examination-in-chief, then cross-examination, then re-examination.",
    },
    statutoryCrossRef: {
      legacyRef: "IEA ss. 137, 138",
      newRef: "BSA ss. 142, 143",
      correspondence: "equivalent",
    },
    courtroomUsage: {
      en: "Check whether the deposition matches the FIR and police statement, and note exhibits proved through the witness.",
      pa: "ਜਾਂਚੋ ਕਿ ਗਵਾਹੀ ਐਫ.ਆਈ.ਆਰ. ਅਤੇ ਪੁਲਿਸ ਬਿਆਨ ਨਾਲ ਮਿਲਦੀ ਹੈ ਜਾਂ ਨਹੀਂ, ਅਤੇ ਗਵਾਹ ਰਾਹੀਂ ਸਾਬਤ ਕੀਤੀਆਂ ਨੁਮਾਇਸ਼ਾਂ ਨੋਟ ਕਰੋ.",
      hi: "Check whether the deposition matches the FIR and police statement, and note exhibits proved through the witness.",
    },
  },
  {
    id: "term-cross-examination",
    category: "evidence",
    term: {
      en: "Cross-Examination (Jirha)",
      pa: "ਜਿਰ੍ਹਾ (ਵਿਰੋਧੀ ਪੱਖ ਦੀ ਪੁੱਛਗਿੱਛ)",
      hi: "प्रतिपरीक्षा (जिरह)",
    },
    transliteration: "Jirha",
    definition: {
      en: "Examination of a witness by the adverse party, under BSA s. 142(2); leading questions are generally permitted in cross-examination under BSA s. 146.",
      pa: "ਵਿਰੋਧੀ ਧਿਰ ਵੱਲੋਂ ਗਵਾਹ ਦੀ ਪੁੱਛਗਿੱਛ, BSA ਧਾਰਾ 142(2) ਅਧੀਨ; BSA ਧਾਰਾ 146 ਅਧੀਨ ਜਿਰ੍ਹਾ ਵਿੱਚ ਆਮ ਤੌਰ ਤੇ ਸੁਝਾਊ ਸਵਾਲਾਂ ਦੀ ਇਜਾਜ਼ਤ ਹੁੰਦੀ ਹੈ.",
      hi: "Examination of a witness by the adverse party, under BSA s. 142(2); leading questions are generally permitted in cross-examination under BSA s. 146.",
    },
    statutoryCrossRef: {
      legacyRef: "IEA ss. 137, 143",
      newRef: "BSA ss. 142, 146",
      correspondence: "equivalent",
    },
    courtroomUsage: {
      en: "Prepare a question plan tied to the record: presence, opportunity to see, contradictions with prior statements, and omissions of material facts.",
      pa: "ਰਿਕਾਰਡ ਨਾਲ ਜੁੜੀ ਸਵਾਲ ਯੋਜਨਾ ਤਿਆਰ ਕਰੋ: ਮੌਜੂਦਗੀ, ਦੇਖਣ ਦਾ ਮੌਕਾ, ਪਿਛਲੇ ਬਿਆਨਾਂ ਨਾਲ ਵਿਰੋਧਾਭਾਸ, ਅਤੇ ਮਹੱਤਵਪੂਰਨ ਤੱਥਾਂ ਦੀਆਂ ਕਮੀਆਂ.",
      hi: "Prepare a question plan tied to the record: presence, opportunity to see, contradictions with prior statements, and omissions of material facts.",
    },
  },
  {
    id: "term-contradiction-prior-statement",
    category: "evidence",
    term: {
      en: "Contradiction with Previous Statement",
      pa: "ਪਿਛਲੇ ਬਿਆਨ ਨਾਲ ਵਿਰੋਧਾਭਾਸ",
      hi: "पूर्व बयान से विरोधाभास",
    },
    transliteration: "Virodhabhaas",
    definition: {
      en: "Use of a previous written statement to contradict a witness, permitted under BSA s. 148 (corresponding to IEA s. 145), after drawing the attention of the witness to the relevant parts.",
      pa: "ਗਵਾਹ ਦਾ ਖੰਡਨ ਕਰਨ ਲਈ ਪਿਛਲੇ ਲਿਖਤੀ ਬਿਆਨ ਦੀ ਵਰਤੋਂ, ਜੋ ਗਵਾਹ ਦਾ ਧਿਆਨ ਸੰਬੰਧਤ ਹਿੱਸਿਆਂ ਵੱਲ ਦਿਵਾਉਣ ਤੋਂ ਬਾਅਦ BSA ਧਾਰਾ 148 (IEA ਧਾਰਾ 145 ਦੇ ਬਰਾਬਰ) ਅਧੀਨ ਮਨਜ਼ੂਰ ਹੈ.",
      hi: "Use of a previous written statement to contradict a witness, permitted under BSA s. 148 (corresponding to IEA s. 145), after drawing the attention of the witness to the relevant parts.",
    },
    statutoryCrossRef: {
      legacyRef: "IEA s. 145",
      newRef: "BSA s. 148",
      correspondence: "equivalent",
    },
    courtroomUsage: {
      en: "Put the exact passage to the witness, have it marked, and prove it through the person who recorded the police statement where required.",
      pa: "ਗਵਾਹ ਨੂੰ ਸਹੀ ਹਿੱਸਾ ਪੜ੍ਹ ਕੇ ਸੁਣਾਓ, ਉਸ ਉੱਤੇ ਨਿਸ਼ਾਨ ਲਗਵਾਓ, ਅਤੇ ਲੋੜ ਪੈਣ ਉੱਤੇ ਪੁਲਿਸ ਬਿਆਨ ਦਰਜ ਕਰਨ ਵਾਲੇ ਰਾਹੀਂ ਉਸ ਨੂੰ ਸਾਬਤ ਕਰੋ.",
      hi: "Put the exact passage to the witness, have it marked, and prove it through the person who recorded the police statement where required.",
    },
  },
  {
    id: "term-hostile-witness",
    category: "evidence",
    term: {
      en: "Witness Cross-Examined by Party Calling (Hostile Witness)",
      pa: "ਪੱਖ ਬਦਲਣ ਵਾਲਾ ਗਵਾਹ (ਮੁੱਕਰਿਆ ਗਵਾਹ)",
      hi: "पक्षद्रोही गवाह",
    },
    transliteration: "Mukkar Gawah",
    definition: {
      en: "Under BSA s. 157, the court may permit the party who calls a witness to put questions that might be put in cross-examination by the adverse party.",
      pa: "BSA ਧਾਰਾ 157 ਅਧੀਨ ਅਦਾਲਤ ਗਵਾਹ ਨੂੰ ਪੇਸ਼ ਕਰਨ ਵਾਲੀ ਧਿਰ ਨੂੰ ਅਜਿਹੇ ਸਵਾਲ ਪੁੱਛਣ ਦੀ ਇਜਾਜ਼ਤ ਦੇ ਸਕਦੀ ਹੈ ਜੋ ਵਿਰੋਧੀ ਧਿਰ ਜਿਰ੍ਹਾ ਵਿੱਚ ਪੁੱਛ ਸਕਦੀ ਹੈ.",
      hi: "Under BSA s. 157, the court may permit the party who calls a witness to put questions that might be put in cross-examination by the adverse party.",
    },
    statutoryCrossRef: {
      legacyRef: "IEA s. 154",
      newRef: "BSA s. 157",
      correspondence: "equivalent",
    },
    courtroomUsage: {
      en: "Seek permission on record before cross-examining your own witness; the evidence of such a witness is not automatically erased and must be assessed as a whole.",
      pa: "ਆਪਣੇ ਗਵਾਹ ਤੋਂ ਜਿਰ੍ਹਾ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਰਿਕਾਰਡ ਉੱਤੇ ਇਜਾਜ਼ਤ ਮੰਗੋ; ਅਜਿਹੇ ਗਵਾਹ ਦੀ ਗਵਾਹੀ ਆਪਣੇ ਆਪ ਮਿਟਦੀ ਨਹੀਂ ਅਤੇ ਉਸ ਦਾ ਮੁਲਾਂਕਣ ਸਮੁੱਚੇ ਤੌਰ ਤੇ ਹੁੰਦਾ ਹੈ.",
      hi: "Seek permission on record before cross-examining your own witness; the evidence of such a witness is not automatically erased and must be assessed as a whole.",
    },
  },
  {
    id: "term-leading-question",
    category: "evidence",
    term: {
      en: "Leading Question",
      pa: "ਸੁਝਾਊ ਸਵਾਲ (ਲੀਡਿੰਗ ਸਵਾਲ)",
      hi: "सूचक प्रश्न",
    },
    transliteration: "Sujhau Sawal",
    definition: {
      en: "A question suggesting the answer which the questioner wishes to receive, regulated by BSA s. 146.",
      pa: "ਅਜਿਹਾ ਸਵਾਲ ਜੋ ਉਹ ਜਵਾਬ ਸੁਝਾਉਂਦਾ ਹੈ ਜੋ ਪੁੱਛਣ ਵਾਲਾ ਚਾਹੁੰਦਾ ਹੈ, ਜਿਸ ਨੂੰ BSA ਧਾਰਾ 146 ਨਿਯਮਤ ਕਰਦੀ ਹੈ.",
      hi: "A question suggesting the answer which the questioner wishes to receive, regulated by BSA s. 146.",
    },
    statutoryCrossRef: {
      legacyRef: "IEA s. 141-143",
      newRef: "BSA s. 146",
      correspondence: "equivalent",
    },
    courtroomUsage: {
      en: "Object when leading questions are put in examination-in-chief on disputed matters, and use them properly in cross-examination.",
      pa: "ਜਦੋਂ ਵਿਵਾਦਤ ਗੱਲਾਂ ਉੱਤੇ ਮੁੱਖ ਗਵਾਹੀ ਵਿੱਚ ਸੁਝਾਊ ਸਵਾਲ ਪੁੱਛੇ ਜਾਣ ਤਾਂ ਇਤਰਾਜ਼ ਕਰੋ, ਅਤੇ ਜਿਰ੍ਹਾ ਵਿੱਚ ਉਨ੍ਹਾਂ ਦੀ ਸਹੀ ਵਰਤੋਂ ਕਰੋ.",
      hi: "Object when leading questions are put in examination-in-chief on disputed matters, and use them properly in cross-examination.",
    },
  },
  {
    id: "term-dying-declaration",
    category: "evidence",
    term: {
      en: "Dying Declaration",
      pa: "ਮਰਨ-ਕਾਲ ਬਿਆਨ",
      hi: "मृत्युकालिक कथन",
    },
    transliteration: "Maran Kaal Bayaan",
    definition: {
      en: "A statement by a person as to the cause of their death or circumstances of the transaction resulting in death, relevant under BSA s. 26(a).",
      pa: "ਕਿਸੇ ਵਿਅਕਤੀ ਵੱਲੋਂ ਆਪਣੀ ਮੌਤ ਦੇ ਕਾਰਨ ਜਾਂ ਮੌਤ ਵੱਲ ਲਿਜਾਣ ਵਾਲੀ ਘਟਨਾ ਦੇ ਹਾਲਾਤ ਬਾਰੇ ਦਿੱਤਾ ਬਿਆਨ, ਜੋ BSA ਧਾਰਾ 26(a) ਅਧੀਨ ਸੰਬੰਧਤ ਹੈ.",
      hi: "A statement by a person as to the cause of their death or circumstances of the transaction resulting in death, relevant under BSA s. 26(a).",
    },
    statutoryCrossRef: {
      legacyRef: "IEA s. 32(1)",
      newRef: "BSA s. 26(a)",
      correspondence: "equivalent",
    },
    courtroomUsage: {
      en: "Check who recorded it, fitness certification, questions asked, and consistency with other evidence.",
      pa: "ਜਾਂਚੋ ਕਿ ਇਹ ਕਿਸ ਨੇ ਦਰਜ ਕੀਤਾ, ਬਿਆਨ ਦੇਣ ਦੀ ਹਾਲਤ ਦੀ ਤਸਦੀਕ, ਪੁੱਛੇ ਗਏ ਸਵਾਲ, ਅਤੇ ਹੋਰ ਸਬੂਤਾਂ ਨਾਲ ਇਕਸਾਰਤਾ.",
      hi: "Check who recorded it, fitness certification, questions asked, and consistency with other evidence.",
    },
  },
  {
    id: "term-confession-police",
    category: "evidence",
    term: {
      en: "Confession to Police Officer",
      pa: "ਪੁਲਿਸ ਅਫ਼ਸਰ ਅੱਗੇ ਇਕਬਾਲ",
      hi: "पुलिस अधिकारी के समक्ष संस्वीकृति",
    },
    transliteration: "Iqbal",
    definition: {
      en: "A confession made to a police officer is not to be proved against the accused; BSA s. 23 also governs statements made in police custody and discovery.",
      pa: "ਪੁਲਿਸ ਅਫ਼ਸਰ ਅੱਗੇ ਕੀਤਾ ਇਕਬਾਲ ਮੁਲਜ਼ਮ ਵਿਰੁੱਧ ਸਾਬਤ ਨਹੀਂ ਕੀਤਾ ਜਾਣਾ; BSA ਧਾਰਾ 23 ਪੁਲਿਸ ਹਿਰਾਸਤ ਵਿੱਚ ਦਿੱਤੇ ਬਿਆਨਾਂ ਅਤੇ ਬਰਾਮਦਗੀ ਬਾਰੇ ਵੀ ਹੈ.",
      hi: "A confession made to a police officer is not to be proved against the accused; BSA s. 23 also governs statements made in police custody and discovery.",
    },
    statutoryCrossRef: {
      legacyRef: "IEA ss. 25-27",
      newRef: "BSA s. 23",
      correspondence: "equivalent",
    },
    courtroomUsage: {
      en: "Separate a confession from the portion of a disclosure that distinctly relates to a fact discovered, and check custody status at the time.",
      pa: "ਇਕਬਾਲ ਨੂੰ ਖੁਲਾਸੇ ਦੇ ਉਸ ਹਿੱਸੇ ਤੋਂ ਵੱਖ ਕਰੋ ਜੋ ਲੱਭੀ ਗਈ ਗੱਲ ਨਾਲ ਸਿੱਧਾ ਸੰਬੰਧ ਰੱਖਦਾ ਹੈ, ਅਤੇ ਉਸ ਵੇਲੇ ਹਿਰਾਸਤ ਦੀ ਸਥਿਤੀ ਜਾਂਚੋ.",
      hi: "Separate a confession from the portion of a disclosure that distinctly relates to a fact discovered, and check custody status at the time.",
    },
  },
  {
    id: "term-burden-of-proof",
    category: "evidence",
    term: {
      en: "Burden of Proof",
      pa: "ਸਬੂਤ ਦਾ ਭਾਰ",
      hi: "सबूत का भार",
    },
    transliteration: "Saboot da Bhaar",
    definition: {
      en: "The obligation to prove a fact; BSA s. 104 places it on the person who wants the court to give judgment on the basis of that fact, and BSA s. 105 explains on whom it lies.",
      pa: "ਕਿਸੇ ਤੱਥ ਨੂੰ ਸਾਬਤ ਕਰਨ ਦੀ ਜ਼ਿੰਮੇਵਾਰੀ; BSA ਧਾਰਾ 104 ਇਹ ਉਸ ਵਿਅਕਤੀ ਉੱਤੇ ਪਾਉਂਦੀ ਹੈ ਜੋ ਉਸ ਤੱਥ ਦੇ ਆਧਾਰ ਉੱਤੇ ਅਦਾਲਤ ਤੋਂ ਨਿਰਣਾ ਚਾਹੁੰਦਾ ਹੈ, ਅਤੇ BSA ਧਾਰਾ 105 ਦੱਸਦੀ ਹੈ ਕਿ ਇਹ ਕਿਸ ਉੱਤੇ ਹੈ.",
      hi: "The obligation to prove a fact; BSA s. 104 places it on the person who wants the court to give judgment on the basis of that fact, and BSA s. 105 explains on whom it lies.",
    },
    statutoryCrossRef: {
      legacyRef: "IEA ss. 101, 102",
      newRef: "BSA ss. 104, 105",
      correspondence: "equivalent",
    },
    courtroomUsage: {
      en: "In prosecution, the burden generally remains on the prosecution; check statutory presumptions that may shift a limited burden.",
      pa: "ਸਰਕਾਰੀ ਪੱਖ ਵਿੱਚ ਸਬੂਤ ਦਾ ਭਾਰ ਆਮ ਤੌਰ ਤੇ ਸਰਕਾਰ ਉੱਤੇ ਰਹਿੰਦਾ ਹੈ; ਉਹ ਕਾਨੂੰਨੀ ਧਾਰਨਾਵਾਂ ਜਾਂਚੋ ਜੋ ਸੀਮਤ ਭਾਰ ਬਦਲ ਸਕਦੀਆਂ ਹਨ.",
      hi: "In prosecution, the burden generally remains on the prosecution; check statutory presumptions that may shift a limited burden.",
    },
  },
  {
    id: "term-examination-of-accused",
    category: "criminal_procedure",
    term: {
      en: "Examination of Accused",
      pa: "ਮੁਲਜ਼ਮ ਦੀ ਪੁੱਛਗਿੱਛ (ਬਿਆਨ)",
      hi: "अभियुक्त का परीक्षण",
    },
    transliteration: "Mulzam da Bayaan",
    definition: {
      en: "Questioning of the accused by the court to enable explanation of circumstances appearing in evidence, under BNSS s. 351; the record is kept under BNSS s. 316.",
      pa: "ਸਬੂਤ ਵਿੱਚ ਸਾਹਮਣੇ ਆਏ ਹਾਲਾਤ ਦੀ ਵਿਆਖਿਆ ਦਾ ਮੌਕਾ ਦੇਣ ਲਈ ਅਦਾਲਤ ਵੱਲੋਂ ਮੁਲਜ਼ਮ ਤੋਂ ਪੁੱਛਗਿੱਛ, BNSS ਧਾਰਾ 351 ਅਧੀਨ; ਰਿਕਾਰਡ BNSS ਧਾਰਾ 316 ਅਧੀਨ ਰੱਖਿਆ ਜਾਂਦਾ ਹੈ.",
      hi: "Questioning of the accused by the court to enable explanation of circumstances appearing in evidence, under BNSS s. 351; the record is kept under BNSS s. 316.",
    },
    statutoryCrossRef: {
      legacyRef: "CrPC s. 313",
      newRef: "BNSS s. 351",
      correspondence: "equivalent",
    },
    courtroomUsage: {
      en: "Check that incriminating circumstances were put to the accused clearly and individually, and review the answers for explanations offered.",
      pa: "ਜਾਂਚੋ ਕਿ ਦੋਸ਼ ਵੱਲ ਇਸ਼ਾਰਾ ਕਰਨ ਵਾਲੇ ਹਾਲਾਤ ਮੁਲਜ਼ਮ ਅੱਗੇ ਸਾਫ਼ ਅਤੇ ਵੱਖ-ਵੱਖ ਰੱਖੇ ਗਏ ਸਨ, ਅਤੇ ਦਿੱਤੀਆਂ ਵਿਆਖਿਆਵਾਂ ਲਈ ਜਵਾਬ ਪੜ੍ਹੋ.",
      hi: "Check that incriminating circumstances were put to the accused clearly and individually, and review the answers for explanations offered.",
    },
  },
  {
    id: "term-defence-evidence",
    category: "criminal_procedure",
    term: {
      en: "Defence Evidence",
      pa: "ਬਚਾਅ ਪੱਖ ਦੀ ਗਵਾਹੀ",
      hi: "बचाव पक्ष का साक्ष्य",
    },
    transliteration: "Bachao Pakkh di Gawahi",
    definition: {
      en: "Evidence produced by the accused in defence, under BNSS s. 266 in sessions trials.",
      pa: "ਮੁਲਜ਼ਮ ਵੱਲੋਂ ਬਚਾਅ ਵਿੱਚ ਪੇਸ਼ ਕੀਤਾ ਸਬੂਤ, ਸੈਸ਼ਨ ਟ੍ਰਾਇਲਾਂ ਵਿੱਚ BNSS ਧਾਰਾ 266 ਅਧੀਨ.",
      hi: "Evidence produced by the accused in defence, under BNSS s. 266 in sessions trials.",
    },
    statutoryCrossRef: {
      legacyRef: "CrPC s. 233",
      newRef: "BNSS s. 266",
      correspondence: "equivalent",
    },
    courtroomUsage: {
      en: "Decide whether defence evidence helps, prepare the witness list, and consider applications to summon records or witnesses.",
      pa: "ਤੈਅ ਕਰੋ ਕਿ ਬਚਾਅ ਪੱਖ ਦੀ ਗਵਾਹੀ ਮਦਦ ਕਰਦੀ ਹੈ ਜਾਂ ਨਹੀਂ, ਗਵਾਹਾਂ ਦੀ ਸੂਚੀ ਤਿਆਰ ਕਰੋ, ਅਤੇ ਰਿਕਾਰਡ ਜਾਂ ਗਵਾਹ ਤਲਬ ਕਰਨ ਦੀਆਂ ਅਰਜ਼ੀਆਂ ਬਾਰੇ ਵਿਚਾਰ ਕਰੋ.",
      hi: "Decide whether defence evidence helps, prepare the witness list, and consider applications to summon records or witnesses.",
    },
  },
  {
    id: "term-plea-bargaining",
    category: "criminal_procedure",
    term: {
      en: "Plea Bargaining",
      pa: "ਪਲੀ ਬਾਰਗੇਨਿੰਗ (ਦੋਸ਼ ਸਵੀਕਾਰ ਸਮਝੌਤਾ)",
      hi: "प्ली बारगेनिंग",
    },
    transliteration: "Plea Bargaining",
    definition: {
      en: "A voluntary application by the accused for plea bargaining, under BNSS s. 290 onwards, available only for eligible offences.",
      pa: "ਮੁਲਜ਼ਮ ਵੱਲੋਂ ਪਲੀ ਬਾਰਗੇਨਿੰਗ ਲਈ ਮਰਜ਼ੀ ਨਾਲ ਦਿੱਤੀ ਅਰਜ਼ੀ, BNSS ਧਾਰਾ 290 ਤੋਂ ਅੱਗੇ ਅਧੀਨ, ਜੋ ਸਿਰਫ਼ ਯੋਗ ਅਪਰਾਧਾਂ ਲਈ ਉਪਲਬਧ ਹੈ.",
      hi: "A voluntary application by the accused for plea bargaining, under BNSS s. 290 onwards, available only for eligible offences.",
    },
    statutoryCrossRef: {
      legacyRef: "CrPC s. 265B",
      newRef: "BNSS s. 290",
      correspondence: "equivalent",
    },
    courtroomUsage: {
      en: "Check eligibility of the offence, voluntariness, and the consequences before advising the client.",
      pa: "ਕਲਾਇੰਟ ਨੂੰ ਸਲਾਹ ਦੇਣ ਤੋਂ ਪਹਿਲਾਂ ਅਪਰਾਧ ਦੀ ਯੋਗਤਾ, ਮਰਜ਼ੀ ਅਤੇ ਨਤੀਜੇ ਜਾਂਚੋ.",
      hi: "Check eligibility of the offence, voluntariness, and the consequences before advising the client.",
    },
  },
  {
    id: "term-compounding",
    category: "criminal_procedure",
    term: {
      en: "Compounding of Offences (Compromise)",
      pa: "ਅਪਰਾਧਾਂ ਦਾ ਰਾਜ਼ੀਨਾਮਾ (ਸਮਝੌਤਾ)",
      hi: "अपराधों का समझौता (राजीनामा)",
    },
    transliteration: "Razinama",
    definition: {
      en: "Settlement of specified offences by the person permitted under BNSS s. 359, which lists compoundable offences and those requiring court permission.",
      pa: "BNSS ਧਾਰਾ 359 ਅਧੀਨ ਇਜਾਜ਼ਤ ਪ੍ਰਾਪਤ ਵਿਅਕਤੀ ਵੱਲੋਂ ਖ਼ਾਸ ਅਪਰਾਧਾਂ ਦਾ ਸਮਝੌਤਾ, ਜੋ ਸਮਝੌਤਾਯੋਗ ਅਪਰਾਧਾਂ ਅਤੇ ਅਦਾਲਤੀ ਇਜਾਜ਼ਤ ਮੰਗਣ ਵਾਲੇ ਅਪਰਾਧਾਂ ਦੀ ਸੂਚੀ ਦਿੰਦੀ ਹੈ.",
      hi: "Settlement of specified offences by the person permitted under BNSS s. 359, which lists compoundable offences and those requiring court permission.",
    },
    statutoryCrossRef: {
      legacyRef: "CrPC s. 320",
      newRef: "BNSS s. 359",
      correspondence: "equivalent",
    },
    courtroomUsage: {
      en: "Check whether each section is compoundable and by whom, and keep the written razinama with signatures of the parties.",
      pa: "ਜਾਂਚੋ ਕਿ ਹਰ ਧਾਰਾ ਸਮਝੌਤਾਯੋਗ ਹੈ ਜਾਂ ਨਹੀਂ ਅਤੇ ਕਿਸ ਵੱਲੋਂ, ਅਤੇ ਧਿਰਾਂ ਦੇ ਦਸਤਖ਼ਤਾਂ ਵਾਲਾ ਲਿਖਤੀ ਰਾਜ਼ੀਨਾਮਾ ਸੰਭਾਲੋ.",
      hi: "Check whether each section is compoundable and by whom, and keep the written razinama with signatures of the parties.",
    },
  },
  {
    id: "term-appeal-conviction",
    category: "criminal_procedure",
    term: {
      en: "Appeal against Conviction",
      pa: "ਦੋਸ਼-ਸਿੱਧੀ ਵਿਰੁੱਧ ਅਪੀਲ",
      hi: "दोषसिद्धि के विरुद्ध अपील",
    },
    transliteration: "Appeal",
    definition: {
      en: "A statutory appeal by a convicted person under BNSS s. 415, subject to the limits in BNSS s. 416 where the accused pleaded guilty.",
      pa: "BNSS ਧਾਰਾ 415 ਅਧੀਨ ਦੋਸ਼ੀ ਠਹਿਰਾਏ ਵਿਅਕਤੀ ਵੱਲੋਂ ਕਾਨੂੰਨੀ ਅਪੀਲ, ਜੋ ਉਸ ਸਥਿਤੀ ਵਿੱਚ BNSS ਧਾਰਾ 416 ਦੀਆਂ ਸੀਮਾਵਾਂ ਦੇ ਅਧੀਨ ਹੈ ਜਿੱਥੇ ਮੁਲਜ਼ਮ ਨੇ ਦੋਸ਼ ਮੰਨਿਆ ਹੋਵੇ.",
      hi: "A statutory appeal by a convicted person under BNSS s. 415, subject to the limits in BNSS s. 416 where the accused pleaded guilty.",
    },
    statutoryCrossRef: {
      legacyRef: "CrPC ss. 374, 375",
      newRef: "BNSS ss. 415, 416",
      correspondence: "equivalent",
    },
    courtroomUsage: {
      en: "Obtain certified copies of judgment and depositions, compute limitation, and consider suspension of sentence under BNSS s. 430.",
      pa: "ਫ਼ੈਸਲੇ ਅਤੇ ਗਵਾਹੀਆਂ ਦੀਆਂ ਤਸਦੀਕਸ਼ੁਦਾ ਨਕਲਾਂ ਲਓ, ਮਿਆਦ ਗਿਣੋ, ਅਤੇ BNSS ਧਾਰਾ 430 ਅਧੀਨ ਸਜ਼ਾ ਮੁਲਤਵੀ ਕਰਨ ਬਾਰੇ ਵਿਚਾਰ ਕਰੋ.",
      hi: "Obtain certified copies of judgment and depositions, compute limitation, and consider suspension of sentence under BNSS s. 430.",
    },
  },
  {
    id: "term-suspension-sentence",
    category: "criminal_procedure",
    term: {
      en: "Suspension of Sentence pending Appeal",
      pa: "ਅਪੀਲ ਦੌਰਾਨ ਸਜ਼ਾ ਮੁਲਤਵੀ ਕਰਨਾ",
      hi: "अपील लंबित रहने तक सजा का निलंबन",
    },
    transliteration: "Saza Multavi",
    definition: {
      en: "Power of the appellate court to suspend the execution of sentence pending appeal and release the appellant on bail, under BNSS s. 430.",
      pa: "ਅਪੀਲੀ ਅਦਾਲਤ ਦਾ ਅਧਿਕਾਰ ਕਿ ਅਪੀਲ ਦੌਰਾਨ ਸਜ਼ਾ ਉੱਤੇ ਅਮਲ ਮੁਲਤਵੀ ਕਰੇ ਅਤੇ ਅਪੀਲਕਰਤਾ ਨੂੰ ਜ਼ਮਾਨਤ ਉੱਤੇ ਰਿਹਾਅ ਕਰੇ, BNSS ਧਾਰਾ 430 ਅਧੀਨ.",
      hi: "Power of the appellate court to suspend the execution of sentence pending appeal and release the appellant on bail, under BNSS s. 430.",
    },
    statutoryCrossRef: {
      legacyRef: "CrPC s. 389",
      newRef: "BNSS s. 430",
      correspondence: "equivalent",
    },
    courtroomUsage: {
      en: "Address the length of sentence, period already undergone, arguable grounds and readiness to furnish bail.",
      pa: "ਸਜ਼ਾ ਦੀ ਮਿਆਦ, ਪਹਿਲਾਂ ਹੀ ਭੁਗਤੀ ਮਿਆਦ, ਬਹਿਸਯੋਗ ਆਧਾਰ ਅਤੇ ਜ਼ਮਾਨਤ ਦੇਣ ਦੀ ਤਿਆਰੀ ਬਾਰੇ ਦਲੀਲ ਦਿਓ.",
      hi: "Address the length of sentence, period already undergone, arguable grounds and readiness to furnish bail.",
    },
  },
  {
    id: "term-revision",
    category: "criminal_procedure",
    term: {
      en: "Criminal Revision",
      pa: "ਫ਼ੌਜਦਾਰੀ ਨਿਗਰਾਨੀ (ਰਿਵੀਜ਼ਨ)",
      hi: "आपराधिक पुनरीक्षण (रिवीजन)",
    },
    transliteration: "Nigrani",
    definition: {
      en: "Supervisory jurisdiction to examine correctness, legality or propriety of findings and orders, with records called for under BNSS s. 438 and powers under BNSS s. 442.",
      pa: "ਨਤੀਜਿਆਂ ਅਤੇ ਹੁਕਮਾਂ ਦੀ ਸ਼ੁੱਧਤਾ, ਕਾਨੂੰਨੀਅਤ ਜਾਂ ਉਚਿਤਤਾ ਦੀ ਜਾਂਚ ਲਈ ਨਿਗਰਾਨੀ ਅਧਿਕਾਰ, ਜਿਸ ਵਿੱਚ BNSS ਧਾਰਾ 438 ਅਧੀਨ ਰਿਕਾਰਡ ਮੰਗਵਾਏ ਜਾਂਦੇ ਹਨ ਅਤੇ ਅਧਿਕਾਰ BNSS ਧਾਰਾ 442 ਅਧੀਨ ਹਨ.",
      hi: "Supervisory jurisdiction to examine correctness, legality or propriety of findings and orders, with records called for under BNSS s. 438 and powers under BNSS s. 442.",
    },
    statutoryCrossRef: {
      legacyRef: "CrPC ss. 397, 401",
      newRef: "BNSS ss. 438, 442",
      correspondence: "equivalent",
    },
    courtroomUsage: {
      en: "Check that the impugned order is not interlocutory where revision is barred, and attach certified copies.",
      pa: "ਜਾਂਚੋ ਕਿ ਚੁਣੌਤੀ ਦਿੱਤਾ ਹੁਕਮ ਵਿਚਕਾਰਲਾ ਹੁਕਮ ਤਾਂ ਨਹੀਂ ਜਿੱਥੇ ਨਿਗਰਾਨੀ ਵਰਜਿਤ ਹੈ, ਅਤੇ ਤਸਦੀਕਸ਼ੁਦਾ ਨਕਲਾਂ ਨੱਥੀ ਕਰੋ.",
      hi: "Check that the impugned order is not interlocutory where revision is barred, and attach certified copies.",
    },
  },
  {
    id: "term-inherent-powers",
    category: "criminal_procedure",
    term: {
      en: "Inherent Powers of High Court (Quashing)",
      pa: "ਹਾਈ ਕੋਰਟ ਦੇ ਅੰਤਰਨਿਹਿਤ ਅਧਿਕਾਰ (ਰੱਦ ਕਰਨਾ)",
      hi: "उच्च न्यायालय की अंतर्निहित शक्तियाँ",
    },
    transliteration: "Antarnihit Adhikar",
    definition: {
      en: "Saving of the inherent powers of the High Court to give effect to orders, prevent abuse of process or secure the ends of justice, under BNSS s. 528.",
      pa: "ਹੁਕਮਾਂ ਨੂੰ ਲਾਗੂ ਕਰਨ, ਪ੍ਰਕਿਰਿਆ ਦੀ ਦੁਰਵਰਤੋਂ ਰੋਕਣ ਜਾਂ ਨਿਆਂ ਦੇ ਉਦੇਸ਼ ਪੂਰੇ ਕਰਨ ਲਈ ਹਾਈ ਕੋਰਟ ਦੇ ਅੰਤਰਨਿਹਿਤ ਅਧਿਕਾਰਾਂ ਦੀ ਸੁਰੱਖਿਆ, BNSS ਧਾਰਾ 528 ਅਧੀਨ.",
      hi: "Saving of the inherent powers of the High Court to give effect to orders, prevent abuse of process or secure the ends of justice, under BNSS s. 528.",
    },
    statutoryCrossRef: {
      legacyRef: "CrPC s. 482",
      newRef: "BNSS s. 528",
      correspondence: "equivalent",
    },
    courtroomUsage: {
      en: "Use sparingly and only where no specific remedy applies; attach the FIR, translated copy and status of investigation or trial.",
      pa: "ਘੱਟ ਵਰਤੋਂ ਕਰੋ ਅਤੇ ਸਿਰਫ਼ ਉੱਥੇ ਜਿੱਥੇ ਕੋਈ ਖ਼ਾਸ ਉਪਾਅ ਲਾਗੂ ਨਾ ਹੋਵੇ; ਐਫ.ਆਈ.ਆਰ., ਅਨੁਵਾਦਿਤ ਨਕਲ ਅਤੇ ਜਾਂਚ ਜਾਂ ਟ੍ਰਾਇਲ ਦੀ ਸਥਿਤੀ ਨੱਥੀ ਕਰੋ.",
      hi: "Use sparingly and only where no specific remedy applies; attach the FIR, translated copy and status of investigation or trial.",
    },
  },
  {
    id: "term-pardon-accomplice",
    category: "criminal_procedure",
    term: {
      en: "Tender of Pardon to Accomplice",
      pa: "ਸਾਥੀ ਮੁਲਜ਼ਮ ਨੂੰ ਮੁਆਫ਼ੀ ਦੀ ਪੇਸ਼ਕਸ਼",
      hi: "सह-अभियुक्त को क्षमादान",
    },
    transliteration: "Muafi di Peshkash",
    definition: {
      en: "Conditional pardon tendered to an accomplice to obtain evidence, under BNSS s. 343, with consequences for breach under BNSS s. 345.",
      pa: "ਸਬੂਤ ਪ੍ਰਾਪਤ ਕਰਨ ਲਈ ਸਾਥੀ ਮੁਲਜ਼ਮ ਨੂੰ ਸ਼ਰਤਾਂ ਸਮੇਤ ਦਿੱਤੀ ਮੁਆਫ਼ੀ, BNSS ਧਾਰਾ 343 ਅਧੀਨ, ਅਤੇ ਸ਼ਰਤ ਤੋੜਨ ਦੇ ਨਤੀਜੇ BNSS ਧਾਰਾ 345 ਅਧੀਨ.",
      hi: "Conditional pardon tendered to an accomplice to obtain evidence, under BNSS s. 343, with consequences for breach under BNSS s. 345.",
    },
    statutoryCrossRef: {
      legacyRef: "CrPC ss. 306, 308",
      newRef: "BNSS ss. 343, 345",
      correspondence: "equivalent",
    },
    courtroomUsage: {
      en: "Check the order granting pardon, compliance with conditions, and corroboration of approver testimony.",
      pa: "ਮੁਆਫ਼ੀ ਦੇਣ ਵਾਲਾ ਹੁਕਮ, ਸ਼ਰਤਾਂ ਦੀ ਪਾਲਣਾ, ਅਤੇ ਮੁਆਫ਼ੀ ਪ੍ਰਾਪਤ ਗਵਾਹ ਦੀ ਗਵਾਹੀ ਦੀ ਪੁਸ਼ਟੀ ਜਾਂਚੋ.",
      hi: "Check the order granting pardon, compliance with conditions, and corroboration of approver testimony.",
    },
  },
];

export interface TerminologyLookupInput {
  query?: string;
  category?: GlossaryCategory | 'all';
  correspondence?: StatutoryCorrespondenceCategory | 'all';
  language?: AdvancedTutorLanguage;
}

export interface TerminologyLookupResult {
  ok: true;
  totalCount: number;
  entries: AdvancedGlossaryEntry[];
  policy: typeof ADVANCED_LEGAL_TUTOR_POLICY;
}

export function lookupLegalTerminology(
  input: TerminologyLookupInput = {}
): TerminologyLookupResult {
  const q = (input.query ?? '').trim().toLowerCase();
  const category = input.category ?? 'all';
  const correspondence = input.correspondence ?? 'all';

  const entries = ADVANCED_LEGAL_GLOSSARY.filter((entry) => {
    if (category !== 'all' && entry.category !== category) return false;
    if (correspondence !== 'all' && entry.statutoryCrossRef.correspondence !== correspondence) {
      return false;
    }
    if (!q) return true;
    const haystack = [
      entry.term.en,
      entry.term.pa,
      entry.term.hi,
      entry.transliteration,
      entry.definition.en,
      entry.statutoryCrossRef.legacyRef,
      entry.statutoryCrossRef.newRef,
      entry.statutoryCrossRef.correspondence,
    ]
      .join(' ')
      .toLowerCase();
    const tokens = q.split(/\s+/).filter(Boolean);
    return tokens.every((tok) => haystack.includes(tok));
  });

  return {
    ok: true,
    totalCount: entries.length,
    entries,
    policy: ADVANCED_LEGAL_TUTOR_POLICY,
  };
}

/* -------------------------------------------------------------------------- */
/* 2. Deterministic Evidence-Gated Citation & Section Verifier                */
/* -------------------------------------------------------------------------- */

export interface FourPartCheckItem {
  pillar: 1 | 2 | 3 | 4;
  title: LocalizedField;
  passed: boolean;
  note: string;
}

export interface VerifiedStatutoryMatch {
  mappingId: string;
  axis: StatutoryMappingRecord['axis'];
  correspondence: StatutoryCorrespondenceCategory;
  correspondenceBadge: LocalizedField;
  title: LocalizedField;
  legacyProvisions: string[];
  newProvisions: string[];
  substantiveChange: LocalizedField;
  transitionalProvision: LocalizedField;
  editorialStage: StatutoryMappingRecord['editorialStage'];
  verificationStatus: StatutoryMappingRecord['verificationStatus'];
  sourceReferences: StatutoryMappingRecord['sourceReferences'];
}

export interface VerifiedPrecedentMatch {
  id: string;
  relationshipType: EvidenceBackedPrecedentLink['relationshipType'];
  sourceCaseId: string;
  targetCaseId: string;
  note: string;
  evidenceUrl: string;
  evidenceParagraphs: string;
  treatmentClassification:
    | 'positively_verified_with_evidence'
    | 'no_negative_treatment_found'
    | 'distinguished'
    | 'doubted'
    | 'overruled_in_part'
    | 'unverified_pending_4_part_check';
}

export interface VerifySectionOrCitationResult {
  ok: true;
  query: string;
  filingReady: false;
  notLegalAdvice: true;
  goodLawAllowed: false;
  officialDomainUrlAloneVerifies: false;
  treatmentClassification:
    | 'positively_verified_with_evidence'
    | 'no_negative_treatment_found'
    | 'distinguished'
    | 'doubted'
    | 'overruled_in_part'
    | 'unverified_pending_4_part_check';
  statutoryMatches: VerifiedStatutoryMatch[];
  precedentMatches: VerifiedPrecedentMatch[];
  fourPartChecklist: FourPartCheckItem[];
  officialUrlCheck: {
    url: string;
    isOfficialDomain: boolean;
    verifiesClaimAlone: false;
    warning: string;
  } | null;
  advocateWarning: LocalizedField;
}

function normalizeSectionQuery(raw: string): string {
  return raw
    .trim()
    .replace(/section|sec\.?|s\.?/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function verifySectionOrCitation(input: {
  query: string;
  officialUrl?: string;
  language?: AdvancedTutorLanguage;
}): VerifySectionOrCitationResult {
  const rawQuery = (input.query ?? '').trim();
  const normalized = normalizeSectionQuery(rawQuery);
  const tokens = normalized.toLowerCase().split(/\s+/).filter(Boolean);

  // 1. Match against Phase 41 STATUTORY_MAPPINGS
  const directSearch = searchStatutoryMappings({ query: normalized, direction: 'both' });
  const fallbackSearch =
    directSearch.length > 0
      ? directSearch
      : STATUTORY_MAPPINGS.filter((rec) => {
          const allText = [
            rec.id,
            rec.title.en,
            rec.title.pa,
            rec.title.hi,
            ...rec.legacyProvisions.map((p) => `${p.statute} ${p.section} ${p.label}`),
            ...rec.newProvisions.map((p) => `${p.statute} ${p.section} ${p.label}`),
          ]
            .join(' ')
            .toLowerCase();
          return tokens.length > 0 && tokens.every((t) => allText.includes(t));
        });

  const statutoryMatches: VerifiedStatutoryMatch[] = fallbackSearch.map((rec) => ({
    mappingId: rec.id,
    axis: rec.axis,
    correspondence: rec.correspondence,
    correspondenceBadge: CORRESPONDENCE_BADGE_LABELS[rec.correspondence],
    title: rec.title,
    legacyProvisions: rec.legacyProvisions.map((p) => `${p.statute.replace(/_\d+$/, '')} s. ${p.section}`),
    newProvisions: rec.newProvisions.map((p) => `${p.statute.replace(/_\d+$/, '')} s. ${p.section}`),
    substantiveChange: rec.substantiveChange,
    transitionalProvision: rec.transitionalProvision,
    editorialStage: rec.editorialStage,
    verificationStatus: rec.verificationStatus,
    sourceReferences: rec.sourceReferences,
  }));

  // 2. Match against Phase 43 Precedent Intelligence dataset
  const precQueryRes = queryPrecedentIntelligence({});
  const precedentLinks = PRECEDENT_RELATIONSHIP_GRAPH.filter((link) => {
    if (!rawQuery) return false;
    const hay = [
      link.id,
      link.citingCaseId,
      link.targetCaseId,
      link.paragraphOrExcerptRef,
      link.summaryNote.en,
      link.sourceReference,
      link.relationshipType,
    ]
      .join(' ')
      .toLowerCase();
    return tokens.some((t) => t.length >= 2 && hay.includes(t));
  });

  const precedentMatches: VerifiedPrecedentMatch[] = precedentLinks.map((link) => {
    const check = validatePrecedentTreatment({
      status: link.relationshipType,
      evidenceCount: 1,
      verification: link.fourPartVerification,
    });
    const safeClassification: VerifiedPrecedentMatch['treatmentClassification'] =
      link.relationshipType === 'positively_verified_with_evidence' && check.isPositivelyVerified
        ? 'positively_verified_with_evidence'
        : link.relationshipType === 'distinguished'
          ? 'distinguished'
          : link.relationshipType === 'doubted'
            ? 'doubted'
            : link.relationshipType === 'overruled_in_part'
              ? 'overruled_in_part'
              : 'unverified_pending_4_part_check';

    return {
      id: link.id,
      relationshipType: link.relationshipType,
      sourceCaseId: link.citingCaseId,
      targetCaseId: link.targetCaseId,
      note: link.summaryNote.en,
      evidenceUrl: link.sourceReference,
      evidenceParagraphs: link.paragraphOrExcerptRef,
      treatmentClassification: safeClassification,
    };
  });

  // 3. Official URL check (official domain URL alone NEVER verifies a legal claim)
  const officialUrlCheck =
    input.officialUrl && input.officialUrl.trim().length > 0
      ? {
          url: input.officialUrl.trim(),
          isOfficialDomain: isOfficialLegalDomainUrl(input.officialUrl.trim()),
          verifiesClaimAlone: false as const,
          warning: isOfficialLegalDomainUrl(input.officialUrl.trim())
            ? 'Official domain recognized, but an official-domain URL alone does NOT verify a legal claim. Complete all 4 verification pillars (official record, case identity, relevant paragraphs, subsequent treatment).'
            : 'Non-official or unrecognized domain. Verify against official IndiaCode, eCourts, Supreme Court, or Punjab & Haryana High Court records.',
        }
      : null;

  // 4. Compute 4-part verification checklist
  const firstStat = fallbackSearch[0];
  const fourPartEval = validateFourPartVerification(firstStat?.verification);
  const hasOfficialSource =
    (firstStat?.sourceReferences.length ?? 0) > 0 &&
    firstStat.sourceReferences.some((r) => isOfficialLegalDomainUrl(r.url));
  const hasCaseOrProvisionIdentity = statutoryMatches.length > 0 || precQueryRes.chains.length > 0;
  const hasParagraphs =
    precedentMatches.some((p) => p.evidenceParagraphs.trim().length > 0) ||
    Boolean(firstStat?.verification?.relevantParagraphsVerified);
  const hasSubsequentTreatment =
    precedentMatches.length > 0 || Boolean(firstStat?.verification?.subsequentTreatmentChecked);

  const fourPartChecklist: FourPartCheckItem[] = [
    {
      pillar: 1,
      title: {
        en: '1. Official Document / Source Record',
        pa: '1. ਅਧਿਕਾਰਤ ਦਸਤਾਵੇਜ਼ / ਸਰੋਤ ਰਿਕਾਰਡ',
        hi: '1. अधिकृत दस्तावेज़ / स्रोत अभिलेख',
      },
      passed: hasOfficialSource,
      note: hasOfficialSource
        ? 'Official gazette/IndiaCode source reference present; URL alone does not verify the proposition.'
        : 'Pending official gazette or certified court copy reference.',
    },
    {
      pillar: 2,
      title: {
        en: '2. Case / Provision Identity',
        pa: '2. ਕੇਸ / ਧਾਰਾ ਦੀ ਪਛਾਣ',
        hi: '2. वाद / धारा की पहचान',
      },
      passed: hasCaseOrProvisionIdentity,
      note: hasCaseOrProvisionIdentity
        ? `Matched ${statutoryMatches.length} statutory mapping(s) and ${precedentMatches.length} precedent link(s).`
        : 'No matching provision or case identity found in local verified dataset.',
    },
    {
      pillar: 3,
      title: {
        en: '3. Relevant Paragraphs Verified',
        pa: '3. ਸਬੰਧਤ ਪੈਰ੍ਹਿਆਂ ਦੀ ਪੁਸ਼ਟੀ',
        hi: '3. प्रासंगिक अनुच्छेदों का सत्यापन',
      },
      passed: hasParagraphs,
      note: hasParagraphs
        ? 'Paragraph/clause references recorded; advocate must read full judgment/statute text.'
        : 'Relevant paragraphs not yet verified (pillar 3 incomplete).',
    },
    {
      pillar: 4,
      title: {
        en: '4. Subsequent Treatment Checked (Never Assumed good_law)',
        pa: '4. ਬਾਅਦ ਦੇ ਫ਼ੈਸਲਿਆਂ ਦੀ ਸਥਿਤੀ (ਕਦੇ ਵੀ good_law ਨਹੀਂ ਮੰਨਿਆ ਜਾਂਦਾ)',
        hi: '4. पश्चातवर्ती निर्णय-स्थिति (कभी good_law नहीं माना जाता)',
      },
      passed: hasSubsequentTreatment && fourPartEval.ok,
      note:
        precedentMatches.length > 0
          ? 'Evidence-backed treatment links surfaced; absence of negative treatment is never classified as good_law.'
          : 'Subsequent treatment pending independent citator/bench check — never assume good_law.',
    },
  ];

  const treatmentClassification: VerifySectionOrCitationResult['treatmentClassification'] =
    precedentMatches.length > 0
      ? precedentMatches[0].treatmentClassification
      : statutoryMatches.length > 0
        ? 'no_negative_treatment_found'
        : 'unverified_pending_4_part_check';

  return {
    ok: true,
    query: rawQuery,
    filingReady: false,
    notLegalAdvice: true,
    goodLawAllowed: false,
    officialDomainUrlAloneVerifies: false,
    treatmentClassification,
    statutoryMatches,
    precedentMatches,
    fourPartChecklist,
    officialUrlCheck,
    advocateWarning: {
      en: 'An official-domain URL alone never verifies a legal claim, and absent negative treatment is NEVER classified as good_law. Confirm commencement date (1 July 2024 transitional rule) and latest P&H High Court / Supreme Court rulings before citing.',
      pa: 'ਕੇਵਲ ਅਧਿਕਾਰਤ ਵੈੱਬਸਾਈਟ ਲਿੰਕ ਨਾਲ ਕੋਈ ਕਾਨੂੰਨੀ ਦਾਅਵਾ ਸਾਬਤ ਨਹੀਂ ਹੁੰਦਾ ਅਤੇ ਨਕਾਰਾਤਮਕ ਫ਼ੈਸਲੇ ਦੀ ਗੈਰ-ਮੌਜੂਦਗੀ ਨੂੰ ਕਦੇ good_law ਨਹੀਂ ਮੰਨਿਆ ਜਾਂਦਾ।',
      hi: 'केवल अधिकृत डोमेन URL से कोई विधिक दावा सत्यापित नहीं होता, और नकारात्मक निर्णय के अभाव को कभी good_law नहीं माना जाता।',
    },
  };
}

/* -------------------------------------------------------------------------- */
/* 3. Deterministic Socratic Criminal-Law Tutor (Zero Paid/External AI)       */
/* -------------------------------------------------------------------------- */

export interface SocraticStepOption {
  id: string;
  label: LocalizedField;
  isRecommended: boolean;
  score: number;
  rubricFeedback: LocalizedField;
}

export interface SocraticDrillStep {
  stepIndex: number;
  prompt: LocalizedField;
  socraticProbe: LocalizedField;
  options: SocraticStepOption[];
  statutoryCrossLinks: string[];
  precedentCrossLinks: string[];
}

export interface AdvancedSocraticDrill {
  id: string;
  courtForum: string;
  demoNotice: string;
  title: LocalizedField;
  factPattern: LocalizedField;
  primaryStatutes: string[];
  correspondence: StatutoryCorrespondenceCategory;
  steps: SocraticDrillStep[];
}

export const ADVANCED_SOCRATIC_DRILLS: readonly AdvancedSocraticDrill[] = [
  {
    id: 'sangrur-anticipatory-bail-bnss-482',
    courtForum: 'Court of Sessions, Sangrur (Synthetic Training Scenario)',
    demoNotice: 'SYNTHETIC DEMO FACT PATTERN — NOT A REAL CLIENT CASE',
    title: {
      en: 'Sangrur Sessions: Anticipatory Bail under BNSS s. 482 vs CrPC s. 438',
      pa: 'ਸੰਗਰੂਰ ਸੈਸ਼ਨਜ਼: BNSS ਧਾਰਾ 482 ਬਨਾਮ CrPC ਧਾਰਾ 438 ਹੇਠ ਪੇਸ਼ਗੀ ਜ਼ਮਾਨਤ',
      hi: 'संगरूर सत्र न्यायालय: BNSS धारा 482 बनाम CrPC धारा 438 में अग्रिम जमानत',
    },
    factPattern: {
      en: 'Fictional FIR dated 14 August 2024 at PS City Sangrur alleges BNS s. 318(4) (cheating) arising from an agricultural machinery supply dispute. Applicant has no prior criminal antecedents and all invoices are already seized by police.',
      pa: 'ਕਾਲਪਨਿਕ ਐਫ.ਆਈ.ਆਰ. ਮਿਤੀ 14 ਅਗਸਤ 2024 ਥਾਣਾ ਸਿਟੀ ਸੰਗਰੂਰ ਵਿੱਚ ਖੇਤੀਬਾੜੀ ਮਸ਼ੀਨਰੀ ਦੇ ਲੈਣ-ਦੇਣ ਸਬੰਧੀ BNS ਧਾਰਾ 318(4) ਦਰਜ ਹੈ। ਅਰਜ਼ੀਕਰਤਾ ਦਾ ਕੋਈ ਪੁਰਾਣਾ ਅਪਰਾਧਿਕ ਰਿਕਾਰਡ ਨਹੀਂ ਹੈ ਅਤੇ ਸਾਰੇ ਬਿੱਲ ਪੁਲਿਸ ਕੋਲ ਹਨ।',
      hi: 'काल्पनिक एफ.आई.आर. दिनांक 14 अगस्त 2024 थाना सिटी संगरूर में कृषि मशीनरी आपूर्ति विवाद में BNS धारा 318(4) दर्ज है। आवेदक का कोई पूर्व आपराधिक इतिहास नहीं है और सभी बिल पुलिस के कब्जे में हैं।',
    },
    primaryStatutes: ['BNSS s. 482 (equivalent to CrPC s. 438)', 'BNS s. 318(4) (partial correspondence to IPC s. 420)'],
    correspondence: 'equivalent',
    steps: [
      {
        stepIndex: 0,
        prompt: {
          en: 'Step 1 (Jurisdiction & Governing Code): The FIR was registered on 14 August 2024. Which procedural provision governs this pre-arrest bail application before the Sessions Judge, Sangrur?',
          pa: 'ਪੜਾਅ 1 (ਅਧਿਕਾਰ-ਖੇਤਰ ਅਤੇ ਕਾਨੂੰਨ): FIR 14 ਅਗਸਤ 2024 ਨੂੰ ਦਰਜ ਹੋਈ ਹੈ। ਸੈਸ਼ਨ ਜੱਜ, ਸੰਗਰੂਰ ਸਾਹਮਣੇ ਪੇਸ਼ਗੀ ਜ਼ਮਾਨਤ ਲਈ ਕਿਹੜੀ ਧਾਰਾ ਲਾਗੂ ਹੋਵੇਗੀ?',
          hi: 'चरण 1 (अधिकारिता एवं संहिता): FIR 14 अगस्त 2024 को दर्ज हुई है। सत्र न्यायाधीश, संगरूर के समक्ष अग्रिम जमानत हेतु कौन-सी धारा लागू होगी?',
        },
        socraticProbe: {
          en: 'Why does the 1 July 2024 commencement date matter, and how does custodial interrogation necessity shape your opening submission?',
          pa: '1 ਜੁਲਾਈ 2024 ਦੀ ਲਾਗੂ ਮਿਤੀ ਕਿਉਂ ਮਹੱਤਵਪੂਰਨ ਹੈ, ਅਤੇ ਹਿਰਾਸਤੀ ਪੁੱਛਗਿੱਛ ਦੀ ਲੋੜ ਨਾ ਹੋਣਾ ਤੁਹਾਡੀ ਬਹਿਸ ਨੂੰ ਕਿਵੇਂ ਮਜ਼ਬੂਤ ਕਰਦਾ ਹੈ?',
          hi: '1 जुलाई 2024 की प्रवर्तन तिथि क्यों महत्वपूर्ण है, और अभिरक्षा पूछताछ की अनावश्यकता आपके तर्क को कैसे सुदृढ़ करती है?',
        },
        options: [
          {
            id: 's1-opt-bnss-482-custodial',
            label: {
              en: 'Invoke BNSS s. 482 (equivalent to CrPC s. 438) since FIR is post-1 July 2024; emphasize documentary dispute & zero custodial interrogation necessity.',
              pa: '1 ਜੁਲਾਈ 2024 ਤੋਂ ਬਾਅਦ ਦੀ FIR ਹੋਣ ਕਾਰਨ BNSS ਧਾਰਾ 482 (CrPC 438 ਦੇ ਸਮਾਨ) ਲਾਗੂ ਕਰੋ ਅਤੇ ਦਸਤਾਵੇਜ਼ੀ ਵਿਵਾਦ ਤੇ ਹਿਰਾਸਤੀ ਪੁੱਛਗਿੱਛ ਦੀ ਲੋੜ ਨਾ ਹੋਣ ਤੇ ਜ਼ੋਰ ਦਿਓ।',
              hi: '1 जुलाई 2024 के पश्चात FIR होने से BNSS धारा 482 (CrPC 438 समतुल्य) लागू करें तथा दस्तावेज़ी विवाद व अभिरक्षा पूछताछ की अनावश्यकता पर बल दें।',
            },
            isRecommended: true,
            score: 100,
            rubricFeedback: {
              en: 'Strong foundation: Post-1 July 2024 FIRs follow BNSS s. 482 (equivalent correspondence to CrPC s. 438). Highlighting already-seized documentary records directly answers custodial necessity.',
              pa: 'ਮਜ਼ਬੂਤ ਦਲੀਲ: 1 ਜੁਲਾਈ 2024 ਤੋਂ ਬਾਅਦ ਦੀਆਂ FIR ਲਈ BNSS ਧਾਰਾ 482 ਲਾਗੂ ਹੁੰਦੀ ਹੈ ਅਤੇ ਜ਼ਬਤ ਦਸਤਾਵੇਜ਼ ਹਿਰਾਸਤੀ ਪੁੱਛਗਿੱਛ ਦੀ ਲੋੜ ਨੂੰ ਘਟਾਉਂਦੇ ਹਨ।',
              hi: 'सुदृढ़ आधार: 1 जुलाई 2024 के बाद की FIR में BNSS धारा 482 लागू होती है और पहले से जब्त अभिलेख अभिरक्षा पूछताछ की आवश्यकता का खंडन करते हैं।',
            },
          },
          {
            id: 's1-opt-crpc-only',
            label: {
              en: 'File exclusively under CrPC s. 438 without citing BNSS s. 482 because legacy practice is familiar.',
              pa: 'ਪੁਰਾਣੀ ਆਦਤ ਕਾਰਨ BNSS ਧਾਰਾ 482 ਦਾ ਜ਼ਿਕਰ ਕੀਤੇ ਬਿਨਾਂ ਕੇਵਲ CrPC ਧਾਰਾ 438 ਹੇਠ ਅਰਜ਼ੀ ਦਾਇਰ ਕਰੋ।',
              hi: 'पूर्व अभ्यास के कारण BNSS धारा 482 का उल्लेख किए बिना केवल CrPC धारा 438 के तहत आवेदन दायर करें।',
            },
            isRecommended: false,
            score: 40,
            rubricFeedback: {
              en: 'Incomplete: For a post-1 July 2024 FIR, BNSS s. 482 is the operative provision; cite BNSS s. 482 first and note its equivalent correspondence to CrPC s. 438.',
              pa: 'ਅਧੂਰਾ: 1 ਜੁਲਾਈ 2024 ਤੋਂ ਬਾਅਦ ਦੀ FIR ਲਈ BNSS ਧਾਰਾ 482 ਮੁੱਖ ਪ੍ਰਾਵਧਾਨ ਹੈ; CrPC 438 ਦਾ ਹਵਾਲਾ ਸਮਾਨਤਾ ਲਈ ਹੀ ਦਿਓ।',
              hi: 'अपूर्ण: 1 जुलाई 2024 के बाद की FIR के लिए BNSS धारा 482 प्रभावी प्रावधान है; CrPC 438 का संदर्भ केवल समतुल्यता हेतु दें।',
            },
          },
        ],
        statutoryCrossLinks: ['BNSS 482', 'CrPC 438', 'BNS 318'],
        precedentCrossLinks: ['SC-2020-Sushila-Aggarwal', 'SC-2014-Arnesh-Kumar'],
      },
      {
        stepIndex: 1,
        prompt: {
          en: 'Step 2 (Civil vs Criminal Colour): The prosecutor argues that non-payment of machinery balance proves cheating under BNS s. 318(4). How do you respond?',
          pa: 'ਪੜਾਅ 2 (ਸਿਵਲ ਬਨਾਮ ਅਪਰਾਧਿਕ ਰੰਗ): ਸਰਕਾਰੀ ਵਕੀਲ ਕਹਿੰਦਾ ਹੈ ਕਿ ਬਕਾਇਆ ਰਕਮ ਨਾ ਦੇਣਾ BNS ਧਾਰਾ 318(4) ਹੇਠ ਧੋਖਾਧੜੀ ਹੈ। ਤੁਹਾਡਾ ਜਵਾਬ ਕੀ ਹੋਵੇਗਾ?',
          hi: 'चरण 2 (सिविल बनाम दांडिक विवाद): अभियोजन तर्क देता है कि बकाया भुगतान न करना BNS धारा 318(4) में छल है। आपका उत्तर क्या होगा?',
        },
        socraticProbe: {
          en: 'What mental element (mens rea) must exist at the very inception of the transaction to distinguish BNS s. 318 from a civil recovery suit?',
          pa: 'BNS ਧਾਰਾ 318 ਨੂੰ ਸਿਵਲ ਰਿਕਵਰੀ ਮੁਕੱਦਮੇ ਤੋਂ ਵੱਖ ਕਰਨ ਲਈ ਲੈਣ-ਦੇਣ ਦੀ ਸ਼ੁਰੂਆਤ ਵਿੱਚ ਕਿਹੜੀ ਨੀਅਤ (mens rea) ਸਾਬਤ ਹੋਣੀ ਜ਼ਰੂਰੀ ਹੈ?',
          hi: 'BNS धारा 318 को सिविल वसूली वाद से पृथक करने के लिए लेन-देन के प्रारंभ में कौन-सा आपराधिक आशय सिद्ध होना आवश्यक है?',
        },
        options: [
          {
            id: 's2-opt-mens-rea-inception',
            label: {
              en: 'Submit that BNS s. 318 requires fraudulent/dishonest inducement at inception; partial prior payments point to a civil commercial dispute.',
              pa: 'ਦਲੀਲ ਦਿਓ ਕਿ BNS ਧਾਰਾ 318 ਲਈ ਸ਼ੁਰੂਆਤ ਵਿੱਚ ਹੀ ਧੋਖਾਧੜੀ ਦੀ ਨੀਅਤ ਜ਼ਰੂਰੀ ਹੈ; ਪਹਿਲਾਂ ਕੀਤੀਆਂ ਅੰਸ਼ਕ ਅਦਾਇਗੀਆਂ ਸਿਵਲ ਵਪਾਰਕ ਵਿਵਾਦ ਦਰਸਾਉਂਦੀਆਂ ਹਨ।',
              hi: 'तर्क रखें कि BNS धारा 318 हेतु प्रारंभ से ही कपटपूर्ण आशय आवश्यक है; पूर्व आंशिक भुगतान सिविल वाणिज्यिक विवाद दर्शाते हैं।',
            },
            isRecommended: true,
            score: 100,
            rubricFeedback: {
              en: 'Accurate distinction: Dishonest intention at inception is essential for BNS s. 318 (consolidating IPC ss. 415–420). Verify exact judgment paragraphs before citing.',
              pa: 'ਸਹੀ ਫ਼ਰਕ: BNS ਧਾਰਾ 318 ਲਈ ਸ਼ੁਰੂਆਤੀ ਬੇਈਮਾਨੀ ਦੀ ਨੀਅਤ ਲਾਜ਼ਮੀ ਹੈ। ਹਵਾਲਾ ਦੇਣ ਤੋਂ ਪਹਿਲਾਂ ਫ਼ੈਸਲੇ ਦੇ ਪੈਰ੍ਹਿਆਂ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ।',
              hi: 'सटीक अंतर: BNS धारा 318 के लिए प्रारंभिक बेईमानी आवश्यक है। उद्धरण से पूर्व निर्णय के अनुच्छेदों का सत्यापन करें।',
            },
          },
          {
            id: 's2-opt-concede-offence',
            label: {
              en: 'Concede the offence and ask the court to treat the bail order as a final acquittal.',
              pa: 'ਅਪਰਾਧ ਕਬੂਲ ਕਰ ਲਓ ਅਤੇ ਅਦਾਲਤ ਤੋਂ ਜ਼ਮਾਨਤ ਦੇ ਹੁਕਮ ਨੂੰ ਅੰਤਿਮ ਬਰੀ ਕਰਨ ਵਜੋਂ ਮੰਨਣ ਦੀ ਮੰਗ ਕਰੋ।',
              hi: 'अपराध स्वीकार कर लें और न्यायालय से जमानत आदेश को अंतिम दोषमुक्ति मानने का अनुरोध करें।',
            },
            isRecommended: false,
            score: 20,
            rubricFeedback: {
              en: 'Incorrect: Bail adjudication does not decide final guilt or acquittal, and conceding elements without basis harms the defence.',
              pa: 'ਗਲਤ: ਜ਼ਮਾਨਤ ਦੀ ਸੁਣਵਾਈ ਵਿੱਚ ਅੰਤਿਮ ਦੋਸ਼ ਜਾਂ ਬਰੀ ਦਾ ਫ਼ੈਸਲਾ ਨਹੀਂ ਹੁੰਦਾ।',
              hi: 'अशुद्ध: जमानत सुनवाई में अंतिम दोषसिद्धि या दोषमुक्ति तय नहीं होती।',
            },
          },
        ],
        statutoryCrossLinks: ['BNS 318', 'IPC 420'],
        precedentCrossLinks: ['SC-2020-Sushila-Aggarwal'],
      },
      {
        stepIndex: 2,
        prompt: {
          en: 'Step 3 (Bail Conditions & Verification): Before filing the final bail petition, what mandatory verification step must the enrolled advocate complete?',
          pa: 'ਪੜਾਅ 3 (ਜ਼ਮਾਨਤ ਦੀਆਂ ਸ਼ਰਤਾਂ ਅਤੇ ਪੁਸ਼ਟੀ): ਅੰਤਿਮ ਜ਼ਮਾਨਤ ਅਰਜ਼ੀ ਦਾਇਰ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਵਕੀਲ ਨੂੰ ਕਿਹੜੀ ਲਾਜ਼ਮੀ ਪੁਸ਼ਟੀ ਕਰਨੀ ਚਾਹੀਦੀ ਹੈ?',
          hi: 'चरण 3 (जमानत शर्तें एवं सत्यापन): अंतिम जमानत याचिका दायर करने से पूर्व अधिवक्ता को कौन-सा अनिवार्य सत्यापन करना चाहिए?',
        },
        socraticProbe: {
          en: 'Why is an official-domain URL alone insufficient, and what conditions under BNSS s. 482(2) should the applicant be prepared to abide by?',
          pa: 'ਕੇਵਲ ਅਧਿਕਾਰਤ ਵੈੱਬਸਾਈਟ ਲਿੰਕ ਕਾਫ਼ੀ ਕਿਉਂ ਨਹੀਂ ਹੈ, ਅਤੇ BNSS ਧਾਰਾ 482(2) ਹੇਠ ਕਿਹੜੀਆਂ ਸ਼ਰਤਾਂ ਦੀ ਪਾਲਣਾ ਲਈ ਤਿਆਰ ਰਹਿਣਾ ਚਾਹੀਦਾ ਹੈ?',
          hi: 'केवल अधिकृत डोमेन URL पर्याप्त क्यों नहीं है, और BNSS धारा 482(2) की किन शर्तों के पालन हेतु तत्पर रहना चाहिए?',
        },
        options: [
          {
            id: 's3-opt-four-part-and-conditions',
            label: {
              en: 'Complete 4-part verification (official record, case identity, relevant paragraphs, subsequent treatment) and prepare undertaking to join investigation under BNSS s. 482(2).',
              pa: '4-ਭਾਗਾਂ ਦੀ ਪੁਸ਼ਟੀ (ਅਧਿਕਾਰਤ ਰਿਕਾਰਡ, ਕੇਸ ਪਛਾਣ, ਪੈਰ੍ਹੇ, ਬਾਅਦ ਦੇ ਫ਼ੈਸਲੇ) ਪੂਰੀ ਕਰੋ ਅਤੇ BNSS ਧਾਰਾ 482(2) ਹੇਠ ਜਾਂਚ ਵਿੱਚ ਸ਼ਾਮਲ ਹੋਣ ਦਾ ਭਰੋਸਾ ਤਿਆਰ ਕਰੋ।',
              hi: '4-भाग सत्यापन (अधिकृत अभिलेख, वाद पहचान, अनुच्छेद, पश्चातवर्ती स्थिति) पूर्ण करें तथा BNSS धारा 482(2) में जांच सहयोग का वचन तैयार करें।',
            },
            isRecommended: true,
            score: 100,
            rubricFeedback: {
              en: 'Complete courtroom discipline: All 4 verification pillars checked + undertaking to join investigation and not tamper with evidence. Remember: FILING-READY: FALSE.',
              pa: 'ਮੁਕੰਮਲ ਅਦਾਲਤੀ ਤਿਆਰੀ: 4-ਭਾਗਾਂ ਦੀ ਪੁਸ਼ਟੀ ਅਤੇ ਜਾਂਚ ਵਿੱਚ ਸ਼ਾਮਲ ਹੋਣ ਦਾ ਭਰੋਸਾ। ਯਾਦ ਰੱਖੋ: FILING-READY: FALSE।',
              hi: 'संपूर्ण न्यायालयीन तैयारी: 4-भाग सत्यापन व जांच में सहयोग का वचन। स्मरण रहे: FILING-READY: FALSE।',
            },
          },
          {
            id: 's3-opt-copy-paste',
            label: {
              en: 'File the tutor summary directly in court without checking the FIR copy or subsequent rulings.',
              pa: 'FIR ਕਾਪੀ ਜਾਂ ਬਾਅਦ ਦੇ ਫ਼ੈਸਲਿਆਂ ਦੀ ਜਾਂਚ ਕੀਤੇ ਬਿਨਾਂ ਟਿਊਟਰ ਸਾਰ ਨੂੰ ਸਿੱਧਾ ਅਦਾਲਤ ਵਿੱਚ ਦਾਇਰ ਕਰ ਦਿਓ।',
              hi: 'FIR प्रति या पश्चातवर्ती निर्णयों की जांच किए बिना ट्यूटर सारांश सीधे न्यायालय में दाखिल कर दें।',
            },
            isRecommended: false,
            score: 10,
            rubricFeedback: {
              en: 'Blocked practice: Tutor summaries are strictly FILING-READY: FALSE and never substitute for independent advocate verification.',
              pa: 'ਮਨਾਹੀ: ਟਿਊਟਰ ਸਾਰ ਕਦੇ ਵੀ ਦਾਇਰ ਕਰਨ ਲਈ ਤਿਆਰ (FILING-READY: FALSE) ਨਹੀਂ ਹੁੰਦਾ।',
              hi: 'निषिद्ध: ट्यूटर सारांश सदैव FILING-READY: FALSE है और अधिवक्ता के स्वतंत्र सत्यापन का विकल्प नहीं है।',
            },
          },
        ],
        statutoryCrossLinks: ['BNSS 482'],
        precedentCrossLinks: ['SC-2020-Sushila-Aggarwal'],
      },
    ],
  },
  {
    id: 'sunam-sdjm-bsa-63-electronic',
    courtForum: 'SDJM Court, Sunam (Synthetic Training Scenario)',
    demoNotice: 'SYNTHETIC DEMO FACT PATTERN — NOT A REAL CLIENT CASE',
    title: {
      en: 'Sunam SDJM: Electronic Evidence & BSA s. 63 Certificate Scrutiny',
      pa: 'ਸੁਨਾਮ SDJM: ਇਲੈਕਟ੍ਰਾਨਿਕ ਸਬੂਤ ਅਤੇ BSA ਧਾਰਾ 63 ਸਰਟੀਫਿਕੇਟ ਦੀ ਜਾਂਚ',
      hi: 'सुनाम SDJM: इलेक्ट्रॉनिक साक्ष्य एवं BSA धारा 63 प्रमाणपत्र परीक्षण',
    },
    factPattern: {
      en: 'Fictional trial before SDJM Sunam for a September 2024 incident. Prosecution tenders a pen-drive containing shop CCTV clips copied by an investigating constable, without hash values or the Schedule Part B expert certification under BSA s. 63(4).',
      pa: 'ਸਤੰਬਰ 2024 ਦੀ ਕਾਲਪਨਿਕ ਘਟਨਾ ਦੇ ਸੁਨਾਮ SDJM ਟ੍ਰਾਇਲ ਵਿੱਚ ਪ੍ਰੌਸੀਕਿਊਸ਼ਨ ਬਿਨਾਂ ਹੈਸ਼ ਵੈਲਿਊ ਅਤੇ BSA ਧਾਰਾ 63(4) ਸ਼ਡਿਊਲ ਭਾਗ B ਸਰਟੀਫਿਕੇਟ ਦੇ CCTV ਪੈੱਨ-ਡਰਾਈਵ ਪੇਸ਼ ਕਰਦਾ ਹੈ।',
      hi: 'सितंबर 2024 की काल्पनिक घटना के सुनाम SDJM विचारण में अभियोजन बिना हैश मान और BSA धारा 63(4) अनुसूची भाग B प्रमाणपत्र के CCTV पेन-ड्राइव प्रस्तुत करता है।',
    },
    primaryStatutes: ['BSA s. 63 (partial correspondence to IEA s. 65B)'],
    correspondence: 'partial_correspondence',
    steps: [
      {
        stepIndex: 0,
        prompt: {
          en: 'Step 1 (Mode-of-Proof Objection): When the prosecutor attempts to exhibit the uncertified CCTV pen-drive through the constable, when must defence counsel object?',
          pa: 'ਪੜਾਅ 1 (ਸਬੂਤ ਦੇ ਤਰੀਕੇ ਤੇ ਇਤਰਾਜ਼): ਜਦੋਂ ਸਰਕਾਰੀ ਵਕੀਲ ਬਿਨਾਂ ਸਰਟੀਫਿਕੇਟ CCTV ਪੈੱਨ-ਡਰਾਈਵ ਪ੍ਰਦਰਸ਼ਿਤ ਕਰਦਾ ਹੈ, ਤਾਂ ਬਚਾਅ ਪੱਖ ਨੂੰ ਕਦੋਂ ਇਤਰਾਜ਼ ਕਰਨਾ ਚਾਹੀਦਾ ਹੈ?',
          hi: 'चरण 1 (साक्ष्य-विधि आपत्ति): जब अभियोजन बिना प्रमाणपत्र CCTV पेन-ड्राइव प्रदर्शित करे, तो बचाव पक्ष को कब आपत्ति उठानी चाहिए?',
        },
        socraticProbe: {
          en: 'Why is BSA s. 63 classified as partial_correspondence rather than equivalent to legacy IEA s. 65B?',
          pa: 'BSA ਧਾਰਾ 63 ਨੂੰ ਪੁਰਾਣੀ IEA ਧਾਰਾ 65B ਦੇ ਮੁਕਾਬਲੇ partial_correspondence ਕਿਉਂ ਮੰਨਿਆ ਜਾਂਦਾ ਹੈ?',
          hi: 'BSA धारा 63 को पूर्व IEA धारा 65B की तुलना में partial_correspondence क्यों माना जाता है?',
        },
        options: [
          {
            id: 'bsa-s1-object-immediately',
            label: {
              en: 'Object immediately at the stage of tendering/exhibition citing BSA s. 63(4) Schedule format, missing hash value, and Part B expert certification.',
              pa: 'ਪ੍ਰਦਰਸ਼ਨੀ ਦੇ ਸਮੇਂ ਹੀ BSA ਧਾਰਾ 63(4) ਦੇ ਸ਼ਡਿਊਲ ਫਾਰਮੈਟ, ਹੈਸ਼ ਵੈਲਿਊ ਦੀ ਘਾਟ ਅਤੇ ਭਾਗ B ਮਾਹਿਰ ਸਰਟੀਫਿਕੇਟ ਦਾ ਹਵਾਲਾ ਦੇ ਕੇ ਤੁਰੰਤ ਇਤਰਾਜ਼ ਦਰਜ ਕਰਵਾਓ।',
              hi: 'प्रदर्शन के समय ही BSA धारा 63(4) अनुसूची प्रारूप, हैश मान के अभाव व भाग B विशेषज्ञ प्रमाणपत्र का उल्लेख कर तुरंत आपत्ति दर्ज कराएं।',
            },
            isRecommended: true,
            score: 100,
            rubricFeedback: {
              en: 'Spot-on trial advocacy: Mode-of-proof objections must be recorded at exhibition. BSA s. 63(4) adds explicit Schedule Part A/B and hash-value safeguards beyond IEA s. 65B.',
              pa: 'ਬੇਹਤਰੀਨ ਟ੍ਰਾਇਲ ਤਕਨੀਕ: ਪ੍ਰਦਰਸ਼ਨੀ ਸਮੇਂ ਇਤਰਾਜ਼ ਦਰਜ ਕਰਵਾਉਣਾ ਲਾਜ਼ਮੀ ਹੈ। BSA ਧਾਰਾ 63(4) ਵਿੱਚ ਸ਼ਡਿਊਲ ਅਤੇ ਹੈਸ਼ ਵੈਲਿਊ ਦੀਆਂ ਨਵੀਆਂ ਸ਼ਰਤਾਂ ਹਨ।',
              hi: 'उत्कृष्ट विचारण कौशल: प्रदर्शन के समय आपत्ति दर्ज कराना अनिवार्य है। BSA धारा 63(4) में अनुसूची व हैश मान की अतिरिक्त शर्तें हैं।',
            },
          },
          {
            id: 'bsa-s1-wait-appeal',
            label: {
              en: 'Stay silent during examination-in-chief and raise the certificate objection for the first time in appeal.',
              pa: 'ਗਵਾਹੀ ਦੌਰਾਨ ਚੁੱਪ ਰਹੋ ਅਤੇ ਸਰਟੀਫਿਕੇਟ ਦਾ ਇਤਰਾਜ਼ ਪਹਿਲੀ ਵਾਰ ਅਪੀਲ ਵਿੱਚ ਉਠਾਓ।',
              hi: 'मुख्य परीक्षण के दौरान मौन रहें और प्रमाणपत्र की आपत्ति पहली बार अपील में उठाएं।',
            },
            isRecommended: false,
            score: 30,
            rubricFeedback: {
              en: 'Risky: Failing to object to mode of proof at exhibition risks waiver arguments at later stages.',
              pa: 'ਜੋਖਮ ਭਰਿਆ: ਪ੍ਰਦਰਸ਼ਨੀ ਸਮੇਂ ਇਤਰਾਜ਼ ਨਾ ਕਰਨ ਨਾਲ ਬਾਅਦ ਵਿੱਚ ਛੋਟ (waiver) ਦੀ ਦਲੀਲ ਦਾ ਖ਼ਤਰਾ ਰਹਿੰਦਾ ਹੈ।',
              hi: 'जोखिमपूर्ण: प्रदर्शन के समय आपत्ति न उठाने पर बाद में अधित्याग (waiver) का तर्क आ सकता है।',
            },
          },
        ],
        statutoryCrossLinks: ['BSA 63', 'IEA 65B'],
        precedentCrossLinks: ['SC-2020-Arjun-Panditrao-Khotkar'],
      },
      {
        stepIndex: 1,
        prompt: {
          en: 'Step 2 (Cross-Examination of Seizing Officer): Which factual line of cross-examination best tests chain of custody of the DVR and pen-drive?',
          pa: 'ਪੜਾਅ 2 (ਜਾਂਚ ਅਧਿਕਾਰੀ ਨਾਲ ਜਿਰਹਾ): DVR ਅਤੇ ਪੈੱਨ-ਡਰਾਈਵ ਦੀ ਚੇਨ-ਆਫ਼-ਕਸਟਡੀ ਪਰਖਣ ਲਈ ਕਿਹੜੀ ਜਿਰਹਾ ਸਭ ਤੋਂ ਪ੍ਰਭਾਵਸ਼ਾਲੀ ਹੈ?',
          hi: 'चरण 2 (जब्ती अधिकारी से प्रतिपरीक्षण): DVR और पेन-ड्राइव की अभिरक्षा-श्रृंखला (Chain of Custody) जांचने हेतु कौन-सा प्रश्न सर्वाधिक प्रभावी है?',
        },
        socraticProbe: {
          en: 'How does absence of seizure of the original DVR or contemporaneous hash generation affect evidentiary weight?',
          pa: 'ਅਸਲੀ DVR ਜ਼ਬਤ ਨਾ ਕਰਨ ਜਾਂ ਮੌਕੇ ਤੇ ਹੈਸ਼ ਵੈਲਿਊ ਨਾ ਬਣਾਉਣ ਦਾ ਸਬੂਤ ਦੇ ਭਾਰ ਉੱਤੇ ਕੀ ਅਸਰ ਪੈਂਦਾ ਹੈ?',
          hi: 'मूल DVR जब्त न करने या तात्कालिक हैश मान न बनाने का साक्ष्यिक भार पर क्या प्रभाव पड़ता है?',
        },
        options: [
          {
            id: 'bsa-s2-chain-custody',
            label: {
              en: 'Question whether original DVR was seized/sealed, whether hash value was generated at copying, and who had lawful control of the device.',
              pa: 'ਪੁੱਛੋ ਕਿ ਕੀ ਅਸਲੀ DVR ਜ਼ਬਤ/ਸੀਲ ਕੀਤਾ ਗਿਆ ਸੀ, ਕਾਪੀ ਸਮੇਂ ਹੈਸ਼ ਵੈਲਿਊ ਬਣਾਈ ਗਈ ਸੀ, ਅਤੇ ਡਿਵਾਈਸ ਕਿਸ ਦੇ ਕਾਨੂੰਨੀ ਕੰਟਰੋਲ ਵਿੱਚ ਸੀ।',
              hi: 'प्रश्न करें कि क्या मूल DVR जब्त/सील हुआ था, प्रतिलिपि के समय हैश मान बना था, और उपकरण किसके विधिक नियंत्रण में था।',
            },
            isRecommended: true,
            score: 100,
            rubricFeedback: {
              en: 'Targeted cross-examination: Establishes gaps in primary device seizure, hash integrity, and lawful control required under BSA s. 63.',
              pa: 'ਸਟੀਕ ਜਿਰਹਾ: ਪ੍ਰਾਇਮਰੀ ਡਿਵਾਈਸ, ਹੈਸ਼ ਵੈਲਿਊ ਅਤੇ ਕਾਨੂੰਨੀ ਕੰਟਰੋਲ ਦੀਆਂ ਕਮੀਆਂ ਸਾਹਮਣੇ ਆਉਂਦੀਆਂ ਹਨ।',
              hi: 'सटीक प्रतिपरीक्षण: मूल उपकरण, हैश अखंडता व विधिक नियंत्रण की कमियां उजागर होती हैं।',
            },
          },
          {
            id: 'bsa-s2-general-denial',
            label: {
              en: 'Put only a single bare suggestion that the witness is lying without questioning the copying process.',
              pa: 'ਕਾਪੀ ਕਰਨ ਦੀ ਪ੍ਰਕਿਰਿਆ ਬਾਰੇ ਪੁੱਛੇ ਬਿਨਾਂ ਸਿਰਫ਼ ਇਹ ਕਹਿ ਦਿਓ ਕਿ ਗਵਾਹ ਝੂਠ ਬੋਲ ਰਿਹਾ ਹੈ।',
              hi: 'प्रतिलिपि प्रक्रिया के बारे में पूछे बिना केवल इतना सुझाव दें कि गवाह झूठ बोल रहा है।',
            },
            isRecommended: false,
            score: 35,
            rubricFeedback: {
              en: 'Insufficient: Bare suggestions without technical foundation rarely dislodge electronic exhibits.',
              pa: 'ਨਾਕਾਫ਼ੀ: ਤਕਨੀਕੀ ਆਧਾਰ ਬਿਨਾਂ ਕੇਵਲ ਇਨਕਾਰ ਕਰਨਾ ਕਾਫ਼ੀ ਨਹੀਂ ਹੁੰਦਾ।',
              hi: 'अपर्याप्त: तकनीकी आधार के बिना केवल सामान्य खंडन पर्याप्त नहीं होता।',
            },
          },
        ],
        statutoryCrossLinks: ['BSA 63'],
        precedentCrossLinks: ['SC-2020-Arjun-Panditrao-Khotkar'],
      },
      {
        stepIndex: 2,
        prompt: {
          en: 'Step 3 (Precedent Verification): You recall Arjun Panditrao Khotkar (2020) on IEA s. 65B. How should you verify its continued relevance under BSA s. 63?',
          pa: 'ਪੜਾਅ 3 (ਫ਼ੈਸਲੇ ਦੀ ਪੁਸ਼ਟੀ): ਤੁਹਾਨੂੰ IEA ਧਾਰਾ 65B ਬਾਰੇ ਅਰਜੁਨ ਪੰਡਿਤਰਾਓ ਖੋਟਕਰ (2020) ਯਾਦ ਹੈ। BSA ਧਾਰਾ 63 ਹੇਠ ਇਸ ਦੀ ਪੁਸ਼ਟੀ ਕਿਵੇਂ ਕਰੋਗੇ?',
          hi: 'चरण 3 (निर्णय सत्यापन): आपको IEA धारा 65B पर अर्जुन पंडितराव खोतकर (2020) स्मरण है। BSA धारा 63 के संदर्भ में इसका सत्यापन कैसे करेंगे?',
        },
        socraticProbe: {
          en: 'Why must you avoid marking any judgment as "good_law" solely because you did not see an overruling case?',
          pa: 'ਕਿਸੇ ਫ਼ੈਸਲੇ ਨੂੰ ਸਿਰਫ਼ ਇਸ ਕਰਕੇ "good_law" ਕਿਉਂ ਨਹੀਂ ਲਿਖਣਾ ਚਾਹੀਦਾ ਕਿ ਕੋਈ ਉਲਟ ਫ਼ੈਸਲਾ ਨਹੀਂ ਮਿਲਿਆ?',
          hi: 'केवल विपरीत निर्णय न मिलने के कारण किसी निर्णय को "good_law" क्यों नहीं लिखा जाना चाहिए?',
        },
        options: [
          {
            id: 'bsa-s3-4part-verify',
            label: {
              en: 'Run 4-part verification comparing BSA s. 63 text against IEA s. 65B, read exact paragraphs, and check subsequent SC/P&H HC treatment without assuming good_law.',
              pa: 'BSA ਧਾਰਾ 63 ਦੀ IEA 65B ਨਾਲ ਤੁਲਨਾ ਕਰਕੇ 4-ਭਾਗਾਂ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ, ਅਸਲੀ ਪੈਰ੍ਹੇ ਪੜ੍ਹੋ ਅਤੇ good_law ਮੰਨੇ ਬਿਨਾਂ ਬਾਅਦ ਦੇ ਫ਼ੈਸਲੇ ਜਾਂਚੋ।',
              hi: 'BSA धारा 63 की IEA 65B से तुलना कर 4-भाग सत्यापन करें, मूल अनुच्छेद पढ़ें तथा good_law माने बिना पश्चातवर्ती निर्णय जांचें।',
            },
            isRecommended: true,
            score: 100,
            rubricFeedback: {
              en: 'Exemplary verification discipline: Bridges legacy precedent carefully to partial_correspondence BSA s. 63 while respecting all 4 verification pillars.',
              pa: 'ਸ਼ਾਨਦਾਰ ਪੁਸ਼ਟੀ ਅਨੁਸ਼ਾਸਨ: ਪੁਰਾਣੇ ਫ਼ੈਸਲੇ ਨੂੰ BSA ਧਾਰਾ 63 ਦੇ partial_correspondence ਨਾਲ ਸਾਵਧਾਨੀ ਨਾਲ ਜੋੜਿਆ ਗਿਆ।',
              hi: 'उत्कृष्ट सत्यापन अनुशासन: पूर्व निर्णय को BSA धारा 63 के partial_correspondence के साथ सावधानीपूर्वक जोड़ा गया।',
            },
          },
          {
            id: 'bsa-s3-assume-good-law',
            label: {
              en: 'Mark it good_law from memory because a blog URL mentioned the case name.',
              pa: 'ਕਿਸੇ ਬਲੌਗ ਲਿੰਕ ਤੇ ਕੇਸ ਦਾ ਨਾਮ ਦੇਖ ਕੇ ਯਾਦਦਾਸ਼ਤ ਤੋਂ ਇਸ ਨੂੰ good_law ਮੰਨ ਲਓ।',
              hi: 'किसी ब्लॉग लिंक पर नाम देखकर स्मृति से इसे good_law मान लें।',
            },
            isRecommended: false,
            score: 10,
            rubricFeedback: {
              en: 'Forbidden: Neither a blog URL nor an official-domain URL alone verifies a legal claim, and good_law is never assumed.',
              pa: 'ਮਨਾਹੀ: ਕੇਵਲ URL ਨਾਲ ਦਾਅਵਾ ਸਾਬਤ ਨਹੀਂ ਹੁੰਦਾ ਅਤੇ good_law ਕਦੇ ਨਹੀਂ ਮੰਨਿਆ ਜਾਂਦਾ।',
              hi: 'निषिद्ध: केवल URL से दावा सिद्ध नहीं होता और good_law कभी नहीं माना जाता।',
            },
          },
        ],
        statutoryCrossLinks: ['BSA 63', 'IEA 65B'],
        precedentCrossLinks: ['SC-2020-Arjun-Panditrao-Khotkar'],
      },
    ],
  },
  {
    id: 'phhc-remand-default-bail-fir-delay',
    courtForum: 'Punjab & Haryana High Court, Chandigarh (Synthetic Training Scenario)',
    demoNotice: 'SYNTHETIC DEMO FACT PATTERN — NOT A REAL CLIENT CASE',
    title: {
      en: 'P&H High Court: Remand, Default Bail & Unexplained FIR Delay Analysis',
      pa: 'ਪੰਜਾਬ ਅਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ: ਰਿਮਾਂਡ, ਡਿਫਾਲਟ ਜ਼ਮਾਨਤ ਅਤੇ FIR ਦੇਰੀ ਦਾ ਵਿਸ਼ਲੇਸ਼ਣ',
      hi: 'पंजाब एवं हरियाणा उच्च न्यायालय: रिमांड, डिफ़ॉल्ट जमानत एवं FIR विलंब विश्लेषण',
    },
    factPattern: {
      en: 'Fictional revision/bail petition before P&H High Court. Alleged occurrence took place 9 days before FIR registration under BNSS s. 173 with no medical or GD explanation for delay; accused has been in custody for 61 days in an offence punishable up to 7 years without a police report (challan) being filed.',
      pa: 'ਪੰਜਾਬ ਅਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ ਵਿੱਚ ਕਾਲਪਨਿਕ ਅਰਜ਼ੀ। ਘਟਨਾ ਤੋਂ 9 ਦਿਨ ਬਾਅਦ BNSS ਧਾਰਾ 173 ਹੇਠ ਬਿਨਾਂ ਕਿਸੇ ਡਾਕਟਰੀ ਜਾਂ DDR ਵਿਆਖਿਆ ਦੇ FIR ਦਰਜ ਹੋਈ; 7 ਸਾਲ ਤੱਕ ਦੀ ਸਜ਼ਾ ਵਾਲੇ ਮਾਮਲੇ ਵਿੱਚ ਚਲਾਨ ਬਿਨਾਂ ਦੋਸ਼ੀ 61 ਦਿਨਾਂ ਤੋਂ ਹਿਰਾਸਤ ਵਿੱਚ ਹੈ।',
      hi: 'पंजाब एवं हरियाणा उच्च न्यायालय में काल्पनिक याचिका। घटना के 9 दिन बाद बिना चिकित्सीय या DDR स्पष्टीकरण के BNSS धारा 173 में FIR दर्ज हुई; 7 वर्ष तक दंडनीय अपराध में चालान के बिना अभियुक्त 61 दिनों से अभिरक्षा में है।',
    },
    primaryStatutes: ['BNSS s. 173 (partial correspondence to CrPC s. 154)', 'BNSS s. 187 (remand / default bail timeline)'],
    correspondence: 'partial_correspondence',
    steps: [
      {
        stepIndex: 0,
        prompt: {
          en: 'Step 1 (Indefeasible Default Bail Right): On Day 61 with no challan filed in a 7-year maximum sentence offence, what immediate application should defence counsel file?',
          pa: 'ਪੜਾਅ 1 (ਡਿਫਾਲਟ ਜ਼ਮਾਨਤ ਦਾ ਅਟੁੱਟ ਅਧਿਕਾਰ): 7 ਸਾਲ ਤੱਕ ਦੀ ਸਜ਼ਾ ਵਾਲੇ ਕੇਸ ਵਿੱਚ 61ਵੇਂ ਦਿਨ ਚਲਾਨ ਪੇਸ਼ ਨਾ ਹੋਣ ਤੇ ਬਚਾਅ ਪੱਖ ਨੂੰ ਤੁਰੰਤ ਕਿਹੜੀ ਅਰਜ਼ੀ ਦਾਇਰ ਕਰਨੀ ਚਾਹੀਦੀ ਹੈ?',
          hi: 'चरण 1 (डिफ़ॉल्ट जमानत का अखंडनीय अधिकार): 7 वर्ष तक दंडनीय मामले में 61वें दिन चालान दाखिल न होने पर बचाव पक्ष को कौन-सा आवेदन दायर करना चाहिए?',
        },
        socraticProbe: {
          en: 'Why must the default bail application be filed BEFORE any belated challan is placed on record?',
          pa: 'ਦੇਰੀ ਨਾਲ ਚਲਾਨ ਪੇਸ਼ ਹੋਣ ਤੋਂ ਪਹਿਲਾਂ ਡਿਫਾਲਟ ਜ਼ਮਾਨਤ ਦੀ ਅਰਜ਼ੀ ਦਾਇਰ ਕਰਨੀ ਕਿਉਂ ਲਾਜ਼ਮੀ ਹੈ?',
          hi: 'विलंबित चालान दाखिल होने से पूर्व डिफ़ॉल्ट जमानत आवेदन दायर करना क्यों अनिवार्य है?',
        },
        options: [
          {
            id: 'phhc-s1-default-bail-now',
            label: {
              en: 'File written default bail application immediately on Day 61 under BNSS s. 187(3) (corresponding to CrPC s. 167(2)) asserting readiness to furnish bail bonds.',
              pa: '61ਵੇਂ ਦਿਨ ਤੁਰੰਤ BNSS ਧਾਰਾ 187(3) (CrPC 167(2) ਦੇ ਅਨੁਸਾਰੀ) ਹੇਠ ਲਿਖਤੀ ਡਿਫਾਲਟ ਜ਼ਮਾਨਤ ਅਰਜ਼ੀ ਦਾਇਰ ਕਰੋ ਅਤੇ ਜ਼ਮਾਨਤੀ ਬਾਂਡ ਭਰਨ ਦੀ ਤਿਆਰੀ ਦਰਸਾਓ।',
              hi: '61वें दिन तुरंत BNSS धारा 187(3) (CrPC 167(2) के अनुरूप) के तहत लिखित डिफ़ॉल्ट जमानत आवेदन दायर कर बंधपत्र प्रस्तुत करने की तत्परता दर्शाएं।',
            },
            isRecommended: true,
            score: 100,
            rubricFeedback: {
              en: 'Crucial timing: The indefeasible right under BNSS s. 187(3) must be availed by filing before the prosecution files a belated challan.',
              pa: 'ਮਹੱਤਵਪੂਰਨ ਸਮਾਂ-ਸੀਮਾ: ਚਲਾਨ ਪੇਸ਼ ਹੋਣ ਤੋਂ ਪਹਿਲਾਂ BNSS ਧਾਰਾ 187(3) ਹੇਠ ਅਰਜ਼ੀ ਦਾਇਰ ਕਰਕੇ ਅਧਿਕਾਰ ਦੀ ਵਰਤੋਂ ਕਰਨੀ ਜ਼ਰੂਰੀ ਹੈ।',
              hi: 'महत्वपूर्ण समय-सीमा: विलंबित चालान से पूर्व BNSS धारा 187(3) का आवेदन दायर कर अधिकार का प्रयोग करना अनिवार्य है।',
            },
          },
          {
            id: 'phhc-s1-wait-challan',
            label: {
              en: 'Wait for the prosecution to file the challan first and then claim default bail.',
              pa: 'ਪਹਿਲਾਂ ਪੁਲਿਸ ਵੱਲੋਂ ਚਲਾਨ ਪੇਸ਼ ਕਰਨ ਦੀ ਉਡੀਕ ਕਰੋ ਅਤੇ ਫਿਰ ਡਿਫਾਲਟ ਜ਼ਮਾਨਤ ਮੰਗੋ।',
              hi: 'पहले अभियोजन द्वारा चालान दाखिल किए जाने की प्रतीक्षा करें और फिर डिफ़ॉल्ट जमानत मांगें।',
            },
            isRecommended: false,
            score: 20,
            rubricFeedback: {
              en: 'Fatal delay: Filing the challan before the accused avails the right generally extinguishes default bail.',
              pa: 'ਘਾਤਕ ਦੇਰੀ: ਅਰਜ਼ੀ ਦਾਇਰ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਚਲਾਨ ਆਉਣ ਤੇ ਡਿਫਾਲਟ ਜ਼ਮਾਨਤ ਦਾ ਅਧਿਕਾਰ ਸਮਾਪਤ ਹੋ ਸਕਦਾ ਹੈ।',
              hi: 'घातक विलंब: आवेदन से पूर्व चालान दाखिल हो जाने पर डिफ़ॉल्ट जमानत का अधिकार समाप्त हो सकता है।',
            },
          },
        ],
        statutoryCrossLinks: ['BNSS 173', 'CrPC 154'],
        precedentCrossLinks: ['SC-2017-Rakesh-Kumar-Paul'],
      },
      {
        stepIndex: 1,
        prompt: {
          en: 'Step 2 (FIR Delay & BNSS s. 173): How does an unexplained 9-day delay in lodging the FIR operate at the bail/quashing stage?',
          pa: 'ਪੜਾਅ 2 (FIR ਵਿੱਚ ਦੇਰੀ ਅਤੇ BNSS ਧਾਰਾ 173): FIR ਦਰਜ ਕਰਨ ਵਿੱਚ 9 ਦਿਨਾਂ ਦੀ ਬੇਵਜ੍ਹਾ ਦੇਰੀ ਜ਼ਮਾਨਤ/ਰੱਦ ਕਰਨ ਦੇ ਪੜਾਅ ਤੇ ਕਿਵੇਂ ਪ੍ਰਭਾਵ ਪਾਉਂਦੀ ਹੈ?',
          hi: 'चरण 2 (FIR विलंब एवं BNSS धारा 173): FIR दर्ज करने में 9 दिनों का अकारण विलंब जमानत/निरस्तीकरण स्तर पर कैसे कार्य करता है?',
        },
        socraticProbe: {
          en: 'Does delay automatically quash an FIR, or does it heighten scrutiny for embellishment and consultation?',
          pa: 'ਕੀ ਦੇਰੀ ਨਾਲ FIR ਆਪਣੇ ਆਪ ਰੱਦ ਹੋ ਜਾਂਦੀ ਹੈ, ਜਾਂ ਇਹ ਵਧਾ-ਚੜ੍ਹਾ ਕੇ ਲਿਖਣ (embellishment) ਦੇ ਸ਼ੱਕ ਨੂੰ ਵਧਾਉਂਦੀ ਹੈ?',
          hi: 'क्या विलंब से FIR स्वतः निरस्त हो जाती है, या यह अतिरंजना और परामर्श की आशंका को बढ़ाती है?',
        },
        options: [
          {
            id: 'phhc-s2-scrutiny-embellishment',
            label: {
              en: 'Argue that unexplained 9-day delay raises serious likelihood of afterthought/embellishment and weakens prima facie prosecution credibility for bail.',
              pa: 'ਦਲੀਲ ਦਿਓ ਕਿ 9 ਦਿਨਾਂ ਦੀ ਬੇਵਜ੍ਹਾ ਦੇਰੀ ਨਾਲ ਮਨਘੜਤ ਕਹਾਣੀ ਦਾ ਸ਼ੱਕ ਵਧਦਾ ਹੈ ਅਤੇ ਜ਼ਮਾਨਤ ਲਈ ਪ੍ਰੌਸੀਕਿਊਸ਼ਨ ਦੀ ਭਰੋਸੇਯੋਗਤਾ ਕਮਜ਼ੋਰ ਪੈਂਦੀ ਹੈ।',
              hi: 'तर्क दें कि 9 दिनों का अकारण विलंब अतिरंजना की गंभीर आशंका उत्पन्न करता है और जमानत हेतु अभियोजन की विश्वसनीयता कमजोर करता है।',
            },
            isRecommended: true,
            score: 100,
            rubricFeedback: {
              en: 'Balanced advocacy: Delay is not automatically fatal in every case, but unexplained 9-day delay without DDR/medical record strongly aids bail arguments.',
              pa: 'ਸੰਤੁਲਿਤ ਦਲੀਲ: ਹਰ ਕੇਸ ਵਿੱਚ ਦੇਰੀ ਆਪਣੇ ਆਪ ਘਾਤਕ ਨਹੀਂ ਹੁੰਦੀ, ਪਰ ਬਿਨਾਂ DDR/ਮੈਡੀਕਲ ਦੇ 9 ਦਿਨਾਂ ਦੀ ਦੇਰੀ ਜ਼ਮਾਨਤ ਵਿੱਚ ਮਜ਼ਬੂਤ ਆਧਾਰ ਬਣਦੀ ਹੈ।',
              hi: 'संतुलित तर्क: हर मामले में विलंब स्वतः घातक नहीं होता, किंतु बिना DDR/चिकित्सीय अभिलेख 9 दिन का विलंब जमानत में सशक्त आधार है।',
            },
          },
          {
            id: 'phhc-s2-auto-quash',
            label: {
              en: 'Claim that any FIR delayed beyond 24 hours is automatically void under BNSS s. 173.',
              pa: 'ਦਾਅਵਾ ਕਰੋ ਕਿ 24 ਘੰਟਿਆਂ ਤੋਂ ਵੱਧ ਦੇਰੀ ਵਾਲੀ ਹਰ FIR BNSS ਧਾਰਾ 173 ਹੇਠ ਆਪਣੇ ਆਪ ਰੱਦ ਹੁੰਦੀ ਹੈ।',
              hi: 'दावा करें कि 24 घंटे से अधिक विलंबित हर FIR BNSS धारा 173 के तहत स्वतः शून्य होती है।',
            },
            isRecommended: false,
            score: 30,
            rubricFeedback: {
              en: 'Overstatement: BNSS s. 173 does not create an automatic 24-hour void rule; always state the law accurately.',
              pa: 'ਅਤਿਕਥਨੀ: BNSS ਧਾਰਾ 173 ਵਿੱਚ 24 ਘੰਟਿਆਂ ਵਿੱਚ ਆਪਣੇ ਆਪ ਰੱਦ ਹੋਣ ਦਾ ਕੋਈ ਨਿਯਮ ਨਹੀਂ ਹੈ।',
              hi: 'अतिशयोक्ति: BNSS धारा 173 में 24 घंटे बाद स्वतः शून्य होने का कोई नियम नहीं है।',
            },
          },
        ],
        statutoryCrossLinks: ['BNSS 173', 'CrPC 154'],
        precedentCrossLinks: ['SC-2017-Rakesh-Kumar-Paul'],
      },
      {
        stepIndex: 2,
        prompt: {
          en: 'Step 3 (Confidentiality & Study Hygiene): You want to save notes about a real client’s arrest date in your browser. What does Phase 63 privacy policy enforce?',
          pa: 'ਪੜਾਅ 3 (ਗੁਪਤਤਾ ਅਤੇ ਸੁਰੱਖਿਆ): ਤੁਸੀਂ ਅਸਲੀ ਮੁਵੱਕਿਲ ਦੀ ਗ੍ਰਿਫ਼ਤਾਰੀ ਮਿਤੀ ਦੇ ਨੋਟਸ ਬ੍ਰਾਊਜ਼ਰ ਵਿੱਚ ਸੇਵ ਕਰਨਾ ਚਾਹੁੰਦੇ ਹੋ। Phase 63 ਗੁਪਤਤਾ ਨੀਤੀ ਕੀ ਲਾਗੂ ਕਰਦੀ ਹੈ?',
          hi: 'चरण 3 (गोपनीयता एवं सुरक्षा): आप वास्तविक मुवक्किल की गिरफ्तारी तिथि के नोट्स ब्राउज़र में सहेजना चाहते हैं। Phase 63 गोपनीयता नीति क्या लागू करती है?',
        },
        socraticProbe: {
          en: 'Why are confidential client notes and PII strictly blocked from unencrypted localStorage?',
          pa: 'ਗੁਪਤ ਮੁਵੱਕਿਲ ਨੋਟਸ ਅਤੇ PII ਨੂੰ ਅਨ-ਐਨਕ੍ਰਿਪਟਡ localStorage ਵਿੱਚ ਸੇਵ ਕਰਨ ਤੇ ਸਖ਼ਤ ਰੋਕ ਕਿਉਂ ਹੈ?',
          hi: 'गोपनीय मुवक्किल नोट्स एवं PII को अन-एन्क्रिप्टेड localStorage में सहेजने पर कठोर प्रतिबंध क्यों है?',
        },
        options: [
          {
            id: 'phhc-s3-block-unencrypted-pii',
            label: {
              en: 'Never store real client PII or confidential case notes in unencrypted localStorage; use only anonymized synthetic drills here.',
              pa: 'ਅਸਲੀ ਮੁਵੱਕਿਲ ਦੀ PII ਜਾਂ ਗੁਪਤ ਕੇਸ ਨੋਟਸ ਕਦੇ ਵੀ ਅਨ-ਐਨਕ੍ਰਿਪਟਡ localStorage ਵਿੱਚ ਸੇਵ ਨਾ ਕਰੋ; ਇੱਥੇ ਸਿਰਫ਼ ਕਾਲਪਨਿਕ ਅਭਿਆਸ ਵਰਤੋ।',
              hi: 'वास्तविक मुवक्किल की PII या गोपनीय वाद नोट्स कभी अन-एन्क्रिप्टेड localStorage में न सहेजें; यहाँ केवल काल्पनिक अभ्यास का उपयोग करें।',
            },
            isRecommended: true,
            score: 100,
            rubricFeedback: {
              en: 'Strict privacy compliance: Unencrypted client notes/PII are blocked both in client guards and with HTTP 422 on the API.',
              pa: 'ਗੁਪਤਤਾ ਨਿਯਮਾਂ ਦੀ ਪੂਰੀ ਪਾਲਣਾ: ਅਨ-ਐਨਕ੍ਰਿਪਟਡ ਮੁਵੱਕਿਲ ਨੋਟਸ API ਉੱਤੇ HTTP 422 ਨਾਲ ਰੋਕੇ ਜਾਂਦੇ ਹਨ।',
              hi: 'कठोर गोपनीयता अनुपालन: अन-एन्क्रिप्टेड मुवक्किल नोट्स API पर HTTP 422 द्वारा अवरुद्ध किए जाते हैं।',
            },
          },
          {
            id: 'phhc-s3-save-plain-local',
            label: {
              en: 'Save client names, FIR numbers, and phone numbers in plain localStorage for convenience.',
              pa: 'ਸਹੂਲਤ ਲਈ ਮੁਵੱਕਿਲ ਦੇ ਨਾਮ, FIR ਨੰਬਰ ਅਤੇ ਫ਼ੋਨ ਨੰਬਰ ਸਿੱਧੇ localStorage ਵਿੱਚ ਸੇਵ ਕਰ ਦਿਓ।',
              hi: 'सुविधा के लिए मुवक्किल के नाम, FIR संख्या व फोन नंबर सीधे localStorage में सहेज दें।',
            },
            isRecommended: false,
            score: 0,
            rubricFeedback: {
              en: 'Privacy breach: Plaintext client PII in localStorage is strictly prohibited under advocate-client confidentiality.',
              pa: 'ਗੁਪਤਤਾ ਦੀ ਉਲੰਘਣਾ: localStorage ਵਿੱਚ ਮੁਵੱਕਿਲ ਦੀ ਨਿੱਜੀ ਜਾਣਕਾਰੀ ਸੇਵ ਕਰਨਾ ਸਖ਼ਤ ਮਨ੍ਹਾ ਹੈ।',
              hi: 'गोपनीयता उल्लंघन: localStorage में मुवक्किल का व्यक्तिगत विवरण सहेजना सख्त वर्जित है।',
            },
          },
        ],
        statutoryCrossLinks: ['BNSS 173'],
        precedentCrossLinks: ['SC-2017-Rakesh-Kumar-Paul'],
      },
    ],
  },
];

export interface EvaluateSocraticStepInput {
  drillId: string;
  stepIndex: number;
  selectedOptionId: string;
  learnerReasoning?: string;
  language?: AdvancedTutorLanguage;
}

export type EvaluateSocraticStepResult =
  | {
      ok: true;
      drillId: string;
      stepIndex: number;
      selectedOptionId: string;
      isRecommendedChoice: boolean;
      stepScore: number;
      rubricFeedback: LocalizedField;
      formattedFeedback: string;
      socraticProbe: LocalizedField;
      statutoryCrossLinks: string[];
      precedentCrossLinks: string[];
      nextStepIndex: number | null;
      isDrillComplete: boolean;
      filingReady: false;
      notLegalAdvice: true;
      learnerReasoningAcknowledged: boolean;
    }
  | {
      ok: false;
      status: 400 | 404 | 422;
      errors: string[];
    };

export function evaluateSocraticStep(
  input: EvaluateSocraticStepInput
): EvaluateSocraticStepResult {
  const drill = ADVANCED_SOCRATIC_DRILLS.find((d) => d.id === input.drillId);
  if (!drill) {
    return {
      ok: false,
      status: 404,
      errors: [`Unknown Socratic drillId: "${input.drillId}".`],
    };
  }

  const step = drill.steps[input.stepIndex];
  if (!step) {
    return {
      ok: false,
      status: 400,
      errors: [`Invalid stepIndex ${input.stepIndex} for drill "${drill.id}".`],
    };
  }

  const option = step.options.find((o) => o.id === input.selectedOptionId);
  if (!option) {
    return {
      ok: false,
      status: 400,
      errors: [`Unknown option "${input.selectedOptionId}" for step ${input.stepIndex}.`],
    };
  }

  const lang: AdvancedTutorLanguage = input.language ?? 'en';
  const hasReasoning = Boolean(input.learnerReasoning && input.learnerReasoning.trim().length >= 8);
  const nextStepIndex =
    input.stepIndex + 1 < drill.steps.length ? input.stepIndex + 1 : null;

  return {
    ok: true,
    drillId: drill.id,
    stepIndex: input.stepIndex,
    selectedOptionId: option.id,
    isRecommendedChoice: option.isRecommended,
    stepScore: option.score,
    rubricFeedback: option.rubricFeedback,
    formattedFeedback: formatAdvancedTutorText(option.rubricFeedback, lang),
    socraticProbe: step.socraticProbe,
    statutoryCrossLinks: step.statutoryCrossLinks,
    precedentCrossLinks: step.precedentCrossLinks,
    nextStepIndex,
    isDrillComplete: nextStepIndex === null,
    filingReady: false,
    notLegalAdvice: true,
    learnerReasoningAcknowledged: hasReasoning,
  };
}

export function buildPrintableTutorStudySummary(input: {
  drillId: string;
  completedSteps: ReadonlyArray<{ stepIndex: number; selectedOptionId: string; score: number }>;
  language?: AdvancedTutorLanguage;
}): string {
  const drill =
    ADVANCED_SOCRATIC_DRILLS.find((d) => d.id === input.drillId) ??
    ADVANCED_SOCRATIC_DRILLS[0];
  const lang: AdvancedTutorLanguage = input.language ?? 'en';
  const avgScore =
    input.completedSteps.length > 0
      ? Math.round(
          input.completedSteps.reduce((acc, s) => acc + s.score, 0) /
            input.completedSteps.length
        )
      : 0;

  const lines = [
    '====================================================================',
    'CRIMINAL LAW PRACTICE ACADEMY (CLPAV4) — PHASE 63 STUDY SUMMARY',
    'FILING-READY: FALSE | NOT LEGAL ADVICE | PAID AI: DISABLED',
    'EXTERNAL AI: DISABLED | GOOD_LAW ASSUMPTION: BLOCKED',
    '====================================================================',
    `Scenario: ${formatAdvancedTutorText(drill.title, lang)}`,
    `Forum: ${drill.courtForum}`,
    `Notice: ${drill.demoNotice}`,
    `Primary Statutes: ${drill.primaryStatutes.join('; ')}`,
    `Steps Completed: ${input.completedSteps.length} / ${drill.steps.length} (Average Rubric Score: ${avgScore}%)`,
    '',
    'Step Breakdown:',
    ...input.completedSteps.map(
      (s) =>
        `- Step ${s.stepIndex + 1}: option=${s.selectedOptionId} | rubricScore=${s.score}%`
    ),
    '',
    'MANDATORY ADVOCATE VERIFICATION DISCLAIMER:',
    formatAdvancedTutorText(ADVANCED_TUTOR_DISCLAIMER, lang),
    'An official-domain URL alone does NOT verify a legal claim. Complete all 4 verification pillars (1. Official record, 2. Case identity, 3. Relevant paragraphs, 4. Subsequent treatment) before relying on any proposition.',
    '====================================================================',
  ];

  return lines.join('\n');
}
