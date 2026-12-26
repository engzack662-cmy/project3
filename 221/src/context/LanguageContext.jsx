import { createContext, useContext, useState } from 'react'

const translations = {
  so: {
    home: 'Bogga hore', courses: 'Koorsooyinka', dashboard: 'Dashboard',
    profile: 'Akoonkayga', login: 'Gal', logout: 'Ka bax', start: 'Bilow bilaash',
    learn: 'Bilow barashada', free: 'Bilaash 100%', hero: 'Baro Coding-ka. Dhis Mustaqbalkaaga.',
    heroSub: 'Ku baro HTML, CSS, Tailwind iyo JavaScript casharro fudud oo Somali iyo English ah.',
    popular: 'Koorsooyinka aad baran karto', view: 'Eeg koorsooyinka', lessons: 'Casharro',
    beginner: 'Bilow', continue: 'Sii wad barashada', progress: 'Horumarkaaga',
    practice: 'Ku tababar', about: 'Nagu saabsan', certificates: 'Shahaadooyinkayga',
    menu: 'Fur menu-ga', closeMenu: 'Xir menu-ga', learnCoding: 'Baro Coding-ka, Bilow Mustaqbalkaaga.',
    freeEducation: 'Waxbarasho coding oo bilaash ah, Somali iyo English.', learnSection: 'Baro',
    codebilow: 'CodeBilow', copyright: 'Dhammaan xuquuqdu way dhowran tahay.',
    fullName: 'Magaca oo buuxa', email: 'Email', password: 'Password',
    welcome: 'Ku soo dhowow', createAccount: 'Sameyso account', resetPassword: 'Dib u deji password-ka',
    wait: 'Sug...', create: 'Samee account', sendLink: 'Dir link',
    forgotPassword: 'Password ma illowday?', noAccount: 'Account ma lihid? Is diiwaangeli',
    backLogin: 'Ku noqo login', accountCreated: 'Account-ka waa la sameeyay. Haddii xaqiijinta email-ku shidan tahay, hubi email-kaaga.',
    resetSent: 'Link dib-u-dejin ah ayaa email-kaaga loo diray.',
    courseNotFound: 'Koorsadan lama helin.', backCourses: '← Koorsooyinka',
    courseLessons: 'Casharrada koorsada', levelBeginner: 'Heerka bilowga',
    freeLabel: 'Bilaash', startPractice: 'Ku tababar',
    loading: 'Waa la soo rarayaa...', lessonNotFound: 'Casharka lama helin.',
    learningGoals: '🎯 Waxa aad casharkan ku baranayso', editor: '💻 Tusaale code iyo editor',
    editorHelp: 'Wax ka beddel code-ka, kadib riix Run si aad u aragto natiijada.',
    reset: 'Dib u celi', result: 'Natiijada (Live Preview)',
    practiceTask: '🧩 Practice — adigu samee', practiceHelp: 'Ku qor jawaabtaada editor-ka kore, kadib riix Run oo eeg natiijada.',
    quiz: '📝 Is tijaabi', checkAnswer: 'Hubi jawaabta', correct: 'Sax waaye! 🎉',
    incorrect: 'Weli sax ma aha. Mar kale akhri.', completeLesson: 'Calaamadee inuu dhammaaday',
    lessonCompleted: 'Casharka waa la dhammaystiray ✓', nextLesson: 'Casharka xiga →',
    backCourse: 'Ku noqo koorsada', lessonVideo: '🎬 Video casharka',
    videoUnavailable: 'Fiidiyow gaar ah oo casharkan sharxaya weli lama darin. Ma soo bandhigayno muuqaal aan la hubin.',
    course: 'Koorsada', lessonsCount: 'cashar oo sharaxaad, editor, preview, practice iyo quiz leh.',
    lesson: 'Casharka',
  },
  en: {
    home: 'Home', courses: 'Courses', dashboard: 'Dashboard', profile: 'My profile',
    login: 'Log in', logout: 'Log out', start: 'Start for free', learn: 'Start learning',
    free: '100% Free', hero: 'Learn to Code. Build Your Future.',
    heroSub: 'Learn HTML, CSS, Tailwind and JavaScript with simple lessons in Somali and English.',
    popular: 'Courses you can learn', view: 'Explore courses', lessons: 'Lessons',
    beginner: 'Beginner', continue: 'Continue learning', progress: 'Your progress',
    practice: 'Practice', about: 'About', certificates: 'My certificates',
    menu: 'Open menu', closeMenu: 'Close menu', learnCoding: 'Learn Coding, Start Your Future.',
    freeEducation: 'Free coding education in Somali and English.', learnSection: 'Learn',
    codebilow: 'CodeBilow', copyright: 'All rights reserved.',
    fullName: 'Full name', email: 'Email', password: 'Password',
    welcome: 'Welcome back', createAccount: 'Create an account', resetPassword: 'Reset your password',
    wait: 'Please wait...', create: 'Create account', sendLink: 'Send link',
    forgotPassword: 'Forgot your password?', noAccount: "Don't have an account? Sign up",
    backLogin: 'Back to login', accountCreated: 'Your account was created. If email confirmation is enabled, check your inbox.',
    resetSent: 'A password reset link has been sent to your email.',
    courseNotFound: 'This course could not be found.', backCourses: '← Courses',
    courseLessons: 'Course lessons', levelBeginner: 'Beginner level', freeLabel: 'Free',
    startPractice: 'Practice', loading: 'Loading...', lessonNotFound: 'Lesson could not be found.',
    learningGoals: '🎯 What you will learn in this lesson', editor: '💻 Code example and editor',
    editorHelp: 'Edit the code, then press Run to see the result.', reset: 'Reset',
    result: 'Result (Live Preview)', practiceTask: '🧩 Practice — try it yourself',
    practiceHelp: 'Write your answer in the editor above, press Run, and check the result.',
    quiz: '📝 Test yourself', checkAnswer: 'Check answer', correct: 'Correct! 🎉',
    incorrect: 'Not quite. Read the explanation and try again.',
    completeLesson: 'Mark lesson as complete', lessonCompleted: 'Lesson completed ✓',
    nextLesson: 'Next lesson →', backCourse: 'Back to course', lessonVideo: '🎬 Lesson video',
    videoUnavailable: 'A dedicated video for this lesson has not been added yet. We will not show an unverified video.',
    course: 'Course', lessonsCount: 'lessons with explanations, editor, preview, practice and quiz.',
    lesson: 'Lesson',
  },
}

const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    try { return localStorage.getItem('cb-lang') === 'en' ? 'en' : 'so' }
    catch { return 'so' }
  })

  function setLang(value) {
    const next = value === 'en' ? 'en' : 'so'
    try { localStorage.setItem('cb-lang', next) } catch { /* storage may be unavailable */ }
    setLangState(next)
  }

  const t = key => translations[lang][key] ?? translations.so[key] ?? key
  return <LanguageContext.Provider value={{ lang, setLang, t }}>{children}</LanguageContext.Provider>
}

export const useLanguage = () => useContext(LanguageContext)
