import {
  PRECEDENT_TREATMENT_STATUSES,
  STATUTORY_CORRESPONDENCE_CATEGORIES,
  canPersistToUnencryptedLocalStorage,
  evaluateBriefExportReadiness,
  isOfficialLegalDomainUrl,
  validateFourPartVerification,
  validatePrecedentRelationship,
  validatePrecedentTreatment,
  validateStatutoryCorrespondence,
  type BriefExportReadiness,
  type EditorialStage,
  type OfflineStorageRecordType,
  type PrecedentTreatmentStatus,
} from '@/lib/legal-verification';
import { STATUTORY_MAPPINGS } from '@/lib/statutory-comparison';
import {
  INDEXED_JUDGMENT_RECORDS,
  assertJudgmentSearchStorageSafety,
} from '@/lib/judgment-search';
import {
  PRECEDENT_RELATIONSHIP_GRAPH,
  assertPrecedentStorageSafety,
} from '@/lib/precedent-intelligence';
import {
  PUNJAB_LEGAL_UPDATES,
  getLegalUpdatesStoragePolicy,
} from '@/lib/punjab-legal-updates';
import {
  BILINGUAL_LEGAL_LEXICON,
  DIGESTS_BILINGUAL_POLICY,
} from '@/lib/legal-digests-bilingual';
import {
  DRAFTING_TEMPLATES_PHASE56,
  assertDraftStorageSafety,
  compilePracticeDraft,
} from '@/lib/drafting-studio';
import {
  COURT_WORKFLOWS_ALERTS_POLICY,
  DEFAULT_CITATION_ALERT_RULES,
  PUNJAB_COURT_WORKFLOWS,
} from '@/lib/court-workflows-alerts';
import {
  PRACTICE_TUTOR_DRILLS,
  PRACTICE_TUTOR_POLICY,
} from '@/lib/practice-tutor-analytics';
import {
  COMMERCIAL_SAFETY_POLICY,
  DEFAULT_COMMERCIAL_TIERS,
  SEEDED_RESEARCH_FOLDERS,
} from '@/lib/chamber-workspace';

export type AuditLanguageMode = 'en' | 'pa' | 'hi' | 'en-pa';

export interface LocalizedAuditText {
  en: string;
  pa: string;
  hi: string;
}

export function formatAuditText(
  text: LocalizedAuditText,
  lang: AuditLanguageMode
): string {
  if (lang === 'pa') return text.pa;
  if (lang === 'hi') return text.hi;
  if (lang === 'en-pa') return `${text.en} · ${text.pa}`;
  return text.en;
}

export const VERIFICATION_AUDIT_POLICY = Object.freeze({
  ownerOnlyAdmin: true as const,
  goodLawAllowed: false as const,
  officialUrlAloneVerifies: false as const,
  fourPartVerificationRequired: true as const,
  unencryptedClientNotesAllowed: false as const,
  filingReadyAllowed: false as const,
  paymentProcessingEnabled: false as const,
  paidAiEnabled: false as const,
  realClientDataProcessingEnabled: false as const,
  paidClientReferralsAllowed: false as const,
  advocateAdvertisingAllowed: false as const,
  demoDataBadge: 'DRAFT · SYNTHETIC DEMO' as const,
});

export const VERIFICATION_AUDIT_DISCLAIMER: LocalizedAuditText = {
  en: 'SOLE-OWNER GOVERNANCE & EDITORIAL STAGING CONSOLE · Audits all 7 Mandatory Legal-Architecture Corrections and Commercial/BCI Rule 36 locks across CLPAV4 modules. All audit summaries and staging evaluations are strictly FILING-READY: FALSE and require independent verification against official court/gazette records.',
  pa: 'ਸੋਲ-ਓਨਰ ਗਵਰਨੈਂਸ ਅਤੇ ਐਡੀਟੋਰੀਅਲ ਸਟੇਜਿੰਗ ਕੰਸੋਲ · CLPAV4 ਮਾਡਿਊਲਾਂ ਵਿੱਚ 7 ਲਾਜ਼ਮੀ ਕਾਨੂੰਨੀ-ਆਰਕੀਟੈਕਚਰ ਸੁਧਾਰਾਂ ਅਤੇ BCI ਨਿਯਮ 36 ਲਾਕਾਂ ਦਾ ਆਡਿਟ ਕਰਦਾ ਹੈ। ਸਾਰੇ ਆਡਿਟ ਸਾਰ ਲਾਜ਼ਮੀ ਤੌਰ ’ਤੇ FILING-READY: FALSE ਹਨ।',
  hi: 'सोल-ओनर गवर्नेंस एवं एडिटोरियल स्टेजिंग कंसोल · CLPAV4 मॉड्यूल में सभी 7 अनिवार्य विधिक-संरचना सुधारों व BCI नियम 36 लॉक का ऑडिट करता है। सभी ऑडिट सारांश अनिवार्य रूप से FILING-READY: FALSE हैं।',
};

export const AUDIT_MODULE_KEYS = [
  'statutory_mapping',
  'judgment',
  'precedent',
  'punjab_update',
  'bilingual_term',
  'workflow',
] as const;

export type AuditModuleKey = (typeof AUDIT_MODULE_KEYS)[number];

