# PrepNest

Created by Lekharaj Fegade.

Learn Python and SQL step by step and prepare for interviews.

- Short lessons, everyday examples and practice tasks
- Python and SQL that run in the browser
- Step-by-step code simulation
- Revision, mock interview and a "1 day before" plan

## Run on your computer

    npm install
    npm run dev

## Add a language

Each language has its own folder in `src/languages/` (`python/`, `sql/`, `db/`).

1. Make a folder, for example `src/languages/javascript/`, with an `index.js` like the one in `db/`.
2. Add it to the list in `src/languages/index.js`.
3. Run `npm run check-lessons` and `npm run build`.

The buttons, lessons, practice, revision, mock interview, progress and certificates come from that list. `shortcuts`, `lastDay`, `certificate`, `exam` and `computer` (install and run steps for topics the site cannot run, see `python/computer.js`) can be added later. `id` and topic ids must be new and never change, because saved progress uses them.

Running code: `engine: 'python'` or `'sql'` works already. A language the browser cannot run yet also needs:

- an entry in `src/run/engines.js`
- a worker file, added to `WORKERS` in `src/run/runner.js`
- a line in `RUN` in `scripts/check-lessons.js`

"Watch step by step" works for Python only.

## Google sign-in

Signing in (👤 Me) is optional and keeps progress the same on every device. It uses Firebase Authentication and Firestore (`src/cloud/`). The Firestore rules must let each user read and write only `users/{their id}`.

## Certificates

Finish every topic of a section, sign in, then score 80% in its test (10 theory + 3 coding questions). A fail locks the test for 24 hours. Python + SQL also needs the final project. Test questions are in each language's `exam.js`. The checks run in the browser, so this is a self-study certificate, not a proctored one. Clicking a certificate (or the locked sample) opens it full screen. A passed one can be downloaded or added to LinkedIn. The name is fixed when the test starts. Backup files never contain test results. Signed-in learners can delete their data from the Me page.
