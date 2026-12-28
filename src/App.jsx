import { useState } from 'react'
import Sidebar from './components/Sidebar.jsx'
import Lesson from './components/Lesson.jsx'
import Terminal from './components/Terminal.jsx'
import Visualizer from './components/Visualizer.jsx'
import Shortcuts from './components/Shortcuts.jsx'
import Revision from './components/Revision.jsx'
import LastDay from './components/LastDay.jsx'
import Profile from './components/Profile.jsx'
import { topics } from './topics/index.js'
import { useStored } from './useStored.js'

const PAGES = [
  ['python', '🐍', 'Python'],
  ['sql', '🗄️', 'SQL'],
  ['shortcuts', '⚡', 'Shortcuts'],
  ['revision', '🎯', 'Revision'],
  ['lastday', '🔥', '1 day before'],
  ['profile', '👤', 'Me'],
]
const START_CODE = { python: 'print("Hello, Python!")', sql: 'SELECT * FROM students;' }

export default function App() {
  const [progress, setProgress] = useStored('py-progress', {})
  const [page, setPage] = useStored('py-page', 'python')
  const [current, setCurrent] = useStored('py-topic', {})
  const [unlockAll, setUnlockAll] = useStored('py-unlock', false)
  const [codes, setCodes] = useState(START_CODE)
  const [stdin, setStdin] = useState('')
  const [watching, setWatching] = useState(null)
  // Used on phones only: the topic list and the terminal open when asked.
  const [showTopics, setShowTopics] = useState(false)
  const [showTerminal, setShowTerminal] = useState(false)

  const language = page === 'sql' ? 'sql' : 'python'
  const list = topics.filter((topic) => topic.track === language)
  const index = Math.max(0, list.findIndex((topic) => topic.id === current[language]))
  const topic = list[index]
  const isDone = (id) => Boolean(progress[id]?.quiz && (progress[id]?.task || !topics.find((t) => t.id === id).challenge))
  const fullPage = ['shortcuts', 'revision', 'lastday', 'profile'].includes(page)
  const isOpen = (i) => unlockAll || i === 0 || isDone(list[i].id) || isDone(list[i - 1].id)

  function select(id) {
    setCurrent((old) => ({ ...old, [language]: id }))
    setShowTopics(false)
    document.querySelector('main')?.scrollTo(0, 0)
    window.scrollTo(0, 0)
  }

  function record(part) {
    setProgress((old) => ({ ...old, [topic.id]: { ...old[topic.id], [part]: true } }))
  }

  return (
    <>
      <nav className="topbar">
        <strong>PrepNest: Python &amp; SQL Interview Prep</strong>
        <div className="pages">
          {PAGES.map(([id, icon, name]) => (
            <button
              key={id}
              className={page === id ? 'active' : ''}
              onClick={() => { setPage(id); setShowTopics(false); setShowTerminal(false); window.scrollTo(0, 0) }}
            >
              <span className="icon">{icon}</span> <span>{name}</span>
            </button>
          ))}
        </div>
      </nav>
      <div className={`layout ${fullPage ? 'wide' : ''} ${showTopics ? 'show-topics' : ''} ${showTerminal ? 'show-terminal' : ''}`}>
        {!fullPage && (
          <button className="phone-only topics-toggle" onClick={() => setShowTopics(!showTopics)}>
            {showTopics ? '✕ Close topics' : `☰ Topics: ${topic.title}`}
          </button>
        )}
        {!fullPage && (
          <Sidebar
            topics={list}
            currentId={topic.id}
            isDone={isDone}
            isOpen={isOpen}
            onSelect={select}
            unlockAll={unlockAll}
            setUnlockAll={setUnlockAll}
          />
        )}
        <main key={`main-${page}`}>
          {page === 'profile' ? (
            <Profile isDone={isDone} />
          ) : page === 'lastday' ? (
            <LastDay onWatch={setWatching} />
          ) : page === 'revision' ? (
            <Revision />
          ) : page === 'shortcuts' ? (
            <Shortcuts onWatch={setWatching} />
          ) : (
            <Lesson
              key={topic.id}
              topic={topic}
              progress={progress[topic.id] ?? {}}
              onProgress={record}
              onWatch={setWatching}
              onNext={() => select(list[index + 1].id)}
              canGoNext={index < list.length - 1 && isOpen(index + 1)}
            />
          )}
        </main>
        <Terminal
          key={`terminal-${language}`}
          language={language}
          code={codes[language]}
          setCode={(value) => setCodes((old) => ({ ...old, [language]: value }))}
          stdin={stdin}
          setStdin={setStdin}
          onWatch={setWatching}
        />
        <button className="phone-only terminal-toggle" onClick={() => setShowTerminal(!showTerminal)}>
          {showTerminal ? '✕ Close' : '⌨️ Try code'}
        </button>
      </div>
      {watching && <Visualizer {...watching} onClose={() => setWatching(null)} />}
    </>
  )
}
