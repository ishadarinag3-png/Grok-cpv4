import { DATA } from './data.mjs';
import { retrieve, evaluateCase, applyPayment, summarizeMetrics, releaseDecision, maintenanceDecision, offlineEligibility } from './core.mjs';

const $ = id => document.getElementById(id);
const make = (type, text, className) => {
  const node = document.createElement(type);
  if (text !== undefined && text !== null) node.textContent = String(text);
  if (className) node.className = className;
  return node;
};
const append = (parent, ...nodes) => { parent.append(...nodes); return parent; };
const setText = (id, text) => { $(id).textContent = String(text); };
const norm = value => String(value ?? '').normalize('NFKC').toLowerCase().trim();
const matches = (query, ...values) => norm(query).split(/\s+/).filter(Boolean).every(word => norm(values.join(' ')).includes(word));
const pa = (text, className = 'pa') => { const p = make('p', text, className); p.lang = 'pa'; return p; };
const btn = (text, handler, className = 'button secondary') => { const b = make('button', text, className); b.type = 'button'; b.addEventListener('click', handler); return b; };
const option = (value, text) => { const o = make('option', text); o.value = String(value); return o; };
const jump = target => { window.location.hash = target; $(target).scrollIntoView({block:'start'}); };
const sourceLink = key => {
  const source = DATA.sources[key];
  if (!source) return make('span', 'Reading lead unavailable.');
  try {
    const url = new URL(source.url);
    if (url.protocol !== 'https:') return make('span', source.name);
    const link = make('a', source.name);
    link.href = url.href;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    return link;
  } catch { return make('span', source.name); }
};
setText('stat-phases', DATA.roadmap.length);
setText('stat-chapters', DATA.chapters.length);
setText('stat-terms', DATA.terms.length);
setText('stat-cases', DATA.cases.length);

