import { GraduationCap, Award, Flag } from 'lucide-react'
import Section from './ui/Section'
import { education, experience, certifications, competitions } from '../data/content'

function TimelineItem({ role, org, period, location, points }) {
  return (
    <li className="relative pl-8">
      {/* node on the rail */}
      <span className="absolute left-0 top-1.5 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-signal bg-ink" />
      <div className="flex flex-wrap items-baseline justify-between gap-x-3">
        <h4 className="font-display text-lg font-medium text-paper">{role}</h4>
        <span className="font-mono text-xs text-fog">{period}</span>
      </div>
      <p className="font-mono text-sm text-signal">
        {org}
        {location && <span className="text-fog"> · {location}</span>}
      </p>
      <ul className="mt-3 space-y-1.5">
        {points.map((pt, i) => (
          <li key={i} className="flex gap-2 text-[15px] leading-relaxed text-mist">
            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-signal-dim" />
            {pt}
          </li>
        ))}
      </ul>
    </li>
  )
}

export default function Experience() {
  return (
    <Section id="experience" command="ls ~/experience" title="Experience & Education">
      <div className="grid gap-12 lg:grid-cols-3">
        {/* main column: education + experience timeline */}
        <div className="lg:col-span-2">
          {/* Education */}
          <div className="mb-10">
            <div className="mb-5 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-fog">
              <GraduationCap size={15} className="text-signal" />
              education
            </div>
            <ul className="space-y-8 border-l border-line">
              {education.map((e, i) => (
                <TimelineItem
                  key={i}
                  role={e.degree}
                  org={e.school}
                  period={e.period}
                  location={e.detail}
                  points={e.notes}
                />
              ))}
            </ul>
          </div>

          {/* Experience */}
          <div>
            <div className="mb-5 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-fog">
              <Flag size={15} className="text-signal" />
              work
            </div>
            <ul className="space-y-8 border-l border-line">
              {experience.map((x, i) => (
                <TimelineItem key={i} {...x} />
              ))}
            </ul>
          </div>
        </div>

        {/* side column: certs + competitions */}
        <div className="space-y-6">
          <div className="rounded-xl border border-line bg-panel/60 p-5">
            <div className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-fog">
              <Award size={15} className="text-signal" />
              certifications
            </div>
            <ul className="space-y-3">
              {certifications.map((c) => (
                <li key={c.name}>
                  <p className="text-sm font-medium text-paper">{c.name}</p>
                  <p className="font-mono text-xs text-fog">
                    {c.issuer} · {c.year}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-line bg-panel/60 p-5">
            <div className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-fog">
              <Flag size={15} className="text-signal" />
              competitions
            </div>
            <ul className="flex flex-wrap gap-2">
              {competitions.map((c) => (
                <li
                  key={c}
                  className="rounded-md border border-line bg-ink px-2.5 py-1 font-mono text-xs text-mist"
                >
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  )
}
