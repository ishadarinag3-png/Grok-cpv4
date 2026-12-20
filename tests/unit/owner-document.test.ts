import {it} from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import source from '../../app/api/owner-plan/source.json';
it('retains all paragraphs and original Word bytes',()=>{
 assert.equal(source.lines.length,1009);
 assert.equal(source.lines.filter(l=>/^Phase \d\d ·/.test(l)).length,20);
 assert.equal(createHash('sha256').update(Buffer.from(source.original,'base64')).digest('hex'),'5268a7e99ca693951ba130c2dea0a7d38581526e6e80a22f4816031a8523263d');
});
