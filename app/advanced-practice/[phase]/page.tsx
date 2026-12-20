import {StudyTime} from '@/components/advanced-practice/StudyTime';
import {notFound} from 'next/navigation';
import Link from 'next/link';
import type {Metadata} from 'next';
import {getPhase} from '@/lib/advanced-practice/catalogue';
import {Studio} from '@/components/advanced-practice/Studio';
export async function generateMetadata({params}:{params:Promise<{phase:string}>}):Promise<Metadata>{const p=getPhase(Number((await params).phase));return {title:p?p.title:'Phase not found',robots:{index:false,follow:false}}}
export default async function Page({params}:{params:Promise<{phase:string}>}){
 const {phase}=await params;
 const p=getPhase(Number(phase));
 if(!p||String(p.number)!==phase)notFound();
 return <div className="mx-auto max-w-5xl p-4 sm:p-8 space-y-7">
  <nav aria-label="Breadcrumb" className="text-sm"><Link className="underline" href="/advanced-practice">Advanced practice</Link> / Phase {p.number}</nav>
  <header className="space-y-2"><span className="text-xs font-bold tracking-widest uppercase text-[var(--accent-burgundy)]">Phase {p.number} · {p.chapters.length} chapters</span><h1 className="font-display text-3xl font-semibold">{p.title}</h1><p lang="pa" className="text-xl">{p.pa}</p><p>{p.description}</p><p className="text-xs text-[var(--ink-muted)]">Study draft · Local practices and statutory applicability require review.</p></header>
  <StudyTime track/><section className="space-y-3" aria-labelledby="studio-title"><h2 id="studio-title" className="font-display text-2xl font-semibold">{p.studio}</h2><Studio phase={p.number}/></section>
  <section aria-labelledby="chapter-title" className="space-y-3"><h2 className="font-display text-2xl font-semibold" id="chapter-title">Study workspaces · ਪਾਠ</h2><div className="grid gap-3 sm:grid-cols-2">{p.chapters.map(c=><Link href={'/advanced-practice/'+p.number+'/'+c.id} key={c.id} className="p-4 flex flex-col gap-1 rounded border bg-[var(--bg-surface)] border-[var(--border-hairline)] hover:border-[var(--accent-burgundy)]"><span className="font-mono-legal text-xs text-[var(--ink-muted)]">{c.id}</span><strong>{c.title}</strong><span lang="pa" className="text-sm">{c.pa}</span><span className="text-xs text-[var(--ink-muted)]">Draft study task · Sources to check</span></Link>)}</div></section>
  <nav aria-label="Phase navigation" className="flex flex-wrap gap-3 justify-between"><Link className="underline min-h-11" href={p.number===20?'/advanced-practice':'/advanced-practice/'+(p.number-1)}>Previous / directory</Link>{p.number<30&&<Link className="underline min-h-11" href={'/advanced-practice/'+(p.number+1)}>Next phase {p.number+1}</Link>}</nav>
 </div>
}
