import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import {
  createInitialProgressSyncState,
  enqueueProgressRetry,
  rollbackProgressMapEntry,
  flushProgressRetryQueue,
  clearUserRetryQueue,
  type ProgressEntryPayload,
} from '../../lib/progress-sync';

describe('Phase 05/04 — Signed-In Progress Save Status, Rollback & Bounded Retry Queue (Repair Queue #10)', () => {
  const samplePayload: ProgressEntryPayload = {
    lessonId: 'm00-l01',
    courseSlug: 'module-0-orientation-punjab-criminal-courts',
    completed: true,
    mcqScore: 2,
    mcqTotal: 2,
  };

  it('starts in idle state with empty retry queue', () => {
    const state = createInitialProgressSyncState();
    assert.equal(state.status, 'idle');
    assert.equal(state.lastError, null);
    assert.equal(state.pendingQueue.length, 0);
  });

  it('rolls back optimistic progress cleanly when a Firestore write fails', () => {
    const beforeMissing = {
      'm00-l01': { completed: true, mcqScore: 2, mcqTotal: 2, courseSlug: samplePayload.courseSlug },
    };
    const rolledBackRemoved = rollbackProgressMapEntry(beforeMissing, 'm00-l01', undefined);
    assert.equal('m00-l01' in rolledBackRemoved, false);

    const prior = { completed: false, mcqScore: 0, mcqTotal: 2, courseSlug: samplePayload.courseSlug };
    const rolledBackRestored = rollbackProgressMapEntry(beforeMissing, 'm00-l01', prior);
    assert.deepEqual(rolledBackRestored['m00-l01'], prior);
  });

  it('enqueues failed writes with deduplication per (uid, lessonId) and enforces bounded maxQueueSize', () => {
    let state = createInitialProgressSyncState(2);
    state = enqueueProgressRetry(state, 'user-a', samplePayload, 'network-timeout', 3, 1000);
    assert.equal(state.status, 'failed');
    assert.equal(state.lastError, 'network-timeout');
    assert.equal(state.pendingQueue.length, 1);

    // Duplicate for same user + lesson updates entry rather than adding a second row
    state = enqueueProgressRetry(
      state,
      'user-a',
      { ...samplePayload, mcqScore: 1 },
      'still-offline',
      3,
      2000
    );
    assert.equal(state.pendingQueue.length, 1);
    assert.equal(state.pendingQueue[0].payload.mcqScore, 1);
    assert.equal(state.pendingQueue[0].lastError, 'still-offline');

    // Adding 2 more distinct lessons respects maxQueueSize = 2
    state = enqueueProgressRetry(state, 'user-a', { ...samplePayload, lessonId: 'm01-l01' }, 'err', 3, 3000);
    state = enqueueProgressRetry(state, 'user-a', { ...samplePayload, lessonId: 'm02-l01' }, 'err', 3, 4000);
    assert.equal(state.pendingQueue.length, 2);
    assert.deepEqual(
      state.pendingQueue.map((q) => q.payload.lessonId),
      ['m01-l01', 'm02-l01']
    );
  });

  it('flushes queued retries only for activeUid, transitions to saved on success, and bounds retry attempts', async () => {
    let state = createInitialProgressSyncState();
    state = enqueueProgressRetry(state, 'user-a', samplePayload, 'offline', 2, 1000);
    state = enqueueProgressRetry(
      state,
      'user-b',
      { ...samplePayload, lessonId: 'm01-l01' },
      'offline',
      2,
      1100
    );

    // First retry for user-a fails (attempt 1 -> 2, hits maxAttempts = 2)
    const failPass = await flushProgressRetryQueue(state, 'user-a', async () => {
      throw new Error('permission-denied');
    });
    assert.equal(failPass.succeededPayloads.length, 0);
    assert.equal(failPass.failedCount, 1);
    assert.equal(failPass.nextState.status, 'failed');
    assert.equal(failPass.nextState.pendingQueue.length, 2); // user-b untouched
    assert.equal(failPass.nextState.pendingQueue[0].attempts, 2);

    // Second flush skips exhausted item (attempts >= maxAttempts) instead of looping forever
    let writerCalls = 0;
    const exhaustedPass = await flushProgressRetryQueue(failPass.nextState, 'user-a', async () => {
      writerCalls += 1;
    });
    assert.equal(writerCalls, 0);
    assert.equal(exhaustedPass.exhaustedCount, 1);

    // Fresh queued item succeeds on reconnect and marks state saved
    let okState = enqueueProgressRetry(createInitialProgressSyncState(), 'user-a', samplePayload, 'offline', 3, 2000);
    const okPass = await flushProgressRetryQueue(okState, 'user-a', async () => {});
    assert.equal(okPass.succeededPayloads.length, 1);
    assert.equal(okPass.nextState.pendingQueue.length, 0);
    assert.equal(okPass.nextState.status, 'saved');
    assert.equal(okPass.nextState.lastError, null);
  });

  it('clears queued retries on sign-out or account switch', () => {
    let state = enqueueProgressRetry(createInitialProgressSyncState(), 'user-a', samplePayload, 'offline', 3, 1000);
    const cleared = clearUserRetryQueue(state);
    assert.equal(cleared.pendingQueue.length, 0);
    assert.equal(cleared.status, 'idle');
    assert.equal(cleared.lastError, null);
  });

  it('wires progress-sync rollback and retry controls into AcademyProvider and LessonDetailClient', () => {
    const root = process.cwd();
    const providerSrc = readFileSync(join(root, 'components/AcademyProvider.tsx'), 'utf8');
    const lessonSrc = readFileSync(join(root, 'components/LessonDetailClient.tsx'), 'utf8');

    assert.ok(providerSrc.includes('rollbackProgressMapEntry'));
    assert.ok(providerSrc.includes('enqueueProgressRetry'));
    assert.ok(providerSrc.includes('flushProgressRetryQueue'));
    assert.ok(providerSrc.includes('progressSaveStatus'));
    assert.ok(providerSrc.includes('retryPendingProgressWrites'));
    assert.ok(lessonSrc.includes('retryPendingProgressWrites'));
  });
});
