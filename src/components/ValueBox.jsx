// Draws one variable as a picture: lists as numbered boxes, dictionaries as a table.
export default function ValueBox({ variable, changed }) {
  const { name, kind, items, pairs, text } = variable
  const indexed = ['list', 'tuple', 'deque'].includes(kind)

  return (
    <div className={`variable ${changed ? 'changed' : ''}`}>
      <div><strong>{name}</strong> <small>{kind}</small></div>
      {items && (
        <div className="cells">
          {items.map((item, i) => (
            <span key={i} className="cell">{indexed && <small>{i}</small>}{item}</span>
          ))}
          {items.length === 0 && <em>empty</em>}
        </div>
      )}
      {pairs && (
        <table>
          <tbody>
            {pairs.map(([key, value]) => <tr key={key}><th>{key}</th><td>{value}</td></tr>)}
          </tbody>
        </table>
      )}
      {text !== undefined && <span className="cell">{text}</span>}
    </div>
  )
}
