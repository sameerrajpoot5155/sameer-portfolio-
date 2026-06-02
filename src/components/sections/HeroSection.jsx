/**
 * HeroSection — introduction, CTA buttons, and AnimatedText typing line for roles.
 */
import { motion } from 'framer-motion'
import { FiArrowDown, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'

import profilePhoto from '../../assets/profile.png'
import { useProfileLightbox } from '../../context/ProfileLightboxContext.jsx'
import { AnimatedText } from '../ui/AnimatedText.jsx'

const TYPED_ROLES = [
  'Mobile App Developer',
  'React Native Developer',
  'Mobile App Developer | React Native Developer',
]

const EMAIL = 'sameerrajpoot5155@gmail.com'
const GITHUB = 'https://github.com/sameerrajpoot5155'
const LINKEDIN = 'https://www.linkedin.com/in/sameer-ali-819839252'

export function HeroSection() {
  const { openLightbox } = useProfileLightbox()

  return (
    <section id="home" className="hero section">
      <div className="hero__bg" aria-hidden="true" />
      <div className="container hero__grid">
        <motion.div
          className="hero__content"
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="hero__eyebrow">Lahore, Pakistan</p>
          <h1 className="hero__title">
            Hi, I&apos;m <span className="text-gradient">Sameer Ali</span>
          </h1>
          <p className="hero__role">
            <AnimatedText strings={TYPED_ROLES} />
          </p>
          <p className="hero__lead">
            I build performant cross-platform mobile experiences with React Native, Firebase, and
            thoughtful product polish.
          </p>
          <div className="hero__actions">
            <a className="btn btn--primary" href="#projects">
              View work
            </a>
            <a className="btn btn--ghost" href="#contact">
              Contact me
            </a>
          </div>
          <div className="hero__social">
            <a href={`mailto:${EMAIL}`} aria-label="Email" className="hero__icon-link">
              <FiMail />
            </a>
            <a
              href={LINKEDIN}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="LinkedIn"
              className="hero__icon-link"
            >
              <FiLinkedin />
            </a>
            <a
              href={GITHUB}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="GitHub"
              className="hero__icon-link"
            >
              <FiGithub />
            </a>
          </div>
        </motion.div>

        <motion.div
          className="hero__panel animate-subtle-glow"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.12 }}
        >
          <motion.div className="hero__panel-inner">
            <motion.button
              type="button"
              className="hero__avatar hero__avatar--clickable"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2 }}
              onClick={openLightbox}
              aria-label="View profile photo"
            >
              <img
                src={profilePhoto}
                alt="Sameer Ali — React Native developer"
                className="hero__avatar-img"
                width={480}
                height={600}
              />
            </motion.button>
            <span className="hero__tag">Open to opportunities</span>
            <a href="#experience" className="hero__scroll">
              <span>Scroll</span>
              <FiArrowDown aria-hidden="true" />
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
