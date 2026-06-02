/**
 * AnimatedText — hero typing effect with blinking cursor for role / headline strings.
 */
import { useEffect, useState } from 'react'

const TYPING_SPEED_MS = 55
const ERASE_SPEED_MS = 35
const HOLD_AFTER_TYPE_MS = 2200
const HOLD_AFTER_ERASE_MS = 400

export function AnimatedText({ strings, className = '' }) {
  const [lineIndex, setLineIndex] = useState(0)
  const [display, setDisplay] = useState('')
  const [phase, setPhase] = useState('typing')

  useEffect(() => {
    const full = strings[lineIndex] ?? ''
    let timeoutId

    if (phase === 'typing') {
      if (display.length < full.length) {
        timeoutId = setTimeout(() => {
          setDisplay(full.slice(0, display.length + 1))
        }, TYPING_SPEED_MS)
      } else {
        timeoutId = setTimeout(() => setPhase('holding'), HOLD_AFTER_TYPE_MS)
      }
    } else if (phase === 'holding') {
      timeoutId = setTimeout(() => setPhase('erasing'), 50)
    } else if (phase === 'erasing') {
      if (display.length > 0) {
        timeoutId = setTimeout(() => {
          setDisplay((prev) => prev.slice(0, -1))
        }, ERASE_SPEED_MS)
      } else {
        timeoutId = setTimeout(() => {
          setLineIndex((i) => (i + 1) % strings.length)
          setPhase('typing')
        }, HOLD_AFTER_ERASE_MS)
      }
    }

    return () => clearTimeout(timeoutId)
  }, [display, lineIndex, phase, strings])

  return (
    <span className={`animated-text ${className}`.trim()}>
      <span className="animated-text__content">{display}</span>
      <span className="animated-text__cursor animate-cursor" aria-hidden="true">
        |
      </span>
    </span>
  )
}
