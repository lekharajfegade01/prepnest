import { useState } from 'react'
import CodeActions from './CodeActions.jsx'
import CodeEditor from './CodeEditor.jsx'
import { runCode } from '../run/runner.js'
import { engineOf } from '../languages/index.js'
import { logActivity } from '../activity.js'

const clean = (text) => text.split('\n').map((line) => line.trimEnd()).join('\n').trim()

export default function Challenge({ challenge, passed, onPass, language, title }) {
  const [code, setCode] = useState(challenge.starter)
  const [message, setMessage] = useState(null)
  const [checking, setChecking] = useState(false)

  async function check() {
    if (checking) return
    setChecking(true)
    setMessage({ text: 'Checking...' })
    logActivity('task', `${title}\n${code}`, `Checked task: ${title}`)
    for (const test of challenge.tests) {
      const options = { stdin: test.stdin, echo: false, language }
      // Without listed outputs (SQL), the right answer is whatever the solution returns.
      const expected = engineOf(language).tests ? test.expected : clean((await runCode(challenge.solution, options)).output)
      const { ok, output } = await runCode(code, options)
      if (!ok || !code.trim() || clean(output) !== expected) {
        const input = test.stdin ? `For input:\n${test.stdin}\n\n` : ''
        setMessage({
          good: false,
          text: `Not yet.\n\n${input}Expected:\n${expected}\n\nYour output:\n${clean(output) || '(nothing)'}`,
        })
        setChecking(false)
        return
      }
    }
    setMessage({ good: true, text: 'Well done! Your answer is correct.' })
    setChecking(false)
    onPass()
  }

  return (
    <div>
      <h3>Practice task {passed && <span className="tick">✓ passed</span>}</h3>
      <p className="task">{challenge.task}</p>
      <CodeEditor language={language} label="Your answer" value={code} onChange={setCode} onRun={check} />
      <button className="primary" onClick={check} disabled={checking}>Check my answer</button>
      <CodeActions code={code} stdin={challenge.tests[0]?.stdin} />
      {message && <pre className={`message ${message.good ? 'right' : message.good === false ? 'wrong' : ''}`}>{message.text}</pre>}
      <details>
        <summary>Need a hint?</summary>
        <p>{challenge.hint}</p>
      </details>
      <details>
        <summary>Show one solution</summary>
        <pre className="code">{challenge.solution}</pre>
        <CodeActions code={challenge.solution} stdin={challenge.tests[0]?.stdin} />
      </details>
    </div>
  )
}
