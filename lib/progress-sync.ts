import {
  normalizeLessonProgressRecord,
  type LessonProgressRecord,
} from '@/lib/learner-progress';
import {
  safeSetLocalStorageItem,
  type SafeStorageWriteResult,
  type StorageLike,
} from '@/lib/storage-privacy-guard';

export type ProgressSaveStatus = 'idle' | 'saving' | 'saved' | 'failed';
export type ProgressPersistenceTarget = 'device' | 'account' | 'memory-only';

export const GUEST_PROGRESS_STORAGE_KEY = 'clpa_guest_progress_v1';

export const PROGRESS_MESSAGES = {
  SAVING: 'Saving progress…',
  SAVED_DEVICE: 'Progress saved on this device.',
  SAVED_ACCOUNT: 'Progress saved to your account.',
  SAVE_FAILED: 'Progress could not be saved.',
  TEMPORARY_ONLY: 'Temporary progress only. Reloading may lose changes.',
  RETRY_ACTION: 'Retry saving',
} as const;

export interface ProgressEntryPayload {
  lessonId: string;
  courseSlug: string;
  completed: boolean;
  mcqScore: number;
  mcqTotal: number;
  bestScore?: number;
  latestScore?: number;
  totalAttempts?: number;
  firstCompletedAt?: string | null;
  latestAttemptAt?: string | null;
  assessmentVersion?: number;
}

export interface ProgressSaveResult {
  persisted: boolean;
  target: ProgressPersistenceTarget;
  record: LessonProgressRecord;
  message: string;
  detail?: string;
  reason?: string;
  blockedByPrivacyGuard?: boolean;
}

export interface ReadableStorageLike extends StorageLike {
  getItem(key: string): string | null;
}

export interface QueuedProgressWrite {
  id: string;
  uid: string;
  payload: ProgressEntryPayload;
  attempts: number;
  maxAttempts: number;
  lastError: string;
  queuedAt: number;
}

export interface ProgressSyncState {
  status: ProgressSaveStatus;
  lastSavedLessonId: string | null;
  lastError: string | null;
  pendingQueue: QueuedProgressWrite[];
  maxQueueSize: number;
}

export interface FlushRetryResult {
  nextState: ProgressSyncState;
  succeededPayloads: ProgressEntryPayload[];
  failedCount: number;
  exhaustedCount: number;
}

export function createInitialProgressSyncState(maxQueueSize = 25): ProgressSyncState {
  return {
    status: 'idle',
    lastSavedLessonId: null,
    lastError: null,
    pendingQueue: [],
    maxQueueSize: Math.max(1, maxQueueSize),
  };
}

/**
 * Reads guest progress safely from browser storage, handling disabled storage,
 * private browsing exceptions, and malformed JSON without throwing.
 */
export function readGuestProgressMap(
  storage?: Pick<ReadableStorageLike, 'getItem'> | null
): Record<string, LessonProgressRecord> {
  const targetStorage =
    storage !== undefined
      ? storage
      : typeof window !== 'undefined'
        ? (() => {
            try {
              return window.localStorage;
            } catch {
              return null;
            }
          })()
        : null;

  if (!targetStorage) return {};

  try {
    const raw = targetStorage.getItem(GUEST_PROGRESS_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    const clean: Record<string, LessonProgressRecord> = {};
    for (const [key, value] of Object.entries(parsed as Record<string, unknown>)) {
      const safeId = key.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 128);
      if (!safeId) continue;
      const normalized = normalizeLessonProgressRecord(value);
      if (normalized) {
        clean[safeId] = normalized;
      }
    }
    return clean;
  } catch {
    return {};
  }
}

/**
 * Persists guest progress through the privacy guard and returns the exact
 * SafeStorageWriteResult so callers NEVER report false success on failure.
 */
export function persistGuestProgressMap(
  map: Readonly<Record<string, LessonProgressRecord>>,
  storage?: StorageLike | null
): SafeStorageWriteResult {
  let serialized: string;
  try {
    serialized = JSON.stringify(map);
  } catch {
    return {
      persisted: false,
      blockedByPrivacyGuard: false,
      reason: 'Progress data could not be serialised for local storage.',
    };
  }

  let resolvedStorage: StorageLike | null | undefined = storage;
  if (resolvedStorage === undefined) {
    if (typeof window === 'undefined') {
      resolvedStorage = null;
    } else {
      try {
        resolvedStorage = window.localStorage;
      } catch {
        return {
          persisted: false,
          blockedByPrivacyGuard: false,
          reason: 'Browser storage access was denied.',
        };
      }
    }
  }

  return safeSetLocalStorageItem({
    key: GUEST_PROGRESS_STORAGE_KEY,
    value: serialized,
    dataKind: 'bookmark_metadata',
    storage: resolvedStorage,
  });
}

/**
 * Restores a lesson entry in progressMap after a failed optimistic write.
 * Removes the key when no prior entry existed.
 */
