import Icon from './Icon'
import SectionHeading from './SectionHeading'
export default function About() {
  return <section id="about" className="section"><div className="container">
    <SectionHeading label="A little about me" title="Curiosity meets" accent="purpose." description="Learning by doing, building with care, and always asking what comes next." />
    <div className="about-grid">
      <article className="card about-intro"><p className="about-full-name"><span>Amshika</span><strong>Nadesabavanantham</strong></p><div className="icon-box"><Icon name="code" /></div><h3>A problem solver at heart.</h3><p>I’m Amshika, a Computer Science undergraduate with a strong foundation in programming and software development. I enjoy turning ideas into practical applications, working with a team, and learning new technologies along the way.</p><div className="tag-list"><span>Software development</span><span>Problem-solving</span><span>Deep learning</span></div></article>
      <article className="card"><div className="icon-box"><Icon name="book" /></div><h3>My education</h3><p>BSc Hons in Computer Science<br />University of Jaffna<br />Fourth-year undergraduate</p></article>
      <article className="card"><div className="icon-box"><Icon name="pin" /></div><h3>Based in Sri Lanka</h3><p>Trincomalee, Sri Lanka.<br />Open to connecting with teams and collaborators.</p></article>
      <article className="card"><div className="icon-box"><Icon name="cpu" /></div><h3>Beyond the basics</h3><p>Exploring computer vision, deep learning, and IoT through research and hands-on projects.</p></article>
      <article className="card"><div className="icon-box"><Icon name="users" /></div><h3>Better together</h3><p>Growing through teamwork, volunteering, and sharing knowledge with others.</p></article>
      <article className="card about-opportunity"><div><span className="availability">Open to internship opportunities</span><h3>Ready to learn. Ready to contribute.</h3><p>Seeking a Software Engineering Internship to put my skills into practice.</p></div><a href="#contact" className="secondary-action">Get in touch</a></article>
    </div>
  </div></section>
}
