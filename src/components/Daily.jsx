import { dayKey, streakOf, useActivity } from '../activity.js'
import { useStored } from '../useStored.js'

export default function Daily() {
  const days = useActivity()
  const [goal, setGoal] = useStored('py-goal', 5)
  const today = days[dayKey()] ?? 0

  // The last 5 weeks, oldest first.
  const calendar = Array.from({ length: 35 }, (_, i) => {
    const date = new Date()
    date.setDate(date.getDate() - (34 - i))
    return { key: dayKey(date), day: date.getDate(), count: days[dayKey(date)] ?? 0 }
  })

  return (
    <>
      <h2>🔥 Daily practice</h2>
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
        <span>Running code, checking a task and a correct quiz answer each count as one action.</span>
        <div className="calendar">
          {calendar.map(({ key, day, count }) => (
            <span key={key} title={`${key}: ${count} actions`} className={count >= goal ? 'full' : count ? 'some' : ''}>{day}</span>
          ))}
        </div>
        <span>Light green: practised. Dark green: goal reached.</span>
      </div>
    </>
  )
}
