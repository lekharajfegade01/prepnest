import { useState } from 'react'
import CodeActions from './CodeActions.jsx'
import Quiz from './Quiz.jsx'
import Challenge from './Challenge.jsx'
import Example from './Example.jsx'
import OnComputer from './OnComputer.jsx'
import { engineOf } from '../languages/index.js'

const TABS = ['1. Learn', '2. Examples', '3. Practice', '4. Interview']

export default function Lesson({ topic, progress, onProgress, onWatch, onNext, canGoNext }) {
  const [tab, setTab] = useState(0)
  const tabs = topic.computer ? [...TABS, '5. 💻 On your computer'] : TABS

  return (
    <article>
      <p className="stage">{topic.stage}</p>
      <h1>{topic.title} <span className={`level ${topic.level}`}>{topic.level}</span></h1>
      <nav className="tabs">
        {tabs.map((name, i) => (
          <button key={name} className={tab === i ? 'active' : ''} onClick={() => setTab(i)}>{name}</button>
        ))}
      </nav>

      {tab === 0 && (
        <>
          {topic.analogy && <p className="analogy">💡 {topic.analogy}</p>}
          <p className="definition"><strong>Definition:</strong> {topic.definition}</p>
          {topic.explain.map((text, i) => <p key={i}>{text}</p>)}
          {topic.mistake && <p className="mistake"><strong>Common mistake:</strong> {topic.mistake}</p>}
          {engineOf(topic.track).watch && !topic.readOnly && <button onClick={() => onWatch(topic.examples[0])}>👀 See it happen, step by step</button>}
        </>
      )}

      {/* Hidden, not removed, so your edits stay when you switch tabs. */}
      <div hidden={tab !== 1}>
        <p>{topic.readOnly ? 'Read these and type them on your own computer.' : 'Change anything in the code, then run it. You cannot break anything.'}</p>
        {topic.computer && <button onClick={() => setTab(4)}>💻 How to run this on your computer</button>}
        {topic.examples.map((example) =>
          topic.readOnly ? (
            <section key={example.title} className="example">
              <h3>{example.title}</h3>
              <pre className="screen">{example.code}</pre>
              <CodeActions code={example.code} send={false} />
            </section>
          ) : (
            <Example key={example.title} example={example} onWatch={onWatch} language={topic.track} />
          ),
        )}
      </div>

      {/* Kept mounted so answers are not lost when switching tabs. */}
      <div hidden={tab !== 2}>
        <Quiz questions={topic.quiz} passed={progress.quiz} onPass={() => onProgress('quiz')} />
        {topic.challenge && <Challenge title={topic.title} challenge={topic.challenge} language={topic.track} passed={progress.task} onPass={() => onProgress('task')} />}
      </div>

      {tab === 3 && (
        <>
          <p>Say your answer out loud first, then click to check it.</p>
          {topic.interview.map(([question, answer]) => (
            <details key={question} className="question">
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </>
      )}

      {tab === 4 && <OnComputer guide={topic.computer} />}

      <footer>
        {tab < 2 ? (
          <button className="primary" onClick={() => setTab(tab + 1)}>Continue →</button>
        ) : (
          <>
            <button className="primary" onClick={onNext} disabled={!canGoNext}>Next topic →</button>
            {!canGoNext && <span>{topic.challenge ? 'Pass the quiz and the task to unlock the next topic.' : 'Pass the quiz to unlock the next topic.'}</span>}
          </>
        )}
      </footer>
    </article>
  )
}
