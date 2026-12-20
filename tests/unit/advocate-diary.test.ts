import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  SEEDED_DIARY_MATTERS,
  DIARY_COURT_FORUMS,
  assertDiaryStorageSafety,
  createSyntheticDiaryMatter,
  recordMatterAdjournment,
  addPracticeTask,
  togglePracticeTask,
  groupMattersForCauseList,
  getLocalizedDiaryStrings,
  validateDiaryPersistenceRequest,
  getLinkedStatutoryMapping,
} from '@/lib/advocate-diary';

describe('Phase 57 — Digital Advocate Diary Engine (Synthetic Practice Core)', () => {
  it('seeds synthetic Punjab criminal-practice matters across Sangrur Sessions, Sunam SDJM, and P&H High Court', () => {
    assert.ok(SEEDED_DIARY_MATTERS.length >= 3);
    const forumIds = new Set(SEEDED_DIARY_MATTERS.map((m) => m.forumId));
    assert.ok(forumIds.has('sangrur-sessions'));
    assert.ok(forumIds.has('sunam-sdjm'));
    assert.ok(forumIds.has('phhc-chandigarh'));

    for (const matter of SEEDED_DIARY_MATTERS) {
      assert.equal(matter.syntheticPracticeRecord, true);
      assert.equal(matter.confidentialClientNotesBlocked, true);
      assert.ok(matter.linkedStatutoryId.length > 0);
      assert.ok(getLinkedStatutoryMapping(matter.linkedStatutoryId), 'Expected valid Phase 41 statutory mapping');
    }
    assert.equal(DIARY_COURT_FORUMS.length, 3);
  });

  it('strictly enforces lib/legal-verification canPersistToUnencryptedLocalStorage for case notes vs UI filters', () => {
    const policy = assertDiaryStorageSafety();
    assert.equal(policy.unencryptedClientNotesAllowed, false);
    assert.equal(policy.caseFileNotesAllowed, false);
    assert.equal(policy.uiFilterPreferencesAllowed, true);

    const blockedConfidential = validateDiaryPersistenceRequest({
      containsConfidentialClientData: true,
      persistToUnencryptedLocalStorage: true,
    });
    assert.equal(blockedConfidential.ok, false);
    assert.ok(blockedConfidential.errors.length > 0);

    const blockedCaseNotes = validateDiaryPersistenceRequest({
      containsConfidentialClientData: false,
      persistToUnencryptedLocalStorage: true,
      recordType: 'case_file_note',
    });
    assert.equal(blockedCaseNotes.ok, false);

    const allowedMemory = validateDiaryPersistenceRequest({
      containsConfidentialClientData: false,
      persistToUnencryptedLocalStorage: false,
      syntheticPracticeRecord: true,
    });
    assert.equal(allowedMemory.ok, true);
  });

  it('creates a validated synthetic diary matter linked to Phase 41 statutory mappings and rejects confidential payloads', () => {
    const rejected = createSyntheticDiaryMatter({
      caseRefPlaceholder: 'SYN-2026-99',
      caseTitle: 'Real Client Matter',
      forumId: 'sangrur-sessions',
      stage: 'Bail Arguments',
      nextHearingDate: '2026-12-28',
      linkedStatutoryId: 'map-crpc-438-bnss-482',
      containsConfidentialClientData: true,
      persistToUnencryptedLocalStorage: true,
    });
    assert.equal(rejected.ok, false);

    const created = createSyntheticDiaryMatter({
      caseRefPlaceholder: 'SYN-BAIL-2026-04',
      caseTitle: 'State of Punjab v. Synthetic Accused D (Practice)',
      forumId: 'sunam-sdjm',
      stage: 'Charge Framing Practice',
      nextHearingDate: '2026-12-28',
      linkedStatutoryId: 'map-ipc-415-420-bns-318',
      practiceNote: 'Fictional practice note: check BNSS transitional applicability.',
    });
    assert.equal(created.ok, true);
    if (!created.ok) return;
    assert.equal(created.matter.syntheticPracticeRecord, true);
    assert.equal(created.matter.confidentialClientNotesBlocked, true);
    assert.equal(created.matter.forumId, 'sunam-sdjm');
    assert.equal(created.matter.linkedStatutoryId, 'map-ipc-415-420-bns-318');
  });

  it('records chronological adjournments and updates the matter nextHearingDate and stage', () => {
    const baseMatter = SEEDED_DIARY_MATTERS[0];
    const adj = recordMatterAdjournment(baseMatter, {
      previousDate: baseMatter.nextHearingDate,
      nextDate: '2027-01-12',
      courtDirection: 'Arguments on BNSS s. 482 anticipatory bail adjourned on synthetic joint request.',
      updatedStage: 'Final Bail Arguments (Synthetic)',
    });
    assert.equal(adj.ok, true);
    if (!adj.ok) return;
    assert.equal(adj.matter.nextHearingDate, '2027-01-12');
    assert.equal(adj.matter.stage, 'Final Bail Arguments (Synthetic)');
    assert.equal(adj.matter.adjournments.length, baseMatter.adjournments.length + 1);
    assert.equal(adj.matter.adjournments[0].nextDate, '2027-01-12');
  });

  it('adds and toggles practice tasks / limitation reminders with educational disclaimers', () => {
    const baseMatter = SEEDED_DIARY_MATTERS[1];
    const added = addPracticeTask(baseMatter, {
      title: 'Verify 90-day default bail computation under BNSS s. 187 (Synthetic)',
      dueDate: '2026-12-26',
      category: 'limitation_reminder',
    });
    assert.equal(added.ok, true);
    if (!added.ok) return;
    assert.equal(added.matter.tasks.length, baseMatter.tasks.length + 1);
    const newTask = added.matter.tasks[0];
    assert.equal(newTask.completed, false);
    assert.equal(newTask.category, 'limitation_reminder');

    const toggled = togglePracticeTask(added.matter, newTask.id);
    assert.equal(toggled.tasks[0].completed, true);
  });

  it('groups matters for cause-list calendar buckets (overdue, today, upcoming) and supports EN/PA/HI/bilingual strings', () => {
    const grouped = groupMattersForCauseList(SEEDED_DIARY_MATTERS, '2026-12-20');
    assert.equal(
      grouped.overdue.length + grouped.today.length + grouped.upcoming.length,
      SEEDED_DIARY_MATTERS.length
    );
    assert.ok(grouped.today.length >= 1, 'Expected at least one seeded matter scheduled for today (2026-12-20)');
    assert.ok(grouped.upcoming.length >= 1, 'Expected at least one upcoming seeded matter');

    const en = getLocalizedDiaryStrings('en');
    const pa = getLocalizedDiaryStrings('pa');
    const hi = getLocalizedDiaryStrings('hi');
    const bi = getLocalizedDiaryStrings('bilingual');
    assert.match(en.title, /Digital Advocate Diary/i);
    assert.ok(pa.title.length > 0 && pa.title !== en.title);
    assert.ok(hi.title.length > 0 && hi.title !== en.title);
    assert.ok(bi.title.includes(en.title) && bi.title.includes(pa.title));
  });
});
