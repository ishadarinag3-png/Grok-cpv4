import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import {
  STATUTORY_MAPPINGS,
  searchStatutoryMappings,
  getLocalizedMappingText,
  validateStatutoryMappingSubmission,
} from '../../lib/statutory-comparison';
import { STATUTORY_CORRESPONDENCE_CATEGORIES } from '../../lib/legal-verification';

describe('Phase 41 — Bidirectional Statutory Comparison Engine & 3-Layer Verification Enforcement', () => {
  it('covers all 3 statute axes (IPC<->BNS, CrPC<->BNSS, IEA<->BSA) and all 4 correspondence categories', () => {
    const axes = new Set(STATUTORY_MAPPINGS.map((m) => m.axis));
    assert.ok(axes.has('ipc-bns'));
    assert.ok(axes.has('crpc-bnss'));
    assert.ok(axes.has('iea-bsa'));

    const categories = new Set(STATUTORY_MAPPINGS.map((m) => m.correspondence));
    for (const cat of STATUTORY_CORRESPONDENCE_CATEGORIES) {
      assert.ok(categories.has(cat), `Missing correspondence category: ${cat}`);
    }
  });

  it('supports 1:1, 1:many, many:1, newly_introduced, and repealed bidirectional lookups', () => {
    // 1:1 bidirectional (CrPC 438 <-> BNSS 482)
    const fromCrpc = searchStatutoryMappings({ query: '438', axis: 'crpc-bnss', direction: 'legacy-to-new' });
    const fromBnss = searchStatutoryMappings({ query: '482', axis: 'crpc-bnss', direction: 'new-to-legacy' });
    assert.ok(fromCrpc.some((m) => m.id === 'map-crpc-438-bnss-482'));
    assert.ok(fromBnss.some((m) => m.id === 'map-crpc-438-bnss-482'));

    // Many-to-one bidirectional (IPC 415, 417, 418, 420 <-> BNS 318)
    const fromIpc420 = searchStatutoryMappings({ query: '420', axis: 'ipc-bns' });
    const fromBns318 = searchStatutoryMappings({ query: '318', axis: 'ipc-bns' });
    assert.ok(fromIpc420.some((m) => m.cardinality === 'many-to-one' && m.legacyProvisions.length >= 3));
    assert.ok(fromBns318.some((m) => m.cardinality === 'many-to-one'));

    // One-to-many (IPC 302 <-> BNS 103(1), 103(2))
    const murder = searchStatutoryMappings({ query: '302', axis: 'ipc-bns' });
    assert.ok(murder.some((m) => m.cardinality === 'one-to-many' && m.newProvisions.length >= 2));

    // Newly introduced (BNS 111/112 with empty legacyProvisions)
    const orgCrime = searchStatutoryMappings({ correspondence: 'newly_introduced' });
    assert.ok(orgCrime.length >= 1);
    assert.ok(orgCrime.every((m) => m.legacyProvisions.length === 0 && m.newProvisions.length >= 1));

    // Repealed (IPC 124A / 377 with empty newProvisions)
    const repealed = searchStatutoryMappings({ correspondence: 'repealed' });
    assert.ok(repealed.length >= 1);
    assert.ok(repealed.every((m) => m.newProvisions.length === 0 && m.legacyProvisions.length >= 1));
  });

  it('records official sourceReferences, commencement/transitional metadata, substantive changes, and explicit unverified markers on every mapping', () => {
    for (const m of STATUTORY_MAPPINGS) {
      assert.ok(m.sourceReferences.length >= 1, `Missing sourceReferences on ${m.id}`);
      for (const src of m.sourceReferences) {
        assert.ok(src.url.startsWith('https://'), `Non-HTTPS source URL on ${m.id}`);
      }
      assert.equal(m.commencementDate, '2024-07-01');
      assert.ok(m.transitionalProvision.en.length > 10);
      assert.ok(m.substantiveChange.en.length > 20);
      assert.ok(m.substantiveChange.pa.length > 5);
      assert.ok(m.substantiveChange.hi.length > 5);
      // Every mapping not formally verified must be explicitly marked draft/unverified
      if (m.editorialStage !== 'verified') {
        assert.equal(m.verificationStatus, 'unverified');
      }
    }
  });

  it('returns localized English, Punjabi, Hindi, and bilingual text accurately', () => {
    const sample = STATUTORY_MAPPINGS[0];
    const en = getLocalizedMappingText(sample, 'en');
    const pa = getLocalizedMappingText(sample, 'pa');
    const hi = getLocalizedMappingText(sample, 'hi');
    const bi = getLocalizedMappingText(sample, 'bilingual');

    assert.equal(en.title, sample.title.en);
    assert.equal(pa.title, sample.title.pa);
    assert.equal(hi.title, sample.title.hi);
    assert.equal(bi.title, sample.title.en);
    assert.equal(bi.secondaryTitle, sample.title.pa);
  });

  it('enforces lib/legal-verification rules on statutory mapping submissions (rejects URL-only verification & invalid correspondence)', () => {
    const badCorrespondence = validateStatutoryMappingSubmission({
      correspondence: 'exact',
      editorialStage: 'draft',
      actorIsSoleOwner: true,
    });
    assert.equal(badCorrespondence.ok, false);

    const urlOnlyVerified = validateStatutoryMappingSubmission({
      correspondence: 'equivalent',
      editorialStage: 'verified',
      actorIsSoleOwner: true,
      verification: {
        officialSourceUrl: 'https://www.indiacode.nic.in/',
        documentVerified: false,
        caseIdentityVerified: false,
        relevantParagraphsVerified: false,
        subsequentTreatmentChecked: false,
        verifiedParagraphRefs: [],
        reviewerId: 'BabbuShergill73@gmail.com',
        reviewedAt: '2026-12-20T00:00:00Z',
      },
    });
    assert.equal(urlOnlyVerified.ok, false);

    const validDraft = validateStatutoryMappingSubmission({
      correspondence: 'partial_correspondence',
      editorialStage: 'draft',
      actorIsSoleOwner: true,
    });
    assert.equal(validDraft.ok, true);
  });

  it('enforces verification rules in firestore.rules and wires statutory comparison into LawComparisonClient', () => {
    const root = process.cwd();
    const rules = readFileSync(join(root, 'firestore.rules'), 'utf8');
    const ui = readFileSync(join(root, 'components/practice-lab/LawComparisonClient.tsx'), 'utf8');

    assert.ok(rules.includes('match /statutoryMappings/{mappingId}'));
    assert.ok(rules.includes('match /verifiedLegalRecords/{recordId}'));
    assert.ok(rules.includes("!= 'good_law'"));
    assert.ok(rules.includes('documentVerified == true'));
    assert.ok(rules.includes('caseIdentityVerified == true'));
    assert.ok(rules.includes('relevantParagraphsVerified == true'));
    assert.ok(rules.includes('subsequentTreatmentChecked == true'));
    assert.ok(ui.includes('searchStatutoryMappings'));
    assert.ok(ui.includes('STATUTORY_CORRESPONDENCE_CATEGORIES'));
  });
});
