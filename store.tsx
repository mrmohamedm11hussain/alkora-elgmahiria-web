import {createContext,useContext,useEffect,useState,ReactNode} from 'react'
export interface S{user:string|null;favClub:string;saved:string[];preds:Record<string,[number,number]>;votes:Record<string,number>;myVote:string}
const init:S={user:null,favClub:'',saved:[],preds:{},votes:{salah:412,haaland:365,'emam-ashour':198,zizo:176},myVote:''}
const Ctx=createContext<{s:S;set:(p:Partial<S>)=>void}>({s:init,set:()=>{}})
export const useStore=()=>useContext(Ctx)
export function StoreProvider({children}:{children:ReactNode}){
const [s,setS]=useState<S>(()=>{try{return{...init,...JSON.parse(localStorage.getItem('alkora')||'{}')}}catch{return init}})
useEffect(()=>{try{localStorage.setItem('alkora',JSON.stringify(s))}catch{}},[s])
return <Ctx.Provider value={{s,set:p=>setS(o=>({...o,...p}))}}>{children}</Ctx.Provider>}
