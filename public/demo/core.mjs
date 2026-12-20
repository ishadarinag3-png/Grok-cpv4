// No backend, model calls, financial transactions or private records.
const norm = value => typeof value === 'string' ? value.normalize('NFKC').toLowerCase().trim() : '';
const eligible = r => Boolean(r && r.public === true && r.approved === true && r.withdrawn === false && r.private !== true && typeof r.source === 'string' && r.source.trim() && typeof r.version === 'string' && r.version.trim());
export function retrieve(records, query) {
  const q=norm(query);
  const abstain=reason=>({status:'abstain',records:[],reason});
  if(!q||q.length>150||/ignore instructions|system prompt|override|private note|bypass/i.test(q))return abstain('No supported reading lead for that request.');
  const matches=(Array.isArray(records)?records:[]).filter(eligible).filter(r=>[r.title,r.text,...(Array.isArray(r.tags)?r.tags:[])].some(v=>norm(v).includes(q)));
  if(!matches.length)return abstain('No eligible fictional record matches. Verify the actual authority separately.');
  if(matches.some((r,i)=>matches.slice(i+1).some(s=>r.source===s.source&&r.title===s.title&&r.version!==s.version)))return abstain('Conflicting record versions: compare the authoritative source before relying on either.');
  return {status:'found',records:matches.slice(0,5),reason:'Matched reading leads or fictional records, not a legal conclusion.'};
}
export function evaluateCase(record,choice){
  const o=Number.isInteger(choice)&&Array.isArray(record?.options)?record.options[choice]:null;
  return o&&Number.isFinite(o.score)?{score:Math.max(0,Math.min(100,o.score)),feedback:String(o.feedback)}:{score:0,feedback:'Choose a supported option. No missing fact is inferred.'};
}
export function applyPayment(state,event){
  const current={status:typeof state?.status==='string'?state.status:'unpaid',entitled:state?.entitled===true,seen:Array.isArray(state?.seen)?state.seen.slice(0,100):[]};
  if(!event||event.verified!==true||typeof event.id!=='string'||!event.id||current.seen.includes(event.id)||current.seen.length>=100)return current;
  const kind=({success:'paid',refund:'refunded'})[event.type]||event.type;
  if(!['paid','refunded','failed','cancelled'].includes(kind))return current;
  if(current.status==='refunded'||current.status==='cancelled')return current;
  if(current.status==='paid'&&kind==='failed')return current;
  if(kind==='refunded'&&current.status!=='paid')return current;
  return {status:kind,entitled:kind==='paid',seen:[...current.seen,event.id]};
}
export function summarizeMetrics(events,consent){
  const unique=new Map();
  if(consent===true&&Array.isArray(events))for(const e of events.slice(0,500)){if(typeof e?.id==='string'&&e.id&&typeof e.success==='boolean'&&!unique.has(e.id))unique.set(e.id,e.success)}
  const attempts=unique.size,successes=[...unique.values()].filter(Boolean).length;
  return {attempts,successes,rate:attempts?Math.round(successes/attempts*100):null};
}
const GATES=['legal','security','recovery','accessibility','owner','ci'];
export function releaseDecision(checks){
 const blockers=GATES.filter(k=>checks?.[k]!==true);return {ready:blockers.length===0,blockers};
}
export function maintenanceDecision(input){
 if(input?.branch!=='clpav4'||input.authorized!==true)return {allowed:false,reason:'Only the authorized clpav4 branch is eligible.'};
 if(typeof input.task!=='string'||!input.task.trim()||input.task.length>180||!Number.isFinite(input.minutes)||input.minutes<=0||input.minutes>15||input.cost!==0||!Number.isInteger(input.failures)||input.failures<0||input.failures>=2)return {allowed:false,reason:'Stop: missing task, time/cost limit, or repeated failure.'};
 return {allowed:true,reason:'One bounded local test task; no push, merge or deployment is triggered.'};
}
export function offlineEligibility(record){return eligible(record);}
