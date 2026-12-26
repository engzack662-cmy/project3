import { Link } from 'react-router-dom'
import { courses } from '../data/courses'
import { useLanguage } from '../context/LanguageContext'

export default function Courses() {
  const { lang, t } = useLanguage()
  return <section className="container-page py-16">
    <p className="eyebrow">CODEBILOW ACADEMY</p>
    <h1 className="section-title">{t('courses')}</h1>
    <p className="mt-3 max-w-2xl text-slate-600">{lang === 'so' ? 'Dooro koorsada aad rabto. Dhammaan koorsooyinku waa bilaash, waxayna ku habboon yihiin qof aan hore coding u baran.' : 'Choose the course you want to learn. All courses are free and designed for complete beginners.'}</p>
    <div className="mt-10 grid gap-6 md:grid-cols-2">{courses.map(course => <article key={course.slug} className="course-card">
      <div className={`grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br ${course.color} text-3xl`}>{course.icon}</div>
      <h2 className="mt-5 text-2xl font-black">{course.title}</h2>
      <p className="mt-2 text-slate-500">{lang === 'so' ? course.description : course.description_en}</p>
      <div className="mt-5 flex items-center gap-4 text-sm text-slate-500"><span>{course.lessons} {t('lessons')}</span><span>{lang === 'so' ? 'Heerka' : 'Level'}: {lang === 'so' ? 'Bilow' : 'Beginner'}</span><span className="font-bold text-mint">{lang === 'so' ? 'BILAASH' : 'FREE'}</span></div>
      <Link className="btn-primary mt-6" to={`/courses/${course.slug}`}>{lang === 'so' ? 'Eeg koorsada' : 'View course'}</Link>
    </article>)}</div>
  </section>
}
