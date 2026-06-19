import { motion } from 'framer-motion'
import { PROJECTS } from '../data/projects'
import './Projects.css'

function ProjectCard({ project, index }) {
  return (
    <motion.a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`pcard ${project.featured ? 'pcard--featured' : ''}`}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
    >
      <div className="pcard__top">
        <span className="pcard__icon">{project.featured ? '★' : '▸'}</span>
        <span className="pcard__name">{project.displayName}</span>
        <span className="pcard__arrow" aria-hidden="true">↗</span>
      </div>
      <p className="pcard__desc">{project.description}</p>
      <div className="pcard__tags">
        {project.tech.map((t) => (
          <span className="pcard__tag" key={t}>{t}</span>
        ))}
      </div>
    </motion.a>
  )
}

export default function Projects() {
  return (
    <section id="projects">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <div className="eyebrow">ls -la projects/</div>
          <h2 className="section-title">
            Projects <span className="path">// {PROJECTS.length} repositories</span>
          </h2>
        </motion.div>

        <div className="pcard__grid">
          {PROJECTS.map((p, i) => (
            <ProjectCard project={p} index={i} key={p.name} />
          ))}
        </div>

        <motion.div
          className="projects__note"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <span className="mono">#</span> A few other web projects (React / JS / HTML-CSS) were
          built for clients and stay private. Everything above is public.
        </motion.div>

        <motion.div
          className="projects__cta"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <a href="https://github.com/Anso-Mian" target="_blank" rel="noopener noreferrer" className="btn btn--ghost">
            <span className="mono">github.com/Anso-Mian →</span>
          </a>
        </motion.div>
      </div>
    </section>
  )
}
