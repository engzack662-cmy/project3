import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { courses } from '../data/courses'
import { fullLessons } from '../data/lessons'
import { supabase } from '../lib/supabase'
import { useAuth } from '../context/AuthContext'
import { useLanguage } from '../context/LanguageContext'

const htmlDocument = (code, lang) => {
  if (/<!doctype\s+html>/i.test(code)) return code
  return `<!DOCTYPE html>\n<html lang="${lang}">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <title>CodeBilow Practice</title>\n</head>\n<body>\n${code}\n</body>\n</html>`
}

function makePreview(slug, code, lang) {
  if (slug === 'html') return htmlDocument(code, lang)
  if (slug === 'css') return `<!DOCTYPE html><html lang="${lang}"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>${code}</style></head><body><h1>CodeBilow</h1><p>CSS preview</p><button>Example button</button></body></html>`
  if (slug === 'tailwind') return `<!DOCTYPE html><html lang="${lang}"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><script src="https://cdn.tailwindcss.com"></script></head><body class="p-4">${code}</body></html>`
  return `<!DOCTYPE html><html lang="${lang}"><head><meta charset="UTF-8"></head><body><h2>JavaScript Practice</h2><pre id="output"></pre><script>\nconst output=document.getElementById('output');const oldLog=console.log;console.log=(...args)=>{output.textContent+=args.join(' ')+'\\n';oldLog(...args)};try{\n${code}\n}catch(error){output.textContent+='Error: '+error.message}\n</script></body></html>`
}

