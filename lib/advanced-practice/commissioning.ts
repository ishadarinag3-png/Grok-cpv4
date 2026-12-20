/** Labels drawn from the owner-supplied original reference. Full instructions remain in the original document. */
export const TEACHING_SECTIONS=[
 'Objectives','Prerequisites','Training versions','Glossary','Legal foundation','Statute and timing','Punjab rule check','Administrative directions','Worked sequence','Who does what','Document checklist','Flowchart','File movement','Registers and entries','Specimen A','Specimen B and dialogue','Common mistakes','Correction route','Disputed variation','Judgment in context','Learner exercise','Assessment and reasons','Source register','Book and court practice','Revision and correction log'
].map((label,i)=>({id:'S'+String(i+1).padStart(2,'0'),label}));
export function commissioningStatus(){
 return TEACHING_SECTIONS.map(s=>({...s,status:['S01','S03','S21','S23'].includes(s.id)?'seeded, review required':'open for commissioning'}));
}
