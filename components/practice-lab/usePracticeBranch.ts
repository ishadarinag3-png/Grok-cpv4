'use client';

import { useCallback, useEffect, useState } from 'react';
import {
  collection,
  doc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  getDoc,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '@/lib/firebase';
import { useAcademy } from '@/components/AcademyProvider';
import {
  applyBranchOperation,
  createInitialBranchState,
  evaluatePracticeBranchStoragePolicy,
  type MatterBranchState,
} from '@/lib/practice-lab/matter-workflow';
import type { LocalityFactOverride } from '@/lib/practice-lab/localities';

interface BranchStoreMap {
  activeBranchId: string;
  branches: Record<string, MatterBranchState>;
}

function getStorageKey(uid: string | null): string {
  return `clpa_p06_practice_branches_${uid || 'guest'}`;
}

function createDefaultStore(): BranchStoreMap {
  const main = createInitialBranchState('branch-main', 'Primary Bail & Filing Journey');
  return {
    activeBranchId: main.branchId,
    branches: {
      [main.branchId]: main,
    },
  };
}

export function usePracticeBranch() {
  const { user, authReady } = useAcademy();
  const [store, setStore] = useState<BranchStoreMap>(() => createDefaultStore());
  const [hydrated, setHydrated] = useState(false);
  const [saveNotice, setSaveNotice] = useState<{
    kind: 'idle' | 'saved' | 'error' | 'conflict';
    message: string;
  }>({ kind: 'idle', message: '' });
  const [localityOverrides, setLocalityOverrides] = useState<Record<string, LocalityFactOverride>>({});

  const storageKey = getStorageKey(user?.uid || null);

  // Hydrate learner-scoped branches from localStorage (never touches LessonProgress!)
  useEffect(() => {
    let cancelled = false;
    void Promise.resolve().then(() => {
      if (cancelled) return;
      try {
        const raw = localStorage.getItem(storageKey);
        if (raw) {
          const parsed = JSON.parse(raw) as BranchStoreMap;
          if (parsed && parsed.branches && parsed.activeBranchId && parsed.branches[parsed.activeBranchId]) {
            setStore(parsed);
          } else {
            setStore(createDefaultStore());
          }
        } else {
          setStore(createDefaultStore());
        }
      } catch {
        setStore(createDefaultStore());
      } finally {
        setHydrated(true);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [storageKey]);

  // Listen for concurrent second-tab saves (T06-04 two-tab conflict detection)
  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key !== storageKey || !event.newValue) return;
      try {
        const incoming = JSON.parse(event.newValue) as BranchStoreMap;
        const incomingActive = incoming.branches?.[store.activeBranchId];
        const currentActive = store.branches?.[store.activeBranchId];
        if (
          incomingActive &&
          currentActive &&
          incomingActive.branchVersion > currentActive.branchVersion
        ) {
          setSaveNotice({
            kind: 'conflict',
            message: `Another tab saved branch v${incomingActive.branchVersion} while this tab is on v${currentActive.branchVersion}. Reload latest state to reconcile without overwriting.`,
          });
        }
      } catch {
        // Ignore malformed storage event
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [storageKey, store]);

  // Load Owner locality fact overrides from Firestore (`/localityFacts`, public read)
  useEffect(() => {
    let cancelled = false;
    const loadOverrides = async () => {
      try {
        const snap = await getDocs(query(collection(db, 'localityFacts'), limit(50)));
        if (cancelled) return;
        const nextMap: Record<string, LocalityFactOverride> = {};
        snap.forEach((docSnap) => {
          const d = docSnap.data();
          const status =
            d.status === 'withdrawn' ||
            d.status === 'pending-local-verification' ||
            d.status === 'verified-official-link'
              ? d.status
              : 'pending-local-verification';
          nextMap[docSnap.id] = {
            factId: docSnap.id,
            localityId:
              d.localityId === 'locality-sunam' || d.localityId === 'locality-phhc'
                ? d.localityId
                : 'locality-sangrur',
            status,
            withdrawalReason: d.withdrawalReason ? String(d.withdrawalReason) : undefined,
            updatedByEmail: d.updatedByEmail ? String(d.updatedByEmail) : undefined,
          };
        });
        setLocalityOverrides(nextMap);
      } catch {
        // Non-fatal fallback if collection is empty or rules haven't propagated yet
      }
    };
    void loadOverrides();
    return () => {
      cancelled = true;
    };
  }, []);

  // Sync learner-scoped practice attempt metadata to Firestore (`/users/{uid}/practiceAttempts/{branchId}`)
  // Strictly isolated from `/users/{uid}/progress/{lessonId}` so practice NEVER creates extra lesson completions.
  const syncAttemptToFirestore = useCallback(
    async (branch: MatterBranchState) => {
      if (!authReady || !user || !user.emailVerified) return;
      const safeBranchId = branch.branchId.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 128);
      const attemptRef = doc(db, 'users', user.uid, 'practiceAttempts', safeBranchId);
      const path = `users/${user.uid}/practiceAttempts/${safeBranchId}`;
      try {
        const existingSnap = await getDoc(attemptRef);
        const payload = {
          ownerId: user.uid,
          matterId: branch.matterId.slice(0, 64),
          matterRevision: branch.matterRevision.slice(0, 64),
          branchId: safeBranchId,
          branchVersion: Math.min(Math.max(1, branch.branchVersion), 10000),
          lastOperationId: branch.lastOperationId.slice(0, 128),
          currentStepId: branch.currentStepId.slice(0, 64),
          outcomeStatus: branch.outcomeStatus,
          draftRevCount: Math.min(branch.submittedRevisions.length, 500),
          hasAttachmentA: branch.attachedIds.includes('syn-att-a'),
          objectionResolved: Boolean(branch.activeObjection?.resolvedInRevision),
          orderIssued: Boolean(branch.latestOrder),
          latestOrderRef: (branch.latestOrder?.orderReference || '').slice(0, 80),
          updatedAt: serverTimestamp(),
        };

        if (existingSnap.exists()) {
          await updateDoc(attemptRef, payload);
        } else {
          await setDoc(attemptRef, {
            ...payload,
            createdAt: serverTimestamp(),
          });
        }
      } catch (error) {
        try {
          handleFirestoreError(error, OperationType.WRITE, path);
        } catch {
          setSaveNotice({
            kind: 'error',
            message: 'Saved locally, but cloud sync encountered a permissions or network error.',
          });
        }
      }
    },
    [authReady, user]
  );

  const persistStore = useCallback(
    (nextStore: BranchStoreMap, changedBranch?: MatterBranchState): boolean => {
      const branchesToCheck = changedBranch
        ? [changedBranch]
        : Object.values(nextStore.branches);
      for (const candidate of branchesToCheck) {
        const storageDecision = evaluatePracticeBranchStoragePolicy(candidate);
        if (!storageDecision.allowed) {
          setStore(nextStore);
          setSaveNotice({
            kind: 'error',
            message: `Memory-only privacy guard active: ${storageDecision.reason}`,
          });
          return false;
        }
      }

      try {
        localStorage.setItem(storageKey, JSON.stringify(nextStore));
        setStore(nextStore);
        setSaveNotice({
          kind: 'saved',
          message: changedBranch
            ? `Saved branch "${changedBranch.branchLabel}" (v${changedBranch.branchVersion}).`
            : 'Saved learner branch state.',
        });
        if (changedBranch) {
          void syncAttemptToFirestore(changedBranch);
        }
        return true;
      } catch {
        setSaveNotice({
          kind: 'error',
          message: 'Failed to save locally (browser storage quota or privacy block). Retry before navigating.',
        });
        return false;
      }
    },
    [storageKey, syncAttemptToFirestore]
  );

  const activeBranch =
    store.branches[store.activeBranchId] ||
    Object.values(store.branches)[0] ||
    createInitialBranchState();

  const runOperation = useCallback(
    (
      op: Omit<Parameters<typeof applyBranchOperation>[1], 'expectedVersion'> & {
        expectedVersion?: number;
      }
    ) => {
      // Check latest localStorage snapshot for two-tab stale version guard
      let latestPersisted = activeBranch;
      try {
        const raw = localStorage.getItem(storageKey);
        if (raw) {
          const diskStore = JSON.parse(raw) as BranchStoreMap;
          const diskBranch = diskStore.branches?.[activeBranch.branchId];
          if (diskBranch && diskBranch.branchVersion > activeBranch.branchVersion) {
            latestPersisted = diskBranch;
          }
        }
      } catch {
        // Ignore read error
      }

      const result = applyBranchOperation(latestPersisted, {
        ...op,
        expectedVersion: op.expectedVersion ?? activeBranch.branchVersion,
      });

      if (!result.ok) {
        setSaveNotice({ kind: 'conflict', message: result.message });
        return result;
      }

      const nextStore: BranchStoreMap = {
        ...store,
        branches: {
          ...store.branches,
          [result.state.branchId]: result.state,
        },
      };
      persistStore(nextStore, result.state);
      return result;
    },
    [activeBranch, persistStore, storageKey, store]
  );

  const reloadFromStorage = useCallback(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) {
        const parsed = JSON.parse(raw) as BranchStoreMap;
        if (parsed?.branches?.[parsed.activeBranchId]) {
          setStore(parsed);
          setSaveNotice({ kind: 'saved', message: 'Reconciled with latest saved branch state.' });
        }
      }
    } catch {
      setSaveNotice({ kind: 'error', message: 'Could not reload stored state.' });
    }
  }, [storageKey]);

  const switchBranch = useCallback(
    (branchId: string) => {
      if (!store.branches[branchId]) return;
      persistStore({ ...store, activeBranchId: branchId });
    },
    [persistStore, store]
  );

  const createNewBranch = useCallback(
    (label: string) => {
      const count = Object.keys(store.branches).length + 1;
      const newId = `branch-${Date.now().toString(36)}-${count}`;
      const fresh = createInitialBranchState(newId, label.trim() || `Practice Branch #${count}`);
      const nextStore: BranchStoreMap = {
        activeBranchId: newId,
        branches: {
          ...store.branches,
          [newId]: fresh,
        },
      };
      persistStore(nextStore, fresh);
    },
    [persistStore, store]
  );

  /**
   * Scoped Reset (P06.10): resets ONLY the currently selected branch,
   * leaving all other branches, earned achievements, and lesson progress untouched!
   */
  const resetActiveBranchOnly = useCallback(() => {
    const fresh = createInitialBranchState(activeBranch.branchId, activeBranch.branchLabel);
    fresh.actionLog.push({
      sequence: 1,
      operationId: `reset-${Date.now()}`,
      timestamp: new Date().toISOString(),
      actorRole: 'Junior Advocate (Learner)',
      stepId: 'wf-01-prepare',
      actionType: 'branch-reset',
      documentRevisionLabel: 'rev-0',
      summary: `Scoped reset completed for "${activeBranch.branchLabel}" only. Other branches and lesson progress preserved.`,
      outcome: 'in-progress',
    });
    const nextStore: BranchStoreMap = {
      ...store,
      branches: {
        ...store.branches,
        [activeBranch.branchId]: fresh,
      },
    };
    persistStore(nextStore, fresh);
  }, [activeBranch.branchId, activeBranch.branchLabel, persistStore, store]);

  return {
    hydrated,
    activeBranch,
    allBranches: Object.values(store.branches),
    saveNotice,
    localityOverrides,
    runOperation,
    reloadFromStorage,
    switchBranch,
    createNewBranch,
    resetActiveBranchOnly,
  };
}
