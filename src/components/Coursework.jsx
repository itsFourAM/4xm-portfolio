import SectionHeader from './SectionHeader.jsx'
import SpotlightCard from './fx/SpotlightCard.jsx'
import Reveal from './fx/Reveal.jsx'
import { coursework } from '../data/content.js'

export default function Coursework() {
  return (
    <section id="coursework" className="py-20">
      <SectionHeader command="tree ~/school" title="School & Coursework" />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {coursework.map((c, i) => (
          <Reveal key={c.area} delay={i * 70}>
            <SpotlightCard className="h-full p-5">
              <h3 className="font-mono text-sm text-signal">{c.area}/</h3>
              <ul className="mt-3 flex flex-col gap-1.5">
                {c.items.map((item, j) => (
                  <li key={j} className="flex gap-2 text-sm text-mist">
                    <span className="font-mono text-fog">{j === c.items.length - 1 ? '└─' : '├─'}</span>
                    {item}
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
