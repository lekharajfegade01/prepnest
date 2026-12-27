const TIME_LIMIT = 8000

let worker
let ready
let queue = Promise.resolve()
let nextId = 0

function start() {
  worker = new Worker(new URL('./worker.js', import.meta.url), { type: 'module' })
  ready = new Promise((resolve, reject) => {
    worker.addEventListener('message', ({ data }) => {
      if (data.type === 'ready') resolve()
      if (data.type === 'load-error') reject(new Error('load'))
    })
    worker.addEventListener('error', () => reject(new Error('load')))
  })
}

function restart() {
  worker.terminate()
  worker = undefined
}

async function execute(code, stdin, echo, trace, language, mode) {
  if (!worker) start()
  try {
    await ready
  } catch {
    restart()
    return { ok: false, output: 'Could not load Python. Check your internet connection and try again.' }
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
      restart()
      resolve({ ok: false, output: 'Stopped: the program ran too long. Do you have a loop that never ends?' })
    }, TIME_LIMIT)
    worker.addEventListener('message', onMessage)
    worker.postMessage({ id, code, stdin, echo, trace, language, mode })
  })
}

// Runs one program at a time.
export function runPython(code, { stdin = '', echo = true, trace = false, language = 'python', mode = 'fresh' } = {}) {
  const result = queue.then(() => execute(code, stdin, echo, trace, language, mode))
  queue = result
  return result
}
