import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { courses } from '../data/courses'
import { supabase } from '../lib/supabase'
import { useEffect, useState } from 'react'
import { useLanguage } from '../context/LanguageContext'

export default function Dashboard() {
  const { user, profile } = useAuth()
  const { lang } = useLanguage()
  const [completed, setCompleted] = useState(0)
  const so = lang === 'so'
  useEffect(() => {
    let active = true
    if (supabase && user) supabase.from('lesson_progress').select('lesson_id', { count: 'exact', head: true }).eq('user_id', user.id).eq('completed', true).then(({ count }) => { if (active) setCompleted(count || 0) })
    return () => { active = false }
  }, [user])
  return <section className="container-page py-12">
    <p className="eyebrow">{so ? 'ARDAY DASHBOARD' : 'STUDENT DASHBOARD'}</p>
    <h1 className="text-3xl font-black">{so ? 'Ku soo dhowow' : 'Welcome'}, {profile?.full_name || user?.email?.split('@')[0] || (so ? 'Arday' : 'Student')} 👋</h1>
    <p className="mt-2 text-slate-500">{so ? 'Waa waqtigii aad tallaabo cusub qaadi lahayd.' : 'It is time to take your next step.'}</p>
    <div className="mt-8 grid gap-4 sm:grid-cols-3"><div className="stat-card"><p>{so ? 'Casharro dhammaystiran' : 'Completed lessons'}</p><strong>{completed}</strong></div><div className="stat-card"><p>{so ? 'Koorsooyin' : 'Courses'}</p><strong>4</strong></div><div className="stat-card"><p>{so ? 'Qiimaha waxbarashada' : 'Learning cost'}</p><strong className="!text-mint">{so ? 'BILAASH' : 'FREE'}</strong></div></div>
    <h2 className="mt-12 text-2xl font-black">{so ? 'Koorsooyinkaaga' : 'Your courses'}</h2>
    <div className="mt-5 grid gap-4 md:grid-cols-2">{courses.map(course => <div className="course-card" key={course.slug}><div className="flex items-center gap-4"><span className="text-3xl">{course.icon}</span><div><h3 className="text-xl font-black">{course.title}</h3><p className="text-sm text-slate-500">{so ? course.subtitle : ({ html: 'Build website structure', css: 'Style your website', tailwind: 'Design faster with utilities', javascript: 'Add interactivity and logic' }[course.slug])}</p></div></div><Link to={`/courses/${course.slug}`} className="btn-primary mt-5">{so ? 'Sii wad barashada' : 'Continue learning'}</Link></div>)}</div>
    <div className="mt-8 rounded-2xl bg-brand/5 p-6"><h3 className="font-black">{so ? 'Ku tababar code-kaaga' : 'Practice your code'}</h3><p className="mt-2 text-sm text-slate-600">{so ? 'Dooro luuqadda aad hadda baranayso oo bilow practice.' : 'Choose the language you are learning and start practising.'}</p><Link className="mt-3 inline-block font-bold text-brand" to="/courses">{so ? 'Dooro koorso →' : 'Choose a course →'}</Link></div>
  </section>
}
