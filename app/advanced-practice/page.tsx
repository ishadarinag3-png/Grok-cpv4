import {StudyTime} from '@/components/advanced-practice/StudyTime';
import type {Metadata} from 'next';
import Link from 'next/link';
import {CHAPTERS,PHASES} from '@/lib/advanced-practice/catalogue';
import {Directory} from '@/components/advanced-practice/Directory';
import {PracticeProgress} from '@/components/advanced-practice/Progress';
export const metadata:Metadata={title:'Advanced Punjab Criminal Practice | Phases 20–30',robots:{index:false,follow:false}};
export default function Page(){
 return <div className="mx-auto max-w-6xl p-4 sm:p-8 space-y-6">
  <nav aria-label="Breadcrumb" className="text-sm"><Link className="underline" href="/">Academy home</Link> / Advanced practice</nav>
  <header className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] overflow-hidden">
    <div className="h-2 bg-[var(--accent-burgundy)]"/>
    <div className="p-5 sm:p-8 space-y-3"><p className="uppercase tracking-[.16em] text-xs font-semibold text-[var(--accent-burgundy)]">Punjab district courts · Developed by Shergill</p><h1 className="font-display text-3xl sm:text-4xl font-semibold leading-tight">Advanced Criminal Practice</h1><p lang="pa" className="text-xl">ਪੰਜਾਬ ਦੀ ਫ਼ੌਜਦਾਰੀ ਅਦਾਲਤੀ ਪ੍ਰੈਕਟਿਸ</p><p className="max-w-2xl">Phases 20–30 connect court offices, file movement, legal language, case reading, drafting, evidence and trial advocacy. Start with the complete fictional case file or choose an area to practise.</p><div className="flex flex-wrap gap-4 text-sm"><Link className="min-h-11 inline-flex items-center px-4 py-2 bg-[var(--accent-burgundy)] text-white rounded" href="/advanced-practice/20">Start with case file</Link><Link className="min-h-11 inline-flex items-center px-4 py-2 border rounded" href="/advanced-practice/23">Open vocabulary</Link></div></div>
  </header>
  <aside className="border-l-4 border-[var(--border-ornamental)] bg-[var(--bg-subtle)] p-4 text-sm"><strong>Private practice preview · Legal and local review pending</strong><p>All case records are fictional. These are study prompts and exercises, not approved legal guidance. No real client data, external AI service, live court filing, or payments.</p></aside>
  <PracticeProgress/>
  <StudyTime/>
  <Directory cards={PHASES.map(({number,title,pa,description,studio,chapters})=>({number,title,pa,description,studio,count:chapters.length}))} entries={CHAPTERS.map(c=>({id:c.id,phase:c.phase,title:c.title,pa:c.pa,search:[c.id,c.title,c.pa,c.learning,c.learningPa,c.task,c.taskPa,c.locator].join(' ').normalize('NFKC').toLowerCase()}))}/>
  <p className="text-sm text-[var(--ink-muted)]"><Link href="/development-roadmap" className="inline-flex min-h-11 items-center rounded border px-4 py-2 font-semibold">Open the integrated 40-phase roadmap</Link><br/><Link href="/demo/index.html" className="inline-flex min-h-11 items-center rounded border px-4 py-2 font-semibold">Open 40-phase safe demonstration</Link><br/>Original Modules 00–10 and earlier phases remain available in the <Link href="/courses" className="underline">course directory</Link>. Explore the separately isolated Phases 30–40 demonstration, with production acceptance still open.</p>
 </div>
}
