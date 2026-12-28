import Example from './Example.jsx'
import { getLanguage } from '../languages/index.js'

export default function Shortcuts({ language, onWatch }) {
  const { name, shortcuts = [] } = getLanguage(language)
  const sections = shortcuts.map(({ group, items }) => (
      <section key={group}>
        <h3>{group}</h3>
        {items.map((item) => <Example key={item.title} example={item} onWatch={onWatch} language={language} />)}
      </section>
    ))

  return (
    <article>
      <h1>⚡ {name} shortcuts</h1>
      <p>Easy ways to solve common interview questions. Learn the long way first, then use these.</p>
      {sections}
    </article>
  )
}
