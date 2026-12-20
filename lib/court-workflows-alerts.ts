import {
  canPersistToUnencryptedLocalStorage,
  evaluateBriefExportReadiness,
  validatePrecedentRelationship,
  validatePrecedentTreatment,
  type BriefExportReadiness,
  type OfflineStorageRecordType,
  type PrecedentTreatmentStatus,
} from '@/lib/legal-verification';
import {
  PRECEDENT_RELATIONSHIP_GRAPH,
  type EvidenceBackedPrecedentLink,
} from '@/lib/precedent-intelligence';
import {
  PUNJAB_LEGAL_UPDATES,
  type LegalUpdateCourt,
  type PunjabLegalUpdateItem,
} from '@/lib/punjab-legal-updates';
import {
  STATUTORY_MAPPINGS,
  type StatutoryMappingRecord,
} from '@/lib/statutory-comparison';
import {
  COURT_FORUM_PROFILES,
  DRAFTING_TEMPLATES_PHASE56,
  type CourtForumId,
  type CourtForumProfile,
  type DraftingTemplateId,
  type DraftingTemplateSpec,
} from '@/lib/drafting-studio';

/**
 * Phase 44 & 62 — Case Citation Alerts & Punjab Court Procedure Workflow Checklists
 *
 * Extends Phase 41 (Statutory Comparison), Phase 43 (Precedent Intelligence),
 * Phase 46 (Punjab Legal Updates), Phase 56 (Drafting Studio), and the
 * 7 Mandatory Legal-Architecture Corrections in lib/legal-verification.ts.
 */

export type WorkflowLanguageMode = 'en' | 'pa' | 'hi' | 'en-pa';

export interface LocalizedWorkflowText {
  en: string;
  pa: string;
  hi: string;
}

export const COURT_WORKFLOWS_ALERTS_POLICY = {
  paidAiEnabled: false,
  paymentProcessingEnabled: false,
  goodLawAllowed: false,
  filingReadyAllowed: false,
  unencryptedClientNotesAllowed: false,
  realClientDataProcessingEnabled: false,
  demoDataBadge: 'DRAFT · SYNTHETIC DEMO',
  allowedLocalStorageRecordType: 'ui_preference' as const,
} as const;

export const COURT_WORKFLOWS_DISCLAIMER: LocalizedWorkflowText = {
  en: 'Educational criminal-practice workflow checklists and synthetic demo citation alerts only. All compiled document-pack outlines are strictly FILING-READY: FALSE and require independent advocate verification against official Punjab & Haryana High Court, District Court, and India Code records.',
  pa: 'ਸਿਰਫ਼ ਵਿਦਿਅਕ ਅਪਰਾਧਿਕ ਅਭਿਆਸ ਚੈੱਕਲਿਸਟਾਂ ਅਤੇ ਸਿੰਥੈਟਿਕ ਡੈਮੋ ਸਾਈਟੇਸ਼ਨ ਅਲਰਟ। ਸਾਰੀਆਂ ਤਿਆਰ ਰੂਪ-ਰੇਖਾਵਾਂ ਲਾਜ਼ਮੀ ਤੌਰ ’ਤੇ FILING-READY: FALSE ਹਨ ਅਤੇ ਪੰਜਾਬ ਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ, ਜ਼ਿਲ੍ਹਾ ਅਦਾਲਤਾਂ ਅਤੇ ਇੰਡੀਆ ਕੋਡ ਦੇ ਅਧਿਕਾਰਤ ਰਿਕਾਰਡਾਂ ਨਾਲ ਵਕੀਲ ਦੀ ਸੁਤੰਤਰ ਤਸਦੀਕ ਲੋੜੀਂਦੀ ਹੈ।',
  hi: 'केवल शैक्षणिक आपराधिक अभ्यास चेकलिस्ट और सिंथेटिक डेमो साइटेशन अलर्ट। सभी संकलित रूपरेखाएँ अनिवार्य रूप से FILING-READY: FALSE हैं और पंजाब एवं हरियाणा उच्च न्यायालय, जिला न्यायालयों तथा इंडिया कोड के आधिकारिक अभिलेखों से स्वतंत्र अधिवक्ता सत्यापन आवश्यक है।',
};

export function formatWorkflowText(
  text: LocalizedWorkflowText,
  language: WorkflowLanguageMode
): string {
  if (language === 'pa') return text.pa;
  if (language === 'hi') return text.hi;
  if (language === 'en-pa') return `${text.en} — ${text.pa}`;
  return text.en;
}

// ---------------------------------------------------------------------------
// Phase 44 — Case Citation & Statutory Alerts
// ---------------------------------------------------------------------------

export type AlertTargetType = 'statute' | 'precedent' | 'court_update';
export type AlertCadence = 'daily' | 'weekly' | 'immediate_demo';

export interface CitationAlertWatchRuleInput {
  id: string;
  label?: LocalizedWorkflowText;
  targetType: AlertTargetType;
  watchQuery: string;
  courtFilter?: LegalUpdateCourt | 'all';
  cadence: AlertCadence;
  // Optional fields inspected to enforce 7 legal-architecture guardrails
  treatmentStatus?: string;
  recordType?: OfflineStorageRecordType;
  containsConfidentialClientData?: boolean;
  containsConfidentialClientNotes?: boolean;
  isEncrypted?: boolean;
  paidAiEnabled?: boolean;
  filingReady?: boolean;
}

export interface CitationAlertRulePreset {
  id: string;
  label: LocalizedWorkflowText;
  targetType: AlertTargetType;
  watchQuery: string;
  courtFilter: LegalUpdateCourt | 'all';
  cadence: AlertCadence;
  demoLabel: 'DRAFT · SYNTHETIC DEMO';
}

export const DEFAULT_CITATION_ALERT_RULES: readonly CitationAlertRulePreset[] = [
  {
    id: 'alert-bnss-482-bail',
    label: {
      en: 'BNSS s. 482 / CrPC s. 438 Anticipatory Bail Watch',
      pa: 'BNSS ਧਾਰਾ 482 / CrPC ਧਾਰਾ 438 ਪੇਸ਼ਗੀ ਜ਼ਮਾਨਤ ਅਲਰਟ',
      hi: 'BNSS धारा 482 / CrPC धारा 438 अग्रिम जमानत अलर्ट',
    },
    targetType: 'statute',
    watchQuery: 'BNSS 482',
    courtFilter: 'all',
    cadence: 'daily',
    demoLabel: 'DRAFT · SYNTHETIC DEMO',
  },
  {
    id: 'alert-bsa-63-electronic',
    label: {
      en: 'BSA s. 63 / IEA s. 65B Electronic Evidence Certificate Watch',
      pa: 'BSA ਧਾਰਾ 63 / IEA ਧਾਰਾ 65B ਇਲੈਕਟ੍ਰਾਨਿਕ ਸਬੂਤ ਸਰਟੀਫਿਕੇਟ ਅਲਰਟ',
      hi: 'BSA धारा 63 / IEA धारा 65B इलेक्ट्रॉनिक साक्ष्य प्रमाणपत्र अलर्ट',
    },
    targetType: 'statute',
    watchQuery: 'BSA 63',
    courtFilter: 'all',
    cadence: 'daily',
    demoLabel: 'DRAFT · SYNTHETIC DEMO',
  },
  {
    id: 'alert-precedent-bail-checklist',
    label: {
      en: 'Precedent Treatment Watch — Bail Checklist & Transitional Savings',
      pa: 'ਨਜ਼ੀਰ ਇਲਾਜ ਅਲਰਟ — ਜ਼ਮਾਨਤ ਚੈੱਕਲਿਸਟ ਅਤੇ ਟਰਾਂਜ਼ੀਸ਼ਨਲ ਬੱਚਤ',
      hi: 'नज़ीर उपचार अलर्ट — जमानत चेकलिस्ट एवं संक्रमणकालीन प्रावधान',
    },
    targetType: 'precedent',
    watchQuery: 'prec-sample-bail-checklist',
    courtFilter: 'all',
    cadence: 'weekly',
    demoLabel: 'DRAFT · SYNTHETIC DEMO',
  },
  {
    id: 'alert-ndps-sangrur-updates',
    label: {
      en: 'NDPS Search, Seizure & Special Court Sangrur Updates',
      pa: 'NDPS ਤਲਾਸ਼ੀ, ਜ਼ਬਤੀ ਅਤੇ ਸਪੈਸ਼ਲ ਕੋਰਟ ਸੰਗਰੂਰ ਅੱਪਡੇਟ',
      hi: 'NDPS तलाशी, जब्ती एवं स्पेशल कोर्ट संगरूर अपडेट',
    },
    targetType: 'court_update',
    watchQuery: 'ndps',
    courtFilter: 'all',
    cadence: 'daily',
    demoLabel: 'DRAFT · SYNTHETIC DEMO',
  },
] as const;

export interface CitationAlertStoragePolicy {
  nonSensitiveWatchPreferencesAllowed: true;
  confidentialClientNotesAllowedInLocalStorage: false;
  clientNotesDecisionReason: string;
}

export interface CitationAlertEvaluationSuccess {
  ok: true;
  rule: {
    id: string;
    label: LocalizedWorkflowText;
    targetType: AlertTargetType;
    watchQuery: string;
    courtFilter: LegalUpdateCourt | 'all';
    cadence: AlertCadence;
  };
  demoLabel: 'DRAFT · SYNTHETIC DEMO';
  filingReady: false;
  totalMatches: number;
  statutoryMatches: StatutoryMappingRecord[];
  precedentMatches: EvidenceBackedPrecedentLink[];
  courtUpdateMatches: PunjabLegalUpdateItem[];
  storagePolicy: CitationAlertStoragePolicy;
  disclaimer: LocalizedWorkflowText;
}

export interface GuardrailFailure {
  ok: false;
  statusCode: 422;
  errors: string[];
}

export type CitationAlertEvaluationResult =
  | CitationAlertEvaluationSuccess
  | GuardrailFailure;

function assertWorkflowGuardrails(input: {
  treatmentStatus?: string;
  recordType?: OfflineStorageRecordType;
  containsConfidentialClientData?: boolean;
  containsConfidentialClientNotes?: boolean;
  isEncrypted?: boolean;
  paidAiEnabled?: boolean;
  filingReady?: boolean;
}): string[] {
  const errors: string[] = [];

  if (typeof input.treatmentStatus === 'string') {
    if (input.treatmentStatus.trim().toLowerCase() === 'good_law') {
      errors.push(
        'Status "good_law" is prohibited. Use verified non-good_law treatment statuses backed by evidence metadata.'
      );
    } else {
      const check = validatePrecedentTreatment({
        status: input.treatmentStatus as PrecedentTreatmentStatus,
        evidenceCount: 1,
      });
      if (!check.ok) {
        errors.push(...check.errors);
      }
    }
  }

  if (input.paidAiEnabled === true) {
    errors.push('paidAiEnabled is hard-disabled (false) across CLPAV4.');
  }

  if (input.filingReady === true) {
    errors.push('filingReady cannot be set to true; all compiled outputs require advocate verification.');
  }

  const hasConfidentialFlag =
    input.containsConfidentialClientData === true ||
    input.containsConfidentialClientNotes === true;

  if (hasConfidentialFlag || input.recordType === 'client_note' || input.recordType === 'case_file_note') {
    const storageCheck = canPersistToUnencryptedLocalStorage({
      recordType: input.recordType ?? 'client_note',
      containsConfidentialClientData: hasConfidentialFlag || true,
      isEncrypted: input.isEncrypted === true,
    });
    if (!storageCheck.allowed) {
      errors.push(storageCheck.reason);
    }
  }

  return errors;
}

