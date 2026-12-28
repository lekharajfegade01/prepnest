import { useRef } from 'react'

// A certificate picture that opens full screen when clicked. `children` sit on top of the small one.
export default function CertificateView({ src, alt, children }) {
  const dialog = useRef(null)
  return (
    <>
      <button type="button" className="view" aria-label={`Open: ${alt}`} onClick={() => dialog.current.showModal()}>
        <img className="certificate" src={src} alt={alt} />
        {children}
      </button>
      {/* A click anywhere closes it, and so does the Esc key. */}
      <dialog ref={dialog} className="viewer" aria-label={alt} onClick={() => dialog.current.close()}>
        <img src={src} alt={alt} />
        <button type="button" autoFocus>✕ Close</button>
      </dialog>
    </>
  )
}
