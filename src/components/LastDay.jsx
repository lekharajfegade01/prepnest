import { useState } from 'react'
import Example from './Example.jsx'
import MockInterview from './MockInterview.jsx'
import { topics } from '../topics/index.js'
import { plan, mustDo, hr } from '../topics/last-day.js'
import { useStored } from '../useStored.js'

const TABS = ['1. Plan', '2. Quick revision', '3. Must-do code', '4. Mock interview', '5. HR questions']

export default function LastDay({ onWatch }) {
  const [tab, setTab] = useState(0)
  const [done, setDone] = useStored('py-lastday', {})

  return (
    <article>
      <h1>🔥 1 day before the interview</h1>
      <nav className="tabs">
        {TABS.map((name, i) => <button key={name} className={tab === i ? 'active' : ''} onClick={() => setTab(i)}>{name}</button>)}
      </nav>

      {tab === 0 && (
        <>
          <p>About 6 hours. Do not learn big new topics today. Revise and practise.</p>
          {plan.map(([time, work], i) => (
            <label key={work} className="example plan">
              <input type="checkbox" checked={Boolean(done[i])} onChange={(e) => setDone({ ...done, [i]: e.target.checked })} />
              <strong>{time}</strong> {work}
            </label>
          ))}
        </>
      )}

      {tab === 1 && (
        <>
          <p>Click a topic. Read it, close it, then say it in your own words.</p>
          {topics.map((t) => (
            <details key={t.id} className="question">
              <summary>{t.track === 'sql' ? '🗄️' : '🐍'} {t.title}</summary>
              <p className="definition"><strong>Definition:</strong> {t.definition}</p>
              <p>💡 {t.analogy}</p>
              <ul>{t.explain.map((line) => <li key={line}>{line}</li>)}</ul>
              <p className="mistake"><strong>Common mistake:</strong> {t.mistake}</p>
              {t.interview.map(([question, answer]) => <p key={question}><strong>{question}</strong><br />{answer}</p>)}
            </details>
          ))}
        </>
      )}

      {tab === 2 &&
        mustDo.map((id) => {
          const topic = topics.find((t) => t.id === id)
          return (
            <section key={id}>
              <h2>{topic.title}</h2>
              <p>First write it yourself in the terminal, then compare.</p>
              {topic.examples.map((example) => (
                <details key={example.title} className="question">
                  <summary>{example.title}</summary>
                  <Example example={example} onWatch={onWatch} language={topic.track} />
                </details>
              ))}
            </section>
          )
        })}

      {/* Stays mounted so switching tabs does not end the interview. */}
      <div hidden={tab !== 3}><MockInterview /></div>

      {tab === 4 && hr.map(([question, answer]) => (
        <details key={question} className="question">
          <summary>{question}</summary>
          <p>{answer}</p>
        </details>
      ))}
    </article>
  )
}
