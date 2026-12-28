// Draws the certificate on a canvas, so it can be saved as a picture.
// Each language gives its own `look`: colours, emblem and code (see src/languages/).
const W = 1600
const H = 1131 // same shape as A4 paper, sideways
const SERIF = 'Georgia, "Times New Roman", serif'
const SANS = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif'
const MONO = 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace'
const INK = '#1e293b'
const GREY = '#64748b'
const PAPER = '#fffdf7'
const YELLOW = '#ffd43b'

// Used when a language has no look of its own yet.
const PLAIN = { main: '#1d4ed8', accent: '#b8860b', emblem: 'code', label: 'CODE', art: [[], []] }

// `sample` marks the picture shown while the certificate is still locked.
export function drawCertificate({ name, course, skills, look = PLAIN, count, score, date, sample = false }) {
  const { main, accent, emblem, label, art, codeLine } = look
  const canvas = document.createElement('canvas')
  canvas.width = W
  canvas.height = H
  const c = canvas.getContext('2d')

  c.fillStyle = PAPER
  c.fillRect(0, 0, W, H)
  frame(c, 30, main, 16)
  frame(c, 56, accent, 3)
  for (const [x, y] of [[56, 56], [W - 56, 56], [56, H - 56], [W - 56, H - 56]]) diamond(c, x, y, 18, accent)
  corner(c, art[0], 'left', main)
  corner(c, art[1], 'right', main)

  badge(c, W / 2, 160, main, accent)
  EMBLEMS[emblem](c, W / 2, 160, main)

  text(c, 'PrepNest', 272, `bold 34px ${SANS}`, main)
  text(c, 'Certificate of Completion', 350, `bold 72px ${SERIF}`, INK)
  c.fillStyle = accent
  c.fillRect(W / 2 - 130, 375, 260, 5)
  text(c, 'This certifies that', 435, `italic 32px ${SERIF}`, GREY)
  text(c, name, 530, `bold 84px ${SERIF}`, main, 1300)
  c.fillStyle = '#cbd5e1'
  c.fillRect(300, 558, W - 600, 2)
  text(c, 'has completed all topics and passed the final test of', 615, `32px ${SERIF}`, GREY)
  text(c, course, 682, `bold 54px ${SERIF}`, INK, 1300)
  text(c, `${count} topics · Test score: ${score}`, 726, `26px ${SANS}`, GREY)
  chips(c, skills.split(' · '), 776, main)
  if (codeLine) codeBox(c, codeLine(name), 838)

  seal(c, W / 2, 952, main, accent, label)
  signature(c, 370, date, 'Date')
  signature(c, W - 370, 'Lekharaj Fegade', 'Creator of PrepNest')
  text(c, 'A self-study completion certificate from PrepNest. Not an accredited qualification.', 1054, `21px ${SANS}`, GREY)
  if (sample) watermark(c)
  return canvas
}

// The pictures at the top. All are drawn here, so no one else's logo is used.
const EMBLEMS = {
  snake: (c, x, y, main) => snake(c, x, y, 1, main),
  database: (c, x, y, main) => database(c, x, y, 1, main),
  // A snake beside a database: Python working with data.
  link: (c, x, y, main) => {
    database(c, x - 16, y, 0.82, main)
    snake(c, x + 22, y + 6, 0.68, main)
  },
  code: (c, x, y) => text(c, '</>', y + 18, `bold 52px ${MONO}`, '#fff', 110, x),
  rocket: (c, x, y, main) => rocket(c, x, y, main),
}

// Pointing up and to the right, with a flame behind it.
function rocket(c, x, y, main) {
  const shape = (colour, points) => {
    c.fillStyle = colour
    c.beginPath()
    c.moveTo(points[0], points[1])
    for (let i = 2; i < points.length; i += 4) c.quadraticCurveTo(points[i], points[i + 1], points[i + 2], points[i + 3])
    c.fill()
  }
  c.save()
  c.translate(x, y)
  c.rotate(Math.PI / 4)
  shape(YELLOW, [-12, 24, -16, 46, 0, 60, 16, 46, 12, 24]) // flame
  shape('#fff', [-17, 4, -38, 18, -34, 40, -20, 28, -12, 24]) // left fin
  shape('#fff', [17, 4, 38, 18, 34, 40, 20, 28, 12, 24]) // right fin
  shape('#fff', [0, -52, 34, -22, 14, 28, 0, 28, -14, 28, -34, -22, 0, -52]) // body
  c.fillStyle = main
  c.beginPath()
  c.arc(0, -14, 9, 0, Math.PI * 2)
  c.fill()
  c.restore()
}

