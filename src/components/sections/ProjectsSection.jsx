/**
 * ProjectsSection — responsive grid of ProjectCard components from data/projects.js.
 */
import { motion } from 'framer-motion'

import { projects } from '../../data/projects.js'
import { ProjectCard } from '../ui/ProjectCard.jsx'
import { useScrollAnimation } from '../../hooks/useScrollAnimation.js'

export function ProjectsSection() {
  const { ref, isInView } = useScrollAnimation()

  return (
    <section id="projects" className="projects section" ref={ref}>
      <div className="container">
        <motion.div
          className="section__header"
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
        >
          <p className="section__eyebrow">Projects</p>
          <h2 className="section__title">Selected work</h2>
          <p className="section__subtitle">
            Placeholder summaries for now — swap in real case studies, screenshots, and links when
            you are ready.
          </p>
        </motion.div>

        <div className="projects__grid">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
