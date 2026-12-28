// All the languages of the website, in the order of the buttons at the top.
// To add one: make a folder next to this file (copy db/), then list it here.
import { engines } from '../run/engines.js'
import python from './python/index.js'
import sql from './sql/index.js'
import db from './db/index.js'
import advanced from './advanced/index.js'

// A language with "parent" has no button of its own: it shows under its parent.
// "requires" keeps it locked until every topic of that language is done.
export const languages = [python, advanced, sql, db]

// Falls back to the first one, so an old saved choice cannot break the page.
export const getLanguage = (id) => languages.find((language) => language.id === id) ?? languages[0]

// What running code can do in this language: see src/run/engines.js.
export const engineOf = (id) => engines[getLanguage(id).engine]
