import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildPracticePack, isPackFixture, moveEntry, PRODUCT_IDEAS } from '../../lib/revenue-preview.ts';

const r1 = { id: 'DEMO-R1', source: 'SIM37-C1', title: 'Complaint', text: 'Fictional practice record. Missing receipt.', version: '2026-12-18-demo-v1', public:true, approved:true, withdrawn:false };
const r2 = { ...r1, id:'DEMO-R2', source:'SIM37-C2', title:'Bail' };

test('compilation preserves explicit ordering, labels fiction, and retains provenance', () => {
  const pack = buildPracticePack([r1,r2], [r2.id,r1.id]);
  assert.ok(pack);
  assert.deepEqual(pack.entries.map(e=>e.id),[r2.id,r1.id]);
  assert.match(pack.text,/NOT FOR COURT FILING/);
  assert.match(pack.text,/INDEX\n1\. Bail \[DEMO-R2\]\n2\. Complaint/);
  assert.match(pack.text,/SIM37-C2 · 2026-12-18-demo-v1/);
});
test('block unknown, duplicate, unapproved, private, withdrawn and malformed records', () => {
  assert.equal(buildPracticePack([r1], []),null);
  assert.equal(buildPracticePack([r1],[r1.id,r1.id]),null);
  assert.equal(buildPracticePack([r1,r1],[r1.id]),null);
  assert.equal(buildPracticePack([r1],['unknown']),null);
  for (const patch of [{public:false},{approved:false},{withdrawn:true},{private:true},{source:'official'},{version:'unknown'},{id:'real-case'},{id:'real-case',source:undefined as unknown as string},{title:''},{text:'actual judgment text'}]) {
    const record={...r1,...patch};
    assert.equal(isPackFixture(record),false);
    assert.equal(buildPracticePack([record],[record.id]),null);
  }
});
test('move preserves unique order and respects boundaries',()=>{
  assert.deepEqual(moveEntry([r1.id,r2.id],r2.id,-1),[r2.id,r1.id]);
  assert.deepEqual(moveEntry([r1.id,r2.id],r1.id,-1),[r1.id,r2.id]);
  assert.deepEqual(moveEntry([r1.id,r2.id],r2.id,1),[r1.id,r2.id]);
  assert.deepEqual(moveEntry([r1.id,r2.id],'unknown',1),[r1.id,r2.id]);
});
test('product concepts have unique identifiers and example pricing only',()=>{
  assert.equal(new Set(PRODUCT_IDEAS.map(p=>p.id)).size,PRODUCT_IDEAS.length);
  assert.ok(PRODUCT_IDEAS.every(p=>p.examplePrice&&p.pa&&p.hi));
  assert.equal(PRODUCT_IDEAS.some(p=>'checkout' in p||'entitled' in p),false);
});
