export default function Sidebar({ topics, currentId, isDone, isOpen, onSelect, unlockAll, setUnlockAll }) {
  const done = topics.filter((topic) => isDone(topic.id)).length

  return (
    <aside>
      <progress value={done} max={topics.length} />
      <p>{done} of {topics.length} topics done</p>
      {topics.map((topic, i) => (
        <div key={topic.id}>
          {topic.stage !== topics[i - 1]?.stage && <h4>{topic.stage}</h4>}
          <button
            className={topic.id === currentId ? 'active' : ''}
            disabled={!isOpen(i)}
            onClick={() => onSelect(topic.id)}
          >
            {isDone(topic.id) ? '✓' : isOpen(i) ? '○' : '🔒'} {topic.title}
          </button>
        </div>
      ))}
      <label>
        <input type="checkbox" checked={unlockAll} onChange={(event) => setUnlockAll(event.target.checked)} /> Unlock all topics
      </label>
    </aside>
  )
}