function snake(c, x, y, size, edge) {
  c.save()
  c.translate(x, y)
  c.scale(size, size)
  c.lineCap = 'round'
  const body = () => {
    c.beginPath()
    c.moveTo(-36, 36)
    c.bezierCurveTo(8, 52, 46, 28, 14, 8)
    c.bezierCurveTo(-20, -12, -42, -18, -26, -34)
    c.bezierCurveTo(-14, -46, 6, -44, 16, -36)
    c.stroke()
  }
  // A dark edge keeps the snake clear where it crosses the database.
  c.strokeStyle = edge
  c.lineWidth = 26
  body()
  c.strokeStyle = YELLOW
  c.lineWidth = 17
  body()
  c.fillStyle = YELLOW
  c.beginPath()
  c.ellipse(24, -34, 19, 13, 0, 0, Math.PI * 2)
  c.fill()
  c.fillStyle = INK
  c.beginPath()
  c.arc(29, -38, 3.5, 0, Math.PI * 2)
  c.fill()
  c.strokeStyle = '#f87171'
  c.lineWidth = 3
  c.beginPath()
  c.moveTo(43, -32)
  c.lineTo(51, -32)
  c.lineTo(57, -37)
  c.moveTo(51, -32)
  c.lineTo(57, -27)
  c.stroke()
  c.restore()
}

function database(c, x, y, size, gap) {
  c.save()
  c.translate(x, y)
  c.scale(size, size)
  c.fillStyle = '#fff'
  c.beginPath()
  c.moveTo(-36, -30)
  c.lineTo(-36, 30)
  c.ellipse(0, 30, 36, 13, 0, Math.PI, 0, true)
  c.lineTo(36, -30)
  c.ellipse(0, -30, 36, 13, 0, 0, Math.PI, true)
  c.fill()
  // The lines between the discs.
  c.strokeStyle = gap
  c.lineWidth = 5
  for (const level of [-30, -10, 10]) {
    c.beginPath()
    c.ellipse(0, level, 36, 13, 0, 0, Math.PI)
    c.stroke()
  }
  c.restore()
}

function badge(c, x, y, main, accent) {
  c.fillStyle = main
  c.beginPath()
  c.arc(x, y, 72, 0, Math.PI * 2)
  c.fill()
  c.strokeStyle = accent
  c.lineWidth = 6
  c.beginPath()
  c.arc(x, y, 80, 0, Math.PI * 2)
  c.stroke()
}

// A few faint lines of code in a top corner.
function corner(c, lines, side, color) {
  c.save()
  c.font = `20px ${MONO}`
  c.fillStyle = color
  c.globalAlpha = 0.5
  c.textAlign = 'left'
  const width = Math.max(0, ...lines.map((line) => c.measureText(line).width))
  lines.forEach((line, i) => c.fillText(line, side === 'left' ? 96 : W - 96 - width, 116 + i * 30))
  c.restore()
}

// The skills as a row of small rounded labels.
function chips(c, skills, y, color) {
  const gap = 12
  let size = 22
  let widths
  do {
    c.font = `600 ${size}px ${SANS}`
    widths = skills.map((skill) => c.measureText(skill).width + 32)
    size -= 1
  } while (widths.reduce((sum, width) => sum + width + gap, -gap) > 1350 && size > 12)
  let x = (W - widths.reduce((sum, width) => sum + width + gap, -gap)) / 2
  skills.forEach((skill, i) => {
    c.save()
    c.globalAlpha = 0.1
    c.fillStyle = color
    pill(c, x, y - 21, widths[i], 42, 21)
    c.restore()
    c.fillStyle = color
    c.textAlign = 'center'
    c.fillText(skill, x + widths[i] / 2, y + 8)
    x += widths[i] + gap
  })
}

