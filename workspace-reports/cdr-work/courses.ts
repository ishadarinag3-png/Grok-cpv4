import { ACADEMY_COURSES, CRIMINAL_CASE_ROADMAP, STATUTE_TRANSITION_TABLE, PUNJAB_COURT_GLOSSARY, SAMPLE_JUDGMENTS, DRAFTING_TEMPLATES, OFFICIAL_AUTHORITATIVE_SOURCES, SEARCHABLE_KNOWLEDGE_CORPUS } from '/workspace/projects/CLPAV4/lib/legal-data.ts';
const w=(s:string)=>s? s.trim().split(/\s+/).length:0;
const gur=/[\u0A00-\u0A7F]/, dev=/[\u0900-\u097F]/;
let total=0;
for (const c of ACADEMY_COURSES){
 console.log(`\n## M${c.moduleNumber} ${c.slug} | ${c.title} | lessons=${c.lessons.length}`);
 for (const l of c.lessons){ total++;
  console.log(` - ${l.id} /courses/${l.courseSlug}/${l.slug} | ${l.title} | en=${w(l.contentEn)}w pa=${w(l.contentPa)}w(gur=${gur.test(l.contentPa)}) hi=${w(l.contentHi)}w(dev=${dev.test(l.contentHi)}) mcq=${l.mcqs.length} checklist=${l.checklist.length} bareAct=${l.bareActRefs.length} | summary=${w(l.summary)}w`);
 }
}
console.log('\ncourses',ACADEMY_COURSES.length,'lessons',total);
console.log('roadmap',CRIMINAL_CASE_ROADMAP.length,'transition',STATUTE_TRANSITION_TABLE.length,'glossary',PUNJAB_COURT_GLOSSARY.length,'judgments',SAMPLE_JUDGMENTS.length,'drafting',DRAFTING_TEMPLATES.length,'sources',OFFICIAL_AUTHORITATIVE_SOURCES.length,'corpus',SEARCHABLE_KNOWLEDGE_CORPUS.length);
