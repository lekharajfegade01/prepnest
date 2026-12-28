import { useEffect } from 'react'
import { loadCloud, signIn, signOut, useAccount } from '../cloud/account.js'

const STATUS = {
  saving: '⏳ Saving…',
  saved: '✅ Progress saved to your account.',
  waiting: '⚠️ Could not save online yet. It is safe on this device and will be tried again.',
}

export default function Account() {
  const { ready, user, status, error } = useAccount()
  // Load before the click, or the browser may block the sign-in window.
  useEffect(() => { loadCloud() }, [])

  return (
    <>
      <h2>☁️ Account</h2>
      <div className="card">
        {user ? (
          <>
            <span>Signed in as <strong>{user.name || user.email}</strong> ({user.email})</span>
            <span role="status">{STATUS[status]}</span>
            <button onClick={signOut}>Sign out</button>
          </>
        ) : (
          <>
            <span>Sign in to keep the same progress on your phone and computer. You can use PrepNest without signing in.</span>
            <button className="primary" disabled={!ready} onClick={signIn}>Sign in with Google</button>
            <small>Only your name, progress and streak are saved online.</small>
          </>
        )}
        {error && <span role="alert">{error}</span>}
      </div>
    </>
  )
}
