// Advanced Python: opens after all Python topics are done.
import pro from './01-pro.js'
import oop from './02-oop.js'
import clean from './03-clean.js'
import speed from './04-speed.js'
import real from './05-real.js'
import docker from './06-docker.js'
import computer from './computer.js'
import shortcuts from './shortcuts.js'
import projects from './projects.js'
import { coding } from './exam.js'

export default {
  id: 'advanced', // saved progress uses this, so never change it
  name: 'Advanced Python',
  short: 'Advanced', // the label of its small switch
  icon: '🚀',
  engine: 'python',
  parent: 'python', // shown under the Python button, not as a button of its own
  requires: 'python', // locked until every topic of this section is done
  startCode: 'from collections import Counter\nprint(Counter("advanced").most_common(3))',

  lessons: [...pro, ...oop, ...clean, ...speed, ...real, ...docker], // shown in this order
  computer,
  hard: ['adv-decorators', 'adv-iterators', 'adv-inheritance', 'adv-memory', 'adv-threads', 'adv-processes', 'adv-asyncio', 'adv-fastapi-db', 'adv-compose'],
  shortcuts,
  projects,

  certificate: {
    title: 'Advanced Python Programming',
    skills: 'Decorators · OOP · Type hints · Concurrency · Testing · FastAPI · Docker',
    look: {
      main: '#9f1239',
      accent: '#b7791f',
      emblem: 'rocket', // see EMBLEMS in src/certificate.js
      label: 'ADVANCED',
      art: [
        ['@dataclass', 'class Coder:', '    level: str'],
        ['async def grow():', '    await practise()', '# to production'],
      ],
      codeLine: (name) => `await promote("${name.replaceAll('"', "'")}", level="advanced")`,
    },
  },
  exam: { coding },

  lastDay: {
    plan: [
      ['1 hour', 'Closures, decorators, generators and context managers'],
      ['1 hour', 'OOP: magic methods, property, dataclasses, MRO'],
      ['1 hour', 'GIL, threads, processes and asyncio'],
      ['1 hour', 'Testing, FastAPI with a database and Docker'],
      ['30 minutes', 'Mock interview, then revise only your weak topics'],
      ['Night', 'Keep your resume, ID and links ready. Sleep well.'],
    ],
    mustDo: ['adv-decorators', 'adv-collections', 'adv-asyncio'], // topics whose examples are the "must-do code"
  },
}
