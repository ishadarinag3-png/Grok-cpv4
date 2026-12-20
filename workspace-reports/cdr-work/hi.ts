import { ACADEMY_COURSES } from '/workspace/projects/CLPAV4/lib/legal-data.ts';
const w=(s:string)=>s.trim().split(/\s+/).length;
for (const c of ACADEMY_COURSES) for (const l of c.lessons as any[]) console.log(l.id,'en',w(l.contentEn),'pa',w(l.contentPa),'hi',w(l.contentHi), 'hiParas', l.contentHi.split('\n\n').length, 'enParas', l.contentEn.split('\n\n').length, '| checklist words', l.checklist.reduce((a:number,x:string)=>a+w(x),0));