// Directory and chapter reader are separate views so phase numbering cannot duplicate chapter identity.
let chapterPage = 0, chosenChapter = DATA.chapters[0]?.id;
const chapterLimit = 12;
const allChapterPhases = [...new Set(DATA.chapters.map(c => c.phase))];
for (const phase of allChapterPhases) $('chapter-phase').append(option(phase, `Phase ${phase}`));
function showPhase(n) {
  if (allChapterPhases.includes(n)) {
    $('chapter-phase').value = String(n);
    $('chapter-search').value = '';
    chapterPage = 0;
    chosenChapter = DATA.chapters.find(c => c.phase === n)?.id;
    renderChapters();
    jump('chapter-reader');
    return;
  }
  if (DATA.requirements.some(r => r.phase === n)) {
    $('requirement-phase').value = String(n); renderRequirements(); jump('technical-requirements'); return;
  }
  const description = DATA.roadmap.find(p => p.number === n);
  setText('phase-count', `Phase ${n}: ${description?.description ?? 'Earlier foundation'} — earlier acceptance evidence remains separate.`);
}
function renderPhases() {
  const range = $('phase-range').value;
  const q = $('phase-search').value;
  const found = DATA.roadmap.filter(p => (range === 'all' || (range === 'early' && p.number < 20) || (range === 'advanced' && p.number >= 20 && p.number <= 30) || (range === 'final' && p.number > 30)) && matches(q,p.number, String(p.number).padStart(2,'0'), p.title, p.pa,p.description));
  setText('phase-count', `${found.length} of ${DATA.roadmap.length} phases shown`);
  $('phase-cards').replaceChildren();
  for (const p of found) {
    const card = make('article', null, 'phase-card');
    append(card,make('span',`PHASE ${String(p.number).padStart(2,'0')}`,'phase-no'),make('h3',p.title),pa(p.pa),make('p',p.description),make('span',p.status,'tag'));
    if (allChapterPhases.includes(p.number) || DATA.requirements.some(r => r.phase === p.number)) card.append(btn(allChapterPhases.includes(p.number)?'Open workspaces':'Inspect requirements',()=>showPhase(p.number)));
    $('phase-cards').append(card);
  }
  if (!found.length) $('phase-cards').append(make('p','No matching phases. Try setting the range to All phases.'));
}
$('phase-search').addEventListener('input', renderPhases);
$('phase-range').addEventListener('change', renderPhases);
function renderReader(chapter) {
  const target = $('chapter-detail');
  target.replaceChildren();
  const title = make('h3',chapter ? `${chapter.id} · ${chapter.title}` : 'Choose a chapter');
  title.id = 'reading-title';
  target.append(title);
  if (!chapter) { target.append(make('p','No matching draft workspaces. Adjust your filter.')); return; }
  const lang = $('chapter-language').value;
  if (lang !== 'en') target.append(pa(chapter.pa));
  target.append(make('span','Draft study assignment','tag'));
  target.append(make('h4','Study objective'));
  if(lang !== 'pa')target.append(make('p',chapter.learning));
  if(lang !== 'en')target.append(pa(chapter.learningPa));
  target.append(make('h4','Practical assignment'));
  if(lang !== 'pa')target.append(make('p',chapter.task));
  if(lang !== 'en')target.append(pa(chapter.taskPa));
  target.append(make('h4','Primary reading lead'),make('p',chapter.locator));
  const refs=make('ul');for(const ref of chapter.sources??[]){const li=make('li');li.append(sourceLink(ref));refs.append(li);} target.append(refs);
  target.append(make('p','Verify the actual provision, procedural version and local rules before relying on this exercise.','small'));
}
function renderChapters() {
  const q = $('chapter-search').value, phase = $('chapter-phase').value;
  const found = DATA.chapters.filter(c => (phase==='all'||String(c.phase)===phase)&&matches(q,c.id,c.title,c.pa,c.learning,c.learningPa,c.task,c.taskPa,c.locator));
  const pages=Math.max(1,Math.ceil(found.length/chapterLimit));chapterPage=Math.max(0,Math.min(chapterPage,pages-1));
  const visible=found.slice(chapterPage*chapterLimit,(chapterPage+1)*chapterLimit);
  if(!visible.some(c=>c.id===chosenChapter))chosenChapter=visible[0]?.id;
  setText('chapter-count',`${found.length} matching draft workspaces`);setText('chapter-page',`Page ${chapterPage+1} of ${pages}`);
  $('chapter-prev').disabled=chapterPage===0;$('chapter-next').disabled=chapterPage>=pages-1;
  $('chapter-list').replaceChildren();
  for(const c of visible){
    const b = btn('',()=>{chosenChapter=c.id;renderChapters();$('chapter-detail').focus();},'lesson-button');
    b.setAttribute('aria-current',String(c.id===chosenChapter));append(b,make('span',c.id),make('strong',c.title),pa(c.pa));$('chapter-list').append(b);
  }
  if(!visible.length)$('chapter-list').append(make('p','No chapters found.'));
  renderReader(found.find(c=>c.id===chosenChapter));
}
for(const id of ['chapter-search','chapter-phase'])$(id).addEventListener(id==='chapter-search'?'input':'change',()=>{chapterPage=0;renderChapters();});
$('chapter-language').addEventListener('change',renderChapters);
$('chapter-prev').addEventListener('click',()=>{chapterPage--;renderChapters();});
$('chapter-next').addEventListener('click',()=>{chapterPage++;renderChapters();});
$('print-worksheet').addEventListener('click',()=>{jump('chapter-reader');window.print();});
renderPhases();renderChapters();

// Lexicon remains unverified in local usage. No raw HTML or remote requests are inserted.
let termLimit=12;
function renderTerms(){
  const query=$('term-search').value;
  const found=DATA.terms.filter(t=>matches(query,t.term,t.pa,t.meaning,t.meaningPa,t.usage,t.kind));
  setText('terms-count',`${found.length} terms matched · ${Math.min(termLimit,found.length)} shown`);
  const grid=$('terms-grid');grid.replaceChildren();
  for(const term of found.slice(0,termLimit)){
    const card=make('article',null,'term-card');append(card,make('h3',term.term),pa(term.pa),make('p',term.meaning));if(term.meaningPa)card.append(pa(term.meaningPa));card.append(make('p',term.usage));if(term.source)card.append(sourceLink(term.source));grid.append(card);
  }
  if(!found.length)grid.append(make('p','No matching vocabulary.'));
  $('terms-more').hidden=termLimit>=found.length;
}
$('term-search').addEventListener('input',()=>{termLimit=12;renderTerms();});$('terms-more').addEventListener('click',()=>{termLimit+=12;renderTerms();});renderTerms();

