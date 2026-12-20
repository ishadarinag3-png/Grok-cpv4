import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import firebaseConfig from '../../firebase-applet-config.json';
import {
  ACADEMY_IDENTITY,
  assertCriminalAcademyIsolation,
  containsCivilAcademyIdentifier,
  validateRuntimeEnvironment,
} from '../../lib/env';

function collectSourceFiles(dir: string, acc: string[] = []): string[] {
  if (!fs.existsSync(dir)) return acc;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'api' || entry.name === 'node_modules' || entry.name === '.next') {
        continue;
      }
      collectSourceFiles(full, acc);
    } else if (/\.(ts|tsx|js|jsx)$/.test(entry.name)) {
      acc.push(full);
    }
  }
  return acc;
}

describe('P01.05 & E01.07 — Project Isolation, Environment Validation & Secret Hygiene', () => {
  it('validates the isolated Criminal Law Practice Academy Firebase binding', () => {
    assert.doesNotThrow(() =>
      assertCriminalAcademyIsolation(firebaseConfig, {
        NEXT_PUBLIC_ACADEMY_ID: ACADEMY_IDENTITY.id,
      })
    );

    const report = validateRuntimeEnvironment(firebaseConfig, {
      NODE_ENV: 'test',
      NEXT_PUBLIC_ACADEMY_ID: ACADEMY_IDENTITY.id,
      NEXT_PUBLIC_ACADEMY_JURISDICTION: 'IN-PB',
      APP_URL: 'https://example.run.app',
    });

    assert.equal(report.ok, true);
    assert.equal(report.isolationVerified, true);
    assert.equal(report.firestoreDatabaseId, ACADEMY_IDENTITY.expectedFirestoreDatabaseId);
    assert.equal(report.errors.length, 0);

    // Non-civil custom runtime NEXT_PUBLIC_ACADEMY_ID should warn rather than crash startup
    const customIdReport = validateRuntimeEnvironment(firebaseConfig, {
      NODE_ENV: 'test',
      NEXT_PUBLIC_ACADEMY_ID: '529247',
    });
    assert.equal(customIdReport.ok, true);
    assert.equal(customIdReport.isolationVerified, true);
    assert.equal(customIdReport.academyId, ACADEMY_IDENTITY.id);
    assert.ok(customIdReport.warnings.some((w) => w.includes('529247')));
  });

  it('blocks accidental connection to any Civil Law Practice Academy identifier', () => {
    assert.equal(containsCivilAcademyIdentifier('civil-law-practice-academy'), true);
    assert.equal(containsCivilAcademyIdentifier('civil_academy_prod'), true);
    assert.equal(containsCivilAcademyIdentifier(ACADEMY_IDENTITY.id), false);

    assert.throws(
      () =>
        assertCriminalAcademyIsolation(
          {
            ...firebaseConfig,
            firestoreDatabaseId: 'civil-law-practice-academy-db',
          },
          { NEXT_PUBLIC_ACADEMY_ID: ACADEMY_IDENTITY.id }
        ),
      /Civil Academy/i
    );

    assert.throws(
      () =>
        assertCriminalAcademyIsolation(firebaseConfig, {
          NEXT_PUBLIC_ACADEMY_ID: 'civil-academy',
        }),
      /Civil Academy/i
    );

    assert.throws(
      () =>
        assertCriminalAcademyIsolation(
          {
            ...firebaseConfig,
            firestoreDatabaseId: 'wrong-database-id',
          },
          { NEXT_PUBLIC_ACADEMY_ID: ACADEMY_IDENTITY.id }
        ),
      /Unexpected Firestore database ID/i
    );
  });

  it('rejects client-exposed NEXT_PUBLIC_GEMINI_API_KEY configuration', () => {
    const report = validateRuntimeEnvironment(firebaseConfig, {
      NODE_ENV: 'test',
      NEXT_PUBLIC_ACADEMY_ID: ACADEMY_IDENTITY.id,
      NEXT_PUBLIC_GEMINI_API_KEY: 'forbidden-browser-key',
    });

    assert.equal(report.ok, false);
    assert.ok(report.errors.some((e) => e.includes('NEXT_PUBLIC_GEMINI_API_KEY')));
  });

  it('ensures no client-side components or pages reference server-only GEMINI_API_KEY', () => {
    const root = process.cwd();
    const clientFiles = [
      ...collectSourceFiles(path.join(root, 'components')),
      ...collectSourceFiles(path.join(root, 'app')),
    ];

    assert.ok(clientFiles.length > 0, 'Expected client source files to be scanned');

    for (const filePath of clientFiles) {
      const content = fs.readFileSync(filePath, 'utf8');
      assert.equal(
        content.includes('GEMINI_API_KEY'),
        false,
        `Server-only GEMINI_API_KEY reference found in client/page file: ${filePath}`
      );
    }
  });
});
