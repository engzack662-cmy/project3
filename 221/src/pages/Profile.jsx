import { useAuth } from '../context/AuthContext'
import { useLanguage } from '../context/LanguageContext'
export default function Profile() {
  const { user, profile } = useAuth()
  const { lang } = useLanguage()
  const labels = lang === 'so' ? { title: 'Akoonkayga', name: 'Magaca', role: 'Nooca account-ka', student: 'Arday' } : { title: 'My profile', name: 'Name', role: 'Account type', student: 'Student' }
  return <section className="container-page py-16"><h1 className="section-title">{labels.title}</h1><div className="mt-7 max-w-xl rounded-2xl border bg-white p-7"><div className="text-sm text-slate-500">{labels.name}</div><div className="mt-1 text-lg font-bold">{profile?.full_name || '—'}</div><div className="mt-5 text-sm text-slate-500">Email</div><div className="mt-1 font-bold">{user?.email}</div><div className="mt-5 text-sm text-slate-500">{labels.role}</div><div className="mt-1 font-bold">{profile?.role === 'admin' ? 'Admin' : labels.student}</div></div></section>
}
