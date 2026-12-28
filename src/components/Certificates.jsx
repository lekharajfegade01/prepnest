import { useMemo, useState } from 'react'
import { leftToOpen, topics } from '../languages/topics.js'
import { getLanguage, languages } from '../languages/index.js'
import { drawCertificate, toPdf } from '../certificate.js'
import { useSettled } from '../useSettled.js'
import Exam from './Exam.jsx'
import Project from './Project.jsx'
import CertificateView from './CertificateView.jsx'
import { TOTAL } from '../exam/paper.js'
import { signIn, useAccount, useSignedOut } from '../cloud/account.js'

const niceDate = (time) => new Date(time).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })

export default function Certificates({ name, isDone, language, exams, setExams }) {
  const tests = languages.filter((item) => item.exam)
  // One section is shown at a time: an open test first, else the section in use.
  const [picked, setPicked] = useState(() =>
    tests.find((item) => exams[item.id]?.paper)?.id ?? (tests.some((item) => item.id === language) ? language : tests[0].id))
  const update = (track) => (changes) => setExams((old) => ({ ...old, [track]: { ...old[track], ...changes } }))
  // The test and the certificate need a signed-in account.
  const { ready, user, checked, error } = useAccount()
  const signedOut = useSignedOut()
  // The sample is redrawn only after typing stops, so the name box stays fast.
  const settledName = useSettled(name.trim())
  const signInFirst = <span>{signedOut ? '🔒 Sign in with Google to open this.' : '⏳ Loading your account...'}</span>

  return (
    <>
      <p>Pass a section's test with 80% to get its certificate.</p>
      {signedOut && (
        <div className="card">
          <span>🔑 Tests and certificates need Google sign-in.</span>
          <button className="primary" disabled={!ready} onClick={signIn}>Sign in with Google</button>
          {error && <span role="alert">{error}</span>}
        </div>
      )}
      <div className="chips">
        {tests.map(({ id, name: title }) => {
          const open = !leftToOpen(id, isDone) && topics.every((topic) => topic.track !== id || isDone(topic.id))
          return (
            <button key={id} className={`${picked === id ? 'active' : ''} ${signedOut ? 'off' : ''}`} aria-pressed={picked === id} onClick={() => setPicked(id)}>
              {signedOut ? '🔒' : exams[id]?.passed ? '✅' : open ? '📝' : '🔒'} {title}
            </button>
          )
        })}
      </div>
      {tests.map(({ id: track, name: title, requires, exam: { project } }) => {
        const list = topics.filter((topic) => topic.track === track)
        const left = list.filter((topic) => !isDone(topic.id)).length
        const exam = exams[track] ?? {}
        const before = leftToOpen(track, isDone)
        const unlocked = exam.passed && user
        // The final project can still be practised without signing in, so it is not greyed.
        const practising = !exam.passed && !before && !left && project && !exam.project
        return (
          <div key={track} className={`card ${signedOut && !practising ? 'closed' : ''}`} hidden={track !== picked}>
            <strong>{title}</strong>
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
            ) : before ? (
              <span>🔒 Finish all {getLanguage(requires).name} topics first ({before} left). Then finish the {list.length} {title} topics and pass the test.</span>
            ) : left ? (
              <span>🔒 Finish {left} more {left === 1 ? 'topic' : 'topics'}{project ? ', the final project' : ''} and the test to unlock this certificate.</span>
            ) : project && !exam.project ? (
              <Project track={track} project={project} code={exam.projectCode} onCode={(projectCode) => update(track)({ projectCode })} onPass={() => update(track)({ project: true })} />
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
  const { title, skills, look } = getLanguage(track).certificate
  const src = useMemo(
    () => drawCertificate({ name: name || 'Your Name', course: title, skills, look, count, score: 'yours', date: 'Your pass date', sample: true }).toDataURL('image/png'),
    [name, title, skills, look, count],
  )
  return (
    <figure className="locked">
      <CertificateView src={src} alt={`Locked sample of the ${title} certificate`}>
        <span aria-hidden="true">🔒</span>
      </CertificateView>
      <figcaption>Sample. Tap it to see it big. Pass the test to unlock yours.</figcaption>
    </figure>
  )
}

function Certificate({ track, count, passed }) {
  const { name, score, at } = passed
  const { title, skills, look } = getLanguage(track).certificate
  const canvas = useMemo(
    () => drawCertificate({ name, course: title, skills, look, count, score: `${score} of ${TOTAL}`, date: niceDate(at) }),
    [name, score, at, title, skills, look, count],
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
      name: title,
      organizationName: 'PrepNest',
      issueYear: day.getFullYear(),
      issueMonth: day.getMonth() + 1,
    })
    window.open(`https://www.linkedin.com/profile/add?${details}`, '_blank', 'noopener')
  }

  return (
    <>
      <CertificateView src={src} alt={`Certificate of completion for ${name}: ${title}`} />
      <button className="primary" onClick={() => save('pdf')}>📄 Get PDF</button>
      <button onClick={() => save('png')}>🖼️ Get image</button>
      <button onClick={addToLinkedIn}>💼 Add to LinkedIn</button>
    </>
  )
}
