import { useState } from 'react'
import projects from '../data/projects'
import Icon from './Icon'
import SectionHeading from './SectionHeading'
const icons = { Research: 'scan', Mobile: 'phone', Web: 'globe', IoT: 'cpu' }
export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All')
  const filters = ['All', 'Research', 'Mobile', 'Web', 'IoT']
  const visibleProjects = activeFilter === 'All' ? projects : projects.filter((project) => project.category === activeFilter)
  return <section id="projects" className="section"><div className="container">
    <SectionHeading label="Ideas into action" title="Selected" accent="projects." description="A collection of my work across software, research, and connected devices." />
    <div className="project-filters" role="group" aria-label="Filter projects">
      {filters.map((filter) => <button className={activeFilter === filter ? 'is-active' : ''} aria-pressed={activeFilter === filter} key={filter} onClick={() => setActiveFilter(filter)} type="button">{filter}</button>)}
    </div>
    <p className="sr-only" role="status">Showing {visibleProjects.length} {activeFilter === 'All' ? '' : activeFilter} projects.</p>
    <div className="projects-grid">
      {visibleProjects.map((project) => <article className="card project-item" key={project.title}>
        <div className={`project-cover ${project.category.toLowerCase()}`} aria-hidden="true"><Icon name={icons[project.category]} size={80} /><span className="project-cover-label">{project.category}</span></div>
        <div className="project-body"><p className="project-type">{project.type}</p><h3>{project.title}</h3><p className="project-description">{project.description}</p><div className="tag-list">{project.tools.split(' · ').map((tool) => <span key={tool}>{tool}</span>)}</div></div>
      </article>)}
    </div>
    <p className="projects-note"><a className="text-link" href="https://github.com/Amshika02" target="_blank" rel="noreferrer"><Icon name="github" size={19} />Explore my GitHub</a></p>
  </div></section>
}
