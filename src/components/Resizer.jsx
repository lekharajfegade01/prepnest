// The bar between the lesson and the terminal. Drag it to resize the terminal.
export default function Resizer({ width, setWidth }) {
  const clamp = (value) => Math.round(Math.max(300, Math.min(value, window.innerWidth - 460)))

  return (
    <div
      className="resizer"
      role="separator"
      aria-orientation="vertical"
      aria-label="Terminal width"
      aria-valuenow={width}
      tabIndex={0}
      title="Drag to resize the terminal. Double-click to reset."
      onPointerDown={(event) => {
        event.preventDefault()
        event.currentTarget.setPointerCapture(event.pointerId)
      }}
      onPointerMove={(event) => {
        if (event.currentTarget.hasPointerCapture(event.pointerId)) setWidth(clamp(window.innerWidth - event.clientX))
      }}
      onDoubleClick={() => setWidth(440)}
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft') setWidth(clamp(width + 40))
        if (event.key === 'ArrowRight') setWidth(clamp(width - 40))
      }}
    />
  )
}
