'use client';
const OwnerPlan = dynamic(() => import('@/components/admin/OwnerPlan').then((m) => m.OwnerPlan), { ssr: false });
const AdvancedReview = dynamic(() => import('@/components/admin/AdvancedReview').then((m) => m.AdvancedReview), { ssr: false });

import React, { useEffect, useState, useCallback } from 'react';
import dynamic from 'next/dynamic';
import {
  collection,
  query,
  limit,
  getDocs,
  doc,
  serverTimestamp,
  orderBy,
} from 'firebase/firestore';
import { ShieldCheck, Trash2, CheckCircle2, Plus } from 'lucide-react';
import {
  db,
  SOLE_OWNER_EMAIL,
  handleFirestoreError,
  OperationType,
} from '@/lib/firebase';
import { useAcademy } from '@/components/AcademyProvider';
import { ACADEMY_COURSE_CATALOG as ACADEMY_COURSES } from '@/lib/course-catalog';
import { CRIMINAL_CASE_ROADMAP } from '@/lib/legal-reference-data';
import {
  type AuditAction,
  type AuditEntityType,
  type AuditEventRow,
  type ContentRevisionRow,
  type RevisionStatus,
  type RevisionTargetType,
} from '@/lib/governance';
import { commitAtomicAdminWrite, formatFirestoreTimestamp } from '@/lib/admin-firestore';
const LessonAuthoringPanel = dynamic(() => import('@/components/admin/LessonAuthoringPanel').then((m) => m.LessonAuthoringPanel), { ssr: false });
const RevisionGovernancePanel = dynamic(() => import('@/components/admin/RevisionGovernancePanel').then((m) => m.RevisionGovernancePanel), { ssr: false });
const AuditLogPanel = dynamic(() => import('@/components/admin/AuditLogPanel').then((m) => m.AuditLogPanel), { ssr: false });
const LocalityGovernancePanel = dynamic(() => import('@/components/admin/LocalityGovernancePanel').then((m) => m.LocalityGovernancePanel), { ssr: false });
const SourceRegistryPanel = dynamic(() => import('@/components/admin/SourceRegistryPanel').then((m) => m.SourceRegistryPanel), { ssr: false });
import type { PrefillNoticeFromCorrection } from '@/components/admin/PrecedentGovernancePanel';
const PrecedentGovernancePanel = dynamic(() => import('@/components/admin/PrecedentGovernancePanel').then((m) => m.PrecedentGovernancePanel), { ssr: false });
const DailyIntakePanel = dynamic(() => import('@/components/admin/DailyIntakePanel').then((m) => m.DailyIntakePanel), { ssr: false });

type AdminTab =
  | 'judgments'
  | 'daily-intake'
  | 'precedents'
  | 'sources'
  | 'roadmap'
  | 'curriculum'
  | 'lessons'
  | 'revisions'
  | 'corrections'
  | 'locality'
  | 'audit';

interface AdminJudgmentRow {
  id: string;
  slug: string;
  caseTitle: string;
  citation: string;
  courtName: string;
  decisionDate: string;
  status: 'draft' | 'published' | 'archived';
}

interface CorrectionRow {
  id: string;
  targetType: string;
  targetId: string;
  reportKind?: string;
  revisionObserved?: string;
  issueSummary: string;
  suggestedChange?: string;
  beforeText?: string;
  afterText?: string;
  affectedNoteOrLesson?: string;
  authoritativeSourceUrl?: string;
  reviewerNotes?: string;
  status: 'open' | 'reviewed' | 'resolved';
}

interface AdminCourseRow {
  id: string;
  slug: string;
  moduleNumber: number;
  title: string;
  subjectTag: string;
  status: 'draft' | 'published';
}

interface RoadmapOverrideRow {
  id: string;
  stageCode: string;
  title: string;
  titlePa: string;
  titleHi: string;
  officeResponsible: string;
  keyStatuteOld: string;
  keyStatuteNew: string;
  requiredDocument: string;
  nextAction: string;
  practicalTip: string;
  status: 'draft' | 'published';
}

function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 120);
}

