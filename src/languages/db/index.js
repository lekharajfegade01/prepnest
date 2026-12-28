// Python + SQL: using a database from Python.
import lessons from './lessons.js'
import shortcuts from './shortcuts.js'
import { coding, project, theory } from './exam.js'
import projects from './projects.js'

export default {
  id: 'db', // saved progress uses this, so never change it
  name: 'Python + SQL',
  icon: '🔗',
  engine: 'python', // how code runs: see src/run/engines.js
  startCode: 'import sqlite3\n\nconn = sqlite3.connect(":memory:")\nconn.execute("CREATE TABLE t (name TEXT)")\nconn.execute("INSERT INTO t VALUES (?)", ("Asha",))\nprint(conn.execute("SELECT * FROM t").fetchall())',

  lessons, // shown in this order
  easy: ['db-connect', 'db-insert', 'db-read'],
  shortcuts,
  projects,

  // Leave out certificate and exam until the test questions are ready.
  certificate: {
    title: 'Database Programming with Python and SQL',
    skills: 'Create, read, update and delete · Safe queries · Transactions',
    look: {
      main: '#6d28d9',
      accent: '#c2710c',
      emblem: 'link', // see EMBLEMS in src/certificate.js
      label: 'PY + SQL',
      art: [
        ['import sqlite3', 'conn = sqlite3', '  .connect("me.db")'],
        ['conn.execute(sql,', '             values)', 'conn.commit()'],
      ],
      codeLine: (name) => `db.execute("INSERT INTO passed VALUES (?)", ("${name.replaceAll('"', "'")}",))`,
    },
  },
  exam: {
    coding, // at least 3
    theory, // extra theory questions, added to the lesson quizzes
    project, // optional: must be finished before the test
  },

  lastDay: {
    plan: [
      ['1 hour', 'sqlite3: connect, cursor, execute, commit, close'],
      ['1 hour', 'CRUD: INSERT, SELECT, UPDATE, DELETE from Python'],
      ['30 minutes', 'SQL injection, transactions and errors'],
      ['1 hour', 'Write the CRUD app without looking'],
      ['30 minutes', 'Mock interview, then revise only your weak topics'],
      ['Night', 'Keep your resume, ID and links ready. Sleep well.'],
    ],
    mustDo: ['db-crud-app'], // topics whose examples are the "must-do code"
  },
}
