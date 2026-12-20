import type { Metadata } from 'next';
import { SpecialStatutesClient } from '@/components/practice-lab/SpecialStatutesClient';

export const metadata: Metadata = {
  title: 'Special Criminal Statutes Workspaces (18 Subjects)',
  description:
    'Eighteen special criminal statute workspaces with independent commissioning checklists for formal title, ingredients, forum, procedure, bail, evidence, and authorities.',
  robots: { index: false, follow: false },
};

export default function SpecialStatutesPage() {
  return <SpecialStatutesClient />;
}
