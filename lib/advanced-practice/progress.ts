const ALLOWED=/^ADV(?:20|2[1-9]|30)\.(?:0[1-9]|10)$/;
export function parsePracticeProgress(raw:string):string[]{
 try {
  const a:unknown=JSON.parse(raw);
  return Array.isArray(a)?[...new Set(a.filter((id):id is string=>typeof id==='string'&&ALLOWED.test(id)))]:[];
 }catch{return []}
}
