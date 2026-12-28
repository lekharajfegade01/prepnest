import { topics } from '../languages/topics.js'
import { getLanguage } from '../languages/index.js'

// Shown instead of a section whose "requires" section is not finished yet.
export default function LockedSection({ language, left, onContinue }) {
  const { name, requires, projects = [] } = getLanguage(language)
  const before = getLanguage(requires).name
  const total = topics.filter((topic) => topic.track === requires).length
  const list = topics.filter((topic) => topic.track === language)
  const stages = [...new Set(list.map((topic) => topic.stage))]

  return (
    <article>
      <h1>🔒 {name}</h1>
      <div className="card">
        <strong>Finish all {before} topics to open it. {left} {left === 1 ? 'topic' : 'topics'} left.</strong>
        <progress value={total - left} max={total} />
        <span>{total - left} of {total} {before} topics done. A topic is done when you pass its quiz and task.</span>
        <button className="primary" onClick={onContinue}>Continue {before} →</button>
      </div>
      <h2>What is waiting for you</h2>
      {stages.map((stage) => (
        <div key={stage} className="card">
          <strong>{stage}</strong>
          <span>{list.filter((topic) => topic.stage === stage).map((topic) => topic.title).join(' · ')}</span>
        </div>
      ))}
      {projects.length > 0 && (
        <div className="card">
          <strong>🛠️ Projects</strong>
          <span>{projects.map((project) => project.title).join(' · ')}</span>
        </div>
      )}
      <p>It also has its own practice, mock interview, final test and certificate.</p>
    </article>
  )
}
