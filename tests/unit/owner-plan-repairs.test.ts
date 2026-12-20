import {it} from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import source from '../../app/api/owner-plan/source.json';
import {academyDay,SYNTHETIC_PHASE08_FIXTURES as fixtures,normalizeIntakeEntrySync as normalize,deduplicateOrQueueIntakeRevision as compare} from '../../lib/phase08/daily-judgments-adapters';
const raw=fixtures[0];
function item(delta:Partial<typeof raw>={}){
 const r=normalize({...raw,...delta});
 assert.ok(r.ok);
 return r.item;
}
it('retains all paragraphs and original Word bytes',()=>{
 assert.equal(source.lines.length,1009);
 assert.equal(source.lines.filter(l=>/^Phase \d\d ·/.test(l)).length,20);
 assert.equal(createHash('sha256').update(Buffer.from(source.original,'base64')).digest('hex'),'5268a7e99ca693951ba130c2dea0a7d38581526e6e80a22f4816031a8523263d');
});
it('distinct matters receive separate addresses',()=>{
 assert.notEqual(item().slug,item({caseNumbers:['TEST-B']}).slug);
 assert.notEqual(item().slug,item({orderSeries:'OTHER'}).slug);
});
it('material edits require fresh review',()=>{
 for(const delta of [{bench:'Changed bench'},{fullSummary:'Revised summary for testing'},{headnotePa:'ਨਵਾਂ'},{pdfUrl:'https://www.sci.gov.in/test.pdf'}])
 assert.equal(compare([item()],item(delta)).decision,'revision_queued');
});
it('rejects invalid dates and respects midnight IST',()=>{
 for(const decisionDate of ['abcd','2026-02-31']) assert.equal(normalize({...raw,decisionDate}).ok,false);
 assert.equal(academyDay(new Date('2026-12-17T18:45Z')),'2026-12-18');
});
