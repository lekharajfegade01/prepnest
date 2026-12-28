// Stage 5: skills used in real projects.
const py = String.raw
const stage = 'Stage 5: Real projects'

export default [
  {
    id: 'adv-packaging',
    stage,
    title: 'Packaging a project',
    analogy: 'A moving box with a label: anyone can see what is inside and set it up.',
    definition: 'A package is a folder of Python modules. pyproject.toml describes the project so it can be installed.',
    explain: [
      'A module is one .py file. A package is a folder of modules with __init__.py.',
      'pyproject.toml holds the name, version and dependencies.',
      'pip install -e . installs your project while you keep editing it.',
      'if __name__ == "__main__": runs code only when the file is started directly.',
      'Build and install it with the "On your computer" tab.',
    ],
    mistake: 'Naming your file like a module you use, such as random.py. Your file is imported instead.',
    examples: [
      {
        title: 'A usual layout',
        code: py`shop/
    pyproject.toml
    shop/
        __init__.py
        main.py
        prices.py
    tests/
        test_prices.py`,
      },
      {
        title: 'pyproject.toml',
        code: py`[project]
name = "shop"
version = "0.1.0"
dependencies = ["requests"]

[project.scripts]
shop = "shop.main:main"`,
      },
      {
        title: 'Run only when started directly',
        code: py`def main():
    print("Shop is open")

if __name__ == "__main__":
    main()`,
      },
    ],
    quiz: [
      { q: 'The file that describes a project is', options: ['pyproject.toml', 'main.txt', 'setup.log'], answer: 0 },
      { q: '__name__ is "__main__" when', options: ['the file is run directly', 'it is imported', 'never'], answer: 0 },
    ],
    interview: [
      ['Module and package?', 'A module is a file. A package is a folder of modules.'],
      ['What is pip install -e?', 'An editable install: your changes work without installing again.'],
    ],
    readOnly: true,
  },
  {
    id: 'adv-testing',
    stage,
    title: 'pytest fixtures and mocking',
    analogy: 'A fire drill: a pretend fire checks that everyone reacts correctly, without a real one.',
    definition: 'A fixture prepares what a test needs. A mock is a pretend object that stands in for something slow or risky.',
    explain: [
      'With pytest, a fixture is a function marked @pytest.fixture; a test asks for it by name.',
      'unittest.mock.Mock records how it was called and returns what you choose.',
      'patch replaces something only while the test runs.',
      'Mock the edges (network, payment, time), not your own logic.',
      'Fixtures run with pytest: use the "On your computer" tab. The mocks below run here.',
    ],
    mistake: 'Mocking so much that the test no longer checks your real code.',
    examples: [
      {
        title: 'A pretend object',
        code: py`from unittest.mock import Mock

mailer = Mock()
mailer.send.return_value = "sent"

def welcome(mailer, name):
    return mailer.send("Hi " + name)

print(welcome(mailer, "Asha"))
mailer.send.assert_called_once_with("Hi Asha")
print("Called correctly")`,
      },
      {
        title: 'patch something for a moment',
        code: py`from unittest.mock import patch
import random

def roll():
    return random.randint(1, 6)

with patch("random.randint", return_value=6):
    print(roll())`,
      },
      {
        title: 'setUp prepares each test',
        code: py`import sys
import unittest

class TestCart(unittest.TestCase):
    def setUp(self):
        self.cart = ["pen"]

    def test_add(self):
        self.cart.append("book")
        self.assertEqual(len(self.cart), 2)

suite = unittest.TestLoader().loadTestsFromTestCase(TestCart)
print(unittest.TextTestRunner(stream=sys.stdout).run(suite).wasSuccessful())`,
      },
    ],
    quiz: [
      { q: 'A mock is', options: ['a pretend object', 'a real server', 'a bug'], answer: 0 },
      { q: 'A fixture', options: ['prepares what a test needs', 'deletes tests', 'measures speed'], answer: 0 },
    ],
    interview: [
      ['Why mock?', 'To test your code without the network, money or time, and to force rare situations such as errors.'],
      ['What should a good test be?', 'Fast, repeatable, independent of other tests and clear about what it checks.'],
    ],
    challenge: {
      task: 'Make api a Mock whose price() returns 50. Print total(api, 2).',
      starter: py`from unittest.mock import Mock

def total(api, quantity):
    return api.price() * quantity

`,
      solution: py`from unittest.mock import Mock

def total(api, quantity):
    return api.price() * quantity

api = Mock()
api.price.return_value = 50
print(total(api, 2))`,
      hint: 'api = Mock(), then api.price.return_value = 50.',
      tests: [{ expected: '100' }],
    },
  },
  {
    id: 'adv-fastapi-db',
    stage,
    title: 'FastAPI with a database',
    analogy: 'A shop counter (the API) with a store room behind it (the database).',
    definition: 'An API with a database receives requests, saves or reads rows, and returns JSON.',
    explain: [
      'CRUD matches HTTP: POST creates, GET reads, PUT updates, DELETE removes.',
      'Always pass values with ? placeholders, never by joining strings.',
      'Open a connection for each request and close it afterwards; Depends can do this.',
      'Return 404 when a row does not exist.',
      'A server cannot run inside this website. Use the "On your computer" tab.',
    ],
    mistake: 'Building SQL with f-strings. It allows SQL injection.',
    examples: [
      {
        title: 'Connect once per request (main.py)',
        code: py`import sqlite3
from fastapi import Depends, FastAPI, HTTPException

app = FastAPI()

def get_db():
    db = sqlite3.connect("tasks.db", check_same_thread=False)
    db.execute("CREATE TABLE IF NOT EXISTS tasks (id INTEGER PRIMARY KEY, title TEXT)")
    try:
        yield db
        db.commit()
    finally:
        db.close()`,
      },
      {
        title: 'Create and read',
        code: py`@app.post("/tasks", status_code=201)
def create(title: str, db=Depends(get_db)):
    row = db.execute("INSERT INTO tasks (title) VALUES (?)", (title,))
    return {"id": row.lastrowid, "title": title}

@app.get("/tasks/{number}")
def read(number: int, db=Depends(get_db)):
    row = db.execute("SELECT id, title FROM tasks WHERE id = ?", (number,)).fetchone()
    if row is None:
        raise HTTPException(404, "Task not found")
    return {"id": row[0], "title": row[1]}`,
      },
    ],
    quiz: [
      { q: 'Which method creates data?', options: ['POST', 'GET', 'DELETE'], answer: 0 },
      { q: 'A missing row should return', options: ['404', '200', '500'], answer: 0 },
      { q: 'Safe way to put a value in SQL', options: ['? placeholder', 'f-string', '+ joining'], answer: 0 },
    ],
    interview: [
      ['What does Depends do?', 'It gives a route something it needs, such as a database connection, and can clean it up afterwards.'],
      ['How do you stop SQL injection?', 'Use parameter placeholders, so input is treated as data and never as SQL.'],
    ],
    readOnly: true,
  },
]
