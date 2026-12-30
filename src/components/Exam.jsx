import { useEffect, useState } from 'react'
import CodeEditor from './CodeEditor.jsx'
import { runCode } from '../run/runner.js'
import { logActivity } from '../activity.js'
import { getLanguage } from '../languages/index.js'
import { isCorrect } from '../exam/check.js'
import { CODING_MARKS, LOCK_MS, PASS, TOTAL, makePaper, paperIds, theoryPool } from '../exam/paper.js'

const when = (time) => new Date(time).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })

// `exam` is what is saved for this section: the open paper, answers, lock time and last result.
export default function Exam({ track, name, exam, update }) {
  const [now, setNow] = useState(Date.now)
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 30000)
    return () => clearInterval(timer)
  }, [])

  const locked = exam.lockedUntil > Math.max(now, Date.now())

  function start() {
    logActivity('exam', track, `Started a final test: ${getLanguage(track).name}`)
    // The name is kept with the paper, so it is fixed once the test starts.
    update({ paper: { ...makePaper(track, exam.previous), name }, answers: {}, code: {}, result: null })
  }

  if (exam.paper) return <Paper track={track} exam={exam} update={update} />

  return (
    <>
      {exam.result && (
        <div role="status">
          <strong>Last score: {exam.result.score} of {TOTAL}. You need {PASS}.</strong>
          {exam.result.revise.length > 0 && <p>Revise these before the next try: {exam.result.revise.join(', ')}.</p>}
        </div>
      )}
      {locked ? (
        <span>⏳ The test opens again on {when(exam.lockedUntil)}. Use this time to prepare.</span>
      ) : (
        <>
          <span>📝 Test: {TOTAL - 3 * CODING_MARKS} theory questions and 3 coding questions. You need 80% ({PASS} of {TOTAL} marks). If you do not pass, it is locked for 24 hours.</span>
          <span>
            {name
              ? <>Your certificate will say <strong>{name}</strong>. Check the spelling: it cannot be changed after you start.</>
              : 'Type your name above first. It goes on your certificate.'}
          </span>
          <button className="primary" onClick={start} disabled={!name}>Start the test</button>
        </>
      )}
    </>
  )
}

function Paper({ track, exam, update }) {
  const { paper, answers = {}, code = {} } = exam
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [outputs, setOutputs] = useState({})
  const pool = theoryPool(track)
  const theory = paper.theory.map((item) => ({ ...item, question: pool.find((q) => q.id === item.id) })).filter((item) => item.question)
  const tasks = paper.coding.map((id) => getLanguage(track).exam.coding.find((q) => q.id === id)).filter(Boolean)
  const codeOf = (task) => code[task.id] ?? task.starter

  async function tryRun(task) {
    const { output } = await runCode(codeOf(task), { stdin: task.inputs[0], echo: false, language: track })
    setOutputs((old) => ({ ...old, [task.id]: output || '(nothing)' }))
  }

  async function submit() {
    const missing = theory.filter((item) => answers[item.id] === undefined).length
    if (!window.confirm(missing ? `${missing} theory questions are not answered. Submit anyway?` : 'Submit your test? You cannot change it after this.')) return
    setBusy(true)
    setError('')
    try {
      let score = 0
      const revise = new Set()
      for (const { id, question } of theory) {
        if (answers[id] === question.answer) score += 1
        else revise.add(question.topic)
      }
      for (const [i, task] of tasks.entries()) {
        if (await isCorrect(codeOf(task), task, track)) score += CODING_MARKS
        else revise.add(`coding question ${i + 1}`)
      }
      const passed = score >= PASS
      update({
        paper: null,
        answers: null,
        code: null,
        previous: paperIds(paper),
        result: passed ? null : { score, revise: [...revise] },
        lockedUntil: passed ? 0 : Date.now() + LOCK_MS,
        ...(passed && { passed: { at: Date.now(), score, name: paper.name ?? '' } }),
      })
    } catch {
      setError('Could not check your code. Connect to the internet and submit again. Your answers are kept.')
      setBusy(false)
    }
  }

  return (
    <div className="exam">
      <span>Your answers are saved. Submit when you are ready.</span>
      <h3>Part 1: Theory (1 mark each)</h3>
      {theory.map(({ id, order, question }, n) => (
        <fieldset key={id}>
          <legend>{n + 1}. {question.q}</legend>
          {order.map((i) => (
            <button key={i} className={answers[id] === i ? 'chosen' : ''} aria-pressed={answers[id] === i}
              onClick={() => update({ answers: { ...answers, [id]: i } })}>
              {question.options[i]}
            </button>
          ))}
        </fieldset>
      ))}

      <h3>Part 2: Coding ({CODING_MARKS} marks each)</h3>
      {tasks.map((task, n) => (
        <section key={task.id}>
          <p className="task">{n + 1}. {task.task}</p>
          {task.inputs[0] && <p>Example input:</p>}
          {task.inputs[0] && <pre className="code">{task.inputs[0]}</pre>}
          <CodeEditor language={track} label={`Coding answer ${n + 1}`} value={codeOf(task)} onRun={() => tryRun(task)}
            onChange={(value) => update({ code: { ...code, [task.id]: value } })} />
          <button onClick={() => tryRun(task)}>▶ Run with the example</button>
          {outputs[task.id] && <pre className="message">{outputs[task.id]}</pre>}
        </section>
      ))}

      {error && <p role="alert">{error}</p>}
      <button className="primary" onClick={submit} disabled={busy}>{busy ? 'Checking...' : 'Submit test'}</button>
    </div>
  )
}
