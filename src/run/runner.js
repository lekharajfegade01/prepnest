// Runs the learner's code away from the page, one program at a time.
import { engineOf, getLanguage } from '../languages/index.js'

const TIME_LIMIT = 8000

// A language that needs another runner adds a worker file and one line here.
// A worker sends {type:'ready'} or {type:'load-error'} once, then answers every
// message with {type:'result', id, ok, output, steps, error}.
const WORKERS = {
  // Python in the browser. It runs SQL too, so it is loaded only once.
  pyodide: {
    name: 'Python',
    create: () => new Worker(new URL('./pyodide-worker.js', import.meta.url), { type: 'module' }),
  },
}

const started = {} // worker kind -> { worker, ready }
let queue = Promise.resolve()
let nextId = 0

function start(kind) {
  const worker = WORKERS[kind].create()
  const ready = new Promise((resolve, reject) => {
    worker.addEventListener('message', ({ data }) => {
      if (data.type === 'ready') resolve()
      if (data.type === 'load-error') reject(new Error('load'))
    })
    worker.addEventListener('error', () => reject(new Error('load')))
  })
  return (started[kind] = { worker, ready })
}

function stop(kind) {
  started[kind].worker.terminate()
  delete started[kind]
}

async function execute(code, stdin, echo, trace, language, mode) {
  const kind = engineOf(language).worker
  const { worker, ready } = started[kind] ?? start(kind)
  try {
    await ready
  } catch {
    stop(kind)
    return { ok: false, output: `Could not load ${WORKERS[kind].name}. Check your internet connection and try again.` }
  }
  const id = ++nextId
  return new Promise((resolve) => {
    const onMessage = ({ data }) => {
      if (data.type !== 'result' || data.id !== id) return
      clearTimeout(timer)
      worker.removeEventListener('message', onMessage)
      resolve(data)
    }
    const timer = setTimeout(() => {
      stop(kind)
      resolve({ ok: false, output: 'Stopped: the program ran too long. Do you have a loop that never ends?' })
    }, TIME_LIMIT)
    worker.addEventListener('message', onMessage)
    worker.postMessage({ id, code, stdin, echo, trace, engine: getLanguage(language).engine, mode })
  })
}

export function runCode(code, { stdin = '', echo = true, trace = false, language = 'python', mode = 'fresh' } = {}) {
  const result = queue.then(() => execute(code, stdin, echo, trace, language, mode))
  queue = result
  return result
}
