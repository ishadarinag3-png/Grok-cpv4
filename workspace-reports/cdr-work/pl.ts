import { PUNJAB_CRIMINAL_LAWS as L, PUNJAB_POLICE_REGISTERS as R } from '/workspace/projects/CLPAV4/lib/punjab-criminal-laws.ts';
const w=(s:any)=>typeof s==='string'?s.trim().split(/\s+/).length:Array.isArray(s)?s.join(' ').split(/\s+/).length:0;
for (const e of L as any[]) console.log(e.id??e.slug, '|', Object.entries(e).map(([k,v])=>`${k}:${w(v)}w`).join(' '));
console.log(JSON.stringify(R[0]).slice(0,400));
