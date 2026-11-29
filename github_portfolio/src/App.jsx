import './App.css'
import './Motion.css'
import './Home.css'
import MotionEffects from './components/MotionEffects'
import Contact from './components/Contact'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Skills from './components/Skills'
import SectionNav from './components/SectionNav'
import Credentials from './components/Credentials'
import Research from './components/Research'
const currentYear = new Date().getFullYear()

export default function App() {
  return <>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <SectionNav />
    <MotionEffects />
    <main id="main-content" tabIndex={-1}><Hero /><About /><Skills /><Projects /><Research /><Credentials /><Contact /></main>
    <footer className="footer"><div className="container footer-layout"><p>© {currentYear} Amshika Nadesabavantham. Learn. Build. Explore.</p><a href="#home">Back to top</a></div></footer>
  </>
}
