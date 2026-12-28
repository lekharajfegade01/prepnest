import { useState } from 'react'
import { leftToOpen, topics } from '../languages/topics.js'
import { projectDone } from '../projects.js'
import { getLanguage, languages } from '../languages/index.js'
import { useStored } from '../useStored.js'
import { useInstall } from '../pwa/install.js'
import Avatar from './Avatar.jsx'
import Daily from './Daily.jsx'
import NameBox from './NameBox.jsx'
import { streakOf, useActivity } from '../activity.js'
import Account from './Account.jsx'
import { useSignedOut } from '../cloud/account.js'
import Certificates from './Certificates.jsx'
import { BACKED_UP } from '../cloud/data.js'

const TABS = [
  ['progress', '📊', 'Progress'],
  ['daily', '🔥', 'Daily'],
  ['certificates', '🏆', 'Certificates'],
  ['account', '⚙️', 'Account'],
]

export default function Profile({ isDone, language, tab, setTab }) {
  const [name, setName] = useStored('py-name', '')
  // Per section: project, open test paper, lock time and pass date.
  const [exams, setExams] = useStored('py-exam', {})
  const streak = streakOf(useActivity())
  const finished = topics.filter((topic) => isDone(topic.id)).length
  const tests = languages.filter((item) => item.exam)
  const [message, setMessage] = useState('')
  const { installed, install } = useInstall()
  const [projectWork] = useStored('py-projects', {})
  // Tests and certificates need an account, so they look greyed without one.
  const signedOut = useSignedOut()

  function backup() {
    const data = Object.fromEntries(BACKED_UP.map((key) => [key, JSON.parse(localStorage.getItem(key))]))
    const link = document.createElement('a')
    link.href = URL.createObjectURL(new Blob([JSON.stringify(data)], { type: 'application/json' }))
    link.download = 'prepnest-backup.json'
    link.click()
    URL.revokeObjectURL(link.href)
  }

  async function restore(event) {
    const file = event.target.files[0]
    event.target.value = ''
    if (!file) return
    try {
      const data = JSON.parse(await file.text())
      if (!data || typeof data['py-progress'] !== 'object' || !data['py-progress']) throw new Error()
      for (const key of BACKED_UP) if (data[key] != null) localStorage.setItem(key, JSON.stringify(data[key]))
      window.location.reload()
    } catch {
      setMessage('That is not a PrepNest backup file.')
    }
  }

  return (
    <div className="profile">
      <h1><Avatar /> {name ? `Hi, ${name}!` : 'My profile'}</h1>
      <nav className="tabs profile-tabs">
        {TABS.map(([id, icon, label]) => (
          <button key={id} className={`${tab === id ? 'active' : ''} ${signedOut && id === 'certificates' ? 'off' : ''}`} aria-pressed={tab === id} onClick={() => setTab(id)}>
            <span>{icon}</span> <span>{label}</span>
          </button>
        ))}
      </nav>

      {/* Every tab stays loaded and is only hidden, so nothing is lost when switching. */}
      <div hidden={tab !== 'progress'}>
        <div className="stats">
          <div className="card"><strong>🔥 {streak}</strong><span>day streak</span></div>
          <div className="card"><strong>✅ {finished}</strong><span>of {topics.length} topics</span></div>
          <div className={`card ${signedOut ? 'closed' : ''}`}><strong>🏆 {tests.filter((item) => exams[item.id]?.passed).length}</strong><span>of {tests.length} tests passed</span></div>
        </div>
        <div className="grid progress-grid">
          {languages.map(({ id: track, icon, name: title, requires, projects = [] }) => {
            const list = topics.filter((topic) => topic.track === track)
            const done = list.filter((topic) => isDone(topic.id)).length
            const left = leftToOpen(track, isDone)
            return (
              <div key={track} className={`card ${left ? 'closed' : ''}`}>
                <strong>{left ? '🔒' : icon} {title}: {Math.round((done / list.length) * 100)}%</strong>
                <progress value={done} max={list.length} />
                <span>{done} of {list.length} topics done</span>
                {projects.length > 0 && (
                  <span>🛠️ {projects.filter((project) => projectDone(projectWork, project)).length} of {projects.length} {projects.length === 1 ? 'project' : 'projects'} done</span>
                )}
                {left > 0 && <span>Finish {left} more {getLanguage(requires).name} {left === 1 ? 'topic' : 'topics'} to open it.</span>}
              </div>
            )
          })}
        </div>
      </div>

      <div hidden={tab !== 'daily'}>
        <Daily />
      </div>

      <div hidden={tab !== 'certificates'}>
        <NameBox label="Certificate name" name={name} setName={setName} disabled={signedOut} />
        <Certificates name={name} isDone={isDone} language={language} exams={exams} setExams={setExams} />
      </div>

      <div hidden={tab !== 'account'}>
        <NameBox label="Your name" name={name} setName={setName} />
        <Account />

        <details className="card">
          <summary>📲 Install as an app</summary>
          {installed ? (
            <span>✅ You are using the installed app.</span>
          ) : install ? (
            <button className="primary" onClick={install}>Install PrepNest</button>
          ) : (
            <>
              <p><strong>Android (Chrome):</strong> tap ⋮ menu, then "Add to Home screen" or "Install app".</p>
              <p><strong>iPhone (Safari):</strong> tap the Share button, then "Add to Home Screen".</p>
            </>
          )}
        </details>

        <details className="card">
          <summary>💾 Backup</summary>
          <p>You can also keep a copy as a file, or move progress without signing in: download a backup and open it on the other device. Test results and certificates are not in the file; they stay in your account.</p>
          <button onClick={backup}>⬇️ Download backup</button>
          <label>Restore from a backup <input type="file" accept=".json,application/json" onChange={restore} /></label>
          {message && <p role="alert">{message}</p>}
        </details>
      </div>
    </div>
  )
}
