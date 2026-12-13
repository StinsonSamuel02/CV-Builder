import Field from './Field.jsx'

function Collection({ title, rows, fields, onChange, onAdd, onRemove }) {
  return <section className="editor-section">
    <div className="section-heading"><div><h2>{title}</h2><span className="completion">{rows.filter((row) => Object.values(row).some(Boolean)).length ? 'In progress' : 'Optional'}</span></div><button className="button button-quiet" onClick={onAdd}>Add entry</button></div>
    <div className="space-y-3">
      {rows.map((row, index) => <div className="entry-card" key={index}>
        <div className="entry-title"><span>{title.slice(0, -1)} {index + 1}</span>{rows.length > 1 && <button className="remove-button" onClick={() => onRemove(index)}>Remove</button>}</div>
        <div className="grid gap-3 sm:grid-cols-2">
          {fields.map(([key, label, multiline]) => <Field key={key} label={label} value={row[key]} onChange={(value) => onChange(index, key, value)} multiline={multiline} className={multiline ? 'field-control sm:col-span-2' : 'field-control'} />)}
        </div>
      </div>)}
    </div>
  </section>
}

export default function Editor({ cv, setCv, onReset }) {
  const set = (key, value) => setCv((current) => ({ ...current, [key]: value }))
  const updateCollection = (kind, index, key, value) => set(kind, cv[kind].map((row, i) => i === index ? { ...row, [key]: value } : row))
  const add = (kind, empty) => set(kind, [...cv[kind], empty])
  const remove = (kind, index) => set(kind, cv[kind].filter((_, i) => i !== index))
  return <div className="panel editor-panel">
    <section className="editor-section">
      <div className="section-heading"><div><h2>Personal details</h2><span className="completion">{cv.name ? '✓ Complete' : 'Start here'}</span></div></div>
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Full name" value={cv.name} onChange={(v) => set('name', v)} />
        <Field label="Job title" value={cv.title} onChange={(v) => set('title', v)} />
        <Field label="Phone" type="tel" value={cv.phone} onChange={(v) => set('phone', v)} />
        <Field label="Email" type="email" value={cv.email} onChange={(v) => set('email', v)} />
        <Field label="Town / region" value={cv.location} onChange={(v) => set('location', v)} />
      </div>
      <button className="text-link" onClick={onReset}>Clear everything and start a new CV</button>
    </section>
    <section className="editor-section">
      <div className="section-heading"><div><h2>Profile</h2><span className="completion">{cv.summary ? '✓ Complete' : 'Optional'}</span></div></div>
      <Field label="Short summary" multiline value={cv.summary} onChange={(v) => set('summary', v)} />
      <p className="field-hint">Mention your experience, strongest skills and the role you're looking for.</p>
    </section>
    <Collection title="Experience" rows={cv.experience} fields={[["role", "Job title"], ["company", "Employer"], ["start", "Start date"], ["end", "End date"], ["details", "What you did — one point per line", true]]} onChange={(i, k, v) => updateCollection('experience', i, k, v)} onAdd={() => add('experience', { role: '', company: '', start: '', end: '', details: '' })} onRemove={(i) => remove('experience', i)} />
    <Collection title="Education" rows={cv.education} fields={[["qual", "Qualification"], ["school", "School / institution"], ["year", "Year completed"]]} onChange={(i, k, v) => updateCollection('education', i, k, v)} onAdd={() => add('education', { qual: '', school: '', year: '' })} onRemove={(i) => remove('education', i)} />
    <section className="editor-section">
      <div className="section-heading"><div><h2>Skills & languages</h2><span className="completion">{cv.skills ? '✓ Complete' : 'Optional'}</span></div></div>
      <Field label="Skills" multiline rows={3} value={cv.skills} onChange={(v) => set('skills', v)} />
      <p className="field-hint">Separate items with commas, for example Excel, customer service, Code 08 licence.</p>
      <Field label="Languages" value={cv.languages} onChange={(v) => set('languages', v)} />
    </section>
  </div>
}
