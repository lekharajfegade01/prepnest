// Tidies the learner's code. Only spaces, line breaks and SQL keyword case change.

const UNIT = 4
// else, elif, except and finally line up with the statement that opened the block above.
const PARTNERS = {
  else: ['if', 'elif', 'for', 'while', 'try', 'except'],
  elif: ['if', 'elif'],
  except: ['try', 'except'],
  finally: ['try', 'except', 'else'],
}

// Reads one line of Python, carrying open brackets and triple quotes over to the next.
function scan(line, state) {
  let code = ''
  for (let i = 0; i < line.length; i++) {
    const char = line[i]
    if (state.quote) {
      if (char === '\\') i++
      else if (line.startsWith(state.quote, i)) {
        i += state.quote.length - 1
        state.quote = ''
        code += '"'
      }
      continue
    }
    if (char === '#') break
    if (char === '"' || char === "'") {
      state.quote = line.startsWith(char.repeat(3), i) ? char.repeat(3) : char
      i += state.quote.length - 1
      continue
    }
    if ('([{'.includes(char)) state.depth++
    if (')]}'.includes(char)) state.depth = Math.max(0, state.depth - 1)
    code += char
  }
  // A one-quote string cannot run on to the next line.
  if (state.quote.length === 1 && !line.endsWith('\\')) state.quote = ''
  return code.trimEnd()
}

export const opensBlock = (line) => scan(line, { quote: '', depth: 0 }).endsWith(':')

// Code that already runs keeps its meaning. A line missing its indent after ":" is moved in.
export function formatPython(source) {
  const state = { quote: '', depth: 0 }
  const stack = [{ width: 0 }]
  let opener = '' // first word of a line that ended with ":"
  let continued = false
  let shift = 0

  const lines = source.split('\n').map((line) => {
    if (state.quote) {
      continued = scan(line, state).endsWith('\\')
      return line
    }
    const [lead] = line.match(/^[ \t]*/)
    const text = line.slice(lead.length)
    const width = lead.replaceAll('\t', ' '.repeat(UNIT)).length

    if (continued || state.depth > 0) {
      continued = scan(line, state).endsWith('\\')
      return text ? ' '.repeat(Math.max(0, width + shift)) + text.trimEnd() : ''
    }
    if (!text) return ''
    if (text.startsWith('#')) {
      let level = stack.length - 1
      if (opener) level++
      else while (level > 0 && stack[level].width > width) level--
      return ' '.repeat(level * UNIT) + text.trimEnd()
    }

    const word = text.match(/^(async\s+)?(\w*)/)[2]
    if (opener) stack.push({ width: Math.max(width, stack.at(-1).width), opener, guessed: width <= stack.at(-1).width })
    else while (stack.length > 1 && stack.at(-1).width > width) stack.pop()

    if (PARTNERS[word] && !opener) {
      let level = stack.length - 1
      while (level > 0 && !(PARTNERS[word].includes(stack[level].opener) && stack[level].width >= width)) level--
      // Only needed when the indent was guessed, so correct code is left alone.
      if (level > 0 && (stack[level].guessed || stack[level].width > width)) stack.length = level
    }

    const indent = (stack.length - 1) * UNIT
    shift = indent - width
    const code = scan(line, state)
    continued = code.endsWith('\\')
    opener = state.depth === 0 && code.endsWith(':') ? word : ''
    // After return and friends, a guessed block is over.
    if (!opener && stack.at(-1).guessed && /^(return|break|continue|pass|raise)$/.test(word)) stack.pop()
    return ' '.repeat(indent) + (state.quote ? text : text.trimEnd())
  })
  return lines.join('\n')
}

const KEYWORDS = new Set(('add all alter and as asc autoincrement begin between by case check column commit constraint create cross ' +
  'default delete desc distinct drop else end except exists foreign from full group having if in index inner insert ' +
  'intersect into is join key left like limit natural not null offset on or order outer over partition primary references ' +
  'right rollback select set table then transaction trigger union unique update using values view when where with ' +
  'integer text real blob').split(' '))

const TOKEN = /--[^\n]*|\/\*[\s\S]*?(?:\*\/|$)|[xX]?'(?:[^']|'')*'?|"(?:[^"]|"")*"?|`[^`]*`?|\[[^\]]*\]?|\d+(?:\.\d+)?(?:[eE][+-]?\d+)?|[\p{L}_$][\p{L}\p{N}_$]*|<>|<=|>=|!=|==|\|\||<<|>>|\S/gu

