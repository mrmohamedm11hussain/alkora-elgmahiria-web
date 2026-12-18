import {useEffect,ReactNode} from 'react'
import type {Club} from './types'
export function Logo({c,size=40}:{c:Club;size?:number}){
return c.logoUrl?<img src={c.logoUrl} alt="" width={size} height={size} className="shrink-0"/>:
<span aria-hidden style={{width:size,height:size,background:c.color,color:c.color==='#E8E8E8'||c.color==='#E5E7EB'||c.color==='#F5C400'||c.color==='#F5D000'?'#0B0F17':'#fff',fontSize:size/2.2}}
className="grid shrink-0 place-items-center rounded-full border border-white/10 font-black">{c.nameAr[0]}</span>}
export function Modal({title,onClose,children}:{title:string;onClose:()=>void;children:ReactNode}){
useEffect(()=>{const k=(e:KeyboardEvent)=>{if(e.key==='Escape')onClose()};addEventListener('keydown',k);return()=>removeEventListener('keydown',k)},[onClose])
return <div className="fixed inset-0 z-50 grid items-end bg-black/70 sm:place-items-center sm:p-4" onClick={onClose}>
<div role="dialog" aria-modal="true" aria-label={title} onClick={e=>e.stopPropagation()} className="card max-h-[90vh] w-full max-w-lg overflow-auto rounded-b-none p-5 sm:rounded-b-xl">
<div className="mb-4 flex items-center justify-between"><h2 className="text-lg font-black">{title}</h2>
<button autoFocus aria-label="إغلاق" className="btn-ghost !px-3 !py-1" onClick={onClose}>✕</button></div>{children}</div></div>}
export const Skeleton=({h=96}:{h?:number})=><div className="animate-pulse rounded-xl bg-line/60" style={{height:h}}/>
export const Loading=()=><div aria-busy="true" aria-label="جارٍ التحميل" className="grid gap-3 md:grid-cols-2"><Skeleton/><Skeleton/><Skeleton/><Skeleton/></div>
export const Empty=({text,hint}:{text:string;hint?:string})=><div className="card p-8 text-center"><p className="font-bold">{text}</p>{hint&&<p className="mt-1 text-sm text-slate-400">{hint}</p>}</div>
export const Chips=({items,value,onChange}:{items:{id:string;label:string}[];value:string;onChange:(v:string)=>void})=>
<div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1" role="group">{items.map(i=><button key={i.id} className="chip" aria-pressed={value===i.id} onClick={()=>onChange(i.id)}>{i.label}</button>)}</div>
export const H=({children}:{children:ReactNode})=><h2 className="mb-3 mt-8 text-xl font-black">{children}</h2>
