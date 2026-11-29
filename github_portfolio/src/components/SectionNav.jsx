import { useEffect, useRef, useState } from 'react'
import Icon from './Icon'
const sections = [['Home', 'home'], ['About', 'about'], ['Skills', 'skills'], ['Projects', 'projects'], ['Research', 'research'], ['Experience', 'experience'], ['Contact', 'contact']]

export default function SectionNav() {
  const [progress, setProgress] = useState(0)
  const [activeSection, setActiveSection] = useState('home')
  const [open, setOpen] = useState(false)
  const nav = useRef(null), menuButton = useRef(null)
  useEffect(() => {
    let frame = 0
    const update = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight
      setProgress(height > 0 ? Math.max(0, Math.min(1, window.scrollY / height)) : 0)
      const current = sections.filter(([, id]) => document.getElementById(id)?.getBoundingClientRect().top <= 170).at(-1)
      setActiveSection(window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 5 ? 'contact' : current?.[1] || 'home')
    }
    const schedule = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(update) }
    const closeOutside = (event) => { if (!nav.current?.contains(event.target)) setOpen(false) }
    const closeEscape = (event) => { if (event.key === 'Escape') { setOpen(false); if (nav.current?.contains(document.activeElement)) menuButton.current?.focus() } }
    const resize = () => { if (window.innerWidth > 800) setOpen(false); schedule() }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', resize)
    document.addEventListener('pointerdown', closeOutside)
    document.addEventListener('keydown', closeEscape)
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', schedule); window.removeEventListener('resize', resize); document.removeEventListener('pointerdown', closeOutside); document.removeEventListener('keydown', closeEscape) }
  }, [])
  return <>
    <nav className="section-nav" aria-label="Main navigation" ref={nav}>

      <a className="nav-brand" href="#home" aria-label="Amshika, home" onClick={() => setOpen(false)}>amshika<span aria-hidden="true">•</span></a>
      <div id="section-links" className={`section-links${open ? ' is-open' : ''}`}>
        {sections.map(([label, id]) => <a className={activeSection === id ? 'is-active' : ''} aria-current={activeSection === id ? 'location' : undefined} key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>)}
      </div>
      <a className="nav-contact" href="#contact" onClick={() => setOpen(false)}>Let’s talk</a>
      <button ref={menuButton} className="menu-button" type="button" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="section-links" onClick={() => setOpen(!open)}><Icon name={open ? 'close' : 'menu'} /></button>
      <div className="scroll-track" role="progressbar" aria-label="Page scroll progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress * 100)}><span style={{ transform: `scaleX(${progress})` }} /></div>
    </nav>
  </>
}
