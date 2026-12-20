import { z } from 'zod';
import type { LanguageMode } from '@/lib/legal-data';
import {
  canPersistToUnencryptedLocalStorage,
  type OfflineStorageRecordType,
} from '@/lib/legal-verification';
import {
  STATUTORY_MAPPINGS,
  type LocalizedField,
  type StatutoryMappingRecord,
} from '@/lib/statutory-comparison';
import { COURT_FORUM_PROFILES, type CourtForumId, type CourtForumProfile } from '@/lib/drafting-studio';

export type DiaryCourtForumId = CourtForumId;
export type DiaryMatterStatus = 'active' | 'adjourned' | 'disposed_practice';
export type PracticeTaskCategory = 'limitation_reminder' | 'filing_prep' | 'evidence_review' | 'court_appearance';

export interface AdjournmentEntry {
  id: string;
  previousDate: string;
  nextDate: string;
  courtDirection: string;
  updatedStage: string;
  recordedAt: string;
}

export interface PracticeTaskItem {
  id: string;
  title: string;
  dueDate: string;
  category: PracticeTaskCategory;
  completed: boolean;
  disclaimer: string;
}

export interface SyntheticDiaryMatter {
  id: string;
  syntheticPracticeRecord: true;
  confidentialClientNotesBlocked: true;
  caseRefPlaceholder: string;
  caseTitle: string;
  forumId: DiaryCourtForumId;
  stage: string;
  status: DiaryMatterStatus;
  nextHearingDate: string; // YYYY-MM-DD
  linkedStatutoryId: string;
  practiceNote: string;
  adjournments: AdjournmentEntry[];
  tasks: PracticeTaskItem[];
}

export interface DiaryStoragePolicy {
  unencryptedClientNotesAllowed: false;
  caseFileNotesAllowed: false;
  uiFilterPreferencesAllowed: boolean;
  memoryOnlyPracticeSession: true;
  policySummary: string;
}

export interface DiaryCourtForumMeta extends CourtForumProfile {
  shortLabel: LocalizedField;
}

export const DIARY_COURT_FORUMS: DiaryCourtForumMeta[] = COURT_FORUM_PROFILES.map((profile) => {
  if (profile.id === 'sangrur-sessions') {
    return {
      ...profile,
      shortLabel: {
        en: 'Sangrur Sessions Court',
        pa: 'ਸੰਗਰੂਰ ਸੈਸ਼ਨ ਕੋਰਟ',
        hi: 'संगरूर सत्र न्यायालय',
      },
    };
  }
  if (profile.id === 'sunam-sdjm') {
    return {
      ...profile,
      shortLabel: {
        en: 'Sunam SDJM Court Complex',
        pa: 'ਸੁਨਾਮ ਐਸ.ਡੀ.ਜੇ.ਐਮ. ਕੋਰਟ ਕੰਪਲੈਕਸ',
        hi: 'सुनाम एस.डी.जे.एम. कोर्ट कॉम्प्लेक्स',
      },
    };
  }
  return {
    ...profile,
    shortLabel: {
      en: 'Punjab & Haryana High Court',
      pa: 'ਪੰਜਾਬ ਅਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ',
      hi: 'पंजाब एवं हरियाणा उच्च न्यायालय',
    },
  };
});

export const PRACTICE_TASK_DISCLAIMER =
  'Educational/practice reminder only — independently verify statutory limitation periods, remand ceilings, and official court cause lists before acting.';

