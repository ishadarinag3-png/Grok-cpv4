import {it} from 'node:test';
import assert from 'node:assert/strict';
import {PHASES} from '../../lib/advanced-practice/catalogue';
import { resolveIntegrationBaseUrl } from './_base-url';
const base = resolveIntegrationBaseUrl();
async function inspect(path:string,status=200,marker?:string){
 const r=await fetch(base+path,{signal:AbortSignal.timeout(15000)});
 assert.equal(r.status,status,path);
 const body=await r.text();
 if(marker)assert.ok(body.includes(marker),path+' missing '+marker);
 return body;
}
it('ADV20–30 directory and all phase/lesson routes remain preview-only and identifiable',{timeout:120000},async()=>{
 const home=await inspect('/',200,'Advanced Punjab Criminal Practice');
 assert.ok(home.includes('/advanced-practice'));
 const index=await inspect('/advanced-practice',200,'Advanced Criminal Practice');
 assert.ok(index.includes('noindex'));
 for(const p of PHASES){
  const phase=await inspect('/advanced-practice/'+p.number,200,p.title.replaceAll('&','&amp;'));
  assert.ok(phase.includes('noindex'));
  for(const c of p.chapters){
   const body=await inspect('/advanced-practice/'+p.number+'/'+c.id,200,c.id);
   assert.ok(body.includes('Draft study workspace'));
   assert.ok(body.includes('Primary reading and verification'));
  }
 }
});
it('rejects uncommissioned phases, mismatched chapter links and anonymous owner plan access',async()=>{
 for(const path of ['/advanced-practice/31','/advanced-practice/019','/advanced-practice/21/ADV20.01','/advanced-practice/25/not-a-chapter'])await inspect(path,404);
 await inspect('/api/owner-plan',401);
});
