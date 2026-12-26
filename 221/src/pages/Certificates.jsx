import {useEffect,useState} from 'react'
import {Award,Lock,Download,CalendarDays} from 'lucide-react'
import {useAuth} from '../context/AuthContext'
import {supabase} from '../lib/supabase'
import {courses} from '../data/courses'
import {fullLessons} from '../data/lessons'
import {useLanguage} from '../context/LanguageContext'

export default function Certificates(){
 const {user,profile}=useAuth(); const {lang}=useLanguage(); const so=lang==='so'; const [earned,setEarned]=useState([]); const [completed,setCompleted]=useState(0); const [loading,setLoading]=useState(true)
 useEffect(()=>{let active=true;(async()=>{if(!supabase||!user){setLoading(false);return}
  const [{data:certs},{data:progress}] = await Promise.all([
   supabase.from('certificates').select('id,certificate_number,issued_at,course_id,courses(title,slug)').eq('user_id',user.id).order('issued_at',{ascending:false}),
   supabase.from('lesson_progress').select('lesson_id').eq('user_id',user.id).eq('completed',true)
  ]);
  if(active){setEarned(certs||[]);setCompleted(progress?.length||0);setLoading(false)}
 })();return()=>{active=false}},[user]);
 const name=profile?.full_name||user?.user_metadata?.full_name||user?.email?.split('@')[0]||'Arday'
 const earnedSlugs=new Set(earned.map(x=>x.courses?.slug).filter(Boolean))
 return <section className="container-page py-12">
  <p className="eyebrow">{so?'SHAHAADOOYINKA ARDAYGA':'STUDENT CERTIFICATES'}</p><h1 className="section-title">{so?'Shahaadooyinkayga':'My Certificates'} 🏅</h1>
  <p className="mt-3 max-w-2xl leading-7 text-slate-600">{so?'Halkan waxaad ka arki kartaa shahaadooyinka aad heshay iyo koorsooyinka aad weli dhammaystirayso. Shahaado rasmi ah waxay soo muuqanaysaa marka koorsada laguu soo saaro.':'View the certificates you have earned and the courses you are still completing. An official certificate appears here only after it has been issued.'}</p>
  <div className="mt-8 rounded-2xl border bg-white p-6"><div className="text-sm text-slate-500">{so?'Ardayga':'Student'}</div><div className="mt-1 text-xl font-black">{name}</div><div className="mt-4 text-sm text-slate-500">{so?'Casharro aad dhammaysay:':'Lessons completed:'} <b className="text-ink">{completed}</b></div></div>
  <h2 className="mt-10 text-2xl font-black">{so?'Kuwa aad heshay':'Earned certificates'}</h2>
  {loading?<p className="mt-4 text-slate-500">{so?'Waa la soo rarayaa...':'Loading...'}</p>:earned.length===0?<div className="mt-4 rounded-2xl border border-dashed p-8 text-center"><Award className="mx-auto text-slate-300" size={40}/><p className="mt-3 font-bold">{so?'Weli shahaado ma lihid':'No certificates yet'}</p><p className="mt-1 text-sm text-slate-500">{so?'Markaad koorso dhammayso oo shahaado laguu soo saaro, halkan ayay ka muuqan doontaa.':'When you complete a course and a certificate is issued, it will appear here.'}</p></div>:<div className="mt-4 grid gap-4 md:grid-cols-2">{earned.map(cert=><div key={cert.id} className="rounded-2xl border bg-white p-6"><Award className="text-amber-500" size={32}/><h3 className="mt-3 text-lg font-black">{cert.courses?.title || (so ? 'Koorso la dhammaystiray' : 'Course completed')}</h3><p className="mt-2 text-sm text-slate-500">{name}</p><p className="mt-3 text-xs text-slate-500">{so?'Lambarka:':'Certificate number:'} {cert.certificate_number}</p><p className="mt-1 flex items-center gap-2 text-xs text-slate-500"><CalendarDays size={14}/>{new Date(cert.issued_at).toLocaleDateString()}</p><p className="mt-4 text-sm font-semibold text-emerald-700">{so?'Shahaado la helay':'Certificate earned'}</p></div>)}</div>}
  <h2 className="mt-10 text-2xl font-black">{so?'Koorsooyinka iyo horumarka':'Courses and progress'}</h2><div className="mt-4 grid gap-4 md:grid-cols-2">{courses.map(course=>{const total=fullLessons.filter(x=>x.course_slug===course.slug).length;return <div key={course.slug} className="rounded-2xl border bg-white p-5"><div className="flex items-center justify-between"><h3 className="font-black">{course.title}</h3>{earnedSlugs.has(course.slug)?<Award className="text-emerald-600"/>:<Lock className="text-slate-400"/>}</div><p className="mt-2 text-sm text-slate-500">{earnedSlugs.has(course.slug)?(so?'Shahaadada waa la helay':'Certificate earned'):(so?'Shahaadada weli lama helin':'Certificate not yet earned')}</p><p className="mt-1 text-xs text-slate-400">{so?'Casharro':'Lessons'}: {total} {so?'guud ahaan':'total'}</p></div>})}</div>
 </section>
}
