import SectionHeader from './SectionHeader.jsx'
import SpotlightCard from './fx/SpotlightCard.jsx'
import Reveal from './fx/Reveal.jsx'
import { projects, infrastructure } from '../data/content.js'

function ProjectCard({ project }) {
  return (
    <SpotlightCard
      featured={project.featured}
      className={`flex flex-col p-6 ${project.featured ? 'lg:col-span-2' : ''}`}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-disp text-xl text-paper">{project.name}</h3>
        {project.tag && <span className="font-mono text-xs text-dawn"># {project.tag}</span>}
      </div>
      <p className="mt-3 leading-relaxed text-mist">{project.blurb}</p>
      <ul className="mt-4 flex flex-col gap-1.5">
        {project.points.map((pt, i) => (
          <li key={i} className="flex gap-2 text-sm leading-relaxed text-mist">
            <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-signal-dim" />
            {pt}
          </li>
        ))}
      </ul>
      <div className="mt-5 flex flex-wrap gap-2 pt-1">
        {project.stack.map((s) => (
          <span key={s} className="chip">
            {s}
          </span>
        ))}
      </div>
    </SpotlightCard>
  )
}

/** The "how this site is served" panel — proof this portfolio is itself infrastructure. */
function InfraPanel() {
  return (
    <SpotlightCard className="p-6 lg:col-span-2">
      <p className="font-mono text-xs text-fog"># {infrastructure.heading.toLowerCase()}</p>
      <p className="mt-3 max-w-3xl leading-relaxed text-mist">{infrastructure.intro}</p>
      <ol className="mt-6 flex flex-col gap-0 font-mono text-sm">
        {infrastructure.steps.map((s, i) => (
          <li key={s.label} className="flex gap-3">
            <div className="flex flex-col items-center">
              <span className="flex h-6 w-6 items-center justify-center rounded border border-signal-dim text-xs text-signal">
                {i + 1}
              </span>
              {i < infrastructure.steps.length - 1 && <span className="my-0.5 h-4 w-px bg-line" />}
            </div>
            <p className="pt-0.5">
              <span className="text-paper">{s.label}</span>
              <span className="text-fog"> — {s.detail}</span>
            </p>
          </li>
        ))}
      </ol>
      <p className="mt-5 font-mono text-xs text-dawn">{infrastructure.future}</p>
    </SpotlightCard>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="py-20">
      <SectionHeader command="ls ~/projects" title="Projects" />
      <div className="grid gap-6 lg:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal key={p.name} delay={i * 70} className={p.featured ? 'lg:col-span-2' : ''}>
            <ProjectCard project={p} />
          </Reveal>
        ))}
        <Reveal delay={100} className="lg:col-span-2">
          <InfraPanel />
        </Reveal>
      </div>
    </section>
  )
}