export default function OwnerAdminPage() {
  const { user, authReady, isOwner, signIn } = useAcademy();
  const [activeTab, setActiveTab] = useState<AdminTab>('judgments');

  // Judgments state
  const [judgments, setJudgments] = useState<AdminJudgmentRow[]>([]);
  const [caseTitle, setCaseTitle] = useState('');
  const [citation, setCitation] = useState('');
  const [courtName, setCourtName] = useState('Punjab and Haryana High Court, Chandigarh');
  const [bench, setBench] = useState('');
  const [decisionDate, setDecisionDate] = useState('');
  const [statutesText, setStatutesText] = useState('Sec. 483 BNSS 2023');
  const [headnote, setHeadnote] = useState('');
  const [headnotePa, setHeadnotePa] = useState('');
  const [headnoteHi, setHeadnoteHi] = useState('');
  const [fullSummary, setFullSummary] = useState('');
  const [officialSourceUrl, setOfficialSourceUrl] = useState('https://highcourtchd.gov.in/');
  const [pdfUrl, setPdfUrl] = useState('');
  const [status, setStatus] = useState<'draft' | 'published'>('published');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  // Roadmap Editor state (Phase 03 full trilingual + statutory editor)
  const [roadmapOverrides, setRoadmapOverrides] = useState<Record<string, RoadmapOverrideRow>>({});
  const [selectedStageCode, setSelectedStageCode] = useState('00');
  const [stageTitle, setStageTitle] = useState(CRIMINAL_CASE_ROADMAP[0].title);
  const [stageTitlePa, setStageTitlePa] = useState(CRIMINAL_CASE_ROADMAP[0].titlePa);
  const [stageTitleHi, setStageTitleHi] = useState(CRIMINAL_CASE_ROADMAP[0].titleHi);
  const [stageOffice, setStageOffice] = useState(CRIMINAL_CASE_ROADMAP[0].officeResponsible);
  const [stageStatuteOld, setStageStatuteOld] = useState(CRIMINAL_CASE_ROADMAP[0].keyStatuteOld);
  const [stageStatuteNew, setStageStatuteNew] = useState(CRIMINAL_CASE_ROADMAP[0].keyStatuteNew);
  const [stageRequiredDoc, setStageRequiredDoc] = useState(CRIMINAL_CASE_ROADMAP[0].requiredDocument);
  const [stageNextAction, setStageNextAction] = useState(CRIMINAL_CASE_ROADMAP[0].nextAction);
  const [stageTip, setStageTip] = useState(CRIMINAL_CASE_ROADMAP[0].practicalTip);

  // Curriculum Authoring state (Phase 03)
  const [customCourses, setCustomCourses] = useState<AdminCourseRow[]>([]);
  const [courseModuleNum, setCourseModuleNum] = useState('11');
  const [courseTitle, setCourseTitle] = useState('');
  const [courseTitlePa, setCourseTitlePa] = useState('');
  const [courseTitleHi, setCourseTitleHi] = useState('');
  const [courseSubjectTag, setCourseSubjectTag] = useState('Criminal Practice');
  const [courseJurisdiction, setCourseJurisdiction] = useState('Sangrur, Sunam & P&H High Court');
  const [courseSummary, setCourseSummary] = useState('');
  const [courseStatus, setCourseStatus] = useState<'draft' | 'published'>('published');

  // Corrections Queue state
  const [corrections, setCorrections] = useState<CorrectionRow[]>([]);
  const [prefillNotice, setPrefillNotice] = useState<PrefillNoticeFromCorrection | null>(null);

  // Phase 04 Governance state (Revisions, Immutable Audit Trail, Admin Grants)
  const [revisions, setRevisions] = useState<ContentRevisionRow[]>([]);
  const [auditEvents, setAuditEvents] = useState<AuditEventRow[]>([]);
  const [adminGrantCount, setAdminGrantCount] = useState<number>(0);

  const hydrateStageForm = useCallback(
    (code: string, overridesMap: Record<string, RoadmapOverrideRow>) => {
      const base = CRIMINAL_CASE_ROADMAP.find((s) => s.stageCode === code);
      if (!base) return;
      const ov = overridesMap[code];
      setStageTitle(ov?.title || base.title);
      setStageTitlePa(ov?.titlePa || base.titlePa);
      setStageTitleHi(ov?.titleHi || base.titleHi);
      setStageOffice(ov?.officeResponsible || base.officeResponsible);
      setStageStatuteOld(ov?.keyStatuteOld || base.keyStatuteOld);
      setStageStatuteNew(ov?.keyStatuteNew || base.keyStatuteNew);
      setStageRequiredDoc(ov?.requiredDocument || base.requiredDocument);
      setStageNextAction(ov?.nextAction || base.nextAction);
      setStageTip(ov?.practicalTip || base.practicalTip);
    },
    []
  );

  const fetchAdminLists = useCallback(async () => {
    const [jSnap, cSnap, rSnap, courseSnap, revSnap, auditSnap, adminSnap] = await Promise.all([
      getDocs(query(collection(db, 'judgments'), limit(50))),
      getDocs(query(collection(db, 'corrections'), limit(50))),
      getDocs(query(collection(db, 'roadmapStages'), limit(30))),
      getDocs(query(collection(db, 'courses'), limit(30))),
      getDocs(query(collection(db, 'contentRevisions'), limit(50))),
      getDocs(query(collection(db, 'auditEvents'), orderBy('createdAt', 'desc'), limit(60))),
      getDocs(query(collection(db, 'admins'), limit(20))),
    ]);

    const jRows: AdminJudgmentRow[] = [];
    jSnap.forEach((d) => {
      const data = d.data();
      jRows.push({
        id: d.id,
        slug: String(data.slug || d.id),
        caseTitle: String(data.caseTitle || ''),
        citation: String(data.citation || ''),
        courtName: String(data.courtName || ''),
        decisionDate: String(data.decisionDate || ''),
        status:
          data.status === 'draft' || data.status === 'archived'
            ? data.status
            : 'published',
      });
    });

    const cRows: CorrectionRow[] = [];
    cSnap.forEach((d) => {
      const data = d.data();
      cRows.push({
        id: d.id,
        targetType: String(data.targetType || ''),
        targetId: String(data.targetId || ''),
        reportKind: data.reportKind ? String(data.reportKind) : undefined,
        revisionObserved: data.revisionObserved ? String(data.revisionObserved) : undefined,
        issueSummary: String(data.issueSummary || ''),
        suggestedChange: data.suggestedChange ? String(data.suggestedChange) : undefined,
        beforeText: data.beforeText ? String(data.beforeText) : undefined,
        afterText: data.afterText ? String(data.afterText) : undefined,
        affectedNoteOrLesson: data.affectedNoteOrLesson ? String(data.affectedNoteOrLesson) : undefined,
        authoritativeSourceUrl: data.authoritativeSourceUrl
          ? String(data.authoritativeSourceUrl)
          : undefined,
        reviewerNotes: data.reviewerNotes ? String(data.reviewerNotes) : undefined,
        status:
          data.status === 'reviewed' || data.status === 'resolved'
            ? data.status
            : 'open',
      });
    });

    const rMap: Record<string, RoadmapOverrideRow> = {};
    rSnap.forEach((d) => {
      const data = d.data();
      const code = String(data.stageCode || d.id.replace(/^stage-/, ''));
      rMap[code] = {
        id: d.id,
        stageCode: code,
        title: String(data.title || ''),
        titlePa: String(data.titlePa || ''),
        titleHi: String(data.titleHi || ''),
        officeResponsible: String(data.officeResponsible || ''),
        keyStatuteOld: String(data.keyStatuteOld || ''),
        keyStatuteNew: String(data.keyStatuteNew || ''),
        requiredDocument: String(data.requiredDocument || ''),
        nextAction: String(data.nextAction || ''),
        practicalTip: String(data.practicalTip || ''),
        status: data.status === 'draft' ? 'draft' : 'published',
      };
    });

    const courseRows: AdminCourseRow[] = [];
    courseSnap.forEach((d) => {
      const data = d.data();
      courseRows.push({
        id: d.id,
        slug: String(data.slug || d.id),
        moduleNumber: Number(data.moduleNumber ?? 11),
        title: String(data.title || ''),
        subjectTag: String(data.subjectTag || ''),
        status: data.status === 'draft' ? 'draft' : 'published',
      });
    });
    courseRows.sort((a, b) => a.moduleNumber - b.moduleNumber);

    const revRows: ContentRevisionRow[] = [];
    revSnap.forEach((d) => {
      const data = d.data();
      revRows.push({
        id: d.id,
        targetType: (data.targetType as RevisionTargetType) || 'lesson',
        targetId: String(data.targetId || ''),
        versionLabel: String(data.versionLabel || 'v1.0'),
        title: String(data.title || ''),
        changeSummary: String(data.changeSummary || ''),
        authoritativeSourceUrl: data.authoritativeSourceUrl
          ? String(data.authoritativeSourceUrl)
          : undefined,
        reviewNotes: data.reviewNotes ? String(data.reviewNotes) : undefined,
        status: (data.status as RevisionStatus) || 'draft',
        authorUid: String(data.authorUid || ''),
        reviewerUid: data.reviewerUid ? String(data.reviewerUid) : undefined,
        updatedAtLabel: formatFirestoreTimestamp(data.updatedAt),
      });
    });

    const auditRows: AuditEventRow[] = [];
    auditSnap.forEach((d) => {
      const data = d.data();
      auditRows.push({
        id: d.id,
        actorUid: String(data.actorUid || ''),
        actorEmail: String(data.actorEmail || ''),
        action: (data.action as AuditAction) || 'update',
        entityType: (data.entityType as AuditEntityType) || 'judgment',
        entityId: String(data.entityId || ''),
        summary: String(data.summary || ''),
        sourceUrl: data.sourceUrl ? String(data.sourceUrl) : undefined,
        createdAtLabel: formatFirestoreTimestamp(data.createdAt),
      });
    });

    return {
      jRows,
      cRows,
      rMap,
      courseRows,
      revRows,
      auditRows,
      adminCount: adminSnap.size,
    };
  }, []);

  const loadAdminData = useCallback(async () => {
    if (!isOwner) return;
    try {
      const { jRows, cRows, rMap, courseRows, revRows, auditRows, adminCount } =
        await fetchAdminLists();
      setJudgments(jRows);
      setCorrections(cRows);
      setRoadmapOverrides(rMap);
      setCustomCourses(courseRows);
      setRevisions(revRows);
      setAuditEvents(auditRows);
      setAdminGrantCount(adminCount);
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, 'judgments');
    }
  }, [isOwner, fetchAdminLists]);

  useEffect(() => {
    if (!authReady || !isOwner) return;
    let cancelled = false;
    fetchAdminLists()
      .then(({ jRows, cRows, rMap, courseRows, revRows, auditRows, adminCount }) => {
        if (!cancelled) {
          setJudgments(jRows);
          setCorrections(cRows);
          setRoadmapOverrides(rMap);
          setCustomCourses(courseRows);
          setRevisions(revRows);
          setAuditEvents(auditRows);
          setAdminGrantCount(adminCount);
          hydrateStageForm('00', rMap);
        }
      })
      .catch((error) => {
        if (!cancelled) {
          handleFirestoreError(error, OperationType.LIST, 'judgments');
        }
      });
    return () => {
      cancelled = true;
    };
  }, [authReady, isOwner, fetchAdminLists, hydrateStageForm]);

  const handlePublishJudgment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !isOwner) return;
    setFeedback(null);

    const cleanSlug = slugify(`${caseTitle}-${decisionDate || Date.now()}`);
    const statutes = statutesText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
      .slice(0, 10);

    if (
      cleanSlug.length < 3 ||
      caseTitle.trim().length < 3 ||
      citation.trim().length < 3 ||
      bench.trim().length < 2 ||
      decisionDate.trim().length < 4 ||
      statutes.length < 1 ||
      headnote.trim().length < 10 ||
      fullSummary.trim().length < 10
    ) {
      setFeedback(
        'Please complete all required verified fields (Case Title, Citation, Bench, Date, >=1 Statute, Headnote >=10 chars, Full Summary >=10 chars).'
      );
      return;
    }

    setSubmitting(true);
    try {
      const payload: Record<string, unknown> = {
        slug: cleanSlug,
        caseTitle: caseTitle.trim().slice(0, 240),
        citation: citation.trim().slice(0, 160),
        courtName: courtName.trim().slice(0, 160),
        bench: bench.trim().slice(0, 200),
        decisionDate: decisionDate.trim().slice(0, 32),
        statutes,
        headnote: headnote.trim().slice(0, 4000),
        fullSummary: fullSummary.trim().slice(0, 16000),
        status,
        isSample: false,
        authorUid: user.uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      if (headnotePa.trim()) payload.headnotePa = headnotePa.trim().slice(0, 4000);
      if (headnoteHi.trim()) payload.headnoteHi = headnoteHi.trim().slice(0, 4000);
      if (officialSourceUrl.trim())
        payload.officialSourceUrl = officialSourceUrl.trim().slice(0, 600);
      if (pdfUrl.trim()) payload.pdfUrl = pdfUrl.trim().slice(0, 600);

      await commitAtomicAdminWrite(
        user,
        {
          action: status === 'published' ? 'publish' : 'create',
          entityType: 'judgment',
          entityId: cleanSlug,
          summary: `${status === 'published' ? 'Published' : 'Drafted'} judgment "${caseTitle.trim().slice(0, 140)}" (${citation.trim().slice(0, 60)}).`,
          sourceUrl: officialSourceUrl.trim() || undefined,
        },
        (batch) => {
          batch.set(doc(db, 'judgments', cleanSlug), payload);
        }
      );
      setFeedback(`Judgment published cleanly at /judgments/${cleanSlug}`);
      setCaseTitle('');
      setCitation('');
      setBench('');
      setHeadnote('');
      setHeadnotePa('');
      setHeadnoteHi('');
      setFullSummary('');
      setPdfUrl('');
      await loadAdminData();
    } catch (error) {
      setFeedback('Could not publish judgment. Verify Sole-Owner email verification.');
      try {
        handleFirestoreError(error, OperationType.CREATE, `judgments/${cleanSlug}`);
      } catch {
        // Logged
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleUpdateJudgmentStatus = async (
    row: AdminJudgmentRow,
    nextStatus: 'draft' | 'published' | 'archived'
  ) => {
    if (!user || !isOwner) return;
    try {
      await commitAtomicAdminWrite(
        user,
        {
          action:
            nextStatus === 'published'
              ? 'publish'
              : nextStatus === 'archived'
                ? 'archive'
                : 'update',
          entityType: 'judgment',
          entityId: row.id,
          summary: `Changed judgment "${row.caseTitle.slice(0, 140)}" status to ${nextStatus}.`,
        },
        (batch) => {
          batch.update(doc(db, 'judgments', row.id), {
            status: nextStatus,
            updatedAt: serverTimestamp(),
          });
        }
      );
      setJudgments((prev) =>
        prev.map((j) => (j.id === row.id ? { ...j, status: nextStatus } : j))
      );
      setFeedback(`Judgment "${row.caseTitle}" moved to ${nextStatus}.`);
      await loadAdminData();
    } catch (error) {
      setFeedback('Could not update judgment status and audit log.');
      try {
        handleFirestoreError(error, OperationType.UPDATE, `judgments/${row.id}`);
      } catch {
        // Logged
      }
    }
  };

  const handleDeleteJudgment = async (id: string) => {
    if (!user || !isOwner) return;
    const row = judgments.find((j) => j.id === id);
    try {
      await commitAtomicAdminWrite(
        user,
        {
          action: 'delete',
          entityType: 'judgment',
          entityId: id,
          summary: `Deleted judgment record "${row?.caseTitle || id}".`,
        },
        (batch) => {
          batch.delete(doc(db, 'judgments', id));
        }
      );
      setJudgments((prev) => prev.filter((j) => j.id !== id));
      setFeedback(`Deleted judgment record "${row?.caseTitle || id}".`);
      await loadAdminData();
    } catch (error) {
      setFeedback('Could not delete judgment record and audit log.');
      try {
        handleFirestoreError(error, OperationType.DELETE, `judgments/${id}`);
      } catch {
        // Logged
      }
    }
  };

  const handleSaveRoadmapOverride = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !isOwner) return;
    const base = CRIMINAL_CASE_ROADMAP.find((s) => s.stageCode === selectedStageCode);
    if (!base) return;
    if (stageTitle.trim().length < 3 || stageOffice.trim().length < 2) {
      setFeedback('Stage title (>=3 chars) and Responsible Office (>=2 chars) are required.');
      return;
    }
    setSubmitting(true);
    setFeedback(null);
    const docId = `stage-${base.stageCode}`;
    const alreadyExists = Boolean(roadmapOverrides[base.stageCode]);
    const mutableFields = {
      stageCode: base.stageCode,
      orderIndex: base.orderIndex,
      title: stageTitle.trim().slice(0, 200),
      titlePa: (stageTitlePa.trim() || base.titlePa).slice(0, 220),
      titleHi: (stageTitleHi.trim() || base.titleHi).slice(0, 220),
      officeResponsible: stageOffice.trim().slice(0, 300),
      keyStatuteOld: (stageStatuteOld.trim() || base.keyStatuteOld).slice(0, 300),
      keyStatuteNew: (stageStatuteNew.trim() || base.keyStatuteNew).slice(0, 300),
      requiredDocument: (stageRequiredDoc.trim() || base.requiredDocument).slice(0, 400),
      nextAction: (stageNextAction.trim() || base.nextAction).slice(0, 400),
      practicalTip: (stageTip.trim() || base.practicalTip).slice(0, 1000),
      status: 'published' as const,
      updatedAt: serverTimestamp(),
    };

    try {
      await commitAtomicAdminWrite(
        user,
        {
          action: alreadyExists ? 'update' : 'create',
          entityType: 'roadmapStage',
          entityId: docId,
          summary: `${alreadyExists ? 'Updated' : 'Published'} roadmap override for Stage ${base.stageCode}: ${mutableFields.title}.`,
        },
        (batch) => {
          if (alreadyExists) {
            batch.update(doc(db, 'roadmapStages', docId), mutableFields);
          } else {
            batch.set(doc(db, 'roadmapStages', docId), {
              ...mutableFields,
              authorUid: user.uid,
              createdAt: serverTimestamp(),
            });
          }
        }
      );
      setFeedback(`Updated Roadmap Stage ${base.stageCode} live in Firestore.`);
      await loadAdminData();
    } catch (error) {
      setFeedback('Failed to update roadmap stage and audit log.');
      try {
        handleFirestoreError(
          error,
          alreadyExists ? OperationType.UPDATE : OperationType.CREATE,
          `roadmapStages/${docId}`
        );
      } catch {
        // Logged
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleRevertRoadmapStage = async () => {
    if (!user || !isOwner) return;
    const base = CRIMINAL_CASE_ROADMAP.find((s) => s.stageCode === selectedStageCode);
    if (!base || !roadmapOverrides[base.stageCode]) return;
    setSubmitting(true);
    setFeedback(null);
    const docId = `stage-${base.stageCode}`;
    try {
      await commitAtomicAdminWrite(
        user,
        {
          action: 'revert',
          entityType: 'roadmapStage',
          entityId: docId,
          summary: `Reverted Roadmap Stage ${base.stageCode} to canonical default.`,
        },
        (batch) => {
          batch.delete(doc(db, 'roadmapStages', docId));
        }
      );
      const nextOverrides = { ...roadmapOverrides };
      delete nextOverrides[base.stageCode];
      setRoadmapOverrides(nextOverrides);
      hydrateStageForm(base.stageCode, nextOverrides);
      setFeedback(`Reverted Roadmap Stage ${base.stageCode} to canonical default.`);
      await loadAdminData();
    } catch (error) {
      setFeedback('Failed to revert roadmap override and record audit event.');
      try {
        handleFirestoreError(error, OperationType.DELETE, `roadmapStages/${docId}`);
      } catch {
        // Logged
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handlePublishCourse = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !isOwner) return;
    setFeedback(null);

    const parsedNum = Number.parseInt(courseModuleNum, 10);
    const cleanSlug = slugify(courseTitle);
    if (
      Number.isNaN(parsedNum) ||
      parsedNum < 0 ||
      parsedNum > 20 ||
      cleanSlug.length < 3 ||
      courseTitle.trim().length < 3 ||
      courseSubjectTag.trim().length < 2 ||
      courseSummary.trim().length < 10
    ) {
      setFeedback(
        'Complete all required fields: Module Number (0–20), Title (>=3 chars), Subject Tag (>=2 chars), and Summary (>=10 chars).'
      );
      return;
    }

    const docId = `course-m${String(parsedNum).padStart(2, '0')}-${cleanSlug.slice(0, 40)}`;
    setSubmitting(true);
    try {
      const payload: Record<string, unknown> = {
        slug: cleanSlug,
        moduleNumber: parsedNum,
        title: courseTitle.trim().slice(0, 200),
        subjectTag: courseSubjectTag.trim().slice(0, 100),
        summary: courseSummary.trim().slice(0, 2000),
        status: courseStatus,
        orderIndex: parsedNum,
        authorUid: user.uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      if (courseTitlePa.trim()) payload.titlePa = courseTitlePa.trim().slice(0, 240);
      if (courseTitleHi.trim()) payload.titleHi = courseTitleHi.trim().slice(0, 240);
      if (courseJurisdiction.trim())
        payload.jurisdictionFocus = courseJurisdiction.trim().slice(0, 160);

      await commitAtomicAdminWrite(
        user,
        {
          action: courseStatus === 'published' ? 'publish' : 'create',
          entityType: 'course',
          entityId: docId,
          summary: `${courseStatus === 'published' ? 'Published' : 'Drafted'} supplemental module ${parsedNum}: ${courseTitle.trim().slice(0, 140)}.`,
        },
        (batch) => {
          batch.set(doc(db, 'courses', docId), payload);
        }
      );
      setFeedback(`Published supplemental module "${courseTitle.trim()}" to Firestore.`);
      setCourseTitle('');
      setCourseTitlePa('');
      setCourseTitleHi('');
      setCourseSummary('');
      await loadAdminData();
    } catch (error) {
      setFeedback('Could not save module. Verify Sole-Owner permissions.');
      try {
        handleFirestoreError(error, OperationType.CREATE, `courses/${docId}`);
      } catch {
        // Logged
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteCustomCourse = async (id: string) => {
    if (!user || !isOwner) return;
    const row = customCourses.find((c) => c.id === id);
    try {
      await commitAtomicAdminWrite(
        user,
        {
          action: 'delete',
          entityType: 'course',
          entityId: id,
          summary: `Deleted Firestore course record "${row?.title || id}".`,
        },
        (batch) => {
          batch.delete(doc(db, 'courses', id));
        }
      );
      setCustomCourses((prev) => prev.filter((c) => c.id !== id));
      setFeedback(`Deleted Firestore course record "${row?.title || id}".`);
      await loadAdminData();
    } catch (error) {
      setFeedback('Could not delete module and record audit trail.');
      try {
        handleFirestoreError(error, OperationType.DELETE, `courses/${id}`);
      } catch {
        // Logged
      }
    }
  };

  const handleResolveCorrection = async (id: string, nextStatus: 'reviewed' | 'resolved') => {
    if (!user || !isOwner) return;
    const row = corrections.find((c) => c.id === id);
    try {
      await commitAtomicAdminWrite(
        user,
        {
          action: nextStatus === 'resolved' ? 'resolve' : 'update',
          entityType: 'correction',
          entityId: id,
          summary: `Marked correction report (${row?.targetType || 'item'}/${row?.targetId || id}) as ${nextStatus}.`,
          sourceUrl: row?.authoritativeSourceUrl,
        },
        (batch) => {
          batch.update(doc(db, 'corrections', id), {
            status: nextStatus,
            updatedAt: serverTimestamp(),
          });
        }
      );
      setCorrections((prev) =>
        prev.map((c) => (c.id === id ? { ...c, status: nextStatus } : c))
      );
      setFeedback(`Marked correction report as ${nextStatus}.`);
      await loadAdminData();
    } catch (error) {
      setFeedback('Could not update correction status and audit log.');
      try {
        handleFirestoreError(error, OperationType.UPDATE, `corrections/${id}`);
      } catch {
        // Logged
      }
    }
  };

  if (!authReady) {
    return (
      <div className="mx-auto max-w-[1100px] px-4 sm:px-6 py-16">
        <div className="h-48 border border-[var(--border-hairline)] bg-[var(--bg-surface)] animate-pulse" />
      </div>
    );
  }

  if (!user || !isOwner) {
    return (
      <div className="mx-auto max-w-[760px] px-4 sm:px-6 py-20 text-center">
        <ShieldCheck className="w-10 h-10 mx-auto text-[var(--accent-burgundy)] mb-3" />
        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-burgundy)] mb-2">
          Sole-Owner Administration Studio (M09 / M21)
        </p>
        <h1 className="font-display text-4xl font-semibold text-[var(--ink-primary)]">
          Authorized Owner Sign-In Required
        </h1>
        <p className="text-sm text-[var(--ink-secondary)] mt-3 max-w-lg mx-auto">
          Publication, editing, roadmap management, and source correction approvals are strictly restricted to the verified Sole Owner ({SOLE_OWNER_EMAIL}) and enforced by Firestore Security Rules. Public users cannot self-register as administrators.
        </p>
        {!user ? (
          <button
            type="button"
            onClick={() => void signIn()}
            className="mt-6 px-6 py-3 text-sm font-medium bg-[var(--accent-burgundy)] text-white hover:bg-[var(--accent-burgundy-hover)]"
          >
            Sign In with Owner Google Account
          </button>
        ) : (
          <p className="mt-5 text-xs font-mono-legal text-[var(--ink-muted)]">
            Currently signed in as {user.email} (Standard Learner Access — Read-Only on Published Content)
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1240px] px-4 sm:px-6 py-12">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[var(--border-hairline)]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-burgundy)] mb-2">
            Sole-Owner Administration Studio · M09 Governance
          </p>
          <h1 className="font-display text-4xl font-semibold text-[var(--ink-primary)]">
            Criminal Law Practice Academy Editorial Control
          </h1>
          <p className="text-sm text-[var(--ink-muted)] mt-1">
            Verified Sole Owner: {user.email} · Dedicated CLPA Firestore Database
          </p>
          <OwnerPlan key={user.uid} user={user}/>
          <AdvancedReview key={user.uid+"-advanced"}/>
        </div>

        <div className="flex flex-wrap gap-1 p-1 border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
          {(
            [
              { id: 'judgments', label: 'Daily Judgments' },
              { id: 'daily-intake', label: 'Daily Intake (P08)' },
              { id: 'precedents', label: 'Precedents (P07)' },
              { id: 'sources', label: 'Source Registry' },
              { id: 'roadmap', label: 'Roadmap (00–17)' },
              { id: 'curriculum', label: `Curriculum (${ACADEMY_COURSES.length}+${customCourses.length})` },
              { id: 'lessons', label: 'Lessons' },
              { id: 'revisions', label: `Revisions (${revisions.length})` },
              { id: 'corrections', label: `Corrections (${corrections.length})` },
              { id: 'locality', label: 'Locality Facts' },
              { id: 'audit', label: `Audit Log (${auditEvents.length})` },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              suppressHydrationWarning
              onClick={() => {
                setActiveTab(t.id);
                setFeedback(null);
              }}
              className={`px-3 py-2 text-xs font-medium whitespace-nowrap ${
                activeTab === t.id
                  ? 'bg-[var(--accent-burgundy)] text-white'
                  : 'text-[var(--ink-secondary)]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {feedback && (
        <div className="mt-6 p-4 border border-[var(--accent-navy)] bg-[var(--bg-surface)] text-sm text-[var(--ink-primary)]">
          {feedback}
        </div>
      )}

      {/* TAB 1: PUBLISH & MANAGE JUDGMENTS */}
      {activeTab === 'judgments' && (
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <form
            suppressHydrationWarning
            onSubmit={handlePublishJudgment}
            className="lg:col-span-7 border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 space-y-4"
          >
            <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
              Publish Verified Daily Judgment
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
                  Case Title *
                </label>
                <input
                  type="text"
                  required
                  value={caseTitle}
                  onChange={(e) => setCaseTitle(e.target.value)}
                  placeholder="Exact verified party title from court order"
                  className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
                  Neutral / Reporter Citation *
                </label>
                <input
                  type="text"
                  required
                  value={citation}
                  onChange={(e) => setCitation(e.target.value)}
                  placeholder="e.g., 2025:PHHC:000000"
                  className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
                  Date of Decision (YYYY-MM-DD) *
                </label>
                <input
                  type="date"
                  required
                  value={decisionDate}
                  onChange={(e) => setDecisionDate(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
                  Court Name *
                </label>
                <input
                  type="text"
                  required
                  value={courtName}
                  onChange={(e) => setCourtName(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
                  Bench / Coram *
                </label>
                <input
                  type="text"
                  required
                  value={bench}
                  onChange={(e) => setBench(e.target.value)}
                  placeholder="Hon'ble Justice..."
                  className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
                  Key Statutes &amp; Sections (comma-separated, max 10) *
                </label>
                <input
                  type="text"
                  required
                  value={statutesText}
                  onChange={(e) => setStatutesText(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
                  Concise Ratio Decidendi / Headnote (English) *
                </label>
                <textarea
                  rows={3}
                  required
                  value={headnote}
                  onChange={(e) => setHeadnote(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
                  Punjabi Gurmukhi Headnote (Optional)
                </label>
                <textarea
                  rows={2}
                  value={headnotePa}
                  onChange={(e) => setHeadnotePa(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
                  Hindi Devanagari Headnote (Optional)
                </label>
                <textarea
                  rows={2}
                  value={headnoteHi}
                  onChange={(e) => setHeadnoteHi(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
                  Full Case Summary &amp; Practical Trial Impact *
                </label>
                <textarea
                  rows={4}
                  required
                  value={fullSummary}
                  onChange={(e) => setFullSummary(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
                  Official Court Portal URL
                </label>
                <input
                  type="url"
                  value={officialSourceUrl}
                  onChange={(e) => setOfficialSourceUrl(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
                  Judgment PDF URL (Optional)
                </label>
                <input
                  type="url"
                  value={pdfUrl}
                  onChange={(e) => setPdfUrl(e.target.value)}
                  placeholder="https://..."
                  className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
                  Publication Status
                </label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as 'draft' | 'published')}
                  className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
                >
                  <option value="published">Published (Visible to Public)</option>
                  <option value="draft">Draft (Owner-Only Preview)</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-[var(--accent-burgundy)] text-white hover:bg-[var(--accent-burgundy-hover)]"
            >
              <Plus className="w-4 h-4" />
              <span>{submitting ? 'Publishing...' : 'Save Judgment Record'}</span>
            </button>
          </form>

          <div className="lg:col-span-5 border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
            <h2 className="font-display text-xl font-semibold text-[var(--ink-primary)] mb-4">
              Firestore Published &amp; Draft Judgments ({judgments.length})
            </h2>
            {judgments.length === 0 ? (
              <p className="text-sm text-[var(--ink-muted)]">
                No owner-published judgments in Firestore yet. Publish your first verified judgment on the left.
              </p>
            ) : (
              <ul className="divide-y divide-[var(--border-hairline)]">
                {judgments.map((j) => (
                  <li key={j.id} className="py-3 space-y-2">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-xs font-mono-legal text-[var(--accent-burgundy)]">
                          {j.status.toUpperCase()} · {j.decisionDate} · {j.citation}
                        </p>
                        <p className="text-sm font-semibold text-[var(--ink-primary)] truncate">
                          {j.caseTitle}
                        </p>
                        <p className="text-xs text-[var(--ink-muted)] truncate">{j.courtName}</p>
                      </div>
                      <button
                        type="button"
                        aria-label={`Delete ${j.caseTitle}`}
                        onClick={() => void handleDeleteJudgment(j.id)}
                        className="p-1.5 text-[var(--ink-muted)] hover:text-[var(--accent-burgundy)] shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5">
                      {j.status !== 'published' && (
                        <button
                          type="button"
                          onClick={() => void handleUpdateJudgmentStatus(j, 'published')}
                          className="px-2 py-1 text-[11px] font-medium bg-[var(--accent-navy)] text-white"
                        >
                          Publish
                        </button>
                      )}
                      {j.status !== 'draft' && (
                        <button
                          type="button"
                          onClick={() => void handleUpdateJudgmentStatus(j, 'draft')}
                          className="px-2 py-1 text-[11px] font-medium border border-[var(--border-hairline)] text-[var(--ink-secondary)]"
                        >
                          Move to Draft
                        </button>
                      )}
                      {j.status !== 'archived' && (
                        <button
                          type="button"
                          onClick={() => void handleUpdateJudgmentStatus(j, 'archived')}
                          className="px-2 py-1 text-[11px] font-medium border border-[var(--border-hairline)] text-[var(--ink-muted)]"
                        >
                          Archive
                        </button>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: EDIT CRIMINAL CASE ROADMAP (00-17) — PHASE 03 FULL TRILINGUAL EDITOR */}
      {activeTab === 'roadmap' && (
        <form
          suppressHydrationWarning
          onSubmit={handleSaveRoadmapOverride}
          className="mt-8 max-w-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 space-y-4"
        >
          <div className="flex flex-wrap items-start justify-between gap-4 pb-3 border-b border-[var(--border-hairline)]">
            <div>
              <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
                Customize Criminal Case Lifecycle Stage (M06 · Phase 03)
              </h2>
              <p className="text-xs text-[var(--ink-muted)] mt-1">
                {roadmapOverrides[selectedStageCode]
                  ? `Stage ${selectedStageCode} currently has a live Firestore override published.`
                  : `Stage ${selectedStageCode} is currently serving the canonical default.`}
              </p>
            </div>
            {roadmapOverrides[selectedStageCode] && (
              <button
                type="button"
                suppressHydrationWarning
                disabled={submitting}
                onClick={() => void handleRevertRoadmapStage()}
                className="px-3 py-1.5 text-xs font-medium border border-[var(--border-hairline)] text-[var(--ink-secondary)] hover:border-[var(--accent-burgundy)] hover:text-[var(--accent-burgundy)]"
              >
                Revert to Canonical Default
              </button>
            )}
          </div>

          <div>
            <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
              Select Stage (00–17)
            </label>
            <select
              suppressHydrationWarning
              value={selectedStageCode}
              onChange={(e) => {
                const code = e.target.value;
                setSelectedStageCode(code);
                hydrateStageForm(code, roadmapOverrides);
              }}
              className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
            >
              {CRIMINAL_CASE_ROADMAP.map((s) => (
                <option key={s.stageCode} value={s.stageCode}>
                  Stage {s.stageCode}: {s.title}
                  {roadmapOverrides[s.stageCode] ? ' [Override Active]' : ''}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
                Stage Title (English) *
              </label>
              <input
                type="text"
                required
                maxLength={200}
                value={stageTitle}
                onChange={(e) => setStageTitle(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
                Punjabi Gurmukhi Title (ਪੰਜਾਬੀ)
              </label>
              <input
                type="text"
                maxLength={220}
                value={stageTitlePa}
                onChange={(e) => setStageTitlePa(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
                Hindi Devanagari Title (हिन्दी)
              </label>
              <input
                type="text"
                maxLength={220}
                value={stageTitleHi}
                onChange={(e) => setStageTitleHi(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
                Responsible Punjab Office *
              </label>
              <input
                type="text"
                required
                maxLength={300}
                value={stageOffice}
                onChange={(e) => setStageOffice(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
                Old Law Reference (Pre-01.07.2024)
              </label>
              <input
                type="text"
                maxLength={300}
                value={stageStatuteOld}
                onChange={(e) => setStageStatuteOld(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
                New Law Reference (BNS / BNSS / BSA 2023)
              </label>
              <input
                type="text"
                maxLength={300}
                value={stageStatuteNew}
                onChange={(e) => setStageStatuteNew(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
                Required Document(s)
              </label>
              <input
                type="text"
                maxLength={400}
                value={stageRequiredDoc}
                onChange={(e) => setStageRequiredDoc(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
                Next Procedural Action
              </label>
              <input
                type="text"
                maxLength={400}
                value={stageNextAction}
                onChange={(e) => setStageNextAction(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
                Punjab Chamber Practice Tip
              </label>
              <textarea
                rows={4}
                maxLength={1000}
                value={stageTip}
                onChange={(e) => setStageTip(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
              />
            </div>
          </div>

          <button
            type="submit"
            suppressHydrationWarning
            disabled={submitting}
            className="px-5 py-2.5 text-sm font-medium bg-[var(--accent-navy)] text-white"
          >
            {submitting ? 'Saving Stage...' : 'Publish Stage Update'}
          </button>
        </form>
      )}

      {/* TAB 3: CANONICAL CURRICULUM & SUPPLEMENTAL MODULES (PHASE 03) */}
      {activeTab === 'curriculum' && (
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <form
            suppressHydrationWarning
            onSubmit={handlePublishCourse}
            className="lg:col-span-6 border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 space-y-4"
          >
            <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
              Publish Supplemental Practice Module
            </h2>
            <p className="text-xs text-[var(--ink-muted)]">
              Canonical Modules 00–10 are active in code. Use this form to add supplemental Sole-Owner modules in Firestore (/courses).
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
                  Module Number (0–20) *
                </label>
                <input
                  type="number"
                  min={0}
                  max={20}
                  required
                  value={courseModuleNum}
                  onChange={(e) => setCourseModuleNum(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
                  Publication Status
                </label>
                <select
                  value={courseStatus}
                  onChange={(e) => setCourseStatus(e.target.value as 'draft' | 'published')}
                  className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
                >
                  <option value="published">Published (Visible in /courses)</option>
                  <option value="draft">Draft (Owner-Only)</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
                  Module Title (English) *
                </label>
                <input
                  type="text"
                  required
                  maxLength={200}
                  value={courseTitle}
                  onChange={(e) => setCourseTitle(e.target.value)}
                  placeholder="e.g., Module 11: Juvenile Justice Board Practice in Punjab"
                  className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
                  Punjabi Gurmukhi Title (Optional)
                </label>
                <input
                  type="text"
                  maxLength={240}
                  value={courseTitlePa}
                  onChange={(e) => setCourseTitlePa(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
                  Hindi Devanagari Title (Optional)
                </label>
                <input
                  type="text"
                  maxLength={240}
                  value={courseTitleHi}
                  onChange={(e) => setCourseTitleHi(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
                  Subject Tag *
                </label>
                <input
                  type="text"
                  required
                  maxLength={100}
                  value={courseSubjectTag}
                  onChange={(e) => setCourseSubjectTag(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
                  Jurisdiction Focus
                </label>
                <input
                  type="text"
                  maxLength={160}
                  value={courseJurisdiction}
                  onChange={(e) => setCourseJurisdiction(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
                  Module Summary *
                </label>
                <textarea
                  rows={3}
                  required
                  maxLength={2000}
                  value={courseSummary}
                  onChange={(e) => setCourseSummary(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
                />
              </div>
            </div>

            <button
              type="submit"
              suppressHydrationWarning
              disabled={submitting}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-[var(--accent-burgundy)] text-white hover:bg-[var(--accent-burgundy-hover)]"
            >
              <Plus className="w-4 h-4" />
              <span>{submitting ? 'Publishing...' : 'Publish Module to Firestore'}</span>
            </button>
          </form>

          <div className="lg:col-span-6 space-y-6">
            <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
              <h2 className="font-display text-xl font-semibold text-[var(--ink-primary)] mb-3">
                Active Canonical Modules ({ACADEMY_COURSES.length})
              </h2>
              <ul className="divide-y divide-[var(--border-hairline)] text-xs">
                {ACADEMY_COURSES.map((c) => (
                  <li key={c.id} className="py-2.5 flex items-center justify-between gap-3">
                    <span className="text-[var(--ink-primary)] font-medium truncate">
                      Mod {String(c.moduleNumber).padStart(2, '0')}: {c.title}
                    </span>
                    <span className="font-mono-legal text-[var(--ink-muted)] shrink-0">
                      {c.lessons.length} ch.
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
              <h2 className="font-display text-xl font-semibold text-[var(--ink-primary)] mb-3">
                Firestore Supplemental Modules ({customCourses.length})
              </h2>
              {customCourses.length === 0 ? (
                <p className="text-xs text-[var(--ink-muted)]">
                  No custom Firestore modules published yet.
                </p>
              ) : (
                <ul className="divide-y divide-[var(--border-hairline)]">
                  {customCourses.map((c) => (
                    <li key={c.id} className="py-3 flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-xs font-mono-legal text-[var(--accent-burgundy)]">
                          {c.status.toUpperCase()} · MOD {String(c.moduleNumber).padStart(2, '0')} · {c.subjectTag}
                        </p>
                        <p className="text-sm font-semibold text-[var(--ink-primary)] truncate">
                          {c.title}
                        </p>
                      </div>
                      <button
                        type="button"
                        suppressHydrationWarning
                        aria-label={`Delete ${c.title}`}
                        onClick={() => void handleDeleteCustomCourse(c.id)}
                        className="p-1.5 text-[var(--ink-muted)] hover:text-[var(--accent-burgundy)] shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: LESSON-LEVEL TRILINGUAL AUTHORING (PHASE 04) */}
      {activeTab === 'lessons' && (
        <LessonAuthoringPanel
          user={user}
          customCourses={customCourses}
          onFeedback={setFeedback}
          onAuditRecorded={loadAdminData}
        />
      )}

      {/* TAB 5: CONTENT REVISION & EDITORIAL APPROVAL GOVERNANCE (PHASE 04) */}
      {activeTab === 'revisions' && (
        <RevisionGovernancePanel
          user={user}
          revisions={revisions}
          onRefresh={loadAdminData}
          onFeedback={setFeedback}
        />
      )}

      {/* TAB: PHASE 08 OFFICIAL COURT INTAKE GOVERNANCE */}
      {activeTab === 'daily-intake' && (
        <DailyIntakePanel
          actorUid={user.uid}
          actorEmail={user.email || SOLE_OWNER_EMAIL}
          onAuditRecorded={loadAdminData}
        />
      )}

      {/* TAB: PHASE 07 PRECEDENT LIBRARY, PINPOINT REPAIR & STUDY NOTICES */}
      {activeTab === 'precedents' && (
        <div className="mt-8">
          <PrecedentGovernancePanel
            key={prefillNotice ? `${prefillNotice.targetType}-${prefillNotice.targetId}` : 'default'}
            actorUid={user.uid}
            actorEmail={user.email || SOLE_OWNER_EMAIL}
            prefillNotice={prefillNotice}
            onClearPrefill={() => setPrefillNotice(null)}
            onAuditRecorded={loadAdminData}
          />
        </div>
      )}

      {/* TAB: PHASE 07 OFFICIAL SOURCE REGISTRY */}
      {activeTab === 'sources' && (
        <div className="mt-8">
          <SourceRegistryPanel
            actorUid={user.uid}
            actorEmail={user.email || SOLE_OWNER_EMAIL}
            onAuditRecorded={loadAdminData}
          />
        </div>
      )}

      {/* TAB 6: CORRECTION REPORTS QUEUE (M11 / P07.14-P07.17) */}
      {activeTab === 'corrections' && (
        <div className="mt-8 border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
          <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)] mb-4">
            Learner Verification, Error &amp; Local Variation Reports (M11 · P07)
          </h2>
          {corrections.length === 0 ? (
            <p className="text-sm text-[var(--ink-muted)]">
              No pending correction reports.
            </p>
          ) : (
            <div className="divide-y divide-[var(--border-hairline)]">
              {corrections.map((c) => (
                <div
                  key={c.id}
                  className="py-4 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
                >
                  <div className="space-y-1.5">
                    <p className="text-xs font-mono-legal text-[var(--accent-burgundy)]">
                      {c.status.toUpperCase()} · {c.targetType} / {c.targetId}
                      {c.reportKind ? ` · ${c.reportKind}` : ''}
                      {c.revisionObserved ? ` · Rev ${c.revisionObserved}` : ''}
                    </p>
                    <p className="text-sm text-[var(--ink-primary)]">{c.issueSummary}</p>
                    {(c.beforeText || c.afterText) && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs pt-1">
                        {c.beforeText && (
                          <p className="p-2 border border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
                            <strong>Before:</strong> {c.beforeText}
                          </p>
                        )}
                        {c.afterText && (
                          <p className="p-2 border border-[var(--accent-navy)] bg-[var(--bg-canvas)]">
                            <strong>After:</strong> {c.afterText}
                          </p>
                        )}
                      </div>
                    )}
                    {c.affectedNoteOrLesson && (
                      <p className="text-xs text-[var(--ink-secondary)]">
                        Affected item: {c.affectedNoteOrLesson}
                      </p>
                    )}
                    {c.suggestedChange && (
                      <p className="text-xs text-[var(--ink-secondary)]">
                        Evidence: {c.suggestedChange}
                      </p>
                    )}
                    {c.authoritativeSourceUrl && (
                      <p className="text-xs text-[var(--ink-muted)] break-all">
                        Source: {c.authoritativeSourceUrl}
                      </p>
                    )}
                  </div>
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        const targetType =
                          c.targetType === 'judgment' ||
                          c.targetType === 'lesson' ||
                          c.targetType === 'statute'
                            ? c.targetType
                            : c.targetType === 'source'
                              ? 'sourceRegistry'
                              : 'precedent';
                        setPrefillNotice({
                          targetType,
                          targetId: c.targetId,
                          targetTitle: `${c.targetType}: ${c.targetId}`,
                          summary: c.issueSummary,
                          beforeText: c.beforeText,
                          afterText: c.afterText,
                          affectedLessons: c.affectedNoteOrLesson,
                        });
                        setActiveTab('precedents');
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-[var(--accent-burgundy)] text-[var(--accent-burgundy)]"
                    >
                      <span>Draft Study Notice</span>
                    </button>
                    {c.status === 'open' && (
                      <button
                        type="button"
                        onClick={() => void handleResolveCorrection(c.id, 'reviewed')}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-[var(--border-hairline)] text-[var(--ink-secondary)]"
                      >
                        <span>Mark Reviewed</span>
                      </button>
                    )}
                    {c.status !== 'resolved' && (
                      <button
                        type="button"
                        onClick={() => void handleResolveCorrection(c.id, 'resolved')}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[var(--accent-navy)] text-white"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Mark Resolved</span>
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 7: LOCALITY FACT SINGLE-ITEM WITHDRAWAL GOVERNANCE (PHASE 06 / P06.05) */}
      {activeTab === 'locality' && (
        <div className="mt-8">
          <LocalityGovernancePanel
            actorUid={user.uid}
            actorEmail={user.email || SOLE_OWNER_EMAIL}
            onAuditRecorded={loadAdminData}
          />
        </div>
      )}

      {/* TAB 8: IMMUTABLE OWNER AUDIT LOG (PHASE 04) */}
      {activeTab === 'audit' && (
        <AuditLogPanel events={auditEvents} adminGrantCount={adminGrantCount} />
      )}
    </div>
  );
}
