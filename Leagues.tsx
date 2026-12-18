import {useState} from 'react'
import {Link} from 'react-router-dom'
import {useData} from '../api'
import {useSeo} from '../lib'
import {Loading,Empty,Chips,Logo} from '../ui'
import {MatchCard} from '../MatchCard'
import {standings} from '../data'
export default function Leagues(){
useSeo('الدوريات والترتيب | الكرة الجماهيرية','جدول ترتيب الدوريات المصرية والأفريقية والأوروبية وقوائم الهدافين ومباريات كل جولة.')
const d=useData();const [lid,setLid]=useState('egy-pl');const [tab,setTab]=useState('t')
if(!d)return <Loading/>
const cm=Object.fromEntries(d.clubs.map(c=>[c.id,c]));const lg=d.leagues.find(l=>l.id===lid)!
const rows=standings(lid)
const sc=d.players.filter(p=>lid==='caf-cl'?cm[p.clubId].isEgyptianClub:cm[p.clubId].leagueId===lid).sort((a,b)=>b.stats.goals-a.stats.goals)
const ms=d.matches.filter(m=>m.leagueId===lid)
const rounds=[...new Set(ms.map(m=>m.round))]
return <>
<h1 className="mb-3 text-2xl font-black">الدوريات</h1>
<Chips value={lid} onChange={setLid} items={d.leagues.map(l=>({id:l.id,label:l.nameAr}))}/>
<div role="tablist" className="mt-5 flex gap-2">{[['t','الترتيب'],['s','الهدافون'],['f','المباريات']].map(([id,l])=>
<button key={id} role="tab" aria-selected={tab===id} className="chip" onClick={()=>setTab(id)}>{l}</button>)}</div>
<div className="mt-4">
{tab==='t'&&(rows.length?<div className="card overflow-x-auto"><table className="w-full text-sm tabular-nums">
<caption className="p-3 text-right font-black">{lg.nameAr}</caption>
<thead className="text-slate-400"><tr className="border-b border-line">{['#','النادي','لعب','فاز','تعادل','خسر','فارق','نقاط'].map((h,i)=><th key={h} scope="col" className={`px-3 py-2 font-semibold ${i===1?'text-right':'text-center'}`}>{h}</th>)}</tr></thead>
<tbody>{rows.map((r,i)=>{const c=cm[r.id];return <tr key={r.id} className="border-b border-line/60 last:border-0">
<td className={`px-3 py-2 text-center font-black ${i===0?'text-amber':''}`}>{i+1}</td>
<td className="px-3 py-2"><Link to={`/clubs/${c.slug}`} className="flex items-center gap-2 font-bold"><Logo c={c} size={26}/>{c.nameAr}</Link></td>
{[r.p,r.w,r.d,r.l,r.gd>0?`+${r.gd}`:r.gd].map((v,j)=><td key={j} className="px-3 py-2 text-center">{v}</td>)}
<td className="px-3 py-2 text-center font-black text-accent">{r.pts}</td></tr>})}</tbody></table></div>:
<Empty text="الترتيب غير متاح لهذه البطولة بعد" hint="سيظهر الجدول بمجرد ربط مصدر البيانات."/>)}
{tab==='s'&&(sc.length?<ol className="grid gap-2">{sc.map((p,i)=><li key={p.id} className="card flex items-center gap-3 p-3">
<span className="w-6 text-center font-black tabular-nums text-slate-400">{i+1}</span><Logo c={cm[p.clubId]} size={32}/>
<div className="flex-1"><b className="text-sm">{p.nameAr}</b><span className="block text-xs text-slate-400">{cm[p.clubId].nameAr}</span></div>
<span className="text-xl font-black tabular-nums text-accent">{p.stats.goals}</span></li>)}</ol>:<Empty text="لا توجد بيانات هدافين"/>)}
{tab==='f'&&(ms.length?rounds.map(r=><section key={r} className="mb-5"><h3 className="mb-2 font-black">{r}</h3>
<div className="grid gap-3 md:grid-cols-2">{ms.filter(m=>m.round===r).map(m=><MatchCard key={m.id} m={m} cm={cm} league={lg.nameAr}/>)}</div></section>):
<Empty text="لا توجد مباريات مسجلة في هذه البطولة"/>)}
</div></>}
