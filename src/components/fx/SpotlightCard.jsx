import { useRef } from 'react'

/**
 * Card whose border and inner glow follow the cursor — the classic
 * "spotlight" hover. Pure CSS variables + one mousemove handler.
 */
export default function SpotlightCard({ children, className = '', featured = false, ...rest }) {
  const ref = useRef(null)

  const onMove = (e) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${e.clientX - r.left}px`)
    el.style.setProperty('--my', `${e.clientY - r.top}px`)
  }

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      className={`spotlight ${featured ? 'spotlight-featured' : ''} ${className}`}
      {...rest}
    >
      {children}
    </div>
  )
}