// Retrieval: synthetic record version references are not statutory citations.
$('retrieval-form').addEventListener('submit',event=>{
  event.preventDefault();const result=retrieve(DATA.records,$('source-search').value);
  const target=$('source-result');target.replaceChildren(make('h3',result.status==='found'?'Eligible record match':'Abstain — insufficient support'),make('p',result.reason));
  for(const record of result.records){const div=make('article',null,'record');append(div,make('h3',record.title),make('p',record.text),make('p',`Fictional record ${record.id} · source ${record.source} · revision ${record.version}`,'small'));target.append(div);}
  if(result.status==='found')target.append(make('p','These record IDs are not court decisions or legal citations. Consult the chapter’s primary-source reading leads before forming a legal conclusion.','small'));
});
$('offline-check').addEventListener('click',()=>{
  const eligible=DATA.records.filter(record=>offlineEligibility(record)).length;
  setText('offline-result',`${eligible} approved fictional records qualify under the demonstration rule. No offline cache is created; excluded records are not made downloadable.`);
});

for(const req of DATA.requirements)$('requirement-phase').append(option(req.phase,`Phase ${req.phase}`));
$('requirement-phase').value='31';
function renderRequirements(){
  const req=DATA.requirements.find(r=>String(r.phase)===$('requirement-phase').value);
  const root=$('requirement-list');root.replaceChildren();if(!req)return;
  const ol=make('ol');for(const item of req.items){const li=make('li');li.append(make('strong',`${item.id} — `),document.createTextNode(item.text));ol.append(li);}
  root.append(ol,make('h3','Acceptance gate'),make('p',req.gate),make('p','Full production acceptance remains open. The public demo verifies selected mechanics only.','small'));
  if(req.phase===36 && DATA.teachingSections){const h=make('h3','Teaching sections S01–S25');const list=make('ul');for(const item of DATA.teachingSections)list.append(make('li',`${item.id} — ${item.label}`));root.append(h,list,make('p','These are commissioning requirements, not completed legal lessons.','small'));}
}
$('requirement-phase').addEventListener('change',renderRequirements);renderRequirements();

