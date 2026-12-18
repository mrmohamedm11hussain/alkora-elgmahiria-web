import {useEffect,useState} from 'react'
import {LEAGUES,CLUBS,PLAYERS,MATCHES} from './data'
import type {League,Club,Player,Match} from './types'
export interface DB{leagues:League[];clubs:Club[];players:Player[];matches:Match[]}
/** استبدل هذه الدالة بطلبات إلى Supabase أو Cloudflare Worker: fetch(`${import.meta.env.VITE_API_BASE}/bootstrap`) */
const load=():Promise<DB>=>new Promise(r=>setTimeout(()=>r({leagues:LEAGUES,clubs:CLUBS,players:PLAYERS,matches:MATCHES}),450))
let cache:Promise<DB>|null=null
export function useData(){
const [d,setD]=useState<DB|null>(null)
useEffect(()=>{cache??=load();let ok=true;cache.then(x=>ok&&setD(x));return()=>{ok=false}},[])
return d}
