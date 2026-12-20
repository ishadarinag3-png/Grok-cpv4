import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import {
  AC08_PHASE_META,
  AC08_SECTIONS,
  AC08_LESSON_LINKS,
  AC08_STUDY_PHASE,
  getAc08Stats,
} from '@/lib/academic-phases/ac08-phase18';
import {
  AC09_PHASE_META,
  AC09_SECTIONS,
  AC09_LESSON_LINKS,
  AC09_STUDY_PHASE,
  getAc09Stats,
} from '@/lib/academic-phases/ac09-phase19';
import { AC06_STUDY_PHASE as _AC06 } from '@/lib/academic-phases/ac06-phase16';
import { AC07_STUDY_PHASE as _AC07 } from '@/lib/academic-phases/ac07-phase17';
import { AC02_STUDY_PHASE } from '@/lib/academic-phases/ac02-phase12';
import { AC03_STUDY_PHASE } from '@/lib/academic-phases/ac03-phase13';
import { AC04_STUDY_PHASE } from '@/lib/academic-phases/ac04-phase14';
import { AC05_STUDY_PHASE } from '@/lib/academic-phases/ac05-phase15';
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
const GURMUKHI_RE = /[\u0A00-\u0A7F]/;
const CONTROL_CHAR_RE = /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/;
const PIPE_TABLE_SEP_RE = /^\s*(?:●\s*)?\|?[\s\-:]+\|[\s\-:|]+\s*$/m;
const GOOD_LAW_RE = /good_law/i;
const REPORTS = '/workspace/reports/gemini-phases-neon-high/';

