import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import {
  AC02_PHASE_META,
  AC02_SECTIONS,
  AC02_LESSON_LINKS,
  AC02_STUDY_PHASE,
  getAc02Stats,
} from '@/lib/academic-phases/ac02-phase12';
import {
  AC03_PHASE_META,
  AC03_SECTIONS,
  AC03_LESSON_LINKS,
  AC03_STUDY_PHASE,
  getAc03Stats,
} from '@/lib/academic-phases/ac03-phase13';
import {
  ACADEMIC_STUDY_PHASES,
  getAcademicStudyPhase,
  getAcademicStudyPhasesForLesson,
  countAcademicPhaseWords,
} from '@/lib/academic-phases/registry';
import {
  AC01_CHAPTERS,
  getAc01ChaptersForLesson,
  getAc01Stats,
} from '@/lib/academic-phases/ac01-phase01';
import { ACADEMY_COURSES } from '@/lib/legal-data';

const DEVANAGARI_RE = /[\u0900-\u097F]/;
const CONTROL_CHAR_RE = /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/;
const PIPE_TABLE_SEP_RE = /^\s*(?:●\s*)?\|?[\s\-:]+\|[\s\-:|]+\s*$/m;
const GOOD_LAW_RE = /good_law/i;

function allTexts(phase: typeof AC02_STUDY_PHASE, meta: Record<string, unknown>): string[] {
  const texts: string[] = [];
  for (const v of Object.values(meta)) {
    if (typeof v === 'string') texts.push(v);
    else if (Array.isArray(v)) for (const x of v) if (typeof x === 'string') texts.push(x);
  }
  for (const l of phase.lessonLinks) texts.push(l.courseSlug, l.lessonSlug);
  for (const s of phase.sections) texts.push(s.code, s.title, s.content);
  return texts;
}

function lessonExists(courseSlug: string, lessonSlug: string): boolean {
  const course = ACADEMY_COURSES.find((c) => c.slug === courseSlug);
  if (!course) return false;
  return course.lessons.some((l) => l.slug === lessonSlug);
}

