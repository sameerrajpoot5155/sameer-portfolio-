/**
 * Footer — compact closing bar with social links and copyright.
 */
import { FaWhatsapp } from 'react-icons/fa'
import { FiGithub, FiLinkedin, FiMail, FiPhone } from 'react-icons/fi'

import { CONTACT_TEL_HREF, WHATSAPP_CHAT_URL } from '../../data/contact.js'

const EMAIL = 'sameerrajpoot5155@gmail.com'
const GITHUB = 'https://github.com/sameerrajpoot5155'
const LINKEDIN = 'https://www.linkedin.com/in/sameer-ali-819839252'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer__inner container">
        <p className="footer__copy">
          © {year} Sameer Ali. Built with React & Vite.
        </p>
        <div className="footer__links">
          <a href={`mailto:${EMAIL}`} aria-label="Email">
            <FiMail />
          </a>
          <a href={CONTACT_TEL_HREF} aria-label="Phone">
            <FiPhone />
          </a>
          <a
            className="footer__link--whatsapp"
            href={WHATSAPP_CHAT_URL}
            target="_blank"
            rel="noreferrer noopener"
            aria-label="WhatsApp"
          >
            <FaWhatsapp />
          </a>
          <a href={LINKEDIN} target="_blank" rel="noreferrer noopener" aria-label="LinkedIn">
            <FiLinkedin />
          </a>
          <a href={GITHUB} target="_blank" rel="noreferrer noopener" aria-label="GitHub">
            <FiGithub />
          </a>
        </div>
      </div>
    </footer>
  )
}
