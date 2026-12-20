import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import {
  AC04_PHASE_META,
  AC04_SECTIONS,
  AC04_LESSON_LINKS,
  AC04_STUDY_PHASE,
  getAc04Stats,
} from '@/lib/academic-phases/ac04-phase14';
import {
  AC05_PHASE_META,
  AC05_SECTIONS,
  AC05_LESSON_LINKS,
  AC05_STUDY_PHASE,
  getAc05Stats,
} from '@/lib/academic-phases/ac05-phase15';
import { AC02_STUDY_PHASE } from '@/lib/academic-phases/ac02-phase12';
import { AC03_STUDY_PHASE } from '@/lib/academic-phases/ac03-phase13';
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
const REPORTS = '/workspace/reports/gemini-phases-neon-high/';

function allTexts(phase: typeof AC04_STUDY_PHASE, meta: Record<string, unknown>): string[] {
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

/** Every non-empty source line from the first S01 heading onward must survive verbatim. */
function assertSourceLinesPreserved(file: string, sections: { code: string; title: string; content: string }[]) {
  let raw: string;
  try {
    raw = readFileSync(path.join(REPORTS, file), 'utf8');
  } catch {
    return; // source monograph not present on this machine; other checks still apply
  }
  const lines = raw.split('\n');
  const first = lines.findIndex((l) => /^S01[.:] /.test(l));
  assert.ok(first >= 0, 'S01 heading not found in ' + file);
  const joined = sections.map((s) => s.code + ' ' + s.title + '\n' + s.content).join('\n');
  let checked = 0;
  for (const line of lines.slice(first)) {
    const t = line.trim();
    if (!t) continue;
    const m = /^(S\d\d)[.:] (.*)$/.exec(t);
    if (m) {
      assert.ok(sections.some((s) => s.code === m[1] && s.title === m[2]), 'Heading lost: ' + t);
    } else {
      assert.ok(joined.includes(t), 'Source line lost from ' + file + ': ' + t.slice(0, 80));
    }
    checked++;
  }
  assert.ok(checked > 600, 'expected full monograph, checked only ' + checked);
}

describe('Academic Content AC04 (Phase 14) & AC05 (Phase 15) additive Neon High integration', () => {
  it('loads all 25 sections S01–S25 of AC04 (Evidence, Exhibits & Electronic Records)', () => {
    assert.equal(AC04_SECTIONS.length, 25);
    for (let s = 1; s <= 25; s++) {
      const expected = 'S' + String(s).padStart(2, '0');
      assert.equal(AC04_SECTIONS[s - 1].code, expected);
      assert.ok(AC04_SECTIONS[s - 1].title.length > 3, expected + ' title missing');
      assert.ok(AC04_SECTIONS[s - 1].content.length > 200, expected + ' body too short');
    }
    assert.equal(AC04_PHASE_META.academicPhase, 'AC04');
    assert.equal(AC04_PHASE_META.clpavPhase, 14);
    assert.equal(AC04_PHASE_META.sourceModel, 'Gemini Neon · Thinking level: High');
    assert.equal(AC04_PHASE_META.sourceWordCount, 24033);
    const stats = getAc04Stats();
    assert.equal(stats.sectionCount, 25);
    assert.equal(stats.totalWords, 23546);
    assertSourceLinesPreserved('ac04-phase14-evidence-electronic.md', AC04_SECTIONS);
  });

  it('loads all 25 sections S01–S25 of AC05 (Trial Advocacy & Witness Examination)', () => {
    assert.equal(AC05_SECTIONS.length, 25);
    for (let s = 1; s <= 25; s++) {
      const expected = 'S' + String(s).padStart(2, '0');
      assert.equal(AC05_SECTIONS[s - 1].code, expected);
      assert.ok(AC05_SECTIONS[s - 1].title.length > 3, expected + ' title missing');
      assert.ok(AC05_SECTIONS[s - 1].content.length > 200, expected + ' body too short');
    }
    assert.equal(AC05_PHASE_META.academicPhase, 'AC05');
    assert.equal(AC05_PHASE_META.clpavPhase, 15);
    assert.equal(AC05_PHASE_META.sourceModel, 'Gemini Neon · Thinking level: High');
    assert.equal(AC05_PHASE_META.sourceWordCount, 27602);
    const stats = getAc05Stats();
    assert.equal(stats.sectionCount, 25);
    assert.equal(stats.totalWords, 27282);
    assertSourceLinesPreserved('ac05-phase15-trial-advocacy.md', AC05_SECTIONS);
  });

  it('preserves governance markers (verification pending, secondary reading, local practice, fictional specimen)', () => {
    const ac04 = AC04_SECTIONS.map((s) => s.title + '\n' + s.content).join('\n');
    const ac05 = AC05_SECTIONS.map((s) => s.title + '\n' + s.content).join('\n');
    for (const body of [ac04, ac05]) {
      assert.ok(body.includes('SECONDARY READING ONLY / REQUIRES LIVE PRIMARY VERIFICATION'));
      assert.ok(body.includes('LOCAL PRACTICE—VERIFY'));
      assert.ok(body.includes('FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE'));
    }
    assert.ok(ac04.includes('End of Monograph — AC04'));
    for (const meta of [AC04_PHASE_META, AC05_PHASE_META]) {
      assert.equal(meta.statusBadge, 'Draft — Legal Verification Pending');
      assert.equal(meta.status, 'DRAFT_AWAITING_HUMAN_REVIEW');
      assert.ok(meta.verificationBanner.includes('Draft — Legal Verification Pending'));
      assert.ok(meta.verificationBanner.includes('SECONDARY READING ONLY / REQUIRES LIVE PRIMARY VERIFICATION'));
      assert.ok(meta.sourceGaps.length >= 3);
      assert.ok(meta.stageCodes.length >= 5);
    }
  });

  it('enforces strict script purity: 0 Devanagari (incl. danda), 0 control chars, 0 pipe tables, 0 good_law', () => {
    const texts = [
      ...allTexts(AC04_STUDY_PHASE, AC04_PHASE_META as unknown as Record<string, unknown>),
      ...allTexts(AC05_STUDY_PHASE, AC05_PHASE_META as unknown as Record<string, unknown>),
    ];
    for (const text of texts) {
      assert.equal(DEVANAGARI_RE.test(text), false, 'Devanagari found in AC04/AC05 data');
      assert.equal(CONTROL_CHAR_RE.test(text), false, 'Control char found in AC04/AC05 data');
      assert.equal(PIPE_TABLE_SEP_RE.test(text), false, 'GFM pipe table separator found in AC04/AC05 data');
      assert.equal(GOOD_LAW_RE.test(text), false, 'good_law found in AC04/AC05 data');
    }
  });

  it('registers AC04 and AC05 in the shared Academic Phases registry and links real lesson slugs', () => {
    assert.ok(ACADEMIC_STUDY_PHASES.length >= 4);
    assert.equal(getAcademicStudyPhase('AC02'), AC02_STUDY_PHASE);
    assert.equal(getAcademicStudyPhase('AC03'), AC03_STUDY_PHASE);
    assert.equal(getAcademicStudyPhase('AC04'), AC04_STUDY_PHASE);
    assert.equal(getAcademicStudyPhase('AC05'), AC05_STUDY_PHASE);
    assert.equal(countAcademicPhaseWords(AC04_STUDY_PHASE), getAc04Stats().totalWords);
    assert.equal(countAcademicPhaseWords(AC05_STUDY_PHASE), getAc05Stats().totalWords);

    for (const link of AC04_LESSON_LINKS) {
      assert.ok(lessonExists(link.courseSlug, link.lessonSlug), 'Missing lesson ' + link.courseSlug + '/' + link.lessonSlug);
      const linked = getAcademicStudyPhasesForLesson(link.courseSlug, link.lessonSlug);
      assert.ok(linked.some((p) => p.academicPhase === 'AC04'));
    }
    for (const link of AC05_LESSON_LINKS) {
      assert.ok(lessonExists(link.courseSlug, link.lessonSlug), 'Missing lesson ' + link.courseSlug + '/' + link.lessonSlug);
      const linked = getAcademicStudyPhasesForLesson(link.courseSlug, link.lessonSlug);
      assert.ok(linked.some((p) => p.academicPhase === 'AC05'));
    }
    assert.ok(
      getAcademicStudyPhasesForLesson(
        'module-4-evidence-forensics-cross-examination',
        'electronic-evidence-section-63-bsa-and-cross-exam'
      ).some((p) => p.academicPhase === 'AC03'),
      'AC03 linkage on electronic-evidence lesson must remain intact'
    );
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
