import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { identity, nav } from '../data/content.js'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  // Scroll spy: highlight the nav link for the section currently in view.
  useEffect(() => {
    const sections = nav
      .map((n) => document.querySelector(n.href))
      .filter(Boolean)
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(`#${e.target.id}`)
        }
      },
      { rootMargin: '-40% 0px -55% 0px' },
    )
    sections.forEach((s) => obs.observe(s))
    return () => obs.disconnect()
  }, [])

  const linkClass = (href) =>
    `font-mono text-sm transition-colors hover:text-signal ${
      active === href ? 'text-signal' : 'text-mist'
    }`

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-ink/85 backdrop-blur">
      <div className="mx-auto flex max-w-site items-center justify-between px-5 py-3 sm:px-8">
        <a href="#top" className="font-mono text-sm text-paper">
          <span className="text-signal">{identity.handle}</span>@{identity.host}
          <span className="text-fog">:~$</span>
          <span className="cursor-blink text-signal">_</span>
        </a>

        {/* Desktop links */}
        <nav className="hidden items-center gap-6 md:flex">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className={linkClass(item.href)}>
              {active === item.href ? '>' : './'}
              {item.label}
            </a>
          ))}
          <a href={identity.resumePdf} className="btn-primary !py-1.5 text-xs">
            resume.pdf
          </a>
        </nav>

        {/* Mobile toggle */}
        <button
          className="text-mist md:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav className="border-t border-line bg-panel px-5 py-4 md:hidden">
          <ul className="flex flex-col gap-3">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} onClick={() => setOpen(false)} className={linkClass(item.href)}>
                  ./{item.label}
                </a>
              </li>
            ))}
            <li>
              <a href={identity.resumePdf} className="font-mono text-sm text-signal">
                resume.pdf
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  )
}
