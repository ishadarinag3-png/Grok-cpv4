import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { SPECIAL_STATUTE_WORKSPACES } from '../../lib/practice-lab/special-statutes';
import {
  SPECIAL_STATUTE_LESSONS,
  getSpecialStatuteLesson,
} from '../../lib/practice-lab/special-statute-lessons';

const FIELDS = [
  'formalTitle',
  'ingredients',
  'forum',
  'procedure',
  'bail',
  'evidence',
  'authorities',
  'exceptions',
  'territorialReach',
  'transitions',
];

const GURMUKHI = /[\u0A00-\u0A7F]/;
const DEVANAGARI = /[\u0900-\u097F]/;

describe('S-04: special-statute workspace draft lesson bodies (18 subjects, EN + PA)', () => {
  it('provides a draft lesson for every registered workspace and preserves slugs', () => {
    assert.equal(SPECIAL_STATUTE_WORKSPACES.length, 18);
    assert.equal(Object.keys(SPECIAL_STATUTE_LESSONS).length, 18);
    for (const ws of SPECIAL_STATUTE_WORKSPACES) {
      const lesson = getSpecialStatuteLesson(ws.slug);
      assert.ok(lesson, 'missing lesson for ' + ws.slug);
      assert.equal(lesson!.slug, ws.slug);
    }
  });

  it('keeps every lesson in draft status and never changes review task statuses', () => {
    for (const lesson of Object.values(SPECIAL_STATUTE_LESSONS)) {
      assert.equal(lesson.editorialStage, 'draft');
      assert.equal(lesson.statusLabel, 'Draft — Legal Verification Pending');
      assert.ok(GURMUKHI.test(lesson.statusLabelPa));
    }
    for (const ws of SPECIAL_STATUTE_WORKSPACES) {
      assert.equal(ws.reviewTasks.formalTitle.status, 'fixture-verified');
      for (const f of FIELDS.filter((x) => x !== 'formalTitle')) {
        assert.equal(ws.reviewTasks[f as keyof typeof ws.reviewTasks].status, 'pending-legal-review');
      }
    }
  });

  it('covers all ten commissioning fields with non-trivial English and script-pure Gurmukhi Punjabi', () => {
    for (const lesson of Object.values(SPECIAL_STATUTE_LESSONS)) {
      assert.deepEqual(
        lesson.sections.map((s) => s.field),
        FIELDS,
        'field order mismatch on ' + lesson.slug
      );
      const texts = [
        ...lesson.sections.flatMap((s) => [s.en, s.pa]),
        ...lesson.defenceCheckpoints.flatMap((c) => [c.en, c.pa]),
        ...lesson.prosecutionCheckpoints.flatMap((c) => [c.en, c.pa]),
      ];
      for (const sec of lesson.sections) {
        assert.ok(sec.en.length > 25, lesson.slug + ' ' + sec.field + ' English too short');
      }
      for (const t of texts) {
        assert.ok(!DEVANAGARI.test(t), 'Devanagari found in ' + lesson.slug);
      }
      for (const sec of lesson.sections) assert.ok(GURMUKHI.test(sec.pa), lesson.slug + ' missing Punjabi');
      assert.ok(lesson.defenceCheckpoints.length >= 1);
      assert.ok(lesson.prosecutionCheckpoints.length >= 1);
      for (const c of [...lesson.defenceCheckpoints, ...lesson.prosecutionCheckpoints]) {
        assert.ok(GURMUKHI.test(c.pa));
      }
    }
  });

  it('contains no pipe characters, no good-law claims and no case citations', () => {
    const src = fs.readFileSync(
      path.join(process.cwd(), 'lib/practice-lab/special-statute-lessons.ts'),
      'utf8'
    );
    for (const lesson of Object.values(SPECIAL_STATUTE_LESSONS)) {
      const all = JSON.stringify(lesson);
      assert.ok(!all.includes('|'), 'pipe found in ' + lesson.slug);
      assert.ok(!/good[\s_-]?law/i.test(all), 'good-law claim in ' + lesson.slug);
      assert.ok(!/\b(INSC|SCC|AIR|SCR|CriLJ|PHHC)\b/.test(all.replace(/Draft/g, '')), 'citation-like token in ' + lesson.slug);
      assert.ok(!/\bv\.?\s+[A-Z][a-z]+\s+v/.test(all));
    }
    assert.ok(src.includes("editorialStage: 'draft'"));
  });

  it('renders the lesson body in the Special Statutes client', () => {
    const client = fs.readFileSync(
      path.join(process.cwd(), 'components/practice-lab/SpecialStatutesClient.tsx'),
      'utf8'
    );
    assert.ok(client.includes('getSpecialStatuteLesson'));
    assert.ok(client.includes('Draft — Legal Verification Pending'));
  });
});