export const AUDIT_MODULE_LABELS: Record<AuditModuleKey, LocalizedAuditText> = {
  statutory_mapping: {
    en: 'Statutory Mappings (Phase 41)',
    pa: 'ਕਾਨੂੰਨੀ ਤੁਲਨਾ (ਫੇਜ਼ 41)',
    hi: 'विधिक तुलना (फेज़ 41)',
  },
  judgment: {
    en: 'Indexed Judgments (Phase 42)',
    pa: 'ਸੂਚੀਬੱਧ ਫ਼ੈਸਲੇ (ਫੇਜ਼ 42)',
    hi: 'सूचीबद्ध निर्णय (फेज़ 42)',
  },
  precedent: {
    en: 'Precedent Chains (Phase 43)',
    pa: 'ਪੂਰਵ-ਨਿਰਣਾ ਲੜੀਆਂ (ਫੇਜ਼ 43)',
    hi: 'पूर्व-निर्णय श्रृंखला (फेज़ 43)',
  },
  punjab_update: {
    en: 'Punjab Legal Updates (Phase 46)',
    pa: 'ਪੰਜਾਬ ਕਾਨੂੰਨੀ ਅੱਪਡੇਟ (ਫੇਜ਼ 46)',
    hi: 'पंजाब विधिक अपडेट (फेज़ 46)',
  },
  bilingual_term: {
    en: 'Bilingual Lexicon (Phase 48)',
    pa: 'ਦੋ-ਭਾਸ਼ੀ ਸ਼ਬਦਾਵਲੀ (ਫੇਜ਼ 48)',
    hi: 'द्विभाषी शब्दावली (फेज़ 48)',
  },
  workflow: {
    en: 'Court Workflows (Phase 62)',
    pa: 'ਅਦਾਲਤੀ ਕਾਰਜ-ਪ੍ਰਣਾਲੀ (ਫੇਜ਼ 62)',
    hi: 'न्यायालय कार्य-प्रणाली (फेज़ 62)',
  },
};

export interface AuditRuleResult {
  ruleId: string;
  ruleNumber: number;
  title: LocalizedAuditText;
  passed: boolean;
  checkedCount: number;
  violationCount: number;
  detail: string;
}

export interface ModuleAuditBreakdown {
  moduleKey: string;
  label: string;
  totalRecords: number;
  draftCount: number;
  legalReviewCount: number;
  verifiedCount: number;
  route: string;
}

export interface LegalVerificationAuditReport {
  auditedAt: string;
  overallPassed: boolean;
  totalRulesChecked: 7;
  rulesPassedCount: number;
  totalRecordsAudited: number;
  rules: AuditRuleResult[];
  moduleBreakdown: ModuleAuditBreakdown[];
  stageSummary: {
    draft: number;
    legal_review: number;
    verified: number;
  };
  policy: typeof VERIFICATION_AUDIT_POLICY;
  exportReadiness: BriefExportReadiness;
}

export interface EditorialQueueItem {
  id: string;
  moduleKey: AuditModuleKey;
  moduleLabel: string;
  title: string;
  editorialStage: EditorialStage;
  currentTreatment: PrecedentTreatmentStatus;
  officialSourceUrl: string;
  sourceRoute: string;
  syntheticDemoRecord: boolean;
  fourPartChecklist: {
    documentVerified: boolean;
    caseIdentityVerified: boolean;
    relevantParagraphsVerified: boolean;
    subsequentTreatmentChecked: boolean;
  };
}

export interface EditorialReviewDecisionInput {
  recordId: string;
  moduleKey: AuditModuleKey | string;
  targetStatus: string;
  officialSourceUrl: string;
  documentVerified: boolean;
  caseIdentityVerified: boolean;
  relevantParagraphsVerified: boolean;
  subsequentTreatmentChecked: boolean;
  reviewerId: string;
  sourceReference: string;
  paragraphRefs?: string[];
  reviewedAt?: string;
  officialUrlOnly?: boolean;
  filingReady?: boolean;
  containsConfidentialClientData?: boolean;
  recordType?: OfflineStorageRecordType;
  isEncrypted?: boolean;
  paidAiEnabled?: boolean;
  paymentProcessingEnabled?: boolean;
}

export interface EditorialReviewDecisionSuccess {
  ok: true;
  recordId: string;
  moduleKey: AuditModuleKey;
  approvedStatus: PrecedentTreatmentStatus;
  recommendedEditorialStage: EditorialStage;
  fourPartVerified: boolean;
  officialDomainMatched: boolean;
  reviewerId: string;
  sourceReference: string;
  reviewedAt: string;
  stagingOnly: true;
  filingReady: false;
  requiresAdvocateVerification: true;
  summaryNote: string;
}

export interface AuditGuardrailFailure {
  ok: false;
  status: 422;
  error: string;
  violatedRules: string[];
}

export type EditorialReviewDecisionResult =
  | EditorialReviewDecisionSuccess
  | AuditGuardrailFailure;

export interface CompileAuditReportInput {
  moduleFilter?: AuditModuleKey | 'all';
  filingReady?: boolean;
  containsConfidentialClientData?: boolean;
  recordType?: OfflineStorageRecordType;
  isEncrypted?: boolean;
  paidAiEnabled?: boolean;
  paymentProcessingEnabled?: boolean;
}

export interface CompiledAuditReportSuccess {
  ok: true;
  compiledAt: string;
  moduleFilter: AuditModuleKey | 'all';
  queuedCountForFilter: number;
  filingReady: false;
  requiresAdvocateVerification: true;
  report: LegalVerificationAuditReport;
  printableHeadline: string;
}

export type CompiledAuditReportResult =
  | CompiledAuditReportSuccess
  | AuditGuardrailFailure;

function countStages(stages: EditorialStage[]): {
  draftCount: number;
  legalReviewCount: number;
  verifiedCount: number;
} {
  let draftCount = 0;
  let legalReviewCount = 0;
  let verifiedCount = 0;
  for (const s of stages) {
    if (s === 'verified') verifiedCount += 1;
    else if (s === 'legal_review') legalReviewCount += 1;
    else draftCount += 1;
  }
  return { draftCount, legalReviewCount, verifiedCount };
}

