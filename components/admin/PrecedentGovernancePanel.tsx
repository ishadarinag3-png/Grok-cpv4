'use client';

import React, { useEffect, useState } from 'react';
import { collection, doc, getDocs, limit, query, serverTimestamp } from 'firebase/firestore';
import { AlertTriangle, Bell, CheckCircle2, Plus, Scale, ShieldAlert } from 'lucide-react';
import { db } from '@/lib/firebase';
import { commitAtomicAdminWrite } from '@/lib/admin-firestore';
import { sanitizeFirestoreId, slugifyLegal } from '@/lib/governance';
import {
  COLLECTION_TAG_LABELS,
  SAMPLE_PRECEDENT_RECORDS,
  SAMPLE_STUDY_CHANGE_NOTICES,
  type EditorialNoticeStatus,
  type PrecedentCollectionTag,
  type PrecedentRecord,
  type PrecedentReviewState,
  type ReviewedBindingStatus,
  type StudyChangeNotice,
  type StudyChangeType,
} from '@/lib/phase07/precedent-data';

export interface PrefillNoticeFromCorrection {
  targetType: 'precedent' | 'judgment' | 'lesson' | 'sourceRegistry' | 'statute';
  targetId: string;
  targetTitle: string;
  summary: string;
  beforeText?: string;
  afterText?: string;
  affectedLessons?: string;
}

interface PrecedentGovernancePanelProps {
  actorUid: string;
  actorEmail: string;
  prefillNotice?: PrefillNoticeFromCorrection | null;
  onClearPrefill?: () => void;
  onAuditRecorded?: () => Promise<void> | void;
}

