import { useEffect, useState } from 'react'
import { topics, trackNames } from '../languages/topics.js'

const SECONDS = 90

function pick(track, count) {
  const all = topics
    .filter((t) => t.track === track)
    .flatMap((t) => t.interview.map(([question, answer]) => ({ question, answer, title: t.title })))
  return all.sort(() => Math.random() - 0.5).slice(0, count)
}

export default function MockInterview({ language }) {
  const [questions, setQuestions] = useState(null)
  const [number, setNumber] = useState(0)
  const [show, setShow] = useState(false)
  const [time, setTime] = useState(SECONDS)
  const [weak, setWeak] = useState([])
  const card = questions?.[number]

  useEffect(() => {
    if (!card || show || time === 0) return
    const timer = setTimeout(() => setTime(time - 1), 1000)
    return () => clearTimeout(timer)
  }, [card, show, time])

  function start() {
    setQuestions(pick(language, 10))
    setNumber(0)
    setShow(false)
    setTime(SECONDS)
    setWeak([])
  }

  function rate(knewIt) {
    if (!knewIt) setWeak([...weak, card])
    setNumber(number + 1)
    setShow(false)
    setTime(SECONDS)
  }

  if (!questions) {
    return (
      <>
        <p>10 {trackNames[language]} questions, {SECONDS} seconds each. Answer out loud as if the interviewer is in front of you.</p>
        <button className="primary" onClick={start}>Start mock interview</button>
      </>
    )
  }

  if (!card) {
    return (
      <div className="example">
        <h3>You knew {questions.length - weak.length} of {questions.length}</h3>
        {weak.length > 0 && <p>Revise these:</p>}
        {weak.map((q) => <p key={q.question}><strong>{q.title}: {q.question}</strong><br />{q.answer}</p>)}
        <button className="primary" onClick={start}>Try again</button>
      </div>
    )
  }

  return (
    <div className="example">
      <p className="stage">Question {number + 1} of {questions.length} · {card.title} · {time > 0 ? `${time}s left` : "Time is up"}</p>
      <h3>{card.question}</h3>
      {!show ? (
        <button className="primary" onClick={() => setShow(true)}>Show answer</button>
      ) : (
        <>
          <p>{card.answer}</p>
          <button onClick={() => rate(true)}>✅ I knew it</button>
          <button onClick={() => rate(false)}>🔁 Revise again</button>
        </>
      )}
    </div>
  )
}