export const SEEDED_DIARY_MATTERS: SyntheticDiaryMatter[] = [
  {
    id: 'syn-diary-sangrur-01',
    syntheticPracticeRecord: true,
    confidentialClientNotesBlocked: true,
    caseRefPlaceholder: 'SYN-CNR-PBSG01-000101-2026',
    caseTitle: 'Synthetic Applicant A v. State of Punjab (Anticipatory Bail Drill)',
    forumId: 'sangrur-sessions',
    stage: 'Notice of Motion & Police Record Verification (Synthetic)',
    status: 'active',
    nextHearingDate: '2026-12-20',
    linkedStatutoryId: 'map-crpc-438-bnss-482',
    practiceNote:
      'Synthetic practice scenario: compare CrPC s. 438 and BNSS s. 482 conditions and confirm transitional applicability based on FIR date.',
    adjournments: [
      {
        id: 'adj-sangrur-01',
        previousDate: '2026-12-10',
        nextDate: '2026-12-20',
        courtDirection: 'State counsel sought time to produce synthetic police file & interim protection continued.',
        updatedStage: 'Notice of Motion & Police Record Verification (Synthetic)',
        recordedAt: '2026-12-10T10:30:00+05:30',
      },
    ],
    tasks: [
      {
        id: 'task-sangrur-01',
        title: 'Cross-check BNSS s. 482 vs CrPC s. 438 statutory correspondence notes (Synthetic)',
        dueDate: '2026-12-20',
        category: 'court_appearance',
        completed: false,
        disclaimer: PRACTICE_TASK_DISCLAIMER,
      },
    ],
  },
  {
    id: 'syn-diary-sunam-02',
    syntheticPracticeRecord: true,
    confidentialClientNotesBlocked: true,
    caseRefPlaceholder: 'SYN-CNR-PBSG03-000204-2026',
    caseTitle: 'State of Punjab v. Synthetic Accused B (Cheating Charge Drill)',
    forumId: 'sunam-sdjm',
    stage: 'Arguments on Charge & Supply of Copies (Synthetic)',
    status: 'active',
    nextHearingDate: '2026-12-24',
    linkedStatutoryId: 'map-ipc-415-420-bns-318',
    practiceNote:
      'Synthetic practice scenario: verify consolidated BNS s. 318 ingredients versus legacy IPC ss. 415–420 and check police report annexures.',
    adjournments: [
      {
        id: 'adj-sunam-01',
        previousDate: '2026-12-12',
        nextDate: '2026-12-24',
        courtDirection: 'Copy of synthetic challan supplied under BNSS s. 230; listed for arguments on charge.',
        updatedStage: 'Arguments on Charge & Supply of Copies (Synthetic)',
        recordedAt: '2026-12-12T11:15:00+05:30',
      },
    ],
    tasks: [
      {
        id: 'task-sunam-01',
        title: 'Review 60-day / 90-day statutory default bail timeline exercise (Synthetic)',
        dueDate: '2026-12-23',
        category: 'limitation_reminder',
        completed: false,
        disclaimer: PRACTICE_TASK_DISCLAIMER,
      },
    ],
  },
  {
    id: 'syn-diary-phhc-03',
    syntheticPracticeRecord: true,
    confidentialClientNotesBlocked: true,
    caseRefPlaceholder: 'SYN-CRM-M-90012-2026',
    caseTitle: 'Synthetic Petitioner C v. State of Punjab (Electronic Evidence Drill)',
    forumId: 'phhc-chandigarh',
    stage: 'Motion Hearing — Electronic Record Admissibility (Synthetic)',
    status: 'adjourned',
    nextHearingDate: '2027-01-06',
    linkedStatutoryId: 'map-iea-65b-bsa-63',
    practiceNote:
      'Synthetic High Court practice file: verify BSA s. 63 certificate hash/expert fields compared to legacy IEA s. 65B.',
    adjournments: [
      {
        id: 'adj-phhc-01',
        previousDate: '2026-12-14',
        nextDate: '2027-01-06',
        courtDirection: 'Adjourned at synthetic request to place translated Annexure P-2 on record.',
        updatedStage: 'Motion Hearing — Electronic Record Admissibility (Synthetic)',
        recordedAt: '2026-12-14T14:00:00+05:30',
      },
    ],
    tasks: [
      {
        id: 'task-phhc-01',
        title: 'Verify BSA s. 63 electronic certificate checklist against Phase 41 table (Synthetic)',
        dueDate: '2027-01-03',
        category: 'evidence_review',
        completed: false,
        disclaimer: PRACTICE_TASK_DISCLAIMER,
      },
    ],
  },
  {
    id: 'syn-diary-sangrur-04',
    syntheticPracticeRecord: true,
    confidentialClientNotesBlocked: true,
    caseRefPlaceholder: 'SYN-CNR-PBSG01-000089-2026',
    caseTitle: 'State of Punjab v. Synthetic Accused D (Zero-FIR & Remand Drill)',
    forumId: 'sangrur-sessions',
    stage: 'Follow-Up Hearing Date Update Pending (Synthetic)',
    status: 'active',
    nextHearingDate: '2026-12-15',
    linkedStatutoryId: 'map-crpc-154-bnss-173',
    practiceNote:
      'Synthetic overdue-date drill: log an adjournment to bring this fictional matter onto the upcoming cause list.',
    adjournments: [],
    tasks: [
      {
        id: 'task-sangrur-04',
        title: 'Log next hearing date & court direction after synthetic hearing (Synthetic)',
        dueDate: '2026-12-16',
        category: 'filing_prep',
        completed: false,
        disclaimer: PRACTICE_TASK_DISCLAIMER,
      },
    ],
  },
];

