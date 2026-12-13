import { templates } from '../data/templates.js'

function lines(value) { return (value || '').split(/[,\n]/).map((item) => item.trim()).filter(Boolean) }
function ResumeSection({ title, children }) { return <section className="cv-section"><h2>{title}</h2>{children}</section> }

export default function ResumePreview({ cv, template, accent }) {
  const selected = templates.find((item) => item.id === template) || templates[1]
  return <article className={`cv-page ${selected.className}`} style={{ '--cv-accent': accent || selected.color }}>
    <header className="cv-header">
      <div><h1>{cv.name || 'Your Name'}</h1>{cv.title && <div className="cv-role">{cv.title}</div>}
        <div className="cv-contact">{[cv.phone, cv.email, cv.location].filter(Boolean).map((item) => <span key={item}>{item}</span>)}</div>
      </div>
    </header>
    {cv.summary && <ResumeSection title="Profile"><p>{cv.summary}</p></ResumeSection>}
    {cv.experience.filter((item) => item.role || item.company).length > 0 && <ResumeSection title="Work Experience">{cv.experience.filter((item) => item.role || item.company).map((item, i) => <div className="cv-entry" key={i}><div className="cv-entry-top"><strong>{item.role}</strong><span>{[item.start, item.end].filter(Boolean).join(' – ')}</span></div>{item.company && <div className="cv-org">{item.company}</div>}{lines(item.details).length > 0 && <ul>{lines(item.details).map((line, j) => <li key={j}>{line}</li>)}</ul>}</div>)}</ResumeSection>}
    {cv.education.filter((item) => item.qual || item.school).length > 0 && <ResumeSection title="Education">{cv.education.filter((item) => item.qual || item.school).map((item, i) => <div className="cv-entry" key={i}><div className="cv-entry-top"><strong>{item.qual}</strong><span>{item.year}</span></div>{item.school && <div className="cv-org">{item.school}</div>}</div>)}</ResumeSection>}
    {lines(cv.skills).length > 0 && <ResumeSection title="Skills"><ul className="cv-skills">{lines(cv.skills).map((skill) => <li key={skill}>{skill}</li>)}</ul></ResumeSection>}
    {lines(cv.languages).length > 0 && <ResumeSection title="Languages"><p>{lines(cv.languages).join(' · ')}</p></ResumeSection>}
  </article>
}
