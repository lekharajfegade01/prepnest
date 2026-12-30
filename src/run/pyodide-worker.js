import RUNNER from './runner.py?raw'

// Runs Python and SQL away from the page, so an endless loop cannot freeze the website.
const PYODIDE_URL = 'https://cdn.jsdelivr.net/pyodide/v314.0.8/full/'

const ready = import(/* @vite-ignore */ PYODIDE_URL + 'pyodide.mjs').then(({ loadPyodide }) =>
  loadPyodide({ indexURL: PYODIDE_URL }),
)
ready.then(
  () => postMessage({ type: 'ready' }),
  () => postMessage({ type: 'load-error' }),
)

onmessage = async ({ data }) => {
  const { id, code, stdin, echo, trace, engine, mode } = data
  const py = await ready
  let output = ''
  const decoder = new TextDecoder()
  py.setStdout({
    write: (bytes) => {
      // Keep only the first part of very long output. The time limit stops endless loops.
      if (output.length < 20000) output += decoder.decode(bytes, { stream: true })
      return bytes.length
    },
  })
  let ok = false
  let steps = []
  let error = ''
  try {
    const namespace = py.toPy({})
    py.runPython(RUNNER, { globals: namespace })
    if (engine === 'sql') {
      const runSql = namespace.get('run_sql')
      // The page draws tables from these. Answer checks use the plain text only.
      const blocks = py.toPy([])
      const reply = runSql(code, !echo, mode, echo ? blocks : null)
      const [good, text] = reply.toJs()
      const tables = blocks.toJs({ dict_converter: Object.fromEntries })
      reply.destroy()
      blocks.destroy()
      runSql.destroy()
      namespace.destroy()
      postMessage({ type: 'result', id, ok: good, output: text, blocks: tables, steps: [], error: '' })
      return
    }
    const run = namespace.get('run')
    const result = run(code, stdin, echo, trace)
    ;[ok, steps, error] = result.toJs({ dict_converter: Object.fromEntries })
    result.destroy()
    run.destroy()
    namespace.destroy()
  } catch (failure) {
    error = failure.message
    output += '\n' + failure.message
  }
  postMessage({ type: 'result', id, ok, output, steps, error })
}
