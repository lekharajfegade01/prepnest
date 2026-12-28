// Builds a test paper and marks it. A paper holds only ids, so it survives reloading.
import { topics } from '../languages/topics.js'
import { getLanguage } from '../languages/index.js'

export const THEORY_COUNT = 10
export const CODING_COUNT = 3
export const CODING_MARKS = 5
export const TOTAL = THEORY_COUNT + CODING_COUNT * CODING_MARKS
export const PASS = Math.ceil(TOTAL * 0.8)
export const LOCK_MS = 24 * 60 * 60 * 1000

export function theoryPool(track) {
  const lessons = topics
    .filter((topic) => topic.track === track)
    .flatMap((topic) => topic.quiz.map((quiz, i) => ({ ...quiz, id: `${topic.id}:${i}`, topic: topic.title })))
  return [...lessons, ...(getLanguage(track).exam?.theory ?? [])]
}

export function shuffle(list) {
  const copy = [...list]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

// Questions from the last attempt go to the back of the queue, so they are used only if needed.
const pick = (pool, count, previous) =>
  shuffle(pool).sort((a, b) => previous.includes(a.id) - previous.includes(b.id)).slice(0, count)

export function makePaper(track, previous = []) {
  return {
    theory: pick(theoryPool(track), THEORY_COUNT, previous)
      .map((question) => ({ id: question.id, order: shuffle(question.options.map((_, i) => i)) })),
    coding: pick(getLanguage(track).exam.coding, CODING_COUNT, previous).map((question) => question.id),
  }
}

export const paperIds = (paper) => [...paper.theory.map((item) => item.id), ...paper.coding]
