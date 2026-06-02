/**
 * ContactSection — mailto CTA, LinkedIn button, and quick facts with motion on scroll.
 */
import { motion } from 'framer-motion'
import { FaWhatsapp } from 'react-icons/fa'
import { FiGithub, FiLinkedin, FiMail, FiMapPin, FiPhone } from 'react-icons/fi'

import {
  CONTACT_PHONE_DISPLAY,
  CONTACT_TEL_HREF,
  WHATSAPP_CHAT_URL,
} from '../../data/contact.js'
import { useScrollAnimation } from '../../hooks/useScrollAnimation.js'

const EMAIL = 'sameerrajpoot5155@gmail.com'
const GITHUB = 'https://github.com/sameerrajpoot5155'
const LINKEDIN = 'https://www.linkedin.com/in/sameer-ali-819839252'

export function ContactSection() {
  const { ref, isInView } = useScrollAnimation()

  return (
    <section id="contact" className="contact section" ref={ref}>
      <div className="container">
        <motion.div
          className="section__header"
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
        >
          <p className="section__eyebrow">Contact</p>
          <h2 className="section__title">Let&apos;s build something great</h2>
          <p className="section__subtitle">
            Reach out for freelance, full-time roles, or React Native collaborations. I typically
            reply within one business day.
          </p>
        </motion.div>

        <motion.div
          className="contact__card"
          initial={{ opacity: 0, y: 28 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: 0.08 }}
        >
          <div className="contact__row">
            <FiMapPin className="contact__icon" aria-hidden="true" />
            <div>
              <h3>Location</h3>
              <p>Lahore, Pakistan</p>
            </div>
          </div>
          <div className="contact__row">
            <FiMail className="contact__icon" aria-hidden="true" />
            <div>
              <h3>Email</h3>
              <p>
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              </p>
            </div>
          </div>
          <div className="contact__row">
            <FiPhone className="contact__icon" aria-hidden="true" />
            <div>
              <h3>Phone</h3>
              <p>
                <a href={CONTACT_TEL_HREF}>{CONTACT_PHONE_DISPLAY}</a>
              </p>
            </div>
          </div>

          <div className="contact__actions">
            <a className="btn btn--primary" href={`mailto:${EMAIL}`}>
              <FiMail aria-hidden="true" /> Email me
            </a>
            <a
              className="btn btn--whatsapp"
              href={WHATSAPP_CHAT_URL}
              target="_blank"
              rel="noreferrer noopener"
            >
              <FaWhatsapp aria-hidden="true" /> WhatsApp
            </a>
            <a
              className="btn btn--ghost"
              href={LINKEDIN}
              target="_blank"
              rel="noreferrer noopener"
            >
              <FiLinkedin aria-hidden="true" /> LinkedIn
            </a>
            <a
              className="btn btn--ghost"
              href={GITHUB}
              target="_blank"
              rel="noreferrer noopener"
            >
              <FiGithub aria-hidden="true" /> GitHub
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
