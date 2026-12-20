import type { Metadata, Viewport } from 'next';
import {
  Cinzel,
  Source_Serif_4,
  Plus_Jakarta_Sans,
  IBM_Plex_Mono,
  Noto_Sans_Gurmukhi,
  Noto_Sans_Devanagari,
} from 'next/font/google';
import './globals.css';
import { AcademyProvider } from '@/components/AcademyProvider';
import { AppShell } from '@/components/AppShell';

const cinzel = Cinzel({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

const sourceSerif = Source_Serif_4({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const ibmMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
  display: 'swap',
});

const notoGurmukhi = Noto_Sans_Gurmukhi({
  subsets: ['gurmukhi'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-gurmukhi',
  display: 'swap',
});

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ['devanagari'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-devanagari',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F8F4EA' },
    { media: '(prefers-color-scheme: dark)', color: '#17263D' },
  ],
};

export const metadata: Metadata = {
  title: {
    default: 'Criminal Law Practice Academy — Developed by Shergill',
    template: '%s | Criminal Law Practice Academy',
  },
  description:
    'Criminal Law Practice Academy (Developed by Shergill) — Learn the Law. Understand the Courts. Practise Independently. Practical Indian criminal litigation education focusing on Punjab, Sangrur District Courts, Sunam Court Complex, and the Punjab & Haryana High Court.',
  robots: {
    index: false,
    follow: false,
  },
  openGraph: {
    title: 'Criminal Law Practice Academy — Developed by Shergill',
    description:
      'Learn the Law. Understand the Courts. Practise Independently. Practical Indian criminal litigation academy, BNS/BNSS/BSA transitions, and Daily Judgments Portal.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Criminal Law Practice Academy — Developed by Shergill',
    description:
      'Indian Criminal Law Practice Academy and Daily Judgments Portal focusing on Punjab, Sangrur, Sunam, and the Punjab & Haryana High Court.',
  },
};

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('clpa_theme');var r=document.documentElement;if(t==='imperial'){r.classList.add('dark');}else if(t==='reading'){r.classList.add('reading-mode');}var w=localStorage.getItem('clpa_reading_width');if(w){r.dataset.readingWidth=w;}var s=localStorage.getItem('clpa_reading_size');if(s){r.dataset.readingSize=s;}}catch(e){}})();`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${cinzel.variable} ${sourceSerif.variable} ${jakarta.variable} ${ibmMono.variable} ${notoGurmukhi.variable} ${notoDevanagari.variable}`}
      suppressHydrationWarning
    >
      <body suppressHydrationWarning className="min-h-screen">
        <script
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }}
        />
        <AcademyProvider>
          <AppShell>{children}</AppShell>
        </AcademyProvider>
      </body>
    </html>
  );
}
