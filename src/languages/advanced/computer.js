// "On your computer" steps for Advanced topics the website cannot run.
import { guide, newFile, project } from '../computer.js'
import speed from './04-speed.js'

// The code of a lesson example, so it is written in one place only.
const code = (id, example) => speed.find((topic) => topic.id === id).examples[example].code + '\n'

const runFile = (folder, file, text, result) =>
  guide((system) => [
    project(system, folder),
    newFile(system, file),
    [`Code for ${file}.`, text],
    [result, `python ${file}`],
  ])

const PYPROJECT = `[build-system]
requires = ["setuptools>=61"]
build-backend = "setuptools.build_meta"

[project]
name = "shop"
version = "0.1.0"

[project.scripts]
shop = "shop.main:main"

[tool.setuptools]
packages = ["shop"]
`

const SHOP = `def main():
    print("Shop is open")

if __name__ == "__main__":
    main()
`

const FIXTURE = `from unittest.mock import Mock

import pytest


def total(api, quantity):
    return api.price() * quantity


@pytest.fixture
def api():
    fake = Mock()
    fake.price.return_value = 50
    return fake


def test_total(api):
    assert total(api, 2) == 100
`

const TASKS = `import sqlite3
from fastapi import Depends, FastAPI, HTTPException

app = FastAPI()

def get_db():
    db = sqlite3.connect("tasks.db", check_same_thread=False)
    db.execute("CREATE TABLE IF NOT EXISTS tasks (id INTEGER PRIMARY KEY, title TEXT)")
    try:
        yield db
        db.commit()
    finally:
        db.close()

@app.post("/tasks", status_code=201)
def create(title: str, db=Depends(get_db)):
    row = db.execute("INSERT INTO tasks (title) VALUES (?)", (title,))
    return {"id": row.lastrowid, "title": title}

@app.get("/tasks/{number}")
def read(number: int, db=Depends(get_db)):
    row = db.execute("SELECT id, title FROM tasks WHERE id = ?", (number,)).fetchone()
    if row is None:
        raise HTTPException(404, "Task not found")
    return {"id": row[0], "title": row[1]}
`

// Docker replaces the Python install: the image brings its own Python.
export const DOCKER = {
  Windows: [
    ['Install Docker Desktop from docs.docker.com/get-started/get-docker/, restart if it asks, then open Docker Desktop.'],
    ['Open Command Prompt and check that Docker works.', 'docker run hello-world'],
  ],
  Mac: [
    ['Install Docker Desktop from docs.docker.com/get-started/get-docker/ (choose Apple chip or Intel), then open it.'],
    ['Open Terminal and check that Docker works.', 'docker run hello-world'],
  ],
  Linux: [
    ['Open Terminal and install Docker (Ubuntu). For other systems see docs.docker.com/engine/install/.', 'sudo apt update\nsudo apt install docker.io docker-compose-v2'],
    ['Check that Docker works. On Linux, put sudo in front of each docker command below.', 'sudo docker run hello-world'],
  ],
}

const docker = (steps) => Object.fromEntries(Object.keys(DOCKER).map((system) => [system, [...DOCKER[system], ...steps(system)]]))

export const folder = (name) => ['Make a project folder and go into it.', `mkdir ${name}\ncd ${name}`]

const HELLO = `print("Hello from a container")
`

const DOCKERFILE = `FROM python:3.14-slim
WORKDIR /app
COPY . .
CMD ["python", "app.py"]
`

const WEB = `import redis
from fastapi import FastAPI

app = FastAPI()
store = redis.Redis(host="cache", port=6379)

@app.get("/")
def home():
    return {"visits": store.incr("visits")}
`

const WEB_DOCKERFILE = `FROM python:3.14-slim
WORKDIR /app
RUN pip install --no-cache-dir "fastapi[standard]" redis
COPY . .
CMD ["fastapi", "run", "main.py", "--port", "8000"]
`

const COMPOSE = `services:
  web:
    build: .
    ports:
      - "8000:8000"
    depends_on:
      - cache
  cache:
    image: redis:alpine
`

const appFiles = (system) => [
  folder('docker-practice'),
  newFile(system, 'app.py'),
  ['Code for app.py.', HELLO],
  newFile(system, 'Dockerfile'),
  ['Put this in Dockerfile. The file name has no ending.', DOCKERFILE],
]

export default {
  'adv-threads': runFile('threads-practice', 'threads.py', code('adv-threads', 0), 'Run it. Three waits of one second finish in about one second.'),
  'adv-processes': runFile('process-practice', 'processes.py', code('adv-processes', 0), 'Run it. It prints four large numbers, using several CPU cores.'),
  'adv-packaging': guide((system) => [
    project(system, 'shop-project'),
    ['Make the package folder.', 'mkdir shop'],
    newFile(system, 'shop/__init__.py'),
    ['Leave __init__.py empty and save it.'],
    newFile(system, 'shop/main.py'),
    ['Code for shop/main.py.', SHOP],
    newFile(system, 'pyproject.toml'),
    ['Code for pyproject.toml.', PYPROJECT],
    ['Install your own project, then run its command. You should see: Shop is open.', 'pip install -e .\nshop'],
  ]),
  'adv-testing': guide((system) => [
    project(system, 'fixture-practice'),
    ['Install pytest.', 'pip install pytest'],
    newFile(system, 'test_total.py'),
    ['Code for test_total.py.', FIXTURE],
    ['Run the test. You should see 1 passed.', 'pytest'],
  ]),
  'adv-fastapi-db': guide((system) => [
    project(system, 'tasks-api'),
    ['Install FastAPI. Keep the quotes.', 'pip install "fastapi[standard]"'],
    newFile(system, 'main.py'),
    ['Code for main.py.', TASKS],
    ['Start the server. Leave this window open.', 'fastapi dev main.py'],
    ['Open this address, create a task with POST /tasks, then read it with GET. Press Ctrl+C to stop.', 'http://127.0.0.1:8000/docs'],
  ]),
  'adv-docker': docker(() => [['Start Python inside a container. Type exit() to leave.', 'docker run -it python:3.14-slim python']]),
  'adv-dockerfile': docker((system) => [
    ...appFiles(system),
    ['Build the image and run it.', 'docker build -t hello .\ndocker run --rm hello'],
  ]),
  'adv-docker-commands': docker((system) => [
    ...appFiles(system),
    ['Build, run and look at the result.', 'docker build -t hello .\ndocker run --name first hello\ndocker ps -a\ndocker logs first'],
    ['Clean up.', 'docker rm first\ndocker rmi hello'],
  ]),
  'adv-compose': docker((system) => [
    folder('compose-practice'),
    newFile(system, 'main.py'),
    ['Code for main.py.', WEB],
    newFile(system, 'Dockerfile'),
    ['Put this in Dockerfile (no file ending).', WEB_DOCKERFILE],
    newFile(system, 'compose.yaml'),
    ['Code for compose.yaml. Keep the spaces at the start of the lines.', COMPOSE],
    ['Start both containers. Open http://127.0.0.1:8000 and reload: the number goes up.', 'docker compose up --build'],
    ['Press Ctrl+C, then remove the containers.', 'docker compose down'],
  ]),
}
