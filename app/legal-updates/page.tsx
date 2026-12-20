import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { PunjabLegalUpdatesClient } from '@/components/updates/PunjabLegalUpdatesClient';

export const metadata: Metadata = {
  title: 'Punjab Legal News & Judgment Intelligence Centre · Criminal Law Practice Academy',
  description:
    'Phase 46 official-source Punjab & Haryana High Court, Supreme Court of India, and Sangrur/Sunam District legal updates desk with 3-stage Sole-Owner 4-part verification.',
  robots: { index: false, follow: false },
};

export default function PunjabLegalUpdatesPage() {
  return (
    <Suspense fallback={<div className="max-w-6xl mx-auto px-4 py-10 text-sm">Loading Punjab Legal Updates…</div>}>
      <PunjabLegalUpdatesClient />
    </Suspense>
  );
}
