import type { Metadata } from 'next';
import { JudgmentsPortalClient } from '@/components/JudgmentsPortalClient';
import { parseJudgmentFilterFromSearchParams } from '@/lib/judgments-search';

export const metadata: Metadata = {
  title: 'Daily Judgments Portal',
  description:
    'Search verified Indian criminal law judgments, neutral citations, statutory sections (BNS, BNSS, BSA, NDPS, NI Act), and trilingual headnotes from the Supreme Court of India and Punjab & Haryana High Court.',
};

interface JudgmentsPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function JudgmentsPage({ searchParams }: JudgmentsPageProps) {
  const resolved = await searchParams;
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(resolved)) {
    if (typeof value === 'string') {
      params.set(key, value);
    } else if (Array.isArray(value) && typeof value[0] === 'string') {
      params.set(key, value[0]);
    }
  }
  const initialFilter = parseJudgmentFilterFromSearchParams(params);
  return <JudgmentsPortalClient initialFilter={initialFilter} />;
}
