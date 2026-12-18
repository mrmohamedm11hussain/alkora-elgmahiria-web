import {useState} from 'react'
import {Link,useParams} from 'react-router-dom'
import {useData} from '../api'
import {useSeo} from '../lib'
import {Loading,Empty,Logo,H} from '../ui'
import {MatchCard} from '../MatchCard'
export function Clubs(){
useSeo('الأندية | الكرة الجماهيرية','دليل الأندية المصرية والأوروبية: الأهلي والزمالك وبيراميدز والإسماعيلي وليفربول وغيرها.')
const d=useData();const [q,setQ]=useState('');const [lg,setLg]=useState('')
if(!d)return <Loading/>
const list=d.clubs.filter(c=>(!lg||c.leagueId===lg)&&(c.nameAr.includes(q.trim())||c.nameEn.toLowerCase().includes(q.trim().toLowerCase())))
return <><h1 className="mb-3 text-2xl font-black">الأندية</h1>
<div className="grid gap-2 sm:grid-cols-2">
<input className="inp" type="search" aria-label="ابحث عن نادٍ" placeholder="ابحث عن نادٍ..." value={q} onChange={e=>setQ(e.target.value)}/>
<select className="inp" aria-label="البطولة" value={lg} onChange={e=>setLg(e.target.value)}><option value="">كل البطولات</option>{d.leagues.map(l=><option key={l.id} value={l.id}>{l.nameAr}</option>)}</select></div>
<div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">{list.map(c=><Link key={c.id} to={`/clubs/${c.slug}`} className="card flex flex-col items-center gap-2 p-4 text-center">
<Logo c={c} size={56}/><b className="text-sm">{c.nameAr}</b><span className="text-xs text-slate-400">{d.leagues.find(l=>l.id===c.leagueId)?.nameAr}</span></Link>)}</div>
{!list.length&&<Empty text="لا توجد أندية مطابقة" hint="جرّب اسماً آخر أو غيّر البطولة."/>}</>}
export function ClubDetail(){
const {slug}=useParams();const d=useData()
const c=d?.clubs.find(x=>x.slug===slug)
useSeo(c?`${c.nameAr} (${c.nameEn}) | الكرة الجماهيرية`:'النادي | الكرة الجماهيرية',c?`تفاصيل نادي ${c.nameAr}: التشكيلة والمدرب والملعب والنتائج الأخيرة.`:'تفاصيل النادي')
if(!d)return <Loading/>
if(!c)return <Empty text="النادي غير موجود" hint="ارجع لدليل الأندية واختر نادياً."/>
const cm=Object.fromEntries(d.clubs.map(x=>[x.id,x]));const lg=d.leagues.find(l=>l.id===c.leagueId)!
const squad=d.players.filter(p=>p.clubId===c.id);const res=d.matches.filter(m=>m.status==='finished'&&(m.homeClubId===c.id||m.awayClubId===c.id))
const info=[['سنة التأسيس',c.foundedYear],['الملعب',c.stadium],['المدرب',c.coach],['البطولة',lg.nameAr]]
return <><Link to="/clubs" className="text-sm text-accent">الأندية</Link>
<div className="card mt-3 flex flex-col items-center gap-3 p-6 text-center sm:flex-row sm:text-right"><Logo c={c} size={88}/>
<div><h1 className="text-2xl font-black">{c.nameAr}</h1><p className="text-sm text-slate-400">{c.nameEn}</p>
{c.captainName!=='غير محدد'&&<span className="mt-2 inline-block rounded-full bg-amber/15 px-3 py-1 text-sm font-bold text-amber">القائد: {c.captainName}</span>}</div>
<div className="rounded-xl border border-line px-5 py-3 text-center sm:mr-auto"><b className="block text-3xl font-black tabular-nums text-accent">{c.trophiesCount}</b><span className="text-xs text-slate-400">بطولة</span></div></div>
<dl className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-4">{info.map(([k,v])=><div key={k} className="card p-3"><dt className="text-xs text-slate-400">{k}</dt><dd className="mt-1 font-bold tabular-nums">{v}</dd></div>)}</dl>
<H>التشكيلة</H>
{squad.length?<ul className="grid gap-2 sm:grid-cols-2">{squad.map(p=><li key={p.id} className="card flex items-center gap-3 p-3">
<span className="w-8 text-center font-black tabular-nums text-slate-400">{p.shirtNumber}</span><b className="flex-1 text-sm">{p.nameAr}</b>
{p.nameAr===c.captainName&&<span className="rounded bg-amber/15 px-2 text-xs font-bold text-amber">قائد</span>}
<span className="text-xs text-slate-400">{{GK:'حارس',DEF:'مدافع',MID:'وسط',FWD:'مهاجم'}[p.position]}</span></li>)}</ul>:<Empty text="لا توجد تشكيلة مسجلة لهذا النادي"/>}
<H>آخر النتائج</H>
{res.length?<div className="grid gap-3 md:grid-cols-2">{res.map(m=><MatchCard key={m.id} m={m} cm={cm} league={lg.nameAr}/>)}</div>:<Empty text="لا توجد نتائج حديثة"/>}</>}