const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

const CreateMatterSchema = z.object({
  caseRefPlaceholder: z.string().trim().min(2, 'Provide a synthetic case/CNR placeholder reference.').max(80),
  caseTitle: z.string().trim().min(3, 'Provide a fictional practice case title.').max(160),
  forumId: z.enum(['sangrur-sessions', 'sunam-sdjm', 'phhc-chandigarh']),
  stage: z.string().trim().min(2, 'Provide a current procedural stage.').max(120),
  nextHearingDate: z.string().regex(ISO_DATE_RE, 'nextHearingDate must be YYYY-MM-DD.'),
  linkedStatutoryId: z.string().trim().min(2, 'Select a linked BNS/IPC or BNSS/CrPC statutory mapping.'),
  practiceNote: z.string().trim().max(600).optional(),
  containsConfidentialClientData: z.boolean().optional(),
  persistToUnencryptedLocalStorage: z.boolean().optional(),
  syntheticPracticeRecord: z.boolean().optional(),
});

const AdjournmentSchema = z.object({
  previousDate: z.string().regex(ISO_DATE_RE, 'previousDate must be YYYY-MM-DD.'),
  nextDate: z.string().regex(ISO_DATE_RE, 'nextDate must be YYYY-MM-DD.'),
  courtDirection: z.string().trim().min(3, 'Provide a synthetic court direction or adjournment note.').max(400),
  updatedStage: z.string().trim().min(2, 'Provide the updated hearing stage.').max(120),
});

const TaskSchema = z.object({
  title: z.string().trim().min(3, 'Provide a practice task or limitation reminder title.').max(200),
  dueDate: z.string().regex(ISO_DATE_RE, 'dueDate must be YYYY-MM-DD.'),
  category: z.enum(['limitation_reminder', 'filing_prep', 'evidence_review', 'court_appearance']),
});

/**
 * Enforces lib/legal-verification.ts Correction #4:
 * Blocks confidential client notes and case-file notes from unencrypted localStorage,
 * while permitting non-sensitive UI filter preferences.
 */
export function assertDiaryStorageSafety(): DiaryStoragePolicy {
  const clientCheck = canPersistToUnencryptedLocalStorage({
    recordType: 'client_note',
    containsConfidentialClientData: true,
    isEncrypted: false,
  });
  const caseFileCheck = canPersistToUnencryptedLocalStorage({
    recordType: 'case_file_note',
    containsConfidentialClientData: false,
    isEncrypted: false,
  });
  const uiPrefCheck = canPersistToUnencryptedLocalStorage({
    recordType: 'ui_preference',
    containsConfidentialClientData: false,
    isEncrypted: false,
  });

  if (clientCheck.allowed || caseFileCheck.allowed) {
    throw new Error('Security invariant violated: unencrypted client/case-file notes must remain blocked.');
  }

  return {
    unencryptedClientNotesAllowed: false,
    caseFileNotesAllowed: false,
    uiFilterPreferencesAllowed: uiPrefCheck.allowed,
    memoryOnlyPracticeSession: true,
    policySummary:
      'Memory-only synthetic practice diary: confidential client PII and case-file notes are strictly blocked from unencrypted localStorage.',
  };
}

export function validateDiaryPersistenceRequest(input: {
  containsConfidentialClientData?: boolean;
  persistToUnencryptedLocalStorage?: boolean;
  recordType?: OfflineStorageRecordType;
  syntheticPracticeRecord?: boolean;
}): { ok: boolean; errors: string[] } {
  const errors: string[] = [];

  if (input.containsConfidentialClientData) {
    const check = canPersistToUnencryptedLocalStorage({
      recordType: input.recordType || 'client_note',
      containsConfidentialClientData: true,
      isEncrypted: false,
    });
    errors.push(
      check.reason ||
        'Real/confidential client data is not permitted in this synthetic Digital Advocate Diary.'
    );
  }

  if (input.persistToUnencryptedLocalStorage) {
    const check = canPersistToUnencryptedLocalStorage({
      recordType: input.recordType || 'case_file_note',
      containsConfidentialClientData: Boolean(input.containsConfidentialClientData),
      isEncrypted: false,
    });
    if (!check.allowed) {
      errors.push(check.reason);
    }
  }

  if (input.syntheticPracticeRecord === false) {
    errors.push('Only fictional/synthetic practice records are permitted while real client-data processing is disabled.');
  }

  return { ok: errors.length === 0, errors };
}

