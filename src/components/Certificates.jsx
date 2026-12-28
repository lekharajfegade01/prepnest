import { useMemo } from 'react'
import { topics, trackNames } from '../topics/index.js'
import { drawCertificate, toPdf } from '../certificate.js'
import { useStored } from '../useStored.js'
import { useSettled } from '../useSettled.js'
import Exam from './Exam.jsx'
import Project from './Project.jsx'
import CertificateView from './CertificateView.jsx'
import { TOTAL } from '../exam/paper.js'
import { signIn, useAccount } from '../cloud/account.js'

// What each certificate is called and the skills printed on it.
const COURSES = { python: 'Python Programming', sql: 'SQL and Databases', db: 'Database Programming with Python and SQL' }
const SKILLS = {
  python: 'Python basics · Functions · OOP · Data structures · Algorithms · APIs · Testing',
  sql: 'Queries · Joins · Grouping · Subqueries · Table design · Views · Indexes',
  db: 'Create, read, update and delete · Safe queries · Transactions',
}

const niceDate = (time) => new Date(time).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })

export default function Certificates({ name, isDone }) {
  // Per section: project, open test paper, lock time and pass date.
  const [exams, setExams] = useStored('py-exam', {})
  const update = (track) => (changes) => setExams((old) => ({ ...old, [track]: { ...old[track], ...changes } }))
  // The test and the certificate need a signed-in account.
  const { ready, user, checked } = useAccount()
  // The sample is redrawn only after typing stops, so the name box stays fast.
  const settledName = useSettled(name.trim())
  const signInFirst = (
    <>
      <span>🔑 Sign in with Google to take the test and get your certificate.</span>
      <button className="primary" disabled={!ready} onClick={signIn}>Sign in with Google</button>
    </>
  )

  return (
    <>
      <h2>🏆 My certificates</h2>
      <p>Finish all topics of a section, sign in, then pass its test with 80% to unlock the certificate.</p>
      {Object.keys(COURSES).map((track) => {
        const list = topics.filter((topic) => topic.track === track)
        const left = list.filter((topic) => !isDone(topic.id)).length
        const exam = exams[track] ?? {}
        const unlocked = exam.passed && user
        return (
          <div key={track} className="card">
            <strong>{trackNames[track]}</strong>
            {exam.passed && !user ? (
              signInFirst
            ) : exam.passed ? (
              <>
                <span>✅ Test passed with {exam.passed.score} marks.</span>
                {exam.passed.name ? (
                  <Certificate track={track} count={list.length} passed={exam.passed} />
                ) : name.trim() ? (
                  // Passes from before the name was saved with the result.
                  <>
                    <span>Your certificate will say <strong>{name.trim()}</strong>. This cannot be changed later.</span>
                    <button className="primary" onClick={() => update(track)({ passed: { ...exam.passed, name: name.trim() } })}>Use this name</button>
                  </>
                ) : (
                  <span>Type your name above to see your certificate.</span>
                )}
              </>
            ) : left ? (
              <span>🔒 Finish {left} more {left === 1 ? 'topic' : 'topics'}{track === 'db' ? ', the final project' : ''} and the test to unlock this certificate.</span>
            ) : track === 'db' && !exam.project ? (
              <Project code={exam.projectCode} onCode={(projectCode) => update(track)({ projectCode })} onPass={() => update(track)({ project: true })} />
            ) : !user ? (
              signInFirst
            ) : !checked ? (
              // Wait, so a lock or a result from another device is not missed.
              <span>⏳ Loading your account...</span>
            ) : (
              <Exam track={track} name={name.trim()} exam={exam} update={update(track)} />
            )}
            {!unlocked && !exam.paper && <Locked name={settledName} track={track} count={list.length} />}
          </div>
        )
      })}
    </>
  )
}

// Shows what the learner is working towards.
function Locked({ name, track, count }) {
  const src = useMemo(
    () => drawCertificate({ name: name || 'Your Name', course: COURSES[track], skills: SKILLS[track], count, score: 'yours', date: 'Your pass date', sample: true }).toDataURL('image/png'),
    [name, track, count],
  )
  return (
    <figure className="locked">
      <CertificateView src={src} alt={`Locked sample of the ${COURSES[track]} certificate`}>
        <span aria-hidden="true">🔒</span>
      </CertificateView>
      <figcaption>Sample. Tap it to see it big. Pass the test to unlock yours.</figcaption>
    </figure>
  )
}

function Certificate({ track, count, passed }) {
  const { name, score, at } = passed
  const canvas = useMemo(
    () => drawCertificate({ name, course: COURSES[track], skills: SKILLS[track], count, score: `${score} of ${TOTAL}`, date: niceDate(at) }),
    [name, score, at, track, count],
  )
  const src = useMemo(() => canvas.toDataURL('image/png'), [canvas])

  async function save(type) {
    const blob = type === 'pdf' ? toPdf(canvas) : await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'))
    const file = new File([blob], `PrepNest-${track}-certificate.${type}`, { type: blob.type })
    // Phones open the share sheet; other devices just download.
    if (navigator.maxTouchPoints > 0 && navigator.canShare?.({ files: [file] })) {
      await navigator.share({ files: [file] }).catch(() => {})
    } else {
      const link = document.createElement('a')
      link.href = URL.createObjectURL(file)
      link.download = file.name
      link.click()
      URL.revokeObjectURL(link.href)
    }
  }

  // Opens LinkedIn with the form filled in. The person checks it and saves it there.
  function addToLinkedIn() {
    const day = new Date(passed.at)
    const details = new URLSearchParams({
      startTask: 'CERTIFICATION_NAME',
      name: COURSES[track],
      organizationName: 'PrepNest',
      issueYear: day.getFullYear(),
      issueMonth: day.getMonth() + 1,
    })
    window.open(`https://www.linkedin.com/profile/add?${details}`, '_blank', 'noopener')
  }

  return (
    <>
      <CertificateView src={src} alt={`Certificate of completion for ${name}: ${COURSES[track]}`} />
      <button className="primary" onClick={() => save('pdf')}>📄 Get PDF</button>
      <button onClick={() => save('png')}>🖼️ Get image</button>
      <button onClick={addToLinkedIn}>💼 Add to LinkedIn</button>
    </>
  )
}
