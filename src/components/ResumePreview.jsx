import { templates } from '../data/templates.js'
import { messages } from '../data/i18n.js'

function listItems(value) { return (value || '').split(/[,\n]/).map((item) => item.trim()).filter(Boolean) }
function bulletItems(value) { return (value || '').split('\n').map((item) => item.trim()).filter(Boolean) }
function ResumeSection({ title, children }) { return <section className="cv-section"><h2>{title}</h2>{children}</section> }
function ContactIcon({ type }) {
  const paths = {
    phone: <path d="M5 3.5h2l1.2 3.2-1.5 1.1a12 12 0 0 0 5.5 5.5l1.1-1.5 3.2 1.2v2a1.5 1.5 0 0 1-1.6 1.5A12.5 12.5 0 0 1 3.5 5.1 1.5 1.5 0 0 1 5 3.5Z" />,
    email: <><rect x="2.5" y="4" width="15" height="12" rx="2" /><path d="m3.5 5 6.5 5 6.5-5" /></>,
    location: <><path d="M16 8.2c0 4.2-6 9.3-6 9.3S4 12.4 4 8.2a6 6 0 1 1 12 0Z" /><circle cx="10" cy="8" r="2" /></>,
  }
  return <svg className="cv-contact-icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[type]}</svg>
}

export default function ResumePreview({ cv, template, accent, language }) {
  const selected = templates.find((item) => item.id === template) || templates[1]
  const t = messages[language]
  const experience = cv.experience.filter((item) => item.role || item.company)
  const education = cv.education.filter((item) => item.qual || item.school)
  const skills = listItems(cv.skills)
  const languages = listItems(cv.languages)
  const contacts = [[cv.phone, 'phone'], [cv.email, 'email'], [cv.location, 'location']].filter(([value]) => value)

  return <article className={`cv-page ${selected.className}`} lang={language} style={{ '--cv-accent': accent || selected.color }}>
    <header className={`cv-header${cv.photo ? ' has-photo' : ''}`}>
      <div className="cv-header-copy"><h1>{cv.name || t.yourName}</h1>{cv.title && <div className="cv-role">{cv.title}</div>}
        <div className="cv-contact">{contacts.map(([item, type]) => <span className="cv-contact-item" key={`${type}:${item}`}><ContactIcon type={type} />{item}</span>)}</div>
      </div>
      {cv.photo && <img className="cv-photo" src={cv.photo} alt={t.cvPhotoAlt} />}
    </header>
    {cv.summary && <ResumeSection title={t.cvProfile}><p>{cv.summary}</p></ResumeSection>}
    {experience.length > 0 && <ResumeSection title={t.cvExperience}>{experience.map((item, i) => <div className="cv-entry" key={i}><div className="cv-entry-top"><strong>{item.role}</strong><span>{[item.start, item.end].filter(Boolean).join(' \u2013 ')}</span></div>{item.company && <div className="cv-org">{item.company}</div>}{bulletItems(item.details).length > 0 && <ul>{bulletItems(item.details).map((line, j) => <li key={j}>{line}</li>)}</ul>}</div>)}</ResumeSection>}
    {education.length > 0 && <ResumeSection title={t.cvEducation}>{education.map((item, i) => <div className="cv-entry" key={i}><div className="cv-entry-top"><strong>{item.qual}</strong><span>{item.year}</span></div>{item.school && <div className="cv-org">{item.school}</div>}</div>)}</ResumeSection>}
    {skills.length > 0 && <ResumeSection title={t.cvSkills}><ul className="cv-skills">{skills.map((skill) => <li key={skill}>{skill}</li>)}</ul></ResumeSection>}
    {languages.length > 0 && <ResumeSection title={t.cvLanguages}><p>{languages.join(' · ')}</p></ResumeSection>}
  </article>
}
