import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { profile } from '../../data/content'
import Button from '../ui/Button'

const ease = [0.22, 1, 0.36, 1]

function RotatingTitle() {
  const reduce = useReducedMotion()
  const [i, setI] = useState(0)
  useEffect(() => {
    if (reduce) return
    const t = setInterval(() => setI((n) => (n + 1) % profile.titles.length), 2600)
    return () => clearInterval(t)
  }, [reduce])
  return (
    <span className="relative inline-flex h-[1.3em] overflow-hidden align-bottom">
      <span className="sr-only">{profile.titles.join(' and ')}</span>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={i}
          aria-hidden="true"
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.45, ease }}
          className="inline-block whitespace-nowrap"
        >
          {profile.titles[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

/**
 * Chapter 1 (pinned for ~3 screens). The 3D "Hello" sits over #hello-slot and
 * "Vishva" over #name-slot; the 3D scene reads this section's scroll progress.
 */
export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const hint = useTransform(p, [0, 0.06], [1, 0])
  const hiOpacity = useTransform(p, [0.4, 0.52], [0, 1])
  const hiY = useTransform(p, [0.4, 0.52], [24, 0])
  const restOpacity = useTransform(p, [0.62, 0.76], [0, 1])
  const restY = useTransform(p, [0.62, 0.76], [30, 0])
  const restEvents = useTransform(p, (v) => (v > 0.6 ? 'auto' : 'none'))

  return (
    <section id="top" ref={ref} aria-label="Introduction" className="relative h-[340vh]">
      <div className="sticky top-0 flex h-svh items-center justify-center overflow-hidden">
        <p id="hello-slot" aria-hidden="true" className="slot absolute text-[clamp(6.5rem,28vw,25rem)] leading-none">
          Hello
        </p>

        <div className="relative z-10 flex flex-col items-center px-6 text-center">
          <h1 className="flex flex-col items-center">
            <motion.span style={{ opacity: hiOpacity, y: hiY }} className="heading text-3xl text-coral md:text-5xl">
              Hi, I&apos;m
            </motion.span>
            <span id="name-slot" className="slot text-[clamp(5rem,20vw,17rem)] leading-[1.05]">
              Vishva
            </span>
            <span className="sr-only"> Patel</span>
          </h1>
          <motion.div style={{ opacity: restOpacity, y: restY, pointerEvents: restEvents }} className="mt-2 flex flex-col items-center">
            <p className="heading text-xl md:text-3xl">
              <RotatingTitle />
            </p>
            <p className="mt-4 max-w-md leading-relaxed text-pretty text-ink-2 md:text-lg">{profile.intro}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button href="#projects">See my work</Button>
              <Button href="#contact" variant="outline">
                Get in touch
              </Button>
            </div>
          </motion.div>
        </div>

        <motion.div style={{ opacity: hint }} className="absolute bottom-8 flex flex-col items-center gap-3">
          <span className="label">Scroll to say hi</span>
          <span className="relative block h-10 w-px overflow-hidden bg-ink/15">
            <motion.span
              className="absolute inset-x-0 top-0 h-1/2 bg-ink"
              animate={{ y: ['-100%', '200%'] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            />
          </span>
        </motion.div>

        <p className="label absolute bottom-8 left-6 hidden items-center gap-2 md:flex">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          {profile.titles.join(' · ')} · Currently at {profile.company}
        </p>
      </div>
    </section>
  )
}
