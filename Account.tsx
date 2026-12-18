import {FormEvent,useState} from 'react'
import {useData} from '../api'
import {useStore} from '../store'
import {useSeo,signIn,signUp} from '../lib'
import {score} from '../data'
import {Empty,H} from '../ui'
const BOARD:[string,number][]=[['أحمد سعيد',182],['منة الله',171],['kareem10',160],['ياسمين',148]]
export default function Account(){
useSeo('حسابي | الكرة الجماهيرية','سجّل الدخول، اختر ناديك المفضل، واحفظ لاعبيك وتابع نقاط توقعاتك.')
const d=useData();const {s,set}=useStore()
const [mode,setMode]=useState<'in'|'up'>('in');const [email,setEmail]=useState('');const [pw,setPw]=useState('');const [busy,setBusy]=useState(false);const [err,setErr]=useState('')
const submit=async(e:FormEvent)=>{e.preventDefault();setErr('')
if(pw.length<6){setErr('كلمة المرور يجب ألا تقل عن 6 أحرف.');return}
setBusy(true);try{const u=await(mode==='in'?signIn:signUp)(email,pw);set({user:u.email})}catch{setErr('تعذّر الدخول. راجع بياناتك وحاول مرة أخرى.')}finally{setBusy(false)}}
const pts=d?d.matches.reduce((a,m)=>a+(s.preds[m.id]?score(s.preds[m.id],m):0),0):0
const board=[...BOARD,[s.user?'أنت':'',pts] as [string,number]].filter(r=>r[0]).sort((a,b)=>b[1]-a[1])
return <><h1 className="mb-4 text-2xl font-black">حسابي</h1>
{!s.user?<form onSubmit={submit} className="card mx-auto grid max-w-md gap-3 p-5">
<div className="flex gap-2" role="tablist">{[['in','تسجيل الدخول'],['up','حساب جديد']].map(([k,l])=><button type="button" key={k} role="tab" aria-selected={mode===k} className="chip flex-1" onClick={()=>setMode(k as 'in'|'up')}>{l}</button>)}</div>
<label className="grid gap-1 text-sm font-bold">البريد الإلكتروني<input className="inp" type="email" required autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} dir="ltr"/></label>
<label className="grid gap-1 text-sm font-bold">كلمة المرور<input className="inp" type="password" required autoComplete={mode==='in'?'current-password':'new-password'} value={pw} onChange={e=>setPw(e.target.value)} dir="ltr"/></label>
{err&&<p role="alert" className="text-sm text-red-400">{err}</p>}
<button className="btn" disabled={busy}>{busy?'جارٍ المعالجة...':mode==='in'?'دخول':'إنشاء الحساب'}</button></form>:
<div className="card flex items-center justify-between p-4"><span className="text-sm">مرحباً <b dir="ltr">{s.user}</b></span><button className="btn-ghost" onClick={()=>set({user:null})}>تسجيل الخروج</button></div>}
{d&&<>
<H>ناديك المفضل</H>
<select className="inp max-w-sm" aria-label="النادي المفضل" value={s.favClub} onChange={e=>set({favClub:e.target.value})}><option value="">بدون</option>{d.clubs.map(c=><option key={c.id} value={c.id}>{c.nameAr}</option>)}</select>
<p className="mt-1 text-xs text-slate-400">مباريات ناديك تظهر أولاً في الرئيسية.</p>
<H>لاعبوك المحفوظون</H>
{s.saved.length?<ul className="flex flex-wrap gap-2">{s.saved.map(id=>{const p=d.players.find(x=>x.id===id);return p&&<li key={id} className="chip !text-slate-100">{p.nameAr}</li>})}</ul>:<Empty text="لم تحفظ أي لاعب بعد" hint="افتح صفحة اللاعبين واضغط حفظ."/>}
<H>لوحة التوقعات</H>
<div className="card p-4"><p className="mb-3 text-sm text-slate-400">لديك {Object.keys(s.preds).length} توقعات. تُحتسب النقاط عند انتهاء المباراة.</p>
<ol className="grid gap-2">{board.map(([n,p],i)=><li key={n} className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm ${n==='أنت'?'bg-accent/15 font-black':''}`}>
<span className="w-5 tabular-nums text-slate-400">{i+1}</span><span className="flex-1">{n}</span><b className="tabular-nums text-accent">{p}</b></li>)}</ol></div></>}</>}
