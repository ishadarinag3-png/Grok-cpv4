import {getDocsFromServer,query,startAfter,type Query,type QueryDocumentSnapshot} from 'firebase/firestore';

/** Fail explicitly rather than treating a cache, failed page or budget ceiling as a complete archive. */
export async function readPages(base:Query,size:number,maxPages=20){
  if(!Number.isInteger(size)||size<1||size>100||!Number.isInteger(maxPages)||maxPages<1||maxPages>40)throw new Error('Invalid read budget');
  const docs:QueryDocumentSnapshot[]=[];
  let cursor=base;
  for(let pageNumber=0;pageNumber<maxPages;pageNumber++){
    const page=await getDocsFromServer(cursor);
    docs.push(...page.docs);
    if(page.size<size) return docs;
    cursor=query(base,startAfter(page.docs[page.size-1]));
  }
  throw new Error('Archive exceeds the safe page budget. An indexed server search is required; result completeness is unknown.');
}
