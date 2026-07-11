import { ArrowRight, FileText, Mail } from 'lucide-react'
import { profile, links } from '../data/content'

// The signature element: a small "neofetch"-style terminal that boots on load.
// Each line fades up in sequence so it feels like output being printed.
const termLines = [
  { d: 0, prompt: true, cmd: 'whoami' },
  { d: 1, out: [['', profile.name]] },
  { d: 2, prompt: true, cmd: 'cat ~/.profile' },
  {
    d: 3,
    out: [
      ['role  ', 'homelab builder · self-hoster'],
      ['certs ', 'CompTIA Security+ (SY0-701)'],
      ['focus ', 'network security · infrastructure · local AI'],
      ['host  ', 'Ubuntu · Nginx · Cloudflare Tunnel'],
    ],
  },
  { d: 4, prompt: true, cmd: './portfolio --start', status: true },
]

function TerminalLine({ line }) {
  const style = { animationDelay: `${line.d * 0.35 + 0.3}s` }
  return (
    <div className="animate-fade-up" style={style}>
      {line.prompt && (
        <div className="flex items-center gap-2">
          <span className="text-signal-dim">4am@{profile.handle}</span>
          <span className="text-fog">:~$</span>
          <span className="text-paper">{line.cmd}</span>
        </div>
      )}
      {line.out?.map(([k, v]) => (
        <div key={k + v} className="pl-2 text-mist">
          {k && <span className="text-signal">{k}</span>}
          {k && <span className="text-fog"> : </span>}
          <span>{v}</span>
        </div>
      ))}
      {line.status && (
        <div className="flex items-center gap-2 pl-2 text-mist">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-signal" />
          </span>
          <span>{profile.status}</span>
        </div>
      )}
    </div>
  )
}

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 sm:pt-32">
      {/* Ambient glows: teal signal top-left, faint warm "dawn" lower-right */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(60% 55% at 15% 0%, rgba(53,214,196,0.10), transparent 60%),' +
            'radial-gradient(55% 50% at 95% 100%, rgba(255,138,91,0.07), transparent 60%)',
        }}
      />

      <div className="container-x grid items-center gap-12 pb-20 lg:grid-cols-2 lg:pb-28">
        {/* Left: intro */}
        <div>
          <p className="animate-fade-up font-mono text-sm text-signal">
            <span className="text-fog">$ </span>./welcome
          </p>

          <h1 className="mt-4 animate-fade-up font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl">
            <span className="text-paper">{profile.name}</span>
          </h1>

          <p
            className="mt-4 animate-fade-up font-mono text-lg text-mist"
            style={{ animationDelay: '0.08s' }}
          >
            {profile.roles.map((r, i) => (
              <span key={r}>
                {i > 0 && <span className="text-signal-dim"> · </span>}
                <span className="text-gradient font-medium">{r}</span>
              </span>
            ))}
          </p>

          <p
            className="mt-6 max-w-xl animate-fade-up text-base leading-relaxed text-mist"
            style={{ animationDelay: '0.16s' }}
          >
            {profile.tagline}
          </p>

          {/* CTAs */}
          <div
            className="mt-8 flex animate-fade-up flex-wrap gap-3"
            style={{ animationDelay: '0.24s' }}
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-lg bg-signal px-5 py-3 text-sm font-medium text-ink transition-transform hover:-translate-y-0.5"
            >
              View Projects
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href={links.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-line px-5 py-3 text-sm font-medium text-paper transition-colors hover:border-signal/60 hover:text-signal"
            >
              <FileText size={16} />
              View Resume
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-medium text-mist transition-colors hover:text-paper"
            >
              <Mail size={16} />
              Contact
            </a>
          </div>
        </div>

        {/* Right: terminal signature */}
        <div className="animate-fade-up lg:justify-self-end" style={{ animationDelay: '0.2s' }}>
          <div className="w-full max-w-md rounded-xl border border-line bg-panel/80 shadow-2xl shadow-black/40 backdrop-blur-sm">
            {/* title bar */}
            <div className="flex items-center gap-2 border-b border-line px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-dawn/80" />
              <span className="h-3 w-3 rounded-full bg-signal/50" />
              <span className="h-3 w-3 rounded-full bg-line" />
              <span className="ml-2 font-mono text-xs text-fog">
                {profile.handle}@homelab — bash
              </span>
            </div>
            {/* body */}
            <div className="space-y-2 p-5 font-mono text-sm leading-relaxed">
              {termLines.map((line) => (
                <TerminalLine key={line.d} line={line} />
              ))}
              <div className="flex items-center gap-2 pt-1">
                <span className="text-signal-dim">4am@{profile.handle}</span>
                <span className="text-fog">:~$</span>
                <span className="inline-block h-4 w-2 bg-signal animate-caret" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
