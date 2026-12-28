import { useState } from 'react'
import { logActivity } from '../activity.js'
import { shuffle } from '../exam/paper.js'

export default function Quiz({ questions, passed, onPass }) {
  const [answers, setAnswers] = useState({})
  // A new order of options each time, so the place of the right one gives nothing away.
  const [orders] = useState(() => questions.map((q) => shuffle(q.options.map((_, i) => i))))

  function choose(question, option) {
    const next = { ...answers, [question]: option }
    // A question counts when answered correctly, once a day.
    const { q: text, options, answer } = questions[question]
    if (option === answer) logActivity('quiz', [text, ...options].join('\n'), `Quiz: ${text}`)
    setAnswers(next)
    if (questions.every((q, i) => next[i] === q.answer)) onPass()
  }

  return (
    <div>
      <h3>Check your understanding {passed && <span className="tick">✓ passed</span>}</h3>
      {questions.map((q, i) => (
        <fieldset key={i}>
          <legend>{q.q}</legend>
          {orders[i].map((j) => (
            <button
              key={j}
              className={answers[i] === j ? (j === q.answer ? 'right' : 'wrong') : ''}
              onClick={() => choose(i, j)}
            >
              {q.options[j]}
            </button>
          ))}
          {answers[i] !== undefined && <p>{answers[i] === q.answer ? 'Correct!' : 'Not quite, try again.'}</p>}
        </fieldset>
      ))}
    </div>
  )
}
