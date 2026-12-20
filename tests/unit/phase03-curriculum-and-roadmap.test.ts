import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { ACADEMY_COURSES } from '../../lib/legal-data';
import { PHASE_03_ACADEMY_COURSES } from '../../lib/curriculum-phase03';
import { verifyUtf8ScriptIntegrity } from '../../lib/i18n/config';
import {
  PRACTICAL_QUESTIONS,
  PRACTICE_DIRECTORIES,
  EVIDENCE_SPOTLIGHT_TOPICS,
  PRACTICE_TOOLS,
  COMMERCIAL_TIERS_PROPOSED,
  getExploreTopicBySlug,
} from '../../lib/navigation/catalogue';

function findCourse(slug: string) {
  return ACADEMY_COURSES.find((c) => c.slug === slug);
}

function findLesson(courseSlug: string, lessonSlug: string) {
  return findCourse(courseSlug)?.lessons.find((l) => l.slug === lessonSlug);
}

describe('P03.01–P03.08 — Canonical 11-Module Curriculum, Trilingual Parity & Zero Broken Links', () => {
  it('registers all 11 sequential canonical modules (Modules 00–10) and 15 lessons with unique IDs and slugs', () => {
    assert.equal(ACADEMY_COURSES.length, 11, 'Expected 11 canonical modules (Modules 00–10)');
    assert.equal(PHASE_03_ACADEMY_COURSES.length, 6, 'Expected 6 Phase 03 modules (Modules 05–10)');

    const seenCourseIds = new Set<string>();
    const seenCourseSlugs = new Set<string>();
    const seenLessonIds = new Set<string>();
    let totalLessons = 0;
    let totalMcqs = 0;

    ACADEMY_COURSES.forEach((course, idx) => {
      assert.equal(course.moduleNumber, idx, `Module at index ${idx} must have moduleNumber=${idx}`);
      const expectedId = `course-m${String(idx).padStart(2, '0')}`;
      assert.equal(course.id, expectedId, `Expected canonical ID ${expectedId}`);
      assert.equal(seenCourseIds.has(course.id), false, `Duplicate course ID: ${course.id}`);
      assert.equal(seenCourseSlugs.has(course.slug), false, `Duplicate course slug: ${course.slug}`);
      seenCourseIds.add(course.id);
      seenCourseSlugs.add(course.slug);

      assert.ok(findCourse(course.slug), `Course lookup failed for ${course.slug}`);
      assert.equal(verifyUtf8ScriptIntegrity(course.titlePa, 'Gurmukhi'), true, `Invalid Gurmukhi in ${course.id}`);
      assert.equal(verifyUtf8ScriptIntegrity(course.titleHi, 'Devanagari'), true, `Invalid Devanagari in ${course.id}`);
      assert.ok(course.lessons.length >= 1, `Course ${course.id} must have at least 1 lesson`);

      for (const lesson of course.lessons) {
        totalLessons += 1;
        assert.equal(seenLessonIds.has(lesson.id), false, `Duplicate lesson ID: ${lesson.id}`);
        seenLessonIds.add(lesson.id);
        assert.equal(lesson.courseSlug, course.slug);
        assert.ok(
          findLesson(course.slug, lesson.slug),
          `Lesson lookup failed for ${course.slug}/${lesson.slug}`
        );

        // UTF-8 trilingual integrity across title, summary, and full lesson body
        assert.equal(verifyUtf8ScriptIntegrity(lesson.titlePa, 'Gurmukhi'), true, `Invalid titlePa in ${lesson.id}`);
        assert.equal(verifyUtf8ScriptIntegrity(lesson.summaryPa, 'Gurmukhi'), true, `Invalid summaryPa in ${lesson.id}`);
        assert.equal(verifyUtf8ScriptIntegrity(lesson.contentPa, 'Gurmukhi'), true, `Invalid contentPa in ${lesson.id}`);
        assert.equal(verifyUtf8ScriptIntegrity(lesson.titleHi, 'Devanagari'), true, `Invalid titleHi in ${lesson.id}`);
        assert.equal(verifyUtf8ScriptIntegrity(lesson.contentHi, 'Devanagari'), true, `Invalid contentHi in ${lesson.id}`);

        // 7-pillar operational matrix, practical checklist, bare-act refs, and MCQs
        assert.ok(lesson.whoPerforms.length >= 10, `Missing whoPerforms in ${lesson.id}`);
        assert.ok(lesson.whichOffice.length >= 10, `Missing whichOffice in ${lesson.id}`);
        assert.ok(lesson.requiredDocument.length >= 10, `Missing requiredDocument in ${lesson.id}`);
        assert.ok(lesson.governingStatute.length >= 10, `Missing governingStatute in ${lesson.id}`);
        assert.ok(lesson.nextStep.length >= 10, `Missing nextStep in ${lesson.id}`);
        assert.ok(lesson.commonObjections.length >= 10, `Missing commonObjections in ${lesson.id}`);
        assert.ok(lesson.remedyProcedure.length >= 10, `Missing remedyProcedure in ${lesson.id}`);
        assert.ok(lesson.checklist.length >= 4, `Expected >=4 checklist items in ${lesson.id}`);
        assert.ok(lesson.bareActRefs.length >= 1, `Expected >=1 bareActRef in ${lesson.id}`);
        assert.ok(lesson.mcqs.length >= 1, `Expected >=1 MCQ in ${lesson.id}`);

        for (const mcq of lesson.mcqs) {
          totalMcqs += 1;
          assert.ok(mcq.options.length >= 3, `MCQ ${mcq.id} needs >=3 options`);
          assert.ok(
            mcq.correctIndex >= 0 && mcq.correctIndex < mcq.options.length,
            `MCQ ${mcq.id} correctIndex out of bounds`
          );
          assert.ok(mcq.explanation.length >= 20, `MCQ ${mcq.id} explanation too short`);
        }
      }
    });

    assert.equal(totalLessons, 15, 'Expected 15 canonical chapters across Modules 00–10');
    assert.ok(totalMcqs >= 16, `Expected >=16 MCQs across Modules 00–10, found ${totalMcqs}`);
  });

  it('guarantees zero broken internal /courses/... links across all homepage directories, questions, spotlight & tools', () => {
    const allItems = [
      ...PRACTICAL_QUESTIONS,
      ...PRACTICE_DIRECTORIES,
      ...EVIDENCE_SPOTLIGHT_TOPICS,
      ...PRACTICE_TOOLS,
    ];

    const courseHrefs = allItems
      .map((item) => item.href)
      .filter((href) => href.startsWith('/courses/'));

    assert.ok(courseHrefs.length >= 15, 'Expected Phase 03 catalogue items to link into /courses/ routes');

    for (const href of courseHrefs) {
      const segments = href.replace(/^\/courses\//, '').split('/').filter(Boolean);
      assert.ok(segments.length === 1 || segments.length === 2, `Unexpected /courses/ path shape: ${href}`);
      const course = findCourse(segments[0]);
      assert.ok(course, `Broken course slug in catalogue href: ${href}`);
      if (segments.length === 2) {
        const lesson = findLesson(segments[0], segments[1]);
        assert.ok(lesson, `Broken lesson slug in catalogue href: ${href}`);
      }
    }
  });

  it('activates Phase 03 directories while keeping Phase 05–06 items honestly pending and paid tiers non-active', () => {
    const activeSlugs = [
      'superdari-academy',
      'criminal-trial-academy',
      'criminal-evidence-academy',
      'cross-examination-academy',
      'judicial-precedents',
    ];
    for (const slug of activeSlugs) {
      const topic = getExploreTopicBySlug(slug);
      assert.ok(topic, `Missing explore topic ${slug}`);
      assert.equal(topic.status, 'available', `Expected Phase 03 topic ${slug} to be available`);
      assert.ok(topic.linkedCourseSlug, `Expected linkedCourseSlug on ${slug}`);
      assert.ok(findCourse(topic.linkedCourseSlug), `Invalid linkedCourseSlug on ${slug}`);
    }

    // Phase 06 simulation items are now active as Private Mechanics Tests
    const phase06Slugs = ['virtual-courtroom', 'case-file-simulator', 'cross-examination-simulator'];
    for (const slug of phase06Slugs) {
      const topic = getExploreTopicBySlug(slug);
      assert.ok(topic, `Missing Phase 06 tool topic ${slug}`);
      assert.equal(topic.status, 'available', `Expected Phase 06 tool ${slug} to be active`);
      assert.ok(
        topic.targetPhase.includes('Phase 06'),
        `Expected honest Phase 06 status label on ${slug}`
      );
    }

    // Paid commercial tiers must remain proposed (zero payment activation)
    const activePaidTiers = COMMERCIAL_TIERS_PROPOSED.filter(
      (tier) => tier.id !== 'tier-free' && tier.status === 'available'
    );
    assert.equal(activePaidTiers.length, 0, 'Paid commercial tiers must stay proposed');
  });
});
