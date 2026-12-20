import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  DAILY_JUDGMENT_PORTALS,
} from '../../lib/navigation/catalogue';
import {
  AUDIT_ENTITY_TYPES,
} from '../../lib/governance';
import {
  DEFAULT_JUDGMENT_FILTER,
  filterAndSortJudgments,
  parseJudgmentFilterFromSearchParams,
} from '../../lib/judgments-search';
import {
  SAMPLE_JUDGMENTS,
  type JudgmentRecord,
} from '../../lib/legal-data';
import {
  OFFICIAL_COURT_ADAPTERS,
  SYNTHETIC_PHASE08_FIXTURES,
  acquireAdapterLock,
  buildCanonicalIdentityKey,
  canAutomateSourceAdapter,
  compactOptionalFields,
  computeBackoffDelaySeconds,
  computeCanonicalSha256Hex,
  computeIstLookbackWindow,
  deduplicateOrQueueIntakeRevision,
  derivePublicAdapterStatus,
  evaluateAdapterHealthAlert,
  evaluateReaderAlertEligibility,
  filterConfiguredCourtTabs,
  flagAffectedLessonsForReview,
  intakeItemToJudgmentPayload,
  normalizeIntakeEntrySync,
  runIntakeDryRun,
  verifyOfficialDestination,
  type AdapterExecutionLock,
} from '../../lib/phase08/daily-judgments-adapters';

