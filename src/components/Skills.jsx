import SectionHeader from './SectionHeader.jsx'
import SpotlightCard from './fx/SpotlightCard.jsx'
import Reveal from './fx/Reveal.jsx'
import { skills } from '../data/content.js'

export default function Skills() {
  return (
    <section id="skills" className="py-20">
      <SectionHeader command="which --all" title="Skills" />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((group, i) => (
          <Reveal key={group.category} delay={i * 70}>
            <SpotlightCard className="h-full p-5">
              <h3 className="font-mono text-sm text-signal">{group.category}</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {group.items.map((s) => (
                  <span key={s} className="chip transition-colors duration-150 hover:border-signal-dim hover:text-paper">
                    {s}
                  </span>
                ))}
              </div>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
