import type { Metadata } from 'next';
import { CoursesDirectoryClient } from '@/components/CoursesDirectoryClient';

export const metadata: Metadata = {
  title: 'Directory-First Criminal Practice Curriculum (Modules 00–10)',
  description:
    'Complete 11-module canonical Indian criminal litigation curriculum covering Punjab court orientation, FIR & remand, bail, NDPS, electronic evidence, Superdari, trial practice, BSA 2023 proof, cross-examination, appeals, and Magistrate private complaints.',
  robots: { index: false, follow: false },
};

export default function CoursesDirectoryPage() {
  return <CoursesDirectoryClient />;
}
