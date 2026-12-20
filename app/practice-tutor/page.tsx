import type { Metadata } from 'next';
import { PracticeTutorClient } from '@/components/tutor/PracticeTutorClient';

export const metadata: Metadata = {
  title: 'Practice Tutor & Study Analytics (Phase 63 & 52) | Criminal Law Practice Academy',
  description:
    'Deterministic offline-safe Punjab criminal-practice issue-spotting tutor and guided study analytics for Sangrur, Sunam & P&H High Court trainees. Zero external paid AI; strictly non-filing-ready educational practice.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function PracticeTutorPage() {
  return <PracticeTutorClient />;
}
