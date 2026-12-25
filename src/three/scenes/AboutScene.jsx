import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { RoundedBox } from '@react-three/drei'
import { MathUtils } from 'three'
import { readAnchor, worldPerPx } from '../anchor'
import { journey } from '../../lib/journey'
import { clay } from './helpers'

// [shape, colour, position on wide screens, on phones, parallax]. Positions are fractions of the stage, -1…1 from its centre.
const SHAPES = [
  ['torus', '#b8a3ff', [-0.76, 0.42], [-0.8, 0.9], 0.9],
  ['sphere', '#ffaa85', [0.78, 0.3], [0.84, 0.82], -0.7],
  ['capsule', '#8fd4b4', [-0.7, -0.5], [-0.82, -0.86], -1],
  ['box', '#ffd36b', [0.72, -0.52], [0.78, -0.88], 0.8],
  ['cone', '#8fb8ff', [0.42, 0.84], [0.5, 0.97], 1.2],
  ['sphere', '#f2c2d4', [-0.3, -0.84], [-0.1, -0.88], 0.6],
]

function Shape({ kind, color }) {
  if (kind === 'torus') return <mesh><torusGeometry args={[0.45, 0.18, 24, 64]} />{clay(color)}</mesh>
  if (kind === 'capsule') return <mesh><capsuleGeometry args={[0.28, 0.7, 8, 24]} />{clay(color)}</mesh>
  if (kind === 'box') return <RoundedBox args={[0.8, 0.8, 0.8]} radius={0.16} smoothness={4}>{clay(color)}</RoundedBox>
  if (kind === 'cone') return <mesh><coneGeometry args={[0.38, 0.8, 40]} />{clay(color)}</mesh>
  return <mesh><sphereGeometry args={[0.42, 48, 48]} />{clay(color, 0.4)}</mesh>
}

/** Chapter 2. Clay shapes drift around the statement as it scrolls by. */
export default function AboutScene() {
  const root = useRef()
  const refs = useRef([])
  const a = useRef({})
  useFrame((state) => {
    const A = a.current
    const g = root.current
    g.visible = readAnchor('about-stage', state, A) && A.onScreen
    if (!g.visible) return
    const { width: vw, height: vh } = state.size
    const px = worldPerPx(state.camera, vh)
    const scale = MathUtils.clamp(vw * 0.06, 34, 86) * px
    const h = A.h / px
    const p = journey.reduce ? 0.5 : MathUtils.clamp((vh - A.top) / (vh + h), 0, 1) // 0 entering, 1 gone
    const t = journey.reduce ? 0 : state.clock.elapsedTime
    refs.current.forEach((m, i) => {
      if (!m) return
      const [, , wide, tall, par] = SHAPES[i]
      const [fx, fy] = vw < 768 ? tall : wide
      m.position.set(
        A.x + (fx * A.w) / 2 + Math.sin(t * 0.4 + i) * 0.15 * scale,
        A.y + (fy * A.h) / 2 + ((p - 0.5) * par + Math.sin(t * 0.7 + i * 2) * 0.12) * scale,
        0,
      )
      m.rotation.set(t * 0.3 + i + p * 2, t * 0.4 + i * 0.5 + p * 3, 0)
      m.scale.setScalar(scale)
    })
  })
  return (
    <group ref={root}>
      {SHAPES.map(([kind, color], i) => (
        <group key={i} ref={(el) => (refs.current[i] = el)}>
          <Shape kind={kind} color={color} />
        </group>
      ))}
    </group>
  )
}
