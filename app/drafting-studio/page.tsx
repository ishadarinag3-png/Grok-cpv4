import type { Metadata } from 'next';
import { DraftingStudioClient } from '@/components/drafting/DraftingStudioClient';

export const metadata: Metadata = {
  title: 'Intelligent Legal Drafting Studio · Criminal Law Practice Academy',
  description:
    'Educational Punjab criminal-practice drafting studio with BNS/IPC & BNSS/CrPC cross-checks and mandatory advocate verification gates.',
  robots: { index: false, follow: false },
};

export default function DraftingStudioPage() {
  return <DraftingStudioClient />;
}
