'use client';
import {academyDay} from '@/lib/phase08/daily-judgments-adapters';
import {readPages} from '@/lib/read-pages';

import React, { useCallback, useEffect, useState } from 'react';
import {
  collection,
  doc,
  runTransaction,
  getDocsFromServer,
  limit,
  query,
  serverTimestamp,
} from 'firebase/firestore';
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  FlaskConical,
  Link2,
  Plus,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { auth, db, handleFirestoreError, OperationType } from '@/lib/firebase';
import { commitAtomicAdminWrite, addAuditEventToBatch } from '@/lib/admin-firestore';
import { sanitizeFirestoreId } from '@/lib/governance';
import type { JudgmentDocumentClass } from '@/lib/legal-data';
import {
  DOCUMENT_CLASS_LABELS,
  OFFICIAL_COURT_ADAPTERS,
  canAutomateSourceAdapter,
  compactOptionalFields,
  computeIstLookbackWindow,
  deduplicateOrQueueIntakeRevision,
  derivePublicAdapterStatus,
  evaluateAdapterHealthAlert,
  intakeItemToJudgmentPayload,
  type AdapterCircuitState,
  type AdapterExecutionMode,
  type AdapterHealthStatus,
  type IntakeReviewStatus,
  type NormalizedIntakePayload,
  type OfficialCourtAdapter,
} from '@/lib/phase08/daily-judgments-adapters';

interface DailyIntakePanelProps {
  actorUid: string;
  actorEmail: string;
  onAuditRecorded?: () => Promise<void> | void;
}

interface Phase08AdminState {
  adapters: OfficialCourtAdapter[];
  persistedAdapterIds: Set<string>;
  persistedStatusIds: Set<string>;
  intakeItems: NormalizedIntakePayload[];
  persistedIntakeIds: Set<string>;
}

async function fetchPhase08AdminState(): Promise<Phase08AdminState> {
  const [adapterSnap, statusSnap, intakeSnap] = await Promise.all([
    getDocsFromServer(query(collection(db, 'courtAdapters'), limit(20))),
    getDocsFromServer(query(collection(db, 'publicCourtStatuses'), limit(20))),
    readPages(query(collection(db, 'intakeItems'), limit(60)),60),
  ]);

  const byId = new Map<string, OfficialCourtAdapter>(
    OFFICIAL_COURT_ADAPTERS.map((a) => [a.adapterId, { ...a }])
  );
  const persistedAdapterIds = new Set<string>();
  adapterSnap.forEach((docSnap) => {
    persistedAdapterIds.add(docSnap.id);
    const d = docSnap.data();
    const base = byId.get(docSnap.id);
    if (!base) return;
    byId.set(docSnap.id, {
      ...base,
      mode:
        d.mode === 'official_feed' || d.mode === 'manual_manifest'
          ? d.mode
          : 'link_manual',
      enabled: Boolean(d.enabled),
      allowAutomation: Boolean(d.allowAutomation),
      healthStatus:
        d.healthStatus === 'degraded' ||
        d.healthStatus === 'offline' ||
        d.healthStatus === 'circuit_open'
          ? d.healthStatus
          : 'healthy',
      circuitState:
        d.circuitState === 'half_open' || d.circuitState === 'open'
          ? d.circuitState
          : 'closed',
      consecutiveFailures:
        typeof d.consecutiveFailures === 'number' ? d.consecutiveFailures : base.consecutiveFailures,
      lookbackDays: typeof d.lookbackDays === 'number' ? d.lookbackDays : base.lookbackDays,
      lastAttemptAt: d.lastAttemptAt ? String(d.lastAttemptAt) : base.lastAttemptAt,
      lastSuccessAt: d.lastSuccessAt ? String(d.lastSuccessAt) : base.lastSuccessAt,
    });
  });

  const persistedStatusIds = new Set<string>();
  statusSnap.forEach((docSnap) => {
    persistedStatusIds.add(docSnap.id);
  });

  const intakeItems: NormalizedIntakePayload[] = [];
  const persistedIntakeIds = new Set<string>();
  intakeSnap.forEach((docSnap) => {
    persistedIntakeIds.add(docSnap.id);
    const d = docSnap.data();
    intakeItems.push({
      intakeId: String(d.intakeId || docSnap.id),
      adapterId: String(d.adapterId || 'sci-daily-judgments'),
      tabKey:
        d.tabKey === 'phhc' || d.tabKey === 'sangrur' || d.tabKey === 'statutes'
          ? d.tabKey
          : 'sci',
      courtCode: String(d.courtCode || 'SCI'),
      courtName: String(d.courtName || ''),
      documentClass: (d.documentClass as JudgmentDocumentClass) || 'judgment',
      slug: String(d.slug || ''),
      caseTitle: String(d.caseTitle || ''),
      citation: String(d.citation || ''),
      caseNumbers: Array.isArray(d.caseNumbers) ? d.caseNumbers.map(String) : [],
      orderSeries: d.orderSeries ? String(d.orderSeries) : undefined,
      bench: String(d.bench || ''),
      decisionDate: String(d.decisionDate || ''),
      sourcePostingDate: d.sourcePostingDate ? String(d.sourcePostingDate) : undefined,
      academyPublicationDate: d.academyPublicationDate
        ? String(d.academyPublicationDate)
        : undefined,
      gazettePublicationDate: d.gazettePublicationDate
        ? String(d.gazettePublicationDate)
        : undefined,
      commencementDate: d.commencementDate ? String(d.commencementDate) : undefined,
      effectiveDate: d.effectiveDate ? String(d.effectiveDate) : undefined,
      statutes: Array.isArray(d.statutes) ? d.statutes.map(String) : [],
      headnote: String(d.headnote || ''),
      headnotePa: d.headnotePa ? String(d.headnotePa) : undefined,
      headnoteHi: d.headnoteHi ? String(d.headnoteHi) : undefined,
      fullSummary: String(d.fullSummary || ''),
      officialSourceUrl: String(d.officialSourceUrl || ''),
      pdfUrl: d.pdfUrl ? String(d.pdfUrl) : undefined,
      contentHash: String(d.contentHash || ''),
      canonicalKey: String(d.canonicalKey || ''),
      revisionNumber: typeof d.revisionNumber === 'number' ? d.revisionNumber : 1,
      isSample: Boolean(d.isSample),
      affectedLessonSlugs: Array.isArray(d.affectedLessonSlugs)
        ? d.affectedLessonSlugs.map(String)
        : [],
      intakeStatus: (d.intakeStatus as IntakeReviewStatus) || 'staged_pending_review',
      supersededIntakeId: d.supersededIntakeId ? String(d.supersededIntakeId) : undefined,
      rejectionReason: d.rejectionReason ? String(d.rejectionReason) : undefined,
      withdrawalReason: d.withdrawalReason ? String(d.withdrawalReason) : undefined,
    });
  });

  return {
    adapters: Array.from(byId.values()),
    persistedAdapterIds,
    persistedStatusIds,
    intakeItems,
    persistedIntakeIds,
  };
}

