import { FolderTree } from 'lucide-react'
import Section from './ui/Section'
import { coursework } from '../data/content'

export default function Coursework() {
  return (
    <Section id="coursework" command="ls ~/coursework" title="School & Coursework">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {coursework.map((c) => (
          <div key={c.area} className="rounded-xl border border-line bg-panel/60 p-5">
            <div className="mb-3 flex items-center gap-2">
              <FolderTree size={16} className="text-signal" />
              <h3 className="font-display font-medium text-paper">{c.area}</h3>
            </div>
            <ul className="space-y-1.5">
              {c.topics.map((t) => (
                <li key={t} className="flex gap-2 font-mono text-sm text-mist">
                  <span className="text-fog">–</span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}
