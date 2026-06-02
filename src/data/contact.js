/**
 * Shared contact details (phone, WhatsApp) used across sections and the floating action button.
 * Phone is stored in international E.164 form for tel:/wa.me links.
 */
export const CONTACT_PHONE_LOCAL = '03259865528'

/** E.164 without plus — Pakistan (+92), drop leading 0 from local mobile. */
export const CONTACT_PHONE_E164 = '923259865528'

/** Shown in the UI (same digits as your local number). */
export const CONTACT_PHONE_DISPLAY = CONTACT_PHONE_LOCAL

/** Opens WhatsApp chat with this number (works on mobile and desktop web). */
export const WHATSAPP_CHAT_URL = `https://wa.me/${CONTACT_PHONE_E164}`

export const CONTACT_TEL_HREF = `tel:+${CONTACT_PHONE_E164}`
