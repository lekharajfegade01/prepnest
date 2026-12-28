// Stage 4: speed, memory and doing many things at once.
// Threads and processes cannot run in a browser, so those topics are read-only.
const py = String.raw
const stage = 'Stage 4: Speed and doing many things'

export default [
  {
    id: 'adv-memory',
    stage,
    title: 'Memory and speed',
    analogy: 'Carrying bricks one at a time instead of lifting the whole pile.',
    definition: 'Faster code usually comes from a better data structure, or from not keeping everything in memory at once.',
    explain: [
      'Looking something up in a set or dict is much faster than in a list.',
      'A generator makes items one at a time, so it stays small.',
      '__slots__ makes many small objects use less memory.',
      'Measure first with timeit or cProfile, then improve.',
    ],
    mistake: 'Making code clever before measuring which part is slow.',
    examples: [
      {
        title: 'Generator and list size',
        code: py`import sys

numbers_list = [n * n for n in range(10000)]
numbers_gen = (n * n for n in range(10000))
print(sys.getsizeof(numbers_list) > 50000)
print(sys.getsizeof(numbers_gen) < 500)
print(sum(numbers_gen))`,
      },
      {
        title: 'set is faster than list',
        code: py`from timeit import timeit

data = list(range(10000))
lookup = set(data)
slow = timeit(lambda: 9999 in data, number=200)
fast = timeit(lambda: 9999 in lookup, number=200)
print("set is faster:", fast < slow)`,
      },
      {
        title: '__slots__',
        code: py`class Point:
    __slots__ = ("x", "y")

    def __init__(self, x, y):
        self.x, self.y = x, y

p = Point(1, 2)
print(p.x, hasattr(p, "__dict__"))`,
      },
    ],
    quiz: [
      { q: 'Fastest to check "is x inside?"', options: ['set', 'list', 'tuple'], answer: 0 },
      { q: 'A generator', options: ['makes one item at a time', 'stores all items', 'sorts items'], answer: 0 },
      { q: 'Before making code faster you should', options: ['measure it', 'rewrite it all', 'add threads'], answer: 0 },
    ],
    interview: [
      ['How does Python free memory?', 'Mainly by reference counting. A garbage collector also removes groups of objects that refer to each other.'],
      ['How would you speed up slow code?', 'Measure it, fix the algorithm or data structure first, then cache or use faster libraries.'],
    ],
    challenge: {
      task: 'Print the sorted list of numbers that are in both lists. Use sets.',
      starter: py`a = [1, 2, 3, 4]
b = [3, 4, 5]
`,
      solution: py`a = [1, 2, 3, 4]
b = [3, 4, 5]
print(sorted(set(a) & set(b)))`,
      hint: 'set(a) & set(b) gives the common items.',
      tests: [{ expected: '[3, 4]' }],
    },
  },
  {
    id: 'adv-threads',
    stage,
    title: 'Threads and the GIL',
    analogy: 'Several cooks sharing one stove: they take turns cooking, but can all wait for water to boil.',
    definition: 'Threads let one program do several waiting jobs at once. In standard CPython the GIL lets only one thread run Python code at a time.',
    explain: [
      'Threads help with waiting work: network, files, databases.',
      'They do not speed up heavy calculation in standard CPython, because of the GIL.',
      'ThreadPoolExecutor is the easy way to run many tasks.',
      'Protect shared data with a Lock. Python 3.14 also offers an optional free-threaded build without the GIL.',
      'Threads cannot run inside this website. Use the "On your computer" tab.',
    ],
    mistake: 'Changing the same variable from many threads without a lock (a race condition).',
    examples: [
      {
        title: 'Three downloads at once',
        code: py`import time
from concurrent.futures import ThreadPoolExecutor

def download(name):
    time.sleep(1)          # pretend to wait for the network
    return name + " done"

start = time.time()
with ThreadPoolExecutor() as pool:
    print(list(pool.map(download, ["a", "b", "c"])))
print(round(time.time() - start), "second")   # 1, not 3`,
      },
      {
        title: 'A lock for shared data',
        code: py`import threading

total = 0
lock = threading.Lock()

def add():
    global total
    for _ in range(100000):
        with lock:
            total += 1

threads = [threading.Thread(target=add) for _ in range(4)]
for t in threads:
    t.start()
for t in threads:
    t.join()
print(total)   # always 400000`,
      },
    ],
    quiz: [
      { q: 'Threads are best for', options: ['waiting tasks', 'heavy maths', 'nothing'], answer: 0 },
      { q: 'A Lock is used to', options: ['protect shared data', 'start a thread', 'stop the program'], answer: 0 },
      { q: 'The GIL lets', options: ['one thread run Python code at a time', 'all threads run together', 'no threads run'], answer: 0 },
    ],
    interview: [
      ['What is the GIL?', 'A lock in standard CPython that allows only one thread to execute Python bytecode at a time.'],
      ['What is a race condition?', 'A wrong result that depends on the timing of threads changing shared data.'],
    ],
    readOnly: true,
  },
  {
    id: 'adv-processes',
    stage,
    title: 'Multiprocessing',
    analogy: 'Opening several kitchens: each has its own stove, so they really cook at the same time.',
    definition: 'Multiprocessing runs work in separate processes, each with its own memory and its own GIL.',
    explain: [
      'Use it for heavy calculation, to use several CPU cores.',
      'Processes do not share variables. Data is copied between them.',
      'ProcessPoolExecutor works like the thread pool.',
      'Always start processes under if __name__ == "__main__":.',
      'Processes cannot run inside this website. Use the "On your computer" tab.',
    ],
    mistake: 'Leaving out the __main__ check. On Windows and Mac the program then fails to start its workers.',
    examples: [
      {
        title: 'Use all your CPU cores',
        code: py`from concurrent.futures import ProcessPoolExecutor

def slow_sum(n):
    return sum(i * i for i in range(n))

if __name__ == "__main__":
    with ProcessPoolExecutor() as pool:
        print(list(pool.map(slow_sum, [3_000_000] * 4)))`,
      },
    ],
    quiz: [
      { q: 'For heavy calculation use', options: ['processes', 'threads', 'a longer list'], answer: 0 },
      { q: 'Do processes share variables?', options: ['No', 'Yes', 'Only strings'], answer: 0 },
    ],
    interview: [
      ['Threads or processes?', 'Threads for waiting work, processes for heavy calculation in standard CPython.'],
      ['Why are processes more costly?', 'Each one has its own interpreter and memory, and data must be copied between them.'],
    ],
    readOnly: true,
  },
  {
    id: 'adv-asyncio',
    stage,
    title: 'asyncio',
    analogy: 'One waiter serving many tables: while one table reads the menu, the waiter serves another.',
    definition: 'asyncio runs many waiting tasks in one thread. A task pauses at await and lets others run.',
    explain: [
      'async def makes a coroutine. await waits for one without blocking the others.',
      'asyncio.run(main()) starts the program.',
      'gather runs several coroutines together.',
      'Use async libraries for real network calls. time.sleep blocks everything; use asyncio.sleep.',
    ],
    mistake: 'Calling a coroutine without await. Nothing runs.',
    examples: [
      {
        title: 'Your first coroutine',
        code: py`import asyncio

async def greet(name):
    await asyncio.sleep(0.1)
    return "Hello " + name

async def main():
    print(await greet("Asha"))

asyncio.run(main())`,
      },
      {
        title: 'Run together with gather',
        code: py`import asyncio

async def job(name, seconds):
    print(name, "starts")
    await asyncio.sleep(seconds)
    print(name, "ends")
    return name

async def main():
    results = await asyncio.gather(job("slow", 0.3), job("fast", 0.1))
    print(results)

asyncio.run(main())`,
      },
      {
        title: 'Stop a task that takes too long',
        code: py`import asyncio

async def slow():
    await asyncio.sleep(2)

async def main():
    try:
        await asyncio.wait_for(slow(), timeout=0.2)
    except asyncio.TimeoutError:
        print("Too slow")

asyncio.run(main())`,
      },
    ],
    quiz: [
      { q: 'await means', options: ['pause here and let others run', 'stop the program', 'start a new thread'], answer: 0 },
      { q: 'Which runs coroutines together?', options: ['asyncio.gather', 'asyncio.sum', 'for'], answer: 0 },
      { q: 'time.sleep inside a coroutine', options: ['blocks all tasks', 'is the best way', 'does nothing'], answer: 0 },
    ],
    interview: [
      ['asyncio or threads?', 'asyncio switches only at await and handles very many connections cheaply. Threads work with normal blocking libraries.'],
      ['What is a coroutine?', 'A function made with async def that can pause at await and continue later.'],
    ],
    challenge: {
      task: 'Run get(10) and get(20) together with gather and print the sum.',
      starter: py`import asyncio

async def get(n):
    await asyncio.sleep(0.1)
    return n

async def main():
    pass

asyncio.run(main())
`,
      solution: py`import asyncio

async def get(n):
    await asyncio.sleep(0.1)
    return n

async def main():
    a, b = await asyncio.gather(get(10), get(20))
    print(a + b)

asyncio.run(main())`,
      hint: 'a, b = await asyncio.gather(get(10), get(20))',
      tests: [{ expected: '30' }],
    },
  },
]
