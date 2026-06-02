/**
 * ProfileLightboxContext — opens full-screen profile photo (hero / navbar).
 */
import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { FiX } from 'react-icons/fi'

import profilePhoto from '../assets/profile.png'

const ProfileLightboxContext = createContext(null)

export function ProfileLightboxProvider({ children }) {
  const [open, setOpen] = useState(false)

  const openLightbox = useCallback(() => setOpen(true), [])
  const closeLightbox = useCallback(() => setOpen(false), [])

  useEffect(() => {
    if (!open) return

    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox()
    }

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = prevOverflow
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open, closeLightbox])

  return (
    <ProfileLightboxContext.Provider value={{ openLightbox }}>
      {children}
      {createPortal(
        <AnimatePresence>
          {open ? (
            <motion.div
              className="lightbox"
              role="dialog"
              aria-modal="true"
              aria-label="Profile photo"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={closeLightbox}
            >
              <button
                type="button"
                className="lightbox__close"
                onClick={closeLightbox}
                aria-label="Close"
              >
                <FiX aria-hidden="true" />
              </button>
              <motion.div
                className="lightbox__frame"
                initial={{ scale: 0.92, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.92, opacity: 0 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={profilePhoto}
                  alt="Sameer Ali — React Native developer"
                  className="lightbox__img"
                />
              </motion.div>
            </motion.div>
          ) : null}
        </AnimatePresence>,
        document.body
      )}
    </ProfileLightboxContext.Provider>
  )
}

export function useProfileLightbox() {
  const ctx = useContext(ProfileLightboxContext)
  if (!ctx) {
    throw new Error('useProfileLightbox must be used within ProfileLightboxProvider')
  }
  return ctx
}
