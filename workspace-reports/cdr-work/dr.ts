import { DRAFTING_TEMPLATE_FAMILIES as D } from '/workspace/projects/CLPAV4/lib/practice-lab/matter-workflow.ts';
for (const t of D as any[]) console.log(t.id,'|',t.titleEn??t.title,'|', (t.defaultBodyTemplate||'').slice(0,90).replace(/\n/g,' '), '| words', (t.defaultBodyTemplate||'').split(/\s+/).length, '| status', t.status??t.verificationStatus??t.contentStatus??'');
