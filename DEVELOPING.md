# PrepNest: notes for changing the code

## Run on your computer

    npm install
    npm run dev

## Add a language

Each language has its own folder in `src/languages/` (`python/`, `advanced/`, `sql/`, `db/`).

1. Make a folder, for example `src/languages/javascript/`, with an `index.js` like the one in `db/`.
2. Add it to the list in `src/languages/index.js`.
3. Run `npm run check-lessons` and `npm run build`.

The buttons, lessons, practice, revision, mock interview, progress and certificates come from that list. `shortcuts`, `lastDay`, `certificate`, `exam` and `computer` (install and run steps for topics the site cannot run, see `python/computer.js`) can be added later. `id` and topic ids must be new and never change, because saved progress uses them.

Running code: `engine: 'python'` or `'sql'` works already. A language the browser cannot run yet also needs:

- an entry in `src/run/engines.js`
- a worker file, added to `WORKERS` in `src/run/runner.js`
- a line in `RUN` in `scripts/check-lessons.js`

"Watch step by step" works for Python only.

## A section that opens later

`advanced/` is one more entry in the list at the top. Its `index.js` says so:

- `requires: 'python'` keeps it locked until every topic of that section is done. "Unlock all topics" does not open it.

## Projects

Projects are practice only and are not needed for certificates. Each section keeps them in its `projects.js`:

- `id` (never change it, saved code uses it), `title`, `level`, `file` (download name), `starter`
- The question shown first: `question`, `must` (a list of what it has to do), `skills` and `sample` (an example of the result).
- `after`: the stage name that must be finished first. Without it, every topic of the section must be done.
- `steps`: `title`, `task`, `hint`, `expect`, `code` and, for programs that use `input()`, `stdin`. "Check my answer" passes when the `expect` lines appear in the output in that order.
- `computer`: the "On your computer" steps (see `computer.js`).
- `demo` (optional): the finished program, if it is not the last step's code.
- Project answers ("Show the answer", the finished code and a computer project's files) stay closed until every topic of that course is done. Nothing to set per project.
- `computerOnly`: for what cannot run in the browser. Then give, in each step, `files` as `[name, text]` and optionally `run`.

`npm run check-lessons` checks that each step's code passes, that the code before it does not, and that `sample` holds the lines the last step expects.

## Google sign-in

Signing in (👤 Profile) is optional and keeps progress the same on every device. It uses Firebase Authentication and Firestore (`src/cloud/`). The Firestore rules must let each user read and write only `users/{their id}`.

## Certificates

Finish every topic of a section, sign in, then score 80% in its test (10 theory + 3 coding questions). A fail locks the test for 24 hours. Python + SQL also needs the final project. Test questions are in each language's `exam.js`. The checks run in the browser, so this is a self-study certificate, not a proctored one. Clicking a certificate (or the locked sample) opens it full screen. A passed one can be downloaded or added to LinkedIn. The name is fixed when the test starts. Backup files never contain test results. Signed-in learners can delete their data from the Me page.
