import { useState } from 'react'
import CodeEditor from './CodeEditor.jsx'
import Output from './Output.jsx'
import { runCode } from '../run/runner.js'
import { engineOf, getLanguage } from '../languages/index.js'
import { logActivity } from '../activity.js'

export default function Terminal({ code, setCode, stdin, setStdin, onWatch, language, full, toggleFull, onClose }) {
  const engine = engineOf(language)
  const [output, setOutput] = useState('')
  const [running, setRunning] = useState(false)

  async function run() {
    if (running) return
    setRunning(true)
    setOutput('Running... (the first run takes a few seconds)')
    logActivity('run', code, `Ran code: ${code.split('\n').find((line) => line.trim() && !/^\s*(#|--)/.test(line)) ?? 'comments'}`)
    const result = await runCode(code, { stdin, language, mode: 'keep' })
    setOutput(result)
    setRunning(false)
  }

  async function database(sqlText, mode) {
    setRunning(true)
    setOutput(await runCode(sqlText, { language, mode }))
    setRunning(false)
  }

  return (
    <section className="terminal" id="terminal">
      <header>
        <strong>{getLanguage(language).name} terminal</strong>
        <button className="run" title="Cmd+Enter" onClick={run} disabled={running}>▶ Run</button>
        {engine.watch && <button onClick={() => onWatch({ code, stdin })}>👀 Watch steps</button>}
        <button onClick={() => { setCode(''); setStdin(''); setOutput('') }}>Clear</button>
        <button className="full-button" onClick={toggleFull}>{full ? '🗗 Small view' : '⛶ Full view'}</button>
        <button className="close-button" onClick={onClose}>✕ Close</button>
      </header>
      {engine.tables && (
        <div>
          <button disabled={running} onClick={() => database("SELECT name AS my_tables, type FROM sqlite_master WHERE type IN ('table','view');", 'keep')}>Show tables</button>
          <button disabled={running} onClick={() => database('', 'reset')}>Reset data</button>
        </div>
      )}
      <CodeEditor language={language} label="Your code" value={code} onChange={setCode} onRun={run} />
      {engine.tables && (
        <p>Ready tables: students, courses, enrollments. You can create your own. They stay until you press Reset data or reload the page.</p>
      )}
      {engine.input && (
        <label>
          Input (one line for each input())
          <textarea rows="2" value={stdin} onChange={(event) => setStdin(event.target.value)} />
        </label>
      )}
      <span className="output-title">Output</span>
      <Output className="output" result={output || 'Press Run or Cmd+Enter'} />
    </section>
  )
}
