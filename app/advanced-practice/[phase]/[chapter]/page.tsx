import {StudyTime} from '@/components/advanced-practice/StudyTime';
import {notFound} from 'next/navigation';
import Link from 'next/link';
import type {Metadata} from 'next';
import {getPhase,getChapter} from '@/lib/advanced-practice/catalogue';
import {ChapterReader} from '@/components/advanced-practice/ChapterReader';
import {PracticeProgress} from '@/components/advanced-practice/Progress';
export async function generateMetadata({params}:{params:Promise<{chapter:string}>}):Promise<Metadata>{return {title:getChapter((await params).chapter)?.title||'Chapter not found',robots:{index:false,follow:false}}}
export default async function Page({params}:{params:Promise<{phase:string;chapter:string}>}){
 const {phase,chapter}=await params;const p=getPhase(Number(phase));const c=getChapter(chapter);if(!p||!c||p.number!==c.phase||String(p.number)!==phase)notFound();
 const index=p.chapters.indexOf(c);const next=p.chapters[index+1];const prev=p.chapters[index-1];
 return <div className="mx-auto max-w-4xl p-4 sm:p-8 space-y-5">
 <nav aria-label="Breadcrumb" className="text-sm flex flex-wrap gap-2"><Link href="/advanced-practice" className="underline">Advanced practice</Link> / <Link className="underline" href={'/advanced-practice/'+phase}>Phase {phase}</Link> / {c.id}</nav>
 <div className="border-b border-[var(--border-hairline)] pb-4 space-y-2"><p className="text-xs uppercase text-[var(--accent-burgundy)]">Draft study workspace · {c.id}</p><h1 className="font-display text-3xl font-semibold">{c.title}</h1><p lang="pa" className="text-xl">{c.pa}</p></div>
 <ChapterReader chapter={c}/><section className="rounded border border-[var(--border-hairline)] p-4"><h2 className="font-semibold">Practise using the fictional file</h2><p className="mt-1 text-sm">Apply the task in the related studio. Verify unknown facts, the exact legal axis and authority before proposing a next step.</p><Link href={'/advanced-practice/'+phase+'#studio-title'} className="inline-flex underline min-h-11 items-center">Open phase studio</Link></section>
 <PracticeProgress id={c.id}/><StudyTime track/>
 <nav aria-label="Chapter navigation" className="flex flex-wrap justify-between gap-3">{prev?<Link className="underline min-h-11" href={'/advanced-practice/'+phase+'/'+prev.id}>Previous chapter</Link>:<Link className="underline min-h-11" href={'/advanced-practice/'+phase}>Phase overview</Link>}{next?<Link className="underline min-h-11" href={'/advanced-practice/'+phase+'/'+next.id}>Next chapter</Link>:<Link className="underline min-h-11" href={'/advanced-practice/'+phase}>Return to studio</Link>}</nav>
 </div>
}
