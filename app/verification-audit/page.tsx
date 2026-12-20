import type { Metadata } from 'next';
import { VerificationAuditClient } from '@/components/audit/VerificationAuditClient';

export const metadata: Metadata = {
  title: 'Verification Audit & Editorial Queue (Phase 53 & 54) | Criminal Law Practice Academy',
  description:
    'Sole-Owner Legal-Verification Audit Dashboard and 4-Part Editorial Review Queue across all CLPAV4 modules. Enforces all 7 Mandatory Legal-Architecture Corrections and Commercial/BCI Rule 36 hard locks.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function VerificationAuditPage() {
  return <VerificationAuditClient />;
}
