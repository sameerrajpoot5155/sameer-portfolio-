/**
 * FloatingWhatsApp — fixed round button; opens WhatsApp chat in a new tab / app.
 */
import { motion } from 'framer-motion'
import { FaWhatsapp } from 'react-icons/fa'

import { WHATSAPP_CHAT_URL } from '../../data/contact.js'

export function FloatingWhatsApp() {
  return (
    <motion.a
      className="whatsapp-fab"
      href={WHATSAPP_CHAT_URL}
      target="_blank"
      rel="noreferrer noopener"
      aria-label="Chat on WhatsApp"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.6 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
    >
      <FaWhatsapp aria-hidden="true" />
    </motion.a>
  )
}
