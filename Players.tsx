import {useState} from 'react'
import {useData} from '../api'
import {useStore} from '../store'
import {useSeo} from '../lib'
import {Loading,Empty,Chips,Logo,Modal,H} from '../ui'
import type {Player,CM} from '../types'
const POS={GK:'حارس',DEF:'مدافع',MID:'وسط',FWD:'مهاجم'}
const ROWS:[string,(p:Player)=>number][]=[['الأهداف',p=>p.stats.goals],['التمريرات الحاسمة',p=>p.stats.assists],['الدقائق',p=>p.stats.minutes],['المباريات',p=>p.stats.appearances],['التقييم',p=>p.stats.rating]]
export default function Players(){
useSeo('اللاعبون | الكرة الجماهيرية','إحصائيات اللاعبين المصريين داخل وخارج مصر ومقارنة لاعبين وتصويت نجم الجولة.')
const d=useData();const {s,set}=useStore()
const [tab,setTab]=useState('all');const [pos,setPos]=useState('');const [lg,setLg]=useState('');const [cmp,setCmp]=useState<string[]>([]);const [open,setOpen]=useState(false)
if(!d)return <Loading/>
const cm:CM=Object.fromEntries(d.clubs.map(c=>[c.id,c]))
const list=d.players.filter(p=>{const c=cm[p.clubId];return(tab==='all'||(tab==='in'&&c.isEgyptianClub)||(tab==='out'&&p.isEgyptian&&!c.isEgyptianClub))&&(!pos||p.position===pos)&&(!lg||c.leagueId===lg)})
const pair=cmp.map(id=>d.players.find(p=>p.id===id)!).filter(Boolean)
const nominees=['salah','haaland','emam-ashour','zizo'].map(id=>d.players.find(p=>p.id===id)!)
const total=nominees.reduce((a,p)=>a+(s.votes[p.id]||0),0)
const vote=(id:string)=>{if(s.myVote)return;set({myVote:id,votes:{...s.votes,[id]:(s.votes[id]||0)+1}})}
const toggle=(id:string,arr:string[],f:(a:string[])=>void,max=99)=>f(arr.includes(id)?arr.filter(x=>x!==id):[...arr,id].slice(-max))
return <><h1 className="mb-3 text-2xl font-black">اللاعبون</h1>
<Chips value={tab} onChange={setTab} items={[{id:'all',label:'الكل'},{id:'in',label:'داخل مصر'},{id:'out',label:'محترفون خارج مصر'}]}/>
<div className="mt-3 grid gap-2 sm:grid-cols-2">
<select className="inp" aria-label="المركز" value={pos} onChange={e=>setPos(e.target.value)}><option value="">كل المراكز</option>{Object.entries(POS).map(([k,v])=><option key={k} value={k}>{v}</option>)}</select>
<select className="inp" aria-label="البطولة" value={lg} onChange={e=>setLg(e.target.value)}><option value="">كل البطولات</option>{d.leagues.map(l=><option key={l.id} value={l.id}>{l.nameAr}</option>)}</select></div>
{cmp.length>0&&<div className="sticky top-16 z-30 mt-3 flex items-center justify-between rounded-xl border border-accent bg-card p-3 text-sm"><span>تم اختيار {cmp.length} من 2 للمقارنة</span>
<button className="btn" disabled={cmp.length<2} onClick={()=>setOpen(true)}>قارن</button></div>}
<div className="mt-4 grid gap-3 sm:grid-cols-2 md:grid-cols-3">{list.map(p=>{const c=cm[p.clubId];const cap=p.nameAr===c.captainName;return <article key={p.id} className="card p-4">
<div className="flex items-center gap-3"><Logo c={c} size={44}/><div className="flex-1"><b className="block">{p.nameAr}</b><span className="text-xs text-slate-400">{c.nameAr} - {POS[p.position]} - {p.shirtNumber}</span></div>
{cap&&<span className="rounded bg-amber/15 px-2 py-0.5 text-xs font-bold text-amber">قائد</span>}</div>
<dl className="mt-3 grid grid-cols-3 text-center tabular-nums">{[['أهداف',p.stats.goals],['صناعة',p.stats.assists],['تقييم',p.stats.rating]].map(([k,v])=><div key={k}><dd className="text-lg font-black text-accent">{v}</dd><dt className="text-xs text-slate-400">{k}</dt></div>)}</dl>
<div className="mt-3 flex gap-2"><button className="btn-ghost flex-1 !py-1.5" aria-pressed={cmp.includes(p.id)} onClick={()=>toggle(p.id,cmp,setCmp,2)}>{cmp.includes(p.id)?'إلغاء المقارنة':'قارن'}</button>
<button className="btn-ghost !py-1.5" aria-pressed={s.saved.includes(p.id)} onClick={()=>toggle(p.id,s.saved,a=>set({saved:a}))}>{s.saved.includes(p.id)?'محفوظ':'حفظ'}</button></div></article>})}</div>
{!list.length&&<Empty text="لا يوجد لاعبون بهذه الفلاتر" hint="خفف الفلاتر لعرض المزيد."/>}
<H>نجم الجولة</H>
<div className="card grid gap-3 p-4">{nominees.map(p=>{const v=s.votes[p.id]||0;const pc=Math.round(v/total*100);return <button key={p.id} disabled={!!s.myVote} onClick={()=>vote(p.id)} className="relative overflow-hidden rounded-lg border border-line p-3 text-right disabled:cursor-default">
<span className="absolute inset-y-0 right-0 bg-accent/20" style={{width:`${pc}%`}}/>
<span className="relative flex items-center justify-between text-sm font-bold"><span>{p.nameAr} {s.myVote===p.id&&<span className="text-accent">(صوتك)</span>}</span><span className="tabular-nums">{pc}%</span></span></button>})}
<p className="text-xs text-slate-400">{s.myVote?'شكراً لتصويتك. النتائج تتحدث مع كل صوت.':'اختر لاعباً واحداً. التصويت مرة واحدة لكل جولة.'}</p></div>
{open&&pair.length===2&&<Modal title="مقارنة مباشرة" onClose={()=>setOpen(false)}>
<div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 text-center text-sm font-black">{[pair[0],null,pair[1]].map((p,i)=>p?<div key={p.id}><Logo c={cm[p.clubId]} size={44}/><div className="mt-1">{p.nameAr}</div><div className="text-xs font-normal text-slate-400">{cm[p.clubId].nameAr}</div></div>:<span key={i} className="text-slate-500">ضد</span>)}</div>
<table className="mt-4 w-full text-center text-sm tabular-nums"><tbody>{ROWS.map(([k,f])=>{const a=f(pair[0]),b=f(pair[1]);return <tr key={k} className="border-t border-line">
<td className={`py-2 text-lg font-black ${a>b?'text-accent':''}`}>{a}</td><th scope="row" className="px-2 text-xs font-semibold text-slate-400">{k}</th><td className={`py-2 text-lg font-black ${b>a?'text-accent':''}`}>{b}</td></tr>})}
<tr className="border-t border-line"><td className="py-2 text-xs">{POS[pair[0].position]}</td><th scope="row" className="text-xs font-semibold text-slate-400">المركز</th><td className="text-xs">{POS[pair[1].position]}</td></tr>
<tr className="border-t border-line"><td className="py-2 text-amber">{pair[0].nameAr===cm[pair[0].clubId].captainName?'قائد':'-'}</td><th scope="row" className="text-xs font-semibold text-slate-400">القيادة</th><td className="text-amber">{pair[1].nameAr===cm[pair[1].clubId].captainName?'قائد':'-'}</td></tr></tbody></table></Modal>}</>}
