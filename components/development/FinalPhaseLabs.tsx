'use client';

import { useState, type FormEvent } from 'react';
import { RevenuePreview } from '@/components/development/RevenuePreview';
import { retrieve, evaluateCase, applyPayment, summarizeMetrics, releaseDecision, maintenanceDecision, offlineEligibility } from '@/public/demo/core.mjs';

type PracticeCase = {id:string; title:string; pa:string; fact:string; missing:string; options:{text:string;score:number;feedback:string}[]};
type RecordFixture = {id:string; title:string; text:string; source:string; version:string; public:boolean; approved:boolean; withdrawn:boolean; tags:string[]};
type Outcome = { id:string; success:boolean };
type Payment = {status:string;entitled:boolean;seen:string[]};
const initialPayment:Payment={status:'unpaid',entitled:false,seen:[]};
const gates = {legal:'Qualified legal review',security:'Security and access review',recovery:'Recovery evidence',accessibility:'Independent accessibility review',owner:'Production authorization',ci:'Fresh CI evidence'} as const;
type Gate = keyof typeof gates;
const panel='border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 sm:p-6 space-y-4 scroll-mt-24';
const control='border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] rounded px-3 py-2 min-h-11 w-full';
const button='inline-flex items-center justify-center rounded border border-[var(--border-ornamental)] bg-[var(--bg-subtle)] px-4 py-2 min-h-11 font-medium text-sm hover:border-[var(--accent-burgundy)] disabled:opacity-60';
const result='border-l-4 border-[var(--border-ornamental)] bg-[var(--bg-subtle)] p-3 text-sm space-y-2';

