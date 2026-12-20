import test from 'node:test';
import assert from 'node:assert/strict';
import { ADVANCED_LESSON_BODIES } from '../../lib/advanced-practice/lesson-bodies';
import { PHASES } from '../../lib/advanced-practice/catalogue';

const DEVANAGARI_RE = /[\u0900-\u097F]/;
const PIPE_TABLE_RE = /^\s*\|.*\|\s*$/m;
const GOOD_LAW_RE = /good_law/i;

const WAVE2_CHAPTER_IDS = [
  'ADV20.06',
  'ADV21.02',
  'ADV21.06',
  'ADV21.08',
  'ADV21.10',
  'ADV25.07',
  'ADV25.09',
  'ADV25.10',
  'ADV26.01',
  'ADV26.02',
  'ADV28.03',
  'ADV28.08',
  'ADV29.04',
  'ADV29.07',
  'ADV30.02',
  'ADV30.05',
  'ADV30.07',
  'ADV30.10',
] as const;

const FICTIONAL_SPECIMEN_CHAPTERS = [
  'ADV25.09',
  'ADV25.10',
  'ADV26.01',
  'ADV30.07',
  'ADV30.10',
] as const;

test('Gemini Wave 2: all 18 chapter bodies exist and wire cleanly into PHASES', () => {
  const allCatalogueChapters = PHASES.flatMap((p) => p.chapters);
  const byId = new Map(allCatalogueChapters.map((c) => [c.id, c]));

  assert.ok(Object.keys(ADVANCED_LESSON_BODIES).length >= 32, 'Expected at least 32 bodies (14 Wave 1 + 18 Wave 2)');

  for (const id of WAVE2_CHAPTER_IDS) {
    const body = ADVANCED_LESSON_BODIES[id];
    assert.ok(body, `Missing body for ${id}`);
    assert.equal(body.editorialStage, 'draft');
    assert.ok(body.contentEn.length > 800, `Short EN body for ${id}`);
    assert.ok(body.contentPa.length > 600, `Short PA body for ${id}`);

    const catChapter = byId.get(id);
    assert.ok(catChapter, `Catalogue missing ${id}`);
    assert.equal(catChapter.contentEn, body.contentEn);
    assert.equal(catChapter.contentPa, body.contentPa);
  }
});

test('Gemini Wave 2: strict EN+PA purity (0 Devanagari incl. danda), 0 pipe tables, 0 good_law, Draft banner', () => {
  for (const id of WAVE2_CHAPTER_IDS) {
    const { contentEn, contentPa } = ADVANCED_LESSON_BODIES[id];

    assert.equal(DEVANAGARI_RE.test(contentEn), false, `Devanagari in EN ${id}`);
    assert.equal(DEVANAGARI_RE.test(contentPa), false, `Devanagari in PA ${id}`);

    assert.equal(PIPE_TABLE_RE.test(contentEn), false, `Pipe table in EN ${id}`);
    assert.equal(PIPE_TABLE_RE.test(contentPa), false, `Pipe table in PA ${id}`);

    assert.equal(GOOD_LAW_RE.test(contentEn), false, `good_law in EN ${id}`);
    assert.equal(GOOD_LAW_RE.test(contentPa), false, `good_law in PA ${id}`);

    assert.ok(contentEn.includes('Draft — Legal Verification Pending'), `Draft banner missing in EN ${id}`);
    assert.ok(contentPa.includes('ਖਰੜਾ — ਕਾਨੂੰਨੀ ਤਸਦੀਕ ਬਾਕੀ'), `Draft banner missing in PA ${id}`);
  }
});

test('Gemini Wave 2: fictional case files and drafting specimens stamped FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE', () => {
  for (const id of FICTIONAL_SPECIMEN_CHAPTERS) {
    const { contentEn, contentPa } = ADVANCED_LESSON_BODIES[id];
    assert.ok(
      contentEn.includes('FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE'),
      `Specimen stamp missing in EN ${id}`
    );
    assert.ok(
      contentPa.includes('FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE'),
      `Specimen stamp missing in PA ${id}`
    );
  }
});
