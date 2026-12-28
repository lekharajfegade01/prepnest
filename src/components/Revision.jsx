import { useState } from 'react'
import { topics, trackNames } from '../languages/topics.js'

const questions = topics.flatMap((topic) =>
  topic.interview.map(([question, answer]) => ({ question, answer, title: topic.title, track: topic.track })),
)

export default function Revision({ language }) {
  const cards = questions.filter((q) => q.track === language)
  const [number, setNumber] = useState(() => Math.floor(Math.random() * cards.length))
  const [show, setShow] = useState(false)
  const card = cards[number]

  function next() {
    // Jump ahead by 1 or more, so the same question never comes twice in a row.
    setNumber((number + 1 + Math.floor(Math.random() * (cards.length - 1))) % cards.length)
    setShow(false)
  }

  return (
    <article>
      <h1>🎯 {trackNames[language]} revision</h1>
      <p>A random interview question. Answer out loud, then check.</p>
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