function allTexts(phase: typeof AC08_STUDY_PHASE, meta: Record<string, unknown>): string[] {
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

/**
 * Every non-empty source line must survive verbatim: preamble lines in documentTitleLines,
 * English S01–S25 headings as section titles, and every body line (including AC08's
 * bilingual Gurmukhi ਭਾਗ 01–25 sub-headings) inside the section content.
 */
function assertSourceLinesPreserved(
  file: string,
  sections: { code: string; title: string; content: string }[],
  titleLines: readonly string[],
  bilingualSubHeadings: boolean
) {
  let raw: string;
  try {
    raw = readFileSync(path.join(REPORTS, file), 'utf8');
  } catch {
    return; // source monograph not present on this machine; other checks still apply
  }
  const lines = raw.split('\n');
  const isHeading = (l: string) => /^S\d\d[.:] /.test(l) && !(bilingualSubHeadings && GURMUKHI_RE.test(l));
  const first = lines.findIndex(isHeading);
  assert.ok(first >= 0, 'S01 heading not found in ' + file);
  const joined = sections.map((s) => s.code + ' ' + s.title + '\n' + s.content).join('\n');
  const titles = titleLines.join('\n');
  let checked = 0;
  let subHeadings = 0;
  for (let i = 0; i < lines.length; i++) {
    const t = lines[i].trim();
    if (!t || t === '---' || t.startsWith('# ') || t.startsWith('Chat URL:') || t.startsWith('Model:')) continue;
    if (i < first) {
      assert.ok(titles.includes(t), 'Preamble line lost from ' + file + ': ' + t.slice(0, 80));
    } else if (isHeading(lines[i])) {
      const m = /^(S\d\d)[.:] (.*)$/.exec(t)!;
      assert.ok(sections.some((s) => s.code === m[1] && s.title === m[2]), 'Heading lost: ' + t);
    } else {
      if (/^ਭਾਗ \d\d: /.test(t)) subHeadings++;
      assert.ok(joined.includes(t), 'Source line lost from ' + file + ': ' + t.slice(0, 80));
    }
    checked++;
  }
  assert.ok(checked > 600, 'expected full monograph, checked only ' + checked);
  if (bilingualSubHeadings) assert.equal(subHeadings, 25, 'AC08 Gurmukhi S01–S25 sub-headings must be preserved');
}

describe('Academic Content AC08 (Phase 18) & AC09 (Phase 19) additive Neon High integration', () => {
  it('loads all 25 sections S01–S25 of AC08 (Motor Accidents Criminal Prosecution & MACT Claims)', () => {
    assert.equal(AC08_SECTIONS.length, 25);
    for (let s = 1; s <= 25; s++) {
      const expected = 'S' + String(s).padStart(2, '0');
      assert.equal(AC08_SECTIONS[s - 1].code, expected);
      assert.ok(AC08_SECTIONS[s - 1].title.length > 3, expected + ' title missing');
      assert.ok(AC08_SECTIONS[s - 1].content.length > 200, expected + ' body too short');
    }
    assert.equal(AC08_PHASE_META.academicPhase, 'AC08');
    assert.equal(AC08_PHASE_META.clpavPhase, 18);
    assert.equal(AC08_PHASE_META.sourceModel, 'Gemini Neon · Thinking level: High');
    assert.equal(AC08_PHASE_META.sourceWordCount, 25462);
    const stats = getAc08Stats();
    assert.equal(stats.sectionCount, 25);
    assert.ok(stats.totalWords > 24000, 'AC08 loaded words too low: ' + stats.totalWords);
    assertSourceLinesPreserved('ac08-phase18-motor-accidents-mact.md', AC08_SECTIONS, AC08_PHASE_META.documentTitleLines, true);
  });

  it('loads all 25 sections S01–S25 of AC09 (Punjab Special Statutes, NI Act & Cyber/Financial Files)', () => {
    assert.equal(AC09_SECTIONS.length, 25);
    for (let s = 1; s <= 25; s++) {
      const expected = 'S' + String(s).padStart(2, '0');
      assert.equal(AC09_SECTIONS[s - 1].code, expected);
      assert.ok(AC09_SECTIONS[s - 1].title.length > 3, expected + ' title missing');
      assert.ok(AC09_SECTIONS[s - 1].content.length > 200, expected + ' body too short');
    }
    assert.equal(AC09_PHASE_META.academicPhase, 'AC09');
    assert.equal(AC09_PHASE_META.clpavPhase, 19);
    assert.equal(AC09_PHASE_META.sourceModel, 'Gemini Neon · Thinking level: High');
    assert.equal(AC09_PHASE_META.sourceWordCount, 23924);
    const stats = getAc09Stats();
    assert.equal(stats.sectionCount, 25);
    assert.ok(stats.totalWords > 22500, 'AC09 loaded words too low: ' + stats.totalWords);
    assertSourceLinesPreserved('ac09-phase19-punjab-special-cyber.md', AC09_SECTIONS, AC09_PHASE_META.documentTitleLines, false);
  });

  it('preserves governance markers (verification pending, secondary reading, local practice, fictional specimen)', () => {
    const ac08 = AC08_SECTIONS.map((s) => s.title + '\n' + s.content).join('\n');
    const ac09 = AC09_SECTIONS.map((s) => s.title + '\n' + s.content).join('\n');
    for (const body of [ac08, ac09]) {
      assert.ok(body.includes('SECONDARY READING ONLY / REQUIRES LIVE PRIMARY VERIFICATION'));
      assert.ok(body.includes('LOCAL PRACTICE—VERIFY'));
      assert.ok(body.includes('FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE'));
      assert.ok(body.includes('DRAFT_AWAITING_HUMAN_REVIEW'));
    }
    for (const meta of [AC08_PHASE_META, AC09_PHASE_META]) {
      assert.equal(meta.statusBadge, 'Draft — Legal Verification Pending');
      assert.equal(meta.status, 'DRAFT_AWAITING_HUMAN_REVIEW');
      assert.ok(meta.verificationBanner.includes('Draft — Legal Verification Pending'));
      assert.ok(meta.verificationBanner.includes('SECONDARY READING ONLY / REQUIRES LIVE PRIMARY VERIFICATION'));
      assert.ok(meta.verificationBanner.includes('LOCAL PRACTICE—VERIFY'));
      assert.ok(meta.verificationBanner.includes('FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE'));
      assert.ok(meta.sourceGaps.length >= 1);
      assert.ok(meta.stageCodes.length >= 25);
      assert.ok(meta.documentTitleLines.length >= 5);
    }
  });

  it('enforces strict script purity: 0 Devanagari (incl. danda), 0 control chars, 0 pipe tables, 0 good_law', () => {
    const texts = [
      ...allTexts(AC08_STUDY_PHASE, AC08_PHASE_META as unknown as Record<string, unknown>),
      ...allTexts(AC09_STUDY_PHASE, AC09_PHASE_META as unknown as Record<string, unknown>),
    ];
    for (const text of texts) {
      assert.equal(DEVANAGARI_RE.test(text), false, 'Devanagari found in AC08/AC09 data');
      assert.equal(CONTROL_CHAR_RE.test(text), false, 'Control char found in AC08/AC09 data');
      assert.equal(PIPE_TABLE_SEP_RE.test(text), false, 'GFM pipe table separator found in AC08/AC09 data');
      assert.equal(GOOD_LAW_RE.test(text), false, 'good_law found in AC08/AC09 data');
    }
    const root = process.cwd();
    for (const f of ['lib/academic-phases/ac08-phase18.ts', 'lib/academic-phases/ac09-phase19.ts']) {
      const src = readFileSync(path.join(root, f), 'utf8');
      assert.equal(DEVANAGARI_RE.test(src), false, 'Devanagari found in ' + f);
      assert.equal(GOOD_LAW_RE.test(src), false, 'good_law found in ' + f);
    }
  });

  it('registers AC08 and AC09 in the shared Academic Phases registry and links real lesson slugs', () => {
    assert.ok(ACADEMIC_STUDY_PHASES.length >= 8);
    // Presence + natural order check, tolerant of future additive phases.
    const ids = ACADEMIC_STUDY_PHASES.map((p) => p.academicPhase);
    const expectedIds = ['AC02', 'AC03', 'AC04', 'AC05', 'AC06', 'AC07', 'AC08', 'AC09', 'AC10', 'AC11'];
    for (const id of expectedIds) assert.ok(ids.includes(id), id + ' must be registered');
    const positions = expectedIds.map((id) => ids.indexOf(id));
    for (let i = 1; i < positions.length; i++) {
      assert.ok(positions[i] > positions[i - 1], expectedIds[i] + ' must follow ' + expectedIds[i - 1] + ' in natural order');
    }
    assert.equal(getAcademicStudyPhase('AC02'), AC02_STUDY_PHASE);
    assert.equal(getAcademicStudyPhase('AC03'), AC03_STUDY_PHASE);
    assert.equal(getAcademicStudyPhase('AC04'), AC04_STUDY_PHASE);
    assert.equal(getAcademicStudyPhase('AC05'), AC05_STUDY_PHASE);
    assert.equal(getAcademicStudyPhase('AC06'), _AC06);
    assert.equal(getAcademicStudyPhase('AC07'), _AC07);
    assert.equal(getAcademicStudyPhase('AC08'), AC08_STUDY_PHASE);
    assert.equal(getAcademicStudyPhase('AC09'), AC09_STUDY_PHASE);
    assert.equal(countAcademicPhaseWords(AC08_STUDY_PHASE), getAc08Stats().totalWords);
    assert.equal(countAcademicPhaseWords(AC09_STUDY_PHASE), getAc09Stats().totalWords);

    for (const link of AC08_LESSON_LINKS) {
      assert.ok(lessonExists(link.courseSlug, link.lessonSlug), 'Missing lesson ' + link.courseSlug + '/' + link.lessonSlug);
      const linked = getAcademicStudyPhasesForLesson(link.courseSlug, link.lessonSlug);
      assert.ok(linked.some((p) => p.academicPhase === 'AC08'));
    }
    for (const link of AC09_LESSON_LINKS) {
      assert.ok(lessonExists(link.courseSlug, link.lessonSlug), 'Missing lesson ' + link.courseSlug + '/' + link.lessonSlug);
      const linked = getAcademicStudyPhasesForLesson(link.courseSlug, link.lessonSlug);
      assert.ok(linked.some((p) => p.academicPhase === 'AC09'));
    }
    assert.ok(
      AC08_LESSON_LINKS.some(
        (l) =>
          l.courseSlug === 'module-5-superdari-seized-property-practice' &&
          l.lessonSlug === 'vehicle-seized-property-release-supurdari-bnss'
      ),
      'AC08 must be linked to the vehicle Supurdari lesson (motor accident vehicles)'
    );
    assert.ok(
      AC09_LESSON_LINKS.some(
        (l) =>
          l.courseSlug === 'module-10-private-complaints-ni-act-po-remedies' &&
          l.lessonSlug === 'private-complaints-223-bnss-ni-act-and-po-quashing'
      ),
      'AC09 must be linked to the NI Act private complaints lesson'
    );
    assert.ok(
      getAcademicStudyPhasesForLesson(
        'module-3-ndps-special-statutes-punjab',
        'ndps-mandatory-safeguards-42-50-52a'
      ).some((p) => p.academicPhase === 'AC06'),
      'AC06 linkage must remain intact'
    );
    assert.ok(
      getAcademicStudyPhasesForLesson(
        'module-9-criminal-appeals-revisions-hc-quashing',
        'appeals-suspension-of-sentence-and-528-bnss-quashing'
      ).some((p) => p.academicPhase === 'AC07'),
      'AC07 linkage must remain intact'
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

  it('reports loaded word counts for AC01–AC09', () => {
    const phases = [AC02_STUDY_PHASE, AC03_STUDY_PHASE, AC04_STUDY_PHASE, AC05_STUDY_PHASE, _AC06, _AC07, AC08_STUDY_PHASE, AC09_STUDY_PHASE];
    const ac01 = getAc01Stats().totalWords;
    let total = ac01;
    console.log('AC01 loaded words: ' + ac01);
    for (const p of phases) {
      const w = countAcademicPhaseWords(p);
      total += w;
      console.log(p.academicPhase + ' loaded words: ' + w);
    }
    console.log('AC01–AC09 total loaded words: ' + total);
    assert.ok(total > 230000);
  });
});
