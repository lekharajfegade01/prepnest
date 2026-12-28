import { runPython } from '../python/runner.js'

const clean = (text) => text.split('\n').map((line) => line.trimEnd()).join('\n').trim()

// True or false. Throws if Python could not start, so nobody fails because of the internet.
export async function isCorrect(code, question, track) {
  if (!code.trim()) return false
  const language = track === 'sql' ? 'sql' : track
  for (const stdin of question.inputs) {
    const options = { stdin, echo: false, language }
    const expected = await runPython(question.solution, options)
    if (!expected.ok) throw new Error(expected.output)
    const given = await runPython(code, options)
    if (!given.ok || clean(given.output) !== clean(expected.output)) return false
  }
  return true
}
