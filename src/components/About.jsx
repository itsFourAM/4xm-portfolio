import Section from './ui/Section'
import { about, facts } from '../data/content'

export default function About() {
  return (
    <Section id="about" command="cat about.md" title="About">
      <div className="grid gap-10 lg:grid-cols-5">
        {/* prose */}
        <div className="space-y-4 lg:col-span-3">
          {about.map((p, i) => (
            <p key={i} className="text-[15px] leading-relaxed text-mist">
              {p}
            </p>
          ))}
        </div>

        {/* quick facts, styled as a config block */}
        <div className="lg:col-span-2">
          <div className="rounded-xl border border-line bg-panel/60 p-5">
            <p className="mb-4 font-mono text-xs text-fog"># quick facts</p>
            <dl className="space-y-3 font-mono text-sm">
              {facts.map((f) => (
                <div key={f.label} className="flex flex-col gap-0.5 sm:flex-row sm:gap-3">
                  <dt className="w-28 shrink-0 text-signal-dim">{f.label}</dt>
                  <dd className="text-paper">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </Section>
  )
}
