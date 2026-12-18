import {NavLink,Route,Routes,Link} from 'react-router-dom'
import {Home as HomeIcon,Trophy,Shield,Users,User} from 'lucide-react'
import Home from './pages/Home'
import Leagues from './pages/Leagues'
import {Clubs,ClubDetail} from './pages/Clubs'
import Players from './pages/Players'
import Account from './pages/Account'
import {Empty} from './ui'
const NAV=[['/','الرئيسية',HomeIcon],['/leagues','الدوريات',Trophy],['/clubs','الأندية',Shield],['/players','اللاعبون',Users],['/account','حسابي',User]] as const
const Brand=()=><Link to="/" className="flex items-center gap-2 text-lg font-black"><span className="grid h-8 w-8 place-items-center rounded-full bg-accent text-bg" aria-hidden>⚽</span>الكرة الجماهيرية</Link>
export default function App(){
return <div className="min-h-screen pb-20 md:pb-0">
<header className="sticky top-0 z-40 border-b border-line bg-bg/90 backdrop-blur">
<div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4"><Brand/>
<nav aria-label="التنقل الرئيسي" className="hidden gap-1 md:flex">{NAV.map(([to,l])=>
<NavLink key={to} to={to} end={to==='/'} className={({isActive})=>`rounded-lg px-3 py-2 text-sm font-bold ${isActive?'bg-accent text-bg':'text-slate-300 hover:bg-line'}`}>{l}</NavLink>)}</nav></div></header>
<main className="mx-auto max-w-5xl px-4 py-5"><Routes>
<Route path="/" element={<Home/>}/><Route path="/leagues" element={<Leagues/>}/>
<Route path="/clubs" element={<Clubs/>}/><Route path="/clubs/:slug" element={<ClubDetail/>}/>
<Route path="/players" element={<Players/>}/><Route path="/account" element={<Account/>}/>
<Route path="*" element={<Empty text="الصفحة غير موجودة" hint="ارجع للرئيسية وتابع المباريات."/>}/></Routes>
<footer className="mt-10 text-center text-xs text-slate-500">البيانات الحالية تجريبية وسيتم ربطها بمصدر حي. لا يوجد بث مباشر للمباريات.</footer></main>
<nav aria-label="التنقل السفلي" className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t border-line bg-card md:hidden">
{NAV.map(([to,l,I])=><NavLink key={to} to={to} end={to==='/'} className={({isActive})=>`flex flex-col items-center gap-0.5 py-2 text-[11px] font-bold ${isActive?'text-accent':'text-slate-400'}`}><I size={20} aria-hidden/>{l}</NavLink>)}</nav></div>}
