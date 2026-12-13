export const templates = [
  { id: 'namib', color: '#111827', className: 'cv-namib' },
  { id: 'brandberg', color: '#1f4e5a', className: 'cv-brandberg' },
  { id: 'okavango', color: '#2f6b3a', className: 'cv-okavango' },
  { id: 'erongo', color: '#8c2f39', className: 'cv-erongo' },
  { id: 'classic', color: '#222222', className: 'cv-classic' },
]

export const sampleCv = {
  en: {
    name: 'Emily Carter', title: 'Product Designer', phone: '+1 (503) 555-0148', email: 'emily.carter@example.com', location: 'Portland, Oregon',
    summary: 'Product designer with 5 years of experience turning customer research into clear, useful digital products. Skilled in prototyping, design systems and close collaboration with engineering teams.',
    experience: [
      { role: 'Senior Product Designer', company: 'Northstar Studio', start: 'Mar 2023', end: 'Present', details: 'Redesigned onboarding, increasing successful sign-ups by 24%\nBuilt a shared component library used across three product teams\nPartnered with researchers to run customer interviews and usability studies' },
      { role: 'Product Designer', company: 'Brightside Software', start: 'Jun 2020', end: 'Feb 2023', details: 'Designed responsive workflows for a SaaS platform serving 40,000 customers\nWorked with product managers and engineers from discovery through launch' },
    ],
    education: [
      { qual: 'BFA, Interaction Design', school: 'Portland State University', year: '2020' },
      { qual: 'UX Design Certificate', school: 'General Assembly', year: '2019' },
    ],
    skills: 'Figma, User research, Prototyping, Design systems, Accessibility, HTML & CSS',
    languages: 'English, Spanish',
  },
  es: {
    name: 'Emily Carter', title: 'Diseñadora de producto', phone: '+1 (503) 555-0148', email: 'emily.carter@example.com', location: 'Portland, Oregón',
    summary: 'Diseñadora de producto con 5 años de experiencia transformando la investigación de usuarios en productos digitales claros y útiles. Especializada en prototipado, sistemas de diseño y colaboración con equipos de desarrollo.',
    experience: [
      { role: 'Diseñadora sénior de producto', company: 'Northstar Studio', start: 'Mar 2023', end: 'Actualidad', details: 'Rediseñé el proceso de bienvenida y aumenté un 24 % los registros completados\nCreé una biblioteca de componentes compartida por tres equipos de producto\nRealicé entrevistas y pruebas de usabilidad junto al equipo de investigación' },
      { role: 'Diseñadora de producto', company: 'Brightside Software', start: 'Jun 2020', end: 'Feb 2023', details: 'Diseñé flujos adaptables para una plataforma SaaS con 40.000 clientes\nColaboré con producto y desarrollo desde la investigación hasta el lanzamiento' },
    ],
    education: [
      { qual: 'Grado en Diseño de Interacción', school: 'Portland State University', year: '2020' },
      { qual: 'Certificado en Diseño UX', school: 'General Assembly', year: '2019' },
    ],
    skills: 'Figma, Investigación de usuarios, Prototipado, Sistemas de diseño, Accesibilidad, HTML y CSS',
    languages: 'Inglés, español',
  },
}

export function getSampleCv(language) { return structuredClone(sampleCv[language] || sampleCv.en) }

export const blankCv = {
  name: '', title: '', phone: '', email: '', location: '', summary: '', photo: '',
  experience: [{ role: '', company: '', start: '', end: '', details: '' }],
  education: [{ qual: '', school: '', year: '' }], skills: '', languages: '',
}
