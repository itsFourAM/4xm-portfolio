import Section from './ui/Section'
import { skillGroups } from '../data/content'

export default function Skills() {
  return (
    <Section id="skills" command="cat skills.json" title="Skills">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group) => (
          <div
            key={group.category}
            className="rounded-xl border border-line bg-panel/60 p-5 transition-colors hover:border-line/80"
          >
            <h3 className="mb-4 flex items-center gap-2 font-mono text-sm text-signal">
              <span className="text-fog">#</span>
              {group.category}
            </h3>
            <ul className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="rounded-md border border-line bg-ink px-2.5 py-1 text-xs text-mist transition-colors hover:border-signal/40 hover:text-paper"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}