function normalizeQueryTokens(raw: string): string[] {
  return raw
    .toLowerCase()
    .replace(/[^a-z0-9\u0a00-\u0a7f\u0900-\u097f\s_-]+/g, ' ')
    .split(/\s+/)
    .map((t) => t.trim())
    .filter((t) => t.length > 0);
}

function matchesAllTokens(haystack: string, tokens: string[]): boolean {
  if (tokens.length === 0) return false;
  const lower = haystack.toLowerCase();
  return tokens.every((tok) => lower.includes(tok));
}

export function evaluateCitationAlertRule(
  rule: CitationAlertWatchRuleInput
): CitationAlertEvaluationResult {
  const errors = assertWorkflowGuardrails(rule);

  const trimmedQuery = (rule.watchQuery ?? '').trim();
  if (trimmedQuery.length < 2 || trimmedQuery.length > 160) {
    errors.push('watchQuery must be between 2 and 160 characters.');
  }

  if (!['statute', 'precedent', 'court_update'].includes(rule.targetType)) {
    errors.push('targetType must be one of: statute, precedent, court_update.');
  }

  if (!['daily', 'weekly', 'immediate_demo'].includes(rule.cadence)) {
    errors.push('cadence must be one of: daily, weekly, immediate_demo.');
  }

  if (errors.length > 0) {
    return { ok: false, statusCode: 422, errors };
  }

  const tokens = normalizeQueryTokens(trimmedQuery);
  const courtFilter = rule.courtFilter ?? 'all';

  const statutoryMatches = STATUTORY_MAPPINGS.filter((mapping) => {
    const searchable = [
      mapping.id,
      mapping.axis,
      mapping.correspondence,
      mapping.title.en,
      mapping.title.pa,
      mapping.title.hi,
      ...mapping.legacyProvisions.map((p) => `${p.statute} ${p.section} ${p.label}`),
      ...mapping.newProvisions.map((p) => `${p.statute} ${p.section} ${p.label}`),
    ].join(' ');
    return matchesAllTokens(searchable, tokens);
  });

  // Validate every matched precedent link through validatePrecedentRelationship
  // so full evidence metadata is enforced at runtime.
  const precedentMatches = PRECEDENT_RELATIONSHIP_GRAPH.filter((link) => {
    const validation = validatePrecedentRelationship(link);
    if (!validation.ok) return false;
    const searchable = [
      link.citingCaseId,
      link.targetCaseId,
      link.relationshipType,
      link.sourceReference,
      link.paragraphOrExcerptRef,
      link.verificationRecordId,
    ].join(' ');
    return matchesAllTokens(searchable, tokens);
  });

  const courtUpdateMatches = PUNJAB_LEGAL_UPDATES.filter((upd) => {
    if (courtFilter !== 'all' && upd.court !== courtFilter) return false;
    const searchable = [
      upd.id,
      upd.court,
      upd.topics.join(' '),
      upd.headline.en,
      upd.headline.pa,
      upd.headline.hi,
      upd.practiceSummary.en,
      upd.punjabPracticeNote.en,
      upd.linkedStatutoryMappingIds.join(' '),
      upd.linkedCaseIds.join(' '),
      upd.precedentTreatment,
    ].join(' ');
    return matchesAllTokens(searchable, tokens);
  });

  const clientNoteProbe = canPersistToUnencryptedLocalStorage({
    recordType: 'client_note',
    containsConfidentialClientData: true,
    isEncrypted: false,
  });

  const defaultLabel: LocalizedWorkflowText = rule.label ?? {
    en: `Custom Watch: ${trimmedQuery}`,
    pa: `ਕਸਟਮ ਅਲਰਟ: ${trimmedQuery}`,
    hi: `कस्टम अलर्ट: ${trimmedQuery}`,
  };

  return {
    ok: true,
    rule: {
      id: rule.id || 'custom-watch-rule',
      label: defaultLabel,
      targetType: rule.targetType,
      watchQuery: trimmedQuery,
      courtFilter,
      cadence: rule.cadence,
    },
    demoLabel: 'DRAFT · SYNTHETIC DEMO',
    filingReady: false,
    totalMatches:
      statutoryMatches.length + precedentMatches.length + courtUpdateMatches.length,
    statutoryMatches,
    precedentMatches,
    courtUpdateMatches,
    storagePolicy: {
      nonSensitiveWatchPreferencesAllowed: true,
      confidentialClientNotesAllowedInLocalStorage: false,
      clientNotesDecisionReason: clientNoteProbe.reason,
    },
    disclaimer: COURT_WORKFLOWS_DISCLAIMER,
  };
}

// ---------------------------------------------------------------------------
// Phase 62 — Punjab Court Procedure Workflow Checklists
// ---------------------------------------------------------------------------

export type CourtWorkflowId =
  | 'anticipatory-bail-bnss-482'
  | 'regular-bail-surety-bond'
  | 'zero-fir-magistrate-175'
  | 'ndps-seizure-trial-scrutiny'
  | 'phhc-quashing-bnss-528';

export interface WorkflowChecklistStep {
  id: string;
  stage: LocalizedWorkflowText;
  title: LocalizedWorkflowText;
  detail: LocalizedWorkflowText;
  requiredDocument: LocalizedWorkflowText;
  mandatory: boolean;
}

export interface PunjabCourtWorkflow {
  id: CourtWorkflowId;
  title: LocalizedWorkflowText;
  courtVenue: LocalizedWorkflowText;
  statuteAnchor: string;
  summary: LocalizedWorkflowText;
  linkedForumIds: readonly CourtForumId[];
  linkedDraftingTemplateIds: readonly DraftingTemplateId[];
  linkedStatutoryMappingIds: readonly string[];
  officialPortalUrl: string;
  steps: readonly WorkflowChecklistStep[];
}

