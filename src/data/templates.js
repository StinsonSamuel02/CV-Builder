export const templates = [
  { id: 'namib', name: 'Namib', description: 'Plain and simple', color: '#111827', className: 'cv-namib' },
  { id: 'brandberg', name: 'Brandberg', description: 'Bold header band', color: '#1f4e5a', className: 'cv-brandberg' },
  { id: 'okavango', name: 'Okavango', description: 'Executive, centred', color: '#2f6b3a', className: 'cv-okavango' },
  { id: 'erongo', name: 'Erongo', description: 'Graduates & school leavers', color: '#8c2f39', className: 'cv-erongo' },
  { id: 'classic', name: 'Etosha', description: 'Formal, serif', color: '#222222', className: 'cv-classic' },
]

export const sampleCv = {
  name: 'Ndapewa Shikongo', title: 'Accounts Clerk', phone: '+264 81 234 5678', email: 'ndapewa.s@example.com', location: 'Windhoek, Khomas',
  summary: "Detail-focused accounts clerk with 3 years' experience in creditors, reconciliations and month-end close. Comfortable with Pastel and Excel, and looking to grow into a junior accountant role.",
  experience: [
    { role: 'Accounts Clerk', company: 'Kalahari Wholesalers (Pty) Ltd', start: 'Feb 2023', end: 'Present', details: 'Process 300+ supplier invoices per month on Pastel\nPrepare weekly bank and creditor reconciliations\nCut month-end close time by 2 days by cleaning up the supplier master file' },
    { role: 'Finance Intern', company: 'City of Windhoek', start: 'Jan 2022', end: 'Dec 2022', details: 'Captured municipal account payments and resolved customer queries\nAssisted with the annual stock count' },
  ],
  education: [
    { qual: 'Bachelor of Accounting', school: 'Namibia University of Science and Technology', year: '2021' },
    { qual: 'NSSCAS', school: 'Windhoek High School', year: '2017' },
  ],
  skills: 'Pastel Partner, Microsoft Excel, Bank reconciliations, Creditors, VAT returns, Customer service',
  languages: 'English, Oshiwambo, Afrikaans',
}

export const blankCv = {
  name: '', title: '', phone: '', email: '', location: '', summary: '',
  experience: [{ role: '', company: '', start: '', end: '', details: '' }],
  education: [{ qual: '', school: '', year: '' }], skills: '', languages: '',
}
