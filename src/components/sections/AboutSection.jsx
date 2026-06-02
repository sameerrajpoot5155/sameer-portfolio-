/**
 * AboutSection — short bio and focus areas with scroll-triggered motion.
 */
import { motion } from 'framer-motion'

import { useScrollAnimation } from '../../hooks/useScrollAnimation.js'

export function AboutSection() {
  const { ref, isInView } = useScrollAnimation()

  return (
    <section id="about" className="about section" ref={ref}>
      <div className="container">
        <motion.div
          className="section__header"
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
        >
          <p className="section__eyebrow">About</p>
          <h2 className="section__title">Building apps people reach for every day</h2>
          <p className="section__subtitle">
            I&apos;m Sameer, a mobile developer focused on React Native. I enjoy turning complex
            flows into simple interfaces, wiring reliable data layers, and shipping stable builds
            for iOS and Android.
          </p>
        </motion.div>

        <div className="about__grid">
          {[
            {
              title: 'Product mindset',
              body: 'I collaborate closely on UX, edge cases, and release-ready quality for production apps.',
            },
            {
              title: 'Solid integrations',
              body: 'REST APIs, Firebase services, maps, and notifications — connected with clean state management.',
            },
            {
              title: 'Cross-platform craft',
              body: 'One codebase, two stores: performance, accessibility, and platform conventions where they matter.',
            },
          ].map((card, i) => (
            <motion.article
              key={card.title}
              className="about__card"
              initial={{ opacity: 0, y: 28 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.1 }}
            >
              <h3>{card.title}</h3>
              <p>{card.body}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