export function rollbackProgressMapEntry<T>(
  progressMap: Readonly<Record<string, T>>,
  lessonId: string,
  previousEntry: T | undefined
): Record<string, T> {
  const next: Record<string, T> = { ...progressMap };
  if (previousEntry === undefined) {
    delete next[lessonId];
  } else {
    next[lessonId] = previousEntry;
  }
  return next;
}

/**
 * Adds or updates a failed signed-in progress write in a bounded retry queue,
 * deduplicating by (uid, lessonId) and dropping oldest items beyond maxQueueSize.
 */
export function enqueueProgressRetry(
  state: ProgressSyncState,
  uid: string,
  payload: ProgressEntryPayload,
  errorMessage: string,
  maxAttempts = 3,
  now = Date.now()
): ProgressSyncState {
  const id = `${uid}:${payload.lessonId}`;
  const boundedMax = Math.max(1, maxAttempts);
  const existingIdx = state.pendingQueue.findIndex((item) => item.id === id);

  let nextQueue: QueuedProgressWrite[];
  if (existingIdx >= 0) {
    const existing = state.pendingQueue[existingIdx];
    const updated: QueuedProgressWrite = {
      ...existing,
      payload,
      maxAttempts: boundedMax,
      lastError: errorMessage,
      queuedAt: now,
    };
    nextQueue = [...state.pendingQueue];
    nextQueue[existingIdx] = updated;
  } else {
    const entry: QueuedProgressWrite = {
      id,
      uid,
      payload,
      attempts: 1,
      maxAttempts: boundedMax,
      lastError: errorMessage,
      queuedAt: now,
    };
    nextQueue = [...state.pendingQueue, entry];
    if (nextQueue.length > state.maxQueueSize) {
      nextQueue = nextQueue.slice(nextQueue.length - state.maxQueueSize);
    }
  }

  return {
    ...state,
    status: 'failed',
    lastError: errorMessage,
    pendingQueue: nextQueue,
  };
}

/**
 * Removes a succeeded lesson write from the pending retry queue for a user.
 */
export function markProgressWriteSaved(
  state: ProgressSyncState,
  uid: string,
  lessonId: string
): ProgressSyncState {
  const id = `${uid}:${lessonId}`;
  const remaining = state.pendingQueue.filter((item) => item.id !== id);
  const userStillHasPending = remaining.some((item) => item.uid === uid);

  return {
    ...state,
    status: userStillHasPending ? 'failed' : 'saved',
    lastSavedLessonId: lessonId,
    lastError: userStillHasPending ? state.lastError : null,
    pendingQueue: remaining,
  };
}

/**
 * Flushes eligible pending retries for activeUid only, respecting each item's maxAttempts bound.
 */
export async function flushProgressRetryQueue(
  state: ProgressSyncState,
  activeUid: string,
  writer: (payload: ProgressEntryPayload) => Promise<void>
): Promise<FlushRetryResult> {
  const remaining: QueuedProgressWrite[] = [];
  const succeededPayloads: ProgressEntryPayload[] = [];
  let failedCount = 0;
  let exhaustedCount = 0;
  let lastError: string | null = null;

  for (const item of state.pendingQueue) {
    if (item.uid !== activeUid) {
      remaining.push(item);
      continue;
    }

    if (item.attempts >= item.maxAttempts) {
      exhaustedCount += 1;
      lastError = item.lastError;
      remaining.push(item);
      continue;
    }

    try {
      await writer(item.payload);
      succeededPayloads.push(item.payload);
    } catch (err) {
      failedCount += 1;
      const msg = err instanceof Error ? err.message : 'Retry failed';
      lastError = msg;
      remaining.push({
        ...item,
        attempts: item.attempts + 1,
        lastError: msg,
      });
    }
  }

  const userStillHasPending = remaining.some((item) => item.uid === activeUid);
  const nextStatus: ProgressSaveStatus = userStillHasPending
    ? 'failed'
    : succeededPayloads.length > 0
      ? 'saved'
      : state.status;

  return {
    nextState: {
      ...state,
      status: nextStatus,
      lastSavedLessonId:
        succeededPayloads.length > 0
          ? succeededPayloads[succeededPayloads.length - 1].lessonId
          : state.lastSavedLessonId,
      lastError: userStillHasPending ? lastError ?? state.lastError : null,
      pendingQueue: remaining,
    },
    succeededPayloads,
    failedCount,
    exhaustedCount,
  };
}

/**
 * Clears retry queue state on sign-out or account switch to prevent cross-account bleed.
 */
export function clearUserRetryQueue(state: ProgressSyncState, uid?: string): ProgressSyncState {
  if (!uid) {
    return createInitialProgressSyncState(state.maxQueueSize);
  }
  const remaining = state.pendingQueue.filter((item) => item.uid !== uid);
  return {
    ...state,
    status: remaining.length > 0 ? state.status : 'idle',
    lastError: remaining.length > 0 ? state.lastError : null,
    pendingQueue: remaining,
  };
}
