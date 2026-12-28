import { useState } from 'react'
import CodeEditor from './CodeEditor.jsx'
import { runPython } from '../python/runner.js'
import { logActivity } from '../activity.js'
import { project } from '../exam/questions.js'
import { isCorrect } from '../exam/check.js'

export default function Project({ code = project.starter, onCode, onPass }) {
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)

  async function run() {
    const { output } = await runPython(code, { stdin: project.inputs[0], echo: false, language: 'db' })
    setMessage(output || '(nothing)')
  }

  async function check() {
    setBusy(true)
    logActivity()
    try {
      if (await isCorrect(code, project, 'db')) onPass()
      else {
        await run()
        setMessage((output) => `Not yet. Compare your output with the rules above.\n\n${output}`)
      }
    } catch {
      setMessage('Could not check your code. Connect to the internet and try again.')
    }
    setBusy(false)
  }

  return (
    <div>
      <h3>🛠️ Final project: Student Manager</h3>
      <pre className="code">{project.task}</pre>
      <p>Example input used by Run:</p>
      <pre className="code">{project.inputs[0]}</pre>
      <CodeEditor label="Project code" value={code} onChange={onCode} onRun={run} />
      <button onClick={run}>▶ Run with the example</button>
      <button className="primary" onClick={check} disabled={busy}>Check my project</button>
      {message && <pre className="message">{message}</pre>}
    </div>
  )
}
