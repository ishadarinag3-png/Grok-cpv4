import test from 'node:test';
import assert from 'node:assert/strict';
import { ADVANCED_LESSON_BODIES } from '../../lib/advanced-practice/lesson-bodies';
import { PHASES } from '../../lib/advanced-practice/catalogue';

const DEVANAGARI_RE = /[\u0900-\u097F]/;
const GFM_TABLE_SEP_RE = /^\s*\|?(?:\s*:?-{3,}:?\s*\|)+\s*:?-{3,}:?\s*\|?\s*$/m;
const PIPE_TABLE_RE = /^\s*\|.*\|\s*$/m;
const GOOD_LAW_RE = /good_law/i;

test('Wave 3 complete: all 110 Advanced Practice chapters in PHASES have substantive EN + PA lesson bodies', () => {
  const allCatalogueChapters = PHASES.flatMap((p) => p.chapters);
  assert.equal(allCatalogueChapters.length, 110, 'Expected 110 chapters in PHASES');

  const bodyKeys = Object.keys(ADVANCED_LESSON_BODIES);
  assert.equal(bodyKeys.length, 110, `Expected 110 keys in ADVANCED_LESSON_BODIES, got ${bodyKeys.length}`);

  for (const chapter of allCatalogueChapters) {
    const body = ADVANCED_LESSON_BODIES[chapter.id];
    assert.ok(body, `Missing lesson body for ${chapter.id}`);
    assert.equal(body.editorialStage, 'draft', `editorialStage must be draft for ${chapter.id}`);
    assert.ok(
      typeof body.contentEn === 'string' && body.contentEn.trim().length >= 400,
      `Short or missing contentEn for ${chapter.id} (len=${body.contentEn?.length ?? 0})`
    );
    assert.ok(
      typeof body.contentPa === 'string' && body.contentPa.trim().length >= 300,
      `Short or missing contentPa for ${chapter.id} (len=${body.contentPa?.length ?? 0})`
    );
    assert.equal(chapter.contentEn, body.contentEn, `Catalogue contentEn mismatch for ${chapter.id}`);
    assert.equal(chapter.contentPa, body.contentPa, `Catalogue contentPa mismatch for ${chapter.id}`);
  }
});

test('Wave 3 complete: 0 Devanagari (incl. danda), 0 GFM pipe table separators, 0 good_law across all 110 bodies', () => {
  for (const [id, body] of Object.entries(ADVANCED_LESSON_BODIES)) {
    assert.equal(DEVANAGARI_RE.test(body.contentEn), false, `Devanagari found in contentEn of ${id}`);
    assert.equal(DEVANAGARI_RE.test(body.contentPa), false, `Devanagari found in contentPa of ${id}`);

    assert.equal(GFM_TABLE_SEP_RE.test(body.contentEn), false, `GFM table separator found in contentEn of ${id}`);
    assert.equal(GFM_TABLE_SEP_RE.test(body.contentPa), false, `GFM table separator found in contentPa of ${id}`);
    assert.equal(PIPE_TABLE_RE.test(body.contentEn), false, `Pipe table line found in contentEn of ${id}`);
    assert.equal(PIPE_TABLE_RE.test(body.contentPa), false, `Pipe table line found in contentPa of ${id}`);

    assert.equal(GOOD_LAW_RE.test(body.contentEn), false, `good_law found in contentEn of ${id}`);
    assert.equal(GOOD_LAW_RE.test(body.contentPa), false, `good_law found in contentPa of ${id}`);
  }
});
