// Content for the "1 day before interview" page.
export const plan = {
  python: [
    ['1 hour', 'Basics: data types, list, tuple, set, dictionary, strings'],
    ['1 hour', 'Functions, OOP and errors'],
    ['1 hour', 'Data structures: stack, queue, linked list, searching, Big O'],
    ['1 hour', 'Solve the must-do code below without looking'],
    ['30 minutes', 'FastAPI, APIs and Git'],
    ['30 minutes', 'Mock interview, then revise only your weak topics'],
    ['Night', 'Keep your resume, ID and links ready. Sleep well.'],
  ],
  db: [
    ['1 hour', 'sqlite3: connect, cursor, execute, commit, close'],
    ['1 hour', 'CRUD: INSERT, SELECT, UPDATE, DELETE from Python'],
    ['30 minutes', 'SQL injection, transactions and errors'],
    ['1 hour', 'Write the CRUD app without looking'],
    ['30 minutes', 'Mock interview, then revise only your weak topics'],
    ['Night', 'Keep your resume, ID and links ready. Sleep well.'],
  ],
  sql: [
    ['1 hour', 'SELECT, WHERE, ORDER BY and LIMIT'],
    ['1 hour', 'GROUP BY, HAVING, JOIN and subqueries'],
    ['1 hour', 'Creating and changing tables, keys and design'],
    ['1 hour', 'Solve the must-do code: second highest, duplicates and more'],
    ['30 minutes', 'CASE, UNION and views'],
    ['30 minutes', 'Mock interview, then revise only your weak topics'],
    ['Night', 'Keep your resume, ID and links ready. Sleep well.'],
  ],
}

// Topics whose examples are the "must-do code".
export const mustDo = { python: ['coding-questions'], sql: ['sql-interview'], db: ['db-crud-app'] }

export const hr = [
  ['Tell me about yourself.', 'Keep it under 2 minutes: who you are, what you studied, your skills, one project, and why you want this job.'],
  ['Explain your project.', 'Say the problem, what you built, the tools you used, your own part, one difficulty and how you solved it.'],
  ['What is your weakness?', 'Name a real, small one and say what you are doing to improve.'],
  ['Why should we hire you?', 'Match two or three of your skills to the job, with an example.'],
  ['Do you have any questions for us?', 'Ask about the team, the daily work or how new people learn.'],
  ['What if you do not know an answer?', 'Say so honestly, then explain how you would find out or what you think and why.'],
]
