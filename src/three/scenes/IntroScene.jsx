import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { MathUtils, MeshPhysicalMaterial } from 'three'
import Anchored from '../Anchored'
import { Word } from '../Word3D'
import { buildWord } from '../wordGeometry'
import { pinProgress, smooth } from '../anchor'
import { journey } from '../../lib/journey'

const HELLO_COLORS = ['#b8a3ff', '#ffaa85', '#8fd4b4', '#ffd36b', '#8fb8ff']

/**
 * Chapter 1. A big clay "Hello" fills the screen; scrolling blows its letters
 * past the camera, then "Vishva" flies in and locks into place.
 */
export default function IntroScene() {
  const hello = useMemo(() => buildWord('Hello'), [])
  const name = useMemo(() => buildWord('Vishva', { tracking: 0.015 }), [])
  const ink = useMemo(
    () => new MeshPhysicalMaterial({ color: '#191614', roughness: 0.28, metalness: 0.1, clearcoat: 1, clearcoatRoughness: 0.12 }),
    [],
  )
  const p = useRef(0)
  const tilt = useRef()

  useFrame((state, dt) => {
    p.current = pinProgress('top', state.size.height)
    if (tilt.current && !journey.reduce) {
      tilt.current.rotation.y = MathUtils.damp(tilt.current.rotation.y, journey.pointer.x * 0.25, 3, dt)
      tilt.current.rotation.x = MathUtils.damp(tilt.current.rotation.x, -journey.pointer.y * 0.18, 3, dt)
    }
  })

  return (
    <>
      <Anchored slot="hello-slot" size={hello.width}>
        <group ref={tilt}>
          <Word word={hello} colors={HELLO_COLORS} getT={(i) => smooth(0.03 + i * 0.035, 0.3 + i * 0.035, p.current)} />
        </group>
      </Anchored>
      <Anchored slot="name-slot" size={name.width}>
        <Word word={name} material={ink} getT={(i) => 1 - smooth(0.34 + i * 0.03, 0.6 + i * 0.03, p.current)} />
      </Anchored>
    </>
  )
}
