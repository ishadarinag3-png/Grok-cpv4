'use client';
import {useState} from 'react';
import {PHASES} from '@/lib/advanced-practice/catalogue';
import {commissioningStatus} from '@/lib/advanced-practice/commissioning';
import Link from 'next/link';
/** Mounted beneath existing owner check in AdminPage. No ability to approve or publish. */
export function AdvancedReview(){
 const [phase,setPhase]=useState(20);const p=PHASES.find(p=>p.number===phase)!;
 const [chapter,setChapter]=useState(0);const c=p.chapters[chapter];const statuses=commissioningStatus();
 function exportReview(){
  const body=JSON.stringify({chapter:c,teachingSections:statuses,reviewState:'draft',ownerPublication:'disabled',warning:'Commissioning checklist only. Obtain legal, bilingual and locality review before approval.'},null,2);
  const a=document.createElement('a');const url=URL.createObjectURL(new Blob([body],{type:'application/json'}));a.href=url;a.download=c.id+'-commissioning.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
 }
 return <details className="my-4 border p-4 rounded space-y-3">
  <summary className="font-semibold cursor-pointer">Advanced phases 20–30 · Commissioning queue (110 drafts)</summary>
  <p className="text-sm">Review the original S01–S25 teaching requirements for each draft. This workbench is a planning and export surface; no publication or review decision writes are enabled.</p>
  <label className="block text-sm">Phase<select className="block p-2 min-h-11 border rounded w-full" value={phase} onChange={e=>{setPhase(Number(e.target.value));setChapter(0)}}>{PHASES.map(p=><option key={p.number} value={p.number}>{p.number} · {p.title}</option>)}</select></label>
  <label className="block text-sm">Chapter<select className="block p-2 min-h-11 border rounded w-full" value={chapter} onChange={e=>setChapter(Number(e.target.value))}>{p.chapters.map((c,i)=><option key={c.id} value={i}>{c.id} · {c.title}</option>)}</select></label>
  <div className="grid sm:grid-cols-2 gap-1 text-xs">{statuses.map(s=><div className="border p-2 rounded" key={s.id}><span className="font-semibold">{s.id} {s.label}</span><span className="block text-[var(--ink-muted)]">{s.status}</span></div>)}</div>
  <div className="flex flex-wrap items-center gap-2"><Link className="underline" href={'/advanced-practice/'+phase+'/'+c.id}>Open study draft</Link><button type="button" className="border p-2 min-h-11 rounded" onClick={exportReview}>Export commissioning checklist</button></div>
 </details>
}
