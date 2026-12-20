import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
const read=(p:string)=>readFileSync(new URL('../../'+p,import.meta.url),'utf8');
test('academy has an additive safe demonstration entry; no release claim',()=>{
 assert.match(read('app/advanced-practice/page.tsx'),/href="\/demo\/index.html"/);
 assert.doesNotMatch(read('app/advanced-practice/page.tsx'),/Phases 31–40 remain planned/);
});
test('static demo blocks indexing, integrations and hidden requests',()=>{
 assert.ok(existsSync(new URL('../../public/demo/robots.txt',import.meta.url)));
 assert.match(read('public/demo/robots.txt'),/Disallow:\s*\//);
 const config=JSON.parse(read('public/demo/vercel.json'));
 const headers=config.headers.flatMap((r:any)=>r.headers);
 assert.ok(headers.some((h:any)=>h.key==='X-Robots-Tag'&&h.value.includes('noindex')));
 assert.ok(headers.some((h:any)=>h.key==='Content-Security-Policy'&&h.value.includes("connect-src 'none'")));
 assert.ok(headers.some((h:any)=>h.key==='Content-Security-Policy'&&h.value.includes("frame-ancestors 'none'")));
 assert.match(read('app/robots.ts'),/disallow:\s*['"]\/['"]/);
});
