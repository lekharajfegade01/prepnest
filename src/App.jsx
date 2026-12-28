import { useEffect, useState } from 'react'
import Sidebar from './components/Sidebar.jsx'
import Lesson from './components/Lesson.jsx'
import Terminal from './components/Terminal.jsx'
import Resizer from './components/Resizer.jsx'
import { SEND } from './components/CodeActions.jsx'
import Visualizer from './components/Visualizer.jsx'
import Shortcuts from './components/Shortcuts.jsx'
import Revision from './components/Revision.jsx'
import LastDay from './components/LastDay.jsx'
import Profile from './components/Profile.jsx'
import Practice from './components/Practice.jsx'
import { topics } from './topics/index.js'
import { useStored } from './useStored.js'
import { streakOf, useActivity } from './activity.js'
import { useCloudSync } from './cloud/account.js'

const LANGUAGES = [['python', '🐍 Python'], ['sql', '🗄️ SQL'], ['db', '🔗 Python + SQL']]
const PAGES = [
  ['learn', '📖', 'Learn'],
  ['practice', '📝', 'Practice'],
  ['shortcuts', '⚡', 'Shortcuts'],
  ['revision', '🎯', 'Revision'],
  ['lastday', '🔥', '1 day before'],
  ['profile', '👤', 'Me'],
]
const START_CODE = { python: 'print("Hello, Python!")', sql: 'SELECT * FROM students;',
  db: 'import sqlite3\n\nconn = sqlite3.connect(":memory:")\nconn.execute("CREATE TABLE t (name TEXT)")\nconn.execute("INSERT INTO t VALUES (?)", ("Asha",))\nprint(conn.execute("SELECT * FROM t").fetchall())' }

export default function App() {
  useCloudSync()
  const [progress, setProgress] = useStored('py-progress', {})
  // Python and SQL are separate: every page shows only the chosen one.
  const [language, setLanguage] = useStored('py-language', 'python')
  const [page, setPage] = useStored('py-view', 'learn')
  const [current, setCurrent] = useStored('py-topic', {})
  const [unlockAll, setUnlockAll] = useStored('py-unlock', false)
  const [codes, setCodes] = useState(START_CODE)
  const [stdin, setStdin] = useState('')
  const [watching, setWatching] = useState(null)
  const [terminalWidth, setTerminalWidth] = useStored('py-terminal-width', 440)
  const [fullTerminal, setFullTerminal] = useState(false)
  const streak = streakOf(useActivity())
  // Used on phones only: the topic list and the terminal open when asked.
  const [showTopics, setShowTopics] = useState(false)
  const [showTerminal, setShowTerminal] = useState(false)

  const list = topics.filter((topic) => topic.track === language)
  const index = Math.max(0, list.findIndex((topic) => topic.id === current[language]))
  const topic = list[index]
  const isDone = (id) => Boolean(progress[id]?.quiz && (progress[id]?.task || !topics.find((t) => t.id === id).challenge))
  const fullPage = page !== 'learn'
  const isOpen = (i) => unlockAll || i === 0 || isDone(list[i].id) || isDone(list[i - 1].id)

  useEffect(() => {
    function receive({ detail }) {
      setCodes((old) => ({ ...old, [language]: detail.code }))
      setStdin(detail.stdin)
      setShowTerminal(true)
      document.querySelector('.terminal')?.scrollTo(0, 0)
    }
    window.addEventListener(SEND, receive)
    return () => window.removeEventListener(SEND, receive)
  }, [language])

  function select(id) {
    setCurrent((old) => ({ ...old, [language]: id }))
    setShowTopics(false)
    document.querySelector('main')?.scrollTo(0, 0)
    window.scrollTo(0, 0)
  }

  function record(id, part) {
    setProgress((old) => ({ ...old, [id]: { ...old[id], [part]: true } }))
  }

  function open(nextLanguage, nextPage) {
    setLanguage(nextLanguage)
    setPage(nextPage)
    setShowTopics(false)
    setShowTerminal(false)
    setFullTerminal(false)
    window.scrollTo(0, 0)
  }

  return (
    <>
      <nav className="topbar">
        <strong>
          PrepNest: Python &amp; SQL Interview Prep
          <small className="author">Created by Lekharaj Fegade</small>
        </strong>
        <button className="streak" title="Days in a row" onClick={() => open(language, 'profile')}>🔥 {streak}</button>
        <div className="languages">
          {LANGUAGES.map(([id, name]) => (
            <button key={id} className={language === id ? 'active' : ''} onClick={() => open(id, page)}>{name}</button>
          ))}
        </div>
        <div className="pages">
          {PAGES.map(([id, icon, name]) => (
            <button
              key={id}
              className={page === id ? 'active' : ''}
              onClick={() => open(language, id)}
            >
              <span className="icon">{icon}</span> <span>{name}</span>
            </button>
          ))}
        </div>
      </nav>
      <div className={`layout ${fullPage ? 'wide' : ''} ${showTopics ? 'show-topics' : ''} ${showTerminal ? 'show-terminal' : ''} ${fullTerminal ? 'full-terminal' : ''}`}
        style={{ '--terminal': `${terminalWidth}px` }}
      >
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
        <main key={`main-${language}-${page}`}>
          {page === 'profile' ? (
            <Profile isDone={isDone} />
          ) : page === 'practice' ? (
            <Practice topics={list} progress={progress} isDone={isDone} onProgress={record} />
          ) : page === 'lastday' ? (
            <LastDay language={language} onWatch={setWatching} />
          ) : page === 'revision' ? (
            <Revision language={language} />
          ) : page === 'shortcuts' ? (
            <Shortcuts language={language} onWatch={setWatching} />
          ) : (
            <Lesson
              key={topic.id}
              topic={topic}
              progress={progress[topic.id] ?? {}}
              onProgress={(part) => record(topic.id, part)}
              onWatch={setWatching}
              onNext={() => select(list[index + 1].id)}
              canGoNext={index < list.length - 1 && isOpen(index + 1)}
            />
          )}
        </main>
        <Resizer width={terminalWidth} setWidth={setTerminalWidth} />
        <Terminal
          full={fullTerminal}
          toggleFull={() => setFullTerminal(!fullTerminal)}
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
