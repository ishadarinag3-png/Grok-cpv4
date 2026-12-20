import {describe,it} from 'node:test';
import assert from 'node:assert/strict';
import {CHAPTERS,PHASES,SOURCES,getChapter,getPhase,searchChapters} from '../../lib/advanced-practice/catalogue';
import {TERMS,searchTerms} from '../../lib/advanced-practice/glossary';
import {FIXTURE,STEPS,evaluateStep,DRAFT_CHECKS,WITNESSES,witnessReply} from '../../lib/advanced-practice/training';
import {parsePracticeProgress} from '../../lib/advanced-practice/progress';
describe('Approved academic extension ADV20–ADV30',()=>{
 it('preserves 11 phases, 110 distinct draft chapter IDs and real source registry links',()=>{
  assert.deepEqual(PHASES.map(p=>p.number),Array.from({length:11},(_,i)=>i+20));
  assert.equal(CHAPTERS.length,110);assert.equal(new Set(CHAPTERS.map(c=>c.id)).size,110);
  for(const p of PHASES){
    assert.equal(getPhase(p.number),p);
    assert.equal(p.chapters.length,10);
    for(const c of p.chapters){
      assert.equal(getChapter(c.id),c);assert.equal(c.phase,p.number);assert.equal(c.status,'draft');
      for(const v of [c.title,c.pa,c.learning,c.learningPa,c.task,c.taskPa,c.locator])assert.ok(v.length>2);
      assert.match(c.pa,/\p{Script=Gurmukhi}/u);assert.match(c.taskPa,/\p{Script=Gurmukhi}/u);
      for(const id of c.sources){assert.ok(SOURCES[id]);assert.equal(new URL(SOURCES[id].url).protocol,'https:');}
    }
  }
  assert.equal(getPhase(31),undefined);assert.equal(getChapter('ADV28.99'),undefined);
 });
 it('finds exact IDs and Punjabi and English practice tasks',()=>{
   assert.equal(searchChapters('ADV28.01')[0]?.id,'ADV28.01');
   assert.ok(searchChapters('ਜ਼ਮਾਨਤ').length>4);
   assert.ok(searchChapters('witness examination').length>0);
   assert.equal(searchChapters('not-in-the-supplied-data-123').length,0);
 });
 it('supports multilingual vocabulary, lexical sources and bounded categories',()=>{
   assert.ok(TERMS.length>=70);assert.equal(new Set(TERMS.map(t=>t.id)).size,TERMS.length);
   assert.equal(searchTerms('pro tanto','latin')[0]?.source,'pro');
   assert.equal(searchTerms('quid pro quo','latin')[0]?.source,'quid');
   assert.ok(searchTerms('ਜ਼ਮਾਨਤ').length);
   assert.equal(searchTerms('Robkar','latin').length,0);
   assert.equal(searchTerms('robkar')[0]?.term,'Robkar');
 });
 it('accepts each correct decision and rejects every distractor or invalid input',()=>{
  for(const [p,steps] of Object.entries(STEPS)){
   for(const [i,s] of steps.entries()){
    assert.equal(s.options.length,s.optionsPa.length);assert.ok(s.correct>=0&&s.correct<s.options.length);
    for(let j=0;j<s.options.length;j++)assert.equal(evaluateStep(Number(p),i,j),j===s.correct);
    assert.equal(evaluateStep(Number(p),i,999),false);
   }
  }
  assert.equal(evaluateStep(99,0,0),false);assert.equal(evaluateStep(21,-1,1),false);
 });
 it('keeps the shared case fictional and never invents unsupported witness facts',()=>{
  assert.equal(FIXTURE.isSample,true);assert.equal(new Set(FIXTURE.docs.map(d=>d.id)).size,FIXTURE.docs.length);
  assert.equal(WITNESSES.length,10);
  const refs=[...FIXTURE.docs,...FIXTURE.facts].map(d=>d.id);
  for(const w of WITNESSES){
   for(const [i,row] of w.records.entries()){
    assert.equal(witnessReply(w.id,i).answer,row.answer);
    for(const ref of row.ref.split(' / '))assert.ok(refs.includes(ref as typeof refs[number]));
   }
   assert.equal(witnessReply(w.id,-1).kind,'unavailable');
   assert.equal(witnessReply(w.id,999).kind,'unavailable');
  }
  assert.equal(witnessReply('unknown',0).kind,'unavailable');
  assert.equal(witnessReply('bank',0).kind,'unavailable');
 });
 it('offers ten distinct drafting families and filters invalid and duplicate saved IDs',()=>{
  assert.equal(DRAFT_CHECKS.length,10);
  assert.deepEqual(parsePracticeProgress(JSON.stringify(['ADV20.01','ADV20.01','ADV31.01','ADV20.11','ADV29.10',null,{},3])),['ADV20.01','ADV29.10']);
  assert.deepEqual(parsePracticeProgress('{broken'),[]);
  assert.deepEqual(parsePracticeProgress('{"ADV20.01":true}'),[]);
 });
});
import {indiaStudyDay,studyStats,addBucket,studyBuckets} from '../../lib/advanced-practice/study-time';
import {commissioningStatus} from '../../lib/advanced-practice/commissioning';
it('records only distinct in-range time buckets and rolls over in IST',()=>{
 const before=Date.parse('2026-12-18T18:29:45Z');const after=before+15000;
 assert.equal(indiaStudyDay(after),indiaStudyDay(before)+1);
 let s=addBucket('[]',before);s=addBucket(s,before+1000);s=addBucket(s,after);
 assert.equal(studyBuckets(s,after).length,2);
 assert.deepEqual(studyStats(s,after),{todaySeconds:15,weekSeconds:30,streak:2});
 assert.equal(studyBuckets(s,after+36*86400000).length,0);
});
it('preserves original 25 teaching section IDs without claiming review',()=>{
 const s=commissioningStatus();assert.equal(s.length,25);assert.equal(s[0].id,'S01');assert.equal(s[24].id,'S25');assert.ok(s.every(x=>x.status.includes('review required')||x.status.includes('open')));
});
import {readFileSync} from 'node:fs';
it('archive completeness and owner safeguards use bounded server reads and honest failure states',()=>{
 const paged=readFileSync(new URL('../../lib/read-pages.ts',import.meta.url),'utf8');
 const admin=readFileSync(new URL('../../components/admin/DailyIntakePanel.tsx',import.meta.url),'utf8');
 const archive=readFileSync(new URL('../../components/JudgmentsPortalClient.tsx',import.meta.url),'utf8');
 assert.ok(paged.includes('getDocsFromServer'));assert.ok(paged.includes('pageNumber<maxPages'));
 assert.ok(paged.includes('result completeness is unknown'));
 assert.ok(admin.includes('Complete intake state unavailable. Mutation disabled.'));
 assert.ok(archive.includes('Sample previews only; do not interpret this as an empty court archive.'));
});
