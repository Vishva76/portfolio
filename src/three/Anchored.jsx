import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { readAnchor } from './anchor'

/**
 * Places its children over the HTML element with id `slot`.
 * `size` = how many world units of the children should fill the slot ('width', 'height' or 'min' side).
 */
export default function Anchored({ slot, size, fit = 'width', z = 0, children }) {
  const ref = useRef()
  const a = useRef({})
  useFrame((state) => {
    const g = ref.current
    if (!readAnchor(slot, state, a.current)) {
      g.visible = false
      return
    }
    const A = a.current
    g.visible = A.onScreen
    if (!A.onScreen) return
    g.position.set(A.x, A.y, z)
    const side = fit === 'width' ? A.w : fit === 'height' ? A.h : Math.min(A.w, A.h)
    g.scale.setScalar(Math.max(side / size, 0.0001))
  })
  return <group ref={ref}>{children}</group>
}
