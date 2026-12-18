import {useState} from 'react'
import {Link} from 'react-router-dom'
import {Logo,Modal} from './ui'
import {useStore} from './store'
import {fmtTime} from './lib'
import type {Match,CM,Club} from './types'
const Team=({c}:{c:Club})=><Link to={`/clubs/${c.slug}`} className="flex flex-col items-center gap-1.5 text-sm font-bold"><Logo c={c} size={44}/>{c.nameAr}</Link>
export function MatchCard({m,cm,league,onPredict}:{m:Match;cm:CM;league:string;onPredict?:(m:Match)=>void}){
const {s}=useStore();const p=s.preds[m.id]
return <article className="card p-4">
<div className="mb-3 flex items-center justify-between text-xs text-slate-400"><span>{league} - {m.round}</span>
{m.status==='live'?<span className="rounded bg-red-500/20 px-2 py-0.5 font-bold text-red-400">مباشر {m.minute}'</span>:
<span className={m.status==='finished'?'':'text-accent'}>{m.status==='finished'?'انتهت':'قادمة'}</span>}</div>
<div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 text-center">
<Team c={cm[m.homeClubId]}/>
{m.status==='upcoming'?<span className="min-w-20 text-sm text-slate-300">{fmtTime(m.kickoffIso)}</span>:
<div className="flex min-w-20 justify-center gap-2 text-3xl font-black tabular-nums"><span>{m.homeScore}</span><span className="text-slate-600">-</span><span>{m.awayScore}</span></div>}
<Team c={cm[m.awayClubId]}/></div>
<p className="mt-2 text-center text-xs text-slate-500">{m.venue}</p>
{onPredict&&m.status!=='finished'&&<button className="btn mt-3 w-full" onClick={()=>onPredict(m)}>{p?`توقعك ${p[0]} - ${p[1]} (تعديل)`:'توقّع النتيجة'}</button>}
</article>}
const ICON={goal:'⚽',assist:'🅰️',yellow_card:'🟨',red_card:'🟥',sub:'🔁'}
const LABEL={goal:'هدف',assist:'صناعة',yellow_card:'إنذار',red_card:'طرد',sub:'تبديل'}
export function Timeline({m,cm}:{m:Match;cm:CM}){
const ev=[...m.events].sort((a,b)=>a.minute-b.minute)
return <ol className="space-y-2">{ev.map((e,i)=><li key={i} className="flex items-center gap-3 text-sm">
<span className="w-10 text-center font-black tabular-nums text-accent">{e.minute}'</span>
<span className="flex flex-1 items-center gap-2 rounded-full border border-line bg-bg px-3 py-1.5"><span aria-hidden>{ICON[e.type]}</span>
<span className="sr-only">{LABEL[e.type]}</span><b>{e.playerName}</b><span className="mr-auto text-xs text-slate-400">{cm[e.clubId]?.nameAr}</span></span></li>)}</ol>}
export function PredictModal({m,cm,onClose}:{m:Match;cm:CM;onClose:()=>void}){
const {s,set}=useStore();const [a,setA]=useState(s.preds[m.id]?.[0]??0);const [b,setB]=useState(s.preds[m.id]?.[1]??0)
const num=(v:string)=>Math.max(0,Math.min(20,Number(v)||0))
return <Modal title="توقّع النتيجة" onClose={onClose}>
<div className="grid grid-cols-2 gap-4 text-center">{[[m.homeClubId,a,setA],[m.awayClubId,b,setB]].map(([id,v,fn],i)=>
<label key={i} className="grid gap-2 text-sm font-bold">{cm[id as string].nameAr}
<input type="number" min={0} max={20} inputMode="numeric" value={v as number} onChange={e=>(fn as (n:number)=>void)(num(e.target.value))} className="inp text-center text-2xl font-black tabular-nums"/></label>)}</div>
<p className="mt-3 text-xs text-slate-400">3 نقاط للنتيجة الدقيقة، ونقطة واحدة لتوقع الفائز أو التعادل.</p>
<button className="btn mt-4 w-full" onClick={()=>{set({preds:{...s.preds,[m.id]:[a,b]}});onClose()}}>حفظ التوقع</button></Modal>}
