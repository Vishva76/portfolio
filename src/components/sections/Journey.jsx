import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'motion/react'
import { FiArrowRight, FiCheck } from 'react-icons/fi'
import { education, experience } from '../../data/content'
import SectionLabel from '../ui/SectionLabel'
import Reveal from '../ui/Reveal'
import ArrowLink from '../ui/ArrowLink'
import { SplitHeading, Words } from '../ui/SplitText'
import { ease, inView, pop, stagger } from '../ui/variants'

// Bachelor's → MCA → Kira, in the order she lived it
const bachelor = education.find((e) => !e.current)
const master = education.find((e) => e.current)
const job = experience[0]

/** Timeline dot: a tick once finished, a pulsing coral dot while ongoing. */
function Node({ done }) {
  return (
    <motion.span
      aria-hidden="true"
      initial={{ scale: 0.4, opacity: 0 }}
      whileInView={{ scale: 1, opacity: 1 }}
      viewport={inView}
      transition={{ duration: 0.6, ease }}
      className="absolute top-0 left-0 z-10 grid h-10 w-10 place-items-center rounded-full border border-ink/15 bg-paper md:left-1/2 md:-translate-x-1/2"
    >
      {done ? (
        <span className="grid h-7 w-7 place-items-center rounded-full bg-ink text-paper">
          <FiCheck className="h-3.5 w-3.5" strokeWidth={3} />
        </span>
      ) : (
        <span className="relative flex h-3 w-3">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-coral opacity-50 motion-reduce:hidden" />
          <span className="relative inline-flex h-3 w-3 rounded-full bg-coral" />
        </span>
      )}
    </motion.span>
  )
}

function Status({ done, children }) {
  return (
    <span
      className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${done ? 'bg-ink/[0.06] text-ink-2' : 'bg-coral/10 text-coral-ink'}`}
    >
      {children}
    </span>
  )
}

function Step({ index, kind, done, status, children }) {
  const right = index % 2 === 1 // content alternates: left, right, left…
  return (
    <li id={`journey-step-${index}`} className="relative pb-14 pl-16 last:pb-0 md:grid md:grid-cols-2 md:gap-x-24 md:pb-12 md:pl-0">
      <Node done={done} />
      <Reveal variant={right ? 'right' : 'left'} className={`md:row-start-1 ${right ? 'md:col-start-2' : 'md:col-start-1'}`}>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 pt-2">
          <span className="label">
            <span className="text-coral-ink tabular-nums">{String(index + 1).padStart(2, '0')}</span> · {kind}
          </span>
          <Status done={done}>{status}</Status>
        </div>
        {children}
      </Reveal>
      <div
        id={`journey-slot-${index}`}
        aria-hidden="true"
        className={`hidden aspect-square w-full max-w-[16rem] self-center justify-self-center md:row-start-1 md:block ${right ? 'md:col-start-1' : 'md:col-start-2'}`}
      />
    </li>
  )
}

function Degree({ index, item }) {
  return (
    <Step index={index} kind="Education" done={!item.current} status={item.status}>
      <h3 className="heading mt-4 text-3xl leading-[1.05] md:text-4xl">{item.degree}</h3>
      <p className="mt-2 text-lg text-ink-2">{item.institution}</p>
      <div className="mt-5">
        <ArrowLink href={item.url} srLabel={`${item.institution} website (opens in a new tab)`} />
      </div>
    </Step>
  )
}

/** Chapter 2: the journey so far, Bachelor's → MCA → Kira, with a 3D object per step (#journey-slot). */
export default function Journey() {
  const list = useRef(null)
  const { scrollYProgress } = useScroll({ target: list, offset: ['start 60%', 'end 60%'] })
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  return (
    <section id="journey" aria-labelledby="journey-title" className="relative pt-18 md:pt-24">
      <div className="shell">
        <div className="text-center">
          <SectionLabel index={2} center>
            Journey
          </SectionLabel>
          <SplitHeading id="journey-title" className="heading text-5xl leading-[0.95] md:text-7xl">
            <Words>How I got</Words>
            <Words className="text-coral">here.</Words>
          </SplitHeading>
        </div>

          <ol ref={list} className="relative mt-10 md:mt-14">
            {/* track + scroll-linked progress */}
            <span aria-hidden="true" className="absolute top-5 bottom-5 left-5 w-px -translate-x-1/2 bg-ink/10 md:left-1/2" />
            <motion.span
              aria-hidden="true"
              style={{ scaleY: fill }}
              className="absolute top-5 bottom-5 left-5 w-px origin-top -translate-x-1/2 bg-coral md:left-1/2"
            />

            <Degree index={0} item={bachelor} />
            <Degree index={1} item={master} />

            <Step index={2} kind="Work" done={false} status="Current">
              <h3 className="heading mt-4 text-3xl leading-[1.05] md:text-4xl">{job.company}</h3>

              {/* Intern → MERN Stack Developer */}
              <motion.p
                initial="hidden"
                whileInView="show"
                viewport={inView}
                variants={stagger(0.15, 0.2)}
                className="mt-3 flex flex-wrap items-center gap-2 text-sm font-semibold"
              >
                <span className="sr-only">Role: </span>
                {job.path.map((role, i) => (
                  <motion.span key={role} variants={pop} className="flex items-center gap-2">
                    {i > 0 && <FiArrowRight aria-label="then" className="text-muted" />}
                    <span className={`rounded-full px-3 py-1 ${i === job.path.length - 1 ? 'bg-ink text-paper' : 'border border-ink/15'}`}>
                      {role}
                    </span>
                  </motion.span>
                ))}
                <motion.span variants={pop} className="ml-1 font-normal text-muted">
                  · {job.duration}
                </motion.span>
              </motion.p>

              <p className="mt-5 leading-relaxed text-pretty text-ink-2">{job.summary}</p>

              <motion.ul
                initial="hidden"
                whileInView="show"
                viewport={inView}
                variants={stagger(0.06, 0.1)}
                className="mt-4"
                aria-label="Responsibilities"
              >
                {job.points.map((point) => (
                  <motion.li key={point} variants={pop} className="flex items-start gap-3 border-t border-ink/10 py-2.5 text-[15px] leading-relaxed">
                    <FiCheck aria-hidden="true" className="mt-1 shrink-0 text-coral" strokeWidth={3} />
                    {point}
                  </motion.li>
                ))}
              </motion.ul>

              <motion.p
                initial="hidden"
                whileInView="show"
                viewport={inView}
                variants={stagger(0.06)}
                className="mt-5 flex flex-wrap items-center gap-2"
              >
                <motion.span variants={pop} className="label mr-2">
                  Stack
                </motion.span>
                {job.stack.map((s) => (
                  <motion.span variants={pop} key={s} className="rounded-full border border-ink/15 bg-paper/80 px-3.5 py-1.5 text-xs font-semibold">
                    {s}
                  </motion.span>
                ))}
              </motion.p>
            </Step>
          </ol>
      </div>
    </section>
  )
}
