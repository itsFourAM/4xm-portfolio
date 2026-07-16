import { identity } from '../data/content.js'

export default function Footer() {
  return (
    <footer className="border-t border-line py-10">
      <div className="mx-auto flex max-w-site flex-col items-start justify-between gap-3 px-5 font-mono text-xs text-fog sm:flex-row sm:items-center sm:px-8">
        <p>
          <span className="text-signal">{identity.handle}</span>@{identity.host} · {identity.domain}
        </p>
        <p>self-hosted on Ubuntu + Nginx behind a Cloudflare Tunnel — no PaaS involved</p>
      </div>
    </footer>
  )
}