// The learner's name inside one line of real code.
function codeBox(c, line, y) {
  c.font = `22px ${MONO}`
  const width = Math.min(c.measureText(line).width, 1200)
  c.fillStyle = INK
  pill(c, (W - width) / 2 - 24, y - 24, width + 48, 48, 10)
  text(c, line, y + 7, `22px ${MONO}`, '#a7f3d0', width)
}

function pill(c, x, y, width, height, radius) {
  c.beginPath()
  c.roundRect(x, y, width, height, radius)
  c.fill()
}

function watermark(c) {
  c.save()
  c.translate(W / 2, H / 2)
  c.rotate(-Math.PI / 7)
  c.globalAlpha = 0.16
  c.font = `bold 330px ${SANS}`
  c.fillStyle = INK
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  c.fillText('SAMPLE', 0, 0)
  c.restore()
}

function text(c, value, y, font, color, maxWidth = 1400, x = W / 2) {
  c.font = font
  c.fillStyle = color
  c.textAlign = 'center'
  c.fillText(value, x, y, maxWidth)
}

function frame(c, inset, color, width) {
  c.strokeStyle = color
  c.lineWidth = width
  c.strokeRect(inset, inset, W - inset * 2, H - inset * 2)
}

function diamond(c, x, y, size, color) {
  c.fillStyle = color
  c.beginPath()
  c.moveTo(x, y - size)
  c.lineTo(x + size, y)
  c.lineTo(x, y + size)
  c.lineTo(x - size, y)
  c.fill()
}

function seal(c, x, y, main, accent, label) {
  c.fillStyle = accent
  c.beginPath()
  for (let i = 0; i < 60; i++) {
    const angle = (i * Math.PI) / 30
    const radius = i % 2 ? 76 : 66
    c.lineTo(x + radius * Math.cos(angle), y + radius * Math.sin(angle))
  }
  c.fill()
  c.fillStyle = main
  c.beginPath()
  c.arc(x, y, 55, 0, Math.PI * 2)
  c.fill()
  text(c, '★', y - 14, `30px ${SANS}`, '#fff', 90, x)
  text(c, label, y + 12, `bold 19px ${SANS}`, '#fff', 94, x)
  text(c, 'PASSED', y + 34, `bold 15px ${SANS}`, YELLOW, 90, x)
}

function signature(c, x, value, label) {
  text(c, value, 950, `italic 36px ${SERIF}`, INK, 360, x)
  c.fillStyle = INK
  c.fillRect(x - 180, 968, 360, 2)
  text(c, label, 1004, `23px ${SANS}`, GREY, 360, x)
}

// A one-page A4 PDF that holds the certificate picture.
export function toPdf(canvas) {
  const jpeg = Uint8Array.from(atob(canvas.toDataURL('image/jpeg', 0.95).split(',')[1]), (c) => c.charCodeAt(0))
  const parts = []
  const offsets = []
  let length = 0
  const add = (data) => {
    const bytes = typeof data === 'string' ? new TextEncoder().encode(data) : data
    parts.push(bytes)
    length += bytes.length
  }
  const object = (body, stream) => {
    offsets.push(length)
    add(`${offsets.length} 0 obj\n${body}\n`)
    if (stream) {
      add('stream\n')
      add(stream)
      add('\nendstream\n')
    }
    add('endobj\n')
  }
  const draw = 'q 842 0 0 595 0 0 cm /Im Do Q'

  add('%PDF-1.4\n')
  object('<< /Type /Catalog /Pages 2 0 R >>')
  object('<< /Type /Pages /Kids [3 0 R] /Count 1 >>')
  object('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 842 595] /Resources << /XObject << /Im 4 0 R >> >> /Contents 5 0 R >>')
  object(`<< /Type /XObject /Subtype /Image /Width ${canvas.width} /Height ${canvas.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpeg.length} >>`, jpeg)
  object(`<< /Length ${draw.length} >>`, draw)
  const table = length
  add(`xref\n0 ${offsets.length + 1}\n0000000000 65535 f \n${offsets.map((o) => `${String(o).padStart(10, '0')} 00000 n \n`).join('')}`)
  add(`trailer\n<< /Size ${offsets.length + 1} /Root 1 0 R >>\nstartxref\n${table}\n%%EOF\n`)
  return new Blob(parts, { type: 'application/pdf' })
}
