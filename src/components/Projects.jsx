import { Server, Bot, Network, Shield, Terminal, Route, Folder } from 'lucide-react'
import Section from './ui/Section'
import { projects } from '../data/content'

// Map the `icon` string from content.js to a lucide component.
const ICONS = { server: Server, bot: Bot, network: Network, shield: Shield, terminal: Terminal, route: Route }

function Tag({ children }) {
  return (
    <span className="rounded-md border border-line bg-ink px-2 py-1 font-mono text-xs text-mist">
      {children}
    </span>
  )
}

function ProjectCard({ project }) {
  const Icon = ICONS[project.icon] || Folder
  const wide = project.featured

  return (
    <article
      className={`group relative flex flex-col overflow-hidden rounded-xl border border-line bg-panel/60 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-signal/50 ${
        wide ? 'md:col-span-2' : ''
      }`}
    >
      {/* hover glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-signal/10 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
      />

      <div className="flex items-start gap-4">
        <div className="grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-line bg-ink text-signal transition-colors group-hover:border-signal/50">
          <Icon size={20} />
        </div>
        <div className="min-w-0">
          <h3 className="font-display text-lg font-medium text-paper">{project.title}</h3>
          {wide && (
            <span className="mt-1 inline-block font-mono text-xs text-dawn"># you are here</span>
          )}
        </div>
      </div>

      <p className="mt-4 text-[15px] leading-relaxed text-mist">{project.blurb}</p>

      <ul className="mt-4 space-y-1.5">
        {project.points.map((pt, i) => (
          <li key={i} className="flex gap-2 text-sm leading-relaxed text-mist">
            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-signal-dim" />
            {pt}
          </li>
        ))}
      </ul>

      <div className="mt-5 flex flex-wrap gap-2 pt-1">
        {project.stack.map((s) => (
          <Tag key={s}>{s}</Tag>
        ))}
      </div>
    </article>
  )
}

export default function Projects() {
  return (
    <Section id="projects" command="./run projects" title="Projects">
      <div className="grid gap-5 md:grid-cols-2">
        {projects.map((p) => (
          <ProjectCard key={p.title} project={p} />
        ))}
      </div>
    </Section>
  )
}
