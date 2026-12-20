import * as T from '/workspace/projects/CLPAV4/lib/advanced-practice/training.ts';
import { TERMS } from '/workspace/projects/CLPAV4/lib/advanced-practice/glossary.ts';
import { SOURCES } from '/workspace/projects/CLPAV4/lib/advanced-practice/sources.ts';
console.log('TERMS',TERMS.length,'SOURCES',Object.keys(SOURCES).length);
console.log('STEPS phases',Object.keys(T.STEPS).map(k=>k+':'+T.STEPS[+k].length).join(' '));
console.log('DRAFT_CHECKS',T.DRAFT_CHECKS.length,'CONVERSATIONS',T.CONVERSATIONS.length,'WITNESSES',T.WITNESSES.length);
console.log(JSON.stringify(T.FIXTURE).slice(0,400));
