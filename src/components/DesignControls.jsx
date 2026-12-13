import { templates } from '../data/templates.js'
import { messages } from '../data/i18n.js'

const colours = [['#1e6b45', 'Green'], ['#1f3a5f', 'Navy'], ['#0f6e73', 'Teal'], ['#8c2f39', 'Maroon'], ['#5b2a6e', 'Plum'], ['#a0522d', 'Sienna']]

export default function DesignControls({ template, setTemplate, accent, setAccent, language }) {
  const t = messages[language]
  return <section className="panel design-panel">
    <div className="design-title"><h2>{t.design}</h2><span>{t.livePreview}</span></div>
    <div className="template-list">{templates.map((item) => <button key={item.id} className={`template-option ${template === item.id ? 'selected' : ''}`} aria-pressed={template === item.id} onClick={() => setTemplate(item.id)}>
      <span className="template-sample" style={{ '--sample-color': accent || item.color }}><i /><i /><i /></span>
      <span><b>{t.templates[item.id][0]}</b><small>{t.templates[item.id][1]}</small></span>
    </button>)}</div>
    <div className="colour-row"><div><b>{t.accentColor}</b><small>{t.chooseTone}</small></div><div className="swatches">{colours.map(([colour, key]) => <button key={colour} aria-label={t.colours[key]} aria-pressed={accent === colour} title={t.colours[key]} className="swatch" style={{ background: colour }} onClick={() => setAccent(accent === colour ? '' : colour)} />)}<label className="custom-swatch" title={t.customColor}><input type="color" aria-label={t.customColor} value={accent || '#1e6b45'} onChange={(event) => setAccent(event.target.value)} /></label></div></div>
    <p className="ats-note">{t.ats}</p>
  </section>
}
