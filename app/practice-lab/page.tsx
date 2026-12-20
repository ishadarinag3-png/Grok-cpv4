import type { Metadata } from 'next';
import { PunjabPracticeLabClient } from '@/components/practice-lab/PunjabPracticeLabClient';

export const metadata: Metadata = {
  title: 'Punjab Practice Lab — Judicial File Movement Tracker, Drafting & Virtual Courtroom',
  description:
    'Interactive criminal practice workbench around a single fictional Punjab matter: file movement tracker, scrutiny objections, drafting lab, virtual courtroom, next-hearing desk, and Sangrur/Sunam/High Court locality profiles.',
  robots: { index: false, follow: false },
};

const VALID_TABS = new Set([
  'tracker',
  'drafting',
  'courtroom',
  'hearing-desk',
  'localities',
]);

export default async function PracticeLabPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>;
}) {
  const { tab } = await searchParams;
  const initialTab =
    tab && VALID_TABS.has(tab)
      ? (tab as 'tracker' | 'drafting' | 'courtroom' | 'hearing-desk' | 'localities')
      : 'tracker';

  return <PunjabPracticeLabClient initialTab={initialTab} />;
}
