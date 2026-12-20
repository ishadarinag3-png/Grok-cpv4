import type { Metadata } from 'next';
import { CourtroomSimulatorClient } from '@/components/courtroom/CourtroomSimulatorClient';

export const metadata: Metadata = {
  title: 'Virtual Courtroom Simulator · Criminal Law Practice Academy',
  description:
    'Interactive fictional Punjab criminal-practice courtroom simulator for Sangrur Sessions, Sunam SDJM, and Punjab trial practice with strict memory-only privacy enforcement.',
  robots: { index: false, follow: false },
};

export default function CourtroomSimulatorPage() {
  return <CourtroomSimulatorClient />;
}
