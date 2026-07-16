import SectionHeader from './SectionHeader.jsx'
import { education, experience } from '../data/content.js'

function TimelineItem({ heading, org, sub, period, detail, points }) {
  return (
    <li className="relative pl-6">
      {/* node on the timeline rail */}
      <span className="absolute left-0 top-1.5 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-signal bg-ink" />
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h4 className="font-disp text-lg text-paper">{heading}</h4>
        <span className="font-mono text-xs text-fog">{period}</span>
      </div>
      <p className="mt-0.5 font-mono text-sm text-signal">
        {org}
        {sub && <span className="text-fog"> · {sub}</span>}
      </p>
      {detail && <p className="mt-1 text-sm text-fog">{detail}</p>}
      {points?.length > 0 && (
        <ul className="mt-3 flex flex-col gap-1.5">
          {points.map((pt, i) => (
            <li key={i} className="flex gap-2 text-[15px] leading-relaxed text-mist">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-signal-dim" />
              {pt}
            </li>
          ))}
        </ul>
      )}
    </li>
  )
}

export default function Experience() {
  return (
    <section id="experience" className="py-20">
      <SectionHeader command="less resume.txt" title="Resume & Experience" />
      <div className="grid gap-14 lg:grid-cols-2">
        <div>
          <h3 className="mb-6 font-mono text-sm text-fog">## education</h3>
          <ul className="flex flex-col gap-10 border-l border-line">
            {education.map((e, i) => (
              <TimelineItem
                key={i}
                heading={e.credential}
                org={e.school}
                period={e.period}
                detail={e.detail}
                points={e.points}
              />
            ))}
          </ul>
        </div>
        <div>
          <h3 className="mb-6 font-mono text-sm text-fog">## experience</h3>
          <ul className="flex flex-col gap-10 border-l border-line">
            {experience.map((x, i) => (
              <TimelineItem
                key={i}
                heading={x.role}
                org={x.org}
                sub={x.sub}
                period={x.period}
                points={x.points}
              />
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
