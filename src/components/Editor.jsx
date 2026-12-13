import Field from './Field.jsx'
import { messages } from '../data/i18n.js'

function Collection({ title, itemLabel, rows, fields, onChange, onAdd, onRemove, t }) {
  return <section className="editor-section">
    <div className="section-heading"><div><h2>{title}</h2><span className="completion">{rows.some((row) => Object.values(row).some(Boolean)) ? t.complete : t.optional}</span></div><button className="button button-quiet" onClick={onAdd}>{t.addEntry}</button></div>
    <div className="space-y-3">
      {rows.map((row, index) => <div className="entry-card" key={index}>
        <div className="entry-title"><span>{itemLabel} {index + 1}</span>{rows.length > 1 && <button className="remove-button" onClick={() => onRemove(index)}>{t.remove}</button>}</div>
        <div className="grid gap-3 sm:grid-cols-2">
          {fields.map(([key, label, multiline]) => <Field key={key} label={label} value={row[key]} onChange={(value) => onChange(index, key, value)} multiline={multiline} className={multiline ? 'field-control sm:col-span-2' : 'field-control'} />)}
        </div>
      </div>)}
    </div>
  </section>
}

export default function Editor({ cv, setCv, onReset, language }) {
  const t = messages[language]
  const set = (key, value) => setCv((current) => ({ ...current, [key]: value }))
  const uploadPhoto = (file) => {
    if (!file) return
    if (!file.type.startsWith('image/')) return
    const reader = new FileReader()
    reader.onload = () => {
      const image = new Image()
      image.onload = () => {
        const scale = Math.min(1, 640 / Math.max(image.width, image.height))
        const canvas = document.createElement('canvas')
        canvas.width = Math.round(image.width * scale)
        canvas.height = Math.round(image.height * scale)
        canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height)
        set('photo', canvas.toDataURL('image/jpeg', 0.82))
      }
      image.src = reader.result
    }
    reader.readAsDataURL(file)
  }
  const updateCollection = (kind, index, key, value) => setCv((current) => ({
    ...current,
    [kind]: current[kind].map((row, i) => i === index ? { ...row, [key]: value } : row),
  }))
  const add = (kind, empty) => setCv((current) => ({ ...current, [kind]: [...current[kind], empty] }))
  const remove = (kind, index) => setCv((current) => ({ ...current, [kind]: current[kind].filter((_, i) => i !== index) }))
  return <div className="panel editor-panel">
    <section className="editor-section">
      <div className="section-heading"><div><h2>{t.personal}</h2><span className="completion">{cv.name ? t.complete : t.startHere}</span></div></div>
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label={t.name} value={cv.name} onChange={(v) => set('name', v)} />
        <Field label={t.jobTitle} value={cv.title} onChange={(v) => set('title', v)} />
        <Field label={t.phone} type="tel" value={cv.phone} onChange={(v) => set('phone', v)} />
        <Field label={t.email} type="email" value={cv.email} onChange={(v) => set('email', v)} />
        <Field label={t.location} value={cv.location} onChange={(v) => set('location', v)} />
      </div>
      <div className="photo-upload">
        <div className={`photo-upload-preview ${cv.photo ? 'has-photo' : ''}`} style={cv.photo ? { backgroundImage: `url(${cv.photo})` } : undefined} aria-hidden="true">{!cv.photo && <span>+</span>}</div>
        <div className="photo-upload-copy"><strong>{t.photo}</strong><span>{t.photoHint}</span><div className="photo-upload-actions"><label className="button button-secondary photo-select" htmlFor="cv-photo">{cv.photo ? t.changePhoto : t.addPhoto}</label>{cv.photo && <button className="remove-button" type="button" onClick={() => set('photo', '')}>{t.removePhoto}</button>}</div></div>
        <input className="photo-input" id="cv-photo" type="file" accept="image/jpeg,image/png,image/webp" onChange={(event) => { uploadPhoto(event.target.files?.[0]); event.target.value = '' }} />
      </div>
      <button className="text-link" onClick={onReset}>{t.clear}</button>
    </section>
    <section className="editor-section">
      <div className="section-heading"><div><h2>{t.profile}</h2><span className="completion">{cv.summary ? t.complete : t.optional}</span></div></div>
      <Field label={t.shortSummary} multiline value={cv.summary} onChange={(v) => set('summary', v)} />
      <p className="field-hint">{t.summaryHint}</p>
    </section>
    <Collection title={t.experience} itemLabel={t.job} rows={cv.experience} fields={[["role", t.jobTitleField], ["company", t.employer], ["start", t.startDate], ["end", t.endDate], ["details", t.achievements, true]]} onChange={(i, k, v) => updateCollection('experience', i, k, v)} onAdd={() => add('experience', { role: '', company: '', start: '', end: '', details: '' })} onRemove={(i) => remove('experience', i)} t={t} />
    <Collection title={t.education} itemLabel={t.qualificationEntry} rows={cv.education} fields={[["qual", t.qualification], ["school", t.institution], ["year", t.year]]} onChange={(i, k, v) => updateCollection('education', i, k, v)} onAdd={() => add('education', { qual: '', school: '', year: '' })} onRemove={(i) => remove('education', i)} t={t} />
    <section className="editor-section">
      <div className="section-heading"><div><h2>{t.skillsLanguages}</h2><span className="completion">{cv.skills ? t.complete : t.optional}</span></div></div>
      <Field label={t.skills} multiline rows={3} value={cv.skills} onChange={(v) => set('skills', v)} />
      <p className="field-hint">{t.skillsHint}</p>
      <Field label={t.languages} value={cv.languages} onChange={(v) => set('languages', v)} />
    </section>
  </div>
}