describe('Academic Content AC02 (Phase 12) & AC03 (Phase 13) additive Neon High integration', () => {
  it('loads all 25 sections S01–S25 of AC02 (Custody, Remand, Bail, Superdari & Court Offices)', () => {
    assert.equal(AC02_SECTIONS.length, 25);
    for (let s = 1; s <= 25; s++) {
      const expected = 'S' + String(s).padStart(2, '0');
      assert.equal(AC02_SECTIONS[s - 1].code, expected);
      assert.ok(AC02_SECTIONS[s - 1].title.length > 3, expected + ' title missing');
      assert.ok(AC02_SECTIONS[s - 1].content.length > 200, expected + ' body too short');
    }
    assert.equal(AC02_PHASE_META.academicPhase, 'AC02');
    assert.equal(AC02_PHASE_META.clpavPhase, 12);
    assert.equal(AC02_PHASE_META.sourceModel, 'Gemini Neon · Thinking level: High');
    assert.equal(AC02_PHASE_META.sourceWordCount, 22249);
    const stats = getAc02Stats();
    assert.equal(stats.sectionCount, 25);
    assert.ok(stats.totalWords > 20000, 'AC02 expected >20,000 words, got ' + stats.totalWords);
  });

  it('loads all 25 sections S01–S25 of AC03 (Medical Legal Records & Forensic Chain)', () => {
    assert.equal(AC03_SECTIONS.length, 25);
    for (let s = 1; s <= 25; s++) {
      const expected = 'S' + String(s).padStart(2, '0');
      assert.equal(AC03_SECTIONS[s - 1].code, expected);
      assert.ok(AC03_SECTIONS[s - 1].title.length > 3, expected + ' title missing');
      assert.ok(AC03_SECTIONS[s - 1].content.length > 200, expected + ' body too short');
    }
    assert.equal(AC03_PHASE_META.academicPhase, 'AC03');
    assert.equal(AC03_PHASE_META.clpavPhase, 13);
    assert.equal(AC03_PHASE_META.sourceModel, 'Gemini Neon · Thinking level: High');
    assert.equal(AC03_PHASE_META.sourceWordCount, 21454);
    const stats = getAc03Stats();
    assert.equal(stats.sectionCount, 25);
    assert.ok(stats.totalWords > 19500, 'AC03 expected >19,500 words, got ' + stats.totalWords);
  });

  it('preserves governance markers (verification pending, secondary reading, local practice, fictional specimen)', () => {
    const ac02 = AC02_SECTIONS.map((s) => s.title + '\n' + s.content).join('\n');
    const ac03 = AC03_SECTIONS.map((s) => s.title + '\n' + s.content).join('\n');
    for (const body of [ac02, ac03]) {
      assert.ok(body.includes('SECONDARY READING ONLY / REQUIRES LIVE PRIMARY VERIFICATION'));
      assert.ok(body.includes('LOCAL PRACTICE—VERIFY'));
      assert.ok(body.includes('FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE'));
    }
    assert.ok(ac02.includes('End of Monograph — AC02'));
    for (const meta of [AC02_PHASE_META, AC03_PHASE_META]) {
      assert.equal(meta.statusBadge, 'Draft — Legal Verification Pending');
      assert.equal(meta.status, 'DRAFT_AWAITING_HUMAN_REVIEW');
      assert.ok(meta.verificationBanner.includes('Draft — Legal Verification Pending'));
      assert.ok(meta.sourceGaps.length >= 5);
    }
  });

  it('enforces strict script purity: 0 Devanagari (incl. danda), 0 control chars, 0 pipe tables, 0 good_law', () => {
    const texts = [
      ...allTexts(AC02_STUDY_PHASE, AC02_PHASE_META as unknown as Record<string, unknown>),
      ...allTexts(AC03_STUDY_PHASE, AC03_PHASE_META as unknown as Record<string, unknown>),
    ];
    for (const text of texts) {
      assert.equal(DEVANAGARI_RE.test(text), false, 'Devanagari found in AC02/AC03 data');
      assert.equal(CONTROL_CHAR_RE.test(text), false, 'Control char found in AC02/AC03 data');
      assert.equal(PIPE_TABLE_SEP_RE.test(text), false, 'GFM pipe table separator found in AC02/AC03 data');
      assert.equal(GOOD_LAW_RE.test(text), false, 'good_law found in AC02/AC03 data');
    }
  });

  it('registers AC02 and AC03 in the shared Academic Phases registry and links real lesson slugs', () => {
    assert.ok(ACADEMIC_STUDY_PHASES.length >= 2);
    assert.equal(getAcademicStudyPhase('AC02'), AC02_STUDY_PHASE);
    assert.equal(getAcademicStudyPhase('AC03'), AC03_STUDY_PHASE);
    assert.equal(countAcademicPhaseWords(AC02_STUDY_PHASE), getAc02Stats().totalWords);
    assert.equal(countAcademicPhaseWords(AC03_STUDY_PHASE), getAc03Stats().totalWords);

    for (const link of AC02_LESSON_LINKS) {
      assert.ok(lessonExists(link.courseSlug, link.lessonSlug), 'Missing lesson ' + link.courseSlug + '/' + link.lessonSlug);
      const linked = getAcademicStudyPhasesForLesson(link.courseSlug, link.lessonSlug);
      assert.ok(linked.some((p) => p.academicPhase === 'AC02'));
    }
    for (const link of AC03_LESSON_LINKS) {
      assert.ok(lessonExists(link.courseSlug, link.lessonSlug), 'Missing lesson ' + link.courseSlug + '/' + link.lessonSlug);
      const linked = getAcademicStudyPhasesForLesson(link.courseSlug, link.lessonSlug);
      assert.ok(linked.some((p) => p.academicPhase === 'AC03'));
    }
    assert.equal(
      getAcademicStudyPhasesForLesson(
        'module-0-orientation-punjab-criminal-courts',
        'navigating-court-offices-sangrur-sunam'
      ).length,
      0
    );
  });

  it('keeps AC01 exports and lesson linkage fully intact (additive only)', () => {
    assert.equal(AC01_CHAPTERS.length, 3);
    const stats = getAc01Stats();
    assert.equal(stats.totalSectionsPa, 75);
    assert.equal(stats.totalSectionsEn, 10);
    assert.ok(stats.totalWords > 40000);
    assert.equal(
      getAc01ChaptersForLesson(
        'module-0-orientation-punjab-criminal-courts',
        'navigating-court-offices-sangrur-sunam'
      ).length,
      3
    );
  });

  it('mounts the shared companion additively on /courses and lesson pages without removing AC01', () => {
    const root = process.cwd();
    const courses = readFileSync(path.join(root, 'components/CoursesDirectoryClient.tsx'), 'utf8');
    const lesson = readFileSync(path.join(root, 'components/LessonDetailClient.tsx'), 'utf8');
    assert.ok(courses.includes('<AcademicPhase01CompanionPanel />'));
    assert.ok(courses.includes('<AcademicPhasesCompanionPanel />'));
    assert.ok(lesson.includes('<AcademicPhase01CompanionPanel compactHeader />'));
    assert.ok(lesson.includes('getAcademicStudyPhasesForLesson(course.slug, lesson.slug)'));
    assert.ok(lesson.includes('<AcademicPhasesCompanionPanel'));
  });
});
