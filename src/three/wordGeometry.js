import { Box2, Vector2, Vector3 } from 'three'
import { FontLoader } from 'three/examples/jsm/loaders/FontLoader.js'
import { TextGeometry } from 'three/examples/jsm/geometries/TextGeometry.js'
import fontData from './fonts/bricolage-800.json'

const font = new FontLoader().parse(fontData)
const BEVEL = 0.022

/** Splits a word into one bevelled 3D mesh per letter, laid out with the font's real spacing. */
export function buildWord(text, { depth = 0.3, tracking = 0.01 } = {}) {
  const unit = 1 / font.data.resolution
  let x = 0
  const letters = []
  for (const ch of text) {
    const glyph = font.data.glyphs[ch]
    const advance = (glyph?.ha ?? 300) * unit
    if (ch.trim()) {
      const geo = new TextGeometry(ch, {
        font, size: 1, depth, curveSegments: 10,
        bevelEnabled: true, bevelThickness: 0.035, bevelSize: BEVEL, bevelSegments: 4,
      })
      geo.computeBoundingBox()
      const bb = geo.boundingBox
      const c = new Vector3()
      bb.getCenter(c)
      geo.translate(-c.x, -c.y, -c.z) // rotate each letter around its own centre
      letters.push({ geo, x: x + c.x, y: c.y, h: bb.max.y - bb.min.y })
    }
    x += advance + tracking
  }
  const width = x - tracking
  const top = Math.max(...letters.map((l) => l.y + l.h / 2))
  const bottom = Math.min(...letters.map((l) => l.y - l.h / 2))
  letters.forEach((l) => {
    l.x -= width / 2
    l.y -= (top + bottom) / 2
  })
  return { letters, width, height: top - bottom }
}

/** The opening inside a round letter such as "o": its size, and its centre relative to the letter's centre. */
export function letterOpening(ch) {
  const box = (points) => new Box2().setFromPoints(points)
  const [shape] = font.generateShapes(ch, 1)
  const outer = box(shape.getPoints()).getCenter(new Vector2())
  const hole = box(shape.holes[0].getPoints())
  const size = hole.getSize(new Vector2())
  const centre = hole.getCenter(new Vector2()).sub(outer)
  return { x: centre.x, y: centre.y, w: size.x - 2 * BEVEL, h: size.y - 2 * BEVEL }
}
