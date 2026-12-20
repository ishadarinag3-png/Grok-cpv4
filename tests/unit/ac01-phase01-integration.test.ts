import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  AC01_PHASE_META,
  AC01_MASTER_TRACKER,
  AC01_CHAPTERS,
  getAc01ChaptersForLesson,
  getAc01Stats,
} from '@/lib/academic-phases/ac01-phase01';

const DEVANAGARI_RE = /[\u0900-\u097F]/;
const CONTROL_CHAR_RE = /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/;
const PIPE_TABLE_SEP_RE = /^\s*(?:●\s*)?\|?[\s\-:]+\|[\s\-:|]+\s*$/m;
const GOOD_LAW_RE = /good_law/i;

describe('Academic Content Phase 01 (AC01) additive integration', () => {
  it('includes the full 10-chapter Master Completion Tracker (AC01.C01–AC01.C10)', () => {
    assert.equal(AC01_MASTER_TRACKER.length, 10);
    for (let i = 1; i <= 10; i++) {
      const id = 'AC01.C' + String(i).padStart(2, '0');
      assert.ok(
        AC01_MASTER_TRACKER.some((t) => t.chapterId === id),
        'Missing tracker entry ' + id
      );
    }
  });

  it('loads all 3 full chapters from the 169-page PDF with complete S01–S25 Punjabi and AC01.C01 S01–S10 English', () => {
    assert.equal(AC01_CHAPTERS.length, 3);
    const ids = AC01_CHAPTERS.map((c) => c.proposedChapterId);
    assert.deepEqual(ids, ['AC01.C01', 'AC01.C03', 'AC01.C04']);

    for (const ch of AC01_CHAPTERS) {
      assert.equal(ch.sectionsPa.length, 25, ch.proposedChapterId + ' should have 25 Pa sections');
      for (let s = 1; s <= 25; s++) {
        const expected = 'S' + String(s).padStart(2, '0');
        assert.equal(ch.sectionsPa[s - 1].code, expected);
        assert.ok(ch.sectionsPa[s - 1].content.length > 20, ch.proposedChapterId + ' ' + expected + ' Pa body too short');
      }
      assert.equal(ch.existingCourseSlug, 'module-0-orientation-punjab-criminal-courts');
      assert.equal(ch.existingParentLessonSlug, 'navigating-court-offices-sangrur-sunam');
      assert.equal(ch.status, 'DRAFT_AWAITING_HUMAN_REVIEW');
      assert.ok(ch.sourceGaps.length >= 2);
    }

    const c01 = AC01_CHAPTERS.find((c) => c.proposedChapterId === 'AC01.C01')!;
    assert.equal(c01.sectionsEn.length, 10);
    assert.equal(c01.sectionsEn[0].code, 'S01');
    assert.equal(c01.sectionsEn[9].code, 'S10');

    const linked = getAc01ChaptersForLesson(
      'module-0-orientation-punjab-criminal-courts',
      'navigating-court-offices-sangrur-sunam'
    );
    assert.equal(linked.length, 3);

    const stats = getAc01Stats();
    assert.equal(stats.totalSectionsPa, 75);
    assert.equal(stats.totalSectionsEn, 10);
    assert.ok(stats.totalWords > 40000, 'Expected >40,000 words, got ' + stats.totalWords);
  });

  it('enforces strict script purity: 0 Devanagari (incl. danda), 0 control chars, 0 pipe tables, 0 good_law', () => {
    const texts: string[] = [
      AC01_PHASE_META.titleEn,
      AC01_PHASE_META.titlePa,
      AC01_PHASE_META.verificationBanner,
    ];
    for (const t of AC01_MASTER_TRACKER) {
      texts.push(t.titleEn, t.titlePa, t.punjabiStatus, t.englishStatus);
    }
    for (const ch of AC01_CHAPTERS) {
      texts.push(
        ch.titleEn,
        ch.titlePa,
        ch.verificationTag,
        ch.englishCoverageNote,
        ...ch.sourceGaps,
        ...Object.values(ch.practicalLesson),
        ...ch.sectionsPa.flatMap((s) => [s.title, s.content]),
        ...ch.sectionsEn.flatMap((s) => [s.title, s.content])
      );
    }

    for (const text of texts) {
      assert.equal(DEVANAGARI_RE.test(text), false, 'Devanagari found in AC01 Phase 01 data');
      assert.equal(CONTROL_CHAR_RE.test(text), false, 'Control char found in AC01 Phase 01 data');
      assert.equal(PIPE_TABLE_SEP_RE.test(text), false, 'GFM pipe table separator found in AC01 Phase 01 data');
      assert.equal(GOOD_LAW_RE.test(text), false, 'good_law found in AC01 Phase 01 data');
    }
  });
});
