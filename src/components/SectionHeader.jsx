import { identity } from '../data/content.js'
import DecryptText from './fx/DecryptText.jsx'

/**
 * Every section header is a shell prompt instead of decorative numbering:
 *   4am@4xm:~$ cat about.md
 * The title "decrypts" into place as you scroll to it.
 */
export default function SectionHeader({ command, title }) {
  return (
    <div className="mb-10">
      <p className="font-mono text-sm text-fog">
        <span className="text-signal">{identity.handle}</span>
        <span>@{identity.host}</span>
        <span className="text-fog">:~$</span> <span className="text-mist">{command}</span>
      </p>
      <DecryptText
        as="h2"
        text={title}
        className="mt-2 block font-disp text-3xl font-medium text-paper sm:text-4xl"
      />
    </div>
  )
}
