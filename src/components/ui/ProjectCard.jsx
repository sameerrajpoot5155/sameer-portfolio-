/**
 * ProjectCard — project summary with tech tags; hover uses Framer Motion scale + glow.
 */
import { motion } from 'framer-motion'
import { FiExternalLink, FiGithub } from 'react-icons/fi'

export function ProjectCard({ project, index = 0 }) {
  const { title, description, tech, links } = project

  return (
    <motion.article
      className="project-card"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10%' }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{
        scale: 1.03,
        boxShadow:
          '0 0 0 1px rgba(0, 191, 255, 0.35), 0 0 32px rgba(0, 191, 255, 0.2), 0 0 48px rgba(57, 255, 20, 0.12)',
      }}
    >
      <div className="project-card__glow" aria-hidden="true" />
      <h3 className="project-card__title">{title}</h3>
      <p className="project-card__desc">{description}</p>
      <ul className="project-card__tech">
        {tech.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
      <div className="project-card__actions">
        <a
          className="project-card__link"
          href={links.live}
          target="_blank"
          rel="noreferrer noopener"
        >
          <FiExternalLink aria-hidden="true" /> Demo
        </a>
        <a
          className="project-card__link project-card__link--secondary"
          href={links.repo}
          target="_blank"
          rel="noreferrer noopener"
        >
          <FiGithub aria-hidden="true" /> Code
        </a>
      </div>
    </motion.article>
  )
}