export const PUNJAB_COURT_WORKFLOWS: readonly PunjabCourtWorkflow[] = [
  {
    id: 'anticipatory-bail-bnss-482',
    title: {
      en: 'Anticipatory Bail Filing Workflow (BNSS s. 482)',
      pa: 'ਪੇਸ਼ਗੀ ਜ਼ਮਾਨਤ ਦਾਇਰ ਕਰਨ ਦੀ ਪ੍ਰਕਿਰਿਆ (BNSS ਧਾਰਾ 482)',
      hi: 'अग्रिम जमानत दायर करने की प्रक्रिया (BNSS धारा 482)',
    },
    courtVenue: {
      en: 'Sessions Court Sangrur & Punjab & Haryana High Court',
      pa: 'ਸੈਸ਼ਨ ਕੋਰਟ ਸੰਗਰੂਰ ਅਤੇ ਪੰਜਾਬ ਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ',
      hi: 'सत्र न्यायालय संगरूर एवं पंजाब व हरियाणा उच्च न्यायालय',
    },
    statuteAnchor: 'BNSS s. 482 (formerly CrPC s. 438)',
    summary: {
      en: 'Step-by-step pre-arrest bail scrutiny, FIR copy verification, Sessions first-instance check, and P&H High Court filing pack outline.',
      pa: 'ਗ੍ਰਿਫ਼ਤਾਰੀ ਤੋਂ ਪਹਿਲਾਂ ਜ਼ਮਾਨਤ ਦੀ ਜਾਂਚ, FIR ਕਾਪੀ ਦੀ ਤਸਦੀਕ, ਸੈਸ਼ਨ ਕੋਰਟ ਪੜਾਅ ਅਤੇ ਹਾਈ ਕੋਰਟ ਫਾਈਲਿੰਗ ਰੂਪ-ਰੇਖਾ।',
      hi: 'गिरफ्तारी-पूर्व जमानत जांच, FIR प्रति सत्यापन, सत्र न्यायालय प्रथम स्तर और उच्च न्यायालय फाइलिंग रूपरेखा।',
    },
    linkedForumIds: ['sangrur-sessions', 'phhc-chandigarh'],
    linkedDraftingTemplateIds: ['anticipatory-bail'],
    linkedStatutoryMappingIds: ['map-crpc-438-bnss-482', 'map-crpc-154-bnss-173'],
    officialPortalUrl: 'https://highcourtchd.gov.in/',
    steps: [
      {
        id: 'ab-step-1',
        stage: { en: 'Stage 1 · FIR & Jurisdiction', pa: 'ਪੜਾਅ 1 · FIR ਅਤੇ ਅਧਿਕਾਰ ਖੇਤਰ', hi: 'चरण 1 · FIR और क्षेत्राधिकार' },
        title: { en: 'Verify FIR / DDR & Police Station Jurisdiction', pa: 'FIR / DDR ਅਤੇ ਥਾਣੇ ਦੇ ਅਧਿਕਾਰ ਖੇਤਰ ਦੀ ਪੁਸ਼ਟੀ', hi: 'FIR / DDR और थाना क्षेत्राधिकार की पुष्टि' },
        detail: {
          en: 'Obtain certified or e-FIR copy, verify BNS/BNSS vs IPC/CrPC transitional applicability (FIR date before or on/after 1 July 2024), and confirm Sangrur/Sunam Sessions jurisdiction.',
          pa: 'FIR ਕਾਪੀ ਪ੍ਰਾਪਤ ਕਰੋ, 1 ਜੁਲਾਈ 2024 ਤੋਂ ਪਹਿਲਾਂ ਜਾਂ ਬਾਅਦ BNS/BNSS ਲਾਗੂ ਹੋਣ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ ਅਤੇ ਸੰਗਰੂਰ/ਸੁਨਾਮ ਸੈਸ਼ਨ ਅਧਿਕਾਰ ਖੇਤਰ ਚੈੱਕ ਕਰੋ।',
          hi: 'FIR प्रति प्राप्त करें, 1 जुलाई 2024 के अनुसार BNS/BNSS लागू होने की पुष्टि करें और संगरूर/सुनाम सत्र क्षेत्राधिकार जांचें।',
        },
        requiredDocument: { en: 'Attested FIR Copy & True Translation (if Gurmukhi)', pa: 'ਤਸਦੀਕਸ਼ੁਦਾ FIR ਕਾਪੀ ਅਤੇ ਅੰਗਰੇਜ਼ੀ ਅਨੁਵਾਦ', hi: 'सत्यापित FIR प्रति एवं अंग्रेजी अनुवाद' },
        mandatory: true,
      },
      {
        id: 'ab-step-2',
        stage: { en: 'Stage 2 · Statutory Bar Check', pa: 'ਪੜਾਅ 2 · ਕਾਨੂੰਨੀ ਰੋਕ ਦੀ ਜਾਂਚ', hi: 'चरण 2 · वैधानिक रोक जांच' },
        title: { en: 'Screen Special-Statute Anticipatory Bail Bars', pa: 'ਵਿਸ਼ੇਸ਼ ਕਾਨੂੰਨਾਂ ਅਧੀਨ ਪੇਸ਼ਗੀ ਜ਼ਮਾਨਤ ਰੋਕਾਂ ਦੀ ਜਾਂਚ', hi: 'विशेष अधिनियमों में अग्रिम जमानत रोक की जांच' },
        detail: {
          en: 'Check whether SC/ST Act s. 18, NDPS commercial quantity, or BNSS s. 482(4) statutory exclusions apply before drafting.',
          pa: 'ਡਰਾਫਟ ਤੋਂ ਪਹਿਲਾਂ SC/ST ਐਕਟ ਧਾਰਾ 18, NDPS ਵਪਾਰਕ ਮਾਤਰਾ ਜਾਂ BNSS ਧਾਰਾ 482(4) ਦੀਆਂ ਰੋਕਾਂ ਦੀ ਜਾਂਚ ਕਰੋ।',
          hi: 'ड्राफ्टिंग से पहले SC/ST अधिनियम धारा 18, NDPS वाणिज्यिक मात्रा या BNSS धारा 482(4) की रोक जांचें।',
        },
        requiredDocument: { en: 'Statutory Offence Matrix & Antecedent Disclosure Note', pa: 'ਅਪਰਾਧ ਸਾਰਣੀ ਅਤੇ ਪਿਛਲੇ ਕੇਸਾਂ ਦਾ ਵੇਰਵਾ', hi: 'अपराध तालिका एवं पूर्व मामलों का विवरण' },
        mandatory: true,
      },
      {
        id: 'ab-step-3',
        stage: { en: 'Stage 3 · Petition & Affidavit', pa: 'ਪੜਾਅ 3 · ਅਰਜ਼ੀ ਅਤੇ ਹਲਫ਼ਨਾਮਾ', hi: 'चरण 3 · याचिका एवं शपथपत्र' },
        title: { en: 'Prepare BNSS s. 482 Grounds, Index & Affidavit', pa: 'BNSS ਧਾਰਾ 482 ਆਧਾਰ, ਇੰਡੈਕਸ ਅਤੇ ਹਲਫ਼ਨਾਮਾ ਤਿਆਰ ਕਰੋ', hi: 'BNSS धारा 482 आधार, इंडेक्स एवं शपथपत्र तैयार करें' },
        detail: {
          en: 'Include joining-investigation undertaking, roots in Sangrur/Sunam, non-requirement of custodial interrogation, and disclosure of prior bail applications.',
          pa: 'ਜਾਂਚ ਵਿੱਚ ਸ਼ਾਮਲ ਹੋਣ ਦਾ ਵਾਅਦਾ, ਸੰਗਰੂਰ/ਸੁਨਾਮ ਵਿੱਚ ਰਿਹਾਇਸ਼, ਹਿਰਾਸਤੀ ਪੁੱਛਗਿੱਛ ਦੀ ਲੋੜ ਨਾ ਹੋਣ ਅਤੇ ਪਿਛਲੀਆਂ ਅਰਜ਼ੀਆਂ ਦਾ ਵੇਰਵਾ ਸ਼ਾਮਲ ਕਰੋ।',
          hi: 'जांच में शामिल होने का वचन, संगरूर/सुनाम में निवास, हिरासती पूछताछ की आवश्यकता न होना और पूर्व आवेदनों का विवरण दें।',
        },
        requiredDocument: { en: 'Bail Petition, Supporting Affidavit & Vakalatnama', pa: 'ਜ਼ਮਾਨਤ ਅਰਜ਼ੀ, ਹਲਫ਼ਨਾਮਾ ਅਤੇ ਵਕਾਲਤਨਾਮਾ', hi: 'जमानत याचिका, शपथपत्र एवं वकालतनामा' },
        mandatory: true,
      },
      {
        id: 'ab-step-4',
        stage: { en: 'Stage 4 · Advance Copy & Notice', pa: 'ਪੜਾਅ 4 · ਅਡਵਾਂਸ ਕਾਪੀ ਅਤੇ ਨੋਟਿਸ', hi: 'चरण 4 · अग्रिम प्रति एवं नोटिस' },
        title: { en: 'Serve Advance Copy to Public Prosecutor / AG Punjab', pa: 'ਪਬਲਿਕ ਪ੍ਰੋਸੀਕਿਊਟਰ / AG ਪੰਜਾਬ ਨੂੰ ਅਡਵਾਂਸ ਕਾਪੀ ਦਿਓ', hi: 'लोक अभियोजक / AG पंजाब को अग्रिम प्रति दें' },
        detail: {
          en: 'Serve advance copy with receipt/acknowledgement for Sessions Court Sangrur or Office of Advocate General Punjab (for P&H High Court).',
          pa: 'ਸੈਸ਼ਨ ਕੋਰਟ ਸੰਗਰੂਰ ਵਿੱਚ PP ਜਾਂ ਹਾਈ ਕੋਰਟ ਲਈ AG ਪੰਜਾਬ ਦਫ਼ਤਰ ਨੂੰ ਅਡਵਾਂਸ ਕਾਪੀ ਦੇ ਕੇ ਰਸੀਦ ਲਓ।',
          hi: 'सत्र न्यायालय संगरूर में PP या उच्च न्यायालय हेतु AG पंजाब कार्यालय को अग्रिम प्रति देकर रसीद लें।',
        },
        requiredDocument: { en: 'Advance Notice Receipt & Case Filing Proforma', pa: 'ਅਡਵਾਂਸ ਨੋਟਿਸ ਰਸੀਦ ਅਤੇ ਫਾਈਲਿੰਗ ਪ੍ਰੋਫਾਰਮਾ', hi: 'अग्रिम नोटिस रसीद एवं फाइलिंग प्रोफार्मा' },
        mandatory: true,
      },
      {
        id: 'ab-step-5',
        stage: { en: 'Stage 5 · Interim Order & Joining', pa: 'ਪੜਾਅ 5 · ਅੰਤਰਿਮ ਹੁਕਮ ਅਤੇ ਜਾਂਚ', hi: 'चरण 5 · अंतरिम आदेश एवं जांच' },
        title: { en: 'Track Interim Protection & IO Joining Memo', pa: 'ਅੰਤਰਿਮ ਸੁਰੱਖਿਆ ਅਤੇ IO ਕੋਲ ਸ਼ਾਮਲ ਹੋਣ ਦਾ ਰਿਕਾਰਡ', hi: 'अंतरिम संरक्षण एवं IO के समक्ष उपस्थिति रिकॉर्ड' },
        detail: {
          en: 'Record certified interim order, prepare surety bond readiness, and verify written proof of joining investigation before confirmation hearing.',
          pa: 'ਅੰਤਰਿਮ ਹੁਕਮ ਦੀ ਤਸਦੀਕਸ਼ੁਦਾ ਕਾਪੀ, ਜ਼ਮਾਨਤੀ ਬਾਂਡ ਦੀ ਤਿਆਰੀ ਅਤੇ ਪੁਸ਼ਟੀ ਸੁਣਵਾਈ ਤੋਂ ਪਹਿਲਾਂ ਜਾਂਚ ਵਿੱਚ ਸ਼ਾਮਲ ਹੋਣ ਦਾ ਸਬੂਤ ਰੱਖੋ।',
          hi: 'अंतरिम आदेश की सत्यापित प्रति, जमानती बांड की तैयारी और पुष्टि सुनवाई से पहले जांच में शामिल होने का प्रमाण रखें।',
        },
        requiredDocument: { en: 'Certified Interim Order & Joining Investigation Proof', pa: 'ਅੰਤਰਿਮ ਹੁਕਮ ਕਾਪੀ ਅਤੇ ਜਾਂਚ ਸ਼ਮੂਲੀਅਤ ਸਬੂਤ', hi: 'अंतरिम आदेश प्रति एवं जांच उपस्थिति प्रमाण' },
        mandatory: false,
      },
    ],
  },
  {
    id: 'regular-bail-surety-bond',
    title: {
      en: 'Regular Bail & Surety Verification Workflow (BNSS s. 480 / 483)',
      pa: 'ਰੈਗੂਲਰ ਜ਼ਮਾਨਤ ਅਤੇ ਜ਼ਮਾਨਤੀ ਤਸਦੀਕ ਪ੍ਰਕਿਰਿਆ (BNSS ਧਾਰਾ 480 / 483)',
      hi: 'नियमित जमानत एवं जमानती सत्यापन प्रक्रिया (BNSS धारा 480 / 483)',
    },
    courtVenue: {
      en: 'Sunam SDJM / Sangrur Judicial Magistrate & Sessions Court',
      pa: 'ਸੁਨਾਮ SDJM / ਸੰਗਰੂਰ ਜੁਡੀਸ਼ੀਅਲ ਮੈਜਿਸਟ੍ਰੇਟ ਅਤੇ ਸੈਸ਼ਨ ਕੋਰਟ',
      hi: 'सुनाम SDJM / संगरूर न्यायिक मजिस्ट्रेट एवं सत्र न्यायालय',
    },
    statuteAnchor: 'BNSS s. 480 / 483 (formerly CrPC s. 437 / 439)',
    summary: {
      en: 'Post-arrest custody timeline, default-bail (BNSS s. 187) check, bail application before Magistrate/Sessions, and surety bond release checklist.',
      pa: 'ਗ੍ਰਿਫ਼ਤਾਰੀ ਤੋਂ ਬਾਅਦ ਹਿਰਾਸਤ ਦੀ ਮਿਆਦ, ਡਿਫਾਲਟ ਜ਼ਮਾਨਤ (BNSS 187) ਜਾਂਚ, ਜ਼ਮਾਨਤ ਅਰਜ਼ੀ ਅਤੇ ਜ਼ਮਾਨਤੀ ਬਾਂਡ ਰਿਹਾਈ ਚੈੱਕਲਿਸਟ।',
      hi: 'गिरफ्तारी पश्चात अभिरक्षा अवधि, डिफ़ॉल्ट जमानत (BNSS 187) जांच, जमानत आवेदन एवं जमानती बांड रिहाई चेकलिस्ट।',
    },
    linkedForumIds: ['sunam-sdjm', 'sangrur-sessions'],
    linkedDraftingTemplateIds: ['regular-bail'],
    linkedStatutoryMappingIds: ['map-crpc-438-bnss-482', 'map-crpc-154-bnss-173'],
    officialPortalUrl: 'https://services.ecourts.gov.in/',
    steps: [
      {
        id: 'rb-step-1',
        stage: { en: 'Stage 1 · Custody & Remand Audit', pa: 'ਪੜਾਅ 1 · ਹਿਰਾਸਤ ਅਤੇ ਰਿਮਾਂਡ ਜਾਂਚ', hi: 'चरण 1 · अभिरक्षा एवं रिमांड जांच' },
        title: { en: 'Verify Arrest Memo, Remand Orders & 60/90-Day Clock', pa: 'ਗ੍ਰਿਫ਼ਤਾਰੀ ਮੈਮੋ, ਰਿਮਾਂਡ ਹੁਕਮ ਅਤੇ 60/90 ਦਿਨਾਂ ਦੀ ਮਿਆਦ ਜਾਂਚੋ', hi: 'गिरफ्तारी मेमो, रिमांड आदेश एवं 60/90 दिन अवधि जांचें' },
        detail: {
          en: 'Inspect arrest date/time, grounds of arrest communication, judicial custody start date, and whether statutory default bail under BNSS s. 187(3) has accrued.',
          pa: 'ਗ੍ਰਿਫ਼ਤਾਰੀ ਦੀ ਤਾਰੀਖ/ਸਮਾਂ, ਗ੍ਰਿਫ਼ਤਾਰੀ ਦੇ ਕਾਰਨਾਂ ਦੀ ਸੂਚਨਾ, ਜੁਡੀਸ਼ੀਅਲ ਹਿਰਾਸਤ ਅਤੇ BNSS ਧਾਰਾ 187(3) ਅਧੀਨ ਡਿਫਾਲਟ ਜ਼ਮਾਨਤ ਦੀ ਜਾਂਚ ਕਰੋ।',
          hi: 'गिरफ्तारी तिथि/समय, कारणों की सूचना, न्यायिक अभिरक्षा और BNSS धारा 187(3) के तहत डिफ़ॉल्ट जमानत की जांच करें।',
        },
        requiredDocument: { en: 'Arrest Memo, Remand Sheets & Custody Certificate', pa: 'ਗ੍ਰਿਫ਼ਤਾਰੀ ਮੈਮੋ, ਰਿਮਾਂਡ ਸ਼ੀਟਾਂ ਅਤੇ ਹਿਰਾਸਤ ਸਰਟੀਫਿਕੇਟ', hi: 'गिरफ्तारी मेमो, रिमांड शीट एवं अभिरक्षा प्रमाणपत्र' },
        mandatory: true,
      },
      {
        id: 'rb-step-2',
        stage: { en: 'Stage 2 · Challan & Role Scrutiny', pa: 'ਪੜਾਅ 2 · ਚਲਾਨ ਅਤੇ ਭੂਮਿਕਾ ਜਾਂਚ', hi: 'चरण 2 · चालान एवं भूमिका जांच' },
        title: { en: 'Check Final Report (Challan) Status & Parity', pa: 'ਚਲਾਨ (BNSS 193) ਸਥਿਤੀ ਅਤੇ ਸਹਿ-ਮੁਲਜ਼ਮ ਬਰਾਬਰੀ ਜਾਂਚੋ', hi: 'चालान (BNSS 193) स्थिति एवं सह-अभियुक्त समता जांचें' },
        detail: {
          en: 'Review whether investigation is complete, recovery is already effected, and whether similarly placed co-accused have been granted bail.',
          pa: 'ਜਾਂਚ ਪੂਰੀ ਹੋਣ, ਬਰਾਮਦਗੀ ਹੋ ਚੁੱਕੀ ਹੋਣ ਅਤੇ ਸਹਿ-ਮੁਲਜ਼ਮਾਂ ਨੂੰ ਮਿਲੀ ਜ਼ਮਾਨਤ (parity) ਦੀ ਜਾਂਚ ਕਰੋ।',
          hi: 'जांच पूर्णता, बरामदगी और समान स्थिति वाले सह-अभियुक्तों को मिली जमानत (पैरिटी) की जांच करें।',
        },
        requiredDocument: { en: 'Challan Index / Co-Accused Bail Orders', pa: 'ਚਲਾਨ ਇੰਡੈਕਸ / ਸਹਿ-ਮੁਲਜ਼ਮ ਜ਼ਮਾਨਤ ਹੁਕਮ', hi: 'चालान इंडेक्स / सह-अभियुक्त जमानत आदेश' },
        mandatory: true,
      },
      {
        id: 'rb-step-3',
        stage: { en: 'Stage 3 · Forum Filing', pa: 'ਪੜਾਅ 3 · ਅਦਾਲਤ ਵਿੱਚ ਫਾਈਲਿੰਗ', hi: 'चरण 3 · न्यायालय में फाइलिंग' },
        title: { en: 'File BNSS s. 480 (Magistrate) or s. 483 (Sessions) Petition', pa: 'BNSS ਧਾਰਾ 480 (ਮੈਜਿਸਟ੍ਰੇਟ) ਜਾਂ 483 (ਸੈਸ਼ਨ) ਅਰਜ਼ੀ ਦਾਇਰ ਕਰੋ', hi: 'BNSS धारा 480 (मजिस्ट्रेट) या 483 (सत्र) याचिका दायर करें' },
        detail: {
          en: 'Attach certified Magistrate dismissal order if moving Sessions Court Sangrur under BNSS s. 483.',
          pa: 'ਸੈਸ਼ਨ ਕੋਰਟ ਸੰਗਰੂਰ ਵਿੱਚ BNSS ਧਾਰਾ 483 ਅਧੀਨ ਜਾਣ ਵੇਲੇ ਮੈਜਿਸਟ੍ਰੇਟ ਦੇ ਰੱਦ ਹੁਕਮ ਦੀ ਤਸਦੀਕਸ਼ੁਦਾ ਕਾਪੀ ਨਾਲ ਲਾਓ।',
          hi: 'सत्र न्यायालय संगरूर में BNSS धारा 483 के अंतर्गत जाते समय मजिस्ट्रेट के अस्वीकृति आदेश की सत्यापित प्रति संलग्न करें।',
        },
        requiredDocument: { en: 'Regular Bail Application, Lower Court Order & Vakalatnama', pa: 'ਰੈਗੂਲਰ ਜ਼ਮਾਨਤ ਅਰਜ਼ੀ, ਹੇਠਲੀ ਅਦਾਲਤ ਦਾ ਹੁਕਮ ਅਤੇ ਵਕਾਲਤਨਾਮਾ', hi: 'नियमित जमानत आवेदन, निचली अदालत का आदेश एवं वकालतनामा' },
        mandatory: true,
      },
      {
        id: 'rb-step-4',
        stage: { en: 'Stage 4 · Surety Papers', pa: 'ਪੜਾਅ 4 · ਜ਼ਮਾਨਤੀ ਦਸਤਾਵੇਜ਼', hi: 'चरण 4 · जमानती दस्तावेज' },
        title: { en: 'Assemble Local Surety Bond & Solvency Verification', pa: 'ਸਥਾਨਕ ਜ਼ਮਾਨਤੀ ਬਾਂਡ ਅਤੇ ਹੈਸੀਅਤ ਤਸਦੀਕ ਤਿਆਰ ਕਰੋ', hi: 'स्थानीय जमानती बांड एवं हैसियत सत्यापन तैयार करें' },
        detail: {
          en: 'Prepare personal bond, local surety affidavit, Jamabandi / RC / FDR valuation as ordered by Sunam/Sangrur Court, and Lambardar / Numberdar identification.',
          pa: 'ਨਿੱਜੀ ਬਾਂਡ, ਜ਼ਮਾਨਤੀ ਹਲਫ਼ਨਾਮਾ, ਜਮ੍ਹਾਂਬੰਦੀ / RC / FDR ਅਤੇ ਨੰਬਰਦਾਰ ਪਛਾਣ ਤਿਆਰ ਕਰੋ।',
          hi: 'व्यक्तिगत बांड, जमानती शपथपत्र, जमाबंदी / RC / FDR एवं नंबरदार पहचान तैयार करें।',
        },
        requiredDocument: { en: 'Bail Bond, Surety Affidavit, ID Proof & Solvency Paper', pa: 'ਜ਼ਮਾਨਤੀ ਬਾਂਡ, ਹਲਫ਼ਨਾਮਾ, ਪਛਾਣ ਪੱਤਰ ਅਤੇ ਮਾਲਕੀ ਦਸਤਾਵੇਜ਼', hi: 'जमानती बांड, शपथपत्र, पहचान पत्र एवं संपत्ति कागज' },
        mandatory: true,
      },
      {
        id: 'rb-step-5',
        stage: { en: 'Stage 5 · Release Robkar', pa: 'ਪੜਾਅ 5 · ਰਿਹਾਈ ਰੋਬਕਾਰ', hi: 'चरण 5 · रिहाई रोबकार' },
        title: { en: 'Verify Acceptance Order & Jail Release Warrant (Robkar)', pa: 'ਮਨਜ਼ੂਰੀ ਹੁਕਮ ਅਤੇ ਜੇਲ੍ਹ ਰਿਹਾਈ ਵਾਰੰਟ (ਰੋਬਕਾਰ) ਦੀ ਪੁਸ਼ਟੀ', hi: 'स्वीकृति आदेश एवं जेल रिहाई वारंट (रोबकार) की पुष्टि' },
        detail: {
          en: 'Confirm accurate FIR number, sections, accused parentage, and District Jail Sangrur dispatch details on the release warrant.',
          pa: 'ਰਿਹਾਈ ਵਾਰੰਟ ਉੱਤੇ FIR ਨੰਬਰ, ਧਾਰਾਵਾਂ, ਪਿਤਾ ਦਾ ਨਾਂ ਅਤੇ ਜ਼ਿਲ੍ਹਾ ਜੇਲ੍ਹ ਸੰਗਰੂਰ ਦੇ ਵੇਰਵਿਆਂ ਦੀ ਸ਼ੁੱਧਤਾ ਜਾਂਚੋ।',
          hi: 'रिहाई वारंट पर FIR संख्या, धाराएँ, पिता का नाम और जिला जेल संगरूर के विवरण की सटीकता जांचें।',
        },
        requiredDocument: { en: 'Verified Release Warrant (Robkar) & Next Peshi Date', pa: 'ਤਸਦੀਕਸ਼ੁਦਾ ਰਿਹਾਈ ਰੋਬਕਾਰ ਅਤੇ ਅਗਲੀ ਪੇਸ਼ੀ ਤਾਰੀਖ', hi: 'सत्यापित रिहाई रोबकार एवं अगली पेशी तिथि' },
        mandatory: false,
      },
    ],
  },
  {
    id: 'zero-fir-magistrate-175',
    title: {
      en: 'Zero-FIR & Magistrate Direction Application Workflow (BNSS s. 173 / 175(3))',
      pa: 'ਜ਼ੀਰੋ-FIR ਅਤੇ ਮੈਜਿਸਟ੍ਰੇਟ ਨਿਰਦੇਸ਼ ਅਰਜ਼ੀ ਪ੍ਰਕਿਰਿਆ (BNSS ਧਾਰਾ 173 / 175(3))',
      hi: 'जीरो-FIR एवं मजिस्ट्रेट निर्देश आवेदन प्रक्रिया (BNSS धारा 173 / 175(3))',
    },
    courtVenue: {
      en: 'Sunam SDJM / Sangrur Judicial Magistrate (First Class)',
      pa: 'ਸੁਨਾਮ SDJM / ਸੰਗਰੂਰ ਜੁਡੀਸ਼ੀਅਲ ਮੈਜਿਸਟ੍ਰੇਟ (ਪਹਿਲਾ ਦਰਜਾ)',
      hi: 'सुनाम SDJM / संगरूर न्यायिक मजिस्ट्रेट (प्रथम श्रेणी)',
    },
    statuteAnchor: 'BNSS s. 173 & s. 175(3) (formerly CrPC s. 154 & 156(3))',
    summary: {
      en: 'Structured compliance checklist for Zero-FIR / e-FIR registration, mandatory SSP representation under BNSS s. 173(4), and sworn affidavit before Magistrate under s. 175(3).',
      pa: 'ਜ਼ੀਰੋ-FIR / e-FIR ਦਰਜ ਕਰਵਾਉਣ, BNSS ਧਾਰਾ 173(4) ਅਧੀਨ SSP ਨੂੰ ਦਰਖ਼ਾਸਤ ਅਤੇ ਧਾਰਾ 175(3) ਅਧੀਨ ਮੈਜਿਸਟ੍ਰੇਟ ਅੱਗੇ ਹਲਫ਼ਨਾਮੇ ਦੀ ਚੈੱਕਲਿਸਟ।',
      hi: 'जीरो-FIR / e-FIR पंजीकरण, BNSS धारा 173(4) के तहत SSP को आवेदन एवं धारा 175(3) के अंतर्गत मजिस्ट्रेट के समक्ष शपथपत्र की चेकलिस्ट।',
    },
    linkedForumIds: ['sunam-sdjm'],
    linkedDraftingTemplateIds: ['regular-bail'],
    linkedStatutoryMappingIds: ['map-crpc-154-bnss-173', 'map-iea-65b-bsa-63'],
    officialPortalUrl: 'https://services.ecourts.gov.in/',
    steps: [
      {
        id: 'zf-step-1',
        stage: { en: 'Stage 1 · SHO Complaint / Zero-FIR', pa: 'ਪੜਾਅ 1 · SHO ਸ਼ਿਕਾਇਤ / ਜ਼ੀਰੋ-FIR', hi: 'चरण 1 · SHO शिकायत / जीरो-FIR' },
        title: { en: 'Document Cognizable Offence Report & 3-Day e-FIR Signature', pa: 'ਕੋਗਨੀਜ਼ੇਬਲ ਅਪਰਾਧ ਸ਼ਿਕਾਇਤ ਅਤੇ 3-ਦਿਨਾਂ e-FIR ਦਸਤਖ਼ਤ', hi: 'संज्ञेय अपराध शिकायत एवं 3-दिवसीय e-FIR हस्ताक्षर' },
        detail: {
          en: 'Preserve dated receipt of written/electronic complaint submitted to SHO regardless of territorial jurisdiction under BNSS s. 173(1).',
          pa: 'BNSS ਧਾਰਾ 173(1) ਅਧੀਨ ਥਾਣਾ ਅਧਿਕਾਰ ਖੇਤਰ ਤੋਂ ਬਿਨਾਂ SHO ਨੂੰ ਦਿੱਤੀ ਲਿਖਤੀ/ਇਲੈਕਟ੍ਰਾਨਿਕ ਸ਼ਿਕਾਇਤ ਦੀ ਤਾਰੀਖ਼ੀ ਰਸੀਦ ਸੰਭਾਲੋ।',
          hi: 'BNSS धारा 173(1) के अंतर्गत क्षेत्राधिकार की परवाह किए बिना SHO को दी गई लिखित/इलेक्ट्रॉनिक शिकायत की तिथिबद्ध रसीद सुरक्षित रखें।',
        },
        requiredDocument: { en: 'Dated SHO Complaint Copy & Diary Number Receipt', pa: 'SHO ਸ਼ਿਕਾਇਤ ਕਾਪੀ ਅਤੇ ਡਾਇਰੀ ਨੰਬਰ ਰਸੀਦ', hi: 'SHO शिकायत प्रति एवं डायरी संख्या रसीद' },
        mandatory: true,
      },
      {
        id: 'zf-step-2',
        stage: { en: 'Stage 2 · SSP Escalation (BNSS 173(4))', pa: 'ਪੜਾਅ 2 · SSP ਨੂੰ ਦਰਖ਼ਾਸਤ (BNSS 173(4))', hi: 'चरण 2 · SSP को अभ्यावेदन (BNSS 173(4))' },
        title: { en: 'Send Registered Post / Trackable Representation to SSP Sangrur', pa: 'SSP ਸੰਗਰੂਰ ਨੂੰ ਰਜਿਸਟਰਡ ਡਾਕ ਰਾਹੀਂ ਦਰਖ਼ਾਸਤ ਭੇਜੋ', hi: 'SSP संगरूर को पंजीकृत डाक से अभ्यावेदन भेजें' },
        detail: {
          en: 'Mandatory prerequisite before moving the Magistrate under BNSS s. 175(3); preserve postal receipt and delivery tracking.',
          pa: 'BNSS ਧਾਰਾ 175(3) ਅਧੀਨ ਮੈਜਿਸਟ੍ਰੇਟ ਕੋਲ ਜਾਣ ਤੋਂ ਪਹਿਲਾਂ ਲਾਜ਼ਮੀ ਸ਼ਰਤ; ਡਾਕ ਰਸੀਦ ਅਤੇ ਡਿਲੀਵਰੀ ਟ੍ਰੈਕਿੰਗ ਸੰਭਾਲੋ।',
          hi: 'BNSS धारा 175(3) के अंतर्गत मजिस्ट्रेट के पास जाने से पूर्व अनिवार्य शर्त; डाक रसीद और वितरण ट्रैकिंग संलग्न करें।',
        },
        requiredDocument: { en: 'SSP Representation Copy, Postal Receipt & Tracking Proof', pa: 'SSP ਦਰਖ਼ਾਸਤ ਕਾਪੀ, ਡਾਕ ਰਸੀਦ ਅਤੇ ਟ੍ਰੈਕਿੰਗ ਸਬੂਤ', hi: 'SSP आवेदन प्रति, डाक रसीद एवं ट्रैकिंग प्रमाण' },
        mandatory: true,
      },
      {
        id: 'zf-step-3',
        stage: { en: 'Stage 3 · Sworn Affidavit & Evidence', pa: 'ਪੜਾਅ 3 · ਹਲਫ਼ਨਾਮਾ ਅਤੇ ਸਬੂਤ', hi: 'चरण 3 · शपथपत्र एवं साक्ष्य' },
        title: { en: 'Attach Sworn Affidavit & BSA s. 63 Certificate for Digital Proof', pa: 'ਹਲਫ਼ਨਾਮਾ ਅਤੇ ਡਿਜੀਟਲ ਸਬੂਤ ਲਈ BSA ਧਾਰਾ 63 ਸਰਟੀਫਿਕੇਟ ਲਾਓ', hi: 'शपथपत्र एवं डिजिटल साक्ष्य हेतु BSA धारा 63 प्रमाणपत्र संलग्न करें' },
        detail: {
          en: 'BNSS s. 175(3) expressly requires an application supported by affidavit; annex medical MLR, CCTV/call records with BSA s. 63 certificate where applicable.',
          pa: 'BNSS ਧਾਰਾ 175(3) ਅਧੀਨ ਹਲਫ਼ਨਾਮਾ ਲਾਜ਼ਮੀ ਹੈ; ਮੈਡੀਕਲ MLR ਅਤੇ ਡਿਜੀਟਲ ਸਬੂਤ ਨਾਲ BSA ਧਾਰਾ 63 ਸਰਟੀਫਿਕੇਟ ਲਾਓ।',
          hi: 'BNSS धारा 175(3) के तहत शपथपत्र अनिवार्य है; मेडिकल MLR एवं डिजिटल साक्ष्य के साथ BSA धारा 63 प्रमाणपत्र संलग्न करें।',
        },
        requiredDocument: { en: 'Sworn Affidavit, MLR / Documentary Annexures & BSA s. 63 Note', pa: 'ਹਲਫ਼ਨਾਮਾ, MLR / ਦਸਤਾਵੇਜ਼ ਅਤੇ BSA 63 ਨੋਟ', hi: 'शपथपत्र, MLR / दस्तावेज एवं BSA 63 नोट' },
        mandatory: true,
      },
      {
        id: 'zf-step-4',
        stage: { en: 'Stage 4 · Public Servant Safeguard', pa: 'ਪੜਾਅ 4 · ਲੋਕ ਸੇਵਕ ਸੁਰੱਖਿਆ ਜਾਂਚ', hi: 'चरण 4 · लोक सेवक सुरक्षा जांच' },
        title: { en: 'Check BNSS s. 175(4) Safeguard if Public Servant Named', pa: 'ਜੇ ਲੋਕ ਸੇਵਕ ਨਾਮਜ਼ਦ ਹੈ ਤਾਂ BNSS ਧਾਰਾ 175(4) ਦੀ ਜਾਂਚ ਕਰੋ', hi: 'यदि लोक सेवक नामजद है तो BNSS धारा 175(4) की जांच करें' },
        detail: {
          en: 'Note that under BNSS s. 175(4), Magistrate must seek a report from a superior officer and hear the public servant before directing investigation for acts in official duty.',
          pa: 'BNSS ਧਾਰਾ 175(4) ਅਧੀਨ ਸਰਕਾਰੀ ਡਿਊਟੀ ਨਾਲ ਸਬੰਧਤ ਕਾਰਵਾਈ ਲਈ ਮੈਜਿਸਟ੍ਰੇਟ ਵੱਲੋਂ ਉੱਚ ਅਧਿਕਾਰੀ ਦੀ ਰਿਪੋਰਟ ਮੰਗਣੀ ਲਾਜ਼ਮੀ ਹੈ।',
          hi: 'BNSS धारा 175(4) के तहत पदीय कर्तव्य से जुड़े कृत्य में मजिस्ट्रेट को वरिष्ठ अधिकारी की रिपोर्ट मंगानी होती है।',
        },
        requiredDocument: { en: 'Role Classification Note (Private vs Public Servant)', pa: 'ਭੂਮਿਕਾ ਵਰਗੀਕਰਣ ਨੋਟ (ਨਿੱਜੀ ਬਨਾਮ ਲੋਕ ਸੇਵਕ)', hi: 'भूमिका वर्गीकरण नोट (निजी बनाम लोक सेवक)' },
        mandatory: true,
      },
      {
        id: 'zf-step-5',
        stage: { en: 'Stage 5 · Status Report Monitoring', pa: 'ਪੜਾਅ 5 · ਸਟੇਟਸ ਰਿਪੋਰਟ ਨਿਗਰਾਨੀ', hi: 'चरण 5 · स्टेटस रिपोर्ट निगरानी' },
        title: { en: 'Track Magistrate Police Report & Speaking Order', pa: 'ਮੈਜਿਸਟ੍ਰੇਟ ਪੁਲਿਸ ਰਿਪੋਰਟ ਅਤੇ ਸਪੀਕਿੰਗ ਹੁਕਮ ਦੀ ਨਿਗਰਾਨੀ', hi: 'मजिस्ट्रेट पुलिस रिपोर्ट एवं सकारण आदेश की निगरानी' },
        detail: {
          en: 'Prepare submissions on why police investigation is necessary versus private complaint procedure under BNSS s. 223.',
          pa: 'BNSS ਧਾਰਾ 223 ਅਧੀਨ ਨਿੱਜੀ ਸ਼ਿਕਾਇਤ ਦੀ ਬਜਾਏ ਪੁਲਿਸ ਜਾਂਚ ਕਿਉਂ ਜ਼ਰੂਰੀ ਹੈ, ਇਸ ਬਾਰੇ ਦਲੀਲਾਂ ਤਿਆਰ ਕਰੋ।',
          hi: 'BNSS धारा 223 के अंतर्गत निजी शिकायत के बजाय पुलिस जांच क्यों आवश्यक है, इस पर तर्क तैयार करें।',
        },
        requiredDocument: { en: 'Written Submissions & Police Action-Taken Report Copy', pa: 'ਲਿਖਤੀ ਦਲੀਲਾਂ ਅਤੇ ਪੁਲਿਸ ਐਕਸ਼ਨ-ਟੇਕਨ ਰਿਪੋਰਟ', hi: 'लिखित तर्क एवं पुलिस कार्यवाही रिपोर्ट प्रति' },
        mandatory: false,
      },
    ],
  },
  {
    id: 'ndps-seizure-trial-scrutiny',
    title: {
      en: 'NDPS Search, Recovery Memo & Trial Scrutiny Workflow',
      pa: 'NDPS ਤਲਾਸ਼ੀ, ਬਰਾਮਦਗੀ ਮੈਮੋ ਅਤੇ ਟਰਾਇਲ ਜਾਂਚ ਪ੍ਰਕਿਰਿਆ',
      hi: 'NDPS तलाशी, बरामदगी मेमो एवं विचारण जांच प्रक्रिया',
    },
    courtVenue: {
      en: 'Special Court (NDPS), Sangrur & Punjab & Haryana High Court',
      pa: 'ਸਪੈਸ਼ਲ ਕੋਰਟ (NDPS), ਸੰਗਰੂਰ ਅਤੇ ਪੰਜਾਬ ਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ',
      hi: 'स्पेशल कोर्ट (NDPS), संगरूर एवं पंजाब व हरियाणा उच्च न्यायालय',
    },
    statuteAnchor: 'NDPS Act ss. 42, 50, 52A, 37 · BSA s. 23 & s. 63',
    summary: {
      en: 'Defence & prosecution scrutiny checklist for NDPS search compliance, Section 52A Magistrate sampling inventory, FSL chain of custody, and Section 37 bail rigours.',
      pa: 'NDPS ਤਲਾਸ਼ੀ ਪਾਲਣਾ, ਧਾਰਾ 52A ਮੈਜਿਸਟ੍ਰੇਟ ਸੈਂਪਲਿੰਗ ਇਨਵੈਂਟਰੀ, FSL ਚੇਨ ਆਫ਼ ਕਸਟਡੀ ਅਤੇ ਧਾਰਾ 37 ਜ਼ਮਾਨਤ ਸ਼ਰਤਾਂ ਦੀ ਜਾਂਚ ਚੈੱਕਲਿਸਟ।',
      hi: 'NDPS तलाशी अनुपालन, धारा 52A मजिस्ट्रेट सैंपलिंग इन्वेंट्री, FSL चेन ऑफ कस्टडी एवं धारा 37 जमानत शर्तों की जांच चेकलिस्ट।',
    },
    linkedForumIds: ['sangrur-sessions'],
    linkedDraftingTemplateIds: ['regular-bail'],
    linkedStatutoryMappingIds: ['map-iea-25-27-bsa-23', 'map-iea-65b-bsa-63'],
    officialPortalUrl: 'https://highcourtchd.gov.in/',
    steps: [
      {
        id: 'ndps-step-1',
        stage: { en: 'Stage 1 · Sec. 42 Secret Information', pa: 'ਪੜਾਅ 1 · ਧਾਰਾ 42 ਗੁਪਤ ਸੂਚਨਾ', hi: 'चरण 1 · धारा 42 गुप्त सूचना' },
        title: { en: 'Audit Section 42 Writing-Down & 72-Hour Superior Dispatch', pa: 'ਧਾਰਾ 42 ਲਿਖਤੀ ਰਿਕਾਰਡ ਅਤੇ 72 ਘੰਟਿਆਂ ਵਿੱਚ ਉੱਚ ਅਧਿਕਾਰੀ ਨੂੰ ਭੇਜਣ ਦੀ ਜਾਂਚ', hi: 'धारा 42 लिखित अभिलेख एवं 72 घंटे में वरिष्ठ अधिकारी को प्रेषण की जांच' },
        detail: {
          en: 'Compare ruqa timing, DDR entry, and dispatch register proof for secret information searches between sunset and sunrise.',
          pa: 'ਰੁੱਕਾ ਸਮਾਂ, DDR ਐਂਟਰੀ ਅਤੇ ਸੂਰਜ ਡੁੱਬਣ ਤੋਂ ਸੂਰਜ ਚੜ੍ਹਨ ਦਰਮਿਆਨ ਤਲਾਸ਼ੀ ਲਈ ਉੱਚ ਅਧਿਕਾਰੀ ਨੂੰ ਭੇਜੀ ਸੂਚਨਾ ਦਾ ਮਿਲਾਨ ਕਰੋ।',
          hi: 'रुक्का समय, DDR प्रविष्टि और सूर्यास्त से सूर्योदय के बीच तलाशी हेतु वरिष्ठ अधिकारी को भेजी सूचना का मिलान करें।',
        },
        requiredDocument: { en: 'Ruqa Copy, DDR Extract & Section 42 Dispatch Register', pa: 'ਰੁੱਕਾ ਕਾਪੀ, DDR ਨਕਲ ਅਤੇ ਧਾਰਾ 42 ਰਜਿਸਟਰ', hi: 'रुक्का प्रति, DDR अंश एवं धारा 42 प्रेषण रजिस्टर' },
        mandatory: true,
      },
      {
        id: 'ndps-step-2',
        stage: { en: 'Stage 2 · Sec. 50 Personal Search', pa: 'ਪੜਾਅ 2 · ਧਾਰਾ 50 ਨਿੱਜੀ ਤਲਾਸ਼ੀ', hi: 'चरण 2 · धारा 50 व्यक्तिगत तलाशी' },
        title: { en: 'Verify Section 50 Notice, Consent Memo & Gazetted Officer Presence', pa: 'ਧਾਰਾ 50 ਨੋਟਿਸ, ਸਹਿਮਤੀ ਮੈਮੋ ਅਤੇ ਗਜ਼ਟਿਡ ਅਫ਼ਸਰ ਦੀ ਹਾਜ਼ਰੀ ਜਾਂਚੋ', hi: 'धारा 50 नोटिस, सहमति मेमो एवं राजपत्रित अधिकारी की उपस्थिति जांचें' },
        detail: {
          en: 'Distinguish personal search vs vehicle/bag search, check whether right to be searched before a Magistrate or Gazetted Officer was explained in Punjabi/understandable language.',
          pa: 'ਨਿੱਜੀ ਤਲਾਸ਼ੀ ਬਨਾਮ ਵਾਹਨ/ਬੈਗ ਤਲਾਸ਼ੀ ਦਾ ਫ਼ਰਕ ਜਾਂਚੋ ਅਤੇ ਦੇਖੋ ਕਿ ਅਧਿਕਾਰ ਪੰਜਾਬੀ/ਸਮਝ ਆਉਣ ਵਾਲੀ ਭਾਸ਼ਾ ਵਿੱਚ ਦੱਸੇ ਗਏ ਸਨ।',
          hi: 'व्यक्तिगत तलाशी बनाम वाहन/बैग तलाशी का अंतर जांचें और देखें कि अधिकार समझ आने वाली भाषा में बताए गए थे।',
        },
        requiredDocument: { en: 'Consent / Non-Consent Memo & Recovery Memo', pa: 'ਸਹਿਮਤੀ / ਅਸਹਿਮਤੀ ਮੈਮੋ ਅਤੇ ਬਰਾਮਦਗੀ ਮੈਮੋ', hi: 'सहमति / असहमति मेमो एवं बरामदगी मेमो' },
        mandatory: true,
      },
      {
        id: 'ndps-step-3',
        stage: { en: 'Stage 3 · Sec. 52A Magistrate Sampling', pa: 'ਪੜਾਅ 3 · ਧਾਰਾ 52A ਮੈਜਿਸਟ੍ਰੇਟ ਸੈਂਪਲਿੰਗ', hi: 'चरण 3 · धारा 52A मजिस्ट्रेट सैंपलिंग' },
        title: { en: 'Inspect Section 52A Inventory, Photographs & Representative Samples', pa: 'ਧਾਰਾ 52A ਇਨਵੈਂਟਰੀ, ਫੋਟੋਆਂ ਅਤੇ ਮੈਜਿਸਟ੍ਰੇਟ ਸੈਂਪਲਾਂ ਦੀ ਜਾਂਚ', hi: 'धारा 52A इन्वेंट्री, फोटो एवं मजिस्ट्रेट सैंपल की जांच' },
        detail: {
          en: 'Check whether representative samples were drawn in the presence of the Illaqa Magistrate rather than solely at the spot, and verify seal impressions.',
          pa: 'ਜਾਂਚ ਕਰੋ ਕਿ ਨਮੂਨੇ ਮੌਕੇ ਦੀ ਬਜਾਏ ਇਲਾਕਾ ਮੈਜਿਸਟ੍ਰੇਟ ਦੀ ਹਾਜ਼ਰੀ ਵਿੱਚ ਕੱਢੇ ਗਏ ਸਨ ਅਤੇ ਮੋਹਰਾਂ (seals) ਦਾ ਮਿਲਾਨ ਕਰੋ।',
          hi: 'जांचें कि प्रतिनिधि नमूने मौके के बजाय इलाका मजिस्ट्रेट की उपस्थिति में निकाले गए थे और सील का मिलान करें।',
        },
        requiredDocument: { en: 'Section 52A Magistrate Order, Inventory & Sample Seal Sheet', pa: 'ਧਾਰਾ 52A ਮੈਜਿਸਟ੍ਰੇਟ ਹੁਕਮ, ਇਨਵੈਂਟਰੀ ਅਤੇ ਸੀਲ ਸ਼ੀਟ', hi: 'धारा 52A मजिस्ट्रेट आदेश, इन्वेंट्री एवं सील शीट' },
        mandatory: true,
      },
      {
        id: 'ndps-step-4',
        stage: { en: 'Stage 4 · Malkhana & FSL Chain', pa: 'ਪੜਾਅ 4 · ਮਾਲਖਾਨਾ ਅਤੇ FSL ਚੇਨ', hi: 'चरण 4 · मालखाना एवं FSL चेन' },
        title: { en: 'Verify Register No. 19, Form M-29 & FSL Mohali Receipt Delay', pa: 'ਰਜਿਸਟਰ ਨੰ. 19, ਫਾਰਮ M-29 ਅਤੇ FSL ਮੋਹਾਲੀ ਰਸੀਦ ਦੇਰੀ ਦੀ ਜਾਂਚ', hi: 'रजिस्टर नं. 19, फॉर्म M-29 एवं FSL मोहाली प्राप्ति विलंब की जांच' },
        detail: {
          en: 'Audit link evidence (MHC & carrier constable affidavits), seal custody, weight discrepancy, and electronic videography certificate under BSA s. 63.',
          pa: 'ਲਿੰਕ ਸਬੂਤ (MHC ਅਤੇ ਕੈਰੀਅਰ ਕਾਂਸਟੇਬਲ ਹਲਫ਼ਨਾਮੇ), ਮੋਹਰ ਸੰਭਾਲ, ਵਜ਼ਨ ਅੰਤਰ ਅਤੇ BSA ਧਾਰਾ 63 ਵੀਡੀਓਗ੍ਰਾਫੀ ਸਰਟੀਫਿਕੇਟ ਜਾਂਚੋ।',
          hi: 'लिंक साक्ष्य (MHC व वाहक सिपाही शपथपत्र), सील अभिरक्षा, वजन अंतर एवं BSA धारा 63 वीडियोग्राफी प्रमाणपत्र जांचें।',
        },
        requiredDocument: { en: 'Register 19 Copy, Form M-29, FSL Report & BSA s. 63 Certificate', pa: 'ਰਜਿਸਟਰ 19 ਕਾਪੀ, ਫਾਰਮ M-29, FSL ਰਿਪੋਰਟ ਅਤੇ BSA 63 ਸਰਟੀਫਿਕੇਟ', hi: 'रजिस्टर 19 प्रति, फॉर्म M-29, FSL रिपोर्ट एवं BSA 63 प्रमाणपत्र' },
        mandatory: true,
      },
      {
        id: 'ndps-step-5',
        stage: { en: 'Stage 5 · Quantity & Sec. 37 Bail', pa: 'ਪੜਾਅ 5 · ਮਾਤਰਾ ਅਤੇ ਧਾਰਾ 37 ਜ਼ਮਾਨਤ', hi: 'चरण 5 · मात्रा एवं धारा 37 जमानत' },
        title: { en: 'Classify Small / Intermediate / Commercial Quantity & Sec. 37 Twin Test', pa: 'ਛੋਟੀ / ਦਰਮਿਆਨੀ / ਵਪਾਰਕ ਮਾਤਰਾ ਅਤੇ ਧਾਰਾ 37 ਦੀਆਂ ਦੋ ਸ਼ਰਤਾਂ', hi: 'अल्प / मध्यवर्ती / वाणिज्यिक मात्रा एवं धारा 37 की दो शर्तें' },
        detail: {
          en: 'Verify exact contraband notification threshold and prepare trial-delay / custody / procedural non-compliance submissions.',
          pa: 'ਨੋਟੀਫਿਕੇਸ਼ਨ ਅਨੁਸਾਰ ਮਾਤਰਾ ਦੀ ਹੱਦ ਅਤੇ ਟਰਾਇਲ ਦੇਰੀ / ਹਿਰਾਸਤ / ਪ੍ਰਕਿਰਿਆਤਮਕ ਖਾਮੀਆਂ ਦੀਆਂ ਦਲੀਲਾਂ ਤਿਆਰ ਕਰੋ।',
          hi: 'अधिसूचना के अनुसार मात्रा सीमा और विचारण विलंब / अभिरक्षा / प्रक्रियात्मक त्रुटियों पर तर्क तैयार करें।',
        },
        requiredDocument: { en: 'Quantity Notification Table & Custody/Trial Timeline Sheet', pa: 'ਮਾਤਰਾ ਨੋਟੀਫਿਕੇਸ਼ਨ ਸਾਰਣੀ ਅਤੇ ਟਰਾਇਲ ਸਮਾਂ-ਰੇਖਾ', hi: 'मात्रा अधिसूचना तालिका एवं विचारण समयरेखा' },
        mandatory: false,
      },
    ],
  },
  {
    id: 'phhc-quashing-bnss-528',
    title: {
      en: 'High Court FIR Quashing Petition Workflow (P&H HC · BNSS s. 528)',
      pa: 'ਹਾਈ ਕੋਰਟ FIR ਰੱਦ (Quashing) ਪਟੀਸ਼ਨ ਪ੍ਰਕਿਰਿਆ (P&H HC · BNSS ਧਾਰਾ 528)',
      hi: 'उच्च न्यायालय FIR निरस्तीकरण (Quashing) याचिका प्रक्रिया (P&H HC · BNSS धारा 528)',
    },
    courtVenue: {
      en: 'Punjab & Haryana High Court, Chandigarh',
      pa: 'ਪੰਜਾਬ ਅਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ, ਚੰਡੀਗੜ੍ਹ',
      hi: 'पंजाब एवं हरियाणा उच्च न्यायालय, चंडीगढ़',
    },
    statuteAnchor: 'BNSS s. 528 (formerly CrPC s. 482)',
    summary: {
      en: 'End-to-end CRM-M quashing workflow for merits or compromise quashing before P&H High Court, including trial-court statement recording and Kulwinder Singh / Gian Singh screening.',
      pa: 'ਪੰਜਾਬ ਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ ਵਿੱਚ ਮੈਰਿਟ ਜਾਂ ਸਮਝੌਤੇ (compromise) ਆਧਾਰਿਤ CRM-M ਰੱਦ ਪਟੀਸ਼ਨ, ਟਰਾਇਲ ਕੋਰਟ ਬਿਆਨ ਅਤੇ ਕਾਨੂੰਨੀ ਮਾਪਦੰਡਾਂ ਦੀ ਚੈੱਕਲਿਸਟ।',
      hi: 'पंजाब एवं हरियाणा उच्च न्यायालय में गुण-दोष या समझौते पर आधारित CRM-M निरस्तीकरण याचिका, विचारण न्यायालय बयान और विधिक मानदंड चेकलिस्ट।',
    },
    linkedForumIds: ['phhc-chandigarh'],
    linkedDraftingTemplateIds: ['quashing-petition'],
    linkedStatutoryMappingIds: ['map-crpc-154-bnss-173', 'map-ipc-415-420-bns-318'],
    officialPortalUrl: 'https://highcourtchd.gov.in/',
    steps: [
      {
        id: 'quash-step-1',
        stage: { en: 'Stage 1 · Maintainability Screen', pa: 'ਪੜਾਅ 1 · ਯੋਗਤਾ ਜਾਂਚ', hi: 'चरण 1 · पोषणीयता जांच' },
        title: { en: 'Screen Merits Grounds vs Compromise Quashing Exclusions', pa: 'ਮੈਰਿਟ ਆਧਾਰ ਬਨਾਮ ਸਮਝੌਤਾ ਰੱਦ ਰੋਕਾਂ ਦੀ ਜਾਂਚ', hi: 'गुण-दोष आधार बनाम समझौता निरस्तीकरण अपवादों की जांच' },
        detail: {
          en: 'Verify whether offences are predominantly civil/private/matrimonial or fall within heinous/special-statute exclusions where compromise quashing is ordinarily refused.',
          pa: 'ਜਾਂਚ ਕਰੋ ਕਿ ਅਪਰਾਧ ਨਿੱਜੀ/ਵਿਆਹੁਤਾ/ਸਿਵਲ ਪ੍ਰਕਿਰਤੀ ਦੇ ਹਨ ਜਾਂ ਗੰਭੀਰ ਅਪਰਾਧਾਂ ਦੀਆਂ ਰੋਕਾਂ ਅਧੀਨ ਆਉਂਦੇ ਹਨ।',
          hi: 'जांचें कि अपराध निजी/वैवाहिक/दीवानी प्रकृति के हैं या जघन्य अपराधों के अपवादों के अंतर्गत आते हैं।',
        },
        requiredDocument: { en: 'FIR, Challan/Status Note & Compromise Deed (if applicable)', pa: 'FIR, ਚਲਾਨ ਸਥਿਤੀ ਨੋਟ ਅਤੇ ਸਮਝੌਤਾ ਲਿਖਤ', hi: 'FIR, चालान स्थिति नोट एवं समझौता विलेख' },
        mandatory: true,
      },
      {
        id: 'quash-step-2',
        stage: { en: 'Stage 2 · Paperbook & Translation', pa: 'ਪੜਾਅ 2 · ਪੇਪਰਬੁੱਕ ਅਤੇ ਅਨੁਵਾਦ', hi: 'चरण 2 · पेपरबुक एवं अनुवाद' },
        title: { en: 'Compile P&H HC CRM-M Index, Dates & True Translations', pa: 'P&H HC CRM-M ਇੰਡੈਕਸ, ਤਾਰੀਖ਼ਾਂ ਅਤੇ ਸਹੀ ਅੰਗਰੇਜ਼ੀ ਅਨੁਵਾਦ ਤਿਆਰ ਕਰੋ', hi: 'P&H HC CRM-M इंडेक्स, तिथि-क्रम एवं सही अंग्रेजी अनुवाद तैयार करें' },
        detail: {
          en: 'Ensure every Punjabi (Gurmukhi) annexure carries a certified true English translation, pagination, and High Court Rules & Orders formatting.',
          pa: 'ਹਰੇਕ ਪੰਜਾਬੀ ਅਨੈਕਸਚਰ ਦਾ ਤਸਦੀਕਸ਼ੁਦਾ ਅੰਗਰੇਜ਼ੀ ਅਨੁਵਾਦ, ਪੇਜੀਨੇਸ਼ਨ ਅਤੇ ਹਾਈ ਕੋਰਟ ਨਿਯਮਾਂ ਅਨੁਸਾਰ ਫਾਰਮੈਟ ਯਕੀਨੀ ਬਣਾਓ।',
          hi: 'प्रत्येक पंजाबी संलग्नक का सत्यापित अंग्रेजी अनुवाद, पृष्ठांकन और उच्च न्यायालय नियमों के अनुसार प्रारूप सुनिश्चित करें।',
        },
        requiredDocument: { en: 'CRM-M Petition, Synopsis, Translated Annexures & Power of Attorney', pa: 'CRM-M ਪਟੀਸ਼ਨ, ਸੰਖੇਪ, ਅਨੁਵਾਦਿਤ ਅਨੈਕਸਚਰ ਅਤੇ ਵਕਾਲਤਨਾਮਾ', hi: 'CRM-M याचिका, सारांश, अनूदित संलग्नक एवं वकालतनामा' },
        mandatory: true,
      },
      {
        id: 'quash-step-3',
        stage: { en: 'Stage 3 · PO & Partial Quashing Check', pa: 'ਪੜਾਅ 3 · PO ਅਤੇ ਅੰਸ਼ਕ ਰੱਦ ਜਾਂਚ', hi: 'चरण 3 · PO एवं आंशिक निरस्तीकरण जांच' },
        title: { en: 'Verify Proclaimed Offender (PO) Status & All-Accused Array', pa: 'ਭਗੌੜਾ (PO) ਸਥਿਤੀ ਅਤੇ ਸਾਰੇ ਮੁਲਜ਼ਮਾਂ ਦੀ ਸ਼ਮੂਲੀਅਤ ਜਾਂਚੋ', hi: 'उद्घोषित अपराधी (PO) स्थिति एवं सभी अभियुक्तों का पक्षकार होना जांचें' },
        detail: {
          en: 'Confirm whether any petitioner is declared PO, whether cross-version/DDR exists, and whether all affected complainants/victims are impleaded.',
          pa: 'ਪੁਸ਼ਟੀ ਕਰੋ ਕਿ ਕੋਈ ਪਟੀਸ਼ਨਰ PO ਤਾਂ ਨਹੀਂ, ਕੋਈ ਕਰਾਸ-ਕੇਸ ਤਾਂ ਨਹੀਂ ਅਤੇ ਸਾਰੇ ਸ਼ਿਕਾਇਤਕਰਤਾ/ਪੀੜਤ ਪਾਰਟੀ ਬਣਾਏ ਗਏ ਹਨ।',
          hi: 'पुष्टि करें कि कोई याची PO तो नहीं, कोई क्रॉस-केस तो नहीं और सभी शिकायतकर्ता/पीड़ित पक्षकार बनाए गए हैं।',
        },
        requiredDocument: { en: 'Affidavit of Non-PO Status & Complete Memo of Parties', pa: 'ਗੈਰ-PO ਹਲਫ਼ਨਾਮਾ ਅਤੇ ਪੂਰਾ ਮੈਮੋ ਆਫ਼ ਪਾਰਟੀਜ਼', hi: 'गैर-PO शपथपत्र एवं पूर्ण पक्षकार सूची' },
        mandatory: true,
      },
      {
        id: 'quash-step-4',
        stage: { en: 'Stage 4 · Trial Court Statement Direction', pa: 'ਪੜਾਅ 4 · ਟਰਾਇਲ ਕੋਰਟ ਬਿਆਨ ਨਿਰਦੇਸ਼', hi: 'चरण 4 · विचारण न्यायालय बयान निर्देश' },
        title: { en: 'Coordinate Sangrur / Sunam Trial Court Compromise Statements', pa: 'ਸੰਗਰੂਰ / ਸੁਨਾਮ ਟਰਾਇਲ ਕੋਰਟ ਵਿੱਚ ਸਮਝੌਤੇ ਦੇ ਬਿਆਨ ਦਰਜ ਕਰਵਾਓ', hi: 'संगरूर / सुनाम विचारण न्यायालय में समझौता बयान दर्ज कराएँ' },
        detail: {
          en: 'Upon High Court direction, produce parties with ID proofs before the Illaqa Magistrate / Trial Court within the stipulated window for genuineness report.',
          pa: 'ਹਾਈ ਕੋਰਟ ਦੇ ਨਿਰਦੇਸ਼ ’ਤੇ ਨਿਰਧਾਰਤ ਸਮੇਂ ਅੰਦਰ ਪਛਾਣ ਪੱਤਰਾਂ ਸਮੇਤ ਪਾਰਟੀਆਂ ਨੂੰ ਟਰਾਇਲ ਕੋਰਟ ਵਿੱਚ ਪੇਸ਼ ਕਰਕੇ ਰਿਪੋਰਟ ਭਿਜਵਾਓ।',
          hi: 'उच्च न्यायालय के निर्देश पर निर्धारित अवधि में पहचान पत्रों सहित पक्षकारों को विचारण न्यायालय में प्रस्तुत कर रिपोर्ट भिजवाएँ।',
        },
        requiredDocument: { en: 'High Court Direction Order, Party IDs & Magistrate Report', pa: 'ਹਾਈ ਕੋਰਟ ਹੁਕਮ, ਪਾਰਟੀ ID ਅਤੇ ਮੈਜਿਸਟ੍ਰੇਟ ਰਿਪੋਰਟ', hi: 'उच्च न्यायालय आदेश, पक्षकार ID एवं मजिस्ट्रेट रिपोर्ट' },
        mandatory: true,
      },
      {
        id: 'quash-step-5',
        stage: { en: 'Stage 5 · Final Order & Compliance', pa: 'ਪੜਾਅ 5 · ਅੰਤਿਮ ਹੁਕਮ ਅਤੇ ਪਾਲਣਾ', hi: 'चरण 5 · अंतिम आदेश एवं अनुपालन' },
        title: { en: 'Obtain Certified Quashing Order & File Before Trial Court / PS', pa: 'ਤਸਦੀਕਸ਼ੁਦਾ ਰੱਦ ਹੁਕਮ ਪ੍ਰਾਪਤ ਕਰਕੇ ਟਰਾਇਲ ਕੋਰਟ / ਥਾਣੇ ਵਿੱਚ ਦਾਖ਼ਲ ਕਰੋ', hi: 'सत्यापित निरस्तीकरण आदेश प्राप्त कर विचारण न्यायालय / थाने में दाखिल करें' },
        detail: {
          en: 'Verify cost deposit receipt (if imposed by P&H HC) and submit certified final order before Sangrur/Sunam court to consign proceedings.',
          pa: 'ਜੇ ਹਾਈ ਕੋਰਟ ਨੇ ਖ਼ਰਚਾ (cost) ਲਗਾਇਆ ਹੈ ਤਾਂ ਰਸੀਦ ਜਮ੍ਹਾਂ ਕਰਵਾਓ ਅਤੇ ਅੰਤਿਮ ਹੁਕਮ ਟਰਾਇਲ ਕੋਰਟ ਵਿੱਚ ਪੇਸ਼ ਕਰੋ।',
          hi: 'यदि उच्च न्यायालय ने कॉस्ट लगाई हो तो रसीद जमा करें और सत्यापित अंतिम आदेश विचारण न्यायालय में प्रस्तुत करें।',
        },
        requiredDocument: { en: 'Certified Final Order & Cost Compliance Receipt (if ordered)', pa: 'ਤਸਦੀਕਸ਼ੁਦਾ ਅੰਤਿਮ ਹੁਕਮ ਅਤੇ ਖ਼ਰਚਾ ਰਸੀਦ', hi: 'सत्यापित अंतिम आदेश एवं कॉस्ट रसीद' },
        mandatory: false,
      },
    ],
  },
] as const;

