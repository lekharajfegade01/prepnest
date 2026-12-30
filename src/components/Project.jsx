import { useState } from 'react'
import CodeEditor from './CodeEditor.jsx'
import { runCode } from '../run/runner.js'
import { logActivity } from '../activity.js'
import { isCorrect } from '../exam/check.js'

export default function Project({ track, project, code = project.starter, onCode, onPass }) {
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)

  async function run() {
    const { output } = await runCode(code, { stdin: project.inputs[0], echo: false, language: track })
    setMessage(output || '(nothing)')
  }

  async function check() {
    setBusy(true)
    logActivity('project', `${project.title}\n${code}`, `Checked project: ${project.title}`)
    try {
      if (await isCorrect(code, project, track)) onPass()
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
      <h3>🛠️ Final project: {project.title}</h3>
      <pre className="code">{project.task}</pre>
      <p>Example input used by Run:</p>
      <pre className="code">{project.inputs[0]}</pre>
      <CodeEditor language={track} label="Project code" value={code} onChange={onCode} onRun={run} />
      <button onClick={run}>▶ Run with the example</button>
      <button className="primary" onClick={check} disabled={busy}>Check my project</button>
      {message && <pre className="message">{message}</pre>}
    </div>
  )
}
