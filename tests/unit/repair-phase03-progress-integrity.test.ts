import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import {
  mergeLessonAssessmentAttempt,
  type LessonProgressRecord,
} from '../../lib/learner-progress';
import {
  createInitialProgressSyncState,
  enqueueProgressRetry,
  flushProgressRetryQueue,
  GUEST_PROGRESS_STORAGE_KEY,
  persistGuestProgressMap,
  PROGRESS_MESSAGES,
  readGuestProgressMap,
  rollbackProgressMapEntry,
  type ReadableStorageLike,
} from '../../lib/progress-sync';

function createMemoryStorage(): ReadableStorageLike & { store: Map<string, string> } {
  const store = new Map<string, string>();
  return {
    store,
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => {
      store.set(key, value);
    },
  };
}

describe('Repair Phase 03 — False Progress Saving & Persistence Integrity', () => {
  const passingRecord: LessonProgressRecord = mergeLessonAssessmentAttempt(undefined, {
    courseSlug: 'module-0-orientation-punjab-criminal-courts',
    passed: true,
    score: 3,
    total: 5,
    attemptedAt: '2026-12-21T10:00:00.000Z',
  });

  it('persists guest progress to available browser storage and survives reload', () => {
    const storage = createMemoryStorage();
    const res = persistGuestProgressMap({ 'm00-l01': passingRecord }, storage);
    assert.equal(res.persisted, true);
    assert.equal(res.blockedByPrivacyGuard, false);

    // Simulated reload reads directly from storage
    const reloaded = readGuestProgressMap(storage);
    assert.equal(reloaded['m00-l01']?.completed, true);
    assert.equal(reloaded['m00-l01']?.bestScore, 3);
    assert.equal(reloaded['m00-l01']?.mcqTotal, 5);
  });

  it('never reports success when storage throws QuotaExceededError and leaves reload empty', () => {
    const quotaStorage: ReadableStorageLike = {
      getItem: () => null,
      setItem: () => {
        const err = new Error('QuotaExceededError');
        err.name = 'QuotaExceededError';
        throw err;
      },
    };

    const res = persistGuestProgressMap({ 'm00-l01': passingRecord }, quotaStorage);
    assert.equal(res.persisted, false);
    assert.equal(res.blockedByPrivacyGuard, false);

    // Simulated reload after failed save sees no persisted progress
    const reloaded = readGuestProgressMap(quotaStorage);
    assert.equal(Object.keys(reloaded).length, 0);
  });

  it('handles disabled/null browser storage and throwing getItem safely', () => {
    const res = persistGuestProgressMap({ 'm00-l01': passingRecord }, null);
    assert.equal(res.persisted, false);

    const throwingRead = readGuestProgressMap({
      getItem: () => {
        throw new Error('SecurityError: Storage disabled');
      },
    });
    assert.deepEqual(throwingRead, {});
  });

  it('blocks persistence when privacy guard detects confidential/PII markers', () => {
    const storage = createMemoryStorage();
    const piiRecord: LessonProgressRecord = {
      ...passingRecord,
      courseSlug: 'client-9876543210-confidential',
    };
    const res = persistGuestProgressMap({ 'm00-l01': piiRecord }, storage);
    assert.equal(res.persisted, false);
    assert.equal(res.blockedByPrivacyGuard, true);
    assert.equal(storage.store.has(GUEST_PROGRESS_STORAGE_KEY), false);
  });

  it('recovers gracefully from malformed stored JSON without throwing', () => {
    const malformedStorage: ReadableStorageLike = {
      getItem: () => '{broken json!!!',
      setItem: () => {},
    };
    assert.deepEqual(readGuestProgressMap(malformedStorage), {});
  });

  it('succeeds on retry once browser storage becomes writable again', () => {
    let writable = false;
    const store = new Map<string, string>();
    const flakyStorage: ReadableStorageLike = {
      getItem: (k) => store.get(k) ?? null,
      setItem: (k, v) => {
        if (!writable) throw new Error('QuotaExceededError');
        store.set(k, v);
      },
    };

    const firstTry = persistGuestProgressMap({ 'm00-l01': passingRecord }, flakyStorage);
    assert.equal(firstTry.persisted, false);

    // Retry succeeds after storage frees up
    writable = true;
    const retry = persistGuestProgressMap({ 'm00-l01': passingRecord }, flakyStorage);
    assert.equal(retry.persisted, true);
    const reloaded = readGuestProgressMap(flakyStorage);
    assert.equal(reloaded['m00-l01']?.completed, true);
  });

  it('rolls back confirmed progress on mocked Firestore write failure and succeeds on retry flush', async () => {
    const initialPersisted: Record<string, LessonProgressRecord> = {};
    const rolledBack = rollbackProgressMapEntry(
      { 'm00-l01': passingRecord },
      'm00-l01',
      initialPersisted['m00-l01']
    );
    assert.equal('m00-l01' in rolledBack, false);

    let syncState = createInitialProgressSyncState();
    syncState = enqueueProgressRetry(
      syncState,
      'uid-1',
      {
        lessonId: 'm00-l01',
        courseSlug: passingRecord.courseSlug,
        completed: passingRecord.completed,
        mcqScore: passingRecord.bestScore,
        mcqTotal: passingRecord.mcqTotal,
      },
      'network-offline',
      3
    );
    assert.equal(syncState.status, 'failed');

    let attempts = 0;
    const flushed = await flushProgressRetryQueue(syncState, 'uid-1', async () => {
      attempts += 1;
    });
    assert.equal(attempts, 1);
    assert.equal(flushed.succeededPayloads.length, 1);
    assert.equal(flushed.nextState.status, 'saved');
  });

  it('wires exact required learner messages, persisted checks, and accessible live regions into UI', () => {
    assert.equal(PROGRESS_MESSAGES.SAVING, 'Saving progress…');
    assert.equal(PROGRESS_MESSAGES.SAVED_DEVICE, 'Progress saved on this device.');
    assert.equal(PROGRESS_MESSAGES.SAVED_ACCOUNT, 'Progress saved to your account.');
    assert.equal(PROGRESS_MESSAGES.SAVE_FAILED, 'Progress could not be saved.');
    assert.equal(
      PROGRESS_MESSAGES.TEMPORARY_ONLY,
      'Temporary progress only. Reloading may lose changes.'
    );
    assert.equal(PROGRESS_MESSAGES.RETRY_ACTION, 'Retry saving');

    const root = process.cwd();
    const providerSrc = readFileSync(join(root, 'components/AcademyProvider.tsx'), 'utf8');
    const lessonSrc = readFileSync(join(root, 'components/LessonDetailClient.tsx'), 'utf8');
    const studyTimeSrc = readFileSync(
      join(root, 'components/advanced-practice/StudyTime.tsx'),
      'utf8'
    );

    assert.ok(providerSrc.includes('if (!writeResult.persisted)'));
    assert.ok(providerSrc.includes('PROGRESS_MESSAGES.SAVE_FAILED'));
    assert.ok(providerSrc.includes('PROGRESS_MESSAGES.TEMPORARY_ONLY'));
    assert.ok(lessonSrc.includes('PROGRESS_MESSAGES.RETRY_ACTION'));
    assert.ok(lessonSrc.includes('aria-live='));
    assert.ok(studyTimeSrc.includes('if(!res.persisted){setError('));
  });
});
