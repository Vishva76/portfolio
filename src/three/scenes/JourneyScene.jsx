import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float, RoundedBox } from '@react-three/drei'
import { MathUtils } from 'three'
import Anchored from '../Anchored'
import { getEl } from '../anchor'
import { journey } from '../../lib/journey'
import { clay, floatSpeed } from './helpers'

function Book({ color, y, rotation = 0 }) {
  return (
    <group position={[0, y, 0]} rotation={[0, rotation, 0]}>
      <RoundedBox args={[2.1, 0.34, 1.5]} radius={0.05}>
        {clay(color, 0.6)}
      </RoundedBox>
      <mesh position={[0.07, 0, 0]}>
        <boxGeometry args={[2.0, 0.27, 1.44]} />
        {clay('#fbf7ef', 0.9)}
      </mesh>
    </group>
  )
}

/** Step 1: Bachelor's. A small stack of books. */
function Books() {
  return (
    <group rotation={[0.35, -0.6, 0]} position={[0, -0.3, 0]}>
      <Book color="#b3cdfc" y={-0.36} rotation={0.1} />
      <Book color="#ffbf9e" y={0} rotation={-0.12} />
      <Book color="#c9b9ff" y={0.36} rotation={0.06} />
    </group>
  )
}

/** Step 2: MCA. A graduation cap. */
function Cap() {
  return (
    <group rotation={[0.35, -0.5, 0]} scale={1.25}>
      <mesh position={[0, -0.05, 0]}>
        <cylinderGeometry args={[0.5, 0.55, 0.34, 48]} />
        {clay('#191614', 0.5)}
      </mesh>
      <mesh position={[0, 0.15, 0]} rotation={[0, Math.PI / 4, 0]}>
        <boxGeometry args={[1.6, 0.06, 1.6]} />
        {clay('#191614', 0.5)}
      </mesh>
      <mesh position={[0, 0.2, 0]}>
        <sphereGeometry args={[0.06, 16, 16]} />
        {clay('#ffd36b', 0.4)}
      </mesh>
      <mesh position={[0.56, 0.18, 0]} rotation={[0, 0, -Math.PI / 2 + 0.05]}>
        <cylinderGeometry args={[0.015, 0.015, 1.1, 8]} />
        {clay('#ffd36b', 0.4)}
      </mesh>
      <mesh position={[1.1, -0.15, 0]}>
        <cylinderGeometry args={[0.05, 0.08, 0.45, 12]} />
        {clay('#ffd36b', 0.5)}
      </mesh>
    </group>
  )
}

/** Step 3: Kira. A laptop with a little code on screen. */
function Laptop() {
  const lines = [
    [0.9, '#e4572e'],
    [1.3, '#191614'],
    [0.7, '#7d746a'],
    [1.1, '#191614'],
    [0.5, '#e4572e'],
  ]
  return (
    <group rotation={[0.3, -0.55, 0]} position={[0, -0.35, 0]}>
      {/* base */}
      <RoundedBox args={[2.6, 0.1, 1.7]} radius={0.04} position={[0, 0, 0.1]}>
        {clay('#d9d3ca', 0.5)}
      </RoundedBox>
      <mesh position={[0, 0.056, 0.45]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.8, 0.45]} />
        {clay('#c8c1b6', 0.6)}
      </mesh>
      {/* lid */}
      <group position={[0, 0.05, -0.74]} rotation={[-0.22, 0, 0]}>
        <RoundedBox args={[2.6, 1.65, 0.08]} radius={0.04} position={[0, 0.82, 0]}>
          {clay('#d9d3ca', 0.5)}
        </RoundedBox>
        <mesh position={[0, 0.82, 0.045]}>
          <planeGeometry args={[2.38, 1.44]} />
          {clay('#fbf7ef', 0.8)}
        </mesh>
        {lines.map(([w, c], i) => (
          <mesh key={i} position={[-1.0 + w / 2 + (i % 2) * 0.18, 1.3 - i * 0.22, 0.05]}>
            <planeGeometry args={[w, 0.08]} />
            {clay(c, 0.7)}
          </mesh>
        ))}
      </group>
    </group>
  )
}

const MODELS = [Books, Cap, Laptop]

/** One object that grows and spins in as its slot scrolls into view, then sways gently. */
function StepObject({ index, Model }) {
  const ref = useRef()
  useFrame((state, dt) => {
    const g = ref.current
    const el = getEl(`journey-slot-${index}`)
    if (!el) return
    const r = el.getBoundingClientRect()
    const vh = state.size.height
    // 0 while the slot is below the fold, 1 once its centre passes ~65% of the screen
    const target = MathUtils.clamp((vh - (r.top + r.height / 2)) / (vh * 0.35), 0, 1)
    const s = journey.reduce ? 1 : MathUtils.damp(g.scale.x, target, 6, dt)
    g.scale.setScalar(Math.max(s, 0.0001))
    const t = journey.reduce ? 0 : state.clock.elapsedTime
    g.rotation.y = (1 - s) * 2.4 + Math.sin(t * 0.5 + index) * 0.18
    g.position.y = (1 - s) * -0.8
  })
  return (
    <Anchored slot={`journey-slot-${index}`} size={3.4} fit="min">
      <Float speed={floatSpeed(1.2)} floatIntensity={0.5} rotationIntensity={0.15}>
        <group ref={ref} scale={0.0001}>
          <Model />
        </group>
      </Float>
    </Anchored>
  )
}

/** Journey chapter: books (Bachelor's), cap (MCA), laptop (Kira), each beside its step (#journey-slot-i). */
export default function JourneyScene() {
  return MODELS.map((Model, i) => <StepObject key={i} index={i} Model={Model} />)
}
