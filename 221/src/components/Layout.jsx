import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import { BookOpen, Home, LayoutDashboard, LogOut, Menu, User, X, Code2, Award } from 'lucide-react'
import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useLanguage } from '../context/LanguageContext'

export default function Layout() {
  const [open, setOpen] = useState(false)
  const { user, profile, signOut } = useAuth()
  const { lang, setLang, t } = useLanguage()
  const nav = useNavigate()
  const links = [
    { to: '/', label: t('home'), icon: Home },
    { to: '/courses', label: t('courses'), icon: BookOpen },
    { to: '/dashboard', label: t('dashboard'), icon: LayoutDashboard },
    { to: '/certificates', label: t('certificates'), icon: Award },
    ...(profile?.role === 'admin' ? [{ to: '/admin', label: 'Admin', icon: LayoutDashboard }] : []),
  ]
  async function logout() { await signOut(); nav('/login') }
  const languageButton = <button onClick={() => setLang(lang === 'so' ? 'en' : 'so')} className="rounded-lg border px-3 py-2 text-xs font-bold" aria-label="Change language">{lang === 'so' ? 'EN' : 'SO'}</button>
  return <div className="min-h-screen">
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/90 backdrop-blur-xl">
      <div className="container-page flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-black text-xl tracking-tight text-ink"><span className="grid h-9 w-9 place-items-center rounded-xl bg-brand text-white"><Code2 size={21}/></span>Code<span className="text-brand">Bilow</span></Link>
        <nav className="hidden items-center gap-7 md:flex">{links.map(x => <NavLink key={x.to} to={x.to} className={({isActive}) => `text-sm font-semibold ${isActive ? 'text-brand' : 'text-slate-600 hover:text-ink'}`}>{x.label}</NavLink>)}</nav>
        <div className="hidden items-center gap-3 md:flex">
          {languageButton}
          {user ? <><Link className="btn-secondary !py-2" to="/profile"><User size={16}/> {t('profile')}</Link><button onClick={logout} className="btn-primary !py-2"><LogOut size={16}/>{t('logout')}</button></> : <><Link className="btn-secondary !py-2" to="/login">{t('login')}</Link><Link className="btn-primary !py-2" to="/register">{t('start')}</Link></>}
        </div>
        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label={open ? t('closeMenu') : t('menu')}>{open ? <X/> : <Menu/>}</button>
      </div>
      {open && <div className="border-t bg-white p-4 md:hidden">{links.map(x => <Link onClick={() => setOpen(false)} className="block rounded-lg p-3 font-semibold" to={x.to} key={x.to}>{x.label}</Link>)}<div className="flex gap-2 p-2">{languageButton}{user ? <button className="btn-primary" onClick={logout}>{t('logout')}</button> : <Link className="btn-primary" to="/login">{t('login')}</Link>}</div></div>}
    </header>
    <main><Outlet/></main>
    <footer className="mt-20 bg-ink py-12 text-white"><div className="container-page grid gap-8 md:grid-cols-3"><div><div className="text-2xl font-black">CodeBilow</div><p className="mt-3 max-w-xs text-sm leading-6 text-slate-300">{t('learnCoding')} {t('freeEducation')}</p></div><div><h3 className="font-bold">{t('learnSection')}</h3><div className="mt-3 grid gap-2 text-sm text-slate-300"><Link to="/courses">{t('courses')}</Link><Link to="/practice/html">{t('practice')}</Link><Link to="/about">{t('about')}</Link></div></div><div><h3 className="font-bold">{t('codebilow')}</h3><p className="mt-3 text-sm text-slate-300">© {new Date().getFullYear()} CodeBilow. {t('copyright')}</p></div></div></footer>
  </div>
}
