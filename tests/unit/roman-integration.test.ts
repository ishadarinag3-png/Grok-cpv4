import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {DATA} from '../../public/demo/data.mjs';
import {applyPayment} from '../../public/demo/core.mjs';
const read=(p:string)=>readFileSync(new URL('../../'+p,import.meta.url),'utf8');
test('Roman home and both navigation surfaces lead to native roadmap without replacing original components',()=>{
 for(const p of ['components/HomeWorkbenchClient.tsx','components/DesktopSidebar.tsx','components/MobileNavigation.tsx','app/advanced-practice/page.tsx']) assert.ok(read(p).includes('/development-roadmap'),p);
 const home=read('components/HomeWorkbenchClient.tsx');for(const name of ['HeroSection','DashboardAndToolsSection','PracticeDirectoriesSection','CriminalRoadmapSection','AiChamberSection']) assert.ok(home.includes('<'+name),name);
 const page=read('app/development-roadmap/page.tsx');assert.match(page,/LadyJusticeArtwork/);assert.match(page,/ReadingToolbar/);assert.match(page,/FinalPhaseLabs/);assert.match(page,/index:\s*false/);
 assert.deepEqual(DATA.roadmap.map(p=>p.number),Array.from({length:40},(_,i)=>i+1));
 assert.deepEqual(DATA.requirements.map(p=>p.phase),Array.from({length:11},(_,i)=>i+30));
 assert.equal(DATA.academicPhases.length,11);
});
test('all six original artwork bytes remain identical to the registered hashes',()=>{
 const hashes:Record<string,string>={
 'advocate_chamber_desk_1797235433206.jpg':'fa03520226b8304b1febdcffdce06432fe40de05c5153f0b075863c9316e8f6f',
 'forensic_evidence_lab_1797235433043.jpg':'f66ce1e548c0f6162b6b0f81781309ba682589d15844d1bafea40e3a72da00eb',
 'hero_lady_justice_1797235430174.jpg':'5352553cc4d3bd3ff562cf8d429e4296ace63335339d59c7e2b30c11320ce156',
 'julius_caesar_forum_1797246786439.jpg':'e7ed8a7b3750b31a2a17c0c2735856079ab269499ac9d475b32d14560e802650',
 'lady_justice_roman_1797246784503.jpg':'32607ab71e1dc1d62261885762d4405f620eefc3b2a8255ae3d8bd37272977e1',
 'punjab_court_complex_1797235431344.jpg':'ab412c4b07a8c7ef42127ec7dd82e4450d88571053b2d670e937fceaf49352a4'};
 for(const [file,hash] of Object.entries(hashes))assert.equal(createHash('sha256').update(readFileSync(new URL('../../src/assets/images/'+file,import.meta.url))).digest('hex'),hash,file);
});
test('sandbox rejects an out of order refund without poisoning the eventual payment',()=>{
 const unpaid={status:'unpaid',entitled:false,seen:[]};
 const refund={id:'r',type:'refunded',verified:true};
 assert.deepEqual(applyPayment(unpaid,refund),unpaid);
 const paid=applyPayment(unpaid,{id:'p',type:'paid',verified:true});assert.equal(paid.entitled,true);
 assert.equal(applyPayment(paid,refund).entitled,false);
});
test('public demonstration restores all six locally hosted artwork derivatives with provenance labels',()=>{
 const html=read('public/demo/index.html');
 for(const name of ['lady_justice_roman','julius_caesar_forum','hero_lady_justice','punjab_court_complex','advocate_chamber_desk','forensic_evidence_lab']){
  assert.ok(html.includes(`artwork/${name}.webp`),name);
  const bytes=readFileSync(new URL('../../public/demo/artwork/'+name+'.webp',import.meta.url));assert.equal(bytes.subarray(0,4).toString(),'RIFF');assert.equal(bytes.subarray(8,12).toString(),'WEBP');
 }
 assert.match(html,/Imagined historical illustration/);assert.match(html,/Fictional setting/);assert.doesNotMatch(html,/placeholder="[^"]*section 531/);
});
