'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  collection,
  query,
  where,
  limit,
  getDocs,
  addDoc,
  serverTimestamp,
} from 'firebase/firestore';
import {
  ExternalLink,
  BookmarkPlus,
  Flag,
  Check,
  FileText,
  BookOpen,
  AlertTriangle,
} from 'lucide-react';
import { db, handleFirestoreError, OperationType } from '@/lib/firebase';
import { useAcademy } from '@/components/AcademyProvider';
import { ACADEMY_COURSE_CATALOG as ACADEMY_COURSES } from '@/lib/course-catalog';
import { SAMPLE_JUDGMENTS } from '@/lib/legal-reference-data';
import type { JudgmentDocumentClass, JudgmentRecord } from '@/lib/legal-data-types';
import { findArchiveJudgmentBySlug, isDraftVerificationPending } from '@/lib/judgments-archive';
import { DOCUMENT_CLASS_LABELS } from '@/lib/phase08/daily-judgments-adapters';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { StatusIndicator } from '@/components/ui/StatusIndicator';
import { ReportErrorPanel } from '@/components/phase07/ReportErrorPanel';

function isSafeHttpsUrl(raw?: string): string | null {
  if (!raw) return null;
  try {
    const parsed = new URL(raw);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export function JudgmentDetailClient({ slug }: { slug: string }) {
  const { language, user, signIn } = useAcademy();
  const [judgment, setJudgment] = useState<JudgmentRecord | null>(
    findArchiveJudgmentBySlug(slug)
  );
  const [loading, setLoading] = useState(!judgment);
  const [saved, setSaved] = useState(false);

  // Correction Report (M11 / P07.14-P07.15)
  const [showReport, setShowReport] = useState(false);

  useEffect(() => {
    const fetchJudgment = async () => {
      try {
        const q = query(
          collection(db, 'judgments'),
          where('slug', '==', slug),
          where('status', '==', 'published'),
          limit(1)
        );
        const snap = await getDocs(q);
        if (!snap.empty) {
          const docSnap = snap.docs[0];
          const d = docSnap.data();
          setJudgment({
            id: docSnap.id,
            slug: String(d.slug || slug),
            caseTitle: String(d.caseTitle || ''),
            citation: String(d.citation || ''),
            courtName: String(d.courtName || ''),
            bench: String(d.bench || ''),
            decisionDate: String(d.decisionDate || ''),
            statutes: Array.isArray(d.statutes) ? d.statutes.map(String) : [],
            headnote: String(d.headnote || ''),
            headnotePa: String(d.headnotePa || ''),
            headnoteHi: String(d.headnoteHi || ''),
            fullSummary: String(d.fullSummary || ''),
            pdfUrl: d.pdfUrl ? String(d.pdfUrl) : undefined,
            officialSourceUrl: String(d.officialSourceUrl || ''),
            documentClass: d.documentClass ? (String(d.documentClass) as JudgmentDocumentClass) : undefined,
            caseNumbers: Array.isArray(d.caseNumbers) ? d.caseNumbers.map(String) : undefined,
            orderSeries: d.orderSeries ? String(d.orderSeries) : undefined,
            sourcePostingDate: d.sourcePostingDate ? String(d.sourcePostingDate) : undefined,
            academyPublicationDate: d.academyPublicationDate ? String(d.academyPublicationDate) : undefined,
            gazettePublicationDate: d.gazettePublicationDate ? String(d.gazettePublicationDate) : undefined,
            commencementDate: d.commencementDate ? String(d.commencementDate) : undefined,
            effectiveDate: d.effectiveDate ? String(d.effectiveDate) : undefined,
            contentHash: d.contentHash ? String(d.contentHash) : undefined,
            revisionNumber: typeof d.revisionNumber === 'number' ? d.revisionNumber : undefined,
            affectedLessonSlugs: Array.isArray(d.affectedLessonSlugs) ? d.affectedLessonSlugs.map(String) : undefined,
            withdrawalReason: d.withdrawalReason ? String(d.withdrawalReason) : undefined,
            status: 'published',
            isSample: Boolean(d.isSample),
          });
        }
      } catch {
        // Fallback to sample judgment if present
      } finally {
        setLoading(false);
      }
    };
    void fetchJudgment();
  }, [slug]);

  const handleBookmark = async () => {
    if (!judgment) return;
    if (!user) {
      await signIn();
      return;
    }
    try {
      await addDoc(collection(db, 'users', user.uid, 'notes'), {
        ownerId: user.uid,
        title: `Judgment: ${judgment.caseTitle}`.slice(0, 180),
        content: `Citation: ${judgment.citation}\nCourt: ${judgment.courtName}\nDate: ${judgment.decisionDate}\nStatutes: ${judgment.statutes.join(', ')}\n\nRatio / Headnote:\n${judgment.headnote}`.slice(
          0,
          8000
        ),
        category: 'bookmark',
        linkedSlug: judgment.slug.slice(0, 160),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `users/${user.uid}/notes`);
    }
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-[960px] px-4 sm:px-6 py-12">
        <div className="h-64 border border-[var(--border-hairline)] bg-[var(--bg-surface)] animate-pulse" />
      </div>
    );
  }

  if (!judgment) {
    return (
      <div className="mx-auto max-w-[960px] px-4 sm:px-6 py-16 text-center">
        <h1 className="font-display text-3xl font-semibold text-[var(--ink-primary)]">
          Judgment Record Not Found
        </h1>
        <p className="text-sm text-[var(--ink-muted)] mt-2">
          The requested judgment slug does not exist or has not been published by the Sole Owner.
        </p>
        <Link
          href="/judgments"
          className="inline-block mt-6 px-5 py-2.5 text-sm font-medium bg-[var(--accent-burgundy)] text-white"
        >
          Back to Daily Judgments Portal
        </Link>
      </div>
    );
  }

  const safeOfficialUrl = isSafeHttpsUrl(judgment.officialSourceUrl);
  const safePdfUrl = isSafeHttpsUrl(judgment.pdfUrl);

  return (
    <article className="mx-auto max-w-[960px] px-4 sm:px-6 py-10">
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Daily Judgments', href: '/daily-judgments' },
          { label: 'Judgments Archive', href: '/judgments' },
          { label: judgment.caseTitle },
        ]}
        parentHref="/judgments"
        parentLabel="Judgments Archive"
      />

      <header className="pb-6 border-b border-[var(--border-hairline)] space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <StatusIndicator
            kind={judgment.isSample || isDraftVerificationPending(judgment) ? 'unverified' : 'verified'}
            label={judgment.isSample ? 'Sample preview record' : isDraftVerificationPending(judgment) ? 'Draft — Legal Verification Pending' : 'Owner verified judgment'}
          />
          {judgment.documentClass && (
            <span className="px-2 py-0.5 text-[11px] font-mono-legal border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)]">
              {DOCUMENT_CLASS_LABELS[judgment.documentClass]}
            </span>
          )}
          <p className="text-xs font-mono-legal text-[var(--link-color)]">
            {judgment.courtName} · {judgment.citation} · Decided {judgment.decisionDate}
          </p>
        </div>
        <h1 className="type-chapter-heading text-3xl sm:text-4xl mt-2 leading-tight">
          {judgment.caseTitle}
        </h1>
        <p className="text-sm text-[var(--ink-muted)] mt-2">
          Bench / Authority: {judgment.bench}
          {judgment.caseNumbers && judgment.caseNumbers.length > 0
            ? ` · Case Nos: ${judgment.caseNumbers.join(', ')}`
            : ''}
          {judgment.orderSeries ? ` · Series: ${judgment.orderSeries}` : ''}
        </p>
        <p className="text-xs font-mono-legal text-[var(--ink-secondary)] mt-2">
          Key Statutes: {judgment.statutes.join(' · ')}
        </p>

        {/* Separated Legal, Source Posting, Gazette & Commencement Dates (P08.24–P08.25) */}
        {(judgment.sourcePostingDate ||
          judgment.academyPublicationDate ||
          judgment.gazettePublicationDate ||
          judgment.commencementDate ||
          judgment.effectiveDate ||
          judgment.revisionNumber) && (
          <dl className="mt-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 p-3.5 border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs">
            <div>
              <dt className="text-[var(--ink-muted)]">Decision Date</dt>
              <dd className="font-mono-legal text-[var(--ink-primary)]">{judgment.decisionDate}</dd>
            </div>
            {judgment.sourcePostingDate && (
              <div>
                <dt className="text-[var(--ink-muted)]">Source Posting</dt>
                <dd className="font-mono-legal text-[var(--ink-primary)]">{judgment.sourcePostingDate}</dd>
              </div>
            )}
            {judgment.academyPublicationDate && (
              <div>
                <dt className="text-[var(--ink-muted)]">Academy Published</dt>
                <dd className="font-mono-legal text-[var(--ink-primary)]">{judgment.academyPublicationDate}</dd>
              </div>
            )}
            {judgment.gazettePublicationDate && (
              <div>
                <dt className="text-[var(--ink-muted)]">Gazette Date</dt>
                <dd className="font-mono-legal text-[var(--ink-primary)]">{judgment.gazettePublicationDate}</dd>
              </div>
            )}
            {judgment.commencementDate && (
              <div>
                <dt className="text-[var(--ink-muted)]">Commencement Date</dt>
                <dd className="font-mono-legal text-[var(--ink-primary)]">{judgment.commencementDate}</dd>
              </div>
            )}
            {judgment.effectiveDate && (
              <div>
                <dt className="text-[var(--ink-muted)]">Effective Date</dt>
                <dd className="font-mono-legal text-[var(--ink-primary)]">{judgment.effectiveDate}</dd>
              </div>
            )}
            {judgment.revisionNumber && (
              <div>
                <dt className="text-[var(--ink-muted)]">Revision</dt>
                <dd className="font-mono-legal text-[var(--ink-primary)]">
                  Rev. {judgment.revisionNumber}
                  {judgment.contentHash ? ` (${judgment.contentHash.slice(0, 8)})` : ''}
                </dd>
              </div>
            )}
          </dl>
        )}

        {judgment.withdrawalReason && (
          <div className="mt-3 p-3.5 border border-[var(--accent-burgundy)] bg-[var(--bg-surface)] text-xs text-[var(--accent-burgundy)] flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-semibold">Notice of Editorial Withdrawal / Clarification</p>
              <p className="mt-0.5 text-[var(--ink-primary)]">{judgment.withdrawalReason}</p>
            </div>
          </div>
        )}

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => void handleBookmark()}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium bg-[var(--accent-navy)] text-white hover:opacity-95 whitespace-nowrap"
          >
            {saved ? <Check className="w-3.5 h-3.5" /> : <BookmarkPlus className="w-3.5 h-3.5" />}
            <span>{saved ? 'Bookmarked in Notebook' : 'Save to Chamber Notebook'}</span>
          </button>

          {safePdfUrl && (
            <a
              href={safePdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium bg-[var(--accent-burgundy)] text-white hover:bg-[var(--accent-burgundy-hover)] whitespace-nowrap"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Open Official PDF</span>
            </a>
          )}

          {safeOfficialUrl && (
            <a
              href={safeOfficialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium border border-[var(--border-hairline)] text-[var(--ink-primary)] hover:border-[var(--accent-burgundy)] whitespace-nowrap"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Verify on Official Court Portal</span>
            </a>
          )}

          <button
            type="button"
            onClick={() => setShowReport((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium border border-[var(--border-hairline)] text-[var(--ink-secondary)] hover:text-[var(--accent-burgundy)] whitespace-nowrap"
          >
            <Flag className="w-3.5 h-3.5" />
            <span>Report Citation Correction</span>
          </button>
        </div>
      </header>

      {/* Ratio Decidendi / Multilingual Headnote */}
      <section className="py-8 border-b border-[var(--border-hairline)] space-y-5">
        <div>
          <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)] mb-2">
            Concise Ratio Decidendi / Headnote
          </h2>
          <p className="text-base text-[var(--ink-secondary)] leading-relaxed legal-prose">
            {judgment.headnote}
          </p>
        </div>

        {(language === 'pa' || language === 'bilingual') && judgment.headnotePa && (
          <div className="p-5 bg-[var(--bg-surface)] border border-[var(--border-hairline)]">
            <p className="text-xs font-semibold text-[var(--accent-burgundy)] mb-1">
              ਪੰਜਾਬੀ ਸਾਰ (Punjabi Gurmukhi Headnote)
            </p>
            <p className="text-sm text-[var(--ink-primary)] leading-relaxed">
              {judgment.headnotePa}
            </p>
          </div>
        )}

        {language === 'hi' && judgment.headnoteHi && (
          <div className="p-5 bg-[var(--bg-surface)] border border-[var(--border-hairline)]">
            <p className="text-xs font-semibold text-[var(--accent-burgundy)] mb-1">
              हिन्दी सार (Hindi Headnote)
            </p>
            <p className="text-sm text-[var(--ink-primary)] leading-relaxed">
              {judgment.headnoteHi}
            </p>
          </div>
        )}
      </section>

      {/* Full Analytical Summary */}
      <section className="py-8 border-b border-[var(--border-hairline)]">
        <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)] mb-3">
          Full Case Analysis &amp; Practical Takeaways
        </h2>
        <div className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed whitespace-pre-line legal-prose">
          {judgment.fullSummary}
        </div>
      </section>

      {/* Flagged Academy Chapters (P08.24) */}
      {judgment.affectedLessonSlugs && judgment.affectedLessonSlugs.length > 0 && (
        <section className="py-6 border-b border-[var(--border-hairline)] space-y-3">
          <h2 className="font-display text-lg font-semibold text-[var(--ink-primary)]">
            Connected Academy Lessons Flagged for Review
          </h2>
          <div className="flex flex-wrap gap-2">
            {judgment.affectedLessonSlugs.map((lessonSlug) => {
              const found = ACADEMY_COURSES.flatMap((c) =>
                c.lessons.map((l) => ({ courseSlug: c.slug, lesson: l }))
              ).find((pair) => pair.lesson.slug === lessonSlug);
              if (!found) {
                return (
                  <span
                    key={lessonSlug}
                    className="px-2.5 py-1 text-xs font-mono-legal border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)]"
                  >
                    {lessonSlug}
                  </span>
                );
              }
              return (
                <Link
                  key={lessonSlug}
                  href={`/courses/${found.courseSlug}/${found.lesson.slug}`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--link-color)] hover:border-[var(--accent-burgundy)]"
                >
                  <BookOpen className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{found.lesson.title}</span>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* Source Correction & Local Variation Form (M11 / P07.14-P07.15) */}
      {showReport && (
        <div className="mt-8">
          <ReportErrorPanel
            targetType="judgment"
            targetId={judgment.id}
            targetTitle={judgment.caseTitle}
            currentRevision={judgment.revisionNumber ? `Rev. ${judgment.revisionNumber}` : 'v1.0'}
            defaultAffectedLabel={judgment.citation}
            defaultOpen={true}
          />
        </div>
      )}
    </article>
  );
}
