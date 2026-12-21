'use client';

import React, { useState, useEffect } from 'react';
import {
  collection,
  query,
  where,
  limit,
  getDocs,
  addDoc,
  serverTimestamp,
} from 'firebase/firestore';
import { BookmarkPlus, Check } from 'lucide-react';
import { db, handleFirestoreError, OperationType } from '@/lib/firebase';
import { useAcademy } from '@/components/AcademyProvider';
import { CRIMINAL_CASE_ROADMAP } from '@/lib/legal-reference-data';
import type { RoadmapStageItem } from '@/lib/legal-data-types';

const PHASE_FILTERS = [
  'All Stages (00–17)',
  'Pre-Trial & Police',
  'Magistrate & Committal',
  'Trial & Evidence',
  'Judgment & Remedies',
] as const;

export function CriminalRoadmapSection() {
  const { language, user, signIn } = useAcademy();
  const [stages, setStages] = useState<RoadmapStageItem[]>(CRIMINAL_CASE_ROADMAP);
  const [selectedPhase, setSelectedPhase] = useState<(typeof PHASE_FILTERS)[number]>('All Stages (00–17)');
  const [activeId, setActiveId] = useState<string>(CRIMINAL_CASE_ROADMAP[0].id);
  const [savedStageId, setSavedStageId] = useState<string | null>(null);
  const [savingNote, setSavingNote] = useState(false);

  // Merge any Owner-published roadmap updates from Firestore
  useEffect(() => {
    const q = query(
      collection(db, 'roadmapStages'),
      where('status', '==', 'published'),
      limit(30)
    );
    getDocs(q)
      .then((snap) => {
        if (snap.empty) return;
        const overrides = new Map<string, Partial<RoadmapStageItem>>();
        snap.forEach((docSnap) => {
          const d = docSnap.data();
          overrides.set(String(d.stageCode || docSnap.id), {
            title: d.title,
            titlePa: d.titlePa || '',
            titleHi: d.titleHi || '',
            officeResponsible: d.officeResponsible,
            keyStatuteOld: d.keyStatuteOld || '',
            keyStatuteNew: d.keyStatuteNew || '',
            requiredDocument: d.requiredDocument || '',
            nextAction: d.nextAction || '',
            practicalTip: d.practicalTip || '',
          });
        });
        setStages(
          CRIMINAL_CASE_ROADMAP.map((base) => {
            const ov = overrides.get(base.stageCode);
            return ov ? { ...base, ...ov } : base;
          })
        );
      })
      .catch(() => {
        // Fallback smoothly to canonical built-in stages
      });
  }, []);

  const filtered =
    selectedPhase === 'All Stages (00–17)'
      ? stages
      : stages.filter((s) => s.phaseGroup === selectedPhase);

  const activeStage =
    filtered.find((s) => s.id === activeId) || filtered[0] || stages[0];

  const handleSaveToNotebook = async (stage: RoadmapStageItem) => {
    if (!user) {
      await signIn();
      return;
    }
    setSavingNote(true);
    try {
      await addDoc(collection(db, 'users', user.uid, 'notes'), {
        ownerId: user.uid,
        title: `Stage ${stage.stageCode}: ${stage.title}`.slice(0, 180),
        content: [
          `Office: ${stage.officeResponsible}`,
          `Old Law: ${stage.keyStatuteOld}`,
          `New Law: ${stage.keyStatuteNew}`,
          `Required Document: ${stage.requiredDocument}`,
          `Next Action: ${stage.nextAction}`,
          `Common Objection: ${stage.commonObjection}`,
          `Remedy: ${stage.remedyProcedure}`,
          `Chamber Tip: ${stage.practicalTip}`,
        ]
          .join('\n')
          .slice(0, 8000),
        category: 'checklist',
        linkedSlug: `roadmap-${stage.stageCode}`,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setSavedStageId(stage.id);
      setTimeout(() => setSavedStageId(null), 3000);
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `users/${user.uid}/notes`);
    } finally {
      setSavingNote(false);
    }
  };

  const renderStageTitle = (s: RoadmapStageItem) => {
    if (language === 'pa') return s.titlePa;
    if (language === 'hi') return s.titleHi;
    if (language === 'bilingual') return `${s.title} — ${s.titlePa}`;
    return s.title;
  };

  return (
    <section
      id="roadmap"
      className="py-16 border-b border-[var(--border-hairline)]"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wider uppercase text-[var(--accent-burgundy)] mb-2">
              Criminal Case Lifecycle · Stages 00 to 17
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[var(--ink-primary)] text-balance">
              From First Diary Report to High Court Quashing &amp; Appeal
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[var(--ink-secondary)]">
              Inspect every stage of a Punjab criminal case with exact ministerial offices, CrPC/BNSS correspondence, common courtroom objections, and practical remedies.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter case lifecycle phases"
            className="flex flex-wrap items-center gap-1 p-1 border border-[var(--border-hairline)] bg-[var(--bg-surface)]"
          >
            {PHASE_FILTERS.map((phase) => (
              <button
                key={phase}
                type="button"
                suppressHydrationWarning
                role="tab"
                aria-selected={selectedPhase === phase}
                onClick={() => {
                  setSelectedPhase(phase);
                  const nextFirst =
                    phase === 'All Stages (00–17)'
                      ? stages[0]
                      : stages.find((s) => s.phaseGroup === phase);
                  if (nextFirst) setActiveId(nextFirst.id);
                }}
                className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  selectedPhase === phase
                    ? 'bg-[var(--accent-navy)] text-white'
                    : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {phase}
              </button>
            ))}
          </div>
        </div>

        {/* Two-Zone Sandbox Layout: Stage Selector Rail + Detailed Operational Sheet */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 border border-[var(--border-hairline)] bg-[var(--bg-surface)] max-h-[560px] overflow-y-auto divide-y divide-[var(--border-hairline)]">
            {filtered.map((stage) => {
              const isSelected = stage.id === activeStage.id;
              return (
                <button
                  key={stage.id}
                  type="button"
                  suppressHydrationWarning
                  onClick={() => setActiveId(stage.id)}
                  className={`w-full text-left px-4 py-3.5 transition-colors flex items-start gap-3 ${
                    isSelected
                      ? 'bg-[var(--bg-subtle)]'
                      : 'hover:bg-[var(--bg-canvas)]/70'
                  }`}
                >
                  <span className="font-mono-legal text-xs font-semibold text-[var(--accent-burgundy)] pt-0.5 shrink-0 w-7">
                    {stage.stageCode}
                  </span>
                  <span className="block min-w-0">
                    <span className="block text-sm font-semibold text-[var(--ink-primary)] leading-snug">
                      {renderStageTitle(stage)}
                    </span>
                    <span className="block text-xs text-[var(--ink-muted)] mt-1 truncate">
                      {stage.phaseGroup} · {stage.keyStatuteNew}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-[var(--border-hairline)]">
              <div>
                <p className="text-xs text-[var(--ink-muted)] font-mono-legal">
                  Stage {activeStage.stageCode} · {activeStage.phaseGroup}
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--ink-primary)] mt-1">
                  {activeStage.title}
                </h3>
                {(language === 'pa' || language === 'bilingual') && (
                  <p className="text-base text-[var(--accent-burgundy)] mt-1">
                    {activeStage.titlePa}
                  </p>
                )}
                {language === 'hi' && (
                  <p className="text-base text-[var(--accent-burgundy)] mt-1">
                    {activeStage.titleHi}
                  </p>
                )}
              </div>

              <button
                type="button"
                suppressHydrationWarning
                disabled={savingNote}
                onClick={() => void handleSaveToNotebook(activeStage)}
                className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] hover:border-[var(--accent-burgundy)] transition-colors whitespace-nowrap shrink-0"
              >
                {savedStageId === activeStage.id ? (
                  <>
                    <Check className="w-4 h-4 text-[var(--accent-burgundy)]" />
                    <span>Saved to Notebook</span>
                  </>
                ) : (
                  <>
                    <BookmarkPlus className="w-4 h-4" />
                    <span>{user ? 'Save Stage Checklist' : 'Sign In to Save'}</span>
                  </>
                )}
              </button>
            </div>

            <dl className="mt-5 divide-y divide-[var(--border-hairline)] text-sm">
              <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
                <dt className="font-medium text-[var(--ink-muted)]">Who Performs</dt>
                <dd className="sm:col-span-2 text-[var(--ink-primary)]">{activeStage.whoPerforms}</dd>
              </div>
              <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
                <dt className="font-medium text-[var(--ink-muted)]">Responsible Office</dt>
                <dd className="sm:col-span-2 text-[var(--ink-primary)]">{activeStage.officeResponsible}</dd>
              </div>
              <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
                <dt className="font-medium text-[var(--ink-muted)]">Statutory Authority</dt>
                <dd className="sm:col-span-2 space-y-1">
                  <p className="font-mono-legal text-xs text-[var(--ink-primary)]">
                    New Law (from 01.07.2024): {activeStage.keyStatuteNew}
                  </p>
                  <p className="font-mono-legal text-xs text-[var(--ink-muted)]">
                    Old Law (Pre-01.07.2024 / Sec. 531 BNSS): {activeStage.keyStatuteOld}
                  </p>
                </dd>
              </div>
              <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
                <dt className="font-medium text-[var(--ink-muted)]">Required Document</dt>
                <dd className="sm:col-span-2 text-[var(--ink-primary)]">{activeStage.requiredDocument}</dd>
              </div>
              <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
                <dt className="font-medium text-[var(--ink-muted)]">Next Procedural Step</dt>
                <dd className="sm:col-span-2 text-[var(--ink-primary)]">{activeStage.nextAction}</dd>
              </div>
              <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
                <dt className="font-medium text-[var(--ink-muted)]">Common Objections</dt>
                <dd className="sm:col-span-2 text-[var(--ink-secondary)]">{activeStage.commonObjection}</dd>
              </div>
              <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
                <dt className="font-medium text-[var(--ink-muted)]">Remedy / Alternative</dt>
                <dd className="sm:col-span-2 text-[var(--ink-primary)]">{activeStage.remedyProcedure}</dd>
              </div>
            </dl>

            <div className="mt-5 p-4 bg-[var(--bg-canvas)] border border-[var(--border-hairline)]">
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-burgundy)] mb-1">
                Punjab Chamber Practice Note
              </p>
              <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                {activeStage.practicalTip}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
