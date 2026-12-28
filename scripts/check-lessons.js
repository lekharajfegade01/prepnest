import { execFileSync } from 'node:child_process'
import { mkdtempSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { topics } from '../src/topics/index.js'
import shortcuts from '../src/topics/shortcuts.js'
import sqlShortcuts from '../src/topics/sql-shortcuts.js'
import dbShortcuts from '../src/topics/db-shortcuts.js'

import { coding, project } from '../src/exam/questions.js'

const cwd = mkdtempSync(join(tmpdir(), 'lessons-'))
const run = (code, stdin = '', quiet = true) =>
  execFileSync('python3', ['-c', (quiet ? 'import builtins\n_i = builtins.input\nbuiltins.input = lambda p="": _i()\n' : '') + code], {
    cwd,
    input: stdin + '\n',
    encoding: 'utf8',
  }).trim()

const runner = new URL('../src/python/runner.py', import.meta.url).pathname
const runSql = (code) =>
  execFileSync(
    'python3',
    ['-c', 'import runpy, sys\nok, text = runpy.run_path(sys.argv[1])["run_sql"](sys.argv[2], False)\nprint(text)\nsys.exit(0 if ok else 1)', decodeURIComponent(runner), code],
    { encoding: 'utf8' },
  )

let failures = 0
for (const topic of topics) {
  if (!topic.definition || !topic.interview || !topic.analogy) {
    failures++
    console.log('MISSING TEXT', topic.id)
  }
  if (topic.readOnly) continue
  if (topic.track === 'sql') {
    for (const example of topic.examples) runSql(example.code)
    runSql(topic.challenge.solution)
    continue
  }
  for (const example of topic.examples) run(example.code, example.stdin, false)
  for (const test of topic.challenge.tests) {
    const output = run(topic.challenge.solution, test.stdin)
    if (output !== test.expected) {
      failures++
      console.log('FAIL', topic.id, JSON.stringify(output))
    }
  }
}
for (const { items } of [...shortcuts, ...dbShortcuts]) for (const item of items) run(item.code)
for (const { items } of sqlShortcuts) for (const item of items) runSql(item.code)
const exam = [...coding.python, ...coding.db, project]
for (const question of exam) {
  for (const stdin of question.inputs) {
    const expected = run(question.solution, stdin)
    let starter = ''
    try { starter = run(question.starter || 'pass', stdin) } catch {}
    if (!expected || starter === expected) {
      failures++
      console.log('FAIL exam', question.id, stdin)
    }
  }
}
for (const question of coding.sql) if (!runSql(question.solution).trim()) failures++
console.log(`${exam.length + coding.sql.length} test questions checked`)
console.log(`${topics.length} topics checked, ${failures} failures`)
process.exit(failures ? 1 : 0)
