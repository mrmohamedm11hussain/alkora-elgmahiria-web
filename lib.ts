import {useEffect} from 'react'
export function useSeo(title:string,desc:string){
useEffect(()=>{document.title=title
let m=document.querySelector('meta[name=description]');if(!m){m=document.createElement('meta');m.setAttribute('name','description');document.head.appendChild(m)}
m.setAttribute('content',desc);window.scrollTo(0,0)},[title,desc])}
const opt={timeZone:'Africa/Cairo'} as const
export const fmtTime=(iso:string)=>new Date(iso).toLocaleString('ar-EG-u-nu-latn',{...opt,weekday:'short',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})
/** استبدلها بـ supabase.auth.signInWithPassword / signUp */
export async function signIn(email:string,_password:string){await new Promise(r=>setTimeout(r,400));return{email}}
export async function signUp(email:string,password:string){return signIn(email,password)}
