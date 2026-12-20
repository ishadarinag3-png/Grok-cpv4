'use client';
import {useState} from 'react';
import Link from 'next/link';
import {ArrowRight,BookOpen,Search} from 'lucide-react';
import type {ReadingMode} from '@/lib/advanced-practice/catalogue';
interface Entry {id:string;phase:number;title:string;pa:string;search:string}
interface Card {number:number;title:string;pa:string;description:string;studio:string;count:number}
export function Directory({cards,entries}:{cards:Card[];entries:Entry[]}){
 const [query,setQuery]=useState('');const [mode,setMode]=useState<ReadingMode>('parallel');
 const tokens=query.normalize('NFKC').toLowerCase().trim().split(/\s+/u).filter(Boolean);
 const hits=tokens.length?entries.filter(e=>tokens.every(t=>e.search.includes(t))):[];
 return <>
 <div className="flex flex-wrap gap-3 items-end">
  <label className="flex-1 min-w-[210px] text-sm font-semibold"><span className="block mb-1">Search chapters · ਪਾਠ ਖੋਜੋ</span><span className="flex items-center gap-2 border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-2 rounded"><Search size={17} aria-hidden="true"/><input type="search" className="min-w-0 flex-1 py-1 bg-transparent outline-offset-2" value={query} onChange={e=>setQuery(e.target.value)} placeholder="e.g. ਜ਼ਮਾਨਤ, court, ADV28.01"/></span></label>
  <label className="text-sm font-semibold">Reading mode<select className="block min-h-11 p-2 border rounded bg-[var(--bg-surface)]" value={mode} onChange={e=>setMode(e.target.value as ReadingMode)}><option value="parallel">English + ਪੰਜਾਬੀ</option><option value="en">English</option><option value="pa">ਪੰਜਾਬੀ</option></select></label>
 </div>
 {tokens.length>0?<section aria-label="Search results" className="space-y-2"><p role="status" className="text-sm">{hits.length} matching chapters</p>{hits.length===0?<p>No match. Try a chapter ID or Punjabi or English term.</p>:hits.map(e=><Link key={e.id} href={'/advanced-practice/'+e.phase+'/'+e.id} className="block p-3 border rounded bg-[var(--bg-surface)] hover:border-[var(--accent-burgundy)]"><span className="text-xs text-[var(--ink-muted)]">{e.id}</span>{mode!=='pa'&&<span className="block font-semibold">{e.title}</span>}{mode!=='en'&&<span lang="pa" className="block">{e.pa}</span>}</Link>)}</section>:
 <section className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4" aria-label="Phase directory">{cards.map(c=><Link className="group flex flex-col rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 hover:border-[var(--accent-burgundy)] gap-3" key={c.number} href={'/advanced-practice/'+c.number}><div className="flex justify-between items-center"><span className="font-semibold text-xs uppercase tracking-[.12em] text-[var(--accent-burgundy)]">Phase {c.number}</span><BookOpen size={18} aria-hidden="true"/></div><h2 className="font-display text-xl font-semibold leading-tight">{mode==='pa'?<span lang="pa">{c.pa}</span>:c.title}</h2>{mode==='parallel'&&<p lang="pa" className="text-sm text-[var(--ink-secondary)]">{c.pa}</p>}<p className="text-sm text-[var(--ink-secondary)]">{c.description}</p><div className="mt-auto flex justify-between gap-2 text-xs font-medium items-center"><span>{c.count} chapter workspaces · {c.studio}</span><ArrowRight size={16} aria-hidden="true"/></div></Link>)}</section>}
 </>
}
