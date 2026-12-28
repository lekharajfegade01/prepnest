export default function NameBox({ label, name, setName }) {
  return (
    <label className="card name-box">
      {label}
      <input type="text" value={name} maxLength="30" placeholder="Type your name" onChange={(event) => setName(event.target.value)} />
    </label>
  )
}
