import { motion } from 'motion/react'
import { skillGroups } from '../../data/content'
import SectionLabel from '../ui/SectionLabel'
import Reveal from '../ui/Reveal'
import { SplitHeading, Words } from '../ui/SplitText'
import { inView, pop, stagger } from '../ui/variants'

const total = skillGroups.reduce((n, g) => n + g.skills.length, 0)

/** Chapter 3: heading beside the 3D logo orbit (#skills-orbit), then one compact card per area. */
export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="relative py-20 md:py-24">
      <div className="shell">
        <div className="grid items-center gap-6 lg:grid-cols-[1fr_auto] lg:gap-16">
          <div>
            <SectionLabel index={3}>Tech</SectionLabel>
            <SplitHeading id="skills-title" className="heading text-5xl leading-[0.95] text-balance md:text-7xl">
              <Words>A toolkit for</Words>
              <Words className="text-coral">both sides</Words>
              <Words>of the stack.</Words>
            </SplitHeading>
            <Reveal delay={0.2}>
              <p className="mt-6 max-w-md leading-relaxed text-ink-2">
                {total} tools across {skillGroups.length} areas, from the interface down to the database.
              </p>
            </Reveal>
          </div>
          <div id="skills-orbit" aria-hidden="true" className="mx-auto aspect-square w-[min(64vw,19rem)]" />
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, i) => (
            <Reveal
              key={group.title}
              as="article"
              variant="flip"
              delay={0.08 * (i % 3)}
              className="flex flex-col rounded-2xl border border-line bg-paper/85 p-6 backdrop-blur-sm transition-[border-color,box-shadow,translate] duration-300 hover:-translate-y-1 hover:border-ink/20 hover:shadow-[0_18px_40px_-24px_rgb(25_22_20/0.5)]"
            >
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="heading text-2xl">{group.title}</h3>
                <span className="text-xs font-bold text-coral tabular-nums">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{group.blurb}</p>

              <motion.ul
                initial="hidden"
                whileInView="show"
                viewport={inView}
                variants={stagger(0.05, 0.25)}
                className="mt-5 flex flex-wrap gap-2"
                aria-label={`${group.title} skills`}
              >
                {group.skills.map(({ name, icon: Icon, color }) => (
                  <motion.li
                    variants={pop}
                    key={name}
                    className="flex items-center gap-2 rounded-full border border-ink/10 bg-paper px-3 py-1.5 text-sm font-semibold"
                  >
                    <Icon aria-hidden="true" style={{ color: color === '#ffffff' ? '#191614' : color }} className="shrink-0 text-base" />
                    {name}
                  </motion.li>
                ))}
              </motion.ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