export function formatSql(source) {
  const tokens = [...source.matchAll(TOKEN)].map((match) => ({
    text: match[0],
    low: match[0].toLowerCase(),
    ownLine: !source.slice(source.lastIndexOf('\n', match.index) + 1, match.index).trim(),
    spaced: /\s/.test(source[match.index - 1] ?? ' '),
  }))

  let out = ''
  let indent = 0
  let breakNext = 0 // number of line breaks owed before the next token
  let between = false
  const brackets = [] // for each open "(": 'query', 'columns' or ''
  const newLine = (extra = 0) => {
    out = `${out.trimEnd()}\n${' '.repeat((indent + extra) * UNIT)}`
  }

  tokens.forEach((token, i) => {
    const { text, low } = token
    const before = tokens[i - 1]?.low ?? ''
    const after = tokens[i + 1]?.low ?? ''
    const comment = text.startsWith('--') || text.startsWith('/*')
    const isKeyword = KEYWORDS.has(low) && before !== '.' && after !== '.'
    const word = isKeyword ? text.toUpperCase() : text
    const inside = brackets.at(-1)

    if (breakNext && !(comment && !token.ownLine)) {
      if (breakNext > 1) out = `${out.trimEnd()}\n`
      newLine()
      breakNext = 0
    }

    const join = (low === 'join' && !/^(left|right|inner|outer|cross|full|natural)$/.test(before))
      || (/^(left|right|inner|cross|full|natural)$/.test(low) && after !== '(' && !/^(left|right|full|natural)$/.test(before))
    const clause = join
      || /^(where|having|limit|union|intersect|values)$/.test(low)
      || (low === 'except' && before !== '.')
      || (low === 'from' && before !== 'delete' && before !== 'distinct')
      || ((low === 'group' || low === 'order') && after === 'by' && inside !== '')
      || ((low === 'select' || low === 'insert' || low === 'with') && !/^(union|all|intersect|except)$/.test(before))
      || (low === 'select' && /^(union|all|intersect|except)$/.test(before))
      || ((low === 'update' || low === 'delete' || low === 'set') && before !== 'on' && before !== 'delete')

    const start = out === '' || out.endsWith('\n') || out.trimEnd() !== out && /\n *$/.test(out)
    if (comment) {
      if (token.ownLine && !start) newLine()
      else if (!start) out += ' '
      out += text
      if (text.startsWith('--') || token.ownLine) breakNext = Math.max(breakNext, 1)
      return
    }
    if (low === ')') {
      const kind = brackets.pop()
      if (kind) {
        indent--
        newLine()
      }
      out += ')'
      return
    }
    if (clause && isKeyword && !start) newLine()
    else if ((low === 'and' || low === 'or') && !between && !start) newLine(1)
    else if (!start && !/[( .]$/.test(out) && !/^[,;.]$/.test(text)
      && !(text === '(' && !token.spaced && !KEYWORDS.has(before))
      && !out.endsWith('\u0000')) out += ' '
    out = out.replace('\u0000', '')

    if (low === 'between') between = true
    else if (low === 'and') between = false

    out += word
    // A minus or plus sign in front of a number stays next to it.
    if ((text === '-' || text === '+') && (/^([=<>(,+\-*/]|<=|>=|<>|!=|==)?$/.test(before) || KEYWORDS.has(before))) out += '\u0000'

    if (text === '(') {
      const table = tokens.slice(0, i).map((t) => t.low).slice(tokens.slice(0, i).findLastIndex((t) => t.text === ';') + 1)
      const kind = after === 'select' || after === 'with' ? 'query'
        : !brackets.length && table[0] === 'create' && table.includes('table') ? 'columns' : ''
      brackets.push(kind)
      if (kind) {
        indent++
        breakNext = 1
      }
    } else if (text === ',' && inside === 'columns') breakNext = 1
    else if (text === ';') {
      indent = 0
      brackets.length = 0
      between = false
      breakNext = 2
    }
  })

  const result = out.replaceAll('\u0000', '').trim()
  // Safety net: if anything but spacing and letter case differs, keep the code as it was.
  const bare = (text) => text.replace(/\s+/g, '').toLowerCase()
  return bare(result) === bare(source) ? result : source
}
