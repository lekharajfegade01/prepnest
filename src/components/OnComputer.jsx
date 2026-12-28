import { useState } from 'react'
import CodeActions from './CodeActions.jsx'

// Picks the learner's own system first. Phones cannot run these, so they start on Windows.
function mySystem() {
  const agent = navigator.userAgent
  if (/Android|iPhone|iPad/.test(agent)) return 'Windows'
  if (/Mac/.test(agent)) return 'Mac'
  return /Linux/.test(agent) ? 'Linux' : 'Windows'
}

export default function OnComputer({ guide }) {
  const [system, setSystem] = useState(mySystem)

  return (
    <>
      <p>This needs a laptop or desktop computer. Choose yours, then do the steps in order.</p>
      <nav className="tabs">
        {Object.keys(guide).map((name) => (
          <button key={name} className={system === name ? 'active' : ''} onClick={() => setSystem(name)}>{name}</button>
        ))}
      </nav>
      <ol className="steps">
        {guide[system].map(([text, code]) => (
          <li key={system + text}>
            <p>{text}</p>
            {code && (
              <>
                <pre className="screen">{code}</pre>
                <CodeActions code={code} send={false} />
              </>
            )}
          </li>
        ))}
      </ol>
    </>
  )
}