export function listPunjabCourtWorkflows(): readonly PunjabCourtWorkflow[] {
  return PUNJAB_COURT_WORKFLOWS;
}

export function getPunjabCourtWorkflow(
  workflowId: string
): PunjabCourtWorkflow | undefined {
  return PUNJAB_COURT_WORKFLOWS.find((wf) => wf.id === workflowId);
}

export interface CompileWorkflowOptions {
  language?: WorkflowLanguageMode;
  treatmentStatus?: string;
  recordType?: OfflineStorageRecordType;
  containsConfidentialClientData?: boolean;
  containsConfidentialClientNotes?: boolean;
  isEncrypted?: boolean;
  paidAiEnabled?: boolean;
  filingReady?: boolean;
}

export interface CompiledDocumentPackOutline {
  outlineTitle: string;
  courtVenue: string;
  statuteAnchor: string;
  demoBadge: 'DRAFT · SYNTHETIC DEMO';
  filingReady: false;
  generatedAtIso: string;
  sections: Array<{
    heading: string;
    items: string[];
  }>;
  mandatoryAdvocateChecklist: string[];
}

export interface CompiledWorkflowSuccess {
  ok: true;
  workflow: PunjabCourtWorkflow;
  progress: {
    completedCount: number;
    totalSteps: number;
    percentComplete: number;
    checkedStepIds: string[];
    remainingMandatoryStepIds: string[];
  };
  linkedForums: CourtForumProfile[];
  linkedDraftingTemplates: DraftingTemplateSpec[];
  linkedStatutoryMappings: StatutoryMappingRecord[];
  exportReadiness: BriefExportReadiness;
  documentPack: CompiledDocumentPackOutline;
  disclaimer: LocalizedWorkflowText;
}

