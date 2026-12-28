import Example from './Example.jsx'
import python from '../topics/shortcuts.js'
import sql from '../topics/sql-shortcuts.js'
import db from '../topics/db-shortcuts.js'
import { trackNames } from '../topics/index.js'

export default function Shortcuts({ language, onWatch }) {
  const sections = ({ python, sql, db })[language].map(({ group, items }) => (
      <section key={group}>
        <h3>{group}</h3>
        {items.map((item) => <Example key={item.title} example={item} onWatch={onWatch} language={language} />)}
      </section>
    ))

  return (
    <article>
      <h1>⚡ {trackNames[language]} shortcuts</h1>
      <p>Easy ways to solve common interview questions. Learn the long way first, then use these.</p>
      {sections}
    </article>
  )
}
