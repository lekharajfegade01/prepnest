// Step-by-step projects. Format: see DEVELOPING.md.
import { guide, project, runFile } from '../computer.js'

const py = String.raw

// ---------- Log analyser ----------
const header = py`from dataclasses import dataclass

LOGS = [
    "09:00 asha INFO login",
    "09:05 ravi ERROR payment failed",
    "09:07 asha WARNING slow page",
    "09:09 ravi ERROR timeout",
    "09:12 neha INFO login",
    "bad line",
]


@dataclass
class Entry:
    time: str
    user: str
    level: str
    message: str
`
const parsing = header + py`

def parse(line):
    time, user, level, message = line.split(" ", 3)
    return Entry(time, user, level, message)


entries = [parse(line) for line in LOGS[:5]]
for e in entries:
    print(f"{e.user}: {e.message}")
print("Parsed:", len(entries))
`
const reading = header + py`

class BadLine(Exception):
    pass


def parse(line):
    parts = line.split(" ", 3)
    if len(parts) != 4:
        raise BadLine(line)
    return Entry(*parts)


def read(lines):
    for line in lines:
        try:
            yield parse(line)
        except BadLine as error:
            print("Skipped:", error)


entries = list(read(LOGS))
print("Parsed:", len(entries))
`
const counting = 'from collections import Counter\n' + reading + py`
levels = Counter(e.level for e in entries)
for level, count in levels.most_common():
    print(f"{level}: {count}")
`
const grouping = 'from collections import Counter, defaultdict\n' + reading + py`
levels = Counter(e.level for e in entries)
for level, count in levels.most_common():
    print(f"{level}: {count}")

problems = defaultdict(list)
for e in entries:
    if e.level == "ERROR":
        problems[e.user].append(e.message)

for user, messages in problems.items():
    print(f"{user}: {', '.join(messages)}")
`
const report = 'from collections import Counter, defaultdict\nfrom functools import wraps\n' + reading + py`

def section(title):
    def decorator(function):
        @wraps(function)
        def wrapper(*args):
            print(f"=== {title} ===")
            return function(*args)
        return wrapper
    return decorator


@section("Levels")
def show_levels(entries):
    for level, count in Counter(e.level for e in entries).most_common():
        print(f"{level}: {count}")


@section("Errors")
def show_errors(entries):
    problems = defaultdict(list)
    for e in entries:
        if e.level == "ERROR":
            problems[e.user].append(e.message)
    for user, messages in problems.items():
        print(f"{user}: {', '.join(messages)}")


show_levels(entries)
show_errors(entries)
`

const logs = {
  id: 'log-analyser',
  title: 'Log analyser',
  level: 'Medium',
  after: 'Stage 3: Clean, safe code',
  question: "A website writes a line each time something happens: the time, the user, the level (INFO, WARNING or ERROR) and a message. Some lines are broken. Write a program that reports what happened. The lines are already in the editor, in a list called LOGS.",
  must: [
    "For each broken line, print \"Skipped: \" and the line, then carry on.",
    "Print how many good lines were read, like Parsed: 5.",
    "Under === Levels ===, print how many lines each level has, most first.",
    "Under === Errors ===, print each user with their error messages, joined by a comma.",
  ],
  skills: "dataclasses, custom errors, generators, Counter, defaultdict and decorators",
  sample: "Skipped: bad line\nParsed: 5\n=== Levels ===\nINFO: 2\nERROR: 2\nWARNING: 1\n=== Errors ===\nravi: payment failed, timeout",
  file: 'log_analyser.py',
  starter: '# Log analyser\n\nLOGS = [\n    "09:00 asha INFO login",\n    "09:05 ravi ERROR payment failed",\n    "09:07 asha WARNING slow page",\n    "09:09 ravi ERROR timeout",\n    "09:12 neha INFO login",\n    "bad line",\n]\n',
  steps: [
    {
      title: 'Turn text into objects',
      task: 'Make a dataclass Entry with time, user, level and message. Parse the first five lines (LOGS[:5]), print each as user: message, then print Parsed: 5.',
      hint: 'line.split(" ", 3) cuts at the first three spaces only, so the message stays whole.',
      expect: 'asha: login\nravi: payment failed\nasha: slow page\nravi: timeout\nneha: login\nParsed: 5',
      code: parsing,
    },
    {
      title: 'Survive bad lines',
      task: 'Now read all the lines. Make your own error BadLine for a line without four parts, and a generator read(lines) that yields entries and prints "Skipped: " with the bad line.',
      hint: 'Inside the generator: try: yield parse(line) / except BadLine as error.',
      expect: 'Skipped: bad line\nParsed: 5',
      code: reading,
    },
    {
      title: 'Count the levels',
      task: 'Count how many entries each level has with Counter. Print them from most to least, like INFO: 2.',
      hint: 'Counter(e.level for e in entries).most_common()',
      expect: 'INFO: 2\nERROR: 2\nWARNING: 1',
      code: counting,
    },
    {
      title: 'Who has errors?',
      task: 'Group the ERROR messages by user with defaultdict. Print the user, then their messages joined with a comma.',
      hint: 'problems = defaultdict(list), then problems[e.user].append(e.message)',
      expect: 'ravi: payment failed, timeout',
      code: grouping,
    },
    {
      title: 'A report with headings',
      task: 'Write a decorator section(title) that prints === title === before a function runs. Use it on a function that prints the levels and one that prints the errors. The titles are Levels and Errors.',
      hint: 'A decorator with an argument needs three layers: section, decorator, wrapper.',
      expect: '=== Levels ===\nINFO: 2\nERROR: 2\nWARNING: 1\n=== Errors ===\nravi: payment failed, timeout',
      code: report,
    },
  ],
  computer: runFile('log-analyser', 'log_analyser.py', 'Run it. Then try your own lines: add them to LOGS and run again.'),
}

