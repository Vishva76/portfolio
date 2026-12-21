/**
 * Converts the Bricolage Grotesque (800) web font into a small three.js "typeface" JSON
 * (letters + basic punctuation only) for the 3D words. Run: npm run font:3d
 * Same glyph format as three's TTFLoader, but done once at build time so the
 * site never fetches a font parser at runtime.
 */
import { readFileSync, writeFileSync } from 'node:fs'
import opentype from 'opentype.js'

const SRC = 'node_modules/@fontsource/bricolage-grotesque/files/bricolage-grotesque-latin-800-normal.woff'
const OUT = 'src/three/fonts/bricolage-800.json'
const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 .,!?'’&-"

const buf = readFileSync(SRC)
const font = opentype.parse(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength))
const scale = 100000 / ((font.unitsPerEm || 2048) * 72)
const r = Math.round
const glyphs = {}

for (const ch of CHARS) {
  const glyph = font.charToGlyph(ch)
  if (!glyph) continue
  const box = glyph.getBoundingBox()
  let o = ''
  for (const c of glyph.path.commands) {
    const type = c.type.toLowerCase() === 'c' ? 'b' : c.type.toLowerCase()
    o += type + ' '
    if (c.x !== undefined) o += `${r(c.x * scale)} ${r(c.y * scale)} `
    if (c.x1 !== undefined) o += `${r(c.x1 * scale)} ${r(c.y1 * scale)} `
    if (c.x2 !== undefined) o += `${r(c.x2 * scale)} ${r(c.y2 * scale)} `
  }
  glyphs[ch] = { ha: r(glyph.advanceWidth * scale), x_min: r(box.x1 * scale), x_max: r(box.x2 * scale), o }
}

const json = {
  glyphs,
  familyName: 'Bricolage Grotesque ExtraBold',
  ascender: r(font.ascender * scale),
  descender: r(font.descender * scale),
  underlinePosition: font.tables.post.underlinePosition,
  underlineThickness: font.tables.post.underlineThickness,
  boundingBox: { xMin: font.tables.head.xMin, xMax: font.tables.head.xMax, yMin: font.tables.head.yMin, yMax: font.tables.head.yMax },
  resolution: 1000,
}
writeFileSync(OUT, JSON.stringify(json))
console.log(`wrote ${OUT}: ${Object.keys(glyphs).length} glyphs`)
