// Stage 3: code that other people can read and trust.
const py = String.raw
const stage = 'Stage 3: Clean, safe code'

export default [
  {
    id: 'adv-typing',
    stage,
    title: 'Type hints',
    analogy: 'Labels on jars: they do not stop you, but everyone knows what should be inside.',
    definition: 'Type hints say which types a function expects and returns. Python does not check them while running.',
    explain: [
      'def add(a: int, b: int) -> int: describes the types.',
      'list[int] and dict[str, int] describe what is inside.',
      'Optional[str] means a str or None.',
      'A tool such as mypy checks the hints before you run the code: pip install mypy, then mypy file.py.',
    ],
    mistake: 'Thinking hints stop wrong values at run time. They do not.',
    examples: [
      {
        title: 'Hints are not enforced',
        code: py`def add(a: int, b: int) -> int:
    return a + b

print(add(2, 3))
print(add("2", "3"))  # still runs
print(add.__annotations__)`,
      },
      {
        title: 'Optional',
        code: py`from typing import Optional

def find_user(users: dict[int, str], number: int) -> Optional[str]:
    return users.get(number)

users = {1: "Asha"}
print(find_user(users, 1))
print(find_user(users, 2))`,
      },
      {
        title: 'TypedDict: the shape of a dictionary',
        code: py`from typing import TypedDict

class Product(TypedDict):
    name: str
    price: int

item: Product = {"name": "Pen", "price": 10}
print(item["name"], item["price"])`,
      },
    ],
    quiz: [
      { q: 'Are type hints checked while the program runs?', options: ['No', 'Yes, always', 'Only for int'], answer: 0 },
      { q: 'Optional[int] means', options: ['int or None', 'any type', 'a list of int'], answer: 0 },
      { q: 'A tool that checks hints is', options: ['mypy', 'pip', 'venv'], answer: 0 },
    ],
    interview: [
      ['Why use type hints?', 'Readable code, better editor help, and mistakes found by tools before running.'],
      ['Dynamic and static typing?', 'Python checks types while running (dynamic). Hints with mypy add optional checks before running.'],
    ],
    challenge: {
      task: 'Write total(prices: list[int]) -> int and print the total of 10, 20, 30.',
      starter: py`def total(prices):
    pass
`,
      solution: py`def total(prices: list[int]) -> int:
    return sum(prices)

print(total([10, 20, 30]))`,
      hint: 'Return sum(prices) and print the call.',
      tests: [{ expected: '60' }],
    },
  },
  {
    id: 'adv-errors',
    stage,
    title: 'Custom errors and logging',
    analogy: 'A shop diary: clear notes about what went wrong make fixing it easy.',
    definition: 'A custom error is your own exception class. logging records messages with a level, instead of plain print.',
    explain: [
      'Make an error with class MyError(Exception).',
      'else runs when there is no error. finally always runs.',
      'raise NewError(...) from error keeps the original cause.',
      'Levels: DEBUG, INFO, WARNING, ERROR, CRITICAL. The default shows WARNING and above.',
    ],
    mistake: 'Writing except: with nothing else. It hides every problem. Catch the error you expect.',
    examples: [
      {
        title: 'Your own error',
        code: py`class NotEnoughMoney(Exception):
    def __init__(self, short):
        super().__init__("Short by " + str(short))
        self.short = short

def pay(balance, price):
    if price > balance:
        raise NotEnoughMoney(price - balance)
    return balance - price

try:
    pay(50, 80)
except NotEnoughMoney as error:
    print(error)`,
      },
      {
        title: 'else, finally and from',
        code: py`class ConfigError(Exception):
    pass

def read_port(text):
    try:
        port = int(text)
    except ValueError as error:
        raise ConfigError("Port must be a number") from error
    else:
        return port
    finally:
        print("checked", text)

print(read_port("8000"))
try:
    read_port("abc")
except ConfigError as error:
    print(error, "| cause:", type(error.__cause__).__name__)`,
      },
      {
        title: 'logging',
        code: py`import logging
import sys

logging.basicConfig(level=logging.INFO, stream=sys.stdout, format="%(levelname)s: %(message)s", force=True)

logging.debug("not shown")
logging.info("Server started")
logging.warning("Disk almost full")`,
      },
    ],
    quiz: [
      { q: 'A custom error should inherit from', options: ['Exception', 'object', 'str'], answer: 0 },
      { q: 'finally runs', options: ['always', 'only on error', 'only on success'], answer: 0 },
      { q: 'By default logging shows', options: ['WARNING and above', 'everything', 'only ERROR'], answer: 0 },
    ],
    interview: [
      ['Why logging instead of print?', 'Levels can be filtered, messages can go to files, and time and place can be added.'],
      ['Why raise from?', 'It keeps the original error attached, so the real cause is not lost.'],
    ],
    challenge: {
      task: 'Create TooYoung. check(age) raises it under 18. Call check(15) and print the message.',
      starter: py`def check(age):
    pass
`,
      solution: py`class TooYoung(Exception):
    pass

def check(age):
    if age < 18:
        raise TooYoung("Age must be 18 or more")

try:
    check(15)
except TooYoung as error:
    print(error)`,
      hint: 'class TooYoung(Exception): pass, then raise TooYoung("Age must be 18 or more") and catch it.',
      tests: [{ expected: 'Age must be 18 or more' }],
    },
  },
  {
    id: 'adv-collections',
    stage,
    title: 'collections and functools',
    analogy: 'A good toolbox: the right tool is already made, so you do not build your own.',
    definition: 'collections has extra containers. functools has tools that work on functions.',
    explain: [
      'Counter counts items. defaultdict creates missing values. deque is fast at both ends.',
      'namedtuple is a tuple with names.',
      'lru_cache remembers results, so the same call is not worked out twice.',
      'partial fixes some arguments of a function.',
    ],
    mistake: 'Using list.pop(0) for a queue. It is slow for big lists; use deque.popleft().',
    examples: [
      {
        title: 'Counter, defaultdict, deque',
        code: py`from collections import Counter, defaultdict, deque

print(Counter("banana").most_common(2))

groups = defaultdict(list)
groups["fruit"].append("apple")
print(dict(groups))

queue = deque([1, 2, 3])
queue.appendleft(0)
print(queue.popleft(), list(queue))`,
      },
      {
        title: 'lru_cache',
        code: py`from functools import lru_cache

@lru_cache(maxsize=None)
def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)

print(fib(80))
print(fib.cache_info().hits)`,
      },
      {
        title: 'partial and namedtuple',
        code: py`from functools import partial
from collections import namedtuple

int_from_binary = partial(int, base=2)
print(int_from_binary("1010"))

Point = namedtuple("Point", "x y")
p = Point(3, 4)
print(p.x, p.y, p)`,
      },
    ],
    quiz: [
      { q: 'Which gives a default for a missing key?', options: ['defaultdict', 'dict', 'deque'], answer: 0 },
      { q: 'lru_cache', options: ['remembers results', 'deletes results', 'sorts results'], answer: 0 },
      { q: 'Best for a queue', options: ['deque', 'list', 'set'], answer: 0 },
    ],
    interview: [
      ['list or deque?', 'deque adds and removes at both ends quickly. A list is fast at the end and for reading by index.'],
      ['When does caching help?', 'When the same slow call with the same arguments happens often.'],
    ],
    challenge: {
      task: 'Group the words by their first letter with defaultdict and print dict(groups).',
      starter: py`from collections import defaultdict

words = ["apple", "ball", "ant"]
`,
      solution: py`from collections import defaultdict

words = ["apple", "ball", "ant"]
groups = defaultdict(list)
for word in words:
    groups[word[0]].append(word)
print(dict(groups))`,
      hint: 'defaultdict(list), then groups[word[0]].append(word).',
      tests: [{ expected: "{'a': ['apple', 'ant'], 'b': ['ball']}" }],
    },
  },
]
