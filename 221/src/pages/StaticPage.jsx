import { useLanguage } from '../context/LanguageContext'
export default function StaticPage({ title }) {
  const { lang } = useLanguage()
  const content = lang === 'so'
    ? 'CodeBilow waa madal waxbarasho oo qof kasta ka caawinaysa inuu barto aasaaska coding-ka, isagoo adeegsanaya casharro sahlan oo Somali iyo English ah. Adeeggu waa bilaash.'
    : 'CodeBilow is a learning platform that helps everyone learn the foundations of coding through simple lessons in Somali and English. The service is free.'
  return <section className="container-page min-h-[50vh] py-20"><p className="eyebrow">CODEBILOW</p><h1 className="section-title">{title}</h1><p className="mt-5 max-w-2xl leading-8 text-slate-600">{content}</p></section>
}
