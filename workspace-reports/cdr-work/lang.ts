import { ACADEMY_COURSES } from '/workspace/projects/CLPAV4/lib/legal-data.ts';
const dev=/[\u0900-\u097F]/, gur=/[\u0A00-\u0A7F]/;
const fields=['whoPerforms','whichOffice','requiredDocument','nextStep','commonObjections','remedyProcedure'];
let mcq=0, mcqHi=0, chk=0, chkPa=0;
for (const c of ACADEMY_COURSES) for (const l of c.lessons as any[]) {
 const localized = fields.filter(f=> l[f+'Pa']||l[f+'Hi']);
 for (const m of l.mcqs){mcq++; if(Object.keys(m).some(k=>/Pa$|Hi$/.test(k))) mcqHi++;}
 chk+=l.checklist.length;
 console.log(l.id, 'localized variants of practical fields:', localized.length, '/', fields.length, '| checklist item type:', typeof l.checklist[0], '| mcq keys:', Object.keys(l.mcqs[0]).join(','), '| summaryHi:', l.summaryHi? 'yes':'no', '| contentHi dev:', dev.test(l.contentHi), '| contentPa gur:', gur.test(l.contentPa));
}
console.log('mcq total',mcq,'mcq with PA/HI',mcqHi,'checklist items',chk);
