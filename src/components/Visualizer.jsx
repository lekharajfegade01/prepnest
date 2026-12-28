import { useEffect, useRef, useState } from 'react'
import ValueBox from './ValueBox.jsx'
import { runCode } from '../run/runner.js'

export default function Visualizer({ code, stdin, onClose }) {
  const [result, setResult] = useState(null)
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [speed, setSpeed] = useState(900)
  const dialog = useRef(null)

  useEffect(() => {
    if (!dialog.current.open) dialog.current.showModal()
    // Step by step exists for Python only.
    runCode(code, { stdin, trace: true }).then(setResult)
  }, [code, stdin])

  const steps = result?.steps ?? []
  const last = Math.max(0, steps.length - 1)

  useEffect(() => {
    if (!playing) return
    if (index >= last) return setPlaying(false)
    const timer = setTimeout(() => setIndex(index + 1), speed)
    return () => clearTimeout(timer)
  }, [playing, index, last, speed])

  const step = steps[index]
  const before = steps[index - 1]
  const changed = (scope, variable) =>
    Boolean(before) && JSON.stringify(before[scope].find((v) => v.name === variable.name)) !== JSON.stringify(variable)

  function move(to) {
    setPlaying(false)
    setIndex(Math.min(last, Math.max(0, to)))
  }

  function explain() {
    if (step.returns != null) return `${step.where}() is finished and gives back ${step.returns}.`
    if (step.line == null) return '🎉 The program has finished.'
    return `Line ${step.line} is about to run${step.where ? ` inside ${step.where}()` : ''}.`
  }

  const group = (title, scope) => (
    <>
      <h4>{title}</h4>
      <div className="variables">
        {step[scope].map((v) => <ValueBox key={v.name} variable={v} changed={changed(scope, v)} />)}
        {step[scope].length === 0 && <em>Nothing stored yet</em>}
      </div>
    </>
  )

  return (
    <dialog ref={dialog} className="visualizer" onClose={onClose}>
      <header>
        <h2>👀 Step by step</h2>
        <button onClick={onClose}>✕ Close</button>
      </header>

      {!result && <p>Preparing the simulation...</p>}
      {result && !step && <pre className="message wrong">{result.error || result.output}</pre>}

      {step && (
        <>
          <p className="explain">{explain()}</p>
          <div className="columns">
            <ol className="lines">
              {code.split('\n').map((line, i) => (
                <li key={i} className={step.line === i + 1 ? 'current' : ''}>
                  <span>{i + 1}</span>{line || ' '}
                </li>
              ))}
            </ol>
            <div>
              {step.where && group(`Inside ${step.where}()`, 'locals')}
              {group('Memory (variables)', 'globals')}
              <h4>Screen</h4>
              <pre className="screen">{step.output || ' '}</pre>
              {index === last && result.error && <pre className="message wrong">{result.error}</pre>}
            </div>
          </div>

          <div className="controls">
            <button onClick={() => move(0)}>⏮ Start</button>
            <button onClick={() => move(index - 1)} disabled={index === 0}>◀ Back</button>
            <button className="primary" onClick={() => move(index + 1)} disabled={index === last}>Next step ▶</button>
            <button onClick={() => { if (index === last) setIndex(0); setPlaying(!playing) }}>
              {playing ? '⏸ Pause' : '⏵ Auto play'}
            </button>
            <select aria-label="Speed" value={speed} onChange={(event) => setSpeed(Number(event.target.value))}>
              <option value="1600">Slow</option>
              <option value="900">Normal</option>
              <option value="350">Fast</option>
            </select>
            <input type="range" aria-label="Step" min="0" max={last} value={index} onChange={(event) => move(Number(event.target.value))} />
            <span>Step {index + 1} of {steps.length}</span>
          </div>
        </>
      )}
    </dialog>
  )
}
