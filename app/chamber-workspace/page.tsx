import type { Metadata } from 'next';
import { ChamberWorkspaceClient } from '@/components/chamber/ChamberWorkspaceClient';

export const metadata: Metadata = {
  title: 'Research Folders, Chamber & Commercial Tiers (Demo) | Criminal Law Practice Academy',
  description:
    'Non-sensitive research folders, printable non-filing-ready courtroom briefs, synthetic Punjab chamber delegation, and owner-configurable 5-tier demo entitlements with payments and paid AI hard-disabled.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function ChamberWorkspacePage() {
  return <ChamberWorkspaceClient />;
}
