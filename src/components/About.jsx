import SectionHeader from './SectionHeader.jsx'
import { about } from '../data/content.js'

export default function About() {
  return (
    <section id="about" className="py-20">
      <SectionHeader command="cat about.md" title="About" />
      <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr]">
        <div className="flex flex-col gap-5">
          {about.paragraphs.map((p, i) => (
            <p key={i} className="leading-relaxed text-mist">
              {p}
            </p>
          ))}
        </div>
        <div className="card h-fit p-5">
          <p className="mb-4 font-mono text-xs text-fog"># quick facts</p>
          <dl className="flex flex-col gap-3">
            {about.facts.map((f) => (
              <div key={f.label} className="flex gap-3 font-mono text-sm">
                <dt className="w-20 shrink-0 text-signal">{f.label}</dt>
                <dd className="text-mist">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
