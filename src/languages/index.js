// All the languages of the website, in the order of the buttons at the top.
// To add one: make a folder next to this file (copy db/), then list it here.
import { engines } from '../run/engines.js'
import python from './python/index.js'
import sql from './sql/index.js'
import db from './db/index.js'

export const languages = [python, sql, db]

// Falls back to the first one, so an old saved choice cannot break the page.
export const getLanguage = (id) => languages.find((language) => language.id === id) ?? languages[0]

// What running code can do in this language: see src/run/engines.js.
export const engineOf = (id) => engines[getLanguage(id).engine]