// ---------- To-do web app ----------
const DATABASE = py`import os
import sqlite3
from contextlib import closing


def connect():
    db = sqlite3.connect(os.environ.get("TODO_DB", "todo.db"))
    db.execute(
        "CREATE TABLE IF NOT EXISTS tasks "
        "(id INTEGER PRIMARY KEY, title TEXT NOT NULL, done INTEGER NOT NULL DEFAULT 0)"
    )
    return db


def add_task(title):
    with closing(connect()) as db, db:
        cursor = db.execute("INSERT INTO tasks (title) VALUES (?)", (title,))
        return {"id": cursor.lastrowid, "title": title, "done": False}


def list_tasks():
    with closing(connect()) as db:
        rows = db.execute("SELECT id, title, done FROM tasks ORDER BY id").fetchall()
    return [{"id": i, "title": title, "done": bool(done)} for i, title, done in rows]


def finish_task(task_id):
    with closing(connect()) as db, db:
        return db.execute("UPDATE tasks SET done = 1 WHERE id = ?", (task_id,)).rowcount == 1


def delete_task(task_id):
    with closing(connect()) as db, db:
        return db.execute("DELETE FROM tasks WHERE id = ?", (task_id,)).rowcount == 1
`

const MAIN = py`from pathlib import Path

from fastapi import FastAPI, HTTPException
from fastapi.responses import HTMLResponse
from pydantic import BaseModel, Field

import database

app = FastAPI(title="To-do")


class NewTask(BaseModel):
    title: str = Field(min_length=1)


@app.get("/", response_class=HTMLResponse)
def page():
    return Path(__file__).with_name("index.html").read_text(encoding="utf-8")


@app.get("/tasks")
def tasks():
    return database.list_tasks()


@app.post("/tasks", status_code=201)
def add(task: NewTask):
    return database.add_task(task.title)


@app.put("/tasks/{task_id}/done")
def done(task_id: int):
    if not database.finish_task(task_id):
        raise HTTPException(404, "No such task")
    return {"done": True}


@app.delete("/tasks/{task_id}")
def delete(task_id: int):
    if not database.delete_task(task_id):
        raise HTTPException(404, "No such task")
    return {"deleted": True}
`

// No backticks in this page: it lives inside a JavaScript template string.
const PAGE = py`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>To-do</title>
  <style>
    body { font-family: sans-serif; max-width: 420px; margin: 40px auto; padding: 0 16px; }
    li { display: flex; gap: 8px; margin: 8px 0; }
    li span { flex: 1; }
    .done span { text-decoration: line-through; color: gray; }
  </style>
</head>
<body>
  <h1>To-do</h1>
  <form id="form">
    <input id="task-input" placeholder="What to do?" required>
    <button>Add</button>
  </form>
  <ul id="task-list"></ul>
  <script>
    const list = document.getElementById("task-list")
    const input = document.getElementById("task-input")

    function button(text, action) {
      const b = document.createElement("button")
      b.textContent = text
      b.onclick = async () => { await action(); show() }
      return b
    }

    async function show() {
      const tasks = await (await fetch("/tasks")).json()
      list.replaceChildren(...tasks.map((task) => {
        const li = document.createElement("li")
        if (task.done) li.className = "done"
        const title = document.createElement("span")
        title.textContent = task.title
        li.append(
          title,
          button("Done", () => fetch("/tasks/" + task.id + "/done", { method: "PUT" })),
          button("Delete", () => fetch("/tasks/" + task.id, { method: "DELETE" })),
        )
        return li
      }))
    }

    document.getElementById("form").onsubmit = async (event) => {
      event.preventDefault()
      await fetch("/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: input.value }),
      })
      input.value = ""
      show()
    }

    show()
  </script>
</body>
</html>
`

