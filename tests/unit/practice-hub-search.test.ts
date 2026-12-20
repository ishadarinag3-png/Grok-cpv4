import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  PRACTICE_HUB_DOMAINS,
  PRACTICE_HUB_POLICY,
  TOPIC_HUB_SLUGS,
  compileTopicHubStudyPack,
  getCriminalPracticeTopicHub,
  listCriminalPracticeTopicHubs,
  searchCrossAcademy,
} from '@/lib/practice-hub-search';

describe('Phase 50 & 51 — Unified Cross-Academy Search & Criminal-Practice Topic Hubs', () => {
  it('hard-locks legal-verification, commercial, AI, and storage policy flags', () => {
    assert.equal(PRACTICE_HUB_POLICY.paidAiEnabled, false);
    assert.equal(PRACTICE_HUB_POLICY.paymentProcessingEnabled, false);
    assert.equal(PRACTICE_HUB_POLICY.goodLawAllowed, false);
    assert.equal(PRACTICE_HUB_POLICY.filingReadyAllowed, false);
    assert.equal(PRACTICE_HUB_POLICY.unencryptedClientNotesAllowed, false);
    assert.equal(PRACTICE_HUB_POLICY.realClientDataProcessingEnabled, false);
  });

  it('indexes all 8 academy domains and never classifies any item as good_law', () => {
    const result = searchCrossAcademy({});
    assert.ok(result.totalIndexed >= 45);
    assert.equal(result.items.length, result.totalIndexed);

    for (const domain of PRACTICE_HUB_DOMAINS) {
      assert.ok(result.facetCounts[domain] > 0, 'Expected domain count > 0 for ' + domain);
    }

    for (const item of result.items) {
      assert.notEqual(String(item.verificationStatus), 'good_law');
      assert.ok(item.href.startsWith('/'));
      assert.ok(item.statusBadge.length > 0);
      if (item.domain === 'statutory_mapping') {
        assert.ok(
          ['equivalent', 'partial_correspondence', 'newly_introduced', 'repealed'].includes(
            String(item.correspondenceType)
          )
        );
      }
    }
  });

  it('searches across English, section numbers (482, 63, 173, NDPS), Gurmukhi Punjabi, and Romanized Punjabi', () => {
    const bail482 = searchCrossAcademy({ query: '482' });
    assert.ok(bail482.items.length >= 4);
    assert.ok(bail482.items.some((i) => i.domain === 'statutory_mapping'));
    assert.ok(bail482.items.some((i) => i.domain === 'drafting_template'));

    const gurmukhiBail = searchCrossAcademy({ query: 'ਜ਼ਮਾਨਤ' });
    assert.ok(gurmukhiBail.items.length >= 2);
    assert.ok(gurmukhiBail.items.some((i) => i.domain === 'bilingual_term'));

    const romanBail = searchCrossAcademy({ query: 'zamanat' });
    assert.ok(romanBail.items.length >= 1);

    const bsa63 = searchCrossAcademy({ query: '63' });
    assert.ok(bsa63.items.some((i) => i.id.includes('65b-bsa-63') || i.href.includes('law-comparison')));

    const ndps = searchCrossAcademy({ query: 'NDPS' });
    assert.ok(ndps.items.length >= 2);

    const fir173 = searchCrossAcademy({ query: '173' });
    assert.ok(fir173.items.some((i) => i.domain === 'statutory_mapping'));
  });

  it('supports domain facet and topic hub filtering', () => {
    const statutesOnly = searchCrossAcademy({ query: '482', domain: 'statutory_mapping' });
    assert.ok(statutesOnly.items.length >= 1);
    assert.ok(statutesOnly.items.every((i) => i.domain === 'statutory_mapping'));

    const bailHubOnly = searchCrossAcademy({ hub: 'anticipatory-regular-bail' });
    assert.ok(bailHubOnly.items.length >= 5);
    assert.ok(bailHubOnly.items.every((i) => i.topicHubs.includes('anticipatory-regular-bail')));
  });

  it('provides all 5 Punjab criminal-practice topic hubs with cross-module deep links', () => {
    const hubs = listCriminalPracticeTopicHubs();
    assert.equal(hubs.length, 5);
    assert.deepEqual(hubs.map((h) => h.slug), [...TOPIC_HUB_SLUGS]);

    for (const slug of TOPIC_HUB_SLUGS) {
      const detail = getCriminalPracticeTopicHub(slug);
      assert.ok(detail !== null);
      assert.ok(detail!.allItems.length >= 3);
      assert.ok(detail!.practiceChecklist.length >= 3);
      assert.ok(detail!.keyStatutes.length >= 2);
    }

    assert.equal(getCriminalPracticeTopicHub('non-existent-hub'), null);
  });

  it('compiles a topic-hub study pack with filingReady strictly false and rejects unsafe overrides', () => {
    const okPack = compileTopicHubStudyPack({
      hubSlug: 'anticipatory-regular-bail',
      language: 'bilingual',
      containsConfidentialClientData: false,
      isEncrypted: false,
    });
    assert.equal(okPack.ok, true);
    assert.equal(okPack.studyPack?.exportReadiness.filingReady, false);
    assert.equal(okPack.studyPack?.hub.slug, 'anticipatory-regular-bail');

    assert.equal(
      compileTopicHubStudyPack({ hubSlug: 'anticipatory-regular-bail', assertGoodLaw: true }).ok,
      false
    );
    assert.equal(
      compileTopicHubStudyPack({ hubSlug: 'anticipatory-regular-bail', paidAiEnabled: true }).ok,
      false
    );
    assert.equal(
      compileTopicHubStudyPack({ hubSlug: 'anticipatory-regular-bail', filingReady: true }).ok,
      false
    );
    assert.equal(
      compileTopicHubStudyPack({
        hubSlug: 'anticipatory-regular-bail',
        recordType: 'client_note',
        containsConfidentialClientData: true,
        isEncrypted: false,
      }).ok,
      false
    );
  });
});
