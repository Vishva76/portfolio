import { useEffect, useRef, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { RoundedBox } from '@react-three/drei'
import { MathUtils } from 'three'
import { projects } from '../../data/content'
import { journey } from '../../lib/journey'
import { readAnchor } from '../anchor'
import { makeProjectTexture } from '../textures'

const W = 3.2
const H = W / 1.6

/** One logo tile per project, riding on its panel in the horizontal gallery and swinging as it moves. */
function Tile({ index, texture, accent }) {
  const ref = useRef()
  const a = useRef({})
  useFrame((state, dt) => {
    const g = ref.current
    if (!readAnchor(`project-slot-${index}`, state, a.current)) return
    const A = a.current
    g.visible = A.onScreen
    if (!A.onScreen) return
    g.position.set(A.x, A.y, 0)
    g.scale.setScalar(A.w / (W + 0.2))
    const swing = MathUtils.clamp(A.x / 6, -1, 1)
    const px = journey.reduce ? 0 : journey.pointer.x
    const py = journey.reduce ? 0 : journey.pointer.y
    g.rotation.y = MathUtils.damp(g.rotation.y, -swing * 0.9 + px * 0.2, 6, dt)
    g.rotation.x = MathUtils.damp(g.rotation.x, -py * 0.12, 6, dt)
    g.rotation.z = MathUtils.damp(g.rotation.z, swing * 0.08, 6, dt)
  })
  return (
    <group ref={ref}>
      <RoundedBox args={[W + 0.14, H + 0.14, 0.14]} radius={0.08} smoothness={4}>
        <meshStandardMaterial color="#ffffff" roughness={0.4} />
      </RoundedBox>
      <mesh position={[0, 0, 0.072]}>
        <planeGeometry args={[W, H]} />
        {texture ? (
          <meshBasicMaterial key="logo" map={texture} toneMapped={false} />
        ) : (
          <meshBasicMaterial key="blank" color="#fdfcfa" toneMapped={false} />
        )}
      </mesh>
      <mesh position={[W / 2 - 0.02, H / 2 - 0.02, 0.12]}>
        <sphereGeometry args={[0.12, 24, 24]} />
        <meshStandardMaterial color={accent} roughness={0.35} />
      </mesh>
    </group>
  )
}

/** Chapter 5. */
export default function ProjectsScene() {
  const gl = useThree((s) => s.gl)
  const [textures, setTextures] = useState([])
  useEffect(() => {
    let alive = true
    const max = gl.capabilities.getMaxAnisotropy()
    Promise.all(projects.map((p) => makeProjectTexture(p, max))).then((t) => alive && setTextures(t))
    return () => {
      alive = false
    }
  }, [gl])
  useEffect(() => () => textures.forEach((t) => t.dispose()), [textures])

  return projects.map((p, i) => <Tile key={p.name} index={i} texture={textures[i]} accent={p.accent} />)
}
