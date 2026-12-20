import type { Metadata } from 'next';
import { ReleaseReadinessClient } from '@/components/release/ReleaseReadinessClient';

export const metadata: Metadata = {
  title: 'Release Readiness Gate (Phase 55 & 65) | Criminal Law Practice Academy',
  description:
    'Deterministic 10-point pre-production release readiness gate across all 65 reconciled CLPAV4 phases. Strictly staging-only pending Sole-Owner sign-off.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function ReleaseReadinessPage() {
  return <ReleaseReadinessClient />;
}
