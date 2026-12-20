const files=['lib/phase07/precedent-data','lib/judgment-search','lib/precedent-intelligence','lib/punjab-criminal-laws','lib/practice-lab/special-statutes','lib/statutory-comparison','lib/drafting-studio','lib/court-workflows-alerts','lib/courtroom-simulator','lib/fir-evidence-analysis','lib/punjab-legal-updates','lib/legal-digests-bilingual','lib/punjab-practice-bulletin','lib/advanced-legal-tutor','lib/practice-lab/evidence-and-comparison','lib/chamber-workspace','lib/advocate-diary','lib/practice-lab/matter-workflow','lib/practice-lab/localities'];
const tally=(arr:any[],k:string)=>{const c:Record<string,number>={};for(const x of arr){const v=x&&typeof x==='object'?x[k]:undefined; if(v!==undefined)c[String(v)]=(c[String(v)]||0)+1;} return Object.keys(c).length?JSON.stringify(c):'';};
for (const f of files){ const m:any=await import('/workspace/projects/CLPAV4/'+f+'.ts');
 for (const [k,v] of Object.entries(m)) if (Array.isArray(v)) {
  const flags=['isSample','status','editorialStage','verificationStatus','reviewStatus','treatmentStatus','documentClass','category','isSynthetic','synthetic'].map(fl=>{const t=tally(v as any[],fl);return t?`${fl}=${t}`:''}).filter(Boolean).join(' ');
  const titles=(v as any[]).slice(0,12).map(x=>typeof x==='string'?x:(x?.titleEn??x?.title??x?.name??x?.actName??x?.caseTitle??x?.statuteName??x?.term??x?.id??'')).join('; ');
  console.log(`${f} :: ${k}=${v.length} ${flags} :: ${titles}`.slice(0,700));
 }
}
