// What a program printed. SQL results show as tables, like a database tool.
export default function Output({ result, className = 'screen' }) {
  if (typeof result === 'string' || !result.blocks?.length) {
    return <pre className={className} aria-live="polite">{typeof result === 'string' ? result : result.output || '(no output)'}</pre>
  }
  return (
    <div className="results" aria-live="polite">
      {result.blocks.map((block, i) => (block.columns ? <Table key={i} {...block} /> : <pre key={i} className="sql-error">{block.text}</pre>))}
    </div>
  )
}

function Table({ columns, rows, total }) {
  // A column of numbers lines up on the right.
  const numbers = columns.map((_, i) => rows.some((row) => row[i] != null) && rows.every((row) => row[i] == null || typeof row[i] === 'number'))
  const side = (i) => (numbers[i] ? 'number' : undefined)

  return (
    <figure>
      <div className="scroll">
        <table>
          <thead>
            <tr>{columns.map((name, i) => <th key={i} className={side(i)}>{name}</th>)}</tr>
          </thead>
          <tbody>
            {rows.map((row, r) => (
              <tr key={r}>
                {row.map((value, i) => <td key={i} className={side(i)}>{value == null ? <em>NULL</em> : value}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <figcaption>{total} {total === 1 ? 'row' : 'rows'}{total > rows.length ? `, first ${rows.length} shown` : ''}</figcaption>
    </figure>
  )
}
