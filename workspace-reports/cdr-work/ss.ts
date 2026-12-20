import { SPECIAL_STATUTE_WORKSPACES as W, summarizeSpecialStatuteReviewCounts as s } from '/workspace/projects/CLPAV4/lib/practice-lab/special-statutes.ts';
let v=0,p=0,i=0; for (const w of W){const c=s(w); v+=c.verified;p+=c.pending;i+=c.invalidated; console.log(w.subjectNumber,w.slug,'|',w.shortName,'| linked:',w.linkedModuleHref??'-','| verified',c.verified,'pending',c.pending);}
console.log('total fields',v+p+i,'verified',v,'pending',p,'invalidated',i);
