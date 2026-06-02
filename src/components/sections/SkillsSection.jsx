/**
 * SkillsSection — maps skills.js to SkillBadge components with staggered motion.
 */
import { motion } from 'framer-motion'

import { skills } from '../../data/skills.js'
import { SkillBadge } from '../ui/SkillBadge.jsx'
import { useScrollAnimation } from '../../hooks/useScrollAnimation.js'

export function SkillsSection() {
  const { ref, isInView } = useScrollAnimation()

  return (
    <section id="skills" className="skills section" ref={ref}>
      <div className="container">
        <motion.div
          className="section__header"
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
        >
          <p className="section__eyebrow">Skills</p>
          <h2 className="section__title">Tools I use to ship mobile apps</h2>
          <p className="section__subtitle">
            Core stack spans React Native, JavaScript ecosystems, Firebase, and native platform
            awareness for Android and iOS.
          </p>
        </motion.div>

        <motion.div
          className="skills__grid"
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.05, delayChildren: 0.06 },
            },
          }}
        >
          {skills.map((skill) => (
            <motion.div
              key={skill.name}
              variants={{
                hidden: { opacity: 0, y: 16 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
              }}
            >
              <SkillBadge name={skill.name} icon={skill.icon} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
