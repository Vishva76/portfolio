import { Suspense, useEffect } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment, Lightformer } from '@react-three/drei'
import IntroScene from './scenes/IntroScene'
import AboutScene from './scenes/AboutScene'
import SkillsScene from './scenes/SkillsScene'
import ProjectsScene from './scenes/ProjectsScene'
import JourneyScene from './scenes/JourneyScene'

function Ready({ onReady }) {
  useEffect(() => {
    const id = requestAnimationFrame(() => onReady?.())
    return () => cancelAnimationFrame(id)
  }, [onReady])
  return null
}

export default function Experience({ onReady }) {
  return (
    <Canvas dpr={[1, 1.6]} camera={{ fov: 35, near: 0.1, far: 60, position: [0, 0, 10] }} gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}>
      <ambientLight intensity={0.7} />
      <hemisphereLight args={['#ffffff', '#e6d8c8', 0.7]} />
      <directionalLight position={[5, 8, 9]} intensity={1.9} color="#fff4ea" />
      <directionalLight position={[-6, -3, 5]} intensity={0.55} color="#dcd2ff" />

      <Suspense fallback={null}>
        <IntroScene />
        <AboutScene />
        <SkillsScene />
        <ProjectsScene />
        <JourneyScene />
        {/* Local studio lighting for reflections: no HDR download needed */}
        <Environment resolution={256} frames={1}>
          <Lightformer form="rect" intensity={2.5} color="#ffffff" position={[0, 5, 5]} scale={[10, 3, 1]} />
          <Lightformer form="rect" intensity={2} color="#cdbdff" position={[-5, 1, 2]} scale={[3, 6, 1]} />
          <Lightformer form="rect" intensity={2} color="#ffc8a8" position={[5, -1, 2]} scale={[3, 6, 1]} />
          <Lightformer form="ring" intensity={1.5} color="#bfe6d3" position={[0, -4, -3]} scale={4} />
        </Environment>
        <Ready onReady={onReady} />
      </Suspense>
    </Canvas>
  )
}