export function PrecedentGovernancePanel({
  actorUid,
  actorEmail,
  prefillNotice,
  onClearPrefill,
  onAuditRecorded,
}: PrecedentGovernancePanelProps) {
  const [precedents, setPrecedents] = useState<PrecedentRecord[]>(SAMPLE_PRECEDENT_RECORDS);
  const [notices, setNotices] = useState<StudyChangeNotice[]>(SAMPLE_STUDY_CHANGE_NOTICES);
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);

  // Precedent form state
  const [editingId, setEditingId] = useState('');
  const [court, setCourt] = useState('Supreme Court of India');
  const [caseTypeNumberYear, setCaseTypeNumberYear] = useState('');
  const [title, setTitle] = useState('');
  const [decisionDate, setDecisionDate] = useState('2025-01-15');
  const [coram, setCoram] = useState('');
  const [neutralCitation, setNeutralCitation] = useState('');
  const [reportedCitation, setReportedCitation] = useState('');
  const [applicableLawText, setApplicableLawText] = useState('Section 480 BNSS 2023');
  const [facts, setFacts] = useState('');
  const [issues, setIssues] = useState('');
  const [petitionerArguments, setPetitionerArguments] = useState('Petitioner submissions recorded in judgment.');
  const [respondentArguments, setRespondentArguments] = useState('State submissions recorded in judgment.');
  const [reasoning, setReasoning] = useState('');
  const [ratio, setRatio] = useState('');
  const [obiter, setObiter] = useState('');
  const [disposition, setDisposition] = useState('');
  const [pinpointPara, setPinpointPara] = useState('Para 1');
  const [pinpointProp, setPinpointProp] = useState('');
  const [subsequentTreatment, setSubsequentTreatment] = useState('No adverse subsequent treatment recorded at review.');
  const [reviewedBindingStatus, setReviewedBindingStatus] = useState<ReviewedBindingStatus>('binding_reviewed');
  const [punjabRelevance, setPunjabRelevance] = useState('Relevant to Punjab Criminal Trial & Bail Courts.');
  const [officialUrl, setOfficialUrl] = useState('https://www.sci.gov.in/');
  const [collectionTag, setCollectionTag] = useState<PrecedentCollectionTag>('supreme_court_landmark');
  const [revisionLabel, setRevisionLabel] = useState('v1.0');
  const [reviewState, setReviewState] = useState<PrecedentReviewState>('approved');
  const [redactedOrConfidential, setRedactedOrConfidential] = useState(false);
  const [isSample, setIsSample] = useState(true);
  const [withdrawalReason, setWithdrawalReason] = useState('');

  // Study Change Notice form state
  const [noticeTargetType, setNoticeTargetType] =
    useState<StudyChangeNotice['targetType']>(prefillNotice?.targetType || 'precedent');
  const [noticeTargetId, setNoticeTargetId] = useState(
    prefillNotice?.targetId || SAMPLE_PRECEDENT_RECORDS[0].precedentId
  );
  const [noticeTargetTitle, setNoticeTargetTitle] = useState(
    prefillNotice?.targetTitle || SAMPLE_PRECEDENT_RECORDS[0].title
  );
  const [noticeChangeType, setNoticeChangeType] = useState<StudyChangeType>('pinpoint_repair');
  const [revisionFrom, setRevisionFrom] = useState('v1.0');
  const [revisionTo, setRevisionTo] = useState('v1.1');
  const [noticeSummary, setNoticeSummary] = useState(prefillNotice?.summary || '');
  const [beforeText, setBeforeText] = useState(prefillNotice?.beforeText || '');
  const [afterText, setAfterText] = useState(prefillNotice?.afterText || '');
  const [affectedLessonsText, setAffectedLessonsText] = useState(
    prefillNotice?.affectedLessons || 'Module 02 — Bail Practice'
  );
  const [affectedTranslationsText, setAffectedTranslationsText] = useState('');
  const [affectedDiagramsText, setAffectedDiagramsText] = useState('');
  const [noticeStatus, setNoticeStatus] = useState<EditorialNoticeStatus>('approved');

  useEffect(() => {
    let cancelled = false;
    Promise.all([
      getDocs(query(collection(db, 'precedents'), limit(50))),
      getDocs(query(collection(db, 'studyChangeNotices'), limit(50))),
    ])
      .then(([precSnap, noticeSnap]) => {
        if (cancelled) return;
        if (!precSnap.empty) {
          const map = new Map<string, PrecedentRecord>(
            SAMPLE_PRECEDENT_RECORDS.map((p) => [p.precedentId, p])
          );
          precSnap.forEach((docSnap) => {
            const d = docSnap.data();
            map.set(docSnap.id, {
              ...SAMPLE_PRECEDENT_RECORDS[0],
              precedentId: String(d.precedentId || docSnap.id),
              slug: String(d.slug || docSnap.id),
              court: String(d.court || ''),
              caseTypeNumberYear: String(d.caseTypeNumberYear || ''),
              title: String(d.title || ''),
              decisionDate: String(d.decisionDate || ''),
              coram: String(d.coram || ''),
              neutralCitation: d.neutralCitation ? String(d.neutralCitation) : undefined,
              reportedCitation: d.reportedCitation ? String(d.reportedCitation) : undefined,
              applicableLaw: Array.isArray(d.applicableLaw) ? d.applicableLaw.map(String) : ['Criminal Law'],
              facts: String(d.facts || ''),
              issues: String(d.issues || ''),
              petitionerArguments: String(d.petitionerArguments || ''),
              respondentArguments: String(d.respondentArguments || ''),
              reasoning: String(d.reasoning || ''),
              ratio: String(d.ratio || ''),
              obiter: d.obiter ? String(d.obiter) : undefined,
              disposition: String(d.disposition || ''),
              subsequentTreatment: String(d.subsequentTreatment || ''),
              punjabRelevance: String(d.punjabRelevance || ''),
              revisionLabel: String(d.revisionLabel || 'v1.0'),
              reviewState:
                d.reviewState === 'draft' || d.reviewState === 'in_review' || d.reviewState === 'withdrawn'
                  ? d.reviewState
                  : 'approved',
              withdrawalReason: d.withdrawalReason ? String(d.withdrawalReason) : undefined,
              isSample: Boolean(d.isSample),
              redactedOrConfidential: Boolean(d.redactedOrConfidential),
            });
          });
          setPrecedents(Array.from(map.values()));
        }

        if (!noticeSnap.empty) {
          const nMap = new Map<string, StudyChangeNotice>(
            SAMPLE_STUDY_CHANGE_NOTICES.map((n) => [n.noticeId, n])
          );
          noticeSnap.forEach((docSnap) => {
            const d = docSnap.data();
            nMap.set(docSnap.id, {
              noticeId: String(d.noticeId || docSnap.id),
              targetType:
                d.targetType === 'judgment' ||
                d.targetType === 'lesson' ||
                d.targetType === 'sourceRegistry' ||
                d.targetType === 'statute'
                  ? d.targetType
                  : 'precedent',
              targetId: String(d.targetId || ''),
              targetTitle: String(d.targetTitle || ''),
              changeType:
                d.changeType === 'textual_correction' ||
                d.changeType === 'subsequent_treatment' ||
                d.changeType === 'source_replacement' ||
                d.changeType === 'withdrawal' ||
                d.changeType === 'local_variation'
                  ? d.changeType
                  : 'pinpoint_repair',
              revisionFrom: String(d.revisionFrom || 'v1.0'),
              revisionTo: String(d.revisionTo || 'v1.1'),
              summary: String(d.summary || ''),
              beforeText: d.beforeText ? String(d.beforeText) : undefined,
              afterText: d.afterText ? String(d.afterText) : undefined,
              affectedLessons: Array.isArray(d.affectedLessons) ? d.affectedLessons.map(String) : [],
              affectedTranslations: Array.isArray(d.affectedTranslations) ? d.affectedTranslations.map(String) : [],
              affectedDiagrams: Array.isArray(d.affectedDiagrams) ? d.affectedDiagrams.map(String) : [],
              editorialStatus:
                d.editorialStatus === 'approved' || d.editorialStatus === 'rejected'
                  ? d.editorialStatus
                  : 'pending_review',
            });
          });
          setNotices(Array.from(nMap.values()));
        }
      })
      .catch(() => {
        // Fallback cleanly to sample fixtures
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const loadPrecedentIntoForm = (p: PrecedentRecord) => {
    setEditingId(p.precedentId);
    setCourt(p.court);
    setCaseTypeNumberYear(p.caseTypeNumberYear);
    setTitle(p.title);
    setDecisionDate(p.decisionDate);
    setCoram(p.coram);
    setNeutralCitation(p.neutralCitation || '');
    setReportedCitation(p.reportedCitation || '');
    setApplicableLawText(p.applicableLaw.join(', '));
    setFacts(p.facts);
    setIssues(p.issues);
    setPetitionerArguments(p.petitionerArguments);
    setRespondentArguments(p.respondentArguments);
    setReasoning(p.reasoning);
    setRatio(p.ratio);
    setObiter(p.obiter || '');
    setDisposition(p.disposition);
    setPinpointPara(p.pinpoints[0]?.paragraphRef || 'Para 1');
    setPinpointProp(p.pinpoints[0]?.proposition || p.ratio);
    setSubsequentTreatment(p.subsequentTreatment);
    setReviewedBindingStatus(p.reviewedBindingStatus);
    setPunjabRelevance(p.punjabRelevance);
    setOfficialUrl(p.officialUrl || 'https://www.sci.gov.in/');
    setCollectionTag(p.collectionTag);
    setRevisionLabel(p.revisionLabel);
    setReviewState(p.reviewState);
    setRedactedOrConfidential(p.redactedOrConfidential);
    setIsSample(p.isSample);
    setWithdrawalReason(p.withdrawalReason || '');
  };

  const handleSavePrecedent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim().length < 3 || ratio.trim().length < 10 || facts.trim().length < 10) {
      setFeedback({ kind: 'err', text: 'Title, facts (>=10 chars), and ratio (>=10 chars) are required.' });
      return;
    }

    const docId = editingId
      ? sanitizeFirestoreId(editingId, 'prec')
      : sanitizeFirestoreId(`prec-${slugifyLegal(title, 48)}`, 'prec');
    const slug = slugifyLegal(title, 120) || docId.toLowerCase();
    const statutes = applicableLawText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
      .slice(0, 15);
    if (statutes.length === 0) statutes.push('Criminal Law');

    const pinpoints = [
      {
        id: 'pin-1',
        paragraphRef: pinpointPara.trim() || 'Para 1',
        proposition: (pinpointProp.trim() || ratio.trim()).slice(0, 1000),
        quoteOrSummary: ratio.trim().slice(0, 1500),
        speakerRole: 'court_reasoning' as const,
        contentClassification: (isSample ? 'fictional_illustration' : 'paraphrase') as
          | 'fictional_illustration'
          | 'paraphrase',
        statutoryProvision: statutes[0],
        sourceVersionNote: `Revision ${revisionLabel.trim() || 'v1.0'}`,
      },
    ];

    setBusy(true);
    setFeedback(null);
    try {
      const payload: Record<string, unknown> = {
        precedentId: docId,
        slug,
        court: court.trim().slice(0, 180),
        caseTypeNumberYear: caseTypeNumberYear.trim().slice(0, 160) || 'Pending Case Number',
        title: title.trim().slice(0, 260),
        decisionDate: decisionDate.trim().slice(0, 32),
        coram: coram.trim().slice(0, 240) || 'Verified Bench',
        neutralCitation: neutralCitation.trim().slice(0, 160),
        reportedCitation: reportedCitation.trim().slice(0, 160),
        applicableLaw: statutes,
        facts: facts.trim().slice(0, 6000),
        issues: (issues.trim() || facts.trim()).slice(0, 4000),
        petitionerArguments: petitionerArguments.trim().slice(0, 4000),
        respondentArguments: respondentArguments.trim().slice(0, 4000),
        reasoning: (reasoning.trim() || ratio.trim()).slice(0, 8000),
        ratio: ratio.trim().slice(0, 4000),
        obiter: obiter.trim().slice(0, 3000),
        disposition: (disposition.trim() || 'Order recorded.').slice(0, 1000),
        pinpoints,
        subsequentTreatment: subsequentTreatment.trim().slice(0, 1200),
        reviewedBindingStatus,
        punjabRelevance: punjabRelevance.trim().slice(0, 1200),
        officialUrl: officialUrl.trim().slice(0, 600),
        unavailableFields: [],
        redactedOrConfidential,
        collectionTag,
        revisionLabel: revisionLabel.trim().slice(0, 32) || 'v1.0',
        reviewState,
        withdrawalReason: reviewState === 'withdrawn' ? withdrawalReason.trim().slice(0, 600) : '',
        isSample,
        authorUid: actorUid,
        reviewerUid: actorUid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };

      await commitAtomicAdminWrite(
        { uid: actorUid, email: actorEmail },
        {
          action: reviewState === 'withdrawn' ? 'withdraw' : reviewState === 'approved' ? 'approve' : 'update',
          entityType: 'precedent',
          entityId: docId,
          summary: `Saved precedent "${title.trim().slice(0, 120)}" (${revisionLabel}, ${reviewState}).`,
          sourceUrl: officialUrl.trim().slice(0, 600),
        },
        (batch) => {
          batch.set(doc(db, 'precedents', docId), payload);
        }
      );

      setFeedback({
        kind: 'ok',
        text: `Saved precedent "${title.trim()}" (${reviewState}, ${revisionLabel}) with atomic audit record.`,
      });
      if (onAuditRecorded) await onAuditRecorded();
    } catch {
      setFeedback({
        kind: 'err',
        text: 'Could not save precedent record. Check field minimums and Sole-Owner authentication.',
      });
    } finally {
      setBusy(false);
    }
  };

  const handleUrgentWithdrawPrecedent = async (p: PrecedentRecord) => {
    const reason = (withdrawalReason || 'Withdrawn pending authoritative source re-verification.').trim();
    const noticeId = sanitizeFirestoreId(`scn-withdraw-${p.precedentId}-${Date.now()}`, 'scn');

    setBusy(true);
    setFeedback(null);
    try {
      await commitAtomicAdminWrite(
        { uid: actorUid, email: actorEmail },
        {
          action: 'withdraw',
          entityType: 'precedent',
          entityId: p.precedentId,
          summary: `Urgently withdrew precedent "${p.title}" and published approved withdrawal study notice.`,
        },
        (batch) => {
          batch.set(
            doc(db, 'precedents', p.precedentId),
            {
              precedentId: p.precedentId,
              slug: p.slug,
              court: p.court,
              caseTypeNumberYear: p.caseTypeNumberYear,
              title: p.title,
              decisionDate: p.decisionDate,
              coram: p.coram,
              neutralCitation: p.neutralCitation || '',
              reportedCitation: p.reportedCitation || '',
              applicableLaw: p.applicableLaw,
              facts: p.facts,
              issues: p.issues,
              petitionerArguments: p.petitionerArguments,
              respondentArguments: p.respondentArguments,
              reasoning: p.reasoning,
              ratio: p.ratio,
              obiter: p.obiter || '',
              disposition: p.disposition,
              pinpoints: p.pinpoints,
              subsequentTreatment: p.subsequentTreatment,
              reviewedBindingStatus: p.reviewedBindingStatus,
              punjabRelevance: p.punjabRelevance,
              officialUrl: p.officialUrl || '',
              unavailableFields: p.unavailableFields,
              redactedOrConfidential: p.redactedOrConfidential,
              collectionTag: p.collectionTag,
              revisionLabel: p.revisionLabel,
              reviewState: 'withdrawn',
              withdrawalReason: reason.slice(0, 600),
              isSample: p.isSample,
              authorUid: p.authorUid || actorUid,
              reviewerUid: actorUid,
              createdAt: serverTimestamp(),
              updatedAt: serverTimestamp(),
            }
          );
          batch.set(doc(db, 'studyChangeNotices', noticeId), {
            noticeId,
            targetType: 'precedent',
            targetId: p.precedentId,
            targetTitle: p.title.slice(0, 260),
            changeType: 'withdrawal',
            revisionFrom: p.revisionLabel,
            revisionTo: 'withdrawn',
            summary: reason.slice(0, 2000),
            affectedLessons: [],
            affectedTranslations: [],
            affectedDiagrams: [],
            editorialStatus: 'approved',
            authorUid: actorUid,
            reviewerUid: actorUid,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        }
      );
      setPrecedents((prev) =>
        prev.map((item) =>
          item.precedentId === p.precedentId
            ? { ...item, reviewState: 'withdrawn', withdrawalReason: reason }
            : item
        )
      );
      setFeedback({
        kind: 'ok',
        text: `Urgent withdrawal committed for "${p.title}". Saved research cards now block citation export.`,
      });
      if (onAuditRecorded) await onAuditRecorded();
    } catch {
      setFeedback({ kind: 'err', text: 'Could not withdraw precedent. Verify Sole-Owner login.' });
    } finally {
      setBusy(false);
    }
  };

  const handlePublishStudyNotice = async (e: React.FormEvent) => {
    e.preventDefault();
    if (noticeSummary.trim().length < 10 || noticeTargetTitle.trim().length < 3) {
      setFeedback({ kind: 'err', text: 'Target title and summary (>=10 chars) are required.' });
      return;
    }

    const noticeId = sanitizeFirestoreId(`scn-${Date.now()}-${noticeChangeType}`, 'scn');
    const lessonsArr = affectedLessonsText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
      .slice(0, 20);
    const translationsArr = affectedTranslationsText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
      .slice(0, 10);
    const diagramsArr = affectedDiagramsText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
      .slice(0, 10);

    setBusy(true);
    setFeedback(null);
    try {
      await commitAtomicAdminWrite(
        { uid: actorUid, email: actorEmail },
        {
          action: noticeStatus === 'approved' ? 'approve' : 'create',
          entityType: 'studyChangeNotice',
          entityId: noticeId,
          summary: `${noticeStatus === 'approved' ? 'Published approved' : 'Saved'} study change notice (${noticeChangeType}) for ${noticeTargetTitle.trim().slice(0, 100)}.`,
        },
        (batch) => {
          batch.set(doc(db, 'studyChangeNotices', noticeId), {
            noticeId,
            targetType: noticeTargetType,
            targetId: sanitizeFirestoreId(noticeTargetId, 'target'),
            targetTitle: noticeTargetTitle.trim().slice(0, 260),
            changeType: noticeChangeType,
            revisionFrom: revisionFrom.trim().slice(0, 32) || 'v1.0',
            revisionTo: revisionTo.trim().slice(0, 32) || 'v1.1',
            summary: noticeSummary.trim().slice(0, 2000),
            beforeText: beforeText.trim().slice(0, 3000),
            afterText: afterText.trim().slice(0, 3000),
            affectedLessons: lessonsArr,
            affectedTranslations: translationsArr,
            affectedDiagrams: diagramsArr,
            editorialStatus: noticeStatus,
            authorUid: actorUid,
            reviewerUid: actorUid,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        }
      );

      setNotices((prev) => [
        {
          noticeId,
          targetType: noticeTargetType,
          targetId: noticeTargetId,
          targetTitle: noticeTargetTitle.trim(),
          changeType: noticeChangeType,
          revisionFrom: revisionFrom.trim(),
          revisionTo: revisionTo.trim(),
          summary: noticeSummary.trim(),
          beforeText: beforeText.trim() || undefined,
          afterText: afterText.trim() || undefined,
          affectedLessons: lessonsArr,
          affectedTranslations: translationsArr,
          affectedDiagrams: diagramsArr,
          editorialStatus: noticeStatus,
        },
        ...prev,
      ]);
      setNoticeSummary('');
      setBeforeText('');
      setAfterText('');
      if (onClearPrefill) onClearPrefill();
      setFeedback({
        kind: 'ok',
        text:
          noticeStatus === 'approved'
            ? 'Approved Study Change Notice published to "What changed for my study?" panel.'
            : 'Draft notice saved as pending_review (hidden from learners until approved).',
      });
      if (onAuditRecorded) await onAuditRecorded();
    } catch {
      setFeedback({ kind: 'err', text: 'Failed to publish study change notice.' });
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="space-y-8" aria-labelledby="prec-gov-heading">
      <div className="border border-[var(--border-ornamental)] bg-[var(--bg-surface)] p-5 space-y-2">
        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-burgundy)] flex items-center gap-1.5">
          <Scale className="w-4 h-4" aria-hidden="true" />
          <span>Phase 07 Precedents, Pinpoint Repair &amp; Study Change Propagation (P07.05–P07.17)</span>
        </p>
        <h2 id="prec-gov-heading" className="font-display text-xl font-semibold text-[var(--ink-primary)]">
          Precedent Library Authoring, Urgent Withdrawals &amp; Editorial Change Notices
        </h2>
        <p className="text-xs text-[var(--ink-secondary)]">
          Publish reviewed precedents with separated ratio &amp; obiter, repair pinpoint paragraph locators, urgently withdraw unreliable authorities, and approve notices for the learner &ldquo;What changed for my study?&rdquo; panel.
        </p>
      </div>

      {feedback && (
        <div
          role="status"
          className={`border p-3.5 text-xs flex items-center gap-2 ${
            feedback.kind === 'ok'
              ? 'border-[var(--accent-navy)] bg-[var(--bg-surface)] text-[var(--ink-primary)]'
              : 'border-[var(--accent-burgundy)] bg-[var(--bg-surface)] text-[var(--accent-burgundy)]'
          }`}
        >
          {feedback.kind === 'ok' ? (
            <CheckCircle2 className="w-4 h-4 text-[var(--accent-navy)] shrink-0" aria-hidden="true" />
          ) : (
            <ShieldAlert className="w-4 h-4 shrink-0" aria-hidden="true" />
          )}
          <span>{feedback.text}</span>
        </div>
      )}

      {/* SECTION A: AUTHOR / REPAIR / WITHDRAW PRECEDENTS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <form
          onSubmit={handleSavePrecedent}
          className="lg:col-span-7 border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-3.5"
        >
          <h3 className="font-display text-lg font-semibold text-[var(--ink-primary)]">
            {editingId ? `Edit Precedent (${editingId})` : 'Create / Update Reviewed Precedent'}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
                Case Title *
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Verified party title or [Sample Citation - Replace via Admin] fixture"
                className="w-full px-3 py-2 text-xs border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">Court *</label>
              <input
                type="text"
                required
                value={court}
                onChange={(e) => setCourt(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
                Case Type / Number / Year *
              </label>
              <input
                type="text"
                required
                value={caseTypeNumberYear}
                onChange={(e) => setCaseTypeNumberYear(e.target.value)}
                placeholder="e.g., CRM-M No. 0000 of 2025"
                className="w-full px-3 py-2 text-xs border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
                Neutral Citation (Separate)
              </label>
              <input
                type="text"
                value={neutralCitation}
                onChange={(e) => setNeutralCitation(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
                Reported Citation (Separate)
              </label>
              <input
                type="text"
                value={reportedCitation}
                onChange={(e) => setReportedCitation(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
                Collection Tag
              </label>
              <select
                value={collectionTag}
                onChange={(e) => setCollectionTag(e.target.value as PrecedentCollectionTag)}
                className="w-full px-3 py-2 text-xs border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
              >
                {(Object.keys(COLLECTION_TAG_LABELS) as PrecedentCollectionTag[]).map((k) => (
                  <option key={k} value={k}>
                    {COLLECTION_TAG_LABELS[k]}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
                Review State &amp; Revision
              </label>
              <div className="flex gap-2">
                <select
                  value={reviewState}
                  onChange={(e) => setReviewState(e.target.value as PrecedentReviewState)}
                  className="flex-1 px-2 py-2 text-xs border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
                >
                  <option value="draft">Draft (Admin-Only)</option>
                  <option value="in_review">In Review</option>
                  <option value="approved">Approved</option>
                  <option value="withdrawn">Withdrawn</option>
                </select>
                <input
                  type="text"
                  value={revisionLabel}
                  onChange={(e) => setRevisionLabel(e.target.value)}
                  className="w-20 px-2 py-2 text-xs border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
                />
              </div>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
                Facts &amp; Procedural Posture *
              </label>
              <textarea
                rows={2}
                required
                value={facts}
                onChange={(e) => setFacts(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
                Ratio Decidendi *
              </label>
              <textarea
                rows={3}
                required
                value={ratio}
                onChange={(e) => setRatio(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
                Obiter Dicta (Strictly Separated)
              </label>
              <textarea
                rows={3}
                value={obiter}
                onChange={(e) => setObiter(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
                Primary Pinpoint Locator (Para #)
              </label>
              <input
                type="text"
                value={pinpointPara}
                onChange={(e) => setPinpointPara(e.target.value)}
                placeholder="e.g., Para 14"
                className="w-full px-3 py-2 text-xs border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
                Primary Pinpoint Proposition
              </label>
              <input
                type="text"
                value={pinpointProp}
                onChange={(e) => setPinpointProp(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-4 text-xs">
            <label className="inline-flex items-center gap-1.5 cursor-pointer">
              <input
                type="checkbox"
                checked={isSample}
                onChange={(e) => setIsSample(e.target.checked)}
                className="accent-[var(--accent-burgundy)]"
              />
              <span>Mark as Sample Fixture (isSample)</span>
            </label>
            <label className="inline-flex items-center gap-1.5 cursor-pointer">
              <input
                type="checkbox"
                checked={redactedOrConfidential}
                onChange={(e) => setRedactedOrConfidential(e.target.checked)}
                className="accent-[var(--accent-burgundy)]"
              />
              <span>Confidential / Redacted Guard</span>
            </label>
          </div>

          <button
            type="submit"
            disabled={busy}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-[var(--accent-navy)] text-white min-h-[40px]"
          >
            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{busy ? 'Saving Precedent...' : 'Save Reviewed Precedent'}</span>
          </button>
        </form>

        {/* Precedent Directory & Urgent Withdrawal */}
        <div className="lg:col-span-5 border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-4">
          <h3 className="font-display text-lg font-semibold text-[var(--ink-primary)]">
            Precedent Governance &amp; Urgent Withdrawals ({precedents.length})
          </h3>

          <div>
            <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
              Withdrawal Reason (Required before withdrawing)
            </label>
            <input
              type="text"
              value={withdrawalReason}
              onChange={(e) => setWithdrawalReason(e.target.value)}
              placeholder="e.g., Superseded by larger bench order; pending verification."
              className="w-full px-3 py-2 text-xs border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
            />
          </div>

          <div className="divide-y divide-[var(--border-hairline)] max-h-[500px] overflow-y-auto">
            {precedents.map((p) => (
              <div key={p.precedentId} className="py-3 space-y-2 text-xs">
                <p className="font-mono-legal text-[11px] text-[var(--accent-burgundy)]">
                  {p.reviewState.toUpperCase()} · {p.revisionLabel} · {p.court}
                </p>
                <p className="font-semibold text-[var(--ink-primary)]">{p.title}</p>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => loadPrecedentIntoForm(p)}
                    className="px-2.5 py-1 text-xs border border-[var(--border-hairline)] text-[var(--ink-primary)]"
                  >
                    Load / Repair Pinpoints
                  </button>
                  {p.reviewState !== 'withdrawn' && (
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => void handleUrgentWithdrawPrecedent(p)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 text-xs bg-[var(--accent-burgundy)] text-white"
                    >
                      <AlertTriangle className="w-3 h-3" aria-hidden="true" />
                      <span>Urgent Withdraw</span>
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* SECTION B: PUBLISH APPROVED STUDY CHANGE NOTICE ("WHAT CHANGED FOR MY STUDY?") */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <form
          onSubmit={handlePublishStudyNotice}
          className="lg:col-span-6 border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-3.5"
        >
          <div className="flex items-center gap-2">
            <Bell className="w-4 h-4 text-[var(--accent-burgundy)]" aria-hidden="true" />
            <h3 className="font-display text-lg font-semibold text-[var(--ink-primary)]">
              Publish Study Change Notice (P07.16–P07.17)
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
                Target Type
              </label>
              <select
                value={noticeTargetType}
                onChange={(e) => setNoticeTargetType(e.target.value as StudyChangeNotice['targetType'])}
                className="w-full px-3 py-2 text-xs border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
              >
                <option value="precedent">Precedent</option>
                <option value="judgment">Judgment</option>
                <option value="lesson">Lesson</option>
                <option value="sourceRegistry">Source Registry</option>
                <option value="statute">Statute</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
                Change Type
              </label>
              <select
                value={noticeChangeType}
                onChange={(e) => setNoticeChangeType(e.target.value as StudyChangeType)}
                className="w-full px-3 py-2 text-xs border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
              >
                <option value="pinpoint_repair">Pinpoint Paragraph Repair</option>
                <option value="textual_correction">Textual Correction</option>
                <option value="subsequent_treatment">Subsequent Treatment Update</option>
                <option value="source_replacement">Official Source Replacement</option>
                <option value="local_variation">Punjab Local Practice Variation</option>
                <option value="withdrawal">Source Withdrawal</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
                Target Record ID *
              </label>
              <input
                type="text"
                required
                value={noticeTargetId}
                onChange={(e) => setNoticeTargetId(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
                Editorial Approval Gate (P07.17)
              </label>
              <select
                value={noticeStatus}
                onChange={(e) => setNoticeStatus(e.target.value as EditorialNoticeStatus)}
                className="w-full px-3 py-2 text-xs border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
              >
                <option value="approved">Approved (Visible in Learner Study Panel)</option>
                <option value="pending_review">Pending Review (Hidden from Learners)</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
              Target Title *
            </label>
            <input
              type="text"
              required
              value={noticeTargetTitle}
              onChange={(e) => setNoticeTargetTitle(e.target.value)}
              className="w-full px-3 py-2 text-xs border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
                Revision From
              </label>
              <input
                type="text"
                value={revisionFrom}
                onChange={(e) => setRevisionFrom(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
                Revision To
              </label>
              <input
                type="text"
                value={revisionTo}
                onChange={(e) => setRevisionTo(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
              Correction Summary (Required &gt;= 10 chars) *
            </label>
            <textarea
              rows={2}
              required
              value={noticeSummary}
              onChange={(e) => setNoticeSummary(e.target.value)}
              className="w-full px-3 py-2 text-xs border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
                Before Text
              </label>
              <textarea
                rows={2}
                value={beforeText}
                onChange={(e) => setBeforeText(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
                After Text
              </label>
              <textarea
                rows={2}
                value={afterText}
                onChange={(e) => setAfterText(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
              Affected Lessons / Chapters (comma-separated)
            </label>
            <input
              type="text"
              value={affectedLessonsText}
              onChange={(e) => setAffectedLessonsText(e.target.value)}
              className="w-full px-3 py-2 text-xs border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
                Affected Translations (comma-separated)
              </label>
              <input
                type="text"
                value={affectedTranslationsText}
                onChange={(e) => setAffectedTranslationsText(e.target.value)}
                placeholder="e.g., Punjabi glossary updated"
                className="w-full px-3 py-2 text-xs border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
                Affected Diagrams (comma-separated)
              </label>
              <input
                type="text"
                value={affectedDiagramsText}
                onChange={(e) => setAffectedDiagramsText(e.target.value)}
                placeholder="e.g., Stage 04 Remand Flowchart"
                className="w-full px-3 py-2 text-xs border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={busy}
            className="px-4 py-2 text-xs font-semibold bg-[var(--accent-burgundy)] text-white min-h-[40px]"
          >
            {busy ? 'Publishing Notice...' : 'Save Study Change Notice'}
          </button>
        </form>

        <div className="lg:col-span-6 border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-3">
          <h3 className="font-display text-lg font-semibold text-[var(--ink-primary)]">
            Editorial Study Change Notices ({notices.length})
          </h3>
          <div className="divide-y divide-[var(--border-hairline)] max-h-[540px] overflow-y-auto">
            {notices.map((n) => (
              <div key={n.noticeId} className="py-3 space-y-1 text-xs">
                <p className="font-mono-legal text-[11px] text-[var(--accent-burgundy)]">
                  {n.editorialStatus.toUpperCase()} · {n.changeType} · {n.revisionFrom} → {n.revisionTo}
                </p>
                <p className="font-semibold text-[var(--ink-primary)]">{n.targetTitle}</p>
                <p className="text-[var(--ink-secondary)]">{n.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
