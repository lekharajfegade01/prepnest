import { useState } from 'react'
import { leftToOpen, topics } from '../languages/topics.js'
import { projectDone } from '../projects.js'
import { getLanguage, languages } from '../languages/index.js'
import { useStored } from '../useStored.js'
import { useInstall } from '../pwa/install.js'
import Daily from './Daily.jsx'
import Account from './Account.jsx'
import Certificates from './Certificates.jsx'
import { BACKED_UP } from '../cloud/data.js'

export default function Profile({ isDone }) {
  const [name, setName] = useStored('py-name', '')
  const [message, setMessage] = useState('')
  const { installed, install } = useInstall()
  const [projectWork] = useStored('py-projects', {})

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
    <div>
      <h1>👤 {name ? `Hi, ${name}!` : 'My profile'}</h1>
      <label className="card">
        Your name
        <input type="text" value={name} maxLength="30" placeholder="Type your name" onChange={(event) => setName(event.target.value)} />
      </label>

      <Account />

      <Daily />

      <h2>My progress</h2>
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

      <Certificates name={name} isDone={isDone} />

      <h2>📲 Install as an app</h2>
      <div className="card">
        {installed ? (
          <span>✅ You are using the installed app.</span>
        ) : install ? (
          <button className="primary" onClick={install}>Install PrepNest</button>
        ) : (
          <>
            <span><strong>Android (Chrome):</strong> tap ⋮ menu, then "Add to Home screen" or "Install app".</span>
            <span><strong>iPhone (Safari):</strong> tap the Share button, then "Add to Home Screen".</span>
          </>
        )}
      </div>

      <h2>💾 Backup</h2>
      <div className="card">
        <span>You can also keep a copy as a file, or move progress without signing in: download a backup and open it on the other device. Test results and certificates are not in the file; they stay in your account.</span>
        <button onClick={backup}>⬇️ Download backup</button>
        <label>Restore from a backup <input type="file" accept=".json,application/json" onChange={restore} /></label>
        {message && <span role="alert">{message}</span>}
      </div>
    </div>
  )
}
