import { INDEXED_JUDGMENT_RECORDS as J } from '/workspace/projects/CLPAV4/lib/judgment-search.ts';
console.log('keys', Object.keys(J[0]).join(','));
for (const j of J as any[]) console.log(j.id,'|',(j.caseTitle??j.title??'').slice(0,90),'|',j.court??j.courtName,'|',j.citation??j.neutralCitation,'| sample:',j.isSample,'| stage:',j.editorialStage,'| pdf:',j.pdfUrl??j.originalPdfUrl??'-','| src:',j.officialSourceUrl??j.sourceUrl, '| treatment:', j.treatmentStatus??j.precedentTreatmentStatus);
