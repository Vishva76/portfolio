import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { RoundedBox } from '@react-three/drei'
import { MathUtils } from 'three'
import {
  SiReact, SiNextdotjs, SiTypescript, SiTailwindcss,
  SiNodedotjs, SiExpress, SiNestjs, SiMongodb, SiPostgresql,
} from 'react-icons/si'
import Anchored from '../Anchored'
import { iconToGeometry } from '../iconGeometry'
import { getEl } from '../anchor'
import { journey } from '../../lib/journey'
import { clay } from './helpers'

// 3 × 3: frontend on top, backend in the middle, data at the bottom
const LOGOS = [
  [SiReact, '#4cc6e8'], [SiNextdotjs, '#191614'], [SiTypescript, '#3178c6'],
  [SiNodedotjs, '#5fa04e'], [SiExpress, '#191614'], [SiNestjs, '#e0234e'],
  [SiMongodb, '#47a248'], [SiPostgresql, '#4169e1'], [SiTailwindcss, '#38bdf8'],
]
const GAP = 1.18

/** Chapter 3. The stack as a grid of clay keycaps; a gentle wave runs through it and it leans toward the pointer. */
export default function SkillsScene() {
  const geos = useMemo(() => LOGOS.map(([Icon]) => iconToGeometry(Icon, 0.56)), [])
  const grid = useRef()
  const keys = useRef([])

  useFrame((state, dt) => {
    const el = getEl('skills-orbit')
    const r = el?.getBoundingClientRect()
    const vh = state.size.height
    // keys rise into place as the grid scrolls into view
    const enter = r ? MathUtils.clamp((vh - r.top) / (vh * 0.6), 0, 1) : 1
    const t = journey.reduce ? 0 : state.clock.elapsedTime
    keys.current.forEach((k, i) => {
      if (!k) return
      const row = Math.floor(i / 3)
      const col = i % 3
      const delay = (row + col) * 0.08
      const e = MathUtils.clamp((enter - delay) / 0.5, 0, 1)
      const wave = journey.reduce ? 0 : Math.sin(t * 1.6 - (row + col) * 0.7) * 0.12
      k.position.z = (1 - e) * -2.5 + wave
      k.scale.setScalar(Math.max(0.4 + e * 0.6, 0.0001))
    })
    const g = grid.current
    const px = journey.reduce ? 0 : journey.pointer.x
    const py = journey.reduce ? 0 : journey.pointer.y
    g.rotation.y = MathUtils.damp(g.rotation.y, -0.35 + px * 0.25, 3, dt)
    g.rotation.x = MathUtils.damp(g.rotation.x, 0.3 - py * 0.2, 3, dt)
  })

  return (
    <Anchored slot="skills-orbit" size={4.2} fit="min">
      <group ref={grid} rotation={[0.3, -0.35, 0]}>
        {LOGOS.map(([, color], i) => {
          const x = ((i % 3) - 1) * GAP
          const y = (1 - Math.floor(i / 3)) * GAP
          return (
            <group key={i} position={[x, y, 0]} ref={(el) => (keys.current[i] = el)}>
              <RoundedBox args={[1, 1, 0.32]} radius={0.14} smoothness={5}>
                {clay('#fbf8f3', 0.45)}
              </RoundedBox>
              <mesh geometry={geos[i]} position={[0, 0, 0.2]}>
                {clay(color, 0.35)}
              </mesh>
            </group>
          )
        })}
      </group>
    </Anchored>
  )
}
