import type { Metadata } from 'next';
import { AdvocateDiaryClient } from '@/components/diary/AdvocateDiaryClient';

export const metadata: Metadata = {
  title: 'Digital Advocate Diary · Criminal Law Practice Academy',
  description:
    'Synthetic Punjab criminal-practice cause list, adjournment register, and limitation reminder workspace with strict memory-only privacy enforcement.',
  robots: { index: false, follow: false },
};

export default function AdvocateDiaryPage() {
  return <AdvocateDiaryClient />;
}
