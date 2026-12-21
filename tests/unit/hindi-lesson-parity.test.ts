import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { ACADEMY_COURSES } from '../../lib/legal-data';
import { ACADEMY_COURSE_CATALOG } from '../../lib/course-catalog';

const GURMUKHI = /[\u0A00-\u0A7F]/;
const DRAFT_LABEL = 'Draft — Legal Verification Pending';
const GATE_LABELS = [
  'FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE',
  'VERIFICATION PENDING',
  'PENDING LOCAL VERIFICATION',
];

const occurrences = (text: string, needle: string) => text.split(needle).length - 1;
const lessons = ACADEMY_COURSES.flatMap((course) => course.lessons);

describe('Core curriculum — Hindi (Devanagari) lesson parity with the Punjabi edition', () => {
  it('gives every core lesson a full Hindi draft body rather than a summary stub', () => {
    assert.equal(lessons.length, 15);
    for (const lesson of lessons) {
      assert.ok(
        lesson.contentHi.length >= lesson.contentPa.length * 0.8,
        `${lesson.id}: Hindi body (${lesson.contentHi.length} chars) is not a full edition of the Punjabi body (${lesson.contentPa.length} chars)`
      );
      assert.equal(GURMUKHI.test(lesson.contentHi), false, `${lesson.id}: Hindi body contains Gurmukhi characters`);
    }
  });

  it('keeps the draft status label and every specimen / verification gate label in the Hindi body', () => {
    for (const lesson of lessons) {
      assert.ok(lesson.contentHi.includes(DRAFT_LABEL), `${lesson.id}: Hindi body lost "${DRAFT_LABEL}"`);
      for (const label of GATE_LABELS) {
        assert.equal(
          occurrences(lesson.contentHi, label),
          occurrences(lesson.contentPa, label),
          `${lesson.id}: Hindi body must carry "${label}" as often as the Punjabi body`
        );
      }
    }
  });

  it('keeps the lightweight course catalog body lengths in step with the lesson bodies', () => {
    const catalog = new Map(ACADEMY_COURSE_CATALOG.flatMap((course) => course.lessons).map((l) => [l.id, l]));
    for (const lesson of lessons) {
      const entry = catalog.get(lesson.id);
      assert.ok(entry, `${lesson.id}: missing from ACADEMY_COURSE_CATALOG`);
      assert.equal(entry.contentEnLength, lesson.contentEn.length, `${lesson.id}: contentEnLength is stale`);
      assert.equal(entry.contentPaLength, lesson.contentPa.length, `${lesson.id}: contentPaLength is stale`);
      assert.equal(entry.contentHiLength, lesson.contentHi.length, `${lesson.id}: contentHiLength is stale`);
    }
  });
});
