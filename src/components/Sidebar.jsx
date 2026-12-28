import { useState, useSyncExternalStore } from 'react'

const phone = window.matchMedia('(max-width: 760px)')
function watchPhone(changed) {
  phone.addEventListener('change', changed)
  return () => phone.removeEventListener('change', changed)
}

export default function Sidebar({ topics, currentId, isDone, isOpen, onSelect, onClose, picker, unlockAll, setUnlockAll, projects, projectState }) {
  const done = topics.filter((topic) => isDone(topic.id)).length
  // On phones the list is kept short: only the stage in use is open.
  const isPhone = useSyncExternalStore(watchPhone, () => phone.matches)
  const current = currentId.startsWith('project:') ? 'Projects' : topics.find((topic) => topic.id === currentId)?.stage
  const [tapped, setTapped] = useState({})
  const shown = (stage) => !isPhone || (tapped[stage] ?? stage === current)

  const heading = (stage, label) => (
    <h4>
      {isPhone ? (
        <button className="stage" aria-expanded={shown(stage)} onClick={() => setTapped({ ...tapped, [stage]: !shown(stage) })}>
          <span aria-hidden="true">{shown(stage) ? '▾' : '▸'}</span> {label}
        </button>
      ) : label}
    </h4>
  )

  return (
    <aside>
      <div className="phone-only drawer-head">
        {picker}
        <button onClick={onClose}>✕ Close</button>
      </div>
      <progress value={done} max={topics.length} />
      <p>{done} of {topics.length} topics done</p>
      {topics.map((topic, i) => (
        <div key={topic.id}>
          {topic.stage !== topics[i - 1]?.stage && heading(topic.stage, topic.stage)}
          {shown(topic.stage) && (
            <button
              className={topic.id === currentId ? 'active' : ''}
              disabled={!isOpen(i)}
              onClick={() => onSelect(topic.id)}
            >
              {isDone(topic.id) ? '✓' : isOpen(i) ? '○' : '🔒'} {topic.title}
            </button>
          )}
        </div>
      ))}
      {projects.length > 0 && heading('Projects', '🛠️ Projects')}
      {shown('Projects') && projects.map((project) => (
        <div key={project.id}>
          {/* A locked one still opens, to show what to finish first. */}
          <button className={`project:${project.id}` === currentId ? 'active' : ''} onClick={() => onSelect(`project:${project.id}`)}>
            {projectState(project)} {project.title}
          </button>
        </div>
      ))}
      <label>
        <input type="checkbox" checked={unlockAll} onChange={(event) => setUnlockAll(event.target.checked)} /> Unlock all topics
      </label>
    </aside>
  )
}
