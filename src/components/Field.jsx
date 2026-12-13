export default function Field({ label, value, onChange, multiline = false, ...props }) {
  const common = {
    ...props,
    value: value ?? '',
    onChange: (event) => onChange(event.target.value),
    className: 'field-control',
  }
  return <label className="field-label">{label}{multiline ? <textarea rows={4} {...common} /> : <input {...common} />}</label>
}
