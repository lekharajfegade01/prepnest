import { topics, trackNames } from '../topics/index.js'
import { drawCertificate, toPdf } from '../certificate.js'
import { useStored } from '../useStored.js'
import Exam from './Exam.jsx'
import Project from './Project.jsx'
import { signIn, useAccount } from '../cloud/account.js'

const COURSES = { python: 'Python Interview Preparation', sql: 'SQL Interview Preparation', db: 'Python + SQL (CRUD)' }

const niceDate = (time) => new Date(time).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })

export default function Certificates({ name, isDone }) {
  // Per section: project, open test paper, lock time and pass date.
  const [exams, setExams] = useStored('py-exam', {})
  const update = (track) => (changes) => setExams((old) => ({ ...old, [track]: { ...old[track], ...changes } }))
  // The test and the certificate need a signed-in account.
  const { ready, user, checked } = useAccount()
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
                {name.trim()
                  ? <Certificate name={name.trim()} track={track} count={list.length} date={niceDate(exam.passed.at)} />
                  : <span>Type your name above to see your certificate.</span>}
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
              <Exam track={track} exam={exam} update={update(track)} />
            )}
            {!unlocked && !exam.paper && <Locked name={name.trim()} track={track} count={list.length} />}
          </div>
        )
      })}
    </>
  )
}

// Shows what the learner is working towards.
function Locked({ name, track, count }) {
  const canvas = drawCertificate({ name: name || 'Your Name', course: COURSES[track], count, date: 'Your pass date', sample: true })
  return (
    <figure className="locked">
      <img className="certificate" src={canvas.toDataURL('image/png')} alt={`Locked sample of the ${COURSES[track]} certificate`} />
      <span aria-hidden="true">🔒</span>
      <figcaption>Sample. Pass the test to unlock yours.</figcaption>
    </figure>
  )
}

function Certificate({ name, track, count, date }) {
  const canvas = drawCertificate({ name, course: COURSES[track], count, date })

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

  return (
    <>
      <img className="certificate" src={canvas.toDataURL('image/png')} alt={`Certificate of completion for ${name}: ${COURSES[track]}`} />
      <button className="primary" onClick={() => save('pdf')}>📄 Get PDF</button>
      <button onClick={() => save('png')}>🖼️ Get image</button>
    </>
  )
}
