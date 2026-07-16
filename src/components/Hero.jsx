import { useEffect, useRef, useState } from 'react'
import { ArrowDown, FileText, Mail } from 'lucide-react'
import { identity, bootSequence } from '../data/content.js'
import DecryptText from './fx/DecryptText.jsx'
import Magnetic from './fx/Magnetic.jsx'
import SignalField from './fx/SignalField.jsx'

/**
 * The hero "boots": each command in bootSequence is typed out, then its
 * output prints. Respects prefers-reduced-motion by rendering instantly.
 */
function Terminal() {
  const reduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const [lines, setLines] = useState([])
  const [typing, setTyping] = useState('')
  const timers = useRef([])

  useEffect(() => {
    if (reduced) {
      const all = []
      bootSequence.forEach((b) => {
        all.push({ type: 'cmd', text: b.cmd })
        b.out.forEach((o) => all.push({ type: 'out', text: o }))
      })
      setLines(all)
      return
    }

    let cancelled = false
    const wait = (ms) =>
      new Promise((res) => {
        const t = setTimeout(res, ms)
        timers.current.push(t)
      })

    async function run() {
      await wait(400)
      for (const block of bootSequence) {
        for (let i = 1; i <= block.cmd.length; i++) {
          if (cancelled) return
          setTyping(block.cmd.slice(0, i))
          await wait(38)
        }
        await wait(180)
        if (cancelled) return
        setTyping('')
        setLines((prev) => [...prev, { type: 'cmd', text: block.cmd }])
        for (const out of block.out) {
          await wait(120)
          if (cancelled) return
          setLines((prev) => [...prev, { type: 'out', text: out }])
        }
        await wait(320)
      }
    }
    run()

    return () => {
      cancelled = true
      timers.current.forEach(clearTimeout)
    }
  }, [reduced])

  const prompt = (
    <>
      <span className="text-signal">{identity.handle}</span>
      <span className="text-mist">@{identity.host}</span>
      <span className="text-fog">:~$</span>{' '}
    </>
  )

  return (
    <div className="card overflow-hidden !bg-ink/80 shadow-[0_0_60px_-20px_rgba(180,92,255,0.25)]">
      <div className="flex items-center gap-2 border-b border-line bg-panel px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-line" />
        <span className="h-2.5 w-2.5 rounded-full bg-line" />
        <span className="h-2.5 w-2.5 rounded-full bg-line" />
        <span className="ml-2 font-mono text-xs text-fog">
          {identity.handle}@{identity.host} — bash
        </span>
      </div>
      <div className="min-h-[16rem] px-4 py-4 font-mono text-[13px] leading-relaxed sm:px-5 sm:text-sm">
        {lines.map((l, i) =>
          l.type === 'cmd' ? (
            <p key={i} className="text-paper">
              {prompt}
              {l.text}
            </p>
          ) : (
            <p key={i} className="text-mist">
              {l.text}
            </p>
          ),
        )}
        <p className="text-paper">
          {prompt}
          {typing}
          <span className="cursor-blink text-signal">▍</span>
        </p>
      </div>
    </div>
  )
}

export default function Hero() {
  return (
    <section id="top" className="relative">
      {/* particle constellation lives behind the whole hero */}
      <SignalField />
      <div className="grid items-center gap-12 pb-24 pt-32 lg:grid-cols-2 lg:pt-40">
        <div>
          <p className="font-mono text-sm text-signal">{identity.domain}</p>
          <DecryptText
            as="h1"
            text={identity.name}
            className="mt-3 block font-disp text-4xl font-bold leading-tight text-paper sm:text-5xl"
          />
          <DecryptText
            as="p"
            text={identity.title}
            speed={20}
            className="mt-2 block font-disp text-lg text-signal-soft"
          />
          <p className="mt-5 max-w-lg text-base leading-relaxed text-mist">{identity.tagline}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Magnetic>
              <a href="#projects" className="btn-primary">
                <ArrowDown size={15} /> view projects
              </a>
            </Magnetic>
            <Magnetic>
              <a href={identity.resumePdf} className="btn-ghost">
                <FileText size={15} /> view resume
              </a>
            </Magnetic>
            <Magnetic>
              <a href="#contact" className="btn-ghost">
                <Mail size={15} /> contact
              </a>
            </Magnetic>
          </div>
        </div>
        <Terminal />
      </div>
    </section>
  )
}
