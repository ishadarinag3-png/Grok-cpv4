import type { Metadata } from 'next';
import { LegalDigestsBilingualClient } from '@/components/digests/LegalDigestsBilingualClient';

export const metadata: Metadata = {
  title: 'Personalised Legal Digests & Bilingual Punjabi-English Hub (Demo) | Criminal Law Practice Academy',
  description:
    'Configurable Punjab criminal-practice legal digests and deterministic offline-safe Punjabi (Gurmukhi), English, and Hindi courtroom phrasebook with paid AI hard-disabled.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function LegalDigestsPage() {
  return <LegalDigestsBilingualClient />;
}
