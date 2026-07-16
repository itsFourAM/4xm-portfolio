import { useEffect, useRef, useState } from 'react'

const CHARSET = '!<>-_\\/[]{}—=+*^?#01'

/**
 * Renders text that "decrypts" — characters scramble and resolve
 * left-to-right when the element scrolls into view.
 * Falls back to plain text under prefers-reduced-motion.
 */
export default function DecryptText({ text, as: Tag = 'span', className = '', speed = 28, ...rest }) {
  const [display, setDisplay] = useState(text)
  const [done, setDone] = useState(false)
  const ref = useRef(null)
  const raf = useRef(null)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      setDisplay(text)
      setDone(true)
      return
    }

    const el = ref.current
    if (!el) return

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        obs.disconnect()

        let frame = 0
        const total = text.length
        const tick = () => {
          // each character locks in after `speed * index` ms worth of frames
          const locked = Math.floor(frame / 2)
          let out = ''
          for (let i = 0; i < total; i++) {
            if (text[i] === ' ') out += ' '
            else if (i < locked) out += text[i]
            else out += CHARSET[Math.floor(Math.random() * CHARSET.length)]
          }
          setDisplay(out)
          frame++
          if (locked <= total) raf.current = requestAnimationFrame(tick)
          else {
            setDisplay(text)
            setDone(true)
          }
        }
        raf.current = requestAnimationFrame(tick)
      },
      { threshold: 0.4 },
    )
    obs.observe(el)

    return () => {
      obs.disconnect()
      if (raf.current) cancelAnimationFrame(raf.current)
    }
  }, [text, speed])

  return (
    <Tag ref={ref} className={className} aria-label={text} {...rest}>
      <span aria-hidden={!done}>{display}</span>
    </Tag>
  )
}
