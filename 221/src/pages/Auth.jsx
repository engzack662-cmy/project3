import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useLanguage } from '../context/LanguageContext'
import { supabase } from '../lib/supabase'

export default function Auth({ mode }) {
  const [name, setName] = useState(''), [email, setEmail] = useState(''), [password, setPassword] = useState('')
  const [msg, setMsg] = useState(''), [busy, setBusy] = useState(false)
  const { signIn, signUp } = useAuth()
  const { t } = useLanguage()
  const nav = useNavigate()

  async function submit(event) {
    event.preventDefault(); setBusy(true); setMsg('')
    try {
      if (mode === 'login') { await signIn(email, password); nav('/dashboard') }
      else if (mode === 'register') {
        await signUp(email, password, name)
        setMsg(t('accountCreated'))
      } else {
        if (!supabase) throw Error('Supabase is not connected.')
        const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${window.location.origin}/login` })
        if (error) throw error
        setMsg(t('resetSent'))
      }
    } catch (error) { setMsg(error.message || 'Something went wrong.') }
    finally { setBusy(false) }
  }

  const heading = mode === 'login' ? t('welcome') : mode === 'register' ? t('createAccount') : t('resetPassword')
  const submitLabel = busy ? t('wait') : mode === 'login' ? t('login') : mode === 'register' ? t('create') : t('sendLink')

  return <section className="container-page grid min-h-[70vh] place-items-center py-14">
    <form onSubmit={submit} className="w-full max-w-md rounded-3xl border bg-white p-8 shadow-soft">
      <div className="text-center"><div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-brand text-2xl text-white">⌘</div><h1 className="mt-5 text-2xl font-black">{heading}</h1><p className="mt-2 text-sm text-slate-500">CodeBilow — {t('freeEducation')}</p></div>
      {mode === 'register' && <label className="form-label">{t('fullName')}<input className="form-input" required autoComplete="name" value={name} onChange={e => setName(e.target.value)}/></label>}
      <label className="form-label">{t('email')}<input type="email" autoComplete="email" className="form-input" required value={email} onChange={e => setEmail(e.target.value)}/></label>
      {mode !== 'forgot' && <label className="form-label">{t('password')}<input type="password" autoComplete={mode === 'login' ? 'current-password' : 'new-password'} minLength="6" className="form-input" required value={password} onChange={e => setPassword(e.target.value)}/></label>}
      {msg && <p role="status" className="mt-4 rounded-xl bg-amber-50 p-3 text-sm text-amber-800">{msg}</p>}
      <button disabled={busy} className="btn-primary mt-6 w-full justify-center">{submitLabel}</button>
      <div className="mt-5 flex flex-col gap-2 text-center text-sm text-brand">{mode === 'login' ? <><Link to="/forgot-password">{t('forgotPassword')}</Link><Link to="/register">{t('noAccount')}</Link></> : <Link to="/login">{t('backLogin')}</Link>}</div>
    </form>
  </section>
}
