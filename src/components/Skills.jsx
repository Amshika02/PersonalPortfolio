import Icon from './Icon'
import SectionHeading from './SectionHeading'
const skills = [
  { name: 'Python', category: 'Languages', icon: 'python/python-original.svg' },
  { name: 'Java', category: 'Languages', icon: 'java/java-original.svg' },
  { name: 'JavaScript', category: 'Languages', icon: 'javascript/javascript-original.svg' },
  { name: 'TypeScript', category: 'Languages', icon: 'typescript/typescript-original.svg' },
  { name: 'PHP', category: 'Languages', icon: 'php/php-original.svg' },
  { name: 'Dart', category: 'Languages', icon: 'dart/dart-original.svg' },
  { name: 'HTML', category: 'Frontend', icon: 'html5/html5-original.svg' },
  { name: 'CSS', category: 'Frontend', icon: 'css3/css3-original.svg' },
  { name: 'React', category: 'Frontend', icon: 'react/react-original.svg' },
  { name: 'Flutter', category: 'Frontend', icon: 'flutter/flutter-original.svg' },
  { name: 'Node.js', category: 'Backend', icon: 'nodejs/nodejs-original.svg' },
  { name: 'Laravel', category: 'Backend', icon: 'laravel/laravel-original.svg' },
  { name: 'NestJS', category: 'Backend', icon: 'nestjs/nestjs-original.svg' },
  { name: 'MySQL', category: 'Databases', icon: 'mysql/mysql-original.svg' },
  { name: 'PostgreSQL', category: 'Databases', icon: 'postgresql/postgresql-original.svg' },
  { name: 'MongoDB', category: 'Databases', icon: 'mongodb/mongodb-original.svg' },
  { name: 'SQLite', category: 'Databases', icon: 'sqlite/sqlite-original.svg' },
  { name: 'Git', category: 'Tools', icon: 'git/git-original.svg' },
  { name: 'GitHub', category: 'Tools', icon: 'github/github-original.svg' },
  { name: 'VS Code', category: 'Tools', icon: 'vscode/vscode-original.svg' },
  { name: 'Postman', category: 'Tools', icon: 'postman/postman-original.svg' },
  { name: 'Linux', category: 'Tools', icon: 'linux/linux-original.svg' },
]

const categories = ['Languages', 'Frontend', 'Backend', 'Databases', 'Tools', 'Research']
const icons = { Languages: 'code', Frontend: 'globe', Backend: 'terminal', Databases: 'database', Tools: 'cpu', Research: 'scan' }
const researchSkills = [{ name: 'YOLOv8' }, { name: 'PyTorch' }, { name: 'OpenCV' }, { name: 'Deep Learning' }]
export default function Skills() {
  return <section id="skills" className="section"><div className="container">
    <SectionHeading label="My technical toolkit" title="Technologies I" accent="work with." description="The languages, frameworks, and tools I use to bring ideas to life." />
    <div className="tech-ribbon" aria-label="Featured technologies">{['Python', 'React', 'JavaScript', 'Flutter', 'Node.js', 'Git'].map((name) => <span key={name}>{name}</span>)}</div>
    <div className="skills-grid">{categories.map((category) => <article className="card skill-card" key={category}><div className="icon-box"><Icon name={icons[category]} /></div><h3>{category === 'Research' ? 'AI & research' : category}</h3><div className="skill-items">{(category === 'Research' ? researchSkills : skills.filter((skill) => skill.category === category)).map((skill) => <span className="skill-tag" key={skill.name}>{skill.icon && <img src={`https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${skill.icon}`} alt="" loading="lazy" onError={(event) => { event.currentTarget.style.display = 'none' }} />}{skill.name}</span>)}</div></article>)}</div>
    <p className="skills-note">Always learning. Always building.</p>
  </div></section>
}
