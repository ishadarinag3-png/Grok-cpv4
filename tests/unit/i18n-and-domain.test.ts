import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  LOCALE_REGISTRY,
  SUPPORTED_LOCALES,
  verifyUtf8ScriptIntegrity,
} from '../../lib/i18n/config';
import {
  ACADEMY_COURSES,
  CRIMINAL_CASE_ROADMAP,
  PUNJAB_COURT_GLOSSARY,
  SAMPLE_JUDGMENTS,
  STATUTE_TRANSITION_TABLE,
} from '../../lib/legal-data';

describe('E01.09 & P01.06 — Internationalisation & Domain Integrity', () => {
  it('configures English (en), Punjabi Gurmukhi (pa), and Hindi Devanagari (hi) with UTF-8 fidelity', () => {
    assert.deepEqual([...SUPPORTED_LOCALES], ['en', 'pa', 'hi']);
    assert.equal(verifyUtf8ScriptIntegrity(LOCALE_REGISTRY.en.sampleVerificationPhrase), true);
    assert.equal(
      verifyUtf8ScriptIntegrity(LOCALE_REGISTRY.pa.sampleVerificationPhrase, 'Gurmukhi'),
      true
    );
    assert.equal(
      verifyUtf8ScriptIntegrity(LOCALE_REGISTRY.hi.sampleVerificationPhrase, 'Devanagari'),
      true
    );
  });

  it('maintains 18 sequential Criminal Case Roadmap stages (00-17) with stable IDs', () => {
    assert.equal(CRIMINAL_CASE_ROADMAP.length, 18);
    const seenIds = new Set<string>();
    CRIMINAL_CASE_ROADMAP.forEach((stage, idx) => {
      const expectedCode = String(idx).padStart(2, '0');
      assert.equal(stage.stageCode, expectedCode);
      assert.equal(stage.id, `stage-${expectedCode}`);
      assert.equal(seenIds.has(stage.id), false);
      seenIds.add(stage.id);
      assert.equal(verifyUtf8ScriptIntegrity(stage.titlePa, 'Gurmukhi'), true);
      assert.equal(verifyUtf8ScriptIntegrity(stage.titleHi, 'Devanagari'), true);
    });
  });

  it('maintains stable module/lesson identifiers and Gurmukhi/Devanagari glossary coverage', () => {
    assert.ok(ACADEMY_COURSES.length >= 5);
    for (const course of ACADEMY_COURSES) {
      assert.match(course.id, /^course-m\d{2}$/);
      assert.ok(course.lessons.length >= 1);
      for (const lesson of course.lessons) {
        assert.equal(lesson.courseSlug, course.slug);
        assert.ok(lesson.mcqs.length >= 1);
      }
    }

    assert.ok(STATUTE_TRANSITION_TABLE.some((row) => row.newSection === 'Section 531'));
    assert.ok(PUNJAB_COURT_GLOSSARY.length >= 10);
    for (const term of PUNJAB_COURT_GLOSSARY) {
      assert.equal(verifyUtf8ScriptIntegrity(term.gurmukhi, 'Gurmukhi'), true);
      assert.equal(verifyUtf8ScriptIntegrity(term.devanagari, 'Devanagari'), true);
    }
  });

  it('enforces Zero-Fabrication labelling on all preview sample judgments', () => {
    assert.ok(SAMPLE_JUDGMENTS.length >= 1);
    for (const judgment of SAMPLE_JUDGMENTS) {
      assert.equal(judgment.isSample, true);
      assert.equal(judgment.citation, '[Sample Citation - Replace via Admin]');
    }
  });
});
