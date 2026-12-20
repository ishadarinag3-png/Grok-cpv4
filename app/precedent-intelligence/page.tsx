import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { PrecedentIntelligenceClient } from '@/components/research/PrecedentIntelligenceClient';

export const metadata: Metadata = {
  title: 'Evidence-Backed Precedent Intelligence · Criminal Law Practice Academy',
  description:
    'Phase 43 evidence-backed precedent intelligence: inspect citing and cited relationships, exact paragraph/excerpt citations, and 4-part Sole-Owner verification records. Never assumes good_law.',
  robots: { index: false, follow: false },
};

export default function PrecedentIntelligencePage() {
  return (
    <Suspense fallback={<div className="max-w-6xl mx-auto px-4 py-10 text-sm">Loading Precedent Intelligence…</div>}>
      <PrecedentIntelligenceClient />
    </Suspense>
  );
}
