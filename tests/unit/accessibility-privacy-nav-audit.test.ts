import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  detectConfidentialOrPiiContent,
  evaluateClientStorageWrite,
  safeSetLocalStorageItem,
  buildNonFilingReadyExportText,
} from '@/lib/storage-privacy-guard';
import {
  NAVIGATION_GROUP_IDS,
  getGroupedNavigation,
  getAllPrimaryNavigationHrefs,
} from '@/lib/navigation-groups';

const REPO_ROOT = process.cwd();

const REQUIRED_PUBLIC_ROUTES = [
  // Core Academy (Phases 01–40)
  '/',
  '/courses',
  '/#roadmap',
  '/development-roadmap',
  '/advanced-practice',
  '/#continue-learning',
  '/notebook',
  '/settings',
  // Legal Research & Intelligence
  '/practice-hub',
  '/law-comparison',
  '/special-statutes',
  '/judgment-search',
  '/precedent-intelligence',
  '/daily-judgments',
  '/judgments',
  '/precedents',
  '/legal-updates',
  '/legal-digests',
  '/#glossary',
  // Practice & Courtroom Tools
  '/practice-lab',
  '/drafting-studio',
  '/advocate-diary',
  '/chamber-workspace',
  '/courtroom-simulator',
  '/evidence-workbench',
  '/fir-evidence-analysis',
  '/court-workflows',
  '/practice-tutor',
  // Governance & Readiness
  '/verification-audit',
  '/release-readiness',
  '/design-system',
  '/legal/notices',
] as const;

describe('Cross-Platform Privacy Guard & Non-Filing Export Enforcement', () => {
  test('blocks confidential client notes from unencrypted localStorage', () => {
    const decision = evaluateClientStorageWrite({
      key: 'clpa_draft_note',
      value: 'Confidential client note for Sangrur Sessions bail hearing',
      dataKind: 'client_note',
      isEncrypted: false,
    });
    assert.equal(decision.allowed, false);
    assert.ok(decision.reason.toLowerCase().includes('blocked'));
  });

  test('blocks 10+ digit PII even when caller tags write as bookmark_metadata or ui_preference', () => {
    const piiCheck = detectConfidentialOrPiiContent(
      'Accused phone 9876543210 or Aadhaar 123456789012'
    );
    assert.equal(piiCheck.hasConfidentialOrPii, true);
    assert.ok(piiCheck.reasons.length > 0);

    const decision = evaluateClientStorageWrite({
      key: 'clpa_last_visited',
      value: JSON.stringify({ title: 'Matter 9876543210', href: '/courses' }),
      dataKind: 'bookmark_metadata',
      isEncrypted: false,
    });
    assert.equal(decision.allowed, false);
  });

  test('allows non-sensitive UI preferences and lesson metadata', () => {
    const decision = evaluateClientStorageWrite({
      key: 'clpa_guest_progress_v1',
      value: JSON.stringify({ 'bns-01': { completed: true, mcqScore: 4, mcqTotal: 5 } }),
      dataKind: 'bookmark_metadata',
      isEncrypted: false,
    });
    assert.equal(decision.allowed, true);
  });

  test('safeSetLocalStorageItem never writes blocked confidential/PII content to storage', () => {
    const store = new Map<string, string>();
    const fakeStorage = {
      setItem: (k: string, v: string) => {
        store.set(k, v);
      },
    };
    const blocked = safeSetLocalStorageItem({
      key: 'clpa_note',
      value: 'Confidential client note mobile 9876543210',
      dataKind: 'client_note',
      storage: fakeStorage,
    });
    assert.equal(blocked.persisted, false);
    assert.equal(blocked.blockedByPrivacyGuard, true);
    assert.equal(store.size, 0);

    const allowed = safeSetLocalStorageItem({
      key: 'clpa_pref',
      value: 'en',
      dataKind: 'ui_preference',
      storage: fakeStorage,
    });
    assert.equal(allowed.persisted, true);
    assert.equal(allowed.blockedByPrivacyGuard, false);
    assert.equal(store.get('clpa_pref'), 'en');
  });

  test('buildNonFilingReadyExportText always enforces filingReady: false and mandatory advocate checklist', () => {
    const result = buildNonFilingReadyExportText({
      itemId: 'bail-draft-01',
      title: 'Regular Bail Application Training Template',
      body: 'IN THE COURT OF SESSIONS JUDGE, SANGRUR (TRAINING TEMPLATE)',
    });
    assert.equal(result.readiness.filingReady, false);
    assert.equal(result.readiness.requiresAdvocateVerification, true);
    assert.ok(result.readiness.mandatoryChecklist.length >= 4);
    assert.ok(result.text.includes('NOT READY FOR COURT FILING'));
    assert.ok(result.text.includes('MANDATORY ADVOCATE VERIFICATION CHECKLIST'));
    assert.ok(result.text.includes('IN THE COURT OF SESSIONS JUDGE, SANGRUR'));
  });
});

