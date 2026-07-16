import { useRef } from 'react'

/**
 * Wraps a child (usually a button) so it's gently pulled toward
 * the cursor while hovered, springing back on leave.
 */
export default function Magnetic({ children, strength = 0.3 }) {
  const ref = useRef(null)

  const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const onMove = (e) => {
    if (reduced()) return
    const el = ref.current
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left - r.width / 2) * strength
    const y = (e.clientY - r.top - r.height / 2) * strength
    el.style.transform = `translate(${x}px, ${y}px)`
  }

  const onLeave = () => {
    const el = ref.current
    el.style.transform = 'translate(0, 0)'
  }

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="inline-block transition-transform duration-200 ease-out"
    >
      {children}
    </div>
  )
}