describe('Phase 08 — Official Court Connectors & Daily Judgments Governance (P08.01–P08.27, A08.01–A08.03)', () => {
  it('P08.01–P08.06: enforces link_manual & disabled automation defaults across all 6 adapters plus direct official search links', () => {
    assert.equal(OFFICIAL_COURT_ADAPTERS.length, 6);
    for (const adapter of OFFICIAL_COURT_ADAPTERS) {
      assert.equal(adapter.mode, 'link_manual', `${adapter.adapterId} must default to link_manual`);
      assert.equal(adapter.enabled, false, `${adapter.adapterId} must default disabled`);
      assert.equal(adapter.allowAutomation, false, `${adapter.adapterId} must keep automation off`);
      assert.equal(canAutomateSourceAdapter(adapter), false);
      assert.ok(adapter.baseUrl.startsWith('https://'));
      assert.ok(adapter.directSearchUrl.startsWith('https://'));
      assert.ok(
        adapter.neverAssumeEmptyNotice.length >= 20 &&
          adapter.neverAssumeEmptyNotice.toLowerCase().includes('empty'),
        `Missing honest never-assume-empty notice on ${adapter.adapterId}`
      );
    }

    assert.equal(DAILY_JUDGMENT_PORTALS.length, 4);
    for (const portal of DAILY_JUDGMENT_PORTALS) {
      assert.ok(portal.directSearchUrl?.startsWith('https://'), `Missing direct search link on ${portal.id}`);
      assert.ok(portal.directSearchLabel && portal.directSearchLabel.length > 5);
    }

    const tabs = filterConfiguredCourtTabs(OFFICIAL_COURT_ADAPTERS);
    assert.deepEqual(
      tabs.map((t) => t.id),
      ['all', 'sci', 'phhc', 'sangrur', 'statutes']
    );
  });

  it('P08.07–P08.11: SSRF guard blocks HTTP, private/loopback/metadata IPs, non-443 ports, and non-allowlisted domains', () => {
    const blockedUrls = [
      'http://www.sci.gov.in/',
      'https://localhost/admin',
      'https://127.0.0.1/latest',
      'https://169.254.169.254/latest/meta-data/',
      'https://10.0.0.5/internal',
      'https://192.168.1.10/router',
      'https://[::1]/secret',
      'https://www.sci.gov.in:8443/feed',
      'https://user:pass@www.sci.gov.in/',
      'https://untrusted-scraper.example.com/judgments',
    ];
    for (const url of blockedUrls) {
      const res = verifyOfficialDestination(url);
      assert.equal(res.ok, false, `Expected SSRF guard to block: ${url}`);
    }

    const allowedUrls = [
      'https://www.sci.gov.in/judgements-judgement-date/',
      'https://highcourtchd.gov.in/?trs=judgements',
      'https://sangrur.dcourts.gov.in/court-orders/',
      'https://www.indiacode.nic.in/',
      'https://egazette.gov.in/',
      'https://www.mha.gov.in/',
    ];
    for (const url of allowedUrls) {
      const res = verifyOfficialDestination(url);
      assert.equal(res.ok, true, `Expected official allowlisted HTTPS destination to pass: ${url}`);
    }
  });

  it('P08.12–P08.16: computes safe IST lookback windows across midnight, exponential backoff, locks, and public status cards', () => {
    const istMidnightUtc = new Date('2026-07-01T18:35:00.000Z'); // 00:05 IST on 2026-07-02
    const window = computeIstLookbackWindow(istMidnightUtc, 2);
    assert.equal(window.toDateIst, '2026-07-02');
    assert.equal(window.fromDateIst, '2026-06-30');
    assert.equal(window.midnightRolloverSafe, true);
    assert.ok(window.istTimestampLabel.endsWith('IST'));

    assert.equal(computeBackoffDelaySeconds(0), 0);
    assert.equal(computeBackoffDelaySeconds(1), 30);
    assert.equal(computeBackoffDelaySeconds(2), 60);
    assert.equal(computeBackoffDelaySeconds(3), 120);
    assert.equal(computeBackoffDelaySeconds(20), 3600);

    const locks = new Map<string, AdapterExecutionLock>();
    assert.equal(acquireAdapterLock(locks, 'sci-daily-judgments', 'worker-a', 1000, 60000).acquired, true);
    assert.equal(acquireAdapterLock(locks, 'sci-daily-judgments', 'worker-b', 2000, 60000).acquired, false);
    assert.equal(acquireAdapterLock(locks, 'sci-daily-judgments', 'worker-b', 62000, 60000).acquired, true);

    const degradedAlert = evaluateAdapterHealthAlert({
      ...OFFICIAL_COURT_ADAPTERS[0],
      healthStatus: 'circuit_open',
      circuitState: 'open',
      consecutiveFailures: 3,
    });
    assert.equal(degradedAlert.alertLevel, 'critical');

    const publicStatus = derivePublicAdapterStatus(OFFICIAL_COURT_ADAPTERS[0], {
      reviewedPublishedCount: 0,
      pendingReviewCount: 2,
    });
    assert.equal(publicStatus.reviewedPublishedCount, 0);
    assert.equal(publicStatus.pendingReviewCount, 2);
    assert.ok(publicStatus.neverAssumeEmptyNotice.length >= 10);
  });

  it('P08.17–P08.23 & A08.01: FIPS 180-4 SHA-256 deduplicates exact repeats, queues material updates as rev 2, and stages synthetic dry-runs safely', () => {
    // Known FIPS 180-4 SHA-256 vector for "abc"
    assert.equal(
      computeCanonicalSha256Hex('abc'),
      'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad'
    );

    const dryRun = runIntakeDryRun('phhc-orders-judgments');
    assert.equal(dryRun.ok, true);
    assert.equal(dryRun.automationAllowed, false);
    assert.ok(dryRun.stagedFixtures.length >= 1);
    const first = dryRun.stagedFixtures[0];
    assert.equal(first.isSample, true);
    assert.equal(first.citation, '[Sample Citation - Replace via Admin]');
    assert.ok(first.affectedLessonSlugs.length >= 1, 'Expected NDPS Sec 52A fixture to flag relevant lessons');

    // Exact repeat -> duplicate_skipped
    const dup = deduplicateOrQueueIntakeRevision([first], { ...first });
    assert.equal(dup.decision, 'duplicate_skipped');
    assert.equal(dup.stagedItem.intakeStatus, 'duplicate_skipped');

    // Material headnote update with identical canonical identity -> revision_queued (revision 2)
    const updatedRes = normalizeIntakeEntrySync({
      ...SYNTHETIC_PHASE08_FIXTURES[1],
      headnote:
        '[Sample Preview] Revised ratio noting strict compliance under Sec. 52A NDPS Act inventory certification.',
    });
    assert.equal(updatedRes.ok, true);
    if (updatedRes.ok) {
      assert.equal(updatedRes.item.canonicalKey, first.canonicalKey);
      assert.notEqual(updatedRes.item.contentHash, first.contentHash);
      const rev = deduplicateOrQueueIntakeRevision([first], updatedRes.item);
      assert.equal(rev.decision, 'revision_queued');
      assert.equal(rev.stagedItem.revisionNumber, 2);
      assert.equal(rev.stagedItem.intakeStatus, 'revision_queued');
      assert.equal(rev.stagedItem.supersededIntakeId, first.intakeId);

      // Verify clean conversion to Firestore judgment payload omits undefined keys
      const payload = intakeItemToJudgmentPayload(rev.stagedItem, 'owner-uid', {
        publishImmediately: true,
        academyPublicationDate: '2026-08-07',
      });
      assert.equal(payload.status, 'published');
      assert.equal(payload.academyPublicationDate, '2026-08-07');
      assert.equal('gazettePublicationDate' in payload, false);
    }

    const flagged = flagAffectedLessonsForReview({
      statutes: ['Sec. 531 BNSS 2023', 'Sec. 52A NDPS Act'],
      caseTitle: 'Pending Trial Bail and NDPS Sampling',
      headnote: 'Transitional rule under section 531 BNSS and representative sampling.',
    });
    assert.ok(flagged.length >= 1);

    const key = buildCanonicalIdentityKey({
      courtCode: 'PHHC',
      documentClass: 'daily_order',
      citation: '2026:PHHC:000001',
      caseNumbers: ['CRM-M-12345-2026'],
      decisionDate: '2026-08-05',
    });
    assert.equal(key, 'PHHC|daily_order|CRMM123452026|2026-08-05');
  });

  it('P08.24–P08.27 & A08.02–A08.03: filters judgments by courtTab, docClassFilter, caseNumberQuery, enforces opt-in alerts, and hardens firestore.rules', () => {
    const customOrders: JudgmentRecord[] = [
      ...SAMPLE_JUDGMENTS,
      {
        id: 'phhc-order-test',
        slug: 'sample-phhc-crm-m-test',
        caseTitle: '[Sample] P&H High Court Daily Bail Order',
        citation: '[Sample Citation - Replace via Admin]',
        courtName: 'Punjab and Haryana High Court, Chandigarh',
        bench: 'Sample Coram',
        decisionDate: '2026-08-10',
        sourcePostingDate: '2026-08-11',
        academyPublicationDate: '2026-08-12',
        documentClass: 'daily_order',
        caseNumbers: ['CRM-M-98765-2026'],
        statutes: ['Sec. 483 BNSS 2023'],
        headnote: 'Synthetic daily order testing courtTab, documentClass, and caseNumber filtering.',
        headnotePa: '',
        headnoteHi: '',
        fullSummary: 'Synthetic preview item.',
        officialSourceUrl: 'https://highcourtchd.gov.in/?trs=judgements',
        status: 'published',
        isSample: true,
      },
    ];

    const parsed = parseJudgmentFilterFromSearchParams(
      new URLSearchParams('tab=phhc&class=daily_order&case=CRM-M-98765&sort=publication-desc')
    );
    assert.equal(parsed.courtTab, 'phhc');
    assert.equal(parsed.docClassFilter, 'daily_order');
    assert.equal(parsed.caseNumberQuery, 'CRM-M-98765');
    assert.equal(parsed.sortBy, 'publication-desc');

    const evalRes = filterAndSortJudgments(customOrders, {
      ...DEFAULT_JUDGMENT_FILTER,
      ...parsed,
    });
    assert.equal(evalRes.items.length, 1);
    assert.equal(evalRes.items[0].judgment.id, 'phhc-order-test');
    assert.ok(evalRes.items[0].matchedFields.includes('Case Number'));

    // Opt-in alert gate must NEVER fire when optedIn is false
    const optedOut = evaluateReaderAlertEligibility(
      {
        ownerId: 'u1',
        optedIn: false,
        courtTabs: ['phhc'],
        topics: ['bail-anticipatory'],
        includeStatutes: true,
        frequency: 'daily_digest',
      },
      {
        tabKey: 'phhc',
        documentClass: 'daily_order',
        caseTitle: 'Bail Order',
        headnote: 'Regular bail under Sec. 483 BNSS',
        statutes: ['Sec. 483 BNSS 2023'],
      }
    );
    assert.equal(optedOut.eligible, false);

    const optedIn = evaluateReaderAlertEligibility(
      {
        ownerId: 'u1',
        optedIn: true,
        courtTabs: ['phhc'],
        topics: ['bail-anticipatory'],
        includeStatutes: true,
        frequency: 'immediate_owner_verified',
      },
      {
        tabKey: 'phhc',
        documentClass: 'daily_order',
        caseTitle: 'Bail Order',
        headnote: 'Regular bail under Sec. 483 BNSS',
        statutes: ['Sec. 483 BNSS 2023'],
      }
    );
    assert.equal(optedIn.eligible, true);
    assert.ok(optedIn.matchedReasons.length >= 2);

    const compacted = compactOptionalFields({ a: 'ok', b: undefined, c: '   ', d: null, e: false });
    assert.deepEqual(compacted, { a: 'ok', e: false });

    // Governance audit types & Firestore security rules verification
    assert.ok(AUDIT_ENTITY_TYPES.includes('courtAdapter'));
    assert.ok(AUDIT_ENTITY_TYPES.includes('intakeItem'));
    assert.ok(AUDIT_ENTITY_TYPES.includes('publicCourtStatus'));

    const rules = fs.readFileSync(path.join(process.cwd(), 'firestore.rules'), 'utf8');
    assert.ok(rules.includes('match /courtAdapters/{adapterId}'));
    assert.ok(rules.includes('match /publicCourtStatuses/{adapterId}'));
    assert.ok(rules.includes('match /intakeItems/{intakeId}'));
    assert.ok(rules.includes('match /readerAlertSubscriptions/{userId}'));
    assert.ok(rules.includes('isValidCourtAdapter'));
    assert.ok(rules.includes('isValidIntakeItem'));
    assert.ok(rules.includes('isValidReaderAlertSubscription'));
  });
});
