import { leftToOpen } from '../languages/topics.js'
import { languages } from '../languages/index.js'

// The one list for choosing Python, SQL and the rest. A lock marks what is not open yet.
export default function SubjectPicker({ value, isDone, onChange, className = '' }) {
  return (
    <select className={`track-picker ${className}`} aria-label="Subject" value={value} onChange={(event) => onChange(event.target.value)}>
      {languages.map(({ id, icon, name }) => (
        <option key={id} value={id}>{leftToOpen(id, isDone) > 0 ? '🔒' : icon} {name}</option>
      ))}
    </select>
  )
}
