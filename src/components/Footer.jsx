import { profile, links } from '../data/content'

const builtWith = ['React', 'Vite', 'Tailwind', 'Ubuntu', 'Nginx', 'Cloudflare Tunnel']

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="border-t border-line">
      <div className="container-x flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <a href="#top" className="font-mono text-base font-medium">
            <span className="text-signal">4</span>
            <span className="text-paper">x</span>
            <span className="text-signal">m</span>
            <span className="text-fog">.dev</span>
          </a>
          <p className="mt-2 text-sm text-fog">
            Designed &amp; self-hosted by {profile.name}. © {year}
          </p>
        </div>

        <div className="sm:text-right">
          <p className="font-mono text-xs text-fog"># built &amp; served with</p>
          <p className="mt-2 flex flex-wrap gap-x-2 gap-y-1 font-mono text-xs text-mist sm:justify-end">
            {builtWith.map((t, i) => (
              <span key={t}>
                {i > 0 && <span className="text-line">·</span>} {t}
              </span>
            ))}
          </p>
          {links.github && (
            <a
              href={links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-block font-mono text-xs text-mist hover:text-signal"
            >
              view source →
            </a>
          )}
        </div>
      </div>
    </footer>
  )
}
