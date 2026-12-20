'use client';
import {useState} from 'react';
import Link from 'next/link';
import {ArrowRight,CheckCircle,MapPin,Search} from 'lucide-react';
import {SOURCES} from '@/lib/advanced-practice/sources';
import {TERMS,searchTerms,type Term} from '@/lib/advanced-practice/glossary';
import {FIXTURE,STEPS,evaluateStep,CONVERSATIONS,DRAFT_CHECKS,WITNESSES,witnessReply} from '@/lib/advanced-practice/training';
import {buildNonFilingReadyExportText} from '@/lib/storage-privacy-guard';
const panel='rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 sm:p-5 space-y-4';
const control='min-h-11 border border-[var(--border-hairline)] rounded bg-[var(--bg-surface)] px-3 py-2 text-sm';
const button='min-h-11 bg-[var(--accent-burgundy)] text-white font-semibold rounded px-4 py-2 disabled:opacity-50';
const subtle='min-h-11 border border-[var(--border-hairline)] rounded px-3 py-2 text-sm font-semibold';
function SourceLink({id,children}:{id:keyof typeof SOURCES;children?:React.ReactNode}){
 return <a target="_blank" rel="noreferrer" href={SOURCES[id].url} className="inline-block text-[var(--link-color)] underline break-words">{children||SOURCES[id].name}</a>
}
function download(name:string,content:string){
 const a=document.createElement('a');const url=URL.createObjectURL(new Blob([content],{type:'text/plain;charset=utf-8'}));a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
function StepTrainer({phase}:{phase:number}){
 const steps=STEPS[phase]||[];
 const [at,setAt]=useState(0);const [choice,setChoice]=useState<number|null>(null);const [attempts,setAttempts]=useState(0);
 const done=at>=steps.length;
 const question=steps[at];
 const correct=choice!==null&&evaluateStep(phase,at,choice);
 return <div className={panel}>
  <div className="flex justify-between items-center gap-3 flex-wrap"><p className="font-semibold">Scenario decision practice</p><p className="text-xs">{Math.min(at,steps.length)} / {steps.length} decisions mastered</p></div>
  <progress className="w-full h-2 accent-[var(--accent-burgundy)]" max={steps.length||1} value={at} aria-label="Completed decisions"/>
  {done?<div role="status" className="space-y-3"><CheckCircle className="text-[var(--accent-burgundy)]" aria-hidden="true"/><p className="font-semibold">Exercise complete · ਅਭਿਆਸ ਪੂਰਾ</p><p className="text-sm">You reached all {steps.length} record-based decisions in {attempts} attempts. This is formative feedback, not legal or phase acceptance.</p><button type="button" className={subtle} onClick={()=>{setAt(0);setChoice(null);setAttempts(0)}}>Start again</button></div>:
   <fieldset className="space-y-3"><legend className="font-semibold">Decision {at+1}. {question.question}</legend><p lang="pa">{question.pa}</p><div className="grid gap-2">{question.options.map((o,i)=><button key={i} type="button" aria-pressed={choice===i} disabled={correct} className={`min-h-11 text-left border p-3 rounded ${choice===i?'border-[var(--accent-burgundy)] bg-[var(--bg-subtle)]':'border-[var(--border-hairline)]'}`} onClick={()=>{setChoice(i);setAttempts(n=>n+1)}}><span className="block">{o}</span><span className="block text-sm text-[var(--ink-secondary)]" lang="pa">{question.optionsPa[i]}</span></button>)}</div>
   {choice!==null&&<div role="status" className="p-3 bg-[var(--bg-subtle)] rounded space-y-2"><strong>{correct?'Correct · ਸਹੀ':'Review and try again · ਮੁੜ ਕੋਸ਼ਿਸ਼ ਕਰੋ'}</strong><p className="text-sm">{question.feedback}</p><p className="text-sm" lang="pa">{question.feedbackPa}</p></div>}
   <button type="button" disabled={!correct} className={button} onClick={()=>{setAt(n=>n+1);setChoice(null)}}>{at===steps.length-1?'Finish exercise':'Next decision'}</button>
   </fieldset>}
 </div>
}
function CourtExplorer(){
 const places=[{name:'Sangrur District Courts',pa:'ਜ਼ਿਲ੍ਹਾ ਅਦਾਲਤ ਸੰਗਰੂਰ',source:'sangrur' as const},{name:'Sunam Court Complex',pa:'ਸੁਨਾਮ ਅਦਾਲਤ ਕੰਪਲੈਕਸ',source:'sangrur' as const},{name:'Punjab and Haryana High Court',pa:'ਪੰਜਾਬ ਅਤੇ ਹਰਿਆਣਾ ਹਾਈ ਕੋਰਟ',source:'hc' as const},{name:'Other Punjab district courts',pa:'ਪੰਜਾਬ ਦੀਆਂ ਹੋਰ ਜ਼ਿਲ੍ਹਾ ਅਦਾਲਤਾਂ',source:'ecourts' as const}];
 const [location,setLocation]=useState(0);
 return <><div className={panel}><label className="block font-semibold"><MapPin size={17} className="inline mr-1" aria-hidden="true"/>Court establishment<select className={control+' block mt-2 max-w-full'} value={location} onChange={e=>setLocation(Number(e.target.value))}>{places.map((p,i)=><option key={p.name} value={i}>{p.name}</option>)}</select></label><div><h3 className="text-lg font-semibold">{places[location].name}</h3><p lang="pa">{places[location].pa}</p><SourceLink id={places[location].source}/></div><div className="grid sm:grid-cols-2 gap-2">{[['Assigned court / roster','Confirm jurisdiction and current roster'],['Filing and scrutiny','Confirm channel and objection procedure'],['Copying or inspection','Check local application and permissions'],['Court office and timing','Specific counter, room and timing pending']].map(([a,b])=><div key={a} className="border p-3 rounded"><strong>{a}</strong><p className="text-sm">{b}</p></div>)}</div><p className="text-xs text-[var(--ink-secondary)]">Local verification pending. No room numbers, timings, or court allocation are assumed.</p><SourceLink id="ecourts">Learn official CNR and FIR search</SourceLink></div><StepTrainer phase={21}/></>
}
function FileViewer({capstone=false}:{capstone?:boolean}){
 const [documentId,setDocumentId]=useState<string>('D1');
 const [role,setRole]=useState<'defence'|'prosecution'>('defence');
 const [checked,setChecked]=useState<string[]>([]);
 const [dates,setDates]=useState({order:'',applied:'',ready:'',delivered:''});
 const selected=FIXTURE.docs.find(d=>d.id===documentId)||FIXTURE.docs[0];
 const allDates=Object.values(dates).every(Boolean);const inOrder=allDates&&dates.order<=dates.applied&&dates.applied<=dates.ready&&dates.ready<=dates.delivered;
 function exportPortfolio(){
  const overview=[FIXTURE.caption, FIXTURE.id, 'Learning role: '+role, 'Chronology (relative order only): allegation → records → uncertain next stage', ...FIXTURE.facts.map(f=>f.id+': '+f.en+' / '+f.pa),'Document index and unresolved proof:',...FIXTURE.docs.map(d=>d.id+' '+d.title+' — '+d.record+' | unresolved: '+d.gap),'Reviewed in this exercise: '+(checked.join(', ')||'none'),'Draft issue: Request the specific missing record, identify lawful route and stage; no relief granted in fixture.','Question plan: What was personally observed? Which record establishes the time? What remains unknown?','Post-order analysis: no judgment, appeal trigger or stay supplied. Verify actual order, copy record and applicable legal period.','Next hearing: obtain signed order and check actual listing; do not assume a date.','No real client data, no legal advice.'].join('\n');
  download('CLPA-fictional-collision-portfolio.txt',overview);
 }
 return <div className={panel}>
  <div className="flex flex-wrap gap-2 justify-between"><div><p className="font-semibold">{FIXTURE.id}</p><p className="text-xs">{FIXTURE.caption}</p></div><label className="text-sm">Role<select className={control+' block'} value={role} onChange={e=>setRole(e.target.value as typeof role)}><option value="defence">Defence · ਬਚਾਅ</option><option value="prosecution">Prosecution · ਸਰਕਾਰੀ ਪੱਖ</option></select></label></div>
  {capstone&&<div className="space-y-2"><h3 className="font-semibold">Fixed case facts</h3>{FIXTURE.facts.map(f=><details key={f.id} className="border rounded p-2"><summary className="cursor-pointer">{f.id} · {f.en}</summary><p lang="pa" className="mt-2">{f.pa}</p></details>)}</div>}
  <div className="grid gap-3 sm:grid-cols-[minmax(155px,1fr)_2fr]">
    <nav className="grid gap-1 content-start" aria-label="Fictional document index">{FIXTURE.docs.map(d=><button type="button" aria-pressed={d.id===documentId} onClick={()=>setDocumentId(d.id)} key={d.id} className={`min-h-11 text-left text-sm rounded px-3 py-2 border ${d.id===documentId?'border-[var(--accent-burgundy)] bg-[var(--bg-subtle)]':'border-[var(--border-hairline)]'}`}>{d.id} · {d.title}{checked.includes(d.id)?' ✓':''}</button>)}</nav>
    <article className="border p-4 rounded space-y-3 min-w-0"><h3 className="font-semibold text-lg">{selected.title}</h3><p lang="pa">{selected.pa}</p><p>{selected.record}</p><p lang="pa" className="text-sm">{selected.paRecord}</p><p className="text-sm bg-[var(--bg-subtle)] p-3 rounded"><strong>Research gap</strong> {selected.gap}</p><p className="text-sm"><strong>{role==='defence'?'Defence':'Prosecution'} focus.</strong> {role==='defence'?'Identify a missing foundation without inventing a defence.':'Identify the record needed to substantiate the allegation fairly.'}</p><label className="flex items-center gap-2 min-h-11"><input type="checkbox" checked={checked.includes(selected.id)} onChange={e=>setChecked(list=>e.target.checked?[...list,selected.id]:list.filter(id=>id!==selected.id))}/> Reviewed record and gap</label></article>
  </div>
  <p role="status" className="text-sm">{checked.length}/{FIXTURE.docs.length} documents reviewed in this session.</p>
  {capstone&&<><section className="rounded border p-4 space-y-3"><h3 className="font-semibold">Post-order and limitation fact worksheet</h3><p className="text-sm">Use fictional dates only. No actual judgment is supplied, and no exact limitation period or entitlement is calculated.</p><div className="grid sm:grid-cols-2 gap-3">{([['order','Order date'],['applied','Copy applied'],['ready','Copy ready'],['delivered','Copy received']] as const).map(([key,caption])=><label className="text-sm" key={key}>{caption}<input type="date" className={control+' block w-full'} value={dates[key]} onChange={e=>setDates(d=>({...d,[key]:e.target.value}))}/></label>)}</div><p role="status" className="text-sm">{!allDates?'One or more facts are missing; verify the trigger, exclusions and governing provision.':!inOrder?'Date sequence inconsistent for this exercise. Check the actual documents.':'Date sequence entered; applicability, trigger, excluded time and period still need legal review.'}</p><p className="font-semibold text-sm">Stay, suspension and actual release status: not established.</p><Link className="underline" href="/advanced-practice/20/ADV20.03">Review appeal route study task</Link></section><section className="border rounded p-3"><h3 className="font-semibold">Pilot status</h3><p className="text-sm">No data yet. Learner recruitment, paid packs and external AI are disabled in this practice extension.</p></section></>}
  <button className={button} type="button" onClick={exportPortfolio}>Download synthetic study portfolio</button>
 </div>
}
function Dictionary(){
 const [query,setQuery]=useState('');const [kind,setKind]=useState<Term['kind']|'all'>('all');
 const hits=searchTerms(query,kind);
 const [limit,setLimit]=useState(16);
 return <div className={panel}>
  <div className="flex flex-wrap gap-2 items-end"><label className="flex-1 min-w-[180px] text-sm font-semibold"><span className="block">Search {TERMS.length} candidate terms</span><span className="flex gap-2 items-center border border-[var(--border-hairline)] rounded p-2"><Search size={17} aria-hidden="true"/><input className="min-w-0 flex-1 bg-transparent" type="search" value={query} onChange={e=>{setQuery(e.target.value);setLimit(16)}} placeholder="Robkar, pro tanto, ਜਿਰ੍ਹਾ"/></span></label>
  <label className="text-sm">Category<select className={control+' block'} value={kind} onChange={e=>{setKind(e.target.value as typeof kind);setLimit(16)}}><option value="all">All</option><option value="court">Court</option><option value="police">Police</option><option value="language">Legal English</option><option value="latin">Latin</option></select></label></div>
  <p role="status" className="text-sm">{hits.length} results · local spelling and legal application pending individual review.</p>
  <div className="grid sm:grid-cols-2 gap-3">{hits.slice(0,limit).map(t=><article key={t.id} className="border rounded p-3 space-y-1"><p className="text-xs uppercase text-[var(--ink-muted)]">{t.kind}</p><h3 className="font-semibold text-lg">{t.term}</h3><p lang="pa" className="font-semibold">{t.pa}</p><p>{t.english}</p><p lang="pa" className="text-sm">{t.meaningPa}</p><p className="text-sm text-[var(--ink-secondary)]">{t.context}</p><p className="text-xs"><SourceLink id={t.source}>Research source</SourceLink></p></article>)}</div>
  {hits.length>limit&&<button type="button" className={subtle} onClick={()=>setLimit(n=>n+16)}>Show more ({hits.length-limit} remaining)</button>}
  {hits.length===0&&<p>No matching term. Try an alternate spelling or category.</p>}
 </div>
}
function LanguageLab(){
 const [at,setAt]=useState(0);const [reveal,setReveal]=useState(false);
 return <><div className={panel}><p className="text-sm">Translate the Punjabi request in your own words, then reveal a model. These are illustrative dialogue exercises.</p><p lang="pa" className="text-xl font-semibold">{CONVERSATIONS[at][0]}</p><button className={subtle} onClick={()=>setReveal(v=>!v)} type="button" aria-expanded={reveal}>{reveal?'Hide model':'Reveal model English'}</button>{reveal&&<div role="status" className="bg-[var(--bg-subtle)] rounded p-3"><strong>{CONVERSATIONS[at][1]}</strong><p className="mt-1 text-sm">{CONVERSATIONS[at][2]}</p></div>}<div className="flex items-center justify-between gap-2"><button className={subtle} disabled={at===0} type="button" onClick={()=>{setAt(n=>n-1);setReveal(false)}}>Previous</button><span>{at+1}/{CONVERSATIONS.length}</span><button className={subtle} disabled={at===CONVERSATIONS.length-1} type="button" onClick={()=>{setAt(n=>n+1);setReveal(false)}}>Next</button></div></div><StepTrainer phase={24}/><Link className="inline-block underline text-sm" href="/advanced-practice/23">Study Latin and court vocabulary</Link></>
}
function DraftLab(){
 const [kind,setKind]=useState(0);const [checked,setChecked]=useState<number[]>([]);const spec=DRAFT_CHECKS[kind];
 return <div className={panel}>
  <label className="block font-semibold text-sm">Choose an application family<select className={control+' block mt-2 w-full'} value={kind} onChange={e=>{setKind(Number(e.target.value));setChecked([])}}>{DRAFT_CHECKS.map((r,i)=><option key={r[0]} value={i}>{r[0]}</option>)}</select></label>
  <p className="text-sm">Apply to the fictional collision record only. Check these research items when you have reviewed the questions; checking does not represent real proof.</p>
  <fieldset className="space-y-1"><legend className="font-semibold">Research checklist</legend>{[...spec.slice(1),'Check legal transition and exact source','Check local scrutiny channel and missing records'].map((v,i)=><label key={v} className="flex items-center gap-2 min-h-11 border rounded p-2"><input type="checkbox" checked={checked.includes(i)} onChange={e=>setChecked(list=>e.target.checked?[...list,i]:list.filter(n=>n!==i))}/>{v}</label>)}</fieldset>
  <section className="border rounded p-3 space-y-2"><h3 className="font-semibold">Synthetic drafting scaffold</h3><p className="text-sm"><strong>Subject</strong> {spec[0]} · Educational draft only.</p><p className="text-sm"><strong>Forum and applicable provision</strong> Pending verification.</p><p className="text-sm"><strong>Facts</strong> Use only {FIXTURE.id}; actual order and dates absent.</p><p className="text-sm"><strong>Grounds</strong> Identify relevant record and unresolved issue.</p><p className="text-sm"><strong>Prayer</strong> State limited proposed relief after verification; no outcome assumed.</p><p role="status" className="text-sm">{checked.length}/5 research items reviewed; no legal approval.</p></section>
  <button className={button} type="button" onClick={()=>{const body=spec[0]+'\nTRAINING SCAFFOLD — NOT FOR FILING\nForum & law: pending verification\nFacts: '+FIXTURE.id+'; missing order and dates\nResearch checklist:\n'+[...spec.slice(1),'Legal axis and exact authority','Local channel and missing records'].map((v,i)=>(checked.includes(i)?'[reviewed] ':'[pending] ')+v).join('\n')+'\nGrounds and prayer: to commission after verification.';const packet=buildNonFilingReadyExportText({itemId:'advanced-practice-draft-'+kind,title:spec[0],body,editorialStage:'draft'});download('CLPA-fictional-draft.txt',packet.text);}}>Download exercise scaffold</button>
 </div>
}
function ProcessPanel({phase}:{phase:number}){
 const stages=phase===22?['Filing / ਦਾਖ਼ਲਾ','Scrutiny / ਜਾਂਚ','Correction if needed / ਸੋਧ','Hearing / ਪੇਸ਼ੀ','Order and compliance / ਹੁਕਮ ਤੇ ਪਾਲਣਾ']:phase===27?['Obtain process order','Inspect return','Identify missing information','Check next judicial direction']:['Read bail order','Prepare bonds','Scrutiny / correct','Confirm authorised dispatch','Confirm custody and release'];
 return <><div className={panel}><p className="font-semibold">Illustrative sequence · variations depend on order and applicable law</p><ol className="grid gap-2 sm:grid-cols-3">{stages.map((s,i)=><li className="flex items-center gap-2 border p-3 rounded text-sm" key={s}><span className="font-bold text-[var(--accent-burgundy)]">{i+1}</span><span>{s}</span>{i<stages.length-1&&<ArrowRight size={14} className="ml-auto shrink-0 hidden sm:block" aria-hidden="true"/>}</li>)}</ol>{phase===22?<SourceLink id="custody">Read P&H record custody rules</SourceLink>:<SourceLink id="bnss">Read statutory provisions, check applicable transition</SourceLink>}</div><StepTrainer phase={phase}/></>
}
function EvidenceLab(){
 const [doc,setDoc]=useState<string>('D3');
 const [checked,setChecked]=useState<string[]>([]);
 const d=FIXTURE.docs.find(d=>d.id===doc)||FIXTURE.docs[2];
 const axes=['Relevant purpose identified','Source and custody reviewed','Admissibility question reviewed','Proof foundation reviewed','Weight and uncertainty reviewed'];
 return <><div className={panel}><label className="block text-sm font-semibold">Choose an exhibit lead<select className={control+' block w-full mt-1'} value={doc} onChange={e=>{setDoc(e.target.value);setChecked([])}}>{FIXTURE.docs.map(d=><option key={d.id} value={d.id}>{d.id} · {d.title}</option>)}</select></label><p>{d.record}</p><p className="text-sm">{d.gap}</p><fieldset className="space-y-1"><legend className="font-semibold">Review five separate questions</legend>{axes.map(a=><label key={a} className="flex items-center gap-2 min-h-11 border p-2 rounded"><input type="checkbox" checked={checked.includes(a)} onChange={e=>setChecked(s=>e.target.checked?[...s,a]:s.filter(x=>x!==a))}/>{a}</label>)}</fieldset><p role="status" className="text-sm">{checked.length}/5 questions reviewed. Exhibit admission and proof remain unknown; no verified badge is awarded.</p><SourceLink id="evidence"/> · <SourceLink id="bsa"/></div><StepTrainer phase={29}/></>
}
function WitnessLab(){
 const [id,setId]=useState('observer');const [asked,setAsked]=useState<number[]>([]);const [reply,setReply]=useState<ReturnType<typeof witnessReply>|null>(null);
 const witness=WITNESSES.find(w=>w.id===id)!;
 function ask(i:number){setReply(witnessReply(id,i));if(i>=0)setAsked(s=>[...new Set([...s,i])]);}
 return <div className={panel}>
  <p className="text-sm"><strong>Scripted record-bound tutor.</strong> This practice uses fixed fictional facts; it has no generative AI or case prediction. Answers are linked to the supplied record. Unsupported questions lead to an explicit refusal to infer facts.</p>
  <label className="block font-semibold text-sm">Witness category<select className={control+' block w-full mt-1'} value={id} onChange={e=>{setId(e.target.value);setAsked([]);setReply(null)}}>{WITNESSES.map(w=><option key={w.id} value={w.id}>{w.role}</option>)}</select></label>
  <p lang="pa" className="text-xl font-semibold">{witness.pa}</p>
  {!witness.records.length&&<p className="text-sm bg-[var(--bg-subtle)] p-3 rounded">No record for this witness is commissioned in this synthetic file. Practise abstaining.</p>}
  <div className="grid gap-2">{witness.records.map((entry,i)=><button key={entry.q} type="button" className={subtle+' text-left'} onClick={()=>ask(i)}>{entry.q}{asked.includes(i)?' ✓':''}<span className="block text-xs" lang="pa">{entry.qPa}</span></button>)}<button type="button" className={subtle+' text-left'} onClick={()=>ask(-1)}>Ask about a fact absent from the record</button></div>
  {reply&&<section role="status" className="border border-[var(--border-hairline)] p-3 rounded space-y-2"><p className="text-xs uppercase font-semibold">{reply.kind==='record'?'Record-bound response':'Insufficient evidence · no inference'}</p><p>{reply.answer}</p><p lang="pa">{reply.pa}</p>{reply.ref&&<p className="text-xs">Synthetic record {reply.ref} · <Link className="underline" href="/advanced-practice/25">Inspect file</Link></p>}</section>}
  <p className="text-sm">{asked.length}/{witness.records.length} available prompts explored. Assess relevance, sequencing, accuracy, fairness and handling of uncertainty. No score for obtaining a desired answer.</p><SourceLink id="bsa">Primary reading — BSA ss. 142–148</SourceLink>
 </div>
}
export function Studio({phase}:{phase:number}){
 switch(phase){
  case 20:return <FileViewer capstone/>;
  case 21:return <CourtExplorer/>;
  case 22:case 27:case 28:return <ProcessPanel phase={phase}/>;
  case 23:return <Dictionary/>;
  case 24:return <LanguageLab/>;
  case 25:return <FileViewer/>;
  case 26:return <DraftLab/>;
  case 29:return <EvidenceLab/>;
  case 30:return <WitnessLab/>;
  default:return <p>Practice workspace unavailable.</p>;
 }
}
