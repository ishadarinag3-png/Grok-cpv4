'use client';

import React, { createContext, useContext, useEffect, useRef, useState, useCallback } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import {
  mergeLessonAssessmentAttempt,
  mergeProgressRecords,
  normalizeLessonProgressRecord,
  type LessonProgressRecord,
} from '@/lib/learner-progress';
import {
  clearUserRetryQueue,
  createInitialProgressSyncState,
  enqueueProgressRetry,
  flushProgressRetryQueue,
  markProgressWriteSaved,
  persistGuestProgressMap,
  PROGRESS_MESSAGES,
  readGuestProgressMap,
  rollbackProgressMapEntry,
  type ProgressSaveResult,
  type ProgressSaveStatus,
  type ProgressSyncState,
} from '@/lib/progress-sync';
import { safeSetLocalStorageItem } from '@/lib/storage-privacy-guard';
import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  collection,
  query,
  where,
  limit,
  orderBy,
  documentId,
  startAfter,
  getDocs,
  serverTimestamp,
  type DocumentData,
  type Query,
  type QueryDocumentSnapshot,
  type QuerySnapshot,
} from 'firebase/firestore';
import {
  auth,
  db,
  signInWithGoogle,
  signOutUser,
  isSoleOwnerUser,
  handleFirestoreError,
  OperationType,
} from '@/lib/firebase';
import type { LanguageMode, ThemeMode } from '@/lib/legal-data';

export type ReadingWidthMode = 'narrow' | 'standard' | 'wide';
export type ReadingFontSizeMode = 'normal' | 'large' | 'xlarge';

export interface LastVisitedRecord {
  title: string;
  href: string;
  directoryTitle: string;
  directoryHref: string;
  visitedAt: string;
}

export interface LessonProgressMap {
  [lessonId: string]: LessonProgressRecord;
}

interface AcademyContextValue {
  user: User | null;
  authReady: boolean;
  isOwner: boolean;
  language: LanguageMode;
  theme: ThemeMode;
  readingWidth: ReadingWidthMode;
  readingFontSize: ReadingFontSizeMode;
  scalesMotionEnabled: boolean;
  prefersReducedMotion: boolean;
  sidebarCollapsed: boolean;
  searchOpen: boolean;
  exploreSheetOpen: boolean;
  lastVisited: LastVisitedRecord | null;
  storageWarning: string | null;
  setLanguage: (lang: LanguageMode) => void;
  setTheme: (theme: ThemeMode) => void;
  setReadingWidth: (width: ReadingWidthMode) => void;
  setReadingFontSize: (size: ReadingFontSizeMode) => void;
  toggleScalesMotion: () => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  setExploreSheetOpen: (open: boolean) => void;
  recordVisit: (visit: Omit<LastVisitedRecord, 'visitedAt'>) => void;
  signIn: () => Promise<void>;
  logOut: () => Promise<void>;
  authError: string | null;
  progressMap: LessonProgressMap;
  temporaryProgressMap: LessonProgressMap;
  progressLoading: boolean;
  progressComplete: boolean;
  progressSaveStatus: ProgressSaveStatus;
  progressSaveError: string | null;
  pendingProgressRetries: number;
  retryPendingProgressWrites: () => Promise<{ succeeded: number; failed: number }>;
  saveLessonProgress: (
    lessonId: string,
    courseSlug: string,
    completed: boolean,
    mcqScore: number,
    mcqTotal: number
  ) => Promise<ProgressSaveResult>;
}

const PROGRESS_PAGE_SIZE = 50;
const PROGRESS_MAX_PAGES = 20;

const AcademyContext = createContext<AcademyContextValue | undefined>(undefined);

class AcademyErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; message: string }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, message: error.message || 'An unexpected error occurred.' };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center p-6 bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
          <div className="max-w-lg w-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-8">
            <p className="text-xs font-medium text-[var(--link-color)] mb-2">
              Criminal Law Practice Academy · Developed by Shergill
            </p>
            <h2 className="font-display text-2xl font-semibold mb-3">
              Application Notice
            </h2>
            <p className="text-sm text-[var(--ink-secondary)] mb-5 break-words">
              {this.state.message}
            </p>
            <button
              type="button"
              onClick={() => {
                this.setState({ hasError: false, message: '' });
                if (typeof window !== 'undefined') window.location.reload();
              }}
              className="px-4 py-2 text-sm font-medium bg-[var(--accent-burgundy)] text-white hover:bg-[var(--accent-burgundy-hover)] transition-colors"
            >
              Reload Academy
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export function AcademyProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isOwner, setIsOwner] = useState(false);
  const [language, setLanguageState] = useState<LanguageMode>('en');
  const [theme, setThemeState] = useState<ThemeMode>('classical');
  const [readingWidth, setReadingWidthState] = useState<ReadingWidthMode>('standard');
  const [readingFontSize, setReadingFontSizeState] = useState<ReadingFontSizeMode>('normal');
  const [scalesMotionEnabled, setScalesMotionEnabled] = useState<boolean>(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(false);
  const [sidebarCollapsed, setSidebarCollapsedState] = useState<boolean>(false);
  const [searchOpen, setSearchOpen] = useState<boolean>(false);
  const [exploreSheetOpen, setExploreSheetOpen] = useState<boolean>(false);
  const [lastVisited, setLastVisited] = useState<LastVisitedRecord | null>(null);
  const [storageWarning, setStorageWarning] = useState<string | null>(null);
  const [prefsHydrated, setPrefsHydrated] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [progressMap, setProgressMap] = useState<LessonProgressMap>({});
  const [temporaryProgressMap, setTemporaryProgressMap] = useState<LessonProgressMap>({});
  const [progressLoading, setProgressLoading] = useState(false);
  const [progressComplete, setProgressComplete] = useState(true);
  const [progressSync, setProgressSync] = useState<ProgressSyncState>(() =>
    createInitialProgressSyncState()
  );
  const progressMapRef = useRef<LessonProgressMap>({});
  const temporaryProgressMapRef = useRef<LessonProgressMap>({});
  const progressSyncRef = useRef<ProgressSyncState>(progressSync);
  const authGenerationRef = useRef(0);
  const activeUidRef = useRef<string | null>(null);

  useEffect(() => {
    progressMapRef.current = progressMap;
  }, [progressMap]);

  useEffect(() => {
    temporaryProgressMapRef.current = temporaryProgressMap;
  }, [temporaryProgressMap]);

  useEffect(() => {
    progressSyncRef.current = progressSync;
  }, [progressSync]);

  // Apply theme, reading width, and font size classes/attributes to <html> only after persisted preferences hydrate
  useEffect(() => {
    if (!prefsHydrated) return;
    const root = document.documentElement;
    root.classList.remove('dark', 'reading-mode');
    if (theme === 'imperial') {
      root.classList.add('dark');
    } else if (theme === 'reading') {
      root.classList.add('reading-mode');
    }
    root.dataset.theme = theme;
  }, [theme, prefsHydrated]);

  useEffect(() => {
    if (!prefsHydrated) return;
    const root = document.documentElement;
    root.dataset.readingWidth = readingWidth;
    root.dataset.readingSize = readingFontSize;
  }, [readingWidth, readingFontSize, prefsHydrated]);

  // Update html lang attribute for proper screen-reader & script shaping (E02.07)
  useEffect(() => {
    if (!prefsHydrated) return;
    const root = document.documentElement;
    root.lang = language === 'pa' ? 'pa' : language === 'hi' ? 'hi' : 'en';
  }, [language, prefsHydrated]);

  // Hydrate persisted client preferences & reduced-motion media listener
  useEffect(() => {
    let cancelled = false;
    const mediaQuery =
      typeof window !== 'undefined' && window.matchMedia
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : null;

    const handleMotionChange = () => {
      if (cancelled || !mediaQuery) return;
      setPrefersReducedMotion(mediaQuery.matches);
      if (mediaQuery.matches) {
        setScalesMotionEnabled(false);
      }
    };

    void Promise.resolve().then(() => {
      if (cancelled) return;
      const reduced = Boolean(mediaQuery?.matches);
      setPrefersReducedMotion(reduced);

      try {
        const savedTheme = localStorage.getItem('clpa_theme') as ThemeMode | null;
        if (savedTheme === 'classical' || savedTheme === 'imperial' || savedTheme === 'reading') {
          setThemeState(savedTheme);
        }
        const savedLang = localStorage.getItem('clpa_lang') as LanguageMode | null;
        if (savedLang === 'en' || savedLang === 'pa' || savedLang === 'hi' || savedLang === 'bilingual') {
          setLanguageState(savedLang);
        }
        const savedWidth = localStorage.getItem('clpa_reading_width') as ReadingWidthMode | null;
        if (savedWidth === 'narrow' || savedWidth === 'standard' || savedWidth === 'wide') {
          setReadingWidthState(savedWidth);
        }
        const savedSize = localStorage.getItem('clpa_reading_size') as ReadingFontSizeMode | null;
        if (savedSize === 'normal' || savedSize === 'large' || savedSize === 'xlarge') {
          setReadingFontSizeState(savedSize);
        }
        const savedMotion = localStorage.getItem('clpa_scales_motion');
        if (reduced) {
          setScalesMotionEnabled(false);
        } else if (savedMotion === 'paused') {
          setScalesMotionEnabled(false);
        } else if (savedMotion === 'running') {
          setScalesMotionEnabled(true);
        }
        const savedSidebar = localStorage.getItem('clpa_sidebar_collapsed');
        if (savedSidebar === 'true') {
          setSidebarCollapsedState(true);
        }
        const rawLastVisited = localStorage.getItem('clpa_last_visited');
        if (rawLastVisited) {
          const parsed = JSON.parse(rawLastVisited) as LastVisitedRecord;
          if (parsed && typeof parsed.href === 'string' && typeof parsed.title === 'string') {
            setLastVisited(parsed);
          }
        }
      } catch {
        // Ignore unavailable or malformed localStorage
      } finally {
        setPrefsHydrated(true);
      }
    });

    if (mediaQuery && mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handleMotionChange);
    }

    return () => {
      cancelled = true;
      if (mediaQuery && mediaQuery.removeEventListener) {
        mediaQuery.removeEventListener('change', handleMotionChange);
      }
    };
  }, []);

  // Global keyboard shortcut Ctrl/Cmd + K for Search Foundation (E02.06)
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Subscribe to Firebase Auth with monotonic generation token to eliminate async cross-user races (Findings #6, #11, #14)
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      const generation = ++authGenerationRef.current;
      const nextUid = currentUser?.uid ?? null;
      activeUidRef.current = nextUid;
      const isCurrentGeneration = () =>
        authGenerationRef.current === generation && activeUidRef.current === nextUid;

      setUser(currentUser);
      setIsOwner(isSoleOwnerUser(currentUser));
      setAuthReady(true);

      if (!currentUser) {
        const localGuestMap = readGuestProgressMap();
        setProgressMap(localGuestMap);
        setProgressLoading(false);
        setProgressComplete(true);
        return;
      }

      const userPath = `users/${currentUser.uid}`;
      setProgressLoading(true);
      setProgressComplete(false);

      try {
        const userRef = doc(db, 'users', currentUser.uid);
        const snap = await getDoc(userRef);
        if (!isCurrentGeneration()) return;

        if (!snap.exists()) {
          if (currentUser.emailVerified && currentUser.email) {
            await setDoc(userRef, {
              uid: currentUser.uid,
              displayName: (currentUser.displayName || 'Advocate Learner').slice(0, 120),
              email: currentUser.email.slice(0, 200),
              preferredLanguage: 'en',
              themeMode: 'classical',
              role: isSoleOwnerUser(currentUser) ? 'admin' : 'student',
              createdAt: serverTimestamp(),
              updatedAt: serverTimestamp(),
            });
            if (!isCurrentGeneration()) return;
          }
        } else {
          const data = snap.data();
          if (
            data.preferredLanguage === 'en' ||
            data.preferredLanguage === 'pa' ||
            data.preferredLanguage === 'hi' ||
            data.preferredLanguage === 'bilingual'
          ) {
            setLanguageState(data.preferredLanguage);
          }
          if (
            data.themeMode === 'classical' ||
            data.themeMode === 'imperial' ||
            data.themeMode === 'reading'
          ) {
            setThemeState(data.themeMode);
          }
          if (data.role === 'admin' && currentUser.emailVerified && isSoleOwnerUser(currentUser)) {
            setIsOwner(true);
          }
        }
      } catch (err) {
        if (!isCurrentGeneration()) return;
        console.error('Profile sync notice:', err);
      }

      if (!currentUser.emailVerified) {
        if (isCurrentGeneration()) {
          setProgressMap(readGuestProgressMap());
          setProgressLoading(false);
          setProgressComplete(true);
        }
        return;
      }

      try {
        const nextMap: LessonProgressMap = {};
        let lastDoc: QueryDocumentSnapshot<DocumentData> | null = null;
        let pagesFetched = 0;
        let reachedEnd = false;

        while (pagesFetched < PROGRESS_MAX_PAGES) {
          const progQuery: Query<DocumentData> = lastDoc
            ? query(
                collection(db, userPath, 'progress'),
                where('ownerId', '==', currentUser.uid),
                orderBy(documentId()),
                startAfter(lastDoc),
                limit(PROGRESS_PAGE_SIZE)
              )
            : query(
                collection(db, userPath, 'progress'),
                where('ownerId', '==', currentUser.uid),
                orderBy(documentId()),
                limit(PROGRESS_PAGE_SIZE)
              );

          const progSnap: QuerySnapshot<DocumentData> = await getDocs(progQuery);
          if (!isCurrentGeneration()) return;

          progSnap.forEach((docSnap) => {
            const normalized = normalizeLessonProgressRecord(docSnap.data());
            if (normalized) {
              nextMap[docSnap.id] = normalized;
            }
          });

          pagesFetched += 1;
          if (progSnap.docs.length < PROGRESS_PAGE_SIZE) {
            reachedEnd = true;
            break;
          }
          lastDoc = progSnap.docs[progSnap.docs.length - 1];
        }

        // Safely merge any guest progress accumulated locally before sign-in without losing completion or higher scores
        const pendingGuestMap = readGuestProgressMap();
        const guestEntries = Object.entries(pendingGuestMap);
        if (guestEntries.length > 0) {
          const syncedIds: string[] = [];
          for (const [lessonId, guestEntry] of guestEntries) {
            const safeLessonId = lessonId.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 128);
            if (!safeLessonId) continue;
            const remoteEntry = nextMap[safeLessonId];
            const merged = mergeProgressRecords(remoteEntry, guestEntry);
            if (!merged) continue;

            const needsRemoteWrite =
              !remoteEntry ||
              merged.completed !== remoteEntry.completed ||
              merged.bestScore > remoteEntry.bestScore ||
              merged.mcqTotal > remoteEntry.mcqTotal;

            nextMap[safeLessonId] = merged;

            if (needsRemoteWrite) {
              try {
                await setDoc(doc(db, 'users', currentUser.uid, 'progress', safeLessonId), {
                  ownerId: currentUser.uid,
                  lessonId: safeLessonId,
                  courseSlug: merged.courseSlug.slice(0, 120),
                  completed: merged.completed,
                  mcqScore: Math.max(0, Math.min(merged.bestScore, merged.mcqTotal)),
                  mcqTotal: Math.max(0, Math.min(merged.mcqTotal, 100)),
                  updatedAt: serverTimestamp(),
                });
                syncedIds.push(lessonId);
              } catch {
                // Retain un-synced entry in localStorage for retry
              }
            } else {
              syncedIds.push(lessonId);
            }
            if (!isCurrentGeneration()) return;
          }

          if (syncedIds.length > 0) {
            const remaining: LessonProgressMap = { ...pendingGuestMap };
            for (const id of syncedIds) {
              delete remaining[id];
            }
            const writeResult = persistGuestProgressMap(remaining);
            if (!writeResult.persisted) {
              setStorageWarning(writeResult.reason);
            }
          }
        }

        if (!isCurrentGeneration()) return;
        setProgressMap(nextMap);
        setProgressComplete(reachedEnd);
      } catch (err) {
        if (!isCurrentGeneration()) return;
        console.error('Progress load notice:', err);
      } finally {
        if (isCurrentGeneration()) {
          setProgressLoading(false);
        }
      }
    });

    return () => {
      authGenerationRef.current += 1;
      unsubscribe();
    };
  }, []);

  const persistPreference = useCallback(
    (key: string, value: string, dataKind: 'ui_preference' | 'bookmark_metadata' = 'ui_preference') => {
      const res = safeSetLocalStorageItem({ key, value, dataKind });
      if (!res.persisted) {
        setStorageWarning(res.reason);
      } else {
        setStorageWarning(null);
      }
      return res;
    },
    []
  );

  const setLanguage = useCallback(
    (nextLang: LanguageMode) => {
      setLanguageState(nextLang);
      persistPreference('clpa_lang', nextLang, 'ui_preference');
      if (user && user.emailVerified) {
        const userRef = doc(db, 'users', user.uid);
        updateDoc(userRef, {
          preferredLanguage: nextLang,
          updatedAt: serverTimestamp(),
        }).catch(() => {});
      }
    },
    [user, persistPreference]
  );

  const setTheme = useCallback(
    (nextTheme: ThemeMode) => {
      setThemeState(nextTheme);
      persistPreference('clpa_theme', nextTheme, 'ui_preference');
      if (user && user.emailVerified) {
        const userRef = doc(db, 'users', user.uid);
        updateDoc(userRef, {
          themeMode: nextTheme,
          updatedAt: serverTimestamp(),
        }).catch(() => {});
      }
    },
    [user, persistPreference]
  );

  const setReadingWidth = useCallback(
    (width: ReadingWidthMode) => {
      setReadingWidthState(width);
      persistPreference('clpa_reading_width', width, 'ui_preference');
    },
    [persistPreference]
  );

  const setReadingFontSize = useCallback(
    (size: ReadingFontSizeMode) => {
      setReadingFontSizeState(size);
      persistPreference('clpa_reading_size', size, 'ui_preference');
    },
    [persistPreference]
  );

  const toggleScalesMotion = useCallback(() => {
    setScalesMotionEnabled((prev) => {
      const next = !prev;
      persistPreference('clpa_scales_motion', next ? 'running' : 'paused', 'ui_preference');
      return next;
    });
  }, [persistPreference]);

  const setSidebarCollapsed = useCallback(
    (collapsed: boolean) => {
      setSidebarCollapsedState(collapsed);
      persistPreference('clpa_sidebar_collapsed', String(collapsed), 'ui_preference');
    },
    [persistPreference]
  );

  const recordVisit = useCallback(
    (visit: Omit<LastVisitedRecord, 'visitedAt'>) => {
      const entry: LastVisitedRecord = {
        ...visit,
        visitedAt: new Date().toISOString(),
      };
      setLastVisited(entry);
      persistPreference('clpa_last_visited', JSON.stringify(entry), 'bookmark_metadata');
    },
    [persistPreference]
  );

  const signIn = useCallback(async () => {
    setAuthError(null);
    try {
      await signInWithGoogle();
    } catch (error) {
      const msg = error instanceof Error ? error.message : 'Sign-in could not be completed.';
      setAuthError(msg);
    }
  }, []);

  const logOut = useCallback(async () => {
    setAuthError(null);
    setTemporaryProgressMap({});
    setProgressSync((prev) => clearUserRetryQueue(prev));
    await signOutUser();
  }, []);

  const saveLessonProgress = useCallback(
    async (
      lessonId: string,
      courseSlug: string,
      completed: boolean,
      mcqScore: number,
      mcqTotal: number
    ): Promise<ProgressSaveResult> => {
      const safeLessonId = lessonId.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 128);
      const normalizedTotal = Math.max(0, Math.min(Math.round(mcqTotal), 100));
      const normalizedScore = Math.max(0, Math.min(Math.round(mcqScore), normalizedTotal));
      const safeSlug = courseSlug.slice(0, 120);

      const priorBase = mergeProgressRecords(
        progressMapRef.current[safeLessonId],
        temporaryProgressMapRef.current[safeLessonId]
      );
      const mergedRecord = mergeLessonAssessmentAttempt(priorBase, {
        courseSlug: safeSlug,
        passed: completed,
        score: normalizedScore,
        total: normalizedTotal,
      });

      if (!safeLessonId) {
        return {
          persisted: false,
          target: 'memory-only',
          record: mergedRecord,
          message: PROGRESS_MESSAGES.SAVE_FAILED,
          detail: PROGRESS_MESSAGES.TEMPORARY_ONLY,
          reason: 'Invalid lesson identifier.',
        };
      }

      // Guest / unverified local-device persistence path
      if (!user || !user.emailVerified) {
        setProgressSync((prev) => ({ ...prev, status: 'saving', lastError: null }));
        const diskGuest = readGuestProgressMap();
        const combined: LessonProgressMap = { ...diskGuest };
        for (const [k, v] of Object.entries(progressMapRef.current)) {
          const m = mergeProgressRecords(combined[k], v);
          if (m) combined[k] = m;
        }
        const mergedWithDisk = mergeProgressRecords(combined[safeLessonId], mergedRecord) ?? mergedRecord;
        combined[safeLessonId] = mergedWithDisk;

        const writeResult = persistGuestProgressMap(combined);
        if (!writeResult.persisted) {
          // Preserve temporary progress in memory while reporting honest failure
          setTemporaryProgressMap((prev) => ({ ...prev, [safeLessonId]: mergedWithDisk }));
          setProgressSync((prev) => ({
            ...prev,
            status: 'failed',
            lastError: writeResult.reason,
          }));
          return {
            persisted: false,
            target: 'memory-only',
            record: mergedWithDisk,
            message: PROGRESS_MESSAGES.SAVE_FAILED,
            detail: PROGRESS_MESSAGES.TEMPORARY_ONLY,
            reason: writeResult.reason,
            blockedByPrivacyGuard: writeResult.blockedByPrivacyGuard,
          };
        }

        setProgressMap(combined);
        setTemporaryProgressMap((prev) => {
          if (!(safeLessonId in prev)) return prev;
          const next = { ...prev };
          delete next[safeLessonId];
          return next;
        });
        setProgressSync((prev) => ({
          ...prev,
          status: 'saved',
          lastSavedLessonId: safeLessonId,
          lastError: null,
        }));
        return {
          persisted: true,
          target: 'device',
          record: mergedWithDisk,
          message: PROGRESS_MESSAGES.SAVED_DEVICE,
        };
      }

      // Signed-in verified account persistence path (Firestore)
      const targetUid = user.uid;
      const previousPersisted = progressMapRef.current[safeLessonId];
      const path = `users/${targetUid}/progress/${safeLessonId}`;

      setProgressSync((prev) => ({ ...prev, status: 'saving', lastError: null }));
      setProgressMap((prev) => ({ ...prev, [safeLessonId]: mergedRecord }));

      try {
        await setDoc(doc(db, 'users', targetUid, 'progress', safeLessonId), {
          ownerId: targetUid,
          lessonId: safeLessonId,
          courseSlug: mergedRecord.courseSlug,
          completed: mergedRecord.completed,
          mcqScore: mergedRecord.bestScore,
          mcqTotal: mergedRecord.mcqTotal,
          updatedAt: serverTimestamp(),
        });
      } catch (error) {
        const message =
          error instanceof Error ? error.message : 'Unable to save progress to Chamber account.';
        if (auth.currentUser?.uid === targetUid) {
          setProgressMap((prev) => rollbackProgressMapEntry(prev, safeLessonId, previousPersisted));
          setTemporaryProgressMap((prev) => ({ ...prev, [safeLessonId]: mergedRecord }));
          setProgressSync((prev) =>
            enqueueProgressRetry(
              prev,
              targetUid,
              {
                lessonId: safeLessonId,
                courseSlug: mergedRecord.courseSlug,
                completed: mergedRecord.completed,
                mcqScore: mergedRecord.bestScore,
                mcqTotal: mergedRecord.mcqTotal,
                bestScore: mergedRecord.bestScore,
                latestScore: mergedRecord.latestScore,
                totalAttempts: mergedRecord.totalAttempts,
                firstCompletedAt: mergedRecord.firstCompletedAt,
                latestAttemptAt: mergedRecord.latestAttemptAt,
                assessmentVersion: mergedRecord.assessmentVersion,
              },
              message
            )
          );
        }
        handleFirestoreError(error, OperationType.WRITE, path);
        return {
          persisted: false,
          target: 'memory-only',
          record: mergedRecord,
          message: PROGRESS_MESSAGES.SAVE_FAILED,
          detail: PROGRESS_MESSAGES.TEMPORARY_ONLY,
          reason: message,
        };
      }

      if (auth.currentUser?.uid === targetUid) {
        setProgressMap((prev) => ({ ...prev, [safeLessonId]: mergedRecord }));
        setTemporaryProgressMap((prev) => {
          if (!(safeLessonId in prev)) return prev;
          const next = { ...prev };
          delete next[safeLessonId];
          return next;
        });
        setProgressSync((prev) => markProgressWriteSaved(prev, targetUid, safeLessonId));
      }

      return {
        persisted: true,
        target: 'account',
        record: mergedRecord,
        message: PROGRESS_MESSAGES.SAVED_ACCOUNT,
      };
    },
    [user]
  );

  const retryPendingProgressWrites = useCallback(async () => {
    // Guest retry path for failed localStorage writes
    if (!user || !user.emailVerified) {
      const pendingEntries = Object.entries(temporaryProgressMapRef.current);
      if (pendingEntries.length === 0) {
        return { succeeded: 0, failed: 0 };
      }
      setProgressSync((prev) => ({ ...prev, status: 'saving', lastError: null }));
      const combined: LessonProgressMap = {
        ...readGuestProgressMap(),
        ...progressMapRef.current,
      };
      for (const [id, tempRecord] of pendingEntries) {
        const merged = mergeProgressRecords(combined[id], tempRecord);
        if (merged) combined[id] = merged;
      }
      const writeResult = persistGuestProgressMap(combined);
      if (!writeResult.persisted) {
        setProgressSync((prev) => ({
          ...prev,
          status: 'failed',
          lastError: writeResult.reason,
        }));
        return { succeeded: 0, failed: pendingEntries.length };
      }
      setProgressMap(combined);
      setTemporaryProgressMap({});
      setProgressSync((prev) => ({
        ...prev,
        status: 'saved',
        lastSavedLessonId: pendingEntries[pendingEntries.length - 1][0],
        lastError: null,
      }));
      return { succeeded: pendingEntries.length, failed: 0 };
    }

    // Signed-in retry path with out-of-order merge protection
    const targetUid = user.uid;
    setProgressSync((prev) => ({ ...prev, status: 'saving', lastError: null }));
    const result = await flushProgressRetryQueue(progressSyncRef.current, targetUid, async (payload) => {
      const existing = progressMapRef.current[payload.lessonId];
      const normalizedPayload = normalizeLessonProgressRecord(payload, payload.courseSlug);
      const safeMerged = mergeProgressRecords(existing, normalizedPayload ?? undefined);
      const completedToWrite = safeMerged ? safeMerged.completed : payload.completed;
      const scoreToWrite = safeMerged ? safeMerged.bestScore : payload.mcqScore;
      const totalToWrite = safeMerged ? safeMerged.mcqTotal : payload.mcqTotal;

      await setDoc(doc(db, 'users', targetUid, 'progress', payload.lessonId), {
        ownerId: targetUid,
        lessonId: payload.lessonId,
        courseSlug: payload.courseSlug,
        completed: completedToWrite,
        mcqScore: scoreToWrite,
        mcqTotal: totalToWrite,
        updatedAt: serverTimestamp(),
      });
    });

    if (auth.currentUser?.uid === targetUid) {
      if (result.succeededPayloads.length > 0) {
        setProgressMap((prev) => {
          const next = { ...prev };
          for (const p of result.succeededPayloads) {
            const normalized = normalizeLessonProgressRecord(p, p.courseSlug);
            const merged = mergeProgressRecords(next[p.lessonId], normalized ?? undefined);
            if (merged) {
              next[p.lessonId] = merged;
            }
          }
          return next;
        });
        setTemporaryProgressMap((prev) => {
          const next = { ...prev };
          for (const p of result.succeededPayloads) {
            delete next[p.lessonId];
          }
          return next;
        });
      }
      setProgressSync(result.nextState);
    }

    return {
      succeeded: result.succeededPayloads.length,
      failed: result.failedCount + result.exhaustedCount,
    };
  }, [user]);

  const guestPendingCount =
    !user || !user.emailVerified ? Object.keys(temporaryProgressMap).length : 0;
  const accountPendingCount =
    user && user.emailVerified
      ? progressSync.pendingQueue.filter((item) => item.uid === user.uid).length
      : 0;

  return (
    <AcademyErrorBoundary>
      <AcademyContext.Provider
        value={{
          user,
          authReady,
          isOwner,
          language,
          theme,
          readingWidth,
          readingFontSize,
          scalesMotionEnabled,
          prefersReducedMotion,
          sidebarCollapsed,
          searchOpen,
          exploreSheetOpen,
          lastVisited,
          storageWarning,
          setLanguage,
          setTheme,
          setReadingWidth,
          setReadingFontSize,
          toggleScalesMotion,
          setSidebarCollapsed,
          setSearchOpen,
          setExploreSheetOpen,
          recordVisit,
          signIn,
          logOut,
          authError,
          progressMap,
          temporaryProgressMap,
          progressLoading,
          progressComplete,
          progressSaveStatus: progressSync.status,
          progressSaveError: progressSync.lastError,
          pendingProgressRetries: accountPendingCount + guestPendingCount,
          retryPendingProgressWrites,
          saveLessonProgress,
        }}
      >
        {children}
      </AcademyContext.Provider>
    </AcademyErrorBoundary>
  );
}

export function useAcademy() {
  const ctx = useContext(AcademyContext);
  if (!ctx) {
    throw new Error('useAcademy must be used inside AcademyProvider');
  }
  return ctx;
}
