import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Billboard, Float } from '@react-three/drei'
import {
  SiReact, SiNextdotjs, SiTypescript, SiJavascript, SiTailwindcss,
  SiNodedotjs, SiExpress, SiNestjs, SiMongodb, SiPostgresql,
} from 'react-icons/si'
import Anchored from '../Anchored'
import { iconToGeometry } from '../iconGeometry'
import { getEl } from '../anchor'
import { journey } from '../../lib/journey'
import { clay, floatSpeed } from './helpers'

const LOGOS = [
  [SiReact, '#4cc6e8'], [SiNodedotjs, '#5fa04e'], [SiMongodb, '#47a248'], [SiNextdotjs, '#191614'],
  [SiTypescript, '#3178c6'], [SiExpress, '#191614'], [SiPostgresql, '#4169e1'], [SiTailwindcss, '#38bdf8'],
  [SiNestjs, '#e0234e'], [SiJavascript, '#e6c419'],
]
const RADIUS = 1.75

/** Chapter 3. The stack as extruded 3D logos; the ring turns as you scroll. */
export default function SkillsScene() {
  const geos = useMemo(() => LOGOS.map(([Icon]) => iconToGeometry(Icon, 0.62)), [])
  const ring = useRef()
  useFrame((state, dt) => {
    const el = getEl('skills-orbit')
    const scrollTurn = el ? el.getBoundingClientRect().top / state.size.height : 0
    if (!journey.reduce) ring.current.userData.t = (ring.current.userData.t ?? 0) + dt * 0.18
    ring.current.rotation.y = (ring.current.userData.t ?? 0) - scrollTurn * 1.2
  })
  return (
    <Anchored slot="skills-orbit" size={4.8} fit="min">
      <group rotation={[0.25, 0, -0.06]}>
        <Float speed={floatSpeed(1.2)} floatIntensity={0.5}>
          <mesh>
            <sphereGeometry args={[0.62, 64, 64]} />
            <meshPhysicalMaterial color="#ffffff" roughness={0.18} clearcoat={1} iridescence={0.8} />
          </mesh>
        </Float>
        <group ref={ring}>
          {LOGOS.map(([, color], i) => {
            const a = (i / LOGOS.length) * Math.PI * 2
            return (
              <Billboard key={i} position={[Math.cos(a) * RADIUS, Math.sin(a * 2) * 0.22, Math.sin(a) * RADIUS]}>
                <Float speed={floatSpeed(2 + (i % 3) * 0.4)} floatIntensity={0.4} rotationIntensity={0.5}>
                  <mesh geometry={geos[i]}>{clay(color, 0.35)}</mesh>
                </Float>
              </Billboard>
            )
          })}
        </group>
      </group>
    </Anchored>
  )
}
