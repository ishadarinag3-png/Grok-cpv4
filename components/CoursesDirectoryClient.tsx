'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { collection, getDocs, limit, query, where } from 'firebase/firestore';
import { ArrowRight, BookOpen, CheckCircle2, Search } from 'lucide-react';
import { db } from '@/lib/firebase';
import dynamic from 'next/dynamic';
import { ACADEMY_COURSE_CATALOG as ACADEMY_COURSES } from '@/lib/course-catalog';
import type { AcademyCourse, CourseCatalogEntry } from '@/lib/legal-data-types';
import { useAcademy } from '@/components/AcademyProvider';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { EmptyState } from '@/components/ui/States';
const Phase11ComplaintJourneyPanel = dynamic(() => import('@/components/courses/Phase11ComplaintJourneyPanel').then((m) => m.Phase11ComplaintJourneyPanel), { ssr: true });
const Phase12CustodyBailOfficesPanel = dynamic(() => import('@/components/courses/Phase12CustodyBailOfficesPanel').then((m) => m.Phase12CustodyBailOfficesPanel), { ssr: true });
const Phase13MedicalForensicRecordsPanel = dynamic(() => import('@/components/courses/Phase13MedicalForensicRecordsPanel').then((m) => m.Phase13MedicalForensicRecordsPanel), { ssr: true });
const Phase14ExhibitsElectronicEvidencePanel = dynamic(() => import('@/components/courses/Phase14ExhibitsElectronicEvidencePanel').then((m) => m.Phase14ExhibitsElectronicEvidencePanel), { ssr: true });
const Phase15TrialAdvocacyPanel = dynamic(() => import('@/components/courses/Phase15TrialAdvocacyPanel').then((m) => m.Phase15TrialAdvocacyPanel), { ssr: true });
const Phase16VigilanceNdpsArmsPanel = dynamic(() => import('@/components/courses/Phase16VigilanceNdpsArmsPanel').then((m) => m.Phase16VigilanceNdpsArmsPanel), { ssr: true });
const Phase17MatrimonialProtectiveRemediesPanel = dynamic(() => import('@/components/courses/Phase17MatrimonialProtectiveRemediesPanel').then((m) => m.Phase17MatrimonialProtectiveRemediesPanel), { ssr: true });
const Phase18MotorAccidentsMactPanel = dynamic(() => import('@/components/courses/Phase18MotorAccidentsMactPanel').then((m) => m.Phase18MotorAccidentsMactPanel), { ssr: true });
const Phase19PunjabSpecialCyberFinancialPanel = dynamic(() => import('@/components/courses/Phase19PunjabSpecialCyberFinancialPanel').then((m) => m.Phase19PunjabSpecialCyberFinancialPanel), { ssr: true });
const Phase18PracticeSupplement = dynamic(() => import('@/components/courses/Phase18PracticeSupplement').then((m) => m.Phase18PracticeSupplement), { ssr: true });
const EssentialLawBooksReference = dynamic(() => import('@/components/courses/EssentialLawBooksReference').then((m) => m.EssentialLawBooksReference), { ssr: true });
import { AcademicPhase01CompanionPanel } from '@/components/AcademicPhase01CompanionPanel';
import { AcademicPhasesCompanionPanel } from '@/components/AcademicPhasesCompanionPanel';

type TrackFilter = 'all' | 'pre-trial' | 'special-property' | 'trial-evidence' | 'appellate-remedies';

interface CustomCourseRow {
  id: string;
  slug: string;
  moduleNumber: number;
  title: string;
  titlePa?: string;
  titleHi?: string;
  subjectTag: string;
  jurisdictionFocus?: string;
  summary: string;
}

const TRACK_FILTERS: Array<{ id: TrackFilter; label: string }> = [
  { id: 'all', label: 'All Modules (00–10)' },
  { id: 'pre-trial', label: 'Orientation, FIR & Bail (00–02)' },
  { id: 'special-property', label: 'NDPS, Forensics & Superdari (03–05)' },
  { id: 'trial-evidence', label: 'Trial, BSA Evidence & Cross-Exam (06–08)' },
  { id: 'appellate-remedies', label: 'Appeals, Quashing & Complaints (09–10)' },
];

function matchesTrack(moduleNumber: number, track: TrackFilter): boolean {
  if (track === 'all') return true;
  if (track === 'pre-trial') return moduleNumber >= 0 && moduleNumber <= 2;
  if (track === 'special-property') return moduleNumber >= 3 && moduleNumber <= 5;
  if (track === 'trial-evidence') return moduleNumber >= 6 && moduleNumber <= 8;
  return moduleNumber >= 9;
}

