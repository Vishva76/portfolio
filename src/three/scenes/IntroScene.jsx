import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { MathUtils, MeshPhysicalMaterial } from 'three'
import { Word } from '../Word3D'
import { buildWord, letterOpening } from '../wordGeometry'
import { pinProgress, readAnchor, smooth, worldPerPx } from '../anchor'
import { journey } from '../../lib/journey'

const { clamp, damp, lerp } = MathUtils
const HELLO_COLORS = ['#b8a3ff', '#ffaa85', '#8fd4b4', '#ffd36b', '#8fb8ff']
const FLY = [0.03, 0.56] // part of the pinned scroll spent flying through the "o"

/**
 * Chapter 1. A big clay "Hello" fills the screen. Scrolling flies the camera through its "o",
 * and "Vishva" comes out of the opening and grows into place.
 */
export default function IntroScene() {
  const hello = useMemo(() => buildWord('Hello'), [])
  const name = useMemo(() => buildWord('Vishva', { tracking: 0.015 }), [])
  // centre and size of the opening in the "o", in the word's own units
  const hole = useMemo(() => {
    const o = hello.letters.at(-1)
    const h = letterOpening('o')
    return { x: o.x + h.x, y: o.y + h.y, w: h.w, h: h.h }
  }, [hello])
  const ink = useMemo(
    () => new MeshPhysicalMaterial({ color: '#191614', roughness: 0.28, metalness: 0.1, clearcoat: 1, clearcoatRoughness: 0.12 }),
    [],
  )

  const helloRef = useRef()
  const helloTilt = useRef()
  const nameRef = useRef()
  const nameTilt = useRef()
  const from = useRef({})
  const to = useRef({})
  const p = useRef(0)
  const calm = useRef(1) // bobbing and leaning fade out before the flight, or the opening would drift off course

  useFrame((state, dt) => {
    const A = from.current
    const B = to.current
    const h = helloRef.current
    const n = nameRef.current
    if (!readAnchor('hello-slot', state, A) || !readAnchor('name-slot', state, B) || !B.onScreen) {
      h.visible = n.visible = false
      return
    }
    const target = pinProgress('top', state.size.height)
    p.current = journey.reduce ? target : damp(p.current, target, 12, dt) // evens out wheel steps
    const fly = clamp((p.current - FLY[0]) / (FLY[1] - FLY[0]), 0, 1)
    const base = A.w / hello.width
    const full = B.w / name.width

    if (journey.reduce) {
      // no zooming: simply swap one word for the other
      const arrived = target > 0.3
      h.visible = !arrived
      n.visible = arrived
      h.position.set(A.x, A.y, 0)
      h.scale.setScalar(base)
      n.position.set(B.x, B.y, 0)
      n.scale.setScalar(full)
      return
    }

    // How far to zoom until the (oval) opening is bigger than the screen, corners included
    const k = worldPerPx(state.camera, state.size.height)
    const viewW = state.size.width * k
    const viewH = state.size.height * k
    const maxZoom = Math.hypot(viewW / (hole.w * base), viewH / (hole.h * base)) * 1.3
    const zoom = Math.exp(Math.log(maxZoom) * (fly * 0.75 + fly * fly * 0.25)) // exponential = steady speed

    // Keep the opening on course: from its place in the word to the middle of the screen
    const steer = smooth(0, 1, Math.log(zoom) / Math.log(5))
    const cx = lerp(A.x + hole.x * base, 0, steer)
    const cy = lerp(A.y + hole.y * base, 0, steer)
    const s = base * zoom
    h.visible = fly < 1
    h.position.set(cx - hole.x * s, cy - hole.y * s, 0)
    h.scale.set(s, s, base * Math.min(zoom, 2.5)) // stay shallow so nothing reaches the camera

    // The name always fits inside the opening until it has reached its own size
    const wanted = (hole.w * s * 0.7 * smooth(0, 0.12, fly)) / name.width
    const size = Math.min(wanted, full)
    const settle = smooth(0.15, 1, size / full)
    n.visible = size > 0.0005
    n.position.set(lerp(cx, B.x, settle), lerp(cy, B.y, settle), 0)
    n.scale.setScalar(Math.max(size, 0.0001))

    calm.current = 1 - smooth(0, 0.08, fly)
    const { x, y } = journey.pointer
    const H = helloTilt.current.rotation
    H.y = damp(H.y, x * 0.25, 3, dt) * calm.current
    H.x = damp(H.x, -y * 0.18, 3, dt) * calm.current
    const N = nameTilt.current.rotation
    N.y = damp(N.y, x * 0.2 * settle, 3, dt)
    N.x = damp(N.x, -y * 0.14 * settle, 3, dt)
  })

  return (
    <>
      <group ref={helloRef}>
        <group ref={helloTilt}>
          <Word word={hello} colors={HELLO_COLORS} getT={() => 0} getSway={() => calm.current} />
        </group>
      </group>
      <group ref={nameRef}>
        <group ref={nameTilt}>
          <Word word={name} material={ink} getT={() => 0} getSway={() => 0} />
        </group>
      </group>
    </>
  )
}
