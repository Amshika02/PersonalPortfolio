import { useEffect, useRef, useState } from 'react'
import Icon from './Icon'
import SectionHeading from './SectionHeading'
const email = 'amshika002@gmail.com'
const contacts = [
  { name: 'Email', icon: 'mail', description: 'Send me a message', href: `mailto:${email}` },
  { name: 'GitHub', icon: 'github', description: 'Explore my repositories', href: 'https://github.com/Amshika02' },
  { name: 'LinkedIn', icon: 'linkedin', description: 'Let’s connect professionally', href: 'https://www.linkedin.com/in/amshika-nadesabavanantham-4a8085344' },
]
export default function Contact() {
  const [status, setStatus] = useState('')
  const timer = useRef(null)
  useEffect(() => () => clearTimeout(timer.current), [])
  const copyEmail = async () => {
    clearTimeout(timer.current)
    try { await navigator.clipboard.writeText(email); setStatus('Email address copied.'); timer.current = setTimeout(() => setStatus(''), 2500) }
    catch { setStatus('Please select and copy the email address manually.') }
  }
  return <section id="contact" className="section"><div className="container">
    <SectionHeading label="Get in touch" title="Let’s work" accent="together." description="Have an opportunity, a project, or an idea? I’d love to hear from you." />
    <div className="contact-grid">{contacts.map((contact) => <a key={contact.name} className="card contact-card" href={contact.href} target={contact.name === 'Email' ? undefined : '_blank'} rel={contact.name === 'Email' ? undefined : 'noreferrer'}><div className="icon-box"><Icon name={contact.icon} size={26} /></div><h3>{contact.name}</h3><p>{contact.description}</p></a>)}</div>
    <div className="email-copy"><Icon name="mail" size={20} /><a href={`mailto:${email}`}>{email}</a><button type="button" onClick={copyEmail} aria-label="Copy email address"><Icon name={status === 'Email address copied.' ? 'check' : 'copy'} size={16} />{status === 'Email address copied.' ? 'Copied!' : 'Copy'}</button></div>
    <p className="copy-status" role="status">{status}</p>
    <p className="contact-location"><Icon name="pin" size={18} />Trincomalee, Sri Lanka</p><p className="contact-phone"><a href="tel:+94761718756">+94 76 171 8756</a></p>
    <div className="card cv-card"><div className="icon-box"><Icon name="file" size={27} /></div><h3>A closer look at my experience.</h3><p>Explore my education, technical skills, and academic projects.</p><span className="availability contact-availability">Open to Software Engineering Internships</span><div className="hero-actions"><a className="primary-action" href={`${import.meta.env.BASE_URL}resume.pdf`} target="_blank" rel="noreferrer"><Icon name="file" size={18} />View CV</a><a className="secondary-action" href={`${import.meta.env.BASE_URL}resume.pdf`} download="Amshika_Nadesabavantham_CV.pdf"><Icon name="download" size={18} />Download CV</a></div></div>
  </div></section>
}

