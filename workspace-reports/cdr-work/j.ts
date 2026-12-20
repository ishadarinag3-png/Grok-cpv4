import { SAMPLE_JUDGMENTS, PUNJAB_COURT_GLOSSARY, DRAFTING_TEMPLATES, STATUTE_TRANSITION_TABLE, CRIMINAL_CASE_ROADMAP } from '/workspace/projects/CLPAV4/lib/legal-data.ts';
for (const j of SAMPLE_JUDGMENTS as any[]) console.log(JSON.stringify({id:j.id,slug:j.slug,title:j.title??j.caseTitle,court:j.court,isSample:j.isSample,cls:j.documentClass,src:j.sourceUrl??j.officialSourceUrl, keys:Object.keys(j).join(',')}).slice(0,600));
console.log('glossary', (PUNJAB_COURT_GLOSSARY as any[]).map(g=>g.term??g.english).join('; '));
console.log('drafting', (DRAFTING_TEMPLATES as any[]).map(g=>g.title).join('; '));
console.log('trans', (STATUTE_TRANSITION_TABLE as any[]).map(g=>JSON.stringify(g).slice(0,120)).join('\n'));
console.log('roadmap', (CRIMINAL_CASE_ROADMAP as any[]).map(g=>g.title??g.stageName??g.name).join('; '));
console.log('roadmap keys', Object.keys((CRIMINAL_CASE_ROADMAP as any[])[0]).join(','));
