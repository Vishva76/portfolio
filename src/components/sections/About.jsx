import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import DrawLine from '../ui/DrawLine'
import { about, profile, education } from '../../data/content'
import SectionLabel from '../ui/SectionLabel'
import Reveal from '../ui/Reveal'

const facts = [
  ['Role', profile.title],
  ['Company', profile.company],
  ['Focus', 'Full-stack web applications'],
  ['Studying', `MCA, ${education[0].institution}`],
]

function Word({ children, progress, range }) {
  const opacity = useTransform(progress, range, [0.14, 1])
  return (
    <motion.span style={{ opacity }} className="mr-[0.25em] inline-block">
      {children}
    </motion.span>
  )
}

/** Chapter 2: the statement lights up word by word while pinned, then the details follow. */
export default function About() {
  const ref = useRef(null)
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const words = about.lead.split(' ')

  return (
    <section id="about" aria-labelledby="about-title">
      <div ref={ref} className="relative h-[260vh]">
        <div id="about-stage" className="sticky top-0 flex h-svh items-center justify-center overflow-hidden px-6">
          <div className="max-w-4xl text-center">
            <SectionLabel index={1} center>
              About me
            </SectionLabel>
            <h2 id="about-title" className="sr-only">
              About me
            </h2>
            <p className="heading text-[clamp(2rem,4.6vw,4.2rem)] leading-[1.08] text-balance">
              {words.map((w, i) => (
                <Word key={i} progress={p} range={[0.1 + (i / words.length) * 0.7, 0.1 + ((i + 1) / words.length) * 0.7]}>
                  {w}
                </Word>
              ))}
            </p>
          </div>
        </div>
      </div>

      <div className="shell relative pb-8">
        <DrawLine className="bg-ink/15" />
        <div className="grid gap-12 pt-14 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-7">
            {about.paragraphs.map((t, i) => (
              <Reveal as="p" key={i} variant="left" delay={i * 0.12} className="leading-relaxed text-pretty text-ink-2 md:text-lg">
                {t}
              </Reveal>
            ))}
          </div>
          <dl className="lg:col-span-4 lg:col-start-9">
            {facts.map(([k, v], i) => (
              <div key={k}>
                {i === 0 && <DrawLine className="bg-ink/15" />}
                <Reveal variant="right" delay={0.1 + i * 0.1} className="flex items-baseline justify-between gap-6 py-4">
                  <dt className="label">{k}</dt>
                  <dd className="text-right font-semibold">{v}</dd>
                </Reveal>
                <DrawLine className="bg-ink/15" delay={0.15 + i * 0.1} />
              </div>
            ))}
          </dl>
        </div>

      </div>
    </section>
  )
}
