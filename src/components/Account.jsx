import { useEffect, useState } from 'react'
import { deleteAccount, loadCloud, signIn, signOut, useAccount } from '../cloud/account.js'
import Avatar from './Avatar.jsx'

const STATUS = {
  saving: '⏳ Saving…',
  saved: '✅ Progress saved to your account.',
  waiting: '⚠️ Could not save online yet. It is safe on this device and will be tried again.',
}

export default function Account() {
  const { ready, user, status, error } = useAccount()
  const [asking, setAsking] = useState(false)
  // Load before the click, or the browser may block the sign-in window.
  useEffect(() => { loadCloud() }, [])

  return (
    <>
      <div className="card">
        {user ? (
          <>
            <span><Avatar /> Signed in as <strong>{user.name || user.email}</strong> ({user.email})</span>
            <span role="status">{STATUS[status]}</span>
            <button onClick={signOut}>Sign out</button>
            {asking ? (
              <>
                <span>This removes your saved progress, test results and certificates, online and on this device. It cannot be undone.</span>
                <button className="danger" onClick={() => { setAsking(false); deleteAccount() }}>Yes, delete everything</button>
                <button onClick={() => setAsking(false)}>Cancel</button>
              </>
            ) : (
              <button onClick={() => setAsking(true)}>🗑️ Delete my data</button>
            )}
          </>
        ) : (
          <>
            <span>Sign in to keep the same progress on your phone and computer. Learning and practice work without signing in. The final test and certificates need it.</span>
            <button className="primary" disabled={!ready} onClick={signIn}>Sign in with Google</button>
          </>
        )}
        {error && <span role="alert">{error}</span>}
        <details>
          <summary>🔒 Privacy: what is saved</summary>
          <p>Without signing in, your progress stays in this browser.</p>
          <p>If you sign in, your Google name, email and photo, progress, streak, test answers and certificate name are stored in Google Firebase. They are used to keep your progress and make your certificate. Other learners cannot open them. The site owner can see them.</p>
          <p>Use "Delete my data" at any time to remove them.</p>
        </details>
      </div>
    </>
  )
}
