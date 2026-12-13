import { templates } from '../data/templates.js'

const colours = [['#1e6b45', 'Green'], ['#1f3a5f', 'Navy'], ['#0f6e73', 'Teal'], ['#8c2f39', 'Maroon'], ['#5b2a6e', 'Plum'], ['#a0522d', 'Sienna']]

export default function DesignControls({ template, setTemplate, accent, setAccent }) {
  return <section className="panel design-panel">
    <div className="design-title"><h2>Make it yours</h2><span>Live preview</span></div>
    <div className="template-list">{templates.map((item) => <button key={item.id} className={`template-option ${template === item.id ? 'selected' : ''}`} aria-pressed={template === item.id} onClick={() => setTemplate(item.id)}>
      <span className="template-sample" style={{ '--sample-color': accent || item.color }}><i /><i /><i /></span>
      <span><b>{item.name}</b><small>{item.description}</small></span>
    </button>)}</div>
    <div className="colour-row"><div><b>Accent colour</b><small>Choose a tone that suits you</small></div><div className="swatches">{colours.map(([colour, label]) => <button key={colour} aria-label={label} aria-pressed={accent === colour} title={label} className="swatch" style={{ background: colour }} onClick={() => setAccent(accent === colour ? '' : colour)} />)}<label className="custom-swatch" title="Custom accent"><input type="color" value={accent || '#1e6b45'} onChange={(event) => setAccent(event.target.value)} /></label></div></div>
    <p className="ats-note">✓ All layouts use readable text and clear headings for applicant tracking systems.</p>
  </section>
}
