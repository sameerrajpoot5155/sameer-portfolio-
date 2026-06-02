/**
 * Navbar — sticky site header with smooth-scroll links and active section highlighting.
 */
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { FiGithub, FiLinkedin, FiMenu, FiX } from 'react-icons/fi'

import profilePhoto from '../../assets/profile.png'
import { useProfileLightbox } from '../../context/ProfileLightboxContext.jsx'

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
]

const GITHUB = 'https://github.com/sameerrajpoot5155'
const LINKEDIN = 'https://www.linkedin.com/in/sameer-ali-819839252'

export function Navbar() {
  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.id)
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => (b.intersectionRatio ?? 0) - (a.intersectionRatio ?? 0))
        if (visible[0]?.target?.id) {
          setActive(visible[0].target.id)
        }
      },
      { rootMargin: '-40% 0px -45% 0px', threshold: [0, 0.1, 0.25, 0.5, 0.75, 1] }
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const closeMenu = () => setOpen(false)
  const { openLightbox } = useProfileLightbox()

  return (
    <motion.header
      className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45 }}
    >
      <div className="navbar__inner container">
        <div className="navbar__brand">
          <button
            type="button"
            className="navbar__brand-mark"
            onClick={openLightbox}
            aria-label="View profile photo"
          >
            <img
              src={profilePhoto}
              alt=""
              className="navbar__brand-avatar"
              width={36}
              height={36}
            />
          </button>
          <a href="#home" className="navbar__brand-text" onClick={closeMenu}>
            Sameer Ali
          </a>
        </div>

        <nav
          id="mobile-nav"
          className={`navbar__nav ${open ? 'navbar__nav--open' : ''}`}
          aria-label="Primary"
        >
          <ul className="navbar__links">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className={`navbar__link ${active === link.id ? 'navbar__link--active' : ''}`}
                  onClick={closeMenu}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="navbar__social">
            <a href={LINKEDIN} target="_blank" rel="noreferrer noopener" aria-label="LinkedIn">
              <FiLinkedin />
            </a>
            <a href={GITHUB} target="_blank" rel="noreferrer noopener" aria-label="GitHub">
              <FiGithub />
            </a>
          </div>
        </nav>

        <button
          type="button"
          className="navbar__toggle"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <FiX /> : <FiMenu />}
          <span className="sr-only">Toggle menu</span>
        </button>
      </div>
    </motion.header>
  )
}
