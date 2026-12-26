import { createContext,useContext,useEffect,useState } from 'react'
import { supabase } from '../lib/supabase'
const C=createContext(null)
export function AuthProvider({children}) {
 const [user,setUser]=useState(null),[profile,setProfile]=useState(null),[loading,setLoading]=useState(true)
 async function loadProfile(u){ if(!supabase||!u)return; const {data}=await supabase.from('profiles').select('*').eq('id',u.id).maybeSingle(); setProfile(data||null) }
 useEffect(()=>{let sub;if(supabase){supabase.auth.getSession().then(async({data})=>{setUser(data.session?.user||null);if(data.session?.user)await loadProfile(data.session.user);setLoading(false)});const {data}=supabase.auth.onAuthStateChange(async(_,s)=>{setUser(s?.user||null);if(s?.user)await loadProfile(s.user);else setProfile(null);setLoading(false)});sub=data.subscription}else setLoading(false);return()=>sub?.unsubscribe()},[])
 async function signIn(email,password){if(!supabase)throw Error('Marka hore Supabase ku xir.');const r=await supabase.auth.signInWithPassword({email,password});if(r.error)throw r.error;return r}
 async function signUp(email,password,fullName){if(!supabase)throw Error('Marka hore Supabase ku xir.');const r=await supabase.auth.signUp({email,password,options:{data:{full_name:fullName}}});if(r.error)throw r.error;return r}
 async function signOut(){if(supabase)await supabase.auth.signOut();setUser(null);setProfile(null)}
 return <C.Provider value={{user,profile,loading,signIn,signUp,signOut,refreshProfile:()=>loadProfile(user)}}>{children}</C.Provider>
}
export const useAuth=()=>useContext(C)
