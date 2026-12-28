import { useState } from 'react'
import { dayKey, streakOf, useActions, useActivity } from '../activity.js'
import { useStored } from '../useStored.js'

export default function Daily() {
  const days = useActivity()
  const actions = useActions()
  const [goal, setGoal] = useStored('py-goal', 5)
  const todayKey = dayKey()
  const today = days[todayKey] ?? 0
  const [picked, setPicked] = useState(todayKey)

  const listOf = (key) => Object.values(actions[key] ?? {})

  // The last 5 weeks, oldest first.
  const calendar = Array.from({ length: 35 }, (_, i) => {
    const date = new Date()
    date.setDate(date.getDate() - (34 - i))
    const key = dayKey(date)
    return { key, day: date.getDate(), count: days[key] ?? 0 }
  })

  const list = listOf(picked)
  const unlisted = (days[picked] ?? 0) - list.length

  return (
    <div className="grid">
      <div className="card">
        <strong>Streak: {streakOf(days)} day{streakOf(days) === 1 ? '' : 's'} in a row</strong>
        <span>Today: {today} of {goal} {today >= goal ? '✅ Goal reached!' : ''}</span>
        <progress value={Math.min(today, goal)} max={goal} />
        <label>
          Daily goal{' '}
          <select value={goal} onChange={(event) => setGoal(Number(event.target.value))}>
            {[3, 5, 10, 20].map((n) => <option key={n} value={n}>{n} actions</option>)}
          </select>
        </label>
        <details>
          <summary>What counts, and the colours</summary>
          <p>Light green: practised. Dark green: goal reached.</p>
          <p>Running code, checking a task and a correct quiz answer each count as one. Doing the same one again on the same day does not count.</p>
        </details>
        <div className="calendar">
          {calendar.map(({ key, day, count }) => (
            <button
              key={key}
              title={[`${key}: ${count} actions`, ...listOf(key)].join('\n')}
              aria-pressed={key === picked}
              className={count >= goal ? 'full' : count ? 'some' : ''}
              onClick={() => setPicked(key)}
            >
              {day}
            </button>
          ))}
        </div>
        <span>Tap a day to see what you did.</span>
      </div>
      <div className="card">
        <strong>{picked === todayKey ? 'Today' : picked}: {days[picked] ?? 0} action{days[picked] === 1 ? '' : 's'}</strong>
        {list.length > 0 && (
          <ol className="done-list">
            {list.map((text, i) => <li key={i}>{text}</li>)}
          </ol>
        )}
        {unlisted > 0 && <span>{list.length ? 'Plus ' : ''}{unlisted} with no details. Lists are kept for 7 days, starting from when this feature was added.</span>}
      </div>
    </div>
  )
}
