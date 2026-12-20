import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import {
  AC11_PHASE_META,
  AC11_SECTIONS,
  AC11_LESSON_LINKS,
  AC11_STUDY_PHASE,
  getAc11Stats,
} from '@/lib/academic-phases/ac11-phase21';
import { AC02_STUDY_PHASE } from '@/lib/academic-phases/ac02-phase12';
import { AC03_STUDY_PHASE } from '@/lib/academic-phases/ac03-phase13';
import { AC04_STUDY_PHASE } from '@/lib/academic-phases/ac04-phase14';
import { AC05_STUDY_PHASE } from '@/lib/academic-phases/ac05-phase15';
import { AC06_STUDY_PHASE } from '@/lib/academic-phases/ac06-phase16';
import { AC07_STUDY_PHASE } from '@/lib/academic-phases/ac07-phase17';
import { AC08_STUDY_PHASE } from '@/lib/academic-phases/ac08-phase18';
import { AC09_STUDY_PHASE } from '@/lib/academic-phases/ac09-phase19';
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
const AC11_SOURCE = 'ac11-phase21-judicial-hierarchy-orientation.md';

function allTexts(phase: typeof AC11_STUDY_PHASE, meta: Record<string, unknown>): string[] {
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
 * English S01–S25 headings as section titles, and every body line inside the section content.
 */
function assertSourceLinesPreserved(
  file: string,
  sections: { code: string; title: string; content: string }[],
  titleLines: readonly string[]
) {
  let raw: string;
  try {
    raw = readFileSync(path.join(REPORTS, file), 'utf8');
  } catch {
    return; // source monograph not present on this machine; other checks still apply
  }
  const lines = raw.split('\n');
  const isHeading = (l: string) => /^S\d\d[.:] /.test(l);
  const first = lines.findIndex(isHeading);
  assert.ok(first >= 0, 'S01 heading not found in ' + file);
  const joined = sections.map((s) => s.code + ' ' + s.title + '\n' + s.content).join('\n');
  const titles = titleLines.join('\n');
  let checked = 0;
  for (let i = 0; i < lines.length; i++) {
    const t = lines[i].trim();
    if (!t || t === '---' || t.startsWith('# ') || t.startsWith('Chat URL:') || t.startsWith('Model:')) continue;
    if (i < first) {
      assert.ok(titles.includes(t), 'Preamble line lost from ' + file + ': ' + t.slice(0, 80));
    } else if (isHeading(lines[i])) {
      const m = /^(S\d\d)[.:] (.*)$/.exec(t)!;
      assert.ok(sections.some((s) => s.code === m[1] && s.title === m[2]), 'Heading lost: ' + t);
    } else {
      assert.ok(joined.includes(t), 'Source line lost from ' + file + ': ' + t.slice(0, 80));
    }
    checked++;
  }
  assert.ok(checked > 600, 'expected full monograph, checked only ' + checked);
  console.log('AC11 source lines verified verbatim: ' + checked);
}

describe('Academic Content AC11 (Phase 21) additive Neon High integration', () => {
  it('loads all 25 sections S01–S25 of AC11 (Criminal Judicial Hierarchy, Jurisdiction & District Court Orientation)', () => {
    assert.equal(AC11_SECTIONS.length, 25);
    for (let s = 1; s <= 25; s++) {
      const expected = 'S' + String(s).padStart(2, '0');
      assert.equal(AC11_SECTIONS[s - 1].code, expected);
      assert.ok(AC11_SECTIONS[s - 1].title.length > 3, expected + ' title missing');
      assert.ok(AC11_SECTIONS[s - 1].content.length > 200, expected + ' body too short');
    }
    assert.equal(AC11_PHASE_META.academicPhase, 'AC11');
    assert.equal(AC11_PHASE_META.clpavPhase, 21);
    assert.equal(AC11_PHASE_META.sourceModel, 'Gemini Neon · Thinking level: High');
    assert.equal(AC11_PHASE_META.sourceChatUrl, 'https://gemini.google.com/app/a19c9be72b86bf5e');
    assert.equal(AC11_PHASE_META.sourceWordCount, 27091);
    const stats = getAc11Stats();
    assert.equal(stats.sectionCount, 25);
    assert.ok(stats.totalWords > 26000, 'AC11 loaded words too low: ' + stats.totalWords);
    console.log('AC11 loaded words: ' + stats.totalWords);
    assertSourceLinesPreserved(AC11_SOURCE, AC11_SECTIONS, AC11_PHASE_META.documentTitleLines);
  });

  it('keeps the loaded AC11 word count within the full source monograph length (no truncation)', () => {
    const loaded = getAc11Stats().totalWords;
    assert.ok(loaded >= 26500, 'AC11 loaded words too low: ' + loaded);
    assert.ok(loaded <= AC11_PHASE_META.sourceWordCount, 'AC11 loaded words exceed source');
  });

  it('preserves governance markers (verification pending, secondary reading, local practice, fictional specimen)', () => {
    const body = AC11_SECTIONS.map((s) => s.title + '\n' + s.content).join('\n');
    assert.ok(body.includes('SECONDARY READING ONLY / REQUIRES LIVE PRIMARY VERIFICATION'));
    assert.ok(body.includes('LOCAL PRACTICE—VERIFY'));
    assert.ok(body.includes('FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE'));
    assert.equal(AC11_PHASE_META.statusBadge, 'Draft — Legal Verification Pending');
    assert.equal(AC11_PHASE_META.status, 'DRAFT_AWAITING_HUMAN_REVIEW');
    assert.ok(AC11_PHASE_META.verificationBanner.includes('Draft — Legal Verification Pending'));
    assert.ok(AC11_PHASE_META.verificationBanner.includes('SECONDARY READING ONLY / REQUIRES LIVE PRIMARY VERIFICATION'));
    assert.ok(AC11_PHASE_META.verificationBanner.includes('LOCAL PRACTICE—VERIFY'));
    assert.ok(AC11_PHASE_META.verificationBanner.includes('FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE'));
    assert.ok(AC11_PHASE_META.sourceGaps.length >= 1);
    assert.equal(AC11_PHASE_META.stageCodes.length, 25);
    assert.ok(AC11_PHASE_META.documentTitleLines.length >= 5);
  });

  it('enforces strict script purity: 0 Devanagari (incl. danda), 0 control chars, 0 pipe tables, 0 good_law', () => {
    const texts = allTexts(AC11_STUDY_PHASE, AC11_PHASE_META as unknown as Record<string, unknown>);
    for (const text of texts) {
      assert.equal(DEVANAGARI_RE.test(text), false, 'Devanagari found in AC11 data');
      assert.equal(CONTROL_CHAR_RE.test(text), false, 'Control char found in AC11 data');
      assert.equal(PIPE_TABLE_SEP_RE.test(text), false, 'GFM pipe table separator found in AC11 data');
      assert.equal(GOOD_LAW_RE.test(text), false, 'good_law found in AC11 data');
      assert.equal(text.includes('|'), false, 'Pipe character found in AC11 data');
    }
    const src = readFileSync(path.join(process.cwd(), 'lib/academic-phases/ac11-phase21.ts'), 'utf8');
    assert.equal(DEVANAGARI_RE.test(src), false, 'Devanagari found in ac11-phase21.ts');
    assert.equal(GOOD_LAW_RE.test(src), false, 'good_law found in ac11-phase21.ts');
  });

  it('registers AC11 in the shared Academic Phases registry and links real lesson slugs', () => {
    assert.ok(ACADEMIC_STUDY_PHASES.length >= 9);
    const ids = ACADEMIC_STUDY_PHASES.map((p) => p.academicPhase);
    assert.deepEqual(ids.slice(0, 8), ['AC02', 'AC03', 'AC04', 'AC05', 'AC06', 'AC07', 'AC08', 'AC09']);
    assert.ok(ids.includes('AC11'));
    assert.equal(getAcademicStudyPhase('AC11'), AC11_STUDY_PHASE);
    for (const [id, phase] of [
      ['AC02', AC02_STUDY_PHASE],
      ['AC03', AC03_STUDY_PHASE],
      ['AC04', AC04_STUDY_PHASE],
      ['AC05', AC05_STUDY_PHASE],
      ['AC06', AC06_STUDY_PHASE],
      ['AC07', AC07_STUDY_PHASE],
      ['AC08', AC08_STUDY_PHASE],
      ['AC09', AC09_STUDY_PHASE],
    ] as const) {
      assert.equal(getAcademicStudyPhase(id), phase, id + ' registry entry must remain intact');
    }
    assert.equal(countAcademicPhaseWords(AC11_STUDY_PHASE), getAc11Stats().totalWords);
    assert.ok(AC11_LESSON_LINKS.length >= 1);
    for (const link of AC11_LESSON_LINKS) {
      assert.ok(lessonExists(link.courseSlug, link.lessonSlug), 'Missing lesson ' + link.courseSlug + '/' + link.lessonSlug);
      const linked = getAcademicStudyPhasesForLesson(link.courseSlug, link.lessonSlug);
      assert.ok(linked.some((p) => p.academicPhase === 'AC11'));
    }
    assert.ok(
      AC11_LESSON_LINKS.some(
        (l) =>
          l.courseSlug === 'module-1-fir-investigation-remand-bnss' &&
          l.lessonSlug === 'opposing-police-remand-section-187-bnss'
      ),
      'AC11 must be linked to the remand / duty-magistrate lesson'
    );
    assert.ok(
      AC11_LESSON_LINKS.some(
        (l) =>
          l.courseSlug === 'module-9-criminal-appeals-revisions-hc-quashing' &&
          l.lessonSlug === 'appeals-suspension-of-sentence-and-528-bnss-quashing'
      ),
      'AC11 must be linked to the appeals / revisions lesson'
    );
  });

  it('keeps AC01 exports and the AC01 orientation lesson linkage fully intact (additive only)', () => {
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

  it('reports loaded word counts for AC01–AC09 and AC11', () => {
    const phases = [
      AC02_STUDY_PHASE,
      AC03_STUDY_PHASE,
      AC04_STUDY_PHASE,
      AC05_STUDY_PHASE,
      AC06_STUDY_PHASE,
      AC07_STUDY_PHASE,
      AC08_STUDY_PHASE,
      AC09_STUDY_PHASE,
      AC11_STUDY_PHASE,
    ];
    const ac01 = getAc01Stats().totalWords;
    let total = ac01;
    console.log('AC01 loaded words: ' + ac01);
    for (const p of phases) {
      const w = countAcademicPhaseWords(p);
      total += w;
      console.log(p.academicPhase + ' loaded words: ' + w);
    }
    console.log('AC01–AC09 + AC11 total loaded words: ' + total);
    assert.ok(total > 260000);
  });
});
