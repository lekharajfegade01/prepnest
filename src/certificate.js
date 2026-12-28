// Draws the certificate on a canvas, so it can be saved as a picture.
const W = 1600
const H = 1131 // same shape as A4 paper, sideways
const SERIF = 'Georgia, "Times New Roman", serif'
const SANS = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif'
const INK = '#1e293b'
const GREY = '#64748b'
const BLUE = '#1d4ed8'
const GOLD = '#b8860b'

// `sample` marks the picture shown while the certificate is still locked.
export function drawCertificate({ name, course, skills, count, score, date, sample = false }) {
  const canvas = document.createElement('canvas')
  canvas.width = W
  canvas.height = H
  const c = canvas.getContext('2d')

  c.fillStyle = '#fffdf7'
  c.fillRect(0, 0, W, H)
  frame(c, 34, GOLD, 10)
  frame(c, 56, BLUE, 2)
  for (const [x, y] of [[56, 56], [W - 56, 56], [56, H - 56], [W - 56, H - 56]]) diamond(c, x, y, 16)

  text(c, 'PrepNest', 170, `bold 46px ${SANS}`, BLUE)
  text(c, 'Certificate of Completion', 285, `bold 82px ${SERIF}`, INK)
  c.fillStyle = GOLD
  c.fillRect(W / 2 - 130, 322, 260, 4)
  text(c, 'This certifies that', 405, `italic 34px ${SERIF}`, GREY)
  text(c, name, 520, `bold 86px ${SERIF}`, BLUE, 1300)
  c.fillStyle = '#cbd5e1'
  c.fillRect(300, 552, W - 600, 2)
  text(c, 'has completed all topics and passed the final test of', 625, `34px ${SERIF}`, GREY)
  text(c, course, 710, `bold 58px ${SERIF}`, INK, 1300)
  text(c, `${count} topics · Test score: ${score}`, 758, `28px ${SANS}`, GREY)
  text(c, `Skills: ${skills}`, 800, `24px ${SANS}`, INK, 1300)

  seal(c, W / 2, 915)
  signature(c, 370, date, 'Date')
  signature(c, W - 370, 'Lekharaj Fegade', 'Creator of PrepNest')
  text(c, 'A self-study completion certificate from PrepNest. Not an accredited qualification.', H - 82, `22px ${SANS}`, GREY)
  if (sample) watermark(c)
  return canvas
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

function diamond(c, x, y, size) {
  c.fillStyle = GOLD
  c.beginPath()
  c.moveTo(x, y - size)
  c.lineTo(x + size, y)
  c.lineTo(x, y + size)
  c.lineTo(x - size, y)
  c.fill()
}

function seal(c, x, y) {
  c.fillStyle = GOLD
  c.beginPath()
  for (let i = 0; i < 60; i++) {
    const angle = (i * Math.PI) / 30
    const radius = i % 2 ? 92 : 80
    c.lineTo(x + radius * Math.cos(angle), y + radius * Math.sin(angle))
  }
  c.fill()
  c.strokeStyle = '#fffdf7'
  c.lineWidth = 3
  c.beginPath()
  c.arc(x, y, 64, 0, Math.PI * 2)
  c.stroke()
  text(c, '★', y - 4, `44px ${SANS}`, '#fffdf7', 100, x)
  text(c, 'COMPLETED', y + 32, `bold 17px ${SANS}`, '#fffdf7', 110, x)
}

function signature(c, x, value, label) {
  text(c, value, 915, `italic 36px ${SERIF}`, INK, 360, x)
  c.fillStyle = INK
  c.fillRect(x - 180, 935, 360, 2)
  text(c, label, 975, `24px ${SANS}`, GREY, 360, x)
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
