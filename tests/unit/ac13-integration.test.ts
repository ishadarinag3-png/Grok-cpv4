import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import {
  AC13_PHASE_META,
  AC13_SECTIONS,
  AC13_LESSON_LINKS,
  AC13_STUDY_PHASE,
  getAc13Stats,
} from '@/lib/academic-phases/ac13-phase23';
import { AC12_STUDY_PHASE } from '@/lib/academic-phases/ac12-phase22';
import { AC14_STUDY_PHASE } from '@/lib/academic-phases/ac14-phase24';
import { AC11_STUDY_PHASE } from '@/lib/academic-phases/ac11-phase21';
import { AC10_STUDY_PHASE } from '@/lib/academic-phases/ac10-phase20';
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
const AC13_SOURCE = 'ac13-phase23-punjabi-legal-terminology.md';

function allTexts(phase: typeof AC13_STUDY_PHASE, meta: Record<string, unknown>): string[] {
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
  // The single S16 negative-example Hindi phrase is intentionally romanized in the loaded module.
  const lines = raw
    .split('\u092A\u094D\u0930\u093E\u0930\u094D\u0925\u0940 \u0928\u093F\u0935\u0947\u0926\u0928 \u0915\u0930\u0924\u093E \u0939\u0948')
    .join('"Prarthi nivedan karta hai" (Devanagari script omitted)')
    .split('\n');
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
  console.log('AC13 source lines verified verbatim (S16 Devanagari phrase romanized): ' + checked);
}

