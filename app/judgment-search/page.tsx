import type { Metadata } from 'next';
import { JudgmentSearchClient } from '@/components/research/JudgmentSearchClient';

export const metadata: Metadata = {
  title: 'Advanced Judgment & Citation Search · Criminal Law Practice Academy',
  description:
    'Phase 42 multi-facet judgment and citation search with strict 4-part Sole-Owner verification, evidence-gated precedent treatment badges, and Phase 41 statutory cross-links.',
  robots: { index: false, follow: false },
};

export default function JudgmentSearchPage() {
  return <JudgmentSearchClient />;
}
