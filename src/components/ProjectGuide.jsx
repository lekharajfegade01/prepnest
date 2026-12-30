import { useState } from 'react'
import CodeActions from './CodeActions.jsx'
import CodeEditor from './CodeEditor.jsx'
import Output from './Output.jsx'
import OnComputer from './OnComputer.jsx'
import { runCode } from '../run/runner.js'
import { logActivity } from '../activity.js'
import { outputHas } from '../projects.js'
import { getLanguage } from '../languages/index.js'

function download(name, text) {
  const link = document.createElement('a')
  link.href = URL.createObjectURL(new Blob([text], { type: 'text/plain' }))
  link.download = name
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 1000)
}

// One project: the question first, then small questions with hints and the code.
export default function ProjectGuide({ project, language, left, toFinish, saved, onSave }) {
  const { steps, computerOnly } = project
  const done = saved.done ?? {}
  const count = steps.filter((_, i) => done[i]).length
  const [at, setAt] = useState(() => Math.max(0, steps.findIndex((_, i) => !done[i])))
  const [tab, setTab] = useState(0)
  const code = saved.code ?? project.starter
  const finished = project.demo ?? steps.at(-1).code

  const pass = () => onSave({ done: { ...done, [at]: true } })

  // Answers stay closed until every topic of this course has its tick.
  const locked = toFinish > 0 && (
    <p className="analogy">🔒 Answers open when all {getLanguage(language).name} topics have a ✓ ({toFinish} left). Finish the full course to see them.</p>
  )

  // Coding projects ask small questions. A computer project has steps to follow.
  const word = computerOnly ? 'Step' : 'Question'
  const stepButtons = (
    <nav className="tabs" aria-label={`${word}s`}>
      {steps.map((step, i) => (
        <button key={step.title} className={at === i ? 'active' : ''} title={step.title} onClick={() => setAt(i)}>
          {done[i] ? '✓' : ''} {computerOnly ? `Step ${i + 1}` : `Q${i + 1}`}
        </button>
      ))}
    </nav>
  )
  const nextButton = done[at] && at < steps.length - 1 && <button className="primary" onClick={() => setAt(at + 1)}>Next {word.toLowerCase()} →</button>
  const cheer = count === steps.length && <p className="message right">🎉 You finished this project.</p>

  return (
    <article>
      <p className="stage">🛠️ Project</p>
      <h1>{project.title} <span className={`level ${project.level}`}>{project.level}</span></h1>

      <section className="example">
        <h2>📋 The question</h2>
        <p>{project.question}</p>
        <strong>{language === 'sql' ? 'Answer these:' : computerOnly ? 'It must have:' : 'Your program must:'}</strong>
        <ol>{project.must.map((line) => <li key={line}>{line}</li>)}</ol>
        <h3>{language === 'sql' ? 'The answers should look like this' : 'Example of the finished program'}</h3>
        <pre className="screen sample">{project.sample}</pre>
        <p><small>You will use: {project.skills}.</small></p>
      </section>

      {left > 0 ? (
        <>
          <p className="analogy">🔒 Finish {left} more {left === 1 ? 'topic' : 'topics'} to open this project.</p>
          <h3>{word}s you will solve</h3>
          <ol>{steps.map((step) => <li key={step.title}>{step.title}</li>)}</ol>
        </>
      ) : computerOnly ? (
        <>
          <p className="mistake">This one runs only on a computer: a web server cannot run inside the browser.</p>
          <h2>Set up your computer</h2>
          <OnComputer guide={project.computer} />
          <h2>Build it ({count} of {steps.length} done)</h2>
          {stepButtons}
          <h3>Step {at + 1}: {steps[at].title}</h3>
          <p className="task">{steps[at].task}</p>
          {locked}
          {steps[at].files.map(([name, text]) => (
            <section key={name} className="example">
              <h3>{name}</h3>
              {!locked && (
                <>
                  <pre className="screen">{text}</pre>
                  <CodeActions code={text} send={false} />
                  {/* Browsers rename files without a normal ending, so those are copied by hand. */}
                  {/^[^.].*\./.test(name) && <button onClick={() => download(name, text)}>⬇️ Download</button>}
                </>
              )}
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
            <h2>Solve it in small questions</h2>
            <p>{count} of {steps.length} done. Your code is saved as you type.</p>
            {stepButtons}
            <Step
              key={at}
              number={at + 1}
              total={steps.length}
              step={steps[at]}
              passed={done[at]}
              language={language}
              code={code}
              starter={project.starter}
              onCode={(value) => onSave({ code: value })}
              onPass={pass}
              locked={locked}
            />
            {nextButton}
            {cheer}
          </div>

          {tab === 1 && (
            <>
              <p>
                <button onClick={() => download(project.file, code)}>⬇️ Download my code</button>
                {!locked && <button onClick={() => download(project.file, finished)}>⬇️ Download the finished code</button>}
              </p>
              {locked}
              <OnComputer guide={project.computer} />
            </>
          )}
        </>
      )}
    </article>
  )
}

function Step({ number, total, step, passed, language, code, starter, onCode, onPass, locked }) {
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
    setOutput(result)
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
      setMessage({ good: true, text: 'Well done! Your answer is right.' })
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
      <h3>Question {number} of {total}: {step.title} {passed && <span className="tick">✓ done</span>}</h3>
      <p className="task">{step.task}</p>
      <p>Your output must contain:</p>
      <pre className="screen">{step.expect}</pre>
      <details>
        <summary>Need a hint?</summary>
        <p>{step.hint}</p>
      </details>
      <CodeEditor language={language} label="Your project code" value={code} onChange={onCode} onRun={run} />
      {step.stdin !== undefined && (
        <label>
          Input (one line for each input(), filled in before you press Run)
          <textarea className="editor" rows={Math.min(8, stdin.split('\n').length)} value={stdin} onChange={(event) => setStdin(event.target.value)} />
        </label>
      )}
      <button className="primary" onClick={run} disabled={busy}>▶ Run</button>
      <button className="primary" onClick={check} disabled={busy}>Check my answer</button>
      <button onClick={() => window.confirm('Delete your code for this project and start again?') && onCode(starter)}>↺ Start again</button>
      <CodeActions code={code} stdin={stdin} />
      {output !== null && <Output result={output} />}
      {message && <pre className={`message ${message.good ? 'right' : message.good === false ? 'wrong' : ''}`}>{message.text}</pre>}
      {locked || (
        <details>
          <summary>Show the answer</summary>
          <pre className="code">{step.code}</pre>
          <CodeActions code={step.code} stdin={step.stdin} />
        </details>
      )}
    </section>
  )
}
