export default function CodeEditor({ value, onChange, onRun, label }) {
  function handleKeyDown(event) {
    const box = event.target
    if (event.key === 'Enter' && (event.metaKey || event.ctrlKey)) {
      event.preventDefault()
      onRun()
    } else if (event.key === 'Tab' && !event.shiftKey) {
      event.preventDefault()
      box.setRangeText('    ', box.selectionStart, box.selectionEnd, 'end')
      onChange(box.value)
    }
  }

  return (
    <textarea
      className="editor"
      aria-label={label}
      spellCheck="false"
      autoCapitalize="off"
      autoCorrect="off"
      autoComplete="off"
      rows={Math.max(7, value.split('\n').length + 1)}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      onKeyDown={handleKeyDown}
    />
  )
}
