import {useState} from 'react'
import {Link} from 'react-router-dom'
import {useData} from '../api'
import {useStore} from '../store'
import {useSeo} from '../lib'
import {Loading,Empty,Chips,H,Logo} from '../ui'
import {MatchCard,Timeline,PredictModal} from '../MatchCard'
import {HEADLINES} from '../data'
import type {Match} from '../types'
export default function Home(){
useSeo('الكرة الجماهيرية | AlKora ElGmahiria - نتائج ومباريات اليوم','نتائج مباشرة وجدول المباريات وترتيب الدوريات المصرية والأوروبية ومتابعة المحترفين المصريين في الخارج.')
const d=useData();const {s}=useStore();const [lg,setLg]=useState('all');const [pm,setPm]=useState<Match|null>(null)
if(!d)return <Loading/>
const cm=Object.fromEntries(d.clubs.map(c=>[c.id,c]));const lm=Object.fromEntries(d.leagues.map(l=>[l.id,l]))
const rank=(m:Match)=>(m.homeClubId===s.favClub||m.awayClubId===s.favClub?-10:0)+({live:0,upcoming:1,finished:2}[m.status])
const list=d.matches.filter(m=>lg==='all'||m.leagueId===lg).sort((a,b)=>rank(a)-rank(b)||a.kickoffIso.localeCompare(b.kickoffIso))
const tm=d.matches.find(m=>m.status==='live')||d.matches.find(m=>m.status==='finished'&&m.events.length)
const radar=d.players.filter(p=>p.isEgyptian&&!cm[p.clubId].isEgyptianClub)
return <>
<Chips value={lg} onChange={setLg} items={[{id:'all',label:'الكل'},...d.leagues.map(l=>({id:l.id,label:l.nameAr}))]}/>
{s.favClub&&<p className="mt-3 text-sm text-slate-400">مباريات {cm[s.favClub]?.nameAr} تظهر أولاً.</p>}
<H>المباريات</H>
{list.length?<div className="grid gap-3 md:grid-cols-2">{list.map(m=><MatchCard key={m.id} m={m} cm={cm} league={lm[m.leagueId].nameAr} onPredict={setPm}/>)}</div>:
<Empty text="لا توجد مباريات في هذه البطولة حالياً" hint="اختر بطولة أخرى أو ارجع لعرض الكل."/>}
{tm&&<><H>{tm.status==='live'?'مباشر الآن':'آخر مباراة'}: {cm[tm.homeClubId].nameAr} و{cm[tm.awayClubId].nameAr}</H><div className="card p-4"><Timeline m={tm} cm={cm}/></div></>}
<H>رادار المحترفين المصريين</H>
<div className="-mx-4 flex gap-3 overflow-x-auto px-4 pb-2">{radar.map(p=><Link key={p.id} to="/players" className="card flex w-48 shrink-0 items-center gap-3 p-3">
<Logo c={cm[p.clubId]} size={40}/><div><b className="block text-sm">{p.nameAr}</b><span className="text-xs text-slate-400">{cm[p.clubId].nameAr}</span>
<span className="mt-1 block text-xs tabular-nums text-accent">{p.stats.goals} هدف - {p.stats.assists} صناعة</span></div></Link>)}</div>
<H>أبرز العناوين</H>
<ul className="grid gap-2">{HEADLINES.map(h=><li key={h} className="card px-4 py-3 text-sm font-semibold">{h}</li>)}</ul>
{pm&&<PredictModal m={pm} cm={cm} onClose={()=>setPm(null)}/>}</>}
