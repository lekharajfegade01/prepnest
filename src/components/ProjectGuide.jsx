import { useState } from 'react'
import CodeActions from './CodeActions.jsx'
import CodeEditor from './CodeEditor.jsx'
import OnComputer from './OnComputer.jsx'
import { runCode } from '../run/runner.js'
import { logActivity } from '../activity.js'
import { outputHas } from '../projects.js'

function download(name, text) {
  const link = document.createElement('a')
  link.href = URL.createObjectURL(new Blob([text], { type: 'text/plain' }))
  link.download = name
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 1000)
}

// One project: what you will build, then small steps with hints and the code.
export default function ProjectGuide({ project, language, left, saved, onSave }) {
  const { steps, computerOnly } = project
  const done = saved.done ?? {}
  const count = steps.filter((_, i) => done[i]).length
  const [at, setAt] = useState(() => Math.max(0, steps.findIndex((_, i) => !done[i])))
  const [tab, setTab] = useState(0)
  const [preview, setPreview] = useState(null)
  const code = saved.code ?? project.starter
  const finished = project.demo ?? steps.at(-1).code

  async function showPreview() {
    setPreview('Running...')
    const { output } = await runCode(finished, { stdin: steps.at(-1).stdin, language })
    setPreview(output || '(no output)')
  }

  const pass = () => onSave({ done: { ...done, [at]: true } })

  const stepButtons = (
    <nav className="tabs" aria-label="Steps">
      {steps.map((step, i) => (
        <button key={step.title} className={at === i ? 'active' : ''} title={step.title} onClick={() => setAt(i)}>
          {done[i] ? '✓' : ''} Step {i + 1}
        </button>
      ))}
    </nav>
  )
  const nextButton = done[at] && at < steps.length - 1 && <button className="primary" onClick={() => setAt(at + 1)}>Next step →</button>
  const cheer = count === steps.length && <p className="message right">🎉 You finished this project.</p>

  return (
    <article>
      <p className="stage">🛠️ Project</p>
      <h1>{project.title} <span className={`level ${project.level}`}>{project.level}</span></h1>
      <p>{project.goal}</p>

      <section className="example">
        <h3>What you will build</h3>
        {computerOnly ? (
          <pre className="screen">{project.sample}</pre>
        ) : (
          <>
            <button onClick={showPreview}>▶ Show me the finished program</button>
            {preview !== null && <pre className="screen">{preview}</pre>}
          </>
        )}
      </section>

      {left > 0 ? (
        <>
          <p className="analogy">🔒 Finish {left} more {left === 1 ? 'topic' : 'topics'} to open this project.</p>
          <h3>The steps</h3>
          <ol>{steps.map((step) => <li key={step.title}>{step.title}</li>)}</ol>
        </>
      ) : computerOnly ? (
        <>
          <p className="mistake">This one runs only on a computer: a web server cannot run inside the browser.</p>
          <h2>Set up your computer</h2>
          <OnComputer guide={project.computer} />
          <h2>Build it ({count} of {steps.length} done)</h2>
          {stepButtons}
          <h3>{steps[at].title}</h3>
          <p className="task">{steps[at].task}</p>
          {steps[at].files.map(([name, text]) => (
            <section key={name} className="example">
              <h3>{name}</h3>
              <pre className="screen">{text}</pre>
              <CodeActions code={text} send={false} />
              {/* Browsers rename files without a normal ending, so those are copied by hand. */}
              {/^[^.].*\./.test(name) && <button onClick={() => download(name, text)}>⬇️ Download</button>}
            </section>
          ))}
          {steps[at].run && (
            <>
              <p>Then run:</p>
              <pre className="screen">{steps[at].run}</pre>
              <CodeActions code={steps[at].run} send={false} />
            </>
          )}
          <p>
            {done[at] ? <span className="tick">✓ done</span> : <button className="primary" onClick={() => { logActivity('step', `${project.id} ${at}`, `Project step done: ${project.title}, step ${at + 1}`); pass() }}>It works: mark as done</button>}
            {' '}{nextButton}
          </p>
          {cheer}
        </>
      ) : (
        <>
          <nav className="tabs">
            <button className={tab === 0 ? 'active' : ''} onClick={() => setTab(0)}>Build it here</button>
            <button className={tab === 1 ? 'active' : ''} onClick={() => setTab(1)}>💻 On your computer</button>
          </nav>

          {/* Hidden, not removed, so the step you were on stays. */}
          <div hidden={tab !== 0}>
            <p>{count} of {steps.length} steps done. Your code is saved as you type.</p>
            {stepButtons}
            <Step
              key={at}
              step={steps[at]}
              passed={done[at]}
              language={language}
              code={code}
              starter={project.starter}
              onCode={(value) => onSave({ code: value })}
              onPass={pass}
            />
            {nextButton}
            {cheer}
          </div>

          {tab === 1 && (
            <>
              <p>
                <button onClick={() => download(project.file, code)}>⬇️ Download my code</button>
                <button onClick={() => download(project.file, finished)}>⬇️ Download the finished code</button>
              </p>
              <OnComputer guide={project.computer} />
            </>
          )}
        </>
      )}
    </article>
  )
}

