import { useState } from 'react'
import { logActivity } from '../activity.js'

export default function Quiz({ questions, passed, onPass }) {
  const [answers, setAnswers] = useState({})

  function choose(question, option) {
    const next = { ...answers, [question]: option }
    // Count a question once, when it is first answered correctly.
    if (option === questions[question].answer && answers[question] !== option) logActivity()
    setAnswers(next)
    if (questions.every((q, i) => next[i] === q.answer)) onPass()
  }

  return (
    <div>
      <h3>Check your understanding {passed && <span className="tick">✓ passed</span>}</h3>
      {questions.map((q, i) => (
        <fieldset key={i}>
          <legend>{q.q}</legend>
          {q.options.map((option, j) => (
            <button
              key={j}
              className={answers[i] === j ? (j === q.answer ? 'right' : 'wrong') : ''}
              onClick={() => choose(i, j)}
            >
              {option}
            </button>
          ))}
          {answers[i] !== undefined && <p>{answers[i] === q.answer ? 'Correct!' : 'Not quite, try again.'}</p>}
        </fieldset>
      ))}
    </div>
  )
}
