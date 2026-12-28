import sql from './07-sql.js'
import sqlMore from './09-sql-more.js'
import more from './11-more.js'
import theory from './theory.js'
import mistakes from './mistakes.js'
import shortcuts from './shortcuts.js'
import { coding } from './exam.js'
import projects from './projects.js'

export default {
  id: 'sql', // saved progress uses this, so never change it
  name: 'SQL',
  icon: '🗄️',
  engine: 'sql',
  startCode: 'SELECT * FROM students;',

  lessons: [...sql, ...sqlMore, ...more],
  // The learning order. A new topic must be added here too.
  order: [
    'sql-select', 'sql-where', 'sql-order',
    'sql-group', 'sql-join', 'sql-subquery',
    'sql-create', 'sql-change', 'sql-alter', 'sql-design',
    'sql-case', 'sql-union', 'sql-views', 'sql-cte', 'sql-index', 'sql-procedures', 'sql-interview',
  ],
  theory,
  mistakes,
  easy: ['sql-select', 'sql-where', 'sql-order', 'sql-create'],
  hard: ['sql-subquery', 'sql-interview'],
  stages: {
    'sql-change': 'Stage 3: Creating your own tables',
    'sql-design': 'Stage 3: Creating your own tables',
  },
  shortcuts,
  projects,

  certificate: {
    title: 'SQL and Databases',
    skills: 'Queries · Joins · Grouping · Subqueries · Table design · Views · Indexes',
    look: {
      main: '#0f766e',
      accent: '#c2710c',
      emblem: 'database', // see EMBLEMS in src/certificate.js
      label: 'SQL',
      art: [
        ['SELECT skill', 'FROM learner', 'WHERE ready = 1;'],
        ['id | skill', '---+---------', ' 1 | joins'],
      ],
      codeLine: (name) => `SELECT result FROM test WHERE name = '${name.replaceAll("'", "''")}';  -- PASSED`,
    },
  },
  exam: { coding },

  lastDay: {
    plan: [
      ['1 hour', 'SELECT, WHERE, ORDER BY and LIMIT'],
      ['1 hour', 'GROUP BY, HAVING, JOIN and subqueries'],
      ['1 hour', 'Creating and changing tables, keys and design'],
      ['1 hour', 'Solve the must-do code: second highest, duplicates and more'],
      ['30 minutes', 'CASE, UNION and views'],
      ['30 minutes', 'Mock interview, then revise only your weak topics'],
      ['Night', 'Keep your resume, ID and links ready. Sleep well.'],
    ],
    mustDo: ['sql-interview'], // topics whose examples are the "must-do code"
  },
}
