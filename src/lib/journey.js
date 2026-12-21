/**
 * Small shared state between the DOM and the 3D scene (read every frame, no re-renders).
 */
import { useEffect, useState } from 'react'

export const SECTION_IDS = ['top', 'about', 'journey', 'skills', 'projects', 'contact']

export const journey = {
  pointer: { x: 0, y: 0 },
  reduce: typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
}

const listeners = new Set()
let current = 0

/** Tracks the pointer and which section sits in the middle of the screen. */
export function startJourneyTracking() {
  const update = () => {
    const mid = window.innerHeight / 2
    let n = 0
    SECTION_IDS.forEach((id, i) => {
      const el = document.getElementById(id)
      if (el && el.getBoundingClientRect().top <= mid) n = i
    })
    if (n !== current) {
      current = n
      listeners.forEach((fn) => fn(n))
    }
  }
  const onPointer = (e) => {
    journey.pointer.x = (e.clientX / window.innerWidth) * 2 - 1
    journey.pointer.y = -((e.clientY / window.innerHeight) * 2 - 1)
  }
  update()
  window.addEventListener('scroll', update, { passive: true })
  window.addEventListener('resize', update)
  window.addEventListener('pointermove', onPointer, { passive: true })
  return () => {
    window.removeEventListener('scroll', update)
    window.removeEventListener('resize', update)
    window.removeEventListener('pointermove', onPointer)
  }
}

export function useCurrentSection() {
  const [n, setN] = useState(current)
  useEffect(() => {
    listeners.add(setN)
    return () => listeners.delete(setN)
  }, [])
  return n
}
