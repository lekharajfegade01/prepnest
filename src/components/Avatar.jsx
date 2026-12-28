import { useState } from 'react'
import { useAccount } from '../cloud/account.js'

// The signed-in person's Google photo, or 👤 when there is none or it does not load.
export default function Avatar({ className }) {
  const photo = useAccount().user?.photo
  const [broken, setBroken] = useState(null)

  if (!photo || broken === photo) return <span className={className}>👤</span>
  return <img className="avatar" src={photo} alt="" referrerPolicy="no-referrer" onError={() => setBroken(photo)} />
}
