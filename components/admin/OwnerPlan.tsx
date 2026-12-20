'use client';
import {useState} from 'react';
import type {User} from 'firebase/auth';

export function OwnerPlan({user}:{user:User}) {
  const [data,setData]=useState<{lines:string[], original:string}>();
  const [query,setQuery]=useState('');
  const [status,setStatus]=useState('');
  async function read(){
    setStatus('Loading…');
    try {
      const response=await fetch('/api/owner-plan',{headers:{Authorization:'Bearer '+await user.getIdToken()},cache:'no-store'});
      if(!response.ok) throw Error();
      setData(await response.json());
      setStatus('');
    } catch {setStatus('Cannot open the plan. Check owner sign-in and retry.');}
  }
  return <details className="my-4 border p-4">
    <summary className="cursor-pointer">Master development plan · Phases 01–20</summary>
    {!data && <button type="button" onClick={read}>Open private plan</button>}
    <span role="status">{status}</span>
    {data && <>
      <a className="block underline my-3" download="CLPA-Master-Development-Plan.docx" href={'data:application/vnd.openxmlformats-officedocument.wordprocessingml.document;base64,'+data.original}>Original Word document with tables and formatting</a>
      <label>Search {data.lines.length} paragraphs <input type="search" className="border p-2" value={query} onChange={e=>setQuery(e.target.value)}/></label>
      <div tabIndex={0} role="region" aria-label="Owner instructions" className="max-h-96 overflow-auto whitespace-pre-wrap py-3">
        {data.lines.map((line,i)=>line.toLowerCase().includes(query.trim().toLowerCase()) && <p key={i} className={/^Phase \d/.test(line)?'font-bold my-4':'mb-2'}>{line||'\u00a0'}</p>)}
      </div>
    </>}
  </details>;
}