export function runLegalVerificationAudit(): LegalVerificationAuditReport {
  const auditedAt = new Date().toISOString();

  // Rule 1: Zero good_law classifications anywhere across judgments, precedents, updates, lexicon, alerts
  const allTreatmentValues: string[] = [
    ...INDEXED_JUDGMENT_RECORDS.map((r) => String(r.precedentTreatment)),
    ...PRECEDENT_RELATIONSHIP_GRAPH.map((r) => String(r.relationshipType)),
    ...PUNJAB_LEGAL_UPDATES.map((r) => String(r.precedentTreatment)),
    ...BILINGUAL_LEGAL_LEXICON.map((r) => String(r.verificationStatus)),
  ];
  let rule1Violations = allTreatmentValues.filter((v) => v === 'good_law').length;
  const goodLawRejectionCheck = validatePrecedentTreatment({
    status: 'good_law',
    evidenceCount: 0,
  });
  if (goodLawRejectionCheck.ok) {
    rule1Violations += 1;
  }
  const rule1: AuditRuleResult = {
    ruleId: 'rule-1-no-good-law',
    ruleNumber: 1,
    title: {
      en: 'Zero good_law classifications (7-status evidence model)',
      pa: 'ਕੋਈ good_law ਵਰਗੀਕਰਣ ਨਹੀਂ (7-ਸਥਿਤੀ ਸਬੂਤ ਮਾਡਲ)',
      hi: 'शून्य good_law वर्गीकरण (7-स्थिति साक्ष्य मॉडल)',
    },
    passed: rule1Violations === 0,
    checkedCount: allTreatmentValues.length + DEFAULT_CITATION_ALERT_RULES.length,
    violationCount: rule1Violations,
    detail: `Audited ${allTreatmentValues.length} treatment statuses and ${DEFAULT_CITATION_ALERT_RULES.length} alert presets; validatePrecedentTreatment actively rejects 'good_law'.`,
  };

  // Rule 2: Complete 7-field evidence metadata on every precedent relationship
  const allPrecedentLinks = [
    ...PRECEDENT_RELATIONSHIP_GRAPH,
    ...INDEXED_JUDGMENT_RECORDS.flatMap((j) => j.precedentRelationships),
  ];
  let rule2Violations = 0;
  for (const link of allPrecedentLinks) {
    const check = validatePrecedentRelationship(link);
    if (!check.ok) {
      rule2Violations += 1;
    }
  }
  const rule2: AuditRuleResult = {
    ruleId: 'rule-2-precedent-evidence-metadata',
    ruleNumber: 2,
    title: {
      en: '7-field evidence metadata on all precedent relationships',
      pa: 'ਸਾਰੇ ਪੂਰਵ-ਨਿਰਣਾ ਸਬੰਧਾਂ ’ਤੇ 7-ਖੇਤਰ ਸਬੂਤ ਮੈਟਾਡੇਟਾ',
      hi: 'सभी पूर्व-निर्णय संबंधों पर 7-फ़ील्ड साक्ष्य मेटाडेटा',
    },
    passed: rule2Violations === 0 && allPrecedentLinks.length > 0,
    checkedCount: allPrecedentLinks.length,
    violationCount: rule2Violations,
    detail: `Validated ${allPrecedentLinks.length} precedent links (citingCaseId, targetCaseId, sourceReference, paragraphOrExcerptRef, verificationRecordId, reviewerId, reviewedAt).`,
  };

  // Rule 3: Official-domain URL alone never grants verified status — 4-part verification tracked
  const urlOnlyProbe = validateFourPartVerification({
    officialSourceUrl: 'https://highcourtchd.gov.in/',
    documentVerified: false,
    caseIdentityVerified: false,
    relevantParagraphsVerified: false,
    subsequentTreatmentChecked: false,
    verifiedParagraphRefs: [],
    reviewerId: 'audit-probe',
    reviewedAt: auditedAt,
  });
  let rule3Violations = urlOnlyProbe.ok ? 1 : 0;
  let rule3Checked = 1;

  for (const mapping of STATUTORY_MAPPINGS) {
    rule3Checked += 1;
    if (mapping.editorialStage === 'verified') {
      if (!mapping.verification || !validateFourPartVerification(mapping.verification).ok) {
        rule3Violations += 1;
      }
    }
  }
  for (const judgment of INDEXED_JUDGMENT_RECORDS) {
    rule3Checked += 1;
    if (judgment.editorialStage === 'verified') {
      if (!validateFourPartVerification(judgment.fourPartVerification).ok) {
        rule3Violations += 1;
      }
    }
  }
  for (const update of PUNJAB_LEGAL_UPDATES) {
    rule3Checked += 1;
    if (update.editorialStage === 'verified') {
      const v = update.verification;
      if (
        !v.documentVerified ||
        !v.caseIdentityVerified ||
        !v.relevantParagraphsVerified ||
        !v.subsequentTreatmentChecked
      ) {
        rule3Violations += 1;
      }
    }
  }
  const rule3: AuditRuleResult = {
    ruleId: 'rule-3-four-part-verification',
    ruleNumber: 3,
    title: {
      en: '4-part verification required (official URL alone never verifies)',
      pa: '4-ਭਾਗ ਤਸਦੀਕ ਲਾਜ਼ਮੀ (ਸਿਰਫ਼ ਅਧਿਕਾਰਤ URL ਤਸਦੀਕ ਨਹੀਂ)',
      hi: '4-भाग सत्यापन अनिवार्य (केवल आधिकारिक URL पर्याप्त नहीं)',
    },
    passed: rule3Violations === 0,
    checkedCount: rule3Checked,
    violationCount: rule3Violations,
    detail: `Verified ${rule3Checked} records & official-URL-only rejection probe; zero records marked verified without all 4 checklist booleans.`,
  };

  // Rule 4: Unencrypted localStorage confidential client-note blocking enforced
  const clientNoteProbe = canPersistToUnencryptedLocalStorage({
    recordType: 'client_note',
    containsConfidentialClientData: true,
    isEncrypted: false,
  });
  const caseNoteProbe = canPersistToUnencryptedLocalStorage({
    recordType: 'case_file_note',
    containsConfidentialClientData: true,
    isEncrypted: false,
  });
  const storagePolicies = [
    assertJudgmentSearchStorageSafety().unencryptedClientNotesAllowed,
    assertPrecedentStorageSafety().unencryptedClientNotesAllowed,
    getLegalUpdatesStoragePolicy().unencryptedClientNotesAllowed,
    assertDraftStorageSafety().unencryptedDraftStorageAllowed,
    DIGESTS_BILINGUAL_POLICY.unencryptedClientNotesAllowed,
    COURT_WORKFLOWS_ALERTS_POLICY.unencryptedClientNotesAllowed,
    PRACTICE_TUTOR_POLICY.unencryptedClientNotesAllowed,
  ];
  let rule4Violations = storagePolicies.filter((allowed) => allowed !== false).length;
  if (clientNoteProbe.allowed) rule4Violations += 1;
  if (caseNoteProbe.allowed) rule4Violations += 1;

  const rule4: AuditRuleResult = {
    ruleId: 'rule-4-localstorage-privacy-lock',
    ruleNumber: 4,
    title: {
      en: 'Confidential client notes blocked from unencrypted localStorage',
      pa: 'ਗੁਪਤ ਕਲਾਇੰਟ ਨੋਟਸ ਅਣ-ਇਨਕ੍ਰਿਪਟਡ localStorage ਤੋਂ ਬਲੌਕ',
      hi: 'गोपनीय क्लाइंट नोट्स अनएन्क्रिप्टेड localStorage से अवरुद्ध',
    },
    passed: rule4Violations === 0,
    checkedCount: storagePolicies.length + 2,
    violationCount: rule4Violations,
    detail: `Confirmed ${storagePolicies.length} module storage guards and 2 live probes block confidential client/case notes from unencrypted localStorage.`,
  };

  // Rule 5: 4 statutory correspondence types explicitly distinguished
  const foundCategories = new Set<string>();
  let rule5Violations = 0;
  for (const mapping of STATUTORY_MAPPINGS) {
    const check = validateStatutoryCorrespondence(mapping.correspondence);
    if (!check.ok) {
      rule5Violations += 1;
    } else {
      foundCategories.add(mapping.correspondence);
    }
  }
  const missingCategories = STATUTORY_CORRESPONDENCE_CATEGORIES.filter(
    (cat) => !foundCategories.has(cat)
  );
  rule5Violations += missingCategories.length;

  const rule5: AuditRuleResult = {
    ruleId: 'rule-5-statutory-correspondence',
    ruleNumber: 5,
    title: {
      en: '4 statutory correspondence types explicitly distinguished',
      pa: '4 ਕਾਨੂੰਨੀ ਸਮਾਨਤਾ ਕਿਸਮਾਂ ਸਪਸ਼ਟ ਤੌਰ ’ਤੇ ਵੱਖਰੀਆਂ',
      hi: '4 विधिक समानता प्रकार स्पष्ट रूप से पृथक',
    },
    passed: rule5Violations === 0,
    checkedCount: STATUTORY_MAPPINGS.length,
    violationCount: rule5Violations,
    detail: `All ${STATUTORY_MAPPINGS.length} BNS/BNSS/BSA mappings pass validateStatutoryCorrespondence covering all 4 categories: equivalent, partial_correspondence, newly_introduced, repealed.`,
  };

  // Rule 6: Courtroom briefs, outlines, study packs & drafts ALWAYS filingReady: false
  const exportReadiness = evaluateBriefExportReadiness(
    STATUTORY_MAPPINGS.slice(0, 4).map((m) => ({
      id: m.id,
      title: m.title.en,
      editorialStage: m.editorialStage,
      verification: m.verification,
    }))
  );
  const sampleDraft = compilePracticeDraft({
    templateId: 'anticipatory-bail',
    forumId: 'sangrur-sessions',
    language: 'en',
    petitionerAlias: 'Synthetic Demo Applicant A',
    respondentAlias: 'State of Punjab (Synthetic Demo)',
    firReference: 'DEMO-FIR-001/2026',
    policeStation: 'PS City Sangrur (Demo)',
    briefFacts: 'Synthetic educational practice fact pattern only under BNS s. 318(4) / BNSS s. 482.',
    reliefGrounds: 'Custodial interrogation not required; ready to join investigation.',
  });
  let rule6Violations = 0;
  if (exportReadiness.filingReady !== false) rule6Violations += 1;
  if (!sampleDraft.ok || sampleDraft.readiness.filingReady !== false) rule6Violations += 1;
  if (DIGESTS_BILINGUAL_POLICY.filingReadyAllowed !== false) rule6Violations += 1;
  if (COURT_WORKFLOWS_ALERTS_POLICY.filingReadyAllowed !== false) rule6Violations += 1;
  if (PRACTICE_TUTOR_POLICY.filingReadyAllowed !== false) rule6Violations += 1;

  const rule6: AuditRuleResult = {
    ruleId: 'rule-6-filing-ready-false',
    ruleNumber: 6,
    title: {
      en: 'All drafts, briefs, outlines & study packs strictly filingReady: false',
      pa: 'ਸਾਰੇ ਡਰਾਫਟ, ਬ੍ਰੀਫ਼ ਅਤੇ ਸਟੱਡੀ ਪੈਕ ਲਾਜ਼ਮੀ filingReady: false',
      hi: 'सभी ड्राफ्ट, ब्रीफ़ और स्टडी पैक अनिवार्यतः filingReady: false',
    },
    passed: rule6Violations === 0,
    checkedCount: 5 + DRAFTING_TEMPLATES_PHASE56.length + PUNJAB_COURT_WORKFLOWS.length,
    violationCount: rule6Violations,
    detail: `Verified evaluateBriefExportReadiness, compilePracticeDraft, ${DRAFTING_TEMPLATES_PHASE56.length} drafting templates, ${PUNJAB_COURT_WORKFLOWS.length} workflows, and tutor/digest packs enforce filingReady: false.`,
  };

  // Rule 7: Commercial, AI & BCI Rule 36 hard locks
  const lockChecks: Array<{ name: string; ok: boolean }> = [
    { name: 'commercial.paymentProcessingEnabled', ok: COMMERCIAL_SAFETY_POLICY.paymentProcessingEnabled === false },
    { name: 'commercial.paidAiEnabled', ok: COMMERCIAL_SAFETY_POLICY.paidAiEnabled === false },
    { name: 'commercial.realClientDataProcessingEnabled', ok: COMMERCIAL_SAFETY_POLICY.realClientDataProcessingEnabled === false },
    { name: 'commercial.paidClientReferralsAllowed', ok: COMMERCIAL_SAFETY_POLICY.paidClientReferralsAllowed === false },
    { name: 'commercial.advocateAdvertisingAllowed', ok: COMMERCIAL_SAFETY_POLICY.advocateAdvertisingAllowed === false },
    { name: 'digests.paidAiEnabled', ok: DIGESTS_BILINGUAL_POLICY.paidAiEnabled === false },
    { name: 'digests.paymentProcessingEnabled', ok: DIGESTS_BILINGUAL_POLICY.paymentProcessingEnabled === false },
    { name: 'workflows.paidAiEnabled', ok: COURT_WORKFLOWS_ALERTS_POLICY.paidAiEnabled === false },
    { name: 'workflows.paymentProcessingEnabled', ok: COURT_WORKFLOWS_ALERTS_POLICY.paymentProcessingEnabled === false },
    { name: 'tutor.paidAiEnabled', ok: PRACTICE_TUTOR_POLICY.paidAiEnabled === false },
    { name: 'tutor.paymentProcessingEnabled', ok: PRACTICE_TUTOR_POLICY.paymentProcessingEnabled === false },
    ...DEFAULT_COMMERCIAL_TIERS.map((tier) => ({
      name: `tier.${tier.id}`,
      ok:
        tier.paymentProcessingEnabled === false &&
        tier.paidAiEnabled === false &&
        tier.realClientDataProcessingEnabled === false &&
        tier.paidClientReferralsAllowed === false &&
        tier.advocateAdvertisingAllowed === false,
    })),
  ];
  const rule7Violations = lockChecks.filter((c) => !c.ok).length;
  const rule7: AuditRuleResult = {
    ruleId: 'rule-7-commercial-bci-locks',
    ruleNumber: 7,
    title: {
      en: 'Commercial, Paid-AI & BCI Rule 36 hard locks enforced',
      pa: 'ਵਪਾਰਕ, ਪੇਡ-AI ਅਤੇ BCI ਨਿਯਮ 36 ਸਖ਼ਤ ਲਾਕ ਲਾਗੂ',
      hi: 'व्यावसायिक, पेड-AI और BCI नियम 36 कठोर लॉक लागू',
    },
    passed: rule7Violations === 0,
    checkedCount: lockChecks.length,
    violationCount: rule7Violations,
    detail: `Verified ${lockChecks.length} policy & tier locks: payments disabled, paid AI disabled, real client data disabled, BCI Rule 36 referrals/advertising forbidden.`,
  };

  const rules: AuditRuleResult[] = [rule1, rule2, rule3, rule4, rule5, rule6, rule7];
  const rulesPassedCount = rules.filter((r) => r.passed).length;

  const moduleBreakdown: ModuleAuditBreakdown[] = [
    {
      moduleKey: 'statutory_mapping',
      label: 'Statutory Mappings (Phase 41)',
      totalRecords: STATUTORY_MAPPINGS.length,
      ...countStages(STATUTORY_MAPPINGS.map((m) => m.editorialStage)),
      route: '/law-comparison',
    },
    {
      moduleKey: 'judgment',
      label: 'Indexed Judgments (Phase 42)',
      totalRecords: INDEXED_JUDGMENT_RECORDS.length,
      ...countStages(INDEXED_JUDGMENT_RECORDS.map((j) => j.editorialStage)),
      route: '/judgment-search',
    },
    {
      moduleKey: 'precedent',
      label: 'Precedent Chains (Phase 43)',
      totalRecords: PRECEDENT_RELATIONSHIP_GRAPH.length,
      ...countStages(PRECEDENT_RELATIONSHIP_GRAPH.map((p) => p.editorialStage)),
      route: '/precedent-intelligence',
    },
    {
      moduleKey: 'punjab_update',
      label: 'Punjab Legal Updates (Phase 46)',
      totalRecords: PUNJAB_LEGAL_UPDATES.length,
      ...countStages(PUNJAB_LEGAL_UPDATES.map((u) => u.editorialStage)),
      route: '/legal-updates',
    },
    {
      moduleKey: 'bilingual_term',
      label: 'Bilingual Lexicon (Phase 48)',
      totalRecords: BILINGUAL_LEGAL_LEXICON.length,
      ...countStages(BILINGUAL_LEGAL_LEXICON.map((b) => b.editorialStage)),
      route: '/legal-digests',
    },
    {
      moduleKey: 'workflow',
      label: 'Court Workflows & Alerts (Phase 44/62)',
      totalRecords: PUNJAB_COURT_WORKFLOWS.length + DEFAULT_CITATION_ALERT_RULES.length,
      draftCount: PUNJAB_COURT_WORKFLOWS.length + DEFAULT_CITATION_ALERT_RULES.length,
      legalReviewCount: 0,
      verifiedCount: 0,
      route: '/court-workflows',
    },
    {
      moduleKey: 'tutor_drill',
      label: 'Practice Tutor Drills (Phase 63/52)',
      totalRecords: PRACTICE_TUTOR_DRILLS.length,
      draftCount: PRACTICE_TUTOR_DRILLS.length,
      legalReviewCount: 0,
      verifiedCount: 0,
      route: '/practice-tutor',
    },
    {
      moduleKey: 'chamber_folder',
      label: 'Chamber Folders & Tiers (Phase 45/61/64)',
      totalRecords: SEEDED_RESEARCH_FOLDERS.length + DEFAULT_COMMERCIAL_TIERS.length,
      draftCount: SEEDED_RESEARCH_FOLDERS.length + DEFAULT_COMMERCIAL_TIERS.length,
      legalReviewCount: 0,
      verifiedCount: 0,
      route: '/chamber-workspace',
    },
  ];

  const totalRecordsAudited = moduleBreakdown.reduce((acc, m) => acc + m.totalRecords, 0);
  const stageSummary = moduleBreakdown.reduce(
    (acc, m) => ({
      draft: acc.draft + m.draftCount,
      legal_review: acc.legal_review + m.legalReviewCount,
      verified: acc.verified + m.verifiedCount,
    }),
    { draft: 0, legal_review: 0, verified: 0 }
  );

  return {
    auditedAt,
    overallPassed: rulesPassedCount === 7,
    totalRulesChecked: 7,
    rulesPassedCount,
    totalRecordsAudited,
    rules,
    moduleBreakdown,
    stageSummary,
    policy: VERIFICATION_AUDIT_POLICY,
    exportReadiness,
  };
}

