import { useState } from 'react'
import CodeEditor from './CodeEditor.jsx'
import { runPython } from '../python/runner.js'
import { logActivity } from '../activity.js'

export default function Terminal({ code, setCode, stdin, setStdin, onWatch, language, full, toggleFull }) {
  const sql = language === 'sql'
  const [output, setOutput] = useState('')
  const [running, setRunning] = useState(false)

  async function run() {
    if (running) return
    setRunning(true)
    setOutput('Running... (the first run takes a few seconds)')
    logActivity()
    const result = await runPython(code, { stdin, language, mode: 'keep' })
    setOutput(result.output || '(no output)')
    setRunning(false)
  }

  async function database(sqlText, mode) {
    setRunning(true)
    setOutput((await runPython(sqlText, { language, mode })).output)
    setRunning(false)
  }

  return (
    <section className="terminal" id="terminal">
      <header>
        <strong>{sql ? 'SQL terminal' : language === 'db' ? 'Python + SQL terminal' : 'Python terminal'}</strong>
        <button onClick={run} disabled={running}>▶ Run</button>
        {!sql && <button onClick={() => onWatch({ code, stdin })}>👀 Watch steps</button>}
        <button onClick={() => { setCode(''); setStdin(''); setOutput('') }}>Clear</button>
        <button className="full-button" onClick={toggleFull}>{full ? '🗗 Small view' : '⛶ Full view'}</button>
      </header>
      {sql && (
        <div>
          <button disabled={running} onClick={() => database("SELECT name AS my_tables, type FROM sqlite_master WHERE type IN ('table','view');", 'keep')}>Show tables</button>
          <button disabled={running} onClick={() => database('', 'reset')}>Reset data</button>
        </div>
      )}
      <CodeEditor label="Your code" value={code} onChange={setCode} onRun={run} />
      {sql ? (
        <p>Ready tables: students, courses, enrollments. You can create your own. They stay until you press Reset data or reload the page.</p>
      ) : (
        <label>
          Input (one line for each input())
          <textarea rows="2" value={stdin} onChange={(event) => setStdin(event.target.value)} />
        </label>
      )}
      <pre aria-live="polite">{output || 'Press Run or Cmd+Enter'}</pre>
    </section>
  )
}
