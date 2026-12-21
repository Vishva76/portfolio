import { useCallback, useEffect, useState } from 'react'
import { MotionConfig } from 'motion/react'
import { startJourneyTracking } from './lib/journey'
import Loader from './components/layout/Loader'
import Backdrop from './components/layout/Backdrop'
import Scene3D from './components/layout/Scene3D'
import ScrollProgress from './components/layout/ScrollProgress'
import Navbar from './components/layout/Navbar'
import SectionIndicator from './components/layout/SectionIndicator'
import Footer from './components/layout/Footer'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import WhatIDo from './components/sections/WhatIDo'
import Journey from './components/sections/Journey'
import Skills from './components/sections/Skills'
import Projects from './components/sections/Projects'
import Contact from './components/sections/Contact'

export default function App() {
  const [ready, setReady] = useState(false)
  const onReady = useCallback(() => setReady(true), [])
  useEffect(() => startJourneyTracking(), [])

  return (
    // Respect the OS "reduce motion" setting for every Motion animation
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="fixed top-3 left-3 z-[110] -translate-y-20 rounded-full bg-ink px-4 py-2 text-sm font-semibold text-paper transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>
      <Loader done={ready} />
      <Backdrop />
      <Scene3D onReady={onReady} />
      <ScrollProgress />
      <Navbar />
      <main id="main" className="relative z-10">
        <Hero />
        <About />
        <WhatIDo />
        <Journey />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <SectionIndicator />
      <Footer />
    </MotionConfig>
  )
}
