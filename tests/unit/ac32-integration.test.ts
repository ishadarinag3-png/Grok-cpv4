import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  AC32_PHASE_META,
  AC32_SECTIONS,
  AC32_LESSON_LINKS,
  AC32_STUDY_PHASE,
  getAc32Stats,
} from '@/lib/academic-phases/ac32-phase32';
import {
  ACADEMIC_STUDY_PHASES,
  getAcademicStudyPhase,
  getAcademicStudyPhasesForLesson,
  countAcademicPhaseWords,
} from '@/lib/academic-phases/registry';
import {
  ACADEMIC_STUDY_PHASES_META,
  getAcademicStudyPhaseIdsForLessonLight,
} from '@/lib/academic-phases/catalog-meta';
import { ACADEMY_COURSES } from '@/lib/legal-data';

const DEVANAGARI_RE = /[\u0900-\u097F]/;
const GURMUKHI_RE = /[\u0A00-\u0A7F]/;
const CONTROL_CHAR_RE = /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/;
const PIPE_TABLE_SEP_RE = /^\s*(?:●\s*)?\|?[\s\-:]+\|[\s\-:|]+\s*$/m;
const GOOD_LAW_RE = /good_law/i;

function countPipeTableSeparators(text: string): number {
  let inFence = false;
  let n = 0;
  for (const line of text.split('\n')) {
    if (/^\s*(```|~~~)/.test(line)) {
      inFence = !inFence;
      continue;
    }
    if (!inFence && PIPE_TABLE_SEP_RE.test(line)) n++;
  }
  return n;
}

describe('AC32 (CLPAV4 Phase 32 — NDPS Act, 1985 Deep Study Companion) Integration', () => {
  it('exports complete 25-section S01–S25 monograph with bilingual EN + Gurmukhi PA prose', () => {
    assert.equal(AC32_STUDY_PHASE.academicPhase, 'AC32');
    assert.equal(AC32_STUDY_PHASE.clpavPhase, 32);
    assert.equal(AC32_SECTIONS.length, 25);
    assert.equal(AC32_PHASE_META.stageCodes.length, 25);

    for (let i = 0; i < 25; i++) {
      const code = `S${String(i + 1).padStart(2, '0')}`;
      const sec = AC32_SECTIONS[i];
      assert.equal(sec.code, code);
      assert.ok(sec.title.length >= 15, `${code} title too short`);
      const words = (sec.title + ' ' + sec.content).split(/\s+/).filter(Boolean).length;
      assert.ok(words >= 650, `${code} expected >= 650 words, got ${words}`);
      assert.ok(GURMUKHI_RE.test(sec.content), `${code} must include Gurmukhi Punjabi practical commentary`);
    }

    const stats = getAc32Stats();
    assert.equal(stats.sectionCount, 25);
    assert.equal(stats.totalWords, countAcademicPhaseWords(AC32_STUDY_PHASE));
    assert.ok(stats.totalWords >= 16000, `Expected >= 16,000 words across AC32, got ${stats.totalWords}`);
  });

  it('enforces zero Devanagari, zero control chars, zero pipe-table separators outside fences, and zero good_law', () => {
    const texts: string[] = [
      AC32_PHASE_META.titleEn,
      AC32_PHASE_META.titlePa,
      AC32_PHASE_META.statusBadge,
      AC32_PHASE_META.verificationBanner,
      ...AC32_PHASE_META.stageCodes,
      ...AC32_PHASE_META.documentTitleLines,
    ];
    for (const s of AC32_SECTIONS) {
      texts.push(s.code, s.title, s.content);
    }
    for (const t of texts) {
      assert.equal(DEVANAGARI_RE.test(t), false, 'Unexpected Devanagari char in AC32');
      assert.equal(CONTROL_CHAR_RE.test(t), false, 'Unexpected control char in AC32');
      assert.equal(countPipeTableSeparators(t), 0, 'Unexpected GFM pipe-table separator in AC32');
      assert.equal(GOOD_LAW_RE.test(t), false, 'Forbidden good_law string in AC32');
    }
  });

  it('preserves mandatory governance, local-practice, and fictional-specimen markers', () => {
    assert.equal(AC32_PHASE_META.statusBadge, 'Draft — Legal Verification Pending');
    assert.ok(AC32_PHASE_META.verificationBanner.includes('SECONDARY READING ONLY / REQUIRES LIVE PRIMARY VERIFICATION'));
    assert.ok(AC32_PHASE_META.verificationBanner.includes('LOCAL PRACTICE—VERIFY'));
    assert.ok(AC32_PHASE_META.verificationBanner.includes('FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE'));

    for (const draftCode of ['S19', 'S20', 'S21']) {
      const sec = AC32_SECTIONS.find((s) => s.code === draftCode)!;
      assert.ok(
        sec.content.includes('FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE'),
        `${draftCode} must carry FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE`
      );
    }
  });

  it('links cleanly into canonical curriculum lessons, registry order (AC31 -> AC32 -> AC33), and catalog-meta', () => {
    for (const link of AC32_LESSON_LINKS) {
      const course = ACADEMY_COURSES.find((c) => c.slug === link.courseSlug);
      assert.ok(course, `Course ${link.courseSlug} must exist`);
      assert.ok(
        course.lessons.some((l) => l.slug === link.lessonSlug),
        `Lesson ${link.lessonSlug} must exist in ${link.courseSlug}`
      );
    }

    assert.equal(getAcademicStudyPhase('AC32'), AC32_STUDY_PHASE);
    const ids = ACADEMIC_STUDY_PHASES.map((p) => p.academicPhase);
    const i31 = ids.indexOf('AC31');
    const i32 = ids.indexOf('AC32');
    const i33 = ids.indexOf('AC33');
    assert.ok(i31 >= 0 && i32 === i31 + 1 && i33 === i32 + 1, `Expected AC31, AC32, AC33 consecutive, got ${ids.slice(-4).join(', ')}`);

    const ndpsPhases = getAcademicStudyPhasesForLesson(
      'module-3-ndps-special-statutes-punjab',
      'ndps-mandatory-safeguards-42-50-52a'
    );
    assert.ok(ndpsPhases.some((p) => p.academicPhase === 'AC32'));

    const metaEntry = ACADEMIC_STUDY_PHASES_META.find((m) => m.academicPhase === 'AC32');
    assert.ok(metaEntry, 'AC32 must appear in ACADEMIC_STUDY_PHASES_META');
    assert.equal(metaEntry.sectionCount, 25);
    assert.equal(metaEntry.wordCount, countAcademicPhaseWords(AC32_STUDY_PHASE));
    assert.ok(
      getAcademicStudyPhaseIdsForLessonLight(
        'module-3-ndps-special-statutes-punjab',
        'ndps-mandatory-safeguards-42-50-52a'
      ).includes('AC32')
    );
  });
});
