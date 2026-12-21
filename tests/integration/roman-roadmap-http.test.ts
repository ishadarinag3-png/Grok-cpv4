import {test} from 'node:test';
import assert from 'node:assert/strict';
import { resolveIntegrationBaseUrl } from './_base-url';
const base = resolveIntegrationBaseUrl();
test('original Roman home, artwork and integrated development roadmap resolve',async()=>{
 const home=await fetch(base,{signal:AbortSignal.timeout(15000)});assert.equal(home.status,200);const html=await home.text();assert.match(html,/Lady Justice/);assert.match(html,/CLPA-ART-002/);assert.match(html,/\/development-roadmap/);
 const roadmap=await fetch(base+'/development-roadmap',{signal:AbortSignal.timeout(15000)});assert.equal(roadmap.status,200);const body=await roadmap.text();assert.match(body,/noindex/);assert.match(body,/40-phase development roadmap/);assert.match(body,/110 bilingual draft workspaces/);assert.match(body,/X40\.06/);assert.match(body,/XA40\.04/);assert.match(body,/Lady Justice/);assert.match(body,/\/advanced-practice\/30/);assert.match(body,/Mock payment and refund/);
 for(const name of ['lady_justice_roman','julius_caesar_forum','hero_lady_justice','punjab_court_complex','advocate_chamber_desk','forensic_evidence_lab']){
   const asset=await fetch(base+'/demo/artwork/'+name+'.webp',{signal:AbortSignal.timeout(15000)});assert.equal(asset.status,200,name);assert.match(asset.headers.get('content-type')||'',/image\/webp/);assert.ok((await asset.arrayBuffer()).byteLength>1000,name);
 }
});
