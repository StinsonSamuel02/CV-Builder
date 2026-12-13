import { useEffect, useState } from 'react'
import DesignControls from './components/DesignControls.jsx'
import Editor from './components/Editor.jsx'
import ResumePreview from './components/ResumePreview.jsx'
import { blankCv, getSampleCv } from './data/templates.js'
import { messages } from './data/i18n.js'

const STORAGE_KEY = 'ubuzalwane-cv-draft-v2'
const LANGUAGE_KEY = 'cv-builder-language'
function readLanguage() {
  try {
    const saved = localStorage.getItem(LANGUAGE_KEY)
    if (saved === 'es' || saved === 'en') return saved
    return navigator.language?.toLowerCase().startsWith('es') ? 'es' : 'en'
  }
  catch { return 'en' }
}
function readDraft(language) {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (!saved) return getSampleCv(language)
    const parsed = JSON.parse(saved)
    if (parsed.name === 'Ndapewa Shikongo') return getSampleCv(language)
    return { ...getSampleCv(language), ...parsed }
  } catch { return getSampleCv(language) }
}

export default function App() {
  const [language, setLanguage] = useState(readLanguage)
  const [cv, setCv] = useState(() => readDraft(readLanguage()))
  const [template, setTemplate] = useState('brandberg')
  const [accent, setAccent] = useState('')
  const [view, setView] = useState('edit')
  const [notice, setNotice] = useState('')
  const t = messages[language]
  useEffect(() => { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(cv)) } catch { /* Storage may be unavailable. */ } }, [cv])
  useEffect(() => { try { localStorage.setItem(LANGUAGE_KEY, language) } catch { /* Storage may be unavailable. */ } }, [language])
  useEffect(() => { document.documentElement.lang = language }, [language])
  const reset = () => { setCv({ ...blankCv }); setTemplate('brandberg'); setAccent(''); setNotice(t.freshCv) }
  const loadExample = () => { setCv(getSampleCv(language)); setNotice(t.exampleLoaded) }
  const toggleLanguage = () => {
    const next = language === 'es' ? 'en' : 'es'
    const currentDraft = JSON.stringify(cv)
    if (currentDraft === JSON.stringify(getSampleCv(language))) setCv(getSampleCv(next))
    setLanguage(next)
  }
  const download = () => window.print()

  return <div className="min-h-screen px-4 pb-12 text-[var(--ink)]">
    <header className="topbar"><div className="brand"><div className="brand-mark">CV</div><div><h1>CV Builder</h1><p>{t.appTagline}</p></div></div><div className="top-actions"><button className="button button-secondary" onClick={loadExample}>{t.loadExample}</button><button className="button button-language px-2 text-xs sm:px-3 sm:text-sm" onClick={toggleLanguage} aria-label={language === 'es' ? 'Cambiar idioma a inglés' : 'Switch language to Spanish'}>ES / EN</button><button className="button button-primary" onClick={download}>{t.download}</button></div></header>
    <div className="example-banner"><div><strong>{t.exampleTitle}</strong><p>{t.exampleText}</p></div><button className="button button-secondary" onClick={loadExample}>{t.useExample}</button></div>
    {notice && <p className="notice" role="status">{notice}<button onClick={() => setNotice('')} aria-label={t.dismiss}>×</button></p>}
    <main className="workspace">
      <section className={`editor-column ${view === 'preview' ? 'mobile-hidden' : ''}`}><div className="column-heading"><h2>{t.buildCv}</h2><span className="saved-status">{t.saved}</span></div><Editor cv={cv} setCv={setCv} onReset={reset} language={language} /></section>
      <section className={`preview-column ${view === 'edit' ? 'mobile-hidden' : ''}`}><DesignControls template={template} setTemplate={setTemplate} accent={accent} setAccent={setAccent} language={language} /><div className="panel preview-panel"><div className="preview-toolbar"><h2>{cv.name || t.yourCv}</h2><button className="button button-primary" onClick={download}>{t.printPdf}</button></div><div className="paper-stage"><ResumePreview cv={cv} template={template} accent={accent} language={language} /></div></div></section>
    </main>
    <nav className="mobile-tabs" aria-label={t.workspaceView}><button className={view === 'edit' ? 'active' : ''} onClick={() => setView('edit')}>{t.editCv}</button><button className={view === 'preview' ? 'active' : ''} onClick={() => setView('preview')}>{t.preview}</button></nav>
    <footer className="app-footer"><span>CV Builder</span><span>{t.privacy}</span></footer>
  </div>
}
