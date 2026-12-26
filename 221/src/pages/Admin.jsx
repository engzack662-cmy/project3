import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import { useLanguage } from '../context/LanguageContext'

export default function Admin() {
  const { lang } = useLanguage()
  const so = lang === 'so'
  const [courses, setCourses] = useState([])
  const [title, setTitle] = useState('')
  const [slug, setSlug] = useState('')
  const [description, setDescription] = useState('')
  const [msg, setMsg] = useState('')
  const [busy, setBusy] = useState(false)
  async function load() {
    if (!supabase) { setMsg(so ? 'Supabase lama xirin.' : 'Supabase is not connected.'); return }
    const { data, error } = await supabase.from('courses').select('*').order('created_at', { ascending: false })
    if (error) setMsg(error.message)
    else setCourses(data || [])
  }
  useEffect(() => { load() }, [])
  async function create(event) {
    event.preventDefault()
    if (!supabase) { setMsg(so ? 'Supabase lama xirin.' : 'Supabase is not connected.'); return }
    setBusy(true); setMsg('')
    const { error } = await supabase.from('courses').insert({ title, slug, description, is_published: false })
    setMsg(error?.message || (so ? 'Koorsada waa la sameeyay.' : 'Course created.'))
    if (!error) { setTitle(''); setSlug(''); setDescription(''); await load() }
    setBusy(false)
  }
  return <section className="container-page py-12"><p className="eyebrow">{so ? 'MAAMULKA' : 'ADMINISTRATION'}</p><h1 className="text-3xl font-black">Admin Dashboard</h1><p className="mt-2 text-slate-500">{so ? 'Boggan waxaa geli kara admin oo keliya.' : 'Only administrators can access this page.'}</p>
    <form onSubmit={create} className="mt-8 max-w-2xl rounded-2xl border bg-white p-6"><h2 className="text-xl font-black">{so ? 'Samee koorso cusub' : 'Create a new course'}</h2>
      <label className="form-label">{so ? 'Magaca koorsada' : 'Course name'}<input className="form-input" value={title} onChange={event => setTitle(event.target.value)} required/></label>
      <label className="form-label">Slug (e.g. html-basics)<input className="form-input" value={slug} onChange={event => setSlug(event.target.value.toLowerCase().replace(/\s+/g, '-'))} required/></label>
      <label className="form-label">{so ? 'Sharaxaad' : 'Description'}<textarea className="form-input" value={description} onChange={event => setDescription(event.target.value)}/></label>
      <button disabled={busy} className="btn-primary mt-5 disabled:opacity-50">{busy ? (so ? 'Sug...' : 'Please wait...') : (so ? 'Kaydi koorsada' : 'Save course')}</button>{msg && <p role="status" className="mt-3 text-sm">{msg}</p>}
    </form>
    <h2 className="mt-10 text-xl font-black">{so ? 'Koorsooyinka database-ka' : 'Courses in database'}</h2><div className="mt-4 grid gap-3">{courses.map(course => <div className="rounded-xl border bg-white p-4" key={course.id}><b>{course.title}</b><span className="ml-3 text-xs text-slate-500">{course.slug}</span></div>)}</div>
  </section>
}