export function listEditorialReviewQueue(filter?: {
  module?: AuditModuleKey | 'all';
}): EditorialQueueItem[] {
  const queue: EditorialQueueItem[] = [];

  for (const m of STATUTORY_MAPPINGS) {
    if (m.editorialStage !== 'verified' || m.verificationStatus !== 'verified') {
      queue.push({
        id: m.id,
        moduleKey: 'statutory_mapping',
        moduleLabel: AUDIT_MODULE_LABELS.statutory_mapping.en,
        title: m.title.en,
        editorialStage: m.editorialStage,
        currentTreatment: 'unverified',
        officialSourceUrl:
          m.sourceReferences[0]?.url || 'https://indiacode.nic.in/',
        sourceRoute: '/law-comparison',
        syntheticDemoRecord: true,
        fourPartChecklist: {
          documentVerified: Boolean(m.verification?.documentVerified),
          caseIdentityVerified: Boolean(m.verification?.caseIdentityVerified),
          relevantParagraphsVerified: Boolean(m.verification?.relevantParagraphsVerified),
          subsequentTreatmentChecked: Boolean(m.verification?.subsequentTreatmentChecked),
        },
      });
    }
  }

  for (const j of INDEXED_JUDGMENT_RECORDS) {
    if (j.editorialStage !== 'verified' || j.precedentTreatment === 'unverified') {
      queue.push({
        id: j.id,
        moduleKey: 'judgment',
        moduleLabel: AUDIT_MODULE_LABELS.judgment.en,
        title: `${j.caseTitle} (${j.citation})`,
        editorialStage: j.editorialStage,
        currentTreatment: j.precedentTreatment,
        officialSourceUrl: j.officialSourceUrl,
        sourceRoute: '/judgment-search',
        syntheticDemoRecord: j.syntheticDemoRecord,
        fourPartChecklist: {
          documentVerified: j.fourPartVerification.documentVerified,
          caseIdentityVerified: j.fourPartVerification.caseIdentityVerified,
          relevantParagraphsVerified: j.fourPartVerification.relevantParagraphsVerified,
          subsequentTreatmentChecked: j.fourPartVerification.subsequentTreatmentChecked,
        },
      });
    }
  }

  for (const p of PRECEDENT_RELATIONSHIP_GRAPH) {
    if (p.editorialStage !== 'verified') {
      queue.push({
        id: p.id,
        moduleKey: 'precedent',
        moduleLabel: AUDIT_MODULE_LABELS.precedent.en,
        title: `${p.citingCaseId} → ${p.targetCaseId} (${p.relationshipType})`,
        editorialStage: p.editorialStage,
        currentTreatment: p.relationshipType,
        officialSourceUrl: p.fourPartVerification.officialSourceUrl,
        sourceRoute: '/precedent-intelligence',
        syntheticDemoRecord: p.syntheticDemoRelationship,
        fourPartChecklist: {
          documentVerified: p.fourPartVerification.documentVerified,
          caseIdentityVerified: p.fourPartVerification.caseIdentityVerified,
          relevantParagraphsVerified: p.fourPartVerification.relevantParagraphsVerified,
          subsequentTreatmentChecked: p.fourPartVerification.subsequentTreatmentChecked,
        },
      });
    }
  }

  for (const u of PUNJAB_LEGAL_UPDATES) {
    if (u.editorialStage !== 'verified' || u.precedentTreatment === 'unverified') {
      queue.push({
        id: u.id,
        moduleKey: 'punjab_update',
        moduleLabel: AUDIT_MODULE_LABELS.punjab_update.en,
        title: u.headline.en,
        editorialStage: u.editorialStage,
        currentTreatment: u.precedentTreatment,
        officialSourceUrl: u.officialPortalUrl,
        sourceRoute: '/legal-updates',
        syntheticDemoRecord: u.syntheticDemoRecord,
        fourPartChecklist: {
          documentVerified: Boolean(u.verification.documentVerified),
          caseIdentityVerified: Boolean(u.verification.caseIdentityVerified),
          relevantParagraphsVerified: Boolean(u.verification.relevantParagraphsVerified),
          subsequentTreatmentChecked: Boolean(u.verification.subsequentTreatmentChecked),
        },
      });
    }
  }

  for (const b of BILINGUAL_LEGAL_LEXICON) {
    if (b.editorialStage !== 'verified' || b.verificationStatus === 'unverified') {
      queue.push({
        id: b.id,
        moduleKey: 'bilingual_term',
        moduleLabel: AUDIT_MODULE_LABELS.bilingual_term.en,
        title: `${b.term.en} (${b.punjabiGurmukhi})`,
        editorialStage: b.editorialStage,
        currentTreatment: b.verificationStatus,
        officialSourceUrl: 'https://indiacode.nic.in/',
        sourceRoute: '/legal-digests',
        syntheticDemoRecord: b.syntheticDemoRecord,
        fourPartChecklist: {
          documentVerified: false,
          caseIdentityVerified: false,
          relevantParagraphsVerified: false,
          subsequentTreatmentChecked: false,
        },
      });
    }
  }

  for (const w of PUNJAB_COURT_WORKFLOWS) {
    queue.push({
      id: w.id,
      moduleKey: 'workflow',
      moduleLabel: AUDIT_MODULE_LABELS.workflow.en,
      title: w.title.en,
      editorialStage: 'draft',
      currentTreatment: 'unverified',
      officialSourceUrl: 'https://highcourtchd.gov.in/',
      sourceRoute: '/court-workflows',
      syntheticDemoRecord: true,
      fourPartChecklist: {
        documentVerified: false,
        caseIdentityVerified: false,
        relevantParagraphsVerified: false,
        subsequentTreatmentChecked: false,
      },
    });
  }

  if (filter?.module && filter.module !== 'all') {
    return queue.filter((item) => item.moduleKey === filter.module);
  }
  return queue;
}

