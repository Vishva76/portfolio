import { lazy, Suspense, useEffect, useState } from 'react'
import ErrorBoundary from '../ui/ErrorBoundary'
import { hasWebGL } from '../../utils/webgl'

// three.js lives in its own chunk so the text paints first
const Experience = lazy(() => import('../../three/Experience'))

/** Without WebGL the page keeps its dot-grid backdrop and plain text. */
function StaticBackdrop() {
  return null
}

/** Without WebGL the 3D words fall back to real text (see .no-webgl in global.css). */
function useNoWebglClass(active) {
  useEffect(() => {
    if (active) document.documentElement.classList.add('no-webgl')
  }, [active])
}

export default function Scene3D({ onReady }) {
  const [webgl] = useState(hasWebGL)
  const [failed, setFailed] = useState(false)
  useNoWebglClass(!webgl || failed)
  useEffect(() => {
    if (!webgl) onReady()
  }, [webgl, onReady])

  if (!webgl) return <StaticBackdrop />
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
      <ErrorBoundary
        fallback={<StaticBackdrop />}
        onError={() => {
          setFailed(true)
          onReady()
        }}
      >
        <Suspense fallback={null}>
          <Experience onReady={onReady} />
        </Suspense>
      </ErrorBoundary>
    </div>
  )
}