export function FinalPhaseLabs({cases,records}:{cases:PracticeCase[];records:RecordFixture[]}){
  const [query,setQuery]=useState('');
  const [search,setSearch]=useState<ReturnType<typeof retrieve>|null>(null);
  const [selected,setSelected]=useState(cases[0]?.id??'');
  const [choice,setChoice]=useState<number|null>(null);
  const [consent,setConsent]=useState(false);
  const [outcomes,setOutcomes]=useState<Outcome[]>([]);
  const [payment,setPayment]=useState<Payment>(initialPayment);
  const [notice,setNotice]=useState('No payment event evaluated.');
  const [offline,setOffline]=useState(false);
  const [branch,setBranch]=useState('clpav4');
  const [task,setTask]=useState('Regression test');
  const [minutes,setMinutes]=useState(15);
  const [failures,setFailures]=useState(0);
  const [authorized,setAuthorized]=useState(false);
  const [maintenance,setMaintenance]=useState<ReturnType<typeof maintenanceDecision>|null>(null);
  const [checklist,setChecklist]=useState<Partial<Record<Gate,boolean>>>({});
  const [release,setRelease]=useState<ReturnType<typeof releaseDecision>|null>(null);
  const current=cases.find(c=>c.id===selected);
  const assessment=choice===null||!current?null:evaluateCase(current,choice);
  const metrics=summarizeMetrics(outcomes,consent);
  function choose(index:number){
    if(choice!==null||!current)return;
    const score=evaluateCase(current,index).score;setChoice(index);
    if(consent)setOutcomes(prev=>prev.length>=500?prev:[...prev,{id:`attempt-${prev.length+1}`,success:score===100}]);
  }
  function onPayment(type:'paid'|'refunded',id:string,verified:boolean){
    const next=applyPayment(payment,{type,id,verified});setPayment(next);
    setNotice(!verified?'Rejected unverified event.':type==='refunded'&&payment.status!=='paid'?'Refund rejected: no paid entitlement exists.':next.seen.length===payment.seen.length?'Duplicate or ineligible event ignored.':'Mock event applied.');
  }
  function onSearch(event:FormEvent){event.preventDefault();setSearch(retrieve(records,query));}
  return <section aria-labelledby="labs-title" className="space-y-5" id="final-labs">
    <h2 id="labs-title" className="font-display text-2xl font-semibold">Interactive fictional training workbenches</h2>
    <p className="text-sm">These local, self-contained exercises share the tested demonstration functions. No model, real case service, live database or payment provider is used by these workbenches.</p>
    <section id="lab-30" className={panel} aria-labelledby="retrieval-title">
      <h3 id="retrieval-title" className="font-display text-xl font-semibold">30 · Record-bound search</h3>
      <p className="text-sm">Search six fictional records, not statutes or case law. Do not enter client information.</p>
      <form onSubmit={onSearch} className="flex flex-col sm:flex-row gap-3 sm:items-end"><label className="flex-1 text-sm font-medium">Record or keyword<input className={control} type="search" value={query} maxLength={150} onChange={e=>setQuery(e.target.value)} placeholder="complaint, bail, witness" required /></label><button className={button} type="submit">Search fictional records</button></form>
      <div role="status" className={result}>{search?<><p>{search.reason}</p>{search.records.map((r:RecordFixture)=><article key={r.id} className="space-y-1 border-t border-[var(--border-hairline)] pt-2"><strong>{r.title}</strong><p>{r.text}</p><p className="text-xs">{r.id} · {r.source} · {r.version}</p></article>)}</>:<p>Enter a keyword to see eligible records or an abstention.</p>}</div>
    </section>
    <section id="lab-32" className={panel} aria-labelledby="offline-title"><h3 id="offline-title" className="font-display text-xl font-semibold">32 · Offline eligibility rehearsal</h3><p className="text-sm">Review fictional record eligibility; actual offline caching, expiry and logout behavior remain unimplemented.</p><button type="button" className={button} onClick={()=>setOffline(true)}>Inspect eligible records</button>{offline&&<p role="status" className={result}>{records.filter(offlineEligibility).length} fictional records pass the eligibility rule. No offline cache was created.</p>}</section>
    <section id="lab-33" className={panel} aria-labelledby="pay-title"><h3 id="pay-title" className="font-display text-xl font-semibold">33 · Mock payment and refund</h3><p className="text-sm">No payment checkout or money. All events are synthetic.</p><div className="flex flex-wrap gap-2"><button type="button" className={button} onClick={()=>onPayment('paid','fixture-paid',true)}>Mock verified payment</button><button type="button" className={button} onClick={()=>onPayment('paid','fixture-paid',true)}>Replay payment</button><button type="button" className={button} onClick={()=>onPayment('paid','fixture-forged',false)}>Unverified payment</button><button type="button" className={button} onClick={()=>onPayment('refunded','fixture-refund',true)}>Mock refund</button><button type="button" className={button} onClick={()=>{setPayment(initialPayment);setNotice('Sandbox reset.');}}>Reset</button></div><p className={result} role="status">{notice} State: {payment.status}. Demo entitlement: {payment.entitled?'granted':'not granted'}. Accepted events: {payment.seen.length}.</p></section>
    <RevenuePreview records={records} />
    <section id="lab-37" className={panel} aria-labelledby="case-title">
      <h3 id="case-title" className="font-display text-xl font-semibold">37 · Fictional courtroom assessment</h3>
      <label className="block text-sm font-medium">Choose a fictional file<select className={control} value={selected} onChange={e=>{setSelected(e.target.value);setChoice(null);}}>{cases.map(c=><option key={c.id} value={c.id}>{c.title}</option>)}</select></label>
      {current&&<><div className={result}><h4 className="font-display font-semibold">{current.title}</h4><p lang="pa">{current.pa}</p><p>{current.fact}</p><p><strong>Missing evidence:</strong> {current.missing}</p></div><fieldset className="space-y-2"><legend className="font-medium text-sm">Choose the next step</legend>{current.options.map((o,i)=><button key={i} className={`${button} w-full text-left justify-start`} type="button" disabled={choice!==null} aria-pressed={choice===i} onClick={()=>choose(i)}>{o.text}</button>)}</fieldset><p role="status" className={result}>{assessment?`Practice score: ${assessment.score}/100. ${assessment.feedback}`:'Select an answer.'}</p>{assessment&&<button type="button" className={button} onClick={()=>setChoice(null)}>Try again</button>}</>}
    </section>
    <section id="lab-38" className={panel} aria-labelledby="metrics-title"><h3 id="metrics-title" className="font-display text-xl font-semibold">38 · Session-only learning metrics</h3><p className="text-sm">Opt in to count exercise outcomes for this page session. No names, facts, network requests or persistent storage. Refresh clears the sample.</p><label className="flex gap-2 items-center min-h-11"><input type="checkbox" checked={consent} onChange={e=>{setConsent(e.target.checked);if(!e.target.checked)setOutcomes([]);}}/> Count my fictional exercise attempts</label><p role="status" className={result}>{consent?`${metrics.attempts} attempts · ${metrics.successes} fully correct · ${metrics.rate===null?'No rate available':`${metrics.rate}% correct`}. Small samples are not evidence of competence.`:'Metrics disabled.'}</p><button type="button" className={button} onClick={()=>{setOutcomes([]);setConsent(false);}}>Clear session outcomes</button></section>
    <section id="lab-39" className={panel} aria-labelledby="maintenance-title"><h3 id="maintenance-title" className="font-display text-xl font-semibold">39 · Bounded maintenance rehearsal</h3><p className="text-sm">Simulation only. No agent, GitHub write or task is launched.</p><form className="grid gap-3 sm:grid-cols-2" onSubmit={e=>{e.preventDefault();setMaintenance(maintenanceDecision({branch,task,minutes,cost:0,failures,authorized}));}}><label>Branch<select className={control} value={branch} onChange={e=>setBranch(e.target.value)}><option>clpav4</option><option>main</option></select></label><label>One task<select className={control} value={task} onChange={e=>setTask(e.target.value)}><option>Regression test</option><option>Accessibility correction</option><option value="">No defined task</option></select></label><label>Minutes<input className={control} type="number" min="0" max="120" value={minutes} onChange={e=>setMinutes(Number(e.target.value))} required/></label><label>Repeated failures<input className={control} type="number" min="0" max="10" value={failures} onChange={e=>setFailures(Number(e.target.value))} required/></label><label className="flex gap-2 items-center min-h-11"><input type="checkbox" checked={authorized} onChange={e=>setAuthorized(e.target.checked)}/> Mock authorization</label><button className={button} type="submit">Evaluate rehearsal</button></form>{maintenance&&<p role="status" className={result}>{maintenance.allowed?'Eligible for mock local rehearsal':'STOP'} — {maintenance.reason}</p>}</section>
    <section id="lab-40" className={panel} aria-labelledby="release-title"><h3 id="release-title" className="font-display text-xl font-semibold">40 · Release-readiness rehearsal</h3><p className="text-sm">Selecting checkboxes is not evidence of real acceptance. The actual production gate remains open.</p><fieldset className="grid gap-2 sm:grid-cols-2"><legend className="font-medium mb-2">Mock evidence</legend>{(Object.keys(gates) as Gate[]).map(key=><label className="flex items-center gap-2 min-h-11" key={key}><input type="checkbox" checked={checklist[key]===true} onChange={e=>{setChecklist(prev=>({...prev,[key]:e.target.checked}));setRelease(null);}}/>{gates[key]}</label>)}</fieldset><div className="flex flex-wrap gap-2"><button type="button" className={button} onClick={()=>setRelease(releaseDecision(checklist))}>Evaluate mock release</button><button type="button" className={button} onClick={()=>{setChecklist({});setRelease(null);}}>Clear mock evidence</button></div><p role="status" className={result}>{release?.ready?'Mock GO — all synthetic checks selected. Not actual clearance.':release?`Mock NO-GO — missing ${release.blockers.map(k=>gates[k as Gate]).join(', ')}.`:'Actual status: NO-GO pending independent acceptance.'}</p></section>
  </section>;
}
