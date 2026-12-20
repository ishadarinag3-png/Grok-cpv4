import type { Metadata } from 'next';
import { PracticeHubClient } from '@/components/hub/PracticeHubClient';

export const metadata: Metadata = {
  title: 'Unified Cross-Academy Search & Criminal-Practice Topic Hubs (Demo) | Criminal Law Practice Academy',
  description:
    'Search across CLPAV4 statutory mappings, synthetic judgments, precedent chains, Punjab updates, Punjabi-English lexicon, drafting templates, FIR dossiers, and courtroom scenarios with 5 Punjab criminal-practice topic hubs.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function PracticeHubPage() {
  return <PracticeHubClient />;
}
