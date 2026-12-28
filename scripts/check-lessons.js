// Runs every example, task and test question of every language.
import { execFileSync } from 'node:child_process'
import { mkdtempSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { languages } from '../src/languages/index.js'
import { topics } from '../src/languages/topics.js'
import { CODING_COUNT, THEORY_COUNT, theoryPool } from '../src/exam/paper.js'
import { outputHas } from '../src/projects.js'

const cwd = mkdtempSync(join(tmpdir(), 'lessons-'))
const runner = new URL('../src/run/runner.py', import.meta.url).pathname

// How to run code of each engine here, on the computer. A new engine needs its line.
const RUN = {
  python: (code, stdin = '', quiet = true) =>
    execFileSync('python3', ['-c', (quiet ? 'import builtins\n_i = builtins.input\nbuiltins.input = lambda p="": _i()\n' : '') + code], {
      cwd,
      input: stdin + '\n',
      encoding: 'utf8',
      stdio: 'pipe', // errors come back in the thrown message instead of the screen
    }).trim(),
  sql: (code) =>
    execFileSync(
      'python3',
      ['-c', 'import runpy, sys\nok, text = runpy.run_path(sys.argv[1])["run_sql"](sys.argv[2], False)\nprint(text)\nsys.exit(0 if ok else 1)', decodeURIComponent(runner), code],
      { encoding: 'utf8' },
    ).trim(),
}

let failures = 0
let questions = 0
const fail = (...text) => {
  failures++
  console.log('FAIL', ...text)
}

// Progress is saved by topic id, so no two topics may share one.
const ids = topics.map((topic) => topic.id)
for (const id of new Set(ids.filter((id, i) => ids.indexOf(id) !== i))) fail('two topics are called', id)

for (const language of languages) {
  const run = RUN[language.engine]
  if (!run) {
    fail(language.id, 'has no way to check its code: add its engine to RUN in this file')
    continue
  }
  for (const lesson of language.lessons) if (!topics.some((topic) => topic.id === lesson.id)) fail(lesson.id, 'is missing from the order list')

  for (const topic of topics.filter((topic) => topic.track === language.id)) {
    if (!topic.definition || !topic.interview || !topic.analogy) fail('missing text', topic.id)
    if (topic.readOnly) continue
    for (const example of topic.examples) run(example.code, example.stdin, false)
    if (language.engine === 'sql') {
      run(topic.challenge.solution)
      continue
    }
    for (const test of topic.challenge.tests) {
      const output = run(topic.challenge.solution, test.stdin)
      if (output !== test.expected) fail(topic.id, JSON.stringify(output))
    }
  }

  for (const { items } of language.shortcuts ?? []) for (const item of items) run(item.code)

  for (const project of language.projects ?? []) {
    if (project.after && !topics.some((topic) => topic.track === language.id && topic.stage === project.after)) fail(project.id, 'has no stage called', project.after)
    for (const key of ['question', 'must', 'skills', 'sample']) if (!project[key]?.length) fail(project.id, 'has no', key)
    if (project.computerOnly) continue
    if (!outputHas(project.sample ?? '', project.steps.at(-1).expect)) fail(project.id, 'sample does not show what the last step expects')
    const output = (code, stdin) => {
      try { return run(code, stdin) } catch (error) { return 'ERROR ' + error.message }
    }
    // Each step's code must pass its check, and the code before it must not.
    let before = project.starter
    for (const [i, step] of project.steps.entries()) {
      const got = output(step.code, step.stdin)
      if (!outputHas(got, step.expect)) fail(project.id, 'step', i + 1, JSON.stringify(got))
      if (outputHas(output(before, step.stdin), step.expect)) fail(project.id, 'step', i + 1, 'passes before it is written')
      before = step.code
    }
    if (project.demo) run(project.demo)
  }

  if (!language.exam) continue
  const { coding, project } = language.exam
  if (coding.length < CODING_COUNT) fail(language.id, `needs at least ${CODING_COUNT} coding questions`)
  if (theoryPool(language.id).length < THEORY_COUNT) fail(language.id, `needs at least ${THEORY_COUNT} theory questions`)
  if (!language.certificate) fail(language.id, 'has a test but no certificate')
  for (const question of [...coding, ...(project ? [project] : [])]) {
    questions++
    for (const stdin of question.inputs) {
      const expected = run(question.solution, stdin)
      // Doing nothing must not be a right answer.
      let starter = ''
      try { starter = language.engine === 'sql' ? '' : run(question.starter || 'pass', stdin) } catch {}
      if (!expected || starter === expected) fail('test question', question.id, stdin)
    }
  }
}
console.log(`${questions} test questions checked`)
console.log(`${topics.length} topics checked, ${failures} failures`)
process.exit(failures ? 1 : 0)
