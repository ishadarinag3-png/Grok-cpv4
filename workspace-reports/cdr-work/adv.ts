import { PHASES, CHAPTERS } from '/workspace/projects/CLPAV4/lib/advanced-practice/catalogue.ts';
const w=(s:string)=>s? s.trim().split(/\s+/).length:0;
const st:Record<string,number>={};
for (const p of PHASES){ console.log(`P${p.number} | ${p.title} | chapters=${p.chapters.length} | ` + p.chapters.map(c=>c.id+' '+c.title).join('; '));
 const L=p.chapters.map(c=>w(c.learning)); console.log(`   learning EN words min=${Math.min(...L)} max=${Math.max(...L)}; learningPa present=${p.chapters.filter(c=>/[\u0A00-\u0A7F]/.test(c.learningPa)).length}; statuses=${JSON.stringify(p.chapters.reduce((a:any,c:any)=>{a[c.status]=(a[c.status]||0)+1;return a},{}))}`);}
console.log('phases',PHASES.length,'chapters',CHAPTERS.length);