export function getLinkedStatutoryMapping(id: string): StatutoryMappingRecord | undefined {
  return STATUTORY_MAPPINGS.find((m) => m.id === id);
}

export function createSyntheticDiaryMatter(
  input: z.input<typeof CreateMatterSchema>
): { ok: true; matter: SyntheticDiaryMatter } | { ok: false; errors: string[] } {
  const securityCheck = validateDiaryPersistenceRequest({
    containsConfidentialClientData: input.containsConfidentialClientData,
    persistToUnencryptedLocalStorage: input.persistToUnencryptedLocalStorage,
    syntheticPracticeRecord: input.syntheticPracticeRecord,
    recordType: 'case_file_note',
  });
  if (!securityCheck.ok) {
    return { ok: false, errors: securityCheck.errors };
  }

  const parsed = CreateMatterSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      errors: parsed.error.issues.map((i) => `${i.path.join('.') || 'matter'}: ${i.message}`),
    };
  }

  if (!getLinkedStatutoryMapping(parsed.data.linkedStatutoryId)) {
    return {
      ok: false,
      errors: [`Unknown statutory mapping "${parsed.data.linkedStatutoryId}". Select a Phase 41 statutory record.`],
    };
  }

  const matter: SyntheticDiaryMatter = {
    id: `syn-diary-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
    syntheticPracticeRecord: true,
    confidentialClientNotesBlocked: true,
    caseRefPlaceholder: parsed.data.caseRefPlaceholder,
    caseTitle: parsed.data.caseTitle,
    forumId: parsed.data.forumId,
    stage: parsed.data.stage,
    status: 'active',
    nextHearingDate: parsed.data.nextHearingDate,
    linkedStatutoryId: parsed.data.linkedStatutoryId,
    practiceNote:
      parsed.data.practiceNote ||
      'Synthetic practice matter created in memory-only session (no real client PII).',
    adjournments: [],
    tasks: [],
  };

  return { ok: true, matter };
}

export function recordMatterAdjournment(
  matter: SyntheticDiaryMatter,
  input: z.input<typeof AdjournmentSchema>
): { ok: true; matter: SyntheticDiaryMatter } | { ok: false; errors: string[] } {
  const parsed = AdjournmentSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      errors: parsed.error.issues.map((i) => `${i.path.join('.') || 'adjournment'}: ${i.message}`),
    };
  }

  if (parsed.data.nextDate < parsed.data.previousDate) {
    return {
      ok: false,
      errors: ['nextDate must be on or after previousDate.'],
    };
  }

  const entry: AdjournmentEntry = {
    id: `adj-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 5)}`,
    previousDate: parsed.data.previousDate,
    nextDate: parsed.data.nextDate,
    courtDirection: parsed.data.courtDirection,
    updatedStage: parsed.data.updatedStage,
    recordedAt: new Date().toISOString(),
  };

  return {
    ok: true,
    matter: {
      ...matter,
      status: 'adjourned',
      nextHearingDate: parsed.data.nextDate,
      stage: parsed.data.updatedStage,
      adjournments: [entry, ...matter.adjournments],
    },
  };
}

export function addPracticeTask(
  matter: SyntheticDiaryMatter,
  input: z.input<typeof TaskSchema>
): { ok: true; matter: SyntheticDiaryMatter } | { ok: false; errors: string[] } {
  const parsed = TaskSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      errors: parsed.error.issues.map((i) => `${i.path.join('.') || 'task'}: ${i.message}`),
    };
  }

  const task: PracticeTaskItem = {
    id: `task-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 5)}`,
    title: parsed.data.title,
    dueDate: parsed.data.dueDate,
    category: parsed.data.category,
    completed: false,
    disclaimer: PRACTICE_TASK_DISCLAIMER,
  };

  return {
    ok: true,
    matter: {
      ...matter,
      tasks: [task, ...matter.tasks],
    },
  };
}

export function togglePracticeTask(
  matter: SyntheticDiaryMatter,
  taskId: string
): SyntheticDiaryMatter {
  return {
    ...matter,
    tasks: matter.tasks.map((t) => (t.id === taskId ? { ...t, completed: !t.completed } : t)),
  };
}

export interface CauseListBuckets {
  overdue: SyntheticDiaryMatter[];
  today: SyntheticDiaryMatter[];
  upcoming: SyntheticDiaryMatter[];
}

export function groupMattersForCauseList(
  matters: ReadonlyArray<SyntheticDiaryMatter>,
  referenceDate: string
): CauseListBuckets {
  const overdue: SyntheticDiaryMatter[] = [];
  const today: SyntheticDiaryMatter[] = [];
  const upcoming: SyntheticDiaryMatter[] = [];

  const sorted = [...matters].sort((a, b) => a.nextHearingDate.localeCompare(b.nextHearingDate));
  for (const m of sorted) {
    if (m.nextHearingDate < referenceDate) {
      overdue.push(m);
    } else if (m.nextHearingDate === referenceDate) {
      today.push(m);
    } else {
      upcoming.push(m);
    }
  }

  return { overdue, today, upcoming };
}

export function formatLocalizedField(field: LocalizedField, language: LanguageMode): string {
  if (language === 'pa') return field.pa;
  if (language === 'hi') return field.hi;
  if (language === 'bilingual') return `${field.en} · ${field.pa}`;
  return field.en;
}

export interface LocalizedDiaryStrings {
  title: string;
  subtitle: string;
  privacyBanner: string;
  syntheticBadge: string;
  causeListHeading: string;
  addMatterHeading: string;
  adjournmentHeading: string;
  tasksHeading: string;
  overdueLabel: string;
  todayLabel: string;
  upcomingLabel: string;
  allForumsLabel: string;
}

const DIARY_UI_COPY: Record<keyof LocalizedDiaryStrings, LocalizedField> = {
  title: {
    en: 'Digital Advocate Diary',
    pa: 'ਡਿਜੀਟਲ ਵਕੀਲ ਡਾਇਰੀ',
    hi: 'डिजिटल अधिवक्ता डायरी',
  },
  subtitle: {
    en: 'Synthetic Punjab criminal-practice cause list, adjournment register, and limitation reminder workspace.',
    pa: 'ਸਿੰਥੈਟਿਕ ਪੰਜਾਬ ਫ਼ੌਜਦਾਰੀ ਅਭਿਆਸ ਕਾਜ਼-ਲਿਸਟ, ਮੁਲਤਵੀ ਰਜਿਸਟਰ, ਅਤੇ ਸਮਾਂ-ਸੀਮਾ ਯਾਦ-ਦਹਾਨੀ ਵਰਕਸਪੇਸ।',
    hi: 'सिंथेटिक पंजाब दांडिक अभ्यास कॉज़-लिस्ट, स्थगन रजिस्टर और परिसीमा अनुस्मारक कार्यक्षेत्र।',
  },
  privacyBanner: {
    en: 'Synthetic practice records only. Do NOT enter real client names, phone numbers, or confidential case notes — case notes are memory-only and strictly blocked from unencrypted localStorage.',
    pa: 'ਸਿਰਫ਼ ਸਿੰਥੈਟਿਕ ਅਭਿਆਸ ਰਿਕਾਰਡ। ਅਸਲੀ ਮੁਵੱਕਿਲ ਦਾ ਨਾਮ, ਫ਼ੋਨ ਨੰਬਰ ਜਾਂ ਗੁਪਤ ਨੋਟ ਦਰਜ ਨਾ ਕਰੋ — ਕੇਸ ਨੋਟ ਸਿਰਫ਼ ਮੈਮੋਰੀ-ਓਨਲੀ ਹਨ ਅਤੇ ਅਨ-ਐਨਕ੍ਰਿਪਟਡ localStorage ਵਿੱਚ ਸਖ਼ਤੀ ਨਾਲ ਬਲੌਕ ਹਨ।',
    hi: 'केवल सिंथेटिक अभ्यास रिकॉर्ड। वास्तविक मुवक्किल का नाम, फ़ोन नंबर या गोपनीय नोट दर्ज न करें — केस नोट केवल मेमोरी-ओनली हैं और अनएन्क्रिप्टेड localStorage में सख्ती से अवरुद्ध हैं।',
  },
  syntheticBadge: {
    en: 'SYNTHETIC PRACTICE RECORD · MEMORY-ONLY',
    pa: 'ਸਿੰਥੈਟਿਕ ਅਭਿਆਸ ਰਿਕਾਰਡ · ਸਿਰਫ਼ ਮੈਮੋਰੀ',
    hi: 'सिंथेटिक अभ्यास रिकॉर्ड · केवल मेमोरी',
  },
  causeListHeading: {
    en: 'Cause-List & Hearing Calendar',
    pa: 'ਕਾਜ਼-ਲਿਸਟ ਅਤੇ ਸੁਣਵਾਈ ਕੈਲੰਡਰ',
    hi: 'कॉज़-लिस्ट एवं सुनवाई कैलेंडर',
  },
  addMatterHeading: {
    en: 'Add Fictional Practice Matter',
    pa: 'ਕਾਲਪਨਿਕ ਅਭਿਆਸ ਮਾਮਲਾ ਜੋੜੋ',
    hi: 'काल्पनिक अभ्यास मामला जोड़ें',
  },
  adjournmentHeading: {
    en: 'Record Adjournment & Next Date',
    pa: 'ਮੁਲਤਵੀ ਅਤੇ ਅਗਲੀ ਤਾਰੀਖ਼ ਦਰਜ ਕਰੋ',
    hi: 'स्थगन व अगली तिथि दर्ज करें',
  },
  tasksHeading: {
    en: 'Practice Tasks & Limitation Reminders',
    pa: 'ਅਭਿਆਸ ਕਾਰਜ ਅਤੇ ਸਮਾਂ-ਸੀਮਾ ਯਾਦ-ਦਹਾਨੀਆਂ',
    hi: 'अभ्यास कार्य एवं परिसीमा अनुस्मारक',
  },
  overdueLabel: {
    en: 'Needs Date Update (Overdue)',
    pa: 'ਤਾਰੀਖ਼ ਅੱਪਡੇਟ ਲੋੜੀਂਦੀ (ਬੀਤ ਚੁੱਕੀ)',
    hi: 'तिथि अपडेट आवश्यक (अतिदेय)',
  },
  todayLabel: {
    en: 'Today’s Cause List',
    pa: 'ਅੱਜ ਦੀ ਕਾਜ਼-ਲਿਸਟ',
    hi: 'आज की कॉज़-लिस्ट',
  },
  upcomingLabel: {
    en: 'Upcoming Hearings',
    pa: 'ਆਉਣ ਵਾਲੀਆਂ ਸੁਣਵਾਈਆਂ',
    hi: 'आगामी सुनवाई',
  },
  allForumsLabel: {
    en: 'All Punjab Forums',
    pa: 'ਸਾਰੇ ਪੰਜਾਬ ਫੋਰਮ',
    hi: 'सभी पंजाब न्यायालय',
  },
};

export function getLocalizedDiaryStrings(language: LanguageMode): LocalizedDiaryStrings {
  return {
    title: formatLocalizedField(DIARY_UI_COPY.title, language),
    subtitle: formatLocalizedField(DIARY_UI_COPY.subtitle, language),
    privacyBanner: formatLocalizedField(DIARY_UI_COPY.privacyBanner, language),
    syntheticBadge: formatLocalizedField(DIARY_UI_COPY.syntheticBadge, language),
    causeListHeading: formatLocalizedField(DIARY_UI_COPY.causeListHeading, language),
    addMatterHeading: formatLocalizedField(DIARY_UI_COPY.addMatterHeading, language),
    adjournmentHeading: formatLocalizedField(DIARY_UI_COPY.adjournmentHeading, language),
    tasksHeading: formatLocalizedField(DIARY_UI_COPY.tasksHeading, language),
    overdueLabel: formatLocalizedField(DIARY_UI_COPY.overdueLabel, language),
    todayLabel: formatLocalizedField(DIARY_UI_COPY.todayLabel, language),
    upcomingLabel: formatLocalizedField(DIARY_UI_COPY.upcomingLabel, language),
    allForumsLabel: formatLocalizedField(DIARY_UI_COPY.allForumsLabel, language),
  };
}
