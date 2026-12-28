// The lessons of every language, in learning order.
import { languages } from './index.js'

// Adds the parts that a language keeps outside its lesson files.
function complete(topic, { id, theory = {}, extras = {}, mistakes = {}, computer = {}, stages = {}, easy = [], hard = [] }) {
  const extra = extras[topic.id]
  return {
    ...topic,
    ...theory[topic.id],
    track: id,
    computer: computer[topic.id],
    mistake: mistakes[topic.id] ?? topic.mistake,
    level: hard.includes(topic.id) ? 'Hard' : easy.includes(topic.id) ? 'Easy' : 'Medium',
    stage: stages[topic.id] ?? topic.stage,
    analogy: extra?.analogy ?? topic.analogy,
    examples: [...topic.examples, ...(extra?.examples ?? [])],
  }
}

export const topics = languages.flatMap((language) =>
  (language.order ?? language.lessons.map((topic) => topic.id))
    .map((id) => complete(language.lessons.find((topic) => topic.id === id), language)),
)

export const trackNames = Object.fromEntries(languages.map((language) => [language.id, language.name]))