export type CompiledWorkflowResult = CompiledWorkflowSuccess | GuardrailFailure;

export function compileCourtWorkflowChecklist(
  workflowId: string,
  checkedStepIds: readonly string[],
  options: CompileWorkflowOptions = {}
): CompiledWorkflowResult {
  const errors = assertWorkflowGuardrails(options);
  const workflow = getPunjabCourtWorkflow(workflowId);

  if (!workflow) {
    errors.push(`Unknown court workflow id "${workflowId}".`);
  }

  if (errors.length > 0 || !workflow) {
    return { ok: false, statusCode: 422, errors };
  }

  const language: WorkflowLanguageMode = options.language ?? 'en';
  const validStepIdSet = new Set(workflow.steps.map((s) => s.id));
  const sanitizedChecked = Array.from(
    new Set(checkedStepIds.filter((id) => validStepIdSet.has(id)))
  );
  const checkedSet = new Set(sanitizedChecked);

  const remainingMandatoryStepIds = workflow.steps
    .filter((s) => s.mandatory && !checkedSet.has(s.id))
    .map((s) => s.id);

  const linkedForums = COURT_FORUM_PROFILES.filter((f) =>
    workflow.linkedForumIds.includes(f.id)
  );
  const linkedDraftingTemplates = DRAFTING_TEMPLATES_PHASE56.filter((t) =>
    workflow.linkedDraftingTemplateIds.includes(t.id)
  );
  const linkedStatutoryMappings = STATUTORY_MAPPINGS.filter((m) =>
    workflow.linkedStatutoryMappingIds.includes(m.id)
  );

  // Enforce Mandatory Correction #6 via evaluateBriefExportReadiness (filingReady: false always)
  const exportReadiness = evaluateBriefExportReadiness(
    linkedStatutoryMappings.map((m) => ({
      id: m.id,
      title: m.title.en,
      editorialStage: m.editorialStage,
      verification: m.verification,
    }))
  );

  const completedCount = sanitizedChecked.length;
  const totalSteps = workflow.steps.length;
  const percentComplete =
    totalSteps > 0 ? Math.round((completedCount / totalSteps) * 100) : 0;

  const documentPack: CompiledDocumentPackOutline = {
    outlineTitle: formatWorkflowText(workflow.title, language),
    courtVenue: formatWorkflowText(workflow.courtVenue, language),
    statuteAnchor: workflow.statuteAnchor,
    demoBadge: 'DRAFT · SYNTHETIC DEMO',
    filingReady: exportReadiness.filingReady,
    generatedAtIso: new Date().toISOString(),
    sections: [
      {
        heading:
          language === 'pa'
            ? '1. ਚੈੱਕਲਿਸਟ ਪ੍ਰਗਤੀ ਅਤੇ ਲੋੜੀਂਦੇ ਦਸਤਾਵੇਜ਼'
            : language === 'hi'
              ? '1. चेकलिस्ट प्रगति एवं आवश्यक दस्तावेज'
              : '1. Procedural Steps & Required Documents',
        items: workflow.steps.map((step) => {
          const mark = checkedSet.has(step.id) ? '[DONE]' : '[PENDING]';
          return `${mark} ${formatWorkflowText(step.title, language)} — Doc: ${formatWorkflowText(step.requiredDocument, language)}`;
        }),
      },
      {
        heading:
          language === 'pa'
            ? '2. ਜੁੜੇ ਡਰਾਫਟਿੰਗ ਟੈਂਪਲੇਟ (Phase 56)'
            : language === 'hi'
              ? '2. संबद्ध ड्राफ्टिंग टेम्पलेट (Phase 56)'
              : '2. Linked Drafting Studio Templates (Phase 56)',
        items: linkedDraftingTemplates.map(
          (t) => `${t.title.en} (${t.statutoryHeading.en}) — /drafting-studio`
        ),
      },
      {
        heading:
          language === 'pa'
            ? '3. ਜੁੜੀਆਂ ਕਾਨੂੰਨੀ ਧਾਰਾਵਾਂ (Phase 41)'
            : language === 'hi'
              ? '3. संबद्ध वैधानिक प्रावधान (Phase 41)'
              : '3. Linked Statutory Mappings (Phase 41)',
        items: linkedStatutoryMappings.map(
          (m) => `${m.title.en} [${m.correspondence}]`
        ),
      },
    ],
    mandatoryAdvocateChecklist: exportReadiness.mandatoryChecklist,
  };

  return {
    ok: true,
    workflow,
    progress: {
      completedCount,
      totalSteps,
      percentComplete,
      checkedStepIds: sanitizedChecked,
      remainingMandatoryStepIds,
    },
    linkedForums,
    linkedDraftingTemplates,
    linkedStatutoryMappings,
    exportReadiness,
    documentPack,
    disclaimer: COURT_WORKFLOWS_DISCLAIMER,
  };
}
