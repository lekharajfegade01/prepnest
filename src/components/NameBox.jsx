export default function NameBox({ label, name, setName, disabled }) {
  return (
    <label className={`card name-box ${disabled ? 'closed' : ''}`}>
      {label}
      <input type="text" value={name} maxLength="30" placeholder="Type your name" disabled={disabled} onChange={(event) => setName(event.target.value)} />
    </label>
  )
}
