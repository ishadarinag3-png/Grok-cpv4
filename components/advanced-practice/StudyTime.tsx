'use client';
import {useEffect,useState,useSyncExternalStore} from 'react';
import {addBucket,studyStats,BUCKET_MS} from '@/lib/advanced-practice/study-time';
import {safeSetLocalStorageItem} from '@/lib/storage-privacy-guard';
const CONSENT='clpa-advanced-time-enabled';const DATA='clpa-advanced-time-buckets';const EVENT='clpa-advanced-time-change';
const snapshot=()=>{try{return (localStorage.getItem(CONSENT)==='yes'?'1':'0')+'|'+(localStorage.getItem(DATA)||'[]')}catch{return '0|[]'}};
const server=()=> '0|[]';
const subscribe=(listener:()=>void)=>{window.addEventListener(EVENT,listener);window.addEventListener('storage',listener);return()=>{window.removeEventListener(EVENT,listener);window.removeEventListener('storage',listener)}};
const notify=()=>window.dispatchEvent(new Event(EVENT));
function format(s:number){const m=Math.floor(s/60);return (Math.floor(m/60)>0?Math.floor(m/60)+'h ':'')+(m%60)+'m '+s%60+'s'}
export function StudyTime({track=false}:{track?:boolean}){
 const raw=useSyncExternalStore(subscribe,snapshot,server);
 const active=raw.startsWith('1|');const [error,setError]=useState('');
 const [time,setTime]=useState(0);
 useEffect(()=>{
   const initial=setTimeout(()=>setTime(Date.now()),0);
   const timer=setInterval(()=>setTime(Date.now()),BUCKET_MS);
   return()=>{clearTimeout(initial);clearInterval(timer)};
 },[]);
 useEffect(()=>{
  if(!track||!active)return;
  let last=0;
  const activity=()=>{last=Date.now()};
  window.addEventListener('pointerdown',activity);window.addEventListener('keydown',activity);window.addEventListener('scroll',activity,true);
  const timer=setInterval(()=>{
    const now=Date.now();
    if(document.visibilityState!=='visible'||!document.hasFocus()||now-last>60000)return;
    try{
      if(localStorage.getItem(CONSENT)!=='yes')return;
      const res=safeSetLocalStorageItem({key:DATA,value:addBucket(localStorage.getItem(DATA)||'[]',now),dataKind:'ui_preference'});if(!res.persisted){setError('Device storage unavailable. Time was not recorded.');return;}setError('');notify();setTime(now);
    }catch{setError('Device storage unavailable. Time was not recorded.')}
  },BUCKET_MS);
  return()=>{clearInterval(timer);window.removeEventListener('pointerdown',activity);window.removeEventListener('keydown',activity);window.removeEventListener('scroll',activity,true)};
 },[track,active]);
 const stats=studyStats(raw.slice(2),time);
 return <aside className="rounded border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3 space-y-2 text-sm">
  <div className="flex flex-wrap gap-2 items-center justify-between"><strong>Private device study timer</strong><label className="flex gap-2 items-center min-h-11"><input type="checkbox" checked={active} onChange={e=>{try{const res=safeSetLocalStorageItem({key:CONSENT,value:e.target.checked?'yes':'no',dataKind:'ui_preference'});if(!res.persisted){setError('Device storage unavailable.');return;}setTime(Date.now());notify();setError('')}catch{setError('Device storage unavailable.')}}}/>Opt in</label></div>
  {active||raw!=='0|[]'?<div className="grid grid-cols-3 gap-2">{[['Today',format(stats.todaySeconds)],['Last 7 days',format(stats.weekSeconds)],['Streak',stats.streak+' days']].map(([label,value])=><div key={label} className="border rounded px-2 py-1"><span className="block text-xs text-[var(--ink-secondary)]">{label}</span><strong>{value}</strong></div>)}</div>:null}
  <p className="text-xs">Approximate active practice time in 15-second intervals; IST calendar. Only counts after interaction on focused phase/chapter pages, stops after inactivity, deduplicates overlapping buckets. Last 35 days, this device only. No account sync or remote analytics.</p>
  <button type="button" className="underline min-h-11" onClick={()=>{try{localStorage.removeItem(DATA);localStorage.removeItem(CONSENT);notify();setError('')}catch{setError('Could not clear device time')}}}>Clear and turn off timer</button>
  {error&&<p role="alert">{error}</p>}
 </aside>
}
