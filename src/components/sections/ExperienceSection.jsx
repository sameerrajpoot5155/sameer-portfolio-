/**
 * ExperienceSection — vertical timeline fed by src/data/experience.js.
 */
import { motion } from 'framer-motion'

import { experience } from '../../data/experience.js'
import { useScrollAnimation } from '../../hooks/useScrollAnimation.js'

export function ExperienceSection() {
  const { ref, isInView } = useScrollAnimation()

  return (
    <section id="experience" className="experience section" ref={ref}>
      <div className="container">
        <motion.div
          className="section__header"
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
        >
          <p className="section__eyebrow">Experience</p>
          <h2 className="section__title">Where I&apos;ve shipped mobile work</h2>
          <p className="section__subtitle">
            Full-time and internship roles building React Native apps at 724.ONE.
          </p>
        </motion.div>

        <ol className="timeline">
          {experience.map((job, index) => (
            <motion.li
              key={job.id}
              className="timeline__item"
              initial={{ opacity: 0, x: index % 2 === 0 ? -28 : 28 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.12 + index * 0.12 }}
            >
              <div className="timeline__marker" aria-hidden="true" />
              <div className="timeline__card">
                <div className="timeline__meta">
                  <span className="timeline__dates">
                    {job.start} – {job.end}
                  </span>
                  <span className="timeline__type">{job.type}</span>
                </div>
                <h3 className="timeline__title">{job.title}</h3>
                <p className="timeline__company">
                  {job.company}
                  <span className="timeline__dot"> · </span>
                  {job.location}
                </p>
                <ul className="timeline__list">
                  {job.highlights.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
