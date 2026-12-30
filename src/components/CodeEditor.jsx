import { useRef } from 'react'
import { formatPython, formatSql, opensBlock } from '../format.js'
import { getLanguage } from '../languages/index.js'

const UNIT = '    '

// A small code editor like the one in VS Code: line numbers, auto indent and a tidy button.
export default function CodeEditor({ value, onChange, onRun, label, language = 'python' }) {
  const box = useRef(null)
  const { engine } = getLanguage(language)
  const python = engine === 'python'
  const lines = value.split('\n').length

  // Typing through the browser keeps Cmd+Z working.
  function insert(text) {
    const area = box.current
    area.focus()
    if (!document.execCommand(text ? 'insertText' : 'delete', false, text)) {
      area.setRangeText(text, area.selectionStart, area.selectionEnd, 'end')
      onChange(area.value)
    }
  }

  function tidy() {
    const next = (python ? formatPython : formatSql)(value)
    if (next === value) return
    box.current.focus()
    box.current.select()
    insert(next)
  }

  function handleKeyDown(event) {
    if (event.nativeEvent.isComposing) return
    const { selectionStart: start, selectionEnd: end } = event.target
    const before = value.slice(value.lastIndexOf('\n', start - 1) + 1, start)

    if (event.key === 'Enter' && (event.metaKey || event.ctrlKey)) {
      event.preventDefault()
      onRun()
    } else if (event.code === 'KeyF' && event.altKey && event.shiftKey) {
      event.preventDefault()
      tidy()
    } else if (event.key === 'Enter') {
      event.preventDefault()
      let indent = before.match(/^[ \t]*/)[0]
      if ((python && opensBlock(before)) || /[([{]\s*$/.test(before)) indent += UNIT
      else if (python && /^\s*(return|break|continue|pass|raise)\b/.test(before)) indent = indent.slice(UNIT.length)
      insert(`\n${indent}`)
    } else if (event.key === 'Tab' && !event.shiftKey) {
      event.preventDefault()
      insert(UNIT)
    } else if (event.key === 'Backspace' && start === end && /^ +$/.test(before)) {
      // One press removes one step of indent.
      event.preventDefault()
      box.current.setSelectionRange(start - ((before.length - 1) % UNIT.length + 1), start)
      insert('')
    }
  }

  return (
    <div className="code-box">
      <div className="code-bar">
        <span>{python ? 'Python' : 'SQL'}</span>
        <button type="button" title={`${python ? 'Fix the indentation' : 'Format the query'} (Shift+Alt+F)`} onClick={tidy}>
          {python ? '⇥ Auto indent' : '✨ Format SQL'}
        </button>
      </div>
      <div className="code-body">
        <pre className="gutter" aria-hidden="true">{Array.from({ length: Math.max(6, lines) }, (_, i) => i + 1).join('\n')}</pre>
        <textarea
          ref={box}
          className="code-input"
          aria-label={label}
          wrap="off"
          spellCheck="false"
          autoCapitalize="off"
          autoCorrect="off"
          autoComplete="off"
          rows={Math.max(6, lines) + 1}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={handleKeyDown}
        />
      </div>
    </div>
  )
}
