// Stage 1: features that make code shorter and cleaner.
const py = String.raw
const stage = 'Stage 1: Write Python like a pro'

export default [
  {
    id: 'adv-closures',
    stage,
    title: 'Closures and scope',
    analogy: 'A lunch box packed at home: you carry it away and can still open it later.',
    definition: 'A closure is a function that remembers variables from the function that made it, even after that function has finished.',
    explain: [
      'Python looks for a name in this order: Local, Enclosing, Global, Built-in (LEGB).',
      'Assigning to a name inside a function makes it local. Use nonlocal (outer function) or global (module) to change an outer one.',
      'Each call to the outer function creates a new, separate memory.',
    ],
    mistake: 'Creating functions in a loop and expecting each to keep its own value. They all see the last value of the loop variable.',
    examples: [
      {
        title: 'A counter that remembers',
        code: py`def make_counter():
    count = 0

    def add():
        nonlocal count
        count += 1
        return count

    return add

counter = make_counter()
print(counter())
print(counter())
print(make_counter()())  # a new, separate counter`,
      },
      {
        title: 'Build many functions from one',
        code: py`def multiplier(n):
    def times(x):
        return x * n
    return times

double = multiplier(2)
triple = multiplier(3)
print(double(5), triple(5))`,
      },
      {
        title: 'The loop trap and its fix',
        code: py`wrong = [lambda: i for i in range(3)]
print([f() for f in wrong])

right = [lambda i=i: i for i in range(3)]
print([f() for f in right])`,
      },
    ],
    quiz: [
      { q: 'Which keyword changes a variable of the outer function?', options: ['nonlocal', 'outer', 'static'], answer: 0 },
      { q: 'In LEGB, where does Python look first?', options: ['Local', 'Global', 'Built-in'], answer: 0 },
      { q: 'A closure remembers variables from', options: ['the function that created it', 'the file only', 'nowhere'], answer: 0 },
    ],
    interview: [
      ['What is a closure?', 'A function that keeps access to variables of its enclosing function after that function has returned.'],
      ['global and nonlocal?', 'global changes a module-level name. nonlocal changes a name in the nearest enclosing function.'],
    ],
    challenge: {
      task: 'Write make_greeting(word). It returns a function that takes a name and returns "word, name".',
      starter: py`def make_greeting(word):
    pass

hello = make_greeting("Hello")
hi = make_greeting("Hi")
print(hello("Asha"))
print(hi("Ravi"))
`,
      solution: py`def make_greeting(word):
    def greet(name):
        return word + ", " + name
    return greet

hello = make_greeting("Hello")
hi = make_greeting("Hi")
print(hello("Asha"))
print(hi("Ravi"))`,
      hint: 'Define a function inside, use word in it, and return the inner function.',
      tests: [{ expected: 'Hello, Asha\nHi, Ravi' }],
    },
  },
  {
    id: 'adv-decorators',
    stage,
    title: 'Decorators in depth',
    analogy: 'A gift wrapper: the gift is the same, but something is added around it.',
    definition: 'A decorator is a function that takes a function and returns a new one that adds work before or after it.',
    explain: [
      '@name above a function means: func = name(func).',
      'Use *args and **kwargs so the wrapper accepts any arguments.',
      'functools.wraps keeps the original name and help text.',
      'A decorator with arguments needs one more layer: a function that returns the decorator.',
    ],
    mistake: 'Forgetting to return the result inside the wrapper, so the decorated function returns None.',
    examples: [
      {
        title: 'Log every call',
        code: py`from functools import wraps

def log(func):
    @wraps(func)
    def wrapper(*args, **kwargs):
        result = func(*args, **kwargs)
        print(func.__name__, args, "->", result)
        return result
    return wrapper

@log
def add(a, b):
    return a + b

add(2, 3)`,
      },
      {
        title: 'A decorator with an argument',
        code: py`from functools import wraps

def repeat(times):
    def decorator(func):
        @wraps(func)
        def wrapper(*args, **kwargs):
            for _ in range(times):
                func(*args, **kwargs)
        return wrapper
    return decorator

@repeat(3)
def cheer(name):
    print("Go", name)

cheer("Asha")`,
      },
      {
        title: 'Retry when something fails',
        code: py`def retry(func):
    def wrapper():
        for attempt in range(1, 4):
            try:
                return func()
            except ValueError:
                print("Attempt", attempt, "failed")
        return "Gave up"
    return wrapper

tries = []

@retry
def flaky():
    tries.append(1)
    if len(tries) < 3:
        raise ValueError
    return "Success"

print(flaky())`,
      },
    ],
    quiz: [
      { q: '@log above def add means', options: ['add = log(add)', 'log = add(log)', 'add runs first'], answer: 0 },
      { q: 'functools.wraps is used to', options: ['keep the function name and help', 'make it faster', 'catch errors'], answer: 0 },
      { q: '*args collects', options: ['extra positional arguments', 'only keywords', 'global values'], answer: 0 },
    ],
    interview: [
      ['What is a decorator used for?', 'Adding the same work, such as logging, timing, caching or checking login, to many functions without changing them.'],
      ['How does a decorator with arguments work?', 'The outer function takes the arguments and returns the real decorator, which returns the wrapper.'],
    ],
    challenge: {
      task: 'Write the decorator shout so that the result of greet is in capital letters.',
      starter: py`def shout(func):
    return func

@shout
def greet(name):
    return "hello " + name

print(greet("asha"))
`,
      solution: py`def shout(func):
    def wrapper(*args):
        return func(*args).upper()
    return wrapper

@shout
def greet(name):
    return "hello " + name

print(greet("asha"))`,
      hint: 'Inside shout, define wrapper(*args) that returns func(*args).upper().',
      tests: [{ expected: 'HELLO ASHA' }],
    },
  },
  {
    id: 'adv-iterators',
    stage,
    title: 'Iterators and itertools',
    analogy: 'A ticket machine: it gives the next number only when you ask.',
    definition: 'An iterator gives one item at a time through next(). itertools is a module with ready-made iterator tools.',
    explain: [
      'An iterable can be looped over. iter() gives its iterator, and next() gives the next item.',
      'A class is an iterator when it has __iter__ and __next__, and raises StopIteration at the end.',
      'itertools has chain, islice, count, cycle, combinations, permutations, groupby and more.',
      'groupby groups only neighbours, so sort by the same key first.',
    ],
    mistake: 'Looping over the same iterator twice. The second loop gets nothing because it is used up.',
    examples: [
      {
        title: 'next() by hand',
        code: py`items = iter(["a", "b"])
print(next(items))
print(next(items))
print(next(items, "finished"))`,
      },
      {
        title: 'Your own iterator',
        code: py`class Countdown:
    def __init__(self, start):
        self.number = start

    def __iter__(self):
        return self

    def __next__(self):
        if self.number == 0:
            raise StopIteration
        self.number -= 1
        return self.number + 1

print(list(Countdown(3)))`,
      },
      {
        title: 'Useful itertools',
        code: py`from itertools import chain, islice, count, groupby

print(list(chain([1, 2], [3, 4])))
print(list(islice(count(10, 5), 4)))

words = ["bat", "apple", "ball", "ant"]
for letter, group in groupby(sorted(words), key=lambda w: w[0]):
    print(letter, list(group))`,
      },
    ],
    quiz: [
      { q: 'What does next() raise when nothing is left?', options: ['StopIteration', 'IndexError', 'EndError'], answer: 0 },
      { q: 'Before groupby you should usually', options: ['sort by the same key', 'reverse the list', 'make a set'], answer: 0 },
    ],
    interview: [
      ['Iterable and iterator?', 'An iterable can give an iterator. An iterator gives items one by one with next() and remembers its place.'],
      ['Why use iterators?', 'They produce items only when needed, so they use little memory even for huge data.'],
    ],
    challenge: {
      task: 'Use itertools.combinations to print every pair of A, B, C, one per line, like A-B.',
      starter: py`from itertools import combinations

letters = ["A", "B", "C"]
`,
      solution: py`from itertools import combinations

letters = ["A", "B", "C"]
for a, b in combinations(letters, 2):
    print(a + "-" + b)`,
      hint: 'combinations(letters, 2) gives each pair once.',
      tests: [{ expected: 'A-B\nA-C\nB-C' }],
    },
  },
  {
    id: 'adv-context',
    stage,
    title: 'Context managers',
    analogy: 'A library visit: you sign in, read, and you always sign out when you leave.',
    definition: 'A context manager runs setup before a with block and cleanup after it, even if an error happens.',
    explain: [
      'with open(...) as f: closes the file for you.',
      'A class needs __enter__ and __exit__.',
      'contextlib.contextmanager builds one from a generator: code before yield is setup, code after it is cleanup.',
      'Put the yield inside try and finally, so cleanup also runs after an error.',
    ],
    mistake: 'Cleaning up without finally, so an error skips the cleanup.',
    examples: [
      {
        title: 'With a class',
        code: py`class Door:
    def __enter__(self):
        print("Open")
        return self

    def __exit__(self, kind, error, traceback):
        print("Close")

with Door():
    print("Inside")`,
      },
      {
        title: 'With contextlib',
        code: py`from contextlib import contextmanager

@contextmanager
def tag(name):
    print("<" + name + ">")
    try:
        yield
    finally:
        print("</" + name + ">")

with tag("b"):
    print("bold text")`,
      },
      {
        title: 'Cleanup still runs after an error',
        code: py`from contextlib import contextmanager

@contextmanager
def connection():
    print("Connected")
    try:
        yield
    finally:
        print("Disconnected")

try:
    with connection():
        raise ValueError("bad data")
except ValueError as error:
    print("Caught:", error)`,
      },
    ],
    quiz: [
      { q: 'Which method runs when the with block ends?', options: ['__exit__', '__close__', '__end__'], answer: 0 },
      { q: 'With contextmanager, cleanup code goes', options: ['after yield, in finally', 'before yield', 'outside the function'], answer: 0 },
    ],
    interview: [
      ['Why use with?', 'It guarantees cleanup, such as closing files, releasing locks or ending connections, even when errors happen.'],
      ['What are the arguments of __exit__?', 'The exception type, the exception and the traceback. All are None if there was no error. Returning True hides the error.'],
    ],
    challenge: {
      task: 'Make section() print Start before the block and End after it.',
      starter: py`from contextlib import contextmanager

@contextmanager
def section():
    yield

with section():
    print("Working")
`,
      solution: py`from contextlib import contextmanager

@contextmanager
def section():
    print("Start")
    try:
        yield
    finally:
        print("End")

with section():
    print("Working")`,
      hint: 'Print before yield, and print again after it inside finally.',
      tests: [{ expected: 'Start\nWorking\nEnd' }],
    },
  },
]
