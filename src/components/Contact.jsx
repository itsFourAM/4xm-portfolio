import { Mail, Github, Linkedin, FileText } from 'lucide-react'
import SectionHeader from './SectionHeader.jsx'
import SpotlightCard from './fx/SpotlightCard.jsx'
import Reveal from './fx/Reveal.jsx'
import { identity } from '../data/content.js'

const links = [
  { label: 'email', value: identity.email, href: `mailto:${identity.email}`, Icon: Mail },
  { label: 'github', value: identity.github, href: identity.github, Icon: Github },
  { label: 'linkedin', value: identity.linkedin, href: identity.linkedin, Icon: Linkedin },
  { label: 'resume', value: 'resume.pdf', href: identity.resumePdf, Icon: FileText },
]

export default function Contact() {
  return (
    <section id="contact" className="py-20">
      <SectionHeader command="ping -c1 me" title="Contact" />
      <p className="max-w-xl leading-relaxed text-mist">
        Open to internships, cyber competition collaboration, and conversations about
        security, homelabs, or self-hosting. No contact form here — this is a static
        site by design. Reach out directly:
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {links.map(({ label, value, href, Icon }, i) => (
          <Reveal key={label} delay={i * 60}>
            <a href={href} className="group block">
              <SpotlightCard className="flex items-center gap-4 p-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded border border-line text-signal transition-colors group-hover:border-signal">
                  <Icon size={17} />
                </span>
                <span className="min-w-0">
                  <span className="block font-mono text-xs text-fog">{label}</span>
                  <span className="block truncate font-mono text-sm text-paper">{value}</span>
                </span>
              </SpotlightCard>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
