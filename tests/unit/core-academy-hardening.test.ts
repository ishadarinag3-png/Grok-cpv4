import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  CANONICAL_WORKFLOW_STEPS,
  DRAFTING_TEMPLATE_FAMILIES,
  createInitialBranchState,
  applyBranchOperation,
  evaluatePracticeBranchStoragePolicy,
  evaluatePracticeLabExportReadiness,
} from '../../lib/practice-lab/matter-workflow';
import {
  SAMPLE_PRECEDENT_RECORDS,
  SAMPLE_STUDY_CHANGE_NOTICES,
  exportResearchCardsRestricted,
  type PrivateResearchCard,
} from '../../lib/phase07/precedent-data';
import { ACADEMY_COURSES, PUNJAB_COURT_GLOSSARY } from '../../lib/legal-data';
import { getUiStrings } from '../../lib/i18n/ui-strings';

describe('Core Academy Phases 01–40 Hardening — Practice-Lab Storage, Export Readiness, Curriculum & Bilingual Integrity', () => {
  it('enforces canPersistToUnencryptedLocalStorage on Practice-Lab branches (blocks confidential/client PII from unencrypted localStorage)', () => {
    const cleanBranch = createInitialBranchState('branch-clean', 'Clean Synthetic Practice');
    const cleanDecision = evaluatePracticeBranchStoragePolicy(cleanBranch);
    assert.equal(cleanDecision.allowed, true);
    assert.equal(cleanDecision.storageMode, 'synthetic-local-allowed');

    // Explicit confidential flag must ALWAYS be blocked when unencrypted
    const explicitConfidential = evaluatePracticeBranchStoragePolicy(cleanBranch, {
      containsConfidentialClientData: true,
      isEncrypted: false,
    });
    assert.equal(explicitConfidential.allowed, false);
    assert.equal(explicitConfidential.storageMode, 'memory-only');
    assert.match(explicitConfidential.reason, /unencrypted localStorage/i);

    // Free-text draft containing confidential client note marker must be blocked from unencrypted localStorage
    const savedConfidential = applyBranchOperation(cleanBranch, {
      operationId: 'op-conf-1',
      expectedVersion: cleanBranch.branchVersion,
      type: 'save-draft',
      payload: {
        bodyText: 'Confidential client note: real client Gurpreet mobile 9876543210.',
      },
    });
    assert.equal(savedConfidential.ok, true);
    if (savedConfidential.ok) {
      const blockedDecision = evaluatePracticeBranchStoragePolicy(savedConfidential.state);
      assert.equal(blockedDecision.allowed, false);
      assert.equal(blockedDecision.storageMode, 'memory-only');
      assert.equal(blockedDecision.detectedConfidentialMarkers.length > 0, true);
    }

    // Encrypted storage is permitted only when explicitly encrypted
    const encryptedDecision = evaluatePracticeBranchStoragePolicy(cleanBranch, {
      containsConfidentialClientData: true,
      isEncrypted: true,
    });
    assert.equal(encryptedDecision.allowed, true);
  });

  it('enforces evaluateBriefExportReadiness on Practice-Lab exports (filingReady: false always)', () => {
    const branch = createInitialBranchState('branch-export', 'Export Readiness Check');
    const sub = applyBranchOperation(branch, {
      operationId: 'op-exp-1',
      expectedVersion: branch.branchVersion,
      type: 'submit-scrutiny',
      payload: {
        templateId: DRAFTING_TEMPLATE_FAMILIES[0].id,
        fields: branch.draftFields,
        bodyText: branch.draftBody,
        attachedIds: ['syn-att-a', 'syn-att-b'],
      },
    });
    assert.equal(sub.ok, true);
    if (sub.ok) {
      const readiness = evaluatePracticeLabExportReadiness(sub.state);
      assert.equal(readiness.filingReady, false);
      assert.equal(readiness.requiresAdvocateVerification, true);
      assert.match(readiness.disclaimer, /NOT READY FOR COURT FILING/i);
      assert.equal(readiness.mandatoryChecklist.length >= 4, true);
      assert.equal(readiness.excludedUnverifiedIds.length >= 1, true);
    }
  });

  it('enforces evaluateBriefExportReadiness on Phase 07 research-card exports (filingReady: false always)', () => {
    const card: PrivateResearchCard = {
      id: 'rc-hardening-1',
      ownerId: 'learner-test-uid',
      precedentId: SAMPLE_PRECEDENT_RECORDS[0].precedentId,
      precedentTitle: SAMPLE_PRECEDENT_RECORDS[0].title,
      contentClassification: 'paraphrase',
      proposition: 'Synthetic study proposition for verification testing.',
      passageLocator: 'Para 4',
      sourceVersion: SAMPLE_PRECEDENT_RECORDS[0].revisionLabel,
      accessDate: '2026-12-20',
      officialSourceUrl: SAMPLE_PRECEDENT_RECORDS[0].officialUrl,
      learnerComment: 'Check latest Punjab & Haryana HC order.',
      redactedOrConfidential: false,
      sourceRevisionStatus: 'active',
    };

    const result = exportResearchCardsRestricted(
      [card],
      SAMPLE_PRECEDENT_RECORDS,
      SAMPLE_STUDY_CHANGE_NOTICES,
      'markdown'
    );
    assert.equal(result.filingReady, false);
    assert.equal(result.exportReadiness.filingReady, false);
    assert.equal(result.exportReadiness.requiresAdvocateVerification, true);
    assert.match(result.exportedText, /NOT READY FOR COURT FILING/i);
  });

  it('verifies Core Academy Phases 01–40 have zero good_law classifications', () => {
    for (const prec of SAMPLE_PRECEDENT_RECORDS) {
      assert.notEqual(String(prec.reviewedBindingStatus), 'good_law');
    }
    for (const step of CANONICAL_WORKFLOW_STEPS) {
      assert.notEqual(String(step.verificationStatus), 'good_law');
    }
  });

  it('verifies Core Academy curriculum slugs, workflow linkedLessonHrefs, and EN/PA/HI bilingual completeness', () => {
    assert.equal(ACADEMY_COURSES.length >= 10, true);
    const validRoutes = new Set<string>();
    for (const course of ACADEMY_COURSES) {
      assert.ok(course.slug.trim().length > 0);
      assert.ok(course.titlePa.trim().length > 0, `Missing titlePa on ${course.slug}`);
      assert.ok(course.titleHi.trim().length > 0, `Missing titleHi on ${course.slug}`);
      validRoutes.add(`/courses/${course.slug}`);
      for (const lesson of course.lessons) {
        assert.ok(lesson.slug.trim().length > 0);
        assert.ok(lesson.titlePa.trim().length > 0, `Missing titlePa on lesson ${lesson.slug}`);
        assert.ok(lesson.titleHi.trim().length > 0, `Missing titleHi on lesson ${lesson.slug}`);
        validRoutes.add(`/courses/${course.slug}/${lesson.slug}`);
      }
    }

    for (const step of CANONICAL_WORKFLOW_STEPS) {
      assert.ok(step.titleEn.trim().length > 0);
      assert.ok(step.titlePa.trim().length > 0);
      assert.ok(step.titleHi.trim().length > 0);
      if (step.linkedLessonHref.startsWith('/courses/')) {
        assert.equal(
          validRoutes.has(step.linkedLessonHref),
          true,
          `Broken linkedLessonHref on ${step.stepId}: ${step.linkedLessonHref}`
        );
      }
    }

    for (const tpl of DRAFTING_TEMPLATE_FAMILIES) {
      assert.ok(tpl.title.trim().length > 0);
      assert.ok(tpl.titlePa.trim().length > 0);
      assert.ok(tpl.titleHi.trim().length > 0);
    }

    assert.equal(PUNJAB_COURT_GLOSSARY.length >= 10, true);

    for (const lang of ['en', 'pa', 'hi'] as const) {
      const ui = getUiStrings(lang);
      assert.ok(ui.brandTitle.trim().length > 0);
      assert.ok(ui.tagline.trim().length > 0);
      for (const [k, v] of Object.entries(ui.nav)) {
        assert.ok(v.trim().length > 0, `Empty UI nav key ${lang}.${k}`);
      }
      for (const [k, v] of Object.entries(ui.actions)) {
        assert.ok(v.trim().length > 0, `Empty UI action key ${lang}.${k}`);
      }
      for (const [k, v] of Object.entries(ui.themes)) {
        assert.ok(v.trim().length > 0, `Empty UI theme key ${lang}.${k}`);
      }
    }
  });
});