export function DailyIntakePanel({
  actorUid,
  actorEmail,
  onAuditRecorded,
}: DailyIntakePanelProps) {
  const [adapters, setAdapters] = useState<OfficialCourtAdapter[]>(() =>
    OFFICIAL_COURT_ADAPTERS.map((a) => ({ ...a }))
  );
  const [persistedAdapterIds, setPersistedAdapterIds] = useState<Set<string>>(new Set());
  const [persistedStatusIds, setPersistedStatusIds] = useState<Set<string>>(new Set());
  const [intakeItems, setIntakeItems] = useState<NormalizedIntakePayload[]>([]);
  const [persistedIntakeIds, setPersistedIntakeIds] = useState<Set<string>>(new Set());
  const [busy, setBusy] = useState(false);
  const [stateReady,setStateReady]=useState(false);
  const [feedback, setFeedback] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);

  // SSRF Destination Check State
  const [destUrl, setDestUrl] = useState('https://www.sci.gov.in/judgements-judgement-date/');
  const [destResult, setDestResult] = useState<{
    ok: boolean;
    normalizedUrl?: string;
    hostname?: string;
    reason?: string;
  } | null>(null);

  // Manual Official Manifest Staging Form State
  const [stageAdapterId, setStageAdapterId] = useState('sci-daily-judgments');
  const [stageDocClass, setStageDocClass] = useState<JudgmentDocumentClass>('judgment');
  const [stageTitle, setStageTitle] = useState('');
  const [stageCitation, setStageCitation] = useState('');
  const [stageCaseNumbers, setStageCaseNumbers] = useState('');
  const [stageOrderSeries, setStageOrderSeries] = useState('');
  const [stageBench, setStageBench] = useState('');
  const [stageDecisionDate, setStageDecisionDate] = useState('');
  const [stagePostingDate, setStagePostingDate] = useState('');
  const [stageGazetteDate, setStageGazetteDate] = useState('');
  const [stageCommencementDate, setStageCommencementDate] = useState('');
  const [stageStatutes, setStageStatutes] = useState('Sec. 483 BNSS 2023');
  const [stageHeadnote, setStageHeadnote] = useState('');
  const [stageHeadnotePa, setStageHeadnotePa] = useState('');
  const [stageFullSummary, setStageFullSummary] = useState('');
  const [stageOfficialUrl, setStageOfficialUrl] = useState('https://www.sci.gov.in/');
  const [stagePdfUrl, setStagePdfUrl] = useState('');
  const [stageIsSample, setStageIsSample] = useState(false);
  const [lastPreviewMeta, setLastPreviewMeta] = useState<{
    decision: string;
    contentHash: string;
    canonicalKey: string;
    affectedLessonSlugs: string[];
  } | null>(null);

  const reloadAdminState = useCallback(async () => {
    setStateReady(false);
    try {
      const next = await fetchPhase08AdminState();
      setAdapters(next.adapters);
      setPersistedAdapterIds(next.persistedAdapterIds);
      setPersistedStatusIds(next.persistedStatusIds);
      setIntakeItems(next.intakeItems);
      setPersistedIntakeIds(next.persistedIntakeIds);
      setStateReady(true);
    } catch {
      setFeedback({kind:'err',text:'Complete intake state unavailable. Refresh before any further mutation.'});
      throw Error('Intake state unavailable');
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    void fetchPhase08AdminState()
      .then((next) => {
        if (cancelled) return;
        setAdapters(next.adapters);
        setPersistedAdapterIds(next.persistedAdapterIds);
        setPersistedStatusIds(next.persistedStatusIds);
        setIntakeItems(next.intakeItems);
        setPersistedIntakeIds(next.persistedIntakeIds);
        setStateReady(true);
      })
      .catch(() => {
        if(!cancelled){setStateReady(false);setFeedback({kind:"err",text:"Complete intake state unavailable. Mutation disabled."});}
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const callIntakeApi = async (body: Record<string, unknown>) => {
    const token = await auth.currentUser?.getIdToken();
    if (!token) {
      throw new Error('Verified Firebase Owner ID token is required.');
    }
    const res = await fetch('/api/daily-judgments/intake', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(body),
    });
    const data = (await res.json()) as Record<string, unknown>;
    if (!res.ok) {
      throw new Error(String(data.error || `Intake API rejected (${res.status}).`));
    }
    return data;
  };

  const handleCheckDestination = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setFeedback(null);
    try {
      const data = await callIntakeApi({ action: 'check_destination', url: destUrl });
      setDestResult(
        data.result as {
          ok: boolean;
          normalizedUrl?: string;
          hostname?: string;
          reason?: string;
        }
      );
    } catch (error) {
      setFeedback({
        kind: 'err',
        text: error instanceof Error ? error.message : 'Destination check failed.',
      });
    } finally {
      setBusy(false);
    }
  };

  const handleSaveAdapterGovernance = async (updatedAdapter: OfficialCourtAdapter) => {
    if(!stateReady){setFeedback({kind:"err",text:"Complete intake state is required."});return;}

    setBusy(true);
    setFeedback(null);

    const lookback = computeIstLookbackWindow(new Date(), updatedAdapter.lookbackDays);
    const pendingCount = intakeItems.filter(
      (i) =>
        i.adapterId === updatedAdapter.adapterId &&
        (i.intakeStatus === 'staged_pending_review' || i.intakeStatus === 'revision_queued')
    ).length;
    const publishedCount = intakeItems.filter(
      (i) =>
        i.adapterId === updatedAdapter.adapterId && i.intakeStatus === 'approved_published'
    ).length;

    const adapterMutableFields = compactOptionalFields({
      tabKey: updatedAdapter.tabKey,
      courtCode: updatedAdapter.courtCode,
      courtName: updatedAdapter.courtName,
      baseUrl: updatedAdapter.baseUrl,
      directSearchUrl: updatedAdapter.directSearchUrl,
      mode: updatedAdapter.mode,
      enabled: updatedAdapter.enabled,
      allowAutomation: updatedAdapter.allowAutomation,
      healthStatus: updatedAdapter.healthStatus,
      circuitState: updatedAdapter.circuitState,
      consecutiveFailures: updatedAdapter.consecutiveFailures,
      lookbackDays: updatedAdapter.lookbackDays,
      lastAttemptAt: updatedAdapter.lastAttemptAt || lookback.istTimestampLabel,
      lastSuccessAt: updatedAdapter.lastSuccessAt,
      updatedByUid: actorUid,
      updatedAt: serverTimestamp(),
    });

    const publicStatusDerived = derivePublicAdapterStatus(updatedAdapter, {
      reviewedPublishedCount: publishedCount,
      pendingReviewCount: pendingCount,
    });
    const publicMutableFields = {
      tabKey: publicStatusDerived.tabKey,
      courtName: publicStatusDerived.courtName,
      jurisdiction: publicStatusDerived.jurisdiction,
      portalUrl: publicStatusDerived.portalUrl,
      directSearchUrl: publicStatusDerived.directSearchUrl,
      directSearchLabel: publicStatusDerived.directSearchLabel,
      mode: publicStatusDerived.mode,
      enabled: publicStatusDerived.enabled,
      healthStatus: publicStatusDerived.healthStatus,
      lastAttemptAt: lookback.istTimestampLabel,
      lastSuccessAt: publicStatusDerived.lastSuccessAt,
      reviewedPublishedCount: publicStatusDerived.reviewedPublishedCount,
      pendingReviewCount: publicStatusDerived.pendingReviewCount,
      neverAssumeEmptyNotice: publicStatusDerived.neverAssumeEmptyNotice,
      updatedAt: serverTimestamp(),
    };

    try {
      const adapterExists = persistedAdapterIds.has(updatedAdapter.adapterId);
      const statusExists = persistedStatusIds.has(updatedAdapter.adapterId);

      await commitAtomicAdminWrite(
        { uid: actorUid, email: actorEmail },
        {
          action: adapterExists ? 'update' : 'create',
          entityType: 'courtAdapter',
          entityId: sanitizeFirestoreId(updatedAdapter.adapterId, 'adapter'),
          summary: `Updated connector ${updatedAdapter.shortLabel}: mode=${updatedAdapter.mode}, enabled=${updatedAdapter.enabled}, automation=${updatedAdapter.allowAutomation}, health=${updatedAdapter.healthStatus}.`,
          sourceUrl: updatedAdapter.baseUrl,
        },
        (batch) => {
          const adapterRef = doc(db, 'courtAdapters', updatedAdapter.adapterId);
          if (adapterExists) {
            batch.update(adapterRef, adapterMutableFields);
          } else {
            batch.set(adapterRef, {
              adapterId: updatedAdapter.adapterId,
              ...adapterMutableFields,
              createdAt: serverTimestamp(),
            });
          }

          const statusRef = doc(db, 'publicCourtStatuses', updatedAdapter.adapterId);
          if (statusExists) {
            batch.update(statusRef, publicMutableFields);
          } else {
            batch.set(statusRef, {
              adapterId: updatedAdapter.adapterId,
              ...publicMutableFields,
            });
          }
        }
      );

      setFeedback({
        kind: 'ok',
        text: `Saved connector governance and public status for ${updatedAdapter.shortLabel}.`,
      });
      await reloadAdminState();
      await onAuditRecorded?.();
    } catch (error) {
      setFeedback({
        kind: 'err',
        text: 'Failed to save connector governance state. Verify Sole-Owner permissions.',
      });
      try {
        handleFirestoreError(
          error,
          OperationType.WRITE,
          `courtAdapters/${updatedAdapter.adapterId}`
        );
      } catch {
        // Logged
      }
    } finally {
      setBusy(false);
    }
  };

  const stageItemsToFirestore = async (
    candidates: NormalizedIntakePayload[],
    summaryLabel: string
  ) => {
    const stagedList: NormalizedIntakePayload[] = [];
    const decisions: string[] = [];

    const workingExisting = [...intakeItems];
    for (const candidate of candidates) {
      const dedup = deduplicateOrQueueIntakeRevision(workingExisting, candidate);
      decisions.push(`${dedup.decision} (${dedup.stagedItem.canonicalKey})`);
      if (dedup.decision !== 'duplicate_skipped') {
        stagedList.push(dedup.stagedItem);
        workingExisting.push(dedup.stagedItem);
        setLastPreviewMeta({
          decision: dedup.decision,
          contentHash: dedup.stagedItem.contentHash,
          canonicalKey: dedup.stagedItem.canonicalKey,
          affectedLessonSlugs: dedup.stagedItem.affectedLessonSlugs,
        });
      }
    }

    if (stagedList.length === 0) {
      setFeedback({
        kind: 'ok',
        text: `Exact SHA-256 duplicate(s) already staged or reviewed — skipped without duplicating (${decisions.join(', ')}).`,
      });
      return;
    }

    await commitAtomicAdminWrite(
      { uid: actorUid, email: actorEmail },
      {
        action: 'create',
        entityType: 'intakeItem',
        entityId: sanitizeFirestoreId(stagedList[0].intakeId, 'intake'),
        summary: `${summaryLabel}: staged ${stagedList.length} item(s) [${decisions.join('; ').slice(0, 220)}].`,
        sourceUrl: stagedList[0].officialSourceUrl,
      },
      (batch) => {
        for (const item of stagedList) {
          const exists = persistedIntakeIds.has(item.intakeId);
          const payload = compactOptionalFields({
            adapterId: item.adapterId,
            tabKey: item.tabKey,
            courtCode: item.courtCode,
            courtName: item.courtName,
            documentClass: item.documentClass,
            slug: item.slug,
            caseTitle: item.caseTitle,
            citation: item.citation,
            caseNumbers: item.caseNumbers,
            orderSeries: item.orderSeries,
            bench: item.bench,
            decisionDate: item.decisionDate,
            sourcePostingDate: item.sourcePostingDate,
            academyPublicationDate: item.academyPublicationDate,
            gazettePublicationDate: item.gazettePublicationDate,
            commencementDate: item.commencementDate,
            effectiveDate: item.effectiveDate,
            statutes: item.statutes,
            headnote: item.headnote,
            headnotePa: item.headnotePa,
            headnoteHi: item.headnoteHi,
            fullSummary: item.fullSummary,
            officialSourceUrl: item.officialSourceUrl,
            pdfUrl: item.pdfUrl,
            contentHash: item.contentHash,
            canonicalKey: item.canonicalKey,
            revisionNumber: item.revisionNumber,
            isSample: item.isSample,
            affectedLessonSlugs: item.affectedLessonSlugs,
            intakeStatus: item.intakeStatus,
            supersededIntakeId: item.supersededIntakeId,
            rejectionReason: item.rejectionReason,
            withdrawalReason: item.withdrawalReason,
            updatedAt: serverTimestamp(),
          });
          const itemRef = doc(db, 'intakeItems', item.intakeId);
          if (exists) {
            batch.update(itemRef, payload);
          } else {
            batch.set(itemRef, {
              intakeId: item.intakeId,
              authorUid: actorUid,
              createdAt: serverTimestamp(),
              ...payload,
            });
          }
        }
      }
    );

    setFeedback({
      kind: 'ok',
      text: `${summaryLabel}: staged ${stagedList.length} item(s) cleanly for Owner Review.`,
    });
    await reloadAdminState();
    await onAuditRecorded?.();
  };

  const handleRunDryRun = async (adapterId: string) => {
    if(!stateReady){setFeedback({kind:"err",text:"Complete intake state is required."});return;}

    setBusy(true);
    setFeedback(null);
    try {
      const data = await callIntakeApi({ action: 'dry_run', adapterId });
      const res = data.result as {
        stagedFixtures: NormalizedIntakePayload[];
      };
      await stageItemsToFirestore(
        res.stagedFixtures,
        `Synthetic Dry-Run (${adapterId})`
      );
    } catch (error) {
      setFeedback({
        kind: 'err',
        text: error instanceof Error ? error.message : 'Dry-run staging failed.',
      });
    } finally {
      setBusy(false);
    }
  };

  const handleStageManualManifest = async (e: React.FormEvent) => {
    e.preventDefault();
    if(!stateReady){setFeedback({kind:"err",text:"Complete intake state is required."});return;}

    setBusy(true);
    setFeedback(null);
    try {
      const statutes = stageStatutes
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean)
        .slice(0, 10);
      const caseNumbers = stageCaseNumbers
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean)
        .slice(0, 10);

      const data = await callIntakeApi({
        action: 'validate_manifest',
        entry: {
          adapterId: stageAdapterId,
          documentClass: stageDocClass,
          caseTitle: stageTitle,
          citation: stageCitation,
          caseNumbers,
          orderSeries: stageOrderSeries || undefined,
          bench: stageBench,
          decisionDate: stageDecisionDate,
          sourcePostingDate: stagePostingDate || undefined,
          gazettePublicationDate: stageGazetteDate || undefined,
          commencementDate: stageCommencementDate || undefined,
          statutes,
          headnote: stageHeadnote,
          headnotePa: stageHeadnotePa || undefined,
          fullSummary: stageFullSummary,
          officialSourceUrl: stageOfficialUrl,
          pdfUrl: stagePdfUrl || undefined,
          isSample: stageIsSample,
        },
      });

      const normalized = data.item as NormalizedIntakePayload;
      await stageItemsToFirestore([normalized], 'Manual Official Manifest');
      setStageTitle('');
      setStageCitation('');
      setStageCaseNumbers('');
      setStageOrderSeries('');
      setStageBench('');
      setStageHeadnote('');
      setStageHeadnotePa('');
      setStageFullSummary('');
    } catch (error) {
      setFeedback({
        kind: 'err',
        text: error instanceof Error ? error.message : 'Manual manifest staging failed.',
      });
    } finally {
      setBusy(false);
    }
  };

  const handleApproveAndPublish = async (item: NormalizedIntakePayload) => {
    if(!stateReady){setFeedback({kind:"err",text:"Complete intake state is required."});return;}

    setBusy(true);
    setFeedback(null);
    const todayIso = academyDay();
    const baseJudgment = intakeItemToJudgmentPayload(item, actorUid, {
      publishImmediately: true,
      academyPublicationDate: todayIso,
    });

    try {
      await runTransaction(db,async batch=>{
        const current=(await batch.get(doc(db,'intakeItems',item.intakeId))).data();
        if(!current || current.contentHash!==item.contentHash || current.intakeStatus!==item.intakeStatus || current.slug!==item.slug || current.isSample!==item.isSample) throw Error('Reload intake');
      const existingJudgmentSnap = await batch.get(doc(db, 'judgments', item.slug));
      const judgmentExists = existingJudgmentSnap.exists();
      if(item.isSample || !['staged_pending_review','revision_queued'].includes(item.intakeStatus)) throw Error('Review required');
      if(judgmentExists && (!item.supersededIntakeId || !intakeItems.some(prior=>prior.intakeId===item.supersededIntakeId && prior.contentHash===existingJudgmentSnap.data()?.contentHash))) throw Error('Revision conflict');

      addAuditEventToBatch(batch,
        { uid: actorUid, email: actorEmail },
        {
          action: 'approve',
          entityType: 'intakeItem',
          entityId: sanitizeFirestoreId(item.intakeId, 'intake'),
          summary: `Owner approved & published ${item.documentClass} "${item.caseTitle.slice(0, 120)}" to /judgments/${item.slug}.`,
          sourceUrl: item.officialSourceUrl,
        },
      );
          const judgmentRef = doc(db, 'judgments', item.slug);
          if (judgmentExists) {
            const { authorUid: _omitAuthor, ...updatable } = baseJudgment;
            void _omitAuthor;
            batch.update(judgmentRef, {
              ...updatable,
              updatedAt: serverTimestamp(),
            });
          } else {
            batch.set(judgmentRef, {
              ...baseJudgment,
              createdAt: serverTimestamp(),
              updatedAt: serverTimestamp(),
            });
          }

          batch.update(doc(db, 'intakeItems', item.intakeId), {
            intakeStatus: 'approved_published',
            academyPublicationDate: todayIso,
            updatedAt: serverTimestamp(),
          });
      });

      setFeedback({
        kind: 'ok',
        text: `Approved and published "${item.caseTitle}" to /judgments/${item.slug}.`,
      });
      await reloadAdminState();
      await onAuditRecorded?.();
    } catch (error) {
      setFeedback({
        kind: 'err',
        text: 'Could not approve and publish intake item. Verify Sole-Owner permissions.',
      });
      try {
        handleFirestoreError(error, OperationType.WRITE, `intakeItems/${item.intakeId}`);
      } catch {
        // Logged
      }
    } finally {
      setBusy(false);
    }
  };

  const handleTransitionIntakeStatus = async (
    item: NormalizedIntakePayload,
    nextStatus: 'rejected' | 'withdrawn'
  ) => {
    if(!stateReady){setFeedback({kind:"err",text:"Complete intake state is required."});return;}

    setBusy(true);
    setFeedback(null);
    const reason =
      nextStatus === 'rejected'
        ? 'Rejected by Sole Owner during official verification review.'
        : 'Withdrawn by Sole Owner for editorial/source verification.';
    try {
      await runTransaction(db,async batch=>{
        const current=(await batch.get(doc(db,'intakeItems',item.intakeId))).data();
        if(!current || current.contentHash!==item.contentHash || current.intakeStatus!==item.intakeStatus || current.slug!==item.slug || current.isSample!==item.isSample) throw Error('Reload intake');
      const existingJudgmentSnap =
        nextStatus === 'withdrawn' ? await batch.get(doc(db, 'judgments', item.slug)) : null;

      addAuditEventToBatch(batch,
        { uid: actorUid, email: actorEmail },
        {
          action: nextStatus === 'rejected' ? 'reject' : 'withdraw',
          entityType: 'intakeItem',
          entityId: sanitizeFirestoreId(item.intakeId, 'intake'),
          summary: `${nextStatus === 'rejected' ? 'Rejected' : 'Withdrew'} staged entry "${item.caseTitle.slice(0, 120)}".`,
          sourceUrl: item.officialSourceUrl,
        },
      );
          batch.update(doc(db, 'intakeItems', item.intakeId), {
            intakeStatus: nextStatus,
            ...(nextStatus === 'rejected'
              ? { rejectionReason: reason }
              : { withdrawalReason: reason }),
            updatedAt: serverTimestamp(),
          });

          if (nextStatus === 'withdrawn' && existingJudgmentSnap?.exists() && existingJudgmentSnap.data().contentHash === item.contentHash) {
            batch.update(doc(db, 'judgments', item.slug), {
              status: 'archived',
              withdrawalReason: reason,
              updatedAt: serverTimestamp(),
            });
          }
      });

      setFeedback({
        kind: 'ok',
        text: `Marked "${item.caseTitle}" as ${nextStatus}.`,
      });
      await reloadAdminState();
      await onAuditRecorded?.();
    } catch (error) {
      setFeedback({
        kind: 'err',
        text: `Could not mark entry as ${nextStatus}.`,
      });
      try {
        handleFirestoreError(error, OperationType.UPDATE, `intakeItems/${item.intakeId}`);
      } catch {
        // Logged
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mt-8 space-y-8">
      <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-burgundy)]">
              Phase 08 · Official Court Connectors &amp; Intake Governance
            </p>
            <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)] mt-1">
              Daily Judgments Intake, SSRF Guard &amp; Owner Approval Queue
            </h2>
          </div>
          <button
            type="button"
            disabled={busy}
            onClick={() => void reloadAdminState().catch(()=>{})}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] hover:border-[var(--accent-burgundy)]"
          >
            <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Refresh Intake State</span>
          </button>
        </div>
        <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
          All 6 official court and statutory connectors default to{' '}
          <span className="font-mono-legal">link_manual</span> with automation disabled. Every
          intake item goes through SSRF host verification, FIPS 180-4 SHA-256 deduplication, lesson
          impact flagging, and explicit Sole-Owner publication approval before reaching public
          pages.
        </p>

        {!stateReady && <p role="status" className="text-sm">Intake mutation disabled until a complete server read succeeds.</p>}
        {feedback && (
          <div
            role="status"
            className={`p-3.5 border text-xs ${
              feedback.kind === 'err'
                ? 'border-[var(--accent-burgundy)] bg-[var(--bg-canvas)] text-[var(--accent-burgundy)]'
                : 'border-[var(--accent-navy)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]'
            }`}
          >
            {feedback.text}
          </div>
        )}
      </div>

      {/* Section A: SSRF Destination URL Verification */}
      <section className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 space-y-4">
        <div className="flex items-center gap-2">
          <Link2 className="w-4 h-4 text-[var(--accent-burgundy)]" aria-hidden="true" />
          <h3 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
            Official Destination SSRF Verifier (HTTPS &amp; Domain Allowlist)
          </h3>
        </div>
        <form onSubmit={(e) => void handleCheckDestination(e)} className="flex flex-wrap gap-3">
          <input
            type="text"
            aria-label="Official destination URL to test"
            value={destUrl}
            onChange={(e) => setDestUrl(e.target.value)}
            placeholder="https://www.sci.gov.in/..."
            className="flex-1 min-w-[260px] px-3 py-2 text-sm font-mono-legal border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
          />
          <button
            type="submit"
            disabled={busy}
            className="px-4 py-2 text-xs font-semibold bg-[var(--accent-navy)] text-white"
          >
            Verify Official Destination
          </button>
        </form>
        {destResult && (
          <div
            className={`p-3 border text-xs ${
              destResult.ok
                ? 'border-[var(--status-success-fg)] bg-[var(--bg-canvas)] text-[var(--status-success-fg)]'
                : 'border-[var(--accent-burgundy)] bg-[var(--bg-canvas)] text-[var(--accent-burgundy)]'
            }`}
          >
            {destResult.ok
              ? `Allowed official HTTPS host: ${destResult.hostname} (${destResult.normalizedUrl})`
              : `Blocked: ${destResult.reason}`}
          </div>
        )}
      </section>

      {/* Section B: 6 Connector Governance Cards */}
      <section className="space-y-4">
        <h3 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
          Official Court &amp; Statute Connectors ({adapters.length})
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {adapters.map((adapter) => {
            const alert = evaluateAdapterHealthAlert(adapter);
            const autoReady = canAutomateSourceAdapter(adapter);
            return (
              <div
                key={adapter.adapterId}
                className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="text-[11px] font-mono-legal text-[var(--link-color)]">
                      {adapter.courtCode} · Lookback {adapter.lookbackDays}d IST
                    </p>
                    <h4 className="font-display text-lg font-semibold text-[var(--ink-primary)]">
                      {adapter.courtName}
                    </h4>
                  </div>
                  <span
                    className={`px-2 py-0.5 text-[11px] font-semibold border ${
                      alert.alertLevel === 'critical'
                        ? 'border-[var(--accent-burgundy)] text-[var(--accent-burgundy)]'
                        : alert.alertLevel === 'warning'
                          ? 'border-[var(--status-warning-fg)] text-[var(--status-warning-fg)]'
                          : 'border-[var(--status-success-fg)] text-[var(--status-success-fg)]'
                    }`}
                  >
                    {adapter.healthStatus} ({adapter.circuitState})
                  </span>
                </div>

                <p className="text-xs text-[var(--ink-secondary)]">{alert.message}</p>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <label className="block text-[var(--ink-muted)] mb-1">Execution Mode</label>
                    <select
                      aria-label={`Execution mode for ${adapter.shortLabel}`}
                      value={adapter.mode}
                      onChange={(e) => {
                        const mode = e.target.value as AdapterExecutionMode;
                        setAdapters((prev) =>
                          prev.map((a) =>
                            a.adapterId === adapter.adapterId ? { ...a, mode } : a
                          )
                        );
                      }}
                      className="w-full px-2.5 py-1.5 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
                    >
                      <option value="link_manual">link_manual (Manual Links)</option>
                      <option value="manual_manifest">manual_manifest (Owner Staging)</option>
                      <option value="official_feed">official_feed (Verified Feed)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[var(--ink-muted)] mb-1">Health / Circuit</label>
                    <select
                      aria-label={`Health state for ${adapter.shortLabel}`}
                      value={`${adapter.healthStatus}|${adapter.circuitState}`}
                      onChange={(e) => {
                        const [hs, cs] = e.target.value.split('|') as [
                          AdapterHealthStatus,
                          AdapterCircuitState,
                        ];
                        setAdapters((prev) =>
                          prev.map((a) =>
                            a.adapterId === adapter.adapterId
                              ? { ...a, healthStatus: hs, circuitState: cs }
                              : a
                          )
                        );
                      }}
                      className="w-full px-2.5 py-1.5 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
                    >
                      <option value="healthy|closed">Healthy (Circuit Closed)</option>
                      <option value="degraded|half_open">Degraded (Half-Open)</option>
                      <option value="offline|open">Offline (Circuit Open)</option>
                      <option value="circuit_open|open">Circuit Open (Paused)</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4 text-xs">
                  <label className="inline-flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={adapter.enabled}
                      onChange={(e) => {
                        const enabled = e.target.checked;
                        setAdapters((prev) =>
                          prev.map((a) =>
                            a.adapterId === adapter.adapterId ? { ...a, enabled } : a
                          )
                        );
                      }}
                      className="w-4 h-4 accent-[var(--accent-burgundy)]"
                    />
                    <span>Enabled</span>
                  </label>

                  <label className="inline-flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={adapter.allowAutomation}
                      onChange={(e) => {
                        const allowAutomation = e.target.checked;
                        setAdapters((prev) =>
                          prev.map((a) =>
                            a.adapterId === adapter.adapterId
                              ? { ...a, allowAutomation }
                              : a
                          )
                        );
                      }}
                      className="w-4 h-4 accent-[var(--accent-burgundy)]"
                    />
                    <span>Allow Automation ({autoReady ? 'Active' : 'Guarded Off'})</span>
                  </label>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[var(--border-hairline)]">
                  <button
                    type="button"
                    disabled={busy || !stateReady}
                    onClick={() => void handleSaveAdapterGovernance(adapter)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-[var(--accent-navy)] text-white"
                  >
                    <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Save Governance</span>
                  </button>

                  <button
                    type="button"
                    disabled={busy || !stateReady}
                    onClick={() => void handleRunDryRun(adapter.adapterId)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold border border-[var(--accent-burgundy)] text-[var(--accent-burgundy)] hover:bg-[var(--bg-canvas)]"
                  >
                    <FlaskConical className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Run Synthetic Dry-Run</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Section C: Manual Official Manifest Staging + Review Queue */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <form
          onSubmit={(e) => void handleStageManualManifest(e)}
          className="lg:col-span-6 border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 space-y-4"
        >
          <h3 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
            Stage Verified Official Ruling or Statutory Notice
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div>
              <label className="block text-[var(--ink-muted)] mb-1">Source Connector *</label>
              <select
                value={stageAdapterId}
                onChange={(e) => {
                  const id = e.target.value;
                  setStageAdapterId(id);
                  const found = adapters.find((a) => a.adapterId === id);
                  if (found) setStageOfficialUrl(found.directSearchUrl);
                }}
                className="w-full px-3 py-2 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
              >
                {adapters.map((a) => (
                  <option key={a.adapterId} value={a.adapterId}>
                    {a.courtName}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[var(--ink-muted)] mb-1">Document Class *</label>
              <select
                value={stageDocClass}
                onChange={(e) => setStageDocClass(e.target.value as JudgmentDocumentClass)}
                className="w-full px-3 py-2 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
              >
                {Object.entries(DOCUMENT_CLASS_LABELS).map(([k, label]) => (
                  <option key={k} value={k}>
                    {label}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-[var(--ink-muted)] mb-1">Case Title / Notice Title *</label>
              <input
                type="text"
                required
                value={stageTitle}
                onChange={(e) => setStageTitle(e.target.value)}
                placeholder="Verified party title or official statutory notification title"
                className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
              />
            </div>

            <div>
              <label className="block text-[var(--ink-muted)] mb-1">Neutral / Gazette Ref *</label>
              <input
                type="text"
                required
                value={stageCitation}
                onChange={(e) => setStageCitation(e.target.value)}
                placeholder="e.g., 2026:PHHC:000000 or [Sample Citation - Replace via Admin]"
                className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
              />
            </div>

            <div>
              <label className="block text-[var(--ink-muted)] mb-1">Case Numbers (comma-sep)</label>
              <input
                type="text"
                value={stageCaseNumbers}
                onChange={(e) => setStageCaseNumbers(e.target.value)}
                placeholder="e.g., CRM-M-12345-2026"
                className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
              />
            </div>

            <div>
              <label className="block text-[var(--ink-muted)] mb-1">Bench / Issuing Authority *</label>
              <input
                type="text"
                required
                value={stageBench}
                onChange={(e) => setStageBench(e.target.value)}
                placeholder="Hon'ble Justice..."
                className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
              />
            </div>

            <div>
              <label className="block text-[var(--ink-muted)] mb-1">Decision Date (YYYY-MM-DD) *</label>
              <input
                type="date"
                required
                value={stageDecisionDate}
                onChange={(e) => setStageDecisionDate(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
              />
            </div>

            <div>
              <label className="block text-[var(--ink-muted)] mb-1">Source Posting Date</label>
              <input
                type="date"
                value={stagePostingDate}
                onChange={(e) => setStagePostingDate(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
              />
            </div>

            <div>
              <label className="block text-[var(--ink-muted)] mb-1">Gazette Date (if Statute)</label>
              <input
                type="date"
                value={stageGazetteDate}
                onChange={(e) => setStageGazetteDate(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
              />
            </div>

            <div>
              <label className="block text-[var(--ink-muted)] mb-1">Commencement Date (if Statute)</label>
              <input
                type="date"
                value={stageCommencementDate}
                onChange={(e) => setStageCommencementDate(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
              />
            </div>

            <div>
              <label className="block text-[var(--ink-muted)] mb-1">Order Series (Optional)</label>
              <input
                type="text"
                value={stageOrderSeries}
                onChange={(e) => setStageOrderSeries(e.target.value)}
                placeholder="e.g., PHHC-CRM-M"
                className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-[var(--ink-muted)] mb-1">Statutes &amp; Sections *</label>
              <input
                type="text"
                required
                value={stageStatutes}
                onChange={(e) => setStageStatutes(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-[var(--ink-muted)] mb-1">Headnote / Ratio (English) *</label>
              <textarea
                rows={2}
                required
                value={stageHeadnote}
                onChange={(e) => setStageHeadnote(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-[var(--ink-muted)] mb-1">Punjabi Headnote (Optional)</label>
              <textarea
                rows={2}
                value={stageHeadnotePa}
                onChange={(e) => setStageHeadnotePa(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-[var(--ink-muted)] mb-1">Full Summary *</label>
              <textarea
                rows={3}
                required
                value={stageFullSummary}
                onChange={(e) => setStageFullSummary(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
              />
            </div>

            <div>
              <label className="block text-[var(--ink-muted)] mb-1">Official Source URL (Allowlisted HTTPS) *</label>
              <input
                type="url"
                required
                value={stageOfficialUrl}
                onChange={(e) => setStageOfficialUrl(e.target.value)}
                className="w-full px-3 py-2 text-sm font-mono-legal border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
              />
            </div>

            <div>
              <label className="block text-[var(--ink-muted)] mb-1">Official PDF URL (Optional)</label>
              <input
                type="url"
                value={stagePdfUrl}
                onChange={(e) => setStagePdfUrl(e.target.value)}
                className="w-full px-3 py-2 text-sm font-mono-legal border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
              />
            </div>
          </div>

          <label className="inline-flex items-center gap-2 text-xs text-[var(--ink-primary)] cursor-pointer">
            <input
              type="checkbox"
              checked={stageIsSample}
              onChange={(e) => setStageIsSample(e.target.checked)}
              className="w-4 h-4 accent-[var(--accent-burgundy)]"
            />
            <span>Mark as Sample / Verification Fixture (isSample: true)</span>
          </label>

          {lastPreviewMeta && (
            <div className="p-3 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[11px] font-mono-legal space-y-1">
              <p>Last Staging Decision: {lastPreviewMeta.decision}</p>
              <p className="truncate">SHA-256: {lastPreviewMeta.contentHash}</p>
              <p className="truncate">Identity Key: {lastPreviewMeta.canonicalKey}</p>
              <p>
                Flagged Lessons:{' '}
                {lastPreviewMeta.affectedLessonSlugs.length > 0
                  ? lastPreviewMeta.affectedLessonSlugs.join(', ')
                  : 'None'}
              </p>
            </div>
          )}

          <button
            type="submit"
            disabled={busy || !stateReady}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold bg-[var(--accent-burgundy)] text-white hover:bg-[var(--accent-burgundy-hover)]"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>Validate via Server &amp; Stage for Review</span>
          </button>
        </form>

        {/* Staged Intake Queue */}
        <div className="lg:col-span-6 border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
              Intake Review Queue ({intakeItems.length})
            </h3>
            <span className="text-xs font-mono-legal text-[var(--ink-muted)]">
              Public hidden until Approved
            </span>
          </div>

          {intakeItems.length === 0 ? (
            <div className="p-5 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs text-[var(--ink-muted)] space-y-1">
              <p className="font-semibold text-[var(--ink-primary)]">No Staged Intake Entries</p>
              <p>
                Run a Synthetic Dry-Run on any connector above or validate an official ruling on
                the left to test SHA-256 deduplication and Owner approval.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-[var(--border-hairline)]">
              {intakeItems.map((item) => (
                <li key={item.intakeId} className="py-4 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono-legal">
                    <span className="text-[var(--accent-burgundy)] font-semibold">
                      {item.intakeStatus.toUpperCase()} · REV {item.revisionNumber} ·{' '}
                      {item.documentClass}
                    </span>
                    <span className="text-[var(--ink-muted)]">
                      {item.decisionDate} {item.isSample ? '· SAMPLE' : item.intakeStatus === 'approved_published' ? '· PUBLISHED' : '· UNVERIFIED'}
                    </span>
                  </div>

                  <p className="text-sm font-semibold text-[var(--ink-primary)]">{item.caseTitle}</p>
                  <p className="text-xs text-[var(--ink-muted)]">
                    {item.courtName} · {item.citation}
                    {item.caseNumbers.length > 0 ? ` · ${item.caseNumbers.join(', ')}` : ''}
                  </p>
                  <p className="text-[11px] font-mono-legal text-[var(--ink-muted)] truncate">
                    Hash: {item.contentHash}
                  </p>
                  {item.affectedLessonSlugs.length > 0 && (
                    <p className="text-[11px] text-[var(--link-color)] flex items-center gap-1">
                      <Activity className="w-3 h-3 shrink-0" aria-hidden="true" />
                      <span>Flagged chapters: {item.affectedLessonSlugs.join(', ')}</span>
                    </p>
                  )}

                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    {!item.isSample && ['staged_pending_review','revision_queued'].includes(item.intakeStatus) && (
                        <button
                          type="button"
                          disabled={busy || !stateReady}
                          onClick={() => void handleApproveAndPublish(item)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold bg-[var(--accent-navy)] text-white"
                        >
                          <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
                          <span>Approve &amp; Publish</span>
                        </button>
                      )}

                    {['staged_pending_review','revision_queued'].includes(item.intakeStatus) && (
                        <button
                          type="button"
                          disabled={busy || !stateReady}
                          onClick={() => void handleTransitionIntakeStatus(item, 'rejected')}
                          className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-medium border border-[var(--border-hairline)] text-[var(--ink-secondary)]"
                        >
                          <XCircle className="w-3 h-3" aria-hidden="true" />
                          <span>Reject</span>
                        </button>
                      )}

                    {item.intakeStatus !== 'withdrawn' && (
                      <button
                        type="button"
                        disabled={busy || !stateReady}
                        onClick={() => void handleTransitionIntakeStatus(item, 'withdrawn')}
                        className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-medium border border-[var(--accent-burgundy)] text-[var(--accent-burgundy)]"
                      >
                        <ShieldAlert className="w-3 h-3" aria-hidden="true" />
                        <span>Withdraw</span>
                      </button>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}

          <div className="p-3 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[11px] text-[var(--ink-muted)] flex items-start gap-2">
            <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[var(--accent-burgundy)]" />
            <span>
              Approving an entry atomically writes the published record to{' '}
              <span className="font-mono-legal">/judgments/&#123;slug&#125;</span>, updates the
              intake queue, and logs an immutable{' '}
              <span className="font-mono-legal">/auditEvents</span> entry.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
