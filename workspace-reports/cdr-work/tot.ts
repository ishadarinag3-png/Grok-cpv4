import { ACADEMY_COURSES } from '/workspace/projects/CLPAV4/lib/legal-data.ts';
const w=(s:string)=>s.trim().split(/\s+/).length;
let en=0,pa=0,hi=0; for (const c of ACADEMY_COURSES) for (const l of c.lessons){en+=w(l.contentEn);pa+=w(l.contentPa);hi+=w(l.contentHi);} console.log({en,pa,hi});
import { CHAPTERS } from '/workspace/projects/CLPAV4/lib/advanced-practice/catalogue.ts';
console.log('adv learning en total', CHAPTERS.reduce((a,c)=>a+w(c.learning),0), 'task en total', CHAPTERS.reduce((a,c)=>a+w(c.task),0));
import { LAW_COMPARISON_ENTRIES as LC } from '/workspace/projects/CLPAV4/lib/practice-lab/evidence-and-comparison.ts';
console.log('law comparison', LC.length, JSON.stringify(Object.keys(LC[0])));
