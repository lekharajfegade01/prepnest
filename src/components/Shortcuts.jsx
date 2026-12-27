import Example from './Example.jsx'
import python from '../topics/shortcuts.js'
import sql from '../topics/sql-shortcuts.js'

export default function Shortcuts({ onWatch }) {
  const section = (language, groups) =>
    groups.map(({ group, items }) => (
      <section key={language + group}>
        <h3>{group}</h3>
        {items.map((item) => <Example key={item.title} example={item} onWatch={onWatch} language={language} />)}
      </section>
    ))

  return (
    <article>
      <h1>⚡ Shortcuts</h1>
      <p>Easy ways to solve common interview questions. Learn the long way first, then use these.</p>
      <h2>🐍 Python</h2>
      {section('python', python)}
      <h2>🗄️ SQL</h2>
      {section('sql', sql)}
    </article>
  )
}
