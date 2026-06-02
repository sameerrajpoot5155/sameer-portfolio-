/**
 * useScrollAnimation — pairs a ref with Framer Motion's useInView for scroll-triggered reveals.
 * Default: animate once when the block enters the viewport (good for fade/slide sections).
 */
import { useRef } from 'react'
import { useInView } from 'framer-motion'

export function useScrollAnimation(options = {}) {
  const ref = useRef(null)
  const isInView = useInView(ref, {
    once: true,
    margin: '-12% 0px -12% 0px',
    amount: 0.2,
    ...options,
  })

  return { ref, isInView }
}
