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
import Avatar from './components/Avatar.jsx'
import Practice from './components/Practice.jsx'
import LockedSection from './components/LockedSection.jsx'
import ProjectGuide from './components/ProjectGuide.jsx'
import { leftToOpen, topics } from './languages/topics.js'
import { projectDone, topicsBefore } from './projects.js'
import { getLanguage, languages } from './languages/index.js'
import { useStored } from './useStored.js'
import { THEMES, useTheme } from './theme.js'
import { streakOf, useActivity } from './activity.js'
import { useCloudSync } from './cloud/account.js'

const PAGES = [
  ['learn', '📖', 'Learn'],
  ['practice', '📝', 'Practice'],
  ['shortcuts', '⚡', 'Shortcuts'],
  ['revision', '🎯', 'Revision'],
  ['lastday', '🔥', '1 day before'],
  ['profile', '👤', 'Profile'],
]
const START_CODE = Object.fromEntries(languages.map((language) => [language.id, language.startCode]))

export default function App() {
  useCloudSync()
  const [theme, setTheme] = useTheme()
  const [progress, setProgress] = useStored('py-progress', {})
  // Languages are separate: every page shows only the chosen one.
  const [chosen, setLanguage] = useStored('py-language', 'python')
  const language = getLanguage(chosen).id
  const [page, setPage] = useStored('py-view', 'learn')
  const [current, setCurrent] = useStored('py-topic', {})
  const [unlockAll, setUnlockAll] = useStored('py-unlock', false)
  // Which of a language's sections (Core or Advanced) was used last.
  const [lastSection, setLastSection] = useStored('py-section', {})
  const [projectWork, setProjectWork] = useStored('py-projects', {})
  const [codes, setCodes] = useState(START_CODE)
  const [stdin, setStdin] = useState('')
  const [watching, setWatching] = useState(null)
  const [terminalWidth, setTerminalWidth] = useStored('py-terminal-width', 440)
  const [fullTerminal, setFullTerminal] = useState(false)
  const streak = streakOf(useActivity())
  // Used on phones only: the topic list opens when asked.
  const [showTopics, setShowTopics] = useState(false)
  // The terminal stays out of the way until asked for. The profile page has none.
  const [showTerminal, setShowTerminal] = useState(false)
  const [profileTab, setProfileTab] = useState('progress')
  const terminalOpen = showTerminal && page !== 'profile'

  const list = topics.filter((topic) => topic.track === language)
  const index = Math.max(0, list.findIndex((topic) => topic.id === current[language]))
  const topic = list[index]
  const isDone = (id) => Boolean(progress[id]?.quiz && (progress[id]?.task || !topics.find((t) => t.id === id).challenge))
  const group = getLanguage(language).parent ?? language
  const sections = languages.filter((item) => item.id === group || item.parent === group)
  const left = leftToOpen(language, isDone)
  const locked = left > 0 && page !== 'profile'
  const fullPage = page !== 'learn' || locked

  const projects = getLanguage(language).projects ?? []
  const project = projects.find((item) => `project:${item.id}` === current[language])
  const projectLeft = (item) => topicsBefore(item, list).filter((t) => !isDone(t.id)).length
  const projectOpen = (item) => unlockAll || projectLeft(item) === 0

  useEffect(() => {
    if (!left) setLastSection((old) => (old[group] === language ? old : { ...old, [group]: language }))
  }, [group, language, left])

  // The big button of a language goes back to the section used last, if it is open.
  function lastOf(id) {
    const last = lastSection[id] ?? id
    return leftToOpen(last, isDone) ? id : last
  }

  function continueBefore() {
    const before = getLanguage(language).requires
    const next = topics.find((t) => t.track === before && !isDone(t.id))
    setCurrent((old) => ({ ...old, [before]: next?.id }))
    open(before, 'learn')
  }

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
    // On smaller screens the terminal covers the page, so it closes when you move on.
    if (window.matchMedia('(max-width: 1000px)').matches) setShowTerminal(false)
    setFullTerminal(false)
    window.scrollTo(0, 0)
  }

  function toggleTerminal() {
    setShowTerminal(!showTerminal)
    setFullTerminal(false)
  }

  return (
    <>
      <nav className="topbar">
        <strong>
          PrepNest<span className="long-name">: Python &amp; SQL Interview Prep</span>
          <small className="author">Created by Lekharaj Fegade</small>
        </strong>
        <button className="streak" title="Days in a row" onClick={() => { setProfileTab('daily'); open(language, 'profile') }}>🔥 {streak}</button>
        {page !== 'profile' && (
          <button className={`code-button ${terminalOpen ? 'active' : ''}`} aria-pressed={terminalOpen} aria-controls="terminal" onClick={toggleTerminal}>⌨️ Try code</button>
        )}
        <label className="theme" title="Theme: Auto, Time, Light or Dark">
          <span aria-hidden="true">{THEMES.find(([id]) => id === theme)?.[1].split(' ')[0]}</span>
          <select aria-label="Theme" value={theme} onChange={(event) => setTheme(event.target.value)}>
            {THEMES.map(([id, name]) => <option key={id} value={id}>{name}</option>)}
          </select>
        </label>
        {/* The profile page covers every language, so it has no language switch. */}
        {page !== 'profile' && (
          <div className="tracks">
            <div className="languages">
              {languages.filter((item) => !item.parent).map(({ id, icon, name }) => (
                <button key={id} className={group === id ? 'active' : ''} onClick={() => open(lastOf(id), page)}>{icon} {name}</button>
              ))}
            </div>
            {sections.length > 1 && (
              <div className="sections">
                {sections.map(({ id, icon, short }) => {
                  const closed = leftToOpen(id, isDone) > 0
                  return (
                    <button key={id} className={`${language === id ? 'active' : ''} ${closed ? 'closed' : ''}`} onClick={() => open(id, page)}>
                      {id === group ? 'Core' : `${closed ? '🔒' : icon} ${short}`}
                    </button>
                  )
                })}
              </div>
            )}
          </div>
        )}
        <div className="pages">
          {PAGES.map(([id, icon, name]) => (
            <button
              key={id}
              className={page === id ? 'active' : ''}
              onClick={() => open(language, id)}
            >
              {id === 'profile' ? <Avatar className="icon" /> : <span className="icon">{icon}</span>} <span>{name}</span>
            </button>
          ))}
        </div>
      </nav>
      <div className={`layout ${fullPage ? 'wide' : ''} ${showTopics ? 'show-topics' : ''} ${terminalOpen ? 'show-terminal' : ''} ${fullTerminal ? 'full-terminal' : ''}`}
        style={{ '--terminal': `${terminalWidth}px` }}
      >
        {!fullPage && (
          <button className="phone-only topics-toggle" onClick={() => setShowTopics(!showTopics)}>
            {showTopics ? '✕ Close topics' : `☰ Topics: ${project ? project.title : topic.title}`}
          </button>
        )}
        {!fullPage && (
          <Sidebar
            topics={list}
            currentId={project ? `project:${project.id}` : topic.id}
            projects={projects}
            projectState={(item) => (projectDone(projectWork, item) ? '✓' : projectOpen(item) ? '○' : '🔒')}
            isDone={isDone}
            isOpen={isOpen}
            onSelect={select}
            unlockAll={unlockAll}
            setUnlockAll={setUnlockAll}
          />
        )}
        <main key={`main-${language}-${page}`}>
          {page === 'profile' ? (
            <Profile isDone={isDone} language={language} tab={profileTab} setTab={setProfileTab} />
          ) : locked ? (
            <LockedSection language={language} left={left} onContinue={continueBefore} />
          ) : page === 'practice' ? (
            <Practice topics={list} progress={progress} isDone={isDone} onProgress={record} />
          ) : page === 'lastday' ? (
            <LastDay language={language} onWatch={setWatching} />
          ) : page === 'revision' ? (
            <Revision language={language} />
          ) : page === 'shortcuts' ? (
            <Shortcuts language={language} onWatch={setWatching} />
          ) : project ? (
            <ProjectGuide
              key={project.id}
              project={project}
              language={language}
              left={projectOpen(project) ? 0 : projectLeft(project)}
              saved={projectWork[project.id] ?? {}}
              onSave={(changes) => setProjectWork((old) => ({ ...old, [project.id]: { ...old[project.id], ...changes } }))}
            />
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
          onClose={toggleTerminal}
          key={`terminal-${language}`}
          language={language}
          code={codes[language]}
          setCode={(value) => setCodes((old) => ({ ...old, [language]: value }))}
          stdin={stdin}
          setStdin={setStdin}
          onWatch={setWatching}
        />
        {page !== 'profile' && (
          <button className="phone-only terminal-toggle" onClick={toggleTerminal}>
            {terminalOpen ? '✕ Close' : '⌨️ Try code'}
          </button>
        )}
      </div>
      {watching && <Visualizer {...watching} onClose={() => setWatching(null)} />}
    </>
  )
}