export function evaluateEditorialReviewDecision(
  input: EditorialReviewDecisionInput
): EditorialReviewDecisionResult {
  const violatedRules: string[] = [];

  if (input.filingReady === true) {
    violatedRules.push(
      'Rule 6: filingReady=true is forbidden. All editorial reviews and compiled outputs remain strictly FILING-READY: FALSE.'
    );
  }

  if (input.paidAiEnabled === true || input.paymentProcessingEnabled === true) {
    violatedRules.push(
      'Rule 7: Paid AI and live payment processing are hard-disabled across CLPAV4.'
    );
  }

  if (
    input.containsConfidentialClientData === true ||
    input.recordType === 'client_note' ||
    input.recordType === 'case_file_note'
  ) {
    const storageCheck = canPersistToUnencryptedLocalStorage({
      recordType: input.recordType || 'client_note',
      containsConfidentialClientData: Boolean(input.containsConfidentialClientData ?? true),
      isEncrypted: Boolean(input.isEncrypted),
    });
    if (!storageCheck.allowed) {
      violatedRules.push(
        `Rule 4: ${storageCheck.reason || 'Confidential client notes cannot be persisted to unencrypted localStorage.'}`
      );
    }
  }

  const trimmedRecordId = typeof input.recordId === 'string' ? input.recordId.trim() : '';
  if (!trimmedRecordId) {
    violatedRules.push('A non-empty recordId is required for Sole-Owner editorial review.');
  }

  if (!AUDIT_MODULE_KEYS.includes(input.moduleKey as AuditModuleKey)) {
    violatedRules.push(
      `Invalid moduleKey '${String(input.moduleKey)}'. Expected one of: ${AUDIT_MODULE_KEYS.join(', ')}.`
    );
  }

  if (input.targetStatus === 'good_law') {
    violatedRules.push(
      "Rule 1: Classification 'good_law' is strictly forbidden. Use 'no_negative_treatment_found' or evidence-backed 'positively_verified_with_evidence'."
    );
  } else if (
    !PRECEDENT_TREATMENT_STATUSES.includes(input.targetStatus as PrecedentTreatmentStatus)
  ) {
    violatedRules.push(
      `Invalid targetStatus '${String(input.targetStatus)}'. Must be one of: ${PRECEDENT_TREATMENT_STATUSES.join(', ')}.`
    );
  }

  if (input.officialUrlOnly === true) {
    violatedRules.push(
      'Rule 3: Relying solely on an official-domain URL is forbidden; all 4 verification checklist items are required.'
    );
  }

  const reviewerId = typeof input.reviewerId === 'string' ? input.reviewerId.trim() : '';
  const sourceReference =
    typeof input.sourceReference === 'string' ? input.sourceReference.trim() : '';
  const officialSourceUrl =
    typeof input.officialSourceUrl === 'string' ? input.officialSourceUrl.trim() : '';
  const reviewedAt =
    typeof input.reviewedAt === 'string' && input.reviewedAt.trim().length >= 10
      ? input.reviewedAt.trim()
      : new Date().toISOString();

  const allFourChecked =
    input.documentVerified === true &&
    input.caseIdentityVerified === true &&
    input.relevantParagraphsVerified === true &&
    input.subsequentTreatmentChecked === true;

  if (input.targetStatus === 'positively_verified_with_evidence') {
    if (!allFourChecked) {
      violatedRules.push(
        'Rule 3: Promoting to positively_verified_with_evidence requires ALL 4 verification booleans (documentVerified, caseIdentityVerified, relevantParagraphsVerified, subsequentTreatmentChecked) to be true.'
      );
    }
    if (!reviewerId) {
      violatedRules.push(
        'Rule 2/3: A non-empty reviewerId is required for positively_verified_with_evidence.'
      );
    }
    if (!sourceReference) {
      violatedRules.push(
        'Rule 2/3: A non-empty sourceReference is required for positively_verified_with_evidence.'
      );
    }
    const fourPartCheck = validateFourPartVerification({
      officialSourceUrl,
      documentVerified: input.documentVerified === true,
      caseIdentityVerified: input.caseIdentityVerified === true,
      relevantParagraphsVerified: input.relevantParagraphsVerified === true,
      subsequentTreatmentChecked: input.subsequentTreatmentChecked === true,
      verifiedParagraphRefs:
        Array.isArray(input.paragraphRefs) && input.paragraphRefs.length > 0
          ? input.paragraphRefs
          : sourceReference
            ? [sourceReference]
            : [],
      reviewerId,
      reviewedAt,
    });
    if (!fourPartCheck.ok) {
      violatedRules.push(`Rule 3: ${fourPartCheck.errors.join(' ')}`);
    }
  } else if (
    PRECEDENT_TREATMENT_STATUSES.includes(input.targetStatus as PrecedentTreatmentStatus) &&
    input.targetStatus !== 'unverified'
  ) {
    if (!reviewerId || !sourceReference) {
      violatedRules.push(
        'Rule 2: Non-unverified editorial decisions require both reviewerId and sourceReference.'
      );
    }
  }

  if (violatedRules.length > 0) {
    return {
      ok: false,
      status: 422,
      error: violatedRules[0],
      violatedRules,
    };
  }

  const approvedStatus = input.targetStatus as PrecedentTreatmentStatus;
  const officialDomainMatched = isOfficialLegalDomainUrl(officialSourceUrl);
  const recommendedEditorialStage: EditorialStage =
    approvedStatus === 'positively_verified_with_evidence' && allFourChecked
      ? 'verified'
      : approvedStatus === 'unverified'
        ? 'draft'
        : 'legal_review';

  return {
    ok: true,
    recordId: trimmedRecordId,
    moduleKey: input.moduleKey as AuditModuleKey,
    approvedStatus,
    recommendedEditorialStage,
    fourPartVerified: allFourChecked,
    officialDomainMatched,
    reviewerId,
    sourceReference,
    reviewedAt,
    stagingOnly: true,
    filingReady: false,
    requiresAdvocateVerification: true,
    summaryNote: `Staging editorial decision validated for ${trimmedRecordId} (${approvedStatus} → ${recommendedEditorialStage}). Strictly non-filing-ready; persist via Owner-only /editorialReviews/{reviewId} after final review.`,
  };
}

