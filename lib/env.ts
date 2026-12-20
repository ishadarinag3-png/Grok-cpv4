import { z } from 'zod';

/**
 * Permanent Criminal Law Practice Academy (CLPA) Project Identity & Isolation Constants
 * Requirement traceability: P01.05 (Project Isolation), E01.07 (Security Foundation)
 */
export const ACADEMY_IDENTITY = {
  id: 'criminal-law-practice-academy',
  shortCode: 'CLPA',
  name: 'Criminal Law Practice Academy',
  tagline: 'Learn the Law. Understand the Courts. Practise Independently.',
  credit: 'Developed by Shergill',
  jurisdiction: 'IN-PB',
  focusCourts: [
    'Sangrur District Courts',
    'Sunam Court Complex',
    'Punjab and Haryana High Court, Chandigarh',
  ],
  expectedFirebaseProjectId: 'intelligent-cosine-kghtt',
  expectedFirestoreDatabaseId: 'ai-studio-c194453a-9f2e-4abf-80c2-d86a48ee2b34',
  soleOwnerEmail: 'babbushergill73@gmail.com',
} as const;

export const FORBIDDEN_CIVIL_PATTERNS = [
  /civil[-_\s]?law[-_\s]?practice/i,
  /civil[-_\s]?academy/i,
  /civil[-_\s]?litigation/i,
  /\bcivil_db\b/i,
] as const;

export interface FirebaseBindingConfig {
  projectId: string;
  firestoreDatabaseId: string;
  authDomain?: string;
  storageBucket?: string;
  appId?: string;
}

const ServerEnvSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']).optional(),
  APP_URL: z.string().url().optional().or(z.literal('')),
  NEXT_PUBLIC_ACADEMY_ID: z.string().optional(),
  NEXT_PUBLIC_ACADEMY_JURISDICTION: z.string().optional(),
  GEMINI_API_KEY: z.string().optional(),
});

export interface EnvValidationReport {
  ok: boolean;
  academyId: string;
  jurisdiction: string;
  isolationVerified: boolean;
  geminiKeyConfigured: boolean;
  appUrlConfigured: boolean;
  firestoreDatabaseId: string;
  errors: string[];
  warnings: string[];
}

export function containsCivilAcademyIdentifier(value: string | undefined | null): boolean {
  if (!value) return false;
  return FORBIDDEN_CIVIL_PATTERNS.some((pattern) => pattern.test(value));
}

export function assertCriminalAcademyIsolation(
  firebaseCfg: FirebaseBindingConfig,
  envInput: Record<string, string | undefined> = process.env
): void {
  const rawAcademyId = envInput.NEXT_PUBLIC_ACADEMY_ID?.trim();
  const academyId = rawAcademyId || ACADEMY_IDENTITY.id;

  const inspectableFields: [string, string | undefined][] = [
    ['NEXT_PUBLIC_ACADEMY_ID', academyId],
    ['firebase.projectId', firebaseCfg.projectId],
    ['firebase.firestoreDatabaseId', firebaseCfg.firestoreDatabaseId],
    ['firebase.authDomain', firebaseCfg.authDomain],
    ['firebase.storageBucket', firebaseCfg.storageBucket],
    ['APP_URL', envInput.APP_URL],
  ];

  for (const [label, val] of inspectableFields) {
    if (containsCivilAcademyIdentifier(val)) {
      throw new Error(
        `[CLPA Isolation Guard] Refusing startup: ${label} appears to reference a Civil Academy resource.`
      );
    }
  }

  if (firebaseCfg.firestoreDatabaseId !== ACADEMY_IDENTITY.expectedFirestoreDatabaseId) {
    throw new Error(
      `[CLPA Isolation Guard] Unexpected Firestore database ID "${firebaseCfg.firestoreDatabaseId}". Expected "${ACADEMY_IDENTITY.expectedFirestoreDatabaseId}".`
    );
  }

  if (firebaseCfg.projectId !== ACADEMY_IDENTITY.expectedFirebaseProjectId) {
    throw new Error(
      `[CLPA Isolation Guard] Unexpected Firebase project ID "${firebaseCfg.projectId}". Expected "${ACADEMY_IDENTITY.expectedFirebaseProjectId}".`
    );
  }
}

export function validateRuntimeEnvironment(
  firebaseCfg: FirebaseBindingConfig,
  envInput: Record<string, string | undefined> = process.env
): EnvValidationReport {
  const errors: string[] = [];
  const warnings: string[] = [];

  const parsed = ServerEnvSchema.safeParse({
    NODE_ENV: envInput.NODE_ENV,
    APP_URL: envInput.APP_URL,
    NEXT_PUBLIC_ACADEMY_ID: envInput.NEXT_PUBLIC_ACADEMY_ID,
    NEXT_PUBLIC_ACADEMY_JURISDICTION: envInput.NEXT_PUBLIC_ACADEMY_JURISDICTION,
    GEMINI_API_KEY: envInput.GEMINI_API_KEY,
  });

  if (!parsed.success) {
    for (const issue of parsed.error.issues) {
      errors.push(`Env validation error at ${issue.path.join('.') || 'root'}: ${issue.message}`);
    }
  }

  let isolationVerified = false;
  try {
    assertCriminalAcademyIsolation(firebaseCfg, envInput);
    isolationVerified = true;
  } catch (err) {
    errors.push(err instanceof Error ? err.message : 'Criminal Academy isolation check failed.');
  }

  const rawAcademyId = envInput.NEXT_PUBLIC_ACADEMY_ID?.trim();
  if (rawAcademyId && rawAcademyId !== ACADEMY_IDENTITY.id && !containsCivilAcademyIdentifier(rawAcademyId)) {
    warnings.push(
      `Custom NEXT_PUBLIC_ACADEMY_ID "${rawAcademyId}" detected; defaulting canonical identity to "${ACADEMY_IDENTITY.id}".`
    );
  }

  const geminiKeyRaw = envInput.GEMINI_API_KEY?.trim() ?? '';
  const geminiKeyConfigured =
    geminiKeyRaw.length > 0 && geminiKeyRaw !== 'MY_GEMINI_API_KEY';

  if (!geminiKeyConfigured) {
    warnings.push('GEMINI_API_KEY is not configured; server-side AI features require a runtime key.');
  }

  if (envInput.NEXT_PUBLIC_GEMINI_API_KEY) {
    errors.push(
      'Security violation: NEXT_PUBLIC_GEMINI_API_KEY must never be defined. Keep Gemini keys strictly server-side.'
    );
  }

  const appUrlRaw = envInput.APP_URL?.trim() ?? '';
  const appUrlConfigured = appUrlRaw.length > 0 && appUrlRaw !== 'MY_APP_URL';

  return {
    ok: errors.length === 0,
    academyId: ACADEMY_IDENTITY.id,
    jurisdiction: envInput.NEXT_PUBLIC_ACADEMY_JURISDICTION || ACADEMY_IDENTITY.jurisdiction,
    isolationVerified,
    geminiKeyConfigured,
    appUrlConfigured,
    firestoreDatabaseId: firebaseCfg.firestoreDatabaseId,
    errors,
    warnings,
  };
}
