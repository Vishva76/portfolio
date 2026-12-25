import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { MeshStandardMaterial, Vector3 } from 'three'
import { journey } from '../lib/journey'

function rand(seed) {
  const s = Math.sin(seed * 127.1) * 43758.5453
  return s - Math.floor(s)
}

/**
 * A 3D word whose letters can scatter and re-assemble.
 * `getT(i, n)` returns 0 (letter in place) … 1 (letter flown away) for each letter, every frame.
 * `getSway()` returns how strongly the letters bob, 0 … 1.
 */
export function Word({ word, colors, material, getT, getSway }) {
  const refs = useRef([])
  const mats = useMemo(
    () => (material ? [material] : colors.map((c) => new MeshStandardMaterial({ color: c, roughness: 0.42, metalness: 0 }))),
    [colors, material],
  )
  const fly = useMemo(
    () =>
      word.letters.map((l, i) => ({
        d: new Vector3(l.x * 1.6 + (rand(i + 1) - 0.5) * 2, (rand(i + 7) - 0.5) * 5, 2 + rand(i + 13) * 5),
        r: new Vector3(rand(i + 3) - 0.5, rand(i + 5) - 0.5, rand(i + 9) - 0.5).multiplyScalar(5),
      })),
    [word],
  )

  useFrame(({ clock }) => {
    const time = clock.elapsedTime
    const sway = journey.reduce ? 0 : (getSway?.() ?? 1)
    word.letters.forEach((l, i) => {
      const m = refs.current[i]
      if (!m) return
      const t = getT(i, word.letters.length)
      const still = (1 - t) * sway
      m.visible = t < 0.995
      m.position.set(
        l.x + fly[i].d.x * t,
        l.y + fly[i].d.y * t + Math.sin(time * 1.5 + i * 0.8) * 0.035 * still,
        fly[i].d.z * t,
      )
      m.rotation.set(
        fly[i].r.x * t + Math.sin(time * 1.1 + i) * 0.05 * still,
        fly[i].r.y * t + Math.sin(time * 0.9 + i * 1.3) * 0.12 * still,
        fly[i].r.z * t,
      )
      m.scale.setScalar(Math.max(1 - t * 0.9, 0.001))
    })
  })

  return (
    <group>
      {word.letters.map((l, i) => (
        <mesh key={i} ref={(el) => (refs.current[i] = el)} geometry={l.geo} material={mats[i % mats.length]} />
      ))}
    </group>
  )
}