export function CoursesDirectoryClient() {
  const { language, progressMap } = useAcademy();
  const [track, setTrack] = useState<TrackFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [ownerCourses, setOwnerCourses] = useState<CustomCourseRow[]>([]);

  useEffect(() => {
    let cancelled = false;
    const q = query(
      collection(db, 'courses'),
      where('status', '==', 'published'),
      limit(30)
    );
    getDocs(q)
      .then((snap) => {
        if (cancelled || snap.empty) return;
        const rows: CustomCourseRow[] = [];
        const baseIds = new Set(ACADEMY_COURSES.map((c) => c.id));
        snap.forEach((docSnap) => {
          if (baseIds.has(docSnap.id)) return;
          const d = docSnap.data();
          rows.push({
            id: docSnap.id,
            slug: String(d.slug || docSnap.id),
            moduleNumber: Number(d.moduleNumber ?? 11),
            title: String(d.title || ''),
            titlePa: d.titlePa ? String(d.titlePa) : undefined,
            titleHi: d.titleHi ? String(d.titleHi) : undefined,
            subjectTag: String(d.subjectTag || 'Published Module'),
            jurisdictionFocus: d.jurisdictionFocus ? String(d.jurisdictionFocus) : 'Punjab & India',
            summary: String(d.summary || ''),
          });
        });
        rows.sort((a, b) => a.moduleNumber - b.moduleNumber);
        setOwnerCourses(rows);
      })
      .catch(() => {
        // Fallback cleanly to canonical bundled modules
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const totalLessons = ACADEMY_COURSES.reduce((sum, c) => sum + c.lessons.length, 0);
  const completedLessons = ACADEMY_COURSES.reduce(
    (sum, c) => sum + c.lessons.filter((l) => progressMap[l.id]?.completed).length,
    0
  );

  const filteredCourses = useMemo<Array<AcademyCourse | CourseCatalogEntry>>(() => {
    const q = searchQuery.trim().toLowerCase();
    return ACADEMY_COURSES.filter((course) => {
      if (!matchesTrack(course.moduleNumber, track)) return false;
      if (!q) return true;
      return (
        course.title.toLowerCase().includes(q) ||
        course.titlePa.includes(searchQuery.trim()) ||
        course.titleHi.includes(searchQuery.trim()) ||
        course.subjectTag.toLowerCase().includes(q) ||
        course.summary.toLowerCase().includes(q) ||
        course.lessons.some(
          (l) =>
            l.title.toLowerCase().includes(q) ||
            l.governingStatute.toLowerCase().includes(q)
        )
      );
    });
  }, [track, searchQuery]);

  return (
    <div className="mx-auto max-w-[1240px] px-4 sm:px-6 py-10">
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Practice Directories', href: '/#practice-directories' },
          { label: 'Canonical Curriculum (Modules 00–10)' },
        ]}
        parentHref="/#practice-directories"
        parentLabel="Practice Directories"
        showRoadmapReturn
      />

      {/* Editorial Header */}
      <header className="pb-8 border-b border-[var(--border-hairline)] flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-wider uppercase text-[var(--link-color)] mb-2">
            Directory-First Canonical Curriculum · Modules 00 to 10
          </p>
          <h1 className="type-chapter-heading text-3xl sm:text-4xl lg:text-5xl text-balance">
            Criminal Law Practice Curriculum Directory
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed">
            Eleven structured, trilingual criminal litigation modules engineered around the real procedural sequence of Punjab trial courts (Sunam &amp; Sangrur) and the Punjab and Haryana High Court—covering both pre-01 July 2024 transitional law and BNS/BNSS/BSA 2023.
          </p>
        </div>

        <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-5 py-4 shrink-0 min-w-[220px]">
          <p className="text-xs text-[var(--ink-muted)]">Canonical Progress</p>
          <p className="font-mono-legal text-2xl font-semibold text-[var(--ink-primary)] tabular-nums mt-1">
            {completedLessons} / {totalLessons} Lessons
          </p>
          <p className="text-[11px] text-[var(--ink-muted)] mt-1">
            {ACADEMY_COURSES.length} Modules Active · Free Educational Access
          </p>
        </div>
      </header>

      {/* Subject Phase Jump Links */}
      <nav aria-label="Subject phase modules on this page" className="pt-5 flex flex-wrap items-center gap-2 text-xs">
        <span className="font-semibold uppercase tracking-wider text-[var(--ink-muted)]">Jump to subject module:</span>
        <a
          href="#phase11-complaint-to-police-report"
          className="px-3 py-1.5 border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--link-color)] hover:underline"
        >
          Phase 11 · Complaint to Police Report
        </a>
        <a
          href="#phase12-custody-bail-offices"
          className="px-3 py-1.5 border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--link-color)] hover:underline"
        >
          Phase 12 · Custody, Bail &amp; Court Offices
        </a>
        <a
          href="#phase13-medical-forensic-records"
          className="px-3 py-1.5 border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--link-color)] hover:underline"
        >
          Phase 13 · Medical &amp; Forensic Records
        </a>
        <a
          href="#phase14-exhibits-electronic-evidence"
          className="px-3 py-1.5 border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--link-color)] hover:underline"
        >
          Phase 14 · Exhibits &amp; Electronic Evidence
        </a>
        <a
          href="#phase15-trial-advocacy"
          className="px-3 py-1.5 border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--link-color)] hover:underline"
        >
          Phase 15 · Trial Advocacy
        </a>
        <a
          href="#phase16-vigilance-ndps-arms"
          className="px-3 py-1.5 border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--link-color)] hover:underline"
        >
          Phase 16 · Vigilance, NDPS &amp; Arms Act
        </a>
        <a
          href="#phase17-matrimonial-protective-remedies"
          className="px-3 py-1.5 border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--link-color)] hover:underline"
        >
          Phase 17 · Matrimonial &amp; Protective Remedies
        </a>
        <a
          href="#phase18-motor-accidents-mact"
          className="px-3 py-1.5 border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--link-color)] hover:underline"
        >
          Phase 18 · Motor Accidents &amp; MACT
        </a>
        <a
          href="#phase19-punjab-special-cyber-financial"
          className="px-3 py-1.5 border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--link-color)] hover:underline"
        >
          Phase 19 · Punjab Special, Cyber &amp; Financial
        </a>
      </nav>

      {/* Search & Track Filter Controls */}
      <div className="py-6 border-b border-[var(--border-hairline)] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search
            className="w-4 h-4 text-[var(--ink-muted)] absolute left-3.5 top-1/2 -translate-y-1/2"
            aria-hidden="true"
          />
          <input
            type="search"
            suppressHydrationWarning
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Filter canonical curriculum modules"
            placeholder="Filter by module, statute (BNSS, BSA, NDPS, NI Act), or Punjabi term..."
            className="w-full pl-10 pr-4 py-2.5 text-sm border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)]"
          />
        </div>

        <div
          className="flex flex-wrap items-center gap-1 p-1 border border-[var(--border-hairline)] bg-[var(--bg-surface)]"
          role="group"
          aria-label="Filter curriculum by litigation track"
        >
          {TRACK_FILTERS.map((item) => (
            <button
              key={item.id}
              type="button"
              suppressHydrationWarning
              aria-pressed={track === item.id}
              onClick={() => setTrack(item.id)}
              className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 min-h-[36px] ${
                track === item.id
                  ? 'bg-[var(--accent-burgundy)] text-white'
                  : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Module Catalogue Grid */}
      <section className="py-8" aria-label="Canonical Curriculum Modules">
        {filteredCourses.length === 0 ? (
          <EmptyState
            statusKind="info"
            statusLabel="No matching modules"
            title="No Curriculum Modules Match Your Filter"
            description="Clear the search keyword or switch back to All Modules (00–10) to inspect the complete canonical syllabus."
            actionHref="/#roadmap"
            actionLabel="Inspect Criminal Case Roadmap (00–17)"
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCourses.map((course) => {
              const moduleCode = String(course.moduleNumber).padStart(2, '0');
              const doneCount = course.lessons.filter(
                (l) => progressMap[l.id]?.completed
              ).length;
              const allDone = doneCount === course.lessons.length && course.lessons.length > 0;
              const firstLesson = course.lessons[0];

              return (
                <article
                  key={course.id}
                  className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] flex flex-col justify-between"
                >
                  <div className="p-6 space-y-3">
                    <div className="flex items-center justify-between gap-2 text-xs text-[var(--ink-muted)] font-mono-legal tabular-nums">
                      <span>
                        Module {moduleCode} · {course.subjectTag}
                      </span>
                      <span>
                        {course.lessons.length}{' '}
                        {course.lessons.length === 1 ? 'Chapter' : 'Chapters'}
                      </span>
                    </div>

                    <h2 className="font-display text-xl font-semibold text-[var(--ink-primary)] leading-snug">
                      <Link
                        href={`/courses/${course.slug}`}
                        className="hover:text-[var(--link-color)] transition-colors"
                      >
                        {language === 'pa'
                          ? course.titlePa
                          : language === 'hi'
                            ? course.titleHi
                            : course.title}
                      </Link>
                    </h2>

                    {language === 'bilingual' && (
                      <p lang="pa" className="font-gurmukhi text-sm text-[var(--link-color)]">
                        {course.titlePa}
                      </p>
                    )}

                    <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                      {language === 'pa' ? course.summaryPa : course.summary}
                    </p>

                    <p className="text-xs text-[var(--ink-muted)] pt-1">
                      Jurisdiction: {course.jurisdictionFocus}
                    </p>

                    {/* Compact Chapter Preview List */}
                    <ul className="pt-3 border-t border-[var(--border-hairline)] space-y-1.5 text-xs">
                      {course.lessons.map((lesson, idx) => {
                        const lessonDone = Boolean(progressMap[lesson.id]?.completed);
                        return (
                          <li key={lesson.id} className="flex items-start justify-between gap-2">
                            <Link
                              href={`/courses/${course.slug}/${lesson.slug}`}
                              className="text-[var(--ink-primary)] hover:text-[var(--link-color)] hover:underline leading-snug"
                            >
                              {idx + 1}. {lesson.title}
                            </Link>
                            {lessonDone && (
                              <CheckCircle2
                                className="w-3.5 h-3.5 text-[var(--status-success-fg)] shrink-0 mt-0.5"
                                aria-label="Completed"
                              />
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  <div className="px-6 py-4 border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)]/55 flex items-center justify-between gap-3">
                    <span className="text-xs text-[var(--ink-muted)] inline-flex items-center gap-1.5 tabular-nums">
                      {allDone ? (
                        <>
                          <CheckCircle2
                            className="w-3.5 h-3.5 text-[var(--status-success-fg)]"
                            aria-hidden="true"
                          />
                          <span>Completed ({doneCount}/{course.lessons.length})</span>
                        </>
                      ) : (
                        <>
                          <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>
                            {doneCount}/{course.lessons.length} done
                          </span>
                        </>
                      )}
                    </span>

                    <div className="flex items-center gap-3 text-xs font-semibold">
                      <Link
                        href={`/courses/${course.slug}`}
                        className="text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:underline whitespace-nowrap"
                      >
                        Overview
                      </Link>
                      {firstLesson && (
                        <Link
                          href={`/courses/${course.slug}/${firstLesson.slug}`}
                          className="inline-flex items-center gap-1 text-[var(--link-color)] hover:underline whitespace-nowrap"
                        >
                          <span>Start</span>
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </Link>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Academic Content Phase 01 (AC01) — Additive Deep Study Companion */}
      <AcademicPhase01CompanionPanel />

      {/* Academic Content Phases AC02 (Phase 12) & AC03 (Phase 13) — Additive Deep Study Companions (Neon High) */}
      <AcademicPhasesCompanionPanel />

      {/* Phase 11 — Complaint to Police Report Bilingual Subject Module */}
      <Phase11ComplaintJourneyPanel />

      {/* Phase 12 — Custody, Bail & Court Offices Bilingual Subject Module */}
      <Phase12CustodyBailOfficesPanel />

      {/* Phase 13 — Medical & Forensic Records Bilingual Subject Module */}
      <Phase13MedicalForensicRecordsPanel />

      {/* Phase 14 — Exhibits & Electronic Evidence Bilingual Subject Module */}
      <Phase14ExhibitsElectronicEvidencePanel />

      {/* Phase 15 — Trial Advocacy Bilingual Subject Module */}
      <Phase15TrialAdvocacyPanel />

      {/* Phase 16 — Vigilance, NDPS & Arms Act Bilingual Subject Module */}
      <Phase16VigilanceNdpsArmsPanel />

      {/* Phase 17 — Matrimonial & Protective Remedies Bilingual Subject Module */}
      <Phase17MatrimonialProtectiveRemediesPanel />

      {/* Phase 18 — Motor Accidents, Rash & Negligent Driving & MACT Coordination Subject Module */}
      <Phase18MotorAccidentsMactPanel />

      {/* Phase 18 supplement — motor accident practice points (Gemini research notes) */}
      <Phase18PracticeSupplement />

      {/* Phase 19 — Punjab Special Statutes, Cyber & Financial Crime Files Subject Module */}
      <Phase19PunjabSpecialCyberFinancialPanel />

      {/* Reference — Essential Law Books & Bare Acts */}
      <EssentialLawBooksReference />

      {/* Owner-Published Custom Firestore Modules (if any) */}
      {ownerCourses.length > 0 && (
        <section className="pt-8 border-t border-[var(--border-hairline)] space-y-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--link-color)]">
              Owner-Published Supplemental Modules · Firestore Live
            </p>
            <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)] mt-1">
              Additional Chambers Curriculum
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ownerCourses.map((c) => (
              <article
                key={c.id}
                className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 space-y-2"
              >
                <p className="font-mono-legal text-xs text-[var(--ink-muted)]">
                  Module {String(c.moduleNumber).padStart(2, '0')} · {c.subjectTag}
                </p>
                <h3 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
                  {c.title}
                </h3>
                {c.titlePa && (
                  <p lang="pa" className="font-gurmukhi text-xs text-[var(--link-color)]">
                    {c.titlePa}
                  </p>
                )}
                <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">{c.summary}</p>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