describe('Academic Content AC13 (Phase 23) additive Neon High integration', () => {
  it('loads all 25 sections S01–S25 of AC13 (Punjabi Court Language, Gurmukhi Legal Terminology & Vernacular Police/Judicial Records)', () => {
    assert.equal(AC13_SECTIONS.length, 25);
    for (let s = 1; s <= 25; s++) {
      const expected = 'S' + String(s).padStart(2, '0');
      assert.equal(AC13_SECTIONS[s - 1].code, expected);
      assert.ok(AC13_SECTIONS[s - 1].title.length > 3, expected + ' title missing');
      assert.ok(AC13_SECTIONS[s - 1].content.length > 200, expected + ' body too short');
    }
    assert.equal(AC13_PHASE_META.academicPhase, 'AC13');
    assert.equal(AC13_PHASE_META.clpavPhase, 23);
    assert.equal(AC13_PHASE_META.sourceModel, 'Gemini Neon · Thinking level: High');
    assert.equal(AC13_PHASE_META.sourceChatUrl, 'https://gemini.google.com/app/3add99cffdfa1a5c');
    assert.equal(AC13_PHASE_META.sourceWordCount, 25815);
    const stats = getAc13Stats();
    assert.equal(stats.sectionCount, 25);
    assert.ok(stats.totalWords > 25000, 'AC13 loaded words too low: ' + stats.totalWords);
    console.log('AC13 loaded words: ' + stats.totalWords);
    assertSourceLinesPreserved(AC13_SOURCE, AC13_SECTIONS, AC13_PHASE_META.documentTitleLines);
  });

  it('keeps the loaded AC13 word count within the full source monograph length (no truncation)', () => {
    const loaded = getAc13Stats().totalWords;
    assert.ok(loaded >= 25000, 'AC13 loaded words too low: ' + loaded);
    assert.ok(loaded <= AC13_PHASE_META.sourceWordCount, 'AC13 loaded words exceed source');
  });

  it('preserves governance markers (verification pending, secondary reading, local practice, fictional specimen)', () => {
    const body = AC13_SECTIONS.map((s) => s.title + '\n' + s.content).join('\n');
    assert.ok(body.includes('SECONDARY READING ONLY / REQUIRES LIVE PRIMARY VERIFICATION'));
    assert.ok(body.includes('LOCAL PRACTICE—VERIFY'));
    assert.ok(body.includes('FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE'));
    assert.equal(AC13_PHASE_META.statusBadge, 'Draft — Legal Verification Pending');
    assert.equal(AC13_PHASE_META.status, 'DRAFT_AWAITING_HUMAN_REVIEW');
    assert.ok(AC13_PHASE_META.verificationBanner.includes('Draft — Legal Verification Pending'));
    assert.ok(AC13_PHASE_META.verificationBanner.includes('SECONDARY READING ONLY / REQUIRES LIVE PRIMARY VERIFICATION'));
    assert.ok(AC13_PHASE_META.verificationBanner.includes('LOCAL PRACTICE—VERIFY'));
    assert.ok(AC13_PHASE_META.verificationBanner.includes('FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE'));
    assert.ok(AC13_PHASE_META.sourceGaps.length >= 1);
    assert.equal(AC13_PHASE_META.stageCodes.length, 25);
    assert.ok(AC13_PHASE_META.documentTitleLines.length >= 3);
  });

  it('enforces strict script purity: 0 Devanagari (incl. danda), 0 control chars, 0 pipe tables, 0 good_law', () => {
    const texts = allTexts(AC13_STUDY_PHASE, AC13_PHASE_META as unknown as Record<string, unknown>);
    for (const text of texts) {
      assert.equal(DEVANAGARI_RE.test(text), false, 'Devanagari found in AC13 data');
      assert.equal(CONTROL_CHAR_RE.test(text), false, 'Control char found in AC13 data');
      assert.equal(PIPE_TABLE_SEP_RE.test(text), false, 'GFM pipe table separator found in AC13 data');
      assert.equal(GOOD_LAW_RE.test(text), false, 'good_law found in AC13 data');
    }
    const src = readFileSync(path.join(process.cwd(), 'lib/academic-phases/ac13-phase23.ts'), 'utf8');
    assert.equal(DEVANAGARI_RE.test(src), false, 'Devanagari found in ac13-phase23.ts');
    assert.equal(GOOD_LAW_RE.test(src), false, 'good_law found in ac13-phase23.ts');
  });

  it('registers AC13 in the shared Academic Phases registry and links real lesson slugs', () => {
    assert.ok(ACADEMIC_STUDY_PHASES.length >= 11);
    const ids = ACADEMIC_STUDY_PHASES.map((p) => p.academicPhase);
    assert.deepEqual(ids.slice(0, 8), ['AC02', 'AC03', 'AC04', 'AC05', 'AC06', 'AC07', 'AC08', 'AC09']);
    assert.ok(ids.includes('AC13'));
    assert.equal(getAcademicStudyPhase('AC13'), AC13_STUDY_PHASE);
    for (const [id, phase] of [
      ['AC02', AC02_STUDY_PHASE],
      ['AC03', AC03_STUDY_PHASE],
      ['AC04', AC04_STUDY_PHASE],
      ['AC05', AC05_STUDY_PHASE],
      ['AC06', AC06_STUDY_PHASE],
      ['AC07', AC07_STUDY_PHASE],
      ['AC08', AC08_STUDY_PHASE],
      ['AC09', AC09_STUDY_PHASE],
      ['AC10', AC10_STUDY_PHASE],
      ['AC11', AC11_STUDY_PHASE],
      ['AC12', AC12_STUDY_PHASE],
      ['AC14', AC14_STUDY_PHASE],
    ] as const) {
      assert.equal(getAcademicStudyPhase(id), phase, id + ' registry entry must remain intact');
    }
    assert.equal(countAcademicPhaseWords(AC13_STUDY_PHASE), getAc13Stats().totalWords);
    assert.ok(AC13_LESSON_LINKS.length >= 1);
    for (const link of AC13_LESSON_LINKS) {
      assert.ok(lessonExists(link.courseSlug, link.lessonSlug), 'Missing lesson ' + link.courseSlug + '/' + link.lessonSlug);
      const linked = getAcademicStudyPhasesForLesson(link.courseSlug, link.lessonSlug);
      assert.ok(linked.some((p) => p.academicPhase === 'AC13'));
    }
    for (const [courseSlug, lessonSlug] of [
      ['module-1-fir-investigation-remand-bnss', 'opposing-police-remand-section-187-bnss'],
      ['module-2-bail-jurisprudence-punjab-practice', 'bail-drafting-and-surety-robkar-workflow'],
      ['module-5-superdari-seized-property-practice', 'malkhana-verification-ndps-excise-confiscation-objections'],
      ['module-7-criminal-evidence-bsa-courtroom-proof', 'documentary-proof-exhibits-marks-and-objections'],
      ['module-8-cross-examination-witness-impeachment', 'prior-statement-contradiction-148-bsa-and-impeachment'],
      ['module-8-cross-examination-witness-impeachment', 'cross-examining-io-recovery-and-medical-witnesses'],
      ['module-6-criminal-trial-charge-to-arguments', 'statement-of-accused-351-bnss-defence-and-arguments'],
      ['module-10-private-complaints-ni-act-po-remedies', 'private-complaints-223-bnss-ni-act-and-po-quashing'],
    ] as const) {
      assert.ok(
        AC13_LESSON_LINKS.some((l) => l.courseSlug === courseSlug && l.lessonSlug === lessonSlug),
        'AC13 must be linked to ' + courseSlug + '/' + lessonSlug
      );
    }
    assert.equal(
      AC13_LESSON_LINKS.some((l) => l.lessonSlug === 'navigating-court-offices-sangrur-sunam'),
      false,
      'AC13 must not be attached to the AC01 orientation lesson'
    );
    assert.equal(
      getAcademicStudyPhasesForLesson(
        'module-0-orientation-punjab-criminal-courts',
        'navigating-court-offices-sangrur-sunam'
      ).length,
      0
    );
    const ids2 = ACADEMIC_STUDY_PHASES.map((p) => p.academicPhase);
    assert.ok(ids2.indexOf('AC13') > ids2.indexOf('AC12'), 'AC13 must be registered after AC12');
    assert.ok(ids2.indexOf('AC14') > ids2.indexOf('AC13'), 'AC13 must be registered before AC14');
    assert.equal(ids2.indexOf('AC13'), ids2.indexOf('AC12') + 1, 'AC13 must be registered directly after AC12');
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

  it('renders the S16 negative-example Hindi phrase in Roman script only', () => {
    const s16 = AC13_SECTIONS.find((s) => s.code === 'S16');
    assert.ok(s16);
    assert.ok(s16!.content.includes('"Prarthi nivedan karta hai" (Devanagari script omitted)'));
    assert.ok(s16!.content.includes('Never mix Devanagari characters or Hindi syntax ('));
  });

  it('reports loaded word counts for AC01–AC14', () => {
    const phases = [
      AC02_STUDY_PHASE,
      AC03_STUDY_PHASE,
      AC04_STUDY_PHASE,
      AC05_STUDY_PHASE,
      AC06_STUDY_PHASE,
      AC07_STUDY_PHASE,
      AC08_STUDY_PHASE,
      AC09_STUDY_PHASE,
      AC10_STUDY_PHASE,
      AC11_STUDY_PHASE,
      AC12_STUDY_PHASE,
      AC13_STUDY_PHASE,
      AC14_STUDY_PHASE,
    ];
    const ac01 = getAc01Stats().totalWords;
    let total = ac01;
    console.log('AC01 loaded words: ' + ac01);
    for (const p of phases) {
      const w = countAcademicPhaseWords(p);
      total += w;
      console.log(p.academicPhase + ' loaded words: ' + w);
    }
    console.log('AC01–AC14 total loaded words: ' + total);
    assert.ok(total > 280000);
  });
});