describe('Grouped, Accessible Navigation Architecture (DesktopSidebar & MobileNavigation)', () => {
  test('organizes all Core (01–40) and New (41–65) routes into 4 semantic groups with zero omissions', () => {
    assert.deepEqual([...NAVIGATION_GROUP_IDS], [
      'core-academy',
      'research-intelligence',
      'practice-courtroom',
      'governance-readiness',
    ]);

    const groups = getGroupedNavigation('en');
    assert.equal(groups.length, 4);
    for (const group of groups) {
      assert.ok(group.title.length > 3);
      assert.ok(group.items.length >= 4);
    }

    const allHrefs = getAllPrimaryNavigationHrefs();
    for (const route of REQUIRED_PUBLIC_ROUTES) {
      assert.ok(allHrefs.includes(route), `Missing route: ${route}`);
    }
  });

  test('supports EN, PA, and HI localized labels without empty strings', () => {
    for (const lang of ['en', 'pa', 'hi'] as const) {
      const groups = getGroupedNavigation(lang);
      assert.equal(groups.length, 4);
      for (const group of groups) {
        assert.ok(group.title.trim().length > 0);
        for (const item of group.items) {
          assert.ok(item.label.trim().length > 0);
          assert.ok(item.mobileLabel.trim().length > 0);
        }
      }
    }
  });

  test('DesktopSidebar.tsx and MobileNavigation.tsx both consume shared grouped navigation with aria-current and focus-visible rings', () => {
    const desktopSrc = fs.readFileSync(
      path.join(REPO_ROOT, 'components/DesktopSidebar.tsx'),
      'utf8'
    );
    const mobileSrc = fs.readFileSync(
      path.join(REPO_ROOT, 'components/MobileNavigation.tsx'),
      'utf8'
    );

    for (const [name, src] of [
      ['DesktopSidebar.tsx', desktopSrc],
      ['MobileNavigation.tsx', mobileSrc],
    ] as const) {
      assert.ok(src.includes('getGroupedNavigation'), name);
      assert.ok(src.includes('aria-current'), name);
      assert.ok(src.includes('aria-labelledby'), name);
      assert.ok(src.includes('focus-visible:ring-2'), name);
      assert.ok(src.includes('/admin'), name);
    }
  });

  test('DraftingLabSection.tsx, advanced-practice/Studio.tsx, and RevenuePreview.tsx enforce non-filing-ready export guard', () => {
    const files = [
      'components/DraftingLabSection.tsx',
      'components/advanced-practice/Studio.tsx',
      'components/development/RevenuePreview.tsx',
    ];
    for (const rel of files) {
      const src = fs.readFileSync(path.join(REPO_ROOT, rel), 'utf8');
      assert.ok(src.includes('buildNonFilingReadyExportText'), rel);
    }

    const draftingSrc = fs.readFileSync(
      path.join(REPO_ROOT, 'components/DraftingLabSection.tsx'),
      'utf8'
    );
    assert.ok(!draftingSrc.includes('Court-Ready Criminal Pleadings'));
  });

  test('AcademyProvider.tsx, Progress.tsx, and StudyTime.tsx route localStorage writes through safeSetLocalStorageItem', () => {
    const files = [
      'components/AcademyProvider.tsx',
      'components/advanced-practice/Progress.tsx',
      'components/advanced-practice/StudyTime.tsx',
    ];
    for (const rel of files) {
      const src = fs.readFileSync(path.join(REPO_ROOT, rel), 'utf8');
      assert.ok(src.includes('safeSetLocalStorageItem'), rel);
    }
  });
});
