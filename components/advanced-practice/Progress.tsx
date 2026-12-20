'use client';
import {useSyncExternalStore,useState} from 'react';

const KEY='clpa-advanced-practice-v1';
const EVENT='clpa-advanced-practice-change';
import {parsePracticeProgress} from "@/lib/advanced-practice/progress";
import {safeSetLocalStorageItem} from "@/lib/storage-privacy-guard";
const getSnapshot=()=>{try{return localStorage.getItem(KEY)||'[]'}catch{return '[]'}};
const getServerSnapshot=()=> '[]';
function subscribe(fn:()=>void){window.addEventListener('storage',fn);window.addEventListener(EVENT,fn);return()=>{window.removeEventListener('storage',fn);window.removeEventListener(EVENT,fn)}}
function save(ids:string[]){const res=safeSetLocalStorageItem({key:KEY,value:JSON.stringify(ids),dataKind:'bookmark_metadata'});if(res.persisted){window.dispatchEvent(new Event(EVENT));return true}return false}
export function PracticeProgress({id,total=110}:{id?:string;total?:number}){
 const ids=parsePracticeProgress(useSyncExternalStore(subscribe,getSnapshot,getServerSnapshot));
 const [error,setError]=useState('');
 const done=id?ids.includes(id):false;
 function update(){
  const current=parsePracticeProgress(getSnapshot());
  if(!id)return;
  if(!save(current.includes(id)?current.filter(k=>k!==id):[...current,id]))setError('Device storage unavailable.');
  else setError('');
 }
 return <div className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3 text-sm space-y-2">
  {id?<button type="button" aria-pressed={done} onClick={update} className="min-h-11 px-4 py-2 border border-[var(--border-hairline)] font-semibold">{done?'Practised ✓ — undo':'Mark exercise practised · ਅਭਿਆਸ ਕੀਤਾ'}</button>:<div className="flex flex-wrap justify-between items-center gap-2"><span><strong>{ids.length}/{total}</strong> practice exercises marked on this device</span>{ids.length>0&&<button type="button" className="underline min-h-11" onClick={()=>{if(!save([]))setError('Could not clear device history.');else setError('')}}>Clear device history</button>}</div>}
  <p className="text-xs text-[var(--ink-secondary)]">Optional anonymous exercise IDs only. Shared-device history, separate from account progress and owner acceptance. No answers or case files saved.</p>
  {error&&<p role="alert">{error}</p>}
 </div>
}
