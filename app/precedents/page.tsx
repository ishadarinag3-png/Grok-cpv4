import type { Metadata } from 'next';
import { PrecedentLibraryClient } from '@/components/precedents/PrecedentLibraryClient';

export const metadata: Metadata = {
  title: 'Precedent Library & Citation Inspector',
  description:
    'Versioned Indian criminal precedent library with separated ratio decidendi and obiter dicta, sentence-to-pinpoint citation inspector, official source registry, and editorially reviewed study change notices.',
};

export default function PrecedentsPage() {
  return <PrecedentLibraryClient />;
}
