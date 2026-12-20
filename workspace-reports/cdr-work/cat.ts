import * as C from '/workspace/projects/CLPAV4/lib/navigation/catalogue.ts';
for (const k of ['PRACTICAL_QUESTIONS','PRACTICE_DIRECTORIES','EVIDENCE_SPOTLIGHT_TOPICS','PRACTICE_TOOLS','DAILY_JUDGMENT_PORTALS']) {
 const arr=(C as any)[k]; console.log(`\n## ${k} n=${arr.length}`);
 const st:Record<string,number>={};
 for (const e of arr){ st[e.status??e.feedStatus]=(st[e.status??e.feedStatus]||0)+1; console.log(` - ${e.slug??e.id} | ${e.title??e.question??e.courtName} | ${e.status??e.feedStatus} | ${e.href??''} | ${e.linkedCourseSlug??''} | ${e.targetPhase??''}`);}
 console.log(' status counts', JSON.stringify(st));
}
