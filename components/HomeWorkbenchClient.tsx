'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { ReadingToolbar } from '@/components/ui/ReadingToolbar';
import { HeroSection } from '@/components/home/HeroSection';
import { PracticalQuestionLauncher } from '@/components/home/PracticalQuestionLauncher';
import { ContinueLearningSection } from '@/components/home/ContinueLearningSection';
import { CriminalRoadmapSection } from '@/components/CriminalRoadmapSection';
import { PracticeDirectoriesSection } from '@/components/home/PracticeDirectoriesSection';
import { EvidenceSpotlightSection } from '@/components/home/EvidenceSpotlightSection';
import { JudgmentsHomeSection } from '@/components/home/JudgmentsHomeSection';
import { TerminologyOfDaySection } from '@/components/home/TerminologyOfDaySection';
import { DashboardAndToolsSection } from '@/components/home/DashboardAndToolsSection';
import { StatuteTransitionSection } from '@/components/home/StatuteTransitionSection';
const AiChamberSection = dynamic(() => import('@/components/AiChamberSection').then((m) => m.AiChamberSection), { ssr: true });
const EditableDiagramStudio = dynamic(() => import('@/components/EditableDiagramStudio').then((m) => m.EditableDiagramStudio), { ssr: true });
const DraftingLabSection = dynamic(() => import('@/components/DraftingLabSection').then((m) => m.DraftingLabSection), { ssr: true });

/**
 * Modular Phase 02 Homepage Orchestrator (P02.16, E02.01)
 * Preserves all Phase 01 interactive workbenches while delivering the complete
 * 13-section Roman legal academy homepage architecture.
 */
export function HomeWorkbenchClient() {
  return (
    <div>
      {/* Persistent Language, Display Mode & Focused Reading Ergonomics Bar */}
      <ReadingToolbar showJurisdiction />

      {/* Section 2: Roman Hero with Original Lady Justice Artwork & Animated Bronze Scales */}
      <HeroSection />
      <section className="mx-auto max-w-6xl px-4 sm:px-8 py-6">
        <Link className="block rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 hover:border-[var(--accent-burgundy)]" href="/advanced-practice">
          <p className="font-display text-2xl font-semibold">Advanced Punjab Criminal Practice</p>
          <p lang="pa" className="mt-1">ਪੰਜਾਬ ਦੀ ਅਦਾਲਤੀ ਪ੍ਰੈਕਟਿਸ</p>
          <p className="text-sm mt-2">Phases 20–30 · Court offices, vernacular, case files, drafting and cross-examination · Private practice preview</p>
          <span className="block underline mt-2">Explore advanced workspaces</span>
        </Link>
        <Link className="mt-3 block rounded-lg border border-[var(--border-ornamental)] bg-[var(--bg-surface)] p-5 hover:border-[var(--accent-burgundy)]" href="/development-roadmap">
          <p className="font-display text-2xl font-semibold">40-phase development roadmap</p>
          <p lang="pa" className="mt-1">ਅਕੈਡਮੀ ਦੇ 40 ਪੜਾਅ</p>
          <p className="text-sm mt-2">Explore academic workspaces, engineering requirements and fictional training in the original Roman-themed academy.</p>
          <span className="block underline mt-2">Open the roadmap and training workbenches</span>
        </Link>
      </section>

      {/* Section 3: Practical Question Launcher — "Where Does This File Go Next?" */}
      <PracticalQuestionLauncher />

      {/* Section 4: Continue Learning (Truthful Empty State / Real Progress) */}
      <ContinueLearningSection />

      {/* Section 5: Criminal Case Lifecycle Roadmap (00–17) — Preserved & Accessible */}
      <CriminalRoadmapSection />

      {/* Section 6: 14 Frequently Used Practice Directories + Active Modules 00–04 */}
      <PracticeDirectoriesSection />

      {/* Section 7: Evidence Law Spotlight (BSA / IEA / Cross-Examination / Exhibits) */}
      <EvidenceSpotlightSection />

      {/* Sections 8 & 9: Landmark Judgments & Daily Judgments (Official Court Portals) */}
      <JudgmentsHomeSection />

      {/* Section 10: Legal Terminology of the Day & Punjab Criminal Court Glossary */}
      <TerminologyOfDaySection />

      {/* Sections 11 & 12: Learning Dashboard Preview, 8 Practice Tools, Julius Caesar Cultural Visual & Proposed Access Models */}
      <DashboardAndToolsSection />

      {/* Preserved Interactive Workbenches (M02 Continuity) */}
      <StatuteTransitionSection />
      <AiChamberSection />
      <EditableDiagramStudio />
      <DraftingLabSection />
    </div>
  );
}
