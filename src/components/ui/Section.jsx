import { useEffect, useRef, useState } from 'react'
import { profile } from '../../data/content'

/**
 * A section wrapper that gives every part of the site a consistent header.
 * The eyebrow is a shell prompt (4am@4xm:~$ <command>) instead of a generic
 * "01 / 02" number — it reads as this person's actual filesystem.
 *
 * Props:
 *   id       – anchor id used by the navbar
 *   command  – the "typed command" shown after the prompt, e.g. `cat about.md`
 *   title    – the human-readable section heading
 *   children – section body
 */
export default function Section({ id, command, title, children }) {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)

  // Reveal the heading once when it scrolls into view.
  useEffect(() => {
    const node = ref.current
    if (!node || typeof IntersectionObserver === 'undefined') {
      setShown(true)
      return
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <section id={id} className="scroll-mt-20 py-20 sm:py-24">
      <div className="container-x">
        <header ref={ref} className={shown ? 'animate-fade-up' : 'opacity-0'}>
          <div className="mb-3 font-mono text-sm text-fog">
            <span className="text-signal-dim">4am@{profile.handle}</span>
            <span className="text-fog">:</span>
            <span className="text-mist">~$</span>{' '}
            <span className="text-mist">{command}</span>
          </div>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-paper sm:text-4xl">
            {title}
          </h2>
          <div className="mt-5 h-px w-full bg-gradient-to-r from-line via-line to-transparent" />
        </header>

        <div className="mt-10">{children}</div>
      </div>
    </section>
  )
}
