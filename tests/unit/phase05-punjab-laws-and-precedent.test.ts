import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  PUNJAB_CRIMINAL_LAWS,
  PUNJAB_POLICE_REGISTERS,
  PRECEDENT_INSPECTION_CHECKLIST,
  inspectIndianCitationFormat,
} from '../../lib/punjab-criminal-laws';
import { verifyUtf8ScriptIntegrity } from '../../lib/i18n/config';
import { getExploreTopicBySlug } from '../../lib/navigation/catalogue';

describe('P05.01–P05.06 — Punjab Criminal Laws Directory, Police Registers & Precedent Inspector', () => {
  it('provides 6 canonical trilingual Punjab criminal laws with valid UTF-8 Gurmukhi/Devanagari, checklists & HTTPS sources', () => {
    assert.equal(PUNJAB_CRIMINAL_LAWS.length, 6, 'Expected 6 canonical Punjab criminal law entries');

    const seenIds = new Set<string>();
    for (const entry of PUNJAB_CRIMINAL_LAWS) {
      assert.equal(seenIds.has(entry.id), false, `Duplicate Punjab law ID: ${entry.id}`);
      seenIds.add(entry.id);

      assert.equal(
        verifyUtf8ScriptIntegrity(entry.titlePa, 'Gurmukhi'),
        true,
        `Invalid Gurmukhi titlePa in ${entry.id}`
      );
      assert.equal(
        verifyUtf8ScriptIntegrity(entry.summaryPa, 'Gurmukhi'),
        true,
        `Invalid Gurmukhi summaryPa in ${entry.id}`
      );
      assert.equal(
        verifyUtf8ScriptIntegrity(entry.titleHi, 'Devanagari'),
        true,
        `Invalid Devanagari titleHi in ${entry.id}`
      );
      assert.equal(
        verifyUtf8ScriptIntegrity(entry.summaryHi, 'Devanagari'),
        true,
        `Invalid Devanagari summaryHi in ${entry.id}`
      );

      assert.ok(entry.keyProvisions.length >= 3, `Expected >=3 keyProvisions in ${entry.id}`);
      assert.ok(entry.practicalChecklist.length >= 4, `Expected >=4 checklist steps in ${entry.id}`);
      assert.ok(
        entry.officialSourceUrl.startsWith('https://'),
        `Official source URL must be HTTPS in ${entry.id}`
      );
      // Zero fabricated case citation guard
      assert.equal(
        /\b20\d{2}\s*:\s*(INSC|PHHC)\s*:\s*\d+/i.test(entry.summaryEn),
        false,
        `Unexpected fabricated neutral citation in ${entry.id}`
      );
    }
  });

  it('includes essential Punjab Police Rules (1934) registers (I, II, XIX & Road Certificate 21)', () => {
    assert.equal(PUNJAB_POLICE_REGISTERS.length, 4);
    const names = PUNJAB_POLICE_REGISTERS.map((r) => r.registerNo);
    assert.ok(names.includes('Register No. I'));
    assert.ok(names.includes('Register No. II'));
    assert.ok(names.includes('Register No. XIX'));
    assert.ok(names.includes('Road Certificate No. 21'));

    for (const reg of PUNJAB_POLICE_REGISTERS) {
      assert.equal(
        verifyUtf8ScriptIntegrity(reg.punjabiName, 'Gurmukhi'),
        true,
        `Invalid Gurmukhi register name for ${reg.registerNo}`
      );
    }
  });

  it('validates Indian Neutral & Reporter citation formats accurately without fabricating case names', () => {
    const insc = inspectIndianCitationFormat('2024:INSC:0001');
    assert.equal(insc.detectedFormat, 'INSC_NEUTRAL');
    assert.equal(insc.year, '2024');
    assert.equal(insc.officialVerifyUrl, 'https://www.sci.gov.in/');

    const phhc = inspectIndianCitationFormat('2025:PHHC:000123');
    assert.equal(phhc.detectedFormat, 'PHHC_NEUTRAL');
    assert.equal(phhc.year, '2025');
    assert.equal(phhc.officialVerifyUrl, 'https://highcourtchd.gov.in/');

    const reporter = inspectIndianCitationFormat('2024 (2) RCR (Criminal) 100');
    assert.equal(reporter.detectedFormat, 'REPORTER_STANDARD');
    assert.equal(reporter.year, '2024');
    assert.equal(reporter.officialVerifyUrl, 'https://highcourtchd.gov.in/');

    const invalid = inspectIndianCitationFormat('random unverified citation text');
    assert.equal(invalid.detectedFormat, 'UNRECOGNIZED');
    assert.equal(invalid.year, undefined);
  });

  it('provides a complete 6-step Courtroom Precedent Inspection Protocol with Punjabi Gurmukhi parity', () => {
    assert.equal(PRECEDENT_INSPECTION_CHECKLIST.length, 6);
    PRECEDENT_INSPECTION_CHECKLIST.forEach((step, idx) => {
      assert.equal(step.stepNumber, idx + 1);
      assert.equal(
        verifyUtf8ScriptIntegrity(step.titlePa, 'Gurmukhi'),
        true,
        `Invalid Gurmukhi in precedent step ${step.id}`
      );
    });
  });

  it('preserves active /explore/punjab-criminal-laws and confirms Phase 06 simulation tools activated cleanly', () => {
    const punjabTopic = getExploreTopicBySlug('punjab-criminal-laws');
    assert.ok(punjabTopic);
    assert.equal(punjabTopic.status, 'available');

    for (const slug of [
      'virtual-courtroom',
      'case-file-simulator',
      'evidence-workbench',
      'cross-examination-simulator',
    ]) {
      const toolTopic = getExploreTopicBySlug(slug);
      assert.ok(toolTopic, `Expected Phase 06 tool topic ${slug}`);
      assert.equal(toolTopic.status, 'available', `Phase 06 tool ${slug} should now be active`);
      assert.ok(toolTopic.targetPhase.includes('Phase 06'));
    }
  });
});