function Step({ step, passed, language, code, starter, onCode, onPass }) {
  const [stdin, setStdin] = useState(step.stdin ?? '')
  const [output, setOutput] = useState(null)
  const [message, setMessage] = useState(null)
  const [busy, setBusy] = useState(false)

  async function run() {
    if (busy) return
    setBusy(true)
    setOutput('Running...')
    logActivity('run', code, `Ran project code: ${step.title}`)
    const result = await runCode(code, { stdin, language })
    setOutput(result.output || '(no output)')
    setBusy(false)
  }

  async function check() {
    if (busy) return
    setBusy(true)
    setOutput(null)
    setMessage({ text: 'Checking...' })
    logActivity('task', `${step.title}\n${code}`, `Checked project step: ${step.title}`)
    const result = await runCode(code, { stdin: step.stdin, echo: false, language })
    if (result.ok && outputHas(result.output, step.expect)) {
      setMessage({ good: true, text: 'Well done! This step works.' })
      onPass()
    } else {
      const input = step.stdin ? `The check typed this input:\n${step.stdin}\n\n` : ''
      setMessage({
        good: false,
        text: `Not yet.\n\n${input}Your output must contain these lines, in this order:\n${step.expect}\n\nYour output:\n${result.output || '(nothing)'}`,
      })
    }
    setBusy(false)
  }

  return (
    <section>
      <h3>{step.title} {passed && <span className="tick">✓ done</span>}</h3>
      <p className="task">{step.task}</p>
      <p>Your output must contain:</p>
      <pre className="screen">{step.expect}</pre>
      <details>
        <summary>Need a hint?</summary>
        <p>{step.hint}</p>
      </details>
      <CodeEditor label="Your project code" value={code} onChange={onCode} onRun={run} />
      {step.stdin !== undefined && (
        <label>
          Input (one line for each input(), filled in before you press Run)
          <textarea className="editor" rows={Math.min(8, stdin.split('\n').length)} value={stdin} onChange={(event) => setStdin(event.target.value)} />
        </label>
      )}
      <button className="primary" onClick={run} disabled={busy}>▶ Run</button>
      <button className="primary" onClick={check} disabled={busy}>Check this step</button>
      <button onClick={() => window.confirm('Delete your code for this project and start again?') && onCode(starter)}>↺ Start again</button>
      <CodeActions code={code} stdin={stdin} />
      {output !== null && <pre className="screen">{output}</pre>}
      {message && <pre className={`message ${message.good ? 'right' : message.good === false ? 'wrong' : ''}`}>{message.text}</pre>}
      <details>
        <summary>Show code for this step</summary>
        <pre className="code">{step.code}</pre>
        <CodeActions code={step.code} stdin={step.stdin} />
      </details>
    </section>
  )
}
