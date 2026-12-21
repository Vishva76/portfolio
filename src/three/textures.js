import { CanvasTexture, SRGBColorSpace } from 'three'

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => resolve(img)
    img.onerror = reject
    img.src = src
  })
}

/** Draws a project's logo (or a typographic mark) onto a texture for its 3D tile. */
export async function makeProjectTexture(project, maxAnisotropy = 4) {
  const W = 1024
  const H = 640
  const canvas = document.createElement('canvas')
  canvas.width = W
  canvas.height = H
  const g = canvas.getContext('2d')

  g.fillStyle = '#fdfcfa'
  g.fillRect(0, 0, W, H)
  const wash = g.createRadialGradient(W * 0.9, H * 0.05, 0, W * 0.9, H * 0.05, W * 0.9)
  wash.addColorStop(0, `${project.accent}2e`)
  wash.addColorStop(1, `${project.accent}00`)
  g.fillStyle = wash
  g.fillRect(0, 0, W, H)

  await Promise.all([
    document.fonts.load('800 96px "Bricolage Grotesque Variable"'),
    document.fonts.load('700 26px "Plus Jakarta Sans Variable"'),
  ]).catch(() => {})

  const cx = W / 2
  const cy = H / 2 - 20
  const { logo } = project
  try {
    if (logo?.kind === 'wordmark') {
      const img = await loadImage(logo.src)
      const s = Math.min((W * 0.62) / logo.width, (H * 0.26) / logo.height)
      const w = logo.width * s
      const h = logo.height * s
      g.drawImage(img, cx - w / 2, cy - h / 2, w, h)
    } else if (logo?.kind === 'icon') {
      const img = await loadImage(logo.src)
      const size = 150
      g.font = '800 96px "Bricolage Grotesque Variable", sans-serif'
      const text = project.name.replace(/\s+/g, '')
      const tw = g.measureText(text).width
      const total = size + 36 + tw
      const x0 = cx - total / 2
      g.drawImage(img, x0, cy - size / 2, size, size)
      g.fillStyle = '#191614'
      g.textBaseline = 'middle'
      g.fillText(text, x0 + size + 36, cy + 4)
    } else {
      throw new Error('no logo')
    }
  } catch {
    g.fillStyle = project.accent
    g.font = '800 150px "Bricolage Grotesque Variable", sans-serif'
    g.textAlign = 'center'
    g.textBaseline = 'middle'
    g.fillText(project.name, cx, cy)
  }

  g.textAlign = 'left'
  g.textBaseline = 'alphabetic'
  g.fillStyle = '#7d746a'
  g.font = '700 26px "Plus Jakarta Sans Variable", sans-serif'
  g.letterSpacing = '6px'
  g.fillText(project.category.toUpperCase(), 64, H - 64)
  g.fillStyle = project.accent
  g.beginPath()
  g.arc(W - 76, H - 74, 12, 0, Math.PI * 2)
  g.fill()

  const tex = new CanvasTexture(canvas)
  tex.colorSpace = SRGBColorSpace
  tex.anisotropy = maxAnisotropy
  return tex
}
