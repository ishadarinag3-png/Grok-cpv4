'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  collection,
  doc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  where,
} from 'firebase/firestore';
import {
  Scale,
  Search,
  ExternalLink,
  BookMarked,
  ArrowLeftRight,
  ShieldAlert,
  Database,
  Bell,
  Check,
  FileWarning,
  Eye,
} from 'lucide-react';
import { db, handleFirestoreError, OperationType } from '@/lib/firebase';
import { useAcademy } from '@/components/AcademyProvider';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { ReportErrorPanel } from '@/components/phase07/ReportErrorPanel';
import {
  COLLECTION_TAG_LABELS,
  CONTENT_CLASSIFICATION_LABELS,
  INITIAL_SOURCE_REGISTRY,
  REVIEWED_BINDING_LABELS,
  SAMPLE_PRECEDENT_RECORDS,
  SAMPLE_STUDY_CHANGE_NOTICES,
  SPEAKER_ROLE_LABELS,
  comparePrecedents,
  filterApprovedStudyNotices,
  filterPublicPrecedents,
  inspectSentencePinpoint,
  isDiscoveryIndexOnly,
  type PrecedentCollectionTag,
  type PrecedentPinpoint,
  type PrecedentRecord,
  type SourceRegistryEntry,
  type StudyChangeNotice,
} from '@/lib/phase07/precedent-data';
import { sanitizeFirestoreId } from '@/lib/governance';

type PrecedentsTab = 'library' | 'compare' | 'sources' | 'changes';

function isSafeHttpUrl(raw?: string): string | null {
  if (!raw) return null;
  try {
    const u = new URL(raw);
    return u.protocol === 'https:' || u.protocol === 'http:' ? u.toString() : null;
  } catch {
    return null;
  }
}

function mapFirestorePrecedent(id: string, d: Record<string, unknown>): PrecedentRecord {
  const rawPinpoints = Array.isArray(d.pinpoints) ? d.pinpoints : [];
  const pinpoints: PrecedentPinpoint[] = rawPinpoints
    .filter((item): item is Record<string, unknown> => typeof item === 'object' && item !== null)
    .map((p, idx) => ({
      id: String(p.id || `pin-${idx + 1}`),
      paragraphRef: String(p.paragraphRef || `Para ${idx + 1}`),
      proposition: String(p.proposition || ''),
      quoteOrSummary: String(p.quoteOrSummary || ''),
      speakerRole:
        p.speakerRole === 'counsel_submission' ||
        p.speakerRole === 'quoted_precedent' ||
        p.speakerRole === 'final_direction'
          ? p.speakerRole
          : 'court_reasoning',
      contentClassification:
        p.contentClassification === 'quotation' ||
        p.contentClassification === 'paraphrase' ||
        p.contentClassification === 'commentary' ||
        p.contentClassification === 'local_practice'
          ? p.contentClassification
          : 'fictional_illustration',
      statutoryProvision: String(p.statutoryProvision || 'Criminal Statutory Matrix'),
      sourceVersionNote: String(p.sourceVersionNote || 'Verified Revision'),
    }));

  return {
    precedentId: String(d.precedentId || id),
    slug: String(d.slug || id),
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
    pinpoints:
      pinpoints.length > 0
        ? pinpoints
        : [
            {
              id: 'pin-default',
              paragraphRef: 'Para 1',
              proposition: String(d.ratio || 'Verified legal holding.'),
              quoteOrSummary: String(d.ratio || ''),
              speakerRole: 'court_reasoning',
              contentClassification: 'paraphrase',
              statutoryProvision: 'Criminal Procedure',
              sourceVersionNote: String(d.revisionLabel || 'v1.0'),
            },
          ],
    subsequentTreatment: String(d.subsequentTreatment || ''),
    reviewedBindingStatus:
      d.reviewedBindingStatus === 'binding_reviewed' ||
      d.reviewedBindingStatus === 'distinguished' ||
      d.reviewedBindingStatus === 'doubted_pending_review' ||
      d.reviewedBindingStatus === 'overruled_reviewed' ||
      d.reviewedBindingStatus === 'persuasive_hc'
        ? d.reviewedBindingStatus
        : 'sample_preview_unverified',
    punjabRelevance: String(d.punjabRelevance || ''),
    officialUrl: d.officialUrl ? String(d.officialUrl) : undefined,
    pdfUrl: d.pdfUrl ? String(d.pdfUrl) : undefined,
    unavailableFields: Array.isArray(d.unavailableFields) ? d.unavailableFields.map(String) : [],
    redactedOrConfidential: Boolean(d.redactedOrConfidential),
    redactionNotice: d.redactionNotice ? String(d.redactionNotice) : undefined,
    collectionTag:
      d.collectionTag === 'constitution_bench' ||
      d.collectionTag === 'punjab_haryana_hc' ||
      d.collectionTag === 'recent_order' ||
      d.collectionTag === 'subject_collection'
        ? d.collectionTag
        : 'supreme_court_landmark',
    revisionLabel: String(d.revisionLabel || 'v1.0'),
    reviewState:
      d.reviewState === 'draft' || d.reviewState === 'in_review' || d.reviewState === 'withdrawn'
        ? d.reviewState
        : 'approved',
    withdrawalReason: d.withdrawalReason ? String(d.withdrawalReason) : undefined,
    isSample: Boolean(d.isSample),
    authorUid: d.authorUid ? String(d.authorUid) : undefined,
    reviewerUid: d.reviewerUid ? String(d.reviewerUid) : undefined,
  };
}