// Consent and local metrics. No personal identifiers, raw queries or case facts are persisted.
const METRIC_KEY='clpa-demo-outcomes-v1',CONSENT_KEY='clpa-demo-consent-v1';
let consent=false, outcomes=[];
function readLocal(){try{consent=localStorage.getItem(CONSENT_KEY)==='yes';if(consent){const stored=JSON.parse(localStorage.getItem(METRIC_KEY)||'[]');outcomes=Array.isArray(stored)?stored.filter(e=>typeof e?.id==='string'&&e.id.startsWith('exercise-')&&typeof e.success==='boolean').slice(0,500).map(e=>({id:e.id,success:e.success})):[];}}catch{consent=false;outcomes=[];}}
function persist(){try{if(consent){localStorage.setItem(CONSENT_KEY,'yes');localStorage.setItem(METRIC_KEY,JSON.stringify(outcomes));}else{localStorage.removeItem(CONSENT_KEY);localStorage.removeItem(METRIC_KEY);}}catch{/* Optional device persistence is not a prerequisite for practice. */}}
function renderMetrics(){const summary=summarizeMetrics(outcomes,consent);const text=consent?`Device-only outcomes: ${summary.attempts} attempts, ${summary.successes} correct, ${summary.rate===null?'no rate available':`${summary.rate}% correct`}. Small samples are not evidence of competence.`:'Metrics disabled. No exercise history is saved by this demonstration.';setText('metrics-result',text);$('consent').checked=consent;$('metrics-export').disabled=!consent;}
function clearMetrics(){outcomes=[];consent=false;persist();renderMetrics();}
readLocal();renderMetrics();$('consent').addEventListener('change',()=>{consent=$('consent').checked;if(!consent)outcomes=[];persist();renderMetrics();});
$('metrics-delete').addEventListener('click',clearMetrics);
$('metrics-export').addEventListener('click',()=>{if(!consent)return;const blob=new Blob([JSON.stringify({purpose:'fictional exercise results only',outcomes},null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const link=make('a');link.href=url;link.download='clpa-demo-outcomes.json';document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);});
function recordOutcome(score){if(!consent||outcomes.length>=500)return;const id=`exercise-${Date.now()}-${Math.random().toString(36).slice(2,10)}`;outcomes.push({id,success:score===100});persist();renderMetrics();}

for(const c of DATA.cases)$('case-select').append(option(c.id,c.title));
let currentChoice=null;
function renderCase(){
  const c=DATA.cases.find(c=>c.id===$('case-select').value);if(!c)return;
  currentChoice=null;
  const facts=$('case-facts');facts.replaceChildren(make('h3',c.title),pa(c.pa),make('span','Fictional exercise · draft','tag'),make('h4','Supplied fact'),make('p',c.fact),make('h4','Missing evidence'),make('p',c.missing));
  const choices=$('case-choices');choices.replaceChildren(make('legend','Choose the next step'));
  for(const [i,o] of c.options.entries()){
    const b=btn(o.text,()=>{if(currentChoice!==null)return;currentChoice=i;const evaluated=evaluateCase(c,i);for(const other of choices.querySelectorAll('button.choice')){other.disabled=true;other.setAttribute('aria-pressed',String(other===b));}setText('case-feedback',`Practice score: ${evaluated.score}/100. ${evaluated.feedback}`);recordOutcome(evaluated.score);choices.append(btn('Try this case again', renderCase));},'choice');b.setAttribute('aria-pressed','false');choices.append(b);
  }
  setText('case-feedback','Choose one answer to see feedback.');
}
$('case-select').addEventListener('change',renderCase);renderCase();

let payment={status:'unpaid',entitled:false,seen:[]};
function renderPayment(note='Initial mock entitlement state.'){setText('payment-result',`${note} State: ${payment.status}. Demo entitlement: ${payment.entitled?'granted':'not granted'}. Unique accepted events: ${payment.seen.length}. No money has moved.`);}
function sendPayment(event,note){const previous=payment;payment=applyPayment(payment,event);renderPayment(event.type==='refunded'&&previous.status!=='paid'?'Refund rejected: no paid entitlement exists.':note);}
$('payment-paid').addEventListener('click',()=>sendPayment({id:'fixture-pay-1',type:'paid',verified:true},'Mock verified paid event evaluated.'));
$('payment-duplicate').addEventListener('click',()=>sendPayment({id:'fixture-pay-1',type:'paid',verified:true},'The same payment event was sent; after first delivery, replays cannot duplicate entitlement.'));
$('payment-failed').addEventListener('click',()=>sendPayment({id:'fixture-forged-1',type:'paid',verified:false},'Unverified fixture evaluated; no access granted by this event.'));
$('payment-refund').addEventListener('click',()=>sendPayment({id:'fixture-refund-1',type:'refunded',verified:true},'Mock verified refund evaluated.'));
$('payment-reset').addEventListener('click',()=>{payment={status:'unpaid',entitled:false,seen:[]};renderPayment('Sandbox reset.');});renderPayment();

$('maintenance-form').addEventListener('submit',event=>{
  event.preventDefault();const result=maintenanceDecision({branch:$('maint-branch').value,authorized:$('maint-authorized').checked,task:$('maint-task').value,minutes:Number($('maint-minutes').value),cost:Number($('maint-cost').value),failures:Number($('maint-failures').value)});setText('maint-result',`${result.allowed?'Allowed for synthetic local rehearsal':'STOP'} — ${result.reason}`);
});
const gates={legal:'Qualified legal content review',security:'Security and access review',recovery:'Operational recovery evidence',accessibility:'Independent accessibility review',owner:'Explicit production authorization',ci:'Fresh CI evidence'};
for(const [key,label] of Object.entries(gates)){const control=make('input');control.type='checkbox';control.id=`gate-${key}`;const wrapper=make('label',null,'checkline');wrapper.append(control,document.createTextNode(label));$('release-checks').append(wrapper);}
function renderRelease(){const checks=Object.fromEntries(Object.keys(gates).map(k=>[k,$(`gate-${k}`).checked]));const result=releaseDecision(checks);setText('release-result',result.ready?'All six synthetic conditions selected: mock rehearsal would be GO. This is NOT real clearance to launch.':`Mock NO-GO. Missing prerequisites: ${result.blockers.map(k=>gates[k]??k).join('; ')}.`);}
$('release-form').addEventListener('submit',event=>{event.preventDefault();renderRelease();});$('release-reset').addEventListener('click',()=>{for(const k of Object.keys(gates))$(`gate-${k}`).checked=false;renderRelease();});renderRelease();