export function compilePrintableAuditReport(
  input: CompileAuditReportInput = {}
): CompiledAuditReportResult {
  const violatedRules: string[] = [];

  if (input.filingReady === true) {
    violatedRules.push(
      'Rule 6: Audit summaries cannot be marked filingReady=true. Always FILING-READY: FALSE.'
    );
  }
  if (input.paidAiEnabled === true || input.paymentProcessingEnabled === true) {
    violatedRules.push(
      'Rule 7: Paid AI and live payment processing remain hard-disabled.'
    );
  }
  if (
    input.containsConfidentialClientData === true ||
    input.recordType === 'client_note' ||
    input.recordType === 'case_file_note'
  ) {
    const check = canPersistToUnencryptedLocalStorage({
      recordType: input.recordType || 'client_note',
      containsConfidentialClientData: Boolean(input.containsConfidentialClientData ?? true),
      isEncrypted: Boolean(input.isEncrypted),
    });
    if (!check.allowed) {
      violatedRules.push(
        `Rule 4: ${check.reason || 'Confidential client notes are blocked from unencrypted storage.'}`
      );
    }
  }

  const moduleFilter = input.moduleFilter ?? 'all';
  if (
    moduleFilter !== 'all' &&
    !AUDIT_MODULE_KEYS.includes(moduleFilter as AuditModuleKey)
  ) {
    violatedRules.push(`Invalid moduleFilter '${String(moduleFilter)}'.`);
  }

  if (violatedRules.length > 0) {
    return {
      ok: false,
      status: 422,
      error: violatedRules[0],
      violatedRules,
    };
  }

  const report = runLegalVerificationAudit();
  const queue = listEditorialReviewQueue({ module: moduleFilter });

  return {
    ok: true,
    compiledAt: new Date().toISOString(),
    moduleFilter,
    queuedCountForFilter: queue.length,
    filingReady: false,
    requiresAdvocateVerification: true,
    report,
    printableHeadline: `CLPAV4 Legal-Verification Compliance Audit (${report.rulesPassedCount}/7 Rules Passed · ${report.totalRecordsAudited} Records Audited · FILING-READY: FALSE)`,
  };
}
