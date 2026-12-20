const names=['phase11-complaint-to-police-report','phase12-custody-bail-court-offices','phase13-medical-forensic-records','phase14-exhibits-electronic-evidence','phase15-trial-advocacy','phase16-vigilance-ndps-arms','phase17-matrimonial-protective-remedies'];
for (const n of names){ const m:any = await import('/workspace/projects/CLPAV4/lib/'+n+'.ts');
 const out:string[]=[];
 for (const [k,v] of Object.entries(m)) if (Array.isArray(v)) out.push(`${k}=${v.length}`);
 const stageKey=Object.keys(m).find(k=>/STAGES$/.test(k));
 const stages:any[]=stageKey?(m as any)[stageKey]:[];
 let words=0, pa=0, hi=0, keys=new Set<string>();
 const walk=(o:any)=>{ if(typeof o==='string'){ } else if(Array.isArray(o)) o.forEach(walk); else if(o&&typeof o==='object') for(const [k,v] of Object.entries(o)){ keys.add(k); if(typeof v==='string'){ if(/pa$/i.test(k)||k==='pa') { if(/[\u0A00-\u0A7F]/.test(v)) pa++; } else if(/hi$/i.test(k)||k==='hi'){ if(/[\u0900-\u097F]/.test(v)) hi++; } else words+=v.split(/\s+/).length; } else walk(v);} };
 stages.forEach(walk);
 console.log(n, out.join(' '), '| stage keys:', [...keys].join(','), '| stage EN words~', words, 'gurmukhi fields', pa, 'devanagari fields', hi);
}
