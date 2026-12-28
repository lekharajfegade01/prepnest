// "On your computer" steps for topics this website cannot fully run.
// Each topic has a list of steps for every system. A step is [what to do, code to copy].

const INSTALL = {
  Windows: [
    ['Install Python: go to python.org/downloads, download the Python install manager and open the file.'],
    ['Open the Start menu, type cmd and open Command Prompt. Type py and press Enter. The first time, it downloads Python. When you see >>>, Python works. Type exit() to leave.', 'py'],
  ],
  Mac: [
    ['Install Python: go to python.org/downloads, download the macOS installer, open it and click Continue until it finishes.'],
    ['Open the Terminal app (press Command + Space, type Terminal). Check that Python works.', 'python3 --version'],
  ],
  Linux: [
    ['Open Terminal. Python is usually installed already. These commands are for Ubuntu and Debian; they add anything missing.', 'sudo apt update\nsudo apt install python3 python3-venv python3-pip'],
    ['On Fedora use this instead.', 'sudo dnf install python3'],
    ['Check that Python works.', 'python3 --version'],
  ],
}

const MAKE_FOLDER = {
  Windows: 'mkdir FOLDER\ncd FOLDER\npy -m venv .venv\n.venv\\Scripts\\activate',
  Mac: 'mkdir FOLDER\ncd FOLDER\npython3 -m venv .venv\nsource .venv/bin/activate',
  Linux: 'mkdir FOLDER\ncd FOLDER\npython3 -m venv .venv\nsource .venv/bin/activate',
}

const project = (system, folder) => [
  'Make a project folder with its own virtual environment. When it works, (.venv) appears at the start of the line.',
  MAKE_FOLDER[system].replaceAll('FOLDER', folder),
]

const newFile = (system, name) => {
  const open = { Windows: `notepad ${name}`, Mac: `touch ${name}\nopen -e ${name}`, Linux: `nano ${name}` }
  const save = {
    Windows: 'If Notepad asks to create the file, click Yes. Paste the code below and save.',
    Mac: 'Paste the code below into the window and save.',
    Linux: 'Paste the code below, then press Ctrl+O, Enter and Ctrl+X.',
  }
  return [`Create the file ${name}. ${save[system]}`, open[system]]
}

// Builds the steps of one topic for all three systems.
const guide = (steps) =>
  Object.fromEntries(Object.keys(INSTALL).map((system) => [system, [...INSTALL[system], ...steps(system)]]))

const FASTAPI = `from fastapi import FastAPI

app = FastAPI()

@app.get("/")
def home():
    return {"message": "Hello"}
`

const API = `import requests

response = requests.get("https://jsonplaceholder.typicode.com/users/1", timeout=10)
print(response.status_code)
print(response.json()["name"])
`

const TEST = `def add(a, b):
    return a + b


def test_add():
    assert add(2, 3) == 5
`

const GIT_INSTALL = {
  Windows: [['Install Git: go to git-scm.com/downloads, download the Windows installer and keep the default choices. Then open Git Bash from the Start menu.']],
  Mac: [['Open Terminal and check Git. If it is missing, your Mac offers to install it: click Install.', 'git --version']],
  Linux: [['Open Terminal and install Git (Ubuntu and Debian). On Fedora use: sudo dnf install git', 'sudo apt update\nsudo apt install git']],
}

const gitSteps = [
  ['Tell Git who you are. Do this once, with your own name and email.', 'git config --global user.name "Your Name"\ngit config --global user.email "you@example.com"'],
  ['Make your first commit in a new folder.', 'mkdir git-practice\ncd git-practice\ngit init -b main\necho "Hello" > notes.txt\ngit add .\ngit commit -m "First version"\ngit log --oneline'],
  ['To put it on GitHub: sign in at github.com, create a new empty repository (no README), then run these with your own user name. GitHub asks you to sign in the first time.', 'git remote add origin https://github.com/YOUR-NAME/git-practice.git\ngit push -u origin main'],
]

export default {
  venv: guide((system) => [
    project(system, 'venv-practice'),
    ['Install a package, then save the list of packages.', 'pip install requests\npip freeze > requirements.txt'],
    ['Leave the environment when you finish.', 'deactivate'],
  ]),
  apis: guide((system) => [
    project(system, 'api-practice'),
    ['Install the requests package.', 'pip install requests'],
    newFile(system, 'api.py'),
    ['Code for api.py. It calls a free practice API, so you need the internet.', API],
    ['Run it. You should see 200 and a name.', 'python api.py'],
  ]),
  testing: guide((system) => [
    project(system, 'test-practice'),
    ['Install pytest.', 'pip install pytest'],
    newFile(system, 'test_math.py'),
    ['Code for test_math.py.', TEST],
    ['Run the tests. You should see 1 passed. Change 5 to 6 and run again to see a failure.', 'pytest'],
  ]),
  git: Object.fromEntries(Object.entries(GIT_INSTALL).map(([system, install]) => [system, [...install, ...gitSteps]])),
  fastapi: guide((system) => [
    project(system, 'fastapi-practice'),
    ['Install FastAPI. Keep the quotes.', 'pip install "fastapi[standard]"'],
    newFile(system, 'main.py'),
    ['Code for main.py.', FASTAPI],
    ['Start the server. Leave this window open.', 'fastapi dev main.py'],
    ['Open this address in your browser to try your API. Press Ctrl+C in the terminal to stop the server.', 'http://127.0.0.1:8000/docs'],
  ]),
}
