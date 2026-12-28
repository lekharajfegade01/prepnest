// Shared "On your computer" helpers, used by every section's guides.
// A guide has a list of steps for every system. A step is [what to do, code to copy].

export const INSTALL = {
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

export const project = (system, folder) => [
  'Make a project folder with its own virtual environment. When it works, (.venv) appears at the start of the line.',
  MAKE_FOLDER[system].replaceAll('FOLDER', folder),
]

export const newFile = (system, name) => {
  // Notepad wants Windows-style slashes for a file inside a folder.
  const open = { Windows: `notepad ${name.replaceAll('/', '\\')}`, Mac: `touch ${name}\nopen -e ${name}`, Linux: `nano ${name}` }
  const save = {
    Windows: 'If Notepad asks to create the file, click Yes. Paste the code below and save.',
    Mac: 'Paste the code below into the window and save.',
    Linux: 'Paste the code below, then press Ctrl+O, Enter and Ctrl+X.',
  }
  // Without an ending, Notepad would add .txt, so make the empty file first.
  if (system === 'Windows' && !name.split('/').pop().includes('.')) open.Windows = `type nul > ${name}\n${open.Windows}`
  return [`Create the file ${name}. ${save[system]}`, open[system]]
}

// Builds the steps of one topic for all three systems.
export const guide = (steps) =>
  Object.fromEntries(Object.keys(INSTALL).map((system) => [system, [...INSTALL[system], ...steps(system)]]))

// Projects: the learner downloads a file from the site and moves it into the project folder.
const MOVE = {
  Windows: (file) => `move %USERPROFILE%\\Downloads\\${file} .`,
  Mac: (file) => `mv ~/Downloads/${file} .`,
  Linux: (file) => `mv ~/Downloads/${file} .`,
}

export const downloaded = (system, file) => [
  `Download ${file} with the button above, then move it into this folder.`,
  MOVE[system](file),
]

export const runFile = (folder, file, how) =>
  guide((system) => [project(system, folder), downloaded(system, file), [how, `python ${file}`]])
