import { useEffect, useState } from 'react'
import DesignControls from './components/DesignControls.jsx'
import Editor from './components/Editor.jsx'
import ResumePreview from './components/ResumePreview.jsx'
import { blankCv, sampleCv } from './data/templates.js'

const STORAGE_KEY = 'ubuzalwane-cv-draft-v2'
function readDraft() {
  try { const saved = localStorage.getItem(STORAGE_KEY); return saved ? { ...sampleCv, ...JSON.parse(saved) } : { ...sampleCv } }
  catch { return { ...sampleCv } }
}

export default function App() {
  const [cv, setCv] = useState(readDraft)
  const [template, setTemplate] = useState('brandberg')
  const [accent, setAccent] = useState('')
  const [view, setView] = useState('edit')
  const [notice, setNotice] = useState('')
  useEffect(() => { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(cv)) } catch { /* Storage may be unavailable. */ } }, [cv])
  const reset = () => { setCv({ ...blankCv }); setTemplate('brandberg'); setAccent(''); setNotice('A fresh CV is ready.') }
  const loadExample = () => { setCv({ ...sampleCv }); setNotice('Example CV loaded.') }
  const download = () => window.print()

  return <div className="min-h-screen px-4 pb-12 text-[var(--ink)]">
    <header className="topbar"><div className="brand"><div className="brand-mark">U</div><div><h1>Ubuzalwane CV Builder</h1><p>A clear CV, built one step at a time.</p></div></div><div className="top-actions"><button className="button button-secondary" onClick={loadExample}>Load example</button><button className="button button-primary" onClick={download}>Download / Print CV</button></div></header>
    <div className="example-banner"><div><strong>Start with a strong example</strong><p>Explore a complete sample CV, then make every detail your own.</p></div><button className="button button-secondary" onClick={loadExample}>Use the example</button></div>
    {notice && <p className="notice" role="status">{notice}<button onClick={() => setNotice('')} aria-label="Dismiss">×</button></p>}
    <main className="workspace">
      <section className={`editor-column ${view === 'preview' ? 'mobile-hidden' : ''}`}><div className="column-heading"><h2>Build your CV</h2><span className="saved-status">Saved on this device</span></div><Editor cv={cv} setCv={setCv} onReset={reset} /></section>
      <section className={`preview-column ${view === 'edit' ? 'mobile-hidden' : ''}`}><DesignControls template={template} setTemplate={setTemplate} accent={accent} setAccent={setAccent} /><div className="panel preview-panel"><div className="preview-toolbar"><h2>{cv.name || 'Your CV'}</h2><button className="button button-primary" onClick={download}>Print / Save as PDF</button></div><div className="paper-stage"><ResumePreview cv={cv} template={template} accent={accent} /></div></div></section>
    </main>
    <nav className="mobile-tabs" aria-label="Workspace view"><button className={view === 'edit' ? 'active' : ''} onClick={() => setView('edit')}>Edit CV</button><button className={view === 'preview' ? 'active' : ''} onClick={() => setView('preview')}>Preview</button></nav>
    <footer className="app-footer"><span>Ubuzalwane CV Builder</span><span>Your information stays in this browser.</span></footer>
  </div>
}
