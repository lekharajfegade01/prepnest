import { useState } from 'react'
import CodeActions from './CodeActions.jsx'
import CodeEditor from './CodeEditor.jsx'
import Output from './Output.jsx'
import { runCode } from '../run/runner.js'
import { engineOf } from '../languages/index.js'
import { logActivity } from '../activity.js'

export default function Example({ example, onWatch, language = 'python' }) {
  const [code, setCode] = useState(example.code)
  const [stdin, setStdin] = useState(example.stdin ?? '')
  const [output, setOutput] = useState(null)
  const [running, setRunning] = useState(false)

  async function run() {
    if (running) return
    setRunning(true)
    setOutput('Running...')
    logActivity('run', code, `Ran example: ${example.title}`)
    const result = await runCode(code, { stdin, language })
    setOutput(result)
    setRunning(false)
  }

  function reset() {
    setCode(example.code)
    setStdin(example.stdin ?? '')
    setOutput(null)
  }

  return (
    <section className="example">
      <h3>{example.title}</h3>
      <CodeEditor language={language} label={example.title} value={code} onChange={setCode} onRun={run} />
      {example.stdin !== undefined && (
        <label>
          Input (try another value)
          <textarea className="editor" rows="1" value={stdin} onChange={(event) => setStdin(event.target.value)} />
        </label>
      )}
      <button className="primary" onClick={run} disabled={running}>▶ Run</button>
      {engineOf(language).watch && <button onClick={() => onWatch({ code, stdin })}>👀 Watch step by step</button>}
      <button onClick={reset}>↺ Reset</button>
      <CodeActions code={code} stdin={stdin} />
      {output !== null && <Output result={output} />}
    </section>
  )
}
