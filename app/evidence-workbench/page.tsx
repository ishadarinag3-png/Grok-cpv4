import type { Metadata } from 'next';
import { EvidenceWorkbenchClient } from '@/components/practice-lab/EvidenceWorkbenchClient';

export const metadata: Metadata = {
  title: 'Criminal Evidence Workbench (BSA 2023 & IEA 1872)',
  description:
    'Dedicated criminal evidence workbench covering witness examination, documentary exhibits, objections, and three-question electronic evidence analysis.',
  robots: { index: false, follow: false },
};

export default function EvidenceWorkbenchPage() {
  return <EvidenceWorkbenchClient />;
}
