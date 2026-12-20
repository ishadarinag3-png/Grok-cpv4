import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import {
  AC28_PHASE_META,
  AC28_SECTIONS,
  AC28_LESSON_LINKS,
  AC28_STUDY_PHASE,
  getAc28Stats,
} from '@/lib/academic-phases/ac28-phase09';
import {
  AC29_PHASE_META,
  AC29_SECTIONS,
  AC29_LESSON_LINKS,
  AC29_STUDY_PHASE,
  getAc29Stats,
} from '@/lib/academic-phases/ac29-phase10';
import { AC27_STUDY_PHASE as AC27_PHASE_FOR_ORDER } from '@/lib/academic-phases/ac27-phase08';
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
// Section headings are written as "## S01 ..." markdown headings (space, colon, dot or em dash after the code).
const HEADING_RE = /^(?:#{1,6}\s+)?(S\d\d)(?:[.:]| \u2014| )(.*)$/;

type Section = { code: string; title: string; content: string };

interface PhaseCase {
  id: 'AC28' | 'AC29';
  clpavPhase: number;
  file: string;
  sourceWordCount: number;
  minLoadedWords: number;
  chatUrl: string;
  meta: Record<string, unknown> & {
    academicPhase: string;
    clpavPhase: number;
    sourceModel: string;
    sourceChatUrl: string;
    sourceWordCount: number;
    statusBadge: string;
    status: string;
    verificationBanner: string;
    sourceGaps: readonly string[];
    stageCodes: readonly string[];
    documentTitleLines: readonly string[];
  };
  sections: Section[];
  links: { courseSlug: string; lessonSlug: string }[];
  phase: typeof AC28_STUDY_PHASE;
  stats: () => { sectionCount: number; totalWords: number };
  expectedLinks: readonly (readonly [string, string])[];
}

const CASES: PhaseCase[] = [
  {
    id: 'AC28',
    clpavPhase: 9,
    file: 'ac28-phase09.ts',
    sourceWordCount: 52734,
    minLoadedWords: 52000,
    chatUrl: 'Not recorded in source monograph (Gemini Neon, High reasoning)',
    meta: AC28_PHASE_META as unknown as PhaseCase['meta'],
    sections: AC28_SECTIONS,
    links: AC28_LESSON_LINKS,
    phase: AC28_STUDY_PHASE,
    stats: getAc28Stats,
    expectedLinks: [
      ['module-2-bail-jurisprudence-punjab-practice', 'bail-drafting-and-surety-robkar-workflow'],
      ['module-8-cross-examination-witness-impeachment', 'cross-examining-io-recovery-and-medical-witnesses'],
      ['module-9-criminal-appeals-revisions-hc-quashing', 'appeals-suspension-of-sentence-and-528-bnss-quashing'],
      ['module-8-cross-examination-witness-impeachment', 'prior-statement-contradiction-148-bsa-and-impeachment'],
    ],
  },
  {
    id: 'AC29',
    clpavPhase: 10,
    file: 'ac29-phase10.ts',
    sourceWordCount: 50695,
    minLoadedWords: 50000,
    chatUrl: 'Not recorded in source monograph (Gemini Neon, High reasoning)',
    meta: AC29_PHASE_META as unknown as PhaseCase['meta'],
    sections: AC29_SECTIONS,
    links: AC29_LESSON_LINKS,
    phase: AC29_STUDY_PHASE,
    stats: getAc29Stats,
    expectedLinks: [
      ['module-9-criminal-appeals-revisions-hc-quashing', 'appeals-suspension-of-sentence-and-528-bnss-quashing'],
      ['module-1-fir-investigation-remand-bnss', 'opposing-police-remand-section-187-bnss'],
      ['module-6-criminal-trial-charge-to-arguments', 'discharge-and-framing-of-charge-bnss-trial'],
      ['module-7-criminal-evidence-bsa-courtroom-proof', 'documentary-proof-exhibits-marks-and-objections'],
    ],
  },
];
const SOURCES: Record<string, string> = {
  AC28: 'ac28-phase09-juvenile-justice-pocso-punjab.md',
  AC29: 'ac29-phase10-executive-magistrate-preventive-bnss.md',
};

function allTexts(c: PhaseCase): string[] {
  const texts: string[] = [];
  for (const v of Object.values(c.meta)) {
    if (typeof v === 'string') texts.push(v);
    else if (Array.isArray(v)) for (const x of v) if (typeof x === 'string') texts.push(x);
  }
  for (const l of c.phase.lessonLinks) texts.push(l.courseSlug, l.lessonSlug);
  for (const s of c.phase.sections) texts.push(s.code, s.title, s.content);
  return texts;
}

function lessonExists(courseSlug: string, lessonSlug: string): boolean {
  const course = ACADEMY_COURSES.find((co) => co.slug === courseSlug);
  if (!course) return false;
  return course.lessons.some((l) => l.slug === lessonSlug);
}

/** GFM pipe-table separator lines outside fenced code blocks. */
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

/**
 * Every non-empty source line must survive verbatim (AC23: the two literal Devanagari dandas U+0964 in S25
 * are rendered as the token `U+0964` so the loaded module has 0 Devanagari characters): preamble lines in documentTitleLines,
 * S01–S25 headings (plain or "## " markdown) as section titles, and every body line inside section content.
 */
function assertSourceLinesPreserved(c: PhaseCase) {
  const file = SOURCES[c.id];
  let raw: string;
  try {
    raw = readFileSync(path.join(REPORTS, file), 'utf8').replace(/\u0964/g, 'U+0964');
  } catch {
    return; // source monograph not present on this machine; other checks still apply
  }
  const lines = raw.split('\n');
  const isHeading = (l: string) => HEADING_RE.test(l);
  const first = lines.findIndex(isHeading);
  assert.ok(first >= 0, 'S01 heading not found in ' + file);
  const joined = c.sections.map((s) => s.code + ' ' + s.title + '\n' + s.content).join('\n');
  const titles = c.meta.documentTitleLines.join('\n');
  let checked = 0;
  for (let i = 0; i < lines.length; i++) {
    const t = lines[i].trim();
    if (!t || t === '---' || t.startsWith('# ') || t.startsWith('Chat URL:') || t.startsWith('Model:')) continue;
    if (i < first) {
      assert.ok(titles.includes(t), 'Preamble line lost from ' + file + ': ' + t.slice(0, 80));
    } else if (isHeading(lines[i])) {
      const m = HEADING_RE.exec(t)!;
      assert.ok(c.sections.some((s) => s.code === m[1] && s.title === m[2].trim()), 'Heading lost: ' + t);
    } else {
      assert.ok(joined.includes(t), 'Source line lost from ' + file + ': ' + t.slice(0, 80));
    }
    checked++;
  }
  assert.ok(checked > 600, 'expected full monograph, checked only ' + checked);
  console.log(c.id + ' source lines verified verbatim: ' + checked);
}

for (const c of CASES) {
  describe('Academic Content ' + c.id + ' (Phase ' + c.clpavPhase + ') additive Neon High integration', () => {
    it('loads all 25 sections S01–S25 of ' + c.id, () => {
      assert.equal(c.sections.length, 25);
      for (let s = 1; s <= 25; s++) {
        const expected = 'S' + String(s).padStart(2, '0');
        assert.equal(c.sections[s - 1].code, expected);
        assert.ok(c.sections[s - 1].title.length > 3, expected + ' title missing');
        assert.ok(c.sections[s - 1].content.length > 200, expected + ' body too short');
      }
      assert.equal(c.meta.academicPhase, c.id);
      assert.equal(c.meta.clpavPhase, c.clpavPhase);
      assert.equal(c.meta.sourceModel, 'Gemini Neon · Thinking level: High');
      assert.equal(c.meta.sourceChatUrl, c.chatUrl);
      assert.equal(c.meta.sourceWordCount, c.sourceWordCount);
      const stats = c.stats();
      assert.equal(stats.sectionCount, 25);
      assert.ok(stats.totalWords > c.minLoadedWords, c.id + ' loaded words too low: ' + stats.totalWords);
      console.log(c.id + ' loaded words: ' + stats.totalWords);
      assertSourceLinesPreserved(c);
      const s24 = c.sections[23];
      assert.equal(s24.code, 'S24');
      assert.ok(s24.content.split(/\s+/).filter(Boolean).length > 500, c.id + ' S24 glossary too short');
      const src = readFileSync(path.join(process.cwd(), 'lib/academic-phases/' + c.file), 'utf8');
      assert.equal(countPipeTableSeparators(src), 0, 'GFM pipe table separator in ' + c.file);
    });

    it('keeps the loaded ' + c.id + ' word count within the full source monograph length (no truncation)', () => {
      const loaded = c.stats().totalWords;
      assert.ok(loaded >= c.minLoadedWords, c.id + ' loaded words too low: ' + loaded);
      assert.ok(loaded <= c.meta.sourceWordCount, c.id + ' loaded words exceed source');
      assert.equal(countAcademicPhaseWords(c.phase), loaded);
    });

    it('preserves governance markers for ' + c.id, () => {
      const preamble = c.meta.documentTitleLines.join('\n');
      assert.ok(preamble.includes('Draft — Legal Verification Pending'));
      assert.ok(preamble.includes('SECONDARY READING ONLY / REQUIRES LIVE PRIMARY VERIFICATION'));
      assert.ok(c.meta.sourceGaps.includes('SECONDARY READING ONLY / REQUIRES LIVE PRIMARY VERIFICATION'));
      const body = c.sections.map((s) => s.title + '\n' + s.content).join('\n');
      assert.ok(body.includes('LOCAL PRACTICE—VERIFY'));
      assert.ok(body.includes('FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE'));
      assert.equal(c.meta.statusBadge, 'Draft — Legal Verification Pending');
      assert.equal(c.meta.status, 'DRAFT_AWAITING_HUMAN_REVIEW');
      for (const marker of [
        'Draft — Legal Verification Pending',
        'SECONDARY READING ONLY / REQUIRES LIVE PRIMARY VERIFICATION',
        'LOCAL PRACTICE—VERIFY',
        'FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE',
      ]) {
        assert.ok(c.meta.verificationBanner.includes(marker), c.id + ' banner missing ' + marker);
      }
      assert.equal(c.meta.stageCodes.length, 25);
      assert.ok(c.meta.documentTitleLines.length >= 3);
    });

    it('enforces strict script purity for ' + c.id + ': 0 Devanagari (incl. danda), 0 control chars, 0 pipe tables, 0 good_law', () => {
      for (const text of allTexts(c)) {
        assert.equal(DEVANAGARI_RE.test(text), false, 'Devanagari found in ' + c.id + ' data');
        assert.equal(CONTROL_CHAR_RE.test(text), false, 'Control char found in ' + c.id + ' data');
        assert.equal(countPipeTableSeparators(text), 0, 'GFM pipe table separator found in ' + c.id + ' data');
        assert.equal(GOOD_LAW_RE.test(text), false, 'good_law found in ' + c.id + ' data');
      }
      const src = readFileSync(path.join(process.cwd(), 'lib/academic-phases/' + c.file), 'utf8');
      assert.equal(DEVANAGARI_RE.test(src), false, 'Devanagari found in ' + c.file);
      assert.equal(GOOD_LAW_RE.test(src), false, 'good_law found in ' + c.file);
    });

    it('registers ' + c.id + ' in the shared Academic Phases registry and links real lesson slugs', () => {
      const ids = ACADEMIC_STUDY_PHASES.map((p) => p.academicPhase);
      assert.ok(ids.includes(c.id));
      assert.equal(getAcademicStudyPhase(c.id), c.phase);
      assert.ok(AC28_LESSON_LINKS.length >= 1 && AC29_LESSON_LINKS.length >= 1);
      for (const link of c.links) {
        assert.ok(lessonExists(link.courseSlug, link.lessonSlug), 'Missing lesson ' + link.courseSlug + '/' + link.lessonSlug);
        const linked = getAcademicStudyPhasesForLesson(link.courseSlug, link.lessonSlug);
        assert.ok(linked.some((p) => p.academicPhase === c.id));
      }
      for (const [courseSlug, lessonSlug] of c.expectedLinks) {
        assert.ok(
          c.links.some((l) => l.courseSlug === courseSlug && l.lessonSlug === lessonSlug),
          c.id + ' must be linked to ' + courseSlug + '/' + lessonSlug
        );
      }
      assert.equal(
        c.links.some((l) => l.lessonSlug === 'navigating-court-offices-sangrur-sunam'),
        false,
        c.id + ' must not be attached to the AC01 orientation lesson'
      );
    });
  });
}

describe('AC28/AC29 registry ordering and additive preservation', () => {
  it('registers AC28 then AC29 right after AC27 (subset/presence so AC30+ do not break this)', () => {
    const ids = ACADEMIC_STUDY_PHASES.map((p) => p.academicPhase);
    const i27 = ids.indexOf('AC27');
    assert.ok(i27 >= 0);
    assert.equal(getAcademicStudyPhase('AC27'), AC27_PHASE_FOR_ORDER);
    assert.equal(ids[i27 + 1], 'AC28', 'AC28 must be registered right after AC27');
    assert.equal(ids[i27 + 2], 'AC29', 'AC29 must be registered right after AC28');
    assert.equal(ids[i27 - 1], 'AC26', 'AC26 must remain right before AC27');
    assert.ok(ids.length >= 28, 'AC02–AC29 registered');
    assert.deepEqual(ids.slice(0, 8), ['AC02', 'AC03', 'AC04', 'AC05', 'AC06', 'AC07', 'AC08', 'AC09']);
    assert.equal(
      getAcademicStudyPhasesForLesson(
        'module-0-orientation-punjab-criminal-courts',
        'navigating-court-offices-sangrur-sunam'
      ).length,
      0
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

  it('reports loaded word counts for AC01–AC29', () => {
    const ac01 = getAc01Stats().totalWords;
    let total = ac01;
    console.log('AC01 loaded words: ' + ac01);
    for (const p of ACADEMIC_STUDY_PHASES) {
      const w = countAcademicPhaseWords(p);
      total += w;
      console.log(p.academicPhase + ' loaded words: ' + w);
    }
    console.log('AC01–AC29 total loaded words: ' + total);
    assert.ok(total >= 1000000);
  });
});
