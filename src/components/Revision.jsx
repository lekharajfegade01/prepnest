import { useState } from 'react'
import { topics } from '../topics/index.js'

const questions = topics.flatMap((topic) =>
  topic.interview.map(([question, answer]) => ({ question, answer, title: topic.title, track: topic.track })),
)

export default function Revision() {
  const [track, setTrack] = useState('all')
  const [number, setNumber] = useState(() => Math.floor(Math.random() * questions.length))
  const [show, setShow] = useState(false)
  const card = questions[number]

  function next(chosen = track) {
    const choices = questions
      .map((q, i) => i)
      .filter((i) => i !== number && (chosen === 'all' || questions[i].track === chosen))
    setNumber(choices[Math.floor(Math.random() * choices.length)])
    setShow(false)
  }

  return (
    <article>
      <h1>🎯 Revision</h1>
      <p>A random interview question. Answer out loud, then check.</p>
      <nav className="tabs">
        {[['all', 'Both'], ['python', 'Python'], ['sql', 'SQL']].map(([id, name]) => (
          <button key={id} className={track === id ? 'active' : ''} onClick={() => { setTrack(id); next(id) }}>{name}</button>
        ))}
      </nav>
      <section className="example">
        <p className="stage">{card.title}</p>
        <h2>{card.question}</h2>
        {show && <p>{card.answer}</p>}
        <button onClick={() => setShow(!show)}>{show ? 'Hide answer' : 'Show answer'}</button>
        <button className="primary" onClick={() => next()}>Next question →</button>
      </section>
    </article>
  )
}
