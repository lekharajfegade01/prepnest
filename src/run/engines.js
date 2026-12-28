// The ways of running code. Every language picks one with `engine:`.
//   worker: which entry of WORKERS in runner.js runs it
//   watch:  has "Watch step by step"
//   input:  programs can ask for input()
//   tables: the terminal shows the database buttons
//   tests:  a task lists the expected output; without this, the answer must
//           print the same as the task's solution
export const engines = {
  python: { worker: 'pyodide', watch: true, input: true, tables: false, tests: true },
  sql: { worker: 'pyodide', watch: false, input: false, tables: true, tests: false },
}
