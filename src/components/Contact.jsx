import { Mail, Github, Linkedin, FileText, ArrowUpRight } from 'lucide-react'
import Section from './ui/Section'
import { links } from '../data/content'

// Built from links in content.js. `null` values are skipped automatically.
const channels = [
  { key: 'email', label: 'Email', icon: Mail, value: links.email, href: `mailto:${links.email}`, external: false },
  { key: 'github', label: 'GitHub', icon: Github, value: links.github, href: links.github, external: true },
  { key: 'linkedin', label: 'LinkedIn', icon: Linkedin, value: links.linkedin, href: links.linkedin, external: true },
  { key: 'resume', label: 'Résumé (PDF)', icon: FileText, value: 'Download', href: links.resume, external: true },
].filter((c) => links[c.key])

export default function Contact() {
  return (
    <Section id="contact" command="./contact --help" title="Get in Touch">
      <p className="max-w-2xl text-[15px] leading-relaxed text-mist">
        Open to internships, cybersecurity roles, and collaboration on homelab or
        self-hosting projects. The fastest way to reach me is email — or connect on
        the links below.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {channels.map(({ key, label, icon: Icon, value, href, external }) => (
          <a
            key={key}
            href={href}
            target={external ? '_blank' : undefined}
            rel={external ? 'noopener noreferrer' : undefined}
            className="group flex items-center gap-4 rounded-xl border border-line bg-panel/60 p-5 transition-all hover:-translate-y-0.5 hover:border-signal/50"
          >
            <div className="grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-line bg-ink text-signal transition-colors group-hover:border-signal/50">
              <Icon size={20} />
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-mono text-xs uppercase tracking-widest text-fog">{label}</p>
              <p className="truncate text-sm text-paper">{value}</p>
            </div>
            <ArrowUpRight
              size={18}
              className="text-fog transition-colors group-hover:text-signal"
            />
          </a>
        ))}
      </div>
    </Section>
  )
}
