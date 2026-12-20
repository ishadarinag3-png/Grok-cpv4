import type { Metadata } from 'next';
import Link from 'next/link';
import plan from '@/lib/final-phase-plan.json';
import { PHASES } from '@/lib/advanced-practice/catalogue';
import { DATA } from '@/public/demo/data.mjs';
import { ReadingToolbar } from '@/components/ui/ReadingToolbar';
import { LadyJusticeArtwork } from '@/components/LadyJusticeArtwork';
import { FinalPhaseLabs } from '@/components/development/FinalPhaseLabs';

export const metadata: Metadata = { title: '40-phase academy roadmap', robots: { index: false, follow: false } };
const foundationLinks: Record<number, { href: string; label: string }> = {
  1: { href: '/', label: 'Academy home' }, 2: { href: '/design-system', label: 'Roman design system' },
  3: { href: '/courses', label: 'Course directory' }, 5: { href: '/notebook', label: 'Learner notebook' },
  6: { href: '/practice-lab', label: 'Punjab practice lab' }, 7: { href: '/precedents', label: 'Precedents and sources' },
  8: { href: '/daily-judgments', label: 'Official courts and judgments' },
};
const card = 'border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 sm:p-5 space-y-2';
const navLink = 'inline-flex min-h-11 items-center underline underline-offset-4 font-medium';
export default function DevelopmentRoadmapPage() {
  return <div>
    <ReadingToolbar showJurisdiction />
    <div className="mx-auto max-w-6xl space-y-9 px-4 py-6 sm:px-8">
      <nav className="text-sm" aria-label="Roadmap breadcrumb"><Link href="/" className="underline">Academy home</Link> / 40-phase development roadmap</nav>
      <header className="grid gap-6 lg:grid-cols-2 items-center border-y border-[var(--border-ornamental)] py-5">
        <div className="space-y-4">
          <p className="font-display uppercase tracking-wider text-sm text-[var(--ink-muted)]">Criminal Law Practice Academy · Developed by Shergill</p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold leading-tight">40-phase development roadmap</h1>
          <p lang="pa" className="text-xl">ਅਕੈਡਮੀ ਦੇ 40 ਪੜਾਅ</p>
          <p>Study the academic pathway, inspect engineering requirements, and rehearse fictional courtroom workflows within the original academy.</p>
          <div className="flex flex-wrap gap-x-5 gap-y-1"><a className={navLink} href="#foundations">Phases 1–19</a><a className={navLink} href="#academic">Academic 20–30</a><a className={navLink} href="#engineering">Engineering 30–40</a></div>
        </div>
        <LadyJusticeArtwork />
      </header>
      <aside className="border-l-4 border-[var(--border-ornamental)] bg-[var(--bg-subtle)] p-4 text-sm" role="note"><strong>Private development preview — acceptance remains open.</strong> Academic phases and engineering milestones overlap at Phase 30; they are separate requirements, not duplicate lessons. All practice records are fictional, lessons remain drafts, and no payments, live AI provider or production release is authorized by this page. Punjabi titles are available; Hindi and full lesson translations require review.</aside>
      <section id="foundations" className="space-y-4 scroll-mt-24" aria-labelledby="foundation-title">
        <h2 id="foundation-title" className="font-display text-2xl font-semibold">Foundational and earlier academic phases · 1–19</h2>
        <p className="text-sm">Phases 1–8 have documented foundational work; phase-level completion evidence for 9–19 remains open. Related original workbenches are linked without claiming final acceptance.</p>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">{plan.roadmap.filter(p=>p.number<20).map(p=>{
          const link=foundationLinks[p.number];return <article className={card} key={p.number} id={`foundation-${p.number}`}>
            <p className="text-xs uppercase tracking-wide text-[var(--ink-muted)]">Phase {String(p.number).padStart(2,'0')}</p><h3 className="font-display font-semibold text-lg">{p.title}</h3><p lang="pa" className="text-sm">{p.pa}</p><p className="text-sm">{p.number<=8?'Foundational work documented · acceptance open':'Completion evidence outstanding'}</p>{link&&<Link className={navLink} href={link.href}>{link.label}</Link>}
          </article>;
        })}</div>
      </section>
      <section id="academic" className="space-y-4 scroll-mt-24" aria-labelledby="academic-title">
        <h2 id="academic-title" className="font-display text-2xl font-semibold">Advanced academic workspaces · 20–30</h2>
        <p className="text-sm">110 bilingual draft workspaces. Open a phase directly in the original course interface; detailed legal review remains necessary.</p>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">{PHASES.map(p=><article className={card} key={p.number}>
          <p className="text-xs uppercase tracking-wide text-[var(--ink-muted)]">Academic phase {p.number}</p><h3 className="font-display font-semibold text-lg">{p.title}</h3><p lang="pa" className="text-sm">{p.pa}</p><p className="text-sm">{p.chapters.length} draft workspaces</p><Link className={navLink} href={`/advanced-practice/${p.number}`}>Open academic phase {p.number}</Link>
        </article>)}</div>
      </section>
      <section id="engineering" className="space-y-4 scroll-mt-24" aria-labelledby="engineering-title">
        <h2 id="engineering-title" className="font-display text-2xl font-semibold">Engineering and operational requirements · 30–40</h2>
        <p className="text-sm">Original X and XA identifiers are retained. Select any requirement to read the source instructions, with independent production acceptance still open.</p>
        <div className="space-y-3">{plan.requirements.map(r=><details key={r.phase} id={`technical-${r.phase}`} className={`${card} scroll-mt-24`}>
          <summary className="cursor-pointer font-display text-lg font-semibold min-h-11 leading-relaxed">Engineering {r.phase} · {r.phase===30?'Evidence-grounded retrieval':plan.roadmap.find(p=>p.number===r.phase)?.title}</summary>
          <ol className="list-decimal pl-6 space-y-2 text-sm">{r.items.map(item=><li key={item.id}><strong>{item.id}</strong> — {item.text}</li>)}</ol>
          <h3 className="font-display font-semibold">Acceptance requirements</h3><p className="text-sm">{r.gate}</p>
          {r.phase===36&&<div><h3 className="font-display font-semibold">Teaching commissioning sections</h3><ul className="text-sm list-disc pl-6">{DATA.teachingSections.map(s=><li key={s.id}>{s.id} — {s.label}</li>)}</ul></div>}
          <p className="text-sm font-medium">Acceptance: open — evidence and owner review required.</p>
        </details>)}</div>
      </section>
      <FinalPhaseLabs cases={DATA.cases} records={DATA.records} />
      <p className="text-sm"><Link href="/" className="underline">Return to academy home</Link> · <Link href="/advanced-practice" className="underline">Advanced practice directory</Link></p>
    </div>
  </div>;
}