export function PrecedentLibraryClient() {
  const { user, signIn } = useAcademy();
  const [activeTab, setActiveTab] = useState<PrecedentsTab>('library');
  const [precedents, setPrecedents] = useState<PrecedentRecord[]>(SAMPLE_PRECEDENT_RECORDS);
  const [sources, setSources] = useState<SourceRegistryEntry[]>(INITIAL_SOURCE_REGISTRY);
  const [notices, setNotices] = useState<StudyChangeNotice[]>(() =>
    filterApprovedStudyNotices(SAMPLE_STUDY_CHANGE_NOTICES)
  );

  // Filters
  const [searchTerm, setSearchTerm] = useState('');
  const [collectionFilter, setCollectionFilter] = useState<'all' | PrecedentCollectionTag>('all');
  const [showWithdrawn, setShowWithdrawn] = useState(false);
  const [sourceClassFilter, setSourceClassFilter] = useState<'all' | 'primary_official' | 'discovery_index'>('all');

  // Selected Precedent & Pinpoint Inspector
  const [selectedId, setSelectedId] = useState<string>(SAMPLE_PRECEDENT_RECORDS[0].precedentId);
  const [selectedPinpointId, setSelectedPinpointId] = useState<string>(
    SAMPLE_PRECEDENT_RECORDS[0].pinpoints[0].id
  );

  // Comparison selections
  const [compareLeftId, setCompareLeftId] = useState<string>(SAMPLE_PRECEDENT_RECORDS[0].precedentId);
  const [compareRightId, setCompareRightId] = useState<string>(SAMPLE_PRECEDENT_RECORDS[1].precedentId);

  // Save Research Card state
  const [learnerComment, setLearnerComment] = useState('');
  const [savingCard, setSavingCard] = useState(false);
  const [savedCardMsg, setSavedCardMsg] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    const loadFirestorePhase07 = async () => {
      try {
        const [precSnap, srcSnap, noticeSnap] = await Promise.all([
          getDocs(
            query(
              collection(db, 'precedents'),
              where('reviewState', 'in', ['approved', 'withdrawn']),
              limit(40)
            )
          ),
          getDocs(
            query(
              collection(db, 'sourceRegistry'),
              where('status', 'in', ['active', 'superseded', 'withdrawn']),
              limit(40)
            )
          ),
          getDocs(
            query(
              collection(db, 'studyChangeNotices'),
              where('editorialStatus', '==', 'approved'),
              limit(30)
            )
          ),
        ]);

        if (cancelled) return;

        if (!precSnap.empty) {
          const merged = new Map<string, PrecedentRecord>(
            SAMPLE_PRECEDENT_RECORDS.map((p) => [p.precedentId, p])
          );
          precSnap.forEach((docSnap) => {
            const rec = mapFirestorePrecedent(docSnap.id, docSnap.data());
            merged.set(rec.precedentId, rec);
          });
          setPrecedents(Array.from(merged.values()));
        }

        if (!srcSnap.empty) {
          const mergedSources = new Map<string, SourceRegistryEntry>(
            INITIAL_SOURCE_REGISTRY.map((s) => [s.sourceId, s])
          );
          srcSnap.forEach((docSnap) => {
            const d = docSnap.data();
            mergedSources.set(docSnap.id, {
              sourceId: String(d.sourceId || docSnap.id),
              issuer: String(d.issuer || ''),
              jurisdiction: String(d.jurisdiction || ''),
              sourceClass:
                d.sourceClass === 'discovery_index' ? 'discovery_index' : 'primary_official',
              officialUrl: String(d.officialUrl || ''),
              permissions: String(d.permissions || ''),
              verificationDate: String(d.verificationDate || ''),
              healthStatus:
                d.healthStatus === 'degraded' ||
                d.healthStatus === 'moved' ||
                d.healthStatus === 'offline' ||
                d.healthStatus === 'pending_verification'
                  ? d.healthStatus
                  : 'healthy',
              replacementHistory: d.replacementHistory ? String(d.replacementHistory) : undefined,
              notes: d.notes ? String(d.notes) : undefined,
              status:
                d.status === 'superseded' || d.status === 'withdrawn' || d.status === 'draft'
                  ? d.status
                  : 'active',
            });
          });
          setSources(Array.from(mergedSources.values()));
        }

        if (!noticeSnap.empty) {
          const mergedNotices = new Map<string, StudyChangeNotice>(
            filterApprovedStudyNotices(SAMPLE_STUDY_CHANGE_NOTICES).map((n) => [n.noticeId, n])
          );
          noticeSnap.forEach((docSnap) => {
            const d = docSnap.data();
            if (d.editorialStatus === 'approved') {
              mergedNotices.set(docSnap.id, {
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
                affectedLessons: Array.isArray(d.affectedLessons)
                  ? d.affectedLessons.map(String)
                  : [],
                affectedTranslations: Array.isArray(d.affectedTranslations)
                  ? d.affectedTranslations.map(String)
                  : [],
                affectedDiagrams: Array.isArray(d.affectedDiagrams)
                  ? d.affectedDiagrams.map(String)
                  : [],
                editorialStatus: 'approved',
              });
            }
          });
          setNotices(Array.from(mergedNotices.values()));
        }
      } catch {
        // Offline / unauthenticated fallback cleanly uses sample data without breaking public read
      }
    };

    void loadFirestorePhase07();
    return () => {
      cancelled = true;
    };
  }, []);

  const visiblePrecedents = useMemo(() => {
    const publicPool = filterPublicPrecedents(precedents, { includeWithdrawn: showWithdrawn });
    const q = searchTerm.trim().toLowerCase();
    return publicPool.filter((p) => {
      if (collectionFilter !== 'all' && p.collectionTag !== collectionFilter) return false;
      if (!q) return true;
      const haystack = [
        p.title,
        p.court,
        p.caseTypeNumberYear,
        p.neutralCitation || '',
        p.reportedCitation || '',
        p.ratio,
        p.punjabRelevance,
        ...p.applicableLaw,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [precedents, showWithdrawn, searchTerm, collectionFilter]);

  const activePrecedent =
    visiblePrecedents.find((p) => p.precedentId === selectedId) ??
    visiblePrecedents[0] ??
    null;

  const inspection = activePrecedent
    ? inspectSentencePinpoint(activePrecedent, selectedPinpointId)
    : null;

  const comparison = useMemo(() => {
    const pool = filterPublicPrecedents(precedents, { includeWithdrawn: true });
    const left = pool.find((p) => p.precedentId === compareLeftId) ?? pool[0];
    const right = pool.find((p) => p.precedentId === compareRightId) ?? pool[1] ?? pool[0];
    if (!left || !right) return null;
    return comparePrecedents(left, right);
  }, [precedents, compareLeftId, compareRightId]);

  const filteredSources = useMemo(() => {
    return sources.filter((s) => {
      if (s.status === 'draft') return false;
      if (sourceClassFilter === 'all') return true;
      return s.sourceClass === sourceClassFilter;
    });
  }, [sources, sourceClassFilter]);

  const handleSaveResearchCard = async () => {
    if (!activePrecedent || !inspection) return;
    if (!user) {
      await signIn();
      return;
    }

    setSavingCard(true);
    setSavedCardMsg(null);
    const cardId = sanitizeFirestoreId(
      `rc-${activePrecedent.precedentId}-${inspection.pinpoint.id}`,
      'rc'
    );
    const todayIso = new Date().toISOString().slice(0, 10);

    try {
      await setDoc(doc(db, 'users', user.uid, 'researchCards', cardId), {
        ownerId: user.uid,
        precedentId: activePrecedent.precedentId.slice(0, 128),
        precedentTitle: activePrecedent.title.slice(0, 260),
        proposition: inspection.pinpoint.proposition.slice(0, 1500),
        passageLocator: inspection.pinpoint.paragraphRef.slice(0, 160),
        sourceVersion: activePrecedent.revisionLabel.slice(0, 64),
        sourceRevisionStatus: activePrecedent.reviewState === 'withdrawn' ? 'withdrawn' : 'active',
        accessDate: todayIso,
        officialSourceUrl: (activePrecedent.officialUrl || '').slice(0, 600),
        contentClassification: inspection.pinpoint.contentClassification,
        learnerComment: learnerComment.trim().slice(0, 4000),
        redactedOrConfidential: activePrecedent.redactedOrConfidential,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setSavedCardMsg(
        'Saved to your Private Research Notebook with pinpoint locator & separated learner commentary.'
      );
      setLearnerComment('');
    } catch (error) {
      setSavedCardMsg('Unable to save card. Verify your Google account email is verified.');
      try {
        handleFirestoreError(error, OperationType.CREATE, `users/${user.uid}/researchCards`);
      } catch {
        // Logged
      }
    } finally {
      setSavingCard(false);
    }
  };

  return (
    <div className="mx-auto max-w-[1320px] px-4 sm:px-6 py-10 space-y-8">
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Daily Judgments', href: '/judgments' },
          { label: 'Precedent Library & Citation Inspector' },
        ]}
        parentHref="/judgments"
        parentLabel="Daily Judgments Archive"
      />

      {/* Header */}
      <header className="pb-6 border-b border-[var(--border-hairline)] space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="max-w-3xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-burgundy)]">
              Phase 07 · Versioned Precedent Governance &amp; Pinpoint Verification
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[var(--ink-primary)] leading-tight">
              Precedent Library, Citation Inspector &amp; Official Source Registry
            </h1>
            <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
              Every legal proposition is mapped to a verified paragraph locator, speaker role, content classification, and official court source. Discovery indexes (Indian Kanoon, SCC Online, LiveLaw) are strictly separated from primary official court authorities.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/notebook"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--accent-burgundy)] min-h-[40px]"
            >
              <BookMarked className="w-4 h-4 text-[var(--accent-burgundy)]" aria-hidden="true" />
              <span>Private Research Notebook</span>
            </Link>
            <Link
              href="/judgments"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold bg-[var(--accent-navy)] text-white hover:opacity-95 min-h-[40px]"
            >
              <Scale className="w-4 h-4" aria-hidden="true" />
              <span>Daily Judgments Archive</span>
            </Link>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav aria-label="Precedent Library sections" className="flex flex-wrap gap-2 pt-2">
          {(
            [
              { id: 'library', label: 'Precedents & Citation Inspector', icon: Scale },
              { id: 'compare', label: 'Side-by-Side Comparison', icon: ArrowLeftRight },
              { id: 'sources', label: 'Official Source Registry (17)', icon: Database },
              {
                id: 'changes',
                label: `What Changed for My Study? (${notices.length})`,
                icon: Bell,
              },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold border transition-colors min-h-[40px] ${
                  active
                    ? 'bg-[var(--accent-burgundy)] border-[var(--accent-burgundy)] text-white'
                    : 'bg-[var(--bg-surface)] border-[var(--border-hairline)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </header>

      {/* TAB 1: PRECEDENT LIBRARY & SENTENCE-TO-SOURCE CITATION INSPECTOR */}
      {activeTab === 'library' && (
        <div className="space-y-6">
          {/* Search & Collection Filter Bar */}
          <div className="p-4 border border-[var(--border-hairline)] bg-[var(--bg-surface)] space-y-3">
            <div className="flex flex-col md:flex-row gap-3">
              <div className="relative flex-1">
                <Search
                  className="w-4 h-4 text-[var(--ink-muted)] absolute left-3 top-1/2 -translate-y-1/2"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  aria-label="Search precedents by title, citation, court, or statutory section"
                  placeholder="Search by court, statutory section (52A NDPS, 531 BNSS, 63 BSA), or proposition..."
                  className="w-full pl-9 pr-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] min-h-[40px]"
                />
              </div>

              <label className="inline-flex items-center gap-2 px-3 py-2 text-xs text-[var(--ink-secondary)] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] cursor-pointer min-h-[40px]">
                <input
                  type="checkbox"
                  checked={showWithdrawn}
                  onChange={(e) => setShowWithdrawn(e.target.checked)}
                  className="accent-[var(--accent-burgundy)]"
                />
                <span>Include Withdrawn Records (Blocked from Export)</span>
              </label>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setCollectionFilter('all')}
                className={`px-3 py-1.5 text-xs font-medium border min-h-[36px] ${
                  collectionFilter === 'all'
                    ? 'bg-[var(--accent-navy)] text-white border-[var(--accent-navy)]'
                    : 'bg-[var(--bg-canvas)] text-[var(--ink-secondary)] border-[var(--border-hairline)]'
                }`}
              >
                All Collections
              </button>
              {(Object.keys(COLLECTION_TAG_LABELS) as PrecedentCollectionTag[]).map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setCollectionFilter(tag)}
                  className={`px-3 py-1.5 text-xs font-medium border min-h-[36px] ${
                    collectionFilter === tag
                      ? 'bg-[var(--accent-navy)] text-white border-[var(--accent-navy)]'
                      : 'bg-[var(--bg-canvas)] text-[var(--ink-secondary)] border-[var(--border-hairline)]'
                  }`}
                >
                  {COLLECTION_TAG_LABELS[tag]}
                </button>
              ))}
            </div>
          </div>

          {visiblePrecedents.length === 0 ? (
            <div className="p-8 border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-center text-sm text-[var(--ink-muted)]">
              No reviewed precedents match your search filter. Unapproved draft records are strictly excluded from public retrieval.
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Precedent Selector Column */}
              <div className="lg:col-span-4 space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                  Reviewed Precedent Directory ({visiblePrecedents.length})
                </p>
                <div className="space-y-3">
                  {visiblePrecedents.map((item) => {
                    const isSelected = activePrecedent?.precedentId === item.precedentId;
                    return (
                      <button
                        key={item.precedentId}
                        type="button"
                        onClick={() => {
                          setSelectedId(item.precedentId);
                          setSelectedPinpointId(item.pinpoints[0]?.id || '');
                          setSavedCardMsg(null);
                        }}
                        className={`w-full text-left p-4 border transition-colors space-y-1.5 ${
                          isSelected
                            ? 'border-[var(--accent-burgundy)] bg-[var(--bg-surface)]'
                            : 'border-[var(--border-hairline)] bg-[var(--bg-surface)]/70 hover:border-[var(--accent-navy)]'
                        }`}
                      >
                        <p className="text-[11px] font-mono-legal text-[var(--accent-burgundy)]">
                          {COLLECTION_TAG_LABELS[item.collectionTag]} · Rev {item.revisionLabel}
                          {item.isSample ? ' · Sample Fixture' : ''}
                          {item.reviewState === 'withdrawn' ? ' · WITHDRAWN' : ''}
                        </p>
                        <h2 className="font-display text-base font-semibold text-[var(--ink-primary)] leading-snug">
                          {item.title}
                        </h2>
                        <p className="text-xs text-[var(--ink-secondary)]">
                          {item.court} · Decided {item.decisionDate}
                        </p>
                        {item.redactedOrConfidential && (
                          <p className="text-[11px] text-[var(--accent-burgundy)] font-medium">
                            Confidential / Redacted Safeguard Active
                          </p>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Structured Precedent Sheet + Citation Inspector */}
              {activePrecedent && inspection && (
                <article className="lg:col-span-8 space-y-6">
                  <div className="p-6 border border-[var(--border-hairline)] bg-[var(--bg-surface)] space-y-5">
                    {activePrecedent.isSample && (
                      <div className="p-3.5 border border-[var(--accent-burgundy)] bg-[var(--bg-canvas)] text-xs text-[var(--ink-primary)] flex items-start gap-2">
                        <FileWarning className="w-4 h-4 text-[var(--accent-burgundy)] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>
                          <strong>Sample Training Fixture (isSample: true):</strong> Case numbers and citations are placeholders (<span className="font-mono-legal">[Sample Citation - Replace via Admin]</span>) per Zero-Fabrication governance. Never rely on sample placeholders in court filings.
                        </span>
                      </div>
                    )}

                    {activePrecedent.reviewState === 'withdrawn' && (
                      <div className="p-3.5 border border-[var(--accent-burgundy)] bg-[var(--accent-burgundy)]/10 text-xs text-[var(--accent-burgundy)] font-medium">
                        WITHDRAWN PRECEDENT: {activePrecedent.withdrawalReason || 'This record has been withdrawn by editorial review and is blocked from research card export.'}
                      </div>
                    )}

                    {activePrecedent.redactedOrConfidential && (
                      <div className="p-3.5 border border-[var(--accent-navy)] bg-[var(--bg-canvas)] text-xs text-[var(--ink-primary)] flex items-start gap-2">
                        <ShieldAlert className="w-4 h-4 text-[var(--accent-navy)] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>
                          {activePrecedent.redactionNotice ||
                            'Confidentiality Redaction Active: Sensitive particulars are masked and excluded from verbatim export.'}
                        </span>
                      </div>
                    )}

                    <header className="border-b border-[var(--border-hairline)] pb-4 space-y-2">
                      <p className="text-xs font-mono-legal text-[var(--ink-muted)]">
                        {activePrecedent.court} · {activePrecedent.caseTypeNumberYear} · Revision {activePrecedent.revisionLabel}
                      </p>
                      <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--ink-primary)]">
                        {activePrecedent.title}
                      </h2>
                      <dl className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 text-xs">
                        <div>
                          <dt className="text-[var(--ink-muted)]">Decision Date &amp; Coram</dt>
                          <dd className="text-[var(--ink-primary)] font-medium">
                            {activePrecedent.decisionDate} · {activePrecedent.coram}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-[var(--ink-muted)]">Neutral Citation vs. Reported Citation</dt>
                          <dd className="text-[var(--ink-primary)] font-mono-legal">
                            {activePrecedent.neutralCitation || 'Neutral citation unavailable'} ·{' '}
                            {activePrecedent.reportedCitation || 'Reported citation unavailable'}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-[var(--ink-muted)]">Applicable Statutes</dt>
                          <dd className="text-[var(--ink-primary)]">
                            {activePrecedent.applicableLaw.join(' · ')}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-[var(--ink-muted)]">Reviewed Binding Status</dt>
                          <dd className="text-[var(--accent-burgundy)] font-medium">
                            {REVIEWED_BINDING_LABELS[activePrecedent.reviewedBindingStatus]}
                          </dd>
                        </div>
                      </dl>
                    </header>

                    {/* Unavailable fields disclosure (P07.06) */}
                    {activePrecedent.unavailableFields.length > 0 && (
                      <p className="text-xs text-[var(--ink-muted)] font-mono-legal">
                        Unavailable in source (not fabricated): {activePrecedent.unavailableFields.join(', ')}
                      </p>
                    )}

                    {/* Structured Judicial Anatomy (Facts -> Issues -> Arguments -> Ratio vs Obiter -> Disposition) */}
                    <div className="space-y-4 text-sm text-[var(--ink-secondary)] leading-relaxed">
                      <div>
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)] mb-1">
                          Facts &amp; Procedural Posture
                        </h3>
                        <p>{activePrecedent.facts}</p>
                      </div>
                      <div>
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)] mb-1">
                          Issues Framed
                        </h3>
                        <p>{activePrecedent.issues}</p>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-3.5 border border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
                          <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)] mb-1">
                            Petitioner / Appellant Submissions
                          </h3>
                          <p className="text-xs leading-relaxed">{activePrecedent.petitionerArguments}</p>
                        </div>
                        <div className="p-3.5 border border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
                          <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)] mb-1">
                            Respondent / State Submissions
                          </h3>
                          <p className="text-xs leading-relaxed">{activePrecedent.respondentArguments}</p>
                        </div>
                      </div>
                      <div>
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)] mb-1">
                          Judicial Reasoning
                        </h3>
                        <p>{activePrecedent.reasoning}</p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-4 border border-[var(--accent-navy)] bg-[var(--bg-canvas)]">
                          <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-navy)] mb-1">
                            Ratio Decidendi (Binding Principle)
                          </h3>
                          <p className="text-xs sm:text-sm text-[var(--ink-primary)] leading-relaxed">
                            {activePrecedent.ratio}
                          </p>
                        </div>
                        <div className="p-4 border border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
                          <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)] mb-1">
                            Obiter Dicta (Strictly Separated)
                          </h3>
                          <p className="text-xs sm:text-sm text-[var(--ink-secondary)] leading-relaxed">
                            {activePrecedent.obiter?.trim()
                              ? activePrecedent.obiter
                              : 'Unavailable / none separately recorded in source.'}
                          </p>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                        <div>
                          <span className="font-semibold text-[var(--ink-primary)]">Disposition: </span>
                          <span>{activePrecedent.disposition}</span>
                        </div>
                        <div>
                          <span className="font-semibold text-[var(--ink-primary)]">Subsequent Treatment: </span>
                          <span>{activePrecedent.subsequentTreatment}</span>
                        </div>
                      </div>
                      <p className="text-xs text-[var(--ink-primary)]">
                        <strong>Punjab Practice Relevance:</strong> {activePrecedent.punjabRelevance}
                      </p>

                      <div className="flex flex-wrap gap-3 pt-1">
                        {isSafeHttpUrl(activePrecedent.officialUrl) && (
                          <a
                            href={isSafeHttpUrl(activePrecedent.officialUrl)!}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold border border-[var(--border-hairline)] text-[var(--link-color)] hover:border-[var(--accent-burgundy)] min-h-[40px]"
                          >
                            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Official Court Portal Link</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Interactive Sentence-to-Source Citation Inspector (P07.10-P07.12) */}
                  <section
                    aria-label="Sentence-to-Source Citation Inspector"
                    className="p-6 border border-[var(--border-hairline)] bg-[var(--bg-surface)] space-y-5"
                  >
                    <div className="border-b border-[var(--border-hairline)] pb-3">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-burgundy)]">
                        Citation Inspector &amp; Pinpoint Provenance (P07.10–P07.12)
                      </p>
                      <h3 className="font-display text-xl font-semibold text-[var(--ink-primary)] mt-1">
                        Click Any Sentence / Proposition to Inspect Paragraph &amp; Speaker Role
                      </h3>
                    </div>

                    <div className="space-y-2.5">
                      {activePrecedent.pinpoints.map((pin) => {
                        const selected = inspection.pinpoint.id === pin.id;
                        return (
                          <button
                            key={pin.id}
                            type="button"
                            aria-pressed={selected}
                            onClick={() => {
                              setSelectedPinpointId(pin.id);
                              setSavedCardMsg(null);
                            }}
                            className={`w-full text-left p-4 border transition-colors space-y-1 ${
                              selected
                                ? 'border-[var(--accent-burgundy)] bg-[var(--bg-canvas)]'
                                : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)]/40 hover:border-[var(--accent-navy)]'
                            }`}
                          >
                            <p className="text-[11px] font-mono-legal text-[var(--ink-muted)]">
                              {pin.paragraphRef} · {SPEAKER_ROLE_LABELS[pin.speakerRole]} ·{' '}
                              {CONTENT_CLASSIFICATION_LABELS[pin.contentClassification]}
                            </p>
                            <p className="text-sm font-medium text-[var(--ink-primary)]">
                              {pin.proposition}
                            </p>
                          </button>
                        );
                      })}
                    </div>

                    {/* Inspected Proposition Card */}
                    <div className="p-5 border border-[var(--accent-navy)] bg-[var(--bg-canvas)] space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-navy)]">
                          <Eye className="w-4 h-4" aria-hidden="true" />
                          <span>Pinpoint Provenance Trace</span>
                        </span>
                        <span className="text-xs font-mono-legal text-[var(--ink-muted)]">
                          {inspection.pinpoint.paragraphRef} · {inspection.revisionLabel}
                        </span>
                      </div>

                      <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                        <div>
                          <dt className="text-[var(--ink-muted)]">Speaker Identification</dt>
                          <dd className="font-semibold text-[var(--ink-primary)]">
                            {inspection.speakerRoleLabel}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-[var(--ink-muted)]">Content Classification Label</dt>
                          <dd className="font-semibold text-[var(--accent-burgundy)]">
                            {inspection.classificationLabel}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-[var(--ink-muted)]">Statutory Provision Link</dt>
                          <dd className="text-[var(--ink-primary)]">
                            {inspection.pinpoint.statutoryProvision}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-[var(--ink-muted)]">Citation &amp; Source Version</dt>
                          <dd className="font-mono-legal text-[var(--ink-primary)]">
                            {inspection.citationDisplay} · {inspection.pinpoint.sourceVersionNote}
                          </dd>
                        </div>
                      </dl>

                      <p className="text-xs text-[var(--ink-secondary)] leading-relaxed border-t border-[var(--border-hairline)] pt-3">
                        <strong>Passage Detail:</strong> {inspection.pinpoint.quoteOrSummary}
                      </p>

                      {inspection.warnings.length > 0 && (
                        <ul className="space-y-1 text-xs text-[var(--accent-burgundy)]">
                          {inspection.warnings.map((w, i) => (
                            <li key={i}>• {w}</li>
                          ))}
                        </ul>
                      )}

                      {/* Save Private Research Reference Card (P07.13) */}
                      <div className="pt-3 border-t border-[var(--border-hairline)] space-y-3">
                        <label
                          htmlFor="learner-card-comment"
                          className="block text-xs font-medium text-[var(--ink-secondary)]"
                        >
                          Optional Personal Study Comment (Stored Strictly Separate from Judicial Holding)
                        </label>
                        <textarea
                          id="learner-card-comment"
                          rows={2}
                          maxLength={4000}
                          value={learnerComment}
                          onChange={(e) => setLearnerComment(e.target.value)}
                          placeholder="Add your own chamber briefing note, Sangrur filing check, or cross-examination follow-up..."
                          className="w-full px-3 py-2 text-xs border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)]"
                        />
                        <div className="flex flex-wrap items-center gap-3">
                          <button
                            type="button"
                            disabled={savingCard}
                            onClick={() => void handleSaveResearchCard()}
                            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-[var(--accent-navy)] text-white hover:opacity-95 min-h-[40px]"
                          >
                            {savedCardMsg ? (
                              <Check className="w-3.5 h-3.5" aria-hidden="true" />
                            ) : (
                              <BookMarked className="w-3.5 h-3.5" aria-hidden="true" />
                            )}
                            <span>
                              {savingCard
                                ? 'Saving Reference Card...'
                                : user
                                  ? 'Save Pinpoint to Research Notebook'
                                  : 'Sign In to Save Research Card'}
                            </span>
                          </button>

                          {savedCardMsg && (
                            <span className="text-xs text-[var(--accent-navy)] font-medium">
                              {savedCardMsg}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </section>

                  {/* Report Error or Local Variation (P07.14-P07.15) */}
                  <ReportErrorPanel
                    targetType="precedent"
                    targetId={activePrecedent.precedentId}
                    targetTitle={activePrecedent.title}
                    currentRevision={activePrecedent.revisionLabel}
                    defaultAffectedLabel={`${activePrecedent.caseTypeNumberYear} · ${inspection.pinpoint.paragraphRef}`}
                  />
                </article>
              )}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: SIDE-BY-SIDE PRECEDENT COMPARISON (P07.08) */}
      {activeTab === 'compare' && (
        <section className="space-y-6" aria-label="Side-by-side precedent comparison">
          <div className="p-5 border border-[var(--border-hairline)] bg-[var(--bg-surface)] grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="compare-left" className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
                Precedent A (Left Column)
              </label>
              <select
                id="compare-left"
                value={compareLeftId}
                onChange={(e) => setCompareLeftId(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] min-h-[40px]"
              >
                {filterPublicPrecedents(precedents, { includeWithdrawn: true }).map((p) => (
                  <option key={p.precedentId} value={p.precedentId}>
                    {p.title} ({p.revisionLabel})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="compare-right" className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
                Precedent B (Right Column)
              </label>
              <select
                id="compare-right"
                value={compareRightId}
                onChange={(e) => setCompareRightId(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] min-h-[40px]"
              >
                {filterPublicPrecedents(precedents, { includeWithdrawn: true }).map((p) => (
                  <option key={p.precedentId} value={p.precedentId}>
                    {p.title} ({p.revisionLabel})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {comparison && (
            <div className="space-y-4">
              {comparison.warnings.length > 0 && (
                <div className="p-4 border border-[var(--accent-burgundy)] bg-[var(--bg-surface)] text-xs text-[var(--accent-burgundy)] space-y-1">
                  {comparison.warnings.map((w, i) => (
                    <p key={i}>• {w}</p>
                  ))}
                </div>
              )}

              <div className="p-4 border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs space-y-2">
                <p className="font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                  Statutory Overlap &amp; Distinguishing Points
                </p>
                <p className="text-[var(--ink-primary)]">
                  <strong>Shared Statutes:</strong>{' '}
                  {comparison.sharedStatutes.length > 0
                    ? comparison.sharedStatutes.join(' · ')
                    : 'No identical statutory entries — distinct statutory axes.'}
                </p>
                <ul className="list-disc pl-5 text-[var(--ink-secondary)] space-y-1">
                  {comparison.distinguishingPoints.map((pt, i) => (
                    <li key={i}>{pt}</li>
                  ))}
                </ul>
              </div>

              <div className="overflow-x-auto border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
                      <th className="p-3.5 font-semibold text-[var(--ink-muted)] w-44">Dimension</th>
                      <th className="p-3.5 font-semibold text-[var(--ink-primary)]">
                        {comparison.left.title}
                      </th>
                      <th className="p-3.5 font-semibold text-[var(--ink-primary)]">
                        {comparison.right.title}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border-hairline)]">
                    <tr>
                      <td className="p-3.5 font-medium text-[var(--ink-muted)]">Court &amp; Date</td>
                      <td className="p-3.5">{comparison.left.court} · {comparison.left.decisionDate}</td>
                      <td className="p-3.5">{comparison.right.court} · {comparison.right.decisionDate}</td>
                    </tr>
                    <tr>
                      <td className="p-3.5 font-medium text-[var(--ink-muted)]">Applicable Law</td>
                      <td className="p-3.5">{comparison.left.applicableLaw.join(' · ')}</td>
                      <td className="p-3.5">{comparison.right.applicableLaw.join(' · ')}</td>
                    </tr>
                    <tr>
                      <td className="p-3.5 font-medium text-[var(--ink-muted)]">Facts</td>
                      <td className="p-3.5 leading-relaxed">{comparison.left.facts}</td>
                      <td className="p-3.5 leading-relaxed">{comparison.right.facts}</td>
                    </tr>
                    <tr>
                      <td className="p-3.5 font-medium text-[var(--ink-muted)]">Issues Framed</td>
                      <td className="p-3.5 leading-relaxed">{comparison.left.issues}</td>
                      <td className="p-3.5 leading-relaxed">{comparison.right.issues}</td>
                    </tr>
                    <tr>
                      <td className="p-3.5 font-medium text-[var(--ink-muted)]">Ratio Decidendi</td>
                      <td className="p-3.5 leading-relaxed">{comparison.left.ratio}</td>
                      <td className="p-3.5 leading-relaxed">{comparison.right.ratio}</td>
                    </tr>
                    <tr>
                      <td className="p-3.5 font-medium text-[var(--ink-muted)]">Disposition</td>
                      <td className="p-3.5">{comparison.left.disposition}</td>
                      <td className="p-3.5">{comparison.right.disposition}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </section>
      )}

      {/* TAB 3: OWNER-EDITABLE OFFICIAL SOURCE REGISTRY (P07.01-P07.04) */}
      {activeTab === 'sources' && (
        <section className="space-y-5" aria-label="Official Legal Source Registry">
          <div className="p-4 border border-[var(--accent-navy)] bg-[var(--bg-surface)] text-xs text-[var(--ink-primary)] space-y-1">
            <p className="font-semibold">
              Primary Official vs. Non-Primary Discovery Index Governance (P07.03)
            </p>
            <p className="text-[var(--ink-secondary)]">
              Discovery indexes (Indian Kanoon, SCC Online, Manupatra, LiveLaw, Bar &amp; Bench) are classified strictly as <span className="font-mono-legal">discovery_index</span> and MUST NOT substitute primary official sources (India Code, eGazette, SCI/e-SCR, P&amp;H HC, eCourts, Sangrur District Courts) when verifying exact legal propositions.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: 'all', label: `All Sources (${sources.filter((s) => s.status !== 'draft').length})` },
                { id: 'primary_official', label: 'Primary Official Sources Only' },
                { id: 'discovery_index', label: 'Discovery Indexes (Non-Primary)' },
              ] as const
            ).map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => setSourceClassFilter(btn.id)}
                className={`px-3.5 py-2 text-xs font-semibold border min-h-[40px] ${
                  sourceClassFilter === btn.id
                    ? 'bg-[var(--accent-navy)] text-white border-[var(--accent-navy)]'
                    : 'bg-[var(--bg-surface)] text-[var(--ink-secondary)] border-[var(--border-hairline)]'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>

          <div className="overflow-x-auto border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-muted)]">
                  <th className="p-3 font-semibold">Issuer &amp; Jurisdiction</th>
                  <th className="p-3 font-semibold">Classification</th>
                  <th className="p-3 font-semibold">Permissions &amp; Verification</th>
                  <th className="p-3 font-semibold">Health &amp; Status</th>
                  <th className="p-3 font-semibold">Official URL</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-hairline)]">
                {filteredSources.map((src) => {
                  const discoveryOnly = isDiscoveryIndexOnly(src);
                  const safeUrl = isSafeHttpUrl(src.officialUrl);
                  return (
                    <tr key={src.sourceId} className="align-top">
                      <td className="p-3 space-y-1">
                        <p className="font-semibold text-[var(--ink-primary)]">{src.issuer}</p>
                        <p className="text-[var(--ink-muted)]">{src.jurisdiction}</p>
                        {src.replacementHistory && (
                          <p className="text-[11px] font-mono-legal text-[var(--ink-secondary)]">
                            History: {src.replacementHistory}
                          </p>
                        )}
                      </td>
                      <td className="p-3">
                        <span
                          className={`font-mono-legal font-semibold ${
                            discoveryOnly ? 'text-[var(--accent-burgundy)]' : 'text-[var(--accent-navy)]'
                          }`}
                        >
                          {discoveryOnly ? 'Discovery Index (Non-Primary)' : 'Primary Official Source'}
                        </span>
                      </td>
                      <td className="p-3 space-y-1 max-w-xs">
                        <p className="text-[var(--ink-secondary)]">{src.permissions}</p>
                        <p className="text-[11px] font-mono-legal text-[var(--ink-muted)]">
                          Verified: {src.verificationDate}
                        </p>
                      </td>
                      <td className="p-3 font-mono-legal">
                        {src.healthStatus} · {src.status}
                      </td>
                      <td className="p-3">
                        {safeUrl ? (
                          <a
                            href={safeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[var(--link-color)] hover:underline font-medium"
                          >
                            <span>Open</span>
                            <ExternalLink className="w-3 h-3" aria-hidden="true" />
                          </a>
                        ) : (
                          <span className="text-[var(--ink-muted)]">Unavailable</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* TAB 4: WHAT CHANGED FOR MY STUDY? PANEL (P07.17) */}
      {activeTab === 'changes' && (
        <section className="space-y-5" aria-label="What changed for my study?">
          <div className="p-4 border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs text-[var(--ink-secondary)]">
            <strong className="text-[var(--ink-primary)]">Editorial Gate Active (P07.17):</strong> Only correction notices with explicit Owner editorial approval (<span className="font-mono-legal">editorialStatus === &apos;approved&apos;</span>) appear below. Unreviewed submissions never alter live study guidance.
          </div>

          {notices.length === 0 ? (
            <div className="p-8 border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-center text-sm text-[var(--ink-muted)]">
              No approved study change notices have been published yet.
            </div>
          ) : (
            <div className="space-y-4">
              {notices.map((notice) => (
                <article
                  key={notice.noticeId}
                  className="p-5 border border-[var(--border-hairline)] bg-[var(--bg-surface)] space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-2">
                    <p className="text-xs font-mono-legal text-[var(--accent-burgundy)]">
                      {notice.changeType.replace(/_/g, ' ').toUpperCase()} · {notice.revisionFrom} → {notice.revisionTo}
                    </p>
                    <span className="text-xs font-mono-legal text-[var(--accent-navy)]">
                      Approved Editorial Notice
                    </span>
                  </div>
                  <h2 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
                    {notice.targetTitle}
                  </h2>
                  <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                    {notice.summary}
                  </p>

                  {(notice.beforeText || notice.afterText) && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                      {notice.beforeText && (
                        <div className="p-3 border border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
                          <p className="font-semibold text-[var(--ink-muted)] mb-1">Before</p>
                          <p>{notice.beforeText}</p>
                        </div>
                      )}
                      {notice.afterText && (
                        <div className="p-3 border border-[var(--accent-navy)] bg-[var(--bg-canvas)]">
                          <p className="font-semibold text-[var(--accent-navy)] mb-1">After (Verified)</p>
                          <p>{notice.afterText}</p>
                        </div>
                      )}
                    </div>
                  )}

                  <dl className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1 text-xs">
                    <div>
                      <dt className="text-[var(--ink-muted)]">Affected Lessons</dt>
                      <dd className="text-[var(--ink-primary)]">
                        {notice.affectedLessons.join(' · ') || 'None'}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[var(--ink-muted)]">Affected Translations</dt>
                      <dd className="text-[var(--ink-primary)]">
                        {notice.affectedTranslations.join(' · ') || 'None'}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[var(--ink-muted)]">Affected Diagrams</dt>
                      <dd className="text-[var(--ink-primary)]">
                        {notice.affectedDiagrams.join(' · ') || 'None'}
                      </dd>
                    </div>
                  </dl>
                </article>
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
