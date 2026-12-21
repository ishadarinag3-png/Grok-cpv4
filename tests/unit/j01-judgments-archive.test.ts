import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { SAMPLE_JUDGMENTS } from '../../lib/legal-data';
import { DRAFT_VERIFIED_PRECEDENT_RECORDS } from '../../lib/phase07/precedent-data';
import {
  DRAFT_JUDGMENT_LABEL_EN,
  J01_ARCHIVE_JUDGMENTS,
  J01_DRAFT_ARCHIVE_JUDGMENTS,
  findArchiveJudgmentBySlug,
  isDraftVerificationPending,
} from '../../lib/judgments-archive';

const DEVANAGARI = /[\u0900-\u097F]/;
const GURMUKHI = /[\u0A00-\u0A7F]/;
const FORBIDDEN_TREATMENT = ['good', 'law'].join('_');

describe('J-01 judgments archive draft Supreme Court records', () => {
  it('preserves the SAMPLE_JUDGMENTS fixtures and adds the verified draft Supreme Court records', () => {
    const expected = DRAFT_VERIFIED_PRECEDENT_RECORDS.filter(
      (p) => !p.isSample && p.reviewState === 'draft' && p.pdfUrl?.startsWith('https://api.sci.gov.in/')
    );
    assert.equal(SAMPLE_JUDGMENTS.length, 3);
    assert.ok(expected.length >= 16);
    assert.equal(J01_DRAFT_ARCHIVE_JUDGMENTS.length, expected.length);
    assert.equal(J01_ARCHIVE_JUDGMENTS.length, SAMPLE_JUDGMENTS.length + expected.length);
    assert.deepEqual(J01_ARCHIVE_JUDGMENTS.slice(0, SAMPLE_JUDGMENTS.length), SAMPLE_JUDGMENTS);
    const slugs = new Set(J01_ARCHIVE_JUDGMENTS.map((j) => j.slug));
    assert.equal(slugs.size, J01_ARCHIVE_JUDGMENTS.length);
  });

  it('links every draft record to an official api.sci.gov.in PDF and labels it draft', () => {
    for (const j of J01_DRAFT_ARCHIVE_JUDGMENTS) {
      assert.ok(j.pdfUrl?.startsWith('https://api.sci.gov.in/'), j.slug);
      assert.equal(j.courtName, 'Supreme Court of India');
      assert.equal(j.status, 'draft');
      assert.equal(j.isSample, false);
      assert.ok(isDraftVerificationPending(j));
      assert.ok(j.headnote.startsWith('[' + DRAFT_JUDGMENT_LABEL_EN + ']'), j.slug);
      assert.ok(j.fullSummary.includes(DRAFT_JUDGMENT_LABEL_EN), j.slug);
      assert.ok(!j.citation.includes('Sample Citation'), j.slug);
      assert.equal(findArchiveJudgmentBySlug(j.slug)?.id, j.id);
    }
  });

  it('keeps draft records bilingual English + Gurmukhi with zero Devanagari and no unverified positive-treatment token', () => {
    for (const j of J01_DRAFT_ARCHIVE_JUDGMENTS) {
      const text = JSON.stringify(j);
      assert.equal(DEVANAGARI.test(text), false, j.slug);
      assert.equal(text.includes(FORBIDDEN_TREATMENT), false, j.slug);
      assert.ok(GURMUKHI.test(j.headnotePa), j.slug);
      assert.ok(GURMUKHI.test(j.fullSummary), j.slug);
    }
    const source = readFileSync(join(process.cwd(), 'lib/judgments-archive.ts'), 'utf8');
    assert.equal(DEVANAGARI.test(source), false);
    assert.equal(source.includes(FORBIDDEN_TREATMENT), false);
  });

  it('still resolves the preserved sample fixture slugs', () => {
    for (const s of SAMPLE_JUDGMENTS) {
      assert.equal(findArchiveJudgmentBySlug(s.slug)?.id, s.id);
    }
    assert.equal(findArchiveJudgmentBySlug('no-such-judgment-slug'), null);
  });
});
