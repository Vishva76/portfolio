import { MathUtils } from 'three'

/*
 * 3D objects are "anchored" to empty HTML slots: every frame we read the slot's
 * on-screen box and place the object over it. Layout and responsiveness stay in CSS.
 */
const cache = new Map()

export function getEl(id) {
  let el = cache.get(id)
  if (!el || !el.isConnected) {
    el = document.getElementById(id)
    cache.set(id, el)
  }
  return el
}

export function worldPerPx(camera, viewportHeight) {
  return (2 * Math.tan(MathUtils.degToRad(camera.fov / 2)) * camera.position.z) / viewportHeight
}

/** Writes the slot's centre and size in world units into `out`. */
export function readAnchor(id, state, out) {
  const el = getEl(id)
  if (!el) return false
  const r = el.getBoundingClientRect()
  const { width: vw, height: vh } = state.size
  const k = worldPerPx(state.camera, vh)
  out.x = (r.left + r.width / 2 - vw / 2) * k
  out.y = -(r.top + r.height / 2 - vh / 2) * k
  out.w = r.width * k
  out.h = r.height * k
  out.top = r.top
  out.vh = vh
  out.onScreen = r.bottom > -vh * 0.3 && r.top < vh * 1.3 && r.right > -vw * 0.3 && r.left < vw * 1.3
  return true
}

/** 0 → 1 while a tall section with a sticky stage is pinned. */
export function pinProgress(id, viewportHeight) {
  const el = getEl(id)
  if (!el) return 0
  const r = el.getBoundingClientRect()
  const d = r.height - viewportHeight
  return d <= 0 ? 0 : MathUtils.clamp(-r.top / d, 0, 1)
}

export function smooth(a, b, x) {
  const t = MathUtils.clamp((x - a) / (b - a), 0, 1)
  return t * t * (3 - 2 * t)
}
