import { useEffect, useState } from 'react'
import Icon from './Icon'

const buildPhrases = ['web experiences.', 'mobile applications.', 'intelligent systems.']

function RotatingBuildLine() {
  const [phraseIndex, setPhraseIndex] = useState(0)

  useEffect(() => {
    const interval = window.setInterval(() => setPhraseIndex((current) => (current + 1) % buildPhrases.length), 3300)

    return () => window.clearInterval(interval)
  }, [])

  return (
    <p className="home-statement">
      <span className="sr-only">I build web experiences, mobile applications, and intelligent systems.</span>
      <span aria-hidden="true">
        <span className="home-build-label">I build </span>
        <span className="home-role-window"><span className="home-statement-word" key={phraseIndex}>{buildPhrases[phraseIndex]}</span></span>
      </span>
    </p>
  )
}

export default function Hero() {
  return (
    <section id="home" className="hero home-hero" aria-labelledby="hero-title">
      <div className="home-atmosphere" aria-hidden="true" />
      <div className="home-shell">
        <div className="home-topline">
          <p className="home-motto">Code with curiosity. Build with purpose.</p>
          <a className="home-availability" href="#contact"><span aria-hidden="true" />Open to internships</a>
        </div>

        <div className="home-intro">
          <p className="home-greeting">Hi there, I’m</p>
          <div className="home-name-row">
            <h1 id="hero-title" className="home-title" aria-label="Amshika Nadesabavantham">
              {'AMSHIKA'.split('').map((letter, index) => <span className="home-letter-mask" key={index} aria-hidden="true"><span style={{ '--i': index }}>{letter}</span></span>)}
              <span className="home-name-dot" aria-hidden="true">.</span><span className="sr-only"> Nadesabavantham</span>
            </h1>
            <div className="home-profile-stage">
              <span className="profile-orbit profile-orbit-one" aria-hidden="true" />
              <span className="profile-orbit profile-orbit-two" aria-hidden="true" />
              <span className="profile-glow-dot profile-glow-dot-one" aria-hidden="true" />
              <span className="profile-glow-dot profile-glow-dot-two" aria-hidden="true" />
              <div className="home-center-portrait">
                <img src={`${import.meta.env.BASE_URL}formal.jpeg`} alt="Amshika Nadesabavantham" width="864" height="1184" fetchPriority="high" />
              </div>
            </div>
          </div>
          <RotatingBuildLine />
          <div className="home-quick-actions">
            <a className="primary-action" href="https://github.com/Amshika02" target="_blank" rel="noreferrer"><Icon name="github" size={18} />GitHub</a>
            <a className="home-cv-download" href={`${import.meta.env.BASE_URL}resume.pdf`} download><Icon name="download" size={18} />Download CV</a>
          </div>
        </div>
      </div>
    </section>
  )
}
