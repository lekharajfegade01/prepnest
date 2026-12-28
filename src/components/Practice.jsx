import { useState } from 'react'
import Quiz from './Quiz.jsx'
import Challenge from './Challenge.jsx'
import { trackNames } from '../languages/topics.js'

// Only questions and tasks, no lessons. Nothing is locked here.
export default function Practice({ topics, progress, isDone, onProgress }) {
  const [todoOnly, setTodoOnly] = useState(false)
  // A topic's questions are built when it is first opened, then kept.
  const [opened, setOpened] = useState({})

  return (
    <article>
      <h1>📝 {trackNames[topics[0].track]} practice</h1>
      <p>Only quizzes and coding tasks. Pick any topic.</p>
      <p>{topics.filter((t) => isDone(t.id)).length} of {topics.length} topics done</p>
      <nav className="tabs">
        <button className={todoOnly ? '' : 'active'} onClick={() => setTodoOnly(false)}>All</button>
        <button className={todoOnly ? 'active' : ''} onClick={() => setTodoOnly(true)}>Not done</button>
      </nav>
      {topics.map((topic) => (
        <details
          key={topic.id}
          className="question"
          hidden={todoOnly && isDone(topic.id) && !opened[topic.id]}
          onToggle={(event) => event.target === event.currentTarget && event.target.open && setOpened((old) => ({ ...old, [topic.id]: true }))}
        >
          <summary>
            {isDone(topic.id) ? '✅' : '○'} {topic.title} <span className={`level ${topic.level}`}>{topic.level}</span>
          </summary>
          {opened[topic.id] && (
            <>
              <Quiz questions={topic.quiz} passed={progress[topic.id]?.quiz} onPass={() => onProgress(topic.id, 'quiz')} />
              {topic.challenge && (
                <Challenge title={topic.title} challenge={topic.challenge} language={topic.track} passed={progress[topic.id]?.task} onPass={() => onProgress(topic.id, 'task')} />
              )}
            </>
          )}
        </details>
      ))}
    </article>
  )
}
