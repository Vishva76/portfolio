import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { RoundedBox } from '@react-three/drei'
import Anchored from '../Anchored'
import { pinProgress } from '../anchor'
import { journey } from '../../lib/journey'
import { clay } from './helpers'

// [shape, colour, x, y, parallax]
const SHAPES = [
  ['torus', '#b8a3ff', -4.3, 2.2, 1.6],
  ['sphere', '#ffaa85', 4.4, 1.7, -1.2],
  ['capsule', '#8fd4b4', -3.9, -2.4, -1.8],
  ['box', '#ffd36b', 4.0, -2.3, 1.4],
  ['cone', '#8fb8ff', 2.2, 3.1, 2.2],
  ['sphere', '#f2c2d4', -2.0, -3.2, 1.0],
]

function Shape({ kind, color }) {
  if (kind === 'torus') return <mesh><torusGeometry args={[0.45, 0.18, 24, 64]} />{clay(color)}</mesh>
  if (kind === 'capsule') return <mesh><capsuleGeometry args={[0.28, 0.7, 8, 24]} />{clay(color)}</mesh>
  if (kind === 'box') return <RoundedBox args={[0.8, 0.8, 0.8]} radius={0.16} smoothness={4}>{clay(color)}</RoundedBox>
  if (kind === 'cone') return <mesh><coneGeometry args={[0.38, 0.8, 40]} />{clay(color)}</mesh>
  return <mesh><sphereGeometry args={[0.42, 48, 48]} />{clay(color, 0.4)}</mesh>
}

/** Chapter 2. Clay shapes drift around the statement as it is read. */
export default function AboutScene() {
  const refs = useRef([])
  useFrame((state) => {
    const p = pinProgress('about', state.size.height)
    const t = journey.reduce ? 0 : state.clock.elapsedTime
    refs.current.forEach((g, i) => {
      if (!g) return
      const [, , x, y, par] = SHAPES[i]
      g.position.set(x + Math.sin(t * 0.4 + i) * 0.15, y + (p - 0.5) * par + Math.sin(t * 0.7 + i * 2) * 0.12, 0)
      g.rotation.set(t * 0.3 + i + p * 2, t * 0.4 + i * 0.5 + p * 3, 0)
    })
  })
  return (
    <Anchored slot="about-stage" size={10} fit="min">
      {SHAPES.map(([kind, color], i) => (
        <group key={i} ref={(el) => (refs.current[i] = el)}>
          <Shape kind={kind} color={color} />
        </group>
      ))}
    </Anchored>
  )
}