export default function Lesson() {
  const { id } = useParams()
  const lesson = fullLessons.find(item => item.id === id)
  const { user } = useAuth()
  const { lang, t } = useLanguage()
  const [done, setDone] = useState(false)
  const [choice, setChoice] = useState(null)
  const [checked, setChecked] = useState(false)
  const [code, setCode] = useState(lesson?.starter_code || '')
  const [run, setRun] = useState(0)

  useEffect(() => {
    setCode(lesson?.starter_code || '')
    setChoice(null); setChecked(false); setDone(false)
  }, [id, lesson?.starter_code])

  useEffect(() => {
    let active = true
    async function loadProgress() {
      if (!supabase || !user || !lesson) return
      const { data } = await supabase.from('lesson_progress').select('completed').eq('user_id', user.id).eq('lesson_id', lesson.id).maybeSingle()
      if (active) setDone(Boolean(data?.completed))
    }
    loadProgress()
    return () => { active = false }
  }, [user, lesson?.id])

  if (!lesson) return <div className="container-page py-20">{t('lessonNotFound')}</div>
  const course = courses.find(item => item.slug === lesson.course_slug)
  if (!course) return <div className="container-page py-20">{t('courseNotFound')}</div>
  const courseLessons = fullLessons.filter(item => item.course_slug === lesson.course_slug)
  const index = courseLessons.findIndex(item => item.id === lesson.id)
  const next = courseLessons[index + 1]
  const preview = makePreview(lesson.course_slug, code, lang)

  async function complete() {
    if (supabase && user) {
      const { error } = await supabase.from('lesson_progress').upsert({
        user_id: user.id, lesson_id: lesson.id, completed: true,
        completed_at: new Date().toISOString(), updated_at: new Date().toISOString(),
      }, { onConflict: 'user_id,lesson_id' })
      if (error) { window.alert(error.message); return }
    }
    setDone(true)
  }

  return <section className="container-page grid gap-8 py-10 lg:grid-cols-[minmax(0,1fr)_290px]">
    <article className="min-w-0">
      <Link className="text-sm font-bold text-brand" to={`/courses/${course.slug}`}>{t('backCourse')} {course.title}</Link>
      <p className="eyebrow mt-7">{course.title.toUpperCase()} · {t('lesson').toUpperCase()} {index + 1} / {courseLessons.length}</p>
      <h1 className="mt-2 text-3xl font-black">{lesson.title}</h1>
      <p className="mt-3 text-slate-600">{lesson.description}</p>

      <div className="mt-7 rounded-2xl border border-brand/15 bg-brand/5 p-5">
        <h2 className="font-extrabold">{t('learningGoals')}</h2>
        <p className="mt-2 leading-7 text-slate-700">{lesson.content_so}</p>
      </div>

      <div className="mt-7">
        <h2 className="text-xl font-black">{t('editor')}</h2>
        <p className="mt-2 text-sm text-slate-500">{t('editorHelp')}</p>
        <div className="mt-4 overflow-hidden rounded-2xl border bg-[#101827]">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-4 py-3 text-sm text-white">
            <span>{course.title} Editor</span>
            <div className="flex gap-2">
              <button className="rounded-lg bg-white/10 px-3 py-2" onClick={() => { setCode(lesson.starter_code || ''); setRun(value => value + 1) }}>{t('reset')}</button>
              <button className="rounded-lg bg-brand px-4 py-2 font-bold" onClick={() => setRun(value => value + 1)}>▶ Run</button>
            </div>
          </div>
          <textarea spellCheck="false" value={code} onChange={event => setCode(event.target.value)} aria-label={`${course.title} code editor`} className="min-h-[300px] w-full resize-y bg-[#101827] p-5 font-mono text-sm leading-7 text-emerald-200 outline-none" />
        </div>
        <div className="mt-4 overflow-hidden rounded-2xl border bg-white">
          <div className="border-b px-4 py-3 text-sm font-bold">{t('result')}</div>
          <iframe title={t('result')} sandbox="allow-scripts" key={run} srcDoc={preview} className="h-[360px] w-full bg-white" />
        </div>
      </div>

      <div className="mt-7 rounded-2xl border bg-white p-6">
        <h2 className="font-extrabold">{t('practiceTask')}</h2>
        <p className="mt-2 leading-7 text-slate-600">{lesson.task_so}</p>
        <p className="mt-3 text-sm text-slate-500">{t('practiceHelp')}</p>
      </div>

      <div className="mt-7 rounded-2xl border bg-white p-6">
        <h2 className="text-xl font-black">{t('quiz')}</h2>
        <p className="mt-3 font-semibold">{lesson.quiz.question}</p>
        <div className="mt-4 grid gap-3">
          {lesson.quiz.options.map((option, i) => <button key={i} onClick={() => { setChoice(i); setChecked(false) }} className={`rounded-xl border p-3 text-left text-sm ${choice === i ? 'border-brand bg-brand/5' : ''}`}>{String.fromCharCode(65 + i)}. {option}</button>)}
        </div>
        <button disabled={choice === null} onClick={() => setChecked(true)} className="btn-primary mt-4 disabled:opacity-40">{t('checkAnswer')}</button>
        {checked && <p className={`mt-4 rounded-xl p-4 text-sm ${choice === lesson.quiz.correct ? 'bg-emerald-50 text-emerald-800' : 'bg-amber-50 text-amber-900'}`}>{choice === lesson.quiz.correct ? t('correct') : t('incorrect')} {lesson.quiz.explanation}</p>}
      </div>

      <div className="mt-7 flex flex-wrap items-center gap-3">
        <button onClick={complete} className="btn-primary">{done ? t('lessonCompleted') : t('completeLesson')}</button>
        {next && <Link className="btn-secondary" to={`/lesson/${next.id}`}>{t('nextLesson')}</Link>}
        {!next && <Link className="btn-secondary" to={`/courses/${course.slug}`}>{t('backCourse')}</Link>}
      </div>

      <div className="mt-7 rounded-2xl border bg-white p-5">
        <h2 className="text-xl font-black">{t('lessonVideo')}</h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">{t('videoUnavailable')}</p>
      </div>
    </article>
    <aside className="h-fit rounded-2xl border bg-white p-5 lg:sticky lg:top-24">
      <h3 className="font-extrabold">{t('course')} {course.title}</h3>
      <p className="mt-2 text-sm text-slate-500">{courseLessons.length} {t('lessonsCount')}</p>
      <div className="mt-5 h-2 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-brand" style={{ width: `${((index + 1) / courseLessons.length) * 100}%` }} /></div>
      <p className="mt-2 text-xs text-slate-500">{t('lesson')} {index + 1} / {courseLessons.length}</p>
      <div className="mt-5 space-y-2">{courseLessons.map((item, i) => <Link key={item.id} to={`/lesson/${item.id}`} className={`block rounded-lg p-2 text-sm ${item.id === id ? 'bg-brand/10 font-bold text-brand' : 'text-slate-600 hover:bg-slate-50'}`}>{i + 1}. {item.title}</Link>)}</div>
    </aside>
  </section>
}
