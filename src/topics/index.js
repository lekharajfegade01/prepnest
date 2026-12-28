import basics from './01-basics.js'
import flow from './02-control-flow.js'
import collections from './03-collections.js'
import functions from './04-functions.js'
import advanced from './05-advanced.js'
import interview from './06-interview.js'
import sql from './07-sql.js'
import jobSkills from './08-job-skills.js'
import sqlMore from './09-sql-more.js'
import pythonSql from './10-python-sql.js'
import more from './11-more.js'
import mistakes from './mistakes.js'
import extras from './extras.js'
import theory from './theory.js'

const all = [...basics, ...flow, ...collections, ...functions, ...advanced, ...interview, ...sql, ...jobSkills, ...sqlMore, ...pythonSql, ...more]

// The learning order for Python. A new topic must be added here too.
const pythonOrder = [
  'print', 'types', 'input',
  'if', 'loops', 'strings',
  'lists', 'tuple-set', 'dict',
  'functions', 'comprehension', 'errors', 'files', 'regex', 'dates',
  'classes', 'inheritance', 'encapsulation', 'generators',
  'bigo', 'recursion', 'stack', 'queue', 'linked-list', 'tree', 'heap', 'searching', 'patterns', 'dp', 'coding-questions',
  'mutability', 'internals',
  'venv', 'apis', 'testing', 'git', 'fastapi',
]

const sqlOrder = [
  'sql-select', 'sql-where', 'sql-order',
  'sql-group', 'sql-join', 'sql-subquery',
  'sql-create', 'sql-change', 'sql-alter', 'sql-design',
  'sql-case', 'sql-union', 'sql-views', 'sql-cte', 'sql-index', 'sql-procedures', 'sql-interview',
]

const dbOrder = pythonSql.map((topic) => topic.id)

export const trackNames = { python: 'Python', sql: 'SQL', db: 'Python + SQL' }

const hard = ['recursion', 'tree', 'dp', 'patterns', 'linked-list', 'heap', 'internals', 'generators', 'sql-subquery', 'sql-interview']
const easy = ['print', 'types', 'input', 'if', 'loops', 'strings', 'lists', 'tuple-set', 'dict', 'sql-select', 'sql-where', 'sql-order', 'sql-create', 'db-connect', 'db-insert', 'db-read']

const stageNames = {
  classes: 'Stage 5: Object oriented programming',
  inheritance: 'Stage 5: Object oriented programming',
  generators: 'Stage 5: Object oriented programming',
  searching: 'Stage 6: Data structures and algorithms',
  stack: 'Stage 6: Data structures and algorithms',
  'sql-change': 'Stage 3: Creating your own tables',
  'sql-design': 'Stage 3: Creating your own tables',
}

function complete(topic) {
  const extra = extras[topic.id]
  return {
    ...topic,
    ...theory[topic.id],
    track: topic.track ?? 'python',
    mistake: mistakes[topic.id] ?? topic.mistake,
    level: hard.includes(topic.id) ? 'Hard' : easy.includes(topic.id) ? 'Easy' : 'Medium',
    stage: stageNames[topic.id] ?? topic.stage,
    analogy: extra?.analogy ?? topic.analogy,
    examples: [...topic.examples, ...(extra?.examples ?? [])],
  }
}

export const topics = [...pythonOrder, ...sqlOrder, ...dbOrder].map((id) => complete(all.find((t) => t.id === id)))
