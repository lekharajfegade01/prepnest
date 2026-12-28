import { useState } from 'react'

// App listens for this to put code into the terminal.
export const SEND = 'send-to-terminal'

export default function CodeActions({ code, stdin = '', send = true }) {
  const [copied, setCopied] = useState('')

  async function copy() {
    try {
      await navigator.clipboard.writeText(code)
      setCopied('✓ Copied')
    } catch {
      setCopied('Could not copy')
    }
    setTimeout(() => setCopied(''), 1500)
  }

  return (
    <span className="code-actions">
      {send && (
        <button title="Put this code in the terminal" onClick={() => window.dispatchEvent(new CustomEvent(SEND, { detail: { code, stdin } }))}>
          ➡️ To terminal
        </button>
      )}
      <button title="Copy this code" onClick={copy}>{copied || '📋 Copy'}</button>
    </span>
  )
}
