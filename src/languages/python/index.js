import basics from './01-basics.js'
import flow from './02-control-flow.js'
import collections from './03-collections.js'
import functions from './04-functions.js'
import advanced from './05-advanced.js'
import interview from './06-interview.js'
import jobSkills from './08-job-skills.js'
import more from './11-more.js'
import theory from './theory.js'
import extras from './extras.js'
import mistakes from './mistakes.js'
import shortcuts from './shortcuts.js'
import computer from './computer.js'
import { coding } from './exam.js'
import projects from './projects.js'

export default {
  id: 'python', // saved progress uses this, so never change it
  name: 'Python',
  icon: '🐍',
  engine: 'python',
  startCode: 'print("Hello, Python!")',

  lessons: [...basics, ...flow, ...collections, ...functions, ...advanced, ...interview, ...jobSkills, ...more],
  // The learning order. A new topic must be added here too.
  order: [
    'print', 'types', 'input',
    'if', 'loops', 'strings',
    'lists', 'tuple-set', 'dict',
    'functions', 'comprehension', 'errors', 'files', 'regex', 'dates',
    'classes', 'inheritance', 'encapsulation', 'generators',
    'bigo', 'recursion', 'stack', 'queue', 'linked-list', 'tree', 'heap', 'searching', 'patterns', 'dp', 'coding-questions',
    'mutability', 'internals',
    'venv', 'apis', 'testing', 'git', 'fastapi',
  ],
  theory,
  extras,
  mistakes,
  computer,
  easy: ['print', 'types', 'input', 'if', 'loops', 'strings', 'lists', 'tuple-set', 'dict'],
  hard: ['recursion', 'tree', 'dp', 'patterns', 'linked-list', 'heap', 'internals', 'generators'],
  stages: {
    classes: 'Stage 5: Object oriented programming',
    inheritance: 'Stage 5: Object oriented programming',
    generators: 'Stage 5: Object oriented programming',
    searching: 'Stage 6: Data structures and algorithms',
    stack: 'Stage 6: Data structures and algorithms',
  },
  shortcuts,
  projects,

  certificate: {
    title: 'Python Programming',
    skills: 'Python basics · Functions · OOP · Data structures · Algorithms · APIs · Testing',
    look: {
      main: '#1f4e8c',
      accent: '#d99a00',
      emblem: 'snake', // see EMBLEMS in src/certificate.js
      label: 'PYTHON',
      art: [
        ['def learn(topic):', '    practise(topic)', '    return "ready"'],
        ['for skill in skills:', '    print("✓", skill)', '# keep going'],
      ],
      codeLine: (name) => `>>> print("Well done, ${name.replaceAll('"', "'")}!")`,
    },
  },
  exam: { coding },

  lastDay: {
    plan: [
      ['1 hour', 'Basics: data types, list, tuple, set, dictionary, strings'],
      ['1 hour', 'Functions, OOP and errors'],
      ['1 hour', 'Data structures: stack, queue, linked list, searching, Big O'],
      ['1 hour', 'Solve the must-do code below without looking'],
      ['30 minutes', 'FastAPI, APIs and Git'],
      ['30 minutes', 'Mock interview, then revise only your weak topics'],
      ['Night', 'Keep your resume, ID and links ready. Sleep well.'],
    ],
    mustDo: ['coding-questions'], // topics whose examples are the "must-do code"
  },
}