const TESTS = py`import pytest
from fastapi.testclient import TestClient

from main import app


@pytest.fixture
def client(tmp_path, monkeypatch):
    # every test gets its own empty database
    monkeypatch.setenv("TODO_DB", str(tmp_path / "test.db"))
    return TestClient(app)


def test_add_and_list(client):
    assert client.post("/tasks", json={"title": "Learn Python"}).status_code == 201
    assert client.get("/tasks").json() == [{"id": 1, "title": "Learn Python", "done": False}]


def test_finish_and_delete(client):
    client.post("/tasks", json={"title": "Practise"})
    assert client.put("/tasks/1/done").status_code == 200
    assert client.get("/tasks").json()[0]["done"] is True
    assert client.delete("/tasks/1").status_code == 200
    assert client.get("/tasks").json() == []


def test_empty_title_is_refused(client):
    assert client.post("/tasks", json={"title": ""}).status_code == 422


def test_unknown_task(client):
    assert client.put("/tasks/99/done").status_code == 404
`

const DOCKERFILE = `FROM python:3.14-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
CMD ["fastapi", "run", "main.py", "--port", "8000"]
`

const todo = {
  id: 'todo-web-app',
  title: 'To-do web app',
  level: 'Hard',
  computerOnly: true, // a web server cannot run inside the browser
  question: "Build your own to-do list website: you can add a task, mark it done and delete it. The tasks must still be there after the app restarts.",
  must: [
    "A web page with a box to type a task and an Add button.",
    "Done and Delete buttons for each task.",
    "A FastAPI backend that saves the tasks in a database.",
    "Tests that check it works.",
    "A Docker image, so it runs the same on any computer.",
  ],
  skills: "FastAPI, a database, HTML, tests and Docker",
  sample: 'In the browser at http://127.0.0.1:8000\n\nTo-do\n[ What to do?      ] [Add]\n  Learn FastAPI        [Done] [Delete]\n  Write tests          [Done] [Delete]',
  steps: [
    {
      title: 'Install what you need',
      task: 'In your project folder, make requirements.txt and install it.',
      files: [['requirements.txt', 'fastapi[standard]\npytest\n']],
      run: 'pip install -r requirements.txt',
    },
    {
      title: 'The database',
      task: 'database.py keeps all the SQL in one place. Read it: ? placeholders keep it safe, and "with" saves the change.',
      files: [['database.py', DATABASE]],
    },
    {
      title: 'The API',
      task: 'main.py gives the app its web addresses. Start it, open http://127.0.0.1:8000/docs and try adding a task there. Press Ctrl+C to stop it.',
      files: [['main.py', MAIN]],
      run: 'fastapi dev main.py',
    },
    {
      title: 'The page',
      task: 'index.html is what people see. Start the app again and open http://127.0.0.1:8000',
      files: [['index.html', PAGE]],
      run: 'fastapi dev main.py',
    },
    {
      title: 'Test it',
      task: 'Stop the app, add the tests and run them. All 4 should pass.',
      files: [['test_main.py', TESTS]],
      run: 'pytest',
    },
    {
      title: 'Put it in Docker',
      task: 'Install Docker Desktop (see the Docker topics), start it, and stop your own app so port 8000 is free. Build the image and run it. The tasks are kept in a volume, so they survive a restart.',
      files: [['Dockerfile', DOCKERFILE], ['.dockerignore', '.venv\n__pycache__\n.pytest_cache\n*.db\n']],
      run: 'docker build -t todo .\ndocker run -p 8000:8000 -v todo-data:/data -e TODO_DB=/data/todo.db todo',
    },
  ],
  computer: guide((system) => [
    project(system, 'todo-app'),
    ['Stay in this folder. Now follow the steps under "Build it" on this page. To make a file, type one of these with the right name.', { Windows: 'notepad main.py', Mac: 'touch main.py\nopen -e main.py', Linux: 'nano main.py' }[system]],
    ['For a file without an ending, like Dockerfile, use this.', { Windows: 'type nul > Dockerfile\nnotepad Dockerfile', Mac: 'touch Dockerfile\nopen -e Dockerfile', Linux: 'nano Dockerfile' }[system]],
  ]),
}

export default [logs, todo]
