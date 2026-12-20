const names=['phase11-complaint-to-police-report','phase12-custody-bail-court-offices','phase13-medical-forensic-records','phase14-exhibits-electronic-evidence','phase15-trial-advocacy','phase16-vigilance-ndps-arms','phase17-matrimonial-protective-remedies'];
const w=(s:any)=>typeof s==='string'?s.trim().split(/\s+/).length:0;
for (const n of names){ const m:any = await import('/workspace/projects/CLPAV4/lib/'+n+'.ts');
 const k=Object.keys(m).find(k=>/STAGES$/.test(k))!; const st:any[]=m[k];
 console.log(n, st.map(s=>`${s.stageNumber}:${w(s.summaryEn)}/${w(s.practicalRecordEn)}/${(s.checklistEn||[]).length}chk`).join(' '));
}
