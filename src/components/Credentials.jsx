import Icon from './Icon'
import SectionHeading from './SectionHeading'
export default function Credentials() {
  return <section id="experience" className="section"><div className="container">
    <SectionHeading label="Learning & growing" title="Experience &" accent="recognition." description="The people, experiences, and milestones shaping my journey." />
    <div className="credentials-grid">
      <article className="card credential-card"><div className="icon-box"><Icon name="cpu" /></div><span className="eyebrow">Practical experience</span><h3>Practical Assistant — IoT</h3><p>Certificate Course, Department of Computer Science, University of Jaffna.</p></article>
      <article className="card credential-card"><div className="icon-box"><Icon name="users" /></div><span className="eyebrow">Leadership & volunteering</span><h3>Computer Society</h3><p>Batch Representative.</p><p>Operations Team — UoJ Corders V4.0 & V5.0.</p></article>
      <article className="card credential-card achievement-card"><div className="icon-box"><Icon name="trophy" /></div><span className="eyebrow">Academic achievement</span><h3>Dean’s List Awards</h3><p>Recognized for outstanding achievement in BSc degree examinations in Computer Science Level 1 and Level 2.</p></article>
      <article className="card credential-card"><div className="icon-box"><Icon name="book" /></div><span className="eyebrow">Certifications</span><h3>Continuous learning</h3><p>Python for Beginners</p><p>Front End Web Development</p><p>University of Moratuwa — Centre for Open & Distance Learning.</p></article>
    </div>
  </div></section>
}
